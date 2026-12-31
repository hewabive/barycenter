import {
  DECK_AIR,
  type Deck,
  deckingOf,
  FROZEN_OVER,
  type Frost,
  fallenOf,
  frostedRise,
  type Lifted,
  loneCold,
  MARGIN,
  type Margins,
  NIGHT_APART,
  NO_DECK,
  type Place,
  rimeOnly,
  SEA_SALT,
  type Sky,
  thawedOf,
  turnedMean,
  VAPOR_STILL,
  type Zoned,
  zonedClimate,
} from "./bands.ts";
import {
  audits,
  type Books,
  type Face,
  listeners,
  type Rest,
  type Trap,
  type Turning,
} from "./books.ts";
import {
  adsorbingOf,
  aloftOf,
  alteredOf,
  balancedOf,
  CLOSED_FLOOR,
  carbonateWeatheredOf,
  carriedOf,
  DIOXIDE_WEIGHT,
  drawnBetween,
  drawnThrough,
  EARTH_WASH,
  FALL_FAR,
  type Falling,
  fallenIn,
  fallingBy,
  type Hoard,
  type Hoarding,
  halfwayWash,
  halfwayWeathered,
  laidOf,
  lastingOf,
  meltHolds,
  NO_SALT,
  organicBack,
  organicHeated,
  organicPaceOf,
  organicStaying,
  type Partition,
  returningOf,
  type Sinks,
  saltedOf,
  saturationOf,
  shiftedFlows,
  sinksOf,
  soakedIn,
  storedOf,
  surfaceWithin,
  sweptCarbon,
  type Walk,
  type Wash,
  type Weathered,
  washedOf,
  weatheredOf,
} from "./carbon.ts";
import { frameOf, WIDTH_LOST } from "./frames.ts";
import {
  branchesFrom,
  leapt,
  mixedOf,
  type Passed,
  passedOver,
  phaseOf,
  type Share,
  type Side,
  type Sounding,
  type Start,
  stoodBeside,
  strayed,
} from "./glacials.ts";
import { SUN_IONIZING } from "./glare.ts";
import { BANDS } from "./grid.ts";
import {
  airlessHeat,
  beneathGiving,
  type Flows,
  type Ground,
  litThrough,
  overturnOf,
  platesOf,
  reducingVentedOf,
  riseOf,
  strewnOver,
  UNDER_ICE,
  type Warmth,
  warmthOf,
} from "./heat.ts";
import {
  drawnBeside,
  fleeableOf,
  type Parted,
  partedOf,
  passingOf,
  type Shut,
  sharedOf,
  shutWithin,
  sunkenOf,
} from "./iced.ts";
import { radiusOf, slowedTo, solidOf } from "./interior.ts";
import {
  blowsOf,
  lineageOf,
  livedOf,
  livingOf,
  marineBuriedOf,
  OXYGEN_NOW,
  omegaOf,
  oxideOf,
  type Weathering,
} from "./life.ts";
import { dissolvedOf, EARTH_CHARGE, readOf, settlingOf } from "./limestone.ts";
import { type Lot, lotOf, RING_HEAT } from "./lots.ts";
import { methaneEaten, methaneHeld } from "./methane.ts";
import { nitrogenGiven } from "./nitrogen.ts";
import { type Mixed, UNMIXED } from "./outflow.ts";
import {
  type Cover,
  heldBy,
  laidFerric,
  type Mantle,
  type Melt,
  mantleOf,
  moltenIn,
  OXYGEN_PAIR,
  oxygenShared,
  redoxHeld,
  type Sea,
  waterFrozen,
} from "./oxygen.ts";
import { HYDRATE_HELD, vaporAt } from "./phases.ts";
import {
  ADSORBED_POWER,
  aloftIn,
  BRIGHT_AIR,
  type Brine,
  balanceHeat,
  boilsAt,
  type Climate,
  CRITICAL,
  climateOf,
  columnOf,
  DAMP_LEAST,
  type Dissolved,
  dryMolesOf,
  EARTH_AIR,
  EARTH_MASS,
  EARTH_MELT,
  EARTH_SEA,
  easeOf,
  envelopeOf,
  type Fled,
  type Fleeing,
  fledWithin,
  glowOf,
  gravityOf,
  HEAVY,
  heavyOf,
  heldHeat,
  ICE_DENSE,
  ICY_SHARE,
  icedOver,
  liftingOf,
  lightAt,
  loadOf,
  meltingAt,
  partialOf,
  partialWith,
  READ_MOST,
  recombinedBetween,
  staysAloft,
  steamedGround,
  steamTipping,
  sumOf,
  THICK_AIR,
  type Tipping,
  type Volatiles,
  vaporStands,
  WEIGHT_LIST,
  wantedOf,
  wornBetween,
  yearOf,
} from "./physics.ts";
import {
  agreedWithin,
  type Beside,
  closedIn,
  type Echo,
  headedFrom,
  metBy,
  pooledOver,
  pressedPool,
  reopenedBy,
  type Sought,
  soughtBy,
} from "./pool.ts";
import {
  type Bed,
  coverOf,
  DRY,
  type Poured,
  pouredOf,
  pressOn,
  rockBedOf,
  seaLaid,
} from "./pour.ts";
import type { Random } from "./random.ts";
import * as Real from "./real.ts";
import { type Ends, gainOf, legAt, lentAt, spunAs, starlightAt } from "./record.ts";
import {
  type Breath,
  breathOf,
  EMPTY_LEDGER,
  escapeOf,
  hydrogenOf,
  type Ledger,
  type Lived,
  PYRITE_OXYGEN,
} from "./redox.ts";
import { crossingOf, settledOf, type Tried } from "./settle.ts";
import { type Leaving, type Site, turningAs } from "./sites.ts";
import { bedOf, poleOf, skeletonSeedOf } from "./skeleton.ts";
import {
  bracketedRoot,
  fixedPoint,
  MISSES,
  type Misses,
  missedAt,
  missesAgain,
  missesBoth,
  missesWithheld,
  ringOf,
  type Solver,
  secantPoint,
  shutAlone,
} from "./solve.ts";
import { amid } from "./spans.ts";
import {
  hottest,
  ICE_LOST,
  pasts,
  RING_CLEAR,
  RING_ICY,
  unspent,
  type Warmed,
  warmings,
} from "./stages.ts";
import {
  type Beneath,
  type Crown,
  footOf,
  type Lag,
  limbOf,
  owedBy,
  seaFoot,
  soakedBy,
} from "./steam.ts";
import { sealedUnder } from "./stores.ts";
import { type Seep, type Spell, upperAir } from "./trap.ts";
import {
  SWITCHING,
  stopsOf,
  talliedOf,
  trim,
  trimHeld,
  trimmedBands,
  trimmedInner,
  trimmedLimb,
  trimmedLineage,
  trimmedRain,
  trimmedWinter,
  trimUp,
} from "./trims.ts";
import {
  type Bands,
  type Biota,
  GASES,
  type Grew,
  type Limb,
  type Lit,
  type Living,
  type Molten,
  type Physics,
  type Rain,
  type Setting,
  type Surface,
  type Turns,
  type Vent,
  type Whole,
  type Winter,
} from "./types.ts";
import { FREEZING, saltinessOf, waterVapor } from "./vapor.ts";
import { LYING_HEAT, warmedOf } from "./warmed.ts";
import {
  begunAt,
  EVENT_HALVINGS,
  eventFloor,
  frozenAt,
  grownShare,
  type Lasting,
  type Moment,
  magmaAt,
  type Opening,
  openStoreAt,
  pastOf,
  type Seeping,
  spareOf,
  storeAt,
  type Then,
  type Tipped,
  type WalkMark,
  walkOf,
} from "./water.ts";
import { FUSION, meltingOf, shareAfter } from "./watercaps.ts";
import { longerOf } from "./winters.ts";

interface Airing {
  oxygen: number;
  spare: number;
  methane: number;
  face: number;
  pull: number;
  staying: number;
  lived: Lived | null;
}

interface Over {
  climate: Pick<Climate, "air" | "gases" | "heat">;
  stands: number;
}

interface Burying {
  buried: number;
  methane: number;
}

type WaterEvent = "kept" | "melt" | "loss" | "freeze" | "thaw" | "leaving";

interface Drove {
  time: number;
  degassed: number;
  held: number;
  flows: Flows;
  power: number;
  mantle: number;
  piped: number;
  beneath: Beneath | null;
  plates: boolean;
}

type Blend = (start: number, end: number, before: number | undefined) => number;

function beneathBetween(
  from: Beneath,
  to: Beneath,
  older: Beneath | null,
  nearer: Beneath | null,
  blend: Blend,
): Beneath {
  const at = (of: (one: Beneath) => number) =>
    blend(of(from), of(to), older === null ? undefined : of(older));
  const { crown: lower } = from;
  const { crown: upper } = to;
  const crown: Crown | undefined =
    lower === undefined || upper === undefined
      ? nearer?.crown
      : {
          heat: blend(lower.heat, upper.heat, older?.crown?.heat),
          leads: blend(lower.leads, upper.leads, older?.crown?.leads),
        };
  const least = nearer?.least;
  const crust = nearer?.crust;
  const under =
    from.under === undefined || to.under === undefined
      ? nearer?.under
      : blend(from.under, to.under, older?.under);
  return {
    rock: at(({ rock }) => rock),
    ...(under === undefined ? {} : { under }),
    own: at(({ own }) => own),
    still: at(({ still }) => still),
    stir: at(({ stir }) => stir),
    lid: at(({ lid }) => lid),
    ...(crown === undefined ? {} : { crown }),
    ...(crust === undefined ? {} : { crust }),
    ...(least === undefined ? {} : { least }),
  };
}

export function droveBetween(older: Drove | null, from: Drove, to: Drove, time: number): Drove {
  const span = to.time - from.time;
  const past = time - from.time;
  const earlier = older !== null && from.time > older.time ? older : null;
  const blend: Blend = (start, end, before) => {
    const rate = (end - start) / span;
    const straight = start + rate * past;
    if (earlier === null || before === undefined) {
      return straight;
    }
    const slope = (start - before) / (from.time - earlier.time);
    const bend = (rate - slope) / (to.time - earlier.time);
    const most = Math.abs(rate) / span;
    return straight + Math.max(-most, Math.min(most, bend)) * past * (past - span);
  };
  const at = (of: (one: Drove) => number) =>
    blend(of(from), of(to), earlier === null ? undefined : of(earlier));
  const mantle = at(({ mantle }) => mantle);
  const heatBetween = (): Pick<Drove, "power" | "piped" | "beneath"> => {
    if (from.plates !== to.plates) {
      const { power, piped, beneath } = to;
      return { power, piped, beneath: beneath === null ? null : { ...beneath, rock: mantle } };
    }
    const alike = earlier?.plates === from.plates ? earlier : null;
    const under = (of: (one: Drove) => number) =>
      blend(of(from), of(to), alike === null ? undefined : of(alike));
    const nearer = past < to.time - time ? from : to;
    return {
      power: under(({ power }) => power),
      piped: under(({ piped }) => piped),
      beneath:
        from.beneath === null || to.beneath === null
          ? nearer.beneath
          : beneathBetween(from.beneath, to.beneath, alike?.beneath ?? null, nearer.beneath, blend),
    };
  };
  return {
    time,
    degassed: at(({ degassed }) => degassed),
    held: at(({ held }) => held),
    mantle,
    ...heatBetween(),
    plates: to.plates,
    flows: {
      swept: at(({ flows }) => flows.swept),
      renewed: at(({ flows }) => flows.renewed),
      buried: at(({ flows }) => flows.buried),
      sunk: at(({ flows }) => flows.sunk),
      melted: at(({ flows }) => flows.melted),
      drawn: at(({ flows }) => flows.drawn),
      vented: at(({ flows }) => flows.vented),
      crust: at(({ flows }) => flows.crust),
      metamorphosed: at(({ flows }) => flows.metamorphosed),
      serpentinized: at(({ flows }) => flows.serpentinized),
    },
  };
}

const droveOf = (time: number, drive: Driving): Drove => ({
  time,
  degassed: drive.degassed,
  held: drive.held,
  flows: drive.flows,
  power: drive.power,
  mantle: drive.mantle,
  piped: drive.ground.piped,
  beneath: drive.beneath,
  plates: drive.ground.plates,
});

function sameDrive(one: Drive, other: Drive): boolean {
  return (
    one.degassed === other.degassed &&
    one.flows === other.flows &&
    one.rise === other.rise &&
    one.power === other.power &&
    one.beneath === other.beneath &&
    one.ground.plates === other.ground.plates &&
    one.ground.piped === other.ground.piped
  );
}

interface Lying {
  laid: boolean;
  through: boolean;
  left: number;
  bare: number | null;
  by: WaterEvent;
}

const ROUNDED_UP = 1 + 2 * Number.EPSILON;
const leastLeft = ({ mass, water }: Place): number =>
  water > 0 ? ((DAMP_LEAST * mass) / water) * ROUNDED_UP : 1;

const UNLAID = { laid: false, through: false, left: 0, bare: null };
const LAID_SEA = { laid: true, through: false, left: 1, bare: null };
const FROZEN_THROUGH = { laid: true, through: true, left: 1, bare: null };
const LEFT_AGREE = 1e-3;
const CAP_WIDENS = 0.8;
const NOT_BURYING: Burying = { buried: 0, methane: 0 };
const NO_METHANE = { freed: 0, taking: 0 };

const HELIUM_SHARE = 0.14;
const RESIDUE = 1e-12;
const LAGGING = 0.01;
const MELT_PARTS = 16;
const uncrowned = ({ crown: _, crust: __, ...beneath }: Beneath): Beneath => beneath;
const THAWING = 0.25;
const LAID_HOLDS = 1e-3;
const LAYINGS_MOST = 4;
const FALL_SOON = 0.75;
const SEALING_LOSES = 0.1;
const OUTRUN = 0.1;
const SEALING_ROUNDS = 3;
const OPEN_HELD = 8;
const BOILS_HELD = 16;
const WARM_HELD = 32;
const ROUNDS_MOST = 12;
const SLIDE_MOST = 40;
const EDGE_ROUNDS = 24;
const SETTLE_ROUNDS = 8;
const HOLDS_NEAR = 2;
const EDGE_CLOSES = 0.005;
const EDGE_STRIDE = 0.02;
const CARBON_LEAST = 1e-12;

const SETTING = [
  "open",
  "wet",
  "flooded",
  "cold",
  "low",
  "air",
  "gases",
  "ultraviolet",
  "serpentine",
  "acidity",
  "heat",
  "through",
] as const satisfies (keyof Setting)[];

const shedAlike = (one: number, other: number): boolean =>
  Math.max(one, other) <= WASH_LEAST || Math.abs(one - other) <= WASH_AGREE * Math.max(one, other);

function settingOf(surface: Surface): Setting {
  const held = SETTING.filter((key) => surface[key] !== undefined);
  return Object.fromEntries(held.map((key) => [key, surface[key]])) as unknown as Setting;
}

const COLDER = 0.98;
const WIDTH_READS = 1;
const WASH_AGREE = 1e-3;
const WASH_LEAST = 1e-6 * EARTH_WASH;
const UNPLATED: Ground = { plates: false, piped: 0 };
const UNWASHED: Wash = {
  land: new Array<number>(BANDS).fill(1),
  runoff: [],
  bare: [],
  heat: 0,
  gain: 0,
};
const COLD_AGREE = 1e-3;
const REDOX_AGREE = 1e-3;
const REDOX_ROUNDS = 40;
const SEA_AGREE = 1;
const PARTED_AGREE = 1e-4;
const LOST_AGREE = 1e-3;
const NIGHT_EDGE = 1e-3;
const NIGHT_ROUNDS = 12;
const NIGHT_AGREE = 0.03;
const NIGHT_LEAST = 1e-9;
const NIGHT_HALVINGS = 20;
const DECK_NEAR = 0.01;
const DECK_ROUNDS = 12;

interface Night {
  cold?: number | undefined;
  wet?: number | null | undefined;
}

interface Nights {
  edge: number;
  under: Night;
  over: Night;
}

interface Escaping {
  within: (dissolved: Dissolved | null, least?: number) => Fled;
  asked: () => number;
}

interface Pin {
  carbon: number;
  turning: boolean;
  frozen?: boolean;
  passed?: Passing;
}

interface Passing {
  ledger: Ledger | undefined;
  fled: number[];
}
const BALANCE_CLIMATE = 1e-5;
const DIOXIDE = GASES.indexOf("carbon dioxide");
const STEAM = GASES.indexOf("water");
const OXYGEN = GASES.indexOf("oxygen");
const HYDROGEN = GASES.indexOf("hydrogen");
const METHANE = GASES.indexOf("methane");
const NITROGEN = GASES.indexOf("nitrogen");
const HELIUM = GASES.indexOf("helium");
const GAS_COUNT = GASES.length;
const STAYING = GASES.map(() => 0);
const STILL: Fled = { gone: STAYING, fallen: 1 };
const HEAVY_WEIGHTS = WEIGHT_LIST.filter((_, index) => HEAVY[index]);
const HEAVY_OXYGEN = GASES.filter((_, index) => HEAVY[index]).indexOf("oxygen");
const HEAVY_METHANE = GASES.filter((_, index) => HEAVY[index]).indexOf("methane");
export const EARTH_DEGASSED = 0.19;

function nitrogenIn(last: Surface | undefined): number {
  return last === undefined ? 0 : last.air * (last.gases?.[NITROGEN] ?? 0);
}

type Remaining = (given: number) => number;

const WHOLE: Remaining = (given) => given;

function nitrogenWithin(stock: number[], left: Remaining): number[] {
  return stock.map((amount, index) => (index === NITROGEN ? left(amount) : amount));
}

function layingHolds(found: Weathered, laid: Weathered): boolean {
  const holds = (was: number, now: number) => Math.abs(now - was) <= LAID_HOLDS * Math.abs(was);
  return holds(found.land, laid.land) && holds(found.sea, laid.sea);
}

function cagedIn(bands: Bands): number {
  return bands.stores.find(({ phase }) => phase === "clathrate")?.column ?? 0;
}

function calmBands(heat: number): Bands {
  return {
    open: 0,
    wet: 0,
    flooded: 0,
    ice: 0,
    cold: heat,
    warm: heat,
    low: heat,
    high: heat,
    edges: [],
    snow: [],
    bare: [],
    salt: 0,
    facing: false,
    stores: [],
  };
}

function steamIn({ gases, air }: Pick<Climate, "gases" | "air">): number {
  return (gases[STEAM] ?? 0) * air;
}

function besideOf({ air, gases }: Pick<Climate, "air" | "gases">): Beside {
  let weight = 0;
  let lean = 0;
  gases.forEach((share, index) => {
    if (index !== DIOXIDE) {
      weight += share * air;
      lean += (share * air * WEIGHT_LIST[DIOXIDE]) / WEIGHT_LIST[index];
    }
  });
  return { weight, lean };
}

function washOf(zoned: Zoned): Wash {
  const { rain, frost } = zoned;
  return {
    land: rain?.land ?? new Array<number>(BANDS).fill(1 - zoned.bands.flooded),
    runoff: rain?.runoff ?? new Array<number>(BANDS).fill(0),
    bare: frost.snow.map((snow) => Math.max(0, 1 - snow)),
    heat: zoned.climate.heat,
    gain: rain?.gain ?? 0,
  };
}

interface Reading {
  given: Volatiles;
  place: Place;
  frost: Frost;
}

interface At {
  time: number;
  node: Then | undefined;
  part: number;
  mass: number;
  open: number;
  steaming: number;
  gas: number;
  holding: boolean[];
  glow: number;
  light: number;
  distance: number;
  host: number;
  lent: number;
  fall: number;
  hue: number;
  boil: number | undefined;
  steady: boolean;
  frozen: boolean;
  risen: number;
  salt: number;
  sky: Sky;
  ends: Ends | null;
  rained: boolean;
  poured: boolean;
  biota: Biota | null;
}

interface Drive {
  degassed: number;
  flows: Flows | null;
  rise: number;
  power: number;
  beneath: Beneath | null;
  ground: Ground;
}

