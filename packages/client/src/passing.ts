import { type Body, GRAVITY, innerPoint, lobeOf, type Physics, streamOf } from "@barycenter/nature";
import { MathUtils } from "three";
import { BOLTZMANN, LIGHT_SPEED, RADIATION } from "./spectra.ts";
import { sentThrough, VAPOR_MOST, vaporOf } from "./vapors.ts";

const DALTON = 1.66053907e-27;
export const HEAT_UNIT = 1e4;
const WEIGHTS = [1.27, 0.61];
const IONIZED = [7000, 11000];
export const STIRRED = 0.1;
const STILLED = 0.01;
const TRUNCATED = [0.88, 0.01];
const LINES = 48;
const INNERMOST = 1.02;
const FLARED = 1 / 8;
const SETTLES = 80;
const SETTLED = 0.2;
const KINDLED = 2000;
export const SEEN_DEPTH = 2 / 3;
export const DUSTY = [1300, 1600];
export const DUST_SENT = 0.2;
const LANDS = 0.5;
const SLIDES = 1;
const HELD_HEAT = 3;
export const HEAPING = 1;
const EVEN_STEPS = 400;
const CALMED = [6500, 8000];
const DARKENED = [0.32, 1];
const ROOTS = 16;
const ROOTED = 8;
const HALVINGS = 24;
const KAPPAS = [
  [2e-4, 0, 2],
  [2e16, 0, -7],
  [0.1, 0, 0.5],
  [2e81, 1, -24],
  [1e-8, 2 / 3, 3],
  [1e-36, 1 / 3, 10],
  [1.5e20, 1, -2.5],
];
const SCATTERING = 0.348;
const STACKED = 3;
const TALLEST = 0.5;

export interface Station {
  x: number;
  y: number;
  heat: number;
  kept: number;
  depth: number;
}

export interface Ledge {
  at: number;
  high: number;
  heat: number;
  depth: number;
  own: number;
  scale: number;
}

export interface Landing {
  heat: number;
  light: number;
  wide: number;
  front: number;
  long: number;
  raise: number;
  still: number;
}

export interface Root {
  x: number;
  wide: number;
  heat: number;
}

export interface Passing {
  apart: number;
  stations: Station[];
  level: number;
  tall: number;
  roots: Root[];
  ledges: Ledge[];
  landing: Landing;
  hits: boolean;
}

export const warmthOf = (heat: number): number => (heat / HEAT_UNIT) ** 4;

export const turnAt = (mass: number, at: number): number => Math.sqrt((GRAVITY * mass) / at ** 3);

export function opacityOf(heat: number, density: number): number {
  const dense = density / 1000;
  const [ice, thawing, metal, boiling, molecules, ions, bound] = KAPPAS.map(
    ([scale, a, b]) => scale * dense ** a * heat ** b,
  );
  const grains = Math.min(Math.max(Math.min(ice, thawing), metal), boiling);
  return 0.1 * (grains + 1 / (1 / (molecules + ions) + 1 / (bound + SCATTERING)));
}

export function soundOf(heat: number): number {
  const part = Math.max(0, Math.min(1, (heat - IONIZED[0]) / (IONIZED[1] - IONIZED[0])));
  const weight = WEIGHTS[0] + (WEIGHTS[1] - WEIGHTS[0]) * part;
  return Math.sqrt((BOLTZMANN * heat) / (weight * DALTON));
}

function clearedOf(heat: number, density: number): number {
  const pressure = density * soundOf(heat) ** 2;
  const { own } = vaporOf(Math.min(heat, VAPOR_MOST), pressure);
  return heat > VAPOR_MOST ? Math.max(own, opacityOf(heat, density)) : own;
}

const skinOf = (depth: number): number =>
  Math.sqrt(1 - Math.min(1, (2 * SEEN_DEPTH) / depth) ** (1 / (STACKED + 0.5)));

