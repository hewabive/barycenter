import { ALUMINIUM, aliveAt } from "./aluminium.ts";
import { type Gathering, gatheredAt, solidsIn } from "./gathering.ts";
import { decayOf } from "./heat.ts";
import type { Blow, Line } from "./history.ts";
import { solidWidth } from "./interior.ts";
import {
  contentAt,
  type Make,
  MELT_SPAN,
  massOf,
  type Shell,
  solidusIn,
  sumOf,
  THAW_SPAN,
  THAWED,
} from "./melts.ts";
import {
  DAMP,
  type Hot,
  heated,
  joinInto,
  joinTo,
  laidOut,
  part,
  RUNNY,
  started,
  thin,
  wholeOf,
} from "./parting.ts";
import { GRAVITY, RADIATION, YEAR } from "./physics.ts";
import * as Real from "./real.ts";
import { conducted, fourth, STEAM, shone, type Top, topOf } from "./warming.ts";
import { IMPACT_KEPT } from "./water.ts";

export interface Past extends Pick<Line, "growth"> {
  joinings: Struck[];
  marks?: { time: number; to: { orbit: number }; blow?: Blow; joined?: Past }[];
}

export interface Struck {
  time: number;
  blow: Blow;
  joined: Past;
}

export interface Growing {
  line: Past;
  gas: number;
  sulfur?: number;
  makes: Make[];
  coldAt: (orbit: number, time: number) => number;
  known?: string;
}

const MAKES_KEPT = 4;
const joinedHot = new WeakMap<Past, Map<string, Hot>>();
const STRUCK_KEPT = 0.5;
const SHELLS = 12;
const STEAM_AT = Real.pow(STEAM.most / RADIATION, 0.25);

const STEP = { time: 0.2, first: 1e3 * YEAR, struck: 0.5, growth: 0.2, least: 1e-6 };

export function blowsOf({ joinings, marks = [] }: Past): Struck[] {
  const struck = marks.flatMap(({ time, blow, joined }) =>
    blow === undefined || joined === undefined ? [] : [{ time, blow, joined }],
  );
  return [...joinings, ...struck].sort((one, two) => one.time - two.time);
}

const NOTHING: Make = { iron: 0, rock: 0, ice: 0 };

function madeOf(masses: number[], makes: Make[]): Make {
  const whole = { ...NOTHING };
  for (const [band, { iron, rock, ice }] of makes.entries()) {
    const mass = masses[band];
    whole.iron += mass * iron;
    whole.rock += mass * rock;
    whole.ice += mass * ice;
  }
  return whole;
}

const without = (one: Make, two: Make): Make => ({
  iron: Math.max(0, one.iron - two.iron),
  rock: Math.max(0, one.rock - two.rock),
  ice: Math.max(0, one.ice - two.ice),
});

const bouldersIn = ({ boulders }: Gathering) => sumOf(boulders, (mass) => mass);

const gained = (from: number[] | undefined, to: number[], makes: Make[]): Make =>
  from === undefined ? madeOf(to, makes) : without(madeOf(to, makes), madeOf(from, makes));

interface Lot {
  added: Make;
  stones: Make;
  stony: number;
  fresh: number;
  thrown: number;
  span: number;
}

function lotOf(from: Gathering | null, to: Gathering, makes: Make[], span: number): Lot {
  const stones = gained(from?.boulders, to.boulders, makes);
  const light = gained(from?.pebbles, to.pebbles, makes);
  const added = {
    iron: stones.iron + light.iron,
    rock: stones.rock + light.rock,
    ice: stones.ice + light.ice,
  };
  if (added.ice < DAMP * massOf(added)) {
    added.rock += added.ice;
    added.ice = 0;
  }
  return {
    added,
    stones,
    stony: bouldersIn(to) - (from === null ? 0 : bouldersIn(from)),
    fresh: to.fresh - (from?.fresh ?? 0),
    thrown: to.stirred - (from?.stirred ?? 0),
    span,
  };
}

function broughtBy({ stones, stony, fresh }: Lot, time: number, cold: number): number {
  const lost = Math.max(0, fresh / stony - aliveAt(time));
  if (!(stony > 0 && lost > 0)) {
    return 0;
  }
  const wet = stones.ice > DAMP * massOf(stones);
  const most = wet ? THAWED + THAW_SPAN : solidusIn(0) + RUNNY * MELT_SPAN;
  const room = Math.max(0, contentAt(stones, most) - contentAt(stones, cold));
  return Math.min(room, ALUMINIUM.heat * lost * stones.rock);
}

