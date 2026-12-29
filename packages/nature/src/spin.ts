import { decayOf, MELT_CARRIED, softenedOf, TIDE } from "./heat.ts";
import { densityOf, GRAVITY, READ_MOST, YEAR } from "./physics.ts";
import * as Real from "./real.ts";
import { eventful } from "./record.ts";
import { PULL_FIRST, PULL_NODES, workOf } from "./tides.ts";
import type { Pull } from "./types.ts";

export interface Spinner {
  mass: number;
  radius: number;
  around: number;
}

export interface Braked extends Spinner {
  orbit: number;
  rock: number;
  decay?: number;
  thorium?: number;
  potassium?: number;
  loss: number;
  yields?: (day: number) => number;
  fluid: boolean;
  from: number;
  stretch: number;
  turns: number;
  draws: number[];
}

export interface Spell {
  time: number;
  orbit: number;
  stretch: number;
  lock: number;
  tide: number;
}

export interface Slip {
  from: number;
  lock: number;
}

export interface Braking {
  from: number;
  spells: Spell[];
  slips: Slip[];
  at(time: number): Spell;
  next(time: number): number;
  still(until: number): boolean;
}

type Lying = Pick<Pull, "orbit" | "around"> & { stretch: number };

interface Kaula {
  from: number;
  twice: number[];
}

export interface Tug {
  bias: number;
  swept: () => number;
  edge: number;
  peak: number;
  hold: number;
}

const ORDERS = [8, 7, 6, 5, 4, 3, 2, 1];
const RISING = [0, 1, 2, 3, 4, 5, 6, 7, 8];
export const LOCK_DRAWS = RISING.length;
const MAXWELL = 500 * YEAR;
const ANDRADE = 0.2;
const ANDRADE_GAMMA = 0.9181687423997607;
const ANDRADE_SLOW = [100, 0.2 / YEAR];
const STIFF = 0.8e11;
const SOFTENED = (4 * Math.PI * 19) / 6;
const STRAINED = 7.9 * 1e11 * 1e-5;
const INERTIA = 0.4;
const KINK_PARTS = 16;
const TERMS = [5, 8, 130];
const TERMS_BACK = [0.35, -8, -3];
const TERMS_STEEP = 5;
const SAMPLES = 4;
const SAMPLES_LEAST = 32;
const TUG_LEAST = 1e-8;
const ROUND_LEAST = 1e-4;
const STILL = 1e-5;
const STEP_ROUND = 0.3;
const STEP_TIME = 3;
const SPELLS_MOST = 400;
const SLIP_HALVINGS = 24;
const ANDRADE_TURN = (ANDRADE * Math.PI) / 2;
const KNEAD_PARTS = 12;

export function kaulaOf(stretch: number): Kaula {
  const reach = Math.ceil(
    Math.max(
      TERMS[0] + TERMS[1] * stretch + TERMS[2] * Real.pow(stretch, 3),
      TERMS_STEEP * Real.pow(1 - stretch, -1.5),
    ),
  );
  const from = stretch < TERMS_BACK[0] ? TERMS_BACK[2] : TERMS_BACK[1];
  const samples = Math.max(SAMPLES_LEAST, SAMPLES * reach);
  const twice = new Array<number>(reach - from + 1).fill(0);
  const narrow = Math.sqrt(1 - stretch * stretch);
  for (let sample = 0; sample < samples / 2; sample++) {
    const anomaly = (2 * Math.PI * (sample + 0.5)) / samples;
    const along = Real.cos(anomaly);
    const far = 1 - stretch * along;
    const x = (along - stretch) / far;
    const y = (narrow * Real.sin(anomaly)) / far;
    const weight = 2 / (far * far * samples);
    const even = weight * (x * x - y * y);
    const odd = weight * 2 * x * y;
    const mean = anomaly - stretch * Real.sin(anomaly);
    const cosine = Real.cos(mean);
    const sine = Real.sin(mean);
    let re = Real.cos((2 + from) * mean);
    let im = Real.sin((2 + from) * mean);
    for (let at = 0; at < twice.length; at++) {
      twice[at] += even * re + odd * im;
      const turned = re * cosine - im * sine;
      im = re * sine + im * cosine;
      re = turned;
    }
  }
  return { from, twice };
}

