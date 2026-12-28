import {
  type Core,
  ironHeatAt,
  ROCK_CONDUCT,
  SULFUR_EARTH,
  thawOf,
  type Warmth,
  warmthOf,
} from "./heat.ts";
import {
  type Form,
  type Interior,
  interiorOf,
  type Layer,
  type Matter,
  rockHeatAt,
  SOLIDUS_REACH,
  solidusAt,
  wrapped,
} from "./interior.ts";
import { waterFrozen } from "./oxygen.ts";
import { RUNNY } from "./parting.ts";
import {
  DENSE_STAR,
  densityOf,
  emberRadius,
  GRAVITY,
  ICE_CONDUCT,
  LIGHT_SPEED,
  meltingAt,
  moltenOf,
  openOf,
  partialOf,
  STAR_LEAST,
  SUN_MASS,
  starborn,
} from "./physics.ts";
import * as Real from "./real.ts";
import { type Within, withinOf } from "./stars.ts";
import { type Band, GASES, type Heats, type Limb, type Physics } from "./types.ts";
import { WATER_TRIPLE } from "./vapor.ts";

export type Stuff =
  | Matter
  | "sea"
  | "water"
  | "air"
  | "hydrogen"
  | "helium"
  | "carbon"
  | "neon"
  | "crust"
  | "neutrons";

export interface Zone {
  stuff: Stuff;
  form: Form | null;
  inner: number;
  outer: number;
  solid: boolean;
  uncharted: boolean;
  stirred: boolean;
  pressure: number | null;
  heat: number | null;
  top: number | null;
}

export type Fuel = "hydrogen" | "helium";

export interface Fire {
  fuel: Fuel;
  inner: number;
  outer: number;
}

export interface Section {
  radius: number;
  zones: Zone[];
  fires: Fire[];
}

interface Polytrope {
  index: number;
  radii: Float64Array;
  heats: Float64Array;
  masses: Float64Array;
}

const UNDER_ICE = 270;
const ICED_SEA_MOST = 375;
const COLD_FORMS: (Form | null)[] = ["Ih", "II"];
const WET_FORMS: [pressure: number, form: Form][] = [
  [208.566e6, "III"],
  [350.1e6, "V"],
  [632.4e6, "VI"],
];
const MOLTEN = 0.5;
const WATER = GASES.indexOf("water");
const SLIGHT_FLOW = 1e-3;
const FUSION_HALVINGS = 40;
const IRON_REACH = 364e9;
const POLY_MOST = 4.5;
const POLY_STEP = 0.004;
const POLY_HALVINGS = 30;
const BURNED = 0.99;
const GAMOW = 42.47;
const FUELS = [
  [1, 1, 0.5],
  [1, 7, 14 / 15],
];
const SUN_CENTRE = 16.0e6;
const SUN_CNO = 0.01;
const HELIUM_FLAME = 0.5;
const SHELL_WIDE = 1.3;
const HELIUM_SHELL = [0.7, 0.9];
const DWARF_HELIUM = 1e-2;
const DWARF_HYDROGEN = [0.493, 3.5, 1.05, 5.84];
const DWARF_NEON = 1.05;
const CRUST = [0.93e3, 1.4, 11.5e3];

const leanest = (values: Float64Array, wanted: number): number => {
  let [low, high] = [0, values.length - 1];
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if (values[middle] < wanted) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return low;
};

const between = (values: Float64Array, places: Float64Array, wanted: number): number => {
  const at = leanest(values, wanted);
  const span = values[at + 1] - values[at];
  const share = span > 0 ? Math.max(0, Math.min(1, (wanted - values[at]) / span)) : 0;
  return places[at] + (places[at + 1] - places[at]) * share;
};

