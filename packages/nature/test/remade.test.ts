import assert from "node:assert/strict";
import { test } from "node:test";
import { COUNTED, type Line, type Reader, type Status } from "../solar/card.ts";
import { checkedOf, scored, sealedLine, sheetOf, type Told, valuesOf } from "../solar/score.ts";
import { audits } from "../src/books.ts";
import { warmthOf } from "../src/heat.ts";
import { HOUR, YEAR } from "../src/physics.ts";
import {
  LIFE_AGO,
  livingEarthOf,
  MEGAYEAR,
  OXYGENIC_AGO,
  pairedAt,
  remadeBody,
  remadeOf,
  SOLAR_NOW,
  solarSketch,
  solarSurvey,
} from "../src/remade.ts";
import { RUNS, type RunName } from "../src/solar.ts";

test("a run remade names every body it is given, the same each time", () => {
  const made = remadeOf(RUNS.R3, SOLAR_NOW, 1);
  assert.deepEqual(Object.keys(made), Object.keys(RUNS.R3.bodies));
  assert.deepEqual(remadeOf(RUNS.R3, SOLAR_NOW, 1), made);
  const { month } = pairedAt(RUNS.R3, "Moon", SOLAR_NOW);
  assert.ok(Math.abs(made.Moon.day / month - 1) < 1e-4);
  assert.equal(made.Pluto.day, made.Charon.day);
});

test("the Moon of R0 moves outward as the day of the Earth lengthens, the same each time", () => {
  const born = RUNS.R0.bodies.Earth.born * MEGAYEAR;
  const times = Array.from({ length: 40 }, (_, at) => born + (SOLAR_NOW - born) * (at / 39) ** 2);
  const pairs = times.map((time) => pairedAt(RUNS.R0, "Moon", time));
  const [first] = pairs;
  assert.ok(Math.abs(first.day / (5.2 * HOUR) - 1) < 1e-6);
  for (let at = 1; at < pairs.length; at++) {
    assert.ok(pairs[at].orbit > pairs[at - 1].orbit, `the Moon moves outward, step ${at}`);
    assert.ok(pairs[at].day > pairs[at - 1].day, `the day lengthens, step ${at}`);
  }
  const fresh = structuredClone(RUNS.R0);
  assert.deepEqual(
    times.map((time) => pairedAt(fresh, "Moon", time)),
    pairs,
  );
  const earth = remadeBody(RUNS.R0, "Earth", SOLAR_NOW, 1);
  assert.ok(Math.abs(earth.day / pairs[pairs.length - 1].day - 1) < 1e-4);
});

test("Mercury of R0 slows from its first day until the Sun holds it in the lock it draws, the same each time, and the runs draw apart", () => {
  const given = RUNS.R0.bodies.Mercury;
  const born = given.born * MEGAYEAR;
  const first = typeof given.day === "object" ? given.day.first * HOUR : Number.NaN;
  const times = Array.from({ length: 12 }, (_, at) => born + (SOLAR_NOW - born) * (at / 11) ** 2);
  const made = times.map((time) => remadeBody(RUNS.R0, "Mercury", time, 1));
  assert.ok(Math.abs(made[0].day / first - 1) < 1e-6);
  for (let at = 1; at < made.length; at++) {
    assert.ok(made[at].day >= made[at - 1].day, `the day lengthens, step ${at}`);
  }
  const held = made.filter((body) => body.lock !== undefined);
  assert.ok(held.length > 0 && held.length < made.length, "free at first, held at the end");
  const now = made[made.length - 1];
  const lock = now.lock ?? Number.NaN;
  assert.ok(lock >= 1.5 && Number.isInteger(2 * lock), "held in a resonance above one face");
  assert.ok(Math.abs((now.day * lock) / now.year - 1) < 1e-4);
  const fresh = structuredClone(RUNS.R0);
  assert.deepEqual(
    times.map((time) => remadeBody(fresh, "Mercury", time, 1)),
    made,
  );
  const locks = COUNTED.map((run) => remadeBody(RUNS[run], "Mercury", SOLAR_NOW, 1).lock);
  assert.ok(new Set(locks).size > 1, "the runs draw different locks");
});

