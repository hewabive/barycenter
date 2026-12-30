import { balanced } from "./contacts.ts";
import { spreadOf } from "./disks.ts";
import { limitOf, paceOf } from "./figure.ts";
import { interiorOf, turningOf } from "./interior.ts";
import {
  ALL_MET,
  drawnBack,
  edgeUnder,
  type Lean,
  type Met,
  metBy,
  NONE_MET,
  type Parts,
  pushOf,
  UPRIGHT,
} from "./leans.ts";
import {
  aloneFrom,
  bornSpin,
  boundAt,
  framesOf,
  type Load,
  marched,
  POWER,
  passed,
  type Spin,
  type Stand,
  type Strand,
  spinOf,
  stageAt,
} from "./momentum.ts";
import { BROWN_LEAST, densityOf, GRAVITY, READ_MOST, YEAR } from "./physics.ts";
import type { Random } from "./random.ts";
import * as Real from "./real.ts";
import {
  apsesOf,
  chanceOf,
  coefficientsOf,
  type Drive,
  drawOf,
  drivesOf,
  growthOf,
  type Host,
  heatsOf,
  heftOf,
  looseOf,
  type Member,
  offsetOf,
  orderOf,
  type Partner,
  ratioOf,
  STEPS,
  type Step,
  reachOf as spanOf,
} from "./resonance.ts";
import type { Physics, Pull, Wreck } from "./types.ts";

const TIDE_BROWN = 1e-6;
const WAVES_FIT = 0.33;
const WAVES_SPREAD = 0.7;
const HARD = new Set(["iron", "rock", "ice"]);
const SOLID_LOSS = 100;
const LOVE_MOST = 0.4;
export const ROCK_STIFF = 5e10;
export const ICE_STIFF = 4e9;
const HALVINGS = 40;
const TURNS_SCANNED = 6;
const RIGID = 1.44;
const FLUID = 2.44;
export const PLUNGE = 1.02;
const IN_STEP = Real.pow(2, 2 / 3);
const WEDGE_MOST = 0.9;
export const GATHERED = 0.2;
const TURNS_MOST = 16;
const SYNC_SHY = 0.9;
const HELD_CLEAR = 1.05;
const CHAIN_MOST = 3e-3;
const CHAIN_STEP = [2, 6];
const CHAIN_REACH = 3;
const CHAIN_LEAST = 1e17;
const TWO_ONE = IN_STEP - 1;
const NEAR_POWER = 9 / 5;
const FAR_POWER = 3.9;
const NEVER = Number.POSITIVE_INFINITY;
const CLOSE = 1e-9;
const OFFSET_MOST = 0.02;
const FLOOR_APART = 5.25;
const KICKED = Real.pow(1.01, POWER);
const ROUNDS_MOST = 4000;
export const PULL_FIRST = 1e5 * YEAR;
export const PULL_NODES = 8;
const PULL_BEFORE = 1e-9;
const TIDED_STEP = 0.8;
const ESCAPE_GROWTHS = 5;
const LEVEL: Lean = { near: UPRIGHT, beyond: UPRIGHT, level: NEVER };

export const MOONS_APART = 5;
export const MOON_STRETCH = 0.02;

export type Damping = (orbit: number, host: number, heat: number, time: number) => number;

export interface Turner {
  mass: number;
  radius: number;
  day: number;
  ice: number;
  tide: number | null;
  turning: number;
}

export interface Stage {
  from: number;
  mass: number;
  radius: number;
  ice: number;
  tide?: number;
}

export interface Bearer {
  stages: Stage[];
  born: number;
  day: number;
  bid: number;
  tide: number | null;
  turning: number;
  tied: number;
  hold: number;
  rest: number;
  edge: number;
  bulge?: (rate: number, stage: Pick<Stage, "mass" | "radius">) => number;
  wide?: (time: number) => number;
}

export interface Rider {
  mass: number;
  orbit: number;
  born: number;
  stretch: number;
  grain: number;
  far: number;
  led: boolean;
  seed: number;
  regular: boolean;
  damping: Damping | null;
  lean?: Lean;
}

export type Ending = "fell" | "lost" | "freed";

export interface Piece {
  from: number;
  value: number;
  slope: number;
}

interface Last {
  time: number;
  ending: Ending | null;
}

export interface Path {
  rider: Rider;
  pieces: Piece[];
  end: number;
  ending: Ending | null;
  last?: Last;
  spin: Spin;
  held: (time: number) => boolean;
  forced: (time: number) => number;
  oval: (time: number) => number;
  heat: (time: number) => number;
  rest: (time: number) => number;
}

export interface Fate {
  orbit: number;
  fell: boolean;
  fall: number;
  held: boolean;
  lost: boolean;
}

export interface Feed {
  at: number;
  mass: number;
  wreck: Wreck;
}

export interface Sprung {
  mass: number;
  orbit: number;
  born: number;
  turn: number;
}

export interface Cycled {
  mass: number;
  born: number;
  end: number;
  turn: number;
  path: Path;
}

export interface Rim {
  edge: number;
  torn: (mass: number) => number;
  far: number;
  turn: number;
  wear: number;
}

export interface Gathering {
  edge: number;
  grain: (mass: number) => number;
  turn: number;
  wear: number;
}

export interface Link {
  mass: number;
  orbit: number;
  born: number;
}

export function syncOf(mass: number, day: number): number {
  return Real.cbrt((GRAVITY * mass * Real.pow(day, 2)) / (4 * Real.pow(Math.PI, 2)));
}

export function tornAt(radius: number, density: number, grain: number, fluid = false): number {
  return radius * Math.max(PLUNGE, (fluid ? FLUID : RIGID) * Real.cbrt(density / grain));
}

type Wrapped = Pick<
  Physics,
  "mass" | "radius" | "day" | "heat" | "glow" | "iron" | "rock" | "ice" | "gas"
>;

type Ball = Pick<Physics, "mass" | "radius">;

export function wavesOf(body: Wrapped): number {
  const inside = interiorOf(body);
  const core = (inside?.layers ?? []).filter((layer) => HARD.has(layer.matter));
  const radius = core.reduce((most, layer) => Math.max(most, layer.radius), 0);
  const mass = core.reduce((sum, layer) => sum + layer.mass, 0);
  return wavesOver(body, { mass, radius }, Math.min(limitOf(turningOf(body)), paceOf(body)));
}

function wavesOver(body: Ball, core: Ball, pace: number): number {
  if (!(core.radius > 0 && core.radius < body.radius && core.mass > 0 && core.mass < body.mass)) {
    return 0;
  }
  const share = core.radius / body.radius;
  const contrast =
    (body.mass - core.mass) /
    (Real.pow(body.radius, 3) - Real.pow(core.radius, 3)) /
    (core.mass / Real.pow(core.radius, 3));
  const step = ((1 - contrast) / contrast) * Real.pow(share, 3);
  const spin = Real.pow(pace, 2);
  const shell = Real.pow(share, 5) / (1 - Real.pow(share, 5));
  return ((100 * Math.PI) / 63) * spin * shell * (1 + step) * Real.pow(1 + 2.5 * step, -2);
}

export const heldTideOf = (body: Ball, core: Ball, day: number) =>
  WAVES_FIT * wavesOver(body, core, paceOf({ ...body, day }));

export function tideOf(body: Wrapped, draw: number): number {
  if (body.mass >= BROWN_LEAST) {
    return TIDE_BROWN;
  }
  return WAVES_FIT * wavesOf(body) * Real.pow(10, WAVES_SPREAD * (2 * draw - 1));
}

export function tidedBy(
  tide: number,
  body: Pick<Turner, "mass" | "radius" | "turning">,
  from: number,
): (day: number) => number {
  const most = limitOf(body.turning);
  const spun = (day: number) => Math.min(most, paceOf({ ...body, day }));
  const first = spun(from);
  return (day) => (body.mass >= BROWN_LEAST ? tide : tide * Real.pow(spun(day) / first, 2));
}

export function yieldOf(host: Pick<Turner, "mass" | "radius" | "ice" | "tide">): number {
  if (host.tide !== null) {
    return host.tide;
  }
  const stiff = ROCK_STIFF * Real.pow(ICE_STIFF / ROCK_STIFF, host.ice);
  const weight = (densityOf(host.mass, host.radius) * GRAVITY * host.mass) / host.radius;
  const soft = (2 * weight) / (19 * stiff);
  return Math.min(LOVE_MOST, (1.5 * soft) / (1 + soft)) / SOLID_LOSS;
}

export interface Circling {
  mass: number;
  radius: number;
  orbit: number;
  year: number;
}

export function workOf(body: Circling, host: number): number {
  const turn = (2 * Math.PI) / body.year;
  return (GRAVITY * Real.pow(host, 2) * Real.pow(body.radius, 5) * turn) / Real.pow(body.orbit, 6);
}

export function roundingOf(body: Circling, host: number, loss: number): number {
  const turn = (2 * Math.PI) / body.year;
  return (
    ((2 / 21) * (body.mass / host) * Real.pow(body.orbit / body.radius, 5)) /
    (Math.max(loss, 1e-30) * turn)
  );
}

export function lockOf(moon: Turner, host: number, orbit: number): number {
  const spin = (2 * Math.PI) / moon.day;
  const inertia = moon.turning * moon.mass * Real.pow(moon.radius, 2);
  return (
    (spin * Real.pow(orbit, 6) * inertia) /
    (3 * GRAVITY * Real.pow(host, 2) * Real.pow(moon.radius, 5) * yieldOf(moon))
  );
}

export function pullOf(
  host: Pick<Turner, "mass" | "radius" | "ice" | "tide">,
  moon: number,
): number {
  const drawn = Real.pow(host.radius, 5) * Math.sqrt(GRAVITY * (host.mass + moon));
  return ((39 / 2) * yieldOf(host) * moon * drawn) / host.mass;
}

type Giving = Omit<Stage, "tide"> & { tide: number | null };

function givingAt({ stages, tide }: Bearer, at: number): Giving {
  return { ...stages[at], tide: stages[at].tide ?? tide };
}

function wavedIn({ mass, tide }: Pick<Giving, "mass" | "tide">): boolean {
  return tide !== null && mass < BROWN_LEAST;
}

export function bulgeAt({ stages, bulge, wide }: Bearer, spin: Spin, time: number): number {
  const { mass, radius } = stages[stageAt({ stages }, time)];
  return bulge?.(spin.rate(time), { mass, radius: wide?.(time) ?? radius }) ?? 0;
}

