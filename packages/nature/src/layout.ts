import {
  type Centre,
  DWARF_LEAST,
  freeOf,
  GIANT_MASSES,
  giantsOf,
  innerAmongOf,
  innerEdgeOf,
  LAYER_SALT,
  LOSS,
  mixedOf,
  nodeOf,
} from "./architecture.ts";
import { metalsOf } from "./cloud.ts";
import { coldOf } from "./cold.ts";
import { GROWN_MOST, SOLID_YEARS } from "./disks.ts";
import { DOOMED_LEAST, type Fated, lastlyOf, solidsAt } from "./doomed.ts";
import type { GivenMoon, Zone } from "./drafts.ts";
import { drawnGapOf } from "./dust.ts";
import { type EncounterSetup, encountersOf, massOf, type Planet, pulledOf } from "./encounters.ts";
import { type Forming, formingOf } from "./forming.ts";
import { type Gathering, gatheredAt, solidsIn as solidsHeld } from "./gathering.ts";
import { isStruck, type Level, levelsBy, type Part } from "./growth.ts";
import {
  type Blow,
  type GatheredPoint,
  type History,
  type Line,
  type Moves,
  pointsOf,
  type Settled,
  settledOf,
  waitsOf,
} from "./history.ts";
import { blowsOf } from "./hotgrowth.ts";
import { trackOf } from "./infall.ts";
import { bareHeatAt, type Fitted, type Lot, leftBy, lotOf, type Made } from "./lots.ts";
import { type MakeUp, makeUpOf } from "./makeup.ts";
import { lifeIn } from "./metals.ts";
import { type Braced, looseOf, type Room, type Seat } from "./moons.ts";
import type { GasDisk } from "./nebula.ts";
import { makesOf } from "./parted.ts";
import {
  ASTRONOMICAL_UNIT,
  BROWN_LEAST,
  EARTH_MASS,
  frostOf,
  GIGAYEAR,
  holdOf,
  litReach,
  STAR_LEAST,
  SUN_GLOW,
  SUN_MASS,
  YEAR,
  yearOf,
} from "./physics.ts";
import {
  beltOf,
  clearingOf,
  GIANT_LEAST,
  giantStretch,
  massAt,
  momentOf,
  PLANET_MOST,
  STIRRED_STRETCH,
  touching,
} from "./planets.ts";
import { createRandom, type Random } from "./random.ts";
import * as Real from "./real.ts";
import { type Aged, agedOf, clearedOf, type Place, strippedOf } from "./shedding.ts";
import type { Site } from "./sites.ts";
import { type Misses, missesAgain, missesOf } from "./solve.ts";
import { amid, between } from "./spans.ts";
import type { Belt } from "./swarm.ts";
import { poleAt, tipped, turnedBy } from "./swings.ts";
import { heldBy, temperateOf } from "./temperate.ts";
import type { Bend, Disk, Physics, Plane } from "./types.ts";
import { normalize } from "./vector.ts";
import { sentOf } from "./water.ts";

export const OUTER_EDGE = 40 * ASTRONOMICAL_UNIT;
export const BLINDING = 2000 * SUN_GLOW;
export const HOLD_ROOM = 0.8;
export const APART = 6;
export const GAS_BEARING = 0.01;
export const INNER_EDGE = 0.02 * ASTRONOMICAL_UNIT;
export const STAR_CLEARANCE = 4;
export const FLOOR_SHARE = 0.7;
const PLANE_BUDGET = 2;
const BLOCK_SPREAD = 0.206;
const SCATTERED_SLANT = [0.087, 1.08];
const NEAR_REACH = 12;
const NEAR_SPREAD = [0.382, -1.28];
const DIM_REACH = 0.02;
const FIRST_SPAN = 1.3;
const FIRST_LEAN = 0.36;
const FIRST_ROOM = 0.5;
const STEPS = 12;
const STIRRED_SHARE = 0.06;
const CALM_STRETCH = 0.15;
const SCATTERED_SHARE = 0.75;
const SCATTERED_KEPT = 0.5;
const SCATTERED_STIRRED = 0.6;
const ROOM_SHARE = 0.8;
const TIED_REACH = 0.5 * ASTRONOMICAL_UNIT;
const TIED_HEAVY = [10 * EARTH_MASS, 0.3];
export const TIED_LAID = 0.1;
const BELT_REACH = 1.3;
const ZONE_LEAST = 10;
const COMPANION_SHARE = 0.06;
const COMPANION_MOST = 0.08;
const PLANET_SHARE = 0.85;
const ICY_YEARS = [1.45e8, 80, 2];
const BELT_SHARE = 0.6;
const ROOMY = [8, 10];
const WEDGE_MOST = 0.75;
const SPREAD_MOST = 3;
const PLANET_LEAST = 1e-3 * EARTH_MASS;
const GAINED = 2;
export const UNTOLD = 0.03;
const MODULE_STARS = [0.1, 5];
const RUNS_KEPT = 16;
const PARSEC = 3.0857e16;
const JACOBI = [1.7 * PARSEC, 2 * SUN_MASS];
export const LADDER = 5;
export const ZONE_DRAWS = {
  random: 1,
  turns: 2,
  dwarfs: 3,
  bodies: 4,
  plane: 5,
  module: 6,
  kept: 7,
  brown: 8,
  belts: 9,
  doomed: 10,
};
export const DRAWS = {
  lot: 1,
  haste: 2,
  tilt: 3,
  moons: 4,
  moonTurns: 5,
  rare: 6,
  sprout: 7,
  spun: 8,
  lean: 9,
  swing: 10,
  trojan: 11,
  moon: 12,
  named: 13,
};

export const ownOf = (seed: number, purpose: number) => createRandom(mixedOf(seed, purpose));

export interface Dice {
  random: Random;
  turns: Random;
  dwarfs: Random;
  world: number;
  zone: number;
}

export const zonedOf = (world: number, zone: number, purpose: number) =>
  mixedOf(world ^ LAYER_SALT, zone, LADDER, purpose);

export function diceOf(world: number, zone: number): Dice {
  return {
    random: createRandom(zonedOf(world, zone, ZONE_DRAWS.random)),
    turns: createRandom(zonedOf(world, zone, ZONE_DRAWS.turns)),
    dwarfs: createRandom(zonedOf(world, zone, ZONE_DRAWS.dwarfs)),
    world,
    zone,
  };
}

export type LaidBy = "ladder" | "module" | "inner" | "giant" | "temperate" | "cold";

export type LaidFrom = "process" | "empirical";

export const LAID_FROM: LaidFrom[] = ["process", "empirical"];

