import { CARBON_PER_WATER, CARBON_SPREAD } from "./carbon.ts";
import { elementsOf, SUN_MIXTURE, thoriumOf } from "./cloud.ts";
import { giantShare, lawful, ownHeat } from "./cooled.ts";
import { diskOf, ICE_GRAIN, ROCK_GRAIN } from "./disks.ts";
import { breakOf, fullOf, paceOf, rateOf, storeOf } from "./figure.ts";
import { starSent } from "./glare.ts";
import { joinedAt } from "./growth.ts";
import { siliconOf, sulfurOf } from "./heat.ts";
import type { Blow } from "./history.ts";
import { leastWrap, radiusOf, turningOf, wrapped } from "./interior.ts";
import { type Birth, birthOf, moonMix, planetMix } from "./mix.ts";
import { NITROGEN_PER_CARBON, NITROGEN_SPREAD } from "./nitrogen.ts";
import {
  ASTRONOMICAL_UNIT,
  BROWN_LEAST,
  balanceHeat,
  burntShare,
  COOLING_AGE,
  DAY,
  densityOf,
  dwarfHeat,
  EARTH_MASS,
  formedAge,
  frostOf,
  GIGAYEAR,
  gasAlbedo,
  gasShare,
  glowOf,
  gravityOf,
  HOUR,
  hillOf,
  ICE_HEAT,
  ICY_SHARE,
  innerHeat,
  JUPITER_MASS,
  lightAt,
  rocheOf,
  SUN_GLOW,
  SUN_MASS,
  starborn,
  strippedShare,
  trackedShare,
  YEAR,
  youngRadius,
} from "./physics.ts";
import { createRandom, type Random } from "./random.ts";
import * as Real from "./real.ts";
import type { Site } from "./sites.ts";
import { ironOf } from "./solids.ts";
import { bracketedRoot } from "./solve.ts";
import { amid, between, decades, widthsAlong, widthsHalved } from "./spans.ts";
import {
  anyhow,
  drawStruck,
  INTACT_MOST,
  isolationOf,
  type Struck as Merged,
  type Merging,
  stirredSpin,
  unitOf,
} from "./strike.ts";
import { tornAt } from "./tides.ts";
import type { Disk, Gas, Physics, Planted, Vector } from "./types.ts";
import { lengthOf, scale } from "./vector.ts";

export interface Lot {
  mass: number;
  vigor: number;
  gas: number;
  damp: number;
  metal: number;
  beyond: boolean;
  sulfur: number;
  silicon: number;
  luck: number;
  vent: number;
  blend: Partial<Record<Gas, number>>;
  nitrogen: number;
  carbon: number;
  uncapped?: boolean;
  decay?: number;
  thorium?: number;
  potassium?: number;
  parted?: number;
  redox: number;
  origin: number;
  planted?: Planted;
  struck?: number;
  free: number | null;
  before: number | null;
  lean?: number;
  moon: Laying | null;
  ring: Disk[];
  rim: Disk[];
  wear: number;
  breaks: number[];
  shed: number;
  inflow: number;
}

interface Struck {
  share: number;
  reach: number;
  whole: boolean;
}

interface Laying extends Struck {
  icy: boolean;
}

interface Finish {
  day: number;
  before: number | null;
  moon: Struck | null;
  struck: number | null;
  lean: number | null;
}

