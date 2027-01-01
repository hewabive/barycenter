import { drawingOf, sumOf } from "./chains.ts";
import * as Real from "./real.ts";
import { reachOf, type Step } from "./resonance.ts";

export interface Rider {
  mass: number;
  orbit: number;
  stretch: number;
}

export interface Drift {
  pace: number;
  rounding: number;
}

interface Swaying {
  stretches: number[];
  growing: number[];
  lags: number[];
  closes: number[];
  closing: number[];
}

export interface Riding {
  riders: Rider[];
  stood?: { slowness: number; swaying: Swaying };
  passed?: number | undefined;
  left?: number;
  torqued?: number;
}

export type ReadAt = (orbits: number[]) => (stretches: number[]) => Drift[];

export interface Start {
  riding: Riding;
  steps: Step[];
  readAt: ReadAt;
}

interface Stand {
  point: Point;
  passed: number | undefined;
}

export function keptRides<Body extends object>() {
  const rides = new WeakMap<Body, { group: Body[]; steps: Step[]; riding: Riding }>();
  return {
    keep: (group: Body[], steps: Step[], riding: Riding) => {
      const ride = { group, steps, riding };
      for (const body of group) {
        rides.set(body, ride);
      }
    },
    keptOf: (group: Body[], steps: Step[]): Riding | undefined => {
      const ride = rides.get(group[0]);
      const isLast =
        ride?.group.length === group.length &&
        group.every((body, at) => body === ride.group[at] && rides.get(body) === ride) &&
        steps.every((step, link) => step === ride.steps[link]);
      return isLast ? ride.riding : undefined;
    },
    part: (low: Body, high: Body) => {
      const ride = rides.get(low);
      for (const body of ride !== undefined && ride === rides.get(high) ? ride.group : []) {
        rides.delete(body);
      }
    },
  };
}

interface Link {
  gap: number;
  out: number;
  back: number;
  framed: number;
  fade: number;
}

interface Placed extends Swaying {
  place: number;
  slow: number;
}

interface Flow extends Swaying {
  isDriven?: boolean;
  swelling: number;
  pace: number;
  common: number;
  turning: number;
  told: number[];
  asked: () => Asked;
  firm: number;
  folded: boolean;
}

type Point = Flow & Placed & { turned: number };

type Site = (stretches: number[]) => { turning: number; drifts: Drift[] };

type Slopes = [number, number, number, number];

const FRAME = Real.cbrt(2);
export const BOUNDS = { loose: 0.02, firm: 0.1, lost: 30 };
const SOLVED = {
  turns: 60,
  settled: 1e-13,
  taken: 1e-9,
  even: 1e-3,
  told: 10,
  most: 2,
  leap: 0.2,
  aside: 0.1,
  apart: 1e-9,
  flat: 1e-3,
};
interface Asked {
  over: number;
  link: number;
  isShort: boolean[];
  isPressed: boolean[];
  left: number;
}
const UNASKED: Asked = { over: -1, link: 0, isShort: [], isPressed: [], left: 0 };

const WALK = {
  climb: 0.6,
  lean: 0.3,
  most: 0.4,
  stable: 2,
  rough: 0.02,
  fold: 1e-3,
  wink: 1e-9,
  kept: 0.1,
  held: 3,
  near: 1e-3,
  crest: 0.1,
  aside: 0.05,
  torn: 0.1,
  moving: 20,
  level: 1e-9,
  rounds: 30,
  slowness: 1e-3,
  turned: 1e-4,
};
const REST = { stride: 0.2, most: 12, close: 1e-12 };
export const FADES = [0, 0, 2.78, 2.01, 1.85, 1.78, 1.75, 1.73, 1.72];
const LEANING = 1 + Math.SQRT1_2;
const QUARTER = 1.57;

const beyondOf = (value: number, one: number, two: number) =>
  Math.max(0, value - Math.max(one, two), Math.min(one, two) - value);

function solvedOf(lines: Float64Array[], band = lines.length): { answer: number[]; whole: number } {
  const size = lines.length;
  let whole = 1;
  for (let lead = 0; lead < size; lead++) {
    const [below, beyond] = [Math.min(size, lead + band + 1), Math.min(size, lead + 2 * band + 1)];
    let best = lead;
    for (let row = lead + 1; row < below; row++) {
      best = Math.abs(lines[row][lead]) > Math.abs(lines[best][lead]) ? row : best;
    }
    if (best !== lead) {
      [lines[lead], lines[best]] = [lines[best], lines[lead]];
      whole = -whole;
    }
    const leading = lines[lead];
    whole *= leading[lead];
    for (let row = lead + 1; row < below; row++) {
      const line = lines[row];
      if (line[lead] !== 0) {
        const share = line[lead] / leading[lead];
        for (let column = lead + 1; column < beyond; column++) {
          line[column] -= share * leading[column];
        }
        line[size] -= share * leading[size];
      }
    }
  }
  for (let row = size - 1; row >= 0; row--) {
    const line = lines[row];
    let rest = line[size];
    for (let column = row + 1; column < Math.min(size, row + 2 * band + 1); column++) {
      rest -= line[column] * lines[column][size];
    }
    line[size] = rest / line[row];
  }
  return { answer: lines.map((line) => line[size]), whole };
}

function tangentOf(angle: number): number {
  const held = Math.max(-QUARTER, Math.min(QUARTER, angle));
  return Real.sin(held) / Real.cos(held);
}

function dotOf(one: ArrayLike<number>, two: ArrayLike<number>): number {
  let sum = 0;
  for (let index = 0; index < one.length; index++) {
    sum += one[index] * two[index];
  }
  return sum;
}
function farthestOf(one: number[], two: number[]): number {
  let most = 0;
  for (let index = 0; index < one.length; index++) {
    most = Math.max(most, Math.abs(one[index] - two[index]));
  }
  return most;
}
const largestOf = (values: number[]) => values.indexOf(Math.max(...values));

