import * as Real from "./real.ts";
import type { Ends } from "./record.ts";
import type { Plane, Vector } from "./types.ts";
import { angleBetween, cross, dot, normalize } from "./vector.ts";

const CYCLE_STEP = 0.02;
const CYCLE_MOST = 1000;
const CYCLE_PEAK = 0.95;
const SWEEP_PARTS = 64;
const CAUGHT_LEAN = [0.96, 2.269];

export function gentle(tip: number): number {
  const [forward, backward] = CAUGHT_LEAN;
  const right = Math.PI / 2;
  return tip < right
    ? (tip * forward) / right
    : Math.PI - ((Math.PI - tip) * (Math.PI - backward)) / right;
}

export function tipped(
  base: { slant: number; node: number },
  lean: number,
  turn: number,
): { slant: number; node: number } {
  const tilt = Real.sin(base.slant);
  const pole = [tilt * Real.sin(base.node), Real.cos(base.slant), tilt * Real.cos(base.node)];
  const along = [Real.cos(base.node), 0, -Real.sin(base.node)];
  const across = [
    pole[1] * along[2] - pole[2] * along[1],
    pole[2] * along[0] - pole[0] * along[2],
    pole[0] * along[1] - pole[1] * along[0],
  ];
  const [x, y, z] = pole.map(
    (part, axis) =>
      Real.cos(lean) * part +
      Real.sin(lean) * (Real.cos(turn) * along[axis] + Real.sin(turn) * across[axis]),
  );
  return {
    slant: Real.acos(Math.max(-1, Math.min(1, y))),
    node: (Real.atan2(x, z) + 2 * Math.PI) % (2 * Math.PI),
  };
}

export function poleAt(slant: number, node: number): Vector {
  return {
    x: Real.sin(slant) * Real.sin(node),
    y: Real.cos(slant),
    z: Real.sin(slant) * Real.cos(node),
  };
}

