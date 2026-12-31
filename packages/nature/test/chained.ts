import { cloudOf } from "../src/cloud.ts";
import { pressureFallOf } from "../src/cores.ts";
import type { Dust } from "../src/dust.ts";
import { type Forming, type FormingSetup, formingOf, type Given } from "../src/forming.ts";
import type { GasDisk } from "../src/nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  EARTH_MASS,
  GAS_WEIGHT,
  GRAVITY,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import { aroundOf } from "../src/viscous.ts";

const AU = ASTRONOMICAL_UNIT;
const MY = 1e6 * YEAR;
const NEAR = 1e-4;
const INNER = 0.1 * AU;
export const EDGE_ENDS = 1.15 * INNER;

interface Quiet {
  inner: number;
  end: number;
  viscosity: number;
  viscosityAt?(orbit: number): number;
  surfaceAt(orbit: number, time: number): number;
  heatAt(orbit: number, time: number): number;
  stokes: number;
  fluxAt(time: number): number;
  leftAt?(orbit: number): number;
  seen?(orbit: number, thinned: number): void;
}
type Start = Given["start"];
export type Chained = Pick<Forming, "bodies" | "small" | "merged" | "fallen" | "catches"> & {
  back: number;
};

const widthOf = (heat: number, orbit: number) =>
  Math.sqrt((heat * BOLTZMANN * orbit) / (GRAVITY * SUN_MASS * GAS_WEIGHT * DALTON));
const heatFor = (height: number, orbit: number) =>
  (height * height * GRAVITY * SUN_MASS * GAS_WEIGHT * DALTON) / (orbit * BOLTZMANN);
const fallOf = (at: (orbit: number) => number, orbit: number) => {
  const [low, high] = [at(orbit * (1 - NEAR)), at(orbit * (1 + NEAR))];
  return low > 0 && high > 0 ? Math.log(low / high) / Math.log((1 + NEAR) / (1 - NEAR)) : 0;
};

function chainedIn(
  quiet: Quiet,
  start: Start,
  luck: number,
  watch: FormingSetup["watch"] = () => {},
): Chained {
  const { inner, end, viscosity, viscosityAt, surfaceAt, heatAt, stokes, fluxAt } = quiet;
  const { leftAt = () => 1, seen } = quiet;
  const read = (orbit: number, time: number) => ({
    surface: surfaceAt(orbit, time),
    heat: heatAt(orbit, time),
    surfaceFall: fallOf((at) => surfaceAt(at, time), orbit),
    heatFall: fallOf((at) => heatAt(at, time), orbit),
  });
  let passed: { orbit: number; share: number }[] = [];
  let [fed, back] = [0, 0];
  const passing = (orbit: number, time: number) =>
    passed.reduce((left, one) => (one.orbit > orbit ? left * (1 - one.share) : left), fluxAt(time));
  const dust: Dust = {
    time: 0,
    far: 1000 * AU,
    books: { landed: 0, turned: 0, fallen: 0, beyond: 0, blown: 0, taken: 0 },
    advance: (until, stops = []) => {
      passed = stops.map(({ orbit, share, isolated }) => ({ orbit, share: isolated ? 1 : share }));
      const [span, middle] = [until - fed, (until + fed) / 2];
      back = Math.max(back, -span);
      fed = until;
      return stops.map(({ orbit, share }) => share * passing(orbit, middle) * span);
    },
    held: () => 0,
    solidAt: () => 0,
    stokesAt: () => 0,
    grainsAt: () => ({ solid: 0, largest: 0, steep: 3.5 }),
    bed: () => ({ time: 0, rows: new Float32Array() }),
    leftAt: () => 1,
    dipAt: () => undefined,
    madeIn: () => ({ mass: 0, water: 0, cold: 0, heat: 0, body: 1 }),
    iceAt: () => 0,
  };
  const mediumOf: Given["mediumOf"] = (beside) => ({
    star: SUN_MASS,
    end,
    beside,
    viscosity,
    flow: 1,
    turbulence: viscosity,
    evenly: true,
    ...(viscosityAt === undefined ? {} : { viscosityAt }),
    aroundAt: (orbit, time, stretch, thinned) =>
      aroundOf((share) => thinned * surfaceAt(share * orbit, time), stretch),
    fill: (place, orbit, time) => {
      if (beside.flow < Number.POSITIVE_INFINITY) {
        seen?.(orbit, beside.thinned);
      }
      const here = read(orbit, time);
      const isDrifting = here.surface > 0 && pressureFallOf(here.surfaceFall, here.heatFall) > 0;
      Object.assign(place, here, {
        surface: here.surface * beside.thinned,
        height: widthOf(heatAt(orbit, time), orbit),
        opacity: 0.1,
        size: 0,
        bulk: 3000,
        solids: 0,
        stokes,
        flux: isDrifting ? passing(orbit, time) : 0,
      });
    },
  });
  const disk = {
    inner,
    rim: 1000 * AU,
    outer: 1000 * AU,
    end,
    level: { held: 1, taken: [], advance: () => {} },
    readAt: (orbit: number, time: number, place: object) => Object.assign(place, read(orbit, time)),
    flowAt: () => 0,
    afresh: () => ({
      ...disk,
      readAt: (orbit: number, time: number, place: object) => {
        const { surface, ...rest } = read(orbit, time);
        return Object.assign(place, rest, { surface: surface * leftAt(orbit) });
      },
    }),
  } as unknown as GasDisk;
  const made = formingOf(disk, SUN_MASS, cloudOf(3), {
    luck,
    given: { start, dust, mediumOf },
    watch,
  });
  return { ...made, back };
}