export function tidedStages(
  stages: Stage[],
  spin: Spin,
  until: number,
  yields: (day: number) => number,
): Stage[] {
  return stages.flatMap((stage, at) => {
    const end = Math.min(until, stages[at + 1]?.from ?? NEVER);
    const knots = [stage.from];
    for (let from = stage.from; spin.rate(end) < TIDED_STEP * spin.rate(from); ) {
      const least = TIDED_STEP * spin.rate(from);
      let low = from;
      let high = end;
      for (let halving = 0; halving < HALVINGS; halving++) {
        const middle = (low + high) / 2;
        if (spin.rate(middle) > least) {
          low = middle;
        } else {
          high = middle;
        }
      }
      from = high;
      knots.push(from);
    }
    if (end < NEVER && end > knots[knots.length - 1]) {
      knots.push(end);
    }
    return knots.map((from, knot) => {
      const ends = [from, knots[knot + 1] ?? from].map((time) => yields(dayOf(spin, time)));
      return { ...stage, from, tide: (ends[0] + ends[1]) / 2 };
    });
  });
}

function widthAt(bearer: Bearer, at: number): number {
  return bearer.stages[at].mass / bearer.stages[0].mass;
}

function tearOf(bearer: Bearer, at: number, grain: number): number {
  const { mass, radius } = bearer.stages[at];
  return tornAt(radius, densityOf(mass, radius), grain);
}

function reachOf(
  bearer: Bearer,
  at: number,
  rider: Pick<Rider, "stretch" | "far">,
  share: number,
): number {
  const hold = share * bearer.hold * Real.cbrt(widthAt(bearer, at));
  return Math.min(hold / (1 + rider.stretch), rider.far);
}

function hemOf(rider: Rider, orbit: number, waved: boolean): number {
  const { beyond, level } = rider.lean ?? LEVEL;
  return orbit <= level * (1 + CLOSE) && drawnBack(beyond, waved) ? level : NEVER;
}

function strandedOf(bearer: Bearer, at: number, rider: Rider, orbit: number): boolean {
  const { beyond, level } = rider.lean ?? LEVEL;
  return orbit > level * (1 + CLOSE) && drawnBack(beyond, wavedIn(givingAt(bearer, at)));
}

function pieceAt(pieces: Piece[], time: number): Piece {
  let low = 0;
  let high = pieces.length - 1;
  while (low < high) {
    const middle = (low + high + 1) >> 1;
    if (pieces[middle].from <= time) {
      low = middle;
    } else {
      high = middle - 1;
    }
  }
  return pieces[low];
}

function levelAt(pieces: Piece[], time: number): number {
  const piece = pieceAt(pieces, time);
  return piece.value + piece.slope * (time - piece.from);
}

export function orbitAt(bearer: Bearer, path: Path, time: number): number {
  const when = Math.max(time, path.rider.born);
  const width = widthAt(bearer, stageAt(bearer, when));
  return Real.pow(levelAt(path.pieces, when), 1 / POWER) / width;
}

export function aloneOf(bearer: Bearer): Spin {
  const strands: Strand[] = [];
  aloneFrom(bearer, strands, bearer.born, bornSpin(bearer));
  return spinOf(bearer, strands);
}

function swingOf(mass: number, moon: number): number {
  return ((moon * mass) / (mass + moon)) * Math.sqrt(GRAVITY * (mass + moon));
}

function loadOf(bearer: Bearer, at: number, rider: Rider): Load {
  const stage = givingAt(bearer, at);
  const pull = pullOf(stage, rider.mass);
  const waved = wavedIn(stage);
  return {
    swing: swingOf(stage.mass, rider.mass),
    whole: GRAVITY * (stage.mass + rider.mass),
    out: pull,
    in: pull,
    torn: tearOf(bearer, at, rider.grain),
    far: Math.min(
      reachOf(bearer, at, rider, bearer.rest),
      rider.led ? hemOf(rider, rider.orbit, waved) : NEVER,
    ),
    waved,
  };
}

interface Course {
  strands: Strand[];
  end: number;
  ending: Ending | null;
}

function paceAt(pieces: Piece[], time: number): number {
  const value = levelAt(pieces, time);
  return value > 0 ? pieceAt(pieces, time).slope / value : 0;
}

function courseOf(bearer: Bearer, rider: Rider, start: number, spin: number): Course {
  const { stages, tied } = bearer;
  const strands: Strand[] = [];
  let at = stageAt(bearer, start);
  const stand: Stand = { time: start, orbit: rider.orbit, spin, held: false, falling: false };
  let load = loadOf(bearer, at, rider);
  let fell = stand.orbit <= load.torn;
  while (!fell) {
    const next = stages[at + 1]?.from ?? NEVER;
    if (stand.time >= tied) {
      const drawn = load.waved ? 0 : load.in;
      const fall =
        drawn === 0
          ? NEVER
          : stand.time + (Real.pow(stand.orbit, POWER) - Real.pow(load.torn, POWER)) / drawn;
      const lift = Real.pow(widthAt(bearer, at), POWER);
      strands.push({
        from: stand.time,
        value: lift * Real.pow(stand.orbit, POWER),
        slope: -lift * drawn,
        at,
        store: 0,
        loss: 0,
        swing: load.swing,
        whole: load.whole,
        hold: "bid",
      });
      fell = fall <= next && fall < NEVER;
      stand.orbit = fell
        ? load.torn
        : drawn === 0
          ? stand.orbit
          : Real.pow(Real.pow(stand.orbit, POWER) - drawn * (next - stand.time), 1 / POWER);
      stand.time = fell ? fall : next;
      stand.spin = framesOf(bearer)[at].least;
    } else {
      fell = marched(bearer, at, load, stand, Math.min(next, tied), strands);
    }
    if (!fell && stand.time === NEVER) {
      break;
    }
    if (!fell && stand.time === next) {
      passed(bearer, at, stand);
      stand.orbit =
        (stand.orbit * (stages[at].mass + rider.mass)) / (stages[at + 1].mass + rider.mass);
      at += 1;
      load = loadOf(bearer, at, rider);
      fell = stand.orbit <= load.torn;
    }
  }
  if (!fell) {
    return { strands, end: NEVER, ending: null };
  }
  if (strands.length === 0) {
    strands.push({
      from: stand.time,
      value: Real.pow(widthAt(bearer, at) * stand.orbit, POWER),
      slope: 0,
      at,
      store: stand.spin + load.swing * Math.sqrt(stand.orbit),
      loss: 0,
      swing: load.swing,
      whole: load.whole,
      hold: "free",
    });
  }
  aloneFrom(bearer, strands, stand.time, stand.spin + load.swing * Math.sqrt(stand.orbit));
  return { strands, end: stand.time, ending: "fell" };
}

function arrivalOf(bearer: Bearer, rider: Rider, start: number, store: number) {
  if (!strandedOf(bearer, stageAt(bearer, start), rider, rider.orbit)) {
    return { strands: [], pieces: [], when: start, orbit: rider.orbit, store };
  }
  const strands: Strand[] = [];
  aloneFrom(bearer, strands, start, store);
  const alone = spinOf(bearer, strands);
  const way = pathOf(bearer, { ...rider, led: false, born: start }, alone);
  const { level } = rider.lean ?? LEVEL;
  const reached = way.pieces.find(({ from }) => orbitAt(bearer, way, from) <= level * (1 + CLOSE));
  const when = Math.min(reached?.from ?? NEVER, way.end);
  return {
    strands: strands.filter(({ from }) => from < when),
    pieces: way.pieces.filter(({ from }) => from < when),
    when,
    orbit: when === NEVER ? level : orbitAt(bearer, way, when),
    store: when === NEVER ? 0 : alone.store(when),
  };
}

function ledFrom(bearer: Bearer, rider: Rider, start: number, store: number): Path {
  const come = arrivalOf(bearer, rider, start, store);
  const { strands, end, ending } =
    come.when === NEVER
      ? { strands: [], end: NEVER, ending: null }
      : courseOf(bearer, { ...rider, orbit: come.orbit, born: come.when }, come.when, come.store);
  const spin = spinOf(bearer, [...come.strands, ...strands]);
  return {
    rider,
    pieces: [...come.pieces, ...strands.filter(({ swing }) => swing > 0)],
    end,
    ending,
    spin,
    held: (when) => when < end && spin.held(when),
    forced: () => 0,
    oval: () => rider.stretch,
    heat: () => 0,
    rest: () => 0,
  };
}

function ledPath(bearer: Bearer, rider: Rider): Path {
  return ledFrom(bearer, rider, rider.born, aloneOf(bearer).store(rider.born));
}

function flipOf(
  spin: Spin,
  from: number,
  to: number,
  steady: (rate: number) => boolean,
  flipped: (time: number) => boolean,
): number {
  const marks = spin.marks.filter((mark) => mark > from && mark < to);
  const last = to === NEVER ? Math.max(from, ...marks) : to;
  const times = [from, ...marks, ...(last > from && !marks.includes(last) ? [last] : [])];
  if (times.every((time) => steady(spin.rate(time)))) {
    return NEVER;
  }
  for (let at = 1; at < times.length; at++) {
    const span = times[at] - times[at - 1];
    for (let step = 1; step <= TURNS_SCANNED; step++) {
      const ahead = times[at - 1] + (span * step) / TURNS_SCANNED;
      if (!flipped(ahead)) {
        continue;
      }
      let low = times[at - 1] + (span * (step - 1)) / TURNS_SCANNED;
      let high = ahead;
      for (let halving = 0; halving < HALVINGS; halving++) {
        const middle = (low + high) / 2;
        if (flipped(middle)) {
          high = middle;
        } else {
          low = middle;
        }
      }
      return high;
    }
  }
  return NEVER;
}

