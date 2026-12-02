import { type Anchor, arranged, fed, measured, ranked } from "./arranged.ts";
import { accompany, KIN_TIED, likely, NEST_ROOM, wideOf } from "./companions.ts";
import { centredOf } from "./courses.ts";
import {
  diskOf,
  GROWN_MOST,
  nebulaOf,
  rimOf,
  SOLID_YEARS,
  type Station,
  spreadOf,
  stirredHeight,
  wearOf,
} from "./disks.ts";
import {
  type Beat,
  type Bent,
  type Career,
  DRIFT_LEAST,
  type Draft,
  drifted,
  driftedTo,
  type Ground,
  type Now,
  type Post,
  paced,
  type Row,
  type Setting,
  type Sinking,
  type Span,
  type Spell,
  type Zone,
} from "./drafts.ts";
import { dampingOf } from "./heat.ts";
import { approachOf, aroundOf, type Flux, fluxOf, spikeOf, struckOf } from "./impacts.ts";
import {
  type Drift,
  type Mark,
  type Sinker,
  type Sun,
  sinkerOf,
  type Track,
  trackOf,
} from "./infall.ts";
import { bulgeOf, bulgingOf, quickestOf, radiusOf, turningOf, wrapped } from "./interior.ts";
import {
  type Lit,
  marksOf,
  type Star,
  shineOf,
  shining,
  starAt,
  starOf,
  starsOf,
} from "./kindling.ts";
import { reliefOf } from "./landform.ts";
import { fedOf, lineageOf, woundOf } from "./life.ts";
import {
  agingOf,
  bareOf,
  framed,
  iceReachOf,
  type Lot,
  leftBy,
  lifeSeedOf,
  lotOf,
  remains,
  SUBMOON_REST,
  sharesOf,
} from "./lots.ts";
import { breaksOf, type Spin, stageAt } from "./momentum.ts";
import {
  type Braced,
  glimmering,
  type Kin,
  looseOf,
  MOON_REST,
  moonsOf,
  type Room,
  type Seat,
  SHARE_REST,
  STEEP_BAND,
  type Sway,
  TROJAN_SWAY,
  tideFor,
  trojan,
  walledOf,
  weightOfKin,
} from "./moons.ts";
import { lobeOf, loneOf, type Pairing, type Phase, pairOf } from "./pairs.ts";
import {
  ASTRONOMICAL_UNIT,
  BROWN_LEAST,
  clearOf,
  DAY,
  densityOf,
  EARTH_MASS,
  EARTH_RADIUS,
  frostOf,
  type Gain,
  GIGAYEAR,
  GRAVITY,
  gasShare,
  glowOf,
  hillOf,
  holdOf,
  LIGHT_SPEED,
  laplaceOf,
  lifeOf,
  lightAt,
  nestOf,
  READ_MOST,
  STAR_LEAST,
  SUN_GLOW,
  SUN_MASS,
  starborn,
  starDawn,
  starLife,
  starSpan,
  starTurn,
  swingOf,
  YEAR,
  yearOf,
  youngRadius,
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
import { createRandom, type Random } from "./random.ts";
import {
  type Beacon,
  type Chronicle,
  changedAt,
  distanceAt,
  eventful,
  gainOf,
  leaned,
  legAt,
  recordOf,
  type Shine,
  spunAs,
} from "./record.ts";
import { shaped } from "./shaped.ts";
import {
  facingOf,
  groundOf,
  type Posted,
  ridden,
  type Site,
  STEAM_YEARS,
  stillOf,
  turningAs,
} from "./sites.ts";
import { amid, between, decades, smooth } from "./spans.ts";
import { type Braking, brakingOf, fluidLock, kneadsOf, LOCK_DRAWS } from "./spin.ts";
import { bornOf, bornWidth, MOON_FROM, stagesOf, worn } from "./stages.ts";
import {
  apseAt,
  fullTurn,
  gentle,
  mixed,
  planeAt,
  poleAt,
  spunAbout,
  sweptOf,
  swung,
  tipped,
  turnedBy,
} from "./swings.ts";
import {
  aloneOf,
  type Bearer,
  bulgeAt,
  chainOf,
  chains,
  cycleOf,
  dayOf,
  type Fate,
  type Feed,
  fateOf,
  GATHERED,
  type Link,
  MOONS_APART,
  type Path,
  PLUNGE,
  pathOf,
  pullsOf,
  type Rider,
  type Sprung,
  type Stage,
  spaceOf,
  type Train,
  tidedBy,
  tidedStages,
  tornAt,
  trainOf,
  yieldOf,
} from "./tides.ts";
import { trim, trimmed, trimmedLineage } from "./trims.ts";
import type {
  Bend,
  Body,
  Disk,
  Passage,
  Physics,
  Plane,
  Pull,
  Sketch,
  Skewed,
  Survey,
  Vector,
} from "./types.ts";
import { angleBetween, cross, dot, normalize, slerp } from "./vector.ts";
import { rounded, warmedOf } from "./warmed.ts";
import { bornAt, type Course, detailOf, grownShare, sentOf, WHOLE } from "./water.ts";

export interface Plan {
  star: number | null;
  age?: number | null;
  detail?: number;
}

const INNER_EDGE = 0.02 * ASTRONOMICAL_UNIT;
const OUTER_EDGE = 40 * ASTRONOMICAL_UNIT;
const STAR_CLEARANCE = 4;
const DIM_REACH = 0.02;
const FIRST_SPAN = 1.3;
const FIRST_LEAN = 0.36;
const FIRST_ROOM = 0.5;
const STEPS = 12;
export const SYSTEM_SALT = 0x5bd1e995;
const MARK_SALT = 0x27d4eb2f;
const TURN_SALT = 0x165667b1;
const STIRRED_SHARE = 0.06;
const CALM_STRETCH = 0.15;
const SCATTERED_SHARE = 0.75;
const SCATTERED_KEPT = 0.5;
const SCATTERED_STIRRED = 0.6;
const ROOM_SHARE = 0.8;
const PLANE_SALT = 0x9b05688c;
const PLANE_BUDGET = 2;
const BLOCK_SPREAD = 0.206;
const SCATTERED_SLANT = [0.087, 1.08];
const NEAR_REACH = 12;
const NEAR_SPREAD = [0.382, -1.28];
const SPIN_HOT = [1.1 * SUN_MASS, 1.3 * SUN_MASS];
const SPIN_ALIGNED = 2 / 3;
const SPIN_SPREAD = 0.07;
const SPIN_TAIL = [0.175, 1.05, 3];
const SPIN_TURNED = 0.1;
const CYCLE_SALT = 0xa54ff53a;
const CYCLE_WINDOW = 0.6;
const CYCLE_LEAST = 1e-3;
const SWEEP_WIDE = 10 ** (1 / 16);
const RIGID_GAP = 1.5;
const TIED_REACH = 0.5 * ASTRONOMICAL_UNIT;
const TIED_HEAVY = [10 * EARTH_MASS, 0.3];
const TIED_LAID = 0.1;
const KIN_SALT = 0x2545f491;
const KIN_EDGE = 20000 * ASTRONOMICAL_UNIT;
const KIN_HELD = 20;
const BLINDING = 2000 * SUN_GLOW;
const HOLD_ROOM = 0.8;
const CLEAR_ROOM = 1.15;
const ANCHOR_IN = 1.6;
const ANCHOR_OUT = 2.5;
const BELT_REACH = 1.3;
const ZONE_LEAST = 10;
const SHARE_SALT = 0x3c6ef372;
const SPROUT_SALT = 0x2f0b4d19;
const RIM_CLEAR = 1.05;
const TROJAN_PLANETS = 0.013;
const TROJAN_HOST = 10 * EARTH_MASS;
const TROJAN_LEAST = 0.01 * EARTH_MASS;
const TROJAN_MASS = [-3, -1];
const TROJAN_SLOW = 10 * DAY;
const STARS = [0.08, 2.5];
const BROWN_STARS = [0.013, 0.074];
const BROWN_SHARE = 0.07;
const AGES = [0.1, 10];
const FATE_SALT = 0x6a09e667;
const HEAVY_SHARE = 0.04;
const HEAVY_STARS = [2.5, 60];
const HEAVY_AGES = [0.05, 1.6];
const SWOLLEN_SHARE = 0.03;
const SPENT_SHARE = 0.07;
const LATE_STARS = [1, 2.5, 8];
const LATE_AGE = 12;
const SWALLOWED = 1.5;
const SHELL_SPEED = 42000;
const SHELL_YEARS = 2.1e4;
const SHED_AFTER = 1.001;
const NODE_REACH = 1.34;
const COMPANION_SHARE = 0.06;
const COMPANION_MOST = 0.08;
const PLANET_SHARE = 0.85;
const CHAIN_SALT = 0x7f4a7c15;
const CHAIN_APART = 8;
const CRADLE_NEAR = 2;
const CRADLE_REACH = 0.4;
const CRADLE_HIGH = 0.1;
const ICE_WARM = 0.05;
const MOON_LARGE = 3;
const MOON_CLEAR = 1.45;
export const MOON_HOLD = 0.4;
const BORN_SHARE = 0.05;
const TIGHT = 0.15;
const YOUTH_SALT = 0x3c6ef35f;
const PAIR_SALT = 0x1f83d9ab;
const DWARF_SALT = 0x5be0cd19;
const SPIKE_SALT = 0x6b43a9b5;
export const LOCK_SALT = 0x7137449b;
const STRIKE_SALT = 0x4f1bbcdd;
const SPIKE_SHARE = 0.5;
const SPIKE_FROM = [0.3, 0.8];
const BELT_ICY = 0.25;
const FLASH_SHARE = 0.01;
const FLASH_WIDE = 0.1;
const FLASH_LEAST = 0.1;
const FLASH_FAINT = 1e-6;
const PAIR_CLOSE = 40 * ASTRONOMICAL_UNIT;
const PAIR_QUICK = 2 / 3;
const PAIR_QUICK_YEARS = [3e5, 1e6];
const PAIR_LIGHTER = 100 * ASTRONOMICAL_UNIT;
const PAIR_LIGHTER_SHARE = 0.6;
const GAS_YEARS = [2e6, 6e6, 0.5];
const ICY_YEARS = [1.45e8, 80, 2];
export const GAS_BEARING = 0.01;
const DISK_REACH = 1.5;
const YOUNG_SHARE = 0.03;
const YOUNG_AGES = [3e5, 1e8];
const BELT_SHARE = 0.6;
const APART = 6;
const ROOMY = [8, 10];
const WEDGE_MOST = 0.75;
const SPREAD_MOST = 3;
const STEEP_TILT = 1.2021;
const PLANET_LEAST = 1e-3 * EARTH_MASS;
const MAX_TILT = 0.45;
const OPENINGS = ["Ta", "Ke", "Mo", "Vi", "Su", "Ar", "El", "No", "Ri", "Ze", "Ha", "Ol"];
const MIDDLES = ["ra", "li", "no", "ve", "tu", "sha", "mi", "do", ""];
const ENDINGS = ["n", "s", "r", "th", "x", "l", "m", "a", "is", "on"];

export function heavyOf(mass: number): number {
  return mass >= TIED_HEAVY[0] ? TIED_HEAVY[1] : 1;
}

export function tiedFrom(reach: number, star: number, mass: number): number {
  return 10 * GIGAYEAR * (reach / (TIED_REACH * Math.cbrt(star / SUN_MASS) * heavyOf(mass))) ** 6;
}

function recalled<T>(make: (age: number) => T, size: () => number): (age: number) => T {
  let last: { age: number; size: number; made: T } | null = null;
  return (age) => {
    if (last?.age !== age || last.size !== size()) {
      last = { age, size: size(), made: make(age) };
    }
    return last.made;
  };
}

interface Laid {
  bodies: Body[];
  anchor: Anchor;
  traces: Map<string, (time: number) => number | null>;
  records: Map<string, Chronicle>;
  steps: Stepped[];
}

export interface Stepped {
  inner: string;
  outer: string;
  fast: number;
  slow: number;
  slant: boolean;
  heat: number;
  forced: number;
}

const traced = new WeakMap<Body[], Map<string, (time: number) => number | null>>();
const recorded = new WeakMap<Body[], Map<string, Chronicle>>();
const locked = new WeakMap<Body[], Stepped[]>();

function laid(world: number, plan: Plan): Laid {
  const detail = detailOf(plan);
  const random = createRandom(world ^ SYSTEM_SALT);
  const taken = new Set<string>();
  const marks = createRandom(world ^ MARK_SALT);
  const turns = createRandom(world ^ TURN_SALT);
  const kin = createRandom(world ^ KIN_SALT);
  const rare = createRandom(world ^ SHARE_SALT);
  const sprout = createRandom(world ^ SPROUT_SALT);
  const name = (dice: Random): string => {
    const pick = (list: string[]) => list[Math.floor(dice.next() * list.length)];
    const made = pick(OPENINGS) + pick(MIDDLES) + pick(ENDINGS);
    if (taken.has(made)) {
      return name(dice);
    }
    taken.add(made);
    return made;
  };
  random.next();

  const dim = random.next() < BROWN_SHARE;
  const [least, most] = dim ? BROWN_STARS : STARS;
  const drawn = SUN_MASS * decades(random, Math.log10(least), Math.log10(most));
  const [young, old] = AGES;
  const fate = createRandom(world ^ FATE_SALT);
  const lot = plan.star !== null || dim ? 1 : fate.next();
  const heavy = lot < HEAVY_SHARE;
  const swollen = !heavy && lot < HEAVY_SHARE + SWOLLEN_SHARE;
  const late = HEAVY_SHARE + SWOLLEN_SHARE + SPENT_SHARE;
  const spent = !heavy && !swollen && lot < late;
  const fresh = lot >= late && lot < late + YOUNG_SHARE;
  const [slight, middling, weighty] = LATE_STARS;
  const chosen = fate.next();
  const picked = heavy
    ? HEAVY_STARS[0] * (HEAVY_STARS[1] / HEAVY_STARS[0]) ** (chosen ** 2)
    : swollen
      ? slight * (middling / slight) ** chosen
      : slight * (weighty / slight) ** (chosen ** 1.5);
  const mass = plan.star ?? (heavy || swollen || spent ? SUN_MASS * picked : drawn);
  const oldest = Math.min(old * GIGAYEAR, 0.8 * starSpan(mass));
  const prime = between(random, Math.min(young * GIGAYEAR, 0.5 * oldest), oldest);
  const lived = fate.next();
  const whole = starLife(mass);
  const age =
    plan.age !== undefined && plan.age !== null
      ? plan.age
      : heavy
        ? whole * (HEAVY_AGES[0] + (HEAVY_AGES[1] - HEAVY_AGES[0]) * lived)
        : swollen
          ? starSpan(mass) + (whole - starSpan(mass)) * lived
          : spent
            ? whole + Math.max(0, LATE_AGE * GIGAYEAR - whole) * lived
            : fresh
              ? YEAR * YOUNG_AGES[0] * (YOUNG_AGES[1] / YOUNG_AGES[0]) ** lived
              : prime;
  const root: Star = { ...starOf(mass, prime, random), tilt: 0 };
  const first = root.physics;
  const reachOf = (glow: number) => Math.max(Math.sqrt(glow / SUN_GLOW), DIM_REACH);
  const spans = (star: Star, hold: number): Span[] => {
    const within = { mass: star.physics.mass, glow: star.physics.glow };
    return Array.from({ length: star.kin.length + 1 }, (_, level) => {
      const before = star.kin[level - 1] ?? null;
      const next = star.kin[level] ?? null;
      within.mass += before?.weight ?? 0;
      within.glow += before?.glow ?? 0;
      const centre: Physics =
        before === null ? star.physics : { ...star.physics, mass: within.mass, glow: within.glow };
      const bare = Math.max(
        INNER_EDGE * reachOf(centre.glow),
        STAR_CLEARANCE * star.physics.radius,
      );
      const cleared =
        before === null
          ? 0
          : CLEAR_ROOM *
            clearOf(before.weight / within.mass, before.physics.stretch) *
            before.physics.orbit;
      const outer =
        next === null
          ? hold
          : HOLD_ROOM *
            holdOf(next.weight / (within.mass + next.weight), next.physics.stretch) *
            next.physics.orbit;
      return { centre, inner: Math.max(bare, cleared), outer, before, next };
    });
  };
  const anchors = (span: Span) => {
    const here = ASTRONOMICAL_UNIT * reachOf(span.centre.glow);
    return span.inner * ANCHOR_IN <= here && here * ANCHOR_OUT <= span.outer;
  };
  const open = Number.POSITIVE_INFINITY;
  const edge = KIN_EDGE * Math.sqrt(first.mass / SUN_MASS);
  accompany(root, edge, likely(first.mass), turns, kin, false);
  const anchorLevel = Math.max(0, spans(root, open).findIndex(anchors));

  const drafts: Draft[] = [];
  const youth = createRandom(world ^ YOUTH_SALT);
  const dwarfs = createRandom(world ^ DWARF_SALT);
  const belted = new Set<Draft>();
  const airy = YEAR * amid(GAS_YEARS[0], GAS_YEARS[1], youth.next());
  const gasFor = (mass: number) => airy * (mass / SUN_MASS) ** -GAS_YEARS[2];
  const pairing = createRandom(world ^ PAIR_SALT);
  const quick = new Map<Star, number>();
  const quickOf = (mate: Star | null): number => {
    if (mate === null) {
      return Number.POSITIVE_INFINITY;
    }
    const known = quick.get(mate);
    if (known !== undefined) {
      return known;
    }
    const [draw, span] = [pairing.next(), pairing.next()];
    const [least, most] = PAIR_QUICK_YEARS.map(Math.log10);
    const found =
      mate.physics.orbit < PAIR_CLOSE && draw < PAIR_QUICK
        ? YEAR * 10 ** (least + (most - least) * span)
        : Number.POSITIVE_INFINITY;
    quick.set(mate, found);
    return found;
  };
  const posts = new Map<Star, Post>();
  const grounds = new Map<Zone, Ground>();
  const careers = new Map<Star, Career>();
  const pairings = new Map<Star, Pairing>();
  const tightest = (...rooms: (number | null)[]) =>
    rooms.reduce<number | null>(
      (room, each) => (each === null ? room : room === null ? each : Math.min(room, each)),
      null,
    );
  const engage = (star: Star, rim: number | null): void => {
    const born = star.physics.mass;
    const nearOf = (far: Star) => far.physics.orbit * (1 - far.physics.stretch);
    const [near, next] = star.kin;
    const paired = born >= STAR_LEAST && near !== undefined && near.kin.length === 0;
    let within = born;
    for (const [level, far] of star.kin.entries()) {
      if (!paired || level > 0) {
        engage(far, nearOf(far) * lobeOf(far.weight / within));
      }
      within += far.weight;
    }
    if (born < STAR_LEAST) {
      return;
    }
    if (!paired) {
      const inner = near === undefined ? null : nearOf(near) * lobeOf(born / near.weight);
      const { at, turns, marks, edges } = loneOf(born, tightest(rim, inner));
      const plain = turns.length === 0;
      careers.set(star, { mate: null, phase: at, turns, marks, edges, seat: 0, plain });
      return;
    }
    const other = near.physics;
    const beyond =
      next === undefined ? null : nearOf(next) * lobeOf((born + other.mass) / next.weight);
    const dim = other.mass < STAR_LEAST ? { radius: other.radius, glow: other.glow } : null;
    const room = tightest(rim, beyond);
    const pairing = pairOf(
      { born, dim: null },
      { born: other.mass, dim },
      other.orbit,
      other.stretch,
      room,
      createRandom(Math.floor(kin.next() * 0x7fffffff)),
    );
    const { turns, marks, edges } = pairing;
    const told = { turns, marks, edges, plain: turns.length === 0 };
    pairings.set(star, pairing);
    careers.set(star, { mate: near, phase: (age) => pairing.at(age).stars[0], ...told, seat: 0 });
    if (dim === null) {
      const spare = loneOf(other.mass, null);
      const phase = (age: number) => pairing.at(age).stars[1] ?? spare.at(age);
      careers.set(near, { mate: star, phase, ...told, seat: 1 });
    }
  };
  engage(root, null);
  const litOf = (star: Star, time: number): Lit | null => {
    const career = careers.get(star);
    if (career === undefined) {
      return null;
    }
    const mate = career.seat === 1 ? career.mate : null;
    const bond = mate === null ? null : (pairings.get(mate)?.at(time) ?? null);
    return bond !== null && (bond.stars[1] === null || bond.apart)
      ? { glow: 0, mass: 0, radius: star.physics.radius }
      : career.phase(time);
  };
  const spunBy = (star: Star, phase: Phase, age: number, more: Gain[]): number => {
    const career = careers.get(star);
    const own = (career?.turns ?? []).flatMap((turn): Gain[] => {
      const mine = turn.kind === "merge" ? career?.seat === 0 : turn.seat !== career?.seat;
      return turn.until > age || turn.spin <= 0 || turn.kind === "shed" || !mine
        ? []
        : [{ at: turn.until, spin: turn.spin }];
    });
    const shift = age - phase.clock;
    const gains = [...own, ...more].map(({ at, spin }) => ({ at: at - shift, spin }));
    return starTurn(phase.seed, phase.clock, phase, star.luck, gains, phase.ending ?? undefined);
  };
  const nowOf = (
    star: Star,
    age: number,
    lost: Set<Star>,
    bound: Map<Star, Star> = new Map(),
  ): Now => {
    const born = star.physics.mass;
    const phase = careers.get(star)?.phase(age) ?? null;
    const shone =
      phase === null
        ? starAt(born, age, star.vigor, star.luck)
        : shining(phase, age, star.vigor, spunBy(star, phase, age, []));
    const { orbit, stretch, year } = star.physics;
    const now: Now = {
      physics: { ...shone, orbit, stretch, year },
      phase,
      young: born >= STAR_LEAST && age < starDawn(born),
      weight: shone.mass,
      glow: shone.glow,
      swell: phase?.swell ?? shone.radius,
      peak: phase?.peak ?? shone.glow,
      alone: phase?.burst ?? false,
      gone: false,
      fell: null,
      kin: [],
    };
    let heft = born;
    let once = 0;
    let within = 0;
    for (const [level, companion] of star.kin.entries()) {
      const other = nowOf(companion, age, lost, bound);
      now.kin.push(other);
      const pairing = level === 0 ? pairings.get(star) : undefined;
      const bond = pairing?.at(age) ?? null;
      const first = companion.physics.orbit;
      const oval = companion.physics.stretch;
      const round = bond?.stretch ?? oval;
      const own = other.physics.mass;
      const placed = () =>
        bond?.orbit ?? first * ((heft + companion.weight) / (now.weight + other.weight));
      let reach = placed();
      for (let last = other.kin.length - 1; last >= 0; last--) {
        const far = other.kin[last];
        const room = (reach * (1 - round)) / (NEST_ROOM * nestOf(now.weight / own, round));
        if (far.gone) {
          continue;
        }
        if (far.physics.orbit <= room) {
          break;
        }
        far.gone = true;
        lost.add(companion.kin[last]);
        other.weight -= far.weight;
        other.glow -= far.glow;
        reach = placed();
      }
      const nested = (near: number, share: number, inside: number, bend: number) =>
        inside > 0 ? near / (nestOf(share, bend) * inside) : Number.POSITIVE_INFINITY;
      const before = nested(first * (1 - oval), companion.physics.mass / heft, once, oval);
      const after = nested(reach * (1 - round), own / now.weight, within, round);
      const near = first * (1 - oval);
      heft += companion.weight;
      once = first * (1 + oval);
      const merged = bond !== null && bond.stars[1] === null;
      const taken =
        lost.has(companion) ||
        (bond === null ? now.alone || other.alone : bond.apart) ||
        merged ||
        after < Math.min(NEST_ROOM, before);
      const fresh = now.young || other.young;
      const apart = near >= SWALLOWED * (now.physics.radius + other.physics.radius);
      other.gone = taken || (fresh && !apart);
      if (merged) {
        const turn = pairing?.turns.findLast((each) => each.kind === "merge" && each.from <= age);
        other.fell = turn === undefined ? null : { at: turn.from, mass: turn.mass };
      }
      if (taken) {
        lost.add(companion);
      }
      if (other.gone) {
        continue;
      }
      const turn = yearOf(reach, now.weight + other.weight);
      const close = reach * (1 - round);
      const tied = (each: Now) =>
        each.phase === null
          ? turn <= KIN_TIED
          : each.phase.ending === null &&
            (turn <= KIN_TIED || close <= KIN_HELD * each.physics.radius);
      const spin = tied(other) ? { day: turn, lock: 1 } : { day: other.physics.day };
      other.physics = { ...other.physics, orbit: reach, stretch: round, year: turn, ...spin };
      if (within === 0 && now.phase !== null && tied(now)) {
        bound.set(star, companion);
      }
      now.weight += other.weight;
      now.glow += other.glow;
      within = reach * (1 + round);
    }
    return now;
  };
  const ends = [
    ...new Set(
      starsOf(root).flatMap((star) => careers.get(star)?.marks ?? [starLife(star.physics.mass)]),
    ),
  ]
    .map((end) => SHED_AFTER * end)
    .sort((left, right) => left - right);
  const losses = new Map<Star, number>();
  const missing = new Set<Star>();
  let counted = 0;
  const lostBy = (star: Star, time: number): boolean => {
    while (counted < ends.length && ends[counted] <= time) {
      const end = ends[counted];
      nowOf(root, end, missing);
      for (const gone of [...missing].flatMap(starsOf)) {
        losses.set(gone, losses.get(gone) ?? end);
      }
      counted += 1;
    }
    return (losses.get(star) ?? Number.POSITIVE_INFINITY) <= time;
  };
  const litBy = (star: Star, time: number): Lit | null =>
    lostBy(star, time) ? { glow: 0, mass: 0, radius: star.physics.radius } : litOf(star, time);
  const apartOf = (
    host: Star,
    level: number,
    inner: (time: number) => Shine,
    outer: (time: number) => Shine,
  ): ((time: number) => number) => {
    const wide = wideOf(host.kin[level].physics);
    const pairing = level === 0 ? pairings.get(host) : undefined;
    const held = inner(0).mass + outer(0).mass;
    const kept = new Map<number, number>();
    return (time) => {
      const known = kept.get(time);
      if (known !== undefined) {
        return known;
      }
      const bond = pairing?.at(time);
      const reach =
        bond === undefined ? (wide * held) / (inner(time).mass + outer(time).mass) : wideOf(bond);
      kept.set(time, reach);
      return reach;
    };
  };
  const jumpsOf = (stars: Star[]): number[] => [
    ...new Set(
      stars.flatMap((star) => {
        const career = careers.get(star);
        return career === undefined || career.plain ? [] : career.marks;
      }),
    ),
  ];
  const lateMarks = (within: Star[]): number[] =>
    marksOf(
      starsOf(root).filter((star) => !within.includes(star)),
      1,
    );
  const tracks = new Map<Star, Track>();
  const trackFor = (sun: Star): Track => {
    const known = tracks.get(sun);
    if (known !== undefined) {
      return known;
    }
    const career = careers.get(sun);
    const course =
      career === undefined || career.plain ? null : { life: career.phase, edges: career.edges };
    const made = trackOf(sun.physics.mass, course);
    tracks.set(sun, made);
    return made;
  };
  const beatOf = (planet: Physics, sun: Physics, distance: number): Beat => ({
    sun: lightAt(sun.glow, distance),
    heat: sun.heat,
    sweep: planet.stretch,
    season: planet.year,
  });
  const adopted = new Map<Kin, number>();
  const trains: Train[] = [];
  const captured = new Set<Draft>();
  const swayed = (
    bearer: Bearer,
    moons: Kin[],
    turning: boolean,
    lying: boolean,
    since: number,
    born: number,
    alone: Spin | null = null,
  ): Sway => {
    const riders = moons
      .filter((moon) => moon.shared === null && !moon.apart)
      .sort((left, right) => left.physics.orbit - right.physics.orbit);
    const lead = turning
      ? riders.reduce<Kin | null>(
          (most, moon) =>
            moon.tip === null && (most === null || moon.physics.mass > most.physics.mass)
              ? moon
              : most,
          null,
        )
      : null;
    const natal = bearer.bulge?.((2 * Math.PI) / bearer.day, bearer.stages[0]) ?? 0;
    const seats = riders.map((moon): Rider => {
      const { mass, radius, orbit, stretch } = moon.physics;
      return {
        mass,
        orbit,
        born,
        stretch,
        grain: densityOf(mass, radius),
        far:
          lying && orbit < moon.level(natal)
            ? STEEP_BAND[0] * moon.level(natal)
            : Number.POSITIVE_INFINITY,
        led: moon === lead,
        seed: Math.floor(moon.lot.vigor * 0x7fffffff),
        regular: moon.tip === null,
        damping: dampingOf(moon.physics, groundOf(moon.site.record)),
      };
    });
    const train = trainOf(bearer, seats, [], alone ?? undefined);
    trains.push(train);
    const { paths, spin } = train;
    const ways = new Map(riders.map((moon, at) => [moon, paths[at]]));
    const bodies = new Map<Kin, Stage[]>();
    const bodyThen = (moon: Kin, time: number) => {
      const stages = bodies.get(moon) ?? stagesOf(moon.physics, born, prime, true);
      bodies.set(moon, stages);
      return stages[stageAt({ stages }, time)].mass;
    };
    const orbitThen = (moon: Kin, time: number) => {
      const path = ways.get(moon.shared?.lead ?? moon);
      return path === undefined
        ? moon.site.orbit
        : driftedTo(moon.site.orbit, fateOf(bearer, path, time));
    };
    let last: { age: number; fates: Map<Kin, Fate> } | null = null;
    return {
      lead,
      since,
      born,
      bearer,
      riders,
      paths,
      spin,
      bulge: (time) => bulgeAt(bearer, spin, time),
      crowd: [...paths],
      locks: train.locks,
      seats: new Map(riders.map((moon, at) => [moon, seats[at]])),
      freed(moon) {
        const path = ways.get(moon);
        return path?.ending === "freed" ? path.end : null;
      },
      torn(age) {
        const fates = this.at(age);
        return riders.flatMap((moon) => {
          const fate = fates.get(moon);
          if (fate === undefined || !fate.fell) {
            return [];
          }
          const { radius } = bearer.stages[stageAt(bearer, fate.fall)];
          return fate.orbit > PLUNGE * radius * (1 + DRIFT_LEAST)
            ? [{ at: fate.fall, mass: moon.physics.mass, wreck: "tide" as const }]
            : [];
        });
      },
      at(age) {
        if (last?.age !== age) {
          const fates = riders.map((moon, at): [Kin, Fate] => [
            moon,
            fateOf(bearer, paths[at], age),
          ]);
          last = { age, fates: new Map(fates) };
        }
        return last.fates;
      },
      orbit: orbitThen,
      month(moon, time) {
        const { mass } = bearer.stages[stageAt(bearer, time)];
        const grown = grownShare(moon.site.course ?? WHOLE, time);
        const own = bodyThen(moon.shared?.lead ?? moon, time);
        return yearOf(orbitThen(moon, time), mass * grown + own);
      },
    };
  };
  const plunging =
    (born: number, body: Physics, far: (time: number) => number, widest: number) =>
    (mark: Mark, star: () => Sun): boolean => {
      const { mass, radius } = star();
      const near = ((mark.orbit * born) / mass) * (1 - mark.stretch);
      const torn = tornAt(radius, densityOf(mass, radius), densityOf(body.mass, body.radius));
      if (near - widest > torn) {
        return false;
      }
      const reach = far(mark.time);
      return reach > 0 && near - reach <= torn;
    };
  const adopt = (
    moon: Kin,
    parent: number,
    sway: Sway,
    glowing: (hosting: Chronicle) => (time: number) => number,
    hosting: Chronicle,
    replaced = false,
  ) => {
    const own = drafts.length;
    const { apart, lot, site } = moon;
    const lead = moon.shared === null ? undefined : adopted.get(moon.shared.lead);
    const levelAt = (time: number) => moon.level(sway.bulge(time));
    const lieAt = (orbit: number, time: number) =>
      orbit > levelAt(time)
        ? { slant: null, plane: parent, lean: gentle(moon.tip ?? 0) }
        : { slant: moon.tip, plane: null, lean: null };
    const around = drafts[parent].physics;
    const course = (age: number) => sway.at(age).get(moon.shared?.lead ?? moon);
    const settledAt = (fate: Fate | undefined) => driftedTo(site.orbit, fate);
    const left = (fate: Fate | undefined) => fate !== undefined && (fate.fell || fate.lost);
    const way = sway.paths[sway.riders.indexOf(moon.shared?.lead ?? moon)];
    const leader = moon.shared === null ? undefined : sway.seats.get(moon.shared.lead);
    const stirred = sway.locks.reduce(
      (first, lock) =>
        lock.inner === leader || lock.outer === leader ? Math.min(first, lock.stirs) : first,
      Number.POSITIVE_INFINITY,
    );
    const pullAt = (time: number) => {
      const fate = way === undefined ? undefined : fateOf(sway.bearer, way, time);
      if (replaced || left(fate)) {
        return null;
      }
      const { mass } = sway.bearer.stages[stageAt(sway.bearer, time)];
      const own = moon.shared === null ? way : undefined;
      return {
        orbit: settledAt(fate),
        around: mass,
        heat: own?.heat(time) ?? 0,
        rest: own?.rest(time) ?? 0,
        ...(way === undefined ? {} : { most: spaceOf(sway.bearer, way, sway.crowd, time) }),
      };
    };
    const marks = [
      ...sway.bearer.stages.map(({ from }) => from),
      ...sway.locks.flatMap(({ from, to }) => [from, to]),
      ...(way === undefined ? [] : [way.end]),
    ];
    const held = lot.free === null || moon.locking <= age;
    const pullsAt = held
      ? recalled(
          (age: number) =>
            pullsOf(Math.max(way?.rider.born ?? sway.born, moon.locking), age, marks, pullAt, trim),
          () => sway.crowd.length,
        )
      : undefined;
    const first = course(prime);
    const stood = settledAt(first);
    const glow = glowOf(around.radius, around.heat);
    const born = glowOf(site.around.radius, site.around.heat);
    const orbitThen = (time: number) => sway.orbit(moon, time);
    const told = (host: Chronicle) => {
      const ride = ridden(host, {
        month: (time) => sway.month(moon, time),
        flat: (time) => orbitThen(time) > levelAt(time),
        beacon: { glow: glowing(host), far: orbitThen, slant: null },
      });
      return lot.free === null
        ? ride
        : changedAt(spunAs(ride, turningAs(lot.free)), moon.locking, "kept", { kept: true });
    };
    const record = told(hosting);
    const distance = drafts[parent].setting?.distance ?? site.distance;
    const moved: Posted = {
      ...site,
      distance,
      orbit: stood,
      record,
      lent: site.lent - lightAt(born, site.orbit) + lightAt(glow, stood),
      pulls: pullsAt?.(prime),
    };
    const beside = lead === undefined ? null : drafts[lead].physics.year;
    const pulling =
      moved.pulls !== undefined &&
      (site.stretch > 0 || moved.pulls.some(({ heat }) => heat > 0)) &&
      (moon.physics.vent?.past.length ?? 0) > 0;
    const kept =
      moved.pulls === undefined
        ? moon.physics
        : { ...moon.physics, pulls: moved.pulls, laid: site.stretch };
    const still = left(first) || (stood === site.orbit && !pulling);
    const fresh = worn(still ? kept : shaped(lot, moved), lot, 1, prime, []);
    const physics = beside === null ? fresh : { ...fresh, year: beside, day: beside, lock: 1 };
    const chasing = moon.shared === null ? moon.apart : moon.shared.lead.apart;
    const sprung = chasing ? sway.since : 0;
    const shaken = (orbit: number, host: Physics, sun: number) =>
      moon.shared !== null &&
      !chasing &&
      orbit * (1 + site.stretch) >
        SHARE_REST * hillOf(host.orbit * (1 - host.stretch), host.mass, sun);
    const sharedNow = (): Draft["shared"] => {
      if (moon.shared === null || lead === undefined) {
        return null;
      }
      const { lead: laid, ahead, sway, lane, chase } = moon.shared;
      const { mass, year } = drafts[lead].physics;
      const part = mass / laid.physics.mass / (drafts[parent].physics.mass / site.around.mass);
      const paced = year / laid.physics.year / Math.sqrt(part);
      return { ahead, sway, lane: lane * Math.sqrt(part), chase: chase * paced, with: lead };
    };
    adopted.set(moon, own);
    const draft: Draft = {
      physics,
      tide: tideFor(physics),
      parent,
      tilt: null,
      ...lieAt(stood, prime),
      beat: drafts[parent].beat,
      shared: sharedNow(),
      apart,
      sprung: false,
      stream: null,
      gone: prime >= stirred,
      absent:
        replaced ||
        left(first) ||
        drafts[parent].absent ||
        prime < sprung ||
        shaken(stood, around, site.star.mass),
      share: 1,
      held: null,
      upright: 0,
      sprout: null,
      setting: {
        star: site.star,
        distance,
        lent: moved.lent,
        record,
        past: null,
      },
      aged: null,
      swings: null,
      strew: null,
      sinking: null,
      fell: null,
      loose: null,
      freed: null,
      aboard: (time) => {
        const freed = lead === undefined ? null : drafts[lead].freed;
        return time >= sprung && (freed === null || freed.at > time) && !left(course(time));
      },
      pitch: null,
      berth: site.orbit,
    };
    draft.trace = (time) => {
      const fate = course(time);
      return replaced || left(fate) ? null : settledAt(fate);
    };
    const rider = sway.seats.get(moon);
    if (rider !== undefined) {
      draft.rider = rider;
    }
    if (pullsAt !== undefined) {
      draft.pulls = pullsAt;
    }
    draft.aged = (age) => {
      if (replaced) {
        draft.absent = true;
        return;
      }
      const host = drafts[parent];
      const stand = host.setting;
      const share = smooth(MOON_FROM, 1, host.share);
      const fate = course(age);
      const orbit = settledAt(fate);
      const near = orbit * (1 - site.stretch);
      if ((lead !== undefined && drafts[lead].freed !== null) || age >= stirred) {
        draft.gone = true;
        return;
      }
      const sun = host.parent === null ? null : drafts[host.parent].physics;
      const fed = stand !== null && stand.star.mass > site.star.mass * (1 + DRIFT_LEAST);
      if (stand !== null && sun !== null && starborn(sun) && fed) {
        const { orbit: path, stretch: oval, mass } = host.physics;
        if (
          orbit * (1 + site.stretch) >
          MOON_HOLD * hillOf(path * (1 - oval), mass, stand.star.mass)
        ) {
          draft.gone = true;
          return;
        }
      }
      const early =
        share < BORN_SHARE ||
        (moon.shared !== null && age < GROWN_MOST) ||
        (moon.tip !== null && host.share < 1) ||
        age < sprung;
      if (stand === null || early || left(fate) || near < MOON_CLEAR * host.physics.radius) {
        draft.absent = true;
        return;
      }
      if (shaken(orbit, host.physics, stand.star.mass)) {
        draft.gone = true;
        return;
      }
      const warmth = lightAt(glowOf(host.physics.radius, host.physics.heat), orbit);
      const past = stand.past === null ? null : { ...stand.past, lent: site.lent };
      const setting = { ...stand, lent: stand.lent + warmth, record: told(stand.record), past };
      const place = { ...site, ...setting, around: host.physics, orbit, pulls: pullsAt?.(age) };
      const made = worn(shaped(lot, place, share), lot, share, age, []);
      if (!remains(made)) {
        draft.absent = true;
        return;
      }
      const beside = lead === undefined ? null : drafts[lead].physics.year;
      draft.physics = beside === null ? made : { ...made, year: beside, day: beside, lock: 1 };
      draft.shared = sharedNow();
      Object.assign(draft, lieAt(orbit, age));
      draft.beat = host.beat;
      draft.share = share;
      draft.setting = setting;
    };
    if (moon.tip !== null) {
      captured.add(draft);
    }
    drafts.push(draft);
    if (!remains(moon.physics)) {
      return;
    }
    const hold = hillOf(stood * (1 - site.stretch), physics.mass, around.mass);
    const self: Stage = { from: 0, mass: physics.mass, radius: physics.radius, ice: physics.ice };
    const carrier: Bearer = {
      stages: [self],
      born: 0,
      day: physics.day,
      bid: Number.POSITIVE_INFINITY,
      tide: draft.tide,
      turning: turningOf(physics),
      tied: 0,
      hold,
      rest: SUBMOON_REST,
      edge: MOON_HOLD,
      bulge: () => bulgeOf(moon.physics),
    };
    const standing = moon.moons.filter((small) => remains(small.physics));
    const lesser = swayed(carrier, standing, false, false, 0, sway.born);
    const glimmer = glimmering(moon.physics, site.course?.done ?? 0, record);
    for (const small of moon.moons) {
      adopt(small, own, lesser, glimmer, record, !remains(small.physics));
    }
  };
  const loosen = (
    draft: Draft,
    moon: Kin,
    host: number,
    zone: Zone,
    sinking: Sinking,
    course: (age: number) => Fate | undefined,
    freedAt: number | null,
    riding: Chronicle,
  ) => {
    const sun = zone.sun;
    if (sun === null || moon.shared?.lead.apart === true) {
      return;
    }
    const { orbit: born, stretch: oval } = moon.site;
    const { physics: held } = drafts[host];
    const share = Math.cbrt((held.mass + held.lost) / (3 * sun.physics.mass));
    const { mass, radius } = moon.physics;
    const pulled = { mass, radius, fluid: wrapped(moon.physics) };
    const farAt = (age: number) => {
      const fate = course(age);
      if (fate === undefined) {
        return born * (1 + oval);
      }
      return fate.fell || fate.lost ? 0 : fate.orbit * (1 + oval);
    };
    const widestAt = (age: number) => Math.max(born, course(age)?.orbit ?? born) * (1 + oval);
    if (moon.shared !== null) {
      draft.loose = (age) => {
        if (draft.gone) {
          return;
        }
        const widest = widestAt(age);
        const mark = sinking.sinker.first(age, ({ orbit, stretch, time }) => {
          const hold = SHARE_REST * share * orbit * (1 - stretch);
          return hold < widest && hold < farAt(time);
        });
        const fell = drafts[host].fell;
        draft.gone = mark !== null && (fell === null || mark.time < fell);
      };
      return;
    }
    draft.loose = (age) => {
      if (draft.freed !== null || draft.gone) {
        return;
      }
      const widest = widestAt(age);
      const torn = ({ orbit, stretch, time }: Mark) => {
        const hold = MOON_HOLD * share * orbit * (1 - stretch);
        return hold < widest && hold < farAt(time);
      };
      const plunges = plunging(trackFor(sun).born, moon.physics, farAt, widest);
      const found = sinking.sinker.first(age, (point, star) => torn(point) || plunges(point, star));
      const fell = drafts[host].fell;
      const lifted =
        freedAt !== null &&
        freedAt <= age &&
        (found === null || freedAt < found.time) &&
        (fell === null || freedAt < fell);
      const drift = lifted ? sinking.sinker.at(freedAt) : null;
      const mark =
        drift === null ? found : { time: freedAt ?? 0, orbit: drift.orbit, stretch: drift.stretch };
      if (mark === null || (fell !== null && fell <= mark.time)) {
        return;
      }
      if (!lifted && !torn(mark)) {
        draft.gone = true;
        draft.fell = mark.time;
        return;
      }
      const own = sinkerOf(trackFor(sun), pulled, mark.orbit, mark.stretch, mark.time);
      const planet = drafts[host];
      draft.freed = { from: host, at: mark.time };
      draft.parent = planet.parent;
      draft.slant = planet.slant;
      draft.plane = planet.plane;
      draft.lean = null;
      draft.sinking = { sinker: own, orbit: mark.orbit, stretch: mark.stretch };
      const wide = (time: number) =>
        own.at(time).orbit * (zone.centre.mass / zone.shine(time).mass);
      const year = (time: number) => yearOf(wide(time), zone.shine(time).mass);
      const record = changedAt(riding, mark.time, "freed", {
        distance: (time) => wide(time) * (1 - own.at(time).stretch ** 2) ** 0.25,
        stretch: (time) => own.at(time).stretch,
        year,
        month: year,
        lean: () => 0,
        beacons: zone.beacons,
        swing: null,
      });
      draft.aged = (moment) => {
        const ground = grounds.get(zone);
        const drift = own.at(moment);
        const reach = drift.orbit * (ground?.widened ?? 1);
        if (drift.fell !== null || ground === undefined) {
          draft.gone = true;
          draft.fell = drift.fell;
          return;
        }
        if (reach < ground.inner || reach > ground.outer) {
          draft.gone = true;
          return;
        }
        const spread = (1 - drift.stretch ** 2) ** 0.25;
        const { peak, young } = ground;
        const past = {
          star: zone.centre,
          distance: drift.orbit * spread,
          peak,
          lent: zone.lent,
          young,
        };
        const setting = {
          star: ground.centre,
          distance: reach * spread,
          lent: ground.lent,
          record,
          past,
          course: moon.site.course,
        };
        const here = {
          ...setting,
          around: ground.centre,
          orbit: reach,
          stretch: drift.stretch,
          tied: false,
          detail,
        };
        draft.physics = worn(shaped(moon.lot, here), moon.lot, 1, moment, []);
        draft.absent = !remains(draft.physics);
        draft.beat = beatOf(draft.physics, ground.centre, setting.distance);
        draft.setting = setting;
        draft.share = 1;
      };
    };
  };
  let trojans = rare.next() < TROJAN_PLANETS;

  const lay = (zone: Zone): { belts: Disk[]; row: Row[] } => {
    const star = zone.centre;
    const lit = reachOf(star.glow);
    const blinding = star.glow >= BLINDING;
    const nearest = blinding ? Math.max(zone.inner, frostOf(star.glow)) : zone.inner;
    const farthest = Math.min(zone.outer, OUTER_EDGE * lit);
    const orbits: number[] = [];
    const rungs: number[] = [];
    const belts: Disk[] = [];
    const row: Row[] = [];
    const beltRungs: number[] = [];
    const closed = zone.outer < Number.POSITIVE_INFINITY;
    if (nearest * (closed ? ZONE_LEAST : 1) >= farthest) {
      return { belts, row };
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
    zone.scattered = scattered;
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
      !scattered || at === top || rung === brown?.orbit || random.next() < SCATTERED_KEPT
        ? [at]
        : [],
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
    const tiedAt = (years: number) =>
      TIED_REACH * Math.cbrt(star.mass / SUN_MASS) * (years / (10 * GIGAYEAR)) ** (1 / 6);
    const tiedWithin = tiedAt(prime);
    const wedgeOf = (apart: number, left: number, right: number, centre = star.mass) =>
      Math.min(WEDGE_MOST, (apart / 2) * Math.cbrt((left + right) / (3 * centre)));
    const lightest = (apart: number, gap: number, reach: number, beside: number) =>
      3 * star.mass * (gap / ((apart / 2) * reach)) ** 3 - beside;
    const loosest = (apart: number, before: Seat, orbit: number, mass: number) =>
      1 - (before.far + wedgeOf(apart, before.mass, mass) * (before.orbit + orbit)) / orbit;
    const seats: Seat[] = [];
    const spreads: { rung: number; spread: number }[] = [];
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
          ([near, reach, beside]) => (near - wedgeOf(apart, mass, beside) * reach) / orbit - 1,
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
        (near - wedgeOf(apart, inner.mass, mass) * (inner.orbit + orbit)) / inner.orbit - 1;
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
        const wedge = wedgeOf(APART, before.mass, mass);
        if (orbit * (1 - wedge) < before.far + wedge * before.orbit) {
          const wider = wedgeOf(roomy, before.mass, mass);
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
        const wedge = wedgeOf(APART, mass, cleared.mass);
        if (orbit + wedge * reach > cleared.near) {
          return null;
        }
        most = Math.min(most, (cleared.near - wedge * reach) / orbit - 1);
        eased = Math.min(
          eased,
          (cleared.near - wedgeOf(roomy, mass, cleared.mass) * reach) / orbit - 1,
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
      const fit = seated(rung, masses[index], rung === brown?.orbit, roomy);
      if (fit === null) {
        continue;
      }
      const { orbit, mass } = fit;
      spread = orbit / rung;
      spreads.push({ rung, spread });
      const heavy = heavyOf(mass);
      const tied = orbit < tiedWithin * heavy;
      const wide = lone
        ? flung
        : mass >= GIANT_LEAST && rung !== brown?.orbit
          ? giantStretch(oval)
          : stirred
            ? STIRRED_STRETCH[0] + (STIRRED_STRETCH[1] - STIRRED_STRETCH[0]) * oval
            : CALM_STRETCH * oval ** 2.5;
      const easedIn = ({ most, eased }: Room, wished: number) =>
        wished <= most ? wished : Math.max(0, Math.min(wished, eased));
      const eased = (wished: number) => easedIn(fit, wished);
      const wished = Math.max(0, Math.min(room, wide));
      const laid = eased(wished * (tied ? TIED_LAID : 1));
      const distance = orbit * (1 - laid ** 2) ** 0.25;
      const site: Site = {
        star,
        distance,
        around: star,
        orbit,
        lent: zone.lent,
        stretch: laid,
        tied,
        detail,
        past: null,
        hard: sentOf(zone.shine, zone.airy),
      };
      const dwarf = rung === brown?.orbit;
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
      const farthest = behind?.far() ?? inner?.far ?? 0;
      const stretch = tied
        ? Math.max(laid, easedIn(roomBeyond(farthest, rung, orbit, mass, dwarf, roomy), wished))
        : laid;
      const lot = leftBy(lotOf(mass, site, random, false));
      const steep = random.next() < 0.1;
      const tilt = steep ? between(random, 0.5, 1.75) : MAX_TILT * random.next();
      const sunk: { by: Sinking | null } = { by: null };
      const still = tiedFrom(orbit, star.mass, mass);
      const shares = still > READ_MOST ? null : sharesOf(lot.gas, lot.damp, lot.metal);
      const bodied = shares === null ? null : { mass, radius: radiusOf(mass, shares), ...shares };
      const flowing = bodied !== null && wrapped(bodied);
      const brakedFrom = (
        from: number,
        { orbit, stretch }: Pick<Drift, "orbit" | "stretch">,
        loss: number | null,
        yields?: (day: number) => number,
      ): Braking | null => {
        if (bodied === null || loss === null || from > READ_MOST) {
          return null;
        }
        const year = yearOf(orbit, star.mass + mass);
        const chance = createRandom(Math.floor(lot.vigor * 0x7fffffff) ^ LOCK_SALT);
        return brakingOf({
          mass: bodied.mass,
          radius: bodied.radius,
          around: star.mass,
          orbit,
          rock: bodied.mass * bodied.rock,
          loss,
          ...(yields === undefined ? {} : { yields }),
          fluid: flowing,
          from,
          stretch,
          turns: tilt > Math.PI / 2 ? 0 : year / (lot.free ?? year),
          draws: Array.from({ length: LOCK_DRAWS }, () => chance.next()),
        });
      };
      const stiff = bodied === null || flowing ? null : yieldOf({ ...bodied, tide: null });
      let braking = brakedFrom(still, { orbit, stretch }, stiff);
      let most = 1;
      let seenAt = Number.NaN;
      let seenBy: Sinking | null = null;
      let seenBraking: Braking | null = null;
      let seenMost = most;
      let seen: Pick<Drift, "orbit" | "stretch"> = { orbit, stretch };
      const driftAt = (time: number): Pick<Drift, "orbit" | "stretch"> => {
        const { by } = sunk;
        if (seenAt !== time || seenBy !== by || seenBraking !== braking || seenMost !== most) {
          const drift = by?.sinker.at(time) ?? braking?.at(time) ?? { orbit, stretch };
          seen = drift.stretch <= most ? drift : { orbit: drift.orbit, stretch: most };
          seenAt = time;
          seenBy = by;
          seenBraking = braking;
          seenMost = most;
        }
        return seen;
      };
      const lockAt = (time: number) =>
        flowing ? fluidLock(driftAt(time).stretch) : (braking?.at(time).lock ?? 1);
      const wideAt = (time: number, drawn: number) =>
        drawn * (zone.centre.mass / zone.shine(time).mass);
      const year = (time: number) =>
        yearOf(wideAt(time, driftAt(time).orbit), zone.shine(time).mass);
      const boundAt = (time: number, drawn: number) => drawn < tiedAt(time) * heavy;
      const heldFrom = (sinker: Sinker | null) => {
        if (sinker === null || zone.sun === null || still <= zone.dawn) {
          return still;
        }
        const { main } = trackFor(zone.sun);
        const reach = NODE_REACH * Math.max(age, prime);
        const until = Math.min(still, reach > main ? NODE_REACH * READ_MOST : main);
        return sinker.first(until, (at) => boundAt(at.time, at.orbit))?.time ?? still;
      };
      const gaseous = wrapped({ mass, ...sharesOf(lot.gas, lot.damp, lot.metal) });
      const leastAt = (time: number): number => {
        const heft = mass * grownShare(course, time);
        const whole = heft === mass || lot.gas === 0;
        const gas = lot.gas * (whole ? 1 : Math.min(1, gasShare(heft) / gasShare(mass)));
        const drift = driftAt(time);
        const frame = framed(
          { ...lot, mass: heft, gas },
          {
            ...site,
            star: { ...star, glow: zone.shine(time).glow, age: time },
            distance: wideAt(time, drift.orbit) * (1 - drift.stretch ** 2) ** 0.25,
            lent: zone.beacons.reduce(
              (sum, { glow, far }) => sum + lightAt(glow(time), far(time)),
              0,
            ),
            course,
          },
        );
        const shares = { iron: frame.iron, rock: frame.rock, ice: frame.ice, gas };
        return frame.fluid || !gaseous
          ? quickestOf({ mass: heft, radius: frame.radius, ...shares })
          : 0;
      };
      const turning = (
        told: Chronicle,
        own: Lot,
        spin: Spin,
        month = (time: number) => dayOf(spin, time),
      ) => {
        const { before } = own;
        const quickest = before === null ? 0 : quickestOf(bareOf(own));
        const dayAt = (time: number): number => {
          const grown = grownShare(course, time);
          if (before === null || grown === 1) {
            return Math.max(dayOf(spin, time), gaseous && own === lot ? leastAt(time) : 0);
          }
          const tight = grown >= BORN_SHARE && before < quickest * grown ** -TIGHT;
          return Math.max(before, tight ? leastAt(time) : 0);
        };
        return spunAs(
          told,
          (time) => trim(spin.held(time) ? month(time) : dayAt(time)),
          breaksOf(spin),
        );
      };
      const bidAt = (lock: number) =>
        (still > READ_MOST ? yearOf(orbit, star.mass + mass) : year(still)) / lock;
      const recordNow = (from: number, spin: Spin | null, month?: (time: number) => number) => {
        const free = recordOf(zone.shine, zone.marks, {
          distance: (time) => {
            const then = driftAt(time);
            return wideAt(time, then.orbit) * (1 - then.stretch ** 2) ** 0.25;
          },
          stretch: (time) => driftAt(time).stretch,
          year,
          month: null,
          spin: null,
          lean: () => tilt,
          lock: null,
          kept: false,
          beacons: zone.beacons,
          swing: null,
        });
        const told = (braking?.slips ?? []).reduce(
          (record, slip) => changedAt(record, slip.from, "slips", {}),
          changedAt(free, from, "held", { lock: lockAt }),
        );
        return spin === null ? told : turning(told, lot, spin, month);
      };
      const kneadsAt = (time: number) =>
        braking === null || flowing
          ? undefined
          : kneadsOf(
              braking,
              braking.from,
              time,
              (when) => {
                const spent = zone.sun !== null && when > trackFor(zone.sun).main;
                const drift = spent && braking !== null ? braking.at(when) : driftAt(when);
                return {
                  orbit: wideAt(when, drift.orbit),
                  around: zone.shine(when).mass,
                  stretch: drift.stretch,
                };
              },
              lot.beyond,
              trim,
            );
      const standing = (): Site => {
        const drift = driftAt(prime);
        return {
          ...site,
          orbit: drift.orbit,
          stretch: drift.stretch,
          distance: drift.orbit * (1 - drift.stretch ** 2) ** 0.25,
          ...(tied ? { pulls: kneadsAt(prime) } : {}),
        };
      };
      const stood = standing();
      const haste = youth.next();
      const airborne = lot.gas >= GAS_BEARING;
      const done = airborne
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
      const course: Course = {
        done,
        airborne,
        dawn: zone.dawn,
        steam: airborne || lot.mass < FLASH_LEAST * EARTH_MASS ? 0 : STEAM_YEARS * YEAR,
        clear: zone.airy,
      };
      const turnedAlone = (own: Lot, bid: number): Spin => {
        const whole = sharesOf(own.gas, own.damp, own.metal);
        const radius = radiusOf(own.mass, whole);
        return aloneOf({
          stages: [{ from: done, mass: own.mass, radius, ice: whole.ice }],
          born: done,
          day: own.free ?? bid,
          bid,
          tide: null,
          turning: turningOf({ mass: own.mass, ...whole }),
          tied: still,
          hold: Number.POSITIVE_INFINITY,
          rest: MOON_REST,
          edge: MOON_HOLD,
        });
      };
      const bid = bidAt(still > READ_MOST ? 1 : lockAt(still));
      const alone = turnedAlone(lot, bid);
      const laidRecord = recordNow(still, alone);
      const planet = shaped(lot, { ...stood, course, record: laidRecord }, 1, 0, null, false);
      const born = bornOf(planet);
      const fluid = wrapped(planet);
      const aging = agingOf(planet, done);
      const pulled = {
        mass: planet.mass,
        radius: planet.radius,
        fluid,
        ...(fluid
          ? {
              width: (time: number) =>
                Math.max(planet.radius, youngRadius(planet.mass, aging(time))),
            }
          : {}),
      };
      const track = zone.sun === null ? null : trackFor(zone.sun);
      const drawnIn = track === null ? null : sinkerOf(track, pulled, orbit, stretch);
      const held = heldFrom(drawnIn);
      const tide = tideFor({ ...planet, day: lot.free ?? planet.day });
      const tided =
        tide === null || lot.free === null
          ? undefined
          : tidedBy(tide, { ...planet, turning: turningOf(planet) }, lot.free);
      const steady = drawnIn === null || track === null || held > track.main;
      const then = steady ? { orbit, stretch } : drawnIn.at(held);
      if (flowing || braking?.from !== held || then.orbit !== orbit || then.stretch !== stretch) {
        braking = flowing ? brakedFrom(held, then, tide, tided) : brakedFrom(held, then, stiff);
      }
      const rounds = braking !== null && !braking.still(READ_MOST);
      const sinking =
        track === null || drawnIn === null
          ? null
          : {
              sinker: rounds
                ? sinkerOf(track, pulled, orbit, stretch, track.dawn, braking)
                : drawnIn,
              orbit,
              stretch,
              own: braking,
            };
      sunk.by = sinking;
      let record = sinking === null && !flowing ? laidRecord : recordNow(held, alone);
      const id = drafts.length;
      const draft: Draft = {
        physics: planet,
        tide,
        parent: zone.around,
        tilt: tied ? null : tilt,
        slant: zone.plane === "equator" ? null : 0,
        plane: typeof zone.plane === "number" ? zone.plane : null,
        lean: null,
        beat: beatOf(planet, star, stood.distance),
        shared: null,
        apart: false,
        sprung: false,
        stream: null,
        gone: false,
        absent: false,
        share: 1,
        held: null,
        upright: 0,
        sprout: null,
        setting: { star, distance: stood.distance, lent: zone.lent, record, past: null },
        aged: null,
        swings: null,
        strew: null,
        sinking,
        fell: null,
        loose: null,
        freed: null,
        aboard: null,
        pitch,
      };
      const turned: {
        held: (age: number) => boolean;
        lead: number;
        torn: (age: number) => Feed[];
      } = { held: () => false, lead: 0, torn: () => [] };
      let here: Posted = { ...stood, course, record };
      let fed = 0;
      const place = row.length;
      if (airborne) {
        draft.strew = (age) => {
          const { mass, radius, glow, heat, disks } = draft.physics;
          if (age >= done) {
            return;
          }
          const stations = drafts
            .filter(
              (kid) => kid.parent === id && kid.shared === null && !kid.gone && !captured.has(kid),
            )
            .map((kid) => ({
              orbit: kid.physics.orbit,
              share: kid.absent ? 0 : kid.share,
              mass: kid.absent ? 0 : kid.physics.mass,
              belt: null,
            }));
          const centre = grounds.get(zone)?.centre.mass ?? star.mass;
          const reach = CRADLE_REACH * hillOf(here.orbit * (1 - here.stretch), mass, centre);
          const cradle = nebulaOf({
            inner: CRADLE_NEAR * radius,
            outer: reach,
            reach,
            centre: mass,
            frost: frostOf(Math.max(glow, glowOf(radius, heat))),
            age: (age * GROWN_MOST) / done,
            airy: GROWN_MOST,
            stations,
          })
            .filter((disk) => disk.gas > 0)
            .map((disk) => ({
              ...disk,
              ice:
                lot.beyond && distance > frostOf(star.glow) * iceReachOf(draft.physics)
                  ? disk.ice
                  : Math.min(disk.ice, ICE_WARM),
              height: Math.min(disk.height, CRADLE_HIGH),
              flare: 0,
            }));
          draft.physics = { ...draft.physics, disks: [...disks, ...cradle] };
        };
      }
      const mine = {
        draft,
        orbit,
        now: orbit,
        mass: born.mass,
        dwarf: rung === brown?.orbit,
        whole: done,
        rocky: !airborne,
      };
      row.push(mine);
      draft.aged = (age) => {
        const ground = grounds.get(zone);
        const drift = sinking?.sinker.at(age) ?? { ...driftAt(age), fell: null };
        const now = drift.orbit;
        mine.now = now;
        if (drift.fell !== null) {
          draft.gone = true;
          draft.fell = drift.fell;
          return;
        }
        const leg = legAt(record, age);
        const bound = leg.lock !== null;
        const round = leg.stretch(age);
        const reach = now * (ground?.widened ?? 1);
        if (
          ground === undefined ||
          (sinking === null && now * (1 - round) < ground.swallowed) ||
          reach < ground.inner ||
          reach > ground.outer
        ) {
          draft.gone = true;
          return;
        }
        const part = Math.min(1, age / done);
        const share = airborne ? part ** 3 : part;
        const clear = ground.young ? STAR_CLEARANCE * ground.centre.radius : 0;
        if (share < BORN_SHARE || now * (1 - round) < clear) {
          draft.absent = true;
          return;
        }
        fed = part < 1 && airborne ? (3 * part ** 2 * lot.mass) / done : 0;
        const centre = ground.centre.mass;
        const shifted = (seat: Row) => Math.abs(seat.now / seat.orbit - 1) > DRIFT_LEAST;
        for (
          let at = place - 1;
          at >= 0 && (centre !== star.mass || shifted(mine) || shifted(row[at]));
          at--
        ) {
          const inner = row[at];
          if (inner.draft.gone || inner.draft.absent) {
            continue;
          }
          const far = inner.now * (1 + inner.draft.physics.stretch);
          const wedge = wedgeOf(APART, inner.mass, mine.mass, centre);
          const held = HOLD_ROOM * holdOf(mine.mass / (centre + mine.mass), round) * now;
          if (mine.dwarf ? far <= held : now * (1 - round) >= far + wedge * (inner.now + now)) {
            break;
          }
          if (inner.mass >= mine.mass) {
            draft.gone = true;
            return;
          }
          inner.draft.gone = true;
        }
        const spread = (1 - round ** 2) ** 0.25;
        const reached = now * spread * ground.widened;
        const same =
          ground.widened === 1 && ground.centre.glow === star.glow && ground.lent === zone.lent;
        const { peak, young } = ground;
        const nearest = Math.min(distance, now * spread);
        const past = same ? null : { star, distance: nearest, peak, lent: zone.lent, young };
        const setting = {
          star: ground.centre,
          distance: reached,
          lent: ground.lent,
          record,
          past,
          course,
        };
        here = {
          ...setting,
          around: ground.centre,
          orbit: reach,
          stretch: round,
          tied: bound,
          detail,
          ...(bound ? { pulls: kneadsAt(age) } : {}),
        };
        draft.physics = worn(shaped(lot, here, share, fed), lot, share, age, turned.torn(age));
        draft.tide = tided?.(draft.physics.day) ?? tide;
        draft.held = !bound && turned.held(age) ? turned.lead : null;
        const stirred = smooth(zone.airy, GROWN_MOST, age);
        draft.share = share;
        draft.tilt = bound ? null : tilt;
        draft.upright = airborne ? 1 - stirred : 0;
        draft.beat = beatOf(draft.physics, ground.centre, reached);
        draft.setting = setting;
      };
      draft.swings = (age, now, spells) => {
        const { setting } = draft;
        if (setting === null) {
          return;
        }
        const calm = setting.record;
        const since = (time: number, unit: number) => Math.max(0, time - zone.airy) / unit;
        const around = (time: number, unit: number): [from: number, to: number] => [
          since(time / SWEEP_WIDE, unit),
          since(time * SWEEP_WIDE, unit),
        ];
        const distance = (time: number) => distanceAt(calm, time);
        const stretch = (time: number) => legAt(calm, time).stretch(time);
        let swung = calm;
        let most = 0;
        for (const [at, { from, swept, unit }] of spells.entries()) {
          if (swept === null) {
            swung = changedAt(swung, from, "swings", { distance, stretch, swing: null });
            continue;
          }
          const until = spells[at + 1]?.from ?? age;
          const ovalAt = (time: number) => Math.sqrt(1 - swept.mean(...around(time, unit)) ** -2);
          swung = changedAt(swung, from, "swings", {
            distance: (time) => distance(time) / Math.sqrt(gainOf(stretch(time), ovalAt(time))),
            stretch: ovalAt,
            swing: {
              oval: (time) => swept.oval(since(time, unit)),
              ends: (time) => swept.ends(...around(time, unit)),
            },
          });
          most = Math.max(most, swept.ends(since(from, unit), since(until, unit)).most);
        }
        const near = mine.now * (1 - most ** 2) ** 0.25;
        const { past } = here;
        here = {
          ...here,
          stretch: now,
          distance: here.orbit * (1 - now ** 2) ** 0.25,
          record: swung,
          past: {
            star,
            distance: Math.min(past?.distance ?? here.distance, near),
            peak: past?.peak ?? here.star.glow,
            lent: past?.lent ?? here.lent,
            young: past?.young ?? false,
          },
        };
        draft.physics = worn(
          shaped(lot, here, draft.share, fed),
          lot,
          draft.share,
          age,
          turned.torn(age),
        );
        draft.beat = beatOf(draft.physics, here.star, here.distance);
        draft.setting = {
          ...setting,
          distance: here.distance,
          record: swung,
          past: here.past,
        };
      };
      drafts.push(draft);
      const lying = !tied && tilt > STEEP_TILT && tilt < Math.PI - STEEP_TILT;
      const spin = lot.free ?? planet.day;
      const [birth] = stagesOf(planet, done, prime, false);
      const natal =
        birth.mass === planet.mass && stretch === laid
          ? { ...planet, day: spin }
          : {
              ...planet,
              mass: birth.mass,
              radius: birth.radius,
              ice: birth.ice,
              orbit,
              stretch: laid,
              day: spin,
            };
      const moons = moonsOf(
        natal,
        star,
        star,
        distance,
        zone.lent,
        record,
        0,
        lying,
        prime,
        { random, turns, rare },
        course,
        detail,
        lot,
      );
      const hold = hillOf(orbit * (1 - stretch), birth.mass, star.mass);
      const fits = ({ shared, site, physics }: Kin) => {
        if (!remains(physics)) {
          return false;
        }
        const { orbit: far, stretch: oval } = shared?.lead.site ?? site;
        const room = MOON_REST * hillOf(orbit * (1 - stretch), birth.mass, star.mass);
        return stretch === laid || far * (1 + oval) <= room;
      };
      const reach = MOON_REST * hold;
      const turner = {
        mass: birth.mass,
        radius: birth.radius,
        day: spin,
        ice: birth.ice,
        tide,
        turning: turningOf(planet),
      };
      const stages = stagesOf(planet, done, prime, moons.length > 0 || lot.rim.length > 0);
      const bearer: Bearer = {
        stages:
          tided === undefined
            ? stages
            : tidedStages(stages, alone, Math.min(still, READ_MOST), tided),
        born: done,
        day: spin,
        bid,
        tide,
        turning: turner.turning,
        tied: still,
        hold,
        rest: MOON_REST,
        edge: MOON_HOLD,
        bulge: bulgingOf(natal),
      };
      const swayOf = (moons: Kin[]) =>
        swayed(bearer, moons.filter(fits), true, lying, since, done, alone);
      const large = moons
        .filter(
          (moon) =>
            moon.shared === null &&
            moon.tip === null &&
            moon.site.orbit >= MOON_LARGE * planet.radius,
        )
        .sort((left, right) => left.site.orbit - right.site.orbit);
      const [innermost] = large;
      const shed =
        airborne &&
        innermost !== undefined &&
        lot.shed > 0 &&
        !walledOf(planet, lot, { ...site, course, record }, done, innermost.physics)
          ? lot.shed * planet.mass
          : 0;
      const fedBy =
        (by: Sway) =>
        (age: number): Feed[] => [
          ...(shed > 0 && done <= age ? [{ at: done, mass: shed, wreck: "gas" as const }] : []),
          ...by.torn(age),
        ];
      const heaviestOf = (fed: Feed[]) =>
        fed.reduce<Feed | null>(
          (most, feed) => (most === null || feed.mass > most.mass ? feed : most),
          null,
        );
      const [rim] = lot.rim;
      const turn = rim === undefined ? 0 : yearOf(rim.outer, planet.mass);
      const kept = moons.filter((moon) => !moon.stray);
      const since = lot.breaks[0] ?? 0;
      const bare = swayOf(kept);
      const source = heaviestOf(
        fedBy(bare)(Number.POSITIVE_INFINITY).filter((feed) => feed.at < still),
      );
      const chained =
        rim !== undefined &&
        source !== null &&
        chains({ ...turner, day: dayOf(bare.spin, source.at) }, source, {
          edge: RIM_CLEAR * rim.outer,
          turn,
          wear: lot.wear,
        });
      const sway = chained || kept.length === moons.length ? bare : swayOf(moons);
      if (sway.lead !== null) {
        const { lead, month } = sway;
        record = recordNow(held, sway.spin, (time) => month(lead, time));
        here = { ...here, record };
        draft.setting = draft.setting && { ...draft.setting, record };
      }
      const shimmer = glimmering({ ...natal, heat: draft.physics.heat }, done, record);
      for (const moon of moons) {
        const replaced = (chained && moon.stray) || !fits(moon);
        adopt(moon, id, sway, shimmer, record, replaced);
        const at = adopted.get(moon);
        if (sinking !== null && at !== undefined && !replaced) {
          const led = moon.shared?.lead ?? moon;
          const course = (time: number) => sway.at(time).get(led);
          const riding = drafts[at].setting?.record ?? moon.site.record;
          loosen(drafts[at], moon, id, zone, sinking, course, sway.freed(led), riding);
        }
      }
      const feeds = fedBy(sway);
      turned.torn = feeds;
      const heaviest = heaviestOf(feeds(Number.POSITIVE_INFINITY))?.mass ?? 0;
      const gathers =
        rim !== undefined && heaviest > 0 && spreadOf(heaviest, planet.mass, turn) < lot.wear;
      if (rim !== undefined && gathers) {
        const dense = densityOf(birth.mass, birth.radius);
        const edge = RIM_CLEAR * rim.outer;
        const glowing = glowOf(planet.radius, planet.heat);
        const perchedOn = (
          hosting: Chronicle,
          born: number,
          mass: number,
          glow: (time: number) => number,
          far: (time: number) => number,
        ) => {
          const then = (time: number) => Math.max(time, born);
          return ridden(hosting, {
            month: (time) =>
              yearOf(far(then(time)), bearer.stages[stageAt(bearer, then(time))].mass + mass),
            flat: () => false,
            beacon: {
              glow: (time) => glow(then(time)),
              far: (time) => far(then(time)),
              slant: null,
            },
          });
        };
        const steadily = (hosting: Chronicle, mass = 0, far = edge) =>
          perchedOn(
            hosting,
            0,
            mass,
            () => glowing,
            () => far,
          );
        const bared = stillOf(site, yearOf(orbit, star.mass), null, zone.beacons);
        const perch: Posted = {
          star,
          distance,
          around: planet,
          orbit: edge,
          lent: zone.lent + lightAt(glowing, edge),
          stretch: 0,
          tied: false,
          detail,
          past: null,
          record: steadily(bared),
          hard: sentOf(zone.shine, zone.airy),
        };
        const seedling = lotOf(GATHERED * heaviest, perch, sprout, true);
        const whole = shaped(seedling, perch);
        const grains = new Map<number, number>();
        const grainOf = (mass: number) => {
          const known = grains.get(mass) ?? densityOf(mass, radiusOf(mass, whole));
          grains.set(mass, known);
          return known;
        };
        const band = {
          edge,
          torn: (mass: number) => tornAt(birth.radius, dense, grainOf(mass)),
          far: reach,
          turn,
          wear: lot.wear,
        };
        const chasing = moons.filter((moon) => moon.apart);
        const crowdAt = (time: number): Pick<Physics, "mass" | "orbit" | "stretch">[] => {
          const fates = sway.at(time);
          const standing = sway.riders.flatMap((moon) => {
            const fate = fates.get(moon);
            return fate === undefined || fate.fell || fate.lost || time < sway.born
              ? []
              : [{ mass: moon.physics.mass, orbit: fate.orbit, stretch: moon.physics.stretch }];
          });
          return time < sway.since
            ? standing
            : [...standing, ...chasing.map((moon) => moon.physics)];
        };
        const sprigOf = (physics: Physics, stream: Random | null): Draft => ({
          physics,
          tide: tideFor(physics),
          parent: id,
          tilt: null,
          slant: null,
          plane: null,
          lean: null,
          beat: draft.beat,
          shared: null,
          apart: true,
          sprung: true,
          stream,
          gone: false,
          absent: true,
          share: 1,
          held: null,
          upright: 0,
          sprout: null,
          setting: { star, distance, lent: perch.lent, record: perch.record, past: null },
          aged: null,
          swings: null,
          strew: null,
          sinking: null,
          fell: null,
          loose: null,
          freed: null,
          aboard: null,
          pitch: null,
        });
        const loosed = (sprig: Draft, spotAt: (time: number) => number | null) => {
          const sun = zone.sun;
          if (sinking === null || sun === null) {
            return;
          }
          sprig.loose = (age) => {
            const { fell } = drafts[id];
            if (sprig.gone || (fell === null && !drifted(sinking.sinker.at(age), sinking))) {
              return;
            }
            const reach = spotAt(Math.min(age, fell ?? age)) ?? 0;
            const plunges = plunging(trackFor(sun).born, sprig.physics, () => reach, reach);
            const dive = reach > 0 ? sinking.sinker.first(age, plunges) : null;
            if (dive !== null && (fell === null || dive.time < fell) && sprig.aboard?.(dive.time)) {
              sprig.gone = true;
              sprig.fell = dive.time;
            }
          };
        };
        if (chained && source !== null) {
          const chain = createRandom(Math.floor(lot.vigor * 0x7fffffff) ^ CHAIN_SALT);
          const links = chainOf(turner, source, band, rim.outer, still, chain, (time) =>
            dayOf(sway.spin, time),
          );
          const levelOf = (link: Link, time: number) =>
            laplaceOf(
              kept.reduce(
                (girth, { physics }) =>
                  physics.orbit < link.orbit
                    ? girth + (0.5 * physics.mass * physics.orbit ** 2) / natal.mass
                    : girth,
                sway.bulge(time),
              ),
              planet.orbit,
              planet.stretch,
              natal.mass,
              star.mass,
            );
          const steady = (orbit: number, level: number) =>
            !lying || orbit < STEEP_BAND[0] * level || orbit > STEEP_BAND[1] * level;
          const lieOf = (orbit: number, level: number) =>
            orbit > level
              ? { slant: null, plane: id, lean: 0 }
              : { slant: null, plane: null, lean: null };
          const apartOf = (one: number, other: number) =>
            (CHAIN_APART * Math.cbrt((one + other) / (3 * natal.mass))) / 2;
          const fits = (
            link: Link,
            orbit: number,
            others: Pick<Physics, "mass" | "orbit" | "stretch">[],
          ) =>
            orbit >= edge &&
            others.every((other) => {
              const wedge = apartOf(link.mass, other.mass);
              const below = (other.orbit * (1 - other.stretch - wedge)) / (1 + wedge);
              const beyond = (other.orbit * (1 + other.stretch + wedge)) / (1 - wedge);
              return other.mass >= link.mass ? orbit <= below : orbit <= below || orbit >= beyond;
            });
          const gathered: Path[] = [];
          const shares = sharesOf(0, rim.ice, seedling.metal);
          const made = links.map((link, at) => {
            const level = levelOf(link, link.born);
            const inside = lying && link.orbit < level;
            const stuff = {
              ...whole,
              ...shares,
              mass: link.mass,
              radius: radiusOf(link.mass, shares),
            };
            const rider: Rider = {
              mass: link.mass,
              orbit: link.orbit,
              born: link.born,
              stretch: 0,
              grain: grainOf(link.mass),
              far: inside ? STEEP_BAND[0] * level : Number.POSITIVE_INFINITY,
              led: false,
              seed: Math.floor(lot.vigor * 0x7fffffff) ^ Math.imul(at + 1, 0x9e3779b1),
              regular: true,
              damping: dampingOf(stuff, groundOf(steadily(record))),
            };
            const before = gathered.flatMap((path) => {
              const fate = fateOf(bearer, path, link.born);
              return fate.fell || fate.lost
                ? []
                : [{ mass: path.rider.mass, orbit: fate.orbit, stretch: 0 }];
            });
            const crowd = [...crowdAt(link.born), ...before];
            if (!steady(link.orbit, level) || !fits(link, link.orbit, crowd)) {
              return null;
            }
            const path = pathOf(bearer, rider, sway.spin);
            gathered.push(path);
            return path;
          });
          const train = trainOf(
            bearer,
            gathered.map((path) => path.rider),
            sway.paths,
            sway.spin,
          );
          trains.push(train);
          sway.crowd.push(...train.paths);
          const trails = made.map((path) =>
            path === null ? null : train.paths[gathered.indexOf(path)],
          );
          const spotOf = (at: number, time: number): number | null => {
            const path = trails[at];
            if (path === null || path.rider.born > time) {
              return null;
            }
            const fate = fateOf(bearer, path, time);
            return fate.fell || fate.lost ? null : fate.orbit;
          };
          const orbitOf = (at: number, time: number) => {
            const path = trails[at];
            return path === null ? links[at].orbit : fateOf(bearer, path, time).orbit;
          };
          turned.torn = (age) => [
            ...feeds(age),
            ...trails.flatMap((path) => {
              const fate = path === null ? null : fateOf(bearer, path, age);
              return path !== null && fate?.fell
                ? [{ at: fate.fall, mass: path.rider.mass, wreck: "return" as const }]
                : [];
            }),
          ];
          if (links.length === 0) {
            drafts.push(sprigOf(whole, null));
          }
          for (const [at, link] of links.entries()) {
            const vigor = chain.next();
            const matter: Lot = {
              ...seedling,
              mass: link.mass,
              damp: rim.ice,
              vigor,
              origin: lifeSeedOf(vigor),
            };
            const fresh = course === undefined ? undefined : bornAt(course, link.born);
            const told = (hosting: Chronicle) =>
              perchedOn(hosting, link.born, link.mass, shimmer(hosting), (time) =>
                orbitOf(at, time),
              );
            const settingOf = (stand: Setting, around: Physics, orbit: number): Setting => {
              const lent = stand.lent + lightAt(glowOf(around.radius, around.heat), orbit);
              const past = stand.past === null ? null : { ...stand.past, lent };
              return { ...stand, lent, record: told(stand.record), past, course: fresh };
            };
            const trail = trails[at];
            const pullAt = (time: number) => {
              const spot = spotOf(at, time);
              if (spot === null) {
                return null;
              }
              const { mass } = bearer.stages[stageAt(bearer, time)];
              return {
                orbit: spot,
                around: mass,
                heat: trail?.heat(time) ?? 0,
                rest: trail?.rest(time) ?? 0,
                ...(trail === null ? {} : { most: spaceOf(bearer, trail, sway.crowd, time) }),
              };
            };
            const marks = [
              ...bearer.stages.map(({ from }) => from),
              ...train.locks.flatMap(({ from, to }) => [from, to]),
              ...(trail === null ? [] : [trail.end]),
            ];
            const pullsAt =
              matter.free === null && trail !== null
                ? recalled(
                    (age: number) => pullsOf(link.born, age, marks, pullAt, trim),
                    () => sway.crowd.length,
                  )
                : undefined;
            const laid = (
              setting: Setting,
              around: Physics,
              orbit: number,
              age: number,
            ): Physics => ({
              ...shaped(matter, {
                ...setting,
                around,
                orbit,
                stretch: 0,
                tied: false,
                detail,
                pulls: pullsAt?.(age),
              }),
              disks: [],
            });
            const opening = spotOf(at, prime);
            const start = settingOf(
              { star, distance, lent: zone.lent, record, past: null },
              planet,
              opening ?? link.orbit,
            );
            const member = sprigOf(
              laid(start, planet, opening ?? link.orbit, prime),
              at === 0 ? null : chain,
            );
            member.absent = opening === null;
            member.berth = link.orbit;
            member.sprout = opening === null ? null : { ...link, orbit: opening, turn: 1 };
            member.setting = start;
            Object.assign(member, lieOf(opening ?? link.orbit, levelOf(link, prime)));
            member.aboard = (time) => spotOf(at, time) !== null;
            member.trace = (time) => spotOf(at, time);
            const rider = trails[at]?.rider;
            if (rider !== undefined) {
              member.rider = rider;
            }
            if (pullsAt !== undefined) {
              member.pulls = pullsAt;
            }
            loosed(member, (time) => spotOf(at, time));
            member.aged = (age) => {
              const host = drafts[id];
              const stand = host.setting;
              const spot = spotOf(at, age);
              const early = smooth(MOON_FROM, 1, host.share) < 1;
              const deep = spot !== null && spot < MOON_CLEAR * host.physics.radius;
              if (stand === null || early || spot === null || deep) {
                member.absent = true;
                return;
              }
              const setting = settingOf(stand, host.physics, spot);
              member.physics = laid(setting, host.physics, spot, age);
              member.sprout = { ...link, orbit: spot, turn: 1 };
              Object.assign(member, lieOf(spot, levelOf(link, age)));
              member.beat = host.beat;
              member.setting = setting;
            };
            drafts.push(member);
          }
        } else {
          const gathering = { edge, grain: grainOf, turn, wear: lot.wear };
          let last: { age: number; feeds: Feed[]; moon: Sprung | null } | null = null;
          const cycles = (age: number) => {
            if (last?.age !== age) {
              const turns = feeds(age).map((first) =>
                cycleOf(bearer, first, gathering, age, sway.spin),
              );
              const moon = turns.reduce<Sprung | null>(
                (most, each) =>
                  each.moon !== null && (most === null || each.moon.mass > most.mass)
                    ? each.moon
                    : most,
                null,
              );
              last = { age, feeds: turns.flatMap((each) => each.feeds), moon };
            }
            return last;
          };
          turned.torn = (age) => cycles(age).feeds;
          const grown = (moon: Sprung, at: Site) => ({
            ...shaped(seedling, { ...at, orbit: moon.orbit }, moon.mass / seedling.mass),
            disks: [],
          });
          const parked = (moon: Sprung | null, time: number): Sprung | null => {
            if (moon === null) {
              return null;
            }
            let orbit = moon.orbit;
            for (const other of crowdAt(time)) {
              const wedge =
                (RIM_CLEAR * MOONS_APART * Math.cbrt((moon.mass + other.mass) / (3 * natal.mass))) /
                2;
              const inner = other.orbit * (1 - other.stretch);
              const least = (other.orbit * (1 + other.stretch + wedge)) / (1 - wedge);
              if (other.orbit > edge) {
                orbit = Math.min(orbit, (inner - wedge * other.orbit) / (1 + wedge));
              } else if (orbit < least) {
                return null;
              }
            }
            return orbit < edge ? null : { ...moon, orbit };
          };
          const ringed = (time: number) => parked(cycles(time).moon, time);
          const first = ringed(prime);
          const told = first === null ? perch.record : steadily(bared, first.mass, first.orbit);
          const sprig = sprigOf(
            first === null
              ? whole
              : grown(first, {
                  ...perch,
                  lent: zone.lent + lightAt(glowing, first.orbit),
                  record: told,
                }),
            null,
          );
          sprig.setting = sprig.setting && { ...sprig.setting, record: told };
          sprig.absent = first === null;
          sprig.berth = edge;
          sprig.sprout = first;
          sprig.aboard = (time) => ringed(time) !== null;
          sprig.trace = (time) => ringed(time)?.orbit ?? null;
          loosed(sprig, (time) => ringed(time)?.orbit ?? null);
          sprig.aged = (age) => {
            const host = drafts[id];
            const stand = host.setting;
            const moon = ringed(age);
            const early = smooth(MOON_FROM, 1, host.share) < 1;
            const deep = moon !== null && moon.orbit < MOON_CLEAR * host.physics.radius;
            if (stand === null || early || moon === null || deep) {
              sprig.absent = true;
              return;
            }
            const warmth = lightAt(glowOf(host.physics.radius, host.physics.heat), moon.orbit);
            const past = stand.past === null ? null : { ...stand.past, lent: perch.lent };
            const glow = shimmer(stand.record);
            const told = perchedOn(stand.record, moon.born, moon.mass, glow, () => moon.orbit);
            const course =
              stand.course === undefined ? {} : { course: bornAt(stand.course, moon.born) };
            const setting = {
              ...stand,
              ...course,
              lent: stand.lent + warmth,
              record: told,
              past,
            };
            sprig.physics = grown(moon, { ...perch, ...setting, around: host.physics });
            sprig.sprout = moon;
            sprig.beat = host.beat;
            sprig.setting = setting;
          };
          drafts.push(sprig);
        }
      }
      const { lead } = sway;
      draft.physics = worn(draft.physics, lot, 1, prime, turned.torn(prime));
      draft.tide = tided?.(draft.physics.day) ?? tide;
      if (lead !== null) {
        turned.held = (age) => sway.at(age).get(lead)?.held === true;
        turned.lead = adopted.get(lead) ?? 0;
        draft.held = !tied && turned.held(prime) ? turned.lead : null;
      }
      const retinue = moons.reduce((sum, moon) => sum + weightOfKin(moon), born.mass);
      mine.mass = retinue;
      seats.push({ orbit, far: orbit * (1 + laid), mass: retinue });
      const circling = yearOf(orbit, star.mass + planet.mass);
      if (trojans && mass >= TROJAN_HOST && circling >= TROJAN_SLOW) {
        trojans = false;
        const light = planet.mass * decades(rare, TROJAN_MASS[0], TROJAN_MASS[1]);
        const twin = lotOf(Math.max(TROJAN_LEAST, light), site, rare, false);
        const slowed = turnedAlone(twin, flowing ? bidAt(1) : bid);
        const faced = (site: Posted): Posted => ({
          ...site,
          record: turning(flowing ? facingOf(site.record) : site.record, twin, slowed),
        });
        const own = faced({ ...stood, course, record });
        const made = worn(shaped(twin, own), twin, 1, prime, []);
        const other = {
          ...made,
          year: planet.year,
          day: tied ? planet.year / (made.lock ?? 1) : made.day,
        };
        const part = (planet.mass + other.mass) / star.mass;
        const side = rare.next() < 0.5 ? 1 : -1;
        const sway = between(rare, TROJAN_SWAY[0], TROJAN_SWAY[1]);
        const sharer: Draft = {
          ...draft,
          physics: other,
          tide: tideFor(other),
          tilt: MAX_TILT * rare.next(),
          beat: beatOf(other, star, distance),
          shared: { ...trojan(side, sway, part, planet.year), with: id },
          apart: true,
          sinking: null,
          fell: null,
          setting: draft.setting === null ? null : { ...draft.setting, record: own.record },
        };
        sharer.aged = (age) => {
          sharer.absent = age < GROWN_MOST;
          const own = faced(here);
          const fresh = worn(shaped(twin, own), twin, 1, age, []);
          const { year } = draft.physics;
          const day = here.tied ? year / (fresh.lock ?? 1) : fresh.day;
          sharer.physics = { ...fresh, year, day };
          const part = (draft.physics.mass + fresh.mass) / here.around.mass;
          sharer.shared = { ...trojan(side, sway, part, year), with: id };
          sharer.tide = tideFor(sharer.physics);
          sharer.beat = beatOf(sharer.physics, here.star, here.distance);
          sharer.setting = draft.setting === null ? null : { ...draft.setting, record: own.record };
        };
        drafts.push(sharer);
        mine.mass = retinue + other.mass;
        seats.push({ orbit, far: orbit * (1 + laid), mass: retinue + other.mass });
      }
      behind = {
        far: () => orbit * (1 + Math.min(stretch, most)),
        roomy,
        ease: (room) => {
          if (tied && stretch > room.most) {
            most = Math.max(laid, Math.min(stretch, room.eased));
          }
        },
      };
    }
    for (const { draft, orbit, mass } of row) {
      if (mass > 0 && mass < clearingOf(orbit, star.mass) && orbit * BELT_REACH <= zone.outer) {
        belts.push(beltOf(orbit, star, dwarfs));
        beltRungs.push(orbit);
        belted.add(draft);
      }
    }
    const stirred = stirredHeight(
      Math.max(0, ...row.map(({ draft }) => draft.physics.mass)),
      zone.centre.mass,
    );
    const stayed = belts.flatMap((belt, at) => {
      const wider = spreads.findLast((moved) => moved.rung < beltRungs[at])?.spread ?? 1;
      return belt.outer * wider > zone.outer
        ? []
        : [
            diskOf(belt.inner * wider, belt.outer * wider, belt.ice, {
              mass: belt.mass,
              stirred,
              wear: wearOf(Math.sqrt(belt.inner * belt.outer) * wider, zone.centre.mass, prime),
            }),
          ];
    });
    return { belts: stayed, row };
  };

  const emit = (
    star: Star,
    parent: number | null,
    hold: number,
    lent: number,
    lamps: Beacon[],
    bound: number,
  ): number => {
    const id = drafts.length;
    const { tilt, slant } = star;
    const physics = { ...star.physics, light: lent };
    const alone = {
      plane: null,
      lean: null,
      beat: null,
      shared: null,
      apart: false,
      sprung: false,
      stream: null,
    };
    const there = { gone: false, absent: false, share: 1, held: null, upright: 0, sprout: null };
    const stood = { setting: null };
    const made = {
      aged: null,
      swings: null,
      strew: null,
      sinking: null,
      fell: null,
      loose: null,
      freed: null,
      aboard: null,
      pitch: null,
    };
    drafts.push({
      physics,
      tide: null,
      parent,
      tilt,
      slant,
      ...alone,
      ...there,
      ...stood,
      ...made,
    });
    const post: Post = { id, zones: [], belts: [], rows: [] };
    posts.set(star, post);
    const beyond = (from: number) =>
      star.kin.slice(from).reduce((sum, far) => sum + lightAt(far.glow, wideOf(far.physics)), lent);
    const within = [star, ...star.kin].map((_, level) => [
      star,
      ...star.kin.slice(0, level).flatMap(starsOf),
    ]);
    const centres = within.map((stars) => shineOf(stars, litOf));
    const fars = star.kin.map((far, level) => {
      const shine = shineOf(starsOf(far), litBy);
      const reach = apartOf(star, level, centres[level], shine);
      return { glow: (time: number) => shine(time).glow, far: reach };
    });
    const slantOf = (from: number, to: number) =>
      leaned(...star.kin.slice(from, to).map((far) => far.slant));
    const beaconsFrom = (from: number): Beacon[] => {
      const tip = from === 0 && parent !== null ? (tilt ?? 0) : 0;
      return [
        ...lamps.map((lamp) => ({
          ...lamp,
          slant: leaned(lamp.slant ?? 0, slantOf(0, from), tip),
        })),
        ...fars
          .slice(from)
          .map((far, at) => ({ ...far, slant: leaned(slantOf(from, from + at + 1), tip) })),
      ];
    };
    let inside: number | null = null;
    for (const [level, span] of spans(star, hold).entries()) {
      const plane =
        span.before === null || inside === null ? (parent === null ? "system" : "equator") : inside;
      const zone: Zone = {
        scattered: false,
        centre: span.centre,
        around: id,
        inner: span.inner,
        floor: span.before === null ? 0.7 * span.inner : span.inner,
        outer: span.outer,
        lent: beyond(level),
        beacons: beaconsFrom(level),
        dawn: Math.max(
          0,
          ...within[level]
            .filter((one) => one.physics.mass >= STAR_LEAST)
            .map((one) => starDawn(one.physics.mass)),
        ),
        plane,
        last: parent === null && span.next === null,
        sun: span.before === null && star.physics.mass >= STAR_LEAST ? star : null,
        airy: Math.min(bound, gasFor(span.centre.mass), quickOf(span.before), quickOf(span.next)),
        shine: centres[level],
        marks: [
          ...marksOf(within[level]),
          ...lateMarks(within[level]),
          ...jumpsOf(starsOf(root)).flatMap(eventful),
        ],
      };
      const { belts, row } = lay(zone);
      post.zones.push(zone);
      post.belts.push(belts);
      post.rows.push(row);
      if (span.next !== null) {
        const share = span.next.weight / (span.centre.mass + span.next.weight);
        const { stretch, orbit } = span.next.physics;
        const room = HOLD_ROOM * holdOf(1 - share, stretch) * orbit;
        const given = lightAt(span.centre.glow, wideOf(span.next.physics)) + beyond(level + 1);
        const centre = {
          glow: (time: number) => zone.shine(time).glow,
          far: fars[level].far,
          slant: 0,
        };
        const giving = [...beaconsFrom(level + 1), centre];
        const lighter =
          span.next.weight < span.centre.mass && span.next.physics.orbit < PAIR_LIGHTER;
        const cut = lighter ? PAIR_LIGHTER_SHARE * zone.airy : Number.POSITIVE_INFINITY;
        inside = emit(span.next, id, room, given, giving, Math.min(quickOf(span.next), cut));
      }
    }
    const belts = post.belts.flat().sort((left, right) => left.inner - right.inner);
    drafts[id].physics = { ...drafts[id].physics, disks: belts };
    return id;
  };
  emit(root, null, open, 0, [], Number.POSITIVE_INFINITY);
  const gainsOf = (draft: Draft, moment: number): Gain[] =>
    draft.sinking === null || (draft.fell === null && (draft.gone || draft.absent))
      ? []
      : draft.sinking.sinker.given(moment);
  const quicken = (moment: number) => {
    for (const [star, post] of posts) {
      const gains = (post.rows[0] ?? []).flatMap(({ draft }) => gainsOf(draft, moment));
      const draft = drafts[post.id];
      const { physics } = draft;
      const tied = draft.held !== null || physics.lock !== undefined;
      if (gains.length === 0 || tied) {
        continue;
      }
      const born = star.physics.mass;
      const phase = careers.get(star)?.phase(moment) ?? null;
      const day =
        phase === null
          ? starTurn(born, moment, lifeOf(born, moment), star.luck, gains)
          : spunBy(star, phase, moment, gains);
      draft.physics = { ...physics, day };
    }
  };
  const follow = (draft: Draft): void => {
    const host = [draft.parent, draft.shared?.with ?? null].find(
      (id) => id !== null && drafts[id].gone,
    );
    if (draft.gone || host === undefined || host === null) {
      return;
    }
    const fall = drafts[host].fell;
    draft.gone = true;
    draft.fell = fall !== null && draft.aboard?.(fall) === true ? fall : null;
  };

  const lost = new Set<Star>();
  const bound = new Map<Star, Star>();
  const sunk = new Map<number, number>();
  const zoned = (star: Star, now: Now, hold: number, lent: number): void => {
    const post = posts.get(star);
    if (post === undefined) {
      return;
    }
    const beyond = (from: number) =>
      now.kin
        .slice(from)
        .reduce(
          (sum, far) => (far.gone ? sum : sum + lightAt(far.glow, wideOf(far.physics))),
          lent,
        );
    const within = { mass: now.physics.mass, glow: now.physics.glow };
    let before: Now | null = null;
    for (const [level, zone] of post.zones.entries()) {
      const passed = now.kin[level - 1] ?? null;
      if (passed !== null && !passed.gone) {
        within.mass += passed.weight;
        within.glow += passed.glow;
        before = passed;
      }
      const next = now.kin.slice(level).find((far) => !far.gone) ?? null;
      const centre: Physics =
        before === null ? now.physics : { ...now.physics, mass: within.mass, glow: within.glow };
      const widened = zone.centre.mass / within.mass;
      const cleared =
        before === null
          ? 0
          : CLEAR_ROOM *
            clearOf(before.weight / within.mass, before.physics.stretch) *
            before.physics.orbit;
      const outer =
        next === null
          ? hold
          : HOLD_ROOM *
            holdOf(next.weight / (within.mass + next.weight), next.physics.stretch) *
            next.physics.orbit;
      const blown = now.alone || now.kin.slice(0, level).some((far) => !far.gone && far.alone);
      const swallowed = blown ? Number.POSITIVE_INFINITY : SWALLOWED * now.swell;
      grounds.set(zone, {
        centre,
        young: now.young,
        widened,
        swallowed,
        inner: cleared,
        outer: blown ? 0 : outer,
        lent: beyond(level),
        peak: now.peak + within.glow - now.physics.glow,
      });
      const far = now.kin[level] ?? null;
      const left = far === null ? undefined : posts.get(star.kin[level]);
      if (far?.gone && left !== undefined) {
        drafts[left.id].absent = true;
        if (far.fell !== null) {
          drafts[left.id].gone = true;
          drafts[left.id].fell = far.fell.at;
          sunk.set(left.id, far.fell.mass);
        }
      } else if (far !== null && !far.gone) {
        const share = far.weight / (centre.mass + far.weight);
        const room = HOLD_ROOM * holdOf(1 - share, far.physics.stretch) * far.physics.orbit;
        const given = lightAt(centre.glow, wideOf(far.physics)) + beyond(level + 1);
        zoned(star.kin[level], far, room, given);
      }
    }
    const mate = bound.get(star);
    drafts[post.id].physics = { ...now.physics, light: lent, disks: [] };
    drafts[post.id].held = mate === undefined ? null : (posts.get(mate)?.id ?? null);
  };
  const strewn = (post: Post, age: number): Disk[] =>
    post.zones
      .flatMap((zone, level) => {
        const ground = grounds.get(zone);
        if (ground === undefined) {
          return [];
        }
        const { swallowed, widened, outer } = ground;
        const kept = post.rows[level].filter(({ draft }) => !draft.gone);
        const flashes = kept.flatMap(({ draft, orbit, mass, whole, rocky }) => {
          const late = age >= GROWN_MOST || whole > age;
          if (!rocky || late || belted.has(draft) || mass < FLASH_LEAST * EARTH_MASS) {
            return [];
          }
          const reach = orbit * widened;
          const flash = diskOf(
            reach * (1 - FLASH_WIDE),
            reach * (1 + FLASH_WIDE),
            draft.physics.ice,
            {
              mass: FLASH_SHARE * mass,
              stirred: stirredHeight(mass, zone.centre.mass),
              wear: wearOf(reach, zone.centre.mass, age - whole),
            },
          );
          return flash.depth >= FLASH_FAINT && flash.inner >= swallowed && flash.outer <= outer
            ? [flash]
            : [];
        });
        if (age >= GROWN_MOST) {
          const heaviest = Math.max(
            0,
            ...kept.filter(({ draft }) => !draft.absent).map(({ draft }) => draft.physics.mass),
          );
          const stirred = stirredHeight(heaviest, zone.centre.mass);
          return [
            ...post.belts[level]
              .filter((belt) => belt.inner >= swallowed && belt.outer * widened <= outer)
              .map((belt) =>
                diskOf(belt.inner * widened, belt.outer * widened, belt.ice, {
                  mass: belt.mass,
                  stirred,
                  wear: wearOf(Math.sqrt(belt.inner * belt.outer) * widened, zone.centre.mass, age),
                }),
              ),
            ...flashes,
          ];
        }
        const lit = reachOf(zone.centre.glow);
        const bare = zone.outer <= zone.inner;
        const blinding = zone.centre.glow >= BLINDING;
        const stations: Station[] = [
          ...kept
            .filter(({ draft }) => !belted.has(draft))
            .map(({ draft, orbit }) => ({
              orbit,
              share: draft.absent ? 0 : draft.share,
              mass: draft.absent ? 0 : draft.physics.mass,
              belt: null,
            })),
          ...post.belts[level].map((belt) => ({
            orbit: Math.sqrt(belt.inner * belt.outer),
            share: 0,
            mass: 0,
            belt,
          })),
        ];
        const cloud = {
          inner: Math.max(
            zone.inner,
            ground.young ? STAR_CLEARANCE * ground.centre.radius : 0,
            rimOf(ground.centre.glow),
            blinding ? frostOf(zone.centre.glow) : 0,
          ),
          outer: Math.min(zone.outer, DISK_REACH * OUTER_EDGE * lit),
          reach: DISK_REACH * OUTER_EDGE * lit,
          centre: zone.centre.mass,
          frost: frostOf(zone.centre.glow),
          age,
          airy: zone.airy,
          stations,
        };
        return [
          ...(bare ? [] : nebulaOf(cloud))
            .filter((disk) => disk.outer > swallowed && disk.inner * widened < outer)
            .map((disk) => ({
              ...disk,
              inner: Math.max(disk.inner, swallowed) * widened,
              outer: Math.min(disk.outer * widened, outer),
            })),
          ...flashes,
        ];
      })
      .sort((left, right) => left.inner - right.inner);
  for (const moment of [...ends.filter((end) => end < age), age]) {
    for (const draft of drafts) {
      draft.absent = false;
      draft.share = 1;
      draft.held = null;
    }
    bound.clear();
    zoned(root, nowOf(root, moment, lost, bound), open, 0);
    const left = (id: number | null) => id !== null && drafts[id].gone;
    const away = (id: number | null) => id !== null && drafts[id].absent;
    for (const draft of drafts) {
      draft.loose?.(moment);
      if (left(draft.parent) || left(draft.shared?.with ?? null)) {
        follow(draft);
      } else if (away(draft.parent) || away(draft.shared?.with ?? null)) {
        draft.absent = true;
      } else if (!draft.gone && !draft.absent) {
        draft.aged?.(moment);
      }
    }
    for (const draft of drafts) {
      follow(draft);
    }
    quicken(moment);
    for (const post of posts.values()) {
      const draft = drafts[post.id];
      draft.physics = { ...draft.physics, disks: strewn(post, moment) };
    }
    for (const draft of drafts) {
      if (!draft.gone && !draft.absent) {
        draft.strew?.(moment);
      }
    }
  }
  const draws = drafts.map((draft) => {
    const marked = draft.stream ?? (draft.sprung ? sprout : draft.apart ? rare : marks);
    const spun = draft.stream ?? (draft.sprung ? sprout : draft.apart ? rare : turns);
    const own = Math.floor(marked.next() * 0x7fffffff);
    const named = draft.sprung ? "" : name(marked);
    const placed =
      draft.parent === null || draft.shared !== null ? 0 : trim(2 * Math.PI * marked.next());
    const node = 2 * Math.PI * spun.next();
    const apse = 2 * Math.PI * spun.next();
    const swing = 2 * Math.PI * spun.next();
    const beside = draft.shared === null ? null : trim(2 * Math.PI * rare.next());
    return { own, named, placed, node, apse, swing, beside };
  });
  const index = new Map(drafts.map((draft, at) => [draft, at]));
  const starsById = new Map([...posts].map(([star, post]) => [post.id, star]));
  const hostOf = new Map<Star, Star>();
  for (const star of posts.keys()) {
    for (const other of star.kin) {
      hostOf.set(other, star);
    }
  }
  const orbits = new Map<number, Plane>();
  const orbitOf = (at: number): Plane => {
    const known = orbits.get(at);
    if (known !== undefined) {
      return known;
    }
    const draft = drafts[at];
    const star = starsById.get(at);
    const host = star === undefined ? undefined : hostOf.get(star);
    const level = star === undefined || host === undefined ? -1 : host.kin.indexOf(star);
    const inner = host === undefined || level < 1 ? undefined : posts.get(host.kin[level - 1])?.id;
    const reference =
      inner !== undefined
        ? orbitOf(inner)
        : draft.parent !== null && drafts[draft.parent].parent !== null && host !== undefined
          ? orbitOf(draft.parent)
          : null;
    const lean = draft.slant ?? 0;
    const turn = draft.parent === null ? 0 : draws[at].node;
    const plane = reference === null ? { slant: lean, node: turn } : tipped(reference, lean, turn);
    orbits.set(at, plane);
    return plane;
  };
  const kept = (draft: Draft) => !draft.gone && !draft.absent;
  const midplanes = new Map<number, Plane>();
  for (const { id } of posts.values()) {
    const draft = drafts[id];
    midplanes.set(
      id,
      draft.parent === null
        ? { slant: 0, node: 0 }
        : draft.tilt === null
          ? orbitOf(id)
          : tipped(orbitOf(id), draft.tilt, draws[id].swing),
    );
  }
  const minorOf = ({ orbit, stretch }: Physics) => orbit * Math.sqrt(1 - stretch ** 2);
  const pullerOf = (star: Star, at: number) => {
    const draft = drafts[at];
    const first = star.kin[0] === undefined ? undefined : posts.get(star.kin[0])?.id;
    return [
      ...(first === undefined || !kept(drafts[first])
        ? []
        : [
            {
              id: first,
              mass: drafts[first].physics.mass,
              reach: minorOf(drafts[first].physics),
              plane: orbitOf(first),
            },
          ]),
      ...(draft.parent === null
        ? []
        : [
            {
              id: draft.parent,
              mass: drafts[draft.parent].physics.mass,
              reach: minorOf(draft.physics),
              plane: orbitOf(at),
            },
          ]),
    ].sort((left, right) => right.mass / right.reach ** 3 - left.mass / left.reach ** 3)[0];
  };
  const bornPullerOf = (star: Star, at: number) => {
    const first = star.kin[0];
    const companion = first === undefined ? undefined : posts.get(first)?.id;
    const host = hostOf.get(star);
    const parent = drafts[at].parent;
    return [
      ...(first === undefined || companion === undefined
        ? []
        : [
            {
              id: companion,
              mass: first.weight,
              reach: minorOf(first.physics),
              plane: orbitOf(companion),
            },
          ]),
      ...(host === undefined || parent === null
        ? []
        : [
            {
              id: parent,
              mass: host.physics.mass,
              reach: minorOf(star.physics),
              plane: orbitOf(at),
            },
          ]),
    ].sort((left, right) => right.mass / right.reach ** 3 - left.mass / left.reach ** 3)[0];
  };
  const swings = createRandom(world ^ CYCLE_SALT);
  const swingNodes = new Map(
    [...posts.values()]
      .flatMap(({ rows }) => rows[0] ?? [])
      .map(({ draft }): [Draft, number] => [draft, 2 * Math.PI * swings.next()]),
  );
  const cycles = new Map<
    number,
    { j: Vector; e: Vector; by: number; period: number | null; widest: number }
  >();
  const circles = ({ parent, shared }: Draft, host: number): boolean =>
    shared?.with === host ||
    parent === host ||
    (parent !== null && parent > host && circles(drafts[parent], host));
  for (const [star, post] of posts) {
    const zone = post.zones[0];
    const puller = bornPullerOf(star, post.id);
    const since = age - (zone?.airy ?? age);
    if (zone === undefined || puller === undefined || since <= 0) {
      continue;
    }
    const midplane = midplanes.get(post.id) ?? { slant: 0, node: 0 };
    const disk = poleAt(midplane.slant, midplane.node);
    const axis = poleAt(puller.plane.slant, puller.plane.node);
    const level = dot(axis, disk);
    if (level ** 2 >= CYCLE_WINDOW) {
      continue;
    }
    const host = star.physics;
    const row = (post.rows[0] ?? [])
      .map(({ draft }) => draft)
      .filter((planet) => kept(planet) && planet.shared === null && planet.pitch !== null)
      .sort((left, right) => right.physics.orbit - left.physics.orbit);
    const line = normalize(cross(axis, disk));
    const across = cross(disk, line);
    const shedAt = ends.find(
      (end) => end > zone.airy && end < age && zone.shine(end).mass < (1 - 1e-6) * zone.centre.mass,
    );
    const unitOf = (orbit: number) =>
      1 /
      (((2 * Math.PI) / yearOf(orbit, host.mass)) *
        (puller.mass / host.mass) *
        (orbit / puller.reach) ** 3);
    const precessionOf = (orbit: number) =>
      (3 * unitOf(orbit) * (GRAVITY * host.mass) ** 1.5) / (LIGHT_SPEED ** 2 * orbit ** 2.5);
    const startOf = (planet: Draft, stretch: number) => {
      const { apse } = draws[index.get(planet) ?? -1];
      const least = Math.max(stretch, CYCLE_LEAST);
      return {
        j: mixed([disk, Math.sqrt(1 - least ** 2)]),
        e: mixed([line, least * Math.cos(apse)], [across, least * Math.sin(apse)]),
      };
    };
    const rigid = (orbit: number, inside: number, mass: number) =>
      puller.reach / orbit >=
      RIGID_GAP * Math.cbrt(puller.mass / mass) * (inside / orbit) ** (-2 / 3);
    const still = (orbit: number) => level ** 2 >= CYCLE_WINDOW - (4 / 15) * precessionOf(orbit);
    const spellOf = (planet: Draft, from: number, orbit: number, stretch: number): Spell => {
      const unit = unitOf(orbit);
      const span = (NODE_REACH * Math.max(age, prime) - zone.airy) / unit;
      const start = startOf(planet, stretch);
      return { from, swept: sweptOf(start, axis, precessionOf(orbit), span), unit };
    };
    const swaying = new Set<Draft>();
    const bornSpells = new Map<Draft, Spell>();
    const bornRow = (post.rows[0] ?? [])
      .filter(
        ({ draft }) =>
          draft.shared === null &&
          draft.pitch !== null &&
          (draft.fell === null || (shedAt !== undefined && draft.fell >= shedAt)),
      )
      .sort((left, right) => right.orbit - left.orbit);
    for (const [place, { draft, orbit }] of bornRow.entries()) {
      const inside = bornRow[place + 1];
      if (inside !== undefined && rigid(orbit, inside.orbit, inside.draft.physics.mass)) {
        break;
      }
      if (kept(draft) && !still(orbit) && draft.setting !== null) {
        const stretch = legAt(draft.setting.record, zone.airy).stretch(zone.airy);
        bornSpells.set(draft, spellOf(draft, zone.airy, orbit, stretch));
      }
    }
    const spellsOf = (planet: Draft, cycling: boolean): Spell[] => {
      const { orbit, stretch } = planet.physics;
      const born = bornSpells.get(planet);
      const later =
        shedAt === undefined
          ? []
          : cycling
            ? [spellOf(planet, shedAt, orbit, stretch)]
            : born === undefined
              ? []
              : [{ from: shedAt, swept: null, unit: 1 }];
      return [...(born === undefined ? [] : [born]), ...later];
    };
    const sway = (planet: Draft, now: number, spells: Spell[]) => {
      planet.swings?.(age, now, spells);
      const id = index.get(planet) ?? -1;
      for (const draft of drafts) {
        if (kept(draft) && circles(draft, id)) {
          draft.aged?.(age);
        }
      }
    };
    for (const [place, planet] of row.entries()) {
      if (!kept(planet)) {
        continue;
      }
      const inside = row.slice(place + 1).find(kept);
      const { orbit, stretch, mass, radius } = planet.physics;
      if (inside !== undefined && rigid(orbit, inside.physics.orbit, inside.physics.mass)) {
        break;
      }
      if (still(orbit)) {
        continue;
      }
      const id = index.get(planet) ?? -1;
      const unit = unitOf(orbit);
      const spells = spellsOf(planet, true);
      swaying.add(planet);
      const torn = Math.max(
        host.radius,
        tornAt(
          host.radius,
          densityOf(host.mass, host.radius),
          densityOf(mass, radius),
          wrapped(planet.physics),
        ),
      );
      const outside = row.slice(0, place).reverse().find(kept);
      const edge = zone.outer;
      const fall = 1 - torn / orbit;
      const limit = Math.min(
        fall,
        edge / orbit - 1,
        inside === undefined
          ? 1
          : 1 - (inside.physics.orbit * (1 + inside.physics.stretch)) / orbit,
        outside === undefined
          ? 1
          : (outside.physics.orbit * (1 - outside.physics.stretch)) / orbit - 1,
      );
      const start = startOf(planet, stretch);
      const swing = swung(start, axis, precessionOf(orbit), since / unit, limit);
      if (swing.reached !== null) {
        planet.gone = true;
        planet.fell = limit === fall ? zone.airy + swing.reached * unit : null;
        continue;
      }
      const node = swingNodes.get(planet) ?? 0;
      cycles.set(id, {
        j: spunAbout(swing.j, axis, node),
        e: spunAbout(swing.e, axis, node),
        by: puller.id,
        period: swing.period === null ? null : swing.period * unit,
        widest: swing.widest,
      });
      sway(planet, Math.sqrt(dot(swing.e, swing.e)), spells);
    }
    for (const planet of row) {
      const spells = spellsOf(planet, false);
      if (shedAt !== undefined && kept(planet) && spells.length > 0 && !swaying.has(planet)) {
        sway(planet, planet.physics.stretch, spells);
      }
    }
  }
  for (const draft of drafts) {
    follow(draft);
  }
  const spikes = createRandom(world ^ SPIKE_SALT);
  const spiked = spikes.next() < SPIKE_SHARE;
  const spikeAt = between(spikes, SPIKE_FROM[0], SPIKE_FROM[1]) * GIGAYEAR;
  const places = new Map<Draft, { row: Row; zone: Zone; flux: Flux }>();
  for (const post of posts.values()) {
    post.zones.forEach((zone, level) => {
      const rows = post.rows[level];
      const belts = post.belts[level];
      const rubble = rows.reduce(
        (sum, { draft, mass, rocky }) =>
          rocky && !belted.has(draft) && mass >= FLASH_LEAST * EARTH_MASS
            ? sum + FLASH_SHARE * mass
            : sum,
        0,
      );
      const inner = belts.filter((belt) => belt.ice < BELT_ICY);
      const giant = Math.max(0, ...rows.filter(({ dwarf }) => !dwarf).map(({ mass }) => mass));
      const left = {
        rubble,
        inner: inner.reduce((sum, belt) => sum + belt.mass, 0),
        outer:
          belts.reduce((sum, belt) => sum + belt.mass, 0) -
          inner.reduce((sum, belt) => sum + belt.mass, 0),
        giant,
      };
      const calm = fluxOf(left, null);
      const flux =
        spiked && giant >= GIANT_LEAST ? fluxOf(left, spikeOf(calm.tail, spikeAt)) : calm;
      for (const row of rows) {
        places.set(row.draft, { row, zone, flux });
      }
    });
  }
  for (const draft of drafts) {
    const { physics } = draft;
    if (draft.gone || draft.absent || starborn(physics) || wrapped(physics)) {
      continue;
    }
    let body = draft;
    let moon: Draft | null = null;
    let place = places.get(body);
    while (place === undefined) {
      const aside = body.shared?.with ?? body.freed?.from ?? null;
      const next = aside ?? body.parent;
      if (next === null || starborn(drafts[next].physics)) {
        break;
      }
      if (aside === null) {
        moon = body;
      }
      body = drafts[next];
      place = places.get(body);
    }
    if (place === undefined) {
      continue;
    }
    const { mass, radius } = physics.whole ?? {
      mass: physics.mass + physics.lost,
      radius: bornWidth(physics),
    };
    const approach = approachOf(place.zone.centre.mass, place.row.orbit);
    const around =
      moon === null
        ? { approach, crowd: 1 }
        : aroundOf(approach, place.row.mass, moon.berth ?? moon.physics.orbit);
    const steam = mass >= FLASH_LEAST * EARTH_MASS ? STEAM_YEARS * YEAR : 0;
    const target = {
      mass,
      radius,
      icy: physics.vent === undefined,
      ...around,
      from: Math.max(place.row.whole + steam, draft.sprout?.born ?? 0),
    };
    const { vent } = physics;
    const past = vent?.past ?? [];
    const chance = createRandom(Math.floor(physics.vigor * 0x7fffffff) ^ STRIKE_SALT);
    const { impacts, thrown, struck } = struckOf(place.flux, target, past, age, chance);
    const kept = past.map((step, at) => ({
      ...step,
      thrown: trim(thrown[at]),
      struck: trim(struck[at]),
    }));
    const blows = {
      finished: body === draft && steam > 0 ? place.row.whole : null,
      frozen: place.row.whole + steam,
      radius: target.radius,
      speed: impacts.speed,
    };
    const { biota } = physics;
    const hurt =
      biota !== undefined &&
      kept.some((step) => woundOf(step, blows.radius) !== null || fedOf(step, blows.speed));
    draft.physics = {
      ...physics,
      impacts,
      ...(vent === undefined ? {} : { vent: { ...vent, past: kept } }),
      ...(hurt
        ? {
            biota: trimmedLineage(
              lineageOf(
                { origin: lifeSeedOf(physics.vigor) },
                kept,
                kept[kept.length - 1].since,
                blows,
              ),
            ),
          }
        : {}),
    };
  }
  let count = 0;
  const seats = drafts.map((draft) => (draft.gone || draft.absent ? -1 : count++));
  const moved = (id: number | null) => (id === null ? null : seats[id]);
  const present = drafts
    .filter((draft) => !draft.gone && !draft.absent)
    .map((draft) => ({
      ...draft,
      parent: moved(draft.parent),
      held: draft.held === null || seats[draft.held] < 0 ? null : seats[draft.held],
      shared: draft.shared === null ? null : { ...draft.shared, with: seats[draft.shared.with] },
    }));
  paced(present);
  const warm = present.map((live) =>
    live.parent === null
      ? { physics: live.physics, dark: undefined, ease: undefined, stretch: null }
      : warmedOf(
          live.physics,
          trimmed(present[live.parent].physics),
          live.pulls?.(age),
          live.shared !== null,
        ),
  );
  for (const [at, { physics }] of warm.entries()) {
    present[at].physics = physics;
  }
  const tilts = createRandom(world ^ PLANE_SALT);
  const rayleigh = () => Math.sqrt(-2 * Math.log(1 - tilts.next()));
  const bearing = () => 2 * Math.PI * tilts.next();
  const blocks = new Map<Zone, Plane>();
  const leans = new Map<Draft, { turn: number; scatter: number; close: number }>();
  const axes = new Map<Star, { regime: number; size: number; turn: number }>();
  for (const [star, { zones, rows }] of posts) {
    for (const [level, zone] of zones.entries()) {
      blocks.set(zone, { slant: BLOCK_SPREAD * rayleigh(), node: bearing() });
      for (const { draft } of rows[level]) {
        const turn = bearing();
        leans.set(draft, { turn, scatter: rayleigh() * Math.cos(bearing()), close: rayleigh() });
      }
    }
    axes.set(star, { regime: tilts.next(), size: tilts.next(), turn: bearing() });
  }
  const bents = new Map<number, Bent>();
  const bend = (zone: Zone, kept: Draft[]) => {
    const grown = smooth(zone.airy, GROWN_MOST, age);
    const ids = kept.map((draft) => index.get(draft) ?? -1);
    if (kept.length < 2 || grown === 0) {
      for (const id of ids) {
        bents.set(id, { lean: 0, turn: 0, base: zone.plane, by: "disk", of: null });
      }
      return;
    }
    const heft = kept.reduce((sum, { physics }) => sum + physics.mass, 0);
    const budget =
      PLANE_BUDGET *
      Math.min(...kept.slice(1).map((outer, at) => touching(kept[at].physics, outer.physics)));
    const giant = kept.findIndex(({ physics }) => physics.mass >= GIANT_LEAST);
    const laidBlock = blocks.get(zone);
    const block =
      zone.scattered || giant < 1 || laidBlock === undefined
        ? null
        : { ...laidBlock, slant: grown * laidBlock.slant };
    const reach =
      zone.sun === null || zone.scattered
        ? Number.POSITIVE_INFINITY
        : kept[0].physics.orbit / drafts[zone.around].physics.radius;
    const near = reach < NEAR_REACH;
    const poles = kept.map((draft, at) => {
      const { physics, pitch } = draft;
      const { turn, scatter, close } = leans.get(draft) ?? { turn: 0, scatter: 0, close: 0 };
      const shared = Math.acos(
        Math.max(
          -1,
          1 - ((1 - Math.sqrt(pitch ?? 0)) * budget) / (heft * Math.sqrt(physics.orbit)),
        ),
      );
      const tight = near && at === 0 ? NEAR_SPREAD[0] * reach ** NEAR_SPREAD[1] * close : 0;
      const lean = zone.scattered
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
    for (const [at, id] of ids.entries()) {
      const pole = turnedBy(poles[at], spin, up);
      const by: Bend = zone.scattered
        ? "scattering"
        : near && at === 0
          ? "near"
          : block !== null && at < giant
            ? "inside"
            : "neighbors";
      bents.set(id, {
        lean: Math.acos(Math.max(-1, Math.min(1, pole.y))),
        turn: Math.atan2(-pole.z, pole.x),
        base: zone.plane,
        by,
        of: by === "inside" ? ids[giant] : null,
      });
    }
  };
  for (const post of posts.values()) {
    for (const [level, zone] of post.zones.entries()) {
      bend(
        zone,
        post.rows[level]
          .map(({ draft }) => draft)
          .filter(
            (draft) =>
              kept(draft) &&
              draft.shared === null &&
              draft.pitch !== null &&
              !cycles.has(index.get(draft) ?? -1),
          )
          .sort((left, right) => left.physics.orbit - right.physics.orbit),
      );
    }
  }
  const spins = new Map<number, Vector>();
  const skews = new Map<number, Omit<Skewed, "of"> & { of: number | null }>();
  for (const [star, post] of posts) {
    const at = post.id;
    const draft = drafts[at];
    const midplane = midplanes.get(at) ?? { slant: 0, node: 0 };
    const disk = poleAt(midplane.slant, midplane.node);
    const { regime, size, turn } = axes.get(star) ?? { regime: 0, size: 0, turn: 0 };
    const hot = smooth(SPIN_HOT[0], SPIN_HOT[1], star.physics.mass);
    const cool = hot < 1 ? (regime - hot) / (1 - hot) : 0;
    const born =
      regime < hot
        ? Math.acos(1 - 2 * size)
        : cool < SPIN_ALIGNED
          ? SPIN_SPREAD * Math.sqrt(-2 * Math.log(1 - size))
          : SPIN_TAIL[0] + (SPIN_TAIL[1] - SPIN_TAIL[0]) * size ** SPIN_TAIL[2];
    const mate =
      draft.held ??
      (draft.parent !== null && draft.physics.lock !== undefined ? draft.parent : null);
    if (mate !== null) {
      spins.set(at, disk);
      skews.set(at, { by: "locked", of: mate, lean: 0, born, period: null });
      continue;
    }
    const natal = tipped(midplane, born, turn);
    const puller = pullerOf(star, at);
    const planets = (post.rows[0] ?? [])
      .map((row) => row.draft)
      .filter((planet) => kept(planet) && planet.shared === null && planet.pitch !== null);
    const since = age - (post.zones[0]?.airy ?? age);
    const axis = puller === undefined ? disk : poleAt(puller.plane.slant, puller.plane.node);
    const weight = planets.reduce((sum, planet) => sum + momentOf(planet.physics), 0);
    const rate =
      puller === undefined || weight === 0
        ? 0
        : planets.reduce((sum, { physics }) => {
            const motion = (2 * Math.PI) / yearOf(physics.orbit, draft.physics.mass);
            const share = (physics.orbit / puller.reach) ** 3;
            return (
              sum +
              momentOf(physics) *
                0.75 *
                motion *
                (puller.mass / draft.physics.mass) *
                share *
                dot(axis, disk)
            );
          }, 0) / weight;
    const swept = since > 0 ? -rate * since : 0;
    const spin = spunAbout(poleAt(natal.slant, natal.node), axis, swept);
    const turned = Math.abs(swept) > SPIN_TURNED && angleBetween(axis, disk) > 0.0175;
    spins.set(at, spin);
    skews.set(at, {
      by: turned ? "companion" : "birth",
      of: turned && puller !== undefined ? puller.id : null,
      lean: angleBetween(spin, disk),
      born,
      period: turned ? (2 * Math.PI) / Math.abs(rate) : null,
    });
  }

  const bodies: Body[] = [];
  const lies: Pick<Body, "phase" | "slant" | "node" | "apse" | "tilt" | "swing">[] = [];
  const names = draws.map(({ named }) => named);
  const drawnOf = ({ sinking }: Draft): Body["drawn"] => {
    if (sinking === null) {
      return null;
    }
    const drift = sinking.sinker.at(age);
    const { own } = sinking;
    if (!drifted(drift, own && age >= own.from ? own.at(age) : sinking)) {
      return null;
    }
    const falls = sinking.sinker.fall(age);
    return {
      from: trim(sinking.orbit),
      stretch: trim(sinking.stretch),
      falls: falls === null ? null : trim(falls - age),
    };
  };
  const freedOf = ({ freed, sinking }: Draft): Body["freed"] => {
    if (freed === null || sinking === null) {
      return null;
    }
    const falls = sinking.sinker.fall(age);
    return {
      from: names[freed.from],
      since: trim(age - freed.at),
      falls: falls === null ? null : trim(falls - age),
    };
  };
  for (const [at, draft] of drafts.entries()) {
    const { own, named, placed, node, apse, swing, beside } = draws[at];
    const lead = draft.shared === null ? null : lies[draft.shared.with];
    const around = draft.parent === null ? null : lies[draft.parent];
    const level = draft.slant === null && around !== null;
    const kin = draft.freed === null ? null : lies[draft.freed.from];
    const flat = lead ?? kin ?? (draft.plane === null ? null : lies[draft.plane]);
    const askew =
      lead === null && flat !== null && draft.lean !== null && draft.lean > 0
        ? tipped(flat, draft.lean, node)
        : null;
    const bent = bents.get(at);
    const base =
      bent === undefined || around === null
        ? null
        : bent.base === "system"
          ? { slant: 0, node: 0 }
          : bent.base === "equator"
            ? (midplanes.get(draft.parent ?? -1) ?? { slant: around.tilt, node: around.swing })
            : lies[bent.base];
    const cycle = cycles.get(at);
    const plane =
      cycle !== undefined
        ? planeAt(cycle.j)
        : starsById.has(at)
          ? orbitOf(at)
          : bent !== undefined && base !== null
            ? tipped(base, bent.lean, bent.turn)
            : askew !== null
              ? askew
              : flat !== null
                ? { slant: flat.slant, node: flat.node }
                : level
                  ? { slant: around.tilt, node: around.swing }
                  : { slant: draft.slant ?? 0, node: around === null ? 0 : node };
    const slant = plane.slant;
    const turned = plane.node;
    const axis = (tilt: number, about: number): Vector => ({
      x: Math.sin(tilt) * Math.sin(about),
      y: Math.cos(tilt),
      z: Math.sin(tilt) * Math.cos(about),
    });
    const spin = spins.get(at);
    const natal = spin ?? (draft.tilt === null ? axis(slant, turned) : axis(draft.tilt, swing));
    const pole = draft.upright > 0 ? slerp(natal, axis(slant, turned), draft.upright) : natal;
    const leaning = Math.acos(Math.max(-1, Math.min(1, pole.y)));
    const about = (Math.atan2(pole.x, pole.z) + 2 * Math.PI) % (2 * Math.PI);
    const free = draft.upright > 0 || spin !== undefined;
    const lie = {
      phase: lead === null ? placed : lead.phase,
      slant: trim(slant),
      node: trim(turned),
      apse:
        cycle !== undefined
          ? trim(apseAt(plane, cycle.e))
          : lead !== null && draft.shared !== null
            ? trim(fullTurn(lead.apse + draft.shared.ahead))
            : (kin?.apse ?? (around === null ? 0 : trim(apse))),
      tilt: trim(free ? leaning : (draft.tilt ?? slant)),
      swing:
        around === null && spin === undefined
          ? 0
          : trim(free ? about : draft.tilt === null ? turned : swing),
    };
    lies.push(lie);
    if (draft.gone || draft.absent) {
      continue;
    }
    const live = present[seats[at]];
    const { beat, shared } = live;
    const [coldest, hottest] =
      beat === null
        ? [live.physics.heat, live.physics.heat]
        : swingOf(
            live.physics,
            beat.sun,
            beat.sweep,
            beat.season,
            warm[seats[at]].dark,
            beat.heat,
            warm[seats[at]].ease,
          );
    const physics = trimmed({
      ...live.physics,
      coldest,
      hottest,
      ...(live.tide === null ? {} : { tide: live.tide }),
    });
    bodies.push({
      id: seats[at],
      name: named,
      seed: own,
      parent: live.parent,
      physics,
      radius: 0,
      orbit: 0,
      year: 0,
      ...lie,
      day: 0,
      disks: [],
      relief: reliefOf(physics, own),
      shared:
        shared === null || beside === null
          ? null
          : {
              with: shared.with,
              ahead: trim(shared.ahead),
              sway: trim(shared.sway),
              lane: trim(shared.lane),
              chase: trim(shared.chase),
              year: 1,
              phase: beside,
            },
      gathered:
        live.sprout === null
          ? null
          : { since: trim(age - live.sprout.born), turn: live.sprout.turn },
      drawn: drawnOf(live),
      swallowed: [],
      freed: freedOf(live),
      lobe: 0,
      passages: [],
      shell: null,
      slanted: null,
      midplane: null,
      skewed: null,
    });
  }

  const riding = new Map<Rider, number>();
  drafts.forEach((draft, at) => {
    if (draft.rider !== undefined) {
      riding.set(draft.rider, at);
    }
  });
  const pulling = bodies.map((): Pull[] | undefined => undefined);
  drafts.forEach((draft, at) => {
    if (draft.pulls !== undefined && seats[at] >= 0) {
      pulling[seats[at]] = draft.pulls(age);
    }
  });
  const bonds = trains
    .flatMap((train) => train.at(age))
    .flatMap((bond) => {
      const inner = riding.get(bond.inner);
      const outer = riding.get(bond.outer);
      return inner === undefined || outer === undefined || seats[inner] < 0 || seats[outer] < 0
        ? []
        : [{ ...bond, near: seats[inner], far: seats[outer] }];
    });
  for (const { near, far, step, slant } of [...bonds].sort(
    (left, right) => bodies[left.near].physics.orbit - bodies[right.near].physics.orbit,
  )) {
    if (step.fast - step.slow !== 1 || slant) {
      continue;
    }
    const { phase, apse } = centredOf(bodies[near], bodies[far], step);
    for (const body of bodies) {
      if (body.id === far || body.shared?.with === far) {
        const ahead = body.shared?.ahead ?? 0;
        bodies[body.id] = { ...body, phase: trim(phase), apse: trim(fullTurn(apse + ahead)) };
      }
    }
  }
  const born = spans(root, open)[anchorLevel].centre;
  const rooted = posts.get(root);
  const ground = rooted === undefined ? undefined : grounds.get(rooted.zones[anchorLevel]);
  const middle = ground?.centre ?? born;
  const light = ASTRONOMICAL_UNIT * reachOf(born.glow) * (ground?.widened ?? 1);
  const anchor: Anchor = {
    radius: EARTH_RADIUS,
    orbit: light,
    year: yearOf(light, middle.mass),
    day: DAY,
  };
  const sprung = [...drafts.entries()].filter(([, draft]) => draft.sprung);
  for (const [at, draft] of [
    ...sprung.filter(([, draft]) => draft.stream === null),
    ...sprung.filter(([, draft]) => draft.stream !== null),
  ]) {
    const called = name(draft.stream ?? sprout);
    names[at] = called;
    if (seats[at] >= 0) {
      bodies[seats[at]] = { ...bodies[seats[at]], name: called };
    }
  }
  for (const [at, midplane] of midplanes) {
    const skew = skews.get(at);
    if (seats[at] >= 0 && skew !== undefined) {
      const skewed = {
        by: skew.by,
        of: skew.of === null ? null : names[skew.of],
        lean: trim(skew.lean),
        born: trim(skew.born),
        period: skew.period === null ? null : trim(skew.period),
      };
      const plane = { slant: trim(midplane.slant), node: trim(midplane.node) };
      bodies[seats[at]] = { ...bodies[seats[at]], midplane: plane, skewed };
    }
  }
  for (const [at, cycle] of cycles) {
    const host = drafts[at].parent;
    if (seats[at] >= 0 && host !== null) {
      const midplane = midplanes.get(host) ?? { slant: 0, node: 0 };
      const slanted = {
        by: "cycles" as const,
        of: names[cycle.by],
        lean: trim(angleBetween(normalize(cycle.j), poleAt(midplane.slant, midplane.node))),
        period: cycle.period === null ? null : trim(cycle.period),
        widest: trim(cycle.widest),
      };
      bodies[seats[at]] = { ...bodies[seats[at]], slanted };
    }
  }
  for (const [at, { by, of, lean }] of bents) {
    if (seats[at] >= 0) {
      const slanted = {
        by,
        of: of === null ? null : names[of],
        lean: trim(lean),
        period: null,
        widest: null,
      };
      bodies[seats[at]] = { ...bodies[seats[at]], slanted };
    }
  }
  for (const [at, draft] of drafts.entries()) {
    const fell = draft.gone ? draft.fell : null;
    let sun = draft.parent;
    while (sun !== null && !starborn(drafts[sun].physics)) {
      sun = drafts[sun].parent;
    }
    const star = sun === null ? -1 : seats[sun];
    if (fell !== null && star >= 0) {
      const from = draft.freed?.from ?? draft.parent;
      const moon = from !== null && !starborn(drafts[from].physics);
      bodies[star].swallowed.push({
        name: names[at],
        of: moon ? names[from] : null,
        mass: trim(sunk.get(at) ?? draft.physics.mass),
        since: trim(age - Math.min(fell, age)),
      });
    }
  }
  for (const [star, career] of careers) {
    const at = posts.get(star)?.id ?? -1;
    const seat = at < 0 ? -1 : seats[at];
    const { mate } = career;
    const pairing = mate === null ? undefined : pairings.get(career.seat === 0 ? star : mate);
    if (seat < 0 || (pairing === undefined && career.plain)) {
      continue;
    }
    const bond = pairing?.at(age) ?? null;
    const other = mate === null ? undefined : posts.get(mate)?.id;
    const beside = other === undefined ? null : names[other];
    const passages = career.turns.flatMap((turn): Passage[] => {
      const mine = turn.seat === career.seat;
      if (turn.from > age || turn.kind === "merge" || (turn.kind === "shed" && !mine)) {
        return [];
      }
      const { from } = turn;
      const told = { from, since: age - from };
      if (turn.kind === "shed") {
        const by = turn.close ? beside : null;
        return [{ kind: "shed", with: by, mass: trim(turn.mass), ...told, until: from, rate: 0 }];
      }
      const going = turn.until > age;
      const left = going ? (bond?.stars[turn.seat]?.mass ?? turn.had) : turn.had - turn.mass;
      const share = mine ? 1 : turn.kept / turn.mass;
      return [
        {
          kind: mine ? "gave" : "took",
          with: beside,
          mass: trim(share * (turn.had - left)),
          ...told,
          until: going ? null : turn.until,
          rate: going ? trim(share * (bond?.flow?.rate ?? 0)) : 0,
        },
      ];
    });
    const lobe = bond?.stars[career.seat]?.lobe ?? 0;
    bodies[seat] = { ...bodies[seat], lobe: trim(Math.min(1, lobe)), passages };
  }
  for (const [star, career] of careers) {
    const at = posts.get(star)?.id ?? -1;
    const seat = at < 0 ? -1 : seats[at];
    if (seat < 0) {
      continue;
    }
    const phase = career.phase(age);
    const { passages } = bodies[seat];
    const ended = age - phase.spent;
    const bared = passages.some(
      ({ until }) => until !== null && Math.abs(until / ended - 1) < 1e-6,
    );
    const shed =
      phase.ending === "dwarf" && phase.spent > 1 && !bared
        ? [
            {
              kind: "shed" as const,
              with: null,
              mass: trim(career.phase(ended * (1 - 1e-9)).mass - phase.mass),
              from: ended,
              until: ended,
              since: phase.spent,
              rate: 0,
            },
          ]
        : [];
    const all = [...passages, ...shed].sort((left, right) => left.from - right.from);
    const last = all.findLast(({ kind }) => kind === "shed");
    const fresh = last !== undefined && last.since < SHELL_YEARS * YEAR;
    const shell = fresh
      ? { radius: 0, reach: SHELL_SPEED * last.since, since: last.since, mass: last.mass }
      : null;
    bodies[seat] = { ...bodies[seat], passages: all, shell };
  }
  for (const body of bodies) {
    body.swallowed.sort((left, right) => left.since - right.since);
  }
  const traces = new Map(
    drafts.flatMap((draft, at) => {
      const { trace } = draft;
      if (trace === undefined) {
        return [];
      }
      const freed = draft.freed;
      const kept = (time: number) => (freed !== null && time >= freed.at ? null : trace(time));
      return [[names[at], kept] as const];
    }),
  );
  const records = new Map(
    drafts.flatMap(({ setting }, at) =>
      setting === null ? [] : [[names[at], setting.record] as const],
    ),
  );
  const finished = rounded(
    bodies,
    pulling,
    warm.map(({ stretch }) => stretch),
  );
  const steps = bonds.map(({ near, far, step, slant, heat }) => ({
    inner: finished[near].name,
    outer: finished[far].name,
    fast: step.fast,
    slow: step.slow,
    slant,
    heat: trim(heat),
    forced: finished[near].physics.stretch,
  }));
  return { bodies: ranked(fed(finished)), anchor, traces, records, steps };
}

interface LaidOnce {
  world: number;
  plan: Plan;
  survey: boolean;
  made: Laid;
}

let lastLaid: LaidOnce | null = null;

function laidFor(world: number, plan: Plan, survey: boolean): Laid {
  const kept = lastLaid;
  lastLaid = null;
  if (
    kept !== null &&
    kept.survey !== survey &&
    kept.world === world &&
    Object.is(kept.plan.star, plan.star) &&
    Object.is(kept.plan.age, plan.age) &&
    detailOf(kept.plan) === detailOf(plan)
  ) {
    return kept.made;
  }
  const made = laid(world, plan);
  lastLaid = { world, plan: { ...plan }, survey, made };
  return made;
}

export function sketchSystem(world: number, plan: Plan): Sketch {
  const { bodies, anchor, traces, records, steps } = laidFor(world, plan, false);
  const sketch = { bodies: arranged(bodies, anchor) };
  traced.set(sketch.bodies, traces);
  recorded.set(sketch.bodies, records);
  locked.set(sketch.bodies, steps);
  return sketch;
}

export function surveySystem(world: number, plan: Plan): Survey {
  const { bodies, anchor, traces, records, steps } = laidFor(world, plan, true);
  const survey = { bodies: measured(bodies, anchor.radius), unit: anchor.radius };
  traced.set(survey.bodies, traces);
  recorded.set(survey.bodies, records);
  locked.set(survey.bodies, steps);
  return survey;
}

export function orbitThen(system: Sketch, name: string, time: number): number | null {
  return traced.get(system.bodies)?.get(name)?.(time) ?? null;
}

export function recordFor(system: Sketch, name: string): Chronicle | null {
  return recorded.get(system.bodies)?.get(name) ?? null;
}

export function stepsOf(system: Sketch): Stepped[] {
  return locked.get(system.bodies) ?? [];
}
