import {
  type Conditioned,
  type FreeDraw,
  freeOf,
  GIANT_MASSES,
  type GiantDraw,
  giantsOf,
  innerAmongOf,
  PERIOD_SPAN,
} from "../src/architecture.ts";
import { DAY, EARTH_MASS, GRAVITY } from "../src/physics.ts";
import { bodiedOf, freedOf, grownOf } from "./bodied.ts";
import { asLaid, type Laid, laidOf } from "./laid.ts";
import { type Disk, type Host, SUN } from "./seen.ts";

const ZONE = 0;

export interface Layered extends Laid {
  conditioned: Conditioned;
  giants: GiantDraw;
  free: FreeDraw;
}

export function layeredOf(seed: number, host: Host = SUN): Layered {
  const laid = laidOf(seed, host);
  const start = performance.now();
  const { mass, heat, glow } = laid.zone.centre;
  const edge = Math.cbrt((GRAVITY * mass * (PERIOD_SPAN[1] * DAY) ** 2) / (4 * Math.PI ** 2));
  const star = { mass, heat, glow, iron: laid.zone.cloud.iron };
  const least = GIANT_MASSES[0] * EARTH_MASS;
  const giants = giantsOf(star, seed, ZONE);
  const small = laid.looked.filter(
    ({ orbit, solids, gas }) => orbit > edge && solids + gas < least,
  );
  const grown = giants.giants.map((giant) => grownOf(laid.zone, giant));
  const outer = [...grown, ...small].sort((one, two) => one.orbit - two.orbit);
  const others = outer.map(({ solids, gas, orbit, stretch, tilt, node }) => ({
    mass: solids + gas,
    orbit,
    stretch,
    lean: tilt,
    node: node ?? 0,
  }));
  const conditioned = innerAmongOf(star, others, seed, ZONE, least);
  const inner = conditioned.planets.map((planet) => bodiedOf(laid.zone, planet));
  const looked = [...inner, ...outer].sort((one, two) => one.orbit - two.orbit);
  const free = freeOf(
    seed,
    ZONE,
    [],
    looked.map(({ solids, gas, orbit }) => ({ mass: solids + gas, orbit })),
  );
  return {
    ...laid,
    looked,
    cost: laid.cost + performance.now() - start,
    conditioned,
    giants,
    free,
  };
}

export function layerOf(seed: number, host: Host = SUN): Disk {
  const layered = layeredOf(seed, host);
  const { rejected, first, exhausted, planets } = layered.conditioned;
  const { giants, redrawn, crowded, lowered } = layered.giants;
  return {
    ...asLaid(layered, seed),
    conditioned: {
      rejected: [rejected.own, rejected.nearest, rejected.inside],
      emptied: first > 0 && planets.length === 0,
      exhausted,
      giants: { count: giants.length, redrawn, crowded, lowered },
    },
    free: freedOf(layered.free),
  };
}
