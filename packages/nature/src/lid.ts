import type { Crown } from "./steam.ts";

const LAYERS = 16;
const FRONT_TURNS = 30;
const FRONT_CLOSE = 1e-5;
export const LID_THINNEST = 200;
const THINNEST_CLOSE = 1e-2;
const REST_THINNEST = 1e-3;
const STAGE = 1 - Math.SQRT1_2;
const BRITTLE = 1000;
const CRUST_CONDUCT = 3;
const CRUST_MELTS = 1273;
const REMELT_TURNS = 40;
const REMELT_CLOSE = 1e-4;
const LAID_TURNS = 30;
const LAID_CLOSE = 1e-4;
const CARRIED_CLOSE = 0.02;
const BALL = (4 / 3) * Math.PI;

export interface Lid {
  radius: number;
  thick: number;
  rock: number;
  iron: number;
  heats: number[];
  crust: number;
  top: number;
}

export interface Inside {
  heart: number;
  deeper: number;
  warming: Warming;
}

export interface Warming {
  top: number;
  slope: number;
  bend: number;
}

export interface Bed extends Inside {
  dense: number;
  conduct: number;
  store: number;
  lift: number;
  made: number;
  crust: number;
  baked: number;
  fed: number;
  under: number;
  foot: number;
  lean: number;
  turning: number;
  melt: number;
  lava: number;
  latent: number;
  ground: number;
  seam: number;
  risen: number;
  core: number;
  molten: number;
}

export interface Crossed {
  lost: number;
  poured: number;
  passed: number;
  spilled: number;
  left: number;
  remelted: number;
  raised: number;
}

const edges = new Float64Array(LAYERS + 1);
const kept = new Float64Array(LAYERS);
const volumes = new Float64Array(LAYERS);
const ratio = new Float64Array(LAYERS);
const found = new Float64Array(LAYERS);
const felt = new Float64Array(LAYERS);
const aimed = new Float64Array(LAYERS);
const share = new Float64Array(LAYERS);
const stowed = new Float64Array(LAYERS);
const due = new Float64Array(LAYERS);
const owed = new Float64Array(LAYERS);
const drawn = new Float64Array(LAYERS);
const owing = new Float64Array(LAYERS);
const cooled = new Float64Array(LAYERS);

const cubed = (at: number) => at * at * at;

export function lidOver(
  radius: number,
  heart: number,
  thick: number,
  foot: number,
  ground: number,
  conduct: number,
): Lid {
  const heats = Array.from(
    { length: LAYERS },
    (_, at) => foot + ((ground - foot) * (at + 0.5)) / LAYERS,
  );
  const lid = {
    radius,
    thick: Math.min(thick, (radius - heart) / 2),
    rock: foot,
    iron: foot,
    heats,
    crust: 0,
    top: 0,
  };
  lid.top = topOf(lid, ground, conduct);
  return lid;
}

export function copiedLid(lid: Lid): Lid {
  return { ...lid, heats: lid.heats.slice() };
}

export function pressLid(lid: Lid, radius: number, from: Inside, to: Inside): void {
  for (let at = 0; at < LAYERS; at++) {
    const depth = lid.thick * (1 - (at + 0.5) / LAYERS);
    lid.heats[at] *=
      warmedTo(to.warming, radius, radius - depth) /
      warmedTo(from.warming, lid.radius, lid.radius - depth);
  }
  lid.radius = radius;
}

export function coldestOf({ heats }: Lid): number {
  return heats.reduce((coldest, heat) => Math.min(coldest, heat));
}

export function shareUnder({ radius, thick }: Lid, heart: number): number {
  return (cubed(radius - thick) - cubed(heart)) / (cubed(radius) - cubed(heart));
}

export function metIn(
  { thick, heats }: Lid,
  ground: number,
  foot: number,
  lineAt: (depth: number) => number,
): number {
  let depth = 0;
  let short = lineAt(0) - ground;
  for (let under = 0; under <= LAYERS && short > 0; under++) {
    const next = under === LAYERS ? thick : ((under + 0.5) * thick) / LAYERS;
    const left = lineAt(next) - (under === LAYERS ? foot : heats[LAYERS - 1 - under]);
    if (left <= 0) {
      return depth + ((next - depth) * short) / (short - left);
    }
    depth = next;
    short = left;
  }
  return short > 0 ? Number.POSITIVE_INFINITY : depth;
}

