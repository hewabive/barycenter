import assert from "node:assert/strict";
import { test } from "node:test";
import { GIGAYEAR, sketchSystem } from "../src/index.ts";

test("a planet kept from one age to another keeps its lean, whatever its zone has lost between", () => {
  let [kept, lost, beside] = [0, 0, 0];
  for (let seed = 1; seed <= 40; seed++) {
    const [young, old] = [1, 9].map((age) =>
      sketchSystem(seed, { star: null, age: age * GIGAYEAR }).bodies.filter(
        ({ slanted }) => slanted !== null && slanted.by !== "cycles",
      ),
    );
    const then = new Map(young.map(({ name, slanted }) => [name, slanted]));
    const now = new Set(old.map(({ name }) => name));
    const gone = young.filter(({ name }) => !now.has(name)).length;
    for (const { name, slanted } of old) {
      const before = then.get(name);
      if (before !== undefined) {
        assert.deepEqual(slanted, before, `seed ${seed}, ${name}`);
        kept += 1;
        beside += gone > 0 ? 1 : 0;
      }
    }
    lost += gone;
  }
  assert.ok(
    kept > 160 && lost > 8 && beside > 20,
    `${kept} kept, ${beside} of them beside the ${lost} lost`,
  );
});
