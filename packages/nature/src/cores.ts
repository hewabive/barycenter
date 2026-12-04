import { type Mixture, metalsOf } from "./cloud.ts";
import { TURBULENCE } from "./disks.ts";
import { type GasDisk, heatFallOf, heatOf, heightOf, opacityOf, VISCOSITY } from "./nebula.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, GRAVITY, RADIATION, SUN_MASS, YEAR } from "./physics.ts";
import { FREEZING, solidsOf } from "./solids.ts";

export interface Place {
  surface: number;
  height: number;
  heat: number;
  surfaceFall: number;
  heatFall: number;
  flux: number;
  stokes: number;
  solids: number;
  opacity: number;
}

export interface Torque {
  lindblad: number;
  corotation: number;
}

export interface Medium {
  star: number;
  end: number;
  viscosity: number;
  turbulence: number;
  fill(place: Place, orbit: number, time: number): void;
  torqueAt?(place: Place): Torque;
}

export interface Seed {
  mass: number;
  orbit: number;
  time: number;
  edge: number;
}

export interface CoreNode {
  time: number;
  orbit: number;
  heat: number;
  solids: number;
  pebbles: number;
  gas: number;
}

export interface CoreTrack {
  nodes: CoreNode[];
  isolated: number | undefined;
  contracting: number | undefined;
  ended: "gas" | "edge";
}

const STEP = { growth: 0.2, drift: 0.05, time: 0.25, first: YEAR, most: 4000 };
const HILL_STOKES = 0.1;
const ISOLATION = { share: (25 * EARTH_MASS) / SUN_MASS, height: 0.05, turbulence: 1e-3 };
const GAP = { torque: 0.04, capture: 0.034, corotation: 20 };
const CAPTURE = 0.29;
const OPACITY = 0.05;
const CRITICAL_RATE = { normal: (1e-7 * EARTH_MASS) / YEAR, least: (1e-10 * EARTH_MASS) / YEAR };
const CRITICAL_TABLE = [
  [-4, 1.15, 0.191],
  [-3, 1.39, 0.224],
  [-2, 2.15, 0.276],
  [-1, 3.74, 0.291],
  [0, 7.31, 0.288],
];
const CONTRACTION = { time: 1e8 * YEAR, power: -2.5, start: Math.exp(-3) };
const LINDBLAD = [-2.5, -1.7, 0.1];
const COROTATION = {
  horseshoe: 1.1,
  linear: 0.7,
  entropy: 7.9,
  rise: 2.2,
  fall: 1.4,
  width: 1.1,
  fading: 1.3,
};
const ADIABATIC = 1.4;
const CONDUCTION = 16;
const BENDS = [8 / (45 * Math.PI), 28 / (45 * Math.PI)].map((at) => ({
  edge: Math.sqrt(at),
  rise: (16 / 25) * at ** -0.75,
  fall: (9 / 25) * at ** (4 / 3),
}));
const PLANETESIMALS = { time: 1.2e5 * YEAR, solids: 100, gas: 2.4e4, isolation: 0.16 * EARTH_MASS };
const FRONT = { growth: 0.05, pebbles: 0.5 };

const [CRITICAL_MASS, CRITICAL_POWER] = (() => {
  const at = Math.log10(OPACITY);
  const index = CRITICAL_TABLE.findIndex(([opacity]) => opacity > at);
  const [low, high] = [CRITICAL_TABLE[index - 1], CRITICAL_TABLE[index]];
  const share = (at - low[0]) / (high[0] - low[0]);
  return [(low[1] + share * (high[1] - low[1])) * EARTH_MASS, low[2] + share * (high[2] - low[2])];
})();

interface State {
  time: number;
  orbit: number;
  solids: number;
  pebbles: number;
  gas: number;
}

interface Rates {
  solids: number;
  pebbles: number;
  gas: number;
  drift: number;
  isolation: number;
  heat: number;
}

export const emptyPlace = (): Place => ({
  surface: 0,
  height: 0,
  heat: 0,
  surfaceFall: 0,
  heatFall: 0,
  flux: 0,
  stokes: 0,
  solids: 0,
  opacity: 0,
});