function laneEmden(index: number): Polytrope & { packed: number } {
  const radii = [0];
  const heats = [1];
  const masses = [0];
  let place = 1e-4;
  let heat = 1 - (place * place) / 6;
  let slope = -place / 3;
  const rise = (at: number, value: number, steep: number) => [
    steep,
    -Real.pow(Math.max(value, 0), index) - (2 * steep) / at,
  ];
  while (heat > 0) {
    const step = POLY_STEP * (1 + place);
    const [a1, b1] = rise(place, heat, slope);
    const [a2, b2] = rise(place + step / 2, heat + (step / 2) * a1, slope + (step / 2) * b1);
    const [a3, b3] = rise(place + step / 2, heat + (step / 2) * a2, slope + (step / 2) * b2);
    const [a4, b4] = rise(place + step, heat + step * a3, slope + step * b3);
    const next = heat + (step / 6) * (a1 + 2 * a2 + 2 * a3 + a4);
    const steeper = slope + (step / 6) * (b1 + 2 * b2 + 2 * b3 + b4);
    if (next <= 0) {
      const share = heat / (heat - next);
      place += share * step;
      slope += share * (steeper - slope);
      heat = 0;
    } else {
      place += step;
      heat = next;
      slope = steeper;
    }
    radii.push(place);
    heats.push(heat);
    masses.push(-place * place * slope);
  }
  const edge = place;
  const whole = masses[masses.length - 1];
  return {
    index,
    radii: Float64Array.from(radii, (value) => value / edge),
    heats: Float64Array.from(heats),
    masses: Float64Array.from(masses, (value) => value / whole),
    packed: Real.pow(edge, 3) / (3 * whole),
  };
}

const fitted = new Map<number, Polytrope>();

function polytropeOf(packed: number): Polytrope {
  const key = Math.round(Real.log(Math.max(packed, 1)) * 1000);
  const known = fitted.get(key);
  if (known) {
    return known;
  }
  const sought = Real.exp(key / 1000);
  let [low, high] = [0, POLY_MOST];
  let found = laneEmden(high);
  if (found.packed > sought) {
    for (let halving = 0; halving < POLY_HALVINGS && high - low > 1e-4; halving++) {
      const middle = (low + high) / 2;
      const tried = laneEmden(middle);
      if (tried.packed > sought) {
        high = middle;
        found = tried;
      } else {
        low = middle;
      }
    }
  }
  fitted.set(key, found);
  return found;
}

const reachOf = (poly: Polytrope, share: number): number =>
  share <= 0 ? 0 : share >= 1 ? 1 : between(poly.masses, poly.radii, share);

const heatOf = (poly: Polytrope, reach: number): number =>
  between(poly.radii, poly.heats, Math.max(0, Math.min(1, reach)));

const steepness = (centre: number): number[] =>
  FUELS.map(
    ([one, two, reduced]) =>
      (GAMOW * Real.cbrt(one * one * two * two * reduced) * Real.pow(centre / 1e6, -1 / 3) - 2) / 3,
  );

const [SUN_PP, SUN_CYCLE] = steepness(SUN_CENTRE);
const CNO_EVEN = SUN_CENTRE * Real.pow((1 - SUN_CNO) / SUN_CNO, 1 / (SUN_CYCLE - SUN_PP));

function burnedWithin(poly: Polytrope, centre: number): number {
  const [pp, cno] = steepness(centre);
  const share = 1 / (1 + Real.pow(CNO_EVEN / centre, cno - pp));
  const steep = pp + (cno - pp) * share;
  const power = 2 * poly.index + steep;
  const sums = new Float64Array(poly.radii.length);
  for (let at = 1; at < poly.radii.length; at++) {
    const [inner, outer] = [poly.radii[at - 1], poly.radii[at]];
    const made = (reach: number, heat: number) => Real.pow(heat, power) * reach * reach;
    sums[at] =
      sums[at - 1] +
      ((made(inner, poly.heats[at - 1]) + made(outer, poly.heats[at])) / 2) * (outer - inner);
  }
  const whole = sums[sums.length - 1];
  return whole > 0 ? between(sums, poly.radii, BURNED * whole) : 0;
}

const zone = (stuff: Stuff, inner: number, outer: number, rest: Partial<Zone> = {}): Zone => ({
  stuff,
  form: null,
  inner,
  outer,
  solid: false,
  uncharted: false,
  stirred: false,
  pressure: null,
  heat: null,
  top: null,
  ...rest,
});

function pressedAt(inner: number, outer: number, foot: number, top: number, at: number): number {
  const span = outer * outer - inner * inner;
  return span > 0 ? foot - ((foot - top) * (at * at - inner * inner)) / span : foot;
}

function split(zones: Zone[], at: number, change: (zone: Zone) => Partial<Zone>): Zone[] {
  return zones.flatMap((each, index) => {
    const top = zones[index + 1]?.pressure ?? 0;
    if (at <= each.inner || at >= each.outer) {
      return [each];
    }
    const pressure =
      each.pressure === null ? null : pressedAt(each.inner, each.outer, each.pressure, top, at);
    const lower = { ...each, outer: at };
    const upper = { ...each, inner: at, pressure };
    return [lower, { ...upper, ...change(upper) }];
  });
}

