import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { parentPort, workerData } from "node:worker_threads";
import type { Around, Grown, Weighed } from "../forming/aims.ts";
import { sizedOf } from "../forming/sized.ts";
import type { Zone } from "../src/drafts.ts";
import type { Placed } from "../src/layout.ts";
import type { Mate } from "../src/nebula.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS } from "../src/physics.ts";
import { bounded } from "./watch.ts";

type Seen = Pick<typeof import("../forming/seen.ts"), "hostAgeOf" | "hostOf">;
type Laid = Pick<typeof import("../forming/laid.ts"), "DETAIL" | "zoneOf">;
type Layout = Pick<typeof import("../src/layout.ts"), "diceOf" | "layoutOf">;
type Lots = Pick<typeof import("../src/lots.ts"), "framed">;
type Given = Pick<typeof import("../src/given.ts"), "plainOf">;
type Whole = Pick<typeof import("../src/index.ts"), "sketchSystem">;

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
  const { heat } = zone.centre;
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
  const model = { framed, plainOf, sketchSystem };
  const sized = sizedOf(model, placed, { zone, seed, age, star: host.mass });
  const planets = sized.filter((planet) => planet !== undefined);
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