export function meltedAway({ thick }: Lid): boolean {
  return thick <= LID_THINNEST * (1 + THINNEST_CLOSE);
}

export function rockWith(lid: Lid, inside: Inside): number {
  return rockOnceIn(lid, { ...lid, thick: 0 }, inside);
}

export function rockOnceIn(lid: Lid, plate: Lid, inside: Inside): number {
  const holding = ({ radius, thick }: Lid) => holdingUnder(radius, radius - thick, inside);
  return (lid.rock * holding(lid) + markedOut(lid) - markedOut(plate)) / holding(plate);
}

export function warmingOf(
  radius: number,
  heart: number,
  { top, foot, rising }: { top: number; foot: number; rising: number },
): Warming {
  const wide = radius * radius - heart * heart;
  const slope = rising / (2 * radius);
  return { top, slope, bend: ((foot - top) / wide - slope) / wide };
}

export function warmedTo({ top, slope, bend }: Warming, radius: number, inner: number): number {
  const down = radius * radius - inner * inner;
  return top + down * (slope + bend * down);
}

function heldOver({ top, slope, bend }: Warming, radius: number, inner: number): number {
  const square = radius * radius;
  const within = (at: number) => {
    const [cube, inward] = [cubed(at) / 3, at * at];
    return (
      cube * (top + square * (slope + bend * square)) -
      cube * inward * 0.6 * (slope + 2 * bend * square) +
      (cube * inward * inward * 3 * bend) / 7
    );
  };
  return 3 * BALL * (within(radius) - within(inner));
}

export function holdingUnder(
  radius: number,
  inner: number,
  { heart, deeper, warming }: Inside,
): number {
  return BALL * deeper * (cubed(radius) - cubed(heart)) - heldOver(warming, radius, inner);
}

export function restLead(outer: number, heart: number): number {
  const [near, far] = [cubed(heart), cubed(outer)];
  const whole = far - near;
  const warmer =
    (outer * outer) / 2 -
    (0.3 * (far * outer * outer - near * heart * heart)) / whole +
    near / outer -
    (1.5 * near * (outer * outer - heart * heart)) / whole;
  return whole / (outer * outer * warmer);
}

export function lidThrough(lid: Lid, from: Bed, to: Bed, span: number): Crossed {
  const whole = copiedLid(lid);
  const middle = bedBetween(from, to, 0.5);
  const coldest = Math.min(lid.rock, lid.iron, to.ground, coldestOf(lid));
  const first = copiedLid(lid);
  const early = lidAfter(first, bedBetween(from, to, STAGE), STAGE * span);
  const beyond = (was: number, is: number) => was + ((1 - STAGE) / STAGE) * (is - was);
  const below = beyond(rockIn(whole, to), rockIn(first, to));
  markedOut(whole);
  due.set(stowed);
  markedOut(first);
  for (let at = 0; at < LAYERS; at++) {
    due[at] = beyond(due[at], stowed[at]);
  }
  const most = (lid.radius - to.heart) * (1 - REST_THINNEST);
  lid.thick = Math.min(most, Math.max(LID_THINNEST, beyond(lid.thick, first.thick)));
  lid.rock = beyond(lid.rock, first.rock);
  lid.iron = beyond(lid.iron, first.iron);
  for (let at = 0; at < LAYERS; at++) {
    lid.heats[at] = beyond(lid.heats[at], first.heats[at]);
  }
  const inOne = (): Crossed => {
    const crossed = lidAfter(whole, middle, span);
    Object.assign(lid, whole);
    return crossed;
  };
  const rate = (to.dense * to.store) / (STAGE * span);
  markedOut(lid);
  let apart = 0;
  for (let at = 0; at < LAYERS; at++) {
    owed[at] = rate * (due[at] - stowed[at]);
    apart = Math.max(apart, Math.abs(due[at] / stowed[at] - 1));
  }
  if (!(apart <= CARRIED_CLOSE)) {
    owed.fill(0);
    return inOne();
  }
  const fed = to.fed + rate * (below - rockIn(lid, to));
  const late = lidAfter(lid, { ...to, fed }, STAGE * span);
  owed.fill(0);
  if (lid.rock < coldest) {
    return inOne();
  }
  const over = (one: number, two: number) => (1 - STAGE) * one + STAGE * two;
  return {
    lost: over(early.lost, late.lost),
    poured: over(early.poured, late.poured),
    passed: over(early.passed, late.passed),
    spilled: over(early.spilled, late.spilled),
    left: over(early.left, late.left),
    remelted: over(early.remelted, late.remelted),
    raised: over(early.raised, late.raised),
  };
}

