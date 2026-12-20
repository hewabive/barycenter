import {
  type Deck,
  deckingOf,
  FROZEN_OVER,
  type Frost,
  fallenOf,
  frostedRise,
  type Lifted,
  loneCold,
  NO_DECK,
  type Place,
  SEA_SALT,
  type Sky,
  thawedOf,
  VAPOR_STILL,
  type Zoned,
  zonedClimate,
} from "./bands.ts";
import { audits, type Books, type Trap } from "./books.ts";
import {
  adsorbingOf,
  aloftOf,
  alteredOf,
  balancedOf,
  CLOSED_FLOOR,
  carbonateWeatheredOf,
  carriedOf,
  closedPartitionOf,
  DIOXIDE_WEIGHT,
  EARTH_MELT,
  EARTH_SEA,
  type Hoarding,
  halfwayWash,
  halfwayWeathered,
  laidOf,
  lastingOf,
  organicBack,
  organicHeated,
  organicPaceOf,
  organicStaying,
  partitionOf,
  returningOf,
  type Sinks,
  shiftedFlows,
  sinksOf,
  storedOf,
  type Wash,
  type Weathered,
  washedOf,
  weatheredOf,
} from "./carbon.ts";
import { frameOf } from "./frames.ts";
import { SUN_IONIZING } from "./glare.ts";
import { BANDS } from "./grid.ts";
import {
  type Flows,
  type Ground,
  ROCK_MOLTEN,
  reducingVentedOf,
  riseOf,
  type Warmth,
  warmthOf,
} from "./heat.ts";
import { quickestOf, radiusOf, solidOf } from "./interior.ts";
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
import { grownGasOf, ICE_HEAT, type Lot, lotOf, RING_HEAT } from "./lots.ts";
import { methaneEaten, methaneHeld } from "./methane.ts";
import { nitrogenGiven } from "./nitrogen.ts";
import { type Mixed, UNMIXED } from "./outflow.ts";
import {
  type Cover,
  laidFerric,
  type Mantle,
  type Melt,
  mantleOf,
  moltenIn,
  OXYGEN_PAIR,
  oxygenShared,
  redoxHeld,
  type Sea,
  storedIn,
  waterFrozen,
} from "./oxygen.ts";
import { HYDRATE_HELD } from "./phases.ts";
import {
  ADSORBED_POWER,
  aloftIn,
  BRIGHT_AIR,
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
  easeOf,
  envelopeOf,
  fledApart,
  fledBetween,
  frozenHeat,
  givenOff,
  glowOf,
  gravityOf,
  HEAVY,
  heavyOf,
  holdsSteam,
  ICE_DENSE,
  ICY_SHARE,
  lightAt,
  loadOf,
  meltingAt,
  partialOf,
  READ_MOST,
  recombinedBetween,
  steamedGround,
  steamTipping,
  sumOf,
  THICK_AIR,
  type Tipping,
  type Volatiles,
  WEIGHT_LIST,
  wornBetween,
  yearOf,
} from "./physics.ts";
import { type Bed, DRY, type Poured, pouredOf, pressOn, rockBedOf, seaLaid } from "./pour.ts";
import type { Random } from "./random.ts";
import * as Real from "./real.ts";
import { type Ends, gainOf, legAt, spunAs, starlightAt } from "./record.ts";
import {
  type Breath,
  breathOf,
  EMPTY_LEDGER,
  escapeOf,
  hydrogenOf,
  type Ledger,
  type Lived,
} from "./redox.ts";
import { type Site, turningAs } from "./sites.ts";
import { bedOf, poleOf, skeletonSeedOf } from "./skeleton.ts";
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
import { type Beneath, footOf, type Lag, limbOf, owedBy } from "./steam.ts";
import { sealedUnder } from "./stores.ts";
import { diffusedWater } from "./trap.ts";
import {
  SWITCHING,
  stopsOf,
  talliedOf,
  trim,
  trimHeld,
  trimmedBands,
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
  type Living,
  type Physics,
  type Rain,
  type Surface,
  type Vent,
  type Whole,
  type Winter,
} from "./types.ts";
import { FREEZING, saltinessOf, waterVapor } from "./vapor.ts";
import { LYING_HEAT, WARM_CLOSE, warmedOf } from "./warmed.ts";
import {
  BARE_ICE,
  frozenAt,
  grownShare,
  type Lasting,
  type Moment,
  magmaAt,
  type Opening,
  pastOf,
  type Seeping,
  spareOf,
  storeAt,
  type Then,
  type Tipped,
  walkOf,
} from "./water.ts";

interface Airing {
  oxygen: number;
  spare: number;
  methane: number;
  face: number;
  pull: number;
  staying: number;
  lived: Lived | null;
}

interface Burying {
  buried: number;
  methane: number;
}

const NOT_BURYING: Burying = { buried: 0, methane: 0 };
const NO_METHANE = { freed: 0, taking: 0 };

const HELIUM_SHARE = 0.14;
const WIDTH_LOST = 1e-3;
const WIDTH_STEP = 0.25;
const RESIDUE = 1e-12;
const LAGGING = 0.01;
const DECK_HALVINGS = 5;
const OPENING_HALVINGS = 8;
const BARING_STEPS = 8;
const BARING_HALVINGS = 8;
const THAWING = 0.25;
const LAID_HOLDS = 1e-3;
const LAYINGS_MOST = 4;
const ROUNDS_MOST = 6;
const WASH_AGREE = 0.02;
const UNPLATED: Ground = { plates: false, piped: 0 };
const UNWASHED: Wash = {
  land: new Array<number>(BANDS).fill(1),
  runoff: [],
  bare: [],
  heat: 0,
  taken: 0,
};
const COLD_AGREE = 0.02;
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
const HEAVY_WEIGHTS = WEIGHT_LIST.filter((_, index) => HEAVY[index]);
const HEAVY_OXYGEN = GASES.filter((_, index) => HEAVY[index]).indexOf("oxygen");
const HEAVY_METHANE = GASES.filter((_, index) => HEAVY[index]).indexOf("methane");
const EARTH_DEGASSED = 0.25;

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
    salt: 0,
    facing: false,
    stores: [],
  };
}

function steamIn({ gases, air }: Pick<Climate, "gases" | "air">): number {
  return (gases[STEAM] ?? 0) * air;
}

function washOf(zoned: Zoned): Wash {
  const { rain, frost } = zoned;
  return {
    land: rain?.land ?? new Array<number>(BANDS).fill(1 - zoned.bands.flooded),
    runoff: rain?.runoff ?? new Array<number>(BANDS).fill(0),
    bare: frost.snow.map((snow) => Math.max(0, 1 - snow)),
    heat: zoned.climate.heat,
    taken: zoned.taken,
  };
}

interface Reading {
  given: Volatiles;
  place: Place;
  frost: Frost;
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
}

function swungBands(reading: Reading, { least, most }: Ends): Swung {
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
      cold: Math.min(weak.cold, strong.cold),
      warm: Math.max(weak.warm, strong.warm),
      low: Math.min(weak.low, strong.low),
      high: Math.max(weak.high, strong.high),
      edges: melted ? strong.edges : weak.edges,
      snow: melted ? strong.snow : weak.snow,
      salt: weak.salt,
      facing: weak.facing,
      stores: weak.stores,
    },
    winter: {
      sea: either(low.winter.sea, high.winter.sea),
      land: either(low.winter.land, high.winter.land),
      lands: melted ? high.winter.lands : low.winter.lands,
    },
    frost: low.frost,
  };
}

