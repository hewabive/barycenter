import { cloudOf, metalsOf } from "../src/cloud.ts";
import {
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
import { tracedSystem } from "../src/system.ts";
import { TRIM_DIGITS } from "../src/trims.ts";
import type { Body, Physics } from "../src/types.ts";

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
    (stretch) => (2 * stretch * trimmedOf(stretch)) / (1 - stretch * stretch),
  );
  return Math.max(
    GIRTH_ROOM,
    spans.reduce((sum, span) => sum + span, 0),
  );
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
