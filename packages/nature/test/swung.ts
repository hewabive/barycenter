import { type Linked, restingOf } from "../src/chains.ts";
import { GRAVITY, SUN_MASS } from "../src/physics.ts";
import type { Step } from "../src/resonance.ts";

export const stepOf = (fast: number): Step => ({ fast, slow: fast - 1 });
const UNIT = Math.cbrt(GRAVITY * SUN_MASS);
export const TURN = 2 * Math.PI;

export interface Body {
  share: number;
  pace: number;
  rounding: number;
}

export const membersOf = (bodies: Body[], fasts: number[]): Linked[] => {
  let orbit = UNIT;
  return bodies.map(({ share, pace, rounding }, index) => {
    orbit *= index > 0 ? (fasts[index - 1] / (fasts[index - 1] - 1)) ** (2 / 3) : 1;
    return {
      mass: share * SUN_MASS,
      orbit,
      pace: pace / TURN,
      slope: 0,
      rounding: rounding / TURN,
    };
  });
};

const laplaceOf = (order: number, ratio: number, points = 4096) => {
  let sum = 0;
  for (let point = 0; point < points; point++) {
    const angle = (2 * Math.PI * point) / points;
    sum += Math.cos(order * angle) / Math.sqrt(1 - 2 * ratio * Math.cos(angle) + ratio * ratio);
  }
  return (2 * sum) / points;
};

export const pullsOf = (fast: number): [number, number] => {
  const ratio = ((fast - 1) / fast) ** (2 / 3);
  const step = 1e-5;
  const steepOf = (order: number) =>
    (ratio * (laplaceOf(order, ratio + step) - laplaceOf(order, ratio - step))) / (2 * step);
  const indirect = fast === 2 ? 2 * ratio : 0;
  return [
    -(2 * fast * laplaceOf(fast, ratio) + steepOf(fast)) / 2,
    ((2 * fast - 1) * laplaceOf(fast - 1, ratio) + steepOf(fast - 1)) / 2 - indirect,
  ];
};

export function swungOf(
  members: Linked[],
  fasts: number[],
  time: number,
  paceAt = (index: number, _stretch: number, _moved: number) => members[index].pace,
  begun?: { orbit: number; stretch: number }[],
) {
  const count = members.length;
  const pulls = fasts.map(pullsOf);
  const weights = members.map(({ mass, orbit }) => mass * Math.sqrt(orbit));
  const common =
    members.reduce((sum, { pace }, index) => sum + weights[index] * pace, 0) /
    weights.reduce((sum, weight) => sum + weight, 0);
  const rateOf = (state: number[]) => {
    const rate = state.map(() => 0);
    const orbits = members.map((_, index) => Math.exp(state[2 * count + index]));
    const turns = orbits.map((orbit) => orbit ** -1.5);
    for (const [index, { rounding }] of members.entries()) {
      const [along, across] = [state[index], state[count + index]];
      rate[index] = -rounding * along;
      rate[count + index] = -rounding * across;
      const square = along * along + across * across;
      const moved = Math.log((orbits[index] * UNIT) / members[index].orbit);
      rate[2 * count + index] =
        paceAt(index, Math.sqrt(square), moved) - common - 2 * rounding * square;
    }
    for (const [link, fast] of fasts.entries()) {
      const phase = state[3 * count + link];
      const [cosine, sine] = [Math.cos(phase), Math.sin(phase)];
      const [one, two] = pulls[link];
      const beyond =
        (turns[link] * (orbits[link] / orbits[link + 1]) * members[link + 1].mass) / SUN_MASS;
      const inside = (turns[link + 1] * members[link].mass) / SUN_MASS;
      const torque =
        -one * (state[link] * sine - state[count + link] * cosine) -
        two * (state[link + 1] * sine - state[count + link + 1] * cosine);
      rate[link] -= beyond * one * sine;
      rate[count + link] += beyond * one * cosine;
      rate[link + 1] -= inside * two * sine;
      rate[count + link + 1] += inside * two * cosine;
      rate[2 * count + link] -= 2 * (fast - 1) * beyond * torque;
      rate[2 * count + link + 1] += 2 * fast * inside * torque;
      rate[3 * count + link] = fast * turns[link + 1] - (fast - 1) * turns[link];
    }
    return rate;
  };
  const stretches =
    begun?.map(({ stretch }) => stretch) ??
    restingOf(members, fasts.map(stepOf), SUN_MASS)?.stretches ??
    members.map(() => 0);
  let state = [
    ...stretches.map((stretch, index) => (index % 2 === 0 ? stretch : -stretch)),
    ...members.map(() => 0),
    ...(begun ?? members).map(({ orbit }) => Math.log(orbit / UNIT)),
    ...fasts.map((_, link) => Math.PI * link),
  ];
  const span = 20;
  const apart: number[][] = [];
  const course: { place: number; stretches: number[] }[] = [];
  for (let now = 0; now < time; now += span) {
    const move = (rate: number[], part: number) =>
      state.map((value, index) => value + part * span * rate[index]);
    const first = rateOf(state);
    const second = rateOf(move(first, 0.5));
    const third = rateOf(move(second, 0.5));
    const fourth = rateOf(move(third, 1));
    state = state.map(
      (value, index) =>
        value + (span / 6) * (first[index] + 2 * second[index] + 2 * third[index] + fourth[index]),
    );
    course.push({
      place: state[2 * count],
      stretches: members.map((_, index) => Math.hypot(state[index], state[count + index])),
    });
    apart.push(fasts.map((_, link) => state[2 * count + link + 1] - state[2 * count + link]));
  }
  const widthAt = (from: number) => {
    const seen = apart.slice(from / span, from / span + 2000);
    return Math.max(
      ...fasts.map(
        (_, link) =>
          Math.max(...seen.map((ratios) => ratios[link])) -
          Math.min(...seen.map((ratios) => ratios[link])),
      ),
    );
  };
  const opened = fasts.map((_, link) => apart[apart.length - 1][link] - apart[0][link]);
  return { widthAt, opened, apart, course, span };
}
