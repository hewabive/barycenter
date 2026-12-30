import { type Around, boiledOf, STORED, type Warm } from "./boiling.ts";
import { coreRadiusOf } from "./cores.ts";
import type { Encounters } from "./encounters.ts";
import { sweptIn } from "./gathering.ts";
import { ROCK_START } from "./heat.ts";
import { type Blow, type History, historiesOf, type Mark, strikeOf } from "./history.ts";
import { lifeIn } from "./metals.ts";
import { midHeatOf, raisedOf, warmthOf } from "./midplane.ts";
import type { GasDisk } from "./nebula.ts";
import { balanceHeat, DALTON, GAS_WEIGHT, YEAR } from "./physics.ts";
import * as Real from "./real.ts";
import { FREEZING } from "./solids.ts";
import { DRIVE } from "./torque.ts";

export interface Lost {
  burst: number;
  flowed: number;
}

export interface Enveloped {
  solids: number;
  gas: number;
  orbit: number;
  gathered: number[];
  warm?: Warm;
  lost?: Lost;
}

export interface Place {
  star: number;
  metals: number;
  disk: GasDisk;
  hardAt: (time: number) => number;
  glowAt?: (time: number) => number;
}

const SETTLED = 1e7 * YEAR;
const YOUNGEST = 1e4 * YEAR;
const RAYS = 48;
const PARTED = 0.1;
const ENDING = 1e-2;
const PARTINGS = [64, 8, 8];
const ROUNDS = 40;
const CLEAR = 1e26 * GAS_WEIGHT * DALTON;
const GROUND = 2.25;
const FAINT = { gas: 1e-9, disk: 1e-12 };
const WET = 150;
const SOWN = 0;
const STRUCK_KEPT = 0.5;

const surfaceOf = (disk: GasDisk, orbit: number) => {
  const [before, held] = [ENDING, 1e-9].map((share) =>
    disk.surfaceAt(orbit, disk.end * (1 - share)),
  );
  const pace = held > 0 ? Math.max(1 / PARTED, Real.log(before / held) / ENDING) / disk.end : 0;
  return (time: number) =>
    time < disk.end ? disk.surfaceAt(orbit, time) : held * Real.exp((disk.end - time) * pace);
};

export function partingOf(disk: GasDisk, orbit: number): number | undefined {
  let [from, to] = [0, disk.end * (1 - 1e-9)];
  let parted: number | undefined;
  for (const steps of PARTINGS) {
    const step = (to - from) / steps;
    let after = disk.surfaceAt(orbit, to);
    let [at, slow] = [steps, false];
    while (!slow && at > (from > 0 ? 0 : 1)) {
      at--;
      const time = from + at * step;
      const before = disk.surfaceAt(orbit, time);
      slow = after > 0 && PARTED * time * Real.log(before / after) <= step;
      after = slow ? after : before;
    }
    if (!slow) {
      return parted ?? (after > 0 ? from + step : undefined);
    }
    parted = from + (at + 1) * step;
    [from, to] = [from + at * step, Math.min(to, parted + step)];
  }
  return parted;
}

export interface Parted {
  touched: number;
  last: number;
  fading: number;
}

export function partedOf(disk: GasDisk, orbit: number): Parted {
  const within = partingOf(disk, orbit);
  const touched = within === undefined ? Math.min(GROUND * disk.inner, disk.rim) : orbit;
  const last = within ?? partingOf(disk, touched) ?? disk.end * (1 - 1e-9);
  const surfaceAt = surfaceOf(disk, touched);
  const fallen = surfaceAt(last) / Math.E;
  let [low, high] = [0, 2 * PARTED * last];
  for (let round = 0; round < ROUNDS; round++) {
    const middle = 0.5 * (low + high);
    [low, high] = surfaceAt(last + middle) > fallen ? [middle, high] : [low, middle];
  }
  return { touched, last, fading: high };
}