type Flowing = Drive & { flows: Flows };
type Driving = Flowing & { mantle: number; held: number };

interface Makeup {
  mass: number;
  iron: number;
  rock: number;
  ice: number;
  gas: number;
  held: number;
}

interface Kept extends Makeup {
  radius: number;
  climate: Climate;
  bands: Bands | null;
  winter: Winter | undefined;
  rain: Rain | undefined;
  limb: Limb | null;
  giving: number;
  weathered: Weathered | null;
  steady: boolean;
  laid: boolean;
  through: boolean;
  breath: Breath | null;
  surface: Surface | null;
}

function atEnd(
  { given, place }: Pick<Reading, "given" | "place">,
  stretch: number,
  frost: Frost | null,
): Zoned {
  const gain = gainOf(place.sky.stretch, stretch);
  return zonedClimate(
    {
      ...given,
      glow: given.glow + (gain - 1) * 4 * Math.PI * Real.pow(given.distance, 2) * place.host,
      leaving: false,
    },
    { ...place, host: place.host * gain, sky: { ...place.sky, stretch } },
    frost,
  );
}

function litBy(
  { given, place }: Pick<Reading, "given" | "place">,
  gain: number,
  frost: Frost | null,
): Zoned {
  const { host, lent, fall } = place;
  const shone = { host: gain * host, lent: gain * lent, fall: gain * fall };
  const closed = {
    ...given,
    glow: gain * given.glow,
    boil: Number.POSITIVE_INFINITY,
    leaving: false,
  };
  return zonedClimate(closed, { ...place, ...shone }, frost);
}

interface Swung {
  bands: Bands;
  winter: Winter;
  frost: Frost;
  margins: Pick<Margins, "open">;
}

function stocksOf({ mantle, crust, store, surface, fled, organic, methane }: Hoard) {
  return { mantle, crust, store, surface, fled, organic, methane };
}

function decidedBy(found: boolean, by: number, was: boolean | undefined): boolean {
  return was !== undefined && Math.abs(by) < MARGIN ? was : found;
}

function swungBands(reading: Reading, now: Bands, { least, most }: Ends): Swung {
  const high = atEnd(reading, most, reading.frost);
  const low = atEnd(reading, least, high.frost);
  const [strong, weak] = [high.bands, low.bands];
  const melted = strong.ice <= weak.ice;
  const either = (one: number[], other: number[]) =>
    one.length === 0
      ? other
      : other.length === 0
        ? one
        : one.map((share, at) => Math.max(share, other[at]));
  return {
    bands: {
      open: Math.min(weak.open, strong.open),
      wet: Math.max(weak.wet, strong.wet),
      flooded: melted ? strong.flooded : weak.flooded,
      ice: Math.min(weak.ice, strong.ice),
      cold: Math.min(weak.cold, strong.cold, now.cold),
      warm: Math.max(weak.warm, strong.warm, now.warm),
      low: Math.min(weak.low, strong.low, now.low),
      high: Math.max(weak.high, strong.high, now.high),
      edges: melted ? strong.edges : weak.edges,
      snow: melted ? strong.snow : weak.snow,
      bare: melted ? strong.bare : weak.bare,
      salt: weak.salt,
      facing: weak.facing,
      stores: weak.stores,
    },
    winter: {
      sea: either(low.winter.sea, high.winter.sea),
      land: either(low.winter.land, high.winter.land),
      lands: melted ? high.winter.lands : low.winter.lands,
      ...longerOf(low.winter, high.winter),
    },
    frost: low.frost,
    margins: { open: Math.min(low.margins.open, high.margins.open) },
  };
}

export function shaped(...given: Parameters<typeof shapedIn>): Physics {
  const { made, misses } = missesWithheld(() => shapedIn(...given));
  const [, { brought }] = given;
  made[MISSES] = brought === undefined ? misses : missesBoth(brought.misses, misses);
  return made;
}

