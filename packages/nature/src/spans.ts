import type { Random } from "./random.ts";
import * as Real from "./real.ts";

export const SWEEP_WIDE = Real.pow(10, 1 / 16);
export const HOLD_HALVINGS = 40;

export const amid = (from: number, to: number, share: number) => from + (to - from) * share;
export const between = (random: Random, from: number, to: number) => amid(from, to, random.next());
export const decades = (random: Random, from: number, to: number) =>
  Real.pow(10, between(random, from, to));

export function smooth(from: number, to: number, value: number): number {
  const share = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return share * share * (3 - 2 * share);
}

function slopeAt(nodes: number[], values: number[], at: number): number {
  const step = (index: number) =>
    (values[index + 1] - values[index]) / (nodes[index + 1] - nodes[index]);
  if (at === 0 || at === nodes.length - 1) {
    return step(Math.min(at, nodes.length - 2));
  }
  const [before, after] = [step(at - 1), step(at)];
  if (before * after <= 0) {
    return 0;
  }
  const [near, far] = [nodes[at] - nodes[at - 1], nodes[at + 1] - nodes[at]];
  const [first, second] = [2 * far + near, far + 2 * near];
  return (first + second) / (first / before + second / after);
}

export function curvedAlong(nodes: number[], values: number[], at: number): number {
  const last = nodes.length - 1;
  if (at <= nodes[0]) {
    return values[0] + slopeAt(nodes, values, 0) * (at - nodes[0]);
  }
  if (at >= nodes[last]) {
    return values[last] + slopeAt(nodes, values, last) * (at - nodes[last]);
  }
  const index = nodes.findLastIndex((node) => node <= at);
  const wide = nodes[index + 1] - nodes[index];
  const share = (at - nodes[index]) / wide;
  const [from, to] = [
    slopeAt(nodes, values, index) * wide,
    slopeAt(nodes, values, index + 1) * wide,
  ];
  const [square, cube] = [Real.pow(share, 2), Real.pow(share, 3)];
  return (
    values[index] * (2 * cube - 3 * square + 1) +
    from * (cube - 2 * square + share) +
    values[index + 1] * (3 * square - 2 * cube) +
    to * (cube - square)
  );
}

export function sweepTo(
  from: number,
  until: number,
  events: number[],
  wide = SWEEP_WIDE,
): number[] {
  const grid = [from];
  while (grid[grid.length - 1] < until) {
    grid.push(grid[grid.length - 1] * wide);
  }
  const horizon = grid[grid.length - 1];
  return [...new Set([...grid, ...events])]
    .filter((time) => time >= from && time <= horizon)
    .sort((left, right) => left - right);
}

export function firstOf(
  points: number[],
  holds: (at: number) => boolean,
  halvings: number,
): number | null {
  const found = points.findIndex(holds);
  if (found < 0) {
    return null;
  }
  let [before, reached] = [points[found - 1] ?? points[found], points[found]];
  for (let halving = 0; halving < halvings && before < reached; halving++) {
    const middle = (before + reached) / 2;
    if (holds(middle)) {
      reached = middle;
    } else {
      before = middle;
    }
  }
  return reached;
}

export interface Axis {
  from: number;
  step: number;
  count: number;
}

const WIDTH_HEATS: Axis = { from: Real.log(20), step: 0.1, count: 66 };
const WIDTH_STEEP = 1.25;
const WIDTH_OFF = 2e-4;
const WIDTH_FINEST = 256;

export function weighed(
  { from, step, count }: Axis,
  value: number,
): [at: number, weight: number][] {
  const place = Math.max(0, Math.min(count - 1, (value - from) / step));
  const low = Math.min(count - 2, Math.floor(place));
  const part = place - low;
  const passed = part * part * (3 - 2 * part);
  const weights = [0, 1 - passed, passed, 0];
  const lean = (at: number, by: number) => {
    const [before, after] = [Math.max(0, at - 1), Math.min(count - 1, at + 1)];
    weights[after - low + 1] += by / (after - before);
    weights[before - low + 1] -= by / (after - before);
  };
  lean(low, part * (1 - part) * (1 - part));
  lean(low + 1, -part * part * (1 - part));
  return weights.flatMap((weight, index) =>
    weight === 0 ? [] : [[low - 1 + index, weight] as [number, number]],
  );
}

export function widthsAlong(widthAt: (inner: number) => number): (inner: number) => number {
  const known = new Map<number, number>();
  const nodeAt = (at: number): number => {
    const found = known.get(at) ?? widthAt(Real.exp(WIDTH_HEATS.from + at * WIDTH_HEATS.step));
    known.set(at, found);
    return found;
  };
  return (inner) => {
    const near = weighed(WIDTH_HEATS, Real.log(inner)).map(
      ([at, weight]) => [nodeAt(at), weight] as const,
    );
    const widths = near.map(([width]) => width);
    return Math.max(...widths) > WIDTH_STEEP * Math.min(...widths)
      ? widthAt(inner)
      : near.reduce((sum, [width, weight]) => sum + weight * width, 0);
  };
}

export function widthsHalved(widthAt: (inner: number) => number): (inner: number) => number {
  const step = WIDTH_HEATS.step / WIDTH_FINEST;
  const known = new Map<number, number>();
  const parted = new Map<number, boolean>();
  const nodeAt = (at: number): number => {
    const found = known.get(at) ?? widthAt(Real.exp(WIDTH_HEATS.from + at * step));
    known.set(at, found);
    return found;
  };
  const readAt = (place: number, span: number): number => {
    const count = ((WIDTH_HEATS.count - 1) * WIDTH_FINEST) / span + 1;
    return weighed({ from: 0, step: span, count }, place).reduce(
      (sum, [at, weight]) => sum + weight * nodeAt(at * span),
      0,
    );
  };
  const partsIn = (low: number, span: number): boolean => {
    const middle = low + span / 2;
    const found =
      parted.get(middle) ??
      [middle, low + span / 4, low + (3 * span) / 4].some(
        (at) => Math.abs(readAt(at, span) / nodeAt(at) - 1) > WIDTH_OFF,
      );
    parted.set(middle, found);
    return found;
  };
  return (inner) => {
    const place = (Real.log(inner) - WIDTH_HEATS.from) / step;
    for (let span = WIDTH_FINEST; span >= 4; span /= 2) {
      if (!partsIn(Math.floor(place / span) * span, span)) {
        return readAt(place, span);
      }
    }
    return nodeAt(place);
  };
}
