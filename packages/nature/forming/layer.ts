import { type Conditioned, innerAmongOf, PERIOD_SPAN } from "../src/architecture.ts";
import { DAY, EARTH_MASS, GRAVITY } from "../src/physics.ts";
import { asLaid, type Laid, laidOf } from "./laid.ts";
import type { Disk, Looked } from "./seen.ts";

const ZONE = 0;
const GIANT = 30 * EARTH_MASS;

export interface Layered extends Laid {
  conditioned: Conditioned;
}

export function layeredOf(seed: number): Layered {
  const laid = laidOf(seed);
  const start = performance.now();
  const { mass, heat } = laid.zone.centre;
  const edge = Math.cbrt((GRAVITY * mass * (PERIOD_SPAN[1] * DAY) ** 2) / (4 * Math.PI ** 2));
  const outer = laid.looked.filter(({ orbit }) => orbit > edge);
  const giants = outer
    .filter(({ solids, gas }) => solids + gas >= GIANT)
    .map(({ solids, gas, orbit, stretch, tilt, node }) => ({
      mass: solids + gas,
      orbit,
      stretch,
      lean: tilt,
      node: node ?? 0,
    }));
  const conditioned = innerAmongOf({ mass, heat }, giants, seed, ZONE);
  const inner = conditioned.planets.map(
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
  const looked = [...inner, ...outer].sort((one, two) => one.orbit - two.orbit);
  return {
    zone: laid.zone,
    looked,
    cost: laid.cost + performance.now() - start,
    conditioned,
  };
}

export function layerOf(seed: number): Disk {
  const layered = layeredOf(seed);
  const { rejected, first, exhausted, planets } = layered.conditioned;
  return {
    ...asLaid(layered, seed),
    conditioned: {
      rejected: [rejected.own, rejected.nearest, rejected.inside],
      emptied: first > 0 && planets.length === 0,
      exhausted,
    },
  };
}
