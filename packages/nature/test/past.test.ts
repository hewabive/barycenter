import assert from "node:assert/strict";
import { test } from "node:test";
import { warmthOf } from "../src/heat.ts";
import { GIGAYEAR, SUN_MASS, starborn } from "../src/physics.ts";
import { orbitThen } from "../src/system.ts";
import type { Surface } from "../src/types.ts";
import { examplesOf } from "./examples.ts";
import { sketched } from "./systems.ts";

type Reads = [seed: number, ages: number[], what: string];

const READS: Reads[] = [
  [13, [3, 7], "a companion that sheds its envelope at 4.22 billion years"],
  [446, [6.5, 10], "a pair that passes gas from 4.863 to 4.877 billion years"],
  [496, [2.5, 5], "a pair that passes gas from 1.028 to 1.038 billion years"],
  [76, [3, 8], "a planet in 3:2 that leaves it at 3.36 billion years"],
  [137, [1.2, 5, 9], "a chain of moons a ring gathered around a brown dwarf"],
  [37, [0.3, 2, 6], "a planet slowed to the month of a heavy moon"],
  [186, [3, 8], "a planet its star has slowed"],
];

const WATT = 1;
const ROUND = 1e-12;

const close = (one: number, other: number) =>
  Math.abs(one - other) <= 1e-4 * Math.max(Math.abs(one), Math.abs(other));
const near = (one: number, other: number) =>
  Math.abs(one - other) <= 1e-2 * Math.max(Math.abs(one), Math.abs(other));

const DRIFTING: string[] = [];

type Sketched = ReturnType<typeof sketched>;

const pastHeld = (named: string, body: Sketched["bodies"][number], later: Sketched[]) => {
  let held = 0;
  const past = (body.physics.vent?.past ?? []).filter(({ since }) => since < body.physics.age);
  for (const read of later) {
    const again: Surface[] =
      read.bodies.find((other) => other.name === body.name)?.physics.vent?.past ?? [];
    if (again.length === 0) {
      continue;
    }
    for (const surface of past) {
      const label = `${named} at ${surface.since / GIGAYEAR}`;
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
        assert.ok(share === other || close(share, other), `${label} gas ${at} ${other} ${share}`);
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
      assert.equal(same.stores.length, surface.stores.length, `${label} stores`);
      surface.stores.forEach((store, at) => {
        const other = same.stores[at];
        assert.ok(other.gas === store.gas && other.phase === store.phase, `${label} stores`);
        assert.ok(close(other.column, store.column), `${label} ${store.gas} ${store.column}`);
        assert.ok(close(other.cover, store.cover), `${label} ${store.gas} ${store.cover}`);
      });
      held += 1;
    }
  }
  return held;
};

