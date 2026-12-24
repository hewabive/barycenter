import assert from "node:assert/strict";
import { test } from "node:test";
import { surveySystem } from "../src/index.ts";
import { TORN_BY_ITS_ICE } from "./census.ts";
import { type Example, examplesOf } from "./examples.ts";
import type { Cradles, Ringed, Wrecks } from "./rings.ts";
import { spread } from "./spread.ts";
import { closestOf, sketched } from "./systems.ts";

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

const summed = (parts: Wrecks[], key: Exclude<keyof Wrecks, "wrecks" | "sprung">) =>
  parts.reduce((total, part) => total + part[key], 0);

test("a ring is the wreck of a moon: it comes late, thins and is gone", async () => {
  const parts = await wrecksRead();
  const sum = (key: Exclude<keyof Wrecks, "wrecks" | "sprung">) => summed(parts, key);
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

test("some giants are ringed, and some densely", async () => {
  const seeds = Array.from({ length: 60 }, (_, at) => at + 61);
  const parts = await spread<Ringed>(new URL("./rings.ts", import.meta.url), "ringedOf", seeds, 3);
  const giants = parts.reduce((total, part) => total + part.giants, 0);
  const ringed = parts.reduce((total, part) => total + part.ringed, 0);
  const dense = parts.reduce((total, part) => total + part.dense, 0);
  assert.ok(ringed > 0, `${ringed} of ${giants} ringed`);
  assert.ok(dense > 0, `${dense} of ${ringed} ringed densely`);
});

const BORN_READS = [0.01, 0.1, 0.3];

const bornOrGathered = ({ seed, name, body, system }: Example) => {
  const host = system.bodies.find(({ id }) => id === body.parent)?.name;
  return (
    body.gathered !== null ||
    BORN_READS.every((share) => {
      const { bodies } = surveySystem(seed, { star: null, age: share * body.physics.age });
      return (
        !bodies.some((each) => each.name === host) || bodies.some((each) => each.name === name)
      );
    })
  );
};

test("a moon of a pair that chases at the rim of a ring is born with its planet or gathered", async (t) => {
  const chasing = examplesOf("chasingAtRim");
  const sprung = (await wrecksRead()).flatMap((part) => part.sprung);
  await t.test(
    "pairs that chase at the rim",
    {
      todo: "a pair that chases at the rim of a dense ring springs after its planet and is marked neither as born with it nor as gathered: issue #213, rings.md and orbits.md",
    },
    () => {
      for (const example of chasing) {
        assert.ok(bornOrGathered(example), example.label);
      }
      assert.deepEqual(sprung, []);
    },
  );
});

test("a moon gathered from a ring of ice stands beyond the distance at which its own density is torn", async (t) => {
  const { seed, name, issue } = TORN_BY_ITS_ICE;
  const { bodies } = sketched(seed, { star: null });
  const moon = bodies.find((body) => body.name === name);
  const label = `seed ${seed}, ${name}`;
  assert.ok(moon !== undefined && moon.gathered !== null && moon.parent !== null, label);
  const near = moon.physics.orbit * (1 - moon.physics.stretch);
  const torn = closestOf(bodies[moon.parent].physics, moon.physics);
  await t.test(
    label,
    {
      todo: `it is laid with the density of iron and rock, 2453 kg/m³, and made with the ice of its ring, 765, so it stands at 0.953 of the distance at which it is torn: issue ${issue}, ring-moons.md`,
    },
    () => {
      assert.ok(near > torn, `${near / torn}`);
    },
  );
});