export function shaped(
  lot: Lot,
  site: Site,
  share = 1,
  fed = 0,
  living: Living | null = null,
  followed = true,
): Physics {
  const frame = frameOf(lot, site, share, fed);
  const { detail, born, drawn, framing, grown, holdingAt, course, whole, record } = frame;
  const { light, glow, bare, worst, inner, fluid } = framing;
  const { skyThen, swingThen, swinging, sky, grownAs, clearing, hard, wind, litAt } = frame;
  const ionized = (time: number) => frame.ionizing(time) / SUN_IONIZING;
  const { opening, past, cooled, bornFrost, airy, holding, water, frozenHeld } = frame;
  const { parts, fromBlend, decay, hue, hoarded, parted, freedShare, freezing } = frame;
  const passing = (own: number): Beneath => ({ rock: ROCK_MOLTEN, own, still: 0, stir: 0, lid: 0 });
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
  const blows = blowsOf(course);
  const life = living ?? livingOf(lot, blows);
  const biotaAt = (time: number): Biota | null => life(time, books.surfaces);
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
      time: 0,
      gathered: 0,
      mantle: 0,
      crust: 0,
      store: 0,
      surface: 0,
      fled: 0,
      organic: 0,
      methane: 0,
      flows: {
        swept: 0,
        renewed: 0,
        buried: 0,
        sunk: 0,
        melted: 0,
        vented: 0,
        crust: 0,
        metamorphosed: 0,
      },
    },
    ledger: EMPTY_LEDGER,
    fled: GASES.map(() => 0),
    escaped: 0,
    surfaces: [],
    laidAt: 0,
    stood: standingOn(born, framing.radius),
    reading: null,
    degassing: EARTH_DEGASSED,
    sinkAhead: () => 0,
    walked: false,
    closing: null,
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
      bare: null,
    },
  };
  const bedSeed = skeletonSeedOf(lot.vigor);
  let bedNow: Bed | null = null;
  const bedAt = (mass: number, radius: number, time: number, ground: Ground, facing: boolean) => {
    bedNow = bedOf(mass, radius, ground.plates, ground.piped, bedSeed, time, poleOf(facing));
    return bedNow;
  };
  const stony = lot.mass * (whole.iron + whole.rock);
  const widthOf = (grown: number, lying: number) => {
    const { iron, rock } = whole;
    const dry = iron + rock;
    const ice = WIDTH_LOST * Math.round(lying / (WIDTH_LOST * stony * grown)) * dry;
    const solid = { iron, rock, ice, gas: 0 };
    const wideAt = (share: number) => Real.log(radiusOf(lot.mass * share * (dry + ice), solid));
    if (grown === 1) {
      return Real.exp(wideAt(1));
    }
    const place = -Real.log10(grown) / WIDTH_STEP;
    const at = Math.max(1, Math.round(place));
    const [larger, middle, smaller] = [at - 1, at, at + 1].map((step) =>
      wideAt(Real.pow(10, -WIDTH_STEP * step)),
    );
    const off = place - at;
    const bend = (smaller + larger) / 2 - middle;
    return Real.exp(middle + off * ((smaller - larger) / 2 + off * bend));
  };
  const widthUnder = ({ grown, water }: Pick<Then, "grown" | "water">, aloft: number) => {
    const lying = Math.max(0, water - aloft);
    const gone = whole.ice * lot.mass * grown - lying;
    return grown === 1 && gone <= WIDTH_LOST * lot.mass ? grownAs.radius : widthOf(grown, lying);
  };
  const coverOver = (mass: number, radius: number, steam: number | null): Cover => {
    const before = books.surfaces[books.surfaces.length - 1];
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
    const before = books.surfaces[books.surfaces.length - 1];
    if (before === undefined) {
      return arose > freezing
        ? { ground: footOf(steam, LYING_HEAT), span: time - arose, limit, mass }
        : undefined;
    }
    const { heat, air, gases, water } = before;
    const since = books.laidAt;
    const ground =
      arose <= since
        ? footOf(steam, heat, (gases?.[STEAM] ?? 0) * air)
        : water > 0
          ? footOf(steam, Math.max(heat, LYING_HEAT))
          : heat;
    return {
      ground,
      span: time - Math.max(since, arose),
      limit,
      mass,
    };
  };
  const lastingOver: Lasting = (lacked, mass, radius) => {
    const before = books.surfaces[books.surfaces.length - 1];
    const steam = (before?.gases?.[STEAM] ?? 0) * (before?.air ?? 0);
    const given = (lacked * (1 - BRIGHT_AIR)) / 4;
    return steam > 0 && given < owedBy(steam, before.heat, gravityOf(mass, radius));
  };
  const heldOver = (time: number, beneath: Beneath): Beneath => {
    if (!magmaAt(course, time)) {
      return beneath;
    }
    const store = past === null ? 0 : storeAt(past.nodes, time);
    const least = (press: number, wet: number) =>
      Math.max(meltingAt(press, wet), frame.foot(store, press, wet));
    return { ...beneath, least };
  };
  const meltUnder = (node: Then, beneath: Beneath, radius: number, open: number): Melt | null => {
    const ferric = laidFerric(lot.redox);
    const before = books.surfaces[books.surfaces.length - 1];
    const dry = node.light < node.boil;
    const { heat: lit, air, gases } = before ?? { heat: 0, air: 0, gases: [] };
    const vapor = partialOf({ gases, air }, STEAM);
    const inside =
      node.molten || (dry && lit > trimUp(meltingAt(air, vapor))) ? mantleHere() : null;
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
    const store = past === null ? 0 : storeAt(past.nodes, node.time);
    const stored = storedIn(inside, store, press, wet).melt;
    return {
      heat,
      mass: Math.max(stored, moltenIn(inside, beneath.rock, heat, press, wet)),
      ferric,
    };
  };
  const seaHeld = (mass: number, radius: number, open: number): Sea | null => {
    const before = books.surfaces[books.surfaces.length - 1];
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
  const redoxIn = ({ magma, rock }: Ledger): number =>
    redoxHeld(lot.redox, whole.rock * lot.mass, magma + rock);
  const heldSea = (trap: Trap, steaming: boolean): boolean | undefined => {
    const before = books.surfaces[books.surfaces.length - 1];
    if (before === undefined) {
      return undefined;
    }
    const rained =
      before.heat >= FREEZING &&
      partialOf({ gases: before.gases ?? [], air: before.air }, STEAM) >= waterVapor(FREEZING);
    return !steaming && (trap.laid === true || rained);
  };
  const seaNow = ({ laid }: Trap): boolean => laid === true;
  const laidGiven = ({ laid, through }: Trap): Pick<Volatiles, "laid" | "leaving"> =>
    laid === undefined ? {} : { laid, leaving: laid && through };
  const turnedSea = (zoned: Zoned, turned: boolean, laid: boolean | undefined): boolean | null => {
    if (laid === undefined) {
      return zoned.laid;
    }
    if (laid === true && !(zoned.bands.flooded > 0)) {
      return false;
    }
    return !turned && laid === false && zoned.melts ? true : null;
  };
  const layWater = <Read extends { trap: Trap }>(
    first: Read,
    zonedIn: (read: Read) => Zoned,
    laidIn: (read: Read) => Weathered | null,
    again: (found: Weathered | null, trap: Trap) => Read,
  ): Read => {
    let read = first;
    let trap = first.trap;
    const carried = trap.laid === true;
    for (let turned = false; ; turned = true) {
      const next = turnedSea(zonedIn(read), turned, trap.laid);
      const used = trap.laid === true;
      trap = { ...trap, laid: next ?? trap.laid };
      if (next === null || next === used) {
        break;
      }
      read = again(null, trap);
      trap = read.trap;
    }
    if (trap.laid === true && zonedIn(read).through !== trap.through) {
      const unfrozen = { read, trap };
      read = again(null, { ...trap, through: zonedIn(read).through });
      trap = read.trap;
      if (trap.through && !zonedIn(read).through) {
        ({ read, trap } = unfrozen);
      }
    }
    if (carried && trap.laid === true && trap.through && zonedIn(read).dries) {
      const leaving = { ...trap, laid: false };
      const baring = (share: number) => again(null, { ...leaving, bare: share });
      let left = baring(0);
      let kept = 0;
      let melted = zonedIn(left).melts ? 0 : Number.POSITIVE_INFINITY;
      for (let step = 1; step <= BARING_STEPS && melted > 1 && leaving.sunk > 0; step++) {
        const share = step / BARING_STEPS;
        const tried = baring(share);
        if (zonedIn(tried).melts) {
          melted = share;
        } else {
          kept = share;
          left = tried;
        }
      }
      if (melted > 1) {
        read = left;
        trap = { ...left.trap, bare: 1 };
      } else {
        for (let halving = 0; halving < BARING_HALVINGS && melted > 0; halving++) {
          const middle = (kept + melted) / 2;
          if (zonedIn(baring(middle)).melts) {
            melted = middle;
          } else {
            kept = middle;
          }
        }
        read = again(null, { ...leaving, laid: true, through: false, bare: melted });
        trap = read.trap;
      }
    }
    let found: Weathered | null = null;
    for (let laying = 0; laying < LAYINGS_MOST; laying++) {
      const laid = laidIn(read);
      if (laid === null || (found !== null && layingHolds(found, laid))) {
        break;
      }
      found = laid;
      read = again(found, trap);
      trap = read.trap;
    }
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
    return seaNow(trap) ? pouredOf(liquid, mass, radius, bed, rise) : DRY;
  };
  const breathAt = (
    trap: Trap,
    time: number,
    node: Pick<Then, "freed">,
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
    const carbon =
      span > 0
        ? (-books.hoard.mantle * Real.expm1(-Math.max(0, step.swept)) * DIOXIDE_WEIGHT) / span
        : 0;
    const water = span > 0 ? Math.max(0, step.vented) / span : 0;
    const face = 4 * Math.PI * Real.pow(radius, 2);
    const lying = open - (steam ?? 0);
    const sea = laidOver(trap, lying, mass, radius, bed, rise).flooded;
    const floor =
      sea > 0 ? (gravityOf(mass, radius) * lying) / (sea * 4 * Math.PI * Real.pow(radius, 2)) : 0;
    const before = books.surfaces[books.surfaces.length - 1];
    const air = before?.air ?? 0;
    const closed = (steam === null ? pressOn(lying, mass, radius, bed, rise) : air) > CLOSED_FLOOR;
    const sharing = books.hoard.organic > 0 && span > 0 ? sharingFor(mass, radius) : null;
    const heated = span > 0 ? organicHeated(books.hoard.organic, step.melted, face) : 0;
    const carried = !(span > 0)
      ? null
      : carriedOf(books.hoard, {
          time,
          gathered: books.hoard.gathered,
          freed: 0,
          flows,
          closed,
          baked: false,
          face,
        });
    const start = { land: before?.weathered ?? 0, sea: before?.altered ?? 0 };
    const paced = alteredOf(start.sea, span > 0 ? step.melted / span : 0, before?.melt ?? 0);
    const laying = found === null ? start : halfwayWeathered({ ...start, sea: paced }, found);
    const altered = found === null ? paced : laying.sea;
    const lidded = !(step.renewed > 0);
    const ridge = span > 0 && !lidded ? ((step.melted / span) * sea) / (EARTH_MELT * EARTH_SEA) : 0;
    const dissolving =
      carried === null || closed || trap.washing === null
        ? 0
        : carbonateWeatheredOf(storedOf(books.hoard.store, laying, carried, lidded), trap.washing);
    const coming =
      carried === null
        ? 0
        : (carried.given + heated) / span + returningOf(laying, carried, lidded) + dissolving;
    const redox = redoxIn(books.ledger);
    return breathOf(books.ledger, {
      time,
      flows,
      freed: node.freed,
      volcanic: reducingVentedOf({ carbon, redox }, water, sea, floor, air),
      redox,
      plates: step.renewed > 0,
      sea,
      floor,
      air,
      mantle: whole.rock * lot.mass,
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
  const sharingFor = (mass: number, radius: number) => {
    const before = books.surfaces[books.surfaces.length - 1];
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
    const before = books.surfaces[books.surfaces.length - 1];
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
    const before = books.surfaces[books.surfaces.length - 1]?.gases;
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
    dissolved: Dissolved | null = null,
  ) => {
    const steps = walk.nodes.slice(books.escaped);
    if (lot.beyond || steps.length === 0 || !(heavyOf(stock) > 0)) {
      return STAYING;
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
    let last = { cooled: Number.NaN, lost: 0 };
    const lostAt = (cooled: number) => {
      if (cooled !== last.cooled) {
        let lost = worn;
        for (const { escape: step } of steps) {
          const { mass: whole, radius, distance } = step;
          const from = Math.max(step.from, clearing);
          const body = { mass: whole, radius, cooled };
          lost += spareOf(step, fledBetween(hard, from, step.to, distance, body));
        }
        last = { cooled, lost: lost * pressed };
      }
      return last.lost;
    };
    const aloftOf = (now: number[]) =>
      trap.cold === undefined ? now : aloftIn(now, trap.cold, trap.wet);
    return fledApart(stock, { aloftOf, lostAt, dragged, recombined }, dissolved);
  };
  const ventedOf = (given: number, mass: number) =>
    (given * EARTH_AIR * mass * lot.vent) / EARTH_MASS;
  const releasedAt = (trap: Trap, time: number): Trap =>
    trap.coldAt < freezing && time >= freezing
      ? { ...trap, cold: undefined, wet: undefined, sunk: 0 }
      : trap;
  const nitrogenOf = (degassed: number, grown: number, column: number, mass: number) =>
    (nitrogenGiven(parted, degassed) * grown * column) / mass;
  const deckOver = (
    sky: () => Sky,
    light: number,
    radius: number,
    hue: number,
    air: number,
  ): Deck =>
    books.surfaces.length === 0 ? NO_DECK : deckingOf({ sky: sky(), light, hue, radius, air });
  const deckFrom = (sky: () => Sky, light: number, radius: number, hue: number): Deck => {
    const before = books.surfaces[books.surfaces.length - 1];
    return before === undefined || before.open <= 0
      ? NO_DECK
      : deckOver(sky, light, radius, hue, before.air);
  };
  const bornAir = (moment: Moment): Pick<Tipping, "air" | "carbon" | "moles"> => {
    const { time, mass, radius } = moment;
    const column = columnOf(mass, radius);
    const grown = grownShare(course, time);
    const stock = stockOf(
      books.trap,
      column,
      0,
      grownGasOf(lot.gas, mass, lot.mass),
      ventedOf(books.degassing / EARTH_DEGASSED, mass),
      lot.beyond ? null : (books.hoard.surface * DIOXIDE_WEIGHT * column) / mass,
      nitrogenOf(books.degassing, grown, column, mass),
      holdingAt(moment),
      takenOf(column, mass),
    );
    return { air: sumOf(stock), carbon: stock[DIOXIDE], moles: dryMolesOf(stock) };
  };
  const tippingAt: Tipped = (moment) => {
    const { time, light, mass, radius, hue } = moment;
    const before = books.surfaces[books.surfaces.length - 1];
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
    if (!openedAt(light)) {
      return Number.POSITIVE_INFINITY;
    }
    let low = boil;
    let high = light;
    for (let halving = 0; halving < OPENING_HALVINGS; halving++) {
      const middle = (low + high) / 2;
      if (openedAt(middle)) {
        high = middle;
      } else {
        low = middle;
      }
    }
    return high;
  };
  const seepAt: Seeping = () => {
    const before = books.surfaces[books.surfaces.length - 1];
    const { mass, radius } = books.stood;
    if (before === undefined || before.gases === undefined || before.air < THICK_AIR) {
      return null;
    }
    const { air, heat } = before;
    const pull = gravityOf(mass, radius);
    const face = 4 * Math.PI * Real.pow(radius, 2);
    const column = columnOf(mass, radius);
    const gases = before.gases.map((share) => share * air);
    const cover = coverOver(mass, radius, null);
    const melt =
      books.ledger.pool > 0 && heat >= meltingAt(air, partialOf(before, STEAM))
        ? { heat, mass: books.ledger.pool, ferric: laidFerric(lot.redox) }
        : null;
    const sea = melt === null ? seaHeld(mass, radius, before.water) : null;
    const rest = Math.max(0, gases[OXYGEN] - (books.ledger.oxygen * OXYGEN_PAIR * column) / mass);
    return {
      air: ((air - gases[STEAM]) * mass) / column,
      held: (books.ledger.oxygen + books.ledger.dissolved + books.ledger.magma) * OXYGEN_PAIR,
      taken: () => books.sinkAhead() * OXYGEN_PAIR,
      lost: (oxygen) => {
        const { aloft } = oxygenShared(oxygen / OXYGEN_PAIR, cover, melt, sea, 0);
        gases[OXYGEN] = rest + (aloft * OXYGEN_PAIR * column) / mass;
        return face * diffusedWater({ ground: heat, gases, wet: before.flooded > 0, pull });
      },
    };
  };
  const climateFrom = (
    volatilesOf: (dioxide: number) => Volatiles,
    place: Place,
    before: Frost | null,
    coldest: number | undefined,
    wettest: number | null | undefined,
    shift: number,
  ) => {
    let hint = books.surfaces[books.surfaces.length - 1]?.heat;
    let lifted: Lifted | null = null;
    return (dioxide: number) => {
      const given = volatilesOf(dioxide);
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
    at: Pick<Then, "time" | "grown" | "mass" | "radius" | "light" | "boil">,
    open: number,
    flows: Flows,
    holding: boolean,
    climateFor: (dioxide: number) => Climate,
    wash: Wash,
    fleeing: (dioxide: number, dissolved: Dissolved) => number[],
    rise: number,
    bed: Bed,
    biotic: number,
    buried: number,
    buryingAt: ((dioxide: number) => Burying) | null,
    back: number,
  ): Hoarding => {
    const last = books.surfaces[books.surfaces.length - 1];
    const face = 4 * Math.PI * Real.pow(at.radius, 2);
    const column = columnOf(at.mass, at.radius);
    const boiling = at.light >= at.boil;
    const liquid = !boiling && open >= DAMP_LEAST * at.mass ? open : 0;
    const pull = gravityOf(at.mass, at.radius);
    const floor = pressOn(liquid, at.mass, at.radius, bed, rise);
    const pooled = seaNow(trap) && !trap.through ? liquid : 0;
    const pressed = (amount: number) => (amount * DIOXIDE_WEIGHT * column) / at.mass;
    const free = (amount: number) => Math.max(0, amount - (buried * at.mass) / DIOXIDE_WEIGHT);
    const steamed = boiling ? climateFor(pressed(books.hoard.surface)) : null;
    const ground = steamed?.heat ?? last?.heat ?? 0;
    const closed = (steamed?.air ?? floor) > CLOSED_FLOOR;
    const carried = carriedOf(books.hoard, {
      time: at.time,
      gathered: hoarded * at.grown,
      freed: books.hoard.time < freezing && at.time >= freezing ? freedShare : 0,
      flows,
      closed,
      baked: ground >= CRITICAL,
      face,
    });
    const wettable = !closed && liquid > 0;
    const adsorbing = last === undefined ? 0 : adsorbingOf(ground, pull, 1 - last.flooded);
    const partition = {
      ...(closed
        ? closedPartitionOf(pooled, flows.crust, face, pull)
        : partitionOf(
            pooled,
            last !== undefined && last.flooded > 0 && last.open <= 0,
            face,
            pull,
          )),
      bound: adsorbing * Real.pow(pressed(1), ADSORBED_POWER - 1),
    };
    const step = shiftedFlows(flows, books.hoard.flows);
    const melt = carried.span > 0 ? step.melted / carried.span : 0;
    const lidded = !(step.renewed > 0);
    const sinksAt = (climate: Climate): Sinks | null => {
      if (!seaNow(trap) || trap.through || climate.heat >= CRITICAL) {
        return null;
      }
      const steam = (partialOf(climate, STEAM) * face) / pull;
      const laid = seaLaid(true, climate, fallenOf(liquid, steam), at.mass, at.radius, bed, rise);
      const land = laid.lands ?? new Array<number>(BANDS).fill(1 - laid.flooded);
      const abiotic = sinksOf({ ...wash, land }, laid.flooded, melt, face, lidded);
      return biotic === 1 ? abiotic : { ...abiotic, land: abiotic.land * biotic };
    };
    let weathered: Weathered = { land: 0, sea: 0 };
    const given = carried.given + back + books.hoard.methane;
    const moles = (at.mass * WEIGHT_LIST[DIOXIDE]) / (column * DIOXIDE_WEIGHT);
    let laying = NOT_BURYING;
    const layingOf = (amount: number) => {
      laying =
        buryingAt === null ? NOT_BURYING : buryingAt(pressed(aloftOf(free(amount), partition)));
      return laying.buried + (laying.methane * moles) / carried.span;
    };
    const lasting = (amount: number) => {
      const climate = climateFor(pressed(aloftOf(free(amount), partition)));
      const sinks = sinksAt(climate);
      weathered =
        sinks === null
          ? { land: 0, sea: 0 }
          : weatheredOf(sinks, partialOf(climate, DIOXIDE), climate.heat);
      const inorganic = lastingOf(weathered, carried, lidded);
      return buryingAt === null ? inorganic : inorganic + layingOf(amount);
    };
    const kept = holding
      ? closed || !wettable
        ? buryingAt === null
          ? books.hoard.surface + given
          : balancedOf(books.hoard.surface, given, carried.span, layingOf)
        : balancedOf(books.hoard.surface, given, carried.span, lasting)
      : 0;
    const removed = holding ? books.hoard.surface + given - kept : 0;
    const held = carried.span > 0 ? (laying.methane * moles) / carried.span : 0;
    const sinking = lastingOf(weathered, carried, lidded) + laying.buried + held;
    const organic = sinking > 0 ? (removed * laying.buried) / sinking : 0;
    const methane = sinking > 0 ? (removed * held) / sinking : 0;
    const laid = laidOf(removed - organic - methane, weathered, carried, lidded);
    const aloft = aloftOf(free(kept), partition);
    const leaving = fleeing(pressed(aloft), {
      total: pressed(free(kept)),
      aloftOf: (total) => pressed(aloftOf(total / pressed(1), partition)),
    });
    const left = Math.max(0, kept - leaving[DIOXIDE] * aloft);
    return {
      hoard: {
        time: at.time,
        gathered: Math.max(books.hoard.gathered, hoarded * at.grown),
        mantle: carried.mantle + laid.mantle,
        crust: carried.crust + laid.crust,
        store: carried.store + laid.store,
        surface: left,
        fled: books.hoard.fled + (holding ? kept - left : books.hoard.surface + given),
        organic: books.hoard.organic - back + organic,
        methane,
        flows,
      },
      dioxide: pressed(aloftOf(free(left), partition)),
      brine: {
        total: pressed(free(left)),
        most: partition.most,
        held: pressed(partition.held),
        bound: adsorbing,
      },
      giving: carried.span > 0 ? (carried.given + laid.back) / carried.span : 0,
      fled: leaving,
      weathered,
    };
  };
  const zonedFor = (
    trap: Trap,
    at: Pick<Then, "time" | "grown" | "mass" | "radius" | "light" | "boil">,
    open: number,
    flows: Flows | null,
    holding: boolean,
    volatilesOf: (dioxide: number | null, leaving?: number[]) => Volatiles,
    place: Place,
    fleeing: (dioxide: number | null, dissolved?: Dissolved | null) => number[],
    rained = false,
    biotic = 1,
    buryingAt: ((dioxide: number) => Burying) | null = null,
    back = 0,
  ): {
    zoned: Zoned;
    given: Volatiles;
    carbon: Hoarding | null;
    fled: number[];
    cycling: boolean;
  } => {
    const weathering = flows !== null && !lot.beyond;
    const column = columnOf(at.mass, at.radius);
    const pull = gravityOf(at.mass, at.radius);
    const layer = open / (ICE_DENSE * 4 * Math.PI * Real.pow(at.radius, 2));
    const roundOf = (
      before: Frost | null,
      wash: Wash | null,
      coldest: number | undefined,
      wettest: number | null | undefined,
    ) => {
      const ground = Math.min(books.surfaces[books.surfaces.length - 1]?.heat ?? 0, coldest ?? 0);
      const kept =
        trap.sunk > 0 &&
        wettest === null &&
        at.light < at.boil &&
        sealedUnder(layer, ground, place.flow ?? 0, pull);
      const buried = kept
        ? (1 - (trap.bare ?? 0)) * Math.min(trap.sunk, (HYDRATE_HELD * open) / at.mass)
        : 0;
      const carbon =
        flows === null || lot.beyond
          ? null
          : carbonAt(
              trap,
              at,
              open,
              flows,
              holding,
              climateFrom(volatilesOf, place, before, coldest, wettest, trap.shift),
              wash ?? UNWASHED,
              fleeing,
              place.rise ?? 0,
              place.bed,
              biotic,
              buried,
              buryingAt,
              back,
            );
      const leaving = carbon?.fled ?? fleeing(null);
      const volatiles = volatilesOf(carbon?.dioxide ?? null, leaving);
      const given = {
        ...volatiles,
        stock:
          carbon === null && buried > 0
            ? volatiles.stock.map((amount, index) =>
                index === DIOXIDE ? Math.max(0, amount - column * buried) : amount,
              )
            : volatiles.stock,
        wet: wettest,
        ...(buried > 0 ? { sunk: column * buried } : {}),
        ...(coldest === undefined ? {} : { cold: coldest }),
        ...(carbon === null ? {} : { brine: carbon.brine }),
      };
      const zoned = zonedClimate(given, place, before, rained || weathering);
      return { zoned, given, carbon, fled: leaving, wash: washOf(zoned) };
    };
    type Round = ReturnType<typeof roundOf>;
    interface Used {
      wash: Wash | null;
      cold: number | undefined;
    }
    const frost = trap.frost;
    const from = thawedOf(frost);
    const thawing = ({ zoned }: Round) => thawedOf(zoned.frost) > from + THAWING;
    const moved = ({ zoned, wash }: Round, used: Used) => {
      const heat = zoned.climate.heat;
      const before = washedOf({ ...(used.wash ?? UNWASHED), land: wash.land }, heat);
      const after = washedOf(wash, heat);
      const cold = zoned.cold ?? 0;
      const coldBefore = used.cold ?? 0;
      return (
        Math.abs(after - before) > WASH_AGREE * Math.max(after, before) ||
        Math.abs(cold - coldBefore) > COLD_AGREE * Math.max(cold, coldBefore, 1)
      );
    };
    let used: Used = { wash: trap.sinking, cold: trap.cold };
    let settled = roundOf(frost, used.wash, used.cold, trap.wet);
    if (settled.carbon === null) {
      return { ...settled, cycling: false };
    }
    const last = books.surfaces[books.surfaces.length - 1];
    const frozenOver = last !== undefined && last.flooded > 0 && last.open <= 0;
    const thawedOut = ({ zoned }: Round) => frozenOver && zoned.bands.open > 0;
    let thawed = Math.max(from, thawedOf(settled.zoned.frost));
    for (
      let round = 0;
      round < ROUNDS_MOST && !thawedOut(settled) && moved(settled, used);
      round++
    ) {
      const { zoned, wash } = settled;
      const left = thawing(settled);
      used = {
        wash: used.wash === null ? wash : halfwayWash(used.wash, wash),
        cold: zoned.cold,
      };
      settled = roundOf(frost, used.wash, used.cold, zoned.wet);
      thawed = Math.max(thawed, thawedOf(settled.zoned.frost));
      if (left && !thawing(settled)) {
        break;
      }
    }
    const { open: unfrozen, flooded } = settled.zoned.bands;
    return { ...settled, cycling: unfrozen <= 0 && flooded > 0 && thawed > THAWING };
  };
  type Balance = ReturnType<typeof zonedFor>;
  type Solved = Balance & { swung: Swung; trap: Trap };
  const swungFor = (
    ends: Ends | null,
    solve: (trap: Trap) => Balance,
    place: Place,
    trap: Trap,
  ): Solved => {
    const met = (found: Balance) =>
      ends === null
        ? found.zoned
        : swungBands({ given: found.given, place, frost: found.zoned.frost }, ends);
    const found = solve(trap);
    const swung = met(found);
    if (ends === null || thawedOf(swung.frost) <= thawedOf(found.zoned.frost) + THAWING) {
      return { ...found, swung, trap };
    }
    const melting = { ...trap, frost: swung.frost };
    const melted = solve(melting);
    return { ...melted, swung: met(melted), trap: melting };
  };
  const deckedFor = (
    before: Deck,
    full: (air: number) => Deck,
    solve: (deck: Deck, trap: Trap) => Solved,
    standing: boolean,
    trap: Trap,
  ): Solved => {
    const held = ({ swung }: Solved) => swung.bands.open > 0;
    const found = solve(before, trap);
    const had = before.deck > 0;
    if (!standing || held(found) === had) {
      return found;
    }
    const whole = had ? before : full(found.zoned.climate.air);
    if (!(whole.deck > 0)) {
      return found;
    }
    const other = solve(had ? NO_DECK : whole, trap);
    if (held(other) !== had) {
      return other;
    }
    let last = had ? other : found;
    let ran = other;
    let low = 0;
    let high = 1;
    for (let halving = 0; halving < DECK_HALVINGS; halving++) {
      const middle = (low + high) / 2;
      const tried = solve({ ...whole, deck: middle * whole.deck }, trap);
      ran = tried;
      if (held(tried)) {
        low = middle;
        last = tried;
      } else {
        high = middle;
      }
    }
    return { ...last, trap: ran.trap };
  };
  const keptFrom = (
    trap: Trap,
    gone: number,
    given = 1,
    zoning = true,
    held = frozenHeld,
    flows: Flows | null = null,
    rise = 0,
    sent: number | null = null,
    under: Beneath | null = null,
    ground: Ground = UNPLATED,
  ) => {
    const lost = water - gone > WIDTH_LOST * 1e-9 * born ? gone : Math.max(gone, water);
    const mass = born - lost;
    const after = (share: number) => (share * born) / mass;
    const iron = after(framing.iron);
    const rock = after(framing.rock);
    const gas = after(drawn);
    const ice = Math.max(0, water - lost) / mass;
    const open = Math.max(0, ice - held / mass);
    const wide =
      lost > WIDTH_LOST * born ? radiusOf(mass, { iron, rock, ice, gas }) : framing.radius;
    const steaming = holdsSteam(mass, wide, bare) ? open : 0;
    const over = (aloft: number) =>
      aloft > WIDTH_LOST
        ? radiusOf(mass * (1 - aloft), {
            iron: iron / (1 - aloft),
            rock: rock / (1 - aloft),
            ice: Math.max(0, ice - aloft) / (1 - aloft),
            gas: gas / (1 - aloft),
          })
        : wide;
    const outgassed = ventedOf(given, mass);
    const grownNow = zoning ? (walk.nodes[walk.nodes.length - 1]?.grown ?? 1) : 1;
    const nodeNow = zoning ? (walk.nodes.at(-1) ?? past?.nodes.at(-1)) : undefined;
    const boilNow = nodeNow?.boil;
    const steamy = boilNow !== undefined && lightAt(glow, site.distance) >= boilNow;
    const degassedNow = given * EARTH_DEGASSED;
    const frozen = ice > ICY_SHARE && bare < 1.3 * ICE_HEAT;
    const biota = zoning ? biotaAt(site.star.age) : null;
    const airOf = (
      radius: number,
      found: Weathered | null,
      state: Trap,
    ): {
      climate: Climate;
      bands: Bands | null;
      winter?: Winter;
      rain?: Rain;
      giving: number;
      weathered?: Weathered;
      cycling?: boolean;
      zoned?: Zoned;
      trap: Trap;
    } => {
      const column = columnOf(mass, radius);
      if (fluid) {
        return {
          climate: envelopeOf(mass, glow, site.distance, inner),
          bands: null,
          giving: 0,
          trap: state,
        };
      }
      const flow = (sent ?? decay) / (4 * Math.PI * Real.pow(radius, 2));
      const beneath = heldOver(site.star.age, under ?? passing(flow));
      const lag = zoning ? lagOver(nodeNow, radius, steaming * mass) : undefined;
      const lagged = lag === undefined ? {} : { lag };
      const trap = zoning ? releasedAt(state, site.star.age) : state;
      const taken = books.walked ? takenOf(column, mass) : null;
      const closing =
        flows === null || lot.beyond || walk.nodes.length === 0
          ? null
          : walk.nodes[walk.nodes.length - 1];
      const steam = closing === null ? null : steamOver(closing, open * mass);
      const bed = bedAt(mass, radius, site.star.age, ground, sky.facing);
      const land = 1 - laidOver(trap, open * mass - (steam ?? 0), mass, radius, bed, rise).flooded;
      books.closing =
        flows === null || closing === null
          ? null
          : breathAt(
              trap,
              site.star.age,
              closing,
              flows,
              mass,
              radius,
              open * mass,
              rise,
              bed,
              biota?.oxygen ?? 0,
              meltUnder(closing, beneath, radius, open * mass),
              steam,
              burningFor(biota, holding, mass, radius),
              breathingFor(biota, holding, mass, radius, site.star.age, land),
              found,
            );
      const airing = airingOf(books.closing, mass, radius, land);
      const stockAt = (dioxide: number | null, leaving: number[] | null = null) =>
        stockOf(
          trap,
          column,
          steaming,
          gas,
          outgassed,
          dioxide,
          nitrogenOf(degassedNow, grownNow, column, mass),
          holding,
          taken,
          leaving,
          airing,
          biota,
        );
      const fleeing = (dioxide: number | null, dissolved: Dissolved | null = null) =>
        books.walked ? fleeOf(trap, stockAt(dioxide), mass, column, dissolved) : STAYING;
      const volatilesUnder =
        (deck: Deck) =>
        (dioxide: number | null, leaving?: number[]): Volatiles => ({
          glow,
          distance: site.distance,
          pull: gravityOf(mass, radius),
          hue,
          stock: stockAt(dioxide, leaving),
          pool: column * DAMP_LEAST,
          frozen,
          ...(deck.deck > 0 ? deck : {}),
          ...(boilNow === undefined ? {} : { boil: boilNow }),
          well: gravityOf(mass, radius) * radius,
          ...(steamy ? { beneath, ...lagged } : {}),
          ...laidGiven(trap),
        });
      if (!zoning) {
        const given = { ...volatilesUnder(NO_DECK)(null, fleeing(null)), flow };
        const coldest = loneCold(sky) * climateOf(given).heat;
        return { climate: climateOf({ ...given, cold: coldest }), bands: null, giving: 0, trap };
      }
      const place: Place = {
        sky,
        host: framing.light - site.lent,
        lent: site.lent,
        fall: Math.max(0, glow / (4 * Math.PI * Real.pow(site.distance, 2)) - framing.light),
        mass,
        radius,
        steady: steaming > 0,
        water: open * mass,
        salt: ice > 0 ? (SEA_SALT * water * open) / ice : 0,
        bed,
        rise,
        flow,
        ...(biota === null || biota.ground === null ? {} : { ground: biota.ground }),
      };
      const shone = place.host + place.lent + place.fall;
      const lit = lightAt(glow, site.distance);
      const darkened =
        cooled !== null &&
        cooled < lit &&
        trap.frost === null &&
        litBy({ given: volatilesUnder(NO_DECK)(null), place }, cooled / lit, null).frozen;
      const solve = (over: Deck, from: Trap) => {
        const volatilesOf = volatilesUnder(over);
        return swungFor(
          swinging?.ends(site.star.age) ?? null,
          (tried) =>
            zonedFor(
              tried,
              {
                time: site.star.age,
                grown: grownNow,
                mass,
                radius,
                light: lit,
                boil: boilNow ?? boilsAt(volatilesOf(null)),
              },
              open * mass,
              flows,
              holding[DIOXIDE],
              volatilesOf,
              place,
              fleeing,
              true,
              biota?.weathering ?? 1,
              buryingFor(biota, volatilesOf),
              ((books.closing?.weathered ?? 0) + (books.closing?.heated ?? 0)) *
                (site.star.age - books.ledger.time),
            ),
          place,
          from,
        );
      };
      const {
        zoned,
        carbon,
        cycling,
        swung,
        trap: left,
      } = deckedFor(
        deckFrom(() => sky, shone, radius, hue),
        (air) => deckOver(() => sky, shone, radius, hue, air),
        solve,
        boilNow === undefined || lit < boilNow,
        darkened ? { ...trap, frost: FROZEN_OVER } : trap,
      );
      const { bands, winter } = swung;
      return {
        climate: zoned.climate,
        bands,
        winter,
        ...(zoned.rain === null ? {} : { rain: zoned.rain }),
        giving: carbon?.giving ?? 0,
        ...(carbon === null ? {} : { weathered: carbon.weathered }),
        cycling,
        zoned,
        trap: left,
      };
    };
    const steamed = steamy ? steaming : 0;
    const kept = trap.frost;
    const start = { ...trap, laid: zoning && !fluid ? heldSea(trap, steamy) : undefined };
    let radius = over(steamed);
    let aired = airOf(radius, null, start);
    const aloft = fluid ? 0 : steamIn(aired.climate) / columnOf(mass, radius);
    if (Math.abs(aloft - steamed) > WIDTH_LOST) {
      radius = over(aloft);
      aired = airOf(radius, null, aired.trap);
    }
    const zonedNow = aired.zoned;
    if (zonedNow !== undefined) {
      aired = layWater(
        aired,
        (read) => read.zoned ?? zonedNow,
        (read) => (books.closing?.lived && read.weathered !== undefined ? read.weathered : null),
        (found, state) =>
          airOf(radius, found, { ...state, frost: state.bare === null ? kept : null }),
      );
    }
    const laidNow = aired.trap.laid === true;
    const throughKept = laidNow && aired.trap.through;
    const { climate, bands, winter, rain, giving, weathered, cycling } = aired;
    const { bright } = climate;
    const lag = lagOver(nodeNow, radius, steaming * mass);
    const limb =
      steamy && bright !== undefined
        ? limbOf({
            ...climate,
            mass,
            radius,
            sent: (lightAt(glow, site.distance) * (1 - bright)) / 4,
            hue,
            beneath: heldOver(
              site.star.age,
              under ?? passing((sent ?? decay) / (4 * Math.PI * Real.pow(radius, 2))),
            ),
            ...(lag === undefined ? {} : { lag }),
          })
        : null;
    return {
      mass,
      iron,
      rock,
      ice,
      gas,
      held,
      radius,
      climate,
      bands,
      winter,
      rain,
      limb,
      giving,
      weathered: weathered ?? null,
      cycling: cycling ?? false,
      steady: steaming > 0,
      laid: laidNow,
      through: throughKept,
      trap: aired.trap,
    };
  };
  const surfaceAt = (
    node: Then,
    degassed: number,
    flows: Flows,
    rise: number,
    power: number,
    beneath: Beneath,
    ground: Ground,
  ): Surface => {
    const released = releasedAt(books.trap, node.time);
    const biota = biotaAt(node.time);
    const ice = node.water / node.mass;
    const left = node.water - node.held;
    const open = left > RESIDUE * node.water ? left : 0;
    const lit = 4 * Math.PI * Real.pow(node.distance, 2) * node.light;
    const gas = grownGasOf(lot.gas, node.mass, lot.mass);
    const held = holdingAt(node);
    const overhead = skyThen(node.time);
    const host = Math.max(0, node.light - node.lent - node.fall);
    const span = node.time - books.ledger.time;
    const melted = shiftedFlows(flows, books.ledger.flows).melted;
    const readOn = (radius: number, found: Weathered | null, trap: Trap) => {
      const at = { ...node, radius };
      const column = columnOf(node.mass, radius);
      const flow = (power * node.grown) / (4 * Math.PI * Real.pow(radius, 2));
      const lag = lagOver(node, radius, node.steady ? open : 0);
      const lagged = lag === undefined ? {} : { lag };
      const under = heldOver(node.time, beneath);
      const taken = takenOf(column, node.mass);
      const steam = steamOver(node, open);
      const bed = bedAt(node.mass, radius, node.time, ground, overhead.facing);
      const land = 1 - laidOver(trap, open - (steam ?? 0), node.mass, radius, bed, rise).flooded;
      const breath = lot.beyond
        ? null
        : breathAt(
            trap,
            node.time,
            node,
            flows,
            node.mass,
            radius,
            open,
            rise,
            bed,
            biota?.oxygen ?? 0,
            meltUnder(node, under, radius, open),
            steam,
            burningFor(biota, held, node.mass, radius),
            breathingFor(biota, held, node.mass, radius, node.time, land),
            found,
          );
      const airing = airingOf(breath, node.mass, radius, land);
      const stockAt = (dioxide: number | null, leaving: number[] | null = null) =>
        stockOf(
          trap,
          column,
          node.steady ? open / node.mass : 0,
          gas,
          ventedOf(degassed / EARTH_DEGASSED, node.mass),
          dioxide,
          nitrogenOf(degassed, node.grown, column, node.mass),
          held,
          taken,
          leaving,
          airing,
          biota,
        );
      const fleeing = (dioxide: number | null, dissolved: Dissolved | null = null) =>
        fleeOf(trap, stockAt(dioxide), node.mass, column, dissolved);
      const volatilesUnder =
        (deck: Deck) =>
        (dioxide: number | null, leaving?: number[]): Volatiles => ({
          glow: lit,
          distance: node.distance,
          pull: gravityOf(node.mass, radius),
          hue: node.hue,
          stock: stockAt(dioxide, leaving),
          pool: column * DAMP_LEAST,
          frozen: ice > ICY_SHARE && balanceHeat(lit, node.distance, 0) < 1.3 * ICE_HEAT,
          ...(deck.deck > 0 ? deck : {}),
          boil: node.boil,
          well: gravityOf(node.mass, radius) * radius,
          ...(node.light >= node.boil ? { beneath: under, ...lagged } : {}),
          ...laidGiven(trap),
        });
      const place: Place = {
        sky: overhead,
        host,
        lent: node.lent,
        fall: node.fall,
        mass: node.mass,
        radius,
        steady: node.steady,
        water: open,
        salt: node.water > 0 ? (node.salt * open) / node.water : 0,
        bed,
        rise,
        flow,
        ...(biota === null || biota.ground === null ? {} : { ground: biota.ground }),
      };
      const solved = deckedFor(
        deckFrom(() => overhead, node.light, radius, node.hue),
        (air) => deckOver(() => overhead, node.light, radius, node.hue, air),
        (over, from) => {
          const volatilesOf = volatilesUnder(over);
          return swungFor(
            swingThen(node.time)?.ends(node.time) ?? null,
            (tried) =>
              zonedFor(
                tried,
                at,
                open,
                flows,
                held[DIOXIDE],
                volatilesOf,
                place,
                fleeing,
                false,
                biota?.weathering ?? 1,
                buryingFor(biota, volatilesOf),
                ((breath?.weathered ?? 0) + (breath?.heated ?? 0)) * span,
              ),
            place,
            from,
          );
        },
        node.light < node.boil,
        trap,
      );
      return { ...solved, place, column, flow, lag, breath, stockAt };
    };
    const kept = released.frost;
    const start = { ...released, laid: heldSea(released, node.light >= node.boil) };
    const steamed = node.light >= node.boil && node.steady ? open : 0;
    const airless = !node.steady && !held.includes(true);
    let read = readOn(airless ? node.radius : widthUnder(node, steamed), null, start);
    const aloft = (steamIn(read.zoned.climate) * node.mass) / read.column;
    if (Math.abs(aloft - steamed) > WIDTH_LOST * node.mass) {
      read = readOn(widthUnder(node, aloft), null, start);
    }
    const width = read.place.radius;
    read = layWater(
      read,
      (one) => one.zoned,
      (one) => (one.breath?.lived && one.carbon !== null ? one.carbon.weathered : null),
      (found, state) =>
        readOn(width, found, { ...state, frost: state.bare === null ? kept : null }),
    );
    const laidNow = read.trap.laid === true;
    const throughKept = laidNow && read.trap.through;
    const { zoned, given, carbon, fled: leaving, cycling, swung } = read;
    const { place, column, flow, lag, breath, stockAt } = read;
    const { radius } = place;
    if (carbon !== null) {
      books.hoard = carbon.hoard;
      for (const audit of audits) {
        audit(books.hoard, breath, books.ledger);
      }
    }
    if (breath !== null) {
      books.ledger = {
        ...breath.ledger,
        oxygen: held[OXYGEN] ? breath.ledger.oxygen * (1 - leaving[OXYGEN]) : 0,
      };
    }
    stockAt(null).forEach((amount, index) => {
      const own = index === OXYGEN || index === METHANE || (index === DIOXIDE && carbon !== null);
      if (HEAVY[index] && !own) {
        books.fled[index] += (leaving[index] * amount * node.mass) / column;
      }
    });
    if (!held[NITROGEN] && node.time >= freezing) {
      const given = nitrogenOf(degassed, node.grown, column, node.mass);
      books.fled[NITROGEN] = (given * node.mass) / column;
    }
    books.escaped = walk.nodes.length;
    books.trap = {
      frost: swung.frost,
      cold: zoned.cold,
      wet: zoned.wet,
      shift: zoned.shift,
      sunk: (cagedIn(swung.bands) * 4 * Math.PI * Real.pow(radius, 2)) / node.mass,
      coldAt: node.time,
      washing: zoned.rain === null ? null : washOf(zoned),
      sinking: washOf(zoned),
      laid: laidNow,
      through: throughKept,
      bare: null,
    };
    books.stood = standingOn(node.mass, radius);
    books.reading = zoned.frozen ? { given, place, light: node.light } : null;
    if (swung.bands.flooded > 0) {
      walk.wet();
    }
    const { climate } = zoned;
    if (lag !== undefined && node.arose !== null && node.arose > freezing) {
      const { lag: _, ...settling } = given;
      const { heat } = climateOf({ ...settling, shift: zoned.shift });
      if (Math.abs(heat - climate.heat) > LAGGING * heat) {
        walk.warming();
      }
    }
    return {
      since: trim(node.time),
      heat: trim(climate.heat),
      sea: swung.bands.open > 0,
      air: trim(climate.air),
      water: trim(open),
      held: trim(node.held),
      ...talliedOf({
        gases: climate.gases,
        light: host,
        hue: node.hue,
        weathered: carbon?.weathered ?? null,
        breath,
        flow,
        melt: span > 0 ? Math.max(0, melted) / span : 0,
        cycling,
      }),
      ultraviolet: litAt(node.time, node.distance),
      ...(laidNow ? { laid: true } : {}),
      ...(throughKept ? { through: true } : {}),
      ...trimmedBands(swung.bands),
    };
  };
  const first = keptFrom(books.trap, Math.min(water, past?.lost ?? 0), 1, false);
  const bared =
    past !== null &&
    first.ice * first.mass > first.held &&
    bare > BARE_ICE &&
    !holdsSteam(first.mass, first.radius, bare);
  const lostFirst = bared ? water - frozenHeld : Math.min(water, past?.lost ?? 0);
  const settledOnce = bared ? keptFrom(books.trap, lostFirst, 1, false) : first;
  const hardened = frozenAt(course);
  const hardNode = past?.nodes.findLast(
    (node) => node.time <= (site.star.age <= hardened ? course.done : hardened),
  );
  const lostHard = hardNode === undefined ? lostFirst : Math.min(lostFirst, water - hardNode.water);
  const innerOf = (): Physics => {
    const once = bodyOf(settledOnce, null);
    if (bared) {
      return once;
    }
    const mass = born - lostHard;
    const after = (share: number) => (share * born) / mass;
    const shares = {
      iron: after(framing.iron),
      rock: after(framing.rock),
      ice: Math.max(0, water - lostHard) / mass,
      gas: after(drawn),
    };
    const radius = lostHard > WIDTH_LOST * born ? radiusOf(mass, shares) : framing.radius;
    return { ...once, mass, ...shares, radius, heat: LYING_HEAT, air: 0, gases: [] };
  };
  const mixedNow = (): Mixed => {
    const before = books.surfaces[books.surfaces.length - 1];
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
  );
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
        : () => {
            const open = Math.max(0, node.water - held);
            const { radius } = books.stood;
            const bed = bedNow ?? rockBedOf(node.mass, radius, false, 0);
            return breathAt(books.trap, next, node, flows, node.mass, radius, open, rise, bed).sink;
          };
    walk.to(time, held, beneath);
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
    const lived = walk.times[Math.max(0, walk.times.length - 2)];
    books.degassing = degassed;
    walkTo(
      Math.max(Math.min(time * (1 + SWITCHING), lived), walk.times[0]),
      held,
      flows,
      rise,
      beneath,
    );
    const node = walk.nodes[walk.nodes.length - 1];
    if (books.surfaces[books.surfaces.length - 1]?.since !== trim(node.time)) {
      books.surfaces.push(surfaceAt(node, degassed, flows, rise, power, beneath, ground));
      books.laidAt = node.time;
      walk.ahead();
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
  type Kept = ReturnType<typeof keptFrom>;
  const bornWhole: Whole = {
    mass: born,
    radius: radiusOf(born, {
      iron: framing.iron,
      rock: framing.rock,
      ice: framing.ice,
      gas: drawn,
    }),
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
              lineageOf(lot, vent.past, vent.past[vent.past.length - 1].since, blows),
            ),
          }),
      ...(lot.decay === undefined ? {} : { decay: lot.decay }),
      ...(lot.thorium === undefined ? {} : { thorium: lot.thorium }),
      sulfur: lot.sulfur,
      mass: made.mass,
      radius: made.radius,
      iron: made.iron,
      rock: made.rock,
      ice: made.ice,
      gas: made.gas,
      lost: born - made.mass,
      whole: bornWhole,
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
      day: lock === undefined ? Math.max(sky.day, fluid ? quickestOf(made) : 0) : year / lock,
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
        later: () => pastOf(lasting, course, record, detail, opening).nodes,
      });
    }
    if (physics.mass < born) {
      unspent.set(physics, {
        ...physics,
        mass: born,
        radius: framing.radius,
        iron: framing.iron,
        rock: framing.rock,
        ice: framing.ice,
        gas: drawn,
      });
    }
    return physics;
  };
  const laid = past === null || !airy || !followed ? null : innerOf();
  const marched =
    laid === null
      ? null
      : warmthOf(
          laid,
          site.around,
          walk.times.length === 0 ? undefined : reckon,
          stopsOf(walk.times),
        );
  if (marched !== null) {
    walkTo(
      site.star.age,
      marched.held,
      marched.flows,
      marched.mantle === null ? 0 : riseOf(marched.mantle, marched.plates),
      marched.beneath ?? undefined,
    );
    books.walked = true;
  }
  const lostNow = marched === null ? lostFirst : Math.min(water, walk.lost);
  const heldNow = Math.min(water - lostNow, marched === null ? frozenHeld : marched.held);
  const ventOf = (made: Kept): Vent | null => {
    if (fluid || lot.beyond) {
      return null;
    }
    const bands = trimmedBands(made.bands ?? calmBands(made.climate.heat));
    const gathered = made.ice * made.mass;
    const open = gathered - made.held;
    const held = trimHeld(made.held, trim(made.ice) * trim(made.mass));
    const span = site.star.age - books.ledger.time;
    const melted =
      marched === null ? 0 : Math.max(0, shiftedFlows(marched.flows, books.ledger.flows).melted);
    const now: Surface = {
      since: trim(site.star.age),
      heat: trim(made.climate.heat),
      sea: bands.open > 0,
      air: trim(made.climate.air),
      water: open > RESIDUE * gathered ? trim(open) : 0,
      held,
      ...talliedOf({
        gases: made.climate.gases,
        light: framing.light - site.lent,
        hue,
        weathered: made.weathered,
        breath: books.closing,
        flow: (power ?? 0) / (4 * Math.PI * Real.pow(made.radius, 2)),
        melt: span > 0 ? melted / span : 0,
        cycling: made.cycling,
      }),
      ultraviolet: litAt(site.star.age, site.distance),
      ...(made.laid ? { laid: true } : {}),
      ...(made.through ? { through: true } : {}),
      ...bands,
    };
    return {
      carbon: trim(made.giving * DIOXIDE_WEIGHT),
      held,
      redox: trim(lot.redox),
      redoxNow: trim(redoxIn((books.closing ?? books).ledger)),
      ferric: trim((books.closing ?? books).ledger.ferric),
      past: marched === null ? [] : [...books.surfaces, now],
    };
  };
  const riseNow = marched?.mantle == null ? 0 : riseOf(marched.mantle, marched.plates);
  const settling = (trap: Trap, degassed: number, power: number | null, beneath: Beneath | null) =>
    keptFrom(
      trap,
      lostNow,
      degassed / EARTH_DEGASSED,
      true,
      heldNow,
      marched?.flows ?? null,
      riseNow,
      power,
      beneath,
      marched === null
        ? UNPLATED
        : {
            plates: marched.plates,
            piped: power !== null && power > 0 ? Math.min(1, Math.max(0, marched.melt) / power) : 0,
          },
    );
  const under = marched?.beneath ?? null;
  const powerOf = ({ flow }: Pick<Warmth, "flow">, radius: number) =>
    flow * 4 * Math.PI * Real.pow(radius, 2);
  const power = marched === null || laid === null ? null : powerOf(marched, laid.radius);
  const airless =
    marched === null &&
    !fluid &&
    settledOnce.climate.air === 0 &&
    !(settledOnce.steady && settledOnce.climate.heat > VAPOR_STILL) &&
    !(settledOnce.ice >= DAMP_LEAST && settledOnce.ice < ICY_SHARE);
  let made = airless
    ? { ...settledOnce, held: heldNow }
    : settling(books.trap, marched?.degassed ?? EARTH_DEGASSED, power, under);
  const again = marched === null ? null : warmthOf(bodyOf(made, ventOf(made)), site.around);
  const flowing = (power ?? 0) / (4 * Math.PI * Real.pow(made.radius, 2));
  if (
    again !== null &&
    marched !== null &&
    (again.degassed !== marched.degassed ||
      Math.abs(again.flow - flowing) > 4 * WARM_CLOSE * givenOff(made.climate.heat))
  ) {
    made = settling(
      { ...books.trap, frost: made.trap.frost },
      again.degassed,
      powerOf(again, made.radius),
      under,
    );
  }
  const formed = {
    ...bodyOf(made, ventOf(made)),
    ...(airless ? { bands: calmBands(made.climate.heat) } : {}),
  };
  const warmable = (from: Kept, { bands }: Physics) => {
    if (bands !== undefined) {
      const again = (flow: number, beneath: Beneath | null): Warmed => {
        const next = settling(
          { ...books.trap, frost: bornFrost },
          EARTH_DEGASSED,
          powerOf({ flow }, from.radius),
          beneath,
        );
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
  const physics =
    site.pulls === undefined || marched !== null
      ? formed
      : {
          ...formed,
          pulls: site.pulls.map((pull) => ({
            ...pull,
            ground: trim(frozenHeat(starlightAt(record, pull.since))),
          })),
        };
  return known(physics);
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