export const pressureFallOf = (surfaceFall: number, heatFall: number) =>
  surfaceFall + heatFall / 2 + 1.5;

export function isolationOf(height: number, turbulence: number, fall: number, star: number) {
  return (
    isolationShareOf(turbulence) * star * (height / ISOLATION.height) ** 3 * (1 + (fall - 2.5) / 6)
  );
}

function isolationShareOf(turbulence: number): number {
  return (
    ISOLATION.share * (0.34 * (Math.log(ISOLATION.turbulence) / Math.log(turbulence)) ** 4 + 0.66)
  );
}

function bendOf(saturation: number, { edge, rise, fall }: (typeof BENDS)[number]): number {
  return saturation < edge
    ? rise * saturation * Math.sqrt(saturation)
    : 1 - fall / (saturation * Math.cbrt(saturation)) ** 2;
}

const fadingOf = (saturation: number) => 1 / (1 + (saturation / COROTATION.fading) ** 2);

export function coolingOf(place: Place, orbit: number, star: number): number {
  const { heat, height, surface, opacity } = place;
  const turn = Math.sqrt((GRAVITY * star) / (orbit * orbit * orbit));
  const thick = height * orbit;
  const density = surface / (Math.sqrt(2 * Math.PI) * thick);
  const held = 3 * opacity * density * density * thick * thick * turn * turn;
  if (!(held > 0)) {
    return Number.POSITIVE_INFINITY;
  }
  const diffusion = (CONDUCTION * ADIABATIC * (ADIABATIC - 1) * RADIATION * heat ** 4) / held;
  return diffusion / (orbit * orbit * turn);
}

export function effectiveOf(cooling: number, height: number): number {
  const share = (2 * cooling) / (3 * height * height * height);
  if (!Number.isFinite(share)) {
    return 1;
  }
  const gamma = ADIABATIC;
  const root = Math.sqrt(
    (gamma * gamma * share * share + 1) ** 2 - 16 * share * share * (gamma - 1),
  );
  const rest = (gamma ** 4 * share * share + 2 * gamma * gamma - 16 * (gamma - 1)) / (root + 1);
  return (2 * gamma) / (gamma + 0.5 * Math.sqrt(2 * (rest + gamma * gamma)));
}

export function torqueOf(place: Place, ratio: number, viscous: number, cooling: number): Torque {
  const { surfaceFall, heatFall, height } = place;
  const { horseshoe, linear, entropy, rise, fall, width } = COROTATION;
  const effective = effectiveOf(cooling, height);
  const ideal = heatFall - (ADIABATIC - 1) * surfaceFall;
  const lindblad = (LINDBLAD[0] + LINDBLAD[1] * heatFall + LINDBLAD[2] * surfaceFall) / effective;
  const half = (width / effective ** 0.25) * Math.sqrt(ratio / height);
  const turned = (half * half * half) / (2 * Math.PI);
  const stirred = (2 / 3) * Math.sqrt(turned / viscous);
  const cooled = Math.sqrt(turned / cooling);
  const [heldStirred, heldCooled] = [bendOf(stirred, BENDS[0]), bendOf(cooled, BENDS[0])];
  const [lostStirred, lostCooled] = [bendOf(stirred, BENDS[1]), bendOf(cooled, BENDS[1])];
  const barotropic =
    ((horseshoe * fadingOf(stirred) * heldStirred + (1 - lostStirred) * linear) *
      (1.5 - surfaceFall)) /
    effective;
  const entropic =
    ((entropy / effective) *
      fadingOf(stirred) *
      fadingOf(cooled) *
      Math.sqrt(heldStirred * heldCooled) +
      Math.sqrt((1 - lostStirred) * (1 - lostCooled)) * (rise - fall / effective)) *
    (ideal / effective);
  return { lindblad, corotation: barotropic + entropic };
}

export function criticalOf(rate: number): number {
  const { normal, least } = CRITICAL_RATE;
  return CRITICAL_MASS * (Math.max(rate, least) / normal) ** CRITICAL_POWER;
}

export function contractionOf(core: number): number {
  return CONTRACTION.time * (core / EARTH_MASS) ** CONTRACTION.power * OPACITY;
}

