import { SEA_SALT } from "./bands.ts";
import { blownOver, type Leaving, type WidthOf } from "./blowing.ts";
import { type Growth, paceAt, shareAt, timeOf, timePast } from "./growth.ts";
import {
  drainedOf,
  type Mixed,
  outflowOf,
  partOf,
  thinnedAt,
  UNMIXED,
  type Upper,
} from "./outflow.ts";
import {
  airlessGround,
  type Beside,
  BRIGHT_AIR,
  columnOf,
  condensesAt,
  cooledOf,
  GRAVITY,
  gravityOf,
  icedOver,
  liftable,
  loadOf,
  MELTING,
  meltingAt,
  NO_BESIDE,
  RADIATION,
  runawayLight,
  sentAfter,
  sentBetween,
  shoreOf,
  steamedGround,
  steamTipping,
  type Tipping,
  vaporStands,
  YEAR,
} from "./physics.ts";
import * as Real from "./real.ts";
import { momentsOf } from "./recall.ts";
import {
  afterward,
  type Chronicle,
  distanceAt,
  eventful,
  lentAt,
  peakAt,
  type Shine,
} from "./record.ts";
import { bracketedRoot, fixedPoint } from "./solve.ts";
import { smooth } from "./spans.ts";
import { type Beneath, letThrough, steamWind } from "./steam.ts";
import { swellOf, swollenSea, wetLevel, windFrom } from "./swell.ts";
import { type Spell, seepedThrough } from "./trap.ts";
import { GASES, type Gas, type Handed } from "./types.ts";
import { waterVapor } from "./vapor.ts";

export interface Course extends Growth {
  airborne: boolean;
  dawn: number;
  risen?: (time: number) => number;
  warmed?: (at: number) => Handed;
  steam?: number;
  melts?: boolean;
  clear?: number;
  host?: Course;
}

export interface Grown {
  whole: number;
  mass: number;
  radius: number;
  iceAt: (grown: number) => number;
  widthAt: Width;
  room: number;
  age: number;
}

export interface Then {
  time: number;
  grown: number;
  light: number;
  distance: number;
  mass: number;
  radius: number;
  water: number;
  held: number;
  worst: number;
  bare: number;
  steady: boolean;
  hue: number;
  lent: number;
  fall: number;
  salt: number;
  molten: boolean;
  freed: number;
  boil: number;
  limit: number;
  arose: number | null;
  poured: boolean;
  store: number;
  spending: readonly Spent[];
  escape: Escape;
}

export interface Spent {
  time: number;
  store: number;
}

const UNSPENT: readonly Spent[] = [];

export interface Escape {
  from: number;
  to: number;
  mass: number;
  radius: number;
  distance: number;
  most: number;
  spent: number;
  share: number;
  carried: Mixed;
}

export function spareOf({ most, spent, share }: Escape, driven: number): number {
  return Math.min(Math.max(0, 1 - share) * driven, Math.max(0, most - spent));
}

export interface Carried {
  water: number;
  worst: number;
}

export const UNMADE: Carried = { water: 0, worst: 0 };

export interface Past {
  lost: number;
  frozen: number;
  nodes: Then[];
}

export interface Walk extends Past {
  times: number[];
  endOf: (time: number) => number;
  to: (time: number, held?: number, beneath?: Beneath, sea?: boolean) => void;
  wet: () => void;
  warming: () => void;
  ahead: () => void;
  mark: () => WalkMark;
  back: (mark: WalkMark) => void;
  beyond: () => number;
  settle: (end: number) => void;
}

export interface WalkMark {
  before: number;
  rock: number;
  frozen: boolean;
  freed: number;
  freezing: number;
  stored: number;
  hottest: number;
  crust: number;
  boiled: boolean;
  open: boolean;
  limit: number;
  arose: number | null;
  lost: number;
  ended: number;
  nodes: number;
  times: number[];
  marked: number[];
  reach: number;
}

const FIRST = 1e5 * YEAR;
const NODES = 8;
const WET_STEP = 2.5e8 * YEAR;
const EVENT_PARTS = 16;
const EVENT_ROUNDING = 1e-6;
export const EVENT_HALVINGS = 6;
const NODE_SLACK = 1e-9;
const HALVINGS = 20;
const WIDTH_TRIES = 4;
const JUMP_CLOSE = 1e-6;
const LACKED_PARTS = 8;
const SPENT_PART = 1 / 64;
const THINNED_PART = 0.5;
const SPENT_HALVINGS = 40;
const WARMING_LEAST = 1e-3;
const CROSSING_SLACK = 1e-3;
const COOLING_STEP = 0.01;
const JUST_AFTER = 1e-6;
const GOLDEN = (Math.sqrt(5) - 1) / 2;
const LEAST_TURNS = 40;
const LEAST_GROWN = 1e-6;
const LEAST_GRID = 16;
const LEAST_SLACK = 1e-3;
const LEAST_DEPTH = 1e-2;
export const WIDTH_POWER = 1 / 3.7;
const SENTS_KEPT = 4096;
export const KEPT_FROZEN = 0.2;
export const ROCK_WATER_MOST = 7e-3;
export const IMPACT_KEPT = 0.2;
export const MOON_FROM = 0.6;
export const BORN_SHARE = 0.05;

