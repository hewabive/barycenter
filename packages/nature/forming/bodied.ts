import type { FreeDraw, Giant, Inner } from "../src/architecture.ts";
import type { Zone } from "../src/drafts.ts";
import { siteOf } from "../src/layout.ts";
import { leftBy, lotOf } from "../src/lots.ts";
import { EARTH_MASS } from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import { DETAIL } from "./laid.ts";
import type { Freed, Looked } from "./seen.ts";

export function bodiedOf(zone: Zone, planet: Inner): Looked {
  const { mass, envelope, radius, orbit, stretch, lean, node, seed } = planet;
  const site = siteOf(zone, orbit, stretch, false, DETAIL);
  const lot = leftBy(lotOf(mass, site, createRandom(seed), false, false, orbit, envelope / mass));
  const gas = mass * lot.gas;
  return { solids: mass - gas, gas, orbit, stretch, tilt: lean, node, radius };
}

export function grownOf(zone: Zone, giant: Giant): Looked {
  const { mass, orbit, stretch, lean, node, seed } = giant;
  const site = siteOf(zone, orbit, stretch, false, DETAIL);
  const lot = leftBy(lotOf(mass, site, createRandom(seed), false, false, orbit));
  const gas = mass * lot.gas;
  return { solids: mass - gas, gas, orbit, stretch, tilt: lean, node };
}

export function freedOf({ edges, wanted, planets }: FreeDraw): Freed {
  return {
    edges: edges.map((edge) => edge / EARTH_MASS),
    wanted,
    added: planets.map(({ mass }) => mass / EARTH_MASS),
  };
}