const rowOf = (earths: number[], first: number, apart: number): Start =>
  earths.map((mass, index) => ({ mass: mass * EARTH_MASS, orbit: first * AU * apart ** index }));

export function heldAtDeadZone(
  earths: number[],
  height: number,
  years = 6e4,
  beyond?: { orbit: number; fuller: number },
): Chained {
  const heat = heatFor(height, AU);
  const leftAt = (orbit: number) => (beyond && orbit < beyond.orbit / 2 ? 1 / beyond.fuller : 1);
  const risen = (orbit: number) => {
    const x = Math.min(1, Math.max(0, (1.15 - orbit / AU) / 0.22));
    return 100 ** (-x * x * (3 - 2 * x));
  };
  return chainedIn(
    {
      inner: 0.5 * AU,
      end: years * YEAR,
      viscosity: 5e-4,
      viscosityAt: (orbit) =>
        5e-4 * 100 ** Math.min(1, Math.max(0, 0.5 + (1 - orbit / AU) / (1.2 * height))),
      surfaceAt: (orbit) =>
        (((2e-4 * SUN_MASS) / (AU * AU)) * (orbit / AU) ** -1.5 * risen(orbit)) / leftAt(orbit),
      heatAt: () => heat,
      stokes: 0,
      fluxAt: () => 0,
      leftAt,
    },
    [
      ...rowOf(earths, 1.2, 2 ** (2 / 3) * 1.03),
      ...(beyond ? [{ mass: 1e-5 * EARTH_MASS, orbit: beyond.orbit }] : []),
    ],
    1,
  );
}

export function bareRow(luck: number): Chained {
  return chainedIn(
    {
      inner: 2 * AU,
      end: 10 * MY,
      viscosity: 1e-3,
      surfaceAt: () => 0,
      heatAt: (orbit) => heatFor(0.04, orbit),
      stokes: 0,
      fluxAt: () => 0,
    },
    rowOf([1, 1, 1, 1, 1], 0.5, 1.09),
    luck,
  );
}

export function closingThree(luck: number): Chained {
  return chainedIn(
    {
      inner: INNER,
      end: 3e5 * YEAR,
      viscosity: 1e-3,
      surfaceAt: (orbit) => 1.7e3 * (AU / orbit),
      heatAt: (orbit) => heatFor(0.04, orbit),
      stokes: 0,
      fluxAt: () => 0,
    },
    rowOf([1, 3, 9], 1, 1.35),
    luck,
  );
}

export function closingFrom(ratio: number, speck?: number, first = 1): Chained {
  const pair = rowOf([1, 5], first, ratio ** (2 / 3));
  const beside = speck === undefined ? [] : [{ mass: 3e3, orbit: speck * AU }];
  return chainedIn(
    {
      inner: INNER,
      end: 2e4 * YEAR,
      viscosity: 1e-3,
      surfaceAt: (orbit) => 1.7e3 * (AU / orbit),
      heatAt: (orbit) => heatFor(0.04, orbit),
      stokes: 0,
      fluxAt: () => 0,
    },
    [...pair, ...beside].sort((one, other) => one.orbit - other.orbit),
    1,
  );
}

