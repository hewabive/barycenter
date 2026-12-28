import { plainOf } from "../src/given.ts";
import type { Settled } from "../src/history.ts";
import { sketchSystem } from "../src/index.ts";
import { placedOf, raisedBodyOf, raisedOf } from "../src/layout.ts";
import { framed } from "../src/lots.ts";
import { ASTRONOMICAL_UNIT, EARTH_RADIUS } from "../src/physics.ts";
import { DETAIL, zoneOf } from "./laid.ts";
import { keptOf } from "./module.ts";
import { type Host, hostAgeOf, type Read, seenOf, unseen } from "./seen.ts";
import { apartOf, sizedOf } from "./sized.ts";

const MODEL = { framed, plainOf, sketchSystem };
const READ_WITHIN = 1.2 * ASTRONOMICAL_UNIT;

export function readOf(settled: Settled[], seed: number, host: Host): Read {
  const age = hostAgeOf(seed, host);
  const zone = zoneOf(seed, host);
  const dice = { world: seed + 1, zone: 0 };
  const near = settled.filter(({ planet }) => planet.orbit <= READ_WITHIN);
  const settling = { zone, seed, age, star: host.mass };
  const sized = apartOf(near, (some) => {
    const placed = raisedOf(zone, some).map((one) =>
      placedOf(zone, raisedBodyOf(one, dice), age, DETAIL),
    );
    return sizedOf(MODEL, placed, settling);
  });
  const found = new Map(near.map(({ planet }, index) => [planet.id, sized[index]]));
  const lasting = settled.flatMap(({ planet }) => {
    if (!found.has(planet.id)) {
      return [{ planet, kept: keptOf(planet) }];
    }
    const read = found.get(planet.id);
    if (read === undefined || read instanceof Error) {
      return [];
    }
    const { mass, orbit, stretch, size, fluid } = read;
    const kept = { mass, orbit, stretch, size, fluid };
    return [{ planet: { ...planet, radius: size * EARTH_RADIUS }, kept }];
  });
  return {
    bodies: lasting.map(({ kept }) => kept),
    seen: host.looked
      ? seenOf(
          lasting.map(({ planet }) => planet),
          seed,
        )
      : unseen(),
    flaws: near.flatMap(({ planet }, index) => {
      const read = sized[index];
      if (!(read instanceof Error)) {
        return [];
      }
      const { mass, orbit } = keptOf(planet);
      return [{ mass, orbit, error: read.message.split("\n")[0] }];
    }),
  };
}
