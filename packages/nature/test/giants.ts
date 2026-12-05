import { cloudOf, metalsOf } from "../src/cloud.ts";
import { encountersOf, massOf } from "../src/encounters.ts";
import { formingOf } from "../src/forming.ts";
import { lifeIn } from "../src/metals.ts";
import { gasDiskOf } from "../src/nebula.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, SUN_MASS, YEAR } from "../src/physics.ts";

export interface Giants {
  iron: number;
  bodies: { orbit: number; mass: number }[];
}

const GLOW_STEPS = 400;
const LEAST = 30;
const AGE = 5e9 * YEAR;

export function giantsOf(seeds: number[]): Giants[] {
  return seeds.map((seed) => {
    const cloud = cloudOf(seed + 1);
    const metals = metalsOf(cloud);
    const glows = new Map<number, number>();
    const glow = (time: number) => {
      const key = Math.round(Math.log(Math.max(time, 1e4 * YEAR)) * GLOW_STEPS);
      const known = glows.get(key);
      if (known !== undefined) {
        return known;
      }
      const shining = lifeIn(SUN_MASS, metals, Math.exp(key / GLOW_STEPS)).glow;
      glows.set(key, shining);
      return shining;
    };
    const disk = gasDiskOf({ mass: SUN_MASS, glow }, cloud, (seed + 0.5) / 1000);
    const made = formingOf(disk, SUN_MASS, cloud, { luck: seed + 1 });
    const after = encountersOf(made, {
      star: SUN_MASS,
      age: AGE,
      luck: seed + 1,
      surfaceAt: (time) => lifeIn(SUN_MASS, metals, time).radius,
    });
    return {
      iron: cloud.iron,
      bodies: after.bodies
        .map((body) => ({
          orbit: body.orbit / ASTRONOMICAL_UNIT,
          mass: massOf(body) / EARTH_MASS,
        }))
        .filter(({ mass }) => mass >= LEAST),
    };
  });
}
