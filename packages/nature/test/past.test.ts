import assert from "node:assert/strict";
import { test } from "node:test";
import { warmthOf } from "../src/heat.ts";
import { GIGAYEAR, starborn } from "../src/physics.ts";
import { orbitThen } from "../src/system.ts";
import type { Impacts, Surface } from "../src/types.ts";
import { examplesOf, todosOn } from "./examples.ts";
import { PICKS } from "./picks.ts";
import { sketched } from "./systems.ts";

type Reads = [seed: number, ages: number[], what: string];

const READS: Reads[] = [
  [13, [3, 7], "a companion that sheds its envelope at 4.22 billion years"],
  [446, [6.5, 10], "a pair that passes gas from 4.863 to 4.877 billion years"],
  [496, [2.5, 5], "a pair that passes gas from 1.028 to 1.038 billion years"],
  [76, [3, 8], "a planet in 3:2 that leaves it at 3.36 billion years"],
  [137, [1.2, 5, 9], "a chain of moons a ring gathered around a brown dwarf"],
  [186, [3, 8], "a planet its star has slowed"],
];

const SLOWED_READS = [0.3, 2, 6];

const WATT = 1;
const ROUND = 1e-12;

const close = (one: number, other: number) =>
  Math.abs(one - other) <= 1e-4 * Math.max(Math.abs(one), Math.abs(other));
const near = (one: number, other: number) =>
  Math.abs(one - other) <= 1e-2 * Math.max(Math.abs(one), Math.abs(other));

const DRIFTING: string[] = [];

type Sketched = ReturnType<typeof sketched>;