test("the moons of Jupiter of R0 are caught at 2:1 twice by its tide, the same each time, and Io is kneaded more than the Moon", () => {
  const chain = ["Io", "Europa", "Ganymede"] as const;
  const pairs = chain.map((moon) => pairedAt(RUNS.R0, moon, SOLAR_NOW));
  for (const at of [1, 2]) {
    const ratio = pairs[at].month / pairs[at - 1].month;
    assert.ok(ratio > 2 && ratio < 2.05, `${chain[at - 1]} and ${chain[at]} near 2:1`);
    assert.ok(
      pairs[at - 1].caught.some(
        (held) => held.with === chain[at] && held.fast === 2 && held.slow === 1 && !held.slant,
      ),
      `${chain[at - 1]} holds ${chain[at]}`,
    );
  }
  const fresh = structuredClone(RUNS.R0);
  assert.deepEqual(
    chain.map((moon) => pairedAt(fresh, moon, SOLAR_NOW)),
    pairs,
  );
  const io = warmthOf(
    remadeBody(RUNS.R0, "Io", SOLAR_NOW, 1),
    remadeBody(RUNS.R0, "Jupiter", SOLAR_NOW, 1),
  );
  const moon = warmthOf(
    remadeBody(RUNS.R0, "Moon", SOLAR_NOW, 1),
    remadeBody(RUNS.R0, "Earth", SOLAR_NOW, 1),
  );
  assert.ok(io !== null && moon !== null, "both are solid");
  assert.ok(io.tide > 0 && io.flow > moon.flow, "Io is kneaded and gives off more than the Moon");
});

test("the Solar System in the generator names its planets and moons with their parents", () => {
  const sketch = solarSketch("R0", {});
  const parentOf = (name: string) => {
    const body = sketch.bodies.find((each) => each.name === name);
    return body?.parent === null || body === undefined ? null : sketch.bodies[body.parent].name;
  };
  const planets = ["Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"];
  for (const planet of [...planets, "Pluto"]) {
    assert.equal(parentOf(planet), "Sun");
  }
  const moons = { Moon: "Earth", Io: "Jupiter", Europa: "Jupiter", Ganymede: "Jupiter" };
  const outer = { Callisto: "Jupiter", Titan: "Saturn", Enceladus: "Saturn", Triton: "Neptune" };
  for (const [moon, planet] of Object.entries({ ...moons, ...outer, Charon: "Pluto" })) {
    assert.equal(parentOf(moon), planet);
  }
  assert.equal(sketch.bodies.length, 19);
  assert.ok(sketch.bodies.every((body, at) => body.id === at));
  assert.deepEqual(solarSketch("R0", {}), sketch);
  const survey = solarSurvey("R0", {});
  const earth = survey.bodies.find((body) => body.name === "Earth");
  assert.ok(earth !== undefined && Math.abs(earth.orbit * survey.unit - 1.496e11) < 1e9);
});

const NOWHERE: Reader = () => {
  throw new Error("Nothing is read here.");
};

function lineOf(id: string, status: Status, value: (read: Reader) => number): Line {
  const part = { body: "Earth", measure: "ground", unit: "K", least: 0, most: 1, of: value };
  return { id, observable: id, status, runs: COUNTED, source: "a test", parts: [part] };
}

function toldOf(inside: Record<string, number>, tuned: Record<string, number>): Told {
  const runs: RunName[] = [...COUNTED, "tuned"];
  return Object.fromEntries(
    runs.map((run, at) => {
      const by = run === "tuned" ? tuned : inside;
      return [
        run,
        Object.fromEntries(Object.entries(by).map(([id, many]) => [id, [at < many ? 0.5 : 2]])),
      ];
    }),
  );
}

test("a row is held in six runs or more, fragile in two to five, failed below", () => {
  const card = ["held", "fragile", "low", "fails", "set"].map((id) =>
    lineOf(id, id === "set" ? "CS" : "C", () => 0),
  );
  const told = toldOf({ held: 6, fragile: 5, low: 2, fails: 1, set: 0 }, { held: 0, fragile: 9 });
  const scores = scored(card, told, false);
  assert.deepEqual(
    scores.map(({ verdict, passes }) => [verdict, passes]),
    [
      ["held", 6],
      ["fragile", 5],
      ["fragile", 2],
      ["fails", 1],
      ["set", 0],
    ],
  );
  assert.deepEqual(
    scores.map(({ tuned }) => tuned),
    [false, true, null, null, null],
  );
});

test("a row any run may reach is held by one run and fails with none", () => {
  const card = ["one", "none"].map((id): Line => ({ ...lineOf(id, "C", () => 0), anyRun: true }));
  const scores = scored(card, toldOf({ one: 1, none: 0 }, { one: 0, none: 9 }), false);
  assert.deepEqual(
    scores.map(({ verdict, passes, tuned }) => [verdict, passes, tuned]),
    [
      ["held", 1, false],
      ["fails", 0, true],
    ],
  );
});

test("a joint row passes in a run only where all its parts pass", () => {
  const parts = [0.5, 2].map((value) => ({
    body: "Earth",
    measure: "air",
    unit: "bar",
    most: 1,
    of: () => value,
  }));
  const joint: Line = {
    id: "X",
    observable: "X",
    status: "C",
    runs: COUNTED,
    source: "a test",
    parts,
  };
  const told: Told = Object.fromEntries(
    COUNTED.map((run, at) => [run, { X: at < 3 ? [0.5, 0.5] : [0.5, 2] }]),
  );
  const [score] = scored([joint], told, false);
  assert.equal(score.passes, 3);
  assert.equal(score.verdict, "fragile");
});