export function whirlOf(
  { mass, radius, heat }: Pick<Physics, "mass" | "radius" | "heat">,
  rate: number,
  outer: number,
  besides: number,
  inner = radius,
  dusted = true,
): Ledge[] {
  const opacity = dusted ? opacityOf : clearedOf;
  const ledges: Ledge[] = [];
  let rise = 0;
  for (let line = 0; line < LINES; line++) {
    const at = inner * INNERMOST * (outer / (INNERMOST * inner)) ** (line / (LINES - 1));
    const turn = turnAt(mass, at);
    const held = 1 - Math.sqrt(inner / at);
    const worked = (3 * GRAVITY * mass * rate * held) / (8 * Math.PI * at ** 3);
    const flat = (4 * radius) / (3 * Math.PI * at);
    const lit = 0.5 * RADIATION * heat ** 4 * (radius / at) ** 2 * (flat + rise) + besides * rise;
    const skin = ((worked + lit) / RADIATION) ** 0.25;
    const pressed = (0.1 * SCATTERING * worked) / (LIGHT_SPEED * turn * turn);
    const kindled = worked > RADIATION * KINDLED ** 4;
    let inside = kindled ? 2 * skin : skin;
    let high = 0;
    let depth = 0;
    let scale = 0;
    let column = 0;
    for (let round = 0; round < SETTLES; round++) {
      const sound = soundOf(inside);
      const stacked = Math.sqrt(8 * (STACKED + 1)) * (sound / turn);
      high = Math.min(TALLEST * at, 0.5 * (pressed + Math.hypot(pressed, stacked)));
      const wide = high / Math.sqrt(2 * (STACKED + 1));
      scale = wide;
      const stirred = dusted ? STIRRED : calmedTo([STILLED, STIRRED], inside);
      column = (rate * held) / (3 * Math.PI * stirred * sound * wide);
      depth = column * opacity(inside, column / (Math.sqrt(2 * Math.PI) * wide));
      const wanted = ((0.375 * depth * worked + worked + lit) / RADIATION) ** 0.25;
      inside *= (wanted / inside) ** SETTLED;
    }
    if (!dusted) {
      const pressure = (column * soundOf(inside) ** 2) / (Math.sqrt(2 * Math.PI) * scale);
      const vapor = vaporOf(Math.min(inside, VAPOR_MOST), pressure);
      depth = Math.max(-Math.log(sentThrough(vapor, column)), inside > VAPOR_MOST ? depth : 0);
    }
    rise = FLARED * (high / at);
    ledges.push({
      at,
      high: high * skinOf(depth),
      heat: skin,
      depth,
      own: worked / (worked + lit),
      scale,
    });
  }
  return ledges;
}

export const calmedTo = ([cool, hot]: number[], heat: number): number =>
  cool + (hot - cool) * Math.max(0, Math.min(1, (heat - CALMED[0]) / (CALMED[1] - CALMED[0])));

export const dimmedBy = (heat: number): number => calmedTo(DARKENED, heat);

export function pullIn(share: number, { x, y, z }: { x: number; y: number; z: number }): number {
  const lead = share / (1 + share);
  const rest = 1 - lead;
  const own = lead / Math.hypot(x, y, z) ** 3;
  const other = rest / Math.hypot(x - 1, y, z) ** 3;
  return Math.hypot(
    own * x + other * (x - 1) - (x - rest),
    (own + other) * y,
    (own + other - 1) * z,
  );
}

function cooledOf(from: number, kept: number, dense: number, wide: number, time: number): number {
  const shed = 4 * dense * opacityOf(from, dense);
  const sent = shed / (1 + 0.5 * shed * wide);
  const held = (2.5 * dense * soundOf(from) ** 2) / from;
  const pace = (4 * RADIATION * from ** 3 * sent) / held;
  return kept + (from - kept) * Math.exp(-pace * time);
}

export function fallIn(share: number, x: number, y: number, z: number): number {
  const lead = share / (1 + share);
  const rest = 1 - lead;
  const [near, far] = [Math.hypot(x, y, z), Math.hypot(x - 1, y, z)];
  return -lead / near - rest / far - 0.5 * ((x - rest) ** 2 + y ** 2);
}

