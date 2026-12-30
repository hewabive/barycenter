import assert from "node:assert/strict";
import { cloudOf } from "../src/cloud.ts";
import { loneWindingOf } from "../src/kindling.ts";
import { lifeIn } from "../src/metals.ts";
import { gasDiskOf } from "../src/nebula.ts";
import { SUN_MASS, YEAR } from "../src/physics.ts";
import { createRandom, type Random } from "../src/random.ts";
import { born, MEGAYEAR } from "../yardstick/regions.ts";
import type { Whole } from "../yardstick/verdict.ts";
import { COARSE } from "./disks.ts";

export const medianOf = (values: number[]) =>
  [...values].sort((left, right) => left - right)[Math.floor(values.length / 2)];
export const quantileOf = (values: number[], share: number) =>
  [...values].sort((left, right) => left - right)[Math.floor(share * values.length)];
export const near = (value: number, wanted: number, off: number, what: string) =>
  assert.ok(Math.abs(value - wanted) <= off, `${what}: ${value}, not ${wanted} within ${off}`);
export const assertCounted = (seen: boolean[], share: number, error: number) => {
  const found = seen.filter(Boolean).length / seen.length;
  const scatter = Math.sqrt((found * (1 - found)) / seen.length);
  const [least, most] = [Math.min(share / 2, share - error), Math.max(2 * share, share + error)];
  assert.ok(
    found >= least && found < most,
    `${found} with a scatter of ${scatter}, not ${share} within ${error}, from ${least} to ${most}`,
  );
};

const LIGHT_ERROR = 10 ** 0.25;
export const assertLit = (light: number, { value, low, high }: Whole) => {
  const [least, most] = [Math.min(value / LIGHT_ERROR, low), Math.max(LIGHT_ERROR * value, high)];
  assert.ok(light >= least && light <= most, `${light} Suns, not ${least} to ${most}`);
};

export const litCloudOf = (seed: number, light: number) => {
  const cloud = cloudOf(seed);
  return { ...cloud, crowd: { ...cloud.crowd, light } };
};
export const starOf = (suns: number) => ({
  mass: suns * SUN_MASS,
  glow: (time: number) => lifeIn(suns * SUN_MASS, 0, Math.max(time, 1e4 * YEAR)).glow,
  ...loneWindingOf(suns * SUN_MASS),
});
export const drawnStar = (dice: Random) => {
  const suns = Math.max(0.1, Math.min(3, born(dice)));
  return { suns, star: starOf(suns) };
};

export const READ_AT = [0, 0.43, 0.5, 1, 1.5, 2, 3, 5].map((age) => age * MEGAYEAR);
export const toldAt = (row: number[], time: number) => {
  const at = READ_AT.indexOf(time);
  assert.ok(at >= 0, `no disk is read at ${time / MEGAYEAR} million years`);
  return row[at];
};
export const wholeDisk = (cloud: ReturnType<typeof cloudOf>, dice: Random) => {
  const { suns, star } = drawnStar(dice);
  return { suns, disk: gasDiskOf(star, cloud, 0.5, null, 0, COARSE) };
};
type Drawn = ReturnType<typeof drawnStar>;
export const diskRound = ({ suns, star }: Drawn, cloud: ReturnType<typeof cloudOf>) => {
  const disk = gasDiskOf(star, cloud, 0.5, null, 0, COARSE);
  return {
    suns,
    end: disk.end,
    held: READ_AT.map(disk.massAt),
    fed: READ_AT.map(disk.feedAt),
  };
};

interface Counted {
  suns: number;
  end: number;
  age?: number;
}
export const assertLeft = (list: Counted[], least: number, age: number, share: number) => {
  const seen = list.filter(({ suns }) => suns >= least);
  const left = seen.filter(({ end, age: own }) => end > (own ?? age) * MEGAYEAR);
  const found = left.length / seen.length;
  assert.ok(found > share / 2 && found <= Math.min(1, 2 * share), `${found}, not ${share}`);
};

export const random = createRandom(11);
const stars = Array.from({ length: 3000 }, () => drawnStar(random));
export const [CLOUD_LIT, DIMLY_LIT] = [stars.slice(0, 1500), stars.slice(1500)];
