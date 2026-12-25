import assert from "node:assert/strict";
import { test } from "node:test";
import { quickestOf } from "../src/interior.ts";
import { starborn, YEAR } from "../src/physics.ts";
import { legAt, skyAt } from "../src/record.ts";
import { recordFor } from "../src/system.ts";
import { examplesOf } from "./examples.ts";
import { sketched } from "./systems.ts";

const close = (one: number, other: number, share: number) =>
  Math.abs(one - other) <= share * Math.max(Math.abs(one), Math.abs(other));

test("a body is shown with the day its record gives at its age, the day its climate reads", () => {
  const apart = { spun: 0, held: 0, paired: 0 };
  let moved = 0;
  const seeds = new Set([
    ...Array.from({ length: 40 }, (_, at) => at + 31),
    ...examplesOf("moonHeld").map(({ seed }) => seed),
  ]);
  for (const seed of seeds) {
    for (const years of [null, 5e7, 2e9, 9e9]) {
      const plan = { star: null, ...(years && { age: years * YEAR }) };
      const system = sketched(seed, plan);
      const { bodies } = system;
      for (const body of bodies) {
        const { name, parent, physics, shared } = body;
        const host = parent === null ? null : bodies[parent].physics;
        const record = recordFor(system, name);
        if (record === null || host === null || starborn(physics)) {
          continue;
        }
        const label = `seed ${seed} at ${years}, ${name}`;
        const age = years === null ? physics.age : years * YEAR;
        const { day } = skyAt(record, age, physics.year);
        const lead = bodies.find(
          (moon) => moon.parent === body.id && moon.physics.year === physics.day,
        );
        const loss = lead === undefined ? 0 : lead.physics.lost / lead.physics.mass;
        if (physics.lock === undefined && lead === undefined) {
          const least = skyAt(record, age * (1 - 6e-5), physics.year).day;
          const most = skyAt(record, age * (1 + 6e-5), physics.year).day;
          const [low, high] = [Math.min(least, day, most), Math.max(least, day, most)];
          const off = physics.day < low || physics.day > high;
          assert.ok(!off || quickestOf(physics) >= physics.day * (1 - 1e-4), `${label}: ${day}`);
          const first = legAt(record, 0).spin?.(0) ?? day;
          moved += Math.abs(first / physics.day - 1) > 0.05 ? 1 : 0;
          apart.spun += 1;
        } else if (starborn(host) && shared === null && loss < 1e-4) {
          assert.ok(close(day, physics.day, 2e-3), `${label}: ${day} ${physics.day}`);
          apart[lead === undefined ? "held" : "paired"] += 1;
        }
      }
    }
  }
  assert.ok(apart.spun > 350 && apart.held > 150 && apart.paired > 5, JSON.stringify(apart));
  assert.ok(moved > 40, `${moved} turn otherwise than at birth`);
});
