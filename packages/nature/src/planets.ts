import { diskOf } from "./disks.ts";
import {
  ASTRONOMICAL_UNIT,
  balanceHeat,
  EARTH_MASS,
  frostOf,
  SUN_GLOW,
  SUN_MASS,
  YEAR,
} from "./physics.ts";
import type { Random } from "./random.ts";
import * as Real from "./real.ts";
import { between, decades } from "./spans.ts";
import type { Disk, Physics } from "./types.ts";

export const STIRRED_STRETCH = [0.2, 0.6];
const GIANT_STRETCH = [0.867, 3.03];
const STRETCH_STEPS = 256;
const DEFICIT_STEPS = 60;
export const PLANET_MOST = 0.01;
const MIGRATED_SHARE = 0.05;
const MIGRATED_HEAT = 800;
const GIANT_PEAK = 0.07;
const GIANT_BEND = 3.6 * ASTRONOMICAL_UNIT;
const GIANT_POWERS = [-0.86, 1.59];
const GIANT_SPAN = [1.7, 1.8, 1.5];
export const GIANT_LEAST = EARTH_MASS * Real.pow(10, GIANT_SPAN[0]);
const CLEARING = [1.9e-4, 2 * Math.sqrt(3)];
const SWEEPING = 1.1e5 * YEAR;

export function clearingOf(orbit: number, centre: number): number {
  const [scale, reach] = CLEARING;
  return (
    scale *
    Real.pow(reach, 1.5) *
    EARTH_MASS *
    Real.pow(centre / SUN_MASS, 2.5) *
    Real.pow(orbit / ASTRONOMICAL_UNIT, 9 / 8)
  );
}

export function sweepTimeOf(mass: number, orbit: number, centre: number): number {
  return (
    SWEEPING *
    Real.pow(CLEARING[1], 2) *
    Real.pow(centre / SUN_MASS, 5 / 6) *
    Real.pow(mass / EARTH_MASS, -4 / 3) *
    Real.pow(orbit / ASTRONOMICAL_UNIT, 3 / 2)
  );
}

export function beltOf(orbit: number, star: Physics, random: Random): Disk {
  const beyond = orbit > frostOf(star.glow);
  const mass = EARTH_MASS * (beyond ? decades(random, -2.5, -0.5) : decades(random, -4.5, -2.5));
  const ice = beyond ? between(random, 0.4, 0.8) : between(random, 0, 0.1);
  const inner = orbit * between(random, 0.8, 0.92);
  return diskOf(inner, orbit * between(random, 1.08, 1.25), ice, { mass });
}

const stretchSums = (() => {
  const [early, late] = GIANT_STRETCH;
  const sums = [0];
  for (let step = 0; step < STRETCH_STEPS; step++) {
    const level = (step + 0.5) / STRETCH_STEPS;
    sums.push(sums[step] + Real.pow(1 - Real.pow(level, 1 / early), late - 1));
  }
  return sums.map((sum) => sum / sums[STRETCH_STEPS]);
})();

export function kippingStretch(chance: number): number {
  const step = Math.max(
    1,
    stretchSums.findIndex((sum) => sum >= chance),
  );
  const low = stretchSums[step - 1];
  const level = (step - 1 + (chance - low) / (stretchSums[step] - low)) / STRETCH_STEPS;
  return Real.pow(level, 1 / GIANT_STRETCH[0]);
}

export function giantStretch(chance: number): number {
  return Math.min(STIRRED_STRETCH[1], kippingStretch(chance));
}

function giantShare(distance: number, star: Physics): number {
  if (balanceHeat(star.glow, distance, 0) > MIGRATED_HEAT) {
    return MIGRATED_SHARE;
  }
  const [falling, rising] = GIANT_POWERS;
  const bent = (distance * Math.sqrt(SUN_GLOW / star.glow)) / GIANT_BEND;
  return (
    (GIANT_PEAK * Real.pow(bent, falling) * (1 - Real.exp(-Real.pow(bent, rising)))) /
    (1 - Real.exp(-1))
  );
}

export function massAt(distance: number, star: Physics, random: Random): number {
  const place = distance / frostOf(star.glow);
  const pick = random.next();
  const giants = (star.mass / SUN_MASS) * giantShare(distance, star);
  const drawn =
    pick < giants
      ? GIANT_SPAN[0] + GIANT_SPAN[1] * Real.pow(random.next(), GIANT_SPAN[2])
      : place < 0.8
        ? pick < giants + 0.14
          ? between(random, 0.5, 1)
          : between(random, -1.4, 0.45)
        : place < 3.5
          ? pick < giants + 0.25
            ? between(random, 0.9, 1.5)
            : between(random, -1.5, 0.3)
          : pick < giants + 0.45
            ? between(random, 0.9, 1.5)
            : between(random, -3, -0.7);
  const share = PLANET_MOST * Math.sqrt(star.mass / SUN_MASS);
  const most = Real.log10((share * star.mass) / EARTH_MASS);
  return EARTH_MASS * Real.pow(10, drawn > most ? most - random.next() : drawn);
}

export function momentOf({
  mass,
  orbit,
  stretch,
}: Pick<Physics, "mass" | "orbit" | "stretch">): number {
  return mass * Math.sqrt(orbit * (1 - Real.pow(stretch, 2)));
}

export function touching(
  inner: Pick<Physics, "mass" | "orbit">,
  outer: Pick<Physics, "mass" | "orbit">,
): number {
  const ratio = inner.orbit / outer.orbit;
  const weight = inner.mass / outer.mass;
  const outward = (stretch: number) => 1 - ratio - ratio * stretch;
  const balance = (stretch: number) =>
    (weight * stretch) / Math.sqrt(ratio * (1 - Real.pow(stretch, 2))) -
    outward(stretch) / Math.sqrt(1 - Real.pow(outward(stretch), 2));
  let low = 0;
  let high = Math.min(1 - 1e-12, (1 - ratio) / ratio);
  for (let step = 0; step < DEFICIT_STEPS; step++) {
    const middle = (low + high) / 2;
    if (balance(middle) > 0) {
      high = middle;
    } else {
      low = middle;
    }
  }
  const stretch = (low + high) / 2;
  const share =
    weight * Math.sqrt(ratio) * (1 - Math.sqrt(1 - Real.pow(stretch, 2))) +
    1 -
    Math.sqrt(1 - Real.pow(outward(stretch), 2));
  return share * outer.mass * Math.sqrt(outer.orbit);
}
