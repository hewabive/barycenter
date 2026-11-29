import { spreadOf } from "./disks.ts";
import { interiorOf } from "./interior.ts";
import { BROWN_LEAST, densityOf, GRAVITY } from "./physics.ts";
import type { Random } from "./random.ts";
import type { Physics, Wreck } from "./types.ts";

const TIDE_BROWN = 1e-6;
const WAVES_FIT = 0.33;
const WAVES_SPREAD = 0.7;
const HARD = new Set(["iron", "rock", "ice"]);
const SOLID_LOSS = 100;
const LOVE_MOST = 0.4;
const ROCK_STIFF = 5e10;
export const ICE_STIFF = 4e9;
const POWER = 6.5;
const SCAN = 48;
const HALVINGS = 40;
const SPIN_MOST = 0.8;
const RIGID = 1.44;
const FLUID = 2.44;
export const PLUNGE = 1.02;
const IN_STEP = 2 ** (2 / 3);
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

export const MOONS_APART = 5;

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
}

export interface Bearer {
  stages: Stage[];
  day: number;
  tide: number | null;
  turning: number;
  tied: number;
  hold: number;
  rest: number;
  edge: number;
}

export interface Rider {
  mass: number;
  orbit: number;
  born: number;
  stretch: number;
  grain: number;
  far: number;
  led: boolean;
  set: number;
  late: boolean;
}

export type Ending = "fell" | "lost" | "freed";

export interface Piece {
  from: number;
  value: number;
  slope: number;
}

export interface Path {
  rider: Rider;
  pieces: Piece[];
  end: number;
  ending: Ending | null;
  day: (time: number) => number;
  held: (time: number) => boolean;
}

export interface Fate {
  orbit: number;
  day: number;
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
  return Math.cbrt((GRAVITY * mass * day ** 2) / (4 * Math.PI ** 2));
}

export function tornAt(radius: number, density: number, grain: number, fluid = false): number {
  return radius * Math.max(PLUNGE, (fluid ? FLUID : RIGID) * Math.cbrt(density / grain));
}

type Wrapped = Pick<
  Physics,
  "mass" | "radius" | "day" | "heat" | "glow" | "iron" | "rock" | "ice" | "gas"
>;

export function wavesOf(body: Wrapped): number {
  const inside = interiorOf(body);
  const core = (inside?.layers ?? []).filter((layer) => HARD.has(layer.matter));
  const reach = core.reduce((most, layer) => Math.max(most, layer.radius), 0);
  const heft = core.reduce((sum, layer) => sum + layer.mass, 0);
  if (!(reach > 0 && heft > 0 && heft < body.mass)) {
    return 0;
  }
  const share = reach / body.radius;
  const contrast = (body.mass - heft) / (body.radius ** 3 - reach ** 3) / (heft / reach ** 3);
  const step = ((1 - contrast) / contrast) * share ** 3;
  const turn = (2 * Math.PI) / body.day;
  const spin = Math.min(SPIN_MOST ** 2, (turn ** 2 * body.radius ** 3) / (GRAVITY * body.mass));
  const shell = share ** 5 / (1 - share ** 5);
  return ((100 * Math.PI) / 63) * spin * shell * (1 + step) * (1 + 2.5 * step) ** -2;
}

export function tideOf(body: Wrapped, draw: number): number {
  if (body.mass >= BROWN_LEAST) {
    return TIDE_BROWN;
  }
  return WAVES_FIT * wavesOf(body) * 10 ** (WAVES_SPREAD * (2 * draw - 1));
}

export function yieldOf(host: Pick<Turner, "mass" | "radius" | "ice" | "tide">): number {
  if (host.tide !== null) {
    return host.tide;
  }
  const stiff = ROCK_STIFF * (ICE_STIFF / ROCK_STIFF) ** host.ice;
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
  return (GRAVITY * host ** 2 * body.radius ** 5 * turn) / body.orbit ** 6;
}

export function roundingOf(body: Circling, host: number, loss: number): number {
  const turn = (2 * Math.PI) / body.year;
  return (
    ((2 / 21) * (body.mass / host) * (body.orbit / body.radius) ** 5) /
    (Math.max(loss, 1e-30) * turn)
  );
}

