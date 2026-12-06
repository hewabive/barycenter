import { GIANT_MASSES, type Giant } from "../src/architecture.ts";
import { massOf, type Planet } from "../src/encounters.ts";
import { joinedOf, thinnedOf } from "../src/hybrid.ts";
import { EARTH_MASS } from "../src/physics.ts";
import { bodiedOf, freedOf, grownOf } from "./bodied.ts";
import { keptOf, zoneOf } from "./laid.ts";
import { moduledOf } from "./module.ts";
import { type Disk, type Host, type Looked, SUN, seenOf, sunOf, unseen } from "./seen.ts";

const ZONE = 0;

const solidsOf = (planets: Planet[]) => planets.reduce((sum, { solids }) => sum + solids, 0);

export function hybridOf(seed: number, host: Host = SUN): Disk {
  const start = performance.now();
  const first = moduledOf(seed, host);
  const { run: moduled, thinned } = thinnedOf(
    { mass: host.mass, iron: first.sun.cloud.iron },
    seed,
    ZONE,
    first,
    ({ share, spin, luck }) => moduledOf(seed, host, sunOf(seed, host, { share, spin }), luck),
    ({ after }) => after.bodies,
  );
  const { made, after, sun } = moduled;
  const zone = zoneOf(seed, host, sun);
  const { mass, heat, glow } = zone.centre;
  const star = { mass, heat, glow, iron: sun.cloud.iron };
  const least = GIANT_MASSES[0] * EARTH_MASS;
  const joined = joinedOf(star, seed, ZONE, after.bodies, after.ejected, thinned);
  const { kept, nodes, replaced, giants, added, conditioned } = joined;
  const noded = kept.map(
    (planet, at): Looked => ({
      solids: planet.solids,
      gas: planet.gas,
      orbit: planet.orbit,
      stretch: planet.stretch,
      tilt: planet.tilt,
      node: nodes[at],
    }),
  );
  const drawn: Giant[] = joined.drawn;
  const looked = [
    ...conditioned.planets.map((planet) => bodiedOf(zone, planet)),
    ...noded,
    ...drawn.map((giant) => grownOf(zone, giant)),
  ].sort((one, two) => one.orbit - two.orbit);
  const lost = [...after.ejected, ...after.fallen, ...after.drawn.map(({ planet }) => planet)];
  const formed = made.bodies.reduce((sum, { solids }) => sum + solids, 0);
  const ledgered = solidsOf(kept) + solidsOf(replaced) + solidsOf(lost);
  const { rejected, first: firstCount, exhausted, planets } = conditioned;
  return {
    ...moduled.disk,
    cost: performance.now() - start,
    chain: undefined,
    broken: undefined,
    bodies: looked.map(keptOf),
    seen: host.looked ? seenOf(looked, seed) : unseen(),
    conditioned: {
      rejected: [rejected.own, rejected.nearest, rejected.inside],
      emptied: firstCount > 0 && planets.length === 0,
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
      ...(thinned === undefined
        ? {}
        : { thinned: { ...thinned, added: added?.giant !== null && added !== undefined } }),
    },
    unledgered: formed > 0 ? Math.abs(ledgered / formed - 1) : 0,
    free: freedOf(joined.free),
  };
}
