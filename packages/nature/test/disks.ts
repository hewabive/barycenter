import { ASTRONOMICAL_UNIT } from "../src/physics.ts";
import { DRIVE, type Drive, torqueOf } from "../src/torque.ts";
import type { Cells, Fineness } from "../src/viscous.ts";

export const COARSE: Fineness = { cells: 0.5, steps: 0.5 };

const holding = (
  mass: number,
  shapeOf: (orbit: number, inner: number) => number,
): ((cells: Cells) => Float64Array) => {
  return ({ places, areas, inner }) => {
    const shape = places.map((orbit) => shapeOf(orbit, inner));
    const whole = shape.reduce((sum, value, cell) => sum + value * areas[cell], 0);
    return shape.map((value) => (value * mass) / whole);
  };
};

export function similarAt(mass: number, radius: number, drive: Drive = DRIVE) {
  const { rise } = torqueOf(drive);
  return holding(mass, (orbit) => (orbit / radius) ** (rise - 1) * Math.exp(-orbit / radius));
}

export function cutAt(mass: number, radius: number) {
  const [at, power] = [5.2 * ASTRONOMICAL_UNIT, 0.9];
  return holding(
    mass,
    (orbit, inner) =>
      (orbit / at) ** -power *
      Math.exp(-((orbit / radius) ** (2 - power))) *
      Math.max(0, 1 - Math.sqrt(inner / orbit)),
  );
}