function laidOn(body: Hot, added: Make, joules: number): void {
  const shell: Shell = { ...added, joules, spent: 0 };
  body.brought += joules;
  body.iron += added.iron;
  body.ice += added.ice;
  if (added.ice > 0) {
    body.mixes.push(shell);
  } else if (body.mixes.length > 0) {
    joinInto(body.mixes[body.mixes.length - 1], shell);
  } else {
    body.stones.push(shell);
  }
}

function fallenOn(body: Hot, lot: Lot, widthAt: Width, lit: number, wrapped: boolean): Top {
  const { added, stony, thrown, span } = lot;
  const mass = massOf(added);
  const whole = wholeOf(body) + mass;
  const radius = widthAt(whole);
  const spread = 4 * Math.PI * radius * radius * span;
  const midway = whole - mass / 2;
  const depth = (GRAVITY * midway) / widthAt(midway);
  const kept = IMPACT_KEPT * (depth * stony + thrown);
  const falling = Math.max(0, depth * mass + thrown - kept);
  const wet = body.sea.mass + added.ice;
  const flow = span > 0 ? falling / spread : 0;
  const top = topOf({ mass: whole, radius, wet, flow, lit, wrapped });
  const { ground, boils } = top;
  body.ground = ground;
  if (!(mass > 0)) {
    return top;
  }
  const chill = boils ? Math.max(lit, STEAM_AT) : lit;
  const cold = contentAt(added, chill) + broughtBy(lot, body.time + span / 2, chill);
  const spare = boils ? falling - (STEAM.most - RADIATION * fourth(lit)) * spread : falling;
  const warmth = Math.max(0, Math.min(contentAt(added, ground) - cold, spare));
  if (boils && body.sea.mass > 0) {
    const room = contentAt({ ...NOTHING, ice: body.sea.mass }, ground) - body.sea.joules;
    const more = Math.max(0, Math.min(spare - warmth, room));
    body.sea.joules += more;
    body.brought += more;
  }
  laidOn(body, added, kept + cold + warmth);
  return top;
}

function decayed(body: Hot, fresh: number, span: number): void {
  const time = body.time + span / 2;
  const { life, heat } = ALUMINIUM;
  const joules = ((heat / life) * aliveAt(time) + decayOf(time)) * span;
  const shells = [...body.stones, ...body.mixes];
  for (const [at, shell] of shells.entries()) {
    const more = joules * (shell.rock - (at === shells.length - 1 ? fresh / 2 : 0));
    shell.joules += more;
    body.brought += more;
  }
}

function struckBy(body: Hot, { mass, whole, speed }: Blow, other: Hot): void {
  joinTo(body, other);
  const energy = (0.5 * mass * (whole - mass) * speed * speed) / whole;
  heated(body, STRUCK_KEPT * energy, [...body.stones, ...body.mixes], body.core);
}

export type Width = (mass: number) => number;

interface Walk {
  body: Hot;
  entry: Gathering;
  next: number;
}

const twinOf = (body: Hot): Hot => ({
  ...body,
  stones: body.stones.map((shell) => ({ ...shell })),
  mixes: body.mixes.map((shell) => ({ ...shell })),
  core: { ...body.core },
  sea: { ...body.sea },
});

const copied = ({ body, entry, next }: Walk): Walk => ({ body: twinOf(body), entry, next });

function joinedOf(growing: Growing, joined: Past, time: number, widthAt: Width, finer: number) {
  const { known, coldAt, ...rest } = growing;
  const walked = () => hotOf({ ...rest, coldAt, line: joined }, time, widthAt, finer);
  if (known === undefined) {
    return walked();
  }
  const { orbit } = joined.growth[0];
  const key = [known, finer, time, coldAt(orbit, joined.growth[0].time), coldAt(orbit, time)];
  const told = key.join(" ");
  const kept = joinedHot.get(joined) ?? new Map<string, Hot>();
  joinedHot.set(joined, kept);
  const body = kept.get(told) ?? walked();
  kept.delete(told);
  kept.set(told, body);
  if (kept.size > MAKES_KEPT) {
    kept.delete(kept.keys().next().value ?? told);
  }
  return twinOf(body);
}

