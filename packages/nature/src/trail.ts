import { type History, movedBy } from "./history.ts";
import type { Drift, Mark, Sinker, Sun } from "./infall.ts";
import * as Real from "./real.ts";
import type { Braking } from "./spin.ts";

export interface Pace {
  orbit: number;
  stretch: number;
}

export interface Leap {
  at: number;
  moved: (stood: Pace) => Pace;
}

export interface Stretch {
  from: number;
  until: number;
  start: Pace;
}

export interface Held extends Pace {
  at: number;
}

export interface Span extends Stretch {
  sinker: Sinker | null;
  held: number | null;
  freed: boolean;
  braking: Braking | null;
}

export interface Hold {
  from: number;
  until: number;
  orbit: number;
  lock: number;
}

export interface Ways {
  drawn: (span: Stretch, braking: Braking | null) => Sinker | null;
  caught: (span: Stretch, whole: number, sinker: Sinker | null) => Held | null;
  braked: (span: Stretch, held: Held, turns: number | null) => Braking | null;
  still: (braking: Braking) => boolean;
}

export interface Trail {
  spans: Span[];
  holds: Hold[];
  sinker: Sinker | null;
  at: (time: number) => Drift;
  after: (time: number) => Drift;
  laidAt: (time: number) => Pace;
  laidAfter: (time: number) => Pace;
  freeAt: (time: number) => Pace;
  lockAt: (time: number) => number;
}

export function leapsOf(history: History | undefined): Leap[] {
  return (history?.marks ?? []).map((mark) => ({
    at: mark.time,
    moved: (stood) => {
      const { orbit, stretch } = movedBy(mark, stood);
      return { orbit, stretch };
    },
  }));
}

export function driftIn({ start, sinker, braking }: Span, time: number): Drift {
  const drawn = sinker?.at(time);
  const { orbit, stretch } = drawn ?? braking?.at(time) ?? start;
  return { orbit, stretch, fell: drawn?.fell ?? null };
}

function spansOf(first: Pace, leaps: Leap[], blows: number[], ways: Ways): Span[] {
  const spans: Span[] = [];
  const never = Number.POSITIVE_INFINITY;
  const lay = (from: number, start: Pace, kept: number | null): Span => {
    const reach = leaps.find(({ at }) => at > from)?.at ?? never;
    const free = ways.drawn({ from, until: reach, start }, null);
    let whole = blows.findLast((at) => at <= from) ?? never;
    let held: Held | null = kept === null ? null : { at: from, ...start };
    let until = blows.find((at) => at > from && at < reach) ?? reach;
    while (held === null) {
      const caught = whole === never ? null : ways.caught({ from, until, start }, whole, free);
      if (caught !== null && caught.at < until) {
        held = caught;
      } else if (until === reach) {
        break;
      } else {
        whole = until;
        until = blows.find((at) => at > whole && at < reach) ?? reach;
      }
    }
    const span = { from, until, start };
    const braking = held === null ? null : ways.braked(span, held, kept);
    const rounds = braking !== null && !ways.still(braking);
    return {
      ...span,
      sinker: rounds ? ways.drawn(span, braking) : free,
      held: held?.at ?? null,
      freed: held !== null && blows.includes(until),
      braking,
    };
  };
  let next: Span | null = lay(0, first, null);
  while (next !== null) {
    const span: Span = next;
    spans.push(span);
    next = null;
    if (span.until < never) {
      const { until } = span;
      const { orbit, stretch, fell } = driftIn(span, until);
      if (fell === null) {
        const start = leaps
          .filter(({ at }) => at === until)
          .reduce<Pace>((pace, { moved }) => moved(pace), { orbit, stretch });
        const lock = span.braking?.at(until).lock ?? 1;
        const kept =
          span.held === null || span.freed ? null : lock * Real.pow(start.orbit / orbit, 1.5);
        next = lay(until, start, kept);
      } else {
        span.until = never;
      }
    }
  }
  return spans;
}

function sinkerOver(spans: Span[], spanAt: (time: number) => Span): Sinker | null {
  const [{ sinker: alone }] = spans;
  if (alone === null || spans.length === 1) {
    return alone;
  }
  const upTo = (age: number) => spans.filter(({ from }, at) => at === 0 || from < age);
  return {
    at: (age) => driftIn(spanAt(age), age),
    fall(age) {
      for (const { sinker, until } of spans.slice(spans.indexOf(spanAt(age)))) {
        const last = until === Number.POSITIVE_INFINITY;
        const fell = last ? sinker?.fall(age) : sinker?.at(until).fell;
        if (fell !== null && fell !== undefined) {
          return fell;
        }
      }
      return null;
    },
    given: (age) =>
      upTo(age).flatMap(({ sinker, until }) => sinker?.given(Math.min(age, until)) ?? []),
    first(age, test, turns) {
      for (const { sinker, from, until } of upTo(age)) {
        const within = (mark: Mark, star: () => Sun) =>
          mark.time >= from && mark.time < until && test(mark, star);
        const found = sinker?.first(Math.min(age, until), within, turns);
        if (found !== null && found !== undefined) {
          return found;
        }
      }
      return null;
    },
  };
}

function holdsOf(spans: Span[]): Hold[] {
  const holds: Hold[] = [];
  let open: Hold | null = null;
  for (const span of spans) {
    if (span.held === null) {
      continue;
    }
    if (open === null) {
      const { orbit } = driftIn(span, span.held);
      const lock = span.braking?.at(span.held).lock ?? 1;
      open = { from: span.held, until: Number.POSITIVE_INFINITY, orbit, lock };
      holds.push(open);
    }
    if (span.freed) {
      open.until = span.until;
      open = null;
    }
  }
  return holds;
}

export function trailOf(first: Pace, leaps: Leap[], blows: number[], ways: Ways): Trail {
  const spans = spansOf(first, leaps, blows, ways);
  const seek = (reached: (span: Span) => boolean): Span => {
    let low = 0;
    let high = spans.length - 1;
    while (low < high) {
      const middle = (low + high + 1) >> 1;
      if (reached(spans[middle])) {
        low = middle;
      } else {
        high = middle - 1;
      }
    }
    return spans[low];
  };
  const spanAt = (time: number) => seek(({ from }) => from < time);
  const spanAfter = (time: number) => seek(({ from }) => from <= time);
  return {
    spans,
    holds: holdsOf(spans),
    sinker: sinkerOver(spans, spanAt),
    at: (time) => driftIn(spanAt(time), time),
    after: (time) => driftIn(spanAfter(time), time),
    laidAt: (time) => spanAt(time).start,
    laidAfter: (time) => spanAfter(time).start,
    freeAt(time) {
      const { braking, start } = spanAt(time);
      return braking !== null && time >= braking.from ? braking.at(time) : start;
    },
    lockAt: (time) => spanAt(time).braking?.at(time).lock ?? 1,
  };
}
