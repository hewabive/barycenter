import assert from "node:assert/strict";
import { test } from "node:test";
import { GIGAYEAR, starborn } from "../src/physics.ts";
import { orbitThen, sketchSystem } from "../src/system.ts";
import type { Surface } from "../src/types.ts";

const READS: [seed: number, ages: number[], what: string][] = [
  [72, [2, 4.5], "a companion that sheds its envelope at 2.08 billion years"],
  [69, [1, 4], "a companion that sheds its envelope at 1.83 billion years"],
  [446, [6.5, 10], "a pair that passes gas from 6.050 to 6.066 billion years"],
  [2672, [2.5, 5], "a pair that passes gas from 1.946 to 1.952 billion years"],
  [10, [3, 9, 12.5], "moons whose paths tides round"],
  [106, [1, 5], "a moon whose path tides round"],
  [5759, [5, 7], "a chain of moons a ring gathered around a brown dwarf"],
];

const close = (one: number, other: number) =>
  Math.abs(one - other) <= 1e-4 * Math.max(Math.abs(one), Math.abs(other));
const near = (one: number, other: number) =>
  Math.abs(one - other) <= 1e-2 * Math.max(Math.abs(one), Math.abs(other));

test("the past a body keeps, with its bands of climate, is the same at whatever age its system is read", () => {
  let gathered = 0;
  let struckBodies = 0;
  for (const [seed, ages, what] of READS) {
    const [first, ...later] = ages.map((age) =>
      sketchSystem(seed, { settled: false, star: null, age: age * GIGAYEAR }),
    );
    let kept = 0;
    for (const body of first.bodies) {
      const struck = body.physics.impacts;
      for (const read of later) {
        const again = read.bodies.find((other) => other.name === body.name)?.physics.impacts;
        if (struck === undefined || again === undefined) {
          continue;
        }
        const label = `${seed}, ${what}: ${body.name}`;
        assert.equal(again.since, struck.since, `${label} since`);
        assert.ok(close(again.speed, struck.speed), `${label} speed`);
        for (const key of ["boiled", "scorched", "sterile"] as const) {
          const then = again[key];
          const now = struck[key];
          assert.ok(
            (then !== null && then > body.physics.age) || then === now,
            `${label} ${key} ${then} ${now}`,
          );
        }
        assert.ok(again.craters >= struck.craters && again.thrown >= struck.thrown, label);
        struckBodies += 1;
      }
      const past = (body.physics.vent?.past ?? []).filter(({ since }) => since < body.physics.age);
      if (body.gathered !== null && past.length > 0) {
        const born = body.physics.age - body.gathered.since;
        assert.ok(
          past[0].since > (1 - 1e-4) * born,
          `${seed}: ${body.name} before it was gathered`,
        );
        gathered += 1;
      }
      for (const read of later) {
        const again: Surface[] =
          read.bodies.find((other) => other.name === body.name)?.physics.vent?.past ?? [];
        if (again.length === 0) {
          continue;
        }
        for (const surface of past) {
          const label = `${seed}, ${what}: ${body.name} at ${surface.since / GIGAYEAR}`;
          const same = again.find(({ since }) => since === surface.since);
          assert.ok(same !== undefined, `${label} is missing`);
          assert.equal(same.sea, surface.sea, label);
          assert.equal(same.facing, surface.facing, label);
          assert.equal(same.cycling, surface.cycling, `${label} cycling`);
          const keys = [
            "heat",
            "air",
            "water",
            "held",
            "open",
            "wet",
            "flooded",
            "ice",
            "cold",
            "warm",
            "low",
            "high",
            "salt",
          ] as const;
          for (const key of keys) {
            assert.ok(close(same[key], surface[key]), `${label} ${key} ${same[key]}`);
          }
          const read = [
            "light",
            "hue",
            "weathered",
            "altered",
            "reducing",
            "freeing",
            "flow",
            "melt",
          ] as const;
          for (const key of read) {
            const one = surface[key];
            const other = same[key];
            assert.ok(one !== undefined && other !== undefined, `${label} ${key}`);
            assert.ok(one === other || close(one, other), `${label} ${key} ${other} ${one}`);
          }
          const gases = surface.gases ?? [];
          assert.equal(same.gases?.length, gases.length, `${label} gases`);
          gases.forEach((share, at) => {
            const other = same.gases?.[at] ?? Number.NaN;
            assert.ok(
              share === other || close(share, other),
              `${label} gas ${at} ${other} ${share}`,
            );
          });
          const lit = surface.ultraviolet;
          const seen = same.ultraviolet;
          assert.ok(lit !== undefined && seen !== undefined, `${label} ultraviolet`);
          for (const band of ["hard", "far", "c", "b", "a"] as const) {
            assert.ok(near(seen[band], lit[band]), `${label} ${band}`);
          }
          lit.flares.forEach((rate, at) => {
            assert.ok(near(seen.flares[at], rate), `${label} flares ${rate}`);
          });
          for (const key of ["thrown", "struck"] as const) {
            const one = surface[key];
            const other = same[key];
            assert.ok(one !== undefined && other !== undefined, `${label} ${key}`);
            assert.ok(one === other || close(one, other), `${label} ${key} ${other} ${one}`);
          }
          for (const spans of ["edges", "snow"] as const) {
            assert.equal(same[spans].length, surface[spans].length, `${label} ${spans}`);
            same[spans].forEach((edge, at) => {
              assert.ok(close(edge, surface[spans][at]), `${label} ${spans} ${edge}`);
            });
          }
          kept += 1;
        }
      }
    }
    assert.ok(kept > 40, `${seed} kept ${kept}`);
  }
  assert.ok(gathered > 0, `${gathered} moons gathered from a ring keep a past`);
  assert.ok(struckBodies > 40, `${struckBodies} bodies keep the impacts of their past`);
});

const MOONS: [seed: number, what: string][] = [
  [10, "moons whose paths tides round, met young"],
  [126, "a moon a ring gathers beside moons born with their planet"],
  [540, "a moon a ring gathers beside moons born with their planet"],
  [880, "a moon a ring gathers beside moons born with their planet"],
  [980, "a moon a ring gathers beside moons born with their planet"],
  [5759, "a chain of moons a ring gathered around a brown dwarf"],
];

test("every moon stands where it stood at a time, whatever age its system is read at", () => {
  let moons = 0;
  for (const [seed, what] of MOONS) {
    const own = sketchSystem(seed, { settled: false, star: null }).bodies[0].physics.age;
    for (const time of [own, 0.5 * GIGAYEAR]) {
      const read = (age: number) => sketchSystem(seed, { settled: false, star: null, age });
      const now = read(time);
      const later = [2 * time, 10 * GIGAYEAR].filter((age) => age > time).map(read);
      for (const body of now.bodies) {
        const host = body.parent === null ? null : now.bodies[body.parent];
        if (host === null || starborn(host.physics)) {
          continue;
        }
        for (const system of [now, ...later]) {
          const then = orbitThen(system, body.name, time);
          const label = `${seed}, ${what}: ${body.name} at ${time / GIGAYEAR}`;
          assert.ok(then !== null && close(then, body.physics.orbit), `${label}: ${then}`);
        }
        moons += 1;
      }
    }
  }
  assert.ok(moons > 60, `${moons} moons`);
});