export function misreadLosses(): { asked: number; most: number } {
  const leftAt = (orbit: number) => (orbit > INNER ? 1 / (1 + (orbit / AU) ** 4) : 1);
  let [asked, most] = [0, 0];
  chainedIn(
    {
      inner: INNER,
      end: 1e5 * YEAR,
      viscosity: 1e-3,
      surfaceAt: (orbit) => (orbit > INNER ? 1.7e4 * (AU / orbit) : 0),
      heatAt: (orbit) => heatFor(0.04, orbit),
      stokes: 0,
      fluxAt: () => 0,
      leftAt,
      seen: (orbit, thinned) => {
        asked += 1;
        most = Math.max(most, Math.abs(thinned / leftAt(orbit) - 1));
      },
    },
    [...rowOf([1], 0.08, 1), ...rowOf([5], 1, 1)],
    1,
  );
  return { asked, most };
}

const edged = (orbit: number) => (orbit > INNER ? Math.tanh((orbit - INNER) / (0.05 * INNER)) : 0);

export function pebbledChain(run: number, luck = run + 1, watch?: FormingSetup["watch"]): Chained {
  const random = createRandom(run + 1);
  const start = Array.from({ length: 25 }, (_, index) => ({
    mass: 0.01 * EARTH_MASS,
    orbit: 0.5 * AU * 6 ** ((index + 0.5 * (random.next() - 0.5)) / 24),
  }));
  return chainedIn(
    {
      inner: INNER,
      end: 3 * MY,
      viscosity: 1e-4,
      surfaceAt: (orbit, time) =>
        6100 * Math.sqrt(AU / orbit) * Math.exp(-time / MY) * edged(orbit),
      heatAt: (orbit) => heatFor(0.04, orbit),
      stokes: 3e-3,
      fluxAt: (time) => ((200 * EARTH_MASS) / MY) * Math.exp(-time / MY),
    },
    start,
    luck,
    watch,
  );
}

const HALF = Math.log10(0.5);
const under = (x: number) => 0.5 - Math.atan(x) / Math.PI;

function bitschHeat(r: number, rate: number): number {
  let parts: [number, number, number][];
  let near: [number, number];
  let far: [number, number];
  let mu: number;
  let [inner, outer] = [6 / 7, 4 / 7];
  if (rate > 1.75e-8) {
    mu = Math.log10(rate / 3.5e-8);
    const high = rate > 3.5e-8;
    parts = [
      [410 * 1.175, high ? 1.3 * 1.2 : 3 * 0.9, 0],
      [650 * 1.15, (high ? 1.8 : 2.1) * 1.15, 0],
      [185 * 1.025, (high ? 1.4 : 1.176) * 1.05, 0],
    ];
    near = [
      3 * (1.832 ** mu + 0.15 + (high ? 0.55 : -0.4) * mu * mu),
      2.6 * (1.832 ** mu + 0.1666 + (high ? 0.666 : -0.5) * mu * mu),
    ];
    const at = 8.3 * (1.372 ** mu + 0.2 + (high ? 1 : -1.5) * mu * mu);
    far = [at, at];
    inner += Math.log10(1.5) / 4;
  } else {
    const low = rate <= 8.75e-9;
    mu = Math.log10(rate / (low ? 8.75e-9 : 1.75e-8));
    const more = (value: number) => (low ? value ** HALF : 1);
    parts = [
      [410 * 2.7 ** HALF * 1.175 * more(9.6), low ? 2.8 : 9.6, 0],
      [650 * (2.1 * 1.15) ** HALF * 1.15 * more(28.5), low ? 2.7 : 28.5, 0],
      [185 * (1.176 * 1.05) ** HALF * 1.025 * more(1.98), low ? 1.71 : 1.98, 0],
    ];
    const square = HALF * HALF;
    near = [
      3 * (1.832 ** HALF + (0.15 - 0.4 * square) * more(2.8)) * (low ? 3 : 2.8) ** mu,
      2.6 * (1.832 ** HALF + (0.1666 - 0.5 * square) * more(4.8)) * (low ? 5 : 4.8) ** mu,
    ];
    const wide = 1.372 ** HALF;
    far = [
      8.3 * (wide + (0.2 - 1.5 * square) * more(4)) * (low ? 0.1 - 2 * mu : 4) ** mu,
      8.3 * (wide + (0.2 - 1.5 * square) * more(4.5)) * (low ? 0.2 - 2 * mu : 4.5) ** mu,
    ];
    inner += low ? 0 : (Math.log10(1.5) / 4) * (1 - mu / HALF);
    outer += low ? HALF / 8 : mu / 8;
  }
  parts[0][2] = r ** -inner * under(r - near[0]);
  parts[1][2] = r ** (-8 / 7) * under(near[1] - r) * under(r - far[0]);
  parts[2][2] = r ** -outer * under(far[1] - r);
  return parts.reduce((sum, [heat, base, shape]) => sum + heat * base ** mu * shape, 0);
}

