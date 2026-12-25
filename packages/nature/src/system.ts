import { apartOf, HILL_APART, mixedOf, overlapOf, staysApart } from "./architecture.ts";
import { type Anchor, arranged, measured, ranked } from "./arranged.ts";
import { cloudOf, metalsOf } from "./cloud.ts";
import {
  accompany,
  joinGiven,
  KIN_TIED,
  likely,
  luckOf,
  NEST_ROOM,
  toldOf,
  wideOf,
} from "./companions.ts";
import { centredOf } from "./courses.ts";
import {
  diskOf,
  feedOf,
  GROWN_MOST,
  nebulaOf,
  rimOf,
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
  type Lost,
  layBody,
  type Now,
  onceOf,
  type Post,
  paced,
  type Row,
  radiusThen,
  type Setting,
  type Sinking,
  type Span,
  type Spell,
  walkedOf,
  type Zone,
} from "./drafts.ts";
import { edgeOf } from "./field.ts";
import { type GivenSystem, type GivenZone, givenOf, plainOf } from "./given.ts";
import { dampingOf, walkedDamping } from "./heat.ts";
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
  dwarfTurn,
  glowsOf,
  type Lit,
  marksOf,
  type Star,
  shineOf,
  shining,
  starAt,
  starOf,
  starsOf,
  windingOf,
} from "./kindling.ts";
import { reliefOf } from "./landform.ts";
import {
  APART,
  BLINDING,
  blockOf,
  DRAWS,
  diceOf,
  FLOOR_SHARE,
  type Freed,
  GAS_BEARING,
  HOLD_ROOM,
  heavyOf,
  INNER_EDGE,
  type LaidBy,
  type LaidFrom,
  type Leaning,
  type Ledger,
  layoutOf,
  leanedOf,
  leaningOf,
  OUTER_EDGE,
  ownOf,
  type Placed,
  reachOf,
  STAR_CLEARANCE,
  tiedFrom,
  tiedReach,
  wedgeOf,
  ZONE_DRAWS,
  type Zoning,
  zonedOf,
} from "./layout.ts";
import { leanOf } from "./leans.ts";
import { fedOf, lineageOf, woundOf } from "./life.ts";
import {
  bareOf,
  framed,
  grownGasOf,
  iceReachOf,
  type Lot,
  leastWidth,
  lifeSeedOf,
  lotOf,
  remains,
  SUBMOON_REST,
  sharesOf,
} from "./lots.ts";
import { stagesIn, wholeIn } from "./metals.ts";
import { breaksOf, type Spin, stageAt } from "./momentum.ts";
import {
  glimmering,
  type Kin,
  levelBy,
  MOON_REST,
  moonsOf,
  oustedBy,
  SHARE_REST,
  STEEP_BAND,
  type Sway,
  TROJAN_SWAY,
  tideFor,
  trojan,
  walledOf,
  weightOfKin,
} from "./moons.ts";
import { type GasDisk, gasDiskOf, type Mate } from "./nebula.ts";
import { lobeOf, loneOf, type Pairing, type Phase, pairOf } from "./pairs.ts";
import {
  ASTRONOMICAL_UNIT,
  clearOf,
  DAY,
  densityOf,
  EARTH_MASS,
  EARTH_RADIUS,
  endingOf,
  frostOf,
  type Gain,
  GIGAYEAR,
  GRAVITY,
  glowFrom,
  hillOf,
  holdOf,
  LIGHT_SPEED,
  laplaceOf,
  lifeOf,
  lightAt,
  litReach,
  nestOf,
  READ_MOST,
  STAR_LEAST,
  SUN_MASS,
  starborn,
  starDawn,
  starLife,
  starTurn,
  swingOf,
  YEAR,
  yearOf,
} from "./physics.ts";
import { GIANT_LEAST, momentOf } from "./planets.ts";
import { createRandom, type Random } from "./random.ts";
import * as Real from "./real.ts";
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
import { facingOf, groundOf, type Posted, ridden, type Site, stillOf, turningAs } from "./sites.ts";
import { between, decades, firstOf, smooth } from "./spans.ts";
import { type Braking, brakingOf, fluidLock, kneadsOf, LOCK_DRAWS } from "./spin.ts";
import { bornOf, bornWidth, stagesOf, worn } from "./stages.ts";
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
} from "./swings.ts";
import {
  aloneOf,
  type Bearer,
  bulgeAt,
  chainOf,
  chains,
  cycleOf,
  type Damping,
  dayOf,
  type Fate,
  type Feed,
  fateOf,
  GATHERED,
  type Link,
  MOONS_APART,
  ovalOf,
  type Path,
  PLUNGE,
  pathOf,
  pullsOf,
  type Rider,
  type Sprung,
  type Stage,
  shownOf,
  spaceOf,
  strandedOf,
  type Train,
  tidedBy,
  tidedStages,
  tornAt,
  trainOf,
  yieldOf,
} from "./tides.ts";
import { trim, trimmed, trimmedLineage } from "./trims.ts";
import type {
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
import {
  BORN_SHARE,
  bornAt,
  type Course,
  detailOf,
  followerOf,
  grownShare,
  MOON_FROM,
  sentOf,
  WHOLE,
} from "./water.ts";

interface Gathered {
  within: Star[][];
  laid: Span[];
  gases: GasDisk[];
}

export interface Plan {
  star: number | null;
  age?: number | null;
  detail?: number;
  layout?: LaidFrom | GivenSystem;
}

export const SYSTEM_SALT = 0x5bd1e995;
const MARK_SALT = 0x27d4eb2f;
const TURN_SALT = 0x165667b1;
const PLANE_SALT = 0x9b05688c;
const SPIN_HOT = [1.1 * SUN_MASS, 1.3 * SUN_MASS];
const SPIN_ALIGNED = 2 / 3;
const SPIN_SPREAD = 0.07;
const SPIN_TAIL = [0.175, 1.05, 3];
const SPIN_TURNED = 0.1;
const CYCLE_SALT = 0xa54ff53a;
const CYCLE_WINDOW = 0.6;
const CYCLE_LEAST = 1e-3;
const SWEEP_WIDE = Real.pow(10, 1 / 16);
const HOLD_WIDE = Real.pow(10, 1 / 64);
const HOLD_HALVINGS = 40;
const WALKED_PASSES = 3;
const RIGID_GAP = 1.5;
const CLOSE_TURN = 1e-9;
const KIN_SALT = 0x2545f491;
const GIVEN_SALT = 0x428a2f98;
export const KIN_EDGE = 20000 * ASTRONOMICAL_UNIT;
const KIN_HELD = 20;
const CLEAR_ROOM = 1.15;
const strayed = ({ inner, outer }: Ground, orbit: number, stretch: number) =>
  orbit * (1 - stretch) < inner || orbit * (1 + stretch) > outer;
const ANCHOR_IN = 1.6;
const ANCHOR_OUT = 2.5;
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
const LATE_HALVINGS = 40;
const SWALLOWED = 1.5;
const SHELL_SPEED = 42000;
const SHELL_YEARS = 2.1e4;
const SHED_AFTER = 1.001;
const NODE_REACH = 1.34;
const CHAIN_SALT = 0x7f4a7c15;
const CHAIN_APART = 8;
const CRADLE_NEAR = 2;
const CRADLE_REACH = 0.4;
const CRADLE_HIGH = 0.1;
const ICE_WARM = 0.05;
const MOON_LARGE = 3;
const MOON_CLEAR = 1.45;
const SHOWN_STEPS = 8;
const MOON_HOLD = 0.4;
const TIGHT = 0.15;
const YOUTH_SALT = 0x3c6ef35f;
const PAIR_SALT = 0x1f83d9ab;
const SPIKE_SALT = 0x6b43a9b5;
const LOCK_SALT = 0x7137449b;
const STRIKE_SALT = 0x4f1bbcdd;
const SPIN_SALT = 0x5a827999;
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
export function quickEndOf(orbit: number, draw: number, span: number): number {
  const [least, most] = PAIR_QUICK_YEARS.map(Real.log10);
  return orbit < PAIR_CLOSE && draw < PAIR_QUICK
    ? YEAR * Real.pow(10, least + (most - least) * span)
    : Number.POSITIVE_INFINITY;
}
const DISK_REACH = 1.5;
const YOUNG_SHARE = 0.03;
const YOUNG_AGES = [3e5, 1e8];
const STEEP_TILT = 1.2021;
const MAX_TILT = 0.45;
const OPENINGS = ["Ta", "Ke", "Mo", "Vi", "Su", "Ar", "El", "No", "Ri", "Ze", "Ha", "Ol"];
const MIDDLES = ["ra", "li", "no", "ve", "tu", "sha", "mi", "do", ""];
const ENDINGS = ["n", "s", "r", "th", "x", "l", "m", "a", "is", "on"];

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
  spinning: Map<string, Spin>;
  steps: Stepped[];
  riders: { name: string; born: number }[];
  zones: Zoned[];
  given: GivenSystem;
}

type Past = Pick<Laid, "traces" | "records" | "spinning">;