export function crossedAt(
  aboveAt: (at: number) => number,
  ends: number[],
  values: number[],
): number {
  let [low, high] = ends;
  let [under, over] = values;
  let [at, above, side] = [high, over, 0];
  const wide = over - under;
  for (let round = 0; round < WALK.rounds && Math.abs(above) > WALK.level * wide; round++) {
    at = low + ((high - low) * under) / (under - over);
    above = aboveAt(at);
    if (above >= 0) {
      [high, over, under, side] = [at, above, side > 0 ? under / 2 : under, 1];
    } else {
      [low, under, over, side] = [at, above, side < 0 ? over / 2 : over, -1];
    }
  }
  return at;
}

const weakOf = (close: number, fade: number) =>
  (1 - (close / fade) * (close / fade) * (close / fade)) / ((1 + close) * (1 + close));
const easedOf = (close: number, fade: number) =>
  (-2 * weakOf(close, fade)) / (1 + close) -
  (3 * close * close) / (fade * fade * fade * (1 + close) * (1 + close));

const bentOf = (close: number, fade: number) => {
  const ease = 1 / (1 + close);
  const [weak, eased] = [weakOf(close, fade), easedOf(close, fade)];
  const ending = (6 * close * (close * ease - 1)) / (fade * fade * fade);
  return 2 * ease * (weak * ease - eased) + ending * ease * ease;
};

function linksOf(riders: Rider[], steps: Step[], sizes: number[], star: number) {
  const members = riders.map(({ mass }, index) => ({ mass, orbit: sizes[index], rounding: 1 }));
  const { turns, weights, beyond, inside } = drawingOf(members, steps, star);
  const turn = turns[0];
  const links: Link[] = steps.map(({ fast }, low) => {
    const framed = fast === 2 ? (FRAME * turns[low + 1] * members[low].mass) / (star * turn) : 0;
    return {
      gap: sizes[low + 1] - sizes[low],
      out: beyond[low] / turn,
      back: inside[low + 1] / turn + framed,
      framed,
      fade: FADES[fast],
    };
  });
  return { turns, weights, links };
}

