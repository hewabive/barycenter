import { lifeIn, stagesIn } from "./metals.ts";
import { densityOf, type Gain, GRAVITY, type Life, starDawn } from "./physics.ts";
import * as Real from "./real.ts";
import { withinOf } from "./stars.ts";
import { PLUNGE } from "./tides.ts";

const STAR_LOSS = 1e7;
const STEP = 0.05;
const NODE_STEP = 0.04;
const NODE_DEPTH = 16;
const ROUND_LEAST = 1e-4;
const FAR = 20;
const SPREAD = [0.25, 0.5, 0.75];
const HALVINGS = 24;
const FALL_HALVINGS = 40;
const STILL_PARTS = 1024;
const TORN_BARE = 2.44;
const TORN_WRAPPED = 1 / 0.49;

export interface Track {
  born: number;
  metals: number;
  dawn: number;
  main: number;
  end: number;
  early: Node[];
  late: Node[] | null;
  life: (at: number) => Aged;
  edges: number[];
}

export type Aged = Life & { seed?: number };

export interface Course {
  life: (at: number) => Aged;
  edges: number[];
}

interface Node {
  at: number;
  mass: number;
  radius: number;
  glow: number;
  deep: number;
  floor: number;
}

export interface Drift {
  orbit: number;
  stretch: number;
  fell: number | null;
}

export interface Sinker {
  at(age: number): Drift;
  fall(age: number): number | null;
  given(age: number): Gain[];
  first(age: number, test: (mark: Mark, star: () => Sun) => boolean, turns?: number[]): Mark | null;
}

export interface Sun {
  mass: number;
  radius: number;
}

export interface Mark {
  time: number;
  orbit: number;
  stretch: number;
}

interface Point extends Mark {
  spin: number;
  index: number;
}

export interface Rounding {
  from: number;
  at(time: number): { orbit: number; stretch: number };
  next(time: number): number;
}

export interface Pulled {
  mass: number;
  radius: number;
  fluid: boolean;
  width?: (time: number) => number;
}

export function trackOf(born: number, course: Course | null = null, metals = 0): Track {
  const life = course?.life ?? ((at: number) => lifeIn(born, metals, at));
  const edges = course?.edges ?? stagesIn(born, metals);
  const steady = stagesIn(born, metals)[0];
  const main = Math.min(steady, ...edges.filter((edge) => edge > 0));
  const dawn = Math.min(starDawn(born), main);
  return {
    born,
    metals,
    dawn,
    main,
    end: Math.max(main, ...edges),
    early: stepped(life, dawn, main, metals),
    late: null,
    life,
    edges,
  };
}

function nodeOf(read: Track["life"], at: number, metals: number): Node {
  const { mass, radius, glow } = read(at);
  const within = withinOf({ mass, radius, glow, age: at, metals });
  return { at, mass, radius, glow, deep: (within?.wrap ?? 0) * mass, floor: within?.floor ?? 1 };
}

function apart(left: Node, right: Node): boolean {
  return (
    Math.abs(Real.log(right.radius / left.radius)) > NODE_STEP ||
    Math.abs(Real.log(right.glow / left.glow)) > 2 * NODE_STEP ||
    Math.abs(right.mass / left.mass - 1) > NODE_STEP / 4
  );
}

function stepped(life: Track["life"], from: number, to: number, metals: number): Node[] {
  const start = nodeOf(life, from, metals);
  if (to <= from) {
    return [start, { ...start, at: to }];
  }
  const nodes: Node[] = [start];
  const refine = (left: Node, right: Node, depth: number) => {
    if (depth < NODE_DEPTH && apart(left, right)) {
      const middle = nodeOf(life, (left.at + right.at) / 2, metals);
      refine(left, middle, depth + 1);
      refine(middle, right, depth + 1);
      return;
    }
    nodes.push(right);
  };
  refine(start, nodeOf(life, to - 1e-9 * (to - from), metals), 0);
  return nodes;
}

function lateOf(track: Track): Node[] {
  if (track.late !== null) {
    return track.late;
  }
  const { life } = track;
  const bounds = [track.main, ...track.edges.filter((edge) => edge > track.main)];
  const nodes: Node[] = [...track.early];
  for (let stage = 1; stage < bounds.length; stage++) {
    const from = bounds[stage - 1];
    const to = bounds[stage];
    if (to <= from) {
      continue;
    }
    nodes.push(...stepped(life, from, to, track.metals));
  }
  track.late = nodes;
  return nodes;
}