function rockIn({ radius, thick, rock }: Lid, inside: Inside): number {
  return rock * holdingUnder(radius, radius - thick, inside);
}

export function heatOf(lid: Lid, bed: Inside & Pick<Bed, "dense" | "store">): number {
  return bed.dense * bed.store * (markedOut(lid) + rockIn(lid, bed));
}

function bedBetween(from: Bed, to: Bed, share: number): Bed {
  const along = (one: number, two: number) => one + share * (two - one);
  return {
    ...to,
    made: along(from.made, to.made),
    crust: along(from.crust, to.crust),
    baked: along(from.baked, to.baked),
    fed: along(from.fed, to.fed),
    under: along(from.under, to.under),
    foot: along(from.foot, to.foot),
    lean: along(from.lean, to.lean),
    turning: along(from.turning, to.turning),
    melt: Math.max(0, along(from.melt, to.melt)),
    lava: Math.max(0, along(from.lava, to.lava)),
    risen: along(from.risen, to.risen),
  };
}

export function bedBeyond(from: Bed, middle: Bed): Bed {
  return bedBetween(from, middle, 2);
}

export function lidAfter(lid: Lid, bed: Bed, span: number): Crossed {
  const most = (lid.radius - bed.heart) * (1 - REST_THINNEST);
  const begun = Math.min(most, Math.max(LID_THINNEST, lid.thick));
  const before = markedOut(lid);
  lid.crust = Math.max(0, bed.crust);
  if (bed.melt > 0) {
    relaid(lid, begun, bed.foot);
    freezing(kept, bed);
  }
  let tried = footFound(lid, bed, span, begun, before);
  for (let turn = 1; bed.melt > 0 && turn < LAID_TURNS; turn++) {
    if (freezing(found, bed) < LAID_CLOSE) {
      break;
    }
    tried = footFound(lid, bed, span, tried.thick, before);
  }
  lid.thick = tried.thick;
  lid.rock = tried.rock;
  lid.iron -= (tried.passed * span) / bed.core;
  for (let at = 0; at < LAYERS; at++) {
    lid.heats[at] = found[at];
  }
  lid.top = topOf(lid, bed.ground, bed.conduct);
  return { ...tried, left: lid.top };
}

function freezing(heats: Float64Array, bed: Bed): number {
  let whole = 0;
  for (let at = 0; at < LAYERS; at++) {
    const under = at === 0 ? bed.foot : (heats[at] + heats[at - 1]) / 2;
    const over = at === LAYERS - 1 ? bed.ground : (heats[at] + heats[at + 1]) / 2;
    const warm = over >= BRITTLE ? 1 : under <= BRITTLE ? 0 : (under - BRITTLE) / (under - over);
    aimed[at] = volumes[at] * warm * Math.max(0, bed.under - heats[at]);
    whole += aimed[at];
  }
  let apart = 0;
  for (let at = 0; at < LAYERS; at++) {
    const next = whole > 0 ? aimed[at] / whole : at === 0 ? 1 : 0;
    apart = Math.max(apart, Math.abs(next - share[at]));
    share[at] = next;
  }
  return apart;
}

