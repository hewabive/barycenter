import assert from "node:assert/strict";
import { test } from "node:test";
import type { Cradles, Wrecks } from "./rings.ts";
import { spread } from "./spread.ts";

test("a giant gathers its moons in a disk of its own while it takes gas", async () => {
  const seeds = Array.from({ length: 16 }, (_, at) => at + 45);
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

test("a ring is the wreck of a moon: it comes late, thins and is gone", async () => {
  const seeds = Array.from({ length: 60 }, (_, at) => at + 1);
  const parts = await spread<Wrecks>(new URL("./rings.ts", import.meta.url), "wrecksOf", seeds, 3);
  const sum = (key: Exclude<keyof Wrecks, "wrecks">) =>
    parts.reduce((total, part) => total + part[key], 0);
  const born = sum("born");
  const gone = sum("gone");
  const thinned = sum("thinned");
  const torn = sum("torn");
  const gathered = sum("gathered");
  const later = sum("later");
  const giants = sum("giants");
  const ringed = sum("ringed");
  const dense = sum("dense");
  const wrecks = new Set(parts.flatMap((part) => [...part.wrecks]));
  assert.ok(born > 20 && gone > 20 && thinned > 40, `${born} born, ${gone} gone, ${thinned}`);
  assert.ok(torn > 0, `${torn} rings came as a moon was lost`);
  assert.ok(gathered > 0, `${gathered} moons were gathered from a ring`);
  assert.ok(later > 0, `${later} looks at a moon that followed another`);
  assert.deepEqual([...wrecks].sort(), ["break", "gas", "return", "tide"]);
  assert.ok(ringed > 0.3 * giants && ringed < 0.65 * giants, `${ringed} of ${giants} ringed`);
  assert.ok(dense > 0.1 * giants && dense < 0.35 * giants, `${dense} of ${giants} dense`);
});

test("a moon keeps no moon of its own for long, and one that still has it holds it", async () => {
  const seeds = Array.from({ length: 100 }, (_, at) => at + 1);
  const parts = await spread<number[]>(
    new URL("./rings.ts", import.meta.url),
    "nestedOf",
    seeds,
    3,
  );
  const found = [0, 1, 2].map((at) => parts.reduce((sum, part) => sum + part[at], 0));
  assert.ok(found[2] < 3 && found[2] <= found[1], `found ${found}`);
});