export interface Placed {
  orbit: number;
  mass: number;
  dwarf: boolean;
  kind: LaidBy;
  tied: boolean;
  laid: number;
  stretch: number;
  most: number;
  distance: number;
  site: Site;
  pitch: number;
  lot: Lot;
  done: number;
  levels?: Level[];
  history: History | null;
  moves?: Moves;
  begun?: number;
  seed: number;
  born?: number;
  own?: Plane;
  tilt?: number;
  lockSeed?: number;
  tide?: number;
  moons?: GivenMoon[];
}

export interface Strip {
  inner: number;
  outer: number;
  middle: number;
  ice: number;
  iceLaidBack: number;
  mass: number;
}

export interface Freed {
  thrown: number[];
  drawn: number[];
}

export interface Ledger {
  formed: number;
  kept: number;
  cut: number;
  freed: number;
  lost: number;
  belts: number;
  carried: number;
  outside: number;
  ground: number;
}

export interface Layout {
  scattered: boolean;
  belts: Strip[];
  belted: number[];
  free: Freed;
  ledger: Ledger | null;
}

export interface Zoning extends Layout {
  by: "module" | "layer";
}

export interface Leaning {
  turn: number;
  scatter: number;
  close: number;
}

export interface Leaner {
  physics: Pick<Physics, "mass" | "orbit" | "stretch">;
  pitch: number | null;
  leaning: Leaning;
  own?: Plane;
}

export interface Leaned {
  lean: number;
  turn: number;
  by: Bend;
}

export function siteOf(
  zone: Zone,
  orbit: number,
  stretch: number,
  tied: boolean,
  detail: number,
  dwarf = false,
): Site {
  return {
    star: zone.centre,
    distance: litReach(orbit, stretch),
    around: zone.centre,
    orbit,
    lent: zone.lent,
    stretch,
    tied,
    detail,
    past: null,
    hard: sentOf(zone.shine, zone.airy),
    cloud: zone.cloud,
    ...(dwarf ? { hot: true } : {}),
  };
}

export function reachOf(glow: number): number {
  return Math.max(Math.sqrt(glow / SUN_GLOW), DIM_REACH);
}

export function heavyOf(mass: number): number {
  return mass >= TIED_HEAVY[0] ? TIED_HEAVY[1] : 1;
}

export function tiedFrom(reach: number, star: number, mass: number): number {
  return (
    10 * GIGAYEAR * Real.pow(reach / (TIED_REACH * Real.cbrt(star / SUN_MASS) * heavyOf(mass)), 6)
  );
}

export function tiedReach(centre: number, years: number): number {
  return TIED_REACH * Real.cbrt(centre / SUN_MASS) * Real.pow(years / (10 * GIGAYEAR), 1 / 6);
}

function boundOf<Laid extends { done: number }>(
  { orbit, mass }: { orbit: number; mass: number },
  star: number,
  prime: number,
  layAs: (tied: boolean) => Laid,
): Laid & { tied: boolean } {
  const within = (years: number) => orbit < tiedReach(star, years) * heavyOf(mass);
  const tied = within(prime);
  const first = layAs(tied);
  return tied && !within(Math.max(0, prime - first.done))
    ? { ...layAs(false), tied: false }
    : { ...first, tied };
}

export function wedgeOf(apart: number, left: number, right: number, centre: number): number {
  return Math.min(WEDGE_MOST, (apart / 2) * Real.cbrt((left + right) / (3 * centre)));
}

const rayleighOf = (random: Random) => Math.sqrt(-2 * Real.log(1 - random.next()));
const bearingOf = (random: Random) => 2 * Math.PI * random.next();

export function blockOf(random: Random): Plane {
  return { slant: BLOCK_SPREAD * rayleighOf(random), node: bearingOf(random) };
}

export function leaningOf(random: Random): Leaning {
  const turn = bearingOf(random);
  return {
    turn,
    scatter: rayleighOf(random) * Real.cos(bearingOf(random)),
    close: rayleighOf(random),
  };
}

export function leanedOf(
  laid: Leaner[],
  grown: number,
  laidBlock: Plane | undefined,
  scattered: boolean,
  around: number | null,
): { leaned: Leaned[]; giant: number } {
  if (laid.length < 2 || grown === 0) {
    return { leaned: laid.map(() => ({ lean: 0, turn: 0, by: "disk" })), giant: -1 };
  }
  const heft = laid.reduce((sum, { physics }) => sum + physics.mass, 0);
  const budget =
    PLANE_BUDGET *
    Math.min(...laid.slice(1).map((outer, at) => touching(laid[at].physics, outer.physics)));
  const giant = laid.findIndex(({ physics }) => physics.mass >= GIANT_LEAST);
  const block =
    scattered || giant < 1 || laidBlock === undefined
      ? null
      : { ...laidBlock, slant: grown * laidBlock.slant };
  const reach =
    around === null || scattered ? Number.POSITIVE_INFINITY : laid[0].physics.orbit / around;
  const near = reach < NEAR_REACH;
  const poles = laid.map(({ physics, pitch, leaning, own: given }, at) => {
    const { scatter, close } = leaning;
    const turn = given?.node ?? leaning.turn;
    const shared = Real.acos(
      Math.max(-1, 1 - ((1 - Math.sqrt(pitch ?? 0)) * budget) / (heft * Math.sqrt(physics.orbit))),
    );
    const tight = near && at === 0 ? NEAR_SPREAD[0] * Real.pow(reach, NEAR_SPREAD[1]) * close : 0;
    const lean = scattered
      ? SCATTERED_SLANT[0] * Real.exp(SCATTERED_SLANT[1] * scatter)
      : Math.max(given?.slant ?? shared, tight);
    const inside = block !== null && at < giant ? block : { slant: 0, node: 0 };
    const own = tipped(inside, grown * lean, turn);
    return poleAt(own.slant, own.node);
  });
  const spin = normalize(
    poles.reduce(
      (sum, pole, at) => {
        const moment = momentOf(laid[at].physics);
        return {
          x: sum.x + moment * pole.x,
          y: sum.y + moment * pole.y,
          z: sum.z + moment * pole.z,
        };
      },
      { x: 0, y: 0, z: 0 },
    ),
  );
  const up = { x: 0, y: 1, z: 0 };
  return {
    leaned: poles.map((leaning, at) => {
      const pole = turnedBy(leaning, spin, up);
      const by: Bend = scattered
        ? "scattering"
        : near && at === 0
          ? "near"
          : block !== null && at < giant
            ? "inside"
            : "neighbors";
      return {
        lean: Real.acos(Math.max(-1, Math.min(1, pole.y))),
        turn: Real.atan2(-pole.z, pole.x),
        by,
      };
    }),
    giant,
  };
}

