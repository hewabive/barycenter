import { ASTRONOMICAL_UNIT, EARTH_MASS, GRAVITY, SUN_MASS, YEAR } from "./physics.ts";
import { createRandom } from "./random.ts";
import * as Real from "./real.ts";

export interface Step {
  fast: number;
  slow: number;
}

export interface Partner {
  mass: number;
  stretch: number;
  orbit: number;
  pace: number;
}

export interface Member {
  mass: number;
  orbit: number;
  sign: number;
}

export interface Host {
  mass: number;
  radius: number;
  tide: number;
}

export interface Link {
  inner: number;
  outer: number;
  step: Step | null;
}

const FIRST_STEPS = [2, 3, 4, 5, 6, 7, 8];
const SECOND_STEPS = [3, 5, 7];
const FIRST_COEFFICIENTS: Record<number, [number, number]> = {
  2: [-1.19, 0.428],
  3: [-2.025, 2.484],
};
const FIRST_SLOPE = [-0.8, 0.34];
const SECOND_TABLE: Record<
  number,
  [inside: number, outside: number, paceIn: number, paceOut: number]
> = {
  3: [108449, 557561, 27687.7, 225528],
  5: [120638, 81348.5, 1543.58, 852.466],
  7: [124094, 75601.1, 373.904, 253.169],
};
const SURE_ACTION = 3;
const SECOND_SURE = 0.8;
const SECOND_FIT = [0.867, -0.48];
const SECOND_PACE = 0.3;
const ESCAPE = 2;
const SHARE_PASSES = 2;
const HALVINGS = 60;
const EARTH_SHARE = EARTH_MASS / SUN_MASS;
const MILLION = 1e6 * YEAR;
const STEP_SALT = 0x3c6ef372;

export const STEPS: Step[] = [
  ...FIRST_STEPS.map((fast) => ({ fast, slow: fast - 1 })),
  ...SECOND_STEPS.map((fast) => ({ fast, slow: fast - 2 })),
].sort((left, right) => right.fast / right.slow - left.fast / left.slow);

export function ratioOf(step: Step): number {
  return step.fast / step.slow;
}

export function reachOf(step: Step): number {
  return Real.pow(ratioOf(step), 2 / 3);
}

export function orderOf(step: Step): number {
  return step.fast - step.slow;
}

export function coefficientsOf(fast: number): [number, number] {
  const known = FIRST_COEFFICIENTS[fast];
  if (known !== undefined) {
    return known;
  }
  const inner = FIRST_SLOPE[0] * fast + FIRST_SLOPE[1];
  return [inner, -inner];
}

function strengthOf(step: Step): number {
  return Real.pow(step.slow / step.fast, 2 / 3) * Math.abs(coefficientsOf(step.fast)[0]);
}

function unstableOf(spread: number): number {
  const root = Real.pow(spread + 1, -1.5);
  return 2 * Math.sqrt(spread + 1) * Real.cos(Real.acos(-root) / 3);
}

function areaOf(spread: number): number {
  const point = unstableOf(spread);
  const side = Real.asin(Math.min(1, Real.pow(point, -1.5)));
  return (
    (3 / Math.PI) *
    ((spread + 1) * (side + Math.PI / 2) + Math.sqrt(Math.max(0, Real.pow(point, 3) - 1)) / point)
  );
}

function firstOf(step: Step, inner: Partner, outer: Partner, host: number, apart: number): number {
  const k = step.fast;
  const [one, two] = coefficientsOf(k);
  const zeta = Real.cbrt((k - 1) / k);
  const weight = Real.pow(
    (3 * zeta * host * (2 * Real.pow(k - 1, 2) * outer.mass + Real.pow(k, 2) * inner.mass * zeta)) /
      Real.pow(Real.pow(one, 2) * outer.mass + zeta * Real.pow(two, 2) * inner.mass, 2),
    2 / 3,
  );
  const action =
    0.5 *
    weight *
    (Real.pow(one, 2) * Real.pow(inner.stretch, 2) +
      Real.pow(two, 2) * Real.pow(outer.stretch, 2) +
      2 * one * two * inner.stretch * outer.stretch * Real.cos(apart));
  if (action <= SURE_ACTION) {
    return 1;
  }
  let low = 0;
  let high = 2 * action;
  for (let halving = 0; halving < HALVINGS; halving++) {
    const middle = (low + high) / 2;
    if (areaOf(middle) < action) {
      low = middle;
    } else {
      high = middle;
    }
  }
  const side = Real.asin(Math.min(1, Real.pow(unstableOf(low), -1.5)));
  return 2 / (1 + Math.PI / (2 * side));
}