const DOUBLE_LEAST = 0.04;
const DOUBLE_ICE = [-4, 0];
const DOUBLE_ICE_SHARE = 0.45;
export const ICY_MOONS = 0.8;
export const ICY_MOONS_MOST = 0.2;
const DAMP_DRY = [-5.3, -4.7];
const DAMP_WET = [-4, -2];
const DAMP_OCEAN = [-2, -0.5];
const DISK_ICE = [
  [JUPITER_MASS, 4.5 * ASTRONOMICAL_UNIT],
  [12 * JUPITER_MASS, 3.1 * ASTRONOMICAL_UNIT],
];
const OCEAN_SHARE = 0.2;
const CORE_TAKEN = 0.6;
const CORE_GROWTH = 0.35;
const CORE_TAKEN_MOST = 0.95;
const CORE_HELD = 0.036;
const CORE_BEND = 1.5;
const CORE_LATE = 0.1;
const DRY_STARS = [
  [0.4, 0.95],
  [0.6, 0.5],
  [0.8, 0.5],
  [1, 0.3],
];
const DAMP_SALT = 0x6c8e9cf5;
const REDOX = [-2, 4];
const REDOX_SALT = 0x9e3779b9;
const LIFE_SALT = 0xb5c0fbcf;
const RING_SHARE_FLUID = 0.45;
const RING_SHARE_SOLID = 0.05;
const RING_NEAR = 1.15;
export const RING_HEAT = 1200;
const RING_SALT = 0x51ed270b;
const RING_WEAR = [8, 9];
const BREAK_YEARS = 1e9;
const BREAK_SPAN = 14 * GIGAYEAR;
const SHED_SHARE = 0.5;
const SHED_MASS = [Real.log10(5e-6), Real.log10(5e-5)];
const INFLOW = [Real.log10(0.02 / (1e6 * YEAR)), Real.log10(0.2 / (1e6 * YEAR))];
const FINISH_SALT = 0x428a2f98;
const LOCKED_SALT = 0x71374491;
export const SUBMOON_REST = 0.33;

function ringOf(
  mass: number,
  radius: number,
  fluid: boolean,
  bare: number,
  hold: number,
  random: Random,
  sure = false,
): Disk[] {
  const share = fluid ? RING_SHARE_FLUID : RING_SHARE_SOLID;
  if ((!sure && random.next() >= share) || bare > RING_HEAT) {
    return [];
  }
  const ice = bare < ICE_HEAT ? between(random, 0.6, 1) : between(random, 0, 0.1);
  const grain = ROCK_GRAIN - (ROCK_GRAIN - ICE_GRAIN) * ice;
  const density = densityOf(mass, radius);
  const limit = Math.min(0.95 * rocheOf(radius, density, grain), hold);
  const dense = fluid && random.next() < 0.4;
  const inner = radius * between(random, RING_NEAR, 1.5);
  const gathers = tornAt(radius, density, grain);
  const outer = Math.min(limit, Math.max(gathers, radius * between(random, 1.8, 2.4)));
  if (outer < inner * RING_NEAR) {
    return [];
  }
  const depth = dense ? between(random, 0.55, 0.95) : between(random, 0.2, 0.5);
  return [diskOf(inner, outer, ice, { depth })];
}

export function sharesOf(gas: number, damp: number, metal: number) {
  const ice = (1 - gas) * damp;
  const iron = (1 - gas) * (1 - damp) * metal;
  return { iron, rock: 1 - gas - ice - iron, ice, gas };
}

type Aging = Pick<Physics, "mass" | "vigor" | "iron" | "rock" | "ice" | "gas" | "hot">;

const FORMED_KEPT = 4096;
const GIVING_TURNS = 40;
const DIM_LIGHT = 0.5;
const GIVING_SAME = 1e-7;
const GIVING_SLOPE = 4.4;
const formedAges = new Map<string, number>();

function usualWidth(body: Aging, lit: number): number {
  return radiusOf(body.mass, body, innerHeat(body.mass, COOLING_AGE, body.vigor), lit);
}

function formedOf(body: Aging, lit: number): number {
  const { mass, vigor, iron, rock, ice, gas } = body;
  const key = `${mass} ${vigor} ${lit} ${iron} ${rock} ${ice} ${gas}`;
  const known = formedAges.get(key);
  if (known !== undefined) {
    return known;
  }
  const formed = formedAge(mass, usualWidth(body, lit), vigor);
  if (formedAges.size >= FORMED_KEPT) {
    formedAges.clear();
  }
  formedAges.set(key, formed);
  return formed;
}

export function agingOf(body: Aging, whole: number, lit = 0): (age: number) => number {
  return (age) => Math.max(0, age - whole) + formedOf(body, lit);
}

export function leastWidth({ mass, hot }: Aging, age: number): number {
  const share = hot ? 1 : burntShare(mass);
  return share > 0 ? share * youngRadius(mass, age) : 0;
}