export function chainOf(riders: Rider[], steps: Step[], star: number) {
  const last = steps.length;
  const sizes = [1];
  for (const step of steps) {
    sizes.push(sizes[sizes.length - 1] * reachOf(step));
  }
  const { turns, weights, links } = linksOf(riders, steps, sizes, star);
  const turn = turns[0];
  const whole = sumOf(weights);
  const meanOf = (values: number[]) =>
    values.reduce((sum, value, index) => sum + weights[index] * value, 0) / whole;
  const level = meanOf(turns) / turns[last];
  const storedOf = (values: number[]) => level * whole * meanOf(values);
  const throughOf = (paces: number[], roundings: number[], squares: number[]) => {
    const presses: number[] = [];
    let [pressed, carried, rounded, given] = [0, 0, 0, 0];
    const eased = squares.map((square, index) => roundings[index] * weights[index] * square);
    const told = steps.map(({ slow }, index) => {
      pressed += weights[index] * paces[index];
      presses.push(pressed);
      rounded += eased[index];
      const through = (pressed + 2 * carried) / (2 * slow);
      const back = (given - rounded) / slow;
      carried += through;
      given += back;
      return through + back;
    });
    return { told, presses, sum: sumOf(told) - sumOf(eased) };
  };
  const none = riders.map(() => 0);
  const fallsOf = (paces: number[]) => throughOf(paces, none, none).sum;
  let past = 0;
  const run = riders.map((_, index) => {
    past += index > 0 ? (2 / 3) * (turn / (steps[index - 1].fast * turns[index])) : 0;
    return past;
  });
  const middle = meanOf(run);
  const offsets = run.map((offset) => offset - middle);
  const spread = -fallsOf(offsets);
  const opens = steps.map((_, link) => offsets[link + 1] - offsets[link]);

  const apartOf = (along: number[]) =>
    links.map(
      ({ gap }, link) => (sizes[link] * along[link] + sizes[link + 1] * along[link + 1]) / gap,
    );
  const drawnAt = (slowness: number, closes: number[]) => {
    const wholes = [...none];
    for (let link = 0; link < last; link++) {
      const { out, back, framed, fade } = links[link];
      const weak = weakOf(closes[link], fade);
      wholes[link] += slowness * out * weak;
      wholes[link + 1] += slowness * (back * weak - framed);
    }
    return wholes;
  };
  const easingOf = (slowness: number, closes: number[]) =>
    closes.map((close, link) => slowness * easedOf(close, links[link].fade));
  const leansOf = (eases: number[], closing: number[]) => {
    const wholes = [...none];
    for (let link = 0; link < last; link++) {
      wholes[link] += links[link].out * eases[link] * closing[link];
      wholes[link + 1] += links[link].back * eases[link] * closing[link];
    }
    return wholes;
  };
  const sheet = links.map(() => new Float64Array(last + 1));
  const broad = [...links, ...links].map(() => new Float64Array(2 * last + 1));
  const clearedOf = (lines: Float64Array[], right: number[]) => {
    for (const [row, line] of lines.entries()) {
      line.fill(0);
      line[row] = 1;
      line[lines.length] = right[row];
    }
    return [...lines];
  };
  const pullInto = (
    lines: Float64Array[],
    [every, down, along]: [number, number, number],
    eases: number[],
    gives: number[],
  ) => {
    for (let row = 0; row < last; row++) {
      const { gap, out, back } = links[row];
      const [near, far] = [sizes[row] * gives[row], sizes[row + 1] * gives[row + 1]];
      const line = lines[every * row + down];
      const at = every * row + along;
      line[at] -= ((near * out + far * back) * eases[row]) / gap;
      if (row > 0) {
        line[at - every] -= (near * links[row - 1].back * eases[row - 1]) / gap;
      }
      if (row + 1 < last) {
        line[at + every] -= (far * links[row + 1].out * eases[row + 1]) / gap;
      }
    }
    return lines;
  };
  const [drags, sways, alongs, leants, acrosses, turneds] = Array.from({ length: 6 }, () => [
    ...none,
  ]);
  const acrossed = [...none];
  const swayedBy = (slowness: number, swaying: Swaying) => {
    const { lags } = swaying;
    const swelling = tangentOf(lags[last + 1]);
    for (let index = 0; index <= last; index++) {
      const drag = tangentOf(lags[index]);
      const sway = swelling < 0 ? (drag * swelling) / (drag - swelling) : swelling;
      const by = 1 + drag * drag + drag * sway;
      const over = sway * (2 * drag + sway);
      const size = by * by + over * (1 - drag * drag);
      drags[index] = drag;
      sways[index] = sway;
      leants[index] = -over / size;
      turneds[index] = by / size;
      alongs[index] = (by + over) / size + leants[index];
      acrosses[index] = (1 - drag * drag - by) / size + turneds[index];
    }
    const standingAt = (closes: number[]) => {
      const [eases, wholes] = [easingOf(slowness, closes), drawnAt(slowness, closes)];
      const lines = clearedOf(sheet, apartOf(wholes.map((one, index) => acrosses[index] * one)));
      const { answer: closing, whole } = solvedOf(pullInto(lines, [1, 0, 0], eases, turneds), 1);
      const leans = leansOf(eases, closing);
      const sides = wholes.map((one, index) => alongs[index] * one + leants[index] * leans[index]);
      return { eases, wholes, closing, whole, leans, sides };
    };
    const stood = standingAt(swaying.closes);
    const bends = swaying.closes.map(
      (close, link) => slowness * bentOf(close, links[link].fade) * stood.closing[link],
    );
    const apart = apartOf(stood.sides);
    const lines = clearedOf(
      broad,
      swaying.closes.flatMap((close, link) => [apart[link] - close, 0]),
    );
    pullInto(lines, [2, 0, 0], stood.eases, alongs);
    pullInto(lines, [2, 0, 0], bends, leants);
    pullInto(lines, [2, 0, 1], stood.eases, leants);
    pullInto(lines, [2, 1, 0], stood.eases, acrosses);
    pullInto(lines, [2, 1, 0], bends, turneds);
    pullInto(lines, [2, 1, 1], stood.eases, turneds);
    const both = solvedOf(lines, 3);
    const found = {
      answer: swaying.closes.map((_, link) => both.answer[2 * link]),
      whole: both.whole / stood.whole,
    };
    let moved = 0;
    for (const one of found.answer) {
      moved = Math.max(moved, Math.abs(one));
    }
    if (!(found.whole > 0 && moved < 1e3)) {
      return undefined;
    }
    const share = Math.min(1, SOLVED.leap / moved);
    const closes = swaying.closes.map((close, index) =>
      Math.max(-0.9, close + share * found.answer[index]),
    );
    const { wholes, closing, whole, leans, sides } = standingAt(closes);
    const [stretches, growing]: number[][] = [[], []];
    for (let index = 0; index <= last; index++) {
      const [drag, sway] = [drags[index], sways[index]];
      const rise = acrosses[index] * wholes[index] + turneds[index] * leans[index];
      const beside = drag * sides[index] + sway * rise;
      const stretch = Math.sqrt(sides[index] * sides[index] + beside * beside);
      acrossed[index] = beside;
      stretches.push(stretch);
      growing.push(
        stretch > 0 ? (sides[index] * rise + beside * (beside + drag * rise)) / stretch : 0,
      );
    }
    return {
      swaying: { stretches, growing, lags, closes, closing },
      firm: Math.min(found.whole, whole),
      moved,
    };
  };
  const askedOf = (
    slowness: number,
    turning: number,
    { lags, closes }: Swaying,
    across: number[],
    needs: number[],
    { told, presses }: { told: number[]; presses: number[] },
  ): Asked => {
    const pulls = links.map(({ out, back, framed, fade }, link) => {
      const weak = slowness * weakOf(closes[link], fade);
      return { above: out * weak, below: back * weak - slowness * framed };
    });
    const fed = riders.map((_, index) => {
      const [below, above] = [pulls[index - 1]?.below ?? 0, pulls[index]?.above ?? 0];
      const leant = weights[index] * turning * across[index];
      const size = Math.abs(below) + Math.abs(above);
      const left = size > 0 ? (needs[index] - (below + above) * leant) / size : 0;
      const [byBelow, byAbove] = [below, above].map((pull) => pull * leant + Math.abs(pull) * left);
      return { below, above, byBelow, byAbove };
    });
    const [isShort, isPressed]: boolean[][] = [[], []];
    let passed = 0;
    let asked = { over: -1, link: 0 };
    for (const [index, { below, above, byBelow }] of fed.slice(1, -1).entries()) {
      passed += told[index] - fed[index].byAbove - byBelow;
      const square = 1 + tangentOf(lags[index + 1]) * tangentOf(lags[index + 1]);
      const borne = (weights[index + 1] * below * above * turning) / square;
      const size = Math.abs(passed) + Math.abs(borne);
      for (const [link, handed] of [
        [index, -passed],
        [index + 1, passed],
      ]) {
        const [short, press] = [handed - Math.max(0, borne), -presses[link]];
        const over = size > 0 ? Math.min(short / size, press / (size + Math.abs(press))) : -1;
        isShort.push(short > 0);
        isPressed.push(press > 0);
        if (over > asked.over) {
          asked = { over, link };
        }
      }
    }
    const over = passed + told[last - 1] - fed[last - 1].byAbove - fed[last].byBelow;
    return { ...asked, isShort, isPressed, left: over / sumOf(needs.map(Math.abs)) };
  };
  const booksOf = (slowness: number, swaying: Swaying, drifts: Drift[]) => {
    const { stretches, growing } = swaying;
    const roundings = drifts.map(({ rounding }) => rounding);
    const squares = stretches.map((stretch) => stretch * stretch);
    const rising = stretches.map((stretch, index) => stretch * growing[index]);
    const common = meanOf(drifts.map(({ pace }) => pace));
    const gained = throughOf(
      drifts.map(({ pace }) => pace - common),
      roundings,
      squares,
    );
    const swelling = gained.sum / (storedOf(rising) + spread / slowness);
    const pace = common + 2 * swelling * meanOf(rising);
    const through = throughOf(
      drifts.map((drift, index) => drift.pace - pace + (swelling * offsets[index]) / slowness),
      roundings,
      squares,
    );
    const needs = squares.map(
      (square, index) => weights[index] * (roundings[index] * square + swelling * rising[index]),
    );
    return { swelling, pace, common, through, needs, rates: [...roundings, swelling] };
  };
  const size = last + 2;
  const ties = Array.from({ length: size }, () => new Float64Array(size));
  const tied = ties.map(() => new Float64Array(size + 1));
  const untie = () => {
    for (const [row, line] of ties.entries()) {
      line.fill(0);
      line[row] = 1;
    }
  };
  const settledAt = (
    slowness: number,
    from: Swaying & { isDriven?: boolean },
    site?: Site,
    isWithin = false,
  ): Flow => {
    if (site === undefined) {
      return steadiedAt(slowness, from);
    }
    const answeredAt = (rate: number, begun: Flow, isMet = false) => {
      const lagged = laggedBy(begun, Real.atan(rate / begun.turning));
      return steadiedAt(slowness, lagged, site, isMet ? undefined : rate);
    };
    if (from.isDriven !== true) {
      const met = steadiedAt(slowness, from, site);
      const own = Real.atan(met.swelling / met.turning);
      const isNear = Math.abs(own - from.lags[last + 1]) < SOLVED.aside;
      if (!met.folded && isWithin && isNear) {
        return met;
      }
      const isUnder = ({ swelling }: { swelling: number }, moved: number) => {
        const most = Real.atan((SOLVED.most * swelling) / met.turning);
        return own * most > 0 && Math.abs(most) - Math.abs(own) > SOLVED.told * moved;
      };
      const free = steadiedAt(slowness, laggedBy(met, 0), site, 0, isUnder);
      if (!met.folded && !free.folded && isUnder(free, SOLVED.settled)) {
        return met;
      }
    }
    const still = steadiedAt(slowness, laggedBy(from, 0), site, 0);
    if (still.folded || still.swelling === 0) {
      return still;
    }
    const moving = answeredAt(SOLVED.most * still.swelling, still);
    const grows = moving.swelling / still.swelling;
    return moving.folded || grows >= SOLVED.most
      ? { ...moving, isDriven: true }
      : answeredAt(still.swelling / (1 + (1 - grows) / SOLVED.most), moving, true);
  };
  const laggedBy = (
    { stretches, growing, lags, closes, closing }: Swaying,
    lag: number,
  ): Swaying => ({
    ...{ stretches, growing, closes, closing },
    lags: lags.with(last + 1, lag),
  });
  const steadiedAt = (
    slowness: number,
    from: Swaying,
    site?: Site,
    held?: number,
    isTold: (books: { swelling: number }, moved: number) => boolean = () => false,
  ): Flow => {
    untie();
    let swaying = from;
    let [swelling, pace, turning, firm, moved]: number[] = [0, 0, 1, 1, 1];
    let books: ReturnType<typeof booksOf> | undefined;
    const flowOf = (folded: boolean): Flow => {
      const { through, needs, common } = books ?? {
        through: { told: [], presses: [] },
        needs: [],
        common: 0,
      };
      const [stood, across, turned] = [swaying, [...acrossed], turning];
      let known = books === undefined ? UNASKED : undefined;
      const asked = () => {
        known ??= askedOf(slowness, turned, stood, across, needs, through);
        return known;
      };
      const { stretches, growing, lags, closes, closing } = swaying;
      return {
        ...{ stretches, growing, lags, closes, closing },
        ...{ swelling, pace, common, turning, told: through.told, asked, firm, folded },
      };
    };
    let before: { lags: number[]; misses: number[] } | undefined;
    for (let round = 0; round < SOLVED.turns && moved > SOLVED.settled; round++) {
      const { lags } = swaying;
      const next = swayedBy(slowness, swaying);
      if (next === undefined || !(next.firm > 0)) {
        swaying = next?.swaying ?? swaying;
        return flowOf(true);
      }
      ({ swaying, firm, moved } = next);
      if (site === undefined || moved > SOLVED.even) {
        continue;
      }
      const stood = site(swaying.stretches);
      turning = stood.turning;
      books = booksOf(slowness, swaying, stood.drifts);
      ({ swelling, pace } = books);
      const rates = held === undefined ? books.rates : books.rates.with(last + 1, held);
      const answered = rates.map((rate) => Real.atan(rate / turning));
      moved = Math.max(moved, farthestOf(answered, lags));
      if (isTold(books, moved)) {
        return flowOf(false);
      }
      if (moved > SOLVED.settled) {
        const misses = answered.map((one, index) => one - lags[index]);
        const way = lags.map((lag, index) => lag - (before?.lags[index] ?? lag));
        const square = dotOf(way, way);
        if (before !== undefined && square > SOLVED.apart * SOLVED.apart) {
          for (let row = 0; row < size; row++) {
            const line = ties[row];
            const off = (before.misses[row] - misses[row] - dotOf(line, way)) / square;
            for (let column = 0; column < size; column++) {
              line[column] += off * way[column];
            }
          }
        }
        before = { lags, misses };
        for (let row = 0; row < size; row++) {
          tied[row].set(ties[row]);
          tied[row][size] = misses[row];
        }
        const { answer, whole } = solvedOf([...tied]);
        const [swell, miss] = [lags[last + 1], misses[last + 1]];
        const isUneven = farthestOf(answered.slice(0, -1), lags) > SOLVED.aside;
        const isFlat = !(whole > SOLVED.flat);
        if (isFlat) {
          untie();
        }
        const leapt = Math.max(-QUARTER, Math.min(QUARTER, swell + Math.sign(miss) * SOLVED.leap));
        const share = Math.min(1, SOLVED.leap / Math.max(...answer.map(Math.abs)));
        swaying = {
          ...swaying,
          lags:
            isUneven || isFlat
              ? answered.with(last + 1, isUneven ? swell : leapt)
              : lags.map((lag, index) => lag + share * answer[index]),
        };
      }
    }
    return flowOf(!(moved < SOLVED.taken && Math.max(...swaying.stretches) < 1));
  };
  const turningAt = (place: number, slowness: number) => (turn * Real.exp(-1.5 * place)) / slowness;
  const orbitsAt = (place: number, slowness: number) =>
    sizes.map((size, index) => size * Real.exp(place + offsets[index] / slowness));
  const placesOf = (stood: Rider[]) =>
    stood.map(({ orbit }, index) => Real.log(orbit / sizes[index]));
  const placeOf = (stood: Rider[]) => meanOf(placesOf(stood));
  const openOf = (stood: Rider[]) => {
    const [places, place] = [placesOf(stood), placeOf(stood)];
    const [along, all] = [places.map((one) => one - place), offsets].map((values) =>
      meanOf(values.map((value, index) => value * offsets[index])),
    );
    return along / all;
  };
  const caughtAt = (): Flow & Placed => {
    const [places, place] = [placesOf(riders), placeOf(riders)];
    const energyOf = (stretches: number[]) =>
      storedOf(stretches.map((stretch) => stretch * stretch)) / 2;
    const stretches = riders.map(({ stretch }) => stretch);
    const stored = fallsOf(places.map((one) => one - place)) + energyOf(stretches);
    const pulls = riders.map((_, index) => {
      const { back, framed } = links[index - 1] ?? { back: 0, framed: 0 };
      return (links[index]?.out ?? 0) + back - framed;
    });
    let slow = Real.log(Real.cbrt((2 * spread) / storedOf(pulls.map((pull) => pull * pull))));
    const closes = apartOf(stretches);
    let flow: Flow = {
      ...{ stretches, growing: stretches, lags: [...none, 0], closes, closing: closes },
      ...{
        swelling: 0,
        pace: 0,
        common: 0,
        turning: 1,
        told: [],
        asked: () => UNASKED,
        firm: 1,
        folded: false,
      },
    };
    let moved = 1;
    for (let round = 0; round < 40 && Math.abs(moved) > SOLVED.settled; round++) {
      const slowness = Real.exp(slow);
      flow = settledAt(slowness, flow);
      const climbing =
        storedOf(flow.stretches.map((stretch, index) => stretch * flow.growing[index])) +
        spread / slowness;
      const missing = energyOf(flow.stretches) - spread / slowness - stored;
      moved = Math.max(-1, Math.min(1, missing / climbing));
      slow -= moved;
    }
    return { ...flow, folded: flow.folded || Math.abs(moved) > SOLVED.taken, place, slow };
  };
  return { links, weights, opens, settledAt, turningAt, orbitsAt, placeOf, openOf, caughtAt };
}