export function pairedHeat(inner: Circling, outer: Circling, host: Turner): number {
  const loss = yieldOf(host);
  const torque = (moon: Circling) =>
    (1.5 * loss * GRAVITY * moon.mass ** 2 * host.radius ** 5) / moon.orbit ** 6;
  const swing = (moon: Circling) => moon.mass * Math.sqrt(GRAVITY * host.mass * moon.orbit);
  const turn = (moon: Circling) => (2 * Math.PI) / moon.year;
  const pushed = torque(inner) + torque(outer);
  const kept =
    (turn(inner) * swing(inner) + turn(outer) * swing(outer)) / (swing(inner) + swing(outer));
  return Math.max(0, turn(inner) * torque(inner) + turn(outer) * torque(outer) - pushed * kept);
}

export function lockOf(moon: Turner, host: number, orbit: number): number {
  const spin = (2 * Math.PI) / moon.day;
  const inertia = moon.turning * moon.mass * moon.radius ** 2;
  return (
    (spin * orbit ** 6 * inertia) / (3 * GRAVITY * host ** 2 * moon.radius ** 5 * yieldOf(moon))
  );
}

export function pullOf(
  host: Pick<Turner, "mass" | "radius" | "ice" | "tide">,
  moon: number,
): number {
  const drawn = host.radius ** 5 * Math.sqrt(GRAVITY * (host.mass + moon));
  return ((39 / 2) * yieldOf(host) * moon * drawn) / host.mass;
}

export function stageAt(bearer: Bearer, time: number): number {
  const { stages } = bearer;
  let at = 0;
  while (at + 1 < stages.length && stages[at + 1].from <= time) {
    at += 1;
  }
  return at;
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
  const hold = share * bearer.hold * Math.cbrt(widthAt(bearer, at));
  return Math.min(hold / (1 + rider.stretch), rider.far);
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
  return levelAt(path.pieces, when) ** (1 / POWER) / width;
}

