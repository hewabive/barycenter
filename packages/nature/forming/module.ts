import { drawnGapOf } from "../src/dust.ts";
import {
  type Encounters,
  encountersOf,
  type Planet,
  pulledOf,
  sizeOf,
  unheldIn,
} from "../src/encounters.ts";
import { type Forming, formingOf } from "../src/forming.ts";
import { hardOf } from "../src/glare.ts";
import { type Settled, settledOf } from "../src/history.ts";
import { trackOf } from "../src/infall.ts";
import { lifeIn } from "../src/metals.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, EARTH_RADIUS, YEAR } from "../src/physics.ts";
import { agedOf, clearedOf } from "../src/shedding.ts";
import {
  type Disk,
  type Host,
  hostAgeOf,
  type Kept,
  numberlessOver,
  SUN,
  type Sun,
  sunOf,
  unseen,
} from "./seen.ts";

const MIDDLING = 0.5;
const CHAIN = { least: 1, within: 1, members: 3 };

export interface Grown {
  sun: Sun;
  made: Forming;
}

export interface Moduled {
  disk: Disk;
  after: Encounters;
  settled: Settled[];
}

export function keptOf(planet: Planet): Kept {
  const { mass, radius, fluid } = pulledOf(planet);
  return {
    mass: mass / EARTH_MASS,
    orbit: planet.orbit / ASTRONOMICAL_UNIT,
    stretch: planet.stretch,
    size: radius / EARTH_RADIUS,
    fluid,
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

export function grownOf(seed: number, host: Host = SUN): Grown {
  const sun = sunOf(seed, host);
  const luck = seed + 1;
  const gap = drawnGapOf(host.mass, luck);
  return { sun, made: formingOf(sun.gas, host.mass, sun.cloud, { luck, gap }) };
}

export function moduledOf(
  seed: number,
  host: Host = SUN,
  { sun: { cloud, metals }, made }: Grown = grownOf(seed, host),
): Moduled {
  const age = hostAgeOf(seed, host);
  const luck = seed + 1;
  const place = {
    star: host.mass,
    metals,
    disk: made.disk,
    hardAt: (time: number) =>
      hardOf(host.mass, time, lifeIn(host.mass, metals, time).glow, MIDDLING, null, metals),
  };
  const cleared = clearedOf(made.bodies, place, age);
  const start = performance.now();
  const met = encountersOf(
    { ...made, bodies: cleared },
    {
      star: host.mass,
      age,
      luck,
      surfaceAt: (time) => lifeIn(host.mass, metals, time).radius,
      track: trackOf(host.mass, null, metals),
      feeding: made.feeding(),
    },
  );
  const cost = performance.now() - start;
  const after = agedOf(made.bodies, cleared, met, place, age);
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
    unsettled: unheldIn(after.encounters).length,
    numberless: numberlessOver(
      [...made.bodies, ...made.small],
      [
        ...after.bodies,
        ...after.ejected,
        ...after.fallen,
        ...after.drawn.map(({ planet }) => planet),
      ],
    ),
    uncrossed: after.uncrossed,
    unstirred: after.unstirred,
    excess: made.budget.held / made.budget.began - 1,
    solids: {
      dust: made.budget.dust / EARTH_MASS,
      laid: made.budget.laid / EARTH_MASS,
      pebbles: made.budget.pebbles / EARTH_MASS,
      drained: made.budget.drained / EARTH_MASS,
      milled: made.budget.milled / EARTH_MASS,
      strayed: made.budget.strayed / EARTH_MASS,
      boiled: made.budget.boiled / EARTH_MASS,
      adrift: made.budget.adrift / EARTH_MASS,
      thrown: made.budget.thrown / EARTH_MASS,
    },
    cut: made.cut,
    crossed: after.encounters.find(({ scattered }) => scattered.length >= 2)?.time,
    chain: chain.length > 0 ? chain.length : undefined,
    broken: chain.length > 0 && touched !== undefined ? touched.time / YEAR : undefined,
    seen: unseen(),
  };
  return { disk, after, settled: settledOf(made, after) };
}
