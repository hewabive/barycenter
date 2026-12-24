import {
  type Body,
  type Physics,
  type Plan,
  type Sketch,
  STAR_LEAST,
  type Survey,
  sketchSystem,
  starborn,
  surveySystem,
  type Zoned,
} from "../src/index.ts";
import { densityOf } from "../src/physics.ts";
import { tracedSystem } from "../src/system.ts";
import { tornAt } from "../src/tides.ts";
import { TRIM_DIGITS } from "../src/trims.ts";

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

export function trimmedOf(value: number): number {
  return value === 0 ? 0 : 0.5 * 10 ** (Math.floor(Math.log10(Math.abs(value))) + 1 - TRIM_DIGITS);
}

const GIRTH_ROOM = 1e-4;

export function girthRoomOf(...stretches: number[]): number {
  const spans = stretches.map(
    (stretch) => (2 * stretch * trimmedOf(stretch)) / (1 - stretch * stretch),
  );
  return Math.max(
    GIRTH_ROOM,
    spans.reduce((sum, span) => sum + span, 0),
  );
}

export function sharing(system: Sketch, body: Body): boolean {
  return body.shared !== null || system.bodies.some((other) => other.shared?.with === body.id);
}

interface Made {
  sketch: Sketch;
  survey: Survey;
  traced: boolean;
}

const KEPT_MOST = Number(process.env.SYSTEMS_KEPT ?? Number.POSITIVE_INFINITY);

const made = new Map<string, Made>();
const asked = new Set<string>();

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

function madeOf(seed: number, plan: Plan, past: boolean): Made {
  const key = `${seed} ${keyOf(plan)}`;
  const known = made.get(key);
  made.delete(key);
  if (known !== undefined && (known.traced || !past)) {
    made.set(key, known);
    return known;
  }
  const traced = past || asked.has(key);
  const sketch = traced ? tracedSystem(seed, plan) : sketchSystem(seed, plan);
  const fresh = frozen({ sketch, survey: surveySystem(seed, plan), traced });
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
  return madeOf(seed, plan, true).sketch;
}

export function surveyed(seed: number, plan: Plan): Survey {
  return madeOf(seed, plan, true).survey;
}

export function sketchedNow(seed: number, plan: Plan): Sketch {
  return madeOf(seed, plan, false).sketch;
}

export function surveyedNow(seed: number, plan: Plan): Survey {
  return madeOf(seed, plan, false).survey;
}

export function willAskPast(seeds: number[], plan: Plan): void {
  for (const seed of seeds) {
    asked.add(`${seed} ${keyOf(plan)}`);
  }
}

interface LaidStar {
  name: string;
  mass: number;
  orbit: number;
  parent: LaidStar | null;
  kin: LaidStar[];
  levels: Zoned[];
}

export interface Coined {
  zone: Zoned;
  level: number;
  under: boolean;
  nearest: { mass: number; orbit: number } | null;
  stellar: number | null;
}

export function coinedOf(zones: Zoned[]): Coined[] {
  const stars: LaidStar[] = [];
  let at = 0;
  const read = (parent: LaidStar | null): LaidStar => {
    const first = zones[at];
    const { mass, orbit } = first.centre;
    const star: LaidStar = { name: first.star, mass, orbit, parent, kin: [], levels: [first] };
    stars.push(star);
    at++;
    while (at < zones.length && !zones[at].pair && zones[at].star !== star.name) {
      star.kin.push(read(star));
      const next = zones[at];
      if (next?.star !== star.name || !next.pair) {
        throw new Error(`${star.name}: a zone round its group follows each companion`);
      }
      star.levels.push(next);
      at++;
    }
    return star;
  };
  if (zones.length > 0) {
    read(null);
  }
  if (at !== zones.length) {
    throw new Error("every zone belongs to one star");
  }
  const stellar = (star: LaidStar) => star.mass >= STAR_LEAST;
  return stars.flatMap((star) =>
    star.levels.map((zone, level) => {
      const outer = star.kin.slice(level);
      const above = star.parent === null ? null : { mass: star.parent.mass, orbit: star.orbit };
      let apart = outer.find(stellar)?.orbit ?? null;
      for (let node = star; apart === null && node.parent !== null; node = node.parent) {
        apart = stellar(node.parent) ? node.orbit : null;
      }
      return {
        zone,
        level,
        under: star.parent !== null && level > 0,
        nearest: outer[0] ?? above,
        stellar: apart,
      };
    }),
  );
}
