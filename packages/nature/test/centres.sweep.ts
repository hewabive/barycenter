import assert from "node:assert/strict";
import { test } from "node:test";
import { GIGAYEAR, sketchSystem } from "../src/index.ts";

test("a planet kept from one age to another keeps its lean, whatever its zone has lost between", () => {
  let [kept, lost] = [0, 0];
  for (let seed = 1; seed <= 40; seed++) {
    const [young, old] = [1, 9].map((age) =>
      sketchSystem(seed, { star: null, age: age * GIGAYEAR }).bodies.filter(
        ({ slanted }) => slanted !== null && slanted.by !== "cycles",
      ),
    );
    const then = new Map(young.map(({ name, slanted }) => [name, slanted]));
    for (const { name, slanted } of old) {
      const before = then.get(name);
      if (before !== undefined) {
        assert.deepEqual(slanted, before, `seed ${seed}, ${name}`);
        kept += 1;
      }
    }
    lost += young.length - old.length;
  }
  assert.ok(kept > 160 && lost > 8, `${kept} kept and ${lost} lost`);
});