interface Shining {
  heat: number;
  wide: () => number;
  widthAt: (inner: number) => number;
}

function lightLed({ mass, hot }: Aging): number {
  return hot ? 0 : giantShare(mass) * (1 - trackedShare(mass));
}

function shiningOf(
  body: Aging,
  whole: number,
  now?: number,
  sizedAt = (inner: number, lit: number) => radiusOf(body.mass, body, inner, lit),
): (age: number, lit: number) => Shining {
  const { mass, hot } = body;
  const aging = whole > 0 && lawful(mass) ? agingOf(body, whole, now) : (age: number) => age;
  const led = lightLed(body);
  return (age, lit) => {
    const heat = hot
      ? dwarfHeat(mass, age)
      : ownHeat(body, lit, { aged: aging(age), since: Math.max(0, age - whole), age });
    const least = leastWidth(body, age);
    const widthAt = (inner: number) => Math.max(sizedAt(inner, lit), least);
    const wide = () =>
      (led > 0 ? Real.pow(usualWidth(body, now ?? lit), led) : 1) *
      (led < 1 ? Real.pow(widthAt(heat), 1 - led) : 1);
    return { heat, wide, widthAt };
  };
}

function heatGiving({ heat, wide, widthAt }: Shining): number {
  let [low, high] = [Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY];
  let [last, lastMiss] = [Number.NaN, Number.NaN];
  let at = Real.log(heat);
  const aim = 2 * Real.log(wide()) + 4 * at;
  for (let turn = 0; turn < GIVING_TURNS; turn++) {
    const miss = 2 * Real.log(widthAt(Real.exp(at))) + 4 * at - aim;
    if (Math.abs(miss) < GIVING_SAME) {
      break;
    }
    [low, high] = miss > 0 ? [low, at] : [at, high];
    const slope = (miss - lastMiss) / (at - last);
    [last, lastMiss] = [at, miss];
    const next = at - miss / (slope > 4 ? slope : GIVING_SLOPE);
    at = next > low && next < high ? next : (low + high) / 2;
  }
  return Real.exp(at);
}

export function givingOf(
  body: Aging,
  whole: number,
  now: number,
): (age: number, lit: number) => number {
  const along = body.mass < BROWN_LEAST ? widthsAlong : widthsHalved;
  const laidUnder = (light: number) => along((inner) => radiusOf(body.mass, body, inner, light));
  const [sunned, dark] = [laidUnder(now), laidUnder(0)];
  const dim = Real.pow(DIM_LIGHT, 0.25) * now;
  const warmed = (inner: number, light: number) => Real.log(1 + Real.pow(light / inner, 4));
  const widths = (inner: number, light: number) => {
    const share = light < dim ? warmed(inner, light) / warmed(inner, dim) : 1;
    return share < 1 ? amid(dark(inner), sunned(inner), share) : sunned(inner);
  };
  const shining = shiningOf(body, whole, now, widths);
  return (age, lit) => {
    const { heat, wide } = shining(age, lit);
    return glowOf(wide(), heat);
  };
}

export function coolingOf(
  body: Aging,
  whole = 0,
  now?: number,
): (age: number, lit: number) => number {
  const shining = shiningOf(body, whole, now);
  return lightLed(body) > 0
    ? (age, lit) => heatGiving(shining(age, lit))
    : (age, lit) => shining(age, lit).heat;
}