export function planetesimalsOf(
  solids: number,
  surface: number,
  orbit: number,
  core: number,
  star: number,
): number {
  const { time, solids: normal, gas, isolation } = PLANETESIMALS;
  const au = orbit / ASTRONOMICAL_UNIT;
  const suns = star / SUN_MASS;
  const dusty = solids / normal;
  if (solids <= 0 || core >= isolation * dusty ** 1.5 * au ** 3 * suns ** -0.5) {
    return 0;
  }
  const span =
    (time *
      (Math.max(surface, Number.MIN_VALUE) / gas) ** -0.4 *
      au ** 0.6 *
      Math.cbrt(core / EARTH_MASS) *
      suns ** (-1 / 6)) /
    dusty;
  return core / span;
}

export function coreTrackOf(seed: Seed, medium: Medium): CoreTrack {
  const { star, viscosity, turbulence } = medium;
  const nodes: CoreNode[] = [];
  const place = emptyPlace();
  const isolating = (isolationShareOf(turbulence) * star) / ISOLATION.height ** 3;
  let isolated: number | undefined;
  let contracting: number | undefined;
  const ratesOf = (state: State): Rates => {
    const { time, orbit } = state;
    medium.fill(place, orbit, time);
    const { surface, height, flux, stokes } = place;
    const mass = state.solids + state.gas;
    const turn = Math.sqrt((GRAVITY * star) / (orbit * orbit * orbit));
    const thin = height * height;
    const fall = pressureFallOf(place.surfaceFall, place.heatFall);
    const ratio = mass / star;
    const gapped = (ratio * ratio) / (thin * thin * height * turbulence);
    const spread = viscosity * thin * orbit * orbit * turn;
    const { lindblad, corotation } =
      medium.torqueAt?.(place) ??
      torqueOf(place, ratio, viscosity * thin, coolingOf(place, orbit, star));
    const torque =
      (lindblad + corotation * Math.exp(-gapped / GAP.corotation)) / (1 + GAP.torque * gapped);
    const drift = (2 * torque * ratio * surface * orbit * orbit * orbit * turn) / (star * thin);
    let pebbles = 0;
    if (isolated === undefined && flux > 0) {
      const headwind = 0.5 * thin * fall * orbit * turn;
      const speed = (2 * stokes * headwind + 1.5 * (spread / orbit)) / (1 + stokes * stokes);
      const layer = flux / (2 * Math.PI * orbit * speed);
      const reach = Math.cbrt((Math.min(stokes, HILL_STOKES) / HILL_STOKES) * (ratio / 3)) * orbit;
      const thick = height * orbit * Math.min(1, Math.sqrt(turbulence / stokes));
      pebbles =
        2 *
        reach *
        reach *
        turn *
        layer *
        Math.min(1, (Math.PI * reach) / (2 * Math.sqrt(2 * Math.PI) * thick));
    }
    const planetesimals = planetesimalsOf(place.solids, surface, orbit, state.solids, star);
    let gas = 0;
    if (contracting !== undefined) {
      const contracted = state.gas / contractionOf(state.solids);
      const captured =
        (CAPTURE * ratio * Math.cbrt(ratio) * orbit * orbit * turn * surface) /
        (thin * (1 + GAP.capture * gapped));
      gas = Math.min(contracted, captured, 3 * Math.PI * spread * surface);
    }
    const isolation = isolating * thin * height * (1 + (fall - 2.5) / 6);
    return pebbles >= planetesimals
      ? { solids: pebbles, pebbles, gas, drift, isolation, heat: place.heat }
      : { solids: planetesimals, pebbles: 0, gas, drift, isolation, heat: place.heat };
  };
  let state: State = { time: seed.time, orbit: seed.orbit, solids: seed.mass, pebbles: 0, gas: 0 };
  let ended: CoreTrack["ended"] = "gas";
  let first = ratesOf(state);
  for (let step = 0; step < STEP.most; step++) {
    nodes.push({ ...state, heat: first.heat });
    if (state.time >= medium.end || ended === "edge") {
      break;
    }
    if (isolated === undefined && state.solids + state.gas >= first.isolation) {
      isolated = state.time;
      first = ratesOf(state);
    }
    if (contracting === undefined && state.solids >= criticalOf(first.solids)) {
      contracting = state.time;
      state.gas = Math.max(state.gas, CONTRACTION.start * state.solids);
      first = ratesOf(state);
    }
    const span = Math.min(
      medium.end - state.time,
      STEP.time * Math.max(state.time, STEP.first),
      (STEP.growth * (state.solids + state.gas)) /
        Math.max(first.solids + first.gas, Number.MIN_VALUE),
      (STEP.drift * state.orbit) / Math.max(Math.abs(first.drift), Number.MIN_VALUE),
    );
    const second = ratesOf({
      time: state.time + span / 2,
      orbit: state.orbit + (first.drift * span) / 2,
      solids: state.solids + (first.solids * span) / 2,
      pebbles: state.pebbles + (first.pebbles * span) / 2,
      gas: state.gas + (first.gas * span) / 2,
    });
    state = {
      time: state.time + span,
      orbit: Math.max(seed.edge, state.orbit + second.drift * span),
      solids: state.solids + second.solids * span,
      pebbles: state.pebbles + second.pebbles * span,
      gas: state.gas + second.gas * span,
    };
    if (state.orbit <= seed.edge) {
      ended = "edge";
    }
    first = ratesOf(state);
  }
  return { nodes, isolated, contracting, ended };
}