function drawnDone(zone: Zone, lot: Lot, orbit: number, haste: number): number {
  const star = zone.centre;
  return lot.gas > 0
    ? zone.airy * amid(0.5, 1, haste)
    : Math.min(
        GROWN_MOST,
        Math.max(
          SOLID_YEARS *
            YEAR *
            (lot.mass / EARTH_MASS) *
            Math.sqrt(yearOf(orbit, star.mass + lot.mass) / YEAR),
          ICY_YEARS[0] *
            YEAR *
            Real.pow(orbit / (ICY_YEARS[1] * ASTRONOMICAL_UNIT), 3) *
            Real.pow((ICY_YEARS[2] * SUN_MASS) / star.mass, 1.5),
        ) * amid(0.5, 2, haste),
      );
}

function growthOf(
  zone: Zone,
  lot: Lot,
  orbit: number,
  haste: number,
  levels?: Level[],
): Pick<Placed, "done" | "levels"> {
  return levels !== undefined
    ? { done: (levels.findLast(isStruck) ?? levels[0]).time, levels }
    : { done: drawnDone(zone, lot, orbit, haste) };
}

export function* ladderOf(
  zone: Zone,
  dice: Dice,
  prime: number,
  detail: number,
): Generator<Placed, Layout, number> {
  const { random, turns, dwarfs } = dice;
  const bodies = zonedOf(dice.world, dice.zone, ZONE_DRAWS.bodies);
  const star = zone.centre;
  const lit = reachOf(star.glow);
  const blinding = star.glow >= BLINDING;
  const nearest = blinding ? Math.max(zone.inner, frostOf(star.glow)) : zone.inner;
  const farthest = Math.min(zone.outer, OUTER_EDGE * lit);
  const orbits: number[] = [];
  const rungs: number[] = [];
  const belts: Disk[] = [];
  const beltRungs: number[] = [];
  const closed = zone.outer < Number.POSITIVE_INFINITY;
  if (nearest * (closed ? ZONE_LEAST : 1) >= farthest) {
    return {
      scattered: false,
      belts: [],
      belted: [],
      free: { thrown: [], drawn: [] },
      ledger: null,
    };
  }
  const empty = (orbit: number) => {
    if (orbit * BELT_REACH > zone.outer) {
      return;
    }
    rungs.push(orbit);
    if (random.next() < BELT_SHARE) {
      belts.push(beltOf(orbit, star, random));
      beltRungs.push(orbit);
    }
  };
  const span = Math.min(FIRST_SPAN, FIRST_ROOM * Real.log10(farthest / nearest));
  const lowest = nearest * Real.pow(10, span * Real.pow(random.next(), FIRST_LEAN));
  let outward = lowest / 1.5;
  for (let step = 0; step < STEPS; step++) {
    outward *= between(random, 1.5, 2.1);
    if (outward > farthest) {
      break;
    }
    if (random.next() < PLANET_SHARE) {
      orbits.push(outward);
    } else {
      empty(outward);
    }
  }
  const heaviest = Math.min(0.99 * STAR_LEAST, COMPANION_MOST * star.mass);
  const outermost = Math.max(outward, orbits[orbits.length - 1] ?? 0);
  const brown =
    zone.last && random.next() < COMPANION_SHARE && heaviest > BROWN_LEAST
      ? {
          orbit: outermost * between(random, 2.5, 4),
          mass: BROWN_LEAST * Real.pow(heaviest / BROWN_LEAST, random.next()),
        }
      : null;
  if (brown !== null) {
    orbits.push(brown.orbit);
  } else if (zone.last && outward * 1.6 < 1.5 * OUTER_EDGE * lit) {
    empty(outward * between(random, 1.4, 1.8));
  }
  const formed = orbits.map((rung) =>
    rung === brown?.orbit ? brown.mass : massAt(rung, star, random),
  );
  const planets = formed.map((mass, at) => (orbits[at] === brown?.orbit ? 0 : mass));
  const top = planets.indexOf(Math.max(...planets));
  const scattered = planets[top] >= GIANT_LEAST && turns.next() < SCATTERED_SHARE;
  const roomOf = (rung: number, inside: number, outside: number) =>
    ROOM_SHARE *
    Math.min(
      (rung - inside) / (rung + inside),
      outside > 1e300 ? 1 : (outside - rung) / (outside + rung),
    );
  const flung = scattered
    ? Math.min(giantStretch(turns.next()), roomOf(orbits[top], zone.floor, zone.outer))
    : 0;
  const slots = orbits.map((_, at) => at);
  const stay = orbits.flatMap((rung, at) =>
    !scattered || at === top || rung === brown?.orbit || random.next() < SCATTERED_KEPT ? [at] : [],
  );
  const masses = stay.map((at) => formed[at]);
  slots.splice(0, slots.length, ...stay);
  orbits.splice(0, orbits.length, ...stay.map((at) => orbits[at]));
  const survivor = scattered ? stay.indexOf(top) : -1;
  const cleared =
    survivor < 0
      ? null
      : {
          orbit: orbits[survivor],
          near: orbits[survivor] * (1 - flung),
          mass: planets[top],
        };
  if (scattered) {
    rungs.length = 0;
    belts.length = 0;
    beltRungs.length = 0;
  }
  rungs.push(...orbits);
  rungs.sort((left, right) => left - right);
  const lightest = (apart: number, gap: number, reach: number, beside: number) =>
    3 * star.mass * Real.pow(gap / ((apart / 2) * reach), 3) - beside;
  const loosest = (apart: number, before: Seat, orbit: number, mass: number) =>
    1 -
    (before.far + wedgeOf(apart, before.mass, mass, star.mass) * (before.orbit + orbit)) / orbit;
  const seats: Seat[] = [];
  const spreads: { rung: number; spread: number }[] = [];
  const kept: { orbit: number; mass: number }[] = [];
  let spread = 1;
  let behind: Braced | null = null;
  const fenced = (
    { most, eased }: Room,
    rung: number,
    orbit: number,
    mass: number,
    roomy: number,
  ): Room => {
    const fences: [near: number, reach: number, beside: number][] = [];
    if (cleared !== null && rung < cleared.orbit) {
      fences.push([cleared.near, orbit + cleared.orbit, cleared.mass]);
    }
    const within = (apart: number) =>
      fences.map(
        ([near, reach, beside]) =>
          (near - wedgeOf(apart, mass, beside, star.mass) * reach) / orbit - 1,
      );
    return { most: Math.min(most, ...within(APART)), eased: Math.min(eased, ...within(roomy)) };
  };
  const roomBeyond = (
    far: number,
    rung: number,
    orbit: number,
    mass: number,
    dwarf: boolean,
    roomy: number,
  ): Room => {
    const before = seats.at(-1);
    if (before === undefined) {
      return fenced({ most: 1, eased: 1 }, rung, orbit, mass, roomy);
    }
    if (dwarf) {
      const most = looseOf(mass / (star.mass + mass), far / (HOLD_ROOM * orbit));
      return fenced({ most, eased: most }, rung, orbit, mass, roomy);
    }
    const inner = { ...before, far };
    const most = loosest(APART, inner, orbit, mass);
    return fenced({ most, eased: loosest(roomy, inner, orbit, mass) }, rung, orbit, mass, roomy);
  };
  const roomWithin = (inner: Seat, near: number, orbit: number, mass: number, roomy: number) => {
    const within = (apart: number) =>
      (near - wedgeOf(apart, inner.mass, mass, star.mass) * (inner.orbit + orbit)) / inner.orbit -
      1;
    return { most: within(APART), eased: within(roomy) };
  };
  const seated = (rung: number, drawn: number, dwarf: boolean, roomy: number) => {
    const before = seats.at(-1);
    let orbit = rung * spread;
    let mass = drawn;
    let most = 1;
    let eased = 1;
    if (before !== undefined && dwarf) {
      const share = mass / (star.mass + mass);
      orbit = Math.max(orbit, before.far / (HOLD_ROOM * holdOf(share, 0)));
      most = looseOf(share, before.far / (HOLD_ROOM * orbit));
      eased = most;
    } else if (before !== undefined) {
      const wedge = wedgeOf(APART, before.mass, mass, star.mass);
      if (orbit * (1 - wedge) < before.far + wedge * before.orbit) {
        const wider = wedgeOf(roomy, before.mass, mass, star.mass);
        const clear = (before.far + wider * before.orbit) / (1 - wider);
        const open = zone.outer === Number.POSITIVE_INFINITY;
        if (open && clear <= SPREAD_MOST * rung) {
          orbit = clear;
        } else {
          mass = lightest(roomy, orbit - before.far, before.orbit + orbit, before.mass);
        }
      }
      most = loosest(APART, before, orbit, mass);
      eased = loosest(roomy, before, orbit, mass);
    }
    if (cleared !== null && rung < cleared.orbit) {
      const reach = orbit + cleared.orbit;
      const wedge = wedgeOf(APART, mass, cleared.mass, star.mass);
      if (orbit + wedge * reach > cleared.near) {
        return null;
      }
      most = Math.min(most, (cleared.near - wedge * reach) / orbit - 1);
      eased = Math.min(
        eased,
        (cleared.near - wedgeOf(roomy, mass, cleared.mass, star.mass) * reach) / orbit - 1,
      );
    }
    return mass >= PLANET_LEAST ? { orbit, mass, most, eased } : null;
  };
  for (const [index, rung] of orbits.entries()) {
    const at = rungs.indexOf(rung);
    const lone = index === survivor;
    const room = roomOf(
      rung,
      (lone ? null : rungs[at - 1]) ?? zone.floor,
      (lone ? null : rungs[at + 1]) ?? zone.outer,
    );
    const stirred = turns.next() < (scattered ? SCATTERED_STIRRED : STIRRED_SHARE);
    const oval = turns.next();
    const pitch = turns.next();
    const leaning = turns.next();
    const roomy = ROOMY[0] + (ROOMY[1] - ROOMY[0]) * leaning;
    const dwarf = rung === brown?.orbit;
    const fit = seated(rung, masses[index], dwarf, roomy);
    if (fit === null) {
      continue;
    }
    const { orbit, mass } = fit;
    spread = orbit / rung;
    spreads.push({ rung, spread });
    const wide = lone
      ? flung
      : mass >= GIANT_LEAST && !dwarf
        ? giantStretch(oval)
        : stirred
          ? STIRRED_STRETCH[0] + (STIRRED_STRETCH[1] - STIRRED_STRETCH[0]) * oval
          : CALM_STRETCH * Real.pow(oval, 2.5);
    const easedIn = ({ most, eased }: Room, wished: number) =>
      wished <= most ? wished : Math.max(0, Math.min(wished, eased));
    const wished = Math.max(0, Math.min(room, wide));
    const seed = mixedOf(bodies, slots[index]);
    const { tied, laid, site, lot, done } = boundOf(fit, star.mass, prime, (tied) => {
      const laid = easedIn(fit, wished * (tied ? TIED_LAID : 1));
      const site = siteOf(zone, orbit, laid, tied, detail, dwarf);
      const lot = leftBy(lotOf(mass, site, ownOf(seed, DRAWS.lot), false));
      const done = drawnDone(zone, lot, orbit, ownOf(seed, DRAWS.haste).next());
      return { laid, site, lot, done };
    });
    const inner = seats.at(-1);
    if (behind !== null && inner !== undefined) {
      const held = HOLD_ROOM * holdOf(mass / (star.mass + mass), laid) * orbit;
      const most = held / inner.orbit - 1;
      behind.ease(
        dwarf
          ? { most, eased: most }
          : roomWithin(inner, orbit * (1 - laid), orbit, mass, behind.roomy),
      );
    }
    const far = behind?.far() ?? inner?.far ?? 0;
    const stretch = tied
      ? Math.max(laid, easedIn(roomBeyond(far, rung, orbit, mass, dwarf, roomy), wished))
      : laid;
    const placed: Placed = {
      kind: "ladder",
      orbit,
      mass,
      dwarf,
      tied,
      laid,
      stretch,
      most: 1,
      distance: site.distance,
      site,
      pitch,
      lot,
      done,
      history: null,
      seed,
    };
    const retinue = yield placed;
    seats.push({ orbit, far: orbit * (1 + laid), mass: retinue });
    kept.push({ orbit, mass: retinue });
    behind = {
      far: () => orbit * (1 + Math.min(stretch, placed.most)),
      roomy,
      ease: (room) => {
        if (tied && stretch > room.most) {
          placed.most = Math.max(laid, Math.min(stretch, room.eased));
        }
      },
    };
  }
  const belted: number[] = [];
  for (const [at, { orbit, mass }] of kept.entries()) {
    if (mass > 0 && mass < clearingOf(orbit, star.mass) && orbit * BELT_REACH <= zone.outer) {
      belts.push(beltOf(orbit, star, dwarfs));
      beltRungs.push(orbit);
      belted.push(at);
    }
  }
  const strips = belts.flatMap((belt, at) => {
    const wider = spreads.findLast((moved) => moved.rung < beltRungs[at])?.spread ?? 1;
    return belt.outer * wider > zone.outer
      ? []
      : [
          {
            inner: belt.inner * wider,
            outer: belt.outer * wider,
            middle: Math.sqrt(belt.inner * belt.outer) * wider,
            ice: belt.ice,
            iceLaidBack: 0,
            mass: belt.mass,
          },
        ];
  });
  return { scattered, belts: strips, belted, free: { thrown: [], drawn: [] }, ledger: null };
}

