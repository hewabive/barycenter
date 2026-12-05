import { GROWN_MOST, SOLID_YEARS } from "./disks.ts";
import type { Zone } from "./drafts.ts";
import { type Lot, leftBy, lotOf } from "./lots.ts";
import { type Braced, looseOf, type Room, type Seat } from "./moons.ts";
import {
  ASTRONOMICAL_UNIT,
  BROWN_LEAST,
  EARTH_MASS,
  frostOf,
  GIGAYEAR,
  holdOf,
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
  STIRRED_STRETCH,
  touching,
} from "./planets.ts";
import type { Random } from "./random.ts";
import type { Site } from "./sites.ts";
import { amid, between } from "./spans.ts";
import { poleAt, tipped, turnedBy } from "./swings.ts";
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
const TIED_LAID = 0.1;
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

export interface Dice {
  random: Random;
  turns: Random;
  youth: Random;
  dwarfs: Random;
}

export interface Placed {
  orbit: number;
  mass: number;
  dwarf: boolean;
  tied: boolean;
  laid: number;
  stretch: number;
  most: number;
  distance: number;
  site: Site;
  pitch: number;
  lot: Lot;
  done: number;
  born?: number;
}

export interface Strip {
  inner: number;
  outer: number;
  middle: number;
  ice: number;
  mass: number;
}

export interface Layout {
  scattered: boolean;
  belts: Strip[];
  belted: number[];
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
): Site {
  return {
    star: zone.centre,
    distance: orbit * (1 - stretch ** 2) ** 0.25,
    around: zone.centre,
    orbit,
    lent: zone.lent,
    stretch,
    tied,
    detail,
    past: null,
    hard: sentOf(zone.shine, zone.airy),
    cloud: zone.cloud,
  };
}

export function reachOf(glow: number): number {
  return Math.max(Math.sqrt(glow / SUN_GLOW), DIM_REACH);
}

export function heavyOf(mass: number): number {
  return mass >= TIED_HEAVY[0] ? TIED_HEAVY[1] : 1;
}

export function tiedFrom(reach: number, star: number, mass: number): number {
  return 10 * GIGAYEAR * (reach / (TIED_REACH * Math.cbrt(star / SUN_MASS) * heavyOf(mass))) ** 6;
}

export function tiedReach(centre: number, years: number): number {
  return TIED_REACH * Math.cbrt(centre / SUN_MASS) * (years / (10 * GIGAYEAR)) ** (1 / 6);
}

export function wedgeOf(apart: number, left: number, right: number, centre: number): number {
  return Math.min(WEDGE_MOST, (apart / 2) * Math.cbrt((left + right) / (3 * centre)));
}

const rayleighOf = (random: Random) => Math.sqrt(-2 * Math.log(1 - random.next()));
const bearingOf = (random: Random) => 2 * Math.PI * random.next();

export function blockOf(random: Random): Plane {
  return { slant: BLOCK_SPREAD * rayleighOf(random), node: bearingOf(random) };
}

export function leaningOf(random: Random): Leaning {
  const turn = bearingOf(random);
  return {
    turn,
    scatter: rayleighOf(random) * Math.cos(bearingOf(random)),
    close: rayleighOf(random),
  };
}

export function leanedOf(
  kept: Leaner[],
  grown: number,
  laidBlock: Plane | undefined,
  scattered: boolean,
  around: number | null,
): { leaned: Leaned[]; giant: number } {
  if (kept.length < 2 || grown === 0) {
    return { leaned: kept.map(() => ({ lean: 0, turn: 0, by: "disk" })), giant: -1 };
  }
  const heft = kept.reduce((sum, { physics }) => sum + physics.mass, 0);
  const budget =
    PLANE_BUDGET *
    Math.min(...kept.slice(1).map((outer, at) => touching(kept[at].physics, outer.physics)));
  const giant = kept.findIndex(({ physics }) => physics.mass >= GIANT_LEAST);
  const block =
    scattered || giant < 1 || laidBlock === undefined
      ? null
      : { ...laidBlock, slant: grown * laidBlock.slant };
  const reach =
    around === null || scattered ? Number.POSITIVE_INFINITY : kept[0].physics.orbit / around;
  const near = reach < NEAR_REACH;
  const poles = kept.map(({ physics, pitch, leaning }, at) => {
    const { turn, scatter, close } = leaning;
    const shared = Math.acos(
      Math.max(-1, 1 - ((1 - Math.sqrt(pitch ?? 0)) * budget) / (heft * Math.sqrt(physics.orbit))),
    );
    const tight = near && at === 0 ? NEAR_SPREAD[0] * reach ** NEAR_SPREAD[1] * close : 0;
    const lean = scattered
      ? SCATTERED_SLANT[0] * Math.exp(SCATTERED_SLANT[1] * scatter)
      : Math.max(shared, tight);
    const inside = block !== null && at < giant ? block : { slant: 0, node: 0 };
    const own = tipped(inside, grown * lean, turn);
    return poleAt(own.slant, own.node);
  });
  const spin = normalize(
    poles.reduce(
      (sum, pole, at) => {
        const moment = momentOf(kept[at].physics);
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
        lean: Math.acos(Math.max(-1, Math.min(1, pole.y))),
        turn: Math.atan2(-pole.z, pole.x),
        by,
      };
    }),
    giant,
  };
}

export function* layoutOf(
  zone: Zone,
  dice: Dice,
  prime: number,
  detail: number,
): Generator<Placed, Layout, number> {
  const { random, turns, youth, dwarfs } = dice;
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
    return { scattered: false, belts: [], belted: [] };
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
  const span = Math.min(FIRST_SPAN, FIRST_ROOM * Math.log10(farthest / nearest));
  const lowest = nearest * 10 ** (span * random.next() ** FIRST_LEAN);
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
          mass: BROWN_LEAST * (heaviest / BROWN_LEAST) ** random.next(),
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
  const stay = orbits.flatMap((rung, at) =>
    !scattered || at === top || rung === brown?.orbit || random.next() < SCATTERED_KEPT ? [at] : [],
  );
  const masses = stay.map((at) => formed[at]);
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
  const tiedWithin = tiedReach(star.mass, prime);
  const lightest = (apart: number, gap: number, reach: number, beside: number) =>
    3 * star.mass * (gap / ((apart / 2) * reach)) ** 3 - beside;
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
    const tied = orbit < tiedWithin * heavyOf(mass);
    const wide = lone
      ? flung
      : mass >= GIANT_LEAST && !dwarf
        ? giantStretch(oval)
        : stirred
          ? STIRRED_STRETCH[0] + (STIRRED_STRETCH[1] - STIRRED_STRETCH[0]) * oval
          : CALM_STRETCH * oval ** 2.5;
    const easedIn = ({ most, eased }: Room, wished: number) =>
      wished <= most ? wished : Math.max(0, Math.min(wished, eased));
    const wished = Math.max(0, Math.min(room, wide));
    const laid = easedIn(fit, wished * (tied ? TIED_LAID : 1));
    const site = siteOf(zone, orbit, laid, tied, detail);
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
    const lot = leftBy(lotOf(mass, site, random, false));
    const haste = youth.next();
    const done =
      lot.gas >= GAS_BEARING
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
                (orbit / (ICY_YEARS[1] * ASTRONOMICAL_UNIT)) ** 3 *
                ((ICY_YEARS[2] * SUN_MASS) / star.mass) ** 1.5,
            ) * amid(0.5, 2, haste),
          );
    const placed: Placed = {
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
            mass: belt.mass,
          },
        ];
  });
  return { scattered, belts: strips, belted };
}
