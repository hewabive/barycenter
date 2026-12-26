import assert from "node:assert/strict";
import { test } from "node:test";
import { EARTH_MASS } from "../src/physics.ts";
import { spread } from "./spread.ts";
import { PUBLISHED, RUNS, rootMeanSquare, type Struck } from "./struck.ts";

test("impacts leave the planets that merge from the protoplanets of Kokubo and Genda 2010 the spins of published growth, some with a large moon and none with a like one", async () => {
  const task = new URL("./struck.ts", import.meta.url);
  const runs = Array.from({ length: RUNS }, (_, at) => at + 1);
  const struck = (await spread<Struck[]>(task, "struckOf", runs, 3)).flat();
  const spins = struck.flatMap(({ mass, spin }) =>
    spin !== null && mass > 0.2 * EARTH_MASS ? spin : [],
  );
  const mean = rootMeanSquare(spins);
  const [least, most] = PUBLISHED;
  assert.ok(spins.length > 25 && mean > least && mean < most, `${mean} of ${spins.length}`);
  const heaviest = Math.max(...struck.map(({ share }) => share));
  assert.ok(heaviest > 0.01 && heaviest < 0.06, `${heaviest}`);
});
