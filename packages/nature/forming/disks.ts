import { cloudOf, metalsOf } from "../src/cloud.ts";
import { encountersOf, massOf, type Planet } from "../src/encounters.ts";
import { formingOf } from "../src/forming.ts";
import { lifeIn } from "../src/metals.ts";
import { gasDiskOf } from "../src/nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  GRAVITY,
  SUN_MASS,
  SUN_RADIUS,
  YEAR,
} from "../src/physics.ts";
import { createRandom } from "../src/random.ts";

export interface Kept {
  mass: number;
  orbit: number;
  stretch: number;
}

export interface Seen {
  counts: number[];
  singles: [number, number];
  multis: [number, number];
  ratios: [number, number][];
  apart: [number, number][];
  heavier: [number, number];
}

export interface Disk {
  iron: number;
  cost: number;
  formed: Kept[];
  bodies: Kept[];
  ejected: Kept[];
  fallen: Kept[];
  joined: number;
  events: number;
  unsettled: number;
  crossed: number | undefined;
  chain: number | undefined;
  broken: number | undefined;
  seen: Seen;
}

export const DISKS = 1000;
export const AGE = 5e9 * YEAR;
export const FABRYCKY = [1409, 243, 85, 28, 8, 1];

const GLOW_STEPS = 400;
const CHAIN = { least: 1, within: 1, members: 3 };
const SEEN = { least: 1, most: 6000, days: 100, looks: 2000 };

function keptOf(planet: Planet): Kept {
  return {
    mass: massOf(planet) / EARTH_MASS,
    orbit: planet.orbit / ASTRONOMICAL_UNIT,
    stretch: planet.stretch,
  };
}

function seenOf(bodies: Planet[], seed: number): Seen {
  const random = createRandom(seed + 7);
  const days = SEEN.days * 86400;
  const near = bodies.filter(
    (planet) =>
      massOf(planet) >= SEEN.least * EARTH_MASS &&
      massOf(planet) <= SEEN.most * EARTH_MASS &&
      2 * Math.PI * Math.sqrt(planet.orbit ** 3 / (GRAVITY * SUN_MASS)) <= days,
  );
  const normals = near.map((planet) => {
    const node = 2 * Math.PI * random.next();
    return [
      Math.sin(planet.tilt) * Math.sin(node),
      -Math.sin(planet.tilt) * Math.cos(node),
      Math.cos(planet.tilt),
    ];
  });
  const seen: Seen = {
    counts: Array.from({ length: FABRYCKY.length }, () => 0),
    singles: [0, 0],
    multis: [0, 0],
    ratios: [],
    apart: [],
    heavier: [0, 0],
  };
  const share = 1 / SEEN.looks;
  for (let look = 0; look < SEEN.looks; look++) {
    const z = 2 * random.next() - 1;
    const turn = 2 * Math.PI * random.next();
    const side = Math.sqrt(1 - z * z);
    const view = [side * Math.cos(turn), side * Math.sin(turn), z];
    const crossing = near.filter(
      (planet, index) =>
        Math.abs(
          view[0] * normals[index][0] + view[1] * normals[index][1] + view[2] * normals[index][2],
        ) <
        SUN_RADIUS / planet.orbit,
    );
    if (crossing.length === 0) {
      continue;
    }
    seen.counts[Math.min(crossing.length, FABRYCKY.length) - 1] += share;
    const tally = crossing.length === 1 ? seen.singles : seen.multis;
    for (const planet of crossing) {
      tally[0] += share * planet.stretch;
      tally[1] += share;
    }
    for (let index = 0; index < crossing.length - 1; index++) {
      const [inner, outer] = [crossing[index], crossing[index + 1]];
      seen.ratios.push([(outer.orbit / inner.orbit) ** 1.5, share]);
      const hill =
        Math.cbrt((massOf(inner) + massOf(outer)) / (3 * SUN_MASS)) *
        ((inner.orbit + outer.orbit) / 2);
      seen.apart.push([(outer.orbit - inner.orbit) / hill, share]);
      seen.heavier[0] += massOf(outer) > massOf(inner) ? share : 0;
      seen.heavier[1] += share;
    }
  }
  const merged = (pairs: [number, number][]) => {
    const bins = new Map<number, number>();
    for (const [value, weight] of pairs) {
      const key = Math.round(value * 1000) / 1000;
      bins.set(key, (bins.get(key) ?? 0) + weight);
    }
    return [...bins.entries()];
  };
  seen.ratios = merged(seen.ratios);
  seen.apart = merged(seen.apart);
  return seen;
}

function chainOf(made: ReturnType<typeof formingOf>): number[] {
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

export function diskOf(seed: number): Disk {
  const cloud = cloudOf(seed + 1);
  const metals = metalsOf(cloud);
  const glows = new Map<number, number>();
  const glow = (time: number) => {
    const key = Math.round(Math.log(Math.max(time, 1e4 * YEAR)) * GLOW_STEPS);
    const known = glows.get(key);
    if (known !== undefined) {
      return known;
    }
    const shining = lifeIn(SUN_MASS, metals, Math.exp(key / GLOW_STEPS)).glow;
    glows.set(key, shining);
    return shining;
  };
  const gas = gasDiskOf({ mass: SUN_MASS, glow }, cloud, (seed + 0.5) / DISKS);
  const made = formingOf(gas, SUN_MASS, cloud, { luck: seed + 1 });
  const start = performance.now();
  const after = encountersOf(made, {
    star: SUN_MASS,
    age: AGE,
    luck: seed + 1,
    surfaceAt: (time) => lifeIn(SUN_MASS, metals, time).radius,
  });
  const cost = performance.now() - start;
  const chain = chainOf(made);
  const touched = after.encounters.find(({ bodies }) => bodies.some((id) => chain.includes(id)));
  return {
    iron: cloud.iron,
    cost,
    formed: made.bodies.map((body) => ({
      mass: (body.solids + body.gas) / EARTH_MASS,
      orbit: body.orbit / ASTRONOMICAL_UNIT,
      stretch: 0,
    })),
    bodies: after.bodies.map(keptOf),
    ejected: after.ejected.map(keptOf),
    fallen: after.fallen.map(keptOf),
    joined: after.encounters.reduce((sum, { joined }) => sum + joined.length, 0),
    events: after.encounters.length,
    unsettled: after.unsettled,
    crossed: after.encounters.find(({ scattered }) => scattered.length >= 2)?.time,
    chain: chain.length > 0 ? chain.length : undefined,
    broken: chain.length > 0 && touched !== undefined ? touched.time / YEAR : undefined,
    seen: seenOf(after.bodies, seed),
  };
}
