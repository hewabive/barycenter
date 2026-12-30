import { giantOf } from "../../src/encounters.ts";
import {
  type Body,
  hubOf,
  type Physics,
  type Sketch,
  STAR_LEAST,
  starborn,
  type Zoned,
} from "../../src/index.ts";
import { meetingOf } from "../../src/meetings.ts";
import { densityOf } from "../../src/physics.ts";
import { tornAt } from "../../src/tides.ts";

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

const OUTLASTED = 12;

export type Pair = [low: Body, high: Body];

export function hittingOf(low: Body, high: Body, star: number): number {
  const [one, two] = [low, high].map(({ physics, slant }) => ({ ...physics, tilt: slant }));
  return OUTLASTED / (meetingOf(one, two, star)?.hits ?? 0);
}

export function crossed(one: Body, two: Body): boolean {
  const [low, high] = [one.physics, two.physics].toSorted((a, b) => a.orbit - b.orbit);
  return low.orbit * (1 + low.stretch) >= high.orbit * (1 - high.stretch);
}

export function clearedOnly(pair: Pair, star: number): boolean {
  const giants = pair.filter(({ physics: { mass, gas, orbit } }) =>
    giantOf({ solids: mass * (1 - gas), gas: mass * gas, orbit }, star),
  );
  return giants.length === 1;
}

const ALIKE = 0.01;

const isSame = (one: Body, two: Body) => {
  const [solids, others] = [one, two].map(({ physics }) => physics.mass * (1 - physics.gas));
  return one.parent === two.parent && Math.abs(solids - others) <= ALIKE * others;
};

export function outlasted(
  [low, high]: Pair,
  { mass, age }: Pick<Physics, "mass" | "age">,
  gasEnd: () => number,
  readAt: (age: number) => Body[],
): boolean {
  const hitting = hittingOf(low, high, mass);
  if (age <= hitting) {
    return false;
  }
  const then = readAt(Math.max(age - hitting, gasEnd()));
  const [lows, highs] = [low, high].map((body) => then.filter((other) => isSame(other, body)));
  return lows.some((one) => highs.some((two) => one !== two && crossed(one, two)));
}

const PLACED = 1e-3;
const PLACED_AT = 777;

export function placedOnDrawn(system: Sketch, { id, orbit }: Body): boolean {
  const { x, y, z } = hubOf(system, id, PLACED_AT);
  const step = Number.EPSILON * Math.hypot(x, y, z);
  return step <= PLACED * orbit;
}

export function sharing(system: Sketch, body: Body): boolean {
  return body.shared !== null || system.bodies.some((other) => other.shared?.with === body.id);
}
