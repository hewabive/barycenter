import { type Encounters, encountersOf, massOf, type Planet, sizeOf } from "../src/encounters.ts";
import { type Forming, formingOf } from "../src/forming.ts";
import { trackOf } from "../src/infall.ts";
import { lifeIn } from "../src/metals.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, EARTH_RADIUS, YEAR } from "../src/physics.ts";
import { type Disk, type Host, type Kept, SUN, type Sun, sunOf, unseen } from "./seen.ts";

const CHAIN = { least: 1, within: 1, members: 3 };

export interface Moduled {
  disk: Disk;
  made: Forming;
  after: Encounters;
  sun: Sun;
}

export function keptOf(planet: Planet): Kept {
  return {
    mass: massOf(planet) / EARTH_MASS,
    orbit: planet.orbit / ASTRONOMICAL_UNIT,
    stretch: planet.stretch,
    size: sizeOf(massOf(planet), planet.gas) / EARTH_RADIUS,
  };
}

function chainOf(made: Forming): number[] {
  let best: number[] = [];
  let run: number[] = [];
  for (const [index, body] of made.bodies.entries()) {
    const member =
      body.solids + body.gas >= CHAIN.least * EARTH_MASS &&
      body.orbit <= CHAIN.within * ASTRONOMICAL_UNIT;
    if (member) {
      run.push(index);
    }
    if (!member || body.outer === null) {
      if (run.length > best.length) {
        best = run;
      }
      run = [];
    }
  }
  return best.length >= CHAIN.members ? best : [];
}

export function moduledOf(
  seed: number,
  host: Host = SUN,
  sun = sunOf(seed, host),
  luck = seed + 1,
): Moduled {
  const { cloud, metals, gas } = sun;
  const made = formingOf(gas, host.mass, cloud, { luck });
  const start = performance.now();
  const after = encountersOf(made, {
    star: host.mass,
    age: host.age,
    luck,
    surfaceAt: (time) => lifeIn(host.mass, metals, time).radius,
    track: trackOf(host.mass, null, metals),
  });
  const cost = performance.now() - start;
  const chain = chainOf(made);
  const touched = after.encounters.find(({ bodies }) => bodies.some((id) => chain.includes(id)));
  const disk: Disk = {
    iron: cloud.iron,
    cost,
    formed: made.bodies.map((body) => ({
      mass: (body.solids + body.gas) / EARTH_MASS,
      orbit: body.orbit / ASTRONOMICAL_UNIT,
      stretch: 0,
      size: sizeOf(body.solids + body.gas, body.gas) / EARTH_RADIUS,
    })),
    fell: made.fallen,
    bodies: after.bodies.map(keptOf),
    ejected: after.ejected.map(keptOf),
    fallen: after.fallen.map(keptOf),
    drawn: after.drawn.map(({ planet, time }) => ({ ...keptOf(planet), time: time / YEAR })),
    joined: after.encounters.reduce((sum, { joined }) => sum + joined.length, 0),
    events: after.encounters.length,
    unsettled: after.unsettled,
    excess: made.budget.held / made.budget.began - 1,
    cut: made.cut,
    crossed: after.encounters.find(({ scattered }) => scattered.length >= 2)?.time,
    chain: chain.length > 0 ? chain.length : undefined,
    broken: chain.length > 0 && touched !== undefined ? touched.time / YEAR : undefined,
    seen: unseen(),
  };
  return { disk, made, after, sun };
}