function radiusAt(zones: Zone[], pressure: number): number | null {
  for (let index = zones.length - 1; index >= 0; index--) {
    const { inner, outer, pressure: foot } = zones[index];
    const top = zones[index + 1]?.pressure ?? 0;
    if (foot !== null && pressure >= top && pressure <= foot) {
      const share = foot > top ? (foot - pressure) / (foot - top) : 0;
      return Math.sqrt(inner * inner + share * (outer * outer - inner * inner));
    }
  }
  return null;
}

function opened(zones: Zone[], heat: number): Zone[] {
  const bed = zones.findLast(({ stuff }) => stuff !== "ice" && stuff !== "sea")?.outer ?? 0;
  const frozen = heat > ICED_SEA_MOST ? null : radiusAt(zones, waterFrozen(heat));
  const floor = Math.max(bed, frozen ?? bed);
  return split(zones, floor, () => ({})).map((each) =>
    each.stuff === "ice" && each.inner >= floor
      ? { ...each, stuff: "sea", form: null, solid: false, stirred: true, heat, top: heat }
      : each,
  );
}

function wetted(zones: Zone[]): Zone[] {
  const base = zones.find(({ stuff }) => stuff === "sea")?.inner;
  if (base === undefined) {
    return zones;
  }
  const under = (each: Zone) =>
    each.stuff === "ice" && each.outer <= base && COLD_FORMS.includes(each.form);
  const cut = WET_FORMS.reduce((each, [pressure]) => {
    const at = radiusAt(each, pressure);
    return at !== null && each.some((zone) => under(zone) && at > zone.inner && at < zone.outer)
      ? split(each, at, () => ({}))
      : each;
  }, zones);
  return cut.map((each, index) => {
    if (!under(each)) {
      return each;
    }
    const middle = ((each.pressure ?? 0) + (cut[index + 1]?.pressure ?? 0)) / 2;
    const form = WET_FORMS.findLast(([pressure]) => middle >= pressure)?.[1] ?? WET_FORMS[0][1];
    return { ...each, form };
  });
}

function joined(zones: Zone[]): Zone[] {
  return zones.reduce<Zone[]>((kept, next) => {
    const last = kept[kept.length - 1];
    if (next.outer <= next.inner) {
      return kept;
    }
    if (
      last !== undefined &&
      last.stuff === next.stuff &&
      last.form === next.form &&
      last.solid === next.solid &&
      last.uncharted === next.uncharted &&
      last.stirred === next.stirred
    ) {
      kept[kept.length - 1] = { ...last, outer: next.outer, top: next.top };
    } else {
      kept.push(next);
    }
    return kept;
  }, []);
}

function asWarmAsRock(
  { sulfur = SULFUR_EARTH }: Physics,
  rock: Layer | undefined,
  warmth: Warmth | null,
): Pick<Core, "heat" | "frozen" | "stirring"> | null {
  if (rock === undefined || warmth?.mantle == null) {
    return null;
  }
  const heat = rockHeatAt(warmth.mantle, rock.pressure);
  return { heat, frozen: heat < thawOf(sulfur, rock.pressure, rock.pressure) ? 1 : 0, stirring: 0 };
}

