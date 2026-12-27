import {
  type Body,
  hubOf,
  type Physics,
  type Sketch,
  STAR_LEAST,
  starborn,
  type Zoned,
} from "../../src/index.ts";
import { ASTRONOMICAL_UNIT, densityOf, EARTH_RADIUS, yearOf } from "../../src/physics.ts";
import * as Real from "../../src/real.ts";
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

const HITTING = { turns: Real.pow(10, 6.5), orbit: 0.5 * ASTRONOMICAL_UNIT };

export function hittingOf(low: Physics, high: Physics, star: number): number {
  const mean = Math.sqrt(low.orbit * high.orbit);
  const emptier = ((mean / HITTING.orbit) * 2 * EARTH_RADIUS) / (low.radius + high.radius);
  return HITTING.turns * emptier ** 2 * yearOf(mean, star);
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
