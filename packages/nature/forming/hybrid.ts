import {
  diskDrawOf,
  freeOf,
  GIANT_MASSES,
  type Giant,
  giantSourceOf,
  giantsOf,
  innerAmongOf,
  LAYER_SALT,
  mixedOf,
  type Orbiting,
  PERIOD_SPAN,
  TRIES,
  wantedOf,
  wolthoffClassOf,
} from "../src/architecture.ts";
import { massOf, type Planet } from "../src/encounters.ts";
import { DAY, EARTH_MASS, GRAVITY } from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import { bodiedOf, freedOf, grownOf } from "./bodied.ts";
import { keptOf, zoneOf } from "./laid.ts";
import { type Moduled, moduledOf } from "./module.ts";
import { type Disk, type Host, type Looked, SUN, seenOf, sunOf, unseen } from "./seen.ts";

const ZONE = 0;
const NODES = 4;

interface Run {
  moduled: Moduled;
  thinned?: { tries: number; wanted: boolean; met: boolean };
}

function runOf(seed: number, host: Host): Run {
  const first = moduledOf(seed, host);
  if (giantSourceOf(host.mass) !== "thinned") {
    return { moduled: first };
  }
  const wanted = wantedOf({ mass: host.mass, iron: first.sun.cloud.iron }, seed, ZONE);
  const holds = ({ after }: Moduled) =>
    after.bodies.some((planet) => wolthoffClassOf(massOf(planet), planet.orbit, host.mass));
  let moduled = first;
  let tries = 1;
  while (holds(moduled) !== wanted && tries < TRIES.disks) {
    const { share, spin, luck } = diskDrawOf(seed, ZONE, tries);
    moduled = moduledOf(seed, host, sunOf(seed, host, { share, spin }), luck);
    tries++;
  }
  const met = holds(moduled) === wanted;
  return { moduled: met ? moduled : first, thinned: { tries, wanted, met } };
}

const solidsOf = (planets: Planet[]) => planets.reduce((sum, { solids }) => sum + solids, 0);

export function hybridOf(seed: number, host: Host = SUN): Disk {
  const start = performance.now();
  const { moduled, thinned } = runOf(seed, host);
  const { made, after, sun } = moduled;
  const zone = zoneOf(seed, host, sun);
  const { mass, heat, glow } = zone.centre;
  const star = { mass, heat, glow, iron: sun.cloud.iron };
  const edge = Math.cbrt((GRAVITY * mass * (PERIOD_SPAN[1] * DAY) ** 2) / (4 * Math.PI ** 2));
  const least = GIANT_MASSES[0] * EARTH_MASS;
  const drawsGiants = giantSourceOf(mass) === "layer";
  const keeps = (planet: Planet) => (massOf(planet) >= least ? !drawsGiants : planet.orbit > edge);
  const kept = after.bodies.filter(keeps);
  const replaced = after.bodies.filter((planet) => !keeps(planet));
  const noded = kept.map(
    (planet): Looked => ({
      solids: planet.solids,
      gas: planet.gas,
      orbit: planet.orbit,
      stretch: planet.stretch,
      tilt: planet.tilt,
      node: 2 * Math.PI * createRandom(mixedOf(seed ^ LAYER_SALT, ZONE, NODES, planet.id)).next(),
    }),
  );
  const orbitingOf = ({ solids, gas, orbit, stretch, tilt, node }: Looked): Orbiting => ({
    mass: solids + gas,
    orbit,
    stretch,
    lean: tilt,
    node: node ?? 0,
  });
  const giants = drawsGiants ? giantsOf(star, seed, ZONE, noded.map(orbitingOf)) : undefined;
  const drawn: Giant[] = giants?.giants ?? [];
  const conditioned = innerAmongOf(star, [...noded.map(orbitingOf), ...drawn], seed, ZONE, least);
  const looked = [
    ...conditioned.planets.map((planet) => bodiedOf(zone, planet)),
    ...noded,
    ...drawn.map((giant) => grownOf(zone, giant)),
  ].sort((one, two) => one.orbit - two.orbit);
  const free = freeOf(
    seed,
    ZONE,
    after.ejected.map(massOf),
    looked.map(({ solids, gas, orbit }) => ({ mass: solids + gas, orbit })),
  );
  const lost = [...after.ejected, ...after.fallen, ...after.drawn.map(({ planet }) => planet)];
  const formed = made.bodies.reduce((sum, { solids }) => sum + solids, 0);
  const ledgered = solidsOf(kept) + solidsOf(replaced) + solidsOf(lost);
  const { rejected, first, exhausted, planets } = conditioned;
  return {
    ...moduled.disk,
    cost: performance.now() - start,
    chain: undefined,
    broken: undefined,
    bodies: looked.map(keptOf),
    seen: host.looked ? seenOf(looked, seed) : unseen(),
    conditioned: {
      rejected: [rejected.own, rejected.nearest, rejected.inside],
      emptied: first > 0 && planets.length === 0,
      exhausted,
      ...(giants === undefined
        ? {}
        : {
            giants: {
              count: giants.giants.length,
              redrawn: giants.redrawn,
              crowded: giants.crowded,
              lowered: giants.lowered,
            },
          }),
      replaced: {
        bodies: replaced.length,
        solids: solidsOf(replaced) / EARTH_MASS,
        giants: replaced.filter((planet) => massOf(planet) >= least).length,
      },
      ...(thinned === undefined ? {} : { thinned }),
    },
    unledgered: formed > 0 ? Math.abs(ledgered / formed - 1) : 0,
    free: freedOf(free),
  };
}