function starAt(nodes: Node[], index: number, time: number): Node {
  const left = nodes[index];
  const right = nodes[index + 1] ?? left;
  const span = right.at - left.at;
  const share = span > 0 ? Math.max(0, Math.min(1, (time - left.at) / span)) : 0;
  const blend = (from: number, to: number) => from * Real.pow(to / from, share);
  return {
    at: time,
    mass: left.mass + (right.mass - left.mass) * share,
    radius: blend(left.radius, right.radius),
    glow: blend(left.glow, right.glow),
    deep: left.deep + (right.deep - left.deep) * share,
    floor: left.floor + (right.floor - left.floor) * share,
  };
}

function envelopeOf(star: Node, turn: number): number {
  const lag = Real.cbrt(
    (star.deep * Real.pow((1 - star.floor) * star.radius, 2)) / (3 * star.glow),
  );
  const pace = Math.min(1, Real.pow(Math.PI / (turn * lag), 2));
  return (pace * star.deep) / (lag * star.mass);
}

function ratesOf(body: Pulled, star: Node, orbit: number, stretch: number): [number, number] {
  const turn = Math.sqrt((GRAVITY * (star.mass + body.mass)) / Real.pow(orbit, 3));
  const share = body.mass / star.mass;
  const near = star.radius / orbit;
  const tied = (4.5 * turn * share * Real.pow(near, 5)) / STAR_LOSS;
  const deep = star.deep > 0 ? envelopeOf(star, turn) : 0;
  const drag = deep * share * (1 + share) * Real.pow(near, 8);
  const square = stretch * stretch;
  const open = 1 - square;
  const pull =
    (1 + square * (15.5 + square * (31.875 + square * (11.5625 + square * 0.390625)))) /
    Real.pow(open, 7.5);
  const round = (1 + square * (3.75 + square * (1.875 + square * 0.078125))) / Real.pow(open, 6.5);
  return [drag * pull + tied * (1 + 14.25 * square), 4.5 * drag * round + 2.375 * tied];
}