export function pathOf(bearer: Bearer, rider: Rider): Path {
  const { stages, tied } = bearer;
  const moon = rider.mass;
  const steady = (2 * Math.PI) / bearer.day;
  const movers = stages.map((stage, at) => {
    const whole = stage.mass + moon;
    return {
      whole,
      pull: pullOf({ ...stage, tide: bearer.tide }, moon),
      torn: tearOf(bearer, at, rider.grain),
      far: reachOf(bearer, at, rider, bearer.rest),
      inertia: bearer.turning * stage.mass * stage.radius ** 2,
      fastest: SPIN_MOST * Math.sqrt((GRAVITY * stage.mass) / stage.radius ** 3),
      swing: (orbit: number) => ((moon * stage.mass) / whole) * Math.sqrt(GRAVITY * whole * orbit),
    };
  });
  const stores = stages.map(() => Number.NaN);
  const freeSpin = (at: number, orbit: number) =>
    (stores[at] - movers[at].swing(orbit)) / movers[at].inertia;
  const spinAt = (at: number, orbit: number) => Math.min(movers[at].fastest, freeSpin(at, orbit));
  let anchored = !rider.led || rider.set <= rider.born;
  const lagAt = (at: number, orbit: number) =>
    Math.sqrt((GRAVITY * movers[at].whole) / orbit ** 3) -
    (rider.led && anchored ? spinAt(at, orbit) : steady);
  const pieces: Piece[] = [];
  const holds: [number, number][] = [];
  const steps: { at: number; before: number; after: number }[] = [];
  let at = stageAt(bearer, rider.born);
  let time = rider.born;
  let orbit = rider.orbit;
  let resting = false;
  let holding = Number.NaN;
  let end = NEVER;
  let ending: Ending | null = null;
  const anchor = () => {
    stores[at] = movers[at].inertia * steady + movers[at].swing(orbit);
    for (let back = steps.length - 1; back >= 0; back--) {
      const step = steps[back];
      const inner = step.at - 1;
      stores[inner] =
        movers[inner].inertia * freeSpin(step.at, step.after) + movers[inner].swing(step.before);
    }
  };
  const push = (slope: number) => {
    const width = widthAt(bearer, at) ** POWER;
    pieces.push({ from: time, value: width * orbit ** POWER, slope: width * slope });
  };
  if (anchored && rider.led) {
    anchor();
  }
  push(0);
  if (orbit <= movers[at].torn) {
    end = time;
    ending = "fell";
  }
  while (ending === null) {
    const next = stages[at + 1]?.from ?? NEVER;
    const until = Math.min(next, time < tied ? tied : NEVER, anchored ? NEVER : rider.set);
    const { pull, torn, far } = movers[at];
    if (time >= tied) {
      const fall = time + (orbit ** POWER - torn ** POWER) / pull;
      push(-pull);
      if (fall <= until && fall < NEVER) {
        end = fall;
        ending = "fell";
        break;
      }
      orbit = (orbit ** POWER - pull * (until - time)) ** (1 / POWER);
    } else if (resting) {
      push(0);
    } else {
      const outward = lagAt(at, orbit) < 0;
      if (outward && orbit >= far) {
        resting = true;
        continue;
      }
      const bound = outward ? far : torn;
      let stop = bound;
      let met = false;
      let last = orbit;
      for (let step = 1; rider.led && anchored && step <= SCAN && !met && bound !== orbit; step++) {
        const ahead = orbit * (bound / orbit) ** (step / SCAN);
        if (lagAt(at, ahead) < 0 !== outward) {
          let low = last;
          let high = ahead;
          for (let halving = 0; halving < HALVINGS; halving++) {
            const middle = Math.sqrt(low * high);
            if (lagAt(at, middle) < 0 === outward) {
              low = middle;
            } else {
              high = middle;
            }
          }
          stop = low;
          met = true;
        }
        last = ahead;
      }
      const sign = outward ? 1 : -1;
      const arrive = time + Math.abs(stop ** POWER - orbit ** POWER) / pull;
      push(sign * pull);
      if (arrive <= until && arrive < NEVER) {
        time = arrive;
        orbit = stop;
        if (!outward && !met) {
          end = time;
          ending = "fell";
          break;
        }
        resting = true;
        holding = met ? time : holding;
        continue;
      }
      orbit = (orbit ** POWER + sign * pull * (until - time)) ** (1 / POWER);
    }
    time = until;
    if (time === NEVER) {
      break;
    }
    if (!anchored && time >= rider.set) {
      anchored = true;
      anchor();
    }
    if (time === next) {
      const spin = rider.led && anchored ? freeSpin(at, orbit) : Number.NaN;
      const before = orbit;
      orbit = (orbit * movers[at].whole) / movers[at + 1].whole;
      at += 1;
      steps.push({ at, before, after: orbit });
      if (rider.led && anchored) {
        stores[at] = movers[at].inertia * spin + movers[at].swing(orbit);
      }
      push(0);
      if (orbit <= movers[at].torn) {
        end = time;
        ending = "fell";
      }
    }
    if (time === next || time >= tied) {
      if (!Number.isNaN(holding)) {
        holds.push([holding, time]);
        holding = Number.NaN;
      }
      resting = false;
    }
  }
  if (!Number.isNaN(holding)) {
    holds.push([holding, end]);
  }
  const final = ending;
  const day = (when: number): number => {
    if (!rider.led) {
      return bearer.day;
    }
    if (final === "fell" && when >= end && end < tied) {
      const at = stageAt(bearer, end);
      return (2 * Math.PI) / Math.min(movers[at].fastest, stores[at] / movers[at].inertia);
    }
    const time = Math.min(Math.max(when, rider.born), tied, end);
    const at = stageAt(bearer, time);
    if (Number.isNaN(stores[at])) {
      return bearer.day;
    }
    const orbit = levelAt(pieces, time) ** (1 / POWER) / widthAt(bearer, at);
    return (2 * Math.PI) / Math.max(spinAt(at, orbit), 1e-30);
  };
  const held = (when: number) => holds.some(([from, to]) => when >= from && when < to);
  return { rider, pieces, end, ending, day, held };
}

interface Line {
  value: number;
  slope: number;
}

interface Bound {
  path: Path;
  below: boolean;
  factor: number;
}

function lineOf(pieces: Piece[], time: number, factor = 1): Line {
  const piece = pieceAt(pieces, time);
  return {
    value: factor * (piece.value + piece.slope * (time - piece.from)),
    slope: factor * piece.slope,
  };
}