export function eventFloor(span: number, detail: number): number {
  const least = Math.min(WET_STEP / (EVENT_PARTS * detail), span / EVENT_PARTS);
  return (1 + EVENT_ROUNDING) * least;
}

export function frozenAt(course: Course): number {
  return course.done + (course.steam ?? 0);
}

export function coolingLimit(light: number, lacked: number, span: number, boil: number): number {
  return span > 0 ? light + lacked / span : boil;
}

export function begunAt({ born, climb }: Course): number {
  return Math.max(born ?? 0, climb?.[0].time ?? 0);
}

export function openStoreAt({ melts, warmed, done }: Course, time: number): number | null {
  return melts === true && time <= done ? (warmed?.(time).open?.store ?? null) : null;
}

export function magmaAt(course: Course, time: number): boolean {
  return time > course.done ? time <= frozenAt(course) : openStoreAt(course, time) !== null;
}

export function lackedHeat(
  light: number,
  mass: number,
  radius: number,
  hue: number,
  steam?: number,
): number {
  return (Math.max(0, condensesAt(mass, radius, hue, steam) - light) * (1 - BRIGHT_AIR)) / 4;
}

export type Foot = (store: number, press: number, steam: number, grown?: number) => number;

export interface Store {
  heat: number;
  foot: Foot;
}

export function drainOf(
  light: number,
  mass: number,
  radius: number,
  hue: number,
  steam: number,
  beside: Beside,
): (foot: number) => number {
  const lit = steamedGround(light, steamTipping(mass, radius, hue), steam);
  const { press, wet } = loadOf(steam, beside);
  const melts = meltingAt(press, wet);
  const pull = gravityOf(mass, radius);
  const lacked = Math.max(0, lackedHeat(light, mass, radius, hue, steam));
  return (foot) => Math.max(lacked, letThrough(lit, Math.max(melts, foot), steam, pull));
}

export function drainedAt(
  light: number,
  mass: number,
  radius: number,
  hue: number,
  steam: number,
  foot = 0,
): number {
  return drainOf(light, mass, radius, hue, steam, NO_BESIDE)(foot);
}

export function storeAt(nodes: Then[], time: number): number {
  const after = nodes.findIndex((node) => node.time >= time);
  if (after <= 0) {
    return after === 0 ? nodes[0].store : 0;
  }
  const [from, to] = [nodes[after - 1], nodes[after]];
  if (to.time === time || !(from.store > 0)) {
    return to.time === time ? to.store : 0;
  }
  const { spending } = to;
  const past = spending.findIndex((step) => step.time >= time);
  const [low, high] = past > 0 ? [spending[past - 1], spending[past]] : [from, to];
  return low.store + ((high.store - low.store) * (time - low.time)) / (high.time - low.time);
}

export function reachedAt(course: Course, share: number): number {
  if (course.host !== undefined) {
    const part = 0.5 - Real.sin(Real.asin(1 - 2 * share) / 3);
    return reachedAt(course.host, MOON_FROM + (1 - MOON_FROM) * part);
  }
  return timeOf(course, share);
}

function growthMarks(course: Course, detail: number): number[] {
  const marks = new Set((course.levels ?? []).flatMap(({ time }) => eventful(time)));
  if (course.host !== undefined) {
    for (let step = 1; Real.pow(10, -step / (NODES * detail)) >= BORN_SHARE; step++) {
      marks.add(reachedAt(course, Real.pow(10, -step / (NODES * detail))));
    }
  }
  marks.delete(course.done);
  return [...marks];
}

export function followerOf(host: Course, begun?: number): Course {
  const { warmed: _, ...followed } = host;
  return begun === undefined
    ? { ...followed, host, born: timePast(host, MOON_FROM) }
    : bornAt(host, begun);
}

export function grownShare(course: Course, time: number): number {
  if (course.host !== undefined) {
    return smooth(MOON_FROM, 1, grownShare(course.host, time));
  }
  return shareAt(course, time);
}

function feedOf(course: Course, whole: number, time: number): number {
  return course.host === undefined ? whole * paceAt(course, time) : 0;
}

export function fallingLight(mass: number, radius: number, feed: number): number {
  return feed > 0 ? (GRAVITY * mass * feed) / (Math.PI * Real.pow(radius, 3)) : 0;
}

const sents = new WeakMap<(time: number) => Shine, Map<number, number>>();