export function pathOf(
  bearer: Bearer,
  rider: Rider,
  spin: Spin = aloneOf(bearer),
  known: Met = ALL_MET,
): Path {
  if (rider.led) {
    return ledPath(bearer, rider);
  }
  const { stages, tied } = bearer;
  const pieces: Piece[] = [];
  let at = stageAt(bearer, rider.born);
  let time = rider.born;
  let orbit = rider.orbit;
  let load = loadOf(bearer, at, rider);
  let end = NEVER;
  let ending: Ending | null = null;
  const lay = (slope: number) => {
    const lift = Real.pow(widthAt(bearer, at), POWER);
    pieces.push({ from: time, value: lift * Real.pow(orbit, POWER), slope: lift * slope });
  };
  const { near, beyond, level } = rider.lean ?? LEVEL;
  let over = orbit > level;
  const monthOf = (place: number) => Math.sqrt(load.whole / Real.pow(place, 3));
  const turnAt = (when: number) => (when < tied ? spin.rate(when) : 0);
  let met = known;
  const pushAt = (parts: Parts, place: number, when: number) =>
    pushOf(parts, monthOf(place), turnAt(when), load.waved, met);
  lay(0);
  if (orbit <= load.torn) {
    end = time;
    ending = "fell";
  }
  while (ending === null) {
    const next = stages[at + 1]?.from ?? NEVER;
    const until = Math.min(next, time < tied ? tied : NEVER);
    const { torn, far, waved } = load;
    const [here, across] = over ? [beyond, near] : [near, beyond];
    met = waved ? metBy(monthOf(orbit), turnAt(time), met) : met;
    const drive = pushAt(here, orbit, time);
    const outward = drive > 0;
    const walled = drive !== 0 && outward !== over;
    const facing = walled && orbit === level;
    const ahead = facing ? pushAt(across, orbit, time) : 0;
    if (facing && ahead * drive > 0) {
      over = !over;
      continue;
    }
    const resting = drive === 0 || facing || (outward && orbit >= far);
    const slope = resting ? 0 : drive * load.out;
    const bound = outward
      ? Math.min(far, walled ? level : NEVER)
      : walled
        ? Math.max(torn, level)
        : torn;
    const base = Real.pow(orbit, POWER);
    const from = time;
    const arrive = resting ? NEVER : time + Math.abs((Real.pow(bound, POWER) - base) / slope);
    const month = monthOf(orbit);
    const placeAt = (when: number) =>
      when === from ? orbit : Real.pow(base + slope * (when - from), 1 / POWER);
    const flip =
      time >= tied
        ? NEVER
        : flipOf(
            spin,
            time,
            Math.min(arrive, until),
            (rate) =>
              here === UPRIGHT && !facing && (outward ? rate > month : rate < month && !waved),
            (when) =>
              pushAt(here, placeAt(when), when) !== drive ||
              (facing && pushAt(across, orbit, when) * drive > 0),
          );
    lay(slope);
    const stop = Math.min(arrive, until, flip);
    if (stop === NEVER) {
      break;
    }
    orbit = stop === arrive ? bound : resting ? orbit : placeAt(stop);
    time = stop;
    if (stop === arrive && bound === torn) {
      end = time;
      ending = "fell";
      break;
    }
    if (time === next) {
      orbit = (orbit * (stages[at].mass + rider.mass)) / (stages[at + 1].mass + rider.mass);
      at += 1;
      load = loadOf(bearer, at, rider);
      over = orbit > level;
      lay(0);
      if (orbit <= load.torn) {
        end = time;
        ending = "fell";
      }
    }
  }
  return {
    rider,
    pieces,
    end,
    ending,
    spin,
    held: () => false,
    forced: () => 0,
    oval: () => rider.stretch,
    heat: () => 0,
    rest: () => 0,
  };
}

interface Tie {
  inner: number;
  outer: number;
  step: Step | null;
  slant: boolean;
  since: number;
  stirs: number;
  escape: number;
  reach: number;
  loose: number;
}

interface Unit {
  members: number[];
  scales: number[];
  ties: Tie[];
  pieces: Piece[];
  stop: number;
  stopping: number;
  ending: Ending | null;
  anchor: number | null;
}

interface Span {
  from: number;
  to: number;
  unit: Unit;
}

interface Meeting {
  time: number;
  inner: number;
  outer: number;
  step: Step | null;
  slant: boolean;
}

interface Level {
  value: number;
  step: Step | null;
  slant: boolean;
}

interface Leg {
  pieces: Piece[];
  stop: number;
  stopping: number;
  ending: Ending | null;
  strands?: Strand[];
}

interface Standing {
  orbits: number[];
  forced: number[];
  heats: number[];
  drives: Drive[];
}

const DRIVE_PASSES = 2;

function heldTo(drive: Drive, damping: (heat: number) => number): number {
  if (!(drive.heat > 0)) {
    return 0;
  }
  let stretch = 0;
  for (let pass = 0; pass < DRIVE_PASSES; pass++) {
    const own = damping(
      drive.heat * (stretch > 0 ? 1 - (drive.rest * Real.pow(stretch, 2)) / drive.heat : 0),
    );
    stretch = own + drive.rest > 0 ? Math.sqrt(drive.heat / (own + drive.rest)) : 0;
  }
  return stretch;
}

export interface Lock {
  inner: Rider;
  outer: Rider;
  step: Step;
  slant: boolean;
  from: number;
  stirs: number;
  to: number;
}

export interface Bond {
  inner: Rider;
  outer: Rider;
  step: Step;
  slant: boolean;
  heat: number;
  forced: number;
}

export interface Train {
  paths: Path[];
  spin: Spin;
  locks: Lock[];
  at: (time: number) => Bond[];
  forcedOf: (rider: Rider, time: number) => number;
}

function stretchOf(rider: Rider): number {
  return rider.regular ? Math.max(rider.stretch, MOON_STRETCH) : rider.stretch;
}

function limitsOf(bearer: Bearer, at: number, rider: Rider) {
  const width = widthAt(bearer, at);
  const stretch = stretchOf(rider);
  return {
    torn: Real.pow(width * tearOf(bearer, at, rider.grain), POWER),
    far: Real.pow(width * reachOf(bearer, at, { ...rider, stretch }, bearer.rest), POWER),
    edge: Real.pow(
      width * reachOf(bearer, at, { ...rider, stretch, far: NEVER }, bearer.edge),
      POWER,
    ),
  };
}

function signsOf(
  bearer: Bearer,
  riders: Rider[],
  orbits: number[],
  time: number,
  spin: Spin,
  mets: Met[] = [],
): number[] {
  const stage = givingAt(bearer, stageAt(bearer, time));
  const turn = time < bearer.tied ? spin.rate(time) : 0;
  return riders.map((rider, at) => {
    if (rider.led && time < bearer.tied && spin.held(time)) {
      return 0;
    }
    const { near, beyond, level } = rider.lean ?? LEVEL;
    const month = Math.sqrt((GRAVITY * (stage.mass + rider.mass)) / Real.pow(orbits[at], 3));
    return pushOf(
      orbits[at] > level * (1 + CLOSE) ? beyond : near,
      month,
      turn,
      wavedIn(stage),
      mets[at],
    );
  });
}

function driveOf(
  bearer: Bearer,
  riders: Rider[],
  scales: number[],
  passive: boolean[],
  from: number,
  start: number,
  spin: Spin,
  mets: Met[],
): Leg {
  const at = stageAt(bearer, from);
  const stage = givingAt(bearer, at);
  const width = widthAt(bearer, at);
  const bound = boundAt(bearer, from);
  const orbits = scales.map((scale) => Real.pow(scale * start, 1 / POWER) / width);
  const signs = signsOf(bearer, riders, orbits, from, spin, mets);
  const pullBy = (sign: (member: number) => number) => {
    const heft = heftOf(
      riders.map((rider, member) => ({
        mass: rider.mass,
        orbit: orbits[member],
        sign: sign(member),
      })),
    );
    return Math.sign(heft) * pullOf(stage, Math.abs(heft));
  };
  const slope = Real.pow(width, POWER) * pullBy((member) => signs[member]);
  const limits = riders.map((rider, member) => {
    const { torn, far, edge } = limitsOf(bearer, at, rider);
    const hem = passive[member] ? NEVER : hemOf(rider, orbits[member], wavedIn(stage));
    return {
      torn: torn / scales[member],
      far: Math.min(far, Real.pow(width * hem, POWER)) / scales[member],
      edge: edge / scales[member],
    };
  });
  const wavy = wavedIn(stage) && from < bearer.tied;
  const floor = riders.reduce((most, rider, member) => {
    const { near, beyond, level } = rider.lean ?? LEVEL;
    const over = orbits[member] > level * (1 + CLOSE);
    const whole = GRAVITY * (stage.mass + rider.mass);
    const month = Math.sqrt(whole / Real.pow(orbits[member], 3));
    const beat = wavy
      ? edgeUnder(over ? beyond : near, month, spin.rate(from), mets[member])
      : NEVER;
    const edge = Real.cbrt(whole / Real.pow(beat, 2)) * (1 - CLOSE);
    return Math.max(
      most,
      Real.pow(width * Math.max(edge, over ? level : 0), POWER) / scales[member],
    );
  }, 0);
  const lowest = limits.reduce(
    (best, limit, member) => (limit.torn > limits[best].torn ? member : best),
    0,
  );
  const nearest = limits.reduce(
    (best, limit, member) => (limit.edge < limits[best].edge ? member : best),
    0,
  );
  const rest = Math.min(
    ...limits.filter((_, member) => !passive[member]).map((limit) => limit.far),
  );
  const pushed = limits.reduce(
    (best, limit, member) =>
      passive[member] && (best < 0 || limit.far < limits[best].far) ? member : best,
    -1,
  );
  const still = (stop: number, stopping: number, ending: Ending | null): Leg => ({
    pieces: [{ from, value: start, slope: 0 }],
    stop,
    stopping,
    ending,
  });
  if (start > limits[nearest].edge) {
    return still(from, riders.length > 1 ? nearest : 0, "freed");
  }
  if (start <= limits[lowest].torn) {
    return still(from, lowest, "fell");
  }
  if (pushed >= 0 && start > limits[pushed].far * (1 + CLOSE)) {
    return still(from, pushed, "lost");
  }
  const lead = riders.findIndex((rider, member) => rider.led && !passive[member]);
  if (lead >= 0 && from < bearer.tied && !strandedOf(bearer, at, riders[lead], orbits[lead])) {
    const towards = (sign: number) =>
      sign * pullBy((member) => (member === lead ? sign : signs[member])) * scales[lead];
    const load = {
      swing: riders.reduce(
        (sum, rider, member) =>
          sum + swingOf(stage.mass, rider.mass) * Math.sqrt(orbits[member] / orbits[lead]),
        0,
      ),
      whole: GRAVITY * (stage.mass + riders[lead].mass),
      out: towards(1),
      in: towards(-1),
      torn: tearOf(bearer, at, riders[lead].grain),
      far: Real.pow(rest * scales[lead], 1 / POWER) / width,
      waved: wavedIn(stage),
    };
    if (load.out > 0 && load.in > 0) {
      return heldLeg(bearer, at, load, limits, passive, scales, lead, from, start, bound, spin);
    }
  }
  if (slope > 0 && pushed >= 0 && limits[pushed].far < rest && start < rest * (1 - CLOSE)) {
    const arrive = from + (limits[pushed].far * (1 + CLOSE) - start) / slope;
    return {
      pieces: [{ from, value: start, slope }],
      stop: Math.min(arrive, bound),
      stopping: arrive <= bound ? pushed : -1,
      ending: arrive <= bound ? "lost" : null,
    };
  }
  if (slope > 0 && start < rest * (1 - CLOSE)) {
    const arrive = from + (rest - start) / slope;
    return {
      pieces: [{ from, value: start, slope }],
      stop: Math.min(arrive, bound),
      stopping: -1,
      ending: null,
    };
  }
  if (slope < 0 && floor > limits[lowest].torn) {
    return {
      pieces: [{ from, value: start, slope }],
      stop: Math.min(from + (start - floor) / -slope, bound),
      stopping: -1,
      ending: null,
    };
  }
  if (slope < 0) {
    const arrive = from + (start - limits[lowest].torn) / -slope;
    const fell = arrive <= bound;
    return {
      pieces: [{ from, value: start, slope }],
      stop: fell ? arrive : bound,
      stopping: fell ? lowest : -1,
      ending: fell ? "fell" : null,
    };
  }
  return still(bound, -1, null);
}