function shapedIn(
  lot: Lot,
  site: Site,
  share = 1,
  fed = 0,
  living: Living | null = null,
  followed = true,
  leaving: ((left: Leaving) => void) | null = null,
): Physics {
  const { brought } = site;
  const begun = brought === undefined ? 0 : (site.course?.done ?? 0);
  const earlier = (brought?.before ?? []).flatMap(({ past }) => past);
  const frame = frameOf(
    lot,
    site,
    share,
    fed,
    (then, bare) => shaped(lot, then, bare, 0, null, followed).lost,
  );
  const { detail, born, drawn, framing, grown, holdingAt, course, makeupAt, record } = frame;
  const { gathered, rockAt, widthOf, widthHeld } = frame;
  const icedAt = (frozen: boolean, time: number) => ({
    frozen,
    risen: (frozen ? course.risen?.(time) : undefined) ?? 1,
  });
  const { light, glow, bare, worst, inner, fluid } = framing;
  const { skyThen, swingThen, swinging, sky, grownAs, clearing, hard, wind, litAt } = frame;
  const core = framing.iron > 0 ? framing.iron / (framing.iron + framing.rock) : 0;
  const ionized = (time: number) => frame.ionizing(time) / SUN_IONIZING;
  const { opening, past, cooled, bornFrost, airy, holding, water, frozenHeld } = frame;
  const { parts, fromBlend, decay, hue, hoarded, partedAt, freezing, melted } = frame;
  const grownAt = (time: number): Grew | null => {
    const handed = brought === undefined && time <= course.done ? course.warmed?.(time) : undefined;
    if (handed === undefined) {
      return null;
    }
    const { rock, iron, loose, flow, open } = handed;
    const cooled = course.melts === true ? open : null;
    return {
      time: trim(time),
      open: cooled !== null,
      rock: trim(cooled?.rock ?? rock),
      iron: trim(cooled?.iron ?? iron),
      loose: trim(loose),
      flow: trim(Math.max(0, flow)),
    };
  };
  let burying = NOT_BURYING;
  const stockOf = (
    trap: Trap,
    column: number,
    ice: number,
    gas: number,
    outgassed: number,
    dioxide: number | null,
    nitrogen: number,
    held = holding,
    taken: number[] | null = null,
    leaving: number[] | null = null,
    airing: Airing | null = null,
    biota: Biota | null = null,
  ) => {
    const stock: number[] = [];
    for (let index = 0; index < GAS_COUNT; index++) {
      const kind = GASES[index];
      let amount = fromBlend[index] ? (outgassed * (lot.blend[kind] as number)) / parts : undefined;
      amount = index === OXYGEN && airing !== null ? airing.oxygen : amount;
      amount = index === DIOXIDE && dioxide !== null ? dioxide : amount;
      amount = index === NITROGEN && nitrogen > 0 ? nitrogen : amount;
      amount = index === STEAM ? column * ice : amount;
      amount = index === HYDROGEN ? column * gas * (1 - HELIUM_SHARE) : amount;
      amount = index === HELIUM ? column * gas * HELIUM_SHARE : amount;
      stock.push(index === STEAM || held[index] ? (amount ?? 0) : 0);
    }
    const kept = stock.map((amount, index) =>
      HEAVY[index] && !(index === DIOXIDE && dioxide !== null)
        ? Math.max(0, amount - (taken?.[index] ?? 0)) * (1 - (leaving?.[index] ?? 0))
        : amount,
    );
    const aloftOf = () =>
      (trap.cold === undefined ? kept : aloftIn(kept, trap.cold, trap.wet)).filter(
        (_, index) => HEAVY[index],
      );
    let left = airing?.spare ?? 0;
    const flux = (biota?.methane ?? 0) + (airing?.methane ?? 0);
    const eating = biota?.eating === true;
    const lived = airing?.lived ?? null;
    if (airing !== null && lived !== null) {
      const aloft = aloftOf();
      const { moles, escaping } = escapeOf(airing.face, airing.pull, aloft, HEAVY_WEIGHTS);
      const oxygen = moles > 0 ? aloft[HEAVY_OXYGEN] / WEIGHT_LIST[OXYGEN] / moles : 0;
      const methane = held[METHANE]
        ? methaneHeld(lived.flux + flux, airing.face, escaping, oxygen, lived.again)
        : null;
      burying = {
        buried: lived.buried,
        methane: (methane?.share ?? 0) * moles,
      };
      kept[METHANE] += (methane?.share ?? 0) * moles * WEIGHT_LIST[METHANE];
      left = 0;
    } else if (airing !== null && (flux > 0 || (eating && left > 0)) && held[METHANE]) {
      const aloft = aloftOf();
      const { moles, escaping } = escapeOf(airing.face, airing.pull, aloft, HEAVY_WEIGHTS);
      const oxygen = moles > 0 ? aloft[HEAVY_OXYGEN] / WEIGHT_LIST[OXYGEN] / moles : 0;
      const eaten = eating
        ? methaneEaten(flux, left, airing.face, escaping, oxygen, airing.staying)
        : null;
      const methane = eaten ?? methaneHeld(flux, airing.face, escaping, oxygen);
      if (eaten !== null) {
        burying = { buried: eaten.buried / 2, methane: eaten.share * moles };
      }
      kept[METHANE] += methane.share * moles * WEIGHT_LIST[METHANE];
      left = eating ? 0 : left + methane.freed;
    }
    if (airing !== null && left > 0) {
      kept[HYDROGEN] += hydrogenOf(left, airing.face, airing.pull, aloftOf(), HEAVY_WEIGHTS);
    }
    return kept;
  };
  const blows = blowsOf(course, null, brought?.before);
  const life = living ?? livingOf(lot, blows);
  const biotaAt = (time: number): Biota | null =>
    life(time, earlier.length === 0 ? books.surfaces : [...earlier, ...books.surfaces]);
  const buryingFor = (biota: Biota | null, volatilesOf: (dioxide: number) => Volatiles) =>
    biota?.eating === true
      ? (dioxide: number): Burying => {
          burying = NOT_BURYING;
          volatilesOf(dioxide);
          return burying;
        }
      : null;
  const standingOn = (mass: number, radius: number) => ({
    mass,
    radius,
    press: columnOf(mass, radius) / mass,
  });
  const books: Books = {
    hoard: {
      time: begun,
      gathered: brought?.carbon ?? 0,
      mantle: 0,
      crust: 0,
      store: 0,
      surface: 0,
      under: 0,
      fled: brought?.carbon ?? 0,
      organic: 0,
      methane: 0,
      flows: {
        swept: 0,
        renewed: 0,
        buried: 0,
        sunk: 0,
        melted: 0,
        drawn: 0,
        vented: 0,
        crust: 0,
        metamorphosed: 0,
        serpentinized: 0,
      },
    },
    ledger: brought?.ledger ?? EMPTY_LEDGER,
    fled: brought === undefined ? GASES.map(() => 0) : [...brought.fled],
    escaped: 0,
    surfaces: [],
    laidAt: 0,
    laidHeat: 0,
    laidSteam: 0,
    laidDeep: 0,
    face: null,
    turning: null,
    resting: null,
    stood: standingOn(born, framing.radius),
    reading: null,
    degassing: EARTH_DEGASSED,
    sinkAhead: () => 0,
    mantle: undefined,
    trap: {
      frost: bornFrost,
      cold: undefined,
      wet: undefined,
      shift: 0,
      sunk: 0,
      coldAt: 0,
      washing: null,
      sinking: null,
      laid: undefined,
      through: false,
      left: 0,
      bare: null,
    },
  };
  const lastLaid = (): Surface | undefined =>
    books.face?.surface ?? books.surfaces[books.surfaces.length - 1];
  const trapNow = (): Trap => books.face?.trap ?? books.trap;
  const facing = <T>(face: Face | null, make: () => T): T => {
    const before = books.face;
    books.face = face ?? before;
    try {
      return make();
    } finally {
      books.face = before;
    }
  };
  const bedSeed = skeletonSeedOf(lot.vigor);
  let bedNow: Bed | null = null;
  let searched: "found" | "lost" | null = null;
  const bedAt = (mass: number, radius: number, time: number, ground: Ground, facing: boolean) =>
    bedOf(mass, radius, ground.plates, ground.piped, bedSeed, time, poleOf(facing));
  const widthUnder = ({ grown, water }: Pick<Then, "grown" | "water">, aloft: number) =>
    widthHeld(grown, Math.max(0, water - aloft));
  const coverOver = (mass: number, radius: number, steam: number | null): Cover => {
    const before = lastLaid();
    const press = columnOf(mass, radius) / mass;
    let moles = 0;
    let weight = 0;
    for (let index = 0; index < GAS_COUNT; index++) {
      const laid = ((before?.gases?.[index] ?? 0) * (before?.air ?? 0)) / books.stood.press;
      const kilograms = index === STEAM && steam !== null ? steam : laid;
      if (index !== OXYGEN) {
        moles += kilograms / WEIGHT_LIST[index];
        weight += kilograms;
      }
    }
    return { moles: 1000 * moles, weight, press };
  };
  const lagOver = (node: Then | undefined, radius: number, open: number): Lag | undefined => {
    const { arose, time, limit } = node ?? { arose: null, time: 0, limit: 0 };
    if (node === undefined || arose === null || time <= freezing) {
      return undefined;
    }
    const mass = open / (4 * Math.PI * Real.pow(radius, 2));
    const steam = mass * gravityOf(node.mass, radius);
    const before = lastLaid();
    if (before === undefined) {
      return arose > freezing
        ? { ground: footOf(steam, LYING_HEAT), span: time - arose, limit, mass }
        : undefined;
    }
    const { laidAt: since, laidHeat: heat, laidSteam } = books;
    const ground =
      before.sea === true
        ? seaFoot(steam, Math.max(books.laidDeep, LYING_HEAT))
        : arose <= since
          ? footOf(steam, heat, laidSteam)
          : before.water > 0
            ? footOf(steam, Math.max(heat, LYING_HEAT), laidSteam)
            : heat;
    return {
      ground,
      span: time - Math.max(since, arose),
      limit,
      mass,
    };
  };
  const lastingOver: Lasting = (lacked, mass, radius) => {
    const before = lastLaid();
    const steam = (before?.gases?.[STEAM] ?? 0) * (before?.air ?? 0);
    const given = (lacked * (1 - BRIGHT_AIR)) / 4;
    return steam > 0 && given < owedBy(steam, before?.heat ?? 0, gravityOf(mass, radius));
  };
  const partAt = (time: number) => (time <= course.done ? grownShare(course, time) : 1);
  const storeOf = (time: number): number =>
    openStoreAt(course, time) ?? (past === null ? 0 : storeAt(past.nodes, time));
  const heldOver = (time: number, beneath: Beneath): Beneath => {
    if (!magmaAt(course, time)) {
      return beneath;
    }
    const grown = partAt(time);
    const under = (store: number, press: number, wet: number) =>
      Math.max(meltingAt(press, wet), frame.foot(store, press, wet, grown));
    return { ...beneath, least: { store: storeOf(time), under } };
  };
  const meltUnder = (node: Then, beneath: Beneath, radius: number, open: number): Melt | null => {
    const ferric = laidFerric(lot.redox);
    const before = lastLaid();
    const dry = node.light < node.boil;
    const { heat: lit, air, gases } = before ?? { heat: 0, air: 0, gases: [] };
    const vapor = partialOf({ gases, air }, STEAM);
    const melts = node.molten || (dry && lit > trimUp(meltingAt(air, vapor)));
    const mantle = grownAt(node.time) === null ? mantleHere : () => frame.mantleAt(node.grown);
    const inside = melts ? mantle() : null;
    if (inside === null) {
      return null;
    }
    const steam = (columnOf(node.mass, radius) * open) / node.mass;
    const still = node.molten ? 0 : lit;
    const tipping = dry ? null : tippingAt({ ...node, radius });
    const ground =
      tipping === null
        ? still
        : steamedGround(node.light, tipping, steam, beneath, lagOver(node, radius, open));
    const { press, wet } = tipping === null ? { press: air, wet: vapor } : loadOf(steam, tipping);
    const heat = Math.max(ground, meltingAt(press, wet));
    const stored = heldBy(inside);
    const storedAt = (time: number) => (past === null ? 0 : stored(storeOf(time), press, wet).melt);
    const from = Math.max(books.hoard.time, course.done);
    const parts = node.molten && node.time > from ? MELT_PARTS : 0;
    const moments = Array.from({ length: parts }, (_, at) => (at + 0.5) / parts);
    const through = moments.reduce(
      (sum, share) => sum + storedAt(amid(from, node.time, share)) / parts,
      0,
    );
    const opened = moltenIn(inside, beneath.rock, heat, press, wet);
    return {
      heat,
      mass: Math.min(rockAt(node.grown), Math.max(storedAt(node.time), opened)),
      through,
      ferric,
    };
  };
  const seaHeld = (mass: number, radius: number, open: number): Sea | null => {
    const before = lastLaid();
    if (before === undefined || !(before.open > 0)) {
      return null;
    }
    const under = Math.max(0, waterFrozen(before.heat) - before.air);
    const room =
      (before.flooded * 4 * Math.PI * Real.pow(radius, 2) * under) / gravityOf(mass, radius);
    return { heat: before.heat, mass: Math.min(open, room) };
  };
  const steamOver = (node: Then, open: number): number | null =>
    node.light >= node.boil ? open : null;
  const redoxIn = ({ magma, rock, mantle }: Ledger): number =>
    redoxHeld(lot.redox, mantle, magma + rock);
  const heldSea = (trap: Trap, steaming: boolean, poured = false): boolean | undefined => {
    return books.surfaces.length === 0
      ? undefined
      : !steaming && (trap.laid === true || poured || rained());
  };
  const rained = (): boolean => {
    const before = lastLaid();
    return (
      before !== undefined &&
      before.heat >= FREEZING &&
      partialOf({ gases: before.gases ?? [], air: before.air }, STEAM) >= waterVapor(FREEZING)
    );
  };
  const openBefore = (): boolean => lastLaid()?.sea === true || rained();
  const seaNow = ({ laid }: Trap): boolean => laid === true;
  const openHeld = ({ bands, margins }: Swung): boolean =>
    decidedBy(bands.open > 0, margins.open, lastLaid()?.sea);
  const laidGiven = ({
    laid,
    through,
    left,
  }: Trap): Pick<Volatiles, "laid" | "leaving" | "left"> =>
    laid === undefined
      ? {}
      : { laid, leaving: !laid || through, ...(laid && through && left < 1 ? { left } : {}) };
  const basined = ({ laid, through, left }: Trap): number => (laid === true && through ? left : 1);
  const sharedAfter = (
    { zoned: { moving }, place }: { zoned: Zoned; place: Place },
    from: number,
    span: number,
  ): number => {
    if (moving === null) {
      return from;
    }
    const { mass, radius, water, bed, rise, flow = 0 } = place;
    const { pace, cover, held, thaw } = moving;
    const face = 4 * Math.PI * Real.pow(radius, 2);
    const least = leastLeft(place);
    const gainOf = (left: number): number => {
      const gone = (1 - left) * water;
      const under = Math.min(1, cover * Real.pow(gone / held, CAP_WIDENS));
      const thick = under > 0 ? gone / (under * face * ICE_DENSE) : 0;
      const back = (under * flow * meltingOf(thick * thaw, 1).spent) / FUSION;
      const lying = Math.max(left, least) * water;
      return ((back - pace * coverOf(lying, mass, radius, bed, rise)) * face) / water;
    };
    return shareAfter(from, span, gainOf);
  };
  const layWater = <Read extends { trap: Trap }>(
    first: Read,
    past: Trap,
    zonedIn: (read: Read) => Zoned,
    laidIn: (read: Read) => Weathered | null,
    again: (found: Weathered | null, trap: Trap) => Read,
    leftAfter: (read: Read, from: number) => number,
    least: number,
  ): Read => {
    const start = first.trap;
    let last: Tried<Lying, Read> | null = null;
    const solve = (lying: Lying): Read => {
      if (last?.state !== lying) {
        const { laid, through, left, bare } = lying;
        const trap = { ...start, laid, through, left, bare };
        last = { state: lying, read: again(null, trap) };
      }
      return last.read;
    };
    const unread = start.laid === undefined;
    const wasThrough = past.laid === undefined ? undefined : past.laid && past.through;
    const meltsNow = (zoned: Zoned) => decidedBy(zoned.melts, zoned.margins.melt, past.laid);
    const throughNow = (zoned: Zoned) =>
      decidedBy(zoned.through, zoned.margins.through, wasThrough);
    const laidFirst = unread && zonedIn(first).laid;
    const begun: Lying = { ...(laidFirst || start.laid === true ? LAID_SEA : UNLAID), by: "kept" };
    const taken = !unread && begun.laid !== (past.laid === true);
    const lying = {
      ...begun,
      through: begun.laid && start.through,
      left:
        taken || begun.laid !== (start.laid === true) || (begun.laid && !start.through)
          ? begun.left
          : start.left,
    };
    const leftWith = (left: number, from: number): Lying =>
      left < least
        ? { ...UNLAID, left, bare: from < least ? null : 1, by: "leaving" }
        : { ...FROZEN_THROUGH, left, bare: left < from ? 1 - left / from : null, by: "leaving" };
    const stays = ({ laid }: Lying, read: Read): boolean =>
      laid ? throughNow(zonedIn(read)) : !meltsNow(zonedIn(read));
    const leavingFrom = (state: Lying, read: Read, from: number): Lying | null => {
      const next = leftAfter(read, from);
      if (state.laid ? Math.abs(next - state.left) <= LEFT_AGREE : next < least) {
        return null;
      }
      const falls = next < state.left;
      let opens = true;
      const missedAt = (left: number): number => {
        const tried = leftWith(left, from);
        const found = solve(tried);
        if (!stays(tried, found)) {
          opens &&= !tried.laid || zonedIn(found).bands.open > 0;
          return 1;
        }
        return leftAfter(found, from) - tried.left;
      };
      const known = missedAt(next);
      if (falls && known > 0 && next < state.left - LEFT_AGREE) {
        const barely = leftWith(state.left - LEFT_AGREE, from);
        const found = solve(barely);
        if (barely.laid && !stays(barely, found) && !(zonedIn(found).bands.open > 0)) {
          return null;
        }
      }
      const { value, over } = bracketedRoot(
        missedAt,
        falls ? 0 : state.left,
        falls ? state.left : 1,
        LEFT_AGREE,
        "leaving",
        { start: next, known, step: (at, missed) => at + missed },
      );
      const settled = leftWith(value, from);
      if (stays(settled, solve(settled))) {
        return settled;
      }
      if (opens && falls) {
        const bare = leftWith(0, from);
        const found = solve(bare);
        if (stays(bare, found) && leftAfter(found, from) < least) {
          return bare;
        }
      }
      if (opens) {
        const thawed: Lying = {
          ...LAID_SEA,
          bare: from < least ? 0 : Math.max(0, 1 - over / from),
          by: "leaving",
        };
        if (!throughNow(zonedIn(solve(thawed)))) {
          return thawed;
        }
      }
      return falls && over < state.left ? leftWith(over, from) : null;
    };
    const settled = settledOf<Lying, Read>(
      { state: lying, read: laidFirst ? solve(lying) : first },
      {
        toward: ({ state, read }) => {
          const zoned = zonedIn(read);
          if (!state.laid) {
            return unread || taken
              ? null
              : meltsNow(zoned)
                ? { ...LAID_SEA, by: "melt" }
                : leavingFrom(state, read, state.left);
          }
          if (!(zoned.bands.flooded > 0)) {
            return { ...UNLAID, by: "loss" };
          }
          if (taken) {
            return null;
          }
          if (!state.through) {
            if (!throughNow(zoned)) {
              return null;
            }
            const frozen: Lying = { ...FROZEN_THROUGH, by: "freeze" };
            const through = solve(frozen);
            return zonedIn(through).bands.flooded > 0 && throughNow(zonedIn(through))
              ? (leavingFrom(frozen, through, 1) ?? frozen)
              : frozen;
          }
          if (!throughNow(zoned)) {
            return { ...LAID_SEA, by: "thaw" };
          }
          return leavingFrom(state, read, state.left);
        },
        solve,
        holds: ({ state, read }) => {
          const zoned = zonedIn(read);
          const flooded = zoned.bands.flooded > 0;
          return state.by === "loss" || state.by === "leaving"
            ? true
            : state.by === "melt"
              ? flooded
              : state.by === "freeze"
                ? flooded && throughNow(zoned)
                : flooded && !throughNow(zoned);
        },
      },
    );
    const { laid, through, bare } = settled.state;
    const left =
      laid || taken || unread || settled.state.by !== "kept"
        ? settled.state.left
        : Math.min(least, leftAfter(settled.read, settled.state.left));
    interface Laying {
      read: Read;
      trap: Trap;
      found: Weathered | null;
    }
    const layingOf = ({ read, trap }: Laying): Laying => {
      const found = laidIn(read);
      const next = again(found, trap);
      return { read: next, trap: next.trap, found };
    };
    const { read, trap } = fixedPoint<Laying>(
      {
        read: settled.read,
        trap: { ...settled.read.trap, laid, through, left, bare },
        found: null,
      },
      layingOf,
      ({ read, found }) => {
        const laid = laidIn(read);
        return laid === null || (found !== null && layingHolds(found, laid));
      },
      LAYINGS_MOST,
      "laying",
    ).value;
    return { ...read, trap };
  };
  const laidOver = (
    trap: Trap,
    liquid: number,
    mass: number,
    radius: number,
    bed: Bed,
    rise: number,
  ): Poured => {
    return seaNow(trap) ? pouredOf(basined(trap) * liquid, mass, radius, bed, rise) : DRY;
  };
  const breathAt = (
    trap: Trap,
    time: number,
    node: Pick<Then, "freed" | "grown">,
    flows: Flows,
    mass: number,
    radius: number,
    open: number,
    rise: number,
    bed: Bed,
    oxygen = 0,
    melt: Melt | null = null,
    steam: number | null = null,
    burning: ((oxygen: number) => number) | null = null,
    oxygenic:
      | ((
          oxygen: number,
          reducing: number,
          weathering: Weathering,
          sulfur: number,
          oxide: number,
        ) => Lived)
      | null = null,
    found: Weathered | null = null,
  ): Breath => {
    const ocean = steam === null ? seaHeld(mass, radius, open) : null;
    const step = shiftedFlows(flows, books.ledger.flows);
    const span = time - books.ledger.time;
    const water = span > 0 ? Math.max(0, step.vented) / span : 0;
    const face = 4 * Math.PI * Real.pow(radius, 2);
    const lying = open - (steam ?? 0);
    const sea = laidOver(trap, lying, mass, radius, bed, rise).flooded;
    const pressed = pressOn(lying, mass, radius, core, bed, rise);
    const floor = sea > 0 ? pressed : 0;
    const before = lastLaid();
    const air = before?.air ?? 0;
    const closed = (steam === null ? pressed : air) > CLOSED_FLOOR;
    const sharing = books.hoard.organic > 0 && span > 0 ? sharingFor(mass, radius) : null;
    const heated = span > 0 ? organicHeated(books.hoard.organic, step.melted, face) : 0;
    const start = { land: before?.weathered ?? 0, sea: before?.altered ?? 0 };
    const paced = alteredOf(start.sea, span > 0 ? step.melted / span : 0, before?.melt ?? 0);
    const laying = found === null ? start : halfwayWeathered({ ...start, sea: paced }, found);
    const altered = found === null ? paced : laying.sea;
    const lidded = !(step.renewed > 0);
    const ridge = span > 0 && !lidded ? ((step.melted / span) * sea) / (EARTH_MELT * EARTH_SEA) : 0;
    const breathing = (redox: number): Breath => {
      const carbon =
        span > 0 ? (sweptCarbon(books.hoard.mantle, step, redox) * DIOXIDE_WEIGHT) / span : 0;
      const carried = !(span > 0)
        ? null
        : carriedOf(books.hoard, {
            time,
            gathered: books.hoard.gathered,
            freed: 0,
            flows,
            redox,
            closed,
            bathed: sea > 0 && !trap.through,
            baked: false,
            face,
          });
      const dissolving =
        carried === null || closed || trap.washing === null
          ? 0
          : carbonateWeatheredOf(
              storedOf(books.hoard.store, laying, carried, lidded),
              trap.washing,
            );
      const coming =
        carried === null
          ? 0
          : (carried.given + heated) / span + returningOf(laying, carried, lidded) + dissolving;
      return breathOf(books.ledger, {
        time,
        flows,
        freed: node.freed,
        volcanic: reducingVentedOf({ carbon, redox }, water, sea, floor, air),
        redox,
        sea,
        floor,
        air,
        mantle: rockAt(node.grown),
        oxygen,
        melt,
        ocean,
        cover: coverOver(mass, radius, steam),
        burning,
        dissolving,
        silicate: laying.land,
        altered,
        ridge,
        coming,
        heated: span > 0 ? heated / span : 0,
        weathering:
          sharing === null
            ? null
            : (oxygen: number) =>
                organicBack(
                  books.hoard.organic - heated,
                  span,
                  organicPaceOf(sharing(oxygen).share, 1 - sea),
                ) / span,
        oxygenic:
          oxygenic === null
            ? null
            : (oxygen: number, reducing: number, organic: number, sulfur: number, oxide: number) =>
                oxygenic(
                  oxygen,
                  reducing,
                  { land: laying.land, carbonate: dissolving, organic, altered, ridge, face },
                  sulfur,
                  oxide,
                ),
        oxide:
          oxygenic === null
            ? null
            : (oxygen: number, organic: number) =>
                oxideOf(
                  { land: laying.land, carbonate: dissolving, organic, altered, ridge, face },
                  sharingFor(mass, radius)(oxygen).share / OXYGEN_NOW,
                ),
      });
    };
    const begun = redoxIn(books.ledger);
    return secantPoint(
      begun,
      breathing,
      ({ ledger }) => (begun + redoxIn(ledger)) / 2,
      REDOX_AGREE,
      REDOX_ROUNDS,
      "mantle-oxygen",
    ).value;
  };
  const sharingFor = (mass: number, radius: number) => {
    const before = lastLaid();
    const face = 4 * Math.PI * Real.pow(radius, 2);
    const pull = gravityOf(mass, radius);
    const pressing = (OXYGEN_PAIR * columnOf(mass, radius)) / mass;
    const air = before?.air ?? 0;
    const heavy = (before?.gases ?? [])
      .map((share) => share * air)
      .filter((_, index) => HEAVY[index]);
    if (heavy.length > 0) {
      heavy[HEAVY_METHANE] = 0;
    }
    return (oxygen: number) => {
      if (heavy.length === 0) {
        return { share: 0, escaping: 0 };
      }
      heavy[HEAVY_OXYGEN] = oxygen * pressing;
      const { moles, escaping } = escapeOf(face, pull, heavy, HEAVY_WEIGHTS);
      return {
        share: moles > 0 ? heavy[HEAVY_OXYGEN] / WEIGHT_LIST[OXYGEN] / moles : 0,
        escaping,
      };
    };
  };
  const breathingFor = (
    biota: Biota | null,
    held: boolean[],
    mass: number,
    radius: number,
    time: number,
    land: number,
  ) => {
    const before = lastLaid();
    if (biota === null || !biota.oxygenic || !before?.gases?.length) {
      return null;
    }
    const face = 4 * Math.PI * Real.pow(radius, 2);
    const sharing = sharingFor(mass, radius);
    const making = biota.making * face;
    const span = time - books.ledger.time;
    return (
      oxygen: number,
      reducing: number,
      weathering: Weathering,
      sulfur: number,
      oxide: number,
    ): Lived => {
      const { share, escaping } = sharing(oxygen);
      const staying = organicStaying(span, organicPaceOf(share, land));
      return livedOf(
        making,
        reducing,
        weathering.organic,
        marineBuriedOf(weathering, share / OXYGEN_NOW),
        staying,
        omegaOf(share),
        (flux, again) =>
          held[METHANE] ? methaneHeld(flux, face, escaping, share, again) : NO_METHANE,
        sulfur,
        oxide,
      );
    };
  };
  const burningFor = (biota: Biota | null, held: boolean[], mass: number, radius: number) => {
    const before = lastLaid()?.gases;
    if (biota === null || !(biota.methane > 0) || !held[METHANE] || !before?.length) {
      return null;
    }
    const face = 4 * Math.PI * Real.pow(radius, 2);
    const sharing = sharingFor(mass, radius);
    return (oxygen: number) => {
      const { share, escaping } = sharing(oxygen);
      return methaneHeld(biota.methane, face, escaping, share).taking;
    };
  };
  const airingOf = (
    breath: Breath | null,
    mass: number,
    radius: number,
    land: number,
  ): Airing | null => {
    if (breath === null) {
      return null;
    }
    const face = 4 * Math.PI * Real.pow(radius, 2);
    return {
      oxygen: (breath.ledger.oxygen * OXYGEN_PAIR * columnOf(mass, radius)) / mass,
      spare: breath.spare,
      methane: breath.methane,
      face,
      pull: gravityOf(mass, radius),
      staying: organicStaying(
        breath.ledger.time - books.ledger.time,
        organicPaceOf(sharingFor(mass, radius)(breath.ledger.oxygen).share, land),
      ),
      lived: breath.lived,
    };
  };
  const takenOf = (column: number, mass: number) =>
    books.fled.map((kilograms) => (kilograms * column) / mass);
  const fleeOf = (
    trap: Trap,
    stock: number[],
    mass: number,
    column: number,
    nights: Nights | null = null,
  ): Fleeing | null => {
    const steps = walk.nodes.slice(books.escaped);
    if (lot.beyond || steps.length === 0 || !(heavyOf(stock) > 0)) {
      return null;
    }
    const pressed = column / mass;
    const dragged = stock.map(() => 0);
    for (const { escape: step } of steps) {
      dragged[OXYGEN] += step.carried.oxygen * pressed;
      dragged[NITROGEN] += step.carried.nitrogen * pressed;
      dragged[DIOXIDE] += step.carried.carbon * pressed;
    }
    let worn = 0;
    const recombined = stock.map(() => 0);
    for (const { escape: step } of steps) {
      const from = Math.max(step.from, clearing);
      worn += wornBetween(wind, from, step.to, step.distance, step);
      const freed = recombinedBetween(ionized, from, step.to, step.distance, step);
      for (let index = 0; index < freed.length; index++) {
        recombined[index] += freed[index] * pressed;
      }
    }
    const spans = steps
      .map(({ escape: step }) => ({
        from: Math.max(step.from, clearing),
        to: step.to,
        distance: step.distance,
        mass: step.mass,
        radius: step.radius,
        spare: (driven: number) => spareOf(step, driven),
      }))
      .filter(({ from, to }) => to > from);
    const lifting = liftingOf(hard, steps[0].escape.from, spans);
    const lostAt = (cooled: number) => (worn + lifting.whole(cooled)) * pressed;
    const lostOver = (cooled: number, from: number, to: number) =>
      (worn * (to - from) + lifting.between(cooled, from, to)) * pressed;
    const aloftOf = (now: number[], under = false) => {
      const { cold, wet } = nights === null ? trap : under ? nights.under : nights.over;
      return cold === undefined ? now : aloftIn(now, cold, wet);
    };
    const { mass: whole, radius } = steps[steps.length - 1].escape;
    return { aloftOf, lostAt, lostOver, dragged, recombined, pull: gravityOf(whole, radius) };
  };
  const ventedOf = (given: number, mass: number) =>
    (given * EARTH_AIR * mass * lot.vent) / EARTH_MASS;
  const releasedAt = (trap: Trap, time: number): Trap =>
    trap.coldAt < freezing && time >= freezing
      ? { ...trap, cold: undefined, wet: undefined, sunk: 0 }
      : trap;
  const movedOver = (time: number): number =>
    Math.max(0, time - Math.max(freezing, trapNow().coldAt));
  const nitrogenOf = (degassed: number, part: number, column: number, mass: number) =>
    (nitrogenGiven(partedAt(part * share), degassed) * column) / mass;
  const deckOver = (
    sky: () => Sky,
    light: number,
    radius: number,
    hue: number,
    air: number,
  ): Deck =>
    books.surfaces.length === 0 ? NO_DECK : deckingOf({ sky: sky(), light, hue, radius, air });
  const deckFrom = (sky: () => Sky, light: number, radius: number, hue: number): Deck => {
    const before = lastLaid();
    return before === undefined ? NO_DECK : deckOver(sky, light, radius, hue, before.air);
  };
  const bornAir = (moment: Moment): Pick<Tipping, "air" | "carbon" | "moles"> => {
    const { time, mass, radius } = moment;
    const column = columnOf(mass, radius);
    const grown = grownShare(course, time);
    const stock = stockOf(
      books.trap,
      column,
      0,
      makeupAt(grown).gas,
      ventedOf(books.degassing / EARTH_DEGASSED, mass),
      lot.beyond ? null : (books.hoard.surface * DIOXIDE_WEIGHT * column) / mass,
      nitrogenOf(books.degassing, grown / share, column, mass),
      holdingAt(moment),
      takenOf(column, mass),
    );
    return { air: sumOf(stock), carbon: stock[DIOXIDE], moles: dryMolesOf(stock) };
  };
  const tippingAt: Tipped = (moment) => {
    const { time, light, mass, radius, hue } = moment;
    const before = lastLaid();
    const gases = before?.gases ?? [];
    const aired =
      before === undefined || before.air < THICK_AIR
        ? bornAir(moment)
        : {
            air: before.air * (1 - (gases[STEAM] ?? 0)),
            carbon: before.air * (gases[DIOXIDE] ?? 0),
            moles: before.air * dryMolesOf(gases),
          };
    return {
      ...steamTipping(mass, radius, hue),
      ...aired,
      ...deckFrom(() => skyThen(time), light, radius, hue),
    };
  };
  const openedAt = (light: number): boolean => {
    if (books.reading === null) {
      return true;
    }
    return !litBy(books.reading, light / books.reading.light, books.trap.frost).frozen;
  };
  const openingAt: Opening = (light, boil) => {
    if (books.reading === null || openedAt(boil)) {
      return boil;
    }
    const now = { state: light, read: openedAt(light) };
    const crossing = now.read
      ? crossingOf({ state: boil, read: false }, light, openedAt, (opened) => opened, now)
      : null;
    return crossing?.after.state ?? Number.POSITIVE_INFINITY;
  };
  const seepIn = (share: number): Spell[] => {
    const before = lastLaid();
    const { mass, radius } = books.stood;
    if (before === undefined || before.gases === undefined || before.air < THICK_AIR) {
      return [];
    }
    const { air, heat } = before;
    const column = columnOf(mass, radius);
    const gases = before.gases.map((share) => share * air);
    const cover = coverOver(mass, radius, null);
    const melt =
      books.ledger.pool > 0 && heat >= meltingAt(air, partialOf(before, STEAM))
        ? { heat, mass: books.ledger.pool, ferric: laidFerric(lot.redox) }
        : null;
    const sea = melt === null ? seaHeld(mass, radius, before.water) : null;
    const rest = Math.max(0, gases[OXYGEN] - (books.ledger.oxygen * OXYGEN_PAIR * column) / mass);
    const seep: Seep = {
      air: ((air - gases[STEAM]) * mass) / column,
      held: (books.ledger.oxygen + books.ledger.dissolved + books.ledger.magma) * OXYGEN_PAIR,
      taken: (given) => books.sinkAhead(given) * OXYGEN_PAIR,
      above: (oxygen) => {
        const { aloft } = oxygenShared(oxygen / OXYGEN_PAIR, cover, melt, sea, 0);
        gases[OXYGEN] = rest + (aloft * OXYGEN_PAIR * column) / mass;
        return upperAir({ ground: heat, gases, wet: before.flooded > 0 });
      },
    };
    return [{ share, seep }];
  };
  const seepAt: Seeping = () =>
    books.turning === null
      ? seepIn(1)
      : books.turning.spells.flatMap(({ share, face }) => facing(face, () => seepIn(share)));
  const climateFrom = (
    volatilesOf: (dioxide: number) => Volatiles,
    place: Place,
    before: Frost | null,
    coldest: number | undefined,
    wettest: number | null | undefined,
    shift: number,
  ) => {
    let hint = lastLaid()?.heat;
    let lifted: Lifted | null = null;
    return (dioxide: number, left = WHOLE) => {
      const whole = volatilesOf(dioxide);
      const given = { ...whole, stock: nitrogenWithin(whole.stock, left) };
      lifted ??= frostedRise(given, place, before);
      const climate = climateOf({
        ...given,
        ...(place.flow === undefined ? {} : { flow: place.flow }),
        salt: saltinessOf(place.salt, place.water),
        ...(coldest === undefined ? {} : { cold: coldest }),
        wet: wettest,
        ...lifted,
        shift,
        exact: BALANCE_CLIMATE,
        ...(hint === undefined ? {} : { hint: hint - shift }),
      });
      hint = climate.heat;
      return climate;
    };
  };
  const carbonAt = (
    trap: Trap,
    at: Pick<Then, "time" | "mass" | "radius" | "light" | "boil"> & { part: number },
    open: number,
    flows: Flows,
    holding: boolean,
    climateFor: (dioxide: number, left?: Remaining) => Climate,
    climateBefore: (dioxide: number, left?: Remaining) => Climate,
    wash: Wash,
    fleeing: (dioxide: number, dissolved: Dissolved, least: number) => Fled,
    rise: number,
    bed: Bed,
    biotic: number,
    buried: number,
    buryingAt: ((dioxide: number) => Burying) | null,
    back: number,
    redox: number,
    edged: boolean,
    round: Over | null,
    pin: Pin | null,
    molten: number,
  ): Hoarding => {
    const last = lastLaid();
    const begin: Over = {
      climate: { air: last?.air ?? 0, gases: last?.gases ?? [], heat: last?.heat ?? 0 },
      stands: books.hoard.stands ?? 0,
    };
    const sky = round ?? begin;
    const face = 4 * Math.PI * Real.pow(at.radius, 2);
    const column = columnOf(at.mass, at.radius);
    const boiling = at.light >= at.boil;
    const liquid = !boiling && open >= DAMP_LEAST * at.mass ? open : 0;
    const pull = gravityOf(at.mass, at.radius);
    const floor = pressOn(liquid, at.mass, at.radius, core, bed, rise);
    const pooled = seaNow(trap) && !trap.through ? liquid : 0;
    const pressed = (amount: number) => (amount * DIOXIDE_WEIGHT * column) / at.mass;
    const free = (amount: number) => Math.max(0, amount - (buried * at.mass) / DIOXIDE_WEIGHT);
    const steamed = boiling ? climateFor(pressed(books.hoard.surface)) : null;
    const ground = steamed?.heat ?? last?.heat ?? 0;
    const closed = (steamed?.air ?? floor) > CLOSED_FLOOR;
    const stirred =
      books.hoard.time < freezing && (at.time >= freezing || (holding && magmaAt(course, at.time)));
    const soaks = stirred ? meltHolds(molten, rockAt(at.part * share), face, pull) : 0;
    const airing = stirred && !(pooled > 0);
    const freeing = carriedOf(books.hoard, {
      time: at.time,
      gathered: hoarded * at.part,
      freed: stirred ? 1 : 0,
      flows,
      redox,
      closed,
      bathed: pooled > 0,
      baked: ground >= CRITICAL,
      face,
    });
    const carried = stirred && !airing ? soakedIn(freeing, books.hoard.surface, soaks) : freeing;
    const pacedOf = (amount: number) => (carried.span > 0 ? amount / carried.span : 0);
    const wettable = !closed && liquid > 0;
    const adsorbing = last === undefined ? 0 : adsorbingOf(ground, pull, 1 - last.flooded);
    const frozen = last !== undefined && last.flooded > 0 && last.open <= 0;
    const step = shiftedFlows(flows, books.hoard.flows);
    const melt = pacedOf(step.melted);
    const lidded = !(step.renewed > 0);
    const sinksAt = (climate: Pick<Climate, "air" | "gases" | "heat">): Sinks | null => {
      if (!seaNow(trap) || trap.through || climate.heat >= CRITICAL) {
        return null;
      }
      const steam = (partialOf(climate, STEAM) * face) / pull;
      const laid = seaLaid(true, climate, fallenOf(liquid, steam), at.mass, at.radius, bed, rise);
      const land = laid.lands ?? new Array<number>(BANDS).fill(1 - laid.flooded);
      const abiotic = sinksOf({ ...wash, land }, laid.flooded, melt, face, lidded);
      return biotic === 1 ? abiotic : { ...abiotic, land: abiotic.land * biotic };
    };
    let standing = sky.stands;
    const settledUnder = ({ climate, stands }: Over): number => {
      const sinks = last === undefined ? null : sinksAt(climate);
      return last === undefined || sinks === null
        ? 1
        : saturationOf(
            weatheredOf(sinks, stands, climate.heat),
            carbonateWeatheredOf(books.hoard.store, wash),
            1 - last.flooded,
            face,
          );
    };
    const melted = last !== undefined && ground >= meltingAt(last.air, partialOf(last, STEAM));
    const before = melted ? NO_SALT : (books.hoard.salt ?? NO_SALT);
    const salt =
      pooled > 0 ? saltedOf(before, { closed, water: pooled, melted: step.melted }) : null;
    const bound = adsorbing * Real.pow(pressed(1), ADSORBED_POWER - 1);
    const seaUnder = (over: Over): { saturated: number; partition: Partition } => {
      if (salt === null) {
        return { saturated: 1, partition: { bound, melt: soaks } };
      }
      const saturated = closed ? 1 : settledUnder(over);
      const { heat } = over.climate;
      const rest = closed ? 0 : saturated;
      const beside = besideOf(over.climate);
      const pool = pooledOver(pooled, pressed(1), heat, rest, beside, salt.charge);
      return { saturated, partition: { pool, bound } };
    };
    const sea = seaUnder(sky);
    const { partition } = sea;
    const { pool } = partition;
    let weathered: Weathered = { land: 0, sea: 0 };
    let ending = weathered;
    const given = carried.given + back + books.hoard.methane;
    const sunken = sunkenOf(
      { ...carried, given: carried.given + back },
      last?.flooded ?? 0,
      lidded,
    );
    const airborne = free(books.hoard.surface - books.hoard.under) + books.hoard.methane;
    const gifts = carried.given + back;
    const shut: Shut | null =
      frozen && pooled > 0 && pin?.turning !== true
        ? {
            stood: airborne + (gifts > 0 ? ((gifts - sunken) * carried.sudden) / gifts : 0),
            brought: airborne + gifts - sunken,
            passing: passingOf(face, carried.span, pressed(1)),
            frost:
              trap.cold === undefined
                ? Number.POSITIVE_INFINITY
                : vaporAt(DIOXIDE, trap.cold) / pressed(1),
            sea: partition,
          }
        : null;
    const partedAt = (whole: number, gone: number, passed = 1): Parted =>
      shut === null ? sharedOf(whole, partition) : partedOf(whole, gone, shutWithin(shut, passed));
    const moles = (at.mass * WEIGHT_LIST[DIOXIDE]) / (column * DIOXIDE_WEIGHT);
    let laying = NOT_BURYING;
    const layingOf = (amount: number, gone: number) => {
      laying =
        buryingAt === null ? NOT_BURYING : buryingAt(pressed(partedAt(free(amount), gone).aloft));
      return laying.buried + pacedOf(laying.methane * moles);
    };
    const partialUnder = (climate: Climate, over: number) =>
      shut === null ? partialOf(climate, DIOXIDE) : partialWith(climate, DIOXIDE, pressed(over));
    let lost = 0;
    const leftOf = (given: number) => given * (1 - lost);
    const stoodOf = (given: number) => Math.min(given, nitrogen);
    const drawnAt = (amount: number, gone: number, passed = 1, { saturated, partition } = sea) => {
      const { pool } = partition;
      const { aloft, over, under } =
        shut === null ? sharedOf(free(amount), partition) : partedAt(free(amount), gone, passed);
      const climate =
        passed === 0 ? climateBefore(pressed(aloft), stoodOf) : climateFor(pressed(aloft), leftOf);
      const sinks = sinksAt(climate);
      const stands = partialUnder(climate, over);
      const drawn = sinks === null ? { land: 0, sea: 0 } : weatheredOf(sinks, stands, climate.heat);
      const settling =
        pool === undefined
          ? 1
          : settlingOf(shut === null ? free(amount) : under, pool.kept, saturated);
      return { stands, drawn: { land: drawn.land * settling, sea: drawn.sea * settling } };
    };
    const rateOf = (drawn: Weathered) => lastingOf(drawn, carried, lidded);
    let begun: Weathered | null = null;
    let walk: Walk | null = null;
    let pacing = 0;
    const lasting = (amount: number, gone: number) => {
      const { stands, drawn: met } = drawnAt(amount, gone);
      const last = rateOf(met);
      if (pin?.turning !== true) {
        begun ??= drawnAt(stood, 0, 0, sky === begin ? sea : seaUnder(begin)).drawn;
        walk = drawnThrough({
          stood,
          first: begun.land + begun.sea,
          end: amount,
          last: met.land + met.sea,
          span: carried.span,
        });
      }
      standing = stands;
      weathered = walk === null || begun === null ? met : drawnBetween(begun, met, walk.mean);
      ending = met;
      const inorganic = rateOf(weathered);
      pacing = last - inorganic;
      return buryingAt === null ? inorganic : inorganic + layingOf(amount, gone);
    };
    const magmaOf = (whole: number) => (airing ? sharedOf(free(whole), partition).under : 0);
    const locked = holding ? 0 : magmaOf(given);
    const top = holding ? books.hoard.surface + given : 0;
    const stood = holding ? books.hoard.surface + books.hoard.methane + carried.sudden : 0;
    const wetted = !closed && wettable;
    const drawing = carried.span > 0 && (wetted || buryingAt !== null);
    const nitrogen = nitrogenIn(last);
    const least = nitrogen / FALL_FAR;
    let { gone: leaving, fallen } = STILL;
    let flown = 0;
    let staying = top;
    const aloftOf = (total: number, gone: number, passed: number) =>
      pressed(partedAt(total / pressed(1), gone / pressed(1), passed).aloft);
    const flownAt = (amount: number) => {
      const total = pressed(free(amount));
      const aloft = pressed(partedAt(free(amount), 0).aloft);
      ({ gone: leaving, fallen } = fleeing(aloft, { total, aloftOf, renewed: true }, least));
      flown = (leaving[DIOXIDE] * aloft) / pressed(1);
      return flown;
    };
    const flownOf = (amount: number, drawn: number) => {
      if (pin?.turning === true) {
        return flownAt(amount);
      }
      const end = Math.max(0, top - drawn);
      const pace = amount > 0 ? drawn / amount : 0;
      const met = edged ? end : top;
      const { aloft } = partedAt(free(met), 0);
      const dissolved = {
        total: pressed(free(met)),
        aloftOf,
        ...(shut === null
          ? {}
          : {
              fleeableOf: (total: number, gone: number, passed: number) =>
                pressed(
                  fleeableOf(total / pressed(1), gone / pressed(1), shutWithin(shut, passed)),
                ),
              airOf: (total: number, gone: number, passed: number) =>
                total - pressed(partedAt(total / pressed(1), gone / pressed(1), passed).under),
            }),
        ...((stood !== end || shut !== null) && !edged
          ? {
              leftAt: (passed: number) =>
                pressed(free(surfaceWithin({ stood, end, pace, walk }, passed))),
            }
          : {}),
      };
      ({ gone: leaving, fallen } = fleeing(pressed(aloft), dissolved, least));
      flown = Math.min(end, leaving[DIOXIDE] * aloft);
      staying = end - flown;
      return flown;
    };
    const losingWith = (amount: number, gone: number) => {
      const drawn = wetted ? lasting(amount, gone) : layingOf(amount, gone);
      return { drawn, told: gone, gone: flownOf(amount, drawn * carried.span) };
    };
    let losses = 0;
    const unmet = new Set<Solver>();
    const marking = (solver: Solver, met: boolean) =>
      met ? unmet.delete(solver) : unmet.add(solver);
    const sharedWith = (amount: number) => {
      let shared = losingWith(amount, flown);
      if (shut === null) {
        return shared;
      }
      const close = PARTED_AGREE * top;
      const apart = () => {
        const gap = shared.gone - shared.told;
        return Math.abs(gap) <= close ? 0 : gap;
      };
      const answer = (told: number) => {
        shared = losingWith(amount, told);
        return apart();
      };
      bracketedRoot(answer, -close, top + close, PARTED_AGREE * close, null, {
        start: shared.told,
        known: apart(),
        step: (told, over) => told + over,
      });
      marking("fled-share", apart() === 0);
      if (apart() !== 0) {
        flown = shared.told;
      }
      return { ...shared, gone: flown };
    };
    const lossesAt = (amount: number) => {
      const { drawn, gone } = sharedWith(amount);
      losses = drawn + pacedOf(gone);
      return losses;
    };
    const losing = (amount: number) => {
      if (!wetted) {
        return lossesAt(amount);
      }
      const apart = () => {
        const miss = leaving[NITROGEN] - lost;
        return Math.abs(miss) <= LOST_AGREE ? 0 : miss;
      };
      const missOf = (share: number) => {
        lost = share;
        lossesAt(amount);
        return apart();
      };
      const step = (share: number, miss: number) => share + miss;
      bracketedRoot(missOf, 0, 1, LOST_AGREE * LOST_AGREE, null, { start: lost, step });
      marking("fled-nitrogen", apart() === 0);
      return losses;
    };
    if (pin !== null) {
      losing(pin.carbon);
    }
    const balanced =
      pin !== null
        ? pin.carbon
        : holding && drawing
          ? balancedOf(
              books.hoard.surface,
              given,
              carried.span,
              losing,
              () => losses + pacing,
              stood,
            )
          : top - flownOf(top, 0);
    const held = pacedOf(laying.methane * moles);
    const sinking = lastingOf(weathered, carried, lidded) + laying.buried + held;
    const drawn = sinking * carried.span;
    const booked = shut !== null || edged;
    if (booked) {
      flownOf(balanced, drawnBeside(top - flown, balanced, drawn));
    }
    const kept = booked ? staying : balanced;
    const passes = passingOf(face, carried.span, pressed(1));
    const outrun =
      pin?.turning === true &&
      flown - (gifts - sunken) > OUTRUN * passes * sharedOf(free(kept), partition).aloft;
    const asked = drawn + flown;
    const spreadOf = (taken: number) => (asked > 0 ? (taken * flown) / asked : 0);
    const laidBy = (removed: number) => {
      const organic = sinking > 0 ? (removed * laying.buried) / sinking : 0;
      const methane = sinking > 0 ? (removed * held) / sinking : 0;
      return {
        organic,
        methane,
        laid: laidOf(removed - organic - methane, weathered, carried, lidded),
      };
    };
    const fled = booked ? flown : spreadOf(top - kept);
    const { aloft, over, under } = partedAt(free(kept), fled);
    const thinned = wetted && nitrogen > pressed(aloft) / FALL_FAR;
    const met = pool === undefined ? 0 : metBy({ aloft: over, under }, pool);
    const hoardOf = (kept: number, fled: number): Hoard => {
      const { organic, methane, laid } = laidBy(top - kept - fled);
      const magma = holding ? magmaOf(kept) : locked;
      return {
        time: at.time,
        gathered: Math.max(books.hoard.gathered, hoarded * at.part),
        mantle: carried.mantle + laid.mantle + magma,
        crust: carried.crust + laid.crust,
        store: carried.store + laid.store,
        surface: holding ? kept - magma : kept,
        under: airing ? 0 : under,
        stands: standing,
        salt: salt === null ? before : { met, spare: salt.spare, closed },
        fled: books.hoard.fled + (holding ? fled : books.hoard.surface + given - locked),
        organic: books.hoard.organic - back + organic,
        methane,
        flows,
      };
    };
    return {
      hoard: hoardOf(kept, fled),
      brought: top,
      asked,
      booked: (part) => hoardOf(top - part * asked, part * flown),
      reach: {
        carbon: kept,
        given: pacedOf(given),
        drawn: losses,
        back: ending.land + ending.sea - lastingOf(ending, carried, lidded),
      },
      miss: top > 0 ? (balanced + losses * carried.span) / top - 1 : 0,
      dioxide: pressed(aloft),
      over: pressed(over),
      soaked: pooled > 0 ? under / pooled : 0,
      charge: salt?.charge ?? EARTH_CHARGE,
      unlimed: closed && pooled > 0 ? met / pooled : null,
      brine:
        shut === null
          ? {
              ...(pool === undefined ? {} : { pool: pressedPool(pool, pressed(1)) }),
              total: pressed(free(kept) - magmaOf(kept)),
              bound: adsorbing,
            }
          : { total: pressed(free(kept) - under), bound: adsorbing },
      giving:
        carried.span > 0
          ? (Math.max(0, carried.given - (holding ? magmaOf(kept) : locked)) +
              laidBy(top - kept - fled).laid.back) /
            carried.span
          : 0,
      fallen: thinned ? Math.min(fallenIn(walk), fallen) : fallenIn(walk),
      fled: leaving,
      weathered: ending,
      outrun,
      unmet: [...unmet],
    };
  };
  interface Used {
    wash: Wash | null;
    cold: number | undefined;
    over: Over | null;
  }
  interface Template extends Used {
    wet: number | null | undefined;
    frost: Frost | null;
    open: boolean;
  }
  const zonedFor = (
    trap: Trap,
    at: Pick<Then, "time" | "mass" | "radius" | "light" | "boil"> & { part: number },
    open: number,
    flows: Flows | null,
    holding: boolean,
    volatilesOf: (dioxide: number | null, leaving?: number[]) => Volatiles,
    place: Place,
    fleeing: (dioxide: number | null, nights?: Nights | null, leaving?: number[]) => Escaping,
    rained = false,
    biotic = 1,
    buryingAt: ((dioxide: number) => Burying) | null = null,
    back = 0,
    redox = lot.redox,
    pin: Pin | null = null,
    molten = 0,
  ): {
    zoned: Zoned;
    given: Volatiles;
    carbon: Hoarding | null;
    fled: number[];
  } => {
    const weathering = flows !== null && !lot.beyond;
    const column = columnOf(at.mass, at.radius);
    const pull = gravityOf(at.mass, at.radius);
    const layer = open / (ICE_DENSE * 4 * Math.PI * Real.pow(at.radius, 2));
    let nights: Nights | null = null;
    const roundOf = (
      before: Frost | null,
      wash: Wash | null,
      coldest: number | undefined,
      wettest: number | null | undefined,
      over: Over | null = null,
      pin: Pin | null = null,
    ) => {
      const ground = Math.min(lastLaid()?.heat ?? 0, coldest ?? 0);
      const kept =
        trap.sunk > 0 &&
        wettest === null &&
        at.light < at.boil &&
        sealedUnder(layer, ground, place.flow ?? 0, pull);
      const buried = kept
        ? (1 - (trap.bare ?? 0)) * Math.min(trap.sunk, (HYDRATE_HELD * open) / at.mass)
        : 0;
      const carbonOf = (wash: Wash | null) =>
        flows === null || lot.beyond
          ? null
          : carbonAt(
              trap,
              at,
              open,
              flows,
              holding,
              climateFrom(volatilesOf, place, before, coldest, wettest, trap.shift),
              climateFrom(volatilesOf, place, before, trap.cold, trap.wet, trap.shift),
              wash ?? UNWASHED,
              (dioxide, dissolved, least) =>
                fleeing(dioxide, nights).within(
                  nights === null ? dissolved : { ...dissolved, edge: nights.edge },
                  least,
                ),
              place.rise ?? 0,
              place.bed,
              biotic,
              buried,
              buryingAt,
              back,
              redox,
              nights !== null && nights.edge > 0,
              over,
              pin,
              molten,
            );
      const carbon = carbonOf(wash);
      const leaving = pin?.passed?.fled ?? carbon?.fled ?? fleeing(null).within(null).gone;
      const volatiles = volatilesOf(carbon?.dioxide ?? null, leaving);
      const caged =
        carbon === null
          ? buried
          : Math.min(
              buried,
              (Math.max(0, carbon.hoard.surface - carbon.hoard.under) * DIOXIDE_WEIGHT) / at.mass,
            );
      const given = {
        ...volatiles,
        stock:
          carbon === null && buried > 0
            ? volatiles.stock.map((amount, index) =>
                index === DIOXIDE ? Math.max(0, amount - column * buried) : amount,
              )
            : volatiles.stock,
        wet: wettest,
        ...(caged > 0 ? { sunk: column * caged } : {}),
        ...(coldest === undefined ? {} : { cold: coldest }),
        ...(carbon === null ? {} : { brine: carbon.brine }),
      };
      const zoned = zonedClimate(given, place, before, rained || weathering);
      return { zoned, given, carbon, fled: leaving, wash: washOf(zoned), carbonOf };
    };
    type Round = ReturnType<typeof roundOf>;
    type Drawing = Pick<Used, "wash" | "cold">;
    const frost = trap.frost;
    const from = thawedOf(frost);
    const thawing = ({ zoned }: Round) => thawedOf(zoned.frost) > from + THAWING;
    const last = lastLaid();
    const triedBy = ({ zoned }: Round, { over }: Used): Echo => ({
      read: Math.max(FREEZING, over?.climate.heat ?? last?.heat ?? 0),
      gave: Math.max(FREEZING, zoned.climate.heat),
    });
    const warmed = (round: Round, used: Used, sought: Sought | null) =>
      (round.carbon?.soaked ?? 0) > 0 && !agreedWithin(triedBy(round, used), sought, SEA_AGREE);
    const overOf = (round: Round, used: Used, sought: Sought | null): Over => {
      const { climate } = round.zoned;
      const tried = triedBy(round, used);
      const heat = warmed(round, used, sought)
        ? Math.max(FREEZING, headedFrom(tried, sought))
        : tried.read;
      return {
        climate: heat > FREEZING ? { ...climate, heat } : climate,
        stands: round.carbon?.hoard.stands ?? 0,
      };
    };
    const partedAt = (heat: number, one: Drawing, other: Drawing) => {
      const before = washedOf(one.wash ?? UNWASHED, heat);
      const after = washedOf(other.wash ?? UNWASHED, heat);
      const cold = other.cold ?? 0;
      const coldBefore = one.cold ?? 0;
      return (
        !shedAlike(before, after) ||
        Math.abs(cold - coldBefore) > COLD_AGREE * Math.max(cold, coldBefore, 1)
      );
    };
    const madeOf = ({ zoned, wash }: Round): Drawing => ({ wash, cold: zoned.cold });
    const shifted = (round: Round, used: Used) =>
      partedAt(
        round.zoned.climate.heat,
        { ...used, wash: { ...(used.wash ?? UNWASHED), land: round.wash.land } },
        madeOf(round),
      );
    const moved = (round: Round, used: Used, sought: Sought | null) =>
      shifted(round, used) || warmed(round, used, sought);
    const used: Used = { wash: trap.sinking, cold: trap.cold, over: null };
    interface Rounds {
      round: Round;
      used: Used;
      count: number;
      out: boolean;
      prior: number | null;
      sought: Sought | null;
    }
    const isOpen = ({ zoned }: Round) => zoned.bands.open > 0;
    const templateOf = ({ round }: Rounds, from: Frost | null = frost): Template => ({
      frost: from,
      open: isOpen(round),
      wash: round.wash,
      cold: round.zoned.cold,
      wet: round.zoned.wet,
      over: { climate: round.zoned.climate, stands: round.carbon?.hoard.stands ?? 0 },
    });
    interface Pinned {
      from: Template;
      sought: Sought | null;
      chill: Sought | null;
      now: Rounds | null;
      turned: Rounds | null;
      back: boolean;
    }
    const pinnedAt = (pin: Pin, from: Template, count: number): Rounds => {
      const { value } = fixedPoint<Pinned>(
        { from, sought: null, chill: null, now: null, turned: null, back: false },
        ({ from: { wash, cold, wet, over, frost, open }, sought, chill, now, turned }) => {
          const round = roundOf(frost, wash, cold, wet, over, pin);
          const turn = (now?.count ?? count) + 1;
          const used = { wash: round.wash, cold, over };
          const laid = { round, used, count: turn, out: false, prior: null, sought };
          if (isOpen(round) === open) {
            const next = { ...templateOf(laid, frost), over: overOf(round, used, sought) };
            const seeking = warmed(round, used, sought)
              ? soughtBy(triedBy(round, used), sought)
              : sought;
            const chilled =
              cold === undefined || next.cold === undefined
                ? null
                : { read: cold, gave: next.cold };
            const colder = chilled === null ? 0 : headedFrom(chilled, chill) - chilled.gave;
            return {
              from: {
                ...next,
                ...(next.cold === undefined ? {} : { cold: next.cold + colder }),
                ...(typeof next.wet === "number" ? { wet: next.wet + colder } : {}),
              },
              sought: seeking,
              chill: chilled === null ? null : soughtBy(chilled, chill),
              now: laid,
              turned,
              back: false,
            };
          }
          const next = templateOf(laid, round.zoned.frost);
          const back = turned !== null;
          return { from: next, sought: null, chill: null, now: laid, turned: turned ?? laid, back };
        },
        ({ now, back }) => back || (now !== null && !moved(now.round, now.used, now.sought)),
        SETTLE_ROUNDS,
        "held-carbon",
      );
      if (value.back) {
        missedAt("held-turning");
      }
      const now = (value.back ? value.turned : value.now) as Rounds;
      const carbon = now.round.carbonOf(now.round.wash);
      return { ...now, round: { ...now.round, carbon } };
    };
    if (pin !== null) {
      return pinnedAt(pin, { ...used, wet: trap.wet, frost, open: last?.sea === true }, 0).round;
    }
    const lone = roundOf(frost, used.wash, used.cold, trap.wet);
    if (lone.carbon === null) {
      return lone;
    }
    const apart = (one: number, other: number) =>
      Math.max(one, other) > NIGHT_APART * Math.min(one, other);
    const nightAt = (total: number, { given, fled }: Round, start: Night) => {
      const { brine } = given;
      if (brine === undefined) {
        return start;
      }
      const lying = {
        ...given,
        stock: volatilesOf(aloftOf(total, brine), fled).stock,
        brine: { ...brine, total },
      };
      return fixedPoint<Night>(
        start,
        ({ cold = 0, wet }) =>
          zonedClimate({ ...lying, cold, wet }, place, frost, rained || weathering),
        (next, night) =>
          night !== null &&
          Math.abs((next.cold ?? 0) - (night.cold ?? 0)) <=
            COLD_AGREE * Math.max(night.cold ?? 0, 1),
        NIGHT_ROUNDS,
        "cold-trap",
      ).value;
    };
    const nightsOf = (): Nights | null => {
      const [before, after] = [used.cold, lone.zoned.cold];
      if (before === undefined || after === undefined || !apart(before, after)) {
        return null;
      }
      const own: Night = { cold: after, wet: lone.zoned.wet };
      nights = { edge: 0, under: own, over: own };
      const back = roundOf(frost, used.wash, own.cold, own.wet);
      nights = null;
      const returned = back.zoned.cold;
      if (returned === undefined || !apart(returned, after)) {
        return null;
      }
      const [thin, thick] = after > returned ? [back, lone] : [lone, back];
      const between = Math.sqrt(after * returned);
      const warm = ({ cold }: Night) => (cold ?? 0) > between;
      const most = thick.given.brine?.total ?? 0;
      const least = Math.max(thin.given.brine?.total ?? 0, NIGHT_LEAST * most);
      let low = { total: least, night: nightAt(least, thick, thin.zoned) };
      let high = { total: most, night: nightAt(most, thick, thick.zoned) };
      if (!(most > least) || warm(low.night) || !warm(high.night)) {
        return null;
      }
      let halvings = 0;
      while (high.total > (1 + NIGHT_EDGE) * low.total) {
        if (halvings >= NIGHT_HALVINGS) {
          missedAt("nights");
          break;
        }
        halvings += 1;
        const total = Math.sqrt(low.total * high.total);
        const tried = { total, night: nightAt(total, thick, low.night) };
        const wide = high.total > (1 + NIGHT_AGREE) * low.total;
        if (wide && !warm(tried.night) && warm(nightAt(total, thick, high.night))) {
          return null;
        }
        if (warm(tried.night)) {
          high = tried;
        } else {
          low = tried;
        }
      }
      const sides = { under: low.night, over: high.night };
      const asked = fleeing(
        aloftOf(high.total, thick.given.brine as Brine),
        { ...sides, edge: high.total },
        thin.fled,
      ).asked();
      return { ...sides, edge: most - low.total < asked / 2 ? low.total : high.total };
    };
    nights = nightsOf();
    const first = nights === null ? lone : roundOf(frost, used.wash, used.cold, trap.wet);
    const frozenOver = last !== undefined && last.flooded > 0 && !last.sea;
    const opened = ({ zoned }: Round) => decidedBy(zoned.bands.open > 0, zoned.margins.open, false);
    const opening = (round: Round) => frozenOver && opened(round);
    const leaves = (round: Round) => opening(round) || thawing(round);
    const openOf = ({ round }: Rounds) => round.zoned.bands.open > 0;
    const settles = ({ round, used, out, sought }: Rounds) => out || !moved(round, used, sought);
    const met = ({ round, used, sought }: Omit<Rounds, "out">) =>
      !warmed(round, used, sought) || closedIn(sought, SEA_AGREE);
    const readAlike = (one: Rounds, other: Rounds) =>
      Math.abs(triedBy(one.round, one.used).read - triedBy(other.round, other.used).read) <=
      SEA_AGREE;
    const seated = (one: Rounds) => openOf(one) && one.round.zoned.climate.heat < CRITICAL;
    const alike = (one: Rounds, other: Rounds) => {
      const heat = other.round.zoned.climate.heat;
      return (
        openOf(one) === openOf(other) &&
        readAlike(one, other) &&
        !partedAt(heat, one.used, other.used) &&
        !partedAt(heat, madeOf(one.round), madeOf(other.round))
      );
    };
    const amountOf = (wash: Wash | null, land: number[]) =>
      washedOf({ ...(wash ?? UNWASHED), land }, last?.heat ?? 0);
    const drawnOn = (land: number[], { round, used }: Rounds): Echo => ({
      read: amountOf(used.wash, land),
      gave: amountOf(round.wash, land),
    });
    const crossed = (seen: Rounds[]): { froze: Rounds; now: Rounds } | null => {
      const [froze, now] = seen.slice(-2);
      if (last?.sea !== true || now === undefined || !openOf(now) || openOf(froze)) {
        return null;
      }
      const { land } = now.round.wash;
      const [shut, opened] = [drawnOn(land, froze), drawnOn(land, now)];
      return shut.read > opened.read && opened.gave > opened.read ? { froze, now } : null;
    };
    const surfaceIn = ({ round }: Rounds) => round.carbon?.hoard.surface ?? 0;
    const balancedFrom = ({ froze, now }: { froze: Rounds; now: Rounds }): Rounds => {
      interface Side {
        at: number;
        miss: number;
        read: Rounds;
      }
      const most = Real.log(surfaceIn(now));
      const least = Math.min(Real.log(surfaceIn(froze)), most - EDGE_STRIDE);
      const sideOf = (at: number, near: Rounds): Side => {
        const read = pinnedAt(
          { carbon: Real.exp(at), turning: false },
          templateOf(near),
          now.count,
        );
        const miss = read.round.carbon?.miss ?? 0;
        return { at, miss: openOf(read) ? miss : Number.NaN, read };
      };
      const { value } = fixedPoint<{ low: Side; high: Side; found: Side | null }>(
        {
          low: { at: least, miss: Number.NaN, read: froze },
          high: { at: most, miss: Number.NaN, read: now },
          found: null,
        },
        ({ low, high }) => {
          const middle = (low.at + high.at) / 2;
          const aimed = low.at - (low.miss * (high.at - low.at)) / (high.miss - low.miss);
          const side = sideOf(aimed > low.at && aimed < high.at ? aimed : middle, high.read);
          return {
            low: side.miss > 0 ? low : side,
            high: side.miss > 0 ? side : high,
            found: Math.abs(side.miss) <= EDGE_CLOSES ? side : null,
          };
        },
        ({ low, high, found }) => found !== null || high.at - low.at <= EDGE_CLOSES,
        EDGE_ROUNDS,
        "rounds",
      );
      const { read } = value.found ?? value.low;
      const { wash, cold, wet, over } = templateOf(read);
      const round = roundOf(frost, wash, cold, wet, over);
      searched = value.found !== null && isOpen(round) ? "found" : "lost";
      return { ...read, round, used: { wash, cold, over } };
    };
    const iceAlone = (ring: Rounds[]): Rounds | null =>
      shutAlone(
        ring,
        openOf,
        ({ round, used }) => ({
          wash: round.wash,
          cold: round.zoned.cold,
          over: overOf(round, used, null),
        }),
        (used, shut) => ({
          ...shut,
          round: roundOf(frost, used.wash, used.cold, shut.round.zoned.wet, used.over),
          used,
        }),
      );
    const roundsFrom = (from: Rounds, out: (round: Round) => boolean): Rounds => {
      const seen = [from];
      const ringed = (now: Rounds) => (met(now) ? ringOf(seen, alike) : null);
      const { value: ended } = fixedPoint<Rounds>(
        from,
        (now) => {
          const { round: before, used, count, prior } = now;
          const { zoned, wash } = before;
          const washed = washedOf(wash, zoned.climate.heat);
          const flat = prior !== null && shedAlike(prior, washed);
          const warming = warmed(before, used, now.sought);
          const echo = triedBy(before, used);
          const sought = warming ? reopenedBy(echo, now.sought, SEA_AGREE) : now.sought;
          const over = overOf(before, used, sought);
          const next =
            opening(before) && !met(now)
              ? { ...used, over }
              : {
                  wash: used.wash === null || flat ? wash : halfwayWash(used.wash, wash),
                  cold: zoned.cold,
                  over,
                };
          const round = roundOf(frost, next.wash, next.cold, zoned.wet, next.over);
          const seeking = warming ? soughtBy(echo, sought) : sought;
          const made = {
            round,
            used: next,
            count: warming && seeking?.far === null ? count : count + 1,
            prior: washed,
            sought: seeking,
          };
          const rounds = { ...made, out: out(round) && met(made) };
          seen.push(rounds);
          return rounds;
        },
        (now) =>
          settles(now) ||
          crossed(seen) !== null ||
          now.count >= ROUNDS_MOST ||
          ringed(now) !== null,
        SLIDE_MOST,
        null,
      );
      const sides = settles(ended) ? null : crossed(seen);
      if (sides !== null) {
        const balanced = balancedFrom(sides);
        return { ...balanced, out: out(balanced.round) && met(balanced) };
      }
      const seatedOf = (one: Rounds) =>
        !openOf(one) || seated(one)
          ? one
          : (seen.findLast((other) => seated(other) && readAlike(other, one)) ?? one);
      if (settles(ended)) {
        return seatedOf(ended);
      }
      const ring = ringed(ended);
      const branched = (_: Rounds, index: number, rounds: Rounds[]) =>
        index > 0 && openOf(rounds[index - 1]) === last?.sea;
      const [coldest] = (ring ?? [])
        .filter(branched)
        .sort((one, other) => one.round.zoned.climate.heat - other.round.zoned.climate.heat);
      const standing = seen.findLast(
        (one, index, rounds) => branched(one, index, rounds) && met(one),
      );
      const taken = seatedOf(
        last === undefined
          ? from
          : ((frozenOver && ring !== null ? iceAlone(ring) : null) ??
              coldest ??
              standing ??
              seen.findLast(branched) ??
              ended),
      );
      const { carbon } = taken.round;
      if (carbon === null || met(taken)) {
        const { read, gave } = triedBy(taken.round, taken.used);
        const near = Math.abs(gave - read) <= SEA_AGREE;
        if (ring === null && !(near && !shifted(taken.round, taken.used))) {
          missedAt("rounds");
        }
        return taken;
      }
      const unmet: Solver[] = [...carbon.unmet, "sea-heat"];
      return { ...taken, round: { ...taken.round, carbon: { ...carbon, unmet } } };
    };
    const restedOf = (round: Round): Round | null => {
      const { given, zoned, wash } = round;
      const { heat } = zoned.climate;
      const cold = Math.min(
        zoned.cold ?? Number.POSITIVE_INFINITY,
        used.cold ?? Number.POSITIVE_INFINITY,
      );
      const stood = volatilesOf((books.hoard.surface * DIOXIDE_WEIGHT * column) / at.mass);
      const caged = typeof trap.wet === "number" || typeof zoned.wet === "number" || trap.sunk > 0;
      return !caged &&
        washedOf(wash, heat) === washedOf(used.wash ?? UNWASHED, heat) &&
        !moved(round, { ...used, cold: zoned.cold }, null) &&
        staysAloft(stood, cold) &&
        staysAloft(given, cold)
        ? { ...round, given: { ...given, wet: zoned.wet, cold: zoned.cold } }
        : null;
    };
    const rested = moved(first, used, null) ? restedOf(first) : null;
    const start = {
      round: rested ?? first,
      used: rested === null ? used : { ...used, cold: first.zoned.cold },
      count: 0,
      prior: null,
      sought: null,
    };
    const begun = { ...start, out: leaves(first) && met(start) };
    const kept = begun.out ? begun : roundsFrom(begun, leaves);
    const settled = settledOf<boolean, Rounds>(
      { state: true, read: kept },
      {
        toward: ({ read }) => (read.out ? false : null),
        solve: () => roundsFrom({ ...kept, out: false }, (round) => !leaves(round)),
        holds: ({ read }) => !read.out,
        standing: (start, other) =>
          opening(start.read.round) ||
          other.read.round.zoned.climate.heat >= start.read.round.zoned.climate.heat
            ? start
            : other,
      },
    );
    return settled.read.round;
  };
  type Balance = ReturnType<typeof zonedFor>;
  type Solved = Balance & { swung: Swung; trap: Trap };
  const swungFor = (
    ends: Ends | null,
    solve: (trap: Trap) => Balance,
    place: Place,
    trap: Trap,
  ): Solved => {
    const solved = (from: Trap): Solved => {
      const found = solve(from);
      const swung =
        ends === null
          ? found.zoned
          : swungBands(
              { given: found.given, place, frost: found.zoned.frost },
              found.zoned.bands,
              ends,
            );
      return { ...found, swung, trap: from };
    };
    const thawed = ({ read }: Tried<Trap, Solved>) =>
      ends !== null && thawedOf(read.swung.frost) > thawedOf(read.zoned.frost) + THAWING;
    return settledOf<Trap, Solved>(
      { state: trap, read: solved(trap) },
      {
        toward: (start) => (thawed(start) ? { ...trap, frost: start.read.swung.frost } : null),
        solve: solved,
        holds: (other) => !thawed(other),
        standing: (_, other) => other,
      },
    ).read;
  };
  const deckedFor = (
    full: (air: number) => Deck,
    solve: (deck: Deck, trap: Trap) => Solved,
    trap: Trap,
  ): Solved => {
    const [bare, whole] = DECK_AIR.map((air) => Real.log(air));
    if (!(full(DECK_AIR[1]).deck > 0)) {
      return solve(NO_DECK, trap);
    }
    const thickOf = (air: number) => Math.max(bare, Math.min(whole, Real.log(Math.max(air, 1))));
    return secantPoint(
      thickOf(lastLaid()?.air ?? 0),
      (thick) => solve(full(Real.exp(thick)), trap),
      ({ zoned }) => thickOf(zoned.climate.air),
      DECK_NEAR,
      DECK_ROUNDS,
      "deck",
    ).value;
  };
  const quenchedBy = ({ crown }: Beneath, open: number): number => {
    const before = lastLaid();
    return crown === undefined || !(open > 0) || before === undefined || before.laid === true
      ? 0
      : crown.leads * Math.max(0, before.heat - UNDER_ICE);
  };
  const readOn =
    (at: At, { degassed, flows, rise, power, beneath, ground }: Drive, pin: Pin | null = null) =>
    (radius: number, found: Weathered | null, trap: Trap) => {
      const { time, mass, open, biota } = at;
      const column = columnOf(mass, radius);
      const boiling = at.boil !== undefined && at.light >= at.boil;
      const grown = grownAt(time);
      const led = grown?.flow ?? (power * at.part) / (4 * Math.PI * Real.pow(radius, 2));
      const lag = lagOver(at.node, radius, at.steady ? open : 0);
      const lagged = lag === undefined ? {} : { lag };
      const carried = grown === null ? beneath : null;
      const under = heldOver(time, carried ?? beneathGiving(led, grown?.rock));
      const flow = boiling ? led : led + quenchedBy(under, open);
      const taken = takenOf(column, mass);
      const closing = flows === null || lot.beyond ? undefined : at.node;
      const steam = closing === undefined ? null : steamOver(closing, open);
      const bed = bedAt(mass, radius, time, ground, at.sky.facing);
      const land = 1 - laidOver(trap, open - (steam ?? 0), mass, radius, bed, rise).flooded;
      const melt = closing === undefined ? null : meltUnder(closing, under, radius, open);
      const breathed =
        closing === undefined || flows === null
          ? null
          : breathAt(
              trap,
              time,
              closing,
              flows,
              mass,
              radius,
              open,
              rise,
              bed,
              biota?.oxygen ?? 0,
              melt,
              steam,
              burningFor(biota, at.holding, mass, radius),
              breathingFor(biota, at.holding, mass, radius, time, land),
              found,
            );
      const breath =
        breathed === null || pin?.passed?.ledger === undefined
          ? breathed
          : { ...breathed, ledger: pin.passed.ledger };
      const airing = airingOf(breath, mass, radius, land);
      const stockAt = (dioxide: number | null, leaving: number[] | null = null) =>
        stockOf(
          trap,
          column,
          at.steaming,
          at.gas,
          ventedOf(degassed / EARTH_DEGASSED, mass),
          dioxide,
          nitrogenOf(degassed, at.part, column, mass),
          at.holding,
          taken,
          leaving,
          airing,
          biota,
        );
      const fleeing = (
        dioxide: number | null,
        nights: Nights | null = null,
        leaving: number[] = STAYING,
      ): Escaping => {
        const stock = stockAt(dioxide, leaving);
        const pulling = fleeOf(trap, stock, mass, column, nights);
        const sea =
          breath !== null && breath.ledger.oxygen > 0
            ? breath.ledger.dissolved / breath.ledger.oxygen
            : 0;
        const below =
          sea > 0 ? stock.map((amount, index) => (index === OXYGEN ? amount * sea : 0)) : null;
        return pulling === null
          ? { within: () => STILL, asked: () => 0 }
          : {
              within: (dissolved, least) => fledWithin(stock, pulling, dissolved, least, below),
              asked: () => wantedOf(stock, pulling)[DIOXIDE],
            };
      };
      const volatilesUnder =
        (deck: Deck) =>
        (dioxide: number | null, leaving?: number[]): Volatiles => ({
          glow: at.glow,
          distance: at.distance,
          pull: gravityOf(mass, radius),
          hue: at.hue,
          stock: stockAt(dioxide, leaving),
          pool: column * DAMP_LEAST,
          frozen: at.frozen,
          ...(at.risen < 1 ? { risen: at.risen } : {}),
          ...(at.poured || (pin?.frozen !== true && openBefore()) ? { open: true } : {}),
          ...(deck.deck > 0 ? deck : {}),
          ...(at.boil === undefined ? {} : { boil: at.boil }),
          well: gravityOf(mass, radius) * radius,
          ...(boiling ? { beneath: under, ...lagged } : {}),
          ...laidGiven(trap),
        });
      const place: Place = {
        sky: at.sky,
        host: at.host,
        lent: at.lent,
        fall: at.fall,
        mass,
        radius,
        steady: at.steady,
        water: open,
        salt: at.salt,
        bed,
        rise,
        flow,
        ...(biota === null || biota.ground === null ? {} : { ground: biota.ground }),
      };
      const darkened =
        cooled !== null &&
        cooled < at.light &&
        trap.frost === null &&
        litBy({ given: volatilesUnder(NO_DECK)(null), place }, cooled / at.light, null).frozen;
      const back = ((breath?.weathered ?? 0) + (breath?.heated ?? 0)) * (time - books.ledger.time);
      const solve = (over: Deck, from: Trap) => {
        const volatilesOf = volatilesUnder(over);
        return swungFor(
          at.ends,
          (tried) =>
            zonedFor(
              tried,
              {
                time,
                part: at.part,
                mass,
                radius,
                light: at.light,
                boil: at.boil ?? boilsAt(volatilesOf(null)),
              },
              open,
              flows,
              at.holding[DIOXIDE],
              volatilesOf,
              place,
              fleeing,
              at.rained,
              biota?.weathering ?? 1,
              buryingFor(biota, volatilesOf),
              back,
              breath?.redox,
              pin,
              time < freezing ? (melt?.mass ?? 0) : 0,
            ),
          place,
          from,
        );
      };
      const standing = at.boil === undefined || at.light < at.boil;
      const solved = deckedFor(
        (air) => (standing ? deckOver(() => at.sky, at.light, radius, at.hue, air) : NO_DECK),
        solve,
        darkened ? { ...trap, frost: FROZEN_OVER } : trap,
      );
      const sea = openHeld(solved.swung);
      return { ...solved, sea, place, column, flow, under, lag, breath, stockAt, bed };
    };
  type Read = ReturnType<ReturnType<typeof readOn>> & {
    turned?: Turns;
    breathed?: Breath;
  };
  interface Stepped {
    at: At;
    read: Read;
    turning: Turning | null;
    resting: Rest | null;
    closes: number | null;
    misses: Misses;
  }
  interface Taken extends Stepped {
    node: Then;
    drive: Driving;
  }
  const laidIn = (read: Read): Weathered | null =>
    read.breath?.lived && read.carbon !== null ? read.carbon.weathered : null;
  const waterOn = (
    read: (radius: number, found: Weathered | null, trap: Trap) => Read,
    first: Read,
    width: number,
    past: Trap,
    span: number,
  ): Read => {
    const leaving = rimeOnly(first.swung.frost);
    return layWater(
      first,
      past,
      (one) => one.zoned,
      laidIn,
      (found, state) =>
        read(width, found, {
          ...state,
          frost: state.bare === null || state.through ? past.frost : leaving,
        }),
      (one, from) => sharedAfter(one, from, span),
      leastLeft(first.place),
    );
  };
  const atOf = (node: Then): At => {
    const left = node.water - node.held;
    const open = left > RESIDUE * node.water ? left : 0;
    const glow = 4 * Math.PI * Real.pow(node.distance, 2) * node.light;
    const ice = node.water / node.mass;
    return {
      time: node.time,
      node,
      part: node.grown / share,
      mass: node.mass,
      open,
      steaming: node.steady ? open / node.mass : 0,
      gas: (makeupAt(node.grown).gas * lot.mass * node.grown) / node.mass,
      holding: holdingAt(node),
      glow,
      light: node.light,
      distance: node.distance,
      host: Math.max(0, node.light - node.lent - node.fall),
      lent: node.lent,
      fall: node.fall,
      hue: node.hue,
      boil: node.boil,
      steady: node.steady,
      ...icedAt(icedOver(ice, balanceHeat(glow, node.distance, 0)), node.time),
      salt: node.water > 0 ? (node.salt * open) / node.water : 0,
      sky: skyThen(node.time),
      ends: swingThen(node.time)?.ends(node.time) ?? null,
      rained: false,
      poured: node.poured,
      biota: biotaAt(node.time),
    };
  };
  const stepOf = (
    node: Then,
    drive: Drive,
    pin: Pin | null = null,
  ): Pick<Stepped, "at" | "read" | "misses"> => {
    const { made, misses } = missesWithheld(() => stepIn(node, drive, pin));
    const unmet: Misses = new Set(made.read.carbon?.unmet);
    return { ...made, misses: missesBoth(misses, unmet) };
  };
  const stepIn = (node: Then, drive: Drive, pin: Pin | null) => {
    const at = atOf(node);
    const read = readOn(at, drive, pin);
    const released = releasedAt(trapNow(), node.time);
    const start = { ...released, laid: heldSea(released, node.light >= node.boil, node.poured) };
    const steamed = node.light >= node.boil && node.steady ? at.open : 0;
    const aloftOf = (one: Read) => (steamIn(one.zoned.climate) * node.mass) / one.column;
    const first = fixedPoint(
      { used: steamed, read: read(widthUnder(node, steamed), null, start) },
      ({ read: one }) => {
        const used = aloftOf(one);
        return { used, read: read(widthUnder(node, used), null, start) };
      },
      ({ used, read: one }) => Math.abs(aloftOf(one) - used) <= WIDTH_LOST * node.mass,
      WIDTH_READS,
      "width",
    ).value.read;
    const span = movedOver(node.time);
    return { at, read: waterOn(read, first, first.place.radius, released, span) };
  };
  const surfaceOf = (
    node: Then,
    at: At,
    read: Read,
    flows: Flows,
    beneath: Beneath | null = null,
  ): Surface => {
    const span = node.time - books.ledger.time;
    const melted = shiftedFlows(flows, books.ledger.flows).melted;
    const laidNow = read.trap.laid === true;
    const throughKept = laidNow && read.trap.through;
    const lain = lastLaid()?.laid === true;
    const { climate, closing } = read.zoned;
    const freezes =
      laidNow &&
      !throughKept &&
      !lain &&
      beneath !== null &&
      closing < overturnOf(beneath, climate.heat, climate.air);
    return {
      since: node.time,
      heat: trim(climate.heat),
      sea: read.sea,
      air: trim(climate.air),
      water: trim(at.open),
      held: trim(node.held),
      ...talliedOf({
        gases: climate.gases,
        light: at.host + at.lent,
        hue: node.hue,
        weathered: read.carbon?.weathered ?? null,
        breath: read.breath,
        flow: read.flow,
        melt: span > 0 ? Math.max(0, melted) / span : 0,
        cycling: read.turned !== undefined,
      }),
      ...(read.turned === undefined
        ? {}
        : {
            turns: {
              ...read.turned,
              warm: trim(read.turned.warm),
              period: trim(read.turned.period),
            },
          }),
      ultraviolet: litAt(node.time, node.distance),
      ...(laidNow && !throughKept && read.carbon !== null
        ? {
            acidity: trim(
              read.carbon.unlimed === null
                ? dissolvedOf(
                    partialWith(climate, DIOXIDE, read.carbon.over),
                    read.carbon.soaked,
                    climate.heat,
                    read.carbon.charge,
                  ).read
                : readOf(read.carbon.soaked, read.carbon.unlimed),
            ),
          }
        : {}),
      ...(laidNow ? { laid: true } : {}),
      ...(throughKept ? { through: true } : {}),
      ...(freezes ? { freezes: true } : {}),
      ...(throughKept && read.trap.left < 1 ? { left: trim(read.trap.left) } : {}),
      ...trimmedBands(read.swung.bands),
    };
  };
  const trapAfter = (node: Then, { zoned, swung, trap, place }: Read, time: number): Trap => {
    const laid = trap.laid === true;
    return {
      frost: swung.frost,
      cold: zoned.cold,
      wet: zoned.wet,
      shift: zoned.shift,
      sunk: (cagedIn(swung.bands) * 4 * Math.PI * Real.pow(place.radius, 2)) / node.mass,
      coldAt: time,
      washing: zoned.rain === null ? null : washOf(zoned),
      sinking: washOf(zoned),
      laid,
      through: laid && trap.through,
      left: laid ? basined(trap) : trap.laid === false ? trap.left : 0,
      bare: null,
    };
  };
  const faceAt = (node: Then, { at, read }: Stepped, flows: Flows, time: number): Face => ({
    surface: surfaceOf(node, at, read, flows),
    trap: trapAfter(node, read, time),
  });
  interface Sounded extends Stepped, Sounding {
    carbon: Hoarding;
    face: Face | null;
  }
  const soundingOf = (node: Then, drive: Flowing, faces: Record<Side, Face | null>) => {
    const { coldAt } = books.trap;
    const faceOf = (one: Sounded | Side): Face | null => {
      if (typeof one === "string") {
        return faces[one];
      }
      one.face ??= faceAt(node, one, drive.flows, coldAt);
      return one.face;
    };
    return (carbon: number, beside: Sounded | Side, passed?: Passing): Sounded | null => {
      const pin = {
        carbon,
        turning: true,
        frozen: beside === "frozen",
        ...(passed === undefined ? {} : { passed }),
      };
      const { at, read, misses } = facing(faceOf(beside), () => stepOf(node, drive, pin));
      if (read.carbon === null || !at.holding[DIOXIDE]) {
        return null;
      }
      const { reach } = read.carbon;
      const { sea: open, carbon: booked } = read;
      const alone = { turning: null, resting: null, closes: null, face: null };
      const swollen = read.zoned.climate.swollen === true;
      return { at, read, misses, ...alone, open, swollen, reach, carbon: booked };
    };
  };
  const turnedOf = (
    node: Then,
    drive: Flowing,
    start: Start,
    faces: Record<Side, Face | null>,
    fallen = 1,
  ): Stepped | null => {
    const span = node.time - books.hoard.time;
    const { surface: laid, mantle, crust, store, organic } = books.hoard;
    const owned = laid + mantle + crust + store + organic + start.seat.carbon;
    if (!(span > 0 && owned > 0)) {
      return null;
    }
    const soundedAt = soundingOf(node, drive, faces);
    const whose = `a body of ${trim(node.mass)} kg at ${trim(site.orbit)} m, ${trim(node.time)} s old`;
    const bounds = { low: CARBON_LEAST * owned, high: owned };
    const found = branchesFrom(soundedAt, { ...start, span, whose }, bounds);
    if (found === null) {
      return null;
    }
    const { open, frozen, edges } = found;
    const starvedIn = ({ shares }: Passed) =>
      shares.frozen.some(({ time }, index) => time > 0 && frozen[index].carbon.outrun);
    const whole = passedOver(found, start.seat, span, ({ period }) =>
      phaseOf(node.time, period, lot.vigor),
    );
    const starved = starvedIn(whole);
    if (starved && !start.seat.open) {
      return null;
    }
    const { shares, seat } =
      starved && whole.cycle !== null
        ? passedOver({ ...found, balance: "frozen" }, start.seat, span)
        : whole;
    const cycle = starved ? null : whole.cycle;
    if (strayed(found, seat)) {
      return null;
    }
    const parts = [
      ...shares.open.map((share, index) => ({ one: open[index], ...share })),
      ...shares.frozen.map((share, index) => ({ one: frozen[index], ...share })),
    ]
      .filter(({ time }) => time > 0)
      .map(({ one, time, change }) => ({ one, share: time / span, change }));
    const [thawed, closed] = [true, false].map((open) => {
      const own = parts.filter(({ one }) => one.open === open);
      return {
        asked: own.reduce((sum, { one, share }) => sum + share * one.carbon.asked, 0),
        taken: own.reduce(
          (sum, { one, share, change }) =>
            sum + share * (one.carbon.brought - books.hoard.surface) - change,
          0,
        ),
      };
    });
    const drewOf = (own: typeof thawed, other: typeof thawed) =>
      own.asked > 0 ? (own.taken + (other.asked > 0 ? 0 : other.taken)) / own.asked : 0;
    const [drewOpen, drewFrozen] = [drewOf(thawed, closed), drewOf(closed, thawed)];
    const breathing = parts.flatMap(({ one, share }) =>
      one.read.breath === null ? [] : [{ share, value: one.read.breath }],
    );
    const mean = breathing.length === 0 ? null : mixedOf(breathing);
    const ledger =
      mean === null ? undefined : { ...mean.ledger, time: node.time, flows: drive.flows };
    const fled = parts[0].one.read.fled.map((_, gas) =>
      parts.reduce((sum, { one, share }) => sum + share * one.read.fled[gas], 0),
    );
    const { open: warm, carbon } = seat;
    const beside = stoodBeside(warm ? open : frozen, seat);
    const told = soundedAt(carbon, beside, { ledger, fled });
    const shown = told !== null && told.open === warm && !leapt(beside, told) ? told : beside;
    const mixed = mixedOf(
      parts.map(({ one, share }) => ({
        share,
        value: stocksOf(one.carbon.booked(one.open ? drewOpen : drewFrozen)),
      })),
    );
    const { hoard } = shown.carbon;
    const under = hoard.surface > 0 ? (mixed.surface * hoard.under) / hoard.surface : 0;
    const spanOf = (side: Share[]) => side.reduce((sum, { time }) => sum + time, 0);
    const warmth = spanOf(shares.open) / span;
    const nearestIn = (side: Sounded[], carbon: number) =>
      side.reduce((near, one) =>
        Math.abs(one.reach.carbon - carbon) < Math.abs(near.reach.carbon - carbon) ? one : near,
      );
    const midOf = (side: Sounded[], passed: Share[]) => {
      const held = passed.reduce((sum, { time }, at) => sum + time * side[at].reach.carbon, 0);
      return nearestIn(side, held / spanOf(passed));
    };
    const spells = [
      { warm: true, share: warmth, side: open, passed: shares.open },
      { warm: false, share: 1 - warmth, side: frozen, passed: shares.frozen },
    ].flatMap(({ warm, share, side, passed }) =>
      cycle === null || !(spanOf(passed) > 0)
        ? []
        : [{ warm, share, face: faceAt(node, midOf(side, passed), drive.flows, node.time) }],
    );
    const other = spells.find(({ warm }) => warm !== shown.open)?.face;
    const turns = seat.held || spells.length > 1;
    const dioxideAt = (carbon: number) =>
      partialOf(faceAt(node, nearestIn(frozen, carbon), drive.flows, node.time).surface, DIOXIDE);
    return {
      at: shown.at,
      misses: parts.reduce((misses, { one }) => missesBoth(misses, one.misses), shown.misses),
      read: {
        ...shown.read,
        fled,
        carbon: { ...shown.carbon, hoard: { ...hoard, ...mixed, under }, fallen },
        breath:
          shown.read.breath === null || ledger === undefined
            ? shown.read.breath
            : { ...shown.read.breath, ledger },
        ...(mean === null || ledger === undefined ? {} : { breathed: { ...mean, ledger } }),
        ...(cycle === null || !turns
          ? {}
          : {
              turned: {
                warm: warmth,
                period: cycle.period,
                dioxide: { froze: dioxideAt(edges.low), thawed: dioxideAt(edges.high) },
                drawn: mixedOf(
                  parts.map(({ one, share }) => ({ share, value: one.carbon.weathered })),
                ),
                ...(other === undefined ? {} : { other: settingOf(other.surface) }),
              },
            }),
      },
      resting:
        cycle === null && !starved && (!shown.open || found.balance === "open")
          ? { open: shown.open, face: faceAt(node, shown, drive.flows, node.time) }
          : null,
      closes:
        cycle === null && !seat.open && start.seat.open
          ? books.hoard.time + spanOf(shares.open)
          : null,
      turning:
        cycle === null
          ? null
          : {
              ...edges,
              open: faceAt(node, open[open.length - 1], drive.flows, node.time),
              frozen: faceAt(node, frozen[0], drive.flows, node.time),
              seat,
              spells: spells.map(({ share, face }) => ({ share, face })),
            },
    };
  };
  const holds = (node: Then, drive: Flowing, plain: Stepped): boolean => {
    const { carbon, zoned } = plain.read;
    if (carbon === null || searched !== "found") {
      return false;
    }
    const face = faceAt(node, plain, drive.flows, books.trap.coldAt);
    const pin = { carbon: carbon.hoard.surface, turning: true };
    const { read } = facing(face, () => stepOf(node, drive, pin));
    return read.sea && Math.abs(read.zoned.climate.heat - zoned.climate.heat) < HOLDS_NEAR;
  };
  const passedOf = (node: Then, drive: Flowing, placed: boolean): Stepped => {
    const { turning, resting } = books;
    if (resting !== null) {
      const { open, face } = resting;
      const seat = { open, carbon: books.hoard.surface, held: false };
      const cold = open ? COLDER * seat.carbon : seat.carbon;
      const start = { seat, edges: null, cold, rises: !open };
      const sides = open ? { open: face, frozen: null } : { open: null, frozen: face };
      const rested = turnedOf(node, drive, start, sides);
      if (rested !== null && (!open || rested.resting?.open === true)) {
        return rested;
      }
    }
    if (turning !== null) {
      const { seat, low, high } = turning;
      const start = { seat, edges: { low, high }, cold: COLDER * low, rises: true };
      const turned = turnedOf(node, drive, start, turning);
      if (turned !== null) {
        return turned;
      }
    }
    const open = turning?.seat.open ?? ((regimeNow ?? 0) & OPEN_HELD) > 0;
    const face = turning === null ? null : turning[open ? "open" : "frozen"];
    searched = null;
    const plain = {
      ...facing(face, () => stepOf(node, drive)),
      turning: null,
      resting: null,
      closes: null,
    };
    const { carbon, sea } = plain.read;
    if (
      turning !== null ||
      regimeNow === null ||
      carbon === null ||
      (placed && !open) ||
      (sea === open && (searched === null || holds(node, drive, plain)))
    ) {
      return plain;
    }
    const seat = { open, carbon: books.hoard.surface, held: false };
    const other = sea ? null : faceAt(node, plain, drive.flows, books.trap.coldAt);
    const faces = open ? { open: null, frozen: other } : { open: other, frozen: null };
    const cold = open ? COLDER * Math.min(carbon.hoard.surface, seat.carbon) : seat.carbon;
    const leaves = open && !sea;
    const lost = searched === "lost";
    const start = { seat, edges: null, cold, leaves };
    const turned = turnedOf(node, drive, start, faces, carbon.fallen);
    if (turned === null) {
      return plain;
    }
    const falls = open && sea && !turned.read.sea;
    const stands = turned.turning === null && (turned.read.sea || falls);
    const kept = falls || lost || !differs({ node, ...turned });
    return (placed ? stands : kept) ? turned : plain;
  };
  const commit = (node: Then, at: At, read: Read, degassed: number) => {
    const {
      zoned,
      given,
      carbon,
      fled: leaving,
      swung,
      place,
      column,
      lag,
      breath,
      stockAt,
    } = read;
    const held = at.holding;
    const { radius } = place;
    if (carbon !== null) {
      books.hoard = carbon.hoard;
      for (const audit of audits) {
        audit(books.hoard, read.breathed ?? breath, books.ledger);
      }
    }
    if (breath !== null) {
      books.ledger = {
        ...breath.ledger,
        oxygen: held[OXYGEN] ? breath.ledger.oxygen * (1 - leaving[OXYGEN]) : 0,
        dissolved: breath.ledger.dissolved * (1 - leaving[OXYGEN]),
      };
    }
    stockAt(null).forEach((amount, index) => {
      const own = index === OXYGEN || index === METHANE || (index === DIOXIDE && carbon !== null);
      if (HEAVY[index] && !own) {
        books.fled[index] += (leaving[index] * amount * node.mass) / column;
      }
    });
    if (!held[NITROGEN] && node.time >= freezing) {
      const given = nitrogenOf(degassed, at.part, column, node.mass);
      books.fled[NITROGEN] = (given * node.mass) / column;
    }
    books.escaped = walk.nodes.length;
    books.trap = trapAfter(node, read, node.time);
    books.stood = standingOn(node.mass, radius);
    books.reading = zoned.frozen ? { given, place, light: node.light } : null;
    bedNow = read.bed;
    if (swung.bands.flooded > 0) {
      walk.wet();
    }
    if (lag !== undefined && node.arose !== null && node.arose > freezing) {
      const { lag: _, beneath, ...settling } = given;
      const steady = beneath === undefined ? {} : { beneath: uncrowned(beneath) };
      const { heat } = climateOf({ ...settling, ...steady, shift: zoned.shift });
      if (Math.abs(heat - zoned.climate.heat) > LAGGING * heat) {
        walk.warming();
      }
    }
  };
  const keptOf = (at: At, read: Read, makeup: Makeup, surface: Surface | null): Kept => {
    const { climate, rain } = read.zoned;
    const { bright } = climate;
    const { radius } = read.place;
    const laidNow = read.trap.laid === true;
    const steamy = at.boil !== undefined && at.light >= at.boil;
    return {
      ...makeup,
      radius,
      climate,
      bands: read.swung.bands,
      winter: read.swung.winter,
      rain: rain ?? undefined,
      limb:
        bright !== undefined
          ? limbOf({
              ...climate,
              mass: makeup.mass,
              radius,
              sent: (at.light * (1 - bright)) / 4,
              hue: at.hue,
              boiled: steamy,
              beneath: read.under,
              ...(read.lag === undefined ? {} : { lag: read.lag }),
            })
          : null,
      giving: read.carbon?.giving ?? 0,
      weathered: read.carbon?.weathered ?? null,
      steady: at.steady,
      laid: laidNow,
      through: laidNow && read.trap.through,
      breath: read.breath,
      surface,
    };
  };
  const bodyAt = (gone: number, held: number) => {
    const lost = water - gone > WIDTH_LOST * 1e-9 * born ? gone : Math.max(gone, water);
    const mass = born - lost;
    const after = (share: number) => (mass > 0 ? (share * born) / mass : 0);
    const iron = after(framing.iron);
    const rock = after(framing.rock);
    const gas = after(drawn);
    const ice = mass > 0 ? Math.max(0, water - lost) / mass : 0;
    const open = mass > 0 ? Math.max(0, ice - held / mass) : 0;
    const standingAs = (heft: number, shares: Parameters<typeof radiusOf>[1]) =>
      fluid ? radiusOf(heft, shares) : solidOf(heft * (1 - shares.gas), shares).radius;
    const wide =
      lost > WIDTH_LOST * born ? standingAs(mass, { iron, rock, ice, gas }) : framing.radius;
    const over = (aloft: number) =>
      aloft > WIDTH_LOST
        ? standingAs(mass * (1 - aloft), {
            iron: iron / (1 - aloft),
            rock: rock / (1 - aloft),
            ice: Math.max(0, ice - aloft) / (1 - aloft),
            gas: gas / (1 - aloft),
          })
        : wide;
    return {
      makeup: { mass, iron, rock, ice, gas, held },
      open,
      steaming: vaporStands(mass, wide, bare) ? open : 0,
      frozen: icedOver(ice, bare),
      over,
    };
  };
  const plainly = (makeup: Makeup, radius: number, climate: Climate, steady: boolean): Kept => ({
    ...makeup,
    radius,
    climate,
    bands: null,
    winter: undefined,
    rain: undefined,
    limb: null,
    giving: 0,
    weathered: null,
    steady,
    laid: false,
    through: false,
    breath: null,
    surface: null,
  });
  const loneOf = (gone: number): Kept => {
    const { makeup, steaming, frozen, over } = bodyAt(gone, frozenHeld);
    const { mass } = makeup;
    const steady = steaming > 0;
    if (!(mass > 0)) {
      const climate = { air: 0, gases: [...STAYING], heat: bare, dark: inner, passed: 1 };
      return plainly(makeup, 0, climate, steady);
    }
    if (fluid) {
      return plainly(makeup, over(0), envelopeOf(mass, glow, site.distance, inner), steady);
    }
    const climateAt = (radius: number) => {
      const column = columnOf(mass, radius);
      const given = {
        glow,
        distance: site.distance,
        pull: gravityOf(mass, radius),
        hue,
        stock: stockOf(
          books.trap,
          column,
          steaming,
          makeup.gas,
          ventedOf(1, mass),
          null,
          nitrogenOf(EARTH_DEGASSED, 1, column, mass),
          holding,
          null,
          STAYING,
        ),
        pool: column * DAMP_LEAST,
        frozen,
        well: gravityOf(mass, radius) * radius,
        flow: decay / (4 * Math.PI * Real.pow(radius, 2)),
      };
      const coldest = loneCold(sky) * climateOf(given).heat;
      return climateOf({ ...given, cold: coldest });
    };
    const narrow = over(0);
    const { radius, climate } = fixedPoint(
      { used: 0, radius: narrow, climate: climateAt(narrow) },
      ({ radius, climate }) => {
        const used = steamIn(climate) / columnOf(mass, radius);
        const wider = over(used);
        return { used, radius: wider, climate: climateAt(wider) };
      },
      ({ used, radius, climate }) =>
        Math.abs(steamIn(climate) / columnOf(mass, radius) - used) <= WIDTH_LOST,
      WIDTH_READS,
      "width",
    ).value;
    return plainly(makeup, radius, climate, steady);
  };
  const keptFrom = (drive: Drive): Kept => {
    const { makeup, open, steaming, frozen, over } = bodyAt(lostNow, heldNow);
    const { mass, ice } = makeup;
    if (fluid) {
      return plainly(makeup, over(0), envelopeOf(mass, glow, site.distance, inner), steaming > 0);
    }
    const node = past?.nodes.at(-1);
    const at: At = {
      time: site.star.age,
      node,
      part: 1,
      mass,
      open: open * mass,
      steaming,
      gas: makeup.gas,
      holding,
      glow,
      light: lightAt(glow, site.distance),
      distance: site.distance,
      host: framing.light - site.lent,
      lent: site.lent,
      fall: Math.max(0, glow / (4 * Math.PI * Real.pow(site.distance, 2)) - framing.light),
      hue,
      boil: node?.boil,
      steady: steaming > 0,
      ...icedAt(frozen, site.star.age),
      salt: ice > 0 ? (SEA_SALT * water * open) / ice : 0,
      sky,
      ends: swinging?.ends(site.star.age) ?? null,
      rained: true,
      poured: node?.poured ?? false,
      biota: biotaAt(site.star.age),
    };
    const read = readOn(at, drive);
    const released = releasedAt(trapNow(), site.star.age);
    const steamy = at.boil !== undefined && at.light >= at.boil;
    const start = { ...released, laid: heldSea(released, steamy) };
    const steamed = steamy ? steaming : 0;
    const aloftOf = (one: Read) => steamIn(one.zoned.climate) / columnOf(mass, one.place.radius);
    const first = fixedPoint(
      { used: steamed, read: read(over(steamed), null, start) },
      ({ read: one }) => {
        const used = aloftOf(one);
        return { used, read: read(over(used), null, start) };
      },
      ({ used, read: one }) => Math.abs(aloftOf(one) - used) <= WIDTH_LOST,
      WIDTH_READS,
      "width",
    ).value.read;
    const span = movedOver(site.star.age);
    return keptOf(at, waterOn(read, first, first.place.radius, released, span), makeup, null);
  };
  const closing: Pick<Taken, "node" | "at" | "read">[] = [];
  const ageOf = (node: Then, drive: Drive, flows: Flows): Kept => {
    const { at, read } =
      aged !== null && aged.node === node && sameDrive(aged.drive, drive)
        ? aged
        : passedOf(node, { ...drive, flows }, false);
    closing.splice(0, 1, { node, at, read });
    const { mass } = node;
    const after = (share: number) => (share * born) / mass;
    const makeup = {
      mass,
      iron: after(framing.iron),
      rock: after(framing.rock),
      ice: node.water / mass,
      gas: after(drawn),
      held: node.held,
    };
    return keptOf(at, read, makeup, surfaceOf(node, at, read, flows));
  };
  const lostFirst = Math.min(water, past?.lost ?? 0);
  const settledOnce = loneOf(lostFirst);
  const left = brought?.inner ?? null;
  const innerOf = (): Physics => ({
    ...bodyOf(settledOnce, null),
    mass: born,
    iron: framing.iron,
    rock: framing.rock,
    ice: water / born,
    gas: drawn,
    radius: framing.radius,
    heat: LYING_HEAT,
    air: 0,
    gases: [],
  });
  const mixedNow = (): Mixed => {
    const before = lastLaid();
    const node = walk.nodes[walk.nodes.length - 1];
    if (before?.gases === undefined || node === undefined) {
      return UNMIXED;
    }
    const weight = before.air / books.stood.press;
    const weighed = (index: number) => (before.gases?.[index] ?? 0) * weight;
    return {
      oxygen: weighed(OXYGEN),
      nitrogen: weighed(NITROGEN),
      carbon: weighed(DIOXIDE),
    };
  };
  const walk = walkOf(
    grownAs,
    course,
    record,
    detail,
    tippingAt,
    seepAt,
    mixedNow,
    lastingOver,
    openingAt,
    widthOf,
    null,
    brought,
  );
  const handedAt = Math.min(course.done, site.star.age);
  const handed = grownAt(handedAt);
  const warmedNow = (): Pick<Molten, "fresh" | "warmed" | "grew"> => {
    if (handed === null) {
      return {};
    }
    const { rock, iron, loose, flow, open } = handed;
    const ice = trim(course.warmed?.(handedAt).ice ?? 0);
    const hours = [begunAt(course), ...walk.times, walk.endOf(site.star.age), handedAt];
    const grew = [...new Set(hours)]
      .sort((one, other) => one - other)
      .map(grownAt)
      .filter((each) => each !== null);
    return {
      fresh: true,
      warmed: { rock, iron, loose, ice, ...(open ? {} : { flow }) },
      grew,
    };
  };
  const molten: Molten = {
    from: course.done,
    to: frozenAt(course),
    ...warmedNow(),
    ...(melted === undefined || left === null
      ? {}
      : { share: trim(melted), left: trimmedInner(left) }),
  };
  const moltenNow: Molten = {
    ...molten,
    from: trim(molten.from),
    to: Math.min(trim(molten.to), site.star.age),
  };
  const tellsMolten =
    moltenNow.fresh !== undefined || moltenNow.left !== undefined || moltenNow.to > moltenNow.from;
  const walkTo = (
    time: number,
    held: number,
    flows: Flows,
    rise: number,
    beneath: Beneath | undefined,
  ) => {
    const node = walk.nodes[walk.nodes.length - 1];
    const next = walk.times[walk.nodes.length];
    books.sinkAhead =
      node === undefined || next === undefined
        ? () => 0
        : (given) => {
            const open = Math.max(0, node.water - held);
            const { radius } = books.stood;
            const bed = bedNow ?? rockBedOf(node.mass, radius, false, 0);
            const freed = { grown: node.grown, freed: node.freed + given };
            const { mass } = node;
            const breath = breathAt(books.trap, next, freed, flows, mass, radius, open, rise, bed);
            return breath.sink + PYRITE_OXYGEN * breath.pyrite;
          };
    const open = books.turning !== null || openBefore();
    walk.to(time, held, beneath, books.surfaces.length === 0 ? undefined : open);
  };
  let drove: Drove | null = null;
  let droveBefore: Drove | null = null;
  let regimeNow: number | null = null;
  let turnedEarly = false;
  let cutBehind: number | null = null;
  let cutLast: number | null = null;
  let cutOpen: number | null = null;
  const cutTimes = new Set<number>();
  const placed = new Set<number>();
  const outdated = new Set<number>();
  let closingStep: { from: number; by: number } | null = null;
  let floored: { end: number; floor: number } | null = null;
  let falling: Falling | null = null;
  let beyondAge = false;
  let settled: "walked" | "unwalked" | null = null;
  const regimeOf = ({ node, at, read }: Pick<Taken, "node" | "at" | "read">): number => {
    const laid = read.trap.laid === true;
    const { flooded } = read.swung.bands;
    return (
      (laid ? 1 : 0) +
      (laid && read.trap.through ? 2 : 0) +
      (flooded > 0 ? 4 : 0) +
      (read.sea ? OPEN_HELD : 0) +
      (read.swung.bands.facing && read.sea && read.zoned.climate.heat > FREEZING ? WARM_HELD : 0) +
      (at.open >= DAMP_LEAST * at.mass && node.light >= node.boil ? BOILS_HELD : 0)
    );
  };
  const differs = (taken: Pick<Taken, "node" | "at" | "read" | "turning">): boolean => {
    const apart = regimeOf(taken) ^ (regimeNow ?? 0);
    const turns = taken.turning !== null || books.turning !== null;
    return (turns ? apart & BOILS_HELD : apart) !== 0;
  };
  const driveAt = (time: number, aimed: number, now: Driving): Driving => {
    const driven = drivenBy(time, aimed, now);
    const grown = grownAt(time);
    return grown === null
      ? driven
      : {
          ...driven,
          mantle: grown.rock,
          rise: riseOf(grown.rock, driven.ground.plates),
          beneath: beneathGiving(grown.flow, grown.rock),
        };
  };
  const drivenBy = (time: number, aimed: number, now: Driving): Driving => {
    const before = lastLaid();
    const plates = before === undefined ? now.ground.plates : platesOf(before);
    const plated =
      plates === now.ground.plates
        ? now
        : {
            ...now,
            rise: riseOf(now.mantle, plates),
            ground: { ...now.ground, plates },
          };
    if (drove === null || !(time < aimed) || !(aimed > drove.time)) {
      return plated;
    }
    const { degassed, held, flows, power, mantle, piped, beneath } = droveBetween(
      droveBefore,
      drove,
      droveOf(aimed, now),
      Math.max(time, drove.time),
    );
    return {
      ...plated,
      degassed,
      held,
      flows,
      power,
      mantle,
      beneath,
      rise: riseOf(mantle, plates),
      ground: { plates, piped },
    };
  };
  const walkOne = (time: number, drive: Driving): Then => {
    books.degassing = drive.degassed;
    walkTo(time, drive.held, drive.flows, drive.rise, drive.beneath ?? undefined);
    return walk.nodes[walk.nodes.length - 1];
  };
  const triedAt = (time: number, drive: Driving): Taken => {
    const node = walkOne(time, drive);
    return { node, drive, ...passedOf(node, drive, true) };
  };
  const deepUnder = ({ node, read }: Taken, { sea, water }: Surface): number => {
    const { heat } = read.zoned.climate;
    const { mass, radius } = read.place;
    const from = Math.max(books.laidDeep, LYING_HEAT);
    if (sea !== true || node.time <= freezing || heat <= from) {
      return heat;
    }
    const steam = (columnOf(mass, radius) * water) / mass;
    const given = read.flow * (node.time - books.laidAt);
    const stood = Math.min(heat, books.laidHeat);
    return stood > from ? soakedBy(steam, gravityOf(mass, radius), from, stood, given) : from;
  };
  const committed = (taken: Taken) => {
    const { node, at, read, drive, misses } = taken;
    missesAgain(misses);
    for (const listener of listeners) {
      const { open = null, frozen = null } = books.turning ?? {};
      const own = soundingOf(node, drive, { open, frozen });
      const sound = (carbon: number, beside: Side | Sounding) =>
        own(carbon, beside as Side | Sounded);
      const land = read.zoned.rain?.land ?? [];
      listener({ time: node.time, carbon: books.hoard.surface, land, sound });
    }
    const surface = surfaceOf(node, at, read, drive.flows, drive.beneath);
    commit(node, at, read, drive.degassed);
    books.surfaces.push(surface);
    books.laidDeep = deepUnder(taken, surface);
    books.laidAt = node.time;
    books.laidHeat = read.zoned.climate.heat;
    books.laidSteam = steamIn(read.zoned.climate);
    walk.ahead();
    droveBefore = drove;
    drove = droveOf(node.time, drive);
    books.turning = taken.turning;
    books.resting = taken.resting;
    regimeNow = regimeOf({ node, at, read });
  };
  const locate = (
    mark: WalkMark,
    start: number,
    until: number,
    floor: number,
    aimed: number,
    now: Driving,
    met: Taken,
    end: number,
  ): { events: number[]; first: Taken | null } => {
    const kept = { degassing: books.degassing, sinkAhead: books.sinkAhead };
    const leftOf = ({ read }: Taken) => read.carbon?.hoard.surface ?? 0;
    const stood = books.hoard.surface;
    const left = new Map([
      [start, stood],
      [until, leftOf(met)],
    ]);
    const sealing = ((regimeNow ?? 0) & OPEN_HELD) > 0 && (regimeOf(met) & OPEN_HELD) === 0;
    const tries = new Map<number, Taken>();
    const takenAt = (time: number) => {
      walk.back(mark);
      walk.times.splice(walk.nodes.length, 0, time);
      const taken = triedAt(time, driveAt(time, aimed, now));
      left.set(time, leftOf(taken));
      tries.set(time, taken);
      return taken;
    };
    const turned = (time: number) => time >= until || differs(takenAt(time));
    const halvedTo = (
      low: number,
      high: number,
      width: number,
      sure: (time: number) => boolean | null,
    ) => {
      let [under, over] = [low, high];
      for (let rounds = 0; over - under > width; rounds++) {
        if (rounds === EVENT_HALVINGS) {
          return { under, over, pending: null, missed: true };
        }
        const at = Number.isFinite(over) ? (under + over) / 2 : 2 * under;
        const there = sure(at);
        if (there === null) {
          return { under, over, pending: at, missed: false };
        }
        [under, over] = there ? [under, at] : [at, over];
      }
      return { under, over, pending: null, missed: false };
    };
    const { closes } = met;
    const between = (low: number, high: number, width: number, early: boolean) => {
      let [calm, turn] = [low, Math.min(high, until)];
      let aims = closes === null ? 0 : 2;
      let guessing = early;
      for (;;) {
        const known = (time: number) => (time <= calm ? false : time >= turn ? true : null);
        const { under, over, pending, missed } = halvedTo(low, high, width, known);
        if (pending === null) {
          if (missed) {
            missedAt("event");
          }
          return { under, over };
        }
        const lowest = guessing
          ? halvedTo(low, high, width, (time) => known(time) ?? true).over
          : Number.NaN;
        guessing = false;
        const beside =
          closes !== null && aims > 0
            ? halvedTo(low, high, width, (time) => known(time) ?? time >= closes)
            : null;
        aims -= 1;
        const time =
          [beside?.over, beside?.under, lowest].find(
            (at) => at !== undefined && at > calm && at < turn,
          ) ?? pending;
        [calm, turn] = turned(time) ? [calm, time] : [time, turn];
      }
    };
    let { under, over: high } = between(start, end, floor, turnedEarly);
    turnedEarly = under === start;
    for (let round = 0; sealing && round < SEALING_ROUNDS; round++) {
      const lying = left.get(under) ?? 0;
      const lost =
        under > start ? stood - lying : lying - (left.get(high) ?? leftOf(takenAt(high)));
      const span = under > start ? under - start : high - under;
      const width = lost > 0 ? (SEALING_LOSES * lying * span) / lost : floor;
      ({ under, over: high } = between(under, high, width, false));
    }
    walk.back(mark);
    books.degassing = kept.degassing;
    books.sinkAhead = kept.sinkAhead;
    const last = sealing && under > start ? [under] : [];
    closingStep = last.length > 0 ? { from: under, by: high } : closingStep;
    const events = high > start && high < until ? [...last, high] : last;
    return { events, first: tries.get(events[0]) ?? null };
  };
  const advance = (
    target: number,
    aimed: number,
    now: Driving,
    ends: "kept" | "tried" | null,
  ): Taken | null => {
    let located: number | null = cutOpen === null ? cutLast : null;
    let fell: number | null = null;
    let solved: Taken | null = null;
    const passed = new Set(walk.times.slice(walk.nodes.length).filter((time) => time < aimed));
    while (walk.nodes.length < walk.times.length && walk.times[walk.nodes.length] <= target) {
      const time = walk.times[walk.nodes.length];
      const start = walk.nodes[walk.nodes.length - 1]?.time;
      const drive = driveAt(time, aimed, now);
      const mark = walk.mark();
      const node = walkOne(time, drive);
      const ending = ends !== null && time === aimed;
      cutOpen = cutOpen !== null && time < cutOpen ? cutOpen : null;
      if (time === walk.frozen && passed.has(time)) {
        now = { ...now, held: node.held };
      }
      if (passed.has(time) || (!ending && lastLaid()?.since === node.time)) {
        continue;
      }
      const degassing = books.degassing;
      const { sinkAhead } = books;
      const again: Taken | null = solved?.node.time === time ? solved : null;
      solved = null;
      let tried =
        again === null
          ? { node, drive, ...passedOf(node, drive, placed.has(time)) }
          : { ...again, node };
      const fallen = tried.read.carbon?.fallen ?? 1;
      const told = settled !== null && time === site.star.age;
      if (!told && time !== fell && time !== located && start !== undefined && fallen < FALL_SOON) {
        const next: Falling = fallingBy(falling, {
          from: start,
          soon: Math.max((1 + 2 * SWITCHING) * start, start + fallen * (walk.endOf(time) - start)),
          stood: books.hoard.surface,
        });
        const { soon } = next;
        if (soon > start && soon < time) {
          falling = next;
          walk.back(mark);
          Object.assign(books, { degassing, sinkAhead });
          fell = soon;
          for (const turn of [...placed].filter((each) => each > start)) {
            outdated.add(turn);
            located = null;
          }
          cutTimes.add(soon);
          walk.times.splice(walk.nodes.length, 0, soon);
          continue;
        }
      }
      if (outdated.has(time)) {
        walk.back(mark);
        Object.assign(books, { degassing, sinkAhead });
        while (outdated.delete(walk.times[walk.nodes.length])) {
          const [turn] = walk.times.splice(walk.nodes.length, 1);
          placed.delete(turn);
          cutTimes.delete(turn);
        }
        continue;
      }
      if (
        !told &&
        !placed.has(time) &&
        time !== located &&
        start !== undefined &&
        regimeNow !== null
      ) {
        if (differs(tried)) {
          const end = Math.min(
            walk.endOf(time),
            closingStep?.from === start ? closingStep.by : Number.POSITIVE_INFINITY,
          );
          const floor: number =
            floored?.end === end ? floored.floor : eventFloor(end - start, detail);
          const { events, first } = locate(mark, start, time, floor, aimed, now, tried, end);
          if (events.length > 0) {
            solved = first;
            floored = { end, floor };
            located = events[events.length - 1];
            for (const event of events) {
              cutTimes.add(event);
              placed.add(event);
            }
            walk.times.splice(walk.nodes.length, 0, ...events);
            continue;
          }
          tried = { ...tried, node: walkOne(time, drive) };
        }
      }
      const cuts = ends !== "kept" && time < aimed && time !== cutLast;
      if (beyondAge && time >= site.star.age && !cuts) {
        walk.back(mark);
        Object.assign(books, { degassing, sinkAhead });
        walk.settle(time);
        beyondAge = false;
        settled = start === undefined ? "unwalked" : "walked";
        cutBehind = start ?? null;
        return null;
      }
      if (ending && ends === "kept") {
        return tried;
      }
      if (ending || cuts) {
        walk.back(mark);
        Object.assign(books, { degassing, sinkAhead });
        cutBehind = cuts ? time : null;
        cutLast = cuts ? time : cutLast;
        cutOpen = cuts && !differs(tried) ? time : null;
        return null;
      }
      committed(tried);
    }
    return null;
  };
  const reckon = (
    time: number,
    degassed: number,
    held: number,
    flows: Flows,
    rise: number,
    power: number,
    beneath: Beneath,
    ground: Ground,
  ): Surface => {
    const { age } = site.star;
    if (settled !== null && time >= age) {
      cutBehind = null;
      return books.surfaces[books.surfaces.length - 1];
    }
    const ends = !beyondAge && time >= age ? "tried" : null;
    const lived = walk.times[Math.max(0, walk.times.length - (beyondAge ? 1 : 2))];
    const reached = walk.times.findLast((each) => each <= time) ?? time;
    const beside = time + SWITCHING * (time - begun);
    const cut = walk.times.some((each) => each >= reached && each <= beside && cutTimes.has(each));
    const near = Math.min(cut ? reached : beside, cutOpen ?? Number.POSITIVE_INFINITY);
    const target = Math.max(Math.min(near, lived), walk.times[0]);
    const aimed = ends === null ? (walk.times.findLast((each) => each <= target) ?? target) : age;
    const now = { degassed, held, flows, rise, power, beneath, ground, mantle: beneath.rock };
    cutBehind = null;
    advance(ends === null ? target : age, aimed, now, ends);
    if (settled === "unwalked") {
      settled = "walked";
      return reckon(time, degassed, held, flows, rise, power, beneath, ground);
    }
    return books.surfaces[books.surfaces.length - 1];
  };
  const mantleHere = (): Mantle | null => {
    if (books.mantle === undefined) {
      const { mass, iron, rock } = innerOf();
      books.mantle = mantleOf(solidOf(mass * (iron + rock), { iron, rock, ice: 0 }).layers);
    }
    return books.mantle;
  };
  const bornWhole: Whole = {
    mass: gathered.mass,
    radius: radiusOf(gathered.mass, gathered),
    frozen: frozenAt(course),
  };
  const bodyOf = (made: Kept, vent: Vent | null): Physics => {
    const year = yearOf(site.orbit, site.around.mass + made.mass);
    const leg = legAt(record, site.star.age);
    const lock = site.tied
      ? trim(leg.lock?.(site.star.age) ?? 1)
      : leg.kept || lot.free === null
        ? 1
        : undefined;
    return {
      ...(detail === 1 ? {} : { detail }),
      ...(vent === null ? {} : { vent }),
      ...(vent !== null || fluid || !tellsMolten ? {} : { molten: moltenNow }),
      ...(site.pulls === undefined ? {} : { pulls: site.pulls }),
      ...(site.pulls === undefined || site.tied ? {} : { laid: site.stretch }),
      ...(lock === undefined ? {} : { lock }),
      ...(made.bands === null ? {} : { bands: trimmedBands(made.bands) }),
      ...(made.winter === undefined ? {} : { winter: trimmedWinter(made.winter) }),
      ...(made.rain === undefined ? {} : { rain: trimmedRain(made.rain) }),
      ...(made.limb === null ? {} : { limb: trimmedLimb(made.limb) }),
      ...(made.climate.radiant === undefined ? {} : { radiant: made.climate.radiant }),
      ...(vent === null || vent.past.length === 0 || living !== null
        ? {}
        : {
            biota: trimmedLineage(
              lineageOf(
                lot,
                [...earlier, ...vent.past],
                vent.past[vent.past.length - 1].since,
                blows,
              ),
            ),
          }),
      ...(site.hot ? { hot: true } : {}),
      ...(lot.decay === undefined ? {} : { decay: lot.decay }),
      ...(lot.thorium === undefined ? {} : { thorium: lot.thorium }),
      ...(lot.potassium === undefined ? {} : { potassium: lot.potassium }),
      ...(lot.parted === undefined || lot.parted >= 1
        ? {}
        : { parting: { core: 0, metal: lot.parted, rock: lot.parted, ice: lot.parted } }),
      sulfur: lot.sulfur,
      ...(lot.silicon > 0 ? { silicon: lot.silicon } : {}),
      mass: made.mass,
      radius: made.radius,
      iron: made.iron,
      rock: made.rock,
      ice: made.ice,
      gas: made.gas,
      lost: gathered.mass - made.mass,
      whole: bornWhole,
      ...(brought === undefined ? {} : { before: brought.before, remade: begun }),
      heat: made.climate.heat,
      coldest: made.climate.heat,
      hottest: made.climate.heat,
      glow: fluid ? glowOf(made.radius, inner) : 0,
      light,
      air: made.climate.air,
      gases: made.climate.gases,
      life: 0,
      vigor: lot.vigor,
      age: site.star.age,
      orbit: site.orbit,
      stretch: site.stretch,
      year,
      day: lock === undefined ? slowedTo(made, sky.day) : year / lock,
      disks: lot.ring
        .filter((disk) => worst <= (disk.ice > RING_ICY ? ICE_LOST : RING_HEAT))
        .filter((disk) => grown > 0 && disk.inner >= RING_CLEAR * made.radius)
        .map((disk) =>
          grown === 1 ? disk : { ...disk, mass: disk.mass * grown, depth: disk.depth * grown },
        ),
    };
  };
  const known = (physics: Physics): Physics => {
    hottest.set(physics, worst);
    if (past !== null && share === 1 && fed === 0) {
      const lasting = { ...grownAs, age: Math.max(READ_MOST, grownAs.age) };
      pasts.set(physics, {
        nodes: past.nodes,
        later: () => pastOf(lasting, course, record, detail, opening, null, brought).nodes,
      });
    }
    if (physics.mass < gathered.mass) {
      unspent.set(physics, { ...physics, ...gathered });
    }
    return physics;
  };
  const kept = airy || (leaving !== null && !lot.beyond);
  const laid = past === null || !kept || !followed ? null : innerOf();
  const horizon = laid === null || walk.times.length === 0 ? site.star.age : walk.beyond();
  beyondAge = horizon > site.star.age;
  const marched =
    laid === null
      ? null
      : warmthOf(
          laid,
          site.around,
          walk.times.length === 0 ? undefined : reckon,
          stopsOf(walk.times),
          () => cutBehind,
          undefined,
          () => (beyondAge ? (walk.times.at(-1) ?? horizon) : null),
          molten,
        );
  const riseNow = marched?.mantle == null ? 0 : riseOf(marched.mantle, marched.plates);
  const under = marched?.beneath ?? null;
  const powerOf = ({ flow }: Pick<Warmth, "flow">, radius: number) =>
    flow * 4 * Math.PI * Real.pow(radius, 2);
  const power = marched === null || laid === null ? null : powerOf(marched, laid.radius);
  const driveOf = (degassed: number, power: number | null, beneath: Beneath | null): Drive => ({
    degassed,
    flows: marched?.flows ?? null,
    rise: riseNow,
    power: power ?? decay,
    beneath,
    ground:
      marched === null
        ? UNPLATED
        : {
            plates: marched.plates,
            piped:
              power !== null && power > 0 ? Math.min(1, Math.max(0, marched.piped) / power) : 0,
          },
  });
  const aged =
    marched === null
      ? null
      : advance(
          site.star.age,
          site.star.age,
          {
            ...driveOf(marched.degassed, power, under),
            held: marched.held,
            flows: marched.flows,
            mantle: marched.mantle ?? 0,
          },
          "kept",
        );
  if (aged !== null) {
    missesAgain(aged.misses);
  }
  const lostNow = marched === null ? lostFirst : Math.min(water, walk.lost);
  const heldNow = Math.min(water - lostNow, marched === null ? frozenHeld : marched.held);
  const walked = walk.nodes.at(-1);
  const ventOf = (made: Kept): Vent | null => {
    if (fluid || lot.beyond) {
      return null;
    }
    const held = trimHeld(made.held, trim(made.ice) * trim(made.mass));
    const { ledger } = made.breath ?? books;
    const { surface } = made;
    if (marched !== null && surface !== null && surface.since < site.star.age) {
      missedAt("steps");
    }
    return {
      carbon: trim(made.giving * DIOXIDE_WEIGHT),
      held,
      redox: trim(lot.redox),
      redoxNow: trim(redoxIn(ledger)),
      ferric: trim(ledger.ferric),
      molten: moltenNow,
      past:
        surface === null
          ? []
          : [...books.surfaces.filter(({ since }) => since < surface.since), surface],
    };
  };
  const settling = (degassed: number, power: number | null, beneath: Beneath | null): Kept => {
    const drive = driveOf(degassed, power, beneath);
    return marched === null || walked === undefined
      ? keptFrom(drive)
      : ageOf(walked, drive, marched.flows);
  };
  const airless =
    marched === null &&
    !fluid &&
    settledOnce.climate.air === 0 &&
    !(settledOnce.steady && settledOnce.climate.heat > VAPOR_STILL) &&
    !(settledOnce.ice >= DAMP_LEAST && settledOnce.ice < ICY_SHARE);
  const made = airless
    ? { ...settledOnce, held: heldNow }
    : settling(marched?.degassed ?? EARTH_DEGASSED, power, under);
  const formed = {
    ...bodyOf(made, ventOf(made)),
    ...(airless ? { bands: calmBands(made.climate.heat) } : {}),
  };
  const warmable = (from: Kept, { bands }: Physics) => {
    if (bands !== undefined) {
      const again = (flow: number, beneath: Beneath | null): Warmed => {
        const next = settling(EARTH_DEGASSED, powerOf({ flow }, from.radius), beneath);
        const body = bodyOf(next, null);
        warmable(next, body);
        return body;
      };
      warmings.set(bands, {
        dark: from.climate.dark,
        ease: easeOf(from.climate, light),
        again: marched === null ? again : null,
      });
    }
  };
  warmable(made, formed);
  if (leaving !== null) {
    for (const { node, at, read } of closing) {
      commit(node, at, read, marched?.degassed ?? EARTH_DEGASSED);
    }
    const { oxygen, dissolved, magma, rock, mantle } = books.ledger;
    leaving({
      airy,
      water: gathered.mass - born + lostNow,
      worst: (walked ?? past?.nodes.at(-1))?.worst ?? 0,
      carbon: books.hoard.fled,
      fled: [...books.fled],
      ledger: {
        ...EMPTY_LEDGER,
        time: site.star.age,
        rock: oxygen + dissolved + magma + rock,
        mantle,
      },
      inner: marched?.inner ?? null,
    });
  }
  const facedAt = (at: number) => {
    const when = Math.max(at, begun);
    const time = record.shine(when).mass > 0 ? when : Math.min(when, site.star.age);
    const node = past?.nodes.findLast((node) => node.time <= time) ?? past?.nodes[0];
    const light = starlightAt(record, time);
    const water = node?.water ?? formed.ice * formed.mass;
    const ice = water / ((1 - formed.ice) * formed.mass + water);
    const { hue } = record.shine(time);
    const sky = skyThen(time);
    const lent = light > 0 ? lentAt(record, time) / light : 0;
    const { airless, night } = airlessHeat({
      light,
      hue,
      lent,
      turned: sky.facing ? null : turnedMean(sky, lent),
      ...icedAt(icedOver(ice, heldHeat(light / 4)), time),
    });
    const lit = {
      airless: trim(airless),
      ...(night === undefined ? {} : { night: trim(night) }),
    };
    if (node === undefined) {
      return lit;
    }
    const steamed = { light: trim(light), hue };
    return {
      ...lit,
      water: trim(node.water),
      held: trim(node.held),
      ...(node.light >= node.boil ? { steamed } : {}),
    };
  };
  if (marched !== null) {
    return known(formed);
  }
  const { age } = site.star;
  if (site.pulls !== undefined) {
    const lightAt = (time: number): Omit<Lit, "since"> => {
      const { airless, night } = facedAt(time);
      return night === undefined ? { airless } : { airless, night };
    };
    const turns = fluid ? [] : litThrough(age, lightAt, record.marks);
    const pulls = strewnOver(
      site.pulls,
      age,
      trim,
      turns.map(({ since }) => since),
    );
    return known({
      ...formed,
      pulls: pulls.map((pull) => ({ ...pull, ...facedAt(pull.since) })),
    });
  }
  if (formed.air > 0 || fluid) {
    return known(formed);
  }
  const nodes = (past?.nodes ?? []).map(({ time }) => time).filter((time) => time < age);
  const grounds = litThrough(age, facedAt, [...record.marks, ...nodes])
    .map((ground) => ({ ...ground, since: Math.max(ground.since, begun) }))
    .filter(({ since }, at, all) => since !== all[at - 1]?.since);
  return known({ ...formed, grounds });
}

export function formed(
  mass: number,
  site: Site,
  random: Random,
  locked = false,
  living: Living | null = null,
  redox: number | null = null,
): Physics {
  const drawn = lotOf(mass, site, random, locked);
  const lot = redox === null ? drawn : { ...drawn, redox };
  const told = site.record?.legs.some(({ spin }) => spin !== null);
  const record = told ? site.record : site.record && spunAs(site.record, turningAs(lot.free));
  const made = shaped(lot, { ...site, record }, 1, 0, living);
  const { physics } = warmedOf(made, site.around, undefined, false);
  const disks = physics.disks.map((disk) => ({
    ...disk,
    lasts: lot.wear,
    wreck: "break" as const,
  }));
  return { ...physics, disks };
}
