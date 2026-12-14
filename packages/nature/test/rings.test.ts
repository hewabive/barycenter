import assert from "node:assert/strict";
import { test } from "node:test";
import { GIGAYEAR, SUN_MASS, surveySystem } from "../src/index.ts";
import type { Cradles, Ringed, Wrecks } from "./rings.ts";
import { spread } from "./spread.ts";

test("a giant gathers its moons in a disk of its own while it takes gas", async () => {
  const seeds = Array.from({ length: 48 }, (_, at) => at + 45);
  const parts = await spread<Cradles>(
    new URL("./rings.ts", import.meta.url),
    "cradlesOf",
    seeds,
    2,
  );
  const sum = (key: keyof Cradles) => parts.reduce((total, part) => total + part[key], 0);
  const cradles = sum("cradles");
  const mooned = sum("mooned");
  const tipped = sum("tipped");
  assert.ok(cradles > 20 && mooned > 3, `${cradles} disks, ${mooned} with moons in them`);
  assert.ok(tipped > 0.5 * cradles, `${tipped} of them lean once their system has settled`);
});

let wrecksMade: Promise<Wrecks[]> | undefined;

const wrecksRead = () => {
  const seeds = Array.from({ length: 60 }, (_, at) => at + 1);
  wrecksMade ??= spread<Wrecks>(new URL("./rings.ts", import.meta.url), "wrecksOf", seeds, 3);
  return wrecksMade;
};

const summed = (parts: Wrecks[], key: Exclude<keyof Wrecks, "wrecks">) =>
  parts.reduce((total, part) => total + part[key], 0);

test("a ring is the wreck of a moon: it comes late, thins and is gone", async () => {
  const parts = await wrecksRead();
  const sum = (key: Exclude<keyof Wrecks, "wrecks">) => summed(parts, key);
  const born = sum("born");
  const gone = sum("gone");
  const thinned = sum("thinned");
  const torn = sum("torn");
  const gathered = sum("gathered");
  const later = sum("later");
  const wrecks = new Set(parts.flatMap((part) => [...part.wrecks]));
  assert.ok(born > 20 && gone > 20 && thinned > 40, `${born} born, ${gone} gone, ${thinned}`);
  assert.ok(torn > 0, `${torn} rings came as a moon was lost`);
  assert.ok(gathered > 0, `${gathered} moons were gathered from a ring`);
  assert.ok(later > 0, `${later} looks at a moon that followed another`);
  assert.deepEqual([...wrecks].sort(), ["break", "gas", "return", "tide"]);
});

test("a third to two thirds of giants are ringed and a tenth to a third densely", {
  todo: "Over seeds 61 to 120 round the Sun at 4.5 billion years 7 of 29 giants are ringed (0.24) and 2 dense (0.07); over seeds 1 to 240, 0.301 ringed and 0.118 dense: issue #252",
}, async () => {
  const seeds = Array.from({ length: 60 }, (_, at) => at + 61);
  const parts = await spread<Ringed>(new URL("./rings.ts", import.meta.url), "ringedOf", seeds, 3);
  const giants = parts.reduce((total, part) => total + part.giants, 0);
  const ringed = parts.reduce((total, part) => total + part.ringed, 0);
  const dense = parts.reduce((total, part) => total + part.dense, 0);
  assert.ok(ringed > 0.3 * giants && ringed < 0.65 * giants, `${ringed} of ${giants} ringed`);
  assert.ok(dense > 0.1 * giants && dense < 0.35 * giants, `${dense} of ${giants} dense`);
});

const bornOrGathered = (seed: number, name: string) => {
  const [first, next] = [2.04, 2.05].map((age) =>
    surveySystem(seed, { star: SUN_MASS, age: age * GIGAYEAR }),
  );
  const body = next.bodies.find((each) => each.name === name);
  assert.ok(body !== undefined);
  return first.bodies.some((each) => each.name === name) || body.gathered !== null;
};

test("a moon of a pair that chases at the rim of a ring is born with its planet or gathered", {
  todo: "Elshaa of seed 52 round the Sun, of a pair that chases at 30.4 Mm beside the dense ring of Zelir, 16.5 to 24.4 Mm, springs between 2.04 and 2.05 billion years with gathered null: issue #213, rings.md and orbits.md, Known wrong",
}, () => {
  assert.ok(bornOrGathered(52, "Elshaa"));
});

test("the other moon of a pair that chases at the rim of a ring is born with its planet or gathered", {
  todo: "Keraon of seed 52 round the Sun, of a pair that chases at 30.4 Mm beside the dense ring of Zelir, 16.5 to 24.4 Mm, springs between 2.04 and 2.05 billion years with gathered null: issue #213, rings.md and orbits.md, Known wrong",
}, () => {
  assert.ok(bornOrGathered(52, "Keraon"));
});