function heldLeg(
  bearer: Bearer,
  at: number,
  load: Load,
  limits: { torn: number; far: number }[],
  passive: boolean[],
  scales: number[],
  lead: number,
  from: number,
  start: number,
  bound: number,
  spin: Spin,
): Leg {
  const orbit = Real.pow(scales[lead] * start, 1 / POWER) / widthAt(bearer, at);
  const stand: Stand = { time: from, orbit, spin: spin.store(from), held: false, falling: false };
  const strands: Strand[] = [];
  const fell = marched(bearer, at, load, stand, bound, strands);
  const pieces = strands.map((strand) => ({
    from: strand.from,
    value: strand.value / scales[lead],
    slope: strand.slope / scales[lead],
  }));
  let leg: Leg = fell
    ? { pieces, stop: stand.time, stopping: lead, ending: "fell", strands }
    : { pieces, stop: bound, stopping: -1, ending: null, strands };
  pieces.forEach((piece, index) => {
    const until = Math.min(pieces[index + 1]?.from ?? NEVER, stand.time);
    limits.forEach(({ torn, far }, member) => {
      if (member === lead || (!(piece.slope < 0) && !passive[member])) {
        return;
      }
      const when =
        piece.slope < 0
          ? piece.from + Math.max(0, (piece.value - torn) / -piece.slope)
          : piece.slope > 0
            ? piece.from + Math.max(0, (far * (1 + CLOSE) - piece.value) / piece.slope)
            : NEVER;
      if (when < until && when < leg.stop) {
        const ending = piece.slope < 0 ? "fell" : "lost";
        leg = { pieces, stop: when, stopping: member, ending, strands };
      }
    });
  });
  return leg;
}

function scanOf(
  bearer: Bearer,
  lead: Path,
  riders: Rider[],
  scales: number[],
  pushed: boolean[],
  from: number,
): Leg {
  const pieces = lead.pieces
    .filter((_, at) => (lead.pieces[at + 1]?.from ?? NEVER) > from)
    .map((piece) =>
      piece.from >= from
        ? piece
        : { from, value: piece.value + piece.slope * (from - piece.from), slope: piece.slope },
    );
  const marks = new Set<number>(pieces.map((piece) => piece.from));
  for (const stage of bearer.stages) {
    if (stage.from > from && stage.from < lead.end) {
      marks.add(stage.from);
    }
  }
  const times = [...marks].sort((left, right) => left - right);
  for (let mark = 0; mark < times.length; mark++) {
    const start = times[mark];
    const until = Math.min(times[mark + 1] ?? NEVER, lead.end);
    if (!(until > start)) {
      continue;
    }
    const at = stageAt(bearer, start);
    const piece = pieceAt(pieces, start);
    const value = piece.value + piece.slope * (start - piece.from);
    let first: Leg | null = null;
    riders.forEach((rider, member) => {
      if (scales[member] <= 0) {
        return;
      }
      const { torn, far, edge } = limitsOf(bearer, at, rider);
      const here = scales[member] * value;
      const pace = scales[member] * piece.slope;
      const crossings: [number, Ending][] = [];
      if (here > edge) {
        crossings.push([start, "freed"]);
      } else if (pushed[member] && here <= torn) {
        crossings.push([start, "fell"]);
      } else if (pushed[member] && here > far * (1 + CLOSE)) {
        crossings.push([start, "lost"]);
      } else if (pushed[member] && pace < 0) {
        crossings.push([start + (torn - here) / pace, "fell"]);
      } else if (pushed[member] && pace > 0) {
        crossings.push([start + (far * (1 + CLOSE) - here) / pace, "lost"]);
      }
      for (const [when, ending] of crossings) {
        if (when < until && (first === null || when < first.stop)) {
          first = { pieces, stop: when, stopping: member, ending };
        }
      }
    });
    if (first !== null) {
      return first;
    }
  }
  return { pieces, stop: lead.end, stopping: -2, ending: lead.ending };
}

