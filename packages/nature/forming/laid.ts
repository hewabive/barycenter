import { GROWN_MOST } from "../src/disks.ts";
import type { Zone } from "../src/drafts.ts";
import { sizeOf } from "../src/encounters.ts";
import { marksOf, shineOf, starOf } from "../src/kindling.ts";
import {
  blockOf,
  FLOOR_SHARE,
  INNER_EDGE,
  ladderOf,
  leanedOf,
  leaningOf,
  type Placed,
  reachOf,
  STAR_CLEARANCE,
} from "../src/layout.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, EARTH_RADIUS, starDawn } from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import { smooth } from "../src/spans.ts";
import {
  type Disk,
  type Host,
  type Kept,
  type Looked,
  SUN,
  type Sun,
  seenOf,
  sunOf,
  unseen,
} from "./seen.ts";

const SALTS = {
  star: 0x6a09e667,
  random: 0xbb67ae85,
  turns: 0x3c6ef372,
  dwarfs: 0x510e527f,
  tilts: 0x9b05688c,
};
export const DETAIL = 1;

export interface Laid {
  zone: Zone;
  looked: Looked[];
  cost: number;
  host: Host;
}

export function keptOf({ solids, gas, orbit, stretch, radius }: Looked): Kept {
  return {
    mass: (solids + gas) / EARTH_MASS,
    orbit: orbit / ASTRONOMICAL_UNIT,
    stretch,
    size: (radius ?? sizeOf(solids + gas, gas)) / EARTH_RADIUS,
  };
}

const diceOf = (seed: number) => (salt: number) => createRandom((seed + 1) ^ salt);

export function zoneOf(seed: number, host: Host, made: Sun = sunOf(seed, host)): Zone {
  const { cloud, metals, gas } = made;
  const sun = { ...starOf(host.mass, host.age, diceOf(seed)(SALTS.star)), tilt: 0 };
  const centre = sun.physics;
  const inner = Math.max(INNER_EDGE * reachOf(centre.glow), STAR_CLEARANCE * centre.radius);
  return {
    scattered: false,
    centre,
    around: 0,
    inner,
    floor: FLOOR_SHARE * inner,
    outer: Number.POSITIVE_INFINITY,
    lent: 0,
    beacons: [],
    dawn: starDawn(host.mass),
    plane: "system",
    last: true,
    sun,
    airy: gas.end,
    closing: Number.POSITIVE_INFINITY,
    gas,
    shine: shineOf([sun], undefined, metals),
    marks: marksOf([sun], 0, metals),
    cloud,
    companion: null,
    lesser: false,
    pair: false,
  };
}

export function laidOf(seed: number, host: Host = SUN): Laid {
  const dice = diceOf(seed);
  const zone = zoneOf(seed, host);
  const start = performance.now();
  const laying = ladderOf(
    zone,
    {
      random: dice(SALTS.random),
      turns: dice(SALTS.turns),
      dwarfs: dice(SALTS.dwarfs),
      world: seed,
      zone: 0,
    },
    host.age,
    DETAIL,
  );
  const placed: Placed[] = [];
  let placing = laying.next();
  while (!placing.done) {
    placed.push(placing.value);
    placing = laying.next(placing.value.mass);
  }
  const tilts = dice(SALTS.tilts);
  const block = blockOf(tilts);
  const leaners = placed
    .map((body) => ({
      body,
      physics: {
        mass: body.mass,
        orbit: body.orbit,
        stretch: Math.min(body.stretch, body.most),
      },
      pitch: body.pitch,
      leaning: leaningOf(tilts),
    }))
    .sort((one, two) => one.physics.orbit - two.physics.orbit);
  const { leaned } = leanedOf(
    leaners,
    smooth(zone.airy, GROWN_MOST, host.age),
    block,
    placing.value.scattered,
    zone.centre.radius,
  );
  const looked = leaners.flatMap(({ body, physics }, at): Looked[] => {
    if (body.dwarf) {
      return [];
    }
    const gas = body.mass * body.lot.gas;
    return [
      {
        solids: body.mass - gas,
        gas,
        orbit: physics.orbit,
        stretch: physics.stretch,
        tilt: leaned[at].lean,
        node: leaned[at].turn,
      },
    ];
  });
  return { zone, looked, cost: performance.now() - start, host };
}

export function asLaid({ zone, looked, cost, host }: Laid, seed: number): Disk {
  const bodies = looked.map(keptOf);
  return {
    iron: zone.cloud.iron,
    cost,
    formed: bodies,
    fell: 0,
    bodies,
    ejected: [],
    fallen: [],
    drawn: [],
    joined: 0,
    events: 0,
    unsettled: 0,
    excess: 0,
    cut: false,
    crossed: undefined,
    chain: undefined,
    broken: undefined,
    seen: host.looked ? seenOf(looked, seed) : unseen(),
  };
}