function footFound(
  lid: Lid,
  bed: Bed,
  span: number,
  begun: number,
  before: number,
): Stepped & { thick: number } {
  const most = (lid.radius - bed.heart) * (1 - REST_THINNEST);
  const holding = thinnestHolding(lid, bed);
  let [low, high] = [Math.max(LID_THINNEST, holding < most ? holding : 0), most];
  let next = Math.max(begun, low);
  let tried = remelting(lid, bed, span, next, before, 0);
  if (tried.spare > 0 && !tried.takes) {
    return { ...tried, thick: next };
  }
  const inner = lid.radius - next;
  const face = 4 * Math.PI * inner * inner;
  const joining = (bed.dense * bed.store * (bed.under - bed.foot) * face) / span;
  let guess = next - tried.spare / (joining + Math.abs(tried.up) / next);
  for (let turn = 0; turn < FRONT_TURNS; turn++) {
    [low, high] = tried.spare > 0 && (tried.takes || next >= begun) ? [low, next] : [next, high];
    guess = guess > low && guess < high ? guess : (low + high) / 2;
    if (Math.abs(guess - next) <= FRONT_CLOSE * next) {
      break;
    }
    const [was, spare] = [next, tried.spare];
    next = guess;
    tried = remelting(lid, bed, span, next, before, tried.remelted);
    guess = next - (tried.spare * (next - was)) / (tried.spare - spare);
  }
  return { ...tried, thick: next };
}

interface Between {
  under: number;
  over: number;
}

function betweenAt(depth: number, next: number): Between {
  const at = ((next - depth) * LAYERS) / next - 0.5;
  const under = Math.min(LAYERS - 1, Math.max(0, Math.floor(at)));
  return { under, over: Math.max(-0.5, at - under) };
}

function heatAcross(
  heats: ArrayLike<number>,
  { under, over }: Between,
  foot: number,
  ground: number,
): number {
  const here = heats[under];
  if (over < 0) {
    return here - 2 * over * (foot - here);
  }
  return under === LAYERS - 1
    ? here + 2 * over * (ground - here)
    : here + over * (heats[under + 1] - here);
}

const crustFootHeat = ({ crust }: Lid, next: number, foot: number, ground: number) =>
  heatAcross(found, betweenAt(crust, next), foot, ground);

const crustMeltsUnder = (ground: number) => Math.max(CRUST_MELTS, ground);

type Rock = Pick<Bed, "dense" | "store" | "latent" | "foot">;

function sunkenBy({ heats }: Lid, { store, latent }: Rock, ground: number): void {
  for (let at = 0; at < LAYERS; at++) {
    cooled[at] = heats[at] - (drawn[at] * latent) / (store * volumes[at]);
  }
  let from = 0;
  let left = volumes[0] - drawn[0];
  for (let at = 0; at < LAYERS; at++) {
    let room = volumes[at];
    let sum = 0;
    while (room > 0 && from < LAYERS) {
      const taken = Math.min(room, left);
      sum += taken * cooled[from];
      room -= taken;
      left -= taken;
      if (!(left > 0)) {
        from += 1;
        left = from < LAYERS ? volumes[from] - drawn[from] : 0;
      }
    }
    found[at] = (sum + room * ground) / volumes[at];
  }
}