function secondOf(step: Step, inner: Partner, outer: Partner, host: number): number {
  const [inside, outside, paceIn, paceOut] = SECOND_TABLE[step.fast];
  const innerLight = inner.mass <= outer.mass;
  const particle = innerLight ? inner : outer;
  const perturber = innerLight ? outer : inner;
  const share = perturber.mass / host;
  const ratio = inner.orbit / outer.orbit;
  const closing = Math.abs(ratio * outer.pace - inner.pace) / (ASTRONOMICAL_UNIT / MILLION);
  const pace =
    (innerLight ? paceIn : paceOut) *
    Real.pow(EARTH_SHARE / share, 2) *
    Real.pow(host / SUN_MASS, -0.5) *
    Math.sqrt(perturber.orbit / ASTRONOMICAL_UNIT) *
    closing;
  if (pace > SECOND_PACE) {
    return 0;
  }
  const action =
    (innerLight ? inside : outside) * (EARTH_SHARE / share) * Real.pow(particle.stretch, 2);
  return action < SECOND_SURE ? 1 : Math.min(1, SECOND_FIT[0] * Real.pow(action, SECOND_FIT[1]));
}

export function chanceOf(
  step: Step,
  inner: Partner,
  outer: Partner,
  host: number,
  apart: number,
): number {
  return orderOf(step) === 1
    ? firstOf(step, inner, outer, host, apart)
    : secondOf(step, inner, outer, host);
}

function streamOf(inner: number, outer: number, step: Step) {
  const salt = Math.imul(inner ^ STEP_SALT, 0x9e3779b1) ^ Math.imul(outer, 0x85ebca6b);
  return createRandom(salt ^ (step.fast * 16 + step.slow));
}

export function drawOf(inner: number, outer: number, step: Step): number {
  return streamOf(inner, outer, step).next();
}

export function apsesOf(inner: number, outer: number, step: Step): number {
  const stream = streamOf(inner, outer, step);
  stream.next();
  return 2 * Math.PI * stream.next();
}

export function offsetOf(step: Step, stretch: number, outer: number): number {
  if (orderOf(step) !== 1 || !(stretch > 0)) {
    return 0;
  }
  return (strengthOf(step) * outer) / ((step.fast - 1) * stretch);
}

function armsOf(step: Step): [[number, number], [number, number]] {
  return [
    [strengthOf(step), step.slow],
    [Math.abs(coefficientsOf(step.fast)[1]), step.fast],
  ];
}

export function looseOf(step: Step, inner: number, outer: number): [number, number] {
  if (orderOf(step) !== 1) {
    return [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY];
  }
  const heavier = Math.max(inner, outer);
  const [[near, slow], [far, fast]] = armsOf(step);
  return [
    ESCAPE * Real.cbrt((near * heavier) / (3 * Real.pow(slow, 2))),
    ESCAPE * Real.cbrt((far * heavier) / (3 * Real.pow(fast, 2))),
  ];
}

export function growthOf(
  step: Step,
  inner: number,
  outer: number,
  side: number,
  stretch: number,
): number {
  const [strength, order] = armsOf(step)[side];
  const held = Real.pow(stretch, 3) / (strength * Math.max(inner, outer));
  return (3 * order * held - 1) / (3 * Real.pow(order, 2) * held + 1);
}

export function heftOf(members: Member[]): number {
  const [first] = members;
  let pushed = 0;
  let held = 0;
  for (const { mass, orbit, sign } of members) {
    const reach = orbit / first.orbit;
    pushed += sign * Real.pow(mass, 2) * Real.pow(reach, -6);
    held += mass * Math.sqrt(reach);
  }
  return pushed / held;
}