export interface Body {
  kind: LaidBy;
  orbit: number;
  mass: number;
  stretch: number;
  own?: Plane;
  seed: number;
  born: number;
  gas?: number | Fitted;
  made?: Made;
  levels?: Level[];
  history: History | null;
  moves?: Moves;
  begun?: number;
  dwarf: boolean;
}

export interface Raised extends Settled {
  levels: Level[];
  water: number;
  make: MakeUp;
}

export interface Run {
  formed: number;
  belts: Belt[];
  bodies: Raised[];
  ejected: Planet[];
  lost: number;
  end: number;
  born: { id: number; born: number }[];
  gone: Gone[];
}

export type GatheredFate =
  | { kind: "listed"; seed: number; name: string }
  | { kind: "joined"; time: number; into: number }
  | { kind: "thrown" | "fallen" | "drawn"; time: number }
  | { kind: "freed" | "cut" };

export interface GatheredBody {
  id: number;
  born: number;
  points: GatheredPoint[];
  fate: GatheredFate;
}

export interface GatheringRecord {
  end: number;
  prime: number;
  age: number;
  stars: number[];
  inner: number;
  rim: number;
  belts: Pick<Belt, "inner" | "outer" | "mass">[];
  bodies: GatheredBody[];
}

interface Kept {
  history: History;
  fate: GatheredFate;
}