export function crustGives(lid: Lid, rock: Rock, ground: number): number {
  const { radius, thick, heats, crust } = lid;
  if (!(crust > 0)) {
    return 0;
  }
  const { dense, store, latent, foot } = rock;
  const hottest = crustMeltsUnder(ground);
  for (let at = 0; at < LAYERS; at++) {
    const low = radius - ((LAYERS - at) * thick) / LAYERS;
    const high = radius - ((LAYERS - at - 1) * thick) / LAYERS;
    volumes[at] = BALL * (cubed(high) - cubed(low));
    const held = BALL * Math.max(0, cubed(high) - cubed(Math.max(low, radius - crust)));
    const middle = (Math.min(crust, radius - low) + radius - high) / 2;
    const heat = held > 0 ? heatAcross(heats, betweenAt(middle, thick), foot, ground) : 0;
    owing[at] = Math.min(held, (held * store * Math.max(0, heat - hottest)) / latent);
  }
  const { under, over } = betweenAt(crust, thick);
  const above = under === LAYERS - 1 ? 0 : Math.max(0, over);
  const roomIn = (at: number) => {
    const over = (volumes[at] * store * Math.max(0, heats[at] - hottest)) / latent;
    return Math.max(0, Math.min(volumes[at], (volumes[at] + over) / 2) - owing[at]);
  };
  const roomUnder = roomIn(under);
  const roomAbove = above > 0 ? roomIn(under + 1) : 0;
  const overWith = (more: number) => {
    drawn.set(owing);
    const upper = Math.min(more * above, roomAbove);
    drawn[under] += Math.min(more - upper, roomUnder);
    if (above > 0) {
      drawn[under + 1] += upper;
    }
    sunkenBy(lid, rock, ground);
    return crustFootHeat(lid, thick, foot, ground) - hottest;
  };
  if (overWith(0) > REMELT_CLOSE) {
    let [low, high] = [0, roomUnder + roomAbove];
    for (let turn = 0; turn < REMELT_TURNS; turn++) {
      const middle = (low + high) / 2;
      const off = overWith(middle);
      if (Math.abs(off) <= REMELT_CLOSE) {
        break;
      }
      [low, high] = off > 0 ? [middle, high] : [low, middle];
    }
  }
  let given = 0;
  for (let at = 0; at < LAYERS; at++) {
    given += drawn[at] * (latent + store * (cooled[at] - ground));
  }
  return dense * given;
}

export function crustGiven(lid: Lid, rock: Rock, ground: number): number {
  const given = crustGives(lid, rock, ground);
  for (let at = 0; given > 0 && at < LAYERS; at++) {
    lid.heats[at] = found[at];
  }
  return given;
}

function thinnestHolding({ crust }: Lid, { foot, ground }: Bed): number {
  const hottest = crustMeltsUnder(ground);
  if (hottest >= foot) {
    return Number.POSITIVE_INFINITY;
  }
  const hotter = (foot - hottest) / Math.max(1, foot - ground);
  return hotter > 0 ? crust / (1 - hotter / LAYERS) : 0;
}

function drawnFrom(lid: Lid, next: number, remelted: number): void {
  drawn.fill(0);
  const { under, over } = betweenAt(lid.crust, next);
  const above = under === LAYERS - 1 ? 0 : Math.max(0, over);
  drawn[under] = remelted * (1 - above);
  if (above > 0) {
    drawn[under + 1] = remelted * above;
  }
}

function remelting(
  lid: Lid,
  bed: Bed,
  span: number,
  next: number,
  before: number,
  last: number,
): Stepped {
  const hottest = crustMeltsUnder(bed.ground);
  const tryOf = (remelted: number) => {
    drawnFrom(lid, next, remelted);
    const tried = stepped(lid, bed, span, next, before);
    return { tried, over: crustFootHeat(lid, next, tried.foot, bed.ground) - hottest };
  };
  let { tried, over } = tryOf(0);
  if (!(lid.crust > 0 && over > 0 && next >= thinnestHolding(lid, bed))) {
    return tried;
  }
  const each = bed.latent + bed.store * (hottest - bed.ground);
  let [low, high] = [0, Number.POSITIVE_INFINITY];
  let [was, spare] = [0, over];
  let remelted = last > 0 ? last : Math.abs(tried.up) / each;
  for (let turn = 0; turn < REMELT_TURNS; turn++) {
    ({ tried, over } = tryOf(remelted));
    if (Math.abs(over) <= REMELT_CLOSE) {
      break;
    }
    [low, high] = over > 0 ? [remelted, high] : [low, remelted];
    const guess = remelted - (over * (remelted - was)) / (over - spare);
    [was, spare] = [remelted, over];
    remelted =
      guess > low && guess < high
        ? Math.min(guess, 8 * remelted)
        : high < Number.POSITIVE_INFINITY
          ? (low + high) / 2
          : 4 * remelted;
  }
  return tried;
}

function leading({ radius, crust }: Lid, conduct: number, from: number, to: number): number {
  const foot = Math.min(to, Math.max(from, radius - crust));
  return 1 / ((1 / from - 1 / foot) / conduct + (1 / foot - 1 / to) / CRUST_CONDUCT);
}