export function trainOf(bearer: Bearer, riders: Rider[], fixed: Path[] = [], given?: Spin): Train {
  const around = bearer.stages[0].mass;
  const count = fixed.length;
  const entries = [...fixed.map((path) => path.rider), ...riders];
  const leader = riders.find((rider) => rider.led);
  const leading = leader === undefined ? null : ledPath(bearer, leader);
  const ground = leading?.spin ?? given ?? aloneOf(bearer);
  const free = riders.map((rider) =>
    rider === leader && leading !== null ? leading : pathOf(bearer, rider, ground),
  );
  const spun: { from: number; spin: Spin }[] =
    leader === undefined || leader.born <= bearer.born
      ? [{ from: -NEVER, spin: ground }]
      : [
          { from: -NEVER, spin: aloneOf(bearer) },
          { from: leader.born, spin: ground },
        ];
  const spinAt = (time: number) =>
    (spun.findLast(({ from }) => from <= time) ?? { spin: ground }).spin;
  const windAlone = (time: number, store: number) => {
    const strands: Strand[] = [];
    aloneFrom(bearer, strands, time, store);
    spun.push({ from: time, spin: spinOf(bearer, strands) });
  };
  const own = (entry: number) => entry >= count;
  const spans: Span[][] = entries.map(() => []);
  const ends = entries.map((): { end: number; ending: Ending | null } => ({
    end: NEVER,
    ending: null,
  }));
  const tied = entries.map(() => NEVER);
  const units = new Map<number, Unit>();
  const live = new Set<Unit>();
  const passed = new Set<string>();
  const births = new Map<string, number>();
  const meetings = new Map<Unit, Map<Unit, Meeting | null>>();
  const opened = new Map<Tie, Lock>();
  const closed = new Map<Tie, Lock>();
  let parted: { time: number; ties: Tie[] } = { time: -NEVER, ties: [] };
  const lefts = new Map<number, { since: number; stretch: number }[]>();
  const felt = new Map<number, { since: number; met: Met }[]>();
  const locks: Lock[] = [];
  const pairOf = (one: number, other: number) => `${Math.min(one, other)}:${Math.max(one, other)}`;
  const lineOf = (unit: Unit, entry: number, time: number) => {
    const piece = pieceAt(unit.pieces, time);
    const scale = unit.scales[unit.members.indexOf(entry)];
    return {
      value: scale * (piece.value + piece.slope * (time - piece.from)),
      slope: scale * piece.slope,
    };
  };
  const levelOf = (entry: number, time: number) => {
    const unit = units.get(entry);
    return unit === undefined ? 0 : lineOf(unit, entry, time).value;
  };
  const orbitOf = (value: number, time: number) =>
    Real.pow(value, 1 / POWER) / widthAt(bearer, stageAt(bearer, time));
  const metAt = (entry: number, time: number) =>
    felt.get(entry)?.findLast(({ since }) => since <= time)?.met ?? ALL_MET;
  const feel = (entry: number, time: number) => {
    const stage = givingAt(bearer, stageAt(bearer, time));
    if (!wavedIn(stage) || time >= bearer.tied) {
      return;
    }
    const unit = units.get(entry);
    const still = unit?.members.length === 1 && paceAt(unit.pieces, time) === 0;
    const orbit = orbitOf(levelOf(entry, time), time);
    const month = Math.sqrt((GRAVITY * (stage.mass + entries[entry].mass)) / Real.pow(orbit, 3));
    const met = metBy(month, spinAt(time).rate(time), still ? NONE_MET : metAt(entry, time));
    felt.set(entry, [...(felt.get(entry) ?? []), { since: time, met }]);
  };
  const easedAt = (entry: number, time: number, orbitThen: () => number) => {
    const rider = entries[entry];
    const left = lefts.get(entry)?.findLast(({ since }) => since <= time);
    if (rider.damping === null || !(rider.stretch > 0 || left !== undefined)) {
      return rider.stretch;
    }
    const host = bearer.stages[stageAt(bearer, time)].mass;
    const orbit = orbitThen();
    const turn = Math.sqrt((GRAVITY * (host + rider.mass)) / Real.pow(orbit, 3));
    const rounding =
      (rider.mass * Real.pow(turn, 2) * Real.pow(orbit, 2)) / rider.damping(orbit, host, 0, time);
    const born = rider.stretch * Real.exp(-Math.max(0, time - rider.born) / rounding);
    const kept =
      left === undefined ? 0 : left.stretch * Real.exp(-Math.max(0, time - left.since) / rounding);
    return Math.max(born, kept);
  };
  const freeOf = (entry: number, time: number) =>
    easedAt(entry, time, () => orbitOf(levelOf(entry, time), time));
  const precessionOf = (entry: number, time: number): number | null => {
    const unit = units.get(entry);
    const tie = unit?.ties.find(
      (tie) =>
        tie.step !== null &&
        !tie.slant &&
        orderOf(tie.step) === 1 &&
        (tie.inner === entry || tie.outer === entry),
    );
    if (unit === undefined || tie === undefined || tie.step === null) {
      return null;
    }
    const near = orbitOf(lineOf(unit, tie.inner, time).value, time);
    const far = orbitOf(lineOf(unit, tie.outer, time).value, time);
    const turn = Math.sqrt(
      (GRAVITY * (hostAt(time).mass + entries[tie.outer].mass)) / Real.pow(far, 3),
    );
    const offset = Real.pow(far / near, 1.5) / ratioOf(tie.step) - 1;
    return offset > 0 ? tie.step.fast * turn * offset : null;
  };
  const offsetFor = (inner: number, outer: number, step: Step, time: number) => {
    const one = entries[inner];
    const other = entries[outer];
    if (one.damping === null || orderOf(step) !== 1) {
      return 0;
    }
    const host = hostAt(time);
    const orbit = orbitOf(levelOf(inner, time), time);
    const orbits = [orbit, orbit * spanOf(step)];
    const shared = precessionOf(inner, time) ?? precessionOf(outer, time);
    if (shared !== null) {
      const turn = Math.sqrt((GRAVITY * (host.mass + other.mass)) / Real.pow(orbits[1], 3));
      return Math.min(OFFSET_MOST, shared / (step.fast * turn));
    }
    const signs = signsOf(bearer, [one, other], orbits, time, spinAt(time), [
      metAt(inner, time),
      metAt(outer, time),
    ]);
    const pair: Member[] = [
      { mass: one.mass, orbit: orbits[0], sign: signs[0] },
      { mass: other.mass, orbit: orbits[1], sign: signs[1] },
    ];
    const heats = heatsOf(pair, [[0, 1]], host);
    if (!(heats[0] > 0)) {
      return 0;
    }
    const riders = [one, other];
    const [drive] = drivesOf(
      pair,
      [{ inner: 0, outer: 1, step }],
      heats,
      host,
      (at, heat) => riders[at].damping?.(orbits[at], host.mass, heat, time) ?? 0,
    );
    const forced = heldTo(drive, (heat) => one.damping?.(orbit, host.mass, heat, time) ?? 0);
    if (!(forced > 0)) {
      return 0;
    }
    return Math.min(OFFSET_MOST, offsetOf(step, forced, other.mass / host.mass));
  };
  const nodesOf = (orbit: number, time: number) =>
    (1.5 * bulgeAt(bearer, spinAt(time), time)) / Real.pow(orbit, 2);
  const keyOf = (inner: number, outer: number, step: Step, slant: boolean) =>
    `${inner}:${outer}:${step.fast}:${step.slow}${slant ? ":slant" : ""}`;
  const sooner = (step: Step, inner: Partner, outer: Partner, host: number, time: number) => {
    if (orderOf(step) !== 1) {
      return false;
    }
    const [near, far] = coefficientsOf(step.fast);
    const turnIn = Math.sqrt((GRAVITY * host) / Real.pow(inner.orbit, 3));
    const turnOut = Math.sqrt((GRAVITY * host) / Real.pow(outer.orbit, 3));
    const inward = nodesOf(inner.orbit, time) * turnIn;
    const outward = nodesOf(outer.orbit, time) * turnOut;
    return (
      (Math.abs(near) * outer.mass * turnIn) / (spanOf(step) * host) > 2 * inward * inner.stretch ||
      (Math.abs(far) * inner.mass * turnOut) / host > (inward + outward) * outer.stretch
    );
  };
  const reachedOf = (entry: number, time: number) => {
    const free = freeOf(entry, time);
    const unit = units.get(entry);
    if (unit === undefined || !unit.ties.some((tie) => tie.step !== null && !tie.slant)) {
      return free;
    }
    return Math.max(free, standingOf(unit, time).forced[unit.members.indexOf(entry)] ?? 0);
  };
  const floorOf = (inner: number, outer: number, from: number, to: number) => {
    const wedge =
      (FLOOR_APART / 2) * Real.cbrt((entries[inner].mass + entries[outer].mass) / (3 * around));
    const [near, far] = [inner, outer].map((entry) =>
      Math.max(reachedOf(entry, from), reachedOf(entry, Math.min(to, READ_MOST))),
    );
    const clear = (1 + near + wedge) / Math.max(1 - far - wedge, 1 - WEDGE_MOST);
    return Math.min(births.get(pairOf(inner, outer)) ?? NEVER, Real.pow(clear, POWER));
  };
  const levelsOf = (inner: number, outer: number, time: number): Level[] => {
    const one = entries[inner];
    const other = entries[outer];
    const levels: Level[] = [];
    if (one.regular && other.regular) {
      const regress = nodesOf(orbitOf(levelOf(inner, time), time), time);
      for (const step of STEPS) {
        const offset = offsetFor(inner, outer, step, time);
        const tilted = (orderOf(step) * regress) / step.slow;
        for (const [slant, shift] of [
          [false, offset],
          [true, tilted],
        ] as const) {
          const value = Real.pow(spanOf(step) * Real.pow(1 + shift, 2 / 3), POWER);
          if ((!slant || tilted > 0) && !passed.has(keyOf(inner, outer, step, slant))) {
            levels.push({ value, step, slant });
          }
        }
      }
    }
    return levels;
  };
  const crossOf = (
    low: Unit,
    inner: number,
    high: Unit,
    outer: number,
    time: number,
    until: number,
  ) => {
    const levels = levelsOf(inner, outer, time);
    const marks = [
      ...new Set([time, ...[...low.pieces, ...high.pieces].map((piece) => piece.from)]),
    ]
      .filter((mark) => mark >= time && mark < until)
      .sort((left, right) => left - right);
    for (let mark = 0; mark < marks.length; mark++) {
      const start = marks[mark];
      const stop = marks[mark + 1] ?? until;
      const near = lineOf(low, inner, start);
      const far = lineOf(high, outer, start);
      const ratio = far.value / near.value;
      const floor = floorOf(inner, outer, start, stop);
      const parting =
        paceAt(high.pieces, start) >= paceAt(low.pieces, start) ||
        (start === parted.time &&
          parted.ties.some((tie) => tie.inner === inner && tie.outer === outer));
      const crossing: Level[] = [
        { value: floor, step: null, slant: false },
        ...levels.filter(({ value }) => value > floor * (1 + CLOSE)),
      ];
      let found: Meeting | null = null;
      for (const level of crossing) {
        const closing = far.slope - level.value * near.slope;
        const pressed = level.step === null && !(ratio > level.value * (1 + CLOSE));
        if (pressed ? parting : !(closing < 0 && ratio > level.value * (1 + CLOSE))) {
          continue;
        }
        const when = pressed ? start : start - (far.value - level.value * near.value) / closing;
        if (when <= stop && (found === null || when < found.time)) {
          found = { time: when, inner, outer, step: level.step, slant: level.slant };
        }
      }
      if (found !== null) {
        return found;
      }
    }
    return null;
  };
  const meetOf = (one: Unit, other: Unit, time: number): Meeting | null => {
    const known = meetings.get(one)?.get(other);
    if (known !== undefined) {
      return known;
    }
    const until = Math.min(one.stop, other.stop);
    let best: Meeting | null = null;
    if (until > time) {
      for (const left of one.members) {
        for (const right of other.members) {
          if (!own(left) && !own(right)) {
            continue;
          }
          const low = levelOf(left, time) < levelOf(right, time);
          const found = low
            ? crossOf(one, left, other, right, time, until)
            : crossOf(other, right, one, left, time, until);
          if (found !== null && (best === null || found.time < best.time)) {
            best = found;
          }
        }
      }
    }
    if (!meetings.has(one)) {
      meetings.set(one, new Map());
    }
    meetings.get(one)?.set(other, best);
    return best;
  };
  const hostAt = (time: number): Host => {
    const stage = givingAt(bearer, stageAt(bearer, time));
    return { mass: stage.mass, radius: stage.radius, tide: yieldOf(stage) };
  };
  const standingOf = (unit: Unit, time: number): Standing => {
    const host = hostAt(time);
    const members = unit.members.map((entry) => entries[entry]);
    const orbits = unit.members.map((entry) => orbitOf(lineOf(unit, entry, time).value, time));
    const mets = unit.members.map((entry) => metAt(entry, time));
    const signs = signsOf(bearer, members, orbits, time, spinAt(time), mets);
    const links = unit.ties.map((tie): [number, number] => [
      unit.members.indexOf(tie.inner),
      unit.members.indexOf(tie.outer),
    ]);
    const placed = members.map((rider, at) => ({
      mass: rider.mass,
      orbit: orbits[at],
      sign: signs[at],
    }));
    const heats = heatsOf(placed, links, host).map((heat, at) => (unit.ties[at].slant ? 0 : heat));
    const drives = drivesOf(
      placed,
      unit.ties.map((tie, at) => ({ inner: links[at][0], outer: links[at][1], step: tie.step })),
      heats,
      host,
      (at, heat) => members[at].damping?.(orbits[at], host.mass, heat, time) ?? 0,
    );
    const forced = members.map((rider, at) =>
      heldTo(drives[at], (heat) => rider.damping?.(orbits[at], host.mass, heat, time) ?? 0),
    );
    return { orbits, forced, heats, drives };
  };
  const sidesOf = (ties: Tie[], from: number) => {
    const side = new Set<number>([from]);
    const queue = [from];
    while (queue.length > 0) {
      const entry = queue.pop() ?? from;
      for (const tie of ties) {
        const next = tie.inner === entry ? tie.outer : tie.outer === entry ? tie.inner : -1;
        if (next >= 0 && !side.has(next)) {
          side.add(next);
          queue.push(next);
        }
      }
    }
    return [...side];
  };
  const sortedBy = (members: number[], values: Map<number, number>) =>
    [...members].sort((left, right) => (values.get(left) ?? 0) - (values.get(right) ?? 0));
  const aloneAt = (entry: number, time: number, values: Map<number, number>): Path => {
    if (!own(entry)) {
      return fixed[entry];
    }
    if (tied[entry] === NEVER) {
      return free[entry - count];
    }
    const rider = { ...entries[entry], orbit: orbitOf(values.get(entry) ?? 0, time), born: time };
    return rider.led
      ? ledFrom(bearer, rider, time, spinAt(time).store(time))
      : pathOf(bearer, rider, spinAt(time), metAt(entry, time));
  };
  const chainOf = (sorted: number[], ties: Tie[], time: number, values: Map<number, number>) => {
    const anchor = sorted.find((entry) => !own(entry)) ?? null;
    const base = values.get(anchor ?? sorted[0]) ?? 1;
    const scales = sorted.map((entry) => (values.get(entry) ?? 0) / base);
    const riders = sorted.map((entry) => entries[entry]);
    const passive = sorted.map((entry) =>
      ties.some(
        (tie) =>
          tie.step === null &&
          (tie.inner === entry || tie.outer === entry) &&
          entries[entry].mass < entries[tie.inner === entry ? tie.outer : tie.inner].mass,
      ),
    );
    const leg =
      anchor === null
        ? driveOf(
            bearer,
            riders,
            scales,
            passive,
            time,
            base,
            spinAt(time),
            sorted.map((entry) => metAt(entry, time)),
          )
        : scanOf(
            bearer,
            fixed[anchor],
            riders,
            scales.map((scale, at) => (own(sorted[at]) ? scale : 0)),
            sorted.map(own),
            time,
          );
    return { anchor, scales, leg };
  };
  const swungOf = (entry: number, time: number, values: Map<number, number>, held: boolean) => {
    const rider = entries[entry];
    const at = stageAt(bearer, time);
    const orbit = orbitOf(values.get(entry) ?? 0, time);
    const swing = rider.mass * Math.sqrt(orbit);
    if (!own(entry)) {
      const pace = paceAt(fixed[entry].pieces, time);
      return { swing, pace, least: pace, most: pace };
    }
    const spin = spinAt(time);
    const [sign] = signsOf(bearer, [rider], [orbit], time, spin, [metAt(entry, time)]);
    const pace =
      rider.led && time < bearer.tied && spin.held(time)
        ? paceAt(aloneAt(entry, time, values).pieces, time)
        : (sign * pullOf(givingAt(bearer, at), rider.mass)) / Real.pow(orbit, POWER);
    const { far } = limitsOf(bearer, at, rider);
    const month = hemOf(rider, orbit, wavedIn(givingAt(bearer, at)));
    const rest = Math.min(far, Real.pow(widthAt(bearer, at) * month, POWER)) * (1 - CLOSE);
    const walled = held && sign > 0 && (values.get(entry) ?? 0) >= rest;
    return { swing, pace, least: -NEVER, most: walled ? 0 : NEVER };
  };
  const balanceOf = (members: number[], ties: Tie[], time: number, values: Map<number, number>) => {
    const sorted = sortedBy(members, values);
    const contacts = ties.map(({ inner, outer, step }) => {
      const [near, far] = [sorted.indexOf(inner), sorted.indexOf(outer)];
      const between = far - near + (step === null ? sorted.length : 0);
      return { inner: near, outer: far, rank: between * sorted.length + near };
    });
    const loose = new Set<number>();
    for (;;) {
      const { pushes } = balanced(
        sorted.map((entry) => swungOf(entry, time, values, !loose.has(entry))),
        contacts,
      );
      const shoved = ties.flatMap(({ inner, outer, step }, at) =>
        step === null &&
        pushes[at] > 0 &&
        entries[inner].mass > entries[outer].mass &&
        !loose.has(outer)
          ? [outer]
          : [],
      );
      if (shoved.length === 0) {
        return ties.filter((_, at) => pushes[at] > 0);
      }
      for (const entry of shoved) {
        loose.add(entry);
      }
    }
  };
  const buildOf = (
    members: number[],
    ties: Tie[],
    time: number,
    values: Map<number, number>,
  ): Unit => {
    const sorted = sortedBy(members, values);
    if (sorted.length === 1) {
      const [entry] = sorted;
      const path = aloneAt(entry, time, values);
      if (path.rider.led && own(entry) && tied[entry] < NEVER) {
        spun.push({ from: time, spin: path.spin });
      }
      const leg = own(entry)
        ? scanOf(bearer, path, [entries[entry]], [1], [false], Math.max(time, path.rider.born))
        : null;
      return {
        members: sorted,
        scales: [1],
        ties: [],
        pieces: path.pieces,
        stop: leg?.stop ?? path.end,
        stopping: 0,
        ending: leg?.ending ?? path.ending,
        anchor: own(entry) ? null : entry,
      };
    }
    const { anchor, scales, leg } = chainOf(sorted, ties, time, values);
    if (leader !== undefined && sorted.some((entry) => entries[entry] === leader)) {
      if (leg.strands === undefined) {
        windAlone(time, spinAt(time).store(time));
      } else {
        spun.push({ from: time, spin: spinOf(bearer, leg.strands, boundAt(bearer, time)) });
      }
    }
    return {
      members: sorted,
      scales,
      ties,
      pieces: leg.pieces,
      stop: leg.stop,
      stopping: leg.stopping === -2 ? sorted.indexOf(anchor ?? sorted[0]) : leg.stopping,
      ending: leg.ending,
      anchor,
    };
  };
  const formOf = (
    members: number[],
    ties: Tie[],
    time: number,
    values: Map<number, number>,
  ): Unit[] => {
    const left = new Set(members);
    const formed: Unit[] = [];
    while (left.size > 0) {
      const [first] = left;
      const part = sidesOf(ties, first);
      for (const entry of part) {
        left.delete(entry);
      }
      const inside = ties.filter((tie) => part.includes(tie.inner));
      const unit = buildOf(part, inside, time, values);
      if (inside.length > 0) {
        inside.forEach((tie) => {
          const found = escapeOf(unit, tie, time);
          const growing = tie.escape < NEVER && found.since <= time;
          tie.escape = growing ? Math.min(tie.escape, found.escape) : found.escape;
          tie.stirs = growing ? tie.stirs : found.since;
          tie.loose = Math.min(tie.escape, kickOf(unit, tie, time));
        });
        for (const entry of part) {
          tied[entry] = Math.min(tied[entry], time);
        }
      }
      formed.push(unit);
    }
    return formed;
  };
  const roundingAt = (unit: Unit, tie: Tie, time: number): number | null => {
    if (tie.step === null || tie.slant) {
      return null;
    }
    const host = hostAt(time);
    const standing = standingOf(unit, time);
    const bounds = looseOf(
      tie.step,
      entries[tie.inner].mass / host.mass,
      entries[tie.outer].mass / host.mass,
    );
    for (const [side, entry] of [tie.inner, tie.outer].entries()) {
      const at = unit.members.indexOf(entry);
      const rider = entries[entry];
      const forced = standing.forced[at];
      if (rider.damping === null || !(forced > bounds[side])) {
        continue;
      }
      const growth = growthOf(
        tie.step,
        entries[tie.inner].mass / host.mass,
        entries[tie.outer].mass / host.mass,
        side,
        forced,
      );
      if (!(growth > 0)) {
        continue;
      }
      const orbit = standing.orbits[at];
      const { heat, rest } = standing.drives[at];
      const turn = Math.sqrt((GRAVITY * (host.mass + rider.mass)) / Real.pow(orbit, 3));
      const own = rider.damping(
        orbit,
        host.mass,
        Math.max(0, heat - rest * Real.pow(forced, 2)),
        time,
      );
      return (
        (ESCAPE_GROWTHS * rider.mass * Real.pow(turn, 2) * Real.pow(orbit, 2)) /
        ((own + rest) * growth)
      );
    }
    return null;
  };
  const escapeOf = (unit: Unit, tie: Tie, from: number) => {
    const until = Math.min(unit.stop, READ_MOST);
    const marks = new Set<number>([from]);
    for (let step = 0; PULL_FIRST * Real.pow(10, step / PULL_NODES) < until; step++) {
      marks.add(PULL_FIRST * Real.pow(10, step / PULL_NODES));
    }
    for (const stage of bearer.stages) {
      marks.add(stage.from);
    }
    marks.add(bearer.tied);
    const times = [...marks].filter((mark) => mark >= from && mark < until).sort((a, b) => a - b);
    for (const time of times) {
      const rounding = roundingAt(unit, tie, time);
      if (rounding !== null) {
        return { since: time, escape: time + rounding };
      }
    }
    return { since: NEVER, escape: NEVER };
  };
  const kickOf = (unit: Unit, tie: Tie, time: number) => {
    if (!(tie.reach < NEVER)) {
      return NEVER;
    }
    const scale = unit.scales[unit.members.indexOf(tie.inner)];
    for (const [index, piece] of unit.pieces.entries()) {
      const until = Math.min(unit.pieces[index + 1]?.from ?? NEVER, unit.stop);
      const start = Math.max(piece.from, time);
      if (until <= start) {
        continue;
      }
      const value = scale * (piece.value + piece.slope * (start - piece.from));
      if (value >= tie.reach) {
        return start;
      }
      const when = start + (tie.reach - value) / (scale * piece.slope);
      if (piece.slope > 0 && when < until) {
        return when;
      }
    }
    return NEVER;
  };
  const retire = (unit: Unit, time: number) => {
    live.delete(unit);
    meetings.delete(unit);
    for (const known of meetings.values()) {
      known.delete(unit);
    }
    for (const entry of unit.members) {
      const span = spans[entry].at(-1);
      if (span !== undefined && span.unit === unit) {
        span.to = time;
      }
      units.delete(entry);
    }
  };
  const settle = (unit: Unit, time: number) => {
    live.add(unit);
    for (const entry of unit.members) {
      units.set(entry, unit);
      spans[entry].push({ from: time, to: NEVER, unit });
    }
  };
  const replace = (old: Unit[], members: number[], ties: Tie[], time: number) => {
    if (parted.time !== time) {
      parted = { time, ties: [] };
    }
    const all = new Set(old);
    const asked = new Set(members);
    const met = new Set(ties);
    const joins = (tie: Tie) =>
      !met.has(tie) &&
      (asked.has(tie.inner) || asked.has(tie.outer)) &&
      [tie.inner, tie.outer].every((entry) => {
        const unit = units.get(entry);
        return asked.has(entry) || (unit !== undefined && !all.has(unit));
      });
    for (let tie = parted.ties.find(joins); tie !== undefined; tie = parted.ties.find(joins)) {
      met.add(tie);
      for (const entry of [tie.inner, tie.outer]) {
        const unit = units.get(entry);
        if (unit !== undefined && !all.has(unit)) {
          all.add(unit);
          for (const member of unit.members) {
            asked.add(member);
          }
          for (const other of unit.ties) {
            met.add(other);
          }
        }
      }
    }
    for (const entry of asked) {
      feel(entry, time);
    }
    const values = new Map([...asked].map((entry) => [entry, levelOf(entry, time)]));
    const kept = balanceOf([...asked], [...met], time, values);
    parted.ties = [
      ...parted.ties.filter((tie) => !met.has(tie)),
      ...[...met].filter((tie) => !kept.includes(tie)),
    ];
    for (const unit of all) {
      retire(unit, time);
    }
    for (const unit of formOf([...asked], kept, time, values)) {
      settle(unit, time);
    }
    const standing = new Set<Tie>();
    for (const unit of live) {
      for (const tie of unit.ties) {
        standing.add(tie);
        const shut = closed.get(tie);
        if (shut !== undefined && shut.to === time) {
          shut.to = NEVER;
          opened.set(tie, shut);
        } else if (tie.step !== null && !opened.has(tie)) {
          const lock = {
            inner: entries[tie.inner],
            outer: entries[tie.outer],
            step: tie.step,
            slant: tie.slant,
            from: time,
            stirs: tie.stirs,
            to: NEVER,
          };
          opened.set(tie, lock);
          closed.set(tie, lock);
          locks.push(lock);
        }
        const lock = opened.get(tie);
        if (lock !== undefined) {
          lock.stirs = tie.stirs;
        }
      }
    }
    for (const [tie, lock] of opened) {
      if (!standing.has(tie)) {
        lock.to = time;
        opened.delete(tie);
      }
    }
  };
  const order = entries
    .map((_, entry) => entry)
    .sort((left, right) => entries[left].born - entries[right].born);
  const crowdedAt = (entry: number, value: number, time: number) => {
    const { mass, stretch, regular } = entries[entry];
    const orbit = orbitOf(value, time);
    const host = bearer.stages[stageAt(bearer, time)].mass;
    return (
      !regular &&
      [...units.keys()].some((other) => {
        const there = orbitOf(levelOf(other, time), time);
        const [near, far] = orbit < there ? [orbit, there] : [there, orbit];
        const [inner, outer] =
          orbit < there ? [stretch, freeOf(other, time)] : [freeOf(other, time), stretch];
        const hill = Real.cbrt((mass + entries[other].mass) / (3 * host));
        const clear = far * (1 - outer) - near * (1 + inner);
        return clear < ((MOONS_APART * hill) / 2) * (near + far) * (1 - CLOSE);
      })
    );
  };
  let waiting = 0;
  let time = order.length === 0 ? NEVER : entries[order[0]].born;
  for (let round = 0; time < NEVER; round++) {
    if (round === ROUNDS_MOST) {
      throw new Error(
        `The moons of a planet of ${around} kg still tie and part ${time} s after ${round} rounds.`,
      );
    }
    while (waiting < order.length && entries[order[waiting]].born <= time) {
      const entry = order[waiting];
      waiting += 1;
      const value = Real.pow(widthAt(bearer, stageAt(bearer, time)) * entries[entry].orbit, POWER);
      if (crowdedAt(entry, value, time)) {
        ends[entry] = { end: time, ending: "lost" };
        continue;
      }
      const unit = buildOf([entry], [], time, new Map([[entry, value]]));
      for (const other of units.keys()) {
        const mine = lineOf(unit, entry, time).value;
        const theirs = levelOf(other, time);
        births.set(pairOf(entry, other), Math.max(mine, theirs) / Math.min(mine, theirs));
      }
      settle(unit, time);
    }
    let next = waiting < order.length ? entries[order[waiting]].born : NEVER;
    let act: (() => void) | null = next < NEVER ? () => {} : null;
    for (const unit of live) {
      if (unit.stop < next) {
        next = unit.stop;
        act = () => {
          const ending = unit.stopping >= 0 ? unit.ending : null;
          const gone = ending === null ? null : unit.members[unit.stopping];
          if (gone !== null && gone !== undefined) {
            ends[gone] = { end: unit.stop, ending };
            if (entries[gone] === leader && (ending !== "fell" || unit.members.length > 1)) {
              const at = stageAt(bearer, unit.stop);
              const orbit = orbitOf(levelOf(gone, unit.stop), unit.stop);
              const swung = swingOf(bearer.stages[at].mass, leader.mass) * Math.sqrt(orbit);
              const store = spinAt(unit.stop).store(unit.stop);
              windAlone(unit.stop, ending === "fell" ? store + swung : store);
            }
          }
          replace(
            [unit],
            unit.members.filter((entry) => entry !== gone),
            unit.ties.filter((tie) => tie.inner !== gone && tie.outer !== gone),
            unit.stop,
          );
        };
      }
      for (const tie of unit.ties) {
        if (tie.loose < next) {
          next = tie.loose;
          act = () => {
            const { forced } = standingOf(unit, tie.loose);
            for (const entry of [tie.inner, tie.outer]) {
              const stretch = forced[unit.members.indexOf(entry)];
              lefts.set(entry, [...(lefts.get(entry) ?? []), { since: tie.loose, stretch }]);
            }
            replace(
              [unit],
              unit.members,
              unit.ties.filter((other) => other !== tie),
              tie.loose,
            );
          };
        }
      }
    }
    const all = [...live];
    for (let one = 0; one < all.length; one++) {
      for (let other = one + 1; other < all.length; other++) {
        const meeting = meetOf(all[one], all[other], time);
        if (meeting !== null && meeting.time < next) {
          next = meeting.time;
          const low = all[one];
          const high = all[other];
          act = () => {
            const near = units.get(meeting.inner);
            const far = units.get(meeting.outer);
            if (near === undefined || far === undefined) {
              return;
            }
            const { step, slant } = meeting;
            if (step !== null) {
              passed.add(keyOf(meeting.inner, meeting.outer, step, slant));
              meetings.get(low)?.delete(high);
              const host = bearer.stages[stageAt(bearer, meeting.time)].mass;
              const partnerOf = (entry: number, unit: Unit) => {
                const line = lineOf(unit, entry, meeting.time);
                const orbit = orbitOf(line.value, meeting.time);
                return {
                  mass: entries[entry].mass,
                  stretch: freeOf(entry, meeting.time),
                  orbit,
                  pace: (orbit * line.slope) / (POWER * line.value),
                };
              };
              const seeds = [entries[meeting.inner].seed, entries[meeting.outer].seed] as const;
              const inside = partnerOf(meeting.inner, near);
              const beyond = partnerOf(meeting.outer, far);
              if (slant && sooner(step, inside, beyond, host, meeting.time)) {
                return;
              }
              const chance = slant
                ? chanceOf(step, { ...inside, stretch: 0 }, { ...beyond, stretch: 0 }, host, 0)
                : chanceOf(step, inside, beyond, host, apsesOf(...seeds, step));
              const draw = drawOf(...seeds, step);
              if (!(draw < chance) || (near.anchor !== null && far.anchor !== null)) {
                return;
              }
            } else if (near.anchor !== null && far.anchor !== null) {
              const squeezed = [meeting.inner, meeting.outer]
                .filter(own)
                .sort((left, right) => entries[left].mass - entries[right].mass)[0];
              const unit = units.get(squeezed);
              if (unit !== undefined) {
                ends[squeezed] = { end: meeting.time, ending: "lost" };
                replace(
                  [unit],
                  unit.members.filter((entry) => entry !== squeezed),
                  unit.ties.filter((tie) => tie.inner !== squeezed && tie.outer !== squeezed),
                  meeting.time,
                );
              }
              return;
            }
            const kicked = step !== null && !(step.fast === 2 && step.slow === 1);
            const tie: Tie = {
              inner: meeting.inner,
              outer: meeting.outer,
              step,
              slant,
              since: meeting.time,
              stirs: NEVER,
              escape: NEVER,
              reach: kicked ? KICKED * levelOf(meeting.inner, meeting.time) : NEVER,
              loose: NEVER,
            };
            replace(
              [near, far],
              [...near.members, ...far.members],
              [...near.ties, ...far.ties, tie],
              meeting.time,
            );
          };
        }
      }
    }
    if (act === null || next > READ_MOST) {
      break;
    }
    time = Math.max(time, next);
    act();
  }
  const lasts = new Map<number, Last>();
  for (const unit of [...live]) {
    if (unit.stop < NEVER) {
      unit.members.forEach((entry, at) => {
        lasts.set(entry, { time: unit.stop, ending: at === unit.stopping ? unit.ending : null });
      });
    }
    retire(unit, NEVER);
  }
  for (const lock of opened.values()) {
    lock.to = NEVER;
  }
  const standings = new Map<Unit, { time: number; standing: Standing }>();
  const standingAt = (unit: Unit, when: number) => {
    const known = standings.get(unit);
    if (known !== undefined && known.time === when) {
      return known.standing;
    }
    const standing = standingOf(unit, when);
    standings.set(unit, { time: when, standing });
    return standing;
  };
  const spanAt = (entry: number, when: number) =>
    spans[entry].find((span) => when >= span.from && when < span.to) ?? null;
  const spin: Spin = {
    marks: spun.flatMap(({ from, spin }, at) => {
      const until = spun[at + 1]?.from ?? NEVER;
      return [from, ...spin.marks].filter((mark) => mark > -NEVER && mark >= from && mark < until);
    }),
    store: (time) => spinAt(time).store(time),
    rate: (time) => spinAt(time).rate(time),
    drain: (time) => spinAt(time).drain(time),
    held: (time) => spinAt(time).held(time),
  };
  const paths = riders.map((rider, at): Path => {
    const entry = count + at;
    const pieces: Piece[] = [];
    for (const span of spans[entry]) {
      const scale = span.unit.scales[span.unit.members.indexOf(entry)];
      span.unit.pieces.forEach((piece, index) => {
        const until = span.unit.pieces[index + 1]?.from ?? NEVER;
        if (until <= span.from || piece.from >= span.to) {
          return;
        }
        const from = Math.max(piece.from, span.from);
        pieces.push({
          from,
          value: scale * (piece.value + piece.slope * (from - piece.from)),
          slope: scale * piece.slope,
        });
      });
    }
    if (pieces.length === 0) {
      pieces.push(free[at].pieces[0]);
    }
    const { end, ending } = ends[entry];
    const last = lasts.get(entry);
    const read = (
      asked: number,
      pick: (standing: Standing, member: number) => number,
      none: number,
    ) => {
      const when = Math.min(asked, last?.time ?? NEVER);
      const span = spanAt(entry, Math.max(when, rider.born));
      if (span === null || span.unit.members.length === 1 || when >= end) {
        return none;
      }
      return pick(
        standingAt(span.unit, Math.max(when, rider.born)),
        span.unit.members.indexOf(entry),
      );
    };
    const forced = (when: number) => read(when, (standing, member) => standing.forced[member], 0);
    return {
      rider,
      pieces,
      end,
      ending,
      ...(last === undefined ? {} : { last }),
      spin,
      held: (when) => rider === leader && when < end && spin.held(when),
      forced,
      oval: (when) => {
        const time = Math.max(Math.min(when, last?.time ?? NEVER), rider.born);
        const eased = easedAt(entry, time, () => orbitOf(levelAt(pieces, time), time));
        return Math.max(eased, forced(time));
      },
      heat: (when) => read(when, (standing, member) => standing.drives[member].heat, 0),
      rest: (when) => read(when, (standing, member) => standing.drives[member].rest, 0),
    };
  });
  const forcedOf = (rider: Rider, when: number) => {
    const entry = entries.indexOf(rider);
    if (entry < 0) {
      return 0;
    }
    const span = spanAt(entry, when);
    return span === null || span.unit.members.length === 1
      ? 0
      : standingAt(span.unit, when).forced[span.unit.members.indexOf(entry)];
  };
  const at = (when: number): Bond[] => {
    const seen = new Set<Unit>();
    const bonds: Bond[] = [];
    for (const list of spans) {
      for (const span of list) {
        if (when < span.from || when >= span.to || seen.has(span.unit)) {
          continue;
        }
        seen.add(span.unit);
        const { unit } = span;
        if (!unit.ties.some((tie) => tie.step !== null)) {
          continue;
        }
        const standing = standingAt(unit, when);
        unit.ties.forEach((tie, index) => {
          if (tie.step === null) {
            return;
          }
          bonds.push({
            inner: entries[tie.inner],
            outer: entries[tie.outer],
            step: tie.step,
            slant: tie.slant,
            heat: standing.heats[index],
            forced: standing.forced[unit.members.indexOf(tie.inner)],
          });
        });
      }
    }
    return bonds;
  };
  return { paths, spin, locks, at, forcedOf };
}