export function kneadingOf(lock: number, stretch: number): number {
  const parts = 2 * Math.ceil(KNEAD_PARTS / Math.sqrt(1 - stretch));
  const narrow = Math.sqrt(1 - stretch * stretch);
  const [sines, cosines, along, across, near, weights] = Array.from(
    { length: 6 },
    () => new Float64Array(parts),
  );
  let sum = 0;
  for (let part = 0; part < parts; part++) {
    const anomaly = (2 * Math.PI * (part + 0.5)) / parts;
    const [cosine, sine] = [Real.cos(anomaly), Real.sin(anomaly)];
    const far = 1 - stretch * cosine;
    const mean = anomaly - stretch * sine;
    const pull = 1 / (far * far * far);
    const [x, y] = [(cosine - stretch) / far, (narrow * sine) / far];
    const [even, odd] = [pull * (x * x - y * y), pull * 2 * x * y];
    const [turned, swung] = [Real.cos(2 * lock * mean), Real.sin(2 * lock * mean)];
    sines[part] = Real.sin(mean / 2);
    cosines[part] = Real.cos(mean / 2);
    along[part] = even * turned + odd * swung;
    across[part] = odd * turned - even * swung;
    near[part] = pull;
    weights[part] = far / parts;
    const fall = (3 * stretch * sine * pull) / (far * far);
    const turning = pull * ((2 * narrow) / (far * far) - 2 * lock);
    if (part < parts / 2) {
      sum += weights[part] * weights[part] * (fall * fall + 0.75 * turning * turning);
    }
  }
  for (let one = 0; one < parts / 2; one++) {
    for (let two = 0; two < parts; two++) {
      if (two !== one) {
        const half = sines[two] * cosines[one] - cosines[two] * sines[one];
        const [first, second] = [along[two] - along[one], across[two] - across[one]];
        const third = near[two] - near[one];
        const apart = 0.75 * (first * first + second * second) + 0.25 * third * third;
        sum += (weights[one] * weights[two] * apart) / (4 * half * half);
      }
    }
  }
  return (2 * sum) / TIDE;
}

function swayingOf(stretch: number): [pulled: number, turned: number, spun: number] {
  const square = stretch * stretch;
  const open = 1 - square;
  return [
    (1 + square * (15.5 + square * (31.875 + square * (11.5625 + square * 0.390625)))) /
      Real.pow(open, 7.5),
    (1 + square * (7.5 + square * (5.625 + square * 0.3125))) / Real.pow(open, 6),
    (1 + square * (3 + square * 0.375)) / Real.pow(open, 4.5),
  ];
}

export function fluidLock(stretch: number): number {
  const [, turned, spun] = swayingOf(stretch);
  return turned / spun;
}

function fluidTide(stretch: number): number {
  const [pulled, turned, spun] = swayingOf(stretch);
  return (3 * (pulled - (turned * turned) / spun)) / TIDE;
}

export function triaxialOf(mass: number, radius: number): number {
  return (STRAINED * Real.pow(radius, 2)) / (densityOf(mass, radius) * GRAVITY * mass * radius);
}

function lagOf({ mass, radius }: Spinner): (pace: number) => number {
  const soft = (SOFTENED * Real.pow(radius, 4) * STIFF) / (GRAVITY * Real.pow(mass, 2));
  const turned = [Real.cos(ANDRADE_TURN), Real.sin(ANDRADE_TURN)];
  return (pace) => {
    const slow = MAXWELL * (1 + ANDRADE_SLOW[0] * Real.exp(-pace / ANDRADE_SLOW[1]));
    const creep = ANDRADE_GAMMA * Real.pow(pace, 1 - ANDRADE) * Real.pow(slow, -ANDRADE);
    const real = pace + creep * turned[0];
    const imaginary = 1 / MAXWELL + creep * turned[1];
    return (
      (1.5 * soft * pace * imaginary) / (Real.pow(real + soft * pace, 2) + Real.pow(imaginary, 2))
    );
  };
}

