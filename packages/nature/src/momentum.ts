import { breakOf, fullOf, quickenedOf, rateOf, storeOf } from "./figure.ts";
import { WAVES_REACH } from "./leans.ts";
import { READ_MOST } from "./physics.ts";
import * as Real from "./real.ts";
import { eventful } from "./record.ts";
import type { Bearer, Piece } from "./tides.ts";

export const POWER = 6.5;
const SCAN = 48;
const HALVINGS = 48;
const HELD_STEP = 0.97;
const LATE_STEP = 0.7;
const CLOSE = 1e-9;
const LEAP = 1e-3;
const CUT = 0.5;
const LATE = 1e-4;
const NEVER = Number.POSITIVE_INFINITY;
const ROUNDS_MOST = 2000;

export interface Frame {
  mass: number;
  width: number;
  unit: number;
  pace: number;
  turning: number;
  bid: number;
  least: number;
  loss: number;
  tied: number;
}

export interface Load {
  swing: number;
  whole: number;
  out: number;
  in: number;
  torn: number;
  far: number;
  waved: boolean;
}

export interface Strand extends Piece {
  at: number;
  store: number;
  loss: number;
  swing: number;
  whole: number;
  hold: "free" | "held" | "bid";
}

export interface Stand {
  time: number;
  orbit: number;
  spin: number;
  held: boolean;
  falling: boolean;
}

export interface Spin {
  marks: number[];
  store: (time: number) => number;
  rate: (time: number) => number;
  drain: (time: number) => number;
  held: (time: number) => boolean;
}

function wound(frame: Frame, rate: number): number {
  return frame.unit * storeOf(rate / frame.pace, frame.turning);
}

function turned(frame: Frame, store: number): number {
  return frame.pace * rateOf(store / frame.unit, frame.turning);
}

function kept(frame: Frame, store: number): number {
  return Math.min(store, frame.unit * fullOf(frame.turning));
}

function drainOf({ loss, least, tied }: Frame, store: number, time: number): number {
  if (loss === 0) {
    return 0;
  }
  const asked = (store - least) / (tied - time);
  return store < least ? Math.min(-loss, asked) : Math.max(loss, asked);
}

function cutAt(tied: number, time: number): number {
  const left = tied - time;
  return time < READ_MOST && left > LATE * tied ? time + CUT * left : NEVER;
}

function quickened(frame: Frame, store: number): number {
  return (frame.pace / frame.unit) * quickenedOf(store / frame.unit, frame.turning);
}

const frames = new WeakMap<Bearer, Frame[]>();

export function framesOf(bearer: Bearer): Frame[] {
  const known = frames.get(bearer);
  if (known !== undefined) {
    return known;
  }
  const [first] = bearer.stages;
  const bid = (2 * Math.PI) / bearer.bid;
  const bare = bearer.stages.map((stage): Frame => {
    const pace = breakOf(stage.mass, stage.radius);
    const frame = {
      mass: stage.mass,
      width: stage.mass / first.mass,
      unit: stage.mass * Real.pow(stage.radius, 2) * pace,
      pace,
      turning: bearer.turning,
      bid,
      least: 0,
      loss: 0,
      tied: bearer.tied,
    };
    return { ...frame, least: wound(frame, bid) };
  });
  const [born] = bare;
  const span = bearer.tied - bearer.born;
  const braked = span > 0 && span < NEVER;
  const excess = wound(born, (2 * Math.PI) / bearer.day) - born.least;
  const made = bare.map((frame) => ({
    ...frame,
    loss: braked
      ? (Math.abs(excess) / span) * (frame.unit / frame.pace / (born.unit / born.pace))
      : 0,
  }));
  frames.set(bearer, made);
  return made;
}

export function breaksOf(spin: Spin): number[] {
  return spin.marks
    .filter((mark) => mark > 0 && mark < NEVER)
    .flatMap((mark) => {
      const eve = mark * (1 - CLOSE);
      const leaps = Math.abs(spin.rate(mark) / spin.rate(eve) - 1) > LEAP;
      return leaps ? eventful(mark) : spin.held(mark) === spin.held(eve) ? [] : [mark];
    });
}

