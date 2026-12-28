import { cloudOf, metalsOf } from "../src/cloud.ts";
import { isStruck } from "../src/growth.ts";
import {
  describedOf,
  type Plan,
  type Sketch,
  SUN_MASS,
  type Survey,
  starborn,
  surveySystem,
} from "../src/index.ts";
import { ageIn } from "../src/metals.ts";
import { litReach } from "../src/physics.ts";
import { type Chronicle, legAt } from "../src/record.ts";
import { type GatheredZone, tracedSystem } from "../src/system.ts";
import { TRIM_DIGITS } from "../src/trims.ts";
import type { Body, Physics, Surface } from "../src/types.ts";
import { BORN_SHARE } from "../src/water.ts";

export const SEEDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const MORE_SEEDS = SEEDS.map((seed) => seed + SEEDS.length);

export const LATE_SEEDS = [21, 24, 26, 68, 75, 204, 264];

let sketchesMade: { label: string; system: Sketch }[] | null = null;

export function sketches(): { label: string; system: Sketch }[] {
  sketchesMade ??= [...SEEDS, ...MORE_SEEDS, ...LATE_SEEDS].map((seed) => ({
    label: `seed ${seed}`,
    system: sketched(seed, { star: null }),
  }));
  return sketchesMade;
}

export function trimmedOf(value: number): number {
  return value === 0 ? 0 : 0.5 * 10 ** (Math.floor(Math.log10(Math.abs(value))) + 1 - TRIM_DIGITS);
}

export const metalsAt = (seed: number) => metalsOf(cloudOf(seed));
export const sunAt = (seed: number, age: number) => ageIn(SUN_MASS, metalsAt(seed), age);

export const planetsOf = (bodies: Body[]) =>
  bodies.filter(
    ({ parent, physics }) =>
      parent !== null && starborn(bodies[parent].physics) && !starborn(physics),
  );

export const girthOf = ({ physics }: Body) => physics.orbit * (1 - physics.stretch ** 2);

export const madeAnew = ({ before: early = [] }: Physics, later: Physics | undefined) =>
  (later?.before?.length ?? 0) > early.length;

const laidOf = ({ mass, lost }: Physics) => mass + lost;

export const grownSince = (early: Physics, later: Physics | undefined) =>
  later !== undefined && laidOf(later) > (1 + 1e-3) * laidOf(early);

export function partsOf(physics: Physics): Physics[] {
  const { before = [], vent } = physics;
  const parts = before.map(({ mass, radius, past }) => ({
    ...physics,
    mass,
    lost: 0,
    radius,
    ...(vent === undefined ? {} : { vent: { ...vent, past } }),
  }));
  return [...parts, physics];
}

const GIRTH_ROOM = 1e-4;

export function shovedOf(record: Chronicle, from: number, until: number): number {
  const girthAt = (time: number) => {
    const { distance, stretch } = legAt(record, time);
    const oval = stretch(time);
    return (distance(time) / litReach(1, oval)) * (1 - oval * oval) * record.shine(time).mass;
  };
  const times = new Set(record.marks.filter((mark) => mark > from && mark < until));
  return [...times].reduce(
    (product, mark) => (product * girthAt(mark * (1 + 1e-12))) / girthAt(mark),
    1,
  );
}

export function girthRoomOf(...stretches: number[]): number {
  const spans = stretches.map(
    (stretch) => (1 - stretch ** 2) / (1 - (stretch + trimmedOf(stretch)) ** 2),
  );
  return Math.max(GIRTH_ROOM, spans.reduce((product, span) => product * span, 1) - 1);
}

interface Made {
  sketch: Sketch;
  survey: Survey;
}

const KEPT_MOST = Number(process.env.SYSTEMS_KEPT ?? Number.POSITIVE_INFINITY);

const made = new Map<string, Made>();

function frozen<T>(value: T): T {
  if (typeof value === "object" && value !== null && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const inner of Object.values(value)) {
      frozen(inner);
    }
  }
  return value;
}

export function keyOf({ star, age, detail = 1, layout = "process" }: Plan): string {
  return `${star} ${age} ${detail} ${typeof layout === "object" ? JSON.stringify(layout) : layout}`;
}

