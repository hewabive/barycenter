import assert from "node:assert/strict";
import { test } from "node:test";
import { breakOf } from "../src/figure.ts";
import { turningOf } from "../src/interior.ts";
import { DAY, GIGAYEAR, GRAVITY, YEAR } from "../src/physics.ts";
import { legAt, skyAt } from "../src/record.ts";
import { unitOf } from "../src/strike.ts";
import { recordFor } from "../src/system.ts";
import type { Physics } from "../src/types.ts";
import { planetsOf } from "./systems.ts";
import { besideStar, laidAs } from "./worlds.ts";

const close = (one: number, other: number, share: number) =>
  Math.abs(one - other) <= share * Math.max(Math.abs(one), Math.abs(other));

test("the day of a planet runs into the day its star holds it at, but for a moon that turns it on or a planet swallowed at that moment", () => {
  let joined = 0;
  let early = 0;
  let heavy = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const system = laidAs(besideStar(seed), 5e7 * YEAR);
    for (const body of planetsOf(system.bodies)) {
      const record = recordFor(system, body.name);
      const held = record?.legs.find(({ what }) => what === "held")?.from ?? 0;
      if (record === null || !(held > 0) || held > 12.5 * GIGAYEAR) {
        continue;
      }
      const [eve, then] = [1 - 1e-12, 1 + 1e-12].map(
        (share) => skyAt(record, share * held, YEAR).day,
      );
      const moons = system.bodies.filter(({ parent }) => parent === body.id);
      if (moons.some((moon) => moon.physics.mass > 0.1 * body.physics.mass)) {
        heavy += 1;
        continue;
      }
      if (!close(eve, then, 0.1)) {
        const after = laidAs(besideStar(seed), held * (1 + 1e-3));
        const later = after.bodies.find(({ name }) => name === body.name);
        const lent = after.bodies
          .filter(({ parent, physics }) => parent === later?.id && physics.year < eve)
          .reduce((sum, { physics: { mass, orbit } }) => sum + mass * Math.sqrt(orbit), 0);
        const lack = (physics: Physics) =>
          (unitOf(physics) * turningOf(physics) * 2 * Math.PI * (1 / eve - 1 / then)) /
          breakOf(physics.mass, physics.radius);
        assert.ok(
          later === undefined ||
            lent * Math.sqrt(GRAVITY * later.physics.mass) > lack(later.physics),
          `seed ${seed}, ${body.name}, neither swallowed at its hold nor turned on by a moon that falls: ${eve / DAY} ${then / DAY}`,
        );
        continue;
      }
      joined += 1;
      early += held < 5e7 * YEAR ? 1 : 0;
    }
  }
  assert.ok(joined > 250 && heavy < 0.2 * joined, `${joined} ${heavy}`);
  assert.ok(early > 100, `${early} held before 50 million years`);
});

test("no record holds a planet after its star has swallowed it", () => {
  let swallowed = 0;
  for (let seed = 1; seed <= 20; seed++) {
    const young = laidAs(besideStar(seed), 5e7 * YEAR);
    const held = planetsOf(young.bodies).flatMap(({ name }) => {
      const from = recordFor(young, name)?.legs.find(({ what }) => what === "held")?.from;
      return from === undefined || from < GIGAYEAR || from > 12.5 * GIGAYEAR
        ? []
        : [{ name, from }];
    });
    if (held.length === 0) {
      continue;
    }
    const late = laidAs(besideStar(seed), 12.5 * GIGAYEAR);
    const falls = new Map(
      late.bodies.flatMap(({ swallowed }) =>
        swallowed.map(({ name, since }) => [name, 12.5 * GIGAYEAR - since] as const),
      ),
    );
    for (const { name, from } of held) {
      assert.ok(from < (falls.get(name) ?? Number.POSITIVE_INFINITY), `seed ${seed}, ${name}`);
    }
    swallowed += falls.size;
  }
  assert.ok(swallowed > 0);
});

const STEP_BESIDE = 1e-4;

test("a planet turns freely until the time that holds it to its star, and a step of its past ends there or a ten-thousandth of its time beside", () => {
  let events = 0;
  for (let seed = 1; seed <= 20; seed++) {
    const system = laidAs(besideStar(seed));
    for (const body of planetsOf(system.bodies)) {
      const record = recordFor(system, body.name);
      const past = body.physics.vent?.past ?? [];
      const held = record?.legs.findLast(({ what }) => what === "held")?.from ?? 0;
      if (record === null || past.length === 0 || held < 1e7 * YEAR || held > body.physics.age) {
        continue;
      }
      const label = `seed ${seed}, ${body.name}`;
      for (const { since, facing } of past) {
        const then: number = since * (1 + 1e-9);
        const faced: boolean = legAt(record, then).lock?.(then) === 1;
        if (!close(since, held, 1e-9)) {
          assert.equal(facing, since > held && faced, `${label} ${since} ${held}`);
        }
      }
      assert.ok(
        past.some(({ since }) => close(since, held, STEP_BESIDE)),
        label,
      );
      events += 1;
    }
  }
  assert.ok(events > 5, `${events} planets held later than they formed`);
});
