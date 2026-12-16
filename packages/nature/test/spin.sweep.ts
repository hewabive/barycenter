import assert from "node:assert/strict";
import { test } from "node:test";
import { starborn } from "../src/physics.ts";
import { legAt } from "../src/record.ts";
import { recordFor } from "../src/system.ts";
import { sketched } from "./systems.ts";

const near = (value: number, wanted: number, share: number) =>
  Math.abs(value / wanted - 1) <= share;

const HELD_FACING = ["seed 291, Rilin"];

const facesAsLocked = (seed: number, name: string) => {
  const body = sketched(seed, { star: null }).bodies.find((each) => each.name === name);
  assert.ok(body?.physics.lock !== undefined, `seed ${seed}, ${name}`);
  const { lock, bands } = body.physics;
  assert.equal(bands?.facing ?? lock === 1, lock === 1, `seed ${seed}, ${name}: ${lock}`);
};

test("made planets end in the states of their orbits and turn as those say, some in 3:2 and fewer in 2:1", () => {
  const states = new Map<number, number>();
  for (let seed = 121; seed <= 300; seed++) {
    const system = sketched(seed, { star: null });
    for (const body of system.bodies) {
      const { physics } = body;
      const host = body.parent === null ? null : system.bodies[body.parent];
      const { lock } = physics;
      if (host === null || !starborn(host.physics) || starborn(physics) || lock === undefined) {
        continue;
      }
      if (body.freed !== null) {
        continue;
      }
      const label = `seed ${seed}, ${body.name}: ${lock}`;
      assert.ok(near(physics.year / physics.day, lock, 2e-4), label);
      assert.ok(near(body.year / body.day, lock, 1e-9), label);
      if (!HELD_FACING.includes(`seed ${seed}, ${body.name}`)) {
        assert.equal(physics.bands?.facing ?? lock === 1, lock === 1, label);
      }
      const leg = recordFor(system, body.name);
      assert.ok(leg === null || legAt(leg, physics.age).lock !== null || body.shared, label);
      if (physics.gas === 0) {
        states.set(lock, (states.get(lock) ?? 0) + 1);
      }
    }
  }
  const count = (lock: number) => states.get(lock) ?? 0;
  assert.ok(count(2) > 0 && count(2) < count(1.5), `3:2 ${count(1.5)}, 2:1 ${count(2)}`);
});

test("a planet its lock holds at one turn a year faces its star in its bands", {
  todo: "a fluid planet on a nearly round orbit is locked at 1 + 6e² of its year, which its physics trims to 1:1 and its bands read as turning: issue #439, spin-lock.md, Known wrong",
}, () => {
  for (const held of HELD_FACING) {
    const [, seed, name] = /^seed (\d+), (.+)$/.exec(held) ?? [];
    facesAsLocked(Number(seed), name);
  }
});