export function heatsOf(members: Member[], links: [number, number][], host: Host): number[] {
  const torques = members.map(
    ({ mass, orbit, sign }) =>
      (sign * 1.5 * host.tide * GRAVITY * Real.pow(mass, 2) * Real.pow(host.radius, 5)) /
      Real.pow(orbit, 6),
  );
  const swings = members.map(({ mass, orbit }) => mass * Math.sqrt(GRAVITY * host.mass * orbit));
  const turns = members.map(({ mass, orbit }) =>
    Math.sqrt((GRAVITY * (host.mass + mass)) / Real.pow(orbit, 3)),
  );
  const pushed = torques.reduce((sum, torque) => sum + torque, 0);
  const held = swings.reduce((sum, swing) => sum + swing, 0);
  const drifts = members.map((_, at) => (swings[at] * pushed) / held - torques[at]);
  return links.map(([inner, outer], at) => {
    const side = new Set<number>([outer]);
    const queue = [outer];
    while (queue.length > 0) {
      const from = queue.pop() ?? outer;
      links.forEach(([one, other], link) => {
        if (link === at) {
          return;
        }
        const next = one === from ? other : other === from ? one : -1;
        if (next >= 0 && !side.has(next)) {
          side.add(next);
          queue.push(next);
        }
      });
    }
    const flux = [...side].reduce((sum, member) => sum + drifts[member], 0);
    return flux * (turns[inner] - turns[outer]);
  });
}

export interface Drive {
  heat: number;
  rest: number;
}

export function drivesOf(
  members: Member[],
  links: Link[],
  heats: number[],
  host: Host,
  damping: (member: number, heat: number) => number,
): Drive[] {
  const drives = members.map(() => ({ heat: 0, rest: 0 }));
  const levers = members.map(() => 0);
  const roots = members.map((_, at) => at);
  const rootOf = (at: number): number => {
    let root = at;
    while (roots[root] !== root) {
      root = roots[root];
    }
    roots[at] = root;
    return root;
  };
  const turns = members.map(({ mass, orbit }) =>
    Math.sqrt((GRAVITY * (host.mass + mass)) / Real.pow(orbit, 3)),
  );
  const firsts = links.flatMap((link, at) => {
    if (link.step === null || !(heats[at] > 0)) {
      return [];
    }
    if (orderOf(link.step) !== 1) {
      drives[link.inner].heat += heats[at];
      return [];
    }
    roots[rootOf(link.inner)] = rootOf(link.outer);
    return [{ ...link, step: link.step, heat: heats[at] }];
  });
  const totals = new Map<number, number>();
  for (const { inner, outer, step, heat } of firsts) {
    const [one, two] = coefficientsOf(step.fast);
    const inside = members[inner];
    const beyond = members[outer];
    levers[inner] +=
      (beyond.mass / host.mass) *
      Math.abs(one) *
      Math.sqrt(beyond.orbit / inside.orbit) *
      turns[outer];
    levers[outer] += (inside.mass / host.mass) * Math.abs(two) * turns[outer];
    totals.set(rootOf(inner), (totals.get(rootOf(inner)) ?? 0) + heat);
  }
  for (const [root, total] of totals) {
    const group = members.flatMap((_, at) => (rootOf(at) === root && levers[at] > 0 ? [at] : []));
    let parts = group.map(() => 0);
    let weights = parts;
    for (let pass = 0; pass < SHARE_PASSES; pass++) {
      weights = group.map((at, part) => damping(at, parts[part]) * Real.pow(levers[at], 2));
      const sum = weights.reduce((all, weight) => all + weight, 0);
      parts = weights.map((weight) => (sum > 0 ? (total * weight) / sum : 0));
    }
    const sum = weights.reduce((all, weight) => all + weight, 0);
    group.forEach((at, part) => {
      drives[at].heat += total;
      drives[at].rest += (sum - weights[part]) / Real.pow(levers[at], 2);
    });
  }
  return drives;
}