interface Ended extends Kept {
  id: number;
  born: number;
}

export interface Unlisted {
  seed: number;
  doom: Fated;
  placed: Placed | null;
}

interface Gone {
  id: number;
  kind: "thrown" | "fallen" | "drawn";
  time: number | undefined;
  history: History | undefined;
}

const runs = new Map<string, { made: Run; misses: Misses }>();

const sumOf = (masses: number[]) => masses.reduce((whole, mass) => whole + mass, 0);

const solidsIn = (planets: { solids: number }[]) => sumOf(planets.map(({ solids }) => solids));

function centreOf(zone: Zone): Centre {
  const { mass, heat, glow } = zone.centre;
  return {
    mass,
    heat,
    glow,
    iron: zone.cloud.iron,
    ...(zone.companion === null ? {} : { companion: zone.companion }),
    ...(zone.lesser ? { lesser: true } : {}),
    ...(zone.pair ? { pair: true } : {}),
  };
}

export function gainedIn(
  {
    since,
    solids,
    gas,
    marks,
    growth,
  }: Pick<History, "since" | "solids" | "gas" | "marks" | "growth">,
  whole: Part,
) {
  const levels: (Part & { time: number; blow?: Blow | null })[] = [{ time: since, solids, gas }];
  for (const { time, solids, gas, blow } of marks) {
    if (blow !== undefined) {
      levels.push({ time, solids, gas, blow });
    } else if (solids >= GAINED * levels[levels.length - 1].solids) {
      levels.push({ time, solids, gas, blow: null });
    }
  }
  const told = levels.filter(({ time }, index) => time !== levels[index + 1]?.time);
  const last = told[told.length - 1];
  const rest = whole.solids - last.solids;
  if (rest <= UNTOLD * last.solids) {
    return told;
  }
  const begun = solidsHeld(gatheredAt(growth, last.time));
  const eatenIn = (entry: Gathering) => solidsHeld(entry) - begun;
  const next = growth.findIndex((entry) => entry.time > last.time && eatenIn(entry) >= rest / 2);
  if (next < 0) {
    throw new Error("a planet holds more than its record gathered");
  }
  const past = growth[next - 1];
  const [from, before] =
    past !== undefined && past.time > last.time ? [past.time, eatenIn(past)] : [last.time, 0];
  const after = eatenIn(growth[next]);
  const time = from + ((rest / 2 - before) / (after - before)) * (growth[next].time - from);
  return [...told, { time, solids: whole.solids, gas: whole.gas, blow: null }];
}

const icesOf = ({ cloud }: Pick<Zone, "cloud">) => makesOf(cloud).map(({ ice }) => ice);

export function raisedOf(zone: Zone, settled: Settled[]): Raised[] {
  const wet = icesOf(zone);
  const heatAt = (orbit: number) => bareHeatAt(zone.centre.glow, zone.lent, orbit);
  return settled.map((one) => {
    const { planet, history } = one;
    const water = sumOf(planet.gathered.map((mass, band) => mass * wet[band]));
    return {
      ...one,
      levels: levelsBy(gainedIn(history, planet), planet),
      water: water / sumOf(planet.gathered),
      make: makeUpOf(history, zone.cloud, heatAt),
    };
  });
}

export function hostingOf({
  centre: { mass },
  stars,
  pair,
  cloud,
}: Pick<Zone, "centre" | "stars" | "pair" | "cloud">): Pick<
  EncounterSetup,
  "star" | "surfaceAt" | "track"
> {
  const metals = metalsOf(cloud);
  return {
    star: mass,
    surfaceAt: (time) => Math.max(...stars.map((star) => lifeIn(star, metals, time).radius)),
    ...(pair ? {} : { track: trackOf(mass, null, metals) }),
  };
}

export function placeOf(zone: Pick<Zone, "centre" | "cloud" | "shine">, disk: GasDisk): Place {
  return {
    star: zone.centre.mass,
    metals: metalsOf(zone.cloud),
    disk,
    hardAt: (time) => zone.shine(time).hard,
    glowAt: (time) => zone.shine(time).glow,
  };
}

function ranOf(zone: Zone, dice: Dice, prime: number): Run | null {
  if (!Number.isFinite(zone.gas.mass) || !Number.isFinite(zone.gas.end)) {
    throw new RangeError(
      `the module is given a disk of ${zone.gas.mass} kg ending at ${zone.gas.end} s`,
    );
  }
  const { gas } = zone;
  if (!(gas.rim > gas.inner)) {
    return null;
  }
  const stars = zone.stars.join("+");
  const key = [dice.world, dice.zone, stars, prime, gas.inner, gas.rim, gas.end].join(" ");
  const run = runs.get(key) ?? missesOf(() => runIn(zone, dice, prime));
  runs.set(key, run);
  if (runs.size > RUNS_KEPT) {
    runs.delete(runs.keys().next().value ?? key);
  }
  missesAgain(run.misses);
  return run.made;
}

function runIn(zone: Zone, dice: Dice, prime: number): Run {
  const { mass } = zone.centre;
  const luck = zonedOf(dice.world, dice.zone, ZONE_DRAWS.module);
  const formed = formingOf(zone.gas, mass, zone.cloud, { luck, gap: drawnGapOf(mass, luck) });
  return ranFrom(zone, formed, luck, prime);
}