export function framed(
  lot: Pick<Lot, "mass" | "vigor" | "gas" | "damp" | "metal" | "beyond">,
  site: Site,
  fed = 0,
) {
  const { mass, gas } = lot;
  const light = lightAt(site.star.glow, site.distance) + site.lent;
  const lit = 4 * Math.PI * Real.pow(site.distance, 2) * light;
  const bare = balanceHeat(lit, site.distance, 0);
  const then = site.past ?? {
    distance: site.distance,
    peak: site.star.glow,
    lent: site.lent,
    young: false,
  };
  const brightest =
    4 * Math.PI * Real.pow(then.distance, 2) * (lightAt(then.peak, then.distance) + then.lent);
  const once = balanceHeat(brightest, then.distance, 0);
  const worst = then.young ? once : Math.max(bare, once);
  const soaked = sharesOf(gas, lot.damp, lot.metal);
  const cold = fed > 0 ? radiusOf(mass, soaked) : 1;
  const falling = fed > 0 ? (gravityOf(mass, cold) * fed) / (Math.PI * cold) : 0;
  const glow = fed > 0 ? 4 * Math.PI * Real.pow(site.distance, 2) * (light + falling) : lit;
  const { iron, rock, ice } = soaked;
  const fluid = wrapped({ mass, iron, rock, ice, gas });
  const { age } = site.star;
  const whole = site.course && joinedAt(site.course, age);
  const shone = balanceHeat(lit, site.distance, gasAlbedo(mass));
  const aging = { mass, vigor: lot.vigor, ...soaked, ...(site.hot ? { hot: true } : {}) };
  const inner = fluid
    ? coolingOf(aging, whole, shone)(age, shone)
    : innerHeat(mass, age, lot.vigor);
  const sized = radiusOf(mass, { iron, rock, ice, gas }, inner, shone);
  const radius = fluid ? Math.max(sized, leastWidth(aging, age)) : sized;
  return { light, glow, bare, worst, inner, iron, rock, ice, radius, fluid };
}

function dryShare(sun: number): number {
  const suns = sun / SUN_MASS;
  const [first] = DRY_STARS;
  const last = DRY_STARS[DRY_STARS.length - 1];
  if (suns <= first[0]) {
    return first[1];
  }
  if (suns >= last[0]) {
    return last[1];
  }
  const at = DRY_STARS.findIndex(([most]) => most >= suns);
  const [low, from] = DRY_STARS[at - 1];
  const [high, to] = DRY_STARS[at];
  return amid(from, to, (suns - low) / (high - low));
}

export function coredOf(damp: number, mass: number): number {
  const earths = mass / EARTH_MASS;
  const taken = Math.min(CORE_TAKEN_MOST, CORE_TAKEN * Real.pow(earths, CORE_GROWTH)) * damp;
  const held = CORE_HELD * earths;
  const balanced = Real.pow(
    Real.pow(taken, -CORE_BEND) + Real.pow(held, -CORE_BEND),
    -1 / CORE_BEND,
  );
  return damp >= Real.pow(10, DAMP_OCEAN[0]) ? balanced : (1 - CORE_LATE) * balanced;
}

function dampOf(sun: number, around: Physics, spot: number, chance: Random): number {
  const pick = chance.next();
  const moon = !starborn(around);
  const span =
    moon && wrapped(around)
      ? DAMP_DRY
      : !moon && pick < OCEAN_SHARE
        ? DAMP_OCEAN
        : chance.next() < dryShare(sun)
          ? DAMP_DRY
          : DAMP_WET;
  return Real.pow(10, amid(span[0], span[1], spot));
}

export function iceReachOf(around: Physics): number {
  if (starborn(around) || !wrapped(around)) {
    return 1;
  }
  const [[light, near], [heavy, far]] = DISK_ICE;
  const share = Math.min(1, Math.max(0, Real.log(around.mass / light) / Real.log(heavy / light)));
  return (near + (far - near) * share) / frostOf(SUN_GLOW);
}

export function doubleOdds(earths: number): number {
  const [least, most] = DOUBLE_ICE;
  const left = Math.min(1, Math.max(0, (most - Real.log10(earths)) / (most - least)));
  return (DOUBLE_ICE_SHARE * left) / ICY_MOONS;
}

interface Finishing {
  orbit: number;
  day: number;
  vigor: number;
  fluid: boolean;
  blows?: Blow[];
}

const leanedBy = (spin: Vector): number =>
  Real.acos(Math.max(-1, Math.min(1, spin.z / lengthOf(spin))));