export function pullsOf(
  from: number,
  age: number,
  marks: number[],
  at: (time: number) => Omit<Pull, "since"> | null,
  trim: (value: number) => number,
): Pull[] {
  if (from > READ_MOST) {
    return [];
  }
  const times: [number, number][] = [[from, from]];
  let end = PULL_FIRST;
  for (let step = 1; end < age && end < READ_MOST; step++) {
    end = Math.min(READ_MOST, PULL_FIRST * Real.pow(10, step / PULL_NODES));
    if (end > from) {
      times.push([end, end]);
    }
  }
  if (PULL_FIRST > from) {
    times.push([PULL_FIRST, PULL_FIRST]);
  }
  for (const mark of new Set(marks)) {
    if (mark > from && mark < end) {
      times.push([mark, mark * (1 - PULL_BEFORE)], [mark, mark]);
    }
  }
  times.sort((left, right) => left[0] - right[0] || left[1] - right[1]);
  const pulls: Pull[] = [];
  for (const [since, when] of times) {
    const here = at(when);
    if (here === null || !Number.isFinite(here.orbit) || !Number.isFinite(here.heat)) {
      break;
    }
    const pull: Pull = {
      since,
      orbit: trim(here.orbit),
      around: trim(here.around),
      heat: trim(here.heat),
      ...(here.rest === undefined || !(here.heat > 0) ? {} : { rest: trim(here.rest) }),
      ...(here.most === undefined ? {} : { most: trim(here.most) }),
    };
    const last = pulls.at(-1);
    if (
      last === undefined ||
      last.since !== pull.since ||
      last.orbit !== pull.orbit ||
      last.around !== pull.around ||
      last.heat !== pull.heat ||
      last.rest !== pull.rest ||
      last.most !== pull.most
    ) {
      pulls.push(pull);
    }
  }
  return pulls;
}

