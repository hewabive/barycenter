import { type DataTexture, MathUtils, Vector3 } from "three";
import { type Passing, warmthOf } from "./passing.ts";
import { chart } from "./textures.ts";

const SPACED = 0.25;
const SHED = 16;
const PAST_STAR = 3;
const BROOK_FAINT = -6;
const PLAIN_THROUGH = 1;
const FARTHEST = 5e4;
const BROOK_CELLS = [160, 96];
const PROBES = 64;
const AXES = ["x", "y", "z"] as const;

interface Drop {
  x: number;
  y: number;
  thick: number;
  own: number;
}

export interface Brook {
  drops: Drop[];
  brim: number;
  faint: number;
  room: number;
  west: number;
  east: number;
  south: number;
  north: number;
  high: number;
}

export function plainOf(passing: Passing): Passing {
  const least = PLAIN_THROUGH / passing.tall;
  return passing.stations.every(({ depth }) => depth >= least)
    ? passing
    : {
        ...passing,
        stations: passing.stations.map((one) => ({ ...one, depth: Math.max(one.depth, least) })),
      };
}

function dropsOf({ stations, roots, level, hits }: Passing): Drop[] {
  const [first] = stations;
  const tip = warmthOf(first.kept);
  const root = roots.map(({ x, heat }, step) => ({
    x,
    y: 0,
    depth: first.depth,
    own: Math.max(0, warmthOf(heat) - (tip * step) / roots.length),
  }));
  const way = stations.map(({ x, y, heat, kept, depth }) => ({
    x,
    y,
    depth,
    own: Math.max(0, warmthOf(heat) - warmthOf(kept)),
  }));
  const [before, last] = way.slice(-2);
  const long = Math.hypot(last.x - before.x, last.y - before.y);
  const past = Array.from({ length: hits ? PAST_STAR / SPACED : 0 }, (_, step) => ({
    ...last,
    x: last.x + ((step + 1) * SPACED * level * (last.x - before.x)) / long,
    y: last.y + ((step + 1) * SPACED * level * (last.y - before.y)) / long,
  }));
  const whole = [...root, ...way, ...past];
  const drops: Drop[] = [];
  for (let at = 1; at < whole.length; at++) {
    const [from, to] = [whole[at - 1], whole[at]];
    const gone = Math.hypot(to.x - from.x, to.y - from.y);
    const parts = Math.max(1, Math.ceil(gone / (SPACED * level)));
    for (let part = 0; part < parts; part++) {
      const seat = (part + 0.5) / parts;
      const between = (left: number, right: number) => left + (right - left) * seat;
      drops.push({
        x: between(from.x, to.x),
        y: between(from.y, to.y),
        thick: (between(from.depth, to.depth) * gone) / parts / (2 * Math.PI * level),
        own: between(from.own, to.own),
      });
    }
  }
  return drops;
}

export function brookOf(passing: Passing): Brook {
  const { stations, roots, level, tall } = passing;
  const drops = dropsOf(passing);
  const brim = Math.log(stations[0].depth / Math.sqrt(2 * Math.PI));
  const most = Math.log(Math.max(...stations.map(({ depth }) => depth)));
  const faint = BROOK_FAINT - Math.log(tall);
  const reach = Math.sqrt(2 * Math.max(most - faint, 1));
  const room = stations[0].x - roots[0].x;
  const [xs, ys] = [drops.map(({ x }) => x), drops.map(({ y }) => y)];
  const neck = 1.1 * roots[0].wide;
  return {
    drops,
    brim,
    faint,
    room,
    west: roots[0].x,
    east: Math.max(...xs) + reach * level,
    south: Math.min(-neck, Math.min(...ys) - reach * level),
    north: Math.max(neck, Math.max(...ys) + reach * level),
    high: Math.max(neck, reach * tall),
  };
}

export function thicknessAt(
  { drops }: Pick<Brook, "drops">,
  level: number,
  x: number,
  y: number,
): [number, number, number, number] {
  let nearest = Number.POSITIVE_INFINITY;
  for (const drop of drops) {
    nearest = Math.min(nearest, (x - drop.x) ** 2 + (y - drop.y) ** 2);
  }
  const over = 2 * level * level;
  let [whole, weight, east, north, own] = [0, 0, 0, 0, 0];
  for (const drop of drops) {
    const past = (x - drop.x) ** 2 + (y - drop.y) ** 2 - nearest;
    if (past > SHED * over) {
      continue;
    }
    const near = Math.exp(-past / over);
    const share = near * drop.thick;
    whole += share;
    weight += near;
    east -= (share * (x - drop.x)) / (level * level);
    north -= (share * (y - drop.y)) / (level * level);
    own += near * drop.own;
  }
  return [Math.log(whole) - nearest / over, east / whole, north / whole, own / weight];
}

export function brookMap(brook: Brook, level: number): { map: DataTexture; thick: Float32Array } {
  const [wide, long] = BROOK_CELLS;
  const values = new Float32Array(4 * wide * long);
  const thick = new Float32Array(wide * long);
  for (let row = 0; row < long; row++) {
    const y = brook.south + ((row + 0.5) / long) * (brook.north - brook.south);
    for (let cell = 0; cell < wide; cell++) {
      const x = brook.west + ((cell + 0.5) / wide) * (brook.east - brook.west);
      const told = thicknessAt(brook, level, x, y);
      thick[row * wide + cell] = told[0];
      values.set(
        told.map((value) => MathUtils.clamp(value, -FARTHEST, FARTHEST)),
        4 * (row * wide + cell),
      );
    }
  }
  return { map: chart(values, wide, long), thick };
}

export function clearThrough(
  { west, east, south, north, high }: Brook,
  thick: Float32Array,
  { tall, tip, core }: { tall: number; tip: number; core: number },
  from: Vector3,
  to: Vector3,
): number {
  const way = to.clone().sub(from);
  const long = way.length();
  way.divideScalar(long);
  const [low, top] = [new Vector3(west, -high, -north), new Vector3(east, high, -south)];
  const spans = AXES.map((axis) => {
    const slant = Math.abs(way[axis]) > 1e-9 ? way[axis] : 1e-9;
    return [(low[axis] - from[axis]) / slant, (top[axis] - from[axis]) / slant].sort(
      (left, right) => left - right,
    );
  });
  const start = Math.max(0, ...spans.map(([near]) => near));
  const end = Math.min(long, ...spans.map(([, far]) => far));
  if (end <= start) {
    return 1;
  }
  const [wide, rows] = BROOK_CELLS;
  const step = (end - start) / PROBES;
  let depth = 0;
  for (let probe = 0; probe < PROBES; probe++) {
    const gone = start + (probe + 0.5) * step;
    const [x, y, z] = [from.x + way.x * gone, from.y + way.y * gone, from.z + way.z * gone];
    if (x < tip || Math.hypot(x - 1, y, z) < core) {
      continue;
    }
    const cell = Math.min(wide - 1, Math.floor((wide * (x - west)) / (east - west)));
    const row = Math.min(rows - 1, Math.floor((rows * (-z - south)) / (north - south)));
    const here = thick[Math.max(0, row) * wide + Math.max(0, cell)];
    depth += step * Math.exp(Math.min(here - 0.5 * (y / tall) ** 2, 20));
  }
  return Math.exp(-depth);
}
