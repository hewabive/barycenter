import { breakOf, fullOf, quickenedOf, rateOf, storeOf } from "./figure.ts";
import { READ_MOST } from "./physics.ts";
import type { Bearer, Piece } from "./tides.ts";

export const POWER = 6.5;
const SCAN = 48;
const HALVINGS = 48;
const HELD_STEP = 0.97;
const LATE_STEP = 0.7;
const CLOSE = 1e-9;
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
}

export interface Load {
  swing: number;
  whole: number;
  out: number;
  in: number;
  torn: number;
  far: number;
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
  held: (time: number) => boolean;
}

export function wound(frame: Frame, rate: number): number {
  return frame.unit * storeOf(rate / frame.pace, frame.turning);
}

export function turned(frame: Frame, store: number): number {
  return frame.pace * rateOf(store / frame.unit, frame.turning);
}

function kept(frame: Frame, store: number): number {
  return Math.min(store, frame.unit * fullOf(frame.turning));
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
  const bid = (2 * Math.PI) / bearer.year;
  const bare = bearer.stages.map((stage): Frame => {
    const pace = breakOf(stage.mass, stage.radius);
    const frame = {
      mass: stage.mass,
      width: stage.mass / first.mass,
      unit: stage.mass * stage.radius ** 2 * pace,
      pace,
      turning: bearer.turning,
      bid,
      least: 0,
      loss: 0,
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
      ? (Math.max(0, excess) / span) * (frame.unit / frame.pace / (born.unit / born.pace))
      : 0,
  }));
  frames.set(bearer, made);
  return made;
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
    (strand.value + strand.slope * since) ** (1 / POWER) / frames[strand.at].width;
  const freely = (strand: Strand, since: number) => {
    const spent = strand.loss > 0 ? strand.loss * since : 0;
    const swung = strand.swing > 0 ? strand.swing * Math.sqrt(orbitOf(strand, since)) : 0;
    return kept(frames[strand.at], strand.store - spent - swung);
  };
  const monthOf = (strand: Strand, since: number) =>
    Math.sqrt(strand.whole / orbitOf(strand, since) ** 3);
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
    } else if (frame.loss > 0 && store > frame.least) {
      const ebb = time + (store - frame.least) / frame.loss;
      lay(time, frame.loss, "free");
      if (ebb < until) {
        store = frame.least;
        lay(ebb, 0, "bid");
      } else {
        store = Math.max(frame.least, store - frame.loss * (until - time));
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
  until: number,
  strands: Strand[],
): boolean {
  const frame = framesOf(bearer)[at];
  const { swing, whole, torn, far } = load;
  const lift = frame.width ** POWER;
  const monthOf = (orbit: number) => Math.sqrt(whole / orbit ** 3);
  const fullAt = (orbit: number) => wound(frame, monthOf(orbit)) + swing * Math.sqrt(orbit);
  const rising = (orbit: number) => {
    const month = monthOf(orbit);
    return quickened(frame, wound(frame, month)) * swing * Math.sqrt(orbit) > 3 * month;
  };
  const lay = (slope: number, loss: number, hold: Strand["hold"]) =>
    strands.push({
      from: stand.time,
      value: lift * stand.orbit ** POWER,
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
    if (frame.loss === 0) {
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
    const lasts = (fullAt(orbit) - fullAt(next)) / frame.loss;
    const slope = (next ** POWER - orbit ** POWER) / lasts;
    if (!(lasts > 0)) {
      stand.held = false;
      stand.falling = true;
      return;
    }
    if (-slope > load.in) {
      stand.held = false;
      return;
    }
    lay(slope, frame.loss, "held");
    const stop = Math.min(until, time + lasts);
    stand.orbit = stop < until ? next : (orbit ** POWER + slope * (stop - time)) ** (1 / POWER);
    stand.spin = wound(frame, monthOf(stand.orbit));
    stand.time = stop;
  };
  const rest = () => {
    const { time, spin } = stand;
    const month = wound(frame, monthOf(stand.orbit));
    const low = Math.max(month, frame.least);
    lay(0, frame.loss, "free");
    const stop = frame.loss > 0 ? time + (spin - low) / frame.loss : NEVER;
    if (stop >= until) {
      stand.spin = frame.loss > 0 ? spin - frame.loss * (until - time) : spin;
      stand.time = until;
      return;
    }
    stand.spin = low;
    stand.time = stop;
    stand.held = month >= frame.least;
  };
  const sink = () => {
    const { orbit, time } = stand;
    const balance = ((swing * load.in) / (2 * POWER * frame.loss)) ** (1 / 6);
    const level = Math.max(torn, balance);
    lay(-load.in, 0, "bid");
    const arrive = time + (orbit ** POWER - level ** POWER) / load.in;
    stand.time = Math.min(arrive, until);
    stand.orbit =
      arrive <= until ? level : (orbit ** POWER - load.in * (until - time)) ** (1 / POWER);
    stand.spin = frame.least;
    return arrive <= until && level === torn;
  };
  for (let round = 0; stand.time < until && round < ROUNDS_MOST; round++) {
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
    if (!outward && frame.loss > 0 && spin <= frame.least * (1 + CLOSE)) {
      const given = (swing * load.in) / (2 * POWER * orbit ** 6);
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
    const when = (place: number) => time + (place ** POWER - orbit ** POWER) / pull;
    const left = (place: number) => {
      const spent = frame.loss > 0 ? frame.loss * (when(place) - time) : 0;
      return total - spent - swing * Math.sqrt(place);
    };
    const arrive = when(bound);
    const last = arrive <= until ? bound : (orbit ** POWER + pull * (until - time)) ** (1 / POWER);
    const meets = (place: number) =>
      !stand.falling && turned(frame, left(place)) > monthOf(place) !== outward;
    const ebbs = (place: number) => frame.loss > 0 && !outward && left(place) < frame.least;
    const steps = Math.max(2, Math.ceil((SCAN * Math.log(last / orbit)) / Math.log(bound / orbit)));
    let stop = last;
    let met = false;
    let ebbed = false;
    let before = orbit;
    for (let step = 1; step <= steps && !met && !ebbed; step++) {
      const ahead = step === steps ? last : orbit * (last / orbit) ** (step / steps);
      ebbed = ebbs(ahead);
      met = !ebbed && meets(ahead);
      if (met || ebbed) {
        const crosses = ebbed ? ebbs : meets;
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
        stop = low;
      }
      before = ahead;
    }
    lay(pull, frame.loss, "free");
    const reached = met || ebbed || arrive <= until;
    stand.time = reached ? Math.max(time, when(stop)) : until;
    stand.orbit = stop;
    stand.spin = ebbed ? frame.least : met ? wound(frame, monthOf(stop)) : kept(frame, left(stop));
    stand.held = met;
    if (reached && !met && !ebbed && !outward) {
      return true;
    }
  }
  if (stand.time < until) {
    lay(0, 0, "free");
    stand.time = until;
  }
  return false;
}

export function passed(bearer: Bearer, at: number, stand: Stand): void {
  const frames = framesOf(bearer);
  stand.spin = wound(frames[at + 1], turned(frames[at], stand.spin));
  stand.held = false;
  stand.falling = false;
}