function solidSection(physics: Physics, inside: Interior, warmth: Warmth | null): Section {
  let zones = inside.strata.map((stratum, index) =>
    zone(stratum.matter, inside.strata[index - 1]?.radius ?? 0, stratum.radius, {
      form: stratum.form,
      solid: true,
      pressure: index === 0 ? inside.centre : stratum.pressure,
    }),
  );
  const heart = inside.layers.find(({ matter }) => matter === "iron")?.radius ?? 0;
  const rock = inside.layers.find(({ matter }) => matter === "rock");
  const iced = inside.layers.some(({ matter }) => matter === "ice");
  const core = warmth?.core ?? asWarmAsRock(physics, rock, warmth);
  if (heart > 0) {
    const frozen = heart * Math.min(1, core?.frozen ?? 0);
    const stirred = (core?.stirring ?? 0) > 0;
    zones = split(zones, frozen, () => ({})).map((each) =>
      each.stuff !== "iron"
        ? each
        : each.outer <= frozen
          ? { ...each, solid: true, stirred: false }
          : { ...each, solid: false, stirred },
    );
  }
  if (rock !== undefined && warmth?.mantle != null) {
    const floor = rock.radius - warmth.lid;
    const stirring = floor > heart;
    zones = zones.map((each) => (each.stuff === "rock" ? { ...each, stirred: stirring } : each));
    if (stirring) {
      zones = split(zones, floor, (each) => ({ stirred: each.stuff !== "rock" && each.stirred }));
    }
    if (moltenOf(physics) >= MOLTEN) {
      zones = zones.map((each) =>
        each.stuff === "rock" && each.inner >= floor - 1e-6 * rock.radius
          ? { ...each, solid: false, stirred: true }
          : each,
      );
    }
  }
  const sea = warmth?.sea ?? null;
  if (sea !== null && iced) {
    const roof = physics.radius - sea.roof;
    const base = roof - sea.depth;
    zones = split(
      split(zones, base, () => ({})),
      roof,
      () => ({}),
    );
    zones = zones.map((each) =>
      each.stuff === "ice" && each.inner >= base && each.outer <= roof
        ? { ...each, stuff: "sea", form: null, solid: false, stirred: true }
        : each,
    );
  }
  const pressureTop = (index: number) => zones[index + 1]?.pressure ?? 0;
  const mantle = warmth?.mantle ?? null;
  const cold = iced ? Math.max(physics.heat, UNDER_ICE) : physics.heat;
  const rockFloor = rock?.radius ?? 0;
  const lidFloor = warmth === null ? rockFloor : rockFloor - warmth.lid;
  zones = zones.map((each, index) => {
    const foot = each.pressure ?? 0;
    const above = pressureTop(index);
    if (each.stuff === "iron" && core !== null) {
      const seam = rock?.pressure ?? above;
      return {
        ...each,
        heat: ironHeatAt(core.heat, seam, foot),
        top: ironHeatAt(core.heat, seam, above),
      };
    }
    if (each.stuff === "rock" && mantle !== null) {
      const lidded = each.inner >= lidFloor - 1e-6 * rockFloor;
      const span = Math.max(rockFloor - lidFloor, 1e-9);
      const lidHeat = (at: number) => cold + ((mantle - cold) * (rockFloor - at)) / span;
      return lidded
        ? { ...each, heat: lidHeat(each.inner), top: lidHeat(each.outer) }
        : { ...each, heat: rockHeatAt(mantle, foot), top: rockHeatAt(mantle, above) };
    }
    if (each.stuff === "sea" && sea !== null) {
      return { ...each, heat: sea.heat, top: sea.heat };
    }
    return each;
  });
  const outermost = zones[zones.length - 1];
  if (outermost !== undefined && outermost.top === null) {
    zones[zones.length - 1] = { ...outermost, top: physics.heat };
  }
  if (zones[zones.length - 1]?.stuff === "ice" && openOf(physics) > 0) {
    zones = opened(zones, Math.max(physics.heat, WATER_TRIPLE[0]));
  }
  if (sea !== null && iced) {
    zones = zones.map((each) =>
      each.stuff === "ice" && each.inner >= physics.radius - sea.roof - 1
        ? { ...each, heat: sea.heat, top: physics.heat }
        : each,
    );
  }
  return { radius: physics.radius, zones: joined(wetted(zones)), fires: [] };
}

function bandedZones(
  zones: Zone[],
  stuff: Stuff,
  bands: Band[],
  tell: (
    each: Zone,
    band: Band,
    heatAt: (radius: number) => number,
    above: number,
  ) => Partial<Zone>,
): Zone[] {
  const own = zones.filter((each) => each.stuff === stuff);
  if (own.length === 0 || bands.length === 0) {
    return zones;
  }
  const [inner, outer] = [own[0].inner, own[own.length - 1].outer];
  const [low, wide] = [Real.pow(inner, 3), Real.pow(outer, 3) - Real.pow(inner, 3)];
  const edges = bands.map(({ share }) => Real.cbrt(low + share * wide));
  const cut = edges.slice(0, -1).reduce((each, at) => split(each, at, () => ({})), zones);
  return cut.map((each, index) => {
    if (each.stuff !== stuff) {
      return each;
    }
    const middle = (each.inner + each.outer) / 2;
    const at = Math.max(
      0,
      edges.findIndex((edge) => edge >= middle),
    );
    const [foot, top] = [at > 0 ? edges[at - 1] : inner, edges[at]];
    const band = bands[at];
    const heatAt = (radius: number) =>
      band.foot + ((band.top - band.foot) * (radius - foot)) / (top - foot);
    return { ...each, ...tell(each, band, heatAt, cut[index + 1]?.pressure ?? 0) };
  });
}