export function ranFrom(zone: Zone, formed: Forming, luck: number, prime: number): Run {
  const place = placeOf(zone, formed.disk);
  const made = { ...formed, bodies: clearedOf(formed.bodies, place, prime) };
  const feeding = formed.feeding();
  const met = encountersOf(made, { ...hostingOf(zone), age: prime, luck, feeding });
  const after = agedOf(formed.bodies, made.bodies, met, place, prime);
  return {
    formed: solidsIn(made.bodies) + (met.fed?.eaten ?? 0),
    belts: met.fed?.belts ?? made.belts,
    bodies: raisedOf(zone, settledOf(made, after)),
    ejected: after.ejected,
    lost: solidsIn([...after.ejected, ...after.fallen, ...after.drawn.map(({ planet }) => planet)]),
    end: place.disk.end,
    born: [
      ...made.bodies.map(({ born }, id) => ({ id, born })),
      ...(met.fed?.sprung ?? []).map(({ id }) => ({
        id,
        born: made.small[id - made.bodies.length].born,
      })),
    ],
    gone: goneOf(after),
  };
}

function keepingOf(zone: Zone) {
  const jacobi = jacobiOf(zone.centre.mass);
  const held = ({ orbit, stretch }: Around) => orbit * (1 + stretch) <= jacobi;
  const zoned = withinOf(zone, zone.inner);
  const within = (body: Around) => zoned(body) && held(body);
  const lasting = ({ orbit, stretch }: Around) =>
    orbit * (1 + stretch) <= zone.outer && (!zone.pair || orbit * (1 - stretch) >= zone.floor);
  const bound = ({ planet, history }: Raised) => [...waitsOf(history), planet].every(held);
  const stays = (one: Raised) =>
    within(one.planet) && bound(one) && waitsOf(one.history).every(lasting);
  return { jacobi, within, bound, stays };
}

function goneOf({ ejected, fallen, drawn, encounters, traced }: Aged): Gone[] {
  const left = new Map(
    encounters.flatMap(({ time, ejected, fallen }) =>
      [...ejected, ...fallen].map((id) => [id, time] as const),
    ),
  );
  const goneBy =
    (kind: Gone["kind"]) =>
    (id: number, time = left.get(id)) => ({
      id,
      kind,
      time,
      history: traced.get(id),
    });
  return [
    ...ejected.map(({ id }) => goneBy("thrown")(id)),
    ...fallen.map(({ id }) => goneBy("fallen")(id)),
    ...drawn.map(({ time, planet }) => goneBy("drawn")(planet.id, time)),
  ];
}

function endedOf(run: Run, kept: Kept[]): Ended[] {
  const ends = new Map<number, Kept>();
  const places = new Map(run.born.map(({ id }, at) => [id, at]));
  const placeIn = ({ origin }: History) => places.get(origin) ?? Number.NaN;
  const end = (history: History, fate: GatheredFate) => {
    if (ends.has(placeIn(history))) {
      throw new Error(`body ${history.origin} ends twice`);
    }
    ends.set(placeIn(history), { history, fate });
  };
  const joinedTo = (history: History) => {
    for (const { time, joined } of history.marks) {
      if (joined !== undefined) {
        end(joined, { kind: "joined", time, into: placeIn(history) });
        joinedTo(joined);
      }
    }
  };
  for (const { id, kind, time, history } of run.gone) {
    if (history === undefined || time === undefined) {
      throw new Error(`planet ${id} left with no history or time`);
    }
    end(history, { kind, time });
    joinedTo(history);
  }
  for (const { history, fate } of kept) {
    end(history, fate);
    joinedTo(history);
  }
  const bodies = run.born.map(({ born }, id): Ended => {
    const ended = ends.get(id);
    if (ended === undefined) {
      throw new Error(`body ${id} of ${run.born.length} has no end`);
    }
    return { id, born, ...ended };
  });
  const joinedIn = (line: Line, into: number) => {
    for (const { time, joined } of line.joinings) {
      const id = bodies.length;
      const born = joined.growth[0]?.orbit ?? joined.orbit;
      const history = { ...joined, origin: id, marks: [] };
      bodies.push({ id, born, history, fate: { kind: "joined", time, into } });
      joinedIn(joined, id);
    }
  };
  for (const [id, { history }] of [...ends].sort(([one], [two]) => one - two)) {
    joinedIn(history, id);
  }
  return bodies;
}

function recordedOf(
  run: Run,
  kept: Kept[],
  wet: number[],
  zoned: Pick<GatheringRecord, "prime" | "age" | "stars" | "inner" | "rim">,
): GatheringRecord {
  const bodies = endedOf(run, kept).map(
    ({ history, ...body }): GatheredBody => ({ ...body, points: pointsOf(history, wet) }),
  );
  const belts = run.belts.map(({ inner, outer, mass }) => ({ inner, outer, mass }));
  return { ...zoned, end: run.end, belts, bodies };
}

export function gatheringOf(
  zone: Zone,
  dice: Dice,
  prime: number,
  age: number,
  listedAs: ListedAs,
): GatheringRecord | null {
  const run = ranOf(zone, dice, prime);
  return run && gatheredIn(zone, dice, run, { prime, age }, listedAs);
}

type ListedAs = (laid: number) => { seed: number; name: string };

function keptIn(zone: Zone, dice: Dice, run: Run, listedAs: ListedAs): Kept[] {
  const { bound, stays } = keepingOf(zone);
  const moduled = zonedOf(dice.world, dice.zone, ZONE_DRAWS.module);
  return run.bodies.map((one): Kept => {
    const fate: GatheredFate = stays(one)
      ? { kind: "listed", ...listedAs(mixedOf(moduled, one.planet.id)) }
      : { kind: bound(one) ? "cut" : "freed" };
    return { history: one.history, fate };
  });
}