function crustIn({ radius, crust }: Lid, from: number, to: number): number {
  const foot = cubed(radius - crust);
  const whole = cubed(radius) - foot;
  return whole > 0 ? Math.max(0, cubed(to) - Math.max(foot, cubed(from))) / whole : 0;
}

export function crownOf(
  lid: Lid,
  {
    dense,
    conduct,
    store,
    foot,
    made,
    baked,
  }: Pick<Bed, "dense" | "conduct" | "store" | "foot" | "made" | "baked">,
  span: number,
): Crown {
  const { radius, thick, heats } = lid;
  const wide = thick / LAYERS;
  const inner = radius - thick;
  const face = 4 * Math.PI * radius * radius;
  let under = leading(lid, conduct, inner, inner + wide / 2) / (radius * radius);
  let heat = foot;
  let free = 1;
  for (let at = 0; at < LAYERS; at++) {
    const middle = inner + (at + 0.5) * wide;
    const last = at === LAYERS - 1;
    const over = leading(lid, conduct, middle, last ? radius : middle + wide) / (radius * radius);
    const [low, high] = [inner + at * wide, last ? radius : inner + (at + 1) * wide];
    const holds = (dense * store * (cubed(high) - cubed(low))) / (3 * radius * radius);
    const warmed = (holds / store) * made + (baked * crustIn(lid, low, high)) / face;
    const eased = holds + span * (under * free + over);
    heat = (holds * heats[at] + span * (under * heat + warmed)) / eased;
    free = (holds + span * under * free) / eased;
    under = over;
  }
  return { heat: heat / free, leads: under * free };
}

export function ledAtFoot(lid: Lid, foot: number, conduct: number): number {
  const inner = lid.radius - lid.thick;
  const leads = leading(lid, conduct, inner, inner + lid.thick / LAYERS / 2);
  return (leads * (foot - lid.heats[0])) / (inner * inner);
}

function topOf(lid: Lid, ground: number, conduct: number): number {
  const { radius, thick, heats } = lid;
  const leads = leading(lid, conduct, radius - thick / LAYERS / 2, radius);
  return 4 * Math.PI * leads * (heats[LAYERS - 1] - ground);
}

interface Stepped extends Omit<Crossed, "left"> {
  spare: number;
  up: number;
  rock: number;
  foot: number;
  takes: boolean;
}