function crusted(zones: Zone[], ground: number, flow: number): Zone[] {
  const last = zones[zones.length - 1];
  const firm = solidusAt(0);
  if (last.stuff !== "rock" || last.solid || ground >= firm || last.top === null) {
    return zones;
  }
  const thick = (ROCK_CONDUCT * (last.top - ground)) / Math.max(flow, SLIGHT_FLOW);
  const foot = Math.max(last.inner, last.outer - thick);
  return split(zones, foot, () => ({ form: "upper", solid: true, stirred: false, heat: last.top }));
}

function flooredBy(zones: Zone[], physics: Physics): Zone[] {
  const last = zones[zones.length - 1];
  if (last.stuff !== "rock" || !last.solid || moltenOf(physics) < MOLTEN) {
    return zones;
  }
  const melts = meltingAt(physics.air, partialOf(physics, WATER));
  const deep = Math.min(last.heat ?? melts, melts);
  const firm = (melts - deep) / Math.max(physics.heat - deep, 1);
  const foot = last.inner + Math.min(1, firm) * (last.outer - last.inner);
  return split(zones, foot, () => ({})).map((each) =>
    each.stuff !== "rock" || each.outer <= last.inner
      ? each
      : each.inner >= foot
        ? {
            ...each,
            form: null,
            solid: false,
            stirred: true,
            heat: Math.max(last.heat ?? melts, melts),
          }
        : { ...each, top: melts },
  );
}

function skinOf(ground: number, flow: number): number {
  const across = Real.log(Math.max(WATER_TRIPLE[0] / ground, 1));
  return (ICE_CONDUCT * across) / Math.max(flow, SLIGHT_FLOW);
}

function growingSection(physics: Physics, inside: Interior, heats: Heats): Section {
  const { core, rock, mix, sea } = heats;
  let zones = inside.strata.map((stratum, index) =>
    zone(stratum.matter, inside.strata[index - 1]?.radius ?? 0, stratum.radius, {
      form: stratum.form,
      solid: true,
      pressure: index === 0 ? inside.centre : stratum.pressure,
      heat: stratum.matter === "ice" ? (sea?.heat ?? null) : null,
      top: stratum.matter === "ice" ? (sea?.heat ?? null) : null,
    }),
  );
  zones = bandedZones(zones, "rock", rock, (each, { melt }, heatAt, above) => {
    const molten = melt > RUNNY;
    return {
      form: molten ? null : each.form,
      solid: !molten,
      stirred: molten,
      heat: rockHeatAt(heatAt(each.inner), each.pressure ?? 0),
      top: rockHeatAt(heatAt(each.outer), above),
    };
  });
  zones = bandedZones(zones, "blend", mix, (each, _, heatAt) => ({
    heat: heatAt(each.inner),
    top: heatAt(each.outer),
  }));
  zones = flooredBy(crusted(zones, physics.heat, heats.flow), physics);
  if (core !== null) {
    zones = zones.map((each, index) => {
      if (each.stuff !== "iron") {
        return each;
      }
      const [foot, above] = [each.pressure ?? 0, zones[index + 1]?.pressure ?? 0];
      const seam = rockHeatAt(core, above);
      const molten = seam > thawOf(physics.sulfur ?? SULFUR_EARTH, above, above);
      const heat = ironHeatAt(seam, above, foot);
      return { ...each, solid: !molten, stirred: molten, heat, top: seam };
    });
  }
  const bed = zones.findLast(({ stuff }) => stuff !== "ice")?.outer ?? 0;
  if (sea !== null && sea.melt > 0 && bed < physics.radius) {
    const open = openOf(physics) > 0;
    const deep = physics.radius - bed;
    const thick = Math.max((1 - sea.melt) * deep, Math.min(deep, skinOf(physics.heat, heats.flow)));
    const roof = physics.radius - (open ? 0 : thick);
    const warm = Math.max(sea.heat, WATER_TRIPLE[0]);
    zones = opened(
      split(zones, roof, () => ({})),
      warm,
    ).map((each) =>
      each.stuff === "sea" && each.inner >= roof
        ? { ...each, stuff: "ice", form: "Ih", solid: true, stirred: false, heat: WATER_TRIPLE[0] }
        : each,
    );
  }
  const outermost = zones[zones.length - 1];
  zones[zones.length - 1] = { ...outermost, top: physics.heat };
  return { radius: physics.radius, zones: joined(wetted(zones)), fires: [] };
}

