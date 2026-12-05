import { innerOf, PERIOD_SPAN } from "../src/architecture.ts";
import { DAY, GRAVITY } from "../src/physics.ts";
import { asLaid, laidOf } from "./laid.ts";
import type { Disk, Looked } from "./seen.ts";

const ZONE = 0;

export function layerOf(seed: number): Disk {
  const laid = laidOf(seed);
  const start = performance.now();
  const { mass, heat } = laid.zone.centre;
  const edge = Math.cbrt((GRAVITY * mass * (PERIOD_SPAN[1] * DAY) ** 2) / (4 * Math.PI ** 2));
  const inner = innerOf({ mass, heat }, seed, ZONE).planets.map(
    (planet): Looked => ({
      solids: planet.mass,
      gas: 0,
      orbit: planet.orbit,
      stretch: planet.stretch,
      tilt: planet.lean,
      node: planet.node,
      radius: planet.radius,
    }),
  );
  const looked = [...inner, ...laid.looked.filter(({ orbit }) => orbit > edge)].sort(
    (one, two) => one.orbit - two.orbit,
  );
  return asLaid({ zone: laid.zone, looked, cost: laid.cost + performance.now() - start }, seed);
}
