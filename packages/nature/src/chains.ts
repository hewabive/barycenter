import { type CoreRates, weakenedOf } from "./cores.ts";
import { GRAVITY } from "./physics.ts";
import * as Real from "./real.ts";
import { coefficientsOf, type Step } from "./resonance.ts";

export interface Linked {
  mass: number;
  orbit: number;
  pace: number;
  slope: number;
  rounding: number;
  returning?: number;
}

export interface Drawn extends Pick<Linked, "mass" | "orbit" | "rounding"> {
  round: CoreRates["round"];
  stretch: number;
}

interface Oval {
  orbit: number;
  stretch: number;
}

export interface Resting {
  stretches: number[];
  modes: { growth: number; nearness: number; swings: number[] }[];
}

const SEPARATED = 1 / 8;
const TURNS_MOST = 60;
const REST = { least: 1e-4, most: 0.25, near: 1e-7, tries: 200 };
const OUTER_PULLS: Record<number, number> = {
  2: 0.428,
  3: 2.484,
  4: 3.283,
  5: 4.084,
  6: 4.885,
  7: 5.686,
  8: 6.488,
  9: 7.289,
  10: 8.091,
  11: 8.892,
  12: 9.694,
  13: 10.496,
  14: 11.298,
  15: 12.1,
  16: 12.902,
};

const weightOf = ({ mass, orbit }: Pick<Linked, "mass" | "orbit">) => mass * Math.sqrt(orbit);
const sumOf = (values: number[]) => values.reduce((sum, value) => sum + value, 0);

function swingingOf(line: number[], side: number[]): { values: number[]; vectors: number[][] } {
  const size = line.length;
  const values = [...line];
  const ties = [...side, 0];
  const vectors = line.map((_, row) => line.map((_, column): number => (row === column ? 1 : 0)));
  const loose = (at: number) =>
    Math.abs(ties[at]) <= Number.EPSILON * (Math.abs(values[at]) + Math.abs(values[at + 1]));
  for (let first = 0; first < size; first++) {
    for (let turn = 0; turn < TURNS_MOST; turn++) {
      let last = first;
      while (last < size - 1 && !loose(last)) {
        last++;
      }
      if (last === first) {
        break;
      }
      const half = (values[first + 1] - values[first]) / (2 * ties[first]);
      const root = Math.sqrt(half * half + 1);
      let lead = values[last] - values[first] + ties[first] / (half + (half >= 0 ? root : -root));
      let [sine, cosine, shift] = [1, 1, 0];
      let at = last - 1;
      for (; at >= first; at--) {
        const [off, on] = [sine * ties[at], cosine * ties[at]];
        const length = Math.sqrt(off * off + lead * lead);
        ties[at + 1] = length;
        if (length === 0) {
          values[at + 1] -= shift;
          ties[last] = 0;
          break;
        }
        [sine, cosine] = [off / length, lead / length];
        const base = values[at + 1] - shift;
        const turned = (values[at] - base) * sine + 2 * cosine * on;
        shift = sine * turned;
        values[at + 1] = base + shift;
        lead = cosine * turned - on;
        for (const row of vectors) {
          const [low, high] = [row[at], row[at + 1]];
          row[at + 1] = sine * low + cosine * high;
          row[at] = cosine * low - sine * high;
        }
      }
      if (at < first) {
        values[first] -= shift;
        ties[first] = lead;
        ties[last] = 0;
      }
    }
  }
  return { values, vectors };
}

function drawingOf(
  members: Pick<Linked, "mass" | "orbit" | "rounding">[],
  steps: Step[],
  star: number,
) {
  const last = members.length - 1;
  const turns = members.map(({ orbit }) => Math.sqrt((GRAVITY * star) / (orbit * orbit * orbit)));
  const weights = members.map(weightOf);
  const beyond = members.map(({ orbit }, index) =>
    index < last
      ? (turns[index] *
          (orbit / members[index + 1].orbit) *
          Math.abs(coefficientsOf(steps[index].fast)[0]) *
          members[index + 1].mass) /
        star
      : 0,
  );
  const inside = members.map((_, index) =>
    index > 0
      ? (turns[index] * OUTER_PULLS[steps[index - 1].fast] * members[index - 1].mass) / star
      : 0,
  );
  const pulls = beyond.map((pull, index) => pull + inside[index]);
  const eased = members.map(({ rounding }, index) => rounding * weights[index] * pulls[index]);
  let [rounded, given] = [0, 0];
  const returned = steps.map(({ slow }, index) => {
    rounded += eased[index] * pulls[index];
    const back = (given - rounded) / slow;
    given += back;
    return back;
  });
  const lost = sumOf(eased.map((ease, index) => ease * pulls[index])) - sumOf(returned);
  return { turns, weights, beyond, inside, pulls, eased, returned, lost };
}

