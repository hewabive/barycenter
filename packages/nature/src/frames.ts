import { FROZEN_OVER, type Frost, type Sky, vaporOpening } from "./bands.ts";
import { CARBON_KEPT, CARBON_WEIGHT, DIOXIDE_WEIGHT, freedOf } from "./carbon.ts";
import { type Growth, gasWith, levelsOf, standingShare } from "./growth.ts";
import { decayOf } from "./heat.ts";
import { radiusOf, rockHeatAt, solidOf, solidWidth, wrapped } from "./interior.ts";
import { framed, type Lot, sharesOf } from "./lots.ts";
import { frozenNitrogen, type Nitrogen } from "./nitrogen.ts";
import { type Held, heldBy, type Mantle, mantleOf } from "./oxygen.ts";
import { gravityOf, gripOf, HEAVY, holdsGas, LOOSE_GRIP, yearOf } from "./physics.ts";
import * as Real from "./real.ts";
import { type Chronicle, distanceAt, legAt, lentAt, type Swinging, skyAt } from "./record.ts";
import { type Site, stillOf } from "./sites.ts";
import { smooth } from "./spans.ts";
import { trimmedLight } from "./trims.ts";
import { GASES, type Gas, type Ultraviolet } from "./types.ts";
import {
  type Airing,
  type Course,
  type Foot,
  frozenAt,
  type Grown,
  IMPACT_KEPT,
  MOON_FROM,
  type Opening,
  type Past,
  pastOf,
  ROCK_WATER_MOST,
  reachedAt,
  type Then,
  WHOLE,
  type Width,
} from "./water.ts";

export const WIDTH_LOST = 1e-3;
const WIDTH_STEP = 0.25;
const WRAP_HALVINGS = 20;
const BEFORE = 1 - 1e-9;

interface Holder {
  mass: number;
  radius: number;
  bare: number;
  worst: number;
}

interface Framing {
  light: number;
  glow: number;
  bare: number;
  worst: number;
  inner: number;
  iron: number;
  rock: number;
  ice: number;
  radius: number;
  fluid: boolean;
}

interface Shares {
  iron: number;
  rock: number;
  ice: number;
  gas: number;
}

type Gathered = Shares & Pick<Lot, "mass">;

export type Losing = (site: Site, share: number) => number;

export interface Frame {
  detail: number;
  born: number;
  drawn: number;
  framing: Framing;
  gathered: Gathered & { radius: number };
  grown: number;
  holdingAt: (holder: Holder) => boolean[];
  course: Course;
  makeupAt: (grown: number) => Shares;
  rockAt: (grown: number) => number;
  widthOf: Width;
  widthHeld: Width;
  record: Chronicle;
  skyThen: (time: number) => Sky;
  swingThen: (time: number) => Swinging | null;
  swinging: Swinging | null;
  sky: Sky;
  grownAs: Grown;
  clearing: number;
  hard: (time: number) => number;
  ionizing: (time: number) => number;
  wind: (time: number) => number;
  litAt: (time: number, distance: number) => Ultraviolet;
  opening: Opening | null;
  past: Past | null;
  cooled: number | null;
  bornFrost: Frost | null;
  airy: boolean;
  holding: boolean[];
  water: number;
  frozenHeld: number;
  parts: number;
  fromBlend: boolean[];
  decay: number;
  hue: number;
  hoarded: number;
  partedAt: (grown: number) => Nitrogen;
  freezing: number;
  foot: Foot;
  mantleAt: (grown: number) => Mantle | null;
  melted: number | undefined;
}

function coolingOf(nodes: Then[], freezing: number): number | null {
  const steamed = nodes.findLastIndex(({ light, boil }) => light >= boil);
  if (steamed < 0 || nodes[steamed].time <= freezing) {
    return nodes.length > 0 ? Number.NEGATIVE_INFINITY : null;
  }
  return nodes
    .slice(steamed + 1)
    .reduce((least, { light }) => Math.min(least, light), Number.POSITIVE_INFINITY);
}

function grownTo(lot: Lot, growth: Growth, share: number): Gathered {
  const gas = gasWith(lot.gas, growth, share);
  return { mass: lot.mass * share, ...sharesOf(gas, lot.damp, lot.metal) };
}