export function clearingOf(
  { star, metals, disk, hardAt, glowAt }: Place,
  orbit: number,
  { touched, last } = partedOf(disk, orbit),
): (time: number) => Around {
  const surfaceAt = surfaceOf(disk, touched);
  const whole = surfaceAt(last);
  const warmth = warmthOf(star, DRIVE.warming, touched);
  const opaque = disk.opaqueAt(touched, last);
  const guess = disk.heatAt(touched, last);
  const densityAt = (at: number) =>
    disk.surfaceAt(at, last) / (Math.sqrt(2 * Math.PI) * disk.heightAt(at, last) * at);
  const dense = densityAt(touched);
  const step = Real.log(touched / disk.inner) / RAYS;
  let [depth, column] = [0, 0];
  for (let ray = 0; ray < RAYS; ray++) {
    const at = disk.inner * Real.exp((ray + 0.5) * step);
    const passed = densityAt(at) * at * step;
    column += passed;
    const { opacity } = disk.opaqueAt(at, last)(disk.heatAt(at, last), disk.surfaceAt(at, last));
    depth += passed * opacity;
  }
  const { glow, grazing } = disk.shoneAt(last);
  const litBy = (caught: number) => ({ glow: glow * caught, grazing: grazing * caught });
  const raised = raisedOf(warmth, litBy(-Real.expm1(-depth)), whole, guess, opaque);
  return (time) => {
    const left = time <= last ? 1 : whole > 0 ? surfaceAt(time) / whole : 0;
    const shaded = depth * left;
    const shone = litBy(-Real.expm1(-shaded));
    const heat = midHeatOf(warmth, shone, whole * left, opaque, guess, 0, raised);
    const then = Math.max(time, YOUNGEST);
    const direct = balanceHeat(glowAt?.(then) ?? lifeIn(star, metals, then).glow, orbit, 0);
    return {
      heat: Real.pow(Real.pow(heat, 4) + Real.pow(direct, 4) * Real.exp(-shaded), 0.25),
      density: left > FAINT.disk ? dense * left : 0,
      hard: column * left > CLEAR ? 0 : hardAt(then) / (4 * Math.PI * orbit * orbit),
    };
  };
}

function icyOf({ gathered }: Enveloped): boolean {
  let [wet, all] = [0, 0];
  for (const [band, mass] of gathered.entries()) {
    wet += FREEZING[band] <= WET ? mass : 0;
    all += mass;
  }
  return wet > 0.5 * all;
}

function shedOf<Body extends Enveloped>(
  body: Body,
  place: Place,
  to: number,
  begun?: number,
  molten = false,
): Body {
  const { solids, gas, orbit, warm, lost } = body;
  if (gas >= solids || gas <= FAINT.gas * solids) {
    return body;
  }
  const parted = partedOf(place.disk, orbit);
  const from = begun ?? parted.last;
  if (from >= to) {
    return body;
  }
  const boiled = boiledOf(
    { core: solids, radius: coreRadiusOf(solids, icyOf(body)), gas },
    {
      from,
      to,
      around: clearingOf(place, orbit, parted),
      fading: parted.fading,
      begun: SOWN,
      molten,
      ...(warm === undefined ? {} : { warm }),
    },
  );
  return {
    ...body,
    gas: boiled.gas,
    ...(boiled.warm === undefined ? {} : { warm: boiled.warm }),
    lost: {
      burst: (lost?.burst ?? 0) + boiled.burst,
      flowed: (lost?.flowed ?? 0) + gas - boiled.gas - boiled.burst,
    },
  };
}

export function clearedOf<Body extends Enveloped>(
  bodies: Body[],
  place: Place,
  age = Number.POSITIVE_INFINITY,
): Body[] {
  const { end } = place.disk;
  return bodies.map((body) => shedOf(body, place, Math.min(age, end + SETTLED)));
}

export function strippedOf<Planet extends { mass: number; envelope: number; orbit: number }>(
  planets: Planet[],
  place: Place,
  age: number,
): Planet[] {
  return planets.map((planet) => {
    const { mass, envelope, orbit } = planet;
    const drawn = { solids: mass - envelope, gas: envelope, orbit, gathered: [] };
    const { solids, gas } = shedOf(drawn, place, age);
    return { ...planet, mass: solids + gas, envelope: gas };
  });
}