function walkerOf(growing: Growing, widthAt: Width, finer: number) {
  const { line, gas, sulfur, makes, coldAt } = growing;
  const { growth, marks = [] } = line;
  const ends = growth[growth.length - 1].time;
  const blows = blowsOf(line);
  const most = SHELLS * finer;
  const fall = (body: Hot, from: Gathering | null, to: Gathering, time: number) => {
    const lot = lotOf(from, to, makes, from === null ? 0 : time - body.time);
    const moved = marks.findLast((mark) => mark.time <= time);
    const lit = coldAt(moved?.to.orbit ?? to.orbit, time);
    const top = fallenOn(body, lot, widthAt, lit, (body.time + time) / 2 < gas);
    thin(body.mixes, most);
    thin(body.stones, most);
    return { top, fresh: lot.added.rock };
  };
  const begun = (): Walk => {
    const body = started(growth[0].time, sulfur);
    fall(body, null, growth[0], body.time);
    return { body, entry: growth[0], next: 0 };
  };
  const walkTo = (walk: Walk, time: number, to: Gathering) => {
    const { body } = walk;
    const span = time - body.time;
    const { top, fresh } = fall(body, walk.entry, to, time);
    walk.entry = to;
    decayed(body, fresh, span);
    const radius = widthAt(wholeOf(body));
    const layout = laidOut(body, radius);
    const given = body.lost;
    const still = shone(body, layout.stones, radius, span, top);
    if (still > 0) {
      conducted(body, layout, radius, still, top);
    }
    body.flow = (body.lost - given) / (4 * Math.PI * radius * radius * span);
    body.time = time;
    part(body, radius, most, layout);
  };
  const eventOf = ({ next }: Walk) => blows[next]?.time ?? Number.POSITIVE_INFINITY;
  const aheadOf = (walk: Walk, age: number) => {
    const { time } = walk.body;
    const calm = STEP.struck * (time - (blows[walk.next - 1]?.time ?? 0));
    const step = Math.max(STEP.first, Math.min(STEP.time * time, calm)) / finer;
    return Math.min(time + step, eventOf(walk), age, time < ends ? ends : age);
  };
  const stepIn = (walk: Walk, age: number) => {
    const { body } = walk;
    body.steps++;
    const event = eventOf(walk);
    if (event > body.time) {
      let time = aheadOf(walk, age);
      let to = body.time < ends ? gatheredAt(growth, time) : walk.entry;
      const [had, least] = [solidsIn(walk.entry), body.time * (1 + STEP.least)];
      const share = (STEP.growth / finer) * wholeOf(body);
      while (solidsIn(to) - had > share && time > least) {
        time = (body.time + time) / 2;
        to = gatheredAt(growth, time);
      }
      walkTo(walk, time, to);
    }
    if (body.time >= event) {
      const { blow, joined } = blows[walk.next];
      walk.next++;
      struckBy(body, blow, joinedOf(growing, joined, event, widthAt, finer));
      thin(body.mixes, most);
      thin(body.stones, most);
      part(body, widthAt(wholeOf(body)), most);
    }
  };
  return { begun, aheadOf, stepIn };
}

export function hotOf(
  growing: Growing,
  age: number,
  widthAt: Width,
  finer = 1,
  told?: (body: Hot) => void,
): Hot {
  const { begun, stepIn } = walkerOf(growing, widthAt, finer);
  const walk = begun();
  while (walk.body.time < age) {
    stepIn(walk, age);
    told?.(walk.body);
  }
  return walk.body;
}

export interface Paced {
  reach: (time: number) => void;
  stood: (at: number) => Hot;
}

export function hotThrough(
  growing: Growing,
  until: number,
  widthAt: Width,
  told: (body: Hot) => void,
): Paced {
  const { begun, aheadOf, stepIn } = walkerOf(growing, widthAt, 1);
  const walk = begun();
  const stages: { from: Walk; ahead: number }[] = [];
  const step = () => {
    stages.push({ from: copied(walk), ahead: aheadOf(walk, until) });
    stepIn(walk, until);
    told(walk.body);
  };
  return {
    reach: (time) => {
      const { body } = walk;
      while (body.time < until && (body.steps === 0 || body.time < time)) {
        step();
      }
    },
    stood: (at) => {
      const isLast = ({ from, ahead }: (typeof stages)[number]) =>
        !(from.body.time < at && ahead <= at);
      let last = stages.find(isLast);
      while (last === undefined && walk.body.time < until) {
        step();
        last = stages.slice(-1).find(isLast);
      }
      const there = copied(last?.from ?? walk);
      while (there.body.time < at) {
        stepIn(there, at);
      }
      return there.body;
    },
  };
}

export function widthsOf(share: Make): Width {
  const known = new Map<number, number>();
  const denseAt = (node: number) => {
    const had = known.get(node);
    if (had !== undefined) {
      return had;
    }
    const mass = Real.pow(10, node / 2);
    const dense = Real.log(mass / Real.pow(solidWidth(mass, share), 3));
    known.set(node, dense);
    return dense;
  };
  return (mass) => {
    const at = 2 * Real.log10(mass);
    const low = Math.floor(at);
    const dense = denseAt(low) + (at - low) * (denseAt(low + 1) - denseAt(low));
    return Real.cbrt(mass / Real.exp(dense));
  };
}