function finishOf(
  body: Pick<Physics, "mass" | "radius" | "iron" | "rock" | "ice" | "gas">,
  { orbit, day, vigor, fluid, blows }: Finishing,
): Finish | null {
  const { mass, radius } = body;
  const earths = mass / EARTH_MASS;
  const icy = body.ice >= ICY_SHARE;
  const calm = blows === undefined ? mass < isolationOf(orbit) : blows.length === 0;
  const chance = createRandom(Math.floor(vigor * 0x7fffffff) ^ FINISH_SALT);
  if (fluid && !blows?.length) {
    return null;
  }
  if (calm && !(icy && earths < ICY_MOONS_MOST && chance.next() < ICY_MOONS)) {
    return { day, before: null, moon: null, struck: null, lean: null };
  }
  const turning = turningOf(body);
  const sized = (heft: number) => ({
    mass: heft,
    radius: radius * Real.cbrt(heft / mass),
    turning,
  });
  const dayOf = (spin: Vector, held: Pick<Merging, "mass" | "radius">) =>
    (2 * Math.PI) / (rateOf(lengthOf(spin) / unitOf(held), turning) * breakOf(mass, radius));
  const own = () => unitOf(body) * storeOf(paceOf({ mass, radius, day }), turning);
  const heldBy = (spin: Vector, held: Pick<Merging, "mass" | "radius">): Vector =>
    scale(spin, Math.min(1, (fullOf(turning) * unitOf(held)) / lengthOf(spin)));
  const double = calm && mass < INTACT_MOST && chance.next() < doubleOdds(earths);
  const fits = ({ mass, moon }: Merged) =>
    !calm || (moon !== null && moon.mass >= DOUBLE_LEAST * mass === double);
  const falls = blows?.length ? blows : [undefined];
  const grown = mass / (blows?.at(-1)?.whole ?? mass);
  let target = sized(falls[0] === undefined ? mass : falls[0].whole);
  let spin = fluid
    ? { x: 0, y: 0, z: own() }
    : calm
      ? anyhow(chance, own())
      : stirredSpin(chance, target);
  let before = spin;
  let struck: Merged | undefined;
  for (const blow of falls) {
    target = sized(blow?.whole ?? mass);
    before = heldBy(spin, blow === undefined ? target : sized(blow.whole - blow.mass));
    struck = drawStruck(chance, { ...target, icy, calm, spin: before }, fits, blow);
    spin = struck.spin;
  }
  if (struck === undefined) {
    throw new Error("a planet is finished by no impact");
  }
  return {
    day: dayOf(spin, { radius, mass: struck.mass * grown }),
    before: fluid ? null : dayOf(before, target),
    moon: fluid
      ? null
      : struck.moon && {
          share: struck.moon.mass / (struck.mass * grown),
          reach: struck.moon.orbit / (radius * grown),
          whole: struck.moon.whole,
        },
    struck: fluid ? null : struck.energy,
    lean: leanedBy(spin),
  };
}

export interface Made {
  gas?: number;
  shed?: boolean;
  water?: number;
  metal?: number;
  sulfur?: number;
  silicon?: number;
  blows?: Blow[];
}

export interface Fitted {
  radius: number;
  age: number;
  most: number;
}

const FILLING = { start: 0.01, fine: 3e-3, clear: 1.01 };

export function filledTo(
  radius: number,
  widthOf: (gas: number) => number,
  [least, most]: [least: number, most: number],
): number {
  if (widthOf(0) >= radius) {
    return 0;
  }
  if (widthOf(least) >= radius) {
    return least;
  }
  if (widthOf(most) <= radius) {
    return most;
  }
  let before: [at: number, gap: number] | undefined;
  const { value } = bracketedRoot(
    (at) => Real.log(radius / widthOf(Real.exp(at))),
    Real.log(least),
    Real.log(most),
    FILLING.fine,
    "filling",
    {
      start: Real.log(FILLING.start),
      step: (at, gap) => {
        const [last, left] = before ?? [Number.NaN, Number.NaN];
        before = [at, gap];
        return at - (gap * (at - last)) / (gap - left);
      },
    },
  );
  return Real.exp(value);
}

const litAt = (glow: number, lent: number, distance: number) =>
  4 * Math.PI * Real.pow(distance, 2) * (lightAt(glow, distance) + lent);

export const bareHeatAt = (glow: number, lent: number, distance: number): number =>
  balanceHeat(litAt(glow, lent, distance), distance, 0);

const sulfuredWith = (iron: number, sulfur: number) => iron / (iron + (1 - sulfur) * (1 - iron));