const pastHeld = (
  named: string,
  body: Sketched["bodies"][number],
  later: Pick<Sketched, "bodies">[],
) => {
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

const firstSpeed = ({ speed, before }: Impacts) => before?.speed ?? speed;

const readsAlike = ([seed, ages, what]: Reads, star: number | null = null): number => {
  const [first, ...later] = ages.map((age) => sketched(seed, { star, age: age * GIGAYEAR }));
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
      assert.ok(close(firstSpeed(again), firstSpeed(struck)), `${label} speed`);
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

const READS_TODO: Record<number, [name: string, todo: string]> = {
  186: [
    "Eldoa",
    "the past of Eldoa of seed 186 changes with the read: its flow at 133 thousand years is 0.0067891 read at 3 billion years and 0.0068212 at 8, 4.7e-3 apart where 1e-4 is held: issue #344, heat.md",
  ],
};

test("the past a body keeps, with its bands of climate, is the same at whatever age its system is read", async (t) => {
  let struckBodies = 0;
  const seeds = READS.map(([seed]) => seed);
  for (const seed of Object.keys(READS_TODO).map(Number)) {
    assert.ok(seeds.includes(seed), `seed ${seed} has a todo and is no entry: verify.md`);
  }
  for (const reads of READS) {
    const [seed, ages, what] = reads;
    const owed = READS_TODO[seed];
    for (const age of owed === undefined ? [] : ages) {
      const { bodies } = sketched(seed, { star: null, age: age * GIGAYEAR });
      const body = bodies.find(({ name }) => name === owed[0]);
      const past = body?.physics.vent?.past ?? [];
      assert.ok(past.length > 1, `seed ${seed}, ${owed[0]} keeps a past read at ${age}`);
    }
    await t.test(`seed ${seed}, ${what}`, { todo: owed?.[1] }, () => {
      struckBodies += readsAlike(reads);
    });
  }
  for (const { seed, label } of examplesOf("slowedWithPast")) {
    await t.test(`${label}, a planet slowed to the month of its moon`, () => {
      struckBodies += readsAlike([seed, SLOWED_READS, "a planet slowed to the month of its moon"]);
    });
  }
  assert.ok(struckBodies > 40, `${struckBodies} bodies keep the impacts of their past`);
});

const SHED_READ = 3.5;
const ROUNDED_READS = [
  [3, 9, 12.5],
  [1, 5],
];

test("the past a body keeps is the same read around a companion that sheds early and moons that tides round", async (t) => {
  const { star } = PICKS.bigShedCompanion.plan;
  for (const { seed, moments, label } of examplesOf("bigShedCompanion")) {
    await t.test(label, () => {
      const [before] = moments.map((moment) => moment / GIGAYEAR);
      readsAlike([seed, [before, before + SHED_READ], "a companion that sheds its envelope"], star);
    });
  }
  for (const [at, { seed, label }] of examplesOf("bigRounded").entries()) {
    await t.test(label, () => {
      readsAlike([seed, ROUNDED_READS[at], "moons whose paths tides round"], star);
    });
  }
});

const WATER_LOST = {
  "seed 14, Zem":
    "Zem of seed 14, at 0.091 AU, holds 2.1431e22 kg of water read at 3 billion years and 6.8348e20 at 8, and its past changes with the read: its flow at 133 thousand years is 0.0094892 and 0.0095496, 6.4e-3 apart where 1e-4 is held: issue #344, heat.md",
};

test("the past of a body that loses water between two reads is the same at either", async (t) => {
  const losing = examplesOf("waterLost");
  const todoOf = todosOn(
    losing.map(({ label }) => label),
    WATER_LOST,
  );
  for (const { seed, label, body } of losing) {
    const later = sketched(seed, { star: null, age: 8 * GIGAYEAR });
    await t.test(label, { todo: todoOf(label) }, () => {
      assert.ok(pastHeld(label, body, [later]) > 0);
    });
  }
});

const REGATHERED_READS = [0.07, 0.1, 0.14, 0.2].map((age) => age * GIGAYEAR);

test("a moon a ring gathers is one body from its gathering on, and once lost is lost for good", async (t) => {
  for (const { seed, body: last, system, moments, label } of examplesOf("ringRegathered")) {
    await t.test(label, () => {
      const [from] = moments;
      const host = system.bodies[last.parent ?? 0].name;
      const gathered = new Map<string, number>();
      const lost = new Set<string>();
      for (const age of [from, ...REGATHERED_READS, last.physics.age, 4 * last.physics.age]) {
        const { bodies } = sketched(seed, { star: null, age });
        const at = bodies.find(({ name }) => name === host)?.id;
        const now = bodies.filter((body) => body.gathered !== null && body.parent === at);
        for (const { name, gathered: told } of now) {
          const born = age - (told?.since ?? 0);
          assert.ok(!lost.has(name), `${name} is back at ${age / GIGAYEAR}`);
          assert.ok(close(gathered.get(name) ?? born, born), `${name} gathered at ${born}`);
          gathered.set(name, gathered.get(name) ?? born);
        }
        for (const name of gathered.keys()) {
          if (!now.some((body) => body.name === name)) {
            lost.add(name);
          }
        }
      }
      assert.ok(gathered.size > 1 && lost.size > 0, `${gathered.size} moons, ${lost.size} lost`);
    });
  }
});

test("a moon a ring gathered has no past from before it was gathered", () => {
  for (const { seed, name, moments } of examplesOf("ringGathered")) {
    for (const age of moments) {
      const { bodies } = sketched(seed, { star: null, age });
      const body = bodies.find((each) => each.name === name);
      const past = body?.physics.vent?.past ?? [];
      const label = `${seed}, ${name} at ${age / GIGAYEAR}`;
      assert.ok(body !== undefined && body.gathered !== null && past.length > 1, label);
      const born = body.physics.age - body.gathered.since;
      assert.ok(past[0].since > (1 - 1e-4) * born, `${label}: before it was gathered`);
    }
  }
});

test("a moon torn from its planet keeps the impacts of its years there, whatever age it is read at", async (t) => {
  for (const { seed, body: moon, label } of examplesOf("freedMoon")) {
    await t.test(label, () => {
      const { age } = moon.physics;
      const since = moon.freed?.since ?? 0;
      const freed = age - since;
      const read = (then: number) => {
        const { bodies } = sketched(seed, { star: null, age: then });
        const body = bodies.find(({ name }) => name === moon.name);
        const impacts = body?.physics.impacts;
        assert.ok(body !== undefined && impacts !== undefined, `at ${then / GIGAYEAR}`);
        return { body, impacts };
      };
      const held = read(freed * (1 - 1e-4));
      assert.equal(held.body.freed, null);
      assert.equal(held.impacts.before, undefined);
      const later = [freed * (1 + 1e-4), freed + since / 2, age].map(read);
      for (const { body, impacts } of later) {
        assert.ok(body.freed !== null);
        const { before } = impacts;
        assert.ok(before !== undefined && close(before.until, freed), `${before?.until} ${freed}`);
        assert.equal(before.speed, held.impacts.speed);
        assert.ok(impacts.speed < before.speed, `${impacts.speed} ${before.speed}`);
      }
      const [{ impacts: first }] = later;
      assert.ok(near(first.craters, held.impacts.craters), `${first.craters}`);
      assert.ok(near(first.thrown, held.impacts.thrown), `${first.thrown}`);
      for (const [one, other] of later.slice(1).map((next, at) => [later[at], next])) {
        assert.ok(other.impacts.craters >= one.impacts.craters);
        assert.ok(other.impacts.thrown >= one.impacts.thrown);
      }
      pastHeld(
        label,
        held.body,
        later.map(({ body }) => ({ bodies: [body] })),
      );
    });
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

const PASTED = ["8 Rituth"];

const HEATED: [seed: number, what: string][] = [
  [35, "moons caught around giants, most kneaded over seas under their ice"],
  [18, "a caught moon kneaded over a sea"],
  [62, "caught moons around a giant"],
  [7, "a moon its planet kneads, with no past of its own"],
  [8, "a moon its planet kneads, with no past of its own"],
];

test("the heat and the stretch of every held moon at a time are the same whatever age its system is read at", async (t) => {
  type Read = ReturnType<typeof sketched>;
  type Era = NonNullable<ReturnType<typeof warmthOf>>["past"][number];
  const held: {
    label: string;
    body: Read["bodies"][number];
    eras: Era[];
    again: Read["bodies"][number];
    system: Read;
  }[] = [];
  let moons = 0;
  for (const [seed, what] of HEATED) {
    const own = sketched(seed, { star: null }).bodies[0].physics.age;
    for (const time of [own, 0.5 * GIGAYEAR]) {
      const read = (age: number) => sketched(seed, { star: null, age });
      const now = read(time);
      const later = [2 * time, 10 * GIGAYEAR].filter((age) => age > time).map(read);
      for (const body of now.bodies) {
        const { pulls } = body.physics;
        if (
          pulls === undefined ||
          body.parent === null ||
          PASTED.includes(`${seed} ${body.name}`)
        ) {
          continue;
        }
        const label = `${seed}, ${what}: ${body.name} read at ${time / GIGAYEAR}`;
        const eras = (warmthOf(body.physics, now.bodies[body.parent].physics)?.past ?? []).filter(
          (era) => era.time < time * (1 - 1e-9),
        );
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
          held.push({ label, body, eras, again, system });
        }
        moons += 1;
      }
    }
  }
  const steps = held.reduce((sum, { eras }) => sum + eras.length, 0);
  assert.ok(moons > 30, `${moons} moons`);
  assert.ok(steps > 1000, `${steps} steps`);
  assert.ok(
    held.some(({ label }) => label.startsWith("62, ") && label.includes(": Vinoon read at")),
    "Vinoon of seed 62 is a held moon read again",
  );
  await t.test(
    "held moons that keep no past of their own",
    {
      todo: "held moons that keep no past of their own are warmed at a time by the age their system is read at: of the caught moons of seed 62 read at 5.09 and 10 billion years, Vinoon by 6.4e10 and 1.6e10 W at 10 million years: issue #184, heat.md",
    },
    () => {
      for (const { label, body, eras, again, system } of held) {
        const { pulls = [] } = body.physics;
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
        const then = warmthOf(again.physics, system.bodies[again.parent ?? 0].physics)?.past ?? [];
        for (const era of eras) {
          const same = then.find((other) => other.time === era.time);
          assert.ok(same !== undefined, `${label}: ${era.time / GIGAYEAR} missing`);
          const spent = Math.max(same.tide, era.tide) < WATT;
          const heated = spent || close(same.tide, era.tide);
          const stretched =
            (spent && Math.max(same.stretch, era.stretch) < ROUND) ||
            close(same.stretch, era.stretch);
          const told = `heat ${same.tide} ${era.tide}, stretch ${same.stretch} ${era.stretch}`;
          assert.ok(heated && stretched, `${label}: ${told}`);
        }
      }
    },
  );
});

test("the tide of a held moon that keeps a past of its own is the same at a time whatever age its system is read at", async (t) => {
  const [now, later] = [0.5 * GIGAYEAR, 10 * GIGAYEAR].map((age) =>
    sketched(15, { star: null, age }),
  );
  const [zelil, again] = [now, later].map((system) =>
    system.bodies.find((body) => body.name === "Zelil"),
  );
  assert.ok(zelil?.parent != null && again?.parent != null);
  const hosts = [now.bodies[zelil.parent], later.bodies[again.parent]];
  assert.ok(
    hosts.every(({ name }) => name === "Vishar") && (zelil.physics.vent?.past.length ?? 0) > 1,
    "Zelil of seed 15 is a moon of Vishar that keeps a past of its own",
  );
  const past = warmthOf(zelil.physics, hosts[0].physics)?.past ?? [];
  const then = warmthOf(again.physics, hosts[1].physics)?.past ?? [];
  const eras = past.filter((era) => era.time < 0.5 * GIGAYEAR * (1 - 1e-9));
  assert.ok(eras.length > 0);
  await t.test(
    "seed 15, Zelil",
    {
      todo: "Zelil of seed 15, a moon of Vishar that keeps a past of its own, is kneaded by 2.9e12 W at 0.0178 billion years read at 0.5 and by 2.5e12 read at 10, 0.14 apart: issue #460, heat.md",
    },
    () => {
      for (const era of eras) {
        const same = then.find((other) => other.time === era.time);
        assert.ok(same !== undefined, `${era.time / GIGAYEAR} missing`);
        const spent = Math.max(same.tide, era.tide) < WATT;
        const stretched =
          (spent && Math.max(same.stretch, era.stretch) < ROUND) ||
          close(same.stretch, era.stretch);
        assert.ok(
          (spent || close(same.tide, era.tide)) && stretched,
          `${era.time / GIGAYEAR}: ${same.tide} ${era.tide}, ${same.stretch} ${era.stretch}`,
        );
      }
    },
  );
});

test("a body that keeps no past of its own is warmed at a time as it was then", async (t) => {
  const now = sketched(39, { star: null });
  const later = sketched(39, { star: null, age: 10 * GIGAYEAR });
  const time = now.bodies[0].physics.age;
  const [vimia, again] = [now, later].map((system) =>
    system.bodies.find((body) => body.name === "Vimia"),
  );
  assert.ok(vimia?.parent != null && again?.parent != null);
  const hosts = [now.bodies[vimia.parent], later.bodies[again.parent]];
  assert.ok(
    hosts.every(({ name }) => name === "Rilim") &&
      [vimia, again].every(
        ({ physics }) => physics.pulls !== undefined && !physics.vent?.past.length,
      ),
    "Vimia of seed 39 is a moon of Rilim kneaded with no past of its own",
  );
  const past = warmthOf(vimia.physics, hosts[0].physics)?.past ?? [];
  const then = warmthOf(again.physics, hosts[1].physics)?.past ?? [];
  const eras = past.filter((era) => era.time < time * (1 - 1e-9));
  assert.ok(eras.length > 0);
  await t.test(
    "seed 39, Vimia",
    {
      todo: "Vimia of seed 39, a moon of Rilim kneaded with no past of its own, is warmed by the age it is read at, by 2.2e-4 of it and its stretch by 1.0e-4 at 3.16 billion years between reads at 4.30 and 10: issue #184, heat.md",
    },
    () => {
      const apart = eras
        .filter((era) => {
          const same = then.find((other) => other.time === era.time);
          if (same === undefined) {
            return true;
          }
          const spent = Math.max(same.tide, era.tide) < WATT;
          const heated = spent || close(same.tide, era.tide);
          const stretched =
            (spent && Math.max(same.stretch, era.stretch) < ROUND) ||
            close(same.stretch, era.stretch);
          return !(heated && stretched);
        })
        .map((era) => era.time / GIGAYEAR);
      assert.deepEqual(apart, []);
    },
  );
});

const ALTERNATING: Record<number, string> = {
  2: "Hais of seed 17, held under 518 W/m2 at the edge of freezing over, turns between frozen over and open at 11 steps of its past at detail 2, each the step after the turn before, from 322 to 379 million years: issue #530, air-escape.md",
  4: "Hais of seed 17, held under 518 W/m2 at the edge of freezing over, turns between frozen over and open at 13 steps of its past at detail 4, each the step after the turn before, from 322 to 380 million years: issue #530, air-escape.md",
};

test("a held world at the edge of freezing over does not turn between frozen over and open at every step of its past", async (t) => {
  for (const [detail, todo] of Object.entries(ALTERNATING)) {
    const { bodies } = sketched(17, { star: null, detail: Number(detail) });
    const past = bodies.find(({ name }) => name === "Hais")?.physics.vent?.past ?? [];
    assert.ok(
      past.at(-1)?.facing === true &&
        past.some((state) => state.sea) &&
        past.some((state) => !state.sea && state.ice === 1),
      `seed 17, Hais at detail ${detail} is held, and both opens and freezes over in its past`,
    );
    await t.test(`seed 17, Hais at detail ${detail}`, { todo }, () => {
      const turning = past
        .filter(
          (state, at) =>
            at > 0 &&
            at + 1 < past.length &&
            state.sea !== past[at - 1].sea &&
            state.sea !== past[at + 1].sea,
        )
        .map((state) => state.since / GIGAYEAR);
      assert.deepEqual(turning, []);
    });
  }
});