export function fullTurn(angle: number): number {
  return ((angle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
}

export function turnedBy(vector: Vector, from: Vector, to: Vector): Vector {
  const angle = angleBetween(from, to);
  if (Real.sin(angle) < 1e-12) {
    return vector;
  }
  return spunAbout(vector, normalize(cross(from, to)), angle);
}

export function spunAbout(vector: Vector, axis: Vector, angle: number): Vector {
  const across = cross(axis, vector);
  const along = dot(axis, vector) * (1 - Real.cos(angle));
  return {
    x: vector.x * Real.cos(angle) + across.x * Real.sin(angle) + axis.x * along,
    y: vector.y * Real.cos(angle) + across.y * Real.sin(angle) + axis.y * along,
    z: vector.z * Real.cos(angle) + across.z * Real.sin(angle) + axis.z * along,
  };
}

export function mixed(...parts: [Vector, number][]): Vector {
  return parts.reduce(
    (sum, [vector, share]) => ({
      x: sum.x + share * vector.x,
      y: sum.y + share * vector.y,
      z: sum.z + share * vector.z,
    }),
    { x: 0, y: 0, z: 0 },
  );
}

function pulled(j: Vector, e: Vector, axis: Vector, relativity: number): [Vector, Vector] {
  const level = dot(j, axis);
  const lift = dot(e, axis);
  const turning = cross(j, axis);
  const swinging = cross(e, axis);
  const precession = relativity / Real.pow(Math.sqrt(dot(j, j)), 3);
  return [
    mixed([turning, 0.75 * level], [swinging, -3.75 * lift]),
    mixed([swinging, 0.75 * level], [cross(j, e), 1.5 + precession], [turning, -3.75 * lift]),
  ];
}

function heldWithin(j: Vector, e: Vector): { j: Vector; e: Vector } {
  if (dot(e, e) < 1) {
    return { j, e };
  }
  const whole = Math.sqrt(dot(j, j) + dot(e, e)) * (1 + Number.EPSILON);
  return { j: mixed([j, 1 / whole]), e: mixed([e, 1 / whole]) };
}

function stepped(j: Vector, e: Vector, axis: Vector, relativity: number, step: number) {
  const [a1, b1] = pulled(j, e, axis, relativity);
  const [a2, b2] = pulled(
    mixed([j, 1], [a1, step / 2]),
    mixed([e, 1], [b1, step / 2]),
    axis,
    relativity,
  );
  const [a3, b3] = pulled(
    mixed([j, 1], [a2, step / 2]),
    mixed([e, 1], [b2, step / 2]),
    axis,
    relativity,
  );
  const [a4, b4] = pulled(mixed([j, 1], [a3, step]), mixed([e, 1], [b3, step]), axis, relativity);
  return heldWithin(
    mixed([j, 1], [a1, step / 6], [a2, step / 3], [a3, step / 3], [a4, step / 6]),
    mixed([e, 1], [b1, step / 6], [b2, step / 3], [b3, step / 3], [b4, step / 6]),
  );
}

interface Swing {
  j: Vector;
  e: Vector;
  widest: number;
  period: number | null;
}

export function swung(
  start: { j: Vector; e: Vector },
  axis: Vector,
  relativity: number,
  span: number,
): Swing {
  const run = (until: number, watch: boolean) => {
    let { j, e } = start;
    let time = 0;
    let widest = Math.sqrt(dot(e, e));
    let last = widest;
    let rising = false;
    const peaks: number[] = [];
    while (time < until) {
      const step = Math.min(until - time, CYCLE_STEP * Math.max(0.02, dot(j, j)));
      ({ j, e } = stepped(j, e, axis, relativity, step));
      time += step;
      const size = Math.sqrt(dot(e, e));
      widest = Math.max(widest, size);
      if (watch && rising && size < last && last > CYCLE_PEAK * widest) {
        peaks.push(time);
        if (peaks.length === 2) {
          break;
        }
      }
      rising = size > last;
      last = size;
    }
    return { j, e, widest, peaks, time };
  };
  const first = run(Math.min(span, CYCLE_MOST), true);
  const [one, two] = first.peaks;
  if (two === undefined || span <= first.time) {
    return { ...first, period: null };
  }
  const period = two - one;
  const again = run(one + ((span - one) % period), false);
  return { j: again.j, e: again.e, widest: first.widest, period };
}

export interface Swept {
  oval: (time: number) => number;
  mean: (from: number, to: number) => number;
  ends: (from: number, to: number) => Ends;
  most: (from: number, to: number) => number;
}

export function sweptOf(
  start: { j: Vector; e: Vector },
  axis: Vector,
  relativity: number,
  span: number,
): Swept {
  let { j, e } = start;
  const sizeOf = (now: Vector) => Math.sqrt(dot(now, now));
  const lightOf = (oval: number) => 1 / Math.sqrt(1 - Real.pow(oval, 2));
  const times = [0];
  const ovals = [sizeOf(e)];
  const sums = [0];
  const peaks: number[] = [];
  const until = Math.min(span, CYCLE_MOST);
  let widest = ovals[0];
  while (times[times.length - 1] < until && peaks.length < 2) {
    const last = times.length - 1;
    const step = Math.min(until - times[last], CYCLE_STEP * Math.max(0.02, dot(j, j)));
    ({ j, e } = stepped(j, e, axis, relativity, step));
    const oval = sizeOf(e);
    times.push(times[last] + step);
    ovals.push(oval);
    sums.push(sums[last] + (step * (lightOf(ovals[last]) + lightOf(oval))) / 2);
    widest = Math.max(widest, oval);
    const before = ovals[last - 1] ?? ovals[last];
    if (ovals[last] > before && oval < ovals[last] && ovals[last] > CYCLE_PEAK * widest) {
      peaks.push(last);
    }
  }
  const [one, two] = peaks;
  const turn = two === undefined ? null : times[two] - times[one];
  const folded = (time: number): [time: number, turns: number] => {
    if (turn === null || time <= times[two]) {
      return [Math.min(Math.max(time, 0), times[times.length - 1]), 0];
    }
    const turns = Math.floor((time - times[one]) / turn);
    return [time - turns * turn, turns];
  };
  const read = (values: number[], time: number) => {
    let low = 0;
    let high = times.length - 1;
    while (high - low > 1) {
      const middle = (low + high) >> 1;
      if (times[middle] <= time) {
        low = middle;
      } else {
        high = middle;
      }
    }
    const width = times[high] - times[low];
    const share = width > 0 ? (time - times[low]) / width : 0;
    return values[low] + share * (values[high] - values[low]);
  };
  const sumTo = (time: number) => {
    const [within, turns] = folded(time);
    const whole = two === undefined ? 0 : sums[two] - sums[one];
    const beyond =
      turn === null ? Math.max(0, time - within) * lightOf(ovals[ovals.length - 1]) : 0;
    return read(sums, within) + turns * whole + beyond;
  };
  const oval = (time: number) => read(ovals, folded(time)[0]);
  const end = times[times.length - 1];
  const firstAfter = (time: number) => {
    let low = 0;
    let high = times.length;
    while (low < high) {
      const middle = (low + high) >> 1;
      if (times[middle] <= time) {
        low = middle + 1;
      } else {
        high = middle;
      }
    }
    return low;
  };
  const within = (from: number, to: number) => {
    const low = Math.max(0, Math.min(from, end));
    const high = Math.max(low, Math.min(to, end));
    let widest = Math.max(read(ovals, low), read(ovals, high));
    for (let at = firstAfter(low); at < times.length && times[at] < high; at++) {
      widest = Math.max(widest, ovals[at]);
    }
    return widest;
  };
  const most = (from: number, to: number) => {
    if (turn === null || to <= times[two]) {
      return within(from, to);
    }
    const before = from < times[two] ? within(from, times[two]) : 0;
    const start = Math.max(from, times[two]);
    if (to - start >= turn) {
      return Math.max(before, within(times[one], times[two]));
    }
    const [early] = folded(start);
    const [late] = folded(to);
    const after =
      early <= late
        ? within(early, late)
        : Math.max(within(early, times[two]), within(times[one], late));
    return Math.max(before, after);
  };
  const round =
    two === undefined
      ? null
      : {
          least: Math.min(...ovals.slice(one, two + 1)),
          most: Math.max(...ovals.slice(one, two + 1)),
        };
  return {
    oval,
    most,
    mean: (from, to) => (to > from ? (sumTo(to) - sumTo(from)) / (to - from) : lightOf(oval(to))),
    ends: (from, to) => {
      if (round !== null && turn !== null && from >= times[one] && to - from >= turn) {
        return round;
      }
      const seen = Array.from({ length: SWEEP_PARTS + 1 }, (_, part) =>
        oval(from + ((to - from) * part) / SWEEP_PARTS),
      );
      const own = { least: Math.min(...seen), most: Math.max(...seen) };
      return round !== null && turn !== null && to - from >= turn
        ? { least: Math.min(own.least, round.least), most: Math.max(own.most, round.most) }
        : own;
    },
  };
}

export function planeAt(pole: Vector): Plane {
  const size = Math.sqrt(dot(pole, pole));
  return {
    slant: Real.acos(Math.max(-1, Math.min(1, pole.y / size))),
    node: (Real.atan2(pole.x, pole.z) + 2 * Math.PI) % (2 * Math.PI),
  };
}

export function apseAt({ slant, node }: Plane, toward: Vector): number {
  const ahead = { x: Real.cos(node), y: 0, z: -Real.sin(node) };
  const aside = {
    x: -Real.cos(slant) * Real.sin(node),
    y: Real.sin(slant),
    z: -Real.cos(slant) * Real.cos(node),
  };
  return (Real.atan2(dot(toward, aside), dot(toward, ahead)) + 2 * Math.PI) % (2 * Math.PI);
}