export function tugOf(
  body: Spinner & { orbit: number; triaxial?: number },
  order: number,
  { from, twice }: Kaula,
): Tug {
  const { mass, radius, around, orbit } = body;
  const turn = Math.sqrt((GRAVITY * (around + mass)) / Real.pow(orbit, 3));
  const lag = lagOf(body);
  const soft = (SOFTENED * Real.pow(radius, 4) * STIFF) / (GRAVITY * Real.pow(mass, 2));
  const pull = twice[order - from];
  const uneven = body.triaxial ?? triaxialOf(mass, radius);
  let bias = 0;
  for (let at = 0; at < twice.length; at++) {
    const apart = from + at - order;
    if (apart !== 0) {
      bias += Real.pow(twice[at], 2) * lag(Math.abs(apart) * turn) * Math.sign(apart);
    }
  }
  const widest = 2 * turn * Math.sqrt(3 * uneven * Math.abs(pull));
  const kink = (pace: number) => (pace > 0 ? Real.pow(pull, 2) * lag(pace) : 0);
  const swept = () => {
    let sum = 0;
    for (let part = 0; part < KINK_PARTS; part++) {
      const left = 1 - (part + 0.5) / KINK_PARTS;
      sum += 3 * Real.pow(left, 2) * kink(widest * Real.sin((Math.PI / 2) * Real.pow(left, 3)));
    }
    return sum / KINK_PARTS;
  };
  return {
    bias,
    swept,
    edge: kink(widest),
    peak: kink(1 / (MAXWELL * (1 + soft))),
    hold:
      (uneven * INERTIA * mass * (around + mass) * Real.pow(orbit, 3) * Math.abs(pull)) /
      (Real.pow(around, 2) * Real.pow(radius, 3)),
  };
}

export function caughtOf({ bias, swept, edge, peak, hold }: Tug): number {
  if (bias >= 0 || bias + edge > 0 || bias + peak > hold) {
    return 1;
  }
  if (bias + edge < -hold) {
    return 0;
  }
  return Math.min(1, 2 / (1 - bias / swept()));
}

export function keptOf({ bias, peak, hold }: Tug): boolean {
  return bias + Math.max(peak, hold) >= 0;
}

export function landedOf(
  body: Spinner & { orbit: number; turns: number; draws: number[] },
  kaula: Kaula,
  below: number,
): number {
  const rising = body.turns < 1;
  for (const order of rising ? RISING : ORDERS) {
    const lock = 1 + order / 2;
    const pull = kaula.twice[order - kaula.from] ?? 0;
    if (lock >= below || (!rising && lock > body.turns) || Real.pow(pull, 2) < TUG_LEAST) {
      continue;
    }
    const tug = tugOf(body, order, kaula);
    const driven = rising ? { ...tug, bias: -tug.bias } : tug;
    if (body.draws[order] < caughtOf(driven) && keptOf(driven)) {
      return lock;
    }
  }
  return 1;
}