function stepped(lid: Lid, bed: Bed, span: number, next: number, before: number): Stepped {
  const { radius, rock: warm, iron } = lid;
  const { heart, dense, conduct, store, made, turning, melt, lava, ground, lean, lift } = bed;
  const wide = next / LAYERS;
  const inner = radius - next;
  const grown =
    heldOver(bed.warming, radius, inner) - heldOver(bed.warming, radius, radius - lid.thick);
  const joined = BALL * (cubed(radius - lid.thick) - cubed(inner));
  const rise = warmedTo(bed.warming, radius, inner);
  const under = rise * warm;
  const leaning = rise * lean;
  const foot = bed.foot + lean * (under - bed.under);
  const laid = joined > 0 ? foot - warm * (rise - grown / joined) : foot;
  const gained = relaid(lid, next, laid) - before;
  const first = 4 * Math.PI * leading(lid, conduct, inner, inner + wide / 2);
  let leads = first;
  let within = 0;
  let remelted = 0;
  let sinking = store * melt;
  for (let at = 0; at < LAYERS; at++) {
    const frozen = share[at] * (melt - lava);
    const sunk = sinking;
    sinking = at === LAYERS - 1 ? store * lava : sinking - store * frozen;
    const middle = inner + (at + 0.5) * wide;
    const last = at === LAYERS - 1;
    const over = 4 * Math.PI * leading(lid, conduct, middle, last ? radius : middle + wide);
    const holds = (dense * store * volumes[at]) / span;
    const crusted = crustIn(lid, inner + at * wide, last ? radius : inner + (at + 1) * wide);
    within += crusted;
    remelted += drawn[at];
    const coming = sinking + store * remelted;
    const going = sunk + store * remelted;
    const eased = holds + leads + over + going - (at === 0 ? 0 : leads * ratio[at - 1]);
    const below = leads * (at === 0 ? foot : found[at - 1]);
    const brought = frozen * (store * under + bed.latent);
    ratio[at] = (over + coming) / eased;
    const warmed =
      dense * volumes[at] * made + bed.baked * crusted + owed[at] - bed.latent * drawn[at];
    found[at] = (holds * kept[at] + warmed + brought + below) / eased;
    felt[at] = (leads * (at === 0 ? leaning : felt[at - 1]) + store * frozen * rise) / eased;
    leads = over;
  }
  found[LAYERS - 1] += ratio[LAYERS - 1] * ground;
  for (let at = LAYERS - 2; at >= 0; at--) {
    found[at] += ratio[at] * found[at + 1];
    felt[at] += ratio[at] * felt[at + 1];
  }
  const led = first * (foot - found[0]);
  const grip = first * (leaning - felt[0]);
  const molten = melt * (store * (under - found[0]) + bed.latent);
  const hotter = store * melt * (rise - felt[0]);
  const given = (dense * store * (warm * grown - gained)) / span;
  const lying = BALL * (cubed(inner) - cubed(heart));
  const touch = bed.seam * Math.max(conduct / (inner - heart), bed.risen);
  const easing = 1 + (touch * span) / bed.core;
  const passing = (touch * (iron - lift * warm)) / easing;
  const holding = (dense * store * holdingUnder(radius, inner, bed)) / span;
  const beneath = bed.baked * (1 - within);
  const spared = dense * made * lying + beneath + bed.fed + passing + given - molten - led;
  const needed = holding + (touch * lift) / easing + grip + hotter;
  const warmed = Math.min(bed.molten - warm, spared / needed);
  for (let at = 0; at < LAYERS; at++) {
    found[at] += felt[at] * warmed;
  }
  let again = 0;
  for (let at = 0; at < LAYERS; at++) {
    again += drawn[at] * (store * (found[at] - ground) + bed.latent);
  }
  const up = led + grip * warmed;
  const sunken = store * melt * (foot + leaning * warmed - found[0]);
  const poured = lava * (store * (under + rise * warmed - ground) + bed.latent);
  const step = under - foot + (rise - leaning) * warmed;
  const resting = conduct * restLead(inner, heart) * step;
  const rising = Math.max(turning, resting) * 4 * Math.PI * inner * inner;
  return {
    spare: given + rising - sunken - up,
    up,
    rock: warm + warmed,
    takes: turning > resting ? under >= found[0] : up >= 0,
    lost: up + molten + hotter * warmed - poured - given,
    poured: poured + again,
    remelted,
    raised: again,
    foot: foot + leaning * warmed,
    passed: passing - (touch * lift * warmed) / easing,
    spilled: warm + warmed < bed.molten ? 0 : Math.max(0, spared - needed * warmed),
  };
}

function markedOut({ radius, thick, heats }: Lid): number {
  let whole = 0;
  edges[0] = cubed(radius - thick);
  for (let at = 0; at < LAYERS; at++) {
    edges[at + 1] = cubed(
      at === LAYERS - 1 ? radius : radius - thick + ((at + 1) * thick) / LAYERS,
    );
    stowed[at] = BALL * (edges[at + 1] - edges[at]) * heats[at];
    whole += stowed[at];
  }
  return whole;
}

function relaid({ radius, heats }: Lid, next: number, foot: number): number {
  const inner = radius - next;
  let after = 0;
  let old = -1;
  let from = cubed(inner);
  while (old < LAYERS - 1 && edges[old + 1] <= from) {
    old += 1;
  }
  for (let at = 0; at < LAYERS; at++) {
    const low = from;
    const high = cubed(at === LAYERS - 1 ? radius : inner + ((at + 1) * next) / LAYERS);
    let sum = 0;
    while (from < high) {
      const until = edges[old + 1];
      const to = Math.min(high, until);
      sum += (to - from) * (old < 0 ? foot : heats[old]);
      from = to;
      old += to === until && old < LAYERS - 1 ? 1 : 0;
    }
    volumes[at] = BALL * (high - low);
    kept[at] = sum / (high - low);
    after += BALL * sum;
  }
  return after;
}
