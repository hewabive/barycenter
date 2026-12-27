import { createRandom } from "./random.ts";
import * as Real from "./real.ts";
import type { Surface } from "./types.ts";

export interface Reach {
  carbon: number;
  given: number;
  drawn: number;
  back: number;
}

export interface Branches {
  open: Reach[];
  frozen: Reach[];
}

export interface Edges {
  low: number;
  high: number;
}

export interface Sounding {
  open: boolean;
  reach: Reach;
}

export type Side = "open" | "frozen";

export type Sound<T extends Sounding> = (carbon: number, beside: T | Side) => T | null;

export interface Start {
  seat: Seat;
  edges: Edges | null;
  cold: number;
  leaves?: boolean;
}

export interface Found<T extends Sounding> {
  open: T[];
  frozen: T[];
  edges: Edges;
  balance: Side | null;
}

interface Followed<T extends Sounding> {
  on: T[];
  off: T | null;
}

export interface Share {
  time: number;
  change: number;
}

export interface Shares {
  open: Share[];
  frozen: Share[];
}

export interface Seat {
  open: boolean;
  carbon: number;
  held: boolean;
}

export interface Cycle {
  period: number;
  span: number;
  warm: number;
  mean: number;
  shares: Shares;
  at: (phase: number) => { open: boolean; carbon: number };
}

export interface Spent {
  shares: Shares;
  seat: Seat;
}

export interface Passed extends Spent {
  cycle: Cycle | null;
}

export interface Spell<T> {
  share: number;
  step: T;
}

export type Turned = Partial<Pick<Surface, "open">> & Pick<Surface, "turns">;

export function spellsOf<T extends Turned>(step: T): Spell<T>[] {
  const { turns } = step;
  if (turns === undefined) {
    return [{ share: 1, step }];
  }
  const own = (step.open ?? 0) > 0 ? turns.warm : 1 - turns.warm;
  return [
    { share: own, step },
    { share: 1 - own, step: { ...step, ...turns.other } },
  ].filter(({ share }) => share > 0);
}

interface Way {
  span: number;
  whole: boolean;
  reached: { carbon: number; time: number; pace: number }[];
  shares: Share[];
}

const WAY_PARTS = 16;
const WAY_EVEN = 1e-6;
const RUNG = 0.4;
const BALANCE_HALVINGS = 50;
const BALANCE_ROUNDS = 8;
const BALANCE_NEAR = 0.01;
const BALANCE_SPARE = 1e-9;
const EDGE_NEAR = 0.02;
const EDGE_LEAST = 0.001;
const EDGE_STEEP = 16;
const WINDOW_LEAST = 4;
const PHASE_SALT = 0x7c1e;
export const PHASE_HELD = 1e-3;

function rateAt(low: Reach, high: Reach, part: number): number {
  const given = low.given + (high.given - low.given) * part;
  const drawn =
    low.drawn > 0 && high.drawn > 0
      ? low.drawn * Real.pow(high.drawn / low.drawn, part)
      : low.drawn + (high.drawn - low.drawn) * part;
  return given - drawn;
}

function slownessOf(one: number, other: number): number {
  return Math.abs(one / other - 1) < WAY_EVEN ? 1 / other : Real.log(one / other) / (one - other);
}

function goneBy(part: number, from: number, to: number): number {
  const bend = Real.log(to / from);
  return Math.abs(bend) < WAY_EVEN ? part : Real.expm1(part * bend) / Real.expm1(bend);
}