export const turningOf = (riders: Rider[]) =>
  sumOf(
    riders.map(
      ({ mass, orbit, stretch }) => mass * Math.sqrt(orbit) * (1 - (stretch * stretch) / 2),
    ),
  );

export function linkedAt(members: Rider[], link: number, step: Step, stands = 1) {
  const stood = members.map(({ orbit }) => orbit);
  const back = (stood[link] * reachOf(step) * stands) / stood[link + 1];
  const laid = stood.map((orbit, index) => (index > link ? back * orbit : orbit));
  const kept =
    turningOf(members) /
    turningOf(members.map((member, index) => ({ ...member, orbit: laid[index] })));
  return { back, orbits: laid.map((orbit) => kept * kept * orbit) };
}

export function restedOf(
  riders: Rider[],
  steps: Step[],
  star: number,
  read: (stretches: number[]) => Drift[],
): number[] | undefined {
  const chain = chainOf(riders, steps, star);
  const { place, slow, ...caught } = chain.caughtAt();
  const turning = chain.turningAt(place, 1);
  const settledFrom = (from: Swaying, at: number) =>
    chain.settledAt(Real.exp(at), from, (stretches) => ({
      turning: turning / Real.exp(at),
      drifts: read(stretches),
    }));
  let [at, flow] = [slow, settledFrom(caught, slow)];
  const side = Math.sign(flow.swelling);
  let [low, under] = [at, flow.swelling];
  for (let far = 0; flow.swelling * side > 0; far += REST.stride) {
    if (flow.folded || far > REST.most) {
      return undefined;
    }
    [low, under] = [at, flow.swelling];
    at += side * REST.stride;
    flow = settledFrom(flow, at);
  }
  let [high, over] = [at, flow.swelling];
  for (let round = 0; round < 60 && Math.abs(high - low) > REST.close && over !== 0; round++) {
    const next = round % 3 === 2 ? (low + high) / 2 : low + ((high - low) * under) / (under - over);
    flow = settledFrom(flow, next);
    if (flow.swelling * side > 0) {
      [low, under] = [next, flow.swelling];
    } else {
      [high, over] = [next, flow.swelling];
    }
  }
  return flow.folded ? undefined : flow.stretches;
}