export function sinkerOf(
  track: Track,
  body: Pulled,
  orbit: number,
  stretch: number,
  since = track.dawn,
  own: Rounding | null = null,
): Sinker {
  const born = track.born;
  const torn = body.fluid ? TORN_WRAPPED : TORN_BARE;
  const inside = (point: Point): boolean => {
    if (point.time < track.dawn) {
      return false;
    }
    const { mass, radius } = track.life(point.time);
    const width = body.width?.(point.time) ?? body.radius;
    const least = Math.max(
      PLUNGE * (radius + width),
      radius * torn * Real.cbrt(densityOf(mass, radius) / densityOf(body.mass, width)),
    );
    return ((point.orbit * born) / mass) * (1 - point.stretch) <= least;
  };
  const opened =
    own === null ? Math.max(track.dawn, since) : Math.min(track.dawn, Math.max(0, own.from));
  const swing = (at: number, oval: number) =>
    body.mass * Math.sqrt(GRAVITY * born * at * (1 - Real.pow(oval, 2)));
  const whole = swing(orbit, stretch);
  const trail: Point[] = [{ time: opened, spin: 0, orbit, stretch, index: 0 }];
  let fell: number | null = null;
  const nodesTo = (until: number) => (until <= track.main ? track.early : lateOf(track));
  let calm = 0;
  let rough = Number.POSITIVE_INFINITY;
  const quiet = (until: number) => {
    if (until > calm && until < rough) {
      const far = orbit * (1 - stretch) > FAR * track.life(Math.min(until, track.end)).swell;
      calm = far ? until : calm;
      rough = far ? rough : until;
    }
    return until <= calm;
  };
  const placed = (point: Point, nodes: Node[]): number => {
    let { index } = point;
    while (index < nodes.length - 1 && nodes[index + 1].at <= point.time) {
      index++;
    }
    return index;
  };
  const roundedBy = (point: Point, stopped: Point): Point => {
    if (own === null) {
      return stopped;
    }
    const before = own.at(point.time).stretch;
    const left = before > 0 ? own.at(stopped.time).stretch / before : 0;
    const oval = stopped.stretch * left;
    const even = oval < ROUND_LEAST ? 0 : oval;
    const drawn = (stopped.orbit * (1 - Real.pow(stopped.stretch, 2))) / (1 - Real.pow(even, 2));
    const spin =
      point.spin + swing(point.orbit, point.stretch) - swing(stopped.orbit, stopped.stretch);
    return { ...stopped, orbit: drawn, stretch: even, spin };
  };
  const stepped = (point: Point, nodes: Node[], index: number, reach: number): Point => {
    const free = point.time < track.dawn;
    const until = Math.min(reach, own?.next(point.time) ?? reach, free ? track.dawn : reach);
    if (free) {
      return roundedBy(point, { ...point, time: until, index });
    }
    const star = starAt(nodes, index, point.time);
    const actual = (point.orbit * born) / star.mass;
    const [shrink, round] = ratesOf(body, star, actual, point.stretch);
    const fastest = Math.max(shrink, point.stretch > 0 ? round : 0, 1e-300);
    let step = Math.min(until - point.time, STEP / fastest);
    const middle = starAt(nodes, index, point.time + step / 2);
    const halfway = actual * Real.exp((-shrink * step) / 2);
    const oval = point.stretch * Real.exp((-round * step) / 2);
    const [shrunk, rounded] = ratesOf(body, middle, (halfway * star.mass) / middle.mass, oval);
    const quickest = Math.max(shrunk, point.stretch > 0 ? rounded : 0);
    if (quickest * step > 2 * STEP) {
      step = STEP / quickest;
    }
    const drawn = point.orbit * Real.exp(-shrunk * step);
    const left = point.stretch * Real.exp(-rounded * step);
    const even = left < ROUND_LEAST ? 0 : left;
    return roundedBy(point, {
      time: point.time + step,
      spin: whole - swing(drawn, even),
      orbit: drawn,
      stretch: even,
      index,
    });
  };
  const reachOf = (from: Point, until: number, nodes: Node[]): Point => {
    let last = from;
    while (last.time < until) {
      const index = placed(last, nodes);
      if (index >= nodes.length - 1) {
        break;
      }
      last = stepped(last, nodes, index, Math.min(until, nodes[index + 1].at));
    }
    return last;
  };
  const crossing = (last: Point, next: Point, nodes: Node[]): number => {
    if (last.time < track.dawn) {
      return next.time;
    }
    let low = last.time;
    let high = next.time;
    for (let halving = 0; halving < FALL_HALVINGS; halving++) {
      const middle = (low + high) / 2;
      if (inside(reachOf(last, middle, nodes))) {
        high = middle;
      } else {
        low = middle;
      }
    }
    return high;
  };
  const walked = (until: number) => {
    const nodes = nodesTo(until);
    const stop = Math.min(until, track.end);
    if (trail.length === 1 && fell === null && inside(trail[0])) {
      fell = trail[0].time;
    }
    for (;;) {
      const last = trail[trail.length - 1];
      if (fell !== null || !(last.time < stop)) {
        return;
      }
      const index = placed(last, nodes);
      if (index >= nodes.length - 1) {
        return;
      }
      const next = stepped(last, nodes, index, Math.min(track.end, nodes[index + 1].at));
      trail.push(next);
      if (inside(next)) {
        fell = crossing(last, next, nodes);
      }
    }
  };
  const lastBy = (age: number): number => {
    let low = 0;
    let high = trail.length - 1;
    while (low < high) {
      const middle = Math.ceil((low + high) / 2);
      if (trail[middle].time <= age) {
        low = middle;
      } else {
        high = middle - 1;
      }
    }
    return low;
  };
  const freeAt = (time: number): Point => {
    const now = own !== null && time >= own.from ? own.at(time) : { orbit, stretch };
    return { ...trail[0], time, orbit: now.orbit, stretch: now.stretch };
  };
  const doublingTo = (age: number): number[] => {
    const times = [(track.dawn > 0 ? track.dawn : track.main) / STILL_PARTS];
    while (times[times.length - 1] < age) {
      times.push(2 * times[times.length - 1]);
    }
    return times;
  };
  const fellBy = (age: number) => (fell !== null && fell <= age ? fell : null);
  const pointAt = (age: number): Point => {
    walked(age);
    const until = Math.min(age, fell ?? age, track.end);
    return reachOf(trail[lastBy(until)], until, nodesTo(age));
  };
  const spanTo = (age: number): Point[] => {
    walked(age);
    const kept = fell === null ? trail : trail.slice(0, lastBy(fell) + 1);
    const ended =
      fell !== null && kept[kept.length - 1].time < fell ? [...kept, pointAt(fell)] : kept;
    let low = 0;
    let high = ended.length - 1;
    while (low < high) {
      const middle = Math.floor((low + high) / 2);
      if (ended[middle].time >= age) {
        high = middle;
      } else {
        low = middle + 1;
      }
    }
    return ended.slice(0, low + 1);
  };
  const trailTo = (age: number): Point[] => {
    if (age <= opened || quiet(age)) {
      return trail.slice(0, 1);
    }
    const last = pointAt(age);
    const seen = trail.slice(0, lastBy(last.time) + 1);
    return seen[seen.length - 1] === last ? seen : [...seen, last];
  };
  return {
    at(age) {
      if (age <= opened || quiet(age)) {
        const free = freeAt(age);
        return { orbit: free.orbit, stretch: free.stretch, fell: null };
      }
      const last = pointAt(age);
      return { orbit: last.orbit, stretch: last.stretch, fell: fellBy(age) };
    },
    fall(age) {
      const drift = this.at(age);
      if (drift.fell !== null) {
        return drift.fell;
      }
      if (quiet(track.end)) {
        return null;
      }
      walked(track.end);
      return fell;
    },
    given(age) {
      const drift = this.at(age);
      const last = drift.fell ?? age;
      const seen = trailTo(age);
      const spun =
        own === null ? whole - swing(drift.orbit, drift.stretch) : seen[seen.length - 1].spin;
      const moved = drift.fell === null ? Math.max(0, spun) : whole;
      if (moved <= 0) {
        return [];
      }
      const gains: Gain[] = [];
      let laid = 0;
      for (const share of SPREAD) {
        const past = seen.findIndex((point) => point.spin >= share * moved);
        if (past < 1) {
          continue;
        }
        const [before, after] = [seen[past - 1], seen[past]];
        const part = (share * moved - before.spin) / (after.spin - before.spin);
        const at = before.time + part * (after.time - before.time);
        if (at < last) {
          gains.push({ at, spin: share * moved - laid });
          laid = share * moved;
        }
      }
      gains.push({ at: last, spin: moved - laid });
      return gains;
    },
    first(age, test, turns = []) {
      const [start] = trail;
      const steps = doublingTo(age);
      const horizon = steps[steps.length - 1];
      const times = [...new Set([...steps, ...turns])]
        .filter((time) => time > 0 && time <= horizon)
        .sort((left, right) => left - right);
      const still = times.filter((time) => time <= opened || quiet(time));
      const rest = still[still.length - 1] ?? 0;
      const seen = [
        freeAt(0),
        ...still.filter((time) => time < opened).map(freeAt),
        start,
        ...still.filter((time) => time > opened).map(freeAt),
        ...(still.length === times.length || age <= opened
          ? []
          : spanTo(age).filter(({ time }) => time > Math.max(rest, opened))),
      ];
      const holds = (point: Mark, index: number) =>
        test(point, () => starAt(nodesTo(point.time), index, point.time));
      const found = seen.findIndex((point) => holds(point, point.index));
      if (found < 0) {
        return null;
      }
      const after = seen[found];
      const before = seen[found - 1] ?? after;
      const between = (share: number): Mark => ({
        time: before.time + share * (after.time - before.time),
        orbit: before.orbit * Real.pow(after.orbit / before.orbit, share),
        stretch: before.stretch + share * (after.stretch - before.stretch),
      });
      let low = 0;
      let high = 1;
      for (let halving = 0; before !== after && halving < HALVINGS; halving++) {
        const middle = (low + high) / 2;
        if (holds(between(middle), after.index)) {
          high = middle;
        } else {
          low = middle;
        }
      }
      const mark = between(high);
      return mark.time <= age ? mark : null;
    },
  };
}