function pressedOf(paces: number[], weights: number[], steps: Step[]): number[] {
  const pace = sumOf(paces.map((one, index) => weights[index] * one)) / sumOf(weights);
  let pressed = 0;
  return steps.map((_, index) => {
    pressed += weights[index] * (paces[index] - pace);
    return pressed;
  });
}

function carriedOf(pressed: number[], steps: Step[]): number[] {
  let carried = 0;
  return steps.map(({ slow }, index) => {
    const through = (pressed[index] + 2 * carried) / (2 * slow);
    carried += through;
    return through;
  });
}

export function yieldingOf(members: Linked[], steps: Step[], star: number): number | undefined {
  const drawing = drawingOf(members, steps, star);
  const { weights, beyond, inside, eased, returned, lost } = drawing;
  const paces = members.map(({ pace }) => pace);
  const pressed = pressedOf(paces, weights, steps);
  const carried = carriedOf(pressed, steps);
  const whole = sumOf(carried);
  const square = whole > 0 ? whole / lost : 0;
  let [link, most]: [number | undefined, number] =
    whole < 0 ? [pressed.indexOf(Math.min(...pressed)), 0] : [undefined, 1];
  let passed = 0;
  for (const index of steps.slice(1).keys()) {
    const own = eased[index] * beyond[index] + eased[index + 1] * inside[index + 1];
    passed += carried[index] + square * (returned[index] - own);
    const borne =
      weights[index + 1] *
      beyond[index + 1] *
      inside[index + 1] *
      (square > 0 ? Math.sqrt(square) : 1);
    const drawn = passed > 0 ? index + 1 : index;
    if (pressed[drawn] < 0 && Math.abs(passed) > most * borne) {
      most = Math.abs(passed) / borne;
      link = drawn;
    }
  }
  return link;
}

export function stretchesOf(members: Drawn[], steps: Step[], star: number): number[] {
  const { weights, pulls, lost } = drawingOf(members, steps, star);
  const round = members.map(() => 0);
  if (!(lost > 0)) {
    return round;
  }
  const stirred = (stretches: number[]) =>
    sumOf(stretches.map((stretch, index) => weights[index] * stretch * stretch));
  const least = REST.least / Math.max(...pulls);
  const present = stirred(members.map(({ stretch }) => stretch)) / stirred(pulls);
  let slowness = Math.max(least, Math.sqrt(present));
  let [low, high] = [0, Number.POSITIVE_INFINITY];
  for (let turn = 0; turn < REST.tries; turn++) {
    const weakened = members.map(({ round, orbit }, index) => {
      const { drift, slope } = weakenedOf(round, slowness * pulls[index]);
      return { pace: drift / orbit, slope: slope / orbit };
    });
    const [pressed, bend] = [
      weakened.map(({ pace }) => pace),
      weakened.map(({ slope }) => slope),
    ].map((paces) => sumOf(carriedOf(pressedOf(paces, weights, steps), steps)) / lost);
    const square = slowness * slowness;
    const missing = pressed - square;
    if (missing > 0) {
      low = slowness;
    } else if (slowness <= least) {
      return round;
    } else {
      high = slowness;
    }
    const steep = 2 * square - bend;
    const most = missing > 0 ? REST.most : -REST.most;
    const step = steep > 0 ? Math.max(-REST.most, Math.min(REST.most, missing / steep)) : most;
    const next = Math.max(least, slowness * (1 + step));
    if (Math.abs(step) < REST.near) {
      slowness = next;
      break;
    }
    slowness = next > low && next < high ? next : (low + high) / 2;
  }
  return pulls.map((pull) => slowness * pull);
}

export function touchingOf(low: Oval, high: Oval): number {
  const reach = low.orbit * low.stretch + high.orbit * high.stretch;
  return reach > 0 ? (high.orbit - low.orbit) / reach : Number.POSITIVE_INFINITY;
}