export function spaceOf(bearer: Bearer, path: Path, others: Path[], time: number): number {
  const { orbit } = fateOf(bearer, path, time);
  const at = stageAt(bearer, time);
  const { mass } = bearer.stages[at];
  const rest = bearer.rest * bearer.hold * Real.cbrt(widthAt(bearer, at));
  let most = Math.min(1 - tearOf(bearer, at, path.rider.grain) / orbit, rest / orbit - 1);
  for (const other of others) {
    if (other === path || other.rider.born > time) {
      continue;
    }
    const near = fateOf(bearer, other, time);
    if (!near.fell && !near.lost) {
      const hill = Real.cbrt((path.rider.mass + other.rider.mass) / (3 * mass));
      const { regular, stretch } = other.rider;
      const apart = regular ? MOONS_APART : FLOOR_APART;
      const room = Math.abs(near.orbit - orbit) - (apart * hill * (near.orbit + orbit)) / 2;
      const left = regular ? room / 2 : room - stretch * near.orbit;
      most = Math.min(most, left / orbit);
    }
  }
  return Math.max(0, most);
}

export function ovalOf(bearer: Bearer, path: Path, others: Path[], time: number): number {
  return Math.min(path.oval(time), spaceOf(bearer, path, others, time));
}

export function dayOf(spin: Spin, time: number): number {
  return (2 * Math.PI) / Math.max(spin.rate(time), 1e-30);
}