function lastBare(lot: Lot, course: Course, now: number): { share: number; age: number } {
  const isBare = (share: number) => !wrapped(grownTo(lot, course, standingShare(course, share)));
  const grown = [...(course.climb ?? []), ...levelsOf(course)]
    .map(({ mass }) => mass)
    .filter((share) => share > 0 && share < now)
    .sort((one, other) => one - other);
  const marks = [0, ...grown, now];
  const from = marks.findLastIndex((share, at) => at === 0 || isBare(share));
  const [under, over] = [marks[from], marks[from + 1]];
  let [bare, deep] = [0, 1];
  for (let halving = 0; halving < WRAP_HALVINGS; halving++) {
    const middle = (bare + deep) / 2;
    const isUnder = middle <= under || (middle < over && isBare(middle));
    [bare, deep] = isUnder ? [middle, deep] : [bare, middle];
  }
  const last = Math.max(bare, under);
  const share = standingShare(course, last);
  return { share, age: reachedAt(course, last) * (share < last ? BEFORE : 1) };
}

function goneBare(lot: Lot, site: Site, share: number, losing: Losing): number {
  const { course, star, orbit, around } = site;
  if (course === undefined || lot.gas >= 1 || lot.damp === 0) {
    return 0;
  }
  if (!wrapped(grownTo(lot, course, share))) {
    return 0;
  }
  const { share: bare, age: last } = lastBare(lot, course, share);
  const record = site.record ?? stillOf(site, yearOf(orbit, around.mass + lot.mass), lot.free);
  const age = Math.min(star.age, last);
  const then = {
    ...site,
    star: { ...star, age, glow: record.shine(age).glow },
    distance: distanceAt(record, age),
    lent: lentAt(record, age),
    past: null,
    record,
  };
  const { mass, ice } = grownTo(lot, course, bare);
  return Math.min(losing(then, bare), ice * mass);
}

function partedCourse({ parted }: Lot, course: Course): Course {
  return parted === undefined || course.risen !== undefined
    ? course
    : { ...course, risen: () => parted };
}