function wayOf(branch: Reach[], from: number, to: number, most = Number.POSITIVE_INFINITY): Way {
  const shares = branch.map(() => ({ time: 0, change: 0 }));
  const reached: Way["reached"] = [];
  const rises = to > from;
  const bounds = branch.slice(1).map((high, at) => ({ low: branch[at], high, at }));
  let spent = 0;
  for (const { low, high, at } of rises ? bounds : bounds.reverse()) {
    const [first, last] = rises
      ? [at === 0 ? from : Math.max(from, low.carbon), Math.min(to, high.carbon)]
      : [
          at === branch.length - 2 ? from : Math.min(from, high.carbon),
          Math.max(to, at === 0 ? to : low.carbon),
        ];
    if (rises ? first >= last : first <= last) {
      continue;
    }
    const wide = Real.log(high.carbon / low.carbon);
    const partOf = (carbon: number) =>
      Math.max(0, Math.min(1, Real.log(carbon / low.carbon) / wide));
    let here = first;
    let pace = Math.abs(rateAt(low, high, partOf(first)));
    reached.push({ carbon: here, time: spent, pace });
    for (let step = 1; step <= WAY_PARTS; step++) {
      const next = step === WAY_PARTS ? last : first * Real.pow(last / first, step / WAY_PARTS);
      const paced = Math.abs(rateAt(low, high, partOf(next)));
      const whole = Math.abs(next - here) * slownessOf(pace, paced);
      const part = Math.min(1, (most - spent) / whole);
      const there = part < 1 ? here + (next - here) * goneBy(part, pace, paced) : next;
      const time = part * whole;
      const over = partOf(Math.sqrt(here * there));
      for (const [index, share] of [
        [at, 1 - over],
        [at + 1, over],
      ]) {
        shares[index].time += share * time;
        shares[index].change += share * (there - here);
      }
      spent += time;
      reached.push({ carbon: there, time: spent, pace: paced });
      if (part < 1) {
        return { span: spent, whole: false, reached, shares };
      }
      here = next;
      pace = paced;
    }
  }
  return { span: spent, whole: true, reached, shares };
}

function endOf({ reached }: Way, from: number): number {
  return reached[reached.length - 1]?.carbon ?? from;
}

function carbonAfter({ reached }: Way, time: number): number {
  const at = reached.findIndex((step) => step.time >= time);
  if (at <= 0) {
    return reached[at < 0 ? reached.length - 1 : 0].carbon;
  }
  const [before, after] = [reached[at - 1], reached[at]];
  const part = (time - before.time) / (after.time - before.time);
  const gone = goneBy(part, before.pace, after.pace);
  return before.carbon + gone * (after.carbon - before.carbon);
}

function heldIn({ reached }: Way): number {
  let sum = 0;
  for (let at = 1; at < reached.length; at++) {
    const [before, after] = [reached[at - 1], reached[at]];
    sum += ((before.carbon + after.carbon) / 2) * (after.time - before.time);
  }
  return sum;
}

const heldAt = ({ open, reach }: Sounding): boolean => heldBy(reach, open);

const heldBy = ({ given, drawn }: Reach, open: boolean): boolean =>
  open ? drawn <= given : drawn >= given;

function lacksOf({ reach: { given, drawn } }: Sounding): number {
  return Math.abs(Real.log(Math.max(drawn, Number.MIN_VALUE) / given));
}

function nearOf(one: Sounding): number {
  return Math.max(EDGE_LEAST, Math.min(EDGE_NEAR, lacksOf(one) / EDGE_STEEP));
}

function closedOn<T extends Sounding>(sound: Sound<T>, on: T[]): T[] {
  let nodes = on;
  let beyond: T[] = [];
  for (let round = 0; round < BALANCE_ROUNDS && nodes.length > 1; round++) {
    const [before, held] = nodes.slice(-2);
    const [low, high] = before.open ? [held, before] : [before, held];
    const one = sound(balancedIn(low.reach, high.reach).carbon, before);
    if (one === null || one.open !== before.open) {
      break;
    }
    const near = lacksOf(one) <= BALANCE_NEAR;
    const made = near ? evenly(one) : one;
    if (heldAt(one)) {
      nodes = [...nodes.slice(0, -1), made];
      beyond = [held, ...beyond];
    } else {
      nodes = [...nodes.slice(0, -1), made, held];
    }
    if (near) {
      break;
    }
  }
  return [...nodes, ...beyond];
}

const evenly = <T extends Sounding>(one: T): T => ({
  ...one,
  reach: { ...one.reach, drawn: one.reach.given },
});

function backFrom<T extends Sounding>(sound: Sound<T>, start: T, bounds: Edges): T[] | null {
  const inward = start.open ? 1 : -1;
  const held = [start];
  for (;;) {
    const last = held[held.length - 1];
    const step = Math.min(RUNG, Math.max(EDGE_NEAR, lacksOf(last)));
    const carbon = last.reach.carbon * Real.exp(inward * step);
    const next = carbon < bounds.low || carbon > bounds.high ? null : sound(carbon, last);
    if (next === null || next.open !== start.open) {
      return null;
    }
    if (!heldAt(next)) {
      return [...closedOn(sound, [next, last]), ...held.slice(0, -1).reverse()];
    }
    held.push(next);
  }
}

