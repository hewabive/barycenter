import type { Zone } from "../src/drafts.ts";
import type { Placed } from "../src/layout.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  EARTH_RADIUS,
  SUN_GLOW,
  SUN_MASS,
  transitRadius,
} from "../src/physics.ts";
import type { Physics } from "../src/types.ts";
import type { Planet } from "./aims.ts";

export type Model = Pick<typeof import("../src/index.ts"), "sketchSystem"> &
  Pick<typeof import("../src/given.ts"), "plainOf"> &
  Pick<typeof import("../src/lots.ts"), "framed">;

export interface Settling {
  zone: Zone;
  seed: number;
  age: number;
  star: number;
}

const WET = { earths: 0.1, water: 0.01, light: 0.2, years: 200 / 365.25 };
const SAME = 1e-4;

const errorOf = (thrown: unknown) => (thrown instanceof Error ? thrown : new Error(String(thrown)));

export function apartOf<Given, Made>(
  given: Given[],
  madeOf: (some: Given[]) => Made[],
): (Made | Error)[] {
  try {
    return madeOf(given);
  } catch (together) {
    const alone = given.map((one) => {
      try {
        return madeOf([one])[0];
      } catch (thrown) {
        return errorOf(thrown);
      }
    });
    return alone.some((one) => one instanceof Error) ? alone : given.map(() => errorOf(together));
  }
}

export function sizedOf(
  { framed, plainOf, sketchSystem }: Model,
  placed: Placed[],
  { zone, seed, age, star }: Settling,
): (Planet | undefined)[] {
  const { glow } = zone.centre;
  const lightAt = (orbit: number) => glow / SUN_GLOW / (orbit / ASTRONOMICAL_UNIT) ** 2;
  const yearsAt = (orbit: number) =>
    Math.sqrt((orbit / ASTRONOMICAL_UNIT) ** 3 / (star / SUN_MASS));
  const wet = placed.filter(
    ({ lot, site, orbit }) =>
      lot.mass >= WET.earths * EARTH_MASS &&
      lot.damp >= WET.water &&
      (lightAt(orbit) >= WET.light || yearsAt(orbit) < WET.years) &&
      !framed(lot, site).fluid,
  );
  const zones = [{ planets: wet.map(plainOf) }];
  const made =
    wet.length === 0
      ? []
      : sketchSystem(seed + 1, {
          star,
          age,
          layout: { star: { mass: star }, cloud: zone.cloud, prime: age, zones },
        }).bodies.filter(({ parent }) => parent === 0);
  const madeOf = ({ lot }: Placed) =>
    made.find(({ physics }) => Math.abs(physics.vigor / lot.vigor - 1) < SAME)?.physics;
  const planetOf = (
    body: Pick<Physics, "mass" | "orbit" | "stretch" | "ice" | "radius" | "limb">,
    fluid: boolean,
  ): Planet => ({
    mass: body.mass / EARTH_MASS,
    orbit: body.orbit / ASTRONOMICAL_UNIT,
    stretch: body.stretch,
    size: transitRadius(body) / EARTH_RADIUS,
    light: lightAt(body.orbit),
    water: body.ice,
    fluid,
  });
  return placed.map((body) => {
    if (wet.includes(body)) {
      const physics = madeOf(body);
      return physics === undefined ? undefined : planetOf(physics, false);
    }
    const { lot, site, orbit, stretch } = body;
    const { radius, fluid } = framed(lot, site);
    return planetOf({ mass: lot.mass, orbit, stretch, ice: lot.damp, radius }, fluid);
  });
}
