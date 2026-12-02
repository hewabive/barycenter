import assert from "node:assert/strict";
import { test } from "node:test";
import { COUNTED, type Line, type Reader, type Status } from "../solar/card.ts";
import { scored, sealedLine, sheetOf, type Told, valuesOf } from "../solar/score.ts";
import { remadeOf, SOLAR_NOW, solarSketch, solarSurvey } from "../src/remade.ts";
import { RUNS, type RunName } from "../src/solar.ts";

test("a run remade names every body it is given, the same each time", () => {
  const made = remadeOf(RUNS.R3, SOLAR_NOW, 1);
  assert.deepEqual(Object.keys(made), Object.keys(RUNS.R3.bodies));
  assert.deepEqual(remadeOf(RUNS.R3, SOLAR_NOW, 1), made);
  assert.ok(Math.abs(made.Moon.day / 86400 - 27.3) < 0.1);
  assert.equal(made.Pluto.day, made.Charon.day);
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