export function restingOf(members: Linked[], steps: Step[], star: number): Resting | undefined {
  const last = members.length - 1;
  const { turns, weights, beyond, inside, pulls, lost } = drawingOf(members, steps, star);
  const paces = members.map(({ pace }) => pace);
  const square = lost / sumOf(carriedOf(pressedOf(paces, weights, steps), steps));
  if (!(square > 0 && square < Number.POSITIVE_INFINITY)) {
    return undefined;
  }
  const precession = Math.sqrt(square);
  const stretches = pulls.map((pull) => pull / precession);
  const arms = members.map((_, index) => weights[index] * stretches[index]);
  const stiff = steps.map((_, link) =>
    Math.sqrt(arms[link] * beyond[link] + arms[link + 1] * inside[link + 1]),
  );
  const line = steps.map(
    ({ fast, slow }, link) =>
      3 *
      slow *
      turns[link] *
      stiff[link] *
      stiff[link] *
      (slow / weights[link] + fast / weights[link + 1]),
  );
  const side = steps
    .slice(1)
    .map(
      ({ slow }, link) =>
        (-3 * slow * turns[link + 1] * stiff[link] * stiff[link + 1] * steps[link].fast) /
        weights[link + 1],
    );
  const { values, vectors } = swingingOf(line, side);
  const modes = values.map((value, mode) => {
    const swings = steps.map((_, link) => vectors[link][mode] / stiff[link]);
    const stirs = members.map(
      (_, index) =>
        (index < last ? beyond[index] * swings[index] : 0) +
        (index > 0 ? inside[index] * swings[index - 1] : 0),
    );
    const pushes = steps.map((_, link) => stiff[link] * vectors[link][mode]);
    let [stirred, damped, driven, returned] = [0, 0, 0, 0];
    for (const [index, { rounding, returning = 0 }] of members.entries()) {
      const stirring = weights[index] * stirs[index] * stirs[index];
      stirred += stirring;
      damped += rounding * stirring;
      const push =
        (index > 0 ? steps[index - 1].fast * pushes[index - 1] : 0) -
        (index < last ? steps[index].slow * pushes[index] : 0);
      returned += (1.5 * returning * turns[index] * push * push) / weights[index];
    }
    for (const [link, { slow }] of steps.entries()) {
      const [near, far] = [link, link + 1].map((index) => {
        const { rounding, slope } = members[index];
        return (rounding * stretches[index] - slope / (4 * stretches[index])) * stirs[index];
      });
      const apart = near - far;
      driven += 3 * vectors[link][mode] * stiff[link] * slow * turns[link] * apart;
    }
    const nearness = (precession * stirred) / value;
    return {
      growth: (driven - returned - precession * damped) / (value * (1 + nearness)),
      nearness,
      swings,
    };
  });
  return { stretches, modes };
}

export function growthsOf(members: Linked[], steps: Step[], star: number): number[] {
  const modes = restingOf(members, steps, star)?.modes ?? [];
  const growths = steps.map(() => Number.NEGATIVE_INFINITY);
  let most = Number.NEGATIVE_INFINITY;
  for (const { growth, nearness, swings } of modes) {
    if (!(nearness < SEPARATED)) {
      continue;
    }
    const link = swings.reduce(
      (widest, swing, index) => (Math.abs(swing) > Math.abs(swings[widest]) ? index : widest),
      0,
    );
    growths[link] = Math.max(growths[link], growth);
    most = Math.max(most, growth);
  }
  return growths.map((growth) =>
    growth > Number.NEGATIVE_INFINITY
      ? growth
      : most > Number.NEGATIVE_INFINITY
        ? Math.min(0, most)
        : 0,
  );
}

export function steadinessOf(
  members: Pick<Linked, "mass" | "orbit">[],
  steps: Step[],
  star: number,
): number {
  let [slowest, fastest] = [Number.POSITIVE_INFINITY, 0];
  for (const [index, { fast, slow }] of steps.entries()) {
    const { mass, orbit } = members[index];
    const turn = Math.sqrt((GRAVITY * star) / (orbit * orbit * orbit));
    const libration =
      1.5 *
      turn *
      Real.pow((mass + members[index + 1].mass) / star, 2 / 3) *
      Real.pow(Real.pow(slow, 10) / Real.pow(fast, 4), 1 / 9) *
      Real.cbrt(3 * Real.pow(coefficientsOf(fast)[0], 2));
    fastest = Math.max(fastest, libration);
    const next = steps[index + 1];
    const apart = next === undefined ? 0 : Math.abs(next.fast - fast + 1) / (fast * next.fast);
    if (apart > 0) {
      slowest = Math.min(slowest, apart * turn);
    }
  }
  return slowest / fastest;
}