export function wanderedChain(run: number, luck = run + 1, watch?: FormingSetup["watch"]): Chained {
  const random = createRandom(run + 1);
  const count = 20 + Math.floor(11 * random.next());
  const masses = Array.from({ length: count }, () => 0.1 + 4.4 * random.next());
  const scale = (60 * EARTH_MASS) / masses.reduce((sum, mass) => sum + mass, 0);
  const start: Start = [];
  let orbit = 5 * AU;
  for (const [index, mass] of masses.entries()) {
    start.push({ mass: mass * scale, orbit });
    const both = (mass + (masses[index + 1] ?? mass)) * scale;
    const half = 2.5 * Math.cbrt(both / (3 * SUN_MASS));
    orbit *= (1 + half) / (1 - half);
  }
  const rateAt = (time: number) =>
    10 ** (-8 - 1.4 * Math.log10((Math.min(time, 5 * MY) / YEAR + 1e5) / 1e6));
  const heatAt = (at: number, time: number) => bitschHeat(at / AU, rateAt(time));
  return chainedIn(
    {
      inner: INNER,
      end: 5.1 * MY,
      viscosity: 5.4e-3,
      surfaceAt: (at, time) => {
        const left = time > 5 * MY ? Math.exp((5 * MY - time) / (1e4 * YEAR)) : 1;
        const height = widthOf(heatAt(at, time), at);
        const turn = Math.sqrt((GRAVITY * SUN_MASS) / at ** 3);
        const flow = (left * rateAt(time) * SUN_MASS) / YEAR;
        return (flow * edged(at)) / (3 * Math.PI * 5.4e-3 * height * height * at * at * turn);
      },
      heatAt,
      stokes: 0,
      fluxAt: () => 0,
    },
    start,
    luck,
    watch,
  );
}

export function sweptUp(earths: number, apart: number, from = 0.75): Chained {
  const heat = heatFor(0.03, AU);
  const first = 1e4 * YEAR;
  const edgeAt = (time: number) => 0.6 * AU * (Math.max(first, time) / first) ** 0.2;
  const start: Start = [{ mass: 5 * EARTH_MASS, orbit: 0.62 * AU }];
  for (let orbit = from * AU; orbit < 2 * from * AU; orbit *= apart) {
    start.push({ mass: earths * EARTH_MASS, orbit });
  }
  return chainedIn(
    {
      inner: 0.3 * AU,
      end: MY,
      viscosity: 1e-3,
      surfaceAt: (orbit, time) => {
        const x = Math.min(1, Math.max(0, (1.15 - orbit / edgeAt(time)) / 0.22));
        const risen = 100 ** (-x * x * (3 - 2 * x));
        return ((2e-4 * SUN_MASS) / (AU * AU)) * (orbit / AU) ** -1.5 * risen;
      },
      heatAt: () => heat,
      stokes: 0,
      fluxAt: () => 0,
    },
    start,
    1,
  );
}

export function pressedInward(share: number, after: number): Chained {
  const heat = heatFor(0.05, AU);
  const moves = 3e4 * YEAR;
  const edgeAt = (time: number) => AU * (time > moves ? 1 - share : 1);
  return chainedIn(
    {
      inner: 0.5 * AU,
      end: moves + after * YEAR,
      viscosity: 5e-4,
      surfaceAt: (orbit, time) => {
        const x = Math.min(1, Math.max(0, (1.15 - orbit / edgeAt(time)) / 0.22));
        return (
          ((2e-4 * SUN_MASS) / (AU * AU)) * (orbit / AU) ** -1.5 * 100 ** (-x * x * (3 - 2 * x))
        );
      },
      heatAt: () => heat,
      stokes: 0,
      fluxAt: () => 0,
    },
    rowOf([10, 10, 10], 1.2, 2 ** (2 / 3) * 1.03),
    1,
  );
}