function veiledSection(physics: Physics, limb: Limb, under: Section): Section {
  const { radius, air, heat } = physics;
  const over = zone("air", radius, limb.radius, { pressure: air, heat, top: limb.heat });
  return { ...under, radius: limb.radius, zones: [...under.zones, over] };
}

interface Fusion {
  warm: (pressure: number) => number;
  melts: (pressure: number) => number;
  reach: number;
}

function fused(each: Zone, foot: number, top: number, { warm, melts, reach }: Fusion): Zone[] {
  const molten = (pressure: number) => warm(pressure) > melts(pressure);
  const charted = Math.min(foot, reach);
  const marks = [foot];
  if (foot > reach && reach > top && molten(reach)) {
    marks.push(reach);
  }
  if (charted > top && molten(charted) !== molten(top)) {
    let [low, high] = [top, charted];
    for (let cut = 0; cut < FUSION_HALVINGS; cut++) {
      const middle = (low + high) / 2;
      if (molten(middle) === molten(top)) {
        low = middle;
      } else {
        high = middle;
      }
    }
    marks.push((low + high) / 2);
  }
  marks.push(top);
  const radiusOf = (pressure: number) =>
    pressure === top
      ? each.outer
      : Math.sqrt(
          each.inner * each.inner +
            ((foot - pressure) / (foot - top)) *
              (each.outer * each.outer - each.inner * each.inner),
        );
  return marks.slice(1).map((above, index) => {
    const under = marks[index];
    const uncharted = above >= reach && warm(above) > melts(reach);
    const solid = above >= reach || !molten((Math.min(under, reach) + above) / 2);
    return {
      ...each,
      form: solid ? each.form : null,
      inner: radiusOf(under),
      outer: radiusOf(above),
      solid,
      uncharted,
      stirred: !solid,
      pressure: under,
      heat: warm(under),
      top: warm(above),
    };
  });
}

function fluidSection(physics: Physics, inside: Interior): Section {
  const { strata, centre } = inside;
  const bed = strata.findIndex(({ heat }) => heat !== null);
  const { pressure: joint, heat: foot } = strata[bed] ?? { pressure: 0, heat: null };
  const footOf = (index: number) => (index === 0 ? centre : strata[index].pressure);
  const warm = foot ?? 0;
  const potential = warm / rockHeatAt(1, joint);
  const seam = strata.find(({ matter }) => matter === "rock")?.pressure ?? joint;
  const rocky = strata.some(({ matter }) => matter === "rock");
  const ironTop = rocky ? rockHeatAt(potential, seam) : warm;
  const sulfur = physics.sulfur ?? SULFUR_EARTH;
  const rock: Fusion = {
    warm: (pressure) => rockHeatAt(potential, pressure),
    melts: solidusAt,
    reach: SOLIDUS_REACH,
  };
  const iron: Fusion = {
    warm: (pressure) => ironHeatAt(ironTop, seam, pressure),
    melts: (pressure) => thawOf(sulfur, pressure, seam),
    reach: IRON_REACH,
  };
  const zones = strata.flatMap((stratum, index) => {
    const stuff: Stuff = stratum.matter === "ice" ? "water" : stratum.matter;
    const under = footOf(index);
    const laid = zone(stuff, strata[index - 1]?.radius ?? 0, stratum.radius, {
      form: stratum.form,
      pressure: under,
    });
    const above = index === strata.length - 1 ? 0 : strata[index + 1].pressure;
    if (stuff === "rock" || stuff === "iron") {
      return fused(laid, under, above, stuff === "rock" ? rock : iron);
    }
    return [
      {
        ...laid,
        stirred: stratum.form !== "still",
        heat: stratum.heat,
        top: index === strata.length - 1 ? inside.skin : strata[index + 1].heat,
      },
    ];
  });
  return { radius: physics.radius, zones: joined(zones), fires: [] };
}