export function fateOf(bearer: Bearer, path: Path, time: number): Fate {
  const { rider, end, ending, last } = path;
  if (time < rider.born) {
    return { orbit: rider.orbit, fell: false, fall: NEVER, held: false, lost: false };
  }
  const late = last !== undefined && time >= last.time && time < NEVER ? last : null;
  const stopped = ending !== null && time >= end ? { time: end, ending } : late;
  if (stopped !== null && stopped.ending !== null) {
    const fell = stopped.ending === "fell";
    const orbit = tearOf(bearer, stageAt(bearer, stopped.time), rider.grain);
    return { orbit, fell, fall: fell ? stopped.time : NEVER, held: false, lost: !fell };
  }
  const orbit = orbitAt(bearer, path, stopped?.time ?? time);
  return { orbit, fell: false, fall: NEVER, held: path.held(time), lost: false };
}

export function cycleOf(
  bearer: Bearer,
  first: Feed,
  rim: Gathering,
  spin: Spin = aloneOf(bearer),
): { feeds: Feed[]; moons: Cycled[] } {
  const feeds: Feed[] = [];
  const moons: Cycled[] = [];
  let { at, mass } = first;
  for (let turn = 0; turn < TURNS_MOST; turn++) {
    feeds.push({ at, mass, wreck: turn === 0 ? first.wreck : "return" });
    const fed = stageAt(bearer, at);
    const host = bearer.stages[fed];
    const spread = spreadOf(mass, host.mass, rim.turn);
    const gathered = GATHERED * mass;
    const grain = rim.grain(gathered);
    if (spread > rim.wear || tearOf(bearer, fed, grain) <= PLUNGE * host.radius) {
      break;
    }
    const born = at + spread;
    const birth = stageAt(bearer, born);
    const edge = Math.max(rim.edge, HELD_CLEAR * tearOf(bearer, birth, grain));
    const even = born >= bearer.tied ? NEVER : syncOf(bearer.stages[birth].mass, dayOf(spin, born));
    const orbit = Math.max(even > edge ? Math.min(IN_STEP * edge, SYNC_SHY * even) : edge, edge);
    if (orbit > reachOf(bearer, birth, { stretch: 0, far: NEVER }, bearer.rest)) {
      break;
    }
    const rider = {
      mass: gathered,
      orbit,
      born,
      stretch: 0,
      grain,
      far: NEVER,
      led: false,
      seed: 0,
      regular: false,
      damping: null,
    };
    const path = pathOf(bearer, rider, spin);
    const end = path.ending === null ? NEVER : path.end;
    moons.push({ mass: gathered, born, end, turn: turn + 1, path });
    if (path.ending !== "fell") {
      break;
    }
    at = path.end;
    mass = gathered;
  }
  return { feeds, moons };
}

export function shownOf(moons: Cycled[]): Cycled[] {
  const shown: Cycled[] = [];
  for (const moon of [...moons].sort(
    (left, right) => left.born - right.born || right.mass - left.mass,
  )) {
    const last = shown.at(-1);
    if (last === undefined || last.end <= moon.born) {
      shown.push(moon);
    } else if (moon.mass > last.mass) {
      shown[shown.length - 1] = { ...last, end: moon.born };
      shown.push(moon);
    }
  }
  return shown;
}

export function chains(
  host: Turner,
  first: Feed,
  rim: Pick<Rim, "edge" | "turn" | "wear">,
): boolean {
  return (
    first.mass < CHAIN_MOST * host.mass &&
    spreadOf(first.mass, host.mass, rim.turn) < rim.wear &&
    syncOf(host.mass, host.day) < IN_STEP * rim.edge
  );
}

function shapeOf(place: number): number {
  return place < TWO_ONE
    ? Real.pow(place / TWO_ONE, NEAR_POWER)
    : Real.pow((place + 1) / IN_STEP, FAR_POWER);
}

function placeOf(shape: number): number {
  return shape < 1
    ? TWO_ONE * Real.pow(shape, 1 / NEAR_POWER)
    : IN_STEP * Real.pow(shape, 1 / FAR_POWER) - 1;
}

export function spentOf(left: number, worn: number): number {
  const root = 1 / Math.sqrt(worn);
  return 1 - left + root * (Real.atan(root) - Real.atan(root / left));
}

function leftAt(spent: number, worn: number, least: number): number {
  let low = least;
  let high = 1;
  for (let halving = 0; halving < HALVINGS; halving++) {
    const middle = Math.sqrt(low * high);
    if (spentOf(middle, worn) >= spent) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return low;
}

export function chainOf(
  host: Turner,
  first: Feed,
  rim: Rim,
  outer: number,
  tied: number,
  random: Random,
  day: (time: number) => number = () => host.day,
): Link[] {
  const worn = rim.wear / spreadOf(first.mass, host.mass, rim.turn);
  const least = 1 / Math.sqrt(worn);
  const share = GATHERED * first.mass;
  const total = share * spentOf(least, worn);
  const edge = Math.max(rim.edge, HELD_CLEAR * rim.torn(share));
  const [low, high] = CHAIN_STEP;
  const places: number[] = [];
  for (let place = edge / outer - 1; place <= CHAIN_REACH; ) {
    places.push(place);
    place = placeOf(shapeOf(place) * low * Real.pow(high / low, random.next()));
  }
  const shapes = places.map(shapeOf);
  const scale = total / shapes.reduce((sum, shape) => sum + shape, 0);
  const links: Link[] = [];
  let gathered = 0;
  for (let at = places.length - 1; at >= 0; at--) {
    const mass = scale * shapes[at];
    gathered += mass;
    const left = leftAt(gathered / share, worn, least);
    const born = first.at + (rim.wear / 2) * Real.log((Real.pow(left, -2) + worn) / (1 + worn));
    const orbit = outer * (1 + places[at]);
    const even = syncOf(host.mass, day(born));
    if (mass >= CHAIN_LEAST && born < tied && orbit > even && orbit <= rim.far) {
      links.push({ mass, orbit, born });
    }
  }
  return links;
}
