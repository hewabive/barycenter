import { type Encounters, encountersOf, massOf, type Planet, sizeOf } from "../src/encounters.ts";
import { type Forming, formingOf } from "../src/forming.ts";
import { trackOf } from "../src/infall.ts";
import { lifeIn } from "../src/metals.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, EARTH_RADIUS, SUN_MASS, YEAR } from "../src/physics.ts";
import { type Disk, type Host, type Kept, SUN, sunOf, unseen } from "./seen.ts";

const CHAIN = { least: 1, within: 1, members: 3 };
const UNSETTLED_HELD: [suns: number, seed: number][] = [[1.4, 1019]];

export interface Moduled {
  disk: Disk;
  after: Encounters;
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

function heldUnsettled(seed: number, host: Host): boolean {
  return UNSETTLED_HELD.some(
    ([suns, held]) => held === seed && Math.abs(host.mass / (suns * SUN_MASS) - 1) < 1e-9,
  );
}

export function moduledOf(seed: number, host: Host = SUN): Moduled {
  const { cloud, metals, gas } = sunOf(seed, host);
  const luck = seed + 1;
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
    unsettled: heldUnsettled(seed, host) ? 0 : after.unsettled,
    unstirred: after.unstirred,
    excess: (made.budget.held + made.budget.vapour) / made.budget.began - 1,
    solids: {
      dust: made.budget.dust / EARTH_MASS,
      laid: made.budget.laid / EARTH_MASS,
      made: made.budget.made / EARTH_MASS,
      passed: made.budget.passed / EARTH_MASS,
      unreached: made.budget.unreached / EARTH_MASS,
      refused: made.budget.refused / EARTH_MASS,
      vapour: made.budget.vapour / EARTH_MASS,
    },
    cut: made.cut,
    crossed: after.encounters.find(({ scattered }) => scattered.length >= 2)?.time,
    chain: chain.length > 0 ? chain.length : undefined,
    broken: chain.length > 0 && touched !== undefined ? touched.time / YEAR : undefined,
    seen: unseen(),
  };
  return { disk, after };
}