export function sentOf(shine: (time: number) => Shine, from: number): number {
  const kept = sents.get(shine) ?? new Map<number, number>();
  sents.set(shine, kept);
  const known = kept.get(from);
  if (known !== undefined) {
    return known;
  }
  const sent = sentAfter((time) => shine(time).hard, Math.max(from, FIRST));
  if (kept.size >= SENTS_KEPT) {
    kept.clear();
  }
  kept.set(from, sent);
  return sent;
}

const leasts = new WeakMap<(time: number) => Shine, Map<number, number[]>>();

function leastBetween(glow: (time: number) => number, from: number, to: number): number {
  let low = from;
  let high = to;
  let left = high - GOLDEN * (high - low);
  let right = low + GOLDEN * (high - low);
  let leftGlow = glow(left);
  let rightGlow = glow(right);
  for (let turn = 0; turn < LEAST_TURNS; turn++) {
    if (leftGlow < rightGlow) {
      high = right;
      right = left;
      rightGlow = leftGlow;
      left = high - GOLDEN * (high - low);
      leftGlow = glow(left);
    } else {
      low = left;
      left = right;
      leftGlow = rightGlow;
      right = low + GOLDEN * (high - low);
      rightGlow = glow(right);
    }
  }
  return leftGlow < rightGlow ? left : right;
}

function lightTurnsOf(shine: (time: number) => Shine, until: number): number[] {
  const kept = leasts.get(shine) ?? new Map<number, number[]>();
  leasts.set(shine, kept);
  const known = kept.get(until);
  if (known !== undefined) {
    return known;
  }
  const grid = [FIRST];
  while (grid[grid.length - 1] < until) {
    grid.push(FIRST * Real.pow(10, grid.length / LEAST_GRID));
  }
  const span = Real.pow(10, 1 / NODES);
  const lowsOf = (light: (time: number) => number) => {
    const lights = grid.map(light);
    return grid
      .flatMap((_, index) =>
        index > 0 &&
        index + 1 < grid.length &&
        lights[index] < lights[index - 1] &&
        lights[index] <= lights[index + 1]
          ? [leastBetween(light, grid[index - 1], grid[index + 1])]
          : [],
      )
      .filter(
        (least) =>
          light(least) < (1 - LEAST_DEPTH) * Math.min(light(least / span), light(least * span)),
      );
  };
  const found = [
    ...lowsOf((time) => shine(time).glow),
    ...lowsOf((time) => 1 / shine(time).glow),
    ...lowsOf((time) => 1 / shine(time).hard),
  ]
    .sort((one, other) => one - other)
    .filter((least, index, all) => index === 0 || least > all[index - 1] * (1 + JUST_AFTER));
  kept.set(until, found);
  return found;
}

export function detailOf({ detail = 1 }: { detail?: number }): number {
  if (!(detail >= 1)) {
    throw new RangeError(`A detail of ${detail} is less than 1.`);
  }
  return detail;
}

export function nodesTo(age: number, detail: number, marks: number[] = []): number[] {
  const nodes: number[] = [...marks.filter((mark) => mark > FIRST && mark < age), age];
  const decade = NODES * detail;
  for (let step = 1; FIRST * Real.pow(10, step / decade) < age; step++) {
    nodes.push(FIRST * Real.pow(10, step / decade));
  }
  return nodes.sort((left, right) => left - right);
}

export function nodeAfter(age: number, detail: number): number {
  const decade = NODES * detail;
  let step = 1;
  while (FIRST * Real.pow(10, step / decade) < age) {
    step += 1;
  }
  return FIRST * Real.pow(10, step / decade);
}

function nodeAround(time: number, detail: number, marks: number[]): [from: number, to: number] {
  const decade = NODES * detail;
  const step = Math.floor(decade * Real.log10(time / FIRST) + NODE_SLACK);
  let from = FIRST * Real.pow(10, step / decade);
  let to = FIRST * Real.pow(10, (step + 1) / decade);
  for (const mark of marks) {
    if (mark <= time) {
      from = Math.max(from, mark);
    } else {
      to = Math.min(to, mark);
    }
  }
  return [from, to];
}

export function pastOf(
  body: Grown,
  course: Course,
  record: Chronicle,
  detail: number,
  opening: Opening | null = null,
  store: Store | null = null,
  carried: Carried = UNMADE,
  airing: Airing | null = null,
): Past {
  const mixing = (): Mixed => {
    const last = walk.nodes.at(-1);
    if (airing === null || last === undefined) {
      return UNMIXED;
    }
    const gone = walk.nodes.reduce((sum, node) => sum + node.escape.carried.carbon, 0);
    return { ...UNMIXED, carbon: airing(last, gone) };
  };
  const walk: Walk = walkOf(
    body,
    course,
    record,
    detail,
    unseen,
    undefined,
    mixing,
    null,
    opening,
    null,
    store,
    carried,
  );
  walk.to(body.age);
  return { lost: walk.lost, frozen: walk.frozen, nodes: walk.nodes };
}