test("held-out rows are measured only when sealed, and the sealed line says no value", () => {
  const never = () => {
    throw new Error("A held-out row was measured in the open.");
  };
  const card = [lineOf("open", "C", () => 0.25), lineOf("hidden", "H", never)];
  assert.deepEqual(valuesOf(card, NOWHERE, false), { open: [0.25] });
  const hidden = [lineOf("open", "C", never), lineOf("hidden", "H", () => 0.375)];
  const values = valuesOf(hidden, NOWHERE, true);
  assert.deepEqual(values, { hidden: [0.375] });
  const told: Told = Object.fromEntries(COUNTED.map((run) => [run, values]));
  const scores = scored(hidden, told, true);
  assert.deepEqual(
    scores.map(({ line }) => line.id),
    ["hidden"],
  );
  const sheet = sheetOf("head", scores);
  assert.ok(sheet.includes("| hidden |") && !sheet.includes("| open |"));
  const line = sealedLine("sealed/solar.md", scores);
  assert.equal(line, "sealed/solar.md: 1 held-out row");
  assert.ok(!line.includes("0.375"));
});

test("the check of the sheet fails when one value of a row moved, and names that row alone", () => {
  const card = ["E1", "E2", "E3"].map((id) => lineOf(id, "C", () => 0));
  const told = toldOf({ E1: 8, E2: 5, E3: 1 }, { E1: 0, E2: 9, E3: 9 });
  const sheet = sheetOf("head", scored(card, told, false));
  assert.deepEqual(checkedOf("solar.md", sheet, sheet), {
    current: true,
    told: ["solar.md holds the rows the present card and runs make."],
  });
  const lines = sheet.split("\n");
  const at = lines.findIndex((line) => line.startsWith("| E2 | Earth |"));
  const tampered = lines[at].replace("| 0.5 |", "| 0.6 |");
  assert.notEqual(tampered, lines[at]);
  const has = lines.map((line, index) => (index === at ? tampered : line)).join("\n");
  assert.deepEqual(checkedOf("solar.md", has, sheet), {
    current: false,
    told: [
      "solar.md is not what the present card and runs make; moved: E2.",
      `  has:  ${tampered}`,
      `  want: ${lines[at]}`,
    ],
  });
  const headMoved = checkedOf("solar.md", sheet.replace("head", "old head"), sheet);
  assert.equal(headMoved.current, false);
  assert.equal(
    headMoved.told[0],
    "solar.md is not what the present card and runs make; moved: head.",
  );
  assert.equal(checkedOf("solar.md", null, sheet).current, false);
});

test("the living Earth of R0 lives from 3.8 and makes oxygen from 3.0 billion years ago, beside a lifeless Earth unchanged", () => {
  const run = structuredClone(RUNS.R0);
  const lifeless = remadeBody(run, "Earth", SOLAR_NOW, 1);
  const living = livingEarthOf(run, SOLAR_NOW, 1);
  const { biota } = living;
  assert.ok(biota !== undefined);
  const near = (time: number | null, ago: number) =>
    time !== null && Math.abs(time - (SOLAR_NOW - ago * MEGAYEAR)) < 1e-4 * SOLAR_NOW;
  assert.ok(near(biota.since, LIFE_AGO), `${biota.since}`);
  assert.ok(near(biota.oxygenic, OXYGENIC_AGO), `${biota.oxygenic}`);
  assert.deepEqual([biota.origins, biota.ended], [1, null]);
  assert.notEqual(living.gases.join(), lifeless.gases.join());
  assert.deepEqual(remadeBody(run, "Earth", SOLAR_NOW, 1), lifeless);
  assert.deepEqual(remadeBody(structuredClone(RUNS.R0), "Earth", SOLAR_NOW, 1), lifeless);
  assert.deepEqual(livingEarthOf(structuredClone(RUNS.R0), SOLAR_NOW, 1), living);
});

test("the living Earth of R0 weathers carbonate now within a factor of two of the 12·10^12 mol a year of rock carbon in Kasting's 24 of bicarbonate, at detail 8", {
  todo: "it weathers 4.7·10^12 mol a year now, its carbonate store 0.44 of the 5.0·10^21 mol of COPSE and its land under the Earth's 0.29, its organic store holding 0.013 of its carbon over the mantle: issue #387, evidence/life.md",
}, () => {
  let dissolving = 0;
  const audit: (typeof audits)[number] = (_, breath) => {
    dissolving = breath?.dissolving ?? dissolving;
  };
  audits.push(audit);
  try {
    livingEarthOf(structuredClone(RUNS.R0), SOLAR_NOW, 8);
  } finally {
    audits.splice(audits.indexOf(audit), 1);
  }
  const now = (dissolving * YEAR) / 1e12;
  assert.ok(now > 12 / 2 && now < 12 * 2, `${now} Tmol a year`);
});