const readsAlike = ([seed, ages, what]: Reads): number => {
  const [first, ...later] = ages.map((age) => sketched(seed, { star: null, age: age * GIGAYEAR }));
  let struckBodies = 0;
  let kept = 0;
  for (const body of first.bodies) {
    const struck = body.physics.impacts;
    for (const read of later) {
      const again = read.bodies.find((other) => other.name === body.name)?.physics.impacts;
      if (struck === undefined || again === undefined) {
        continue;
      }
      const label = `${seed}, ${what}: ${body.name}`;
      assert.ok(
        again.since === struck.since ||
          (struck.since === Number.POSITIVE_INFINITY && again.since > body.physics.age),
        `${label} since ${again.since} ${struck.since}`,
      );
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
    if (!DRIFTING.includes(`${seed} ${body.name}`)) {
      kept += pastHeld(`${seed}, ${what}: ${body.name}`, body, later);
    }
  }
  assert.ok(kept > 40, `${seed} kept ${kept}`);
  return struckBodies;
};

test("the past a body keeps, with its bands of climate, is the same at whatever age its system is read", () => {
  let struckBodies = 0;
  for (const reads of READS) {
    struckBodies += readsAlike(reads);
  }
  assert.ok(struckBodies > 40, `${struckBodies} bodies keep the impacts of their past`);
});

test("the past a body keeps is the same read around a companion that sheds early and moons that tides round", {
  todo: "seed 380, whose companion sheds its envelope at 1.15 billion years, read at 1 and 4.5 billion years, seed 25, whose moons' paths tides round, read at 3, 9 and 12.5, and seed 106, whose moon's path tides round, read at 1 and 5, each kept more than 40 steps of the pasts of their bodies alike; at this tree their stars of 2.27 and 2.07 Suns and of 2.01 Suns and their pair of 2.61 and 0.73 Suns are laid by the module and they keep none, and no pick finds a system by the moment a star sheds its envelope or a tide rounds a path: issue #437, verify.md",
}, () => {
  readsAlike([380, [1, 4.5], "a companion that sheds its envelope at 1.15 billion years"]);
  readsAlike([25, [3, 9, 12.5], "moons whose paths tides round"]);
  readsAlike([106, [1, 5], "a moon whose path tides round"]);
});

test("the past of a body that loses water between two reads is the same at either", {
  todo: "Rives of seed 72, at 0.348 AU, holds 1.5334e22 kg of water read at 3 billion years and 1.9109e21 at 8, and its past changes with the read: its flow at 133 thousand years is 0.0030746 and 0.0030855, 3.5e-3 apart where 1e-4 is held: issue #344, heat.md, Known wrong",
}, () => {
  const [first, later] = [3, 8].map((age) => sketched(72, { star: null, age: age * GIGAYEAR }));
  const rives = first.bodies.find((body) => body.name === "Rives");
  assert.ok(rives !== undefined);
  assert.ok(pastHeld("72, Rives", rives, [later]) > 0);
});

const GATHERED_AGES = [4.5, 5];

test("a moon a ring gathered has no past from before it was gathered", () => {
  for (const { seed, name } of examplesOf("ringGathered")) {
    for (const age of GATHERED_AGES) {
      const { bodies } = sketched(seed, { star: SUN_MASS, age: age * GIGAYEAR });
      const body = bodies.find((each) => each.name === name);
      const past = body?.physics.vent?.past ?? [];
      const label = `${seed}, ${name} at ${age}`;
      assert.ok(body !== undefined && body.gathered !== null && past.length > 1, label);
      const born = body.physics.age - body.gathered.since;
      assert.ok(past[0].since > (1 - 1e-4) * born, `${label}: before it was gathered`);
    }
  }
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
    const own = sketched(seed, { star: null }).bodies[0].physics.age;
    for (const time of [own, 0.5 * GIGAYEAR]) {
      const read = (age: number) => sketched(seed, { star: null, age });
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

const UNSTEPPED = ["7 Olves"];

const HEATED: [seed: number, what: string][] = [
  [35, "moons caught around giants, most kneaded over seas under their ice"],
  [18, "a caught moon kneaded over a sea"],
  [62, "caught moons around a giant"],
  [7, "a moon its planet kneads, with no past of its own"],
  [8, "a moon its planet kneads, with no past of its own"],
];

test("the heat and the stretch of every held moon at a time are the same whatever age its system is read at", {
  todo: "held moons that keep no past of their own are warmed at a time by the age their system is read at: Han of seed 7, a moon of Surax, by 1.7e-4 to 5.0e-4 of it at 0.56 to 2.37 billion years when read at 2.57 and 10, and Olves of seed 7, read in the next test: issue #184, heat.md, Known wrong",
}, () => {
  let moons = 0;
  let steps = 0;
  for (const [seed, what] of HEATED) {
    const own = sketched(seed, { star: null }).bodies[0].physics.age;
    for (const time of [own, 0.5 * GIGAYEAR]) {
      const read = (age: number) => sketched(seed, { star: null, age });
      const now = read(time);
      const later = [2 * time, 10 * GIGAYEAR].filter((age) => age > time).map(read);
      for (const body of now.bodies) {
        const { pulls } = body.physics;
        if (pulls === undefined || body.parent === null) {
          continue;
        }
        const label = `${seed}, ${what}: ${body.name} read at ${time / GIGAYEAR}`;
        const past = warmthOf(body.physics, now.bodies[body.parent].physics)?.past ?? [];
        for (const system of later) {
          const again = system.bodies.find((other) => other.name === body.name);
          if (
            again === undefined ||
            again.parent === null ||
            again.physics.mass !== body.physics.mass ||
            again.physics.ice !== body.physics.ice
          ) {
            continue;
          }
          const kept = again.physics.pulls ?? [];
          assert.deepEqual(
            kept.slice(0, pulls.length).map(({ ground, ...pull }) => pull),
            pulls.map(({ ground, ...pull }) => pull),
            `${label}: its tidal past`,
          );
          pulls.forEach((pull, at) => {
            const ground = kept[at]?.ground;
            assert.ok(
              pull.ground === ground || (pull.ground !== undefined && ground !== undefined),
              `${label}: ground`,
            );
          });
          const then = warmthOf(again.physics, system.bodies[again.parent].physics)?.past ?? [];
          for (const era of past.filter((era) => era.time < time * (1 - 1e-9))) {
            const same = then.find((other) => other.time === era.time);
            assert.ok(same !== undefined, `${label}: ${era.time / GIGAYEAR} missing`);
            const spent = Math.max(same.tide, era.tide) < WATT;
            const heated = spent || close(same.tide, era.tide);
            const stretched =
              (spent && Math.max(same.stretch, era.stretch) < ROUND) ||
              close(same.stretch, era.stretch);
            const told = `heat ${same.tide} ${era.tide}, stretch ${same.stretch} ${era.stretch}`;
            const known = UNSTEPPED.includes(`${seed} ${body.name}`);
            assert.ok(known || (heated && stretched), `${label}: ${told}`);
            steps += 1;
          }
        }
        moons += 1;
      }
    }
  }
  assert.ok(moons > 30, `${moons} moons`);
  assert.ok(steps > 1000, `${steps} steps`);
});

test("a body that keeps no past of its own is warmed at a time as it was then", {
  todo: "Olves of seed 7, a moon of Rimion kneaded with no past of its own, is warmed by the age it is read at, by 1.1e-3 of it and its stretch by 5.5e-4 at 2.37 billion years between reads at 2.57 and 10: issue #184, heat.md, Known wrong",
}, () => {
  const now = sketched(7, { star: null });
  const later = sketched(7, { star: null, age: 10 * GIGAYEAR });
  const time = now.bodies[0].physics.age;
  const [olves, again] = [now, later].map((system) =>
    system.bodies.find((body) => body.name === "Olves"),
  );
  assert.ok(olves?.parent != null && again?.parent != null);
  const past = warmthOf(olves.physics, now.bodies[olves.parent].physics)?.past ?? [];
  const then = warmthOf(again.physics, later.bodies[again.parent].physics)?.past ?? [];
  const apart = past
    .filter((era) => era.time < time * (1 - 1e-9))
    .filter((era) => {
      const same = then.find((other) => other.time === era.time);
      if (same === undefined) {
        return true;
      }
      const spent = Math.max(same.tide, era.tide) < WATT;
      const heated = spent || close(same.tide, era.tide);
      const stretched =
        (spent && Math.max(same.stretch, era.stretch) < ROUND) || close(same.stretch, era.stretch);
      return !(heated && stretched);
    })
    .map((era) => era.time / GIGAYEAR);
  assert.deepEqual(apart, []);
});