function balanceOf({ swelling, common }: Flow, [one, two, three, four]: Slopes) {
  const [half, whole] = [(one + four) / 2, one * four - two * three];
  const off = (four * swelling - two * common) / whole;
  const away =
    whole > 0 ? Math.sqrt(off * off + (swelling * swelling) / whole) : Number.POSITIVE_INFINITY;
  return { half, whole, off, away };
}

function walkOf({ riding: { riders, stood }, steps, readAt }: Start, star: number) {
  const chain = chainOf(riders, steps, star);
  const { links, weights, opens } = chain;
  const widest = largestOf(opens);
  const parting = Real.log(opens[widest] / BOUNDS.loose);

  const drawnOn = (from: Placed & { turned: number }, turned: number, slow: number): Swaying => {
    const leapt = (way: number) => Math.max(-SOLVED.leap, Math.min(SOLVED.leap, way));
    const climbed = leapt(slow - from.slow);
    const leant = leapt(slow - from.slow + 1.5 * (turned - from.turned));
    return {
      ...from,
      lags: from.lags.map((lag) => lag + (Real.sin(2 * lag) / 2) * leant),
      closes: from.closes.map((close, link) => close + from.closing[link] * climbed),
    };
  };
  const pointAt = (
    turned: number,
    slow: number,
    from: Placed & { turned: number },
    isWithin = false,
  ): Point => {
    const slowness = Real.exp(slow);
    const sizes = chain.orbitsAt(0, slowness);
    const [shares, whole] = [
      sizes.map((size, index) => riders[index].mass * Math.sqrt(size)),
      Real.exp(turned),
    ];
    const widthOf = (stretches: number[]) => {
      let borne = 0;
      for (const [index, stretch] of stretches.entries()) {
        borne += shares[index] * (1 - (stretch * stretch) / 2);
      }
      return whole / (borne * borne);
    };
    const turning = chain.turningAt(0, slowness);
    const flow = chain.settledAt(
      slowness,
      drawnOn(from, turned, slow),
      (stretches) => {
        const width = widthOf(stretches);
        return {
          turning: turning / (width * Math.sqrt(width)),
          drifts: readAt(sizes.map((size) => width * size))(stretches),
        };
      },
      isWithin,
    );
    return { ...flow, place: Real.log(widthOf(flow.stretches)), slow, turned };
  };
  const isTorn = ({ stretches }: Point, beside: Point) => {
    const sumOf = (shareOf: (one: number, other: number) => number) =>
      stretches.reduce((sum, one, index) => sum + shareOf(one, beside.stretches[index]), 0);
    return (
      beside.folded ||
      sumOf((one, other) => Math.abs(one - other)) > WALK.torn * sumOf((one, other) => one + other)
    );
  };
  const besideOf = (at: Point, reach: number, pointBy: (aside: number) => Point) => {
    for (const aside of [reach, -reach]) {
      const beside = pointBy(aside);
      if (!isTorn(at, beside)) {
        return {
          swelling: (beside.swelling - at.swelling) / aside,
          common: (beside.common - at.common) / aside,
        };
      }
    }
    return { swelling: 0, common: 0 };
  };
  const knownSlopes = new WeakMap<Point, Slopes>();
  const slopesAt = (at: Point): Slopes => {
    const known = knownSlopes.get(at);
    if (known !== undefined) {
      return known;
    }
    const [slowed, turned] = [
      besideOf(at, WALK.slowness, (aside) => pointAt(at.turned, at.slow + aside, at, true)),
      besideOf(at, WALK.turned, (aside) => pointAt(at.turned + aside, at.slow, at, true)),
    ];
    const slopes: Slopes = [slowed.swelling, turned.swelling, slowed.common, turned.common];
    knownSlopes.set(at, slopes);
    return slopes;
  };
  const leantBy = ([one, two, three, four]: Slopes, step: number) => {
    const by = LEANING * step;
    const size = (1 - by * one) * (1 - by * four) - by * by * two * three;
    return (first: number, second: number) => [
      ((1 - by * four) * first + by * two * second) / size,
      (by * three * first + (1 - by * one) * second) / size,
    ];
  };
  const strayedBy = (from: Point, to: Point, slopes: Slopes, step: number) => {
    const [one, two, three, four] = slopes;
    const [grown, gone] = [to.slow - from.slow, to.turned - from.turned];
    const [off, aside] = leantBy(slopes, step)(
      step * (to.swelling - from.swelling - one * grown - two * gone),
      step * (to.common - from.common - three * grown - four * gone),
    );
    return Math.abs(off) + WALK.moving * Math.abs(aside);
  };
  const leaningBy = (from: Point, slopes: Slopes, step: number) => {
    const solved = leantBy(slopes, step);
    const [grown, gone] = solved(from.swelling, from.common);
    const met = pointAt(from.turned + step * gone, from.slow + step * grown, from, true);
    const [more, along] = solved(met.swelling - 2 * grown, met.common - 2 * gone);
    return {
      grown: met.folded ? Number.NaN : step * (1.5 * grown + 0.5 * more),
      gone: step * (1.5 * gone + 0.5 * along),
      met: from,
    };
  };
  const climbingBy = (from: Point, step: number) => {
    let [met, grown, gone] = [from, from.swelling / 6, from.common / 6];
    for (const [share, weight] of [
      [0.5, 1 / 3],
      [0.5, 1 / 3],
      [1, 1 / 6],
    ]) {
      const by = share * step;
      met = pointAt(from.turned + by * met.common, from.slow + by * met.swelling, met, true);
      if (met.folded) {
        return { grown: Number.NaN, gone, met };
      }
      grown += weight * met.swelling;
      gone += weight * met.common;
    }
    return { grown: step * grown, gone: step * gone, met };
  };

  const fadedOf = ({ closes }: Swaying) => links.map(({ fade }, link) => closes[link] / fade);
  const boundsOf = (point: Point) => {
    const { swelling, turning, slow, firm } = point;
    return [
      Math.max(...fadedOf(point)) - 1,
      swelling / (BOUNDS.lost * turning) - 1,
      parting - slow,
      1 - firm / BOUNDS.firm,
      point.asked().over,
    ];
  };
  const nearestOf = (point: Point) => Math.max(...boundsOf(point));
  const isClear = (from: Point, to: Point) => {
    const [before, after] = [nearestOf(from), nearestOf(to)];
    const isEasy = Math.abs(to.slow - from.slow) <= WALK.most;
    const [was, is] = [from.asked(), to.asked()];
    const isRaced = was.isShort.some(
      (isShort, index) =>
        isShort !== is.isShort[index] && was.isPressed[index] !== is.isPressed[index],
    );
    const isNear = Math.abs(after - before) <= Math.max(WALK.near, -before);
    return after >= 0 || (isEasy && isNear && !isRaced);
  };
  const steepestOf = ({ closing }: Swaying) => largestOf(closing.map(Math.abs));
  const lostBy = [
    (point: Point) => largestOf(fadedOf(point)),
    ({ told, closes }: Point) =>
      largestOf(
        links.map(({ out, back, framed, fade }, link) => {
          const weak = weakOf(closes[link], fade);
          const [near, far] = [out * weak, (back - framed) * weak];
          return told[link] / (weights[link] * near * near + weights[link + 1] * far * far);
        }),
      ),
    ({ told }: Point) =>
      largestOf(
        told.map((flow, link) =>
          opens[link] > opens[widest] * (1 - 1e-9) ? -flow : Number.NEGATIVE_INFINITY,
        ),
      ),
    steepestOf,
    ({ asked }: Point) => asked().link,
  ];
  const passedAt = (point: Point) => {
    const bound = boundsOf(point).findIndex((one) => one >= 0);
    return point.folded ? steepestOf(point) : bound < 0 ? undefined : lostBy[bound](point);
  };

  const steppedFrom = (from: Point, slopes: Slopes, most: number) => {
    const { half, whole, away } = balanceOf(from, slopes);
    const root = Math.sqrt(Math.max(0, half * half - whole));
    const sway = whole <= 0 ? 1 : Math.min(1, away / WALK.aside);
    const rate = Math.max(
      Math.abs(from.swelling) +
        WALK.moving * Math.abs(from.common) +
        Math.max(0, half + root) +
        Math.sqrt(Math.max(0, whole)) * sway,
      Number.MIN_VALUE,
    );
    const isClimbing = sway === 1 && (root - half) * WALK.climb < WALK.stable * rate;
    const fastest = Math.abs(half) + Math.sqrt(Math.abs(half * half - whole));
    const shortest = WALK.fold / Math.max(rate, fastest);
    const goneBy = (length: number): Point => {
      const { grown, gone, met } = isClimbing
        ? climbingBy(from, length)
        : leaningBy(from, slopes, length);
      return Math.abs(grown) < 1
        ? pointAt(from.turned + gone, from.slow + grown, met)
        : { ...from, folded: true };
    };
    const isEven = ({ swelling, common, slow, turned }: Point, length: number) =>
      Math.abs(slow - from.slow - (length * (from.swelling + swelling)) / 2) +
        WALK.moving * Math.abs(turned - from.turned - (length * (from.common + common)) / 2) <
      WALK.rough;
    const isBorne = ({ swelling, slow }: Point, length: number) => {
      const [one, two] = [length * from.swelling, length * swelling];
      const borne = WALK.rough * Math.max(Math.abs(one), Math.abs(two)) + SOLVED.taken;
      return beyondOf(slow - from.slow, one, two) < borne;
    };
    const isSound = (point: Point, length: number) =>
      !point.folded &&
      isBorne(point, length) &&
      (isClimbing ? isEven(point, length) : strayedBy(from, point, slopes, length) < WALK.rough);
    const isCrested = (point: Point, length: number) => {
      const [before, after] = [nearestOf(from), nearestOf(point)];
      if (after >= 0 || Math.max(before, after) < -WALK.crest) {
        return false;
      }
      const middle = goneBy(length / 2);
      const above = middle.folded ? 0 : nearestOf(middle);
      const bent = 2 * above - before - after;
      const rise = after - before;
      return above >= 0 || (Math.abs(rise) < 2 * bent && above + (rise * rise) / (8 * bent) >= 0);
    };
    let step = Math.min(most, (isClimbing ? WALK.climb : WALK.lean) / rate);
    let next = goneBy(step);
    while (
      (!isSound(next, step) || !isClear(from, next) || isCrested(next, step)) &&
      step > shortest
    ) {
      step /= 2;
      next = goneBy(step);
    }
    if (!isSound(next, step)) {
      return undefined;
    }
    if (nearestOf(next) < 0) {
      return { next, step };
    }
    const aboveOf = (point: Point) => (point.folded ? 1 : nearestOf(point));
    const aboveAt = (length: number) => {
      next = goneBy(length);
      return aboveOf(next);
    };
    step = crossedAt(aboveAt, [0, step], [aboveOf(from), aboveOf(next)]);
    return next.folded
      ? undefined
      : { next, step, passed: lostBy[largestOf(boundsOf(next))](next) };
  };

  const foundAt = () => {
    const isKept = riders.every(({ stretch }, index) => {
      const kept = stood?.swaying.stretches[index] ?? Number.POSITIVE_INFINITY;
      return Math.abs(stretch - kept) <= WALK.kept * Math.max(stretch, kept);
    });
    if (stood === undefined || !isKept) {
      return chain.caughtAt();
    }
    const place = chain.placeOf(riders);
    const open = chain.openOf(riders);
    const slow = open > 0 ? -Real.log(open) : Real.log(stood.slowness * chain.turningAt(place, 1));
    return { ...stood.swaying, place, slow, folded: false };
  };
  const found = foundAt();
  const begunAt = 2 * Real.log(turningOf(riders));
  const first = pointAt(begunAt, found.slow, { ...found, turned: begunAt });
  const faded = fadedOf(found);
  const isLost = found.folded || first.folded || Math.max(...faded) >= 1;
  let now: Stand = { point: first, passed: isLost ? largestOf(faded) : passedAt(first) };
  let before = now;
  let slopes: Slopes = [0, 0, 0, 0];
  let [count, gait] = [0, 0];
  let begun: number[] | undefined;
  const nudged = (point: Point) => {
    const { half, off, away } = balanceOf(point, slopesAt(point));
    const side = off < 0 ? -1 : 1;
    return half > 0 && away < WALK.aside
      ? pointAt(point.turned, point.slow + side * (WALK.aside - away), point)
      : point;
  };
  const between = (share: number, [from, to]: number[], [leaving, coming]: number[]) => {
    const rest = 1 - share;
    return (
      rest * rest * ((1 + 2 * share) * from + share * gait * leaving) +
      share * share * ((1 + 2 * rest) * to - rest * gait * coming)
    );
  };
  return {
    passed: () => now.passed,
    goOn: (most: number): number => {
      const point = count === 0 ? nudged(now.point) : now.point;
      begun ??= chain.orbitsAt(point.place, Real.exp(point.slow));
      slopes = count % WALK.held === 0 ? slopesAt(point) : slopes;
      count++;
      const stepped = steppedFrom(point, slopes, most);
      before = { point, passed: undefined };
      now = stepped
        ? { point: stepped.next, passed: stepped.passed }
        : { point, passed: steepestOf(point) };
      gait = stepped?.step ?? 0;
      return gait;
    },
    turnBack: () => {
      now = before;
      gait = 0;
    },
    movedAt: (short: number) => {
      const [from, to] = [before.point, now.point];
      const share = gait > 0 ? 1 - short / gait : 1;
      const place = between(share, [from.place, to.place], [from.pace, to.pace]);
      const slow = between(share, [from.slow, to.slow], [from.swelling, to.swelling]);
      const orbits = chain.orbitsAt(place, Real.exp(slow));
      return orbits.map((orbit, index) => orbit / (begun?.[index] ?? orbit));
    },
    told: (left: number): Riding => {
      const { point, passed } = now;
      if (isLost) {
        return { riders, passed, left };
      }
      const slowness = Real.exp(point.slow);
      const orbits = chain.orbitsAt(point.place, slowness);
      const { stretches, growing, lags, closes, closing } = point;
      return {
        riders: riders.map(({ mass }, index) => ({
          mass,
          orbit: orbits[index],
          stretch: stretches[index],
        })),
        stood: {
          slowness: slowness / chain.turningAt(point.place, 1),
          swaying: { stretches, growing, lags, closes, closing },
        },
        passed,
        left,
        torqued: point.turned - begunAt,
      };
    },
  };
}