function followed<T extends Sounding>(
  sound: Sound<T>,
  start: T,
  edge: number | null,
  bounds: Edges,
): Followed<T> | null {
  const { open } = start;
  if (heldAt(start) && lacksOf(start) > BALANCE_NEAR) {
    const on = backFrom(sound, start, bounds);
    return on && { on, off: null };
  }
  const outward = open ? -1 : 1;
  const on = [start];
  const aim = edge === null ? null : Real.log(edge);
  let at = Real.log(start.reach.carbon);
  let stride = RUNG;
  let off: T | null = null;
  while (off === null || Math.abs(Real.log(off.reach.carbon) - at) > nearOf(on[on.length - 1])) {
    const last = on[on.length - 1];
    if (heldAt(last)) {
      return { on: closedOn(sound, on), off: null };
    }
    const left = aim === null ? 0 : outward * (aim - at);
    let step = stride;
    if (off !== null) {
      step = Math.abs(Real.log(off.reach.carbon) - at) / 2;
    } else if (left > EDGE_NEAR / 2) {
      step = left / Math.ceil(left / RUNG);
      stride = EDGE_NEAR;
    } else {
      stride = Math.min(RUNG, 2 * stride);
    }
    const carbon = Real.exp(at + outward * Math.min(step, Math.max(EDGE_NEAR, lacksOf(last))));
    const next = carbon < bounds.low || carbon > bounds.high ? null : sound(carbon, last);
    if (next === null) {
      return null;
    }
    if (next.open === open) {
      on.push(next);
      at = Real.log(next.reach.carbon);
    } else {
      off = next;
    }
  }
  return heldAt(on[on.length - 1]) ? { on: closedOn(sound, on), off: null } : { on, off };
}

function frozenFrom<T extends Sounding>(sound: Sound<T>, from: number, bounds: Edges): T | null {
  for (let carbon = from; carbon >= bounds.low; carbon *= Real.exp(-RUNG)) {
    const one = sound(carbon, "frozen");
    if (one === null || !one.open) {
      return one;
    }
  }
  return null;
}

function openFrom<T extends Sounding>(sound: Sound<T>, thawed: T, bounds: Edges): T | null {
  const again = sound(thawed.reach.carbon, thawed);
  if (again === null || again.open) {
    return again;
  }
  const { carbon: from } = thawed.reach;
  for (let carbon = from * Real.exp(RUNG); carbon <= bounds.high; carbon *= Real.exp(RUNG)) {
    const one = sound(carbon, thawed);
    if (one === null || one.open) {
      return one;
    }
  }
  return null;
}

function reaching<T extends Sounding>(branch: T[], { low, high }: Edges): T[] {
  const [first, last] = [branch[0], branch[branch.length - 1]];
  const at = (one: T, carbon: number) => ({ ...one, reach: { ...one.reach, carbon } });
  return [
    ...(first.reach.carbon > low ? [at(first, low)] : []),
    ...branch,
    ...(last.reach.carbon < high ? [at(last, high)] : []),
  ];
}

export function branchesFrom<T extends Sounding>(
  sound: Sound<T>,
  { seat, edges, cold, leaves = false }: Start,
  bounds: Edges,
): Found<T> | null {
  const free = !seat.held;
  const down = edges?.low ?? null;
  const own = free && seat.open ? sound(seat.carbon, "open") : null;
  const falls = own?.open ? followed(sound, own, down, bounds) : null;
  if (own?.open && falls === null) {
    return null;
  }
  if (falls !== null && falls.off === null) {
    return steadyOn(falls.on.toReversed(), "open");
  }
  const lowest = free && !seat.open ? Math.min(cold, seat.carbon) : cold;
  const coldest = falls?.off ?? frozenFrom(sound, lowest, bounds);
  if (coldest === null || (leaves && heldAt(coldest))) {
    return null;
  }
  const rises = followed(sound, coldest, edges?.high ?? null, bounds);
  if (rises === null) {
    return null;
  }
  if (rises.off === null) {
    const rest = steadyOn(rises.on, "frozen");
    return leaves ? null : { ...rest, open: falls?.on.toReversed() ?? [] };
  }
  const above = falls !== null && seat.carbon > rises.off.reach.carbon;
  const stands = above ? null : openFrom(sound, rises.off, bounds);
  const thaws = above ? falls : stands && followed(sound, stands, down, bounds);
  if (thaws === null) {
    return null;
  }
  const open = thaws.on.toReversed();
  if (thaws.off === null) {
    return seat.held || seat.open ? steadyOn(open, "open") : null;
  }
  const frozen = [thaws.off, ...rises.on]
    .sort((one, other) => one.reach.carbon - other.reach.carbon)
    .filter(({ reach }, at, all) => at === 0 || reach.carbon > all[at - 1].reach.carbon);
  const low = open[0].reach.carbon;
  const high = Math.max(rises.on[rises.on.length - 1].reach.carbon, low * (1 + EDGE_NEAR / 2));
  return {
    open: reaching(open, { low, high }),
    frozen: reaching(frozen, { low, high }),
    edges: { low, high },
    balance: null,
  };
}

