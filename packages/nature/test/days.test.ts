import assert from "node:assert/strict";
import { test } from "node:test";
import { warmthOf } from "../src/heat.ts";
import { sketchSystem } from "../src/index.ts";
import { quickestOf, wrapped } from "../src/interior.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  GIGAYEAR,
  HOUR,
  SUN_MASS,
  starborn,
  YEAR,
} from "../src/physics.ts";
import { legAt, skyAt } from "../src/record.ts";
import { recordFor } from "../src/system.ts";
import { examplesOf } from "./examples.ts";
import { sketched } from "./systems.ts";
import { besideStar, HELD_BY_MOONS, laidAs } from "./worlds.ts";

const close = (one: number, other: number, share: number) =>
  Math.abs(one - other) <= share * Math.max(Math.abs(one), Math.abs(other));

test("a body is shown with the day its record gives at its age, the day its climate reads", () => {
  const apart = { spun: 0, held: 0, paired: 0 };
  let moved = 0;
  const seeds = new Set([
    ...Array.from({ length: 40 }, (_, at) => at + 31),
    ...examplesOf("moonHeld").map(({ seed }) => seed),
  ]);
  const looked = [
    ...[...[1, 2, 3, 4].map(besideStar), ...HELD_BY_MOONS].map((world) => ({
      whose: world.label,
      at: (then?: number) => laidAs(world, then),
    })),
    ...[...seeds].map((seed) => ({
      whose: `seed ${seed}`,
      at: (then?: number) => sketched(seed, { star: null, ...(then && { age: then }) }),
    })),
  ];
  for (const { whose, at } of looked) {
    for (const years of [null, 5e7, 2e9, 9e9]) {
      const system = at(years === null ? undefined : years * YEAR);
      const { bodies } = system;
      for (const body of bodies) {
        const { name, parent, physics, shared } = body;
        const host = parent === null ? null : bodies[parent].physics;
        const record = recordFor(system, name);
        if (record === null || host === null || starborn(physics)) {
          continue;
        }
        const label = `${whose} at ${years}, ${name}`;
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
          const inside = bodies
            .filter((other) => other.parent === parent && other.physics.orbit <= physics.orbit)
            .reduce((sum, other) => sum + other.physics.mass, 0);
          const alone = lead === undefined ? Math.sqrt(1 + inside / host.mass) : 1;
          assert.ok(close(day, physics.day * alone, 1e-4), `${label}: ${day} ${physics.day}`);
          apart[lead === undefined ? "held" : "paired"] += 1;
        }
      }
    }
  }
  assert.ok(apart.spun > 350 && apart.held > 150 && apart.paired > 5, JSON.stringify(apart));
  assert.ok(moved > 40, `${moved} turn otherwise than at birth`);
});

test("a given planet that ends wrapped in gas turns no faster than its limit while it is a bare part of its mass, as when it is whole", () => {
  const [bare, whole] = [1, 3].map((age) =>
    sketchSystem(7, {
      star: null,
      age: age * GIGAYEAR,
      layout: {
        star: { mass: SUN_MASS },
        zones: [
          {
            planets: [0.06, 0.12, 0.25, 0.4].map((share, at) => ({
              orbit: 2 ** at * ASTRONOMICAL_UNIT,
              mass: 5 * EARTH_MASS,
              stretch: 0.02,
              moons: [],
              made: { gas: 3e-3, water: 0.33 },
              levels: [
                { time: 0.01 * GIGAYEAR, mass: share, gas: 0.04 },
                { time: 2 * GIGAYEAR, mass: 1, gas: 1 },
              ],
              done: 2 * GIGAYEAR,
              told: { free: HOUR, before: null },
            })),
          },
        ],
      },
    }).bodies.slice(1),
  );
  assert.ok(bare.length === 4 && !bare.some(({ physics }) => wrapped(physics)));
  assert.ok(whole.length === 4 && whole.every(({ physics }) => wrapped(physics)));
  for (const { name, physics } of [...bare, ...whole]) {
    const least = quickestOf(physics);
    assert.ok(physics.day > (1 - 2e-3) * least, `${name}: ${physics.day} s of ${least}`);
  }
});

test("a planet that eats on after its last blow turns as that blow left it, no faster than its lesser mass may, and its rock keeps the heat it had", () => {
  const [struck, ate] = [0.01, 0.6].map((age) => age * GIGAYEAR);
  const read = (age: number, free = 20 * HOUR) =>
    sketchSystem(7, {
      star: null,
      age,
      layout: {
        star: { mass: SUN_MASS },
        zones: [
          {
            planets: [
              {
                orbit: 1.5 * ASTRONOMICAL_UNIT,
                mass: EARTH_MASS,
                moons: [],
                made: { gas: 0, water: 1e-3 },
                levels: [
                  { time: struck, mass: 0.6, gas: 1, struck: 1e6 },
                  { time: ate, mass: 1, gas: 1, struck: 0 },
                ],
                done: struck,
                told: { free, before: 5 * HOUR },
              },
            ],
          },
        ],
      },
    }).bodies[1].physics;
  const [first, last] = [ate - 1e5 * YEAR, ate + 1e5 * YEAR].map((age) => read(age));
  assert.ok(first.mass < 0.61 * EARTH_MASS && last.mass > 0.99 * EARTH_MASS);
  for (const { day } of [first, last]) {
    assert.ok(Math.abs(day / (20 * HOUR) - 1) < 0.02, `${day / HOUR} h`);
  }
  const swift = read(ate - 1e5 * YEAR, HOUR);
  const least = quickestOf(swift);
  assert.ok(swift.day > (1 - 1e-3) * least, `${swift.day} s of ${least}`);
  const [before, after] = [first, last].map((physics) => warmthOf(physics, null)?.mantle ?? 0);
  assert.ok(before > 1640 && Math.abs(after - before) < 10, `${before} then ${after} K`);
});