function strandAt(strands: Strand[], time: number): Strand {
  let low = 0;
  let high = strands.length - 1;
  while (low < high) {
    const middle = (low + high + 1) >> 1;
    if (strands[middle].from <= time) {
      low = middle;
    } else {
      high = middle - 1;
    }
  }
  return strands[low];
}

export function spinOf(bearer: Bearer, strands: Strand[], until = NEVER): Spin {
  const frames = framesOf(bearer);
  const orbitOf = (strand: Strand, since: number) =>
    Real.pow(strand.value + strand.slope * since, 1 / POWER) / frames[strand.at].width;
  const freely = (strand: Strand, since: number) => {
    const spent = strand.loss * since;
    const swung = strand.swing > 0 ? strand.swing * Math.sqrt(orbitOf(strand, since)) : 0;
    return kept(frames[strand.at], strand.store - spent - swung);
  };
  const monthOf = (strand: Strand, since: number) =>
    Math.sqrt(strand.whole / Real.pow(orbitOf(strand, since), 3));
  const sinceOf = (strand: Strand, time: number) => {
    const then = Math.min(time, until);
    return then === NEVER ? 0 : Math.max(0, then - strand.from);
  };
  return {
    marks: strands.map(({ from }) => from),
    store(time) {
      const strand = strandAt(strands, time);
      const since = sinceOf(strand, time);
      const frame = frames[strand.at];
      return strand.hold === "free"
        ? freely(strand, since)
        : strand.hold === "held"
          ? wound(frame, monthOf(strand, since))
          : frame.least;
    },
    rate(time) {
      const strand = strandAt(strands, time);
      const since = sinceOf(strand, time);
      const frame = frames[strand.at];
      return strand.hold === "free"
        ? turned(frame, freely(strand, since))
        : strand.hold === "held"
          ? monthOf(strand, since)
          : frame.bid;
    },
    drain(time) {
      const strand = strandAt(strands, time);
      const since = sinceOf(strand, time);
      const given =
        (strand.swing * strand.slope * Math.sqrt(orbitOf(strand, since))) /
        (2 * POWER * (strand.value + strand.slope * since));
      return strand.hold === "bid" && strand.slope < 0 ? -given : strand.loss;
    },
    held: (time) => strandAt(strands, time).hold === "held",
  };
}

function untilOf(bearer: Bearer, at: number, time: number): number {
  return Math.min(bearer.stages[at + 1]?.from ?? NEVER, time < bearer.tied ? bearer.tied : NEVER);
}

export function stageAt(bearer: Pick<Bearer, "stages">, time: number): number {
  const { stages } = bearer;
  let at = 0;
  while (at + 1 < stages.length && stages[at + 1].from <= time) {
    at += 1;
  }
  return at;
}

export function boundAt(bearer: Bearer, time: number): number {
  return untilOf(bearer, stageAt(bearer, time), time);
}

export function bornSpin(bearer: Bearer): number {
  return wound(framesOf(bearer)[stageAt(bearer, bearer.born)], (2 * Math.PI) / bearer.day);
}

export function aloneFrom(bearer: Bearer, strands: Strand[], start: number, spin: number): void {
  const frames = framesOf(bearer);
  let at = stageAt(bearer, start);
  let time = start;
  let store = kept(frames[at], spin);
  while (time < NEVER) {
    const frame = frames[at];
    const until = untilOf(bearer, at, time);
    const lay = (from: number, loss: number, hold: Strand["hold"]) =>
      strands.push({ from, value: 0, slope: 0, at, store, loss, swing: 0, whole: 0, hold });
    if (time >= bearer.tied) {
      lay(time, 0, "bid");
    } else if (frame.loss > 0 && store !== frame.least) {
      const drain = drainOf(frame, store, time);
      const even = time + (store - frame.least) / drain;
      lay(time, drain, "free");
      if (even < until) {
        store = frame.least;
        lay(even, 0, "bid");
      } else {
        store -= drain * (until - time);
      }
    } else {
      lay(time, 0, "free");
    }
    time = until;
    if (at + 1 < bearer.stages.length && time === bearer.stages[at + 1].from) {
      const rate = turned(frame, store);
      at += 1;
      store = wound(frames[at], rate);
    }
  }
}