export function frameOf(lot: Lot, site: Site, share: number, fed: number, losing: Losing): Frame {
  const { detail } = site;
  const given = partedCourse(lot, site.course ?? WHOLE);
  const gathered = grownTo(lot, given, share);
  const { brought } = site;
  const gone =
    brought === undefined
      ? goneBare(lot, site, share, losing)
      : wrapped(gathered)
        ? Math.min(brought.water, gathered.ice * gathered.mass)
        : 0;
  const born = gathered.mass - gone;
  const lighter = gone > 0 ? gathered.mass / born : 1;
  const drawn = gathered.gas * lighter;
  const dry = (gathered.iron + gathered.rock) * lighter;
  const damp = gone > 0 ? 1 - dry / (1 - drawn) : lot.damp;
  const framing = framed({ ...lot, mass: born, gas: drawn, damp }, site, fed);
  const { radius } = gone > 0 ? framed({ ...lot, ...gathered }, site, fed) : framing;
  const { bare, worst, fluid } = framing;
  const grown = smooth(MOON_FROM, 1, share);
  const holdingAt = ({ mass, radius, bare, worst }: Holder): boolean[] => {
    const gripping = (kind: Gas) => gripOf(mass, radius, worst, kind);
    const held = gripping("nitrogen");
    const keeping = held > 1 && (!lot.beyond || lot.luck < held - 0.6);
    return GASES.map((kind, index) =>
      HEAVY[index] && !lot.beyond
        ? holdsGas(mass, radius, bare, kind)
        : keeping && gripping(kind) >= LOOSE_GRIP,
    );
  };
  const whole = sharesOf(lot.gas, lot.damp, lot.metal);
  const makeupAt = (grown: number) => sharesOf(gasWith(lot.gas, given, grown), lot.damp, lot.metal);
  const rockAt = (grown: number) => makeupAt(grown).rock * lot.mass * grown;
  const wholeRadius = radiusOf(lot.mass, whole);
  const stoneless = whole.iron + whole.rock === 0;
  const widths = new Map<number, Map<number, number>>();
  const wideAt = (share: number, wet: number) => {
    const kept = widths.get(share) ?? new Map<number, number>();
    const known = kept.get(wet);
    if (known !== undefined) {
      return known;
    }
    const { iron, rock, ice: held } = makeupAt(share);
    const dry = iron + rock;
    const ice = stoneless ? held : wet * dry;
    const wide = Real.log(solidWidth(lot.mass * share * (dry + ice), { iron, rock, ice }));
    widths.set(share, kept.set(wet, wide));
    return wide;
  };
  const widthOf = (grown: number, lying: number) => {
    const held = makeupAt(grown);
    const stony = lot.mass * (held.iron + held.rock);
    const wet = stoneless ? 0 : WIDTH_LOST * Math.round(lying / (WIDTH_LOST * stony * grown));
    if (grown === 1) {
      return Real.exp(wideAt(1, wet));
    }
    const place = -Real.log10(grown) / WIDTH_STEP;
    const at = Math.max(1, Math.round(place));
    const [larger, middle, smaller] = [at - 1, at, at + 1].map((step) =>
      wideAt(Real.pow(10, -WIDTH_STEP * step), wet),
    );
    const off = place - at;
    const bend = (smaller + larger) / 2 - middle;
    return Real.exp(middle + off * ((smaller - larger) / 2 + off * bend));
  };
  const widthHeld = (grown: number, lying: number) =>
    grown === 1 && whole.ice * lot.mass - lying <= WIDTH_LOST * lot.mass
      ? wholeRadius
      : widthOf(grown, lying);
  const grownWidth = (grown: number) => widthHeld(grown, makeupAt(grown).ice * lot.mass * grown);
  const circling = yearOf(site.orbit, site.around.mass + born);
  const record = site.record ?? stillOf(site, circling, lot.free);
  const skyThen = (time: number) => skyAt(record, time, circling);
  const swingThen = (time: number) => legAt(record, time).swing;
  const swinging = swingThen(site.star.age);
  const sky =
    swinging === null
      ? skyThen(site.star.age)
      : { ...skyThen(site.star.age), stretch: swinging.oval(site.star.age) };
  const grownAs: Grown = {
    whole: lot.mass,
    mass: lot.mass,
    radius: wholeRadius,
    iceAt: (grown) => makeupAt(grown).ice,
    widthAt: widthHeld,
    room: lot.beyond ? 0 : ROCK_WATER_MOST * whole.rock * lot.mass,
    age: site.star.age,
  };
  const hard = (time: number) => record.shine(time).hard;
  const ionizing = (time: number) => record.shine(time).ionizing;
  const wind = (time: number) => record.shine(time).wind;
  const litAt = (time: number, distance: number): Ultraviolet =>
    trimmedLight(record.shine(time).ultraviolet(), distance);
  const opening = lot.beyond ? vaporOpening : null;
  const finding = given.melts === true && given.steam === undefined;
  const grownBy = Math.min(given.done, site.star.age);
  const handed = brought === undefined ? given.warmed?.(grownBy) : undefined;
  const warmed =
    handed === undefined ? IMPACT_KEPT * (lot.struck ?? 0) * lot.mass : (handed.open?.store ?? 0);
  const impact = finding ? warmed : null;
  const remade = brought !== undefined && !fluid;
  const mantles = new Map<number, { mantle: Mantle; held: Held } | null>();
  const mantled = (grown: number) => {
    const known = mantles.get(grown);
    if (known !== undefined) {
      return known;
    }
    const { iron, rock } = grown === 1 ? framing : makeupAt(grown);
    const mantle = mantleOf(
      solidOf(lot.mass * grown * (iron + rock), { iron, rock, ice: 0 }).layers,
    );
    const made = mantle === null ? null : { mantle, held: heldBy(mantle) };
    mantles.set(grown, made);
    return made;
  };
  const heldAt = (left: number, grown: number): Held | null =>
    (finding || remade) && Math.max(left, warmed) > 0 ? (mantled(grown)?.held ?? null) : null;
  const foot = (left: number, press: number, steam: number, grown = 1) => {
    const held = heldAt(left, grown);
    return held === null ? 0 : held(left, press, steam).heat * rockHeatAt(1, press);
  };
  const store = impact === null ? null : { heat: impact, foot };
  const stirring = remade && warmed > 0 ? mantled(1) : null;
  const stirred =
    stirring === null
      ? undefined
      : stirring.held(warmed, 0, 0).melt / (stirring.mantle.above.at(-1) ?? 1);
  const melted = remade && lot.struck === 0 ? 0 : stirred;
  const water = framing.ice * born;
  const carbonMost = lot.uncapped ? Number.POSITIVE_INFINITY : CARBON_KEPT * born;
  const hoarded =
    lot.beyond || fluid ? 0 : Math.min(lot.carbon * water, carbonMost) / CARBON_WEIGHT;
  const airing: Airing = (node, gone) => {
    const { mass, radius, bare } = node;
    if (!holdsGas(mass, radius, bare, "carbon dioxide")) {
      return 0;
    }
    const face = 4 * Math.PI * Real.pow(radius, 2);
    const pull = gravityOf(mass, radius);
    const steam = (pull * (node.water - node.held)) / face;
    const part = node.time <= given.done ? node.grown : 1;
    const melt = heldAt(node.store, part)?.(node.store, steam, steam).melt ?? 0;
    const whole = DIOXIDE_WEIGHT * (hoarded - (brought?.carbon ?? 0));
    return Math.max(0, whole - gone) * freedOf(rockAt(node.grown), face, pull, melt);
  };
  const past = fluid
    ? null
    : pastOf(grownAs, given, record, detail, opening, store, brought, airing);
  const course: Course = finding
    ? { ...given, steam: (past?.frozen ?? given.done) - given.done }
    : given;
  const clearing = Math.max(course.clear ?? 0, course.done);
  const cooled = lot.beyond ? coolingOf(past?.nodes ?? [], frozenAt(course)) : null;
  const bornFrost = cooled === Number.NEGATIVE_INFINITY ? FROZEN_OVER : null;
  const airy =
    !lot.beyond &&
    (past?.nodes ?? []).some((node) =>
      holdsGas(node.mass, node.radius, node.worst, "carbon dioxide"),
    );
  const lost = Math.min(water, past?.lost ?? 0);
  const left = {
    mass: born - lost,
    radius: lost > WIDTH_LOST * born ? widthOf(share, water - lost) : framing.radius,
  };
  const holding = holdingAt({ ...left, bare, worst }).map(
    (held, index) => held && (lot.beyond || airy || !HEAVY[index]),
  );
  const frozenHeld = Math.min(water, past?.nodes.at(-1)?.held ?? 0);
  const parts = Object.values(lot.blend).reduce((sum, part) => sum + part, 0);
  const fromBlend = GASES.map((kind) => Object.hasOwn(lot.blend, kind));
  const decay =
    rockAt(share) * (lot.decay ?? 1) * decayOf(site.star.age, lot.thorium, lot.potassium);
  const hue = record.shine(site.star.age).hue;
  const partedAt = (grown: number) => {
    const radius = grownWidth(grown);
    return frozenNitrogen(
      (hoarded * CARBON_WEIGHT * lot.nitrogen * grown) / share,
      rockAt(grown),
      4 * Math.PI * Real.pow(radius, 2),
      gravityOf(lot.mass * grown, radius),
      lot.redox,
    );
  };
  const freezing = frozenAt(course);
  return {
    detail,
    born,
    drawn,
    framing,
    gathered: { ...gathered, radius },
    grown,
    holdingAt,
    course,
    makeupAt,
    rockAt,
    widthOf,
    widthHeld,
    record,
    skyThen,
    swingThen,
    swinging,
    sky,
    grownAs,
    clearing,
    hard,
    ionizing,
    wind,
    litAt,
    opening,
    past,
    cooled,
    bornFrost,
    airy,
    holding,
    water,
    frozenHeld,
    parts,
    fromBlend,
    decay,
    hue,
    hoarded,
    partedAt,
    freezing,
    foot,
    mantleAt: (grown) => mantled(grown)?.mantle ?? null,
    melted,
  };
}