export function mediumOf(disk: GasDisk, star: number, mixture: Mixture): Medium {
  const dust = new Map<number, number>();
  const dustOf = (heat: number) => {
    const band = FREEZING.findIndex((freezing) => heat <= freezing);
    let found = dust.get(band);
    if (found === undefined) {
      found = band < 0 ? 0 : solidsOf(mixture, FREEZING[band]).dust;
      dust.set(band, found);
    }
    return found;
  };
  const metals = metalsOf(mixture);
  const reach = (3 / 16) ** (1 / 3) * (GRAVITY * star) ** (1 / 3);
  const frozen = (FRONT.growth * dustOf(0)) ** (2 / 3);
  const lit = {
    time: Number.NaN,
    heats: { lit: 0, fed: 0 },
    front: 0,
    made: 0,
    share: 0,
    stretch: 0,
  };
  const litAt = (time: number) => {
    if (time !== lit.time) {
      lit.time = time;
      lit.heats = disk.heatsAt(time);
      lit.stretch = disk.radius * (1 + Math.max(0, time) / disk.spreading);
      const far = reach * frozen * time ** (2 / 3);
      lit.share = dustOf(heatOf(lit.heats, far));
      lit.front = reach * (FRONT.growth * lit.share) ** (2 / 3) * time ** (2 / 3);
      lit.made =
        time > 0 && lit.share > 0
          ? ((4 * Math.PI * lit.front ** 2) / (3 * time)) *
            lit.share *
            disk.surfaceAt(lit.front, time)
          : 0;
    }
    return lit;
  };
  return {
    star,
    end: disk.end,
    viscosity: VISCOSITY,
    turbulence: TURBULENCE,
    fill: (place, orbit, time) => {
      const { heats, front, made, share, stretch } = litAt(time);
      place.heat = heatOf(heats, orbit);
      place.height = heightOf(place.heat, orbit, star);
      place.surface = disk.surfaceAt(orbit, time);
      place.surfaceFall = 1 + orbit / stretch;
      place.heatFall = heatFallOf(heats, orbit);
      place.opacity = opacityOf(place.heat, metals);
      const local = dustOf(place.heat);
      place.solids = disk.surfaceAt(orbit, 0) * local;
      if (orbit >= front || made <= 0 || place.surface <= 0) {
        place.flux = 0;
        place.stokes = 0;
        return;
      }
      place.flux = (made * local) / share;
      const pebbles = Math.sqrt(
        (2 * place.flux * place.surface) /
          (Math.sqrt(3) * Math.PI * FRONT.pebbles * orbit * Math.sqrt((GRAVITY * star) / orbit)),
      );
      const headwind = 0.5 * place.height ** 2 * pressureFallOf(place.surfaceFall, place.heatFall);
      place.stokes = ((Math.sqrt(3) / 8) * (FRONT.pebbles / headwind) * pebbles) / place.surface;
    },
  };
}
