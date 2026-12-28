import assert from "node:assert/strict";
import { test } from "node:test";
import { GROWING, type Grown } from "./growing.ts";
import { spread } from "./spread.ts";

test("a system grows out of the disk of its young star", async (t) => {
  const parts = await spread<Grown>(
    new URL("./growing.ts", import.meta.url),
    "grownOf",
    GROWING,
    3,
  );
  const sum = (key: Exclude<keyof Grown, "buried">) =>
    parts.reduce((total, part) => total + part[key], 0);
  const [early, late, alone] = [sum("early"), sum("late"), sum("alone")];
  const [sheets, heavy, molten] = [sum("sheets"), sum("heavy"), sum("molten")];
  const buried = parts.flatMap((part) => part.buried);
  assert.ok(early < late, `${early} bodies at half a million years of ${late} in the end`);
  assert.ok(
    sheets > alone && molten > 10,
    `${sheets} sheets of gas and dust in ${alone} systems, ${molten} molten bodies`,
  );
  assert.ok(
    heavy > 8,
    `${heavy} disks of ${GROWING.length} as heavy as a quarter of a hundredth of a Sun`,
  );
  await t.test(
    "no moon of the young systems lies inside the reach at which its planet tears it",
    () => {
      assert.deepEqual(buried, []);
    },
  );
});