function warmedOf(one: Enveloped, two: Enveloped, blow: Blow): Warm | undefined {
  const parts = [one, two];
  const airy = parts.filter(({ gas, solids }) => gas > FAINT.gas * solids);
  if (airy.length === 0 || airy.some(({ warm }) => warm === undefined)) {
    return undefined;
  }
  const solids = one.solids + two.solids;
  const struck = STRUCK_KEPT * strikeOf(blow);
  const brought = parts.reduce(
    (sum, part) => sum + part.solids * (part.warm?.heat ?? ROCK_START),
    0,
  );
  const gas = airy.reduce((sum, part) => sum + part.gas, 0);
  return {
    label: airy.reduce((sum, part) => sum + part.gas * (part.warm?.label ?? 0), 0) / gas,
    heat: (brought + struck / STORED) / solids,
  };
}

function joinedOf(one: Enveloped, two: Enveloped, blow: Blow): Enveloped {
  const { warm: _, ...own } = one;
  const warm = warmedOf(one, two, blow);
  return {
    ...own,
    solids: one.solids + two.solids,
    gas: one.gas + two.gas,
    gathered: one.gathered.map((mass, band) => mass + two.gathered[band]),
    lost: {
      burst: (one.lost?.burst ?? 0) + (two.lost?.burst ?? 0),
      flowed: (one.lost?.flowed ?? 0) + (two.lost?.flowed ?? 0),
    },
    ...(warm === undefined ? {} : { warm }),
  };
}

function sweptBy(body: Enveloped, { growth }: History, from: number, to: number): Enveloped {
  if (!(growth.length > 0 && to > from)) {
    return body;
  }
  const swept = sweptIn(growth, from, to);
  return {
    ...body,
    solids: swept.reduce((sum, mass) => sum + mass, body.solids),
    gathered: body.gathered.map((mass, band) => mass + swept[band]),
  };
}

interface Walked {
  body: Enveloped;
  history: History;
}

export interface Aged extends Encounters {
  histories: Map<number, History>;
  traced: Map<number, History>;
}

export function agedOf(
  made: Enveloped[],
  cleared: Enveloped[],
  after: Encounters,
  place: Place,
  age: number,
): Aged {
  const settled = place.disk.end + SETTLED;
  const sprung = new Map(after.fed?.sprung.map((seed) => [seed.id, { ...seed, gas: 0 }]));
  const walkOf = (history: History, until: number): Walked => {
    const early = (history.marks[0]?.time ?? until) < settled;
    let body = (early ? made : cleared)[history.origin] ?? sprung.get(history.origin);
    let since = early ? undefined : settled;
    let molten = false;
    let last = history.since;
    const held: number[] = [];
    const marks: Mark[] = [];
    for (const mark of history.marks) {
      const { time, to, blow, joined } = mark;
      body = shedOf(sweptBy(body, history, last, time), place, time, since, molten);
      last = time;
      held.push(body.gas);
      const other = joined === undefined ? undefined : walkOf(joined, time);
      if (other !== undefined && blow !== undefined) {
        body = joinedOf(body, other.body, blow);
        molten = true;
      }
      body = { ...body, solids: mark.solids, orbit: to.orbit };
      since = body.warm === undefined ? undefined : time;
      marks.push({ ...mark, ...(other === undefined ? {} : { joined: other.history }) });
    }
    body = shedOf(sweptBy(body, history, last, until), place, until, since, molten);
    held.push(body.gas);
    const kept = marks.map((mark, at) => ({ ...mark, gas: held[at + 1] }));
    return { body, history: { ...history, gas: held[0], marks: kept } };
  };
  const met = historiesOf({ bodies: cleared, end: place.disk.end }, after.encounters, after.fed);
  const histories = new Map<number, History>();
  const bodies = after.bodies.map((planet) => {
    const known = met.get(planet.id);
    if (known === undefined) {
      throw new Error(`planet ${planet.id} has no history`);
    }
    const { body, history } = walkOf(known, age);
    histories.set(planet.id, history);
    return { ...planet, gas: body.gas };
  });
  return { ...after, bodies, histories, traced: met };
}