export function marched(
  bearer: Bearer,
  at: number,
  load: Load,
  stand: Stand,
  last: number,
  strands: Strand[],
): boolean {
  const frame = framesOf(bearer)[at];
  const { swing, whole, torn, far } = load;
  let until = last;
  const lift = Real.pow(frame.width, POWER);
  const monthOf = (orbit: number) => Math.sqrt(whole / Real.pow(orbit, 3));
  const fullAt = (orbit: number) => wound(frame, monthOf(orbit)) + swing * Math.sqrt(orbit);
  const rising = (orbit: number) => {
    const month = monthOf(orbit);
    return quickened(frame, wound(frame, month)) * swing * Math.sqrt(orbit) > 3 * month;
  };
  const lay = (slope: number, loss: number, hold: Strand["hold"]) =>
    strands.push({
      from: stand.time,
      value: lift * Real.pow(stand.orbit, POWER),
      slope: lift * slope,
      at,
      store: stand.spin + swing * Math.sqrt(stand.orbit),
      loss,
      swing,
      whole,
      hold,
    });
  const follow = () => {
    const { orbit, time } = stand;
    const drain = drainOf(frame, stand.spin, time);
    if (drain === 0) {
      lay(0, 0, "held");
      stand.time = until;
      return;
    }
    if (!rising(orbit)) {
      stand.held = false;
      stand.falling = true;
      return;
    }
    let next = Math.max((time < READ_MOST ? HELD_STEP : LATE_STEP) * orbit, torn);
    if (!rising(next)) {
      let low = next;
      let high = orbit;
      for (let halving = 0; halving < HALVINGS; halving++) {
        const middle = (low + high) / 2;
        if (rising(middle)) {
          high = middle;
        } else {
          low = middle;
        }
      }
      next = high;
    }
    const lasts = (fullAt(orbit) - fullAt(next)) / drain;
    const slope = (Real.pow(next, POWER) - Real.pow(orbit, POWER)) / lasts;
    if (!(lasts > 0)) {
      stand.held = false;
      stand.falling = true;
      return;
    }
    if (-slope > load.in) {
      stand.held = false;
      return;
    }
    lay(slope, drain, "held");
    const stop = Math.min(until, time + lasts);
    stand.orbit =
      stop < until ? next : Real.pow(Real.pow(orbit, POWER) + slope * (stop - time), 1 / POWER);
    stand.spin = wound(frame, monthOf(stand.orbit));
    stand.time = stop;
  };
  const rest = () => {
    const { time, spin } = stand;
    const month = wound(frame, monthOf(stand.orbit));
    const low = Math.max(month, frame.least);
    const drain = drainOf(frame, spin, time);
    lay(0, drain, "free");
    const stop = drain > 0 ? time + (spin - low) / drain : NEVER;
    if (stop >= until) {
      stand.spin = frame.loss > 0 ? spin - drain * (until - time) : spin;
      stand.time = until;
      return;
    }
    stand.spin = low;
    stand.time = stop;
    stand.held = month >= frame.least;
  };
  const idle = () => {
    const { time, spin } = stand;
    const bidden = frame.loss > 0 && Math.abs(spin - frame.least) <= CLOSE * frame.least;
    const drain = bidden ? 0 : drainOf(frame, spin, time);
    const even = drain === 0 ? NEVER : time + (spin - frame.least) / drain;
    lay(0, drain, bidden ? "bid" : "free");
    stand.spin = even <= until ? frame.least : drain === 0 ? spin : spin - drain * (until - time);
    stand.time = Math.min(even, until);
  };
  const sink = () => {
    const { orbit, time } = stand;
    const balance = Real.pow((swing * load.in) / (2 * POWER * frame.loss), 1 / 6);
    const level = Math.max(torn, balance);
    lay(-load.in, 0, "bid");
    const arrive = time + (Real.pow(orbit, POWER) - Real.pow(level, POWER)) / load.in;
    stand.time = Math.min(arrive, until);
    stand.orbit =
      arrive <= until
        ? level
        : Real.pow(Real.pow(orbit, POWER) - load.in * (until - time), 1 / POWER);
    stand.spin = frame.least;
    return arrive <= until && level === torn;
  };
  for (let round = 0; stand.time < last && round < ROUNDS_MOST; round++) {
    until = Math.min(last, frame.loss > 0 ? cutAt(frame.tied, stand.time) : NEVER);
    if (stand.held) {
      if (stand.orbit <= torn) {
        return true;
      }
      follow();
      continue;
    }
    const { orbit, time, spin } = stand;
    const outward = !stand.falling && turned(frame, spin) > monthOf(orbit) * (1 + CLOSE);
    if (outward && orbit >= far * (1 - CLOSE)) {
      rest();
      continue;
    }
    if (!outward && orbit <= torn) {
      return true;
    }
    if (!outward && load.waved && monthOf(orbit) >= (1 + WAVES_REACH / 2) * turned(frame, spin)) {
      idle();
      continue;
    }
    if (!outward && frame.loss > 0 && Math.abs(spin - frame.least) <= CLOSE * frame.least) {
      const given = (swing * load.in) / (2 * POWER * Real.pow(orbit, 6));
      if (given < frame.loss * (1 - CLOSE)) {
        if (sink()) {
          return true;
        }
        continue;
      }
    }
    const pull = outward ? load.out : -load.in;
    const bound = outward ? far : torn;
    const total = spin + swing * Math.sqrt(orbit);
    const drain = drainOf(frame, spin, time);
    const slow = drain < 0;
    const when = (place: number) => time + (Real.pow(place, POWER) - Real.pow(orbit, POWER)) / pull;
    const left = (place: number) => {
      const spent = frame.loss > 0 ? drain * (when(place) - time) : 0;
      return total - spent - swing * Math.sqrt(place);
    };
    const arrive = when(bound);
    const end =
      arrive <= until ? bound : Real.pow(Real.pow(orbit, POWER) + pull * (until - time), 1 / POWER);
    const meets = (place: number) =>
      !stand.falling && turned(frame, left(place)) > monthOf(place) !== outward;
    const ebbs = (place: number) => {
      const under = left(place) < frame.least;
      return frame.loss > 0 && !outward && under !== slow;
    };
    const quits = (place: number) =>
      load.waved &&
      !outward &&
      monthOf(place) >= (1 + WAVES_REACH / 2) * turned(frame, kept(frame, left(place)));
    const steps = Math.max(2, Math.ceil((SCAN * Real.log(end / orbit)) / Real.log(bound / orbit)));
    let stop = end;
    let met = false;
    let ebbed = false;
    let quit = false;
    let before = orbit;
    for (let step = 1; step <= steps && !met && !ebbed && !quit; step++) {
      const ahead = step === steps ? end : orbit * Real.pow(end / orbit, step / steps);
      ebbed = ebbs(ahead);
      met = !ebbed && meets(ahead);
      quit = !ebbed && !met && quits(ahead);
      if (met || ebbed || quit) {
        const crosses = ebbed ? ebbs : met ? meets : quits;
        let low = before;
        let high = ahead;
        for (let halving = 0; halving < HALVINGS; halving++) {
          const middle = Math.sqrt(low * high);
          if (crosses(middle)) {
            high = middle;
          } else {
            low = middle;
          }
        }
        stop = quit ? high : low;
      }
      before = ahead;
    }
    lay(pull, drain, "free");
    const reached = met || ebbed || quit || arrive <= until;
    stand.time = reached ? Math.max(time, when(stop)) : until;
    stand.orbit = stop;
    stand.spin = ebbed ? frame.least : met ? wound(frame, monthOf(stop)) : kept(frame, left(stop));
    stand.held = met;
    if (reached && !met && !ebbed && !quit && !outward) {
      return true;
    }
  }
  if (stand.time < last) {
    lay(0, 0, "free");
    stand.time = last;
  }
  return false;
}

export function passed(bearer: Bearer, at: number, stand: Stand): void {
  const frames = framesOf(bearer);
  stand.spin = wound(frames[at + 1], turned(frames[at], stand.spin));
  stand.held = false;
  stand.falling = false;
}