export function closingInFull(fuller: number, luck: number): Chained {
  const heat = heatFor(0.05, AU);
  return chainedIn(
    {
      inner: 0.5 * AU,
      end: 3e3 * YEAR,
      viscosity: 5e-4,
      surfaceAt: (orbit) => {
        const x = Math.min(1, Math.max(0, (1.15 - orbit / AU) / 0.22));
        const risen = 100 ** (-x * x * (3 - 2 * x));
        return ((2e-4 * SUN_MASS) / (AU * AU)) * (orbit / AU) ** -1.5 * risen * fuller;
      },
      heatAt: () => heat,
      stokes: 0,
      fluxAt: () => 0,
    },
    rowOf([10, 20], 1.14, 1.501 ** (2 / 3)),
    luck,
  );
}

export function freedBeside(specks: number[]): Chained {
  const speck = 1e-9 * EARTH_MASS;
  return chainedIn(
    {
      inner: INNER,
      end: 8.3e5 * YEAR,
      viscosity: 1e-3,
      surfaceAt: (orbit) => 170 * (AU / orbit),
      heatAt: (orbit) => heatFor(0.04, orbit),
      stokes: 0,
      fluxAt: () => 0,
    },
    [
      ...specks.map((units) => ({ mass: speck, orbit: units * AU })),
      { mass: 3 * speck, orbit: 0.74 * AU },
      { mass: EARTH_MASS, orbit: AU },
      { mass: 1e-3 * EARTH_MASS, orbit: 1.35 * AU },
      { mass: 5 * EARTH_MASS, orbit: 1.9 * AU },
    ],
    1,
  );
}

export function hurriedToEdge(watch: FormingSetup["watch"]): Chained {
  const heat = heatFor(0.05, INNER);
  return chainedIn(
    {
      inner: 0.5 * INNER,
      end: 2e3 * YEAR,
      viscosity: 5e-4,
      surfaceAt: (orbit) => {
        const x = Math.min(1, Math.max(0, (1.15 - orbit / INNER) / 0.22));
        const risen = 100 ** (-x * x * (3 - 2 * x));
        return ((2e-3 * SUN_MASS) / (INNER * INNER)) * (orbit / INNER) ** -1.5 * risen;
      },
      heatAt: () => heat,
      stokes: 0,
      fluxAt: () => 0,
    },
    rowOf([0.5, 3], 0.12, 1.085),
    1,
    watch,
  );
}

export function heldAtFadingTrap(watch: FormingSetup["watch"]): Chained {
  const heat = heatFor(0.05, AU);
  const risenAt = (orbit: number, edge: number, share: number) => {
    const x = Math.min(1, Math.max(0, (1.15 - orbit / edge) / 0.22));
    return share ** (-x * x * (3 - 2 * x));
  };
  return chainedIn(
    {
      inner: 0.3 * AU,
      end: 1.1 * MY,
      viscosity: 5e-4,
      surfaceAt: (orbit, time) => {
        const [edge, share] = time < MY ? [AU, 100] : [0.6 * AU, 1];
        const whole = ((6e-4 * SUN_MASS) / (AU * AU)) * (orbit / AU) ** -1.5;
        return whole * risenAt(orbit, edge, 100) * risenAt(orbit, 1.6 * AU, share);
      },
      heatAt: () => heat,
      stokes: 0,
      fluxAt: () => 0,
    },
    [
      { mass: 0.5 * EARTH_MASS, orbit: 1.15 * AU },
      { mass: 1e-3 * EARTH_MASS, orbit: 1.65 * AU },
      { mass: 10 * EARTH_MASS, orbit: 2 * AU },
    ],
    1,
    watch,
  );
}

export function leftBehind(share: number, fuller: number): Chained {
  const heat = heatFor(0.05, AU);
  const moves = 10 * MY;
  return chainedIn(
    {
      inner: 0.5 * AU,
      end: moves + 1e5 * YEAR,
      viscosity: 5e-4,
      surfaceAt: (orbit, time) => {
        const [edge, more] =
          time > moves ? [AU * (1 + share), fuller] : [AU, time > moves / 2 ? 1 : 0.5];
        const x = Math.min(1, Math.max(0, (1.15 - orbit / edge) / 0.22));
        const risen = 100 ** (-x * x * (3 - 2 * x));
        return ((2e-4 * SUN_MASS) / (AU * AU)) * (orbit / AU) ** -1.5 * risen * more;
      },
      heatAt: () => heat,
      stokes: 0,
      fluxAt: () => 0,
    },
    rowOf([10, 20], 1.2, 2 ** (2 / 3) * 1.03),
    1,
  );
}