export interface Zoned {
  star: string;
  by: "module" | "layer";
  pair: boolean;
  centre: { mass: number; orbit: number };
  stars: number[];
  companion: number | null;
  free: Freed;
  ledger: Ledger | null;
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

const pasts = new WeakMap<Body[], Past>();
const pathed = new WeakMap<Body[], { name: string; born: number }[]>();
const locked = new WeakMap<Body[], Stepped[]>();
const zonings = new WeakMap<Body[], Zoned[]>();
const givens = new WeakMap<Body[], GivenSystem>();

interface Seat {
  kind: LaidBy;
  mass: number;
  orbit: number;
  stretch: number;
}

function shownFrom(first: number): number[] {
  const steps = Math.ceil(SHOWN_STEPS * Real.log10(READ_MOST / first));
  return Array.from({ length: steps + 1 }, (_, at) =>
    Math.min(READ_MOST, first * Real.pow(10, at / SHOWN_STEPS)),
  );
}

function buriedFrom(
  origin: number,
  widths: { from: number; radius: number }[],
  nearAt: (time: number) => number,
): number {
  const widthAt = (time: number) =>
    (widths.findLast(({ from }) => from <= time) ?? widths[0]).radius;
  const inside = (time: number, width: number) => nearAt(time) < MOON_CLEAR * width;
  if (inside(origin, widthAt(origin))) {
    return 0;
  }
  const steps = widths.map(({ from }) => from).filter((from) => from > origin);
  const points = [...new Set([...shownFrom(origin), ...steps])].sort((left, right) => left - right);
  for (let at = 1; at < points.length; at++) {
    let [held, reached] = [points[at - 1], points[at]];
    const width = widthAt(held);
    if (inside(reached, width)) {
      for (let halving = 0; halving < HOLD_HALVINGS; halving++) {
        const middle = (held + reached) / 2;
        if (inside(middle, width)) {
          reached = middle;
        } else {
          held = middle;
        }
      }
      return reached;
    }
    if (inside(reached, widthAt(reached))) {
      return reached;
    }
  }
  return Number.POSITIVE_INFINITY;
}

function nearestOf(sway: Sway, { site }: Kin, way: Path | undefined) {
  return (time: number): number => {
    if (way === undefined) {
      return site.orbit * (1 - site.stretch);
    }
    const fate = fateOf(sway.bearer, way, time);
    return fate.lost
      ? Number.POSITIVE_INFINITY
      : driftedTo(site.orbit, fate) * (1 - ovalOf(sway.bearer, way, sway.crowd, time));
  };
}

function sweepTo(from: number, until: number, events: number[], wide = SWEEP_WIDE): number[] {
  const grid = [from];
  while (grid[grid.length - 1] < until) {
    grid.push(grid[grid.length - 1] * wide);
  }
  const horizon = grid[grid.length - 1];
  return [...new Set([...grid, ...events])]
    .filter((time) => time >= from && time <= horizon)
    .sort((left, right) => left - right);
}

export interface Grip {
  from: number;
  turns: number[];
  share: number;
  far: (time: number) => number;
  carried: (asked: number) => { time: number; near: number; mass: number; star: number } | null;
}

export function slippedAt({ from, turns, share, far, carried }: Grip, age: number): number {
  const slipped = (asked: number) => {
    const planet = carried(asked);
    if (planet === null) {
      return false;
    }
    const { time, near, mass, star } = planet;
    return far(time) > share * hillOf(near, mass, star);
  };
  return firstOf(sweepTo(from, age, turns), slipped, HOLD_HALVINGS) ?? Number.POSITIVE_INFINITY;
}

interface Walker {
  physics: Physics;
  ground: (time: number) => number;
  from: number;
}

function walkedOn(
  bearer: Bearer,
  { paths, locks }: Train,
  path: Path,
  { physics, ground, from }: Walker,
): Damping | null {
  const marks = [
    ...bearer.stages.map((stage) => stage.from),
    ...locks.flatMap((lock) => [lock.from, lock.to]),
    path.end,
  ];
  const pullAt = (time: number) => {
    const { orbit, fell, lost } = fateOf(bearer, path, time);
    return fell || lost
      ? null
      : {
          orbit,
          around: bearer.stages[stageAt(bearer, time)].mass,
          heat: path.heat(time),
          rest: path.rest(time),
          most: spaceOf(bearer, path, paths, time),
        };
  };
  const pulls = pullsOf(from, READ_MOST, marks, pullAt, trim);
  return walkedDamping(
    physics,
    pulls.map((pull) => ({ ...pull, airless: ground(pull.since) })),
  );
}

function walkedTrain(
  bearer: Bearer,
  riders: Rider[],
  walkers: Walker[],
  fixed: Path[],
  spin?: Spin,
): Train {
  let train = trainOf(bearer, riders, fixed, spin);
  for (let pass = 0; pass < WALKED_PASSES && train.locks.length > 0; pass++) {
    const damped = train.paths.map((path, at) => ({
      ...path.rider,
      damping: walkedOn(bearer, train, path, walkers[at]) ?? riders[at].damping,
    }));
    train = trainOf(bearer, damped, fixed, spin);
  }
  return train;
}

function heldOf(inner: Seat, outer: Seat, star: number): boolean {
  if (inner.kind === "module" && outer.kind === "module") {
    return true;
  }
  if (
    inner.kind === outer.kind &&
    (inner.kind === "inner" || inner.kind === "temperate" || inner.kind === "cold")
  ) {
    const [one, two] = [inner, outer].map(({ mass, orbit }) => ({
      mass,
      period: yearOf(orbit, star),
    }));
    return (
      apartOf(one, two, star) >= HILL_APART &&
      Real.pow(one.period / two.period, 2 / 3) < overlapOf(one, two, star)
    );
  }
  return staysApart(inner, outer, star);
}

function crowdedOf(inner: Row, outer: Row, born: number, now: number): boolean {
  const read = (row: Row) => ({ ...row, orbit: row.now, stretch: row.round });
  return heldOf(inner, outer, born) && !heldOf(read(inner), read(outer), now);
}

function laid(world: number, plan: Plan): Laid {
  const detail = detailOf(plan);
  const { layout: laidFrom = "process" } = plan;
  const given = typeof laidFrom === "object" ? laidFrom : null;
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
  const drawn = SUN_MASS * decades(random, Real.log10(least), Real.log10(most));
  const [young, old] = AGES;
  const fate = createRandom(world ^ FATE_SALT);
  const told = given?.star.mass ?? plan.star;
  const lot = told !== null || dim ? 1 : fate.next();
  const heavy = lot < HEAVY_SHARE;
  const swollen = !heavy && lot < HEAVY_SHARE + SWOLLEN_SHARE;
  const late = HEAVY_SHARE + SWOLLEN_SHARE + SPENT_SHARE;
  const spent = !heavy && !swollen && lot < late;
  const fresh = lot >= late && lot < late + YOUNG_SHARE;
  const cloud = given?.cloud ?? cloudOf(world);
  const metals = metalsOf(cloud);
  const [lightest, middling, weighty] = LATE_STARS;
  const ended = (suns: number) => wholeIn(SUN_MASS * suns, metals) <= LATE_AGE * GIGAYEAR;
  const lightestOf = (from: number, to: number) => {
    let [low, high] = [from, to];
    for (let halving = 0; halving < LATE_HALVINGS; halving++) {
      const middle = (low + high) / 2;
      [low, high] = ended(middle) ? [low, middle] : [middle, high];
    }
    return high;
  };
  const slight = (swollen || spent) && !ended(lightest) ? lightestOf(lightest, middling) : lightest;
  const chosen = fate.next();
  const picked = heavy
    ? HEAVY_STARS[0] * Real.pow(HEAVY_STARS[1] / HEAVY_STARS[0], Real.pow(chosen, 2))
    : swollen
      ? slight * Real.pow(middling / slight, chosen)
      : slight * Real.pow(weighty / slight, Real.pow(chosen, 1.5));
  const mass = told ?? (heavy || swollen || spent ? SUN_MASS * picked : drawn);
  const main = stagesIn(mass, metals)[0];
  const oldest = Math.min(old * GIGAYEAR, 0.8 * main);
  const drawnPrime = between(random, Math.min(young * GIGAYEAR, 0.5 * oldest), oldest);
  const prime = given?.prime ?? drawnPrime;
  const lived = fate.next();
  const whole = wholeIn(mass, metals);
  const age =
    plan.age !== undefined && plan.age !== null
      ? plan.age
      : trim(
          heavy
            ? whole * (HEAVY_AGES[0] + (HEAVY_AGES[1] - HEAVY_AGES[0]) * lived)
            : swollen
              ? main + (whole - main) * lived
              : spent
                ? whole + Math.max(0, LATE_AGE * GIGAYEAR - whole) * lived
                : fresh
                  ? YEAR * YOUNG_AGES[0] * Real.pow(YOUNG_AGES[1] / YOUNG_AGES[0], lived)
                  : prime,
        );
  const kindled = starOf(mass, prime, random);
  const root: Star = { ...kindled, ...luckOf(given?.star ?? {}, kindled), tilt: 0 };
  const first = root.physics;
  const stellar = (one: Star) => one.physics.mass >= STAR_LEAST;
  const spans = (star: Star, hold: number, held: Mate | null): Span[] => {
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
      const mate =
        next === null
          ? held
          : { mass: next.weight, orbit: next.physics.orbit, stretch: next.physics.stretch };
      return { centre, inner: Math.max(bare, cleared), outer, before, next, mate };
    });
  };
  const anchors = (span: Span) => {
    const here = ASTRONOMICAL_UNIT * reachOf(span.centre.glow);
    return span.inner * ANCHOR_IN <= here && here * ANCHOR_OUT <= span.outer;
  };
  const roomOf = (mass: number, next: Star) => {
    const { stretch, orbit } = next.physics;
    return HOLD_ROOM * holdOf(1 - next.weight / (mass + next.weight), stretch) * orbit;
  };
  const open = Number.POSITIVE_INFINITY;
  const edge = KIN_EDGE * Math.sqrt(first.mass / SUN_MASS);
  const alone = { ...root, kin: [] };
  accompany(given === null ? root : alone, edge, likely(first.mass), turns, kin, false);
  joinGiven(root, given?.star.kin ?? [], createRandom(world ^ GIVEN_SALT));
  const starred = toldOf(root);
  const anchorLevel = Math.max(0, spans(root, open, null).findIndex(anchors));

  const drafts: Draft[] = [];
  const endedAt = (id: number) =>
    Math.min(
      drafts[id].fell ?? Number.POSITIVE_INFINITY,
      drafts[id].lost?.at ?? Number.POSITIVE_INFINITY,
    );
  const youth = createRandom(world ^ YOUTH_SALT);
  const belted = new Set<Draft>();
  const gassy = youth.next();
  const pairing = createRandom(world ^ PAIR_SALT);
  const youngSpins = createRandom(world ^ SPIN_SALT);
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
    const found = quickEndOf(mate.physics.orbit, draw, span);
    quick.set(mate, found);
    return found;
  };
  const posts = new Map<Star, Post>();
  const gathered = new Map<Star, Gathered>();
  const freed = new Map<Star, number>();
  const grounds = new Map<Zone, Ground>();
  const zoneAt = new Map<Zone, number>();
  const owners = new Map<Zone, Star>();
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
      const { at, turns, marks, edges } = loneOf(born, tightest(rim, inner), metals);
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
      metals,
    );
    const { turns, marks, edges } = pairing;
    const told = { turns, marks, edges, plain: turns.length === 0 };
    pairings.set(star, pairing);
    careers.set(star, { mate: near, phase: (age) => pairing.at(age).stars[0], ...told, seat: 0 });
    if (dim === null) {
      const spare = loneOf(other.mass, null, metals);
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
    const { seed, clock, metals } = phase;
    const ending = phase.ending ?? endingOf(seed);
    const until = freed.get(star);
    const left = until === undefined ? until : until - shift;
    return starTurn(seed, clock, phase, star.luck, gains, ending, metals, left);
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
      physics: { ...shone, orbit, stretch, year, ...(born >= STAR_LEAST ? { metals } : {}) },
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
      metals,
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
    const made = trackOf(sun.physics.mass, course, metals);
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
    tilt = 0,
  ): Sway => {
    const riders = moons
      .filter((moon) => moon.shared === null && !moon.apart)
      .sort((left, right) => left.physics.orbit - right.physics.orbit);
    const natal = bearer.bulge?.((2 * Math.PI) / bearer.day, bearer.stages[0]) ?? 0;
    const leanFor = ({ tip, level }: Kin) => leanOf(tilt, tip ?? 0, level(natal));
    const lead = turning
      ? riders.reduce<Kin | null>(
          (most, moon) =>
            moon.tip === null &&
            (most === null || moon.physics.mass > most.physics.mass) &&
            !strandedOf(bearer, leanFor(moon), moon.physics.orbit)
              ? moon
              : most,
          null,
        )
      : null;
    const seats = riders.map((moon): Rider => {
      const { mass, radius, orbit, stretch } = moon.physics;
      return {
        mass,
        orbit,
        born: moon.begun ?? born,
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
        lean: leanFor(moon),
      };
    });
    const walkers = riders.map(({ physics, site, locking, begun }) => ({
      physics,
      ground: groundOf(site.record),
      from: Math.max(begun ?? born, locking),
    }));
    const train = walkedTrain(bearer, seats, walkers, [], alone ?? undefined);
    trains.push(train);
    const { paths, spin } = train;
    const ways = new Map(riders.map((moon, at) => [moon, paths[at]]));
    const bodies = new Map<Kin, Stage[]>();
    const bodyThen = (moon: Kin, time: number) => {
      const stages = bodies.get(moon) ?? stagesOf(moon.physics, moon.begun ?? born, prime, true);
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
      seats: new Map(riders.map((moon, at) => [moon, paths[at].rider])),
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
        const grown = grownShare(moon.site.course ?? WHOLE, Math.max(time, moon.begun ?? 0));
        const own = bodyThen(moon.shared?.lead ?? moon, time);
        return yearOf(orbitThen(moon, time), mass * grown + own);
      },
    };
  };
  const plunging =
    (born: number, body: Pick<Physics, "mass" | "radius">, far: (time: number) => number) =>
    (mark: Mark, star: () => Sun): boolean => {
      const { mass, radius } = star();
      const near = ((mark.orbit * born) / mass) * (1 - mark.stretch);
      const torn = tornAt(radius, densityOf(mass, radius), densityOf(body.mass, body.radius));
      const reach = far(mark.time);
      return reach > 0 && near - reach <= torn;
    };
  const adopt = (
    moon: Kin,
    parent: number,
    sway: Sway,
    glowing: (hosting: Chronicle) => (time: number) => number,
    hosting: Chronicle,
    replaced: boolean,
    seed: number,
  ) => {
    const own = drafts.length;
    const { apart, lot, site } = moon;
    const lead = moon.shared === null ? undefined : adopted.get(moon.shared.lead);
    const levelAt = (time: number) => moon.level(sway.bulge(time));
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
    const ovalAt = (time: number) =>
      way === undefined ? site.stretch : ovalOf(sway.bearer, way, sway.crowd, time);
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
    const glow = glowFrom(around);
    const born = glowFrom(site.around);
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
    const fresh = worn(still ? kept : shaped(lot, moved), lot, 1, prime, [], around.mass);
    const physics = beside === null ? fresh : { ...fresh, year: beside, day: beside, lock: 1 };
    const chasing = moon.shared === null ? moon.apart : moon.shared.lead.apart;
    const sprung = moon.begun ?? (chasing ? sway.since : 0);
    const origin = Math.max(sway.born, sprung);
    const widths = drafts[parent].widths ?? [{ from: 0, radius: around.radius }];
    let buried: number | undefined;
    const buriedAt = (): number => {
      buried ??= buriedFrom(origin, widths, nearestOf(sway, moon, way));
      return buried;
    };
    const shares = moon.shared !== null && !chasing;
    const fedAt = (time: number) => hosting.shine(time).mass > site.star.mass * (1 + DRIFT_LEAST);
    const carried = (asked: number) => {
      const drift = drafts[parent].path?.at(asked);
      if (drift === undefined) {
        return null;
      }
      const time = drift.fell ?? asked;
      const star = hosting.shine(time).mass;
      if (!(star > 0) || !(shares || fedAt(time))) {
        return null;
      }
      const near = ((drift.orbit * site.star.mass) / star) * (1 - drift.stretch);
      return { time, near, mass: sway.bearer.stages[stageAt(sway.bearer, time)].mass, star };
    };
    let strain: number | undefined;
    const strainedAt = (): number => {
      if (strain !== undefined) {
        return strain;
      }
      strain = Number.POSITIVE_INFINITY;
      if (shares || [...ends.filter((end) => end < age), age].some(fedAt)) {
        const turns = [
          ...(way?.pieces ?? []).map(({ from }) => from),
          ...sway.bearer.stages.map(({ from }) => from),
          ...hosting.marks,
        ];
        const share = shares ? SHARE_REST : MOON_HOLD;
        const far = (time: number) => orbitThen(time) * (1 + ovalAt(time));
        strain = slippedAt({ from: origin, turns, share, far, carried }, age);
      }
      return strain;
    };
    const leftAt = () => Math.min(buriedAt(), stirred, strainedAt());
    let melted: number | undefined;
    const meltedAt = () => {
      melted ??=
        bornOf(moon.physics).ice < 1
          ? Number.POSITIVE_INFINITY
          : (stagesOf(moon.physics, 0, prime, true).find(({ mass }) => mass <= 0)?.from ??
            Number.POSITIVE_INFINITY);
      return melted;
    };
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
      slant: null,
      plane: null,
      lean: null,
      sided: (beyond) =>
        beyond
          ? { slant: null, plane: parent, lean: gentle(moon.tip ?? 0) }
          : { slant: moon.tip, plane: null, lean: null },
      beat: drafts[parent].beat,
      shared: sharedNow(),
      apart,
      sprung: false,
      stream: null,
      gone: false,
      absent: replaced || left(first) || drafts[parent].absent || prime < sprung,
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
        return (
          !replaced &&
          time < leftAt() &&
          time >= sprung &&
          (freed === null || freed.at > time) &&
          !left(course(time)) &&
          time < meltedAt()
        );
      },
      pitch: null,
      berth: site.orbit,
      seed,
      ...(lot.planted === undefined ? {} : { planted: lot.planted }),
    };
    draft.trace = (time) => {
      const fate = course(time);
      return replaced || left(fate) || time >= leftAt() ? null : settledAt(fate);
    };
    draft.oval = ovalAt;
    draft.retold = () => {
      const stand = drafts[parent].setting;
      if (draft.setting !== null && stand !== null) {
        draft.setting = { ...draft.setting, record: told(stand.record) };
      }
    };
    if (shares) {
      draft.edge = SHARE_REST;
    }
    const rider = sway.seats.get(moon);
    if (rider !== undefined) {
      draft.rider = rider;
    }
    if (pullsAt !== undefined) {
      draft.pulls = pullsAt;
    }
    draft.aged = (age, last) => {
      if (replaced) {
        draft.absent = true;
        return;
      }
      const host = drafts[parent];
      const stand = host.setting;
      const share = smooth(MOON_FROM, 1, host.share);
      const fate = course(age);
      const orbit = settledAt(fate);
      const parted = lead === undefined ? null : drafts[lead].freed;
      const lost = Math.min(parted?.at ?? open, stirred, strainedAt());
      if (lost <= age) {
        draft.gone = true;
        draft.left = lost;
        return;
      }
      const early =
        share < BORN_SHARE ||
        (moon.shared !== null && age < GROWN_MOST) ||
        (moon.tip !== null && host.share < 1) ||
        age < sprung;
      if (stand === null || early || left(fate) || age >= buriedAt()) {
        draft.absent = true;
        return;
      }
      const past = stand.past === null ? null : { ...stand.past, lent: site.lent };
      const settingBy = (around: Physics) => ({
        ...stand,
        lent: stand.lent + lightAt(glowFrom(around), orbit),
        record: told(stand.record),
        past,
        course: stand.course === undefined ? undefined : followerOf(stand.course, moon.begun),
      });
      const pulls = pullsAt?.(age);
      const laidBy = (around: Physics, setting: Setting, walks: boolean) => {
        const place = { ...site, ...setting, around, orbit, pulls };
        return worn(shaped(lot, place, share, 0, null, walks), lot, share, age, [], around.mass);
      };
      const setting = settingBy(host.physics);
      const made = laidBy(host.physics, setting, last);
      const hosted = walkedOf(host);
      draft.walked = last ? null : onceOf(() => laidBy(hosted(), settingBy(hosted()), true));
      if (!remains(made)) {
        draft.absent = true;
        return;
      }
      const beside = lead === undefined ? null : drafts[lead].physics.year;
      draft.physics = beside === null ? made : { ...made, year: beside, day: beside, lock: 1 };
      draft.shared = sharedNow();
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
    const lesser = swayed(carrier, standing, false, false, 0, moon.begun ?? sway.born);
    const glimmer = glimmering(moon.physics, site.course?.done ?? 0, record);
    for (const [at, small] of moon.moons.entries()) {
      adopt(
        small,
        own,
        lesser,
        glimmer,
        record,
        !remains(small.physics),
        mixedOf(seed, DRAWS.moon, at),
      );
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
    turns: number[],
    riding: Chronicle,
  ) => {
    const sun = zone.sun;
    if (sun === null || moon.shared !== null) {
      return;
    }
    const { orbit: born, stretch: laid } = moon.site;
    const ovalAt = draft.oval ?? (() => laid);
    const { physics: held } = drafts[host];
    const share = Real.cbrt((held.mass + held.lost) / (3 * sun.physics.mass));
    const { mass, radius } = moon.physics;
    const pulled = { mass, radius, fluid: wrapped(moon.physics) };
    const farAt = (age: number) => {
      const fate = course(age);
      if (fate === undefined) {
        return born * (1 + ovalAt(age));
      }
      return fate.fell || fate.lost ? 0 : fate.orbit * (1 + ovalAt(age));
    };
    draft.loose = (age) => {
      if (draft.freed !== null || draft.gone) {
        return;
      }
      const torn = ({ orbit, stretch, time }: Mark) =>
        MOON_HOLD * share * orbit * (1 - stretch) < farAt(time);
      const plunges = plunging(trackFor(sun).born, moon.physics, farAt);
      const found = sinking.sinker.first(
        age,
        (point, star) => torn(point) || plunges(point, star),
        turns,
      );
      const ended = endedAt(host);
      const lifted =
        freedAt !== null &&
        freedAt <= age &&
        (found === null || freedAt < found.time) &&
        freedAt < ended;
      const drift = lifted ? sinking.sinker.at(freedAt) : null;
      const mark =
        drift === null ? found : { time: freedAt ?? 0, orbit: drift.orbit, stretch: drift.stretch };
      if (mark === null || ended <= mark.time || !draft.aboard?.(mark.time)) {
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
        distance: (time) => litReach(wide(time), own.at(time).stretch),
        stretch: (time) => own.at(time).stretch,
        year,
        month: year,
        lean: () => 0,
        beacons: zone.beacons,
        swing: null,
      });
      draft.aged = (moment, last) => {
        const ground = grounds.get(zone);
        const drift = own.at(moment);
        const reach = drift.orbit * (ground?.widened ?? 1);
        if (drift.fell !== null || ground === undefined) {
          draft.gone = true;
          draft.fell = drift.fell;
          return;
        }
        if (strayed(ground, reach, drift.stretch)) {
          draft.gone = true;
          return;
        }
        const spread = litReach(1, drift.stretch);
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
          course:
            moon.site.course === undefined ? undefined : followerOf(moon.site.course, moon.begun),
        };
        const here = {
          ...setting,
          around: ground.centre,
          orbit: reach,
          stretch: drift.stretch,
          tied: false,
          detail,
        };
        layBody(draft, last, (walks) =>
          worn(
            shaped(moon.lot, here, 1, 0, null, walks),
            moon.lot,
            1,
            moment,
            [],
            here.around.mass,
          ),
        );
        draft.absent = !remains(draft.physics);
        draft.beat = beatOf(draft.physics, ground.centre, setting.distance);
        draft.setting = setting;
        draft.share = 1;
      };
    };
  };
  let trojans = rare.next() < TROJAN_PLANETS;

  const laidZones: Array<
    Pick<Zoned, "pair" | "centre" | "stars" | "companion"> & {
      id: number;
      layout: Zoning;
      told: GivenZone;
    }
  > = [];
  const lay = (zone: Zone): { belts: Disk[]; row: Row[] } => {
    const star = zone.centre;
    const row: Row[] = [];
    const at = zoneAt.get(zone) ?? 0;
    const dice = diceOf(world, at);
    const laying =
      typeof laidFrom === "object"
        ? givenOf(zone, dice, laidFrom.zones[at] ?? { planets: [] }, prime, detail)
        : layoutOf(zone, dice, prime, detail, laidFrom);
    const planets: Placed[] = [];
    let placing = laying.next();
    while (!placing.done) {
      const placed = placing.value;
      planets.push(placed);
      const {
        kind,
        orbit,
        mass,
        dwarf,
        tied,
        laid,
        stretch,
        distance,
        site,
        pitch,
        lot,
        done,
        seed,
      } = placed;
      const heavy = heavyOf(mass);
      const grewAt = kind === "module" ? placed.born : undefined;
      const tilted = ownOf(seed, DRAWS.tilt);
      const steep = tilted.next() < 0.1;
      const drawnTilt = steep ? between(tilted, 0.5, 1.75) : MAX_TILT * tilted.next();
      const tilt = placed.tilt ?? drawnTilt;
      const sunk: { by: Sinking | null } = { by: null };
      const still = done + tiedFrom(orbit, star.mass, mass);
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
        const lockSeed = placed.lockSeed ?? Math.floor(lot.vigor * 0x7fffffff);
        const chance = createRandom(lockSeed ^ LOCK_SALT);
        return brakingOf({
          mass: bodied.mass,
          radius: bodied.radius,
          around: star.mass,
          orbit,
          rock: bodied.mass * bodied.rock,
          ...(lot.decay === undefined ? {} : { decay: lot.decay }),
          ...(lot.thorium === undefined ? {} : { thorium: lot.thorium }),
          ...(lot.potassium === undefined ? {} : { potassium: lot.potassium }),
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
      let seenAt = Number.NaN;
      let seenBy: Sinking | null = null;
      let seenBraking: Braking | null = null;
      let seenMost = placed.most;
      let seen: Pick<Drift, "orbit" | "stretch"> = { orbit, stretch };
      const driftAt = (time: number): Pick<Drift, "orbit" | "stretch"> => {
        const { by } = sunk;
        if (
          seenAt !== time ||
          seenBy !== by ||
          seenBraking !== braking ||
          seenMost !== placed.most
        ) {
          const drift = by?.sinker.at(time) ?? braking?.at(time) ?? { orbit, stretch };
          seen =
            drift.stretch <= placed.most ? drift : { orbit: drift.orbit, stretch: placed.most };
          seenAt = time;
          seenBy = by;
          seenBraking = braking;
          seenMost = placed.most;
        }
        return seen;
      };
      const lockAt = (time: number) =>
        flowing ? fluidLock(driftAt(time).stretch) : (braking?.at(time).lock ?? 1);
      const wideAt = (time: number, drawn: number) =>
        drawn * (zone.centre.mass / zone.shine(time).mass);
      const year = (time: number) =>
        yearOf(wideAt(time, driftAt(time).orbit), zone.shine(time).mass);
      const boundAt = (time: number, drawn: number) =>
        drawn < tiedReach(star.mass, Math.max(0, time - done)) * heavy;
      const heldFrom = (sinker: Sinker | null) => {
        if (sinker === null || zone.sun === null || still <= zone.dawn) {
          return still;
        }
        const { main } = trackFor(zone.sun);
        const reach = NODE_REACH * Math.max(age, prime);
        const until = Math.min(still, reach > main ? NODE_REACH * READ_MOST : main);
        const bound = sinker.first(until, (at) => boundAt(at.time, at.orbit));
        const falls = still <= READ_MOST && sinker.at(still).fell !== null;
        return bound?.time ?? (falls ? Number.POSITIVE_INFINITY : still);
      };
      const gaseous = wrapped({ mass, ...sharesOf(lot.gas, lot.damp, lot.metal) });
      const leastAt = (time: number): number => {
        const heft = mass * grownShare(course, time);
        const gas = heft === mass ? lot.gas : grownGasOf(lot.gas, heft, mass);
        const drift = driftAt(time);
        const frame = framed(
          { ...lot, mass: heft, gas },
          {
            ...site,
            star: { ...star, glow: zone.shine(time).glow, age: time },
            distance: litReach(wideAt(time, drift.orbit), drift.stretch),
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
          const tight = grown >= BORN_SHARE && before < quickest * Real.pow(grown, -TIGHT);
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
            return litReach(wideAt(time, then.orbit), then.stretch);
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
          Number.isFinite(from) ? changedAt(free, from, "held", { lock: lockAt }) : free,
        );
        return spin === null ? told : turning(told, lot, spin, month);
      };
      const shining = (time: number) => zone.shine(time).mass > 0;
      const kneadsAt = (time: number) =>
        braking === null || flowing
          ? undefined
          : kneadsOf(
              braking,
              braking.from,
              time,
              (when) => {
                if (!shining(when)) {
                  return null;
                }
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
          distance: litReach(drift.orbit, drift.stretch),
          ...(tied ? { pulls: kneadsAt(prime) } : {}),
        };
      };
      const stood = standing();
      const airborne = lot.gas >= GAS_BEARING;
      const grownAt = (time: number) => {
        const part = Math.min(1, time / done);
        return airborne ? Real.pow(part, 3) : part;
      };
      const course: Course = {
        done,
        ...(placed.begun === undefined ? {} : { born: placed.begun }),
        airborne,
        dawn: zone.dawn,
        ...(airborne || lot.mass < FLASH_LEAST * EARTH_MASS ? { steam: 0 } : { melts: true }),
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
      const pulled = {
        mass: planet.mass,
        radius: planet.radius,
        fluid,
        ...(fluid
          ? {
              width: (time: number) => Math.max(planet.radius, leastWidth(planet, time)),
            }
          : {}),
      };
      const track = zone.sun === null ? null : trackFor(zone.sun);
      const drawnIn = track === null ? null : sinkerOf(track, pulled, orbit, stretch);
      const held = heldFrom(drawnIn);
      const tide = placed.tide ?? tideFor({ ...planet, day: lot.free ?? planet.day });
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
      const frameAt = (time: number) => {
        const drift = driftAt(time);
        return framed(lot, {
          ...site,
          star: { ...star, glow: zone.shine(time).glow, age: time },
          distance: litReach(wideAt(time, drift.orbit), drift.stretch),
          lent: zone.beacons.reduce(
            (sum, { glow, far }) => sum + lightAt(glow(time), far(time)),
            0,
          ),
          course,
        }).radius;
      };
      const births = (placed.moons ?? []).flatMap(({ begun }) =>
        begun !== undefined && begun > done ? [begun] : [],
      );
      const widths = gaseous
        ? [...new Set([...shownFrom(done), ...births])]
            .sort((left, right) => left - right)
            .filter(shining)
            .map((from) => ({ from, radius: frameAt(from) }))
        : [];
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
        aboard: (time) => grownAt(time) >= BORN_SHARE,
        pitch,
        seed,
        ...(placed.own === undefined ? {} : { own: placed.own }),
        ...(widths.length === 0 ? {} : { widths }),
        ...(lot.planted === undefined ? {} : { planted: lot.planted }),
      };
      const listed = done * (airborne ? Real.cbrt(BORN_SHARE) : BORN_SHARE);
      const engulfs = (time: number) => {
        const owner = owners.get(zone);
        if (owner === undefined) {
          return false;
        }
        const phase = careers.get(owner)?.phase(time) ?? null;
        const swell =
          phase?.swell ?? starAt(owner.physics.mass, time, owner.vigor, owner.luck).radius;
        const near = driftAt(time).orbit * (1 - legAt(record, time).stretch(time));
        return near < SWALLOWED * swell;
      };
      let engulfed: number | null | undefined;
      const engulfedAt = (): number | null => {
        if (engulfed !== undefined) {
          return engulfed;
        }
        engulfed =
          sinking !== null || age < listed
            ? null
            : firstOf(sweepTo(Math.max(listed, YEAR), age, ends), engulfs, HOLD_HALVINGS);
        return engulfed;
      };
      draft.path = {
        from: listed,
        at: (time) => {
          const drift = sinking?.sinker.at(time) ?? { ...driftAt(time), fell: null };
          const taken = engulfedAt();
          return {
            orbit: drift.orbit,
            stretch: legAt(record, time).stretch(time),
            fell: drift.fell ?? (taken !== null && taken <= time ? taken : null),
          };
        },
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
          const { mass, radius, glow, disks } = draft.physics;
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
              laid: kid.absent ? 0 : kid.physics.mass + kid.physics.lost,
              belt: null,
            }));
          const centre = grounds.get(zone)?.centre.mass ?? star.mass;
          const shown = here.orbit * (1 - here.stretch);
          const reach = CRADLE_REACH * hillOf(Math.min(grewAt ?? shown, shown), mass, centre);
          const cradle = nebulaOf({
            inner: CRADLE_NEAR * radius,
            outer: reach,
            reach,
            centre: mass,
            frost: frostOf(Math.max(glow, glowFrom(draft.physics))),
            age: (age * GROWN_MOST) / done,
            airy: GROWN_MOST,
            stations,
          })
            .filter((disk) => disk.gas > 0)
            .map((disk) => ({
              ...disk,
              ice:
                lot.beyond && (grewAt ?? distance) > frostOf(star.glow) * iceReachOf(draft.physics)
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
        kind,
        orbit,
        stretch,
        now: orbit,
        round: stretch,
        mass: born.mass,
        dwarf,
        whole: done,
        rocky: !airborne,
      };
      row.push(mine);
      draft.aged = (age, last) => {
        const { lost } = draft;
        const taken = engulfedAt();
        if (lost !== undefined && lost.at <= age && (taken === null || lost.at <= taken)) {
          draft.gone = true;
          draft.fell = lost.fell ? lost.at : null;
          return;
        }
        if (taken !== null && taken <= age) {
          draft.gone = true;
          draft.fell = taken;
          return;
        }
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
        if (ground === undefined || strayed(ground, reach, round)) {
          draft.gone = true;
          return;
        }
        const part = Math.min(1, age / done);
        const share = grownAt(age);
        const clear = ground.young ? STAR_CLEARANCE * ground.centre.radius : 0;
        if (share < BORN_SHARE || now * (1 - round) < clear) {
          draft.absent = true;
          return;
        }
        fed = part < 1 && airborne ? (3 * Real.pow(part, 2) * lot.mass) / done : 0;
        const centre = ground.centre.mass;
        mine.round = round;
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
          const ladder = mine.kind === "ladder" && inner.kind === "ladder";
          if (
            mine.dwarf
              ? far <= held
              : ladder
                ? now * (1 - round) >= far + wedge * (inner.now + now)
                : !crowdedOf(inner, mine, star.mass, centre)
          ) {
            break;
          }
          if (inner.mass >= mine.mass) {
            draft.gone = true;
            return;
          }
          inner.draft.gone = true;
        }
        const spread = litReach(1, round);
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
        const [stand, feeding, torn] = [here, fed, turned.torn(age)];
        layBody(draft, last, (walks) =>
          worn(
            shaped(lot, stand, share, feeding, null, walks),
            lot,
            share,
            age,
            torn,
            stand.around.mass,
          ),
        );
        draft.tide = wrapped(draft.physics) ? (tided?.(draft.physics.day) ?? tide) : null;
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
        const since = ({ from, unit }: Spell, time: number) => Math.max(0, time - from) / unit;
        const around = (spell: Spell, time: number): [from: number, to: number] => [
          since(spell, time / SWEEP_WIDE),
          since(spell, time * SWEEP_WIDE),
        ];
        const distance = (time: number) => distanceAt(calm, time);
        const stretch = (time: number) => legAt(calm, time).stretch(time);
        let swung = calm;
        let most = 0;
        for (const [at, spell] of spells.entries()) {
          const { from, swept } = spell;
          const until = spells[at + 1]?.from ?? age;
          const ovalAt = (time: number) =>
            Math.sqrt(1 - Real.pow(swept.mean(...around(spell, time)), -2));
          swung = changedAt(swung, from, "swings", {
            distance: (time) => distance(time) / Math.sqrt(gainOf(stretch(time), ovalAt(time))),
            stretch: ovalAt,
            swing: {
              oval: (time) => swept.oval(since(spell, time)),
              ends: (time) => swept.ends(...around(spell, time)),
            },
          });
          most = Math.max(most, swept.ends(0, since(spell, until)).most);
        }
        const holds = spells.map((spell, at) => ({
          ...spell,
          until: spells[at + 1]?.from ?? Number.POSITIVE_INFINITY,
          centre: zone.shine(spell.from).mass,
        }));
        draft.narrowest = (time) =>
          holds.reduce((least, spell) => {
            const { from, until, swept, centre } = spell;
            if (from > time) {
              return least;
            }
            const widest = swept.most(0, since(spell, Math.min(time, until)));
            const near = ((orbit * star.mass) / centre) * (1 - widest);
            return Math.min(least, hillOf(near, birth.mass, centre));
          }, Number.POSITIVE_INFINITY);
        if (draft.gone || draft.absent) {
          here = { ...here, record: swung };
          draft.setting = { ...setting, record: swung };
          return;
        }
        const near = litReach(mine.now, most);
        const { past } = here;
        here = {
          ...here,
          stretch: now,
          distance: litReach(here.orbit, now),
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
          here.around.mass,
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
        {
          random: ownOf(seed, DRAWS.moons),
          turns: ownOf(seed, DRAWS.moonTurns),
          rare: ownOf(seed, DRAWS.rare),
        },
        course,
        detail,
        zone.cloud,
        lot,
        placed.moons,
      );
      const hold = hillOf(orbit * (1 - stretch), birth.mass, star.mass);
      const swollenAt = (begun: number | undefined) =>
        MOON_CLEAR *
        (begun === undefined ? (widths[0]?.radius ?? planet.radius) : lastWidth(begun));
      const fits = ({ shared, site, physics, apart, begun }: Kin) => {
        if (!remains(physics)) {
          return false;
        }
        const { orbit: far, stretch: oval } = shared?.lead.site ?? site;
        if (!(shared?.lead.apart ?? apart) && far * (1 - oval) < swollenAt(begun)) {
          return false;
        }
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
        ...(widths.length === 0 ? {} : { wide: (time: number) => radiusThen(widths, time) }),
      };
      const lastWidth = (time: number) =>
        widths.length === 0 ? planet.radius : radiusThen(widths, time);
      const widthAt = (time: number) => (shining(time) ? frameAt(time) : lastWidth(time));
      const clears = (time: number, far: number) =>
        far >= MOON_CLEAR * (gaseous ? widthAt(time) : bearer.stages[stageAt(bearer, time)].radius);
      const swayOf = (moons: Kin[]) =>
        swayed(bearer, moons.filter(fits), true, lying, since, done, alone, tied ? 0 : tilt);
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
      const full = chained || kept.length === moons.length ? bare : swayOf(moons);
      const { widths: spans = [{ from: 0, radius: draft.physics.radius }] } = draft;
      const standsAt = (time: number) => (moon: Kin) => {
        const fate = full.at(time).get(moon);
        return (
          fits(moon) &&
          fate !== undefined &&
          !(fate.fell || fate.lost) &&
          buriedFrom(
            full.born,
            spans,
            nearestOf(full, moon, full.paths[full.riders.indexOf(moon)]),
          ) > time
        );
      };
      const ousted = new Set(
        chained ? [] : moons.filter((moon) => oustedBy(moon, standsAt(since))),
      );
      const sway = ousted.size === 0 ? full : swayOf(moons.filter((moon) => !ousted.has(moon)));
      if (sway.lead !== null) {
        const { lead, month } = sway;
        record = recordNow(held, sway.spin, (time) => month(lead, time));
        draft.spin = sway.spin;
        here = { ...here, record };
        draft.setting = draft.setting && { ...draft.setting, record };
      }
      const { radiant: _, ...unlit } = natal;
      const { heat: shown, radiant } = draft.physics;
      const lit = radiant === undefined ? {} : { radiant };
      const shimmer = glimmering({ ...unlit, heat: shown, ...lit }, done, record);
      for (const [slot, moon] of moons.entries()) {
        const replaced = (chained && moon.stray) || !fits(moon) || ousted.has(moon);
        adopt(moon, id, sway, shimmer, record, replaced, mixedOf(seed, DRAWS.moon, slot));
        const at = adopted.get(moon);
        if (sinking !== null && at !== undefined && !replaced) {
          const led = moon.shared?.lead ?? moon;
          const course = (time: number) => sway.at(time).get(led);
          const riding = drafts[at].setting?.record ?? moon.site.record;
          const way = sway.paths[sway.riders.indexOf(led)];
          const turns = (way?.pieces ?? []).map(({ from }) => from);
          loosen(drafts[at], moon, id, zone, sinking, course, sway.freed(led), turns, riding);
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
        const glowing = glowFrom(planet);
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
          cloud: zone.cloud,
        };
        const seedling = lotOf(GATHERED * heaviest, perch, ownOf(seed, DRAWS.sprout), true);
        const whole = shaped(seedling, perch);
        const make = chained ? sharesOf(0, rim.ice, seedling.metal) : whole;
        const grains = new Map<number, number>();
        const grainOf = (mass: number) => {
          const known = grains.get(mass) ?? densityOf(mass, radiusOf(mass, make));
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
            return fate === undefined || fate.fell || fate.lost || time < (moon.begun ?? sway.born)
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
        const loosed = (
          sprig: Draft,
          spotAt: (time: number) => number | null,
          body: Pick<Physics, "mass" | "radius">,
        ) => {
          const sun = zone.sun;
          if (sinking === null || sun === null) {
            return;
          }
          sprig.loose = (age) => {
            const { fell } = drafts[id];
            if (sprig.gone || (fell === null && !drifted(sinking.sinker.at(age), sinking))) {
              return;
            }
            const plunges = plunging(trackFor(sun).born, body, (time) => spotAt(time) ?? 0);
            const dive = sinking.sinker.first(age, plunges);
            if (dive !== null && dive.time < endedAt(id) && sprig.aboard?.(dive.time)) {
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
                    ? girth + (0.5 * physics.mass * Real.pow(physics.orbit, 2)) / natal.mass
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
          const apartOf = (one: number, other: number) =>
            (CHAIN_APART * Real.cbrt((one + other) / (3 * natal.mass))) / 2;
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
          const walkers: Walker[] = [];
          const ground = groundOf(steadily(record));
          const made = links.map((link, at) => {
            const level = levelOf(link, link.born);
            const inside = lying && link.orbit < level;
            const stuff = {
              ...whole,
              ...make,
              mass: link.mass,
              radius: radiusOf(link.mass, make),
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
              damping: dampingOf(stuff, ground),
              lean: leanOf(tied ? 0 : tilt, 0, level),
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
            walkers.push({ physics: stuff, ground, from: link.born });
            return path;
          });
          const train = walkedTrain(
            bearer,
            gathered.map((path) => path.rider),
            walkers,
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
            const none = sprigOf(whole, null);
            none.aged = () => {
              none.absent = true;
            };
            drafts.push(none);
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
              const lent = stand.lent + lightAt(glowFrom(around), orbit);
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
              pulls: Pull[] | undefined,
              walks: boolean,
            ): Physics => {
              const lying = { ...setting, around, orbit, stretch: 0, tied: false, detail, pulls };
              return { ...shaped(matter, lying, 1, 0, null, walks), disks: [] };
            };
            const opening = spotOf(at, prime);
            const start = settingOf(
              { star, distance, lent: zone.lent, record, past: null },
              planet,
              opening ?? link.orbit,
            );
            const member = sprigOf(
              laid(start, planet, opening ?? link.orbit, pullsAt?.(prime), true),
              at === 0 ? null : chain,
            );
            member.absent = opening === null;
            member.berth = link.orbit;
            member.sprout = opening === null ? null : { ...link, orbit: opening, turn: 1 };
            member.setting = start;
            member.sided = (beyond) => ({
              slant: null,
              plane: beyond ? id : null,
              lean: beyond ? 0 : null,
            });
            member.aboard = (time) => {
              const spot = spotOf(at, time);
              return spot !== null && clears(time, spot);
            };
            member.trace = (time) => spotOf(at, time);
            const rider = trails[at]?.rider;
            if (rider !== undefined) {
              member.rider = rider;
              member.oval = (time) =>
                trail === null ? 0 : ovalOf(bearer, trail, sway.crowd, time);
            }
            if (pullsAt !== undefined) {
              member.pulls = pullsAt;
            }
            loosed(member, (time) => spotOf(at, time), {
              mass: link.mass,
              radius: radiusOf(link.mass, make),
            });
            member.retold = () => {
              const { physics, setting: stand } = drafts[id];
              const orbit = member.sprout?.orbit ?? link.orbit;
              if (member.setting !== null && stand !== null) {
                const { record } = settingOf(stand, physics, orbit);
                member.setting = { ...member.setting, record };
              }
            };
            member.aged = (age, last) => {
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
              const pulls = pullsAt?.(age);
              const hosted = walkedOf(host);
              member.physics = laid(setting, host.physics, spot, pulls, last);
              member.walked = last
                ? null
                : onceOf(() => laid(settingOf(stand, hosted(), spot), hosted(), spot, pulls, true));
              member.sprout = { ...link, orbit: spot, turn: 1 };
              member.beat = host.beat;
              member.setting = setting;
            };
            drafts.push(member);
          }
        } else {
          const gathering = { edge, grain: grainOf, turn, wear: lot.wear };
          const turns = feeds(open).map((first) => cycleOf(bearer, first, gathering, sway.spin));
          const fed = turns.flatMap((each) => each.feeds);
          const shown = shownOf(turns.flatMap((each) => each.moons));
          turned.torn = (age) => fed.filter(({ at }) => at <= age);
          const parked = (moon: Sprung | null, time: number): Sprung | null => {
            if (moon === null) {
              return null;
            }
            let orbit = moon.orbit;
            for (const other of crowdAt(time)) {
              const wedge =
                (RIM_CLEAR * MOONS_APART * Real.cbrt((moon.mass + other.mass) / (3 * natal.mass))) /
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
          for (const [slot, moon] of (shown.length > 0 ? shown : [null]).entries()) {
            const stream = slot === 0 ? null : createRandom(mixedOf(seed, DRAWS.sprout, slot));
            const kind = stream === null ? seedling : { ...seedling, vigor: stream.next() };
            const grown = ({ mass, orbit }: Sprung, at: Site, walks: boolean) => {
              const own = { ...kind, mass, gas: grownGasOf(kind.gas, mass, kind.mass) };
              return { ...shaped(own, { ...at, orbit }, 1, 0, null, walks), disks: [] };
            };
            const ringed = (time: number): Sprung | null => {
              if (moon === null || time < moon.born || time >= moon.end) {
                return null;
              }
              const { mass, born, turn, path } = moon;
              return parked({ mass, born, turn, orbit: fateOf(bearer, path, time).orbit }, time);
            };
            const first = ringed(prime);
            const told = first === null ? perch.record : steadily(bared, first.mass, first.orbit);
            const sprig = sprigOf(
              first === null
                ? whole
                : grown(
                    first,
                    {
                      ...perch,
                      lent: zone.lent + lightAt(glowing, first.orbit),
                      record: told,
                    },
                    true,
                  ),
              stream,
            );
            sprig.later = slot > 0;
            sprig.setting = sprig.setting && { ...sprig.setting, record: told };
            sprig.absent = first === null;
            sprig.berth = edge;
            sprig.sprout = first;
            sprig.aboard = (time) => {
              const now = ringed(time);
              return now !== null && clears(time, now.orbit);
            };
            sprig.trace = (time) => ringed(time)?.orbit ?? null;
            if (moon !== null) {
              const { mass } = moon;
              loosed(sprig, (time) => ringed(time)?.orbit ?? null, {
                mass,
                radius: radiusOf(mass, whole),
              });
            }
            const toldBy = (host: Chronicle, { born, mass }: Sprung) =>
              perchedOn(host, born, mass, shimmer(host), (time) => ringed(time)?.orbit ?? edge);
            sprig.retold = () => {
              const { setting: stand } = drafts[id];
              const { setting, sprout } = sprig;
              if (setting !== null && stand !== null && sprout !== null) {
                sprig.setting = { ...setting, record: toldBy(stand.record, sprout) };
              }
            };
            sprig.aged = (age, last) => {
              if (moon !== null && age >= moon.end) {
                sprig.gone = true;
                sprig.left = moon.end;
                return;
              }
              const host = drafts[id];
              const stand = host.setting;
              const now = ringed(age);
              const early = smooth(MOON_FROM, 1, host.share) < 1;
              const deep = now !== null && now.orbit < MOON_CLEAR * host.physics.radius;
              if (stand === null || early || now === null || deep) {
                sprig.absent = true;
                return;
              }
              const past = stand.past === null ? null : { ...stand.past, lent: perch.lent };
              const course =
                stand.course === undefined ? {} : { course: bornAt(stand.course, now.born) };
              const settingBy = (around: Physics) => ({
                ...stand,
                ...course,
                lent: stand.lent + lightAt(glowFrom(around), now.orbit),
                record: toldBy(stand.record, now),
                past,
              });
              const setting = settingBy(host.physics);
              const hosted = walkedOf(host);
              sprig.physics = grown(now, { ...perch, ...setting, around: host.physics }, last);
              sprig.walked = last
                ? null
                : onceOf(() => {
                    const around = hosted();
                    return grown(now, { ...perch, ...settingBy(around), around }, true);
                  });
              sprig.sprout = now;
              sprig.beat = host.beat;
              sprig.setting = setting;
            };
            drafts.push(sprig);
          }
        }
      }
      const { lead } = sway;
      draft.physics = worn(draft.physics, lot, 1, prime, turned.torn(prime), star.mass);
      draft.tide = tided?.(draft.physics.day) ?? tide;
      if (lead !== null) {
        turned.held = (age) => sway.at(age).get(lead)?.held === true;
        turned.lead = adopted.get(lead) ?? 0;
        draft.held = !tied && turned.held(prime) ? turned.lead : null;
      }
      const retinue = moons.reduce((sum, moon) => sum + weightOfKin(moon), born.mass);
      mine.mass = retinue;
      const circling = yearOf(orbit, star.mass + planet.mass);
      if (trojans && mass >= TROJAN_HOST && circling >= TROJAN_SLOW) {
        trojans = false;
        const paired = ownOf(seed, DRAWS.trojan);
        const light = planet.mass * decades(paired, TROJAN_MASS[0], TROJAN_MASS[1]);
        const twin = lotOf(Math.max(TROJAN_LEAST, light), site, paired, false);
        const slowed = turnedAlone(twin, flowing ? bidAt(1) : bid);
        const faced = (site: Posted): Posted => ({
          ...site,
          record: turning(flowing ? facingOf(site.record) : site.record, twin, slowed),
        });
        const own = faced({ ...stood, course, record });
        const made = worn(shaped(twin, own), twin, 1, prime, [], star.mass);
        const other = {
          ...made,
          year: planet.year,
          day: tied ? planet.year / (made.lock ?? 1) : made.day,
        };
        const part = (planet.mass + other.mass) / star.mass;
        const side = paired.next() < 0.5 ? 1 : -1;
        const sway = between(paired, TROJAN_SWAY[0], TROJAN_SWAY[1]);
        const sharer: Draft = {
          ...draft,
          physics: other,
          tide: tideFor(other),
          tilt: MAX_TILT * paired.next(),
          seed: mixedOf(seed, DRAWS.trojan),
          beat: beatOf(other, star, distance),
          shared: { ...trojan(side, sway, part, planet.year), with: id },
          apart: true,
          sinking: null,
          fell: null,
          setting: draft.setting === null ? null : { ...draft.setting, record: own.record },
        };
        sharer.retold = () => {
          if (sharer.setting !== null) {
            sharer.setting = { ...sharer.setting, record: faced(here).record };
          }
        };
        sharer.aged = (age, last) => {
          sharer.absent = age < GROWN_MOST;
          const own = faced(here);
          const bare = shaped(twin, own, 1, 0, null, last);
          const fresh = worn(bare, twin, 1, age, [], here.around.mass);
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
      }
      placing = laying.next(mine.mass);
    }
    const layout = placing.value;
    const centre = { mass: star.mass, orbit: star.orbit };
    const { pair, stars, companion } = zone;
    const told = { ...layout, planets: planets.map(plainOf) };
    laidZones.push({ id: zone.around, pair, centre, stars, companion, layout, told });
    zone.scattered = layout.scattered;
    for (const at of layout.belted) {
      belted.add(row[at].draft);
    }
    const stirred = stirredHeight(
      Math.max(0, ...row.map(({ draft }) => draft.physics.mass)),
      zone.centre.mass,
    );
    const belts = layout.belts.map(({ inner, outer, middle, ice, mass }) =>
      diskOf(inner, outer, ice, { mass, stirred, wear: wearOf(middle, zone.centre.mass, prime) }),
    );
    return { belts, row };
  };

  const gather = (star: Star, hold: number, bound: number, held: Mate | null): Gathered => {
    const spin = youngSpins.next();
    const within = [star, ...star.kin].map((_, level) => [
      star,
      ...star.kin.slice(0, level).flatMap(starsOf),
    ]);
    const laid = spans(star, hold, held);
    const gases = laid.map((span, level) => {
      const glow = glowsOf(within[level], litOf, metals);
      const lit = { mass: span.centre.mass, glow, ...windingOf(within[level], litOf, metals) };
      return gasDiskOf(lit, cloud, gassy, spin, span.mate);
    });
    for (const [level, { centre, before, next }] of laid.entries()) {
      const closing = Math.min(bound, quickOf(before), quickOf(next));
      const end = Math.min(closing, gases[level].end);
      for (const one of within[level]) {
        freed.set(one, one.freed ?? Math.max(end, freed.get(one) ?? 0));
      }
      if (next !== null) {
        const { orbit, stretch } = next.physics;
        const mate = { mass: centre.mass, orbit, stretch };
        gather(next, roomOf(centre.mass, next), quickOf(next), mate);
      }
    }
    const made = { within, laid, gases };
    gathered.set(star, made);
    return made;
  };

  const emit = (
    star: Star,
    parent: number | null,
    hold: number,
    lent: number,
    lamps: Beacon[],
    bound: number,
    held: Mate | null,
    apart: number,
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
    const { within, laid, gases } = gathered.get(star) ?? gather(star, hold, bound, held);
    const freedOf = (one: Star) => freed.get(one);
    const centres = within.map((stars, level) =>
      shineOf(stars, litOf, metals, (time) => time < gases[level].end, freedOf),
    );
    const fars = star.kin.map((far, level) => {
      const shine = shineOf(starsOf(far), litBy, metals, undefined, freedOf);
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
    for (const [level, span] of laid.entries()) {
      const plane =
        span.before === null || inside === null ? (parent === null ? "system" : "equator") : inside;
      const gas = gases[level];
      const closing = Math.min(bound, quickOf(span.before), quickOf(span.next));
      const companion = star.kin.slice(level).find(stellar)?.physics.orbit ?? apart;
      const zone: Zone = {
        scattered: false,
        centre: span.centre,
        stars: within[level].map(({ physics }) => physics.mass),
        around: id,
        inner: span.inner,
        floor: span.before === null ? FLOOR_SHARE * span.inner : span.inner,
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
        airy: Math.min(closing, gas.end),
        closing,
        gas,
        shine: centres[level],
        marks: [
          ...marksOf(within[level], 0, metals),
          ...lateMarks(within[level]),
          ...jumpsOf(starsOf(root)).flatMap(eventful),
        ],
        cloud,
        companion: Number.isFinite(companion) ? companion : null,
        lesser: parent !== null && level === 0,
        pair: span.before !== null,
      };
      zoneAt.set(zone, zoneAt.size);
      owners.set(zone, star);
      const { belts, row } = lay(zone);
      post.zones.push(zone);
      post.belts.push(belts);
      post.rows.push(row);
      if (span.next !== null) {
        const { stretch, orbit } = span.next.physics;
        const room = roomOf(span.centre.mass, span.next);
        const given = lightAt(span.centre.glow, wideOf(span.next.physics)) + beyond(level + 1);
        const centre = {
          glow: (time: number) => zone.shine(time).glow,
          far: fars[level].far,
          slant: 0,
        };
        const giving = [...beaconsFrom(level + 1), centre];
        inside = emit(
          span.next,
          id,
          room,
          given,
          giving,
          quickOf(span.next),
          { mass: span.centre.mass, orbit, stretch },
          stellar(star) ? orbit : apart,
        );
      }
    }
    const belts = post.belts.flat().sort((left, right) => left.inner - right.inner);
    drafts[id].physics = { ...drafts[id].physics, disks: belts };
    return id;
  };
  gather(root, open, Number.POSITIVE_INFINITY, null);
  emit(root, null, open, 0, [], Number.POSITIVE_INFINITY, null, Number.POSITIVE_INFINITY);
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
      if (born < STAR_LEAST) {
        const day = dwarfTurn(born, moment, star.luck, gains);
        draft.physics = { ...physics, day };
        continue;
      }
      const phase = careers.get(star)?.phase(moment) ?? null;
      const end = freed.get(star);
      const day =
        phase === null
          ? starTurn(born, moment, lifeOf(born, moment), star.luck, gains, endingOf(born), 0, end)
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

  const partedAt = (draft: Draft): number => {
    const left = draft.gone ? (draft.fell ?? draft.left ?? open) : open;
    const hosts = [draft.parent, draft.shared?.with ?? null].filter((id) => id !== null);
    return Math.min(draft.freed?.at ?? open, left, ...hosts.map((id) => partedAt(drafts[id])));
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
  const strewn = (post: Post, age: number, held = 0): Disk[] =>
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
            ...kept
              .filter(({ draft }) => !draft.absent)
              .map(({ draft }) => draft.physics.mass + draft.physics.lost),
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
              laid: draft.absent ? 0 : draft.physics.mass + draft.physics.lost,
              belt: null,
            })),
          ...post.belts[level].map((belt) => ({
            orbit: Math.sqrt(belt.inner * belt.outer),
            share: 0,
            mass: 0,
            laid: 0,
            belt,
          })),
        ];
        const cloud = {
          inner: Math.max(
            zone.inner,
            ground.young ? STAR_CLEARANCE * ground.centre.radius : 0,
            rimOf(ground.centre.glow),
            blinding ? frostOf(zone.centre.glow) : 0,
            level === 0 ? held / widened : 0,
          ),
          outer: Math.min(zone.outer, DISK_REACH * OUTER_EDGE * lit),
          reach: DISK_REACH * OUTER_EDGE * lit,
          centre: zone.centre.mass,
          frost: frostOf(zone.centre.glow),
          age,
          airy: zone.airy,
          stations,
          feed: zone.gas.feedAt(age),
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
  const draws = drafts.map((draft) => {
    const marked = draft.stream ?? (draft.sprung ? sprout : draft.apart ? rare : marks);
    const own = draft.seed === undefined ? null : ownOf(draft.seed, DRAWS.spun);
    const spun = draft.stream ?? own ?? (draft.sprung ? sprout : draft.apart ? rare : turns);
    const lucky = Math.floor(marked.next() * 0x7fffffff);
    const named = draft.sprung ? "" : name(marked);
    const placed =
      draft.parent === null || draft.shared !== null ? 0 : trim(2 * Math.PI * marked.next());
    const node = 2 * Math.PI * spun.next();
    const apse = 2 * Math.PI * spun.next();
    const swing = 2 * Math.PI * spun.next();
    const beside = draft.shared === null ? null : trim(2 * Math.PI * (own ?? rare).next());
    return { own: lucky, named, placed, node, apse, swing, beside };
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
  const minorOf = ({ orbit, stretch }: Pick<Physics, "orbit" | "stretch">) =>
    orbit * Math.sqrt(1 - Real.pow(stretch, 2));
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
    ].sort(
      (left, right) => right.mass / Real.pow(right.reach, 3) - left.mass / Real.pow(left.reach, 3),
    )[0];
  };
  const massThen = (stars: Star[], time: number) =>
    stars.reduce((sum, star) => sum + (litBy(star, time)?.mass ?? star.physics.mass), 0);
  const bondThen = (host: Star, level: number, time: number) => {
    const bond = level === 0 ? pairings.get(host)?.at(time) : undefined;
    if (bond !== undefined) {
      return bond;
    }
    const { orbit, stretch } = host.kin[level].physics;
    const within = [host, ...host.kin.slice(0, level + 1).flatMap(starsOf)];
    const born = within.reduce((sum, star) => sum + star.physics.mass, 0);
    return { orbit: (orbit * born) / massThen(within, time), stretch };
  };
  const bornPullerOf = (star: Star, at: number, born: number) => {
    const first = star.kin[0];
    const companion = first === undefined ? undefined : posts.get(first)?.id;
    const host = hostOf.get(star);
    const parent = drafts[at].parent;
    const pullers = [
      ...(first === undefined || companion === undefined
        ? []
        : [
            {
              id: companion,
              plane: orbitOf(companion),
              mass: (time: number) => massThen(starsOf(first), time),
              reach: (time: number) => minorOf(bondThen(star, 0, time)),
            },
          ]),
      ...(host === undefined || parent === null
        ? []
        : [
            {
              id: parent,
              plane: orbitOf(at),
              mass: (time: number) => massThen([host], time),
              reach: (time: number) => minorOf(bondThen(host, host.kin.indexOf(star), time)),
            },
          ]),
    ];
    const pullBy = ({ mass, reach }: (typeof pullers)[number]) =>
      mass(born) / Real.pow(reach(born), 3);
    return pullers.sort((left, right) => pullBy(right) - pullBy(left))[0];
  };
  const thereAt = ({ path, lost, left }: Draft, time: number) => {
    if (
      path === undefined ||
      time < path.from ||
      Math.min(lost?.at ?? open, left ?? open) <= time
    ) {
      return null;
    }
    const drift = path.at(time);
    return drift.fell === null ? drift : null;
  };
  const swayedAt = (axis: Vector, { from, start, unit, relativity }: Spell, time: number) =>
    relativity === null
      ? { ...start, widest: Math.sqrt(dot(start.e, start.e)), period: null }
      : swung(start, axis, relativity, (time - from) / unit);
  const cyclerOf = (star: Star, post: Post) => {
    const zone = post.zones[0];
    const puller =
      zone === undefined || age <= zone.airy ? undefined : bornPullerOf(star, post.id, zone.airy);
    if (zone === undefined || puller === undefined) {
      return null;
    }
    const midplane = midplanes.get(post.id) ?? { slant: 0, node: 0 };
    const disk = poleAt(midplane.slant, midplane.node);
    const axis = poleAt(puller.plane.slant, puller.plane.node);
    const level = dot(axis, disk);
    if (Real.pow(level, 2) >= CYCLE_WINDOW) {
      return null;
    }
    const host = star.physics;
    const line = normalize(cross(axis, disk));
    const across = cross(disk, line);
    const startOf = (planet: Draft, stretch: number) => {
      const { apse } = draws[index.get(planet) ?? -1];
      const least = Math.max(stretch, CYCLE_LEAST);
      return {
        j: mixed([disk, Math.sqrt(1 - Real.pow(least, 2))]),
        e: mixed([line, least * Real.cos(apse)], [across, least * Real.sin(apse)]),
      };
    };
    const row = (post.rows[0] ?? [])
      .filter(({ draft }) => draft.shared === null && draft.pitch !== null)
      .sort((left, right) => right.orbit - left.orbit);
    const tornBy = new Map(
      row.map(({ draft }) => {
        const { mass, radius } = draft.physics;
        const dense = densityOf(host.mass, host.radius);
        const reach = tornAt(host.radius, dense, densityOf(mass, radius), wrapped(draft.physics));
        return [draft, Math.max(host.radius, reach)] as const;
      }),
    );
    const spells = new Map<Draft, Spell[]>();
    const turnedAt = (time: number) => {
      const { mass } = zone.shine(time);
      const pull = { mass: puller.mass(time), reach: puller.reach(time) };
      const widened = zone.centre.mass / mass;
      const unitOf = (orbit: number) =>
        1 /
        (((2 * Math.PI) / yearOf(orbit, mass)) *
          (pull.mass / mass) *
          Real.pow(orbit / pull.reach, 3));
      const relativityOf = (orbit: number) =>
        (3 * unitOf(orbit) * Real.pow(GRAVITY * mass, 1.5)) /
        (Real.pow(LIGHT_SPEED, 2) * Real.pow(orbit, 2.5));
      const rigid = (orbit: number, inside: Row) =>
        pull.reach / orbit >=
        RIGID_GAP *
          Real.cbrt(pull.mass / inside.mass) *
          Real.pow((inside.orbit * widened) / orbit, -2 / 3);
      const standing = row.filter(
        ({ draft: { path, lost, left } }) =>
          Math.min(lost?.at ?? open, left ?? open) > time && path?.at(time).fell == null,
      );
      let bound = !(mass > 0 && pull.mass > 0);
      for (const [place, { draft, orbit }] of standing.entries()) {
        const reach = orbit * widened;
        const inside = standing[place + 1];
        bound ||= inside !== undefined && rigid(reach, inside);
        const relativity = bound ? null : relativityOf(reach);
        const still =
          relativity === null || Real.pow(level, 2) >= CYCLE_WINDOW - (4 / 15) * relativity;
        const known = spells.get(draft) ?? [];
        const last = known.at(-1);
        const unit = still ? 1 : unitOf(reach);
        const same =
          last !== undefined &&
          still === (last.relativity === null) &&
          Math.abs(unit / last.unit - 1) < CLOSE_TURN;
        if (same || (still && last === undefined)) {
          continue;
        }
        const record = draft.setting?.record;
        const start =
          last === undefined
            ? startOf(draft, record === undefined ? 0 : legAt(record, time).stretch(time))
            : swayedAt(axis, last, time);
        const span = still ? 0 : (NODE_REACH * Math.max(age, prime) - time) / unit;
        const swept = sweptOf(start, axis, relativity ?? 0, span);
        const fresh = { from: time, start, unit, relativity: still ? null : relativity, swept };
        spells.set(draft, [...known, fresh]);
      }
    };
    const origin = Math.max(zone.airy, YEAR);
    const grid = sweepTo(origin, age, []);
    const crossedBy = (place: number, from: number, to: number, falls: number[]): Lost | null => {
      const { draft: planet } = row[place];
      const { path } = planet;
      const spell = spells.get(planet)?.at(-1);
      if (spell === undefined || path === undefined || planet.lost !== undefined) {
        return null;
      }
      const insides = row.slice(place + 1).map(({ draft }) => draft);
      const outsides = row
        .slice(0, place)
        .reverse()
        .map(({ draft }) => draft);
      const nearest = (side: Draft[], time: number) => {
        for (const other of side) {
          const drift = thereAt(other, time);
          if (drift !== null) {
            return drift;
          }
        }
        return null;
      };
      const torn = tornBy.get(planet) ?? host.radius;
      const limitAt = (time: number) => {
        const own = thereAt(planet, time);
        if (own === null) {
          return null;
        }
        const inside = nearest(insides, time);
        const outside = nearest(outsides, time);
        const fall = 1 - torn / own.orbit;
        const crossing = Math.min(
          zone.outer / own.orbit - 1,
          inside === null ? 1 : 1 - (inside.orbit * (1 + inside.stretch)) / own.orbit,
          outside === null ? 1 : (outside.orbit * (1 - outside.stretch)) / own.orbit - 1,
        );
        return { limit: Math.min(fall, crossing), fell: fall <= crossing };
      };
      const start = Math.max(from, origin, path.from);
      const listed = row.map(({ draft }) => draft.path?.from ?? start);
      const points = [...new Set([start, ...grid, ...falls, ...listed])]
        .filter((time) => time >= start)
        .sort((left, right) => left - right);
      const { swept, unit } = spell;
      for (const [at, held] of points.entries()) {
        const step = grid.find((time) => time > held);
        if (step === undefined || held >= to) {
          break;
        }
        const bound = limitAt(held);
        const [low, high] = [held, step].map((time) => (time - spell.from) / unit);
        if (bound === null || swept.most(low, high) < bound.limit) {
          continue;
        }
        const parted = firstOf(
          [low, high],
          (time) => swept.most(low, time) >= bound.limit,
          HOLD_HALVINGS,
        );
        const lostAt = spell.from + (parted ?? high) * unit;
        if (lostAt < Math.min(to, points[at + 1] ?? to)) {
          return { at: lostAt, fell: bound.fell };
        }
      }
      return null;
    };
    let marched = zone.airy;
    const march = (until: number) => {
      while (marched < until) {
        turnedAt(marched);
        const from = marched;
        const falls = row
          .map(({ draft }) => draft.path?.at(until).fell ?? until)
          .filter((fall) => fall > from && fall < until);
        const next = Math.min(until, ...falls);
        let first: { planet: Draft; lost: Lost } | null = null;
        for (const [place, { draft }] of row.entries()) {
          const lost = crossedBy(place, from, next, falls);
          if (lost !== null && (first === null || lost.at < first.lost.at)) {
            first = { planet: draft, lost };
          }
        }
        if (first !== null) {
          first.planet.lost = first.lost;
        }
        marched = first?.lost.at ?? next;
      }
    };
    return { zone, puller, axis, row, spells, march };
  };
  const cyclers = [...posts].flatMap(([star, post]) => {
    const cycler = cyclerOf(star, post);
    return cycler === null ? [] : [cycler];
  });
  for (const moment of [...ends.filter((end) => end < age), age]) {
    for (const { march } of cyclers) {
      march(moment);
    }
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
        draft.aged?.(moment, moment === age);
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
    if (moment < GROWN_MOST) {
      const now = drafts.map((draft, id) => ({
        id,
        parent: kept(draft) ? draft.parent : null,
        physics: draft.physics,
      }));
      for (const post of posts.values()) {
        const star = now[post.id];
        const feed = feedOf(star, now);
        if (feed.rate > 0 || moment < post.zones[0].airy) {
          const disks = strewn(post, moment, edgeOf(star.physics, feed));
          drafts[post.id].physics = { ...star.physics, disks };
        }
      }
    }
    for (const draft of drafts) {
      if (draft.gone) {
        draft.left ??= draft.fell ?? moment;
      } else if (!draft.absent) {
        draft.strew?.(moment);
      }
    }
  }
  const swings = createRandom(world ^ CYCLE_SALT);
  const swingNodes = new Map(
    [...posts.values()]
      .flatMap(({ rows }) => rows[0] ?? [])
      .map(({ draft }): [Draft, number] => [
        draft,
        2 * Math.PI * (draft.seed === undefined ? swings : ownOf(draft.seed, DRAWS.swing)).next(),
      ]),
  );
  const cycles = new Map<
    number,
    { j: Vector; e: Vector; by: number; period: number | null; widest: number }
  >();
  const circles = ({ parent, shared }: Draft, host: number): boolean =>
    shared?.with === host ||
    parent === host ||
    (parent !== null && parent > host && circles(drafts[parent], host));
  for (const { zone, puller, axis, row, spells } of cyclers) {
    const strip = (moon: Draft, narrowest: (time: number) => number, turns: number[]) => {
      const { trace, aboard, edge = MOON_REST } = moon;
      if (trace === undefined) {
        return;
      }
      const ovalAt = moon.oval ?? (() => moon.physics.stretch);
      const out = (time: number) =>
        (trace(time) ?? 0) * (1 + ovalAt(time)) > edge * narrowest(time);
      const until = Math.min(age, partedAt(moon));
      const lost = firstOf(
        sweepTo(Math.max(zone.airy, YEAR), until, turns, HOLD_WIDE),
        out,
        HOLD_HALVINGS,
      );
      if (lost === null || lost > until) {
        return;
      }
      moon.trace = (then) => (then < lost ? trace(then) : null);
      moon.aboard = aboard === null ? null : (then) => then < lost && aboard(then);
      const id = index.get(moon) ?? -1;
      for (const draft of drafts) {
        if (draft === moon || (draft.gone && circles(draft, id))) {
          draft.gone = true;
          draft.fell = null;
          draft.left = Math.min(draft.left ?? lost, lost);
        }
      }
    };
    const sway = (planet: Draft, now: number, spells: Spell[]) => {
      planet.swings?.(age, now, spells);
      const id = index.get(planet) ?? -1;
      for (const draft of drafts) {
        if (!circles(draft, id)) {
          continue;
        }
        if (kept(draft)) {
          draft.aged?.(age, true);
        } else {
          draft.retold?.();
        }
      }
      const { narrowest } = planet;
      if (narrowest === undefined) {
        return;
      }
      const turns = spells.map(({ from }) => from);
      for (const draft of drafts) {
        if (draft.parent === id) {
          strip(draft, narrowest, turns);
        }
      }
    };
    for (const { draft: planet } of row) {
      const known = spells.get(planet);
      const last = known?.at(-1);
      if (known === undefined || last === undefined) {
        continue;
      }
      if (!kept(planet)) {
        sway(planet, planet.physics.stretch, known);
        continue;
      }
      const swing = swayedAt(axis, last, age);
      const node = swingNodes.get(planet) ?? 0;
      cycles.set(index.get(planet) ?? -1, {
        j: spunAbout(swing.j, axis, node),
        e: spunAbout(swing.e, axis, node),
        by: puller.id,
        period: swing.period === null ? null : swing.period * last.unit,
        widest: swing.widest,
      });
      sway(planet, Math.sqrt(dot(swing.e, swing.e)), known);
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
    let freedAt: number | null = null;
    let place = places.get(body);
    while (place === undefined) {
      const aside = body.shared?.with ?? body.freed?.from ?? null;
      const next = aside ?? body.parent;
      if (next === null || starborn(drafts[next].physics)) {
        break;
      }
      if (body.freed !== null) {
        freedAt = body.freed.at;
      }
      if (aside === null || body.freed !== null) {
        moon = body;
      }
      body = drafts[next];
      place = places.get(body);
    }
    if (place === undefined) {
      continue;
    }
    const { mass, radius, frozen } = physics.whole ?? {
      mass: physics.mass + physics.lost,
      radius: bornWidth(physics),
      frozen: place.row.whole,
    };
    const approach = approachOf(place.zone.centre.mass, place.row.orbit);
    const around =
      moon === null
        ? { approach, crowd: 1 }
        : aroundOf(approach, place.row.mass, moon.berth ?? moon.physics.orbit);
    const steam = Math.max(0, frozen - place.row.whole);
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
    const freed = freedAt === null ? null : { at: freedAt, approach, crowd: 1 };
    const { impacts, thrown, struck, struckAt } = struckOf(
      place.flux,
      target,
      past,
      age,
      chance,
      freed,
    );
    const kept = past.map((step, at) => ({
      ...step,
      thrown: trim(thrown[at]),
      struck: trim(struck[at]),
      ...(struck[at] > 0 ? { struckAt: trim(struckAt[at]) } : {}),
    }));
    const blows = {
      finished: body === draft && steam > 0 ? place.row.whole : null,
      frozen: place.row.whole + steam,
      radius: target.radius,
      speed: impacts,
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
                {
                  origin: lifeSeedOf(physics.vigor),
                  ...(draft.planted === undefined ? {} : { planted: draft.planted }),
                },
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
  const bearing = () => 2 * Math.PI * tilts.next();
  const blocks = new Map<Zone, Plane>();
  const leans = new Map<Draft, Leaning>();
  const axes = new Map<Star, { regime: number; size: number; turn: number }>();
  for (const [star, { zones, rows }] of posts) {
    for (const [level, zone] of zones.entries()) {
      blocks.set(
        zone,
        blockOf(createRandom(zonedOf(world, zoneAt.get(zone) ?? 0, ZONE_DRAWS.plane))),
      );
      for (const { draft } of rows[level]) {
        leans.set(
          draft,
          leaningOf(draft.seed === undefined ? tilts : ownOf(draft.seed, DRAWS.lean)),
        );
      }
    }
    axes.set(star, { regime: tilts.next(), size: tilts.next(), turn: bearing() });
  }
  const bents = new Map<number, Bent>();
  const bend = (zone: Zone, laid: Row[]) => {
    const ids = laid.map(({ draft }) => index.get(draft) ?? -1);
    const { leaned, giant } = leanedOf(
      laid.map(({ draft, orbit, stretch, mass }) => ({
        physics: { mass, orbit, stretch },
        pitch: draft.pitch,
        leaning: leans.get(draft) ?? { turn: 0, scatter: 0, close: 0 },
        ...(draft.own === undefined ? {} : { own: draft.own }),
      })),
      smooth(zone.airy, GROWN_MOST, age),
      blocks.get(zone),
      zone.scattered,
      zone.sun === null ? null : zone.centre.radius,
    );
    for (const [at, id] of ids.entries()) {
      if (!kept(drafts[id]) || cycles.has(id)) {
        continue;
      }
      const { lean, turn, by } = leaned[at];
      bents.set(id, { lean, turn, base: zone.plane, by, of: by === "inside" ? ids[giant] : null });
    }
  };
  for (const post of posts.values()) {
    for (const [level, zone] of post.zones.entries()) {
      bend(
        zone,
        post.rows[level]
          .filter(({ draft }) => draft.shared === null && draft.pitch !== null)
          .sort((left, right) => left.orbit - right.orbit),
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
        ? Real.acos(1 - 2 * size)
        : cool < SPIN_ALIGNED
          ? SPIN_SPREAD * Math.sqrt(-2 * Real.log(1 - size))
          : SPIN_TAIL[0] + (SPIN_TAIL[1] - SPIN_TAIL[0]) * Real.pow(size, SPIN_TAIL[2]);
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
            const share = Real.pow(physics.orbit / puller.reach, 3);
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

  for (const draft of drafts) {
    const { parent, sided, physics } = draft;
    if (sided === undefined || parent === null || draft.freed !== null || !kept(draft)) {
      continue;
    }
    const within = drafts
      .filter((other) => other.parent === parent && kept(other))
      .filter((other) => other.physics.orbit < physics.orbit)
      .reduce((sum, { physics }) => sum + 0.5 * physics.mass * Real.pow(physics.orbit, 2), 0);
    Object.assign(draft, sided(physics.orbit > levelBy(drafts[parent].physics, within)));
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
      x: Real.sin(tilt) * Real.sin(about),
      y: Real.cos(tilt),
      z: Real.sin(tilt) * Real.cos(about),
    });
    const spin = spins.get(at);
    const natal = spin ?? (draft.tilt === null ? axis(slant, turned) : axis(draft.tilt, swing));
    const pole = draft.upright > 0 ? slerp(natal, axis(slant, turned), draft.upright) : natal;
    const leaning = Real.acos(Math.max(-1, Math.min(1, pole.y)));
    const about = (Real.atan2(pole.x, pole.z) + 2 * Math.PI) % (2 * Math.PI);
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
  const born = spans(root, open, null)[anchorLevel].centre;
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
    ...sprung.filter(([, draft]) => draft.stream !== null && draft.later !== true),
    ...sprung.filter(([, draft]) => draft.later === true),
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
    const taken = (id: number) =>
      !starborn(drafts[id].physics) || (drafts[id].gone && drafts[id].fell !== null);
    let sun = draft.parent;
    while (sun !== null && taken(sun)) {
      sun = drafts[sun].parent;
    }
    const star = sun === null ? -1 : seats[sun];
    const listed = draft.path?.from ?? Number.NEGATIVE_INFINITY;
    if (fell !== null && fell > listed && star >= 0) {
      const from = draft.freed?.from ?? draft.parent;
      bodies[star].swallowed.push({
        name: names[at],
        of: from === null || from === sun ? null : names[from],
        mass: trim(sunk.get(at) ?? walkedOf(draft)().mass),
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
      const given = turn.had - left;
      const gone = mine ? { lost: trim((1 - turn.kept / turn.mass) * given) } : {};
      return [
        {
          kind: mine ? "gave" : "took",
          with: beside,
          mass: trim(share * given),
          ...told,
          until: going ? null : turn.until,
          rate: going ? trim(share * (bond?.flow?.rate ?? 0)) : 0,
          ...gone,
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
    const ended = career.plain ? wholeIn(star.physics.mass, metals) : age - phase.spent;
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
      const parted = partedAt(draft);
      const traced = (time: number) => (time < parted ? trace(time) : null);
      return [[names[at], traced] as const];
    }),
  );
  const records = new Map(
    drafts.flatMap(({ setting }, at) =>
      setting === null ? [] : [[names[at], setting.record] as const],
    ),
  );
  const spinning = new Map(
    drafts.flatMap(({ spin }, at) => (spin === undefined ? [] : [[names[at], spin] as const])),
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
  const zones = laidZones.map(({ id, pair, centre, stars, companion, layout }) => ({
    star: names[id],
    by: layout.by,
    pair,
    centre,
    stars,
    companion,
    free: layout.free,
    ledger: layout.ledger,
  }));
  const riders = drafts.flatMap(({ rider }, at) =>
    rider === undefined ? [] : [{ name: names[at], born: rider.born }],
  );
  return {
    bodies: ranked(finished),
    anchor,
    traces,
    records,
    spinning,
    steps,
    zones,
    riders,
    given: { star: starred, cloud, prime, zones: laidZones.map(({ told }) => told) },
  };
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
    detailOf(kept.plan) === detailOf(plan) &&
    (kept.plan.layout ?? "process") === (plan.layout ?? "process")
  ) {
    return kept.made;
  }
  const made = laid(world, plan);
  lastLaid = { world, plan: { ...plan }, survey, made };
  return made;
}

function sketchOf({ bodies, anchor, steps, zones, riders, given }: Laid): Sketch {
  const sketch = { bodies: arranged(bodies, anchor) };
  locked.set(sketch.bodies, steps);
  pathed.set(sketch.bodies, riders);
  zonings.set(sketch.bodies, zones);
  givens.set(sketch.bodies, given);
  return sketch;
}

export function sketchSystem(world: number, plan: Plan): Sketch {
  return sketchOf(laidFor(world, plan, false));
}

export function tracedSystem(world: number, plan: Plan): Sketch {
  const made = laidFor(world, plan, false);
  const sketch = sketchOf(made);
  const { traces, records, spinning } = made;
  pasts.set(sketch.bodies, { traces, records, spinning });
  return sketch;
}

export function surveySystem(world: number, plan: Plan): Survey {
  const { bodies, anchor, steps, zones, riders } = laidFor(world, plan, true);
  const survey = { bodies: measured(bodies, anchor.radius), unit: anchor.radius };
  locked.set(survey.bodies, steps);
  pathed.set(survey.bodies, riders);
  zonings.set(survey.bodies, zones);
  return survey;
}

function pastFor({ bodies }: Sketch): Past {
  const past = pasts.get(bodies);
  if (past === undefined) {
    throw new Error(
      "This system was laid without its past; lay it with tracedSystem to ask for it.",
    );
  }
  return past;
}

export function orbitThen(system: Sketch, name: string, time: number): number | null {
  return pastFor(system).traces.get(name)?.(time) ?? null;
}

export function recordFor(system: Sketch, name: string): Chronicle | null {
  return pastFor(system).records.get(name) ?? null;
}

export function spinFor(system: Sketch, name: string): Spin | null {
  return pastFor(system).spinning.get(name) ?? null;
}

export function zonesOf(system: Sketch): Zoned[] {
  return zonings.get(system.bodies) ?? [];
}

export function describedOf(system: Sketch): GivenSystem | null {
  return givens.get(system.bodies) ?? null;
}

export function ridersOf(system: Sketch): { name: string; born: number }[] {
  return pathed.get(system.bodies) ?? [];
}

export function stepsOf(system: Sketch): Stepped[] {
  return locked.get(system.bodies) ?? [];
}