export function blownAt({ front, long }: Pick<Landing, "front" | "long">, bend: number): number {
  const risen = MathUtils.smoothstep(bend, -2 * front, 2 * front);
  const [lap, here] = [bend + 2 * Math.PI, Math.max(bend, 0)];
  return Math.exp(-lap / long) * (1 - risen) + Math.exp(-here / long) * risen;
}

export function blownWhole(landing: Pick<Landing, "front" | "long">): number {
  const step = (2 * Math.PI) / EVEN_STEPS;
  let sum = 0;
  for (let at = 0; at < EVEN_STEPS; at++) {
    sum += step * blownAt(landing, (at + 0.5) * step - Math.PI);
  }
  return sum;
}

export function heapedAt({ front, long }: Pick<Landing, "front" | "long">, bend: number): number {
  const late = HEAPING / 2;
  return blownAt({ front: Math.max(front, late), long }, bend - late);
}

export const raisedBy = ({ raise }: Pick<Landing, "raise">, heaped: number): number =>
  Math.sqrt(1 + (raise ** 2 - 1) * heaped);

interface Blow {
  light: number;
  rate: number;
  fed: number;
  wide: number;
  depth: number;
}

export function rimStruck(
  mass: number,
  rim: Ledge,
  { light, rate, fed, wide, depth }: Blow,
): Landing {
  const { at, high, scale } = rim;
  const turn = turnAt(mass, at);
  const sound = turn * scale;
  const shut = depth / (1 + depth);
  const column = fed / (3 * Math.PI * STIRRED * sound * scale);
  const heated = (shut * light) / (rate + column * wide * turn * at);
  const raise = Math.max(
    1,
    Math.min((TALLEST * at) / high, Math.sqrt(1 + heated / (HELD_HEAT * sound ** 2))),
  );
  const front = wide / at;
  const long = front + shut / (6 * STIRRED);
  const deep = Math.max(wide, high / Math.SQRT2);
  const face = 2 * high * raise + 2 * Math.sqrt(Math.PI / 2) * deep;
  const whole = at * blownWhole({ front, long }) * face;
  return {
    heat: (light / (RADIATION * whole)) ** 0.25,
    light,
    wide: deep,
    front,
    long,
    raise,
    still: 1,
  };
}

export function starStruck(
  stations: Pick<Station, "x" | "y">[],
  core: number,
  { light, level, tall }: { light: number; level: number; tall: number },
): Landing {
  const [before, last] = stations.slice(-2);
  const [east, north] = [last.x - before.x, last.y - before.y];
  const down = (east * (last.x - 1) + north * last.y) / Math.hypot(last.x - 1, last.y);
  const still = Math.max(0.01, Math.min(1, (down / Math.hypot(east, north)) ** 2));
  const front = level / Math.sqrt(still) / core;
  const flat = 2 * Math.PI * front * core * tall;
  return {
    heat: ((still * light) / (RADIATION * flat)) ** 0.25,
    light,
    wide: tall,
    front,
    long: SLIDES,
    raise: 1,
    still,
  };
}

const [TIDAL, TIDAL_POWER] = TRUNCATED;

export const rimOf = (share: number): number =>
  TIDAL * (1 + share) ** -TIDAL_POWER * lobeOf(1 / share);

export function fallTo(
  share: number,
  core: number,
): { path: Pick<Station, "x" | "y">[]; hits: boolean } {
  const whole = streamOf(share, core);
  const far = whole.map(({ x, y }) => Math.hypot(x - 1, y));
  const hits = Math.min(...far) <= INNERMOST * core;
  const rim = rimOf(share);
  const met = far.findIndex((off) => off <= rim);
  return { path: hits || met < 0 ? whole : whole.slice(0, met + 1), hits };
}

export function landedAt(stations: Pick<Station, "x" | "y">[], core = 0): number {
  const { x, y } =
    stations.find((one) => Math.hypot(one.x - 1, one.y) < core) ?? stations[stations.length - 1];
  return Math.atan2(y, x - 1);
}

export const openPassage = ({ passages }: Body) =>
  passages.find(({ kind, until }) => kind === "gave" && until === null);