export function brakingOf(body: Braked): Braking {
  const { mass, around, orbit, stretch, fluid, from, loss, thorium, potassium } = body;
  const radiant = body.rock * (body.decay ?? 1);
  const girth = orbit * (1 - Real.pow(stretch, 2));
  const carriedAt = (time: number) =>
    Math.max(radiant * decayOf(time, thorium, potassium), 8 * Math.PI * MELT_CARRIED * body.radius);
  const shapeAt = (oval: number) => {
    const wide = girth / (1 - Real.pow(oval, 2));
    const year = 2 * Math.PI * Math.sqrt(Real.pow(wide, 3) / (GRAVITY * (around + mass)));
    return { wide, year };
  };
  const spellAt = (time: number, oval: number, lock: number): Spell => ({
    time,
    orbit: shapeAt(oval).wide,
    stretch: oval,
    lock: fluid ? fluidLock(oval) : lock,
    tide: fluid ? fluidTide(oval) : kneadingOf(lock, oval),
  });
  const fadeOf = (time: number, { orbit: wide, stretch: oval, tide }: Spell, most = false) => {
    const { year } = shapeAt(oval);
    const work = TIDE * workOf({ mass, radius: body.radius, orbit: wide, year }, around);
    const yielding = fluid
      ? (body.yields?.(year / fluidLock(oval)) ?? loss)
      : most
        ? softenedOf(loss, Number.MAX_VALUE, 1)
        : softenedOf(loss, loss * work * tide, carriedAt(time));
    const turn = (2 * Math.PI) / year;
    return (
      (2 * (1 - Real.pow(oval, 2)) * yielding * work * tide) /
      (mass * Real.pow(turn, 2) * Real.pow(wide, 2) * Real.pow(oval, 2))
    );
  };
  const begun = (): Spell => {
    if (fluid || body.turns === 1) {
      return spellAt(from, stretch, 1);
    }
    const kaula = kaulaOf(stretch);
    return spellAt(from, stretch, landedOf(body, kaula, Number.POSITIVE_INFINITY));
  };
  const spells = [begun()];
  const slips: Slip[] = [];
  let ended = false;
  let horizon = READ_MOST;
  const step = () => {
    const last = spells[spells.length - 1];
    const { time, stretch: oval } = last;
    const left = horizon - time;
    ended =
      spells.length >= SPELLS_MOST ||
      !(left > 0) ||
      oval === 0 ||
      fadeOf(time, last, true) * left < STILL;
    if (ended) {
      return;
    }
    const fade = fadeOf(time, last);
    const span = Math.min(left, STEP_ROUND / fade, Math.max(STEP_TIME * time, 1e-3 * READ_MOST));
    const middle = oval * Real.exp((-fade * span) / 4);
    const faded = fadeOf(time + span / 2, spellAt(time + span / 2, middle, last.lock));
    const taken = Math.min(span, (2 * STEP_ROUND) / faded);
    const ovalAt = (share: number) => oval * Real.exp((-faded * taken * share) / 2);
    const rounded = ovalAt(1) < ROUND_LEAST ? 0 : ovalAt(1);
    const holds = (shape: Kaula) =>
      keptOf(tugOf({ ...body, orbit: last.orbit }, Math.round(2 * last.lock - 2), shape));
    if (fluid || last.lock === 1 || holds(kaulaOf(rounded))) {
      spells.push(spellAt(time + taken, rounded, last.lock));
      return;
    }
    let low = 0;
    let high = 1;
    for (let halving = 0; halving < SLIP_HALVINGS; halving++) {
      const half = (low + high) / 2;
      if (holds(kaulaOf(ovalAt(half)))) {
        low = half;
      } else {
        high = half;
      }
    }
    const when = time + taken * high;
    const shape = kaulaOf(ovalAt(high));
    const landed = landedOf({ ...body, orbit: last.orbit }, shape, last.lock);
    spells.push(spellAt(when, ovalAt(high), last.lock));
    spells.push(spellAt(when, ovalAt(high), landed));
    slips.push({ from: when, lock: landed });
  };
  const walkTo = (time: number) => {
    while (!ended && spells[spells.length - 1].time <= time) {
      step();
    }
  };
  const walkPast = (time: number) => {
    walkTo(time);
    while (time < Number.POSITIVE_INFINITY && time >= horizon) {
      horizon *= 2;
      ended = false;
      walkTo(time);
    }
  };
  const before: Spell = { time: 0, orbit, stretch, lock: 0, tide: 0 };
  const seatOf = (time: number) => {
    walkPast(time);
    let low = 0;
    let high = spells.length - 1;
    while (low < high) {
      const middle = (low + high + 1) >> 1;
      if (spells[middle].time <= time) {
        low = middle;
      } else {
        high = middle - 1;
      }
    }
    return low;
  };
  return {
    from,
    get spells() {
      walkPast(Number.POSITIVE_INFINITY);
      return spells;
    },
    get slips() {
      walkPast(Number.POSITIVE_INFINITY);
      return slips;
    },
    at(time) {
      if (time < from) {
        return before;
      }
      const seat = seatOf(time);
      const here = spells[seat];
      const after = spells[seat + 1];
      if (after === undefined || !(after.time > here.time)) {
        return here;
      }
      const share = (time - here.time) / (after.time - here.time);
      const oval =
        after.stretch > 0
          ? here.stretch * Real.pow(after.stretch / here.stretch, share)
          : here.stretch * (1 - share);
      return {
        time,
        orbit: girth / (1 - Real.pow(oval, 2)),
        stretch: oval,
        lock: fluid ? fluidLock(oval) : here.lock,
        tide: here.tide + (after.tide - here.tide) * share,
      };
    },
    next(time) {
      if (time < from) {
        return from;
      }
      return spells[seatOf(time) + 1]?.time ?? Number.POSITIVE_INFINITY;
    },
    still(until) {
      walkPast(from);
      return spells.length === 1 || until <= from;
    },
  };
}