function steadyOn<T extends Sounding>(branch: T[], balance: Side): Found<T> {
  const edges = {
    low: branch[0].reach.carbon,
    high: branch[branch.length - 1].reach.carbon,
  };
  const none: T[] = [];
  return balance === "open"
    ? { open: branch, frozen: none, edges, balance }
    : { open: none, frozen: branch, edges, balance };
}

function balancedIn(low: Reach, high: Reach): Reach {
  let [under, over] = [0, 1];
  for (let round = 0; round < BALANCE_HALVINGS; round++) {
    const middle = (under + over) / 2;
    if (rateAt(low, high, middle) > 0) {
      under = middle;
    } else {
      over = middle;
    }
  }
  const part = (under + over) / 2;
  const given = low.given + (high.given - low.given) * part;
  return {
    ...low,
    carbon: low.carbon * Real.pow(high.carbon / low.carbon, part),
    given,
    drawn: given,
  };
}

function settledOn(branch: Reach[], open: boolean, from: number, span: number): Spent {
  const held = branch.map((node) => heldBy(node, open));
  const above = open ? held.indexOf(false) : held.indexOf(true);
  const crosses = above > 0;
  const balance = crosses
    ? balancedIn(branch[above - 1], branch[above])
    : branch[open ? 0 : branch.length - 1];
  const falls = from > balance.carbon;
  const there = (carbon: number) => Math.abs(carbon / balance.carbon - 1) < WAY_EVEN;
  const own = branch.findIndex(({ carbon }) => there(carbon));
  const seated = own >= 0 ? own : falls ? above - 1 : above;
  const spared = balance.given * (falls ? 1 + BALANCE_SPARE : 1 - BALANCE_SPARE);
  const nodes = branch.map((node, at) => (at === seated ? { ...balance, drawn: spared } : node));
  const way = crosses && !there(from) ? wayOf(nodes, from, balance.carbon, span) : null;
  const shares = way?.shares ?? nodes.map(() => ({ time: 0, change: 0 }));
  shares[seated].time += Math.max(0, span - (way?.span ?? 0));
  const none: Share[] = [];
  return {
    shares: open ? { open: shares, frozen: none } : { open: none, frozen: shares },
    seat: { open, carbon: way === null ? from : endOf(way, from), held: false },
  };
}

export function cycleOf({ open, frozen }: Branches, { low, high }: Edges): Cycle {
  const thawed = wayOf(open, high, low);
  const closed = wayOf(frozen, low, high);
  const span = thawed.span + closed.span;
  const warm = thawed.span / span;
  const [lasting, whole] = [0, 1].map((times) => {
    const over = (branch: Reach[], { shares }: Way) =>
      shares.reduce(
        (sum, { time }, at) => sum + time * (branch[at].drawn + times * branch[at].back),
        0,
      );
    return over(open, thawed) + over(frozen, closed);
  });
  return {
    period: whole > 0 ? (span * lasting) / whole : span,
    span,
    warm,
    mean: (heldIn(thawed) + heldIn(closed)) / span,
    shares: { open: thawed.shares, frozen: closed.shares },
    at: (phase) =>
      phase < warm
        ? { open: true, carbon: carbonAfter(thawed, phase * span) }
        : { open: false, carbon: carbonAfter(closed, (phase - warm) * span) },
  };
}