export function lotOf(
  whole: number,
  site: Site,
  random: Random,
  locked: boolean,
  caught = false,
  born?: number,
  wrap?: number | Fitted,
  made?: Made,
): Lot {
  const then = site.past ?? { star: site.star, distance: site.distance, lent: site.lent };
  const lit = litAt(then.star.glow, then.lent, then.distance);
  const young = balanceHeat(lit, then.distance, 0);
  const vigor = random.next();
  const typical = gasShare(whole);
  const odds = (typical / (1 - typical)) * decades(random, -0.3, 0.3);
  const gathered = odds / (1 + odds);
  const beyond =
    made?.water === undefined
      ? (born ?? then.distance) > frostOf(lit) * (caught ? 1 : iceReachOf(site.around))
      : made.water >= ICY_SHARE;
  const spot = random.next();
  const delivered =
    made?.water ??
    (beyond
      ? amid(0.3, 0.65, spot)
      : dampOf(
          then.star.mass,
          site.around,
          spot,
          createRandom(Math.floor(vigor * 0x7fffffff) ^ DAMP_SALT),
        ));
  random.next();
  random.next();
  const sulfur = made?.sulfur ?? sulfurOf(young);
  const silicon = made?.silicon ?? siliconOf(young);
  const alloy = made?.metal ?? sulfuredWith(ironOf(elementsOf(site.cloud ?? SUN_MIXTURE)), sulfur);
  const cored = beyond ? 0 : coredOf(delivered, whole);
  const damp = delivered - cored;
  const metal = ((1 - delivered) * alloy + cored) / (1 - damp);
  const begun = site.hot ? { hot: true } : {};
  const keptOf = (share: number) => {
    const shares = sharesOf(share, damp, metal);
    const inner = coolingOf({ mass: whole, vigor, ...shares, ...begun })(site.star.age, young);
    const lost = strippedShare(
      whole,
      radiusOf(whole, shares, inner, young),
      site.hard ?? starSent(then.star.mass, 0.5, site.star.metals),
      then.distance,
    );
    return Math.max(0, share - lost);
  };
  const filledBy = ({ radius, age, most }: Fitted) => {
    const least = FILLING.clear * leastWrap(whole, sharesOf(0, damp, metal));
    const glow =
      4 *
      Math.PI *
      Real.pow(site.distance, 2) *
      (lightAt(site.star.glow, site.distance) + site.lent);
    const shone = balanceHeat(glow, site.distance, gasAlbedo(whole));
    return filledTo(
      radius,
      (share) => {
        const shares = sharesOf(share, damp, metal);
        const inner = coolingOf({ mass: whole, vigor, ...shares, ...begun })(age, shone);
        return radiusOf(whole, shares, inner, shone);
      },
      [least, most],
    );
  };
  const wrapping = typeof wrap === "object" ? filledBy(wrap) : wrap;
  const brought = wrapping ?? made?.gas ?? gathered;
  const kept = wrap !== undefined || made?.shed === true ? brought : keptOf(brought);
  const gone = made?.gas === undefined ? 0 : brought - kept;
  const mass = whole * (1 - gone);
  const gas = kept / (1 - gone);
  const core = { mass, vigor, gas, damp, metal, beyond, sulfur, silicon };
  const frame = framed(core, site);
  const luck = random.next();
  const vent = decades(random, -2.5, 2);
  const blend: Partial<Record<Gas, number>> = beyond
    ? {
        nitrogen: 1,
        methane: decades(random, -2, -0.7),
        "carbon dioxide": decades(random, -1, 0),
        ammonia: decades(random, -3, -2),
      }
    : { "carbon dioxide": 1 };
  const nitrogen = beyond
    ? 0
    : NITROGEN_PER_CARBON * decades(random, -NITROGEN_SPREAD, NITROGEN_SPREAD);
  const carbon = CARBON_PER_WATER * decades(random, -CARBON_SPREAD, CARBON_SPREAD);
  const slow = random.next() < 0.12;
  const spunBy = (draw: Random) =>
    frame.fluid
      ? HOUR * (mass < BROWN_LEAST ? between(draw, 8, 20) : between(draw, 2, 10))
      : slow
        ? DAY * decades(draw, 1.3, 2.4)
        : HOUR * decades(draw, 0.9, 1.8);
  const turns = locked ? null : spunBy(random);
  const finished = starborn(site.around)
    ? finishOf(
        { mass, gas, ...frame },
        {
          orbit: site.orbit,
          day: turns ?? spunBy(createRandom(Math.floor(vigor * 0x7fffffff) ^ LOCKED_SALT)),
          vigor,
          fluid: frame.fluid,
          ...(made?.blows === undefined ? {} : { blows: made.blows }),
        },
      )
    : null;
  const { struck = null, lean = null } = finished ?? {};
  const finish =
    turns === null || finished === null
      ? { day: turns, before: null, moon: null, struck, lean }
      : finished;
  const { day: free, before } = finish;
  const part = finish.moon && finish.moon.share / (1 - gas);
  const moon = finish.moon && {
    ...finish.moon,
    icy: beyond && part !== null && damp * (1 + part) >= part,
  };
  const hold = SUBMOON_REST * hillOf(site.orbit * (1 - site.stretch), mass, site.around.mass);
  const ring = ringOf(mass, frame.radius, frame.fluid, frame.bare, hold, random);
  const chance = createRandom(Math.floor(vigor * 0x7fffffff) ^ RING_SALT);
  const wear = YEAR * decades(chance, RING_WEAR[0], RING_WEAR[1]);
  const rim =
    ring.length > 0
      ? ring
      : ringOf(mass, frame.radius, frame.fluid, frame.bare, hold, chance, true);
  const breaks: number[] = [];
  for (let at = 0; ring.length > 0 && at < BREAK_SPAN; ) {
    at -= BREAK_YEARS * YEAR * Real.log(1 - chance.next());
    breaks.push(at);
  }
  const shed = chance.next() < SHED_SHARE ? decades(chance, SHED_MASS[0], SHED_MASS[1]) : 0;
  const inflow = decades(chance, INFLOW[0], INFLOW[1]);
  return {
    ...core,
    luck,
    vent,
    blend,
    nitrogen,
    carbon,
    redox: redoxOf(vigor),
    origin: lifeSeedOf(vigor),
    free,
    before,
    moon,
    ring,
    rim,
    wear,
    breaks,
    shed,
    inflow,
    ...(site.cloud === undefined ? {} : { thorium: thoriumOf(site.cloud) }),
    ...(struck === null ? {} : { struck }),
    ...(lean === null ? {} : { lean }),
  };
}

