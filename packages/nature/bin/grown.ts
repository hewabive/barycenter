import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { parentPort, workerData } from "node:worker_threads";
import type { Around, Grown, Planet, Weighed } from "../forming/aims.ts";
import type { Zone } from "../src/drafts.ts";
import type { Placed } from "../src/layout.ts";
import type { Mate } from "../src/nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  EARTH_RADIUS,
  SUN_GLOW,
  transitRadius,
} from "../src/physics.ts";
import type { Physics } from "../src/types.ts";
import { bounded } from "./watch.ts";

type Seen = Pick<typeof import("../forming/seen.ts"), "hostAgeOf" | "hostOf">;
type Laid = Pick<typeof import("../forming/laid.ts"), "DETAIL" | "zoneOf">;
type Layout = Pick<typeof import("../src/layout.ts"), "diceOf" | "layoutOf">;
type Lots = Pick<typeof import("../src/lots.ts"), "framed">;
type Given = Pick<typeof import("../src/given.ts"), "plainOf">;
type Whole = Pick<typeof import("../src/index.ts"), "sketchSystem">;

const WET = { earths: 0.1, water: 0.01, light: 0.2, years: 200 / 365.25 };
const SAME = 1e-4;

const root = String(workerData);
const from = (path: string) => import(pathToFileURL(join(root, "packages/nature", path)).href);
const { hostAgeOf, hostOf } = (await from("forming/seen.ts")) as Seen;
const { DETAIL, zoneOf } = (await from("forming/laid.ts")) as Laid;
const { diceOf, layoutOf } = (await from("src/layout.ts")) as Layout;
const { framed } = (await from("src/lots.ts")) as Lots;
const { plainOf } = (await from("src/given.ts")) as Given;
const { sketchSystem } = (await from("src/index.ts")) as Whole;

function placedIn(zone: Zone, seed: number, age: number): Placed[] {
  const laying = layoutOf(zone, diceOf(seed + 1, 0), age, DETAIL);
  const placed: Placed[] = [];
  let placing = laying.next();
  while (!placing.done) {
    if (!placing.value.dwarf) {
      placed.push(placing.value);
    }
    placing = laying.next(placing.value.mass);
  }
  return placed;
}

function grownOf({ suns, count, seed, mates }: Around): Grown {
  const host = hostOf(suns, count);
  const age = hostAgeOf(seed, host);
  const zone = zoneOf(seed, host);
  const { glow, heat } = zone.centre;
  const placed = placedIn(zone, seed, age);
  const besideOf = (mate: Mate): Weighed[] | null => {
    const cut = zoneOf(seed, host, mate);
    return Number.isFinite(cut.outer)
      ? placedIn(cut, seed, age).map(({ lot, orbit }) => ({
          mass: lot.mass / EARTH_MASS,
          orbit: orbit / ASTRONOMICAL_UNIT,
        }))
      : null;
  };
  const lightAt = (orbit: number) => glow / SUN_GLOW / (orbit / ASTRONOMICAL_UNIT) ** 2;
  const yearsAt = (orbit: number) => Math.sqrt((orbit / ASTRONOMICAL_UNIT) ** 3 / suns);
  const wet = placed.filter(
    ({ lot, site, orbit }) =>
      lot.mass >= WET.earths * EARTH_MASS &&
      lot.damp >= WET.water &&
      (lightAt(orbit) >= WET.light || yearsAt(orbit) < WET.years) &&
      !framed(lot, site).fluid,
  );
  const star = { mass: host.mass };
  const zones = [{ planets: wet.map(plainOf) }];
  const made =
    wet.length === 0
      ? []
      : sketchSystem(seed + 1, {
          star: host.mass,
          age,
          layout: { star, cloud: zone.cloud, prime: age, zones },
        }).bodies.filter(({ parent }) => parent === 0);
  const madeOf = ({ lot }: Placed) =>
    made.find(({ physics }) => Math.abs(physics.vigor / lot.vigor - 1) < SAME)?.physics;
  const planetOf = (
    body: Pick<Physics, "mass" | "orbit" | "stretch" | "ice" | "radius" | "limb">,
    fluid: boolean,
  ): Planet => ({
    mass: body.mass / EARTH_MASS,
    orbit: body.orbit / ASTRONOMICAL_UNIT,
    stretch: body.stretch,
    size: transitRadius(body) / EARTH_RADIUS,
    light: lightAt(body.orbit),
    water: body.ice,
    fluid,
  });
  const planets = placed.flatMap((body): Planet[] => {
    if (wet.includes(body)) {
      const physics = madeOf(body);
      return physics === undefined ? [] : [planetOf(physics, false)];
    }
    const { lot, site, orbit, stretch } = body;
    const { radius, fluid } = framed(lot, site);
    return [planetOf({ mass: lot.mass, orbit, stretch, ice: lot.damp, radius }, fluid)];
  });
  const paired = mates.map(besideOf);
  return { suns, count, seed, mates, iron: zone.cloud.iron, heat, planets, paired };
}

parentPort?.on("message", (around: Around) => {
  const grown = bounded(
    `the disk of seed ${around.seed} round ${around.suns} Suns of ${root}, grown by pnpm aim`,
    () => grownOf(around),
  );
  parentPort?.postMessage(grown);
});