export function spentOf(
  branches: Branches,
  edges: Edges,
  cycle: Cycle,
  from: Seat,
  span: number,
): Spent {
  const shares: Shares = {
    open: branches.open.map(() => ({ time: 0, change: 0 })),
    frozen: branches.frozen.map(() => ({ time: 0, change: 0 })),
  };
  let left = span;
  let now = from;
  const add = (side: keyof Shares, passed: Share[], times = 1) => {
    for (const [at, { time, change }] of passed.entries()) {
      shares[side][at].time += times * time;
      shares[side][at].change += times * change;
    }
  };
  const pass = (open: boolean, to: number) => {
    const side = open ? "open" : "frozen";
    const way = wayOf(branches[side], now.carbon, to, left);
    add(side, way.shares);
    left = Math.max(0, left - way.span);
    now = { open, carbon: endOf(way, now.carbon), held: false };
    return way.whole;
  };
  const { low, high } = edges;
  const { mean } = cycle;
  const arrives =
    now.held ||
    (now.open === now.carbon >= mean
      ? pass(now.open, mean)
      : now.open
        ? (now.carbon <= low || pass(true, low)) && pass(false, mean)
        : (now.carbon >= high || pass(false, high)) && pass(true, mean));
  if (!arrives) {
    return { shares, seat: now };
  }
  const moved = mean - now.carbon;
  const times = left / cycle.span;
  add("open", cycle.shares.open, times);
  add("frozen", cycle.shares.frozen, times);
  for (const [at, { time }] of cycle.shares.open.entries()) {
    shares.open[at].change += (moved * time) / cycle.span;
  }
  for (const [at, { time }] of cycle.shares.frozen.entries()) {
    shares.frozen[at].change += (moved * time) / cycle.span;
  }
  return { shares, seat: { open: now.open, carbon: mean, held: true } };
}

function fallenOn({ open, frozen }: Branches, { carbon: from }: Seat, span: number): Spent {
  const way = wayOf(open, from, Math.min(from, open[0].carbon), span);
  const carbon = endOf(way, from);
  if (!way.whole) {
    const shares = { open: way.shares, frozen: frozen.map(() => ({ time: 0, change: 0 })) };
    return { shares, seat: { open: true, carbon, held: false } };
  }
  const { shares, seat } = settledOn(frozen, false, carbon, span - way.span);
  return { shares: { ...shares, open: way.shares }, seat };
}

export function passedOver<T extends Sounding>(
  { open, frozen, edges, balance }: Found<T>,
  seat: Seat,
  span: number,
): Passed {
  const branches = {
    open: open.map(({ reach }) => reach),
    frozen: frozen.map(({ reach }) => reach),
  };
  if (balance !== null) {
    const falls = balance === "frozen" && open.length > 0;
    const spent = falls
      ? fallenOn(branches, seat, span)
      : settledOn(branches[balance], balance === "open", seat.carbon, span);
    return { ...spent, cycle: null };
  }
  const cycle = cycleOf(branches, edges);
  return { ...spentOf(branches, edges, cycle, seat, span), cycle };
}

export function strayed({ open, edges, balance }: Found<Sounding>, seat: Seat): boolean {
  const { low, high } = edges;
  return balance === "frozen" && !seat.open
    ? seat.carbon > Math.max(high, open[0]?.reach.carbon ?? high)
    : balance === "open" && seat.open && seat.carbon < low;
}

export function phaseOf(time: number, period: number, vigor: number): number {
  const told = Math.max(period, PHASE_HELD * time);
  const power = Math.ceil(Real.log2(WINDOW_LEAST * told));
  const window = Real.pow(2, power);
  const count = Math.floor(time / window);
  const own = Math.floor(vigor * 0x7fffffff) ^ PHASE_SALT;
  const start = createRandom(own ^ Math.imul(count + 1, 0x9e3779b1) ^ (power << 24)).next();
  const phase = start + (time - count * window) / told;
  return phase - Math.floor(phase);
}

interface Part<T> {
  share: number;
  value: T;
}

export function mixedOf<T extends object>(parts: Part<T>[]): T {
  const [{ value: first }] = parts;
  const mixed = Object.keys(first).map((key) => {
    const values = parts
      .map(({ share, value }) => ({ share, value: (value as Record<string, unknown>)[key] }))
      .filter(({ value }) => value !== null);
    const one = values[0]?.value ?? null;
    if (typeof one === "number") {
      const sum = values.reduce((sum, { share, value }) => sum + share * (value as number), 0);
      return [key, sum];
    }
    return [key, typeof one === "object" && one !== null ? mixedOf(values as Part<object>[]) : one];
  });
  return Object.fromEntries(mixed) as T;
}