export interface Moment {
  time: number;
  light: number;
  mass: number;
  radius: number;
  hue: number;
  worst: number;
  bare: number;
}

export type Tipped = (moment: Moment) => Tipping;

export type Seeping = () => Spell[];

export type Airing = (node: Then, gone: number) => number;

export type Lasting = (lacked: number, mass: number, radius: number) => boolean;

export type Width = (grown: number, lying: number) => number;

export type Opening = (light: number, boil: number, hue: number) => number;

const unseen: Tipped = ({ mass, radius, hue }) => steamTipping(mass, radius, hue);

export function walkOf(
  body: Grown,
  course: Course,
  record: Chronicle,
  detail: number,
  tipped: Tipped = unseen,
  seeping: Seeping = () => [],
  mixing: () => Mixed = () => UNMIXED,
  lasting: Lasting | null = null,
  opening: Opening | null = null,
  widthOf: Width | null = null,
  store: Store | null = null,
  carried: Carried = UNMADE,
): Walk {
  let before = Math.min(Math.max(FIRST, begunAt(course)), body.age);
  let rock = 0;
  let frozen = false;
  let freed = 0;
  let freezing = store === null ? frozenAt(course) : Number.POSITIVE_INFINITY;
  let stored = store?.heat ?? 0;
  let spending: Spent[] = [];
  const nodes: Then[] = [];
  const clear = course.clear ?? 0;
  const melts = store !== null || freezing > course.done;
  const marks = [
    ...record.marks,
    ...(melts ? afterward(course.done) : [course.done]),
    ...growthMarks(course, detail),
    ...(store === null ? [freezing] : []),
  ];
  const times = nodesTo(body.age, detail, marks).filter((time) => time > before);
  const marked = marks.filter((mark) => mark > FIRST);
  const reachOf = (age: number) =>
    Math.min(nodeAfter(age, detail), ...marked.filter((mark) => mark >= age));
  let reach = reachOf(body.age);
  const endOf = (time: number) => (time === body.age ? Math.max(time, reach) : time);
  const later = nodesTo(reach, detail, marks);
  const openAt = (time: number) =>
    openStoreAt(course, times.find((each) => each >= time) ?? time) !== null;
  const magma = (time: number) => (time > course.done ? time <= freezing : openAt(time));
  const hard = (time: number) => record.shine(time).hard;
  const gatheredAt = (time: number) => {
    const grown = grownShare(course, time);
    return body.iceAt(grown) * body.whole * grown;
  };
  const litAt = momentsOf((time: number) => {
    const shine = record.shine(time);
    const distance = distanceAt(record, time);
    const lent = lentAt(record, time);
    const starlit = shine.glow / (4 * Math.PI * Real.pow(distance, 2)) + lent;
    const peak = peakAt(record, time);
    const peaked = peak === 1 ? starlit : peak * (starlit - lent) + lent;
    return { shine, distance, lent, starlit, peaked };
  });
  const at = (time: number, lost = walk.lost, widthBy: WidthOf | null = null) => {
    const lit = litAt(time);
    const grown = Math.max(grownShare(course, time), LEAST_GROWN);
    const mass = Math.max(body.whole * grown - lost, LEAST_GROWN * body.whole);
    const radius = widthBy?.(mass) ?? body.widthAt(grown, Math.max(0, gatheredAt(time) - lost));
    const fed = course.airborne || course.climb !== undefined;
    const fall = fed ? fallingLight(mass, radius, feedOf(course, body.whole, time)) : 0;
    const heat = Real.pow(lit.peaked / (4 * RADIATION), 0.25);
    const outside = Math.max(0, outsideAt(time) - lost);
    return {
      ...lit,
      mass,
      radius,
      lying: (columnOf(mass, radius) * outside) / mass,
      light: lit.starlit + fall,
      fall,
      heat,
    };
  };
  const groundAt = (time: number, lost: number, widthBy?: WidthOf) => {
    const state = at(time, lost, widthBy);
    const { mass, radius, heat, light, peaked, shine, lying } = state;
    const limit = condensesAt(mass, radius, shine.hue, lying);
    const aloft = magma(time) || light >= limit;
    const gathered = gatheredAt(time);
    const solid = body.whole * grownShare(course, time);
    const share = solid > gathered ? (gathered - lost) / (solid - lost) : 1;
    const iced = icedOver(share, heat);
    return {
      state,
      limit,
      aloft,
      heat: aloft ? heat : airlessGround(peaked, shine.hue, iced, iced ? course.risen?.(time) : 1),
    };
  };
  const blowingAt = (time: number, lost: number, widthBy?: WidthOf) => {
    const { state, limit, aloft, heat } = groundAt(time, lost, widthBy);
    const { mass, radius, starlit, lying } = state;
    return {
      mass,
      radius,
      heat,
      light: grownShare(course, time) < LEAST_GROWN ? 0 : starlit,
      aloft,
      icy: time < course.done ? 1 : body.iceAt(1),
      leaving: lying > 0 ? () => leavingFrom(time, state, limit, aloft) : null,
    };
  };
  const uncoveredAt = (time: number, lost: number): boolean => {
    const { state, limit, aloft, heat } = groundAt(time, lost);
    return aloft || heat >= MELTING || swollenPart(time, state, limit) !== null;
  };
  const swollenPart = (
    time: number,
    state: ReturnType<typeof at>,
    limit: number,
  ): number | null => {
    const { mass, radius, light, lying } = state;
    const pull = gravityOf(mass, radius);
    const swell = swellOf(lying, pull, pull * radius);
    if (!(open && lying > 0 && (light / limit) * swell > 1)) {
      return null;
    }
    const part = light / runawayLight({ ...sightOf(time, state), water: lying });
    return part * swell > 1 ? part : null;
  };
  const leavingFrom = (
    time: number,
    state: ReturnType<typeof at>,
    limit: number,
    aloft: boolean,
  ): Leaving | null => {
    const { mass, radius, starlit, shine, lying } = state;
    const pull = gravityOf(mass, radius);
    const well = pull * radius;
    const lit = (starlit * (1 - BRIGHT_AIR)) / 4;
    const brim = wetLevel(pull).vapor;
    if (aloft) {
      return { wind: steamWind(lit, starlit / limit, lying, pull, well, shine.hue), brim };
    }
    const part = swollenPart(time, state, limit);
    const sea = part === null ? null : swollenSea(part, pull, well, lying);
    return sea === null ? null : { wind: windFrom(sea, lit), brim };
  };
  const pouredBy = (time: number): boolean => {
    const { mass, radius, light, shine } = at(time);
    return boiled && light >= condensesAt(mass, radius, shine.hue, waterVapor(MELTING));
  };
  const outsideAt = (time: number) => {
    const gathered = gatheredAt(time);
    return gathered - Math.min(rock, gathered);
  };
  for (const least of lightTurnsOf(record.shine, Real.pow(10, 1 / LEAST_GRID) * reach)) {
    if (
      least > before &&
      least < reach &&
      !later.some((time) => Math.abs(time - least) < LEAST_SLACK * least)
    ) {
      if (least < body.age) {
        times.push(least);
      } else {
        reach = least;
      }
    }
  }
  times.sort((left, right) => left - right);
  let hottest = Math.max(4 * RADIATION * Real.pow(carried.worst, 4), litAt(course.dawn).peaked);
  let crust = 0;
  let boiled = false;
  let open = false;
  let limit = 0;
  let arose: number | null = null;
  const aroseBy = (until: number, over: number) => {
    let low = before;
    let high = until;
    if (at(low).light >= over) {
      return low;
    }
    for (let halving = 0; halving < HALVINGS; halving++) {
      const middle = (low + high) / 2;
      if (at(middle).light >= over) {
        high = middle;
      } else {
        low = middle;
      }
    }
    return high;
  };
  const lackedBy = (until: number, under: number) => {
    const width = (until - before) / LACKED_PARTS;
    let sum = 0;
    for (let part = 0; part < LACKED_PARTS; part++) {
      sum += width * Math.max(0, under - at(before + (part + 0.5) * width).light);
    }
    return sum;
  };
  const sightOf = (time: number, state: ReturnType<typeof at>): Tipping => {
    const { light, mass, radius, shine, heat } = state;
    const worst = Real.pow(hottest / (4 * RADIATION), 0.25);
    return tipped({ time, light, mass, radius, hue: shine.hue, worst, bare: heat });
  };
  const boilOf = (time: number, state: ReturnType<typeof at>) => {
    const { light, mass, radius, heat, shine, lying } = state;
    const steady = vaporStands(mass, radius, heat);
    const closed = !boiled && time >= freezing;
    const tips = closed
      ? runawayLight({ ...sightOf(time, state), water: lying })
      : condensesAt(mass, radius, shine.hue, lying);
    const boil =
      closed && opening !== null && light >= tips ? opening(light, tips, shine.hue) : tips;
    const over = light >= boil;
    const cooling = lasting !== null && boiled && steady && !over && time > freezing;
    const lacked = cooling ? lackedBy(time, boil) : 0;
    const steamed = boiled;
    boiled = steady && (over || magma(time) || (cooling && lasting(lacked, mass, radius)));
    limit = cooling ? coolingLimit(light, lacked, time - before, boil) : boil;
    arose = !boiled ? null : steamed ? arose : time > freezing ? aroseBy(time, boil) : before;
    return boiled && !over ? 0 : boil;
  };
  const freezeAt = (end: number) => {
    freezing = end;
    walk.frozen = end;
    stored = 0;
    marked.push(end);
    if (end > before && end < times[nodes.length]) {
      times.splice(nodes.length, 0, end);
    }
  };
  const thinningOver = (end: number, bare: number): ((moment: number) => number) => {
    const opened = Math.max(before, clear);
    const span = end - opened;
    const { mass, radius, heat, distance } = at(Math.sqrt(before * end));
    if (!(span > 0 && bare > 0) || !vaporStands(mass, radius, heat)) {
      return () => bare;
    }
    const dose = sentBetween(hard, opened, end) / (4 * Math.PI * Real.pow(distance, 2));
    const { thinned } = drainedOf(mass, radius, dose, span, bare, mixing(), true, true);
    return (moment) => thinnedAt(thinned, (moment - opened) / span);
  };
  const spendTo = (time: number) => {
    spending = [];
    if (freezing < Number.POSITIVE_INFINITY || time < course.done) {
      return;
    }
    const bare = Math.max(0, gatheredAt(time) - walk.lost);
    const end = endOf(time);
    const bareAt = before < course.done ? () => bare : thinningOver(end, bare);
    const drainsAt = (moment: number) => {
      const state = at(moment);
      const { mass, radius, heat, light, shine } = state;
      const steam = vaporStands(mass, radius, heat)
        ? (columnOf(mass, radius) * bareAt(moment)) / mass
        : 0;
      const face = 4 * Math.PI * Real.pow(radius, 2);
      const beside = sightOf(moment, state);
      const { press, wet } = loadOf(steam, beside);
      const drain = drainOf(light, mass, radius, shine.hue, steam, beside);
      return (left: number) =>
        face * drain(store === null || !(left > 0) ? 0 : store.foot(left, press, wet));
    };
    if (before < course.done) {
      if (!(stored > 0) && drainsAt(course.done)(0) > 0) {
        freezeAt(course.done);
      }
      return;
    }
    const width = (end - before) / LACKED_PARTS;
    const most = SPENT_PART * (store?.heat ?? 0);
    spending = [{ time: before, store: stored }];
    let from = before;
    let stride = width;
    const moves = (span: number) => from + span > from;
    const partial = end > time;
    const frozenBy = (date: number) => {
      if (!partial || date <= time) {
        freezeAt(date);
        spending.push({ time: date, store: 0 });
      } else {
        stored *= 1 - (time - from) / (date - from);
        spending.push({ time, store: stored });
      }
    };
    while (time > from) {
      const part = Math.min(end - from, width, 2 * stride);
      let span = moves(part) ? part : end - from;
      const steam = bareAt(from);
      while (bareAt(from + span) < THINNED_PART * steam && moves(span / 2)) {
        span /= 2;
      }
      let drain = drainsAt(from + span / 2);
      while (
        drain(0) < Number.POSITIVE_INFINITY &&
        drain(stored) * span > most &&
        most > 0 &&
        moves(span / 2)
      ) {
        span /= 2;
        drain = drainsAt(from + span / 2);
      }
      if (!(drain(0) < Number.POSITIVE_INFINITY)) {
        freezeAt(from);
        spending.push({ time: from, store: 0 });
        return;
      }
      stride = span;
      const top = drain(stored);
      const empty = drain(0);
      if (empty * span >= stored && empty > 0) {
        frozenBy(from + stored / drain(stored / 2));
        return;
      }
      const rate = drain(Math.max(0, stored - (top * span) / 2));
      if (empty > 0 && rate * span >= stored) {
        frozenBy(from + stored / rate);
        return;
      }
      let left = stored;
      if (empty > 0 && rate >= top / 2) {
        left -= rate * span;
      } else {
        let [low, high] = [0, stored];
        for (let halving = 0; halving < SPENT_HALVINGS; halving++) {
          const middle = (low + high) / 2;
          [low, high] = middle + span * drain(middle) > stored ? [low, middle] : [middle, high];
        }
        left = low;
      }
      stored =
        partial && from + span > time ? stored + ((left - stored) * (time - from)) / span : left;
      from += span;
      spending.push({ time: Math.min(from, time), store: stored });
    }
  };
  const insert = (fine: number, next: number) => {
    if (fine < next) {
      times.splice(nodes.length, 0, fine);
    } else if (fine < endOf(next)) {
      reach = fine;
    }
  };
  const walk: Walk = {
    lost: carried.water,
    frozen: freezing,
    nodes,
    times,
    endOf,
    to: (until, held, beneath, sea) => {
      open = sea ?? open;
      if (frozen && held !== undefined) {
        rock = held;
      }
      while (nodes.length < times.length && times[nodes.length] <= until) {
        if (store !== null) {
          spendTo(times[nodes.length]);
        }
        const time = times[nodes.length];
        const middle = Math.sqrt(before * time);
        const share = time > before ? (middle - before) / (time - before) : 0;
        const poured = pouredBy(time);
        open ||= poured;
        const blown = blownOver(before, time, { lost: walk.lost, crust }, blowingAt, outsideAt);
        crust = blown.crust;
        const lostBefore = blown.lost;
        const begun = { boiled, limit, arose, freed };
        const gathered = gatheredAt(time);
        const kept = Math.max(0, gathered - lostBefore);
        const bare = Math.max(0, kept - Math.min(rock, kept));
        const nowAt = (loss: number) => at(middle, lostBefore + share * loss);
        const thenAt = (loss: number) => at(time, lostBefore + loss);
        hottest = Math.max(
          hottest,
          middle >= course.dawn ? nowAt(0).peaked : 0,
          time >= course.dawn ? thenAt(0).peaked : 0,
        );
        const stepped = (loss: number) => {
          ({ boiled, limit, arose, freed } = begun);
          walk.lost = lostBefore;
          const now = nowAt(loss);
          const then = thenAt(loss);
          const { distance, mass, radius, light } = now;
          const from = Math.max(before, clear);
          const doseBetween = (start: number, to: number) =>
            sentBetween(hard, start, to) / (4 * Math.PI * Real.pow(distance, 2));
          const fled: Escape = {
            from,
            to: time,
            mass,
            radius,
            distance,
            most: liftable(mass, radius, doseBetween(from, time)),
            spent: 0,
            share: 0,
            carried: UNMIXED,
          };
          const liftedBy = (start: number, to: number, spells: Spell[] = []) => {
            const opened = Math.max(start, clear);
            const span = to - opened;
            if (!(span > 0)) {
              return 0;
            }
            const dose = doseBetween(opened, to);
            if (spells.length === 0) {
              const followed = before >= course.done;
              const air = followed ? mixing() : UNMIXED;
              const over = magma(time);
              const drained = drainedOf(mass, radius, dose, span, bare, air, followed, over);
              fled.spent = drained.lifted;
              fled.share = drained.share;
              fled.carried = drained.carried;
              freed += drained.left;
              return drained.water;
            }
            const flowing = ({ water, mixed }: Upper) =>
              outflowOf(mass, radius, dose, span, water, mixed);
            const flow = seepedThrough(spells, flowing, span);
            const part = flow.water > bare ? bare / flow.water : 1;
            const most = liftable(mass, radius, dose);
            fled.spent = part * flow.lifted;
            fled.share = most > 0 ? fled.spent / most : 0;
            fled.carried = partOf(flow.carried, part);
            freed += part * flow.left * flow.water;
            return part * flow.water;
          };
          const steamed = boiled;
          const boiling = light >= boilOf(middle, now);
          let molten = magma(time);
          if (boiling) {
            if (!molten && beneath !== undefined) {
              const foot = widthOf?.(grownShare(course, middle), kept - bare) ?? radius;
              const steam = (columnOf(mass, foot) * bare) / mass;
              const under = sightOf(middle, { ...now, radius: foot });
              const ground = steamedGround(light, under, steam, beneath);
              const { press, wet } = loadOf(steam, under);
              molten = ground >= meltingAt(press, wet);
            }
            walk.lost += liftedBy(before, time);
          } else {
            const spells = before >= freezing && !steamed ? seeping() : [];
            walk.lost += spells.length === 0 ? 0 : liftedBy(before, time, spells);
          }
          return { loss: walk.lost - lostBefore, now, then, fled, molten };
        };
        const widthsHeld = ({ loss, now, then }: ReturnType<typeof stepped>) =>
          nowAt(loss).radius === now.radius && thenAt(loss).radius === then.radius;
        const jumped = () => {
          const { under, over } = bracketedRoot(
            (tried) => stepped(tried).loss - tried,
            0,
            bare,
            JUMP_CLOSE * bare,
            "walk-width",
          );
          const losing = stepped(under);
          const part = losing.loss > 0 ? under / losing.loss : 0;
          const freeing = part * (freed - begun.freed);
          const { spent, share, carried } = losing.fled;
          const fled: Escape = {
            ...losing.fled,
            spent: part * spent,
            share: part * share,
            carried: partOf(carried, part),
          };
          const keeping = stepped(over);
          walk.lost = lostBefore + under;
          freed = begun.freed + freeing;
          return { ...keeping, loss: under, fled };
        };
        const widths = fixedPoint(
          stepped(0),
          ({ loss }) => stepped(loss),
          widthsHeld,
          WIDTH_TRIES,
          null,
        );
        const { then, fled, molten } = widths.converged ? widths.value : jumped();
        const water = Math.max(0, gathered - walk.lost);
        if (!frozen && time >= freezing) {
          frozen = true;
          rock = Math.min(KEPT_FROZEN * water, body.room);
        }
        nodes.push({
          time,
          grown: grownShare(course, time),
          light: then.light,
          distance: then.distance,
          mass: body.whole * grownShare(course, time) - walk.lost,
          radius: then.radius,
          water,
          held: frozen ? Math.min(rock, water) : 0,
          worst: Real.pow(hottest / (4 * RADIATION), 0.25),
          bare: then.heat,
          steady: vaporStands(then.mass, then.radius, then.heat),
          hue: then.shine.hue,
          lent: then.lent,
          fall: then.fall,
          salt: SEA_SALT * gathered,
          molten,
          freed,
          boil: boilOf(time, then),
          limit,
          arose,
          poured,
          store:
            time < course.done
              ? (openStoreAt(course, time) ?? 0)
              : store !== null && time <= freezing
                ? stored
                : 0,
          spending: store !== null && time >= course.done && time <= freezing ? spending : UNSPENT,
          escape: fled,
        });
        open = uncoveredAt(time, walk.lost);
        before = time;
      }
    },
    wet: () => {
      const last = nodes[nodes.length - 1]?.time;
      const next = times[nodes.length];
      if (last === undefined || next === undefined) {
        return;
      }
      const [from, to] = nodeAround(last, detail, marked);
      const parts = Math.ceil(((to - from) * detail) / WET_STEP);
      const width = (to - from) / parts;
      const part = Math.round((last - from) / width) + 1;
      const fine = from + width * part;
      if (part < parts) {
        insert(fine, next);
      }
    },
    warming: () => {
      const { time, arose } = nodes[nodes.length - 1];
      const next = times[nodes.length];
      if (arose === null || next === undefined) {
        return;
      }
      const least = time * (1 + WARMING_LEAST / detail);
      insert(Math.max(least, arose + (time - arose) * Real.pow(10, 1 / (NODES * detail))), next);
    },
    mark: () => ({
      before,
      rock,
      frozen,
      freed,
      freezing,
      stored,
      hottest,
      crust,
      boiled,
      open,
      limit,
      arose,
      lost: walk.lost,
      ended: walk.frozen,
      nodes: nodes.length,
      times: [...times],
      marked: [...marked],
      reach,
    }),
    back: (mark) => {
      ({ before, rock, frozen, freed, freezing, stored, hottest, boiled, limit, arose } = mark);
      open = mark.open;
      crust = mark.crust;
      reach = mark.reach;
      walk.lost = mark.lost;
      walk.frozen = mark.ended;
      nodes.length = mark.nodes;
      times.splice(0, times.length, ...mark.times);
      marked.splice(0, marked.length, ...mark.marked);
    },
    beyond: () => {
      const aged = times.lastIndexOf(body.age);
      if (aged >= nodes.length && reach > body.age) {
        times.splice(aged, 1, reach);
        reach = body.age;
      } else if (aged >= nodes.length) {
        times.push(reachOf(body.age * (1 + NODE_SLACK)));
      }
      return times.at(-1) ?? body.age;
    },
    settle: (end) => {
      times.splice(nodes.length, times.length - nodes.length, body.age);
      reach = end;
    },
    ahead: () => {
      const last = nodes[nodes.length - 1]?.time;
      const next = times[nodes.length];
      if (last === undefined || next === undefined) {
        return;
      }
      const end = endOf(next);
      const crossed = (holds: (time: number) => boolean, from: number): number => {
        const was = holds(from);
        if (holds(end) === was) {
          return end;
        }
        let low = from;
        let high = end;
        for (let halving = 0; halving < HALVINGS; halving++) {
          const middle = (low + high) / 2;
          if (holds(middle) === was) {
            low = middle;
          } else {
            high = middle;
          }
        }
        return high > last * (1 + CROSSING_SLACK) && high < end * (1 - CROSSING_SLACK) ? high : end;
      };
      const { lying } = at(end);
      const condensing = (time: number) => {
        const { mass, radius, shine, light } = at(time);
        return light < condensesAt(mass, radius, shine.hue, lying);
      };
      const { oxygen, nitrogen, carbon } = mixing();
      const mixed: Partial<Record<Gas, number>> = { oxygen, nitrogen, "carbon dioxide": carbon };
      const cooled = cooledOf(GASES.map((gas) => mixed[gas] ?? 0));
      const flowing = (time: number) => {
        const { mass, radius, distance } = at(time);
        return hard(time) / (4 * Math.PI * Real.pow(distance, 2)) > shoreOf(mass, radius, cooled);
      };
      const opened = Math.max(last, clear);
      let fine = opened < end ? crossed(flowing, opened) : end;
      if (boiled || end <= freezing) {
        fine = Math.min(fine, crossed(condensing, last));
        if (boiled && last >= freezing && condensing(last * (1 + JUST_AFTER))) {
          fine = Math.min(fine, last * (1 + COOLING_STEP));
        }
      }
      insert(fine, next);
    },
  };
  return walk;
}

export function bornAt(course: Course, born: number): Course {
  const { host: _, levels: __, climb: ___, risen: ____, warmed: _____, ...own } = course;
  return { ...own, done: born, dawn: Math.max(course.dawn, born), born, steam: 0 };
}

export const WHOLE: Course = { done: 0, airborne: false, dawn: 0 };
