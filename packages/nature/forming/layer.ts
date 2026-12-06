import {
  type Conditioned,
  GIANT_MASSES,
  type Giant,
  type GiantDraw,
  giantsOf,
  type Inner,
  innerAmongOf,
  PERIOD_SPAN,
} from "../src/architecture.ts";
import type { Zone } from "../src/drafts.ts";
import { siteOf } from "../src/layout.ts";
import { leftBy, lotOf } from "../src/lots.ts";
import { DAY, EARTH_MASS, GRAVITY } from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import { asLaid, DETAIL, type Laid, laidOf } from "./laid.ts";
import { type Disk, type Host, type Looked, SUN } from "./seen.ts";

const ZONE = 0;

function bodiedOf(zone: Zone, planet: Inner): Looked {
  const { mass, envelope, radius, orbit, stretch, lean, node, seed } = planet;
  const site = siteOf(zone, orbit, stretch, false, DETAIL);
  const lot = leftBy(lotOf(mass, site, createRandom(seed), false, false, orbit, envelope / mass));
  const gas = mass * lot.gas;
  return { solids: mass - gas, gas, orbit, stretch, tilt: lean, node, radius };
}

function grownOf(zone: Zone, giant: Giant): Looked {
  const { mass, orbit, stretch, lean, node, seed } = giant;
  const site = siteOf(zone, orbit, stretch, false, DETAIL);
  const lot = leftBy(lotOf(mass, site, createRandom(seed), false, false, orbit));
  const gas = mass * lot.gas;
  return { solids: mass - gas, gas, orbit, stretch, tilt: lean, node };
}

export interface Layered extends Laid {
  conditioned: Conditioned;
  giants: GiantDraw;
}

export function layeredOf(seed: number, host: Host = SUN): Layered {
  const laid = laidOf(seed, host);
  const start = performance.now();
  const { mass, heat, glow } = laid.zone.centre;
  const edge = Math.cbrt((GRAVITY * mass * (PERIOD_SPAN[1] * DAY) ** 2) / (4 * Math.PI ** 2));
  const star = { mass, heat, glow, iron: laid.zone.cloud.iron };
  const giants = giantsOf(star, seed, ZONE);
  const small = laid.looked.filter(
    ({ orbit, solids, gas }) => orbit > edge && solids + gas < GIANT_MASSES[0] * EARTH_MASS,
  );
  const grown = giants.giants
    .filter(({ orbit }) => orbit > edge)
    .map((giant) => grownOf(laid.zone, giant));
  const outer = [...grown, ...small].sort((one, two) => one.orbit - two.orbit);
  const others = outer.map(({ solids, gas, orbit, stretch, tilt, node }) => ({
    mass: solids + gas,
    orbit,
    stretch,
    lean: tilt,
    node: node ?? 0,
  }));
  const conditioned = innerAmongOf(star, others, seed, ZONE);
  const inner = conditioned.planets.map((planet) => bodiedOf(laid.zone, planet));
  const looked = [...inner, ...outer].sort((one, two) => one.orbit - two.orbit);
  return {
    ...laid,
    looked,
    cost: laid.cost + performance.now() - start,
    conditioned,
    giants,
  };
}

export function layerOf(seed: number, host: Host = SUN): Disk {
  const layered = layeredOf(seed, host);
  const { rejected, first, exhausted, planets } = layered.conditioned;
  const { giants, redrawn, lowered } = layered.giants;
  return {
    ...asLaid(layered, seed),
    conditioned: {
      rejected: [rejected.own, rejected.nearest, rejected.inside],
      emptied: first > 0 && planets.length === 0,
      exhausted,
      giants: { count: giants.length, redrawn, lowered },
    },
  };
}