export function riddenOf(
  riding: Riding,
  steps: Step[],
  star: number,
  span: number,
  readAt: ReadAt,
): Riding {
  const together = riddenTogether([{ riding, steps, readAt }], star, span, () => 0);
  const [{ left = 0, ...ridden }] = together.ridings;
  return { ...ridden, left: span - together.span + left };
}

export function riddenTogether(
  starts: Start[],
  star: number,
  most: number,
  usedAt: (moved: number[][], hour: number) => number,
): { span: number; ridings: Riding[]; moved: number[][] } {
  const walks = starts.map((start) => ({ walk: walkOf(start, star), gone: 0, from: 0 }));
  const going = walks.filter(({ walk }) => walk.passed() === undefined);
  let span = most;
  let [reached, under] = [0, -1];
  const last = () => going.reduce((one, two) => (two.gone < one.gone ? two : one));
  const go = (one: (typeof walks)[number]) => {
    const left = span - one.gone;
    const step = one.walk.goOn(left);
    one.from = one.gone;
    one.gone = step === left ? span : one.gone + step;
  };
  const overAt = (hour: number) =>
    usedAt(
      walks.map(({ walk, gone }) => walk.movedAt(Math.max(0, gone - hour))),
      hour,
    ) - 1;
  while (going.length > 0 && last().gone < span) {
    const slowest = last();
    go(slowest);
    if (slowest.walk.passed() !== undefined) {
      if (slowest.gone <= WALK.wink * most) {
        going.splice(going.indexOf(slowest), 1);
        continue;
      }
      span = slowest.gone;
    }
    const hour = last().gone;
    const over = overAt(hour);
    if (over >= 0) {
      span = crossedAt(overAt, [reached, hour], [under, over]);
      break;
    }
    [reached, under] = [hour, over];
  }
  const alone = going.length === 0 ? overAt(span) : 0;
  span = alone > 0 ? crossedAt(overAt, [0, span], [-1, alone]) : span;
  for (const one of going) {
    if (one.gone > span) {
      one.walk.turnBack();
      one.gone = one.from;
    }
    while (one.gone < span && one.walk.passed() === undefined) {
      go(one);
    }
  }
  const sooner = Math.min(...going.map(({ gone }) => gone));
  if (sooner < span && sooner > WALK.wink * most) {
    return riddenTogether(starts, star, sooner, usedAt);
  }
  return {
    span,
    ridings: walks.map(({ walk, gone }) => walk.told(span - gone)),
    moved: walks.map(({ walk }) => walk.movedAt(0)),
  };
}