export function leftBy(lot: Lot): Lot {
  const { moon, gas } = lot;
  if (moon === null) {
    return lot;
  }
  const birth = birthOf(moon.icy, moon.whole, moon.share);
  return { ...lot, ...planetMix(lot, moon.share / (1 - gas), birth) };
}

export function remains({ mass, radius }: Physics): boolean {
  return mass > 0 && radius > 0;
}

export function brokenOff(drawn: Lot, host: Lot, birth: Birth, site: Site): Lot {
  const { beyond, sulfur, vent, blend, redox } = host;
  const lot = { ...drawn, ...moonMix(host, birth), beyond, sulfur, silicon: 0, vent, blend, redox };
  if (lot.ring.length === 0) {
    return lot;
  }
  const { radius } = framed(lot, site);
  const ring = lot.ring
    .map((disk) => ({ ...disk, inner: Math.max(disk.inner, RING_NEAR * radius) }))
    .filter(({ inner, outer }) => outer >= inner * RING_NEAR);
  return { ...lot, ring };
}

export function bareOf({ mass, gas, damp, metal }: Lot) {
  const shares = sharesOf(gas, damp, metal);
  return { mass, radius: radiusOf(mass, shares), ...shares };
}

function redoxOf(vigor: number): number {
  const [least, most] = REDOX;
  return least + (most - least) * createRandom(Math.floor(vigor * 0x7fffffff) ^ REDOX_SALT).next();
}

export function lifeSeedOf(vigor: number): number {
  return (Math.floor(vigor * 0x7fffffff) ^ LIFE_SALT) >>> 0;
}