function madeOf(seed: number, plan: Plan): Made {
  const key = `${seed} ${keyOf(plan)}`;
  const known = made.get(key);
  made.delete(key);
  if (known !== undefined) {
    made.set(key, known);
    return known;
  }
  const fresh = frozen({ sketch: tracedSystem(seed, plan), survey: surveySystem(seed, plan) });
  made.set(key, fresh);
  for (const oldest of made.keys()) {
    if (made.size <= KEPT_MOST) {
      break;
    }
    made.delete(oldest);
  }
  return fresh;
}

export function sketched(seed: number, plan: Plan): Sketch {
  return madeOf(seed, plan).sketch;
}

export function surveyed(seed: number, plan: Plan): Survey {
  return madeOf(seed, plan).survey;
}

const SPRUNG_ROOM = 0.01;

const toldOf = (system: Sketch, physics: Physics) =>
  (describedOf(system)?.zones ?? [])
    .flatMap(({ planets }) => planets)
    .find(({ mass }) => Math.abs(laidOf(physics) / mass - 1) < SPRUNG_ROOM);

export const struckTimeOf = (system: Sketch, physics: Physics) =>
  toldOf(system, physics)?.levels?.findLast(isStruck)?.time ?? 0;

export function legsOf(system: Sketch, physics: Physics): Surface[][] {
  const finished = struckTimeOf(system, physics);
  const past = physics.vent?.past ?? [];
  const growing = past.filter(({ since }) => since <= finished);
  return growing.some(({ sea }) => sea)
    ? [growing, past.filter(({ since }) => since > finished)]
    : [past];
}

export function eatenSince(gathered: GatheredZone[], name: string, since: number): number {
  for (const { record } of gathered) {
    const own = record?.bodies.find(({ fate }) => fate.kind === "listed" && fate.name === name);
    if (own === undefined) {
      continue;
    }
    const weighs = own.points.map(({ time, solids, gas }) => ({ time, mass: solids + gas }));
    const whole = weighs[weighs.length - 1].mass;
    const next = weighs.findIndex(({ time }) => time > since);
    if (next < 1) {
      return next < 0 ? 0 : 1;
    }
    const [from, to] = [weighs[next - 1], weighs[next]];
    const share = (since - from.time) / (to.time - from.time);
    return 1 - (from.mass + share * (to.mass - from.mass)) / whole;
  }
  return 0;
}

export function struckAt(gathered: GatheredZone[], { name, physics }: Body): number {
  for (const { record } of gathered) {
    const bodies = record?.bodies ?? [];
    const own = bodies.find(({ fate }) => fate.kind === "listed" && fate.name === name);
    if (own === undefined) {
      continue;
    }
    const joined = bodies.flatMap(({ fate }) =>
      fate.kind === "joined" && fate.into === own.id ? [fate.time] : [],
    );
    const then = own.points.findLast(({ time }) => time <= Math.max(...joined));
    return then === undefined ? laidOf(physics) : then.solids + then.gas;
  }
  return laidOf(physics);
}

export function sprungSince(seed: number, plan: Plan, early: Survey, late: Survey): Set<string> {
  const [since, age] = [early, late].map(({ bodies }) => bodies[0].physics.age);
  const known = new Set(early.bodies.map(({ name }) => name));
  const fresh = planetsOf(late.bodies).filter(({ name }) => !known.has(name));
  if (fresh.length === 0) {
    return new Set();
  }
  const spans = (describedOf(sketched(seed, plan))?.zones ?? [])
    .flatMap(({ planets }) => planets)
    .flatMap(({ begun = 0, mass, levels = [] }) => {
      const spanAt = (time: number) => {
        const next = levels.findIndex((level) => level.time > time);
        const at = next < 0 ? levels.length - 1 : next;
        return [levels[Math.max(0, at - 1)], levels[at]].map((level) => level?.mass ?? 1);
      };
      const isNew = begun <= age && (begun > since || spanAt(since)[0] < BORN_SHARE);
      return isNew ? [spanAt(age).map((share) => share * mass)] : [];
    });
  return new Set(
    fresh
      .filter(({ physics }) =>
        spans.some(
          ([least, most]) =>
            laidOf(physics) > (1 - SPRUNG_ROOM) * least &&
            laidOf(physics) < (1 + SPRUNG_ROOM) * most,
        ),
      )
      .map(({ name }) => name),
  );
}