export function unlistedIn(
  zone: Zone,
  dice: Dice,
  prime: number,
  age: number,
  detail: number,
  run: Run | null = ranOf(zone, dice, prime),
): Unlisted[] {
  if (run === null) {
    return [];
  }
  const ends = endedOf(
    run,
    keptIn(zone, dice, run, (seed) => ({ seed, name: "" })),
  );
  const drawn = zonedOf(dice.world, dice.zone, ZONE_DRAWS.doomed);
  const seeds = ends.map(({ id, fate }) =>
    fate.kind === "listed" ? fate.seed : mixedOf(drawn, id),
  );
  const isSeen = ({ fate }: Ended) => fate.kind === "listed" || "time" in fate;
  const placedAs = ({ id, born, history }: Ended, until: number): Placed => {
    const planet = lastlyOf(history, id, until);
    const begun = history.since > run.end ? { begun: history.since } : {};
    const [raised] = raisedOf(zone, [{ planet, born, history, ...begun }]);
    const body = { ...raisedBodyOf(raised, dice), seed: seeds[id] };
    const placed = placedOf(zone, body, prime, detail);
    return { ...placed, lot: { ...placed.lot, ring: [], rim: [] } };
  };
  return ends.flatMap((one): Unlisted[] => {
    const { id, history, fate } = one;
    if (!("time" in fate)) {
      return [];
    }
    const { kind, time: at } = fate;
    const into = fate.kind === "joined" && isSeen(ends[fate.into]) ? seeds[fate.into] : null;
    const isStanding = age < at && solidsAt(history, age) >= DOOMED_LEAST;
    const last = lastlyOf(history, id, at);
    const pulledIn = (share: number) =>
      pulledOf({ ...last, solids: share * last.solids, gas: share * last.gas });
    const doom = { kind, at, into, pulledIn };
    return [{ seed: seeds[id], doom, placed: isStanding ? placedAs(one, at) : null }];
  });
}

export function gatheredIn(
  zone: Zone,
  dice: Dice,
  run: Run,
  { prime, age }: Pick<GatheringRecord, "prime" | "age">,
  listedAs: ListedAs,
): GatheringRecord {
  const kept = keptIn(zone, dice, run, listedAs);
  const wet = icesOf(zone);
  const zoned = { prime, age, stars: [...zone.stars], inner: zone.gas.inner, rim: zone.gas.rim };
  return recordedOf(run, kept, wet, zoned);
}

export function placedOf(zone: Zone, body: Body, prime: number, detail: number): Placed {
  const { kind, orbit, mass, stretch, seed, born, gas, made, levels, begun, dwarf, own } = body;
  const { history, moves } = body;
  const { tied, laid, site, lot, ...growth } = boundOf(body, zone.centre.mass, prime, (tied) => {
    const laid = tied ? TIED_LAID * stretch : stretch;
    const site = siteOf(zone, orbit, laid, tied, detail, dwarf);
    const lot = leftBy(lotOf(mass, site, ownOf(seed, DRAWS.lot), false, false, born, gas, made));
    const grown = kind === "module" ? (born ?? orbit) : orbit;
    const haste = ownOf(seed, DRAWS.haste).next();
    return { laid, site, lot, ...growthOf(zone, lot, grown, haste, levels) };
  });
  return {
    kind,
    orbit,
    mass: lot.mass,
    dwarf,
    tied,
    laid,
    stretch,
    most: 1,
    distance: site.distance,
    site,
    pitch: 0,
    lot,
    ...growth,
    history,
    ...(moves === undefined ? {} : { moves }),
    ...(begun === undefined ? {} : { begun }),
    seed,
    born,
    ...(own === undefined ? {} : { own }),
  };
}

const jacobiOf = (mass: number) => JACOBI[0] * Real.cbrt(mass / JACOBI[1]);

type Around = Pick<Body, "orbit" | "stretch">;

function withinOf(zone: Zone, nearest: number) {
  return ({ orbit, stretch }: Around) =>
    orbit >= nearest && orbit * (1 - stretch) >= zone.floor && orbit * (1 + stretch) <= zone.outer;
}

export function brownOf(
  zone: Pick<Zone, "centre" | "last">,
  dice: Pick<Dice, "world" | "zone">,
  bodies: Around[],
): Body[] {
  const star = zone.centre;
  const random = createRandom(zonedOf(dice.world, dice.zone, ZONE_DRAWS.brown));
  const heaviest = Math.min(0.99 * STAR_LEAST, COMPANION_MOST * star.mass);
  if (!zone.last || !(random.next() < COMPANION_SHARE) || heaviest <= BROWN_LEAST) {
    return [];
  }
  const outermost = Math.max(OUTER_EDGE * reachOf(star.glow), ...bodies.map(({ orbit }) => orbit));
  const farthest = Math.max(0, ...bodies.map(({ orbit, stretch }) => orbit * (1 + stretch)));
  const drawn = outermost * between(random, 2.5, 4);
  const mass = BROWN_LEAST * Real.pow(heaviest / BROWN_LEAST, random.next());
  return [
    {
      kind: "ladder",
      orbit: Math.max(drawn, farthest / (HOLD_ROOM * holdOf(mass / (star.mass + mass), 0))),
      mass,
      stretch: 0,
      own: { slant: 0, node: 0 },
      seed: mixedOf(zonedOf(dice.world, dice.zone, ZONE_DRAWS.brown), 1),
      born: outermost,
      history: null,
      dwarf: true,
    },
  ];
}

function* yielded(
  zone: Zone,
  bodies: Body[],
  prime: number,
  detail: number,
): Generator<Placed, void, number> {
  for (const body of [...bodies].sort((one, two) => one.orbit - two.orbit)) {
    yield placedOf(zone, body, prime, detail);
  }
}

const struckIn = (history: History, gas: number): Blow[] =>
  gas < GAS_BEARING
    ? blowsOf(history).map(({ blow }) => blow)
    : history.marks.flatMap(({ blow }) => blow ?? []);

export function raisedBodyOf(
  { planet, born, water, make, levels, begun, history }: Raised,
  { world, zone }: Pick<Dice, "world" | "zone">,
): Body {
  const mass = massOf(planet);
  const gas = planet.gas / mass;
  return {
    kind: "module",
    orbit: planet.orbit,
    mass,
    stretch: planet.stretch,
    own: { slant: planet.tilt, node: nodeOf(world, zone, planet.id) },
    seed: mixedOf(zonedOf(world, zone, ZONE_DRAWS.module), planet.id),
    born,
    levels,
    history,
    ...(begun === undefined ? {} : { begun }),
    made: {
      gas,
      shed: planet.gas < planet.solids,
      blows: struckIn(history, gas),
      water,
      ...make,
    },
    dwarf: false,
  };
}