function clampOf(bearer: Bearer, self: Path, bounds: Bound[]): Path {
  const { rider } = self;
  const { born } = rider;
  const times = new Set<number>([born]);
  const add = (time: number) => {
    if (time > born && time < NEVER) {
      times.add(time);
    }
  };
  for (const piece of self.pieces) {
    add(piece.from);
  }
  add(self.end);
  for (const stage of bearer.stages) {
    add(stage.from);
  }
  for (const { path } of bounds) {
    add(path.rider.born);
    add(path.end);
    for (const piece of path.pieces) {
      add(piece.from);
    }
  }
  const marks = [...times].sort((left, right) => left - right);
  const pieces: Piece[] = [];
  let end = NEVER;
  let ending: Ending | null = null;
  for (let mark = 0; mark < marks.length && ending === null; mark++) {
    const from = marks[mark];
    const to = marks[mark + 1] ?? NEVER;
    const at = stageAt(bearer, from);
    const width = widthAt(bearer, at) ** POWER;
    const torn = width * tearOf(bearer, at, rider.grain) ** POWER;
    const far = width * reachOf(bearer, at, rider, bearer.rest) ** POWER;
    const edge = width * reachOf(bearer, at, { ...rider, far: NEVER }, bearer.edge) ** POWER;
    const own = from < self.end ? lineOf(self.pieces, from) : null;
    const lows: Line[] = [];
    const highs: Line[] = [];
    for (const { path, below, factor } of bounds) {
      if (path.rider.born > from) {
        continue;
      }
      if (from < path.end) {
        (below ? lows : highs).push(lineOf(path.pieces, from, below ? factor : 1 / factor));
      } else if (!below && path.ending === "fell") {
        const tear = width * tearOf(bearer, at, path.rider.grain) ** POWER;
        highs.push({ value: tear / factor, slope: 0 });
      }
    }
    const lines = [
      ...(own === null ? [] : [own]),
      ...lows,
      ...highs,
      { value: torn, slope: 0 },
      { value: far, slope: 0 },
      { value: edge, slope: 0 },
    ];
    const cuts = new Set<number>([from]);
    for (let one = 0; one < lines.length; one++) {
      for (let other = one + 1; other < lines.length; other++) {
        const gain = lines[one].slope - lines[other].slope;
        const span = gain === 0 ? 0 : (lines[other].value - lines[one].value) / gain;
        if (span > 0 && from + span < to) {
          cuts.add(from + span);
        }
      }
    }
    const starts = [...cuts].sort((left, right) => left - right);
    for (let cut = 0; cut < starts.length; cut++) {
      const start = starts[cut];
      const stop = starts[cut + 1] ?? to;
      const probe = stop < NEVER ? (start + stop) / 2 : start + Math.max(1, Math.abs(start));
      const there = (line: Line) => line.value + line.slope * (probe - from);
      const low = lows.reduce<Line | null>(
        (best, line) => (best === null || there(line) > there(best) ? line : best),
        null,
      );
      const high = highs.reduce<Line | null>(
        (best, line) => (best === null || there(line) < there(best) ? line : best),
        null,
      );
      const pushed = low !== null && (own === null || there(own) < there(low));
      const base = pushed ? low : own;
      const chosen = base !== null && high !== null && there(high) < there(base) ? high : base;
      const value = chosen === null ? 0 : there(chosen);
      const passed = own === null || value > there(own);
      ending =
        chosen === null || value <= torn
          ? "fell"
          : value > edge
            ? "freed"
            : value > far && passed
              ? "lost"
              : null;
      if (ending !== null) {
        end = start;
        break;
      }
      if (chosen !== null) {
        pieces.push({
          from: start,
          value: chosen.value + chosen.slope * (start - from),
          slope: chosen.slope,
        });
      }
    }
  }
  if (pieces.length === 0) {
    pieces.push(self.pieces[0]);
  }
  const stopped = ending !== null && ending !== "fell";
  return {
    rider,
    pieces,
    end,
    ending,
    day: (time) => self.day(stopped ? Math.min(time, end) : time),
    held: (time) => time < end && self.held(time),
  };
}

export function orderOf(bearer: Bearer, own: Path[], fixed: Path[] = []): Path[] {
  const around = bearer.stages[0].mass;
  const placeOf = (rider: Rider) => rider.orbit * widthAt(bearer, stageAt(bearer, rider.born));
  const placeAt = (path: Path, time: number) =>
    path.rider.born >= time
      ? placeOf(path.rider)
      : levelAt(path.pieces, Math.min(time, path.end)) ** (1 / POWER);
  const entries = [...fixed, ...own];
  const meetOf = (one: number, other: number) =>
    Math.max(entries[one].rider.born, entries[other].rider.born);
  const order = entries
    .map((_, at) => at)
    .sort(
      (left, right) =>
        placeAt(entries[left], meetOf(left, right)) -
          placeAt(entries[right], meetOf(left, right)) || left - right,
    );
  const places = entries.map(() => 0);
  order.forEach((entry, place) => {
    places[entry] = place;
  });
  const lateness = (at: number) => (entries[at].rider.late ? 1 : 0);
  const stepOf = (low: number, high: number) => {
    const inner = entries[low].rider;
    const outer = entries[high].rider;
    const wedge = (MOONS_APART / 2) * Math.cbrt((inner.mass + outer.mass) / (3 * around));
    const clear = (1 + inner.stretch + wedge) / Math.max(1 - outer.stretch - wedge, 1 - WEDGE_MOST);
    const time = meetOf(low, high);
    const born = placeAt(entries[high], time) / placeAt(entries[low], time);
    return Math.min(born, Math.max(IN_STEP, clear));
  };
  const apartOf = (one: number, other: number) => {
    const most = Math.max(lateness(one), lateness(other));
    const low = Math.min(places[one], places[other]);
    const high = Math.max(places[one], places[other]);
    const members = order
      .slice(low, high + 1)
      .filter((entry) => entry === one || entry === other || lateness(entry) <= most);
    return members.reduce(
      (product, entry, at) => (at === 0 ? product : product * stepOf(members[at - 1], entry)),
      1,
    );
  };
  const done: (Path | null)[] = entries.map((path, at) => (at < fixed.length ? path : null));
  const queue = own
    .map((_, at) => fixed.length + at)
    .sort(
      (left, right) =>
        lateness(left) - lateness(right) ||
        entries[right].rider.mass - entries[left].rider.mass ||
        places[left] - places[right],
    );
  for (const at of queue) {
    const bounds = done.flatMap((path, other) =>
      path === null
        ? []
        : [{ path, below: places[other] < places[at], factor: apartOf(at, other) ** POWER }],
    );
    done[at] = clampOf(bearer, entries[at], bounds);
  }
  return own.map((_, at) => done[fixed.length + at] ?? own[at]);
}