function roundedBy({ orbit, around, stretch }: Lying, next: Lying | undefined): number {
  const girth = orbit * (1 - Real.pow(stretch, 2));
  const fallen = Real.pow(stretch, 2) - Real.pow(next?.stretch ?? stretch, 2);
  return ((GRAVITY * around) / (2 * girth)) * Math.max(0, fallen);
}

export function kneadsOf(
  braking: Braking,
  from: number,
  age: number,
  lies: (time: number) => Lying | null,
  every: boolean,
  trim: (value: number) => number,
  until = Number.POSITIVE_INFINITY,
): Pull[] {
  if (from > age) {
    return [];
  }
  const most = age > READ_MOST ? Number.POSITIVE_INFINITY : READ_MOST;
  const times = [from];
  for (let step = 0, end = 0, past = false; !past && end < most; step++) {
    past = end >= age;
    end = Math.min(most, PULL_FIRST * Real.pow(10, step / PULL_NODES));
    if (end > from && end < until) {
      times.push(end);
    }
  }
  if (age > READ_MOST && READ_MOST > from && READ_MOST < until) {
    times.push(READ_MOST);
    times.sort((left, right) => left - right);
  }
  times.push(...eventful(until).filter((time) => time > times[times.length - 1]));
  const last = times.find((time) => time >= age) ?? Math.max(age, READ_MOST);
  const slips = braking.slips
    .map((slip) => slip.from)
    .filter((time) => time > from && time < until);
  const rows: (Lying & { time: number })[] = [];
  for (const time of [...times, ...slips].sort((left, right) => left - right)) {
    const lying = time > times[times.length - 1] ? null : lies(time);
    if (lying === null) {
      break;
    }
    rows.push({ ...lying, time });
  }
  let owed = 0;
  const table = rows.flatMap((row, at): Pull[] => {
    const next = rows[at + 1];
    const since = row.time;
    const span = next === undefined ? 0 : next.time - since;
    owed += roundedBy(row, next);
    const rounding = span > 0 ? trim(owed / span) : 0;
    owed = span > 0 ? 0 : owed;
    const { orbit, around, stretch } = row;
    const lying = { orbit: trim(orbit), around: trim(around), stretch: trim(stretch) };
    return row.time > last || row.time >= until ? [] : [{ since, ...lying, heat: 0, rounding }];
  });
  const same = (left: Pull | undefined, right: Pull | undefined) =>
    left !== undefined &&
    (right === undefined ||
      (left.orbit === right.orbit &&
        left.around === right.around &&
        left.rounding === right.rounding));
  const closing = until < Number.POSITIVE_INFINITY ? times.findLast((time) => time < until) : null;
  return every
    ? table
    : table.filter(
        (pull, at) =>
          pull.since === closing || !(same(table[at - 1], pull) && same(pull, table[at + 1])),
      );
}