function* moduleOf(
  zone: Zone,
  dice: Dice,
  prime: number,
  detail: number,
): Generator<Placed, Layout, number> {
  const { world } = dice;
  const star = zone.centre;
  const { jacobi, within, bound, stays } = keepingOf(zone);
  const run = ranOf(zone, dice, prime);
  const raised = run?.bodies ?? [];
  const staying = raised.filter(stays);
  const bodies = staying.map((one) => raisedBodyOf(one, dice));
  yield* yielded(zone, [...bodies, ...brownOf(zone, dice, bodies)], prime, detail);
  const planetsOf = (some: Raised[]) => some.map(({ planet }) => planet);
  const loose = planetsOf(raised.filter((one) => !bound(one)));
  const free = { thrown: [...(run?.ejected ?? []), ...loose].map(massOf), drawn: [] };
  if (run === null) {
    return { scattered: false, belts: [], belted: [], free, ledger: null };
  }
  const random = createRandom(zonedOf(world, dice.zone, ZONE_DRAWS.belts));
  const fits = run.belts.filter(
    (belt) =>
      within({ orbit: belt.inner, stretch: 0 }) && belt.outer <= Math.min(zone.outer, jacobi),
  );
  const wet = icesOf(zone);
  const strips = fits.map((belt) => {
    const middle = Math.sqrt(belt.inner * belt.outer);
    const drawn = beltOf(middle, star, random);
    const mass = Math.min(belt.mass, drawn.mass);
    const iceOf = (bands: number[]) =>
      sumOf(bands.map((part, band) => part * wet[band])) / belt.mass;
    const [ice, iceLaidBack] = [iceOf(belt.gathered), iceOf(belt.laidBack)];
    return { inner: belt.inner, outer: belt.outer, middle, ice, iceLaidBack, mass };
  });
  const belts = sumOf(run.belts.map(({ mass }) => mass));
  const carried = sumOf(strips.map(({ mass }) => mass));
  const fitted = sumOf(fits.map(({ mass }) => mass));
  const planets = planetsOf(raised);
  const inside = planetsOf(staying);
  const ledger: Ledger = {
    formed: run.formed,
    kept: solidsIn(inside),
    cut: solidsIn(planets) - solidsIn(inside) - solidsIn(loose),
    freed: solidsIn(loose),
    lost: run.lost,
    belts,
    carried,
    outside: belts - fitted,
    ground: fitted - carried,
  };
  return { scattered: false, belts: strips, belted: [], free, ledger };
}

function* layerOf(
  zone: Zone,
  dice: Dice,
  prime: number,
  detail: number,
  from: LaidFrom,
): Generator<Placed, Layout, number> {
  const { world } = dice;
  const star = zone.centre;
  const centre = centreOf(zone);
  const empirical = from === "empirical";
  const warm = empirical && heldBy(star.heat);
  const edge = innerEdgeOf(star.mass);
  const least = GIANT_MASSES[0] * EARTH_MASS;
  const laying = ladderOf(zone, dice, prime, detail);
  const ladder: Placed[] = [];
  let placing = laying.next();
  while (!placing.done) {
    ladder.push(placing.value);
    placing = laying.next(placing.value.mass);
  }
  const laid = placing.value;
  const small = ladder.filter(
    ({ orbit, mass, dwarf }) => dwarf || (!empirical && orbit > edge && mass < least),
  );
  const blinding = star.glow >= BLINDING;
  const nearest = blinding ? Math.max(zone.inner, frostOf(star.glow)) : zone.inner;
  const most =
    star.mass < DWARF_LEAST * SUN_MASS
      ? PLANET_MOST * Math.sqrt(star.mass / SUN_MASS) * star.mass
      : Number.POSITIVE_INFINITY;
  const others = small.map(({ orbit, mass, stretch }) => ({
    mass,
    orbit,
    stretch,
    lean: 0,
    node: 0,
  }));
  const giants = giantsOf(
    centre,
    world,
    dice.zone,
    others,
    empirical ? "au" : "light",
  ).giants.filter(({ mass }) => mass <= most);
  const place = placeOf(zone, zone.gas);
  const { planets: inner } = innerAmongOf(
    centre,
    [...others, ...giants],
    world,
    dice.zone,
    least,
    (drawn) => {
      const made = drawn.filter(({ mass }) => mass <= most);
      return empirical ? made : strippedOf(made, place, prime);
    },
  );
  const temperate = (
    warm ? temperateOf(centre, [...others, ...giants, ...inner], world, dice.zone).planets : []
  ).filter(({ mass }) => mass <= most);
  const cold = (
    empirical
      ? coldOf(centre, [...others, ...giants, ...inner, ...temperate], world, dice.zone).planets
      : []
  ).filter(({ mass }) => mass <= most);
  const drawn: Body[] = [
    ...inner.map((planet) => ({
      kind: "inner" as const,
      orbit: planet.orbit,
      mass: planet.mass,
      stretch: planet.stretch,
      own: { slant: planet.lean, node: planet.node },
      seed: planet.seed,
      born: planet.orbit,
      history: null,
      gas:
        empirical && planet.envelope > 0
          ? {
              radius: planet.radius,
              age: LOSS.span,
              most: planet.envelope / planet.mass,
            }
          : planet.envelope / planet.mass,
      dwarf: false,
    })),
    ...giants.map((giant) => ({
      kind: "giant" as const,
      orbit: giant.orbit,
      mass: giant.mass,
      stretch: giant.stretch,
      own: { slant: giant.lean, node: giant.node },
      seed: giant.seed,
      born: giant.orbit,
      history: null,
      dwarf: false,
    })),
    ...temperate.map((planet) => ({
      kind: "temperate" as const,
      orbit: planet.orbit,
      mass: planet.mass,
      stretch: planet.stretch,
      own: { slant: planet.lean, node: planet.node },
      seed: planet.seed,
      born: planet.orbit,
      history: null,
      gas: 0,
      dwarf: false,
    })),
    ...cold.map((planet) => ({
      kind: "cold" as const,
      orbit: planet.orbit,
      mass: planet.mass,
      stretch: planet.stretch,
      own: { slant: planet.lean, node: planet.node },
      seed: planet.seed,
      born: planet.orbit,
      history: null,
      dwarf: false,
    })),
  ].filter(withinOf(zone, nearest));
  const placed = [...small, ...drawn.map((body) => placedOf(zone, body, prime, detail))].sort(
    (one, two) => one.orbit - two.orbit,
  );
  for (const body of placed) {
    yield body;
  }
  const free = freeOf(
    world,
    dice.zone,
    [],
    placed.map(({ mass, orbit }) => ({ mass, orbit })),
  );
  return {
    scattered: false,
    belts: laid.belts,
    belted: [],
    free: { thrown: [], drawn: zone.pair ? [] : free.planets.map(({ mass }) => mass) },
    ledger: null,
  };
}

export function* layoutOf(
  zone: Zone,
  dice: Dice,
  prime: number,
  detail: number,
  from: LaidFrom = "process",
): Generator<Placed, Zoning, number> {
  const suns = zone.centre.mass / SUN_MASS;
  const heaviest = Math.max(...zone.stars) / SUN_MASS;
  const served = from === "process" && suns >= MODULE_STARS[0] && heaviest <= MODULE_STARS[1];
  const layout = served
    ? yield* moduleOf(zone, dice, prime, detail)
    : yield* layerOf(zone, dice, prime, detail, from);
  return { ...layout, by: served ? "module" : "layer" };
}