export function pathsOf(bearer: Bearer, riders: Rider[], fixed: Path[] = []): Path[] {
  return orderOf(
    bearer,
    riders.map((rider) => pathOf(bearer, rider)),
    fixed,
  );
}

export function fateOf(bearer: Bearer, path: Path, time: number): Fate {
  const { rider, end, ending } = path;
  const day = path.day(time);
  if (time < rider.born) {
    return { orbit: rider.orbit, day, fell: false, fall: NEVER, held: false, lost: false };
  }
  if (ending !== null && time >= end) {
    const fell = ending === "fell";
    const orbit = tearOf(bearer, stageAt(bearer, end), rider.grain);
    return { orbit, day, fell, fall: fell ? end : NEVER, held: false, lost: !fell };
  }
  const orbit = orbitAt(bearer, path, time);
  return { orbit, day, fell: false, fall: NEVER, held: path.held(time), lost: false };
}

export function cycleOf(
  bearer: Bearer,
  first: Feed,
  rim: Gathering,
  age: number,
): { feeds: Feed[]; moon: Sprung | null } {
  const feeds: Feed[] = [];
  let { at, mass } = first;
  for (let turn = 0; turn < TURNS_MOST && at <= age; turn++) {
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
    const even = born >= bearer.tied ? NEVER : syncOf(bearer.stages[birth].mass, bearer.day);
    const orbit = Math.max(even > edge ? Math.min(IN_STEP * edge, SYNC_SHY * even) : edge, edge);
    const far = reachOf(bearer, birth, { stretch: 0, far: NEVER }, bearer.rest);
    if (born > age || orbit > far) {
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
      set: born,
      late: true,
    };
    const path = pathOf(bearer, rider);
    if (path.ending !== "fell" || path.end > age) {
      const now = orbitAt(bearer, path, age);
      return { feeds, moon: { mass: gathered, orbit: now, born, turn: turn + 1 } };
    }
    at = path.end;
    mass = gathered;
  }
  return { feeds, moon: null };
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
  return place < TWO_ONE ? (place / TWO_ONE) ** NEAR_POWER : ((place + 1) / IN_STEP) ** FAR_POWER;
}

function placeOf(shape: number): number {
  return shape < 1 ? TWO_ONE * shape ** (1 / NEAR_POWER) : IN_STEP * shape ** (1 / FAR_POWER) - 1;
}

export function spentOf(left: number, worn: number): number {
  const root = 1 / Math.sqrt(worn);
  return 1 - left + root * (Math.atan(root) - Math.atan(root / left));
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
    place = placeOf(shapeOf(place) * low * (high / low) ** random.next());
  }
  const shapes = places.map(shapeOf);
  const scale = total / shapes.reduce((sum, shape) => sum + shape, 0);
  const even = syncOf(host.mass, host.day);
  const links: Link[] = [];
  let gathered = 0;
  for (let at = places.length - 1; at >= 0; at--) {
    const mass = scale * shapes[at];
    gathered += mass;
    const left = leftAt(gathered / share, worn, least);
    const born = first.at + (rim.wear / 2) * Math.log((left ** -2 + worn) / (1 + worn));
    const orbit = outer * (1 + places[at]);
    if (mass >= CHAIN_LEAST && born < tied && orbit > even && orbit <= rim.far) {
      links.push({ mass, orbit, born });
    }
  }
  return links;
}
