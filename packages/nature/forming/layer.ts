import { type Conditioned, innerAmongOf, PERIOD_SPAN } from "../src/architecture.ts";
import { DAY, GRAVITY } from "../src/physics.ts";
import { asLaid, type Laid, laidOf } from "./laid.ts";
import { type Disk, type Host, type Looked, SUN } from "./seen.ts";

const ZONE = 0;

export interface Layered extends Laid {
  conditioned: Conditioned;
}

export function layeredOf(seed: number, host: Host = SUN): Layered {
  const laid = laidOf(seed, host);
  const start = performance.now();
  const { mass, heat } = laid.zone.centre;
  const edge = Math.cbrt((GRAVITY * mass * (PERIOD_SPAN[1] * DAY) ** 2) / (4 * Math.PI ** 2));
  const outer = laid.looked.filter(({ orbit }) => orbit > edge);
  const others = outer.map(({ solids, gas, orbit, stretch, tilt, node }) => ({
    mass: solids + gas,
    orbit,
    stretch,
    lean: tilt,
    node: node ?? 0,
  }));
  const conditioned = innerAmongOf({ mass, heat, iron: laid.zone.cloud.iron }, others, seed, ZONE);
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
    ...laid,
    looked,
    cost: laid.cost + performance.now() - start,
    conditioned,
  };
}

export function layerOf(seed: number, host: Host = SUN): Disk {
  const layered = layeredOf(seed, host);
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