function starSection(physics: Physics, within: Within): Section {
  const { radius, mass } = physics;
  const packed = densityOf(mass, radius);
  const poly = polytropeOf(within.dense / packed);
  const heatAt = (reach: number) => Math.max(physics.heat, within.heat * heatOf(poly, reach));
  const spentMass = within.spent * mass;
  const degenerate = within.dense > DENSE_STAR[0];
  const spent =
    within.spent <= 0
      ? 0
      : Math.min(
          radius,
          degenerate ? emberRadius(spentMass) : radius * reachOf(poly, within.spent),
        );
  const stirredCore =
    within.core <= 0
      ? 0
      : within.core <= within.spent
        ? spent * Real.cbrt(within.core / within.spent)
        : radius * reachOf(poly, within.core);
  const floor = within.floor >= 1 ? radius : radius * Math.max(0, within.floor);
  const marks = [...new Set([0, spent, stirredCore, floor, radius])]
    .filter((mark) => mark >= 0 && mark <= radius)
    .sort((left, right) => left - right);
  const pieces = marks.slice(1).map((outer, index) => {
    const inner = marks[index];
    const middle = (inner + outer) / 2;
    return zone(middle < spent ? "helium" : "hydrogen", inner, outer, {
      stirred: middle < stirredCore || middle > floor,
      heat: heatAt(inner / radius),
      top: heatAt(outer / radius),
    });
  });
  const zones = joined(pieces);
  const fires: Fire[] = [];
  const shell = (fuel: Fuel, inner: number, outer: number) => {
    if (outer > inner) {
      fires.push({ fuel, inner, outer: Math.min(radius, outer) });
    }
  };
  if (within.stage === "prime") {
    shell("hydrogen", 0, radius * burnedWithin(poly, within.heat));
  } else if (within.stage !== "young" && spent > 0) {
    if (within.stage === "helium") {
      shell(
        "helium",
        0,
        stirredCore > 0 && stirredCore < spent ? stirredCore : HELIUM_FLAME * spent,
      );
    }
    if (within.stage === "last") {
      shell("helium", HELIUM_SHELL[0] * spent, HELIUM_SHELL[1] * spent);
    }
    shell("hydrogen", spent, SHELL_WIDE * spent);
  }
  return { radius, zones, fires };
}

function emberSection(physics: Physics, within: Within): Section {
  const { radius, mass } = physics;
  const suns = mass / SUN_MASS;
  const poly = polytropeOf(within.dense / densityOf(mass, radius));
  const [light, lightLog, heavy, heavyLog] = DWARF_HYDROGEN;
  const hydrogen = Real.pow(
    10,
    -(lightLog + ((heavyLog - lightLog) * (suns - light)) / (heavy - light)),
  );
  const helium = radius * reachOf(poly, 1 - DWARF_HELIUM);
  const skin = radius * reachOf(poly, 1 - Math.min(hydrogen, DWARF_HELIUM / 2));
  return {
    radius,
    zones: [
      zone(suns > DWARF_NEON ? "neon" : "carbon", 0, helium),
      zone("helium", helium, skin),
      zone("hydrogen", skin, radius, { top: physics.heat }),
    ],
    fires: [],
  };
}

function pulsarSection(physics: Physics): Section {
  const { radius, mass } = physics;
  const [thick, suns, wide] = CRUST;
  const bent = (weight: number, across: number) =>
    (across * across * (1 - (2 * GRAVITY * weight) / (across * Real.pow(LIGHT_SPEED, 2)))) / weight;
  const crust = Math.min(radius / 2, (thick * bent(mass, radius)) / bent(suns * SUN_MASS, wide));
  return {
    radius,
    zones: [
      zone("neutrons", 0, radius - crust),
      zone("crust", radius - crust, radius, { solid: true, top: physics.heat }),
    ],
    fires: [],
  };
}

export function sectionOf(physics: Physics, host: Physics | null): Section | null {
  if (starborn(physics) && physics.mass >= STAR_LEAST) {
    const within = withinOf(physics);
    if (within === null) {
      return null;
    }
    if (within.stage === "pulsar") {
      return pulsarSection(physics);
    }
    if (within.stage === "ember") {
      return emberSection(physics, within);
    }
    return starSection(physics, within);
  }
  const inside = interiorOf(physics);
  if (inside === null || inside.strata.length === 0) {
    return null;
  }
  if (wrapped(physics)) {
    return fluidSection(physics, inside);
  }
  const { limb, heats } = physics;
  const under =
    heats === undefined
      ? solidSection(physics, inside, warmthOf(physics, host))
      : growingSection(physics, inside, heats);
  return limb === undefined ? under : veiledSection(physics, limb, under);
}
