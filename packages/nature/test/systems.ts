import {
  type Body,
  type Physics,
  type Plan,
  type Sketch,
  type Survey,
  sketchSystem,
  starborn,
  surveySystem,
} from "../src/index.ts";
import { densityOf } from "../src/physics.ts";
import { tornAt } from "../src/tides.ts";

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

export function spent(physics: Physics): boolean {
  return starborn(physics) && densityOf(physics.mass, physics.radius) > 1e7;
}

export function closestOf(host: Physics, moon: Physics): number {
  const torn = tornAt(
    host.radius,
    densityOf(host.mass, host.radius),
    densityOf(moon.mass, moon.radius),
  );
  return Math.max(torn, host.radius + moon.radius);
}

export function sharing(system: Sketch, body: Body): boolean {
  return body.shared !== null || system.bodies.some((other) => other.shared?.with === body.id);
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

function madeOf(seed: number, plan: Plan): Made {
  const key = `${seed} ${plan.star} ${plan.age} ${plan.detail ?? 1} ${plan.layout ?? "process"}`;
  const known = made.get(key);
  if (known !== undefined) {
    made.delete(key);
    made.set(key, known);
    return known;
  }
  const fresh = frozen({ sketch: sketchSystem(seed, plan), survey: surveySystem(seed, plan) });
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