export function passingOf(giver: Body, taker: Body): Passing | null {
  const going = openPassage(giver);
  const inner = taker.parent === giver.id;
  const apart = (inner ? taker : giver).physics.orbit;
  if (going === undefined || apart <= 0 || going.rate <= 0) {
    return null;
  }
  const taking = taker.passages.find(({ kind, until }) => kind === "took" && until === null);
  const [give, take] = [giver.physics, taker.physics];
  const share = give.mass / take.mass;
  const lead = share / (1 + share);
  const rest = 1 - lead;
  const turn = turnAt(give.mass + take.mass, apart);
  const tip = innerPoint(share);
  const pull = lead / tip ** 3 + rest / (1 - tip) ** 3;
  const sound = soundOf(give.heat) / (turn * apart);
  const [level, tall] = [sound / Math.sqrt(pull - 1), sound / Math.sqrt(pull)];
  const start = fallIn(share, tip, 0, 0);
  const core = take.radius / apart;
  const { path, hits } = fallTo(share, core);
  const speeds = path.map(({ x, y }) =>
    Math.hypot(sound, Math.sqrt(Math.max(0, 2 * (start - fallIn(share, x, y, 0))))),
  );
  const area = 2 * Math.PI * level * tall * apart ** 2;
  const bulk = give.radius / apart;
  const dimmed = (far: number, ball: number) =>
    0.5 * (1 - Math.sqrt(1 - Math.min(1, ball / far) ** 2));
  const side = pullIn(share, { x: 0, y: 0, z: bulk });
  const faceAt = (x: number, wide: number) =>
    give.heat *
    Math.min(1, pullIn(share, { x, y: 0, z: wide }) / side) ** (dimmedBy(give.heat) / 4);
  const left = faceAt(tip - level, 0);
  const fed = taking?.rate ?? going.rate;
  const reach = (hits ? core : rimOf(share)) * apart;
  const ledges = hits
    ? []
    : whirlOf(take, fed, reach, RADIATION * give.heat ** 4 * (give.radius / apart) ** 2);
  const rim = ledges[ledges.length - 1];
  const other = hits
    ? take
    : { radius: Math.sqrt((4 * rim.at * rim.high) / Math.PI), heat: rim.heat };
  const stations: Station[] = [];
  for (const [at, { x, y }] of path.entries()) {
    const near = dimmed(Math.hypot(x, y), bulk);
    const far = dimmed(Math.hypot(x - 1, y), other.radius / apart);
    const kept = (near * give.heat ** 4 + far * other.heat ** 4) ** 0.25;
    const dense = going.rate / (area * speeds[at] * turn * apart);
    const before = stations[at - 1];
    const gone = before === undefined ? 0 : Math.hypot(x - before.x, y - before.y) / speeds[at];
    const heat = cooledOf(before?.heat ?? left, kept, dense, level * apart, gone / turn);
    const depth = dense * opacityOf(heat, dense) * Math.sqrt(2 * Math.PI) * apart;
    stations.push({ x, y, heat, kept, depth });
  }
  const roots = Array.from({ length: ROOTS }, (_, step) => {
    const x = tip - Math.min(ROOTED * level, tip / 2) * (1 - step / ROOTS);
    let [wide, over] = [0, tip];
    for (let halving = 0; halving < HALVINGS; halving++) {
      const middle = 0.5 * (wide + over);
      [wide, over] = fallIn(share, x, 0, middle) < start ? [middle, over] : [wide, middle];
    }
    return { x, wide, heat: Math.max(left, faceAt(x, wide)) };
  });
  const last = stations[stations.length - 1];
  const speed = speeds[speeds.length - 1] * turn * apart;
  const light = hits
    ? 0.5 * going.rate * speed ** 2
    : (LANDS * (GRAVITY * take.mass * going.rate)) / reach;
  const landing = hits
    ? starStruck(stations, core * apart, { light, level: level * apart, tall: tall * apart })
    : rimStruck(take.mass, rim, {
        light,
        rate: going.rate,
        fed,
        wide: level * apart,
        depth: last.depth * level,
      });
  return {
    apart,
    stations,
    level,
    tall,
    roots,
    ledges,
    landing,
    hits,
  };
}
