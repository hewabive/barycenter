import assert from "node:assert/strict";
import { test } from "node:test";
import {
  GIGAYEAR,
  heatAt,
  lampsAt,
  type Sketch,
  solarSurvey,
  surveySystem,
} from "@barycenter/nature";
import { girdlesDossier } from "../src/beltfacts.ts";
import { dossierOf, LAMPS } from "../src/bodyfacts.ts";
import { type Dossier, type Fact, lacking } from "../src/facts.ts";
import { counted, share, span } from "../src/figures.ts";
import { shownOf } from "../src/looks.ts";
import { rosterOf } from "../src/roster.ts";

const sun = solarSurvey("R0", {});
const young = surveySystem(6, { star: null, age: 0.003 * GIGAYEAR, layout: "empirical" });
const told = (system: Sketch, name: string, run: "R0" | null): Dossier => {
  const body = system.bodies.find((other) => other.name === name);
  assert.ok(body);
  return dossierOf(system, body, run);
};
const factIn = ({ topics }: Dossier, topic: string, name: string): Fact => {
  const found = topics
    .find((other) => other.name === topic)
    ?.facts.find((other) => other.name === name);
  assert.ok(found, `${topic}: ${name}`);
  return found;
};
const linesOf = (system: Sketch, dossier: Dossier): string[] => {
  const body = system.bodies.find((other) => other.name === dossier.name) ?? system.bodies[0];
  const heat = heatAt(system, body.id, 0);
  const lamps = lampsAt(system, body.id, 0).slice(0, LAMPS);
  const seen = lamps.map((lamp) => lamp.seen);
  const now = { heat, lamps, shown: shownOf(body.physics, seen, heat) };
  return [
    ...dossier.tiles.map((tile) => tile.main),
    ...dossier.topics.flatMap(({ facts, short }) => [
      short,
      ...facts.flatMap((fact) => (typeof fact.told === "function" ? fact.told(now) : fact.told)),
    ]),
  ];
};

test("every body and belt tells whole lines, each topic once", () => {
  for (const [system, run] of [
    [sun, "R0"],
    [young, null],
  ] as const) {
    const belts = rosterOf(system.bodies).filter(({ girdles }) => girdles.length > 0);
    const all = [
      ...system.bodies.map((body) => dossierOf(system, body, run)),
      ...belts.map((listed) => girdlesDossier(system, listed)),
    ];
    for (const dossier of all) {
      const names = dossier.topics.map((topic) => topic.name);
      assert.equal(new Set(names).size, names.length, dossier.name);
      for (const line of linesOf(system, dossier)) {
        assert.doesNotMatch(line, /NaN|undefined|null|Infinity/, dossier.name);
      }
    }
  }
});

test("the parts of a body, its air and its land make a whole", () => {
  const earth = told(sun, "Earth", "R0");
  for (const [topic, name] of [
    ["Inside", "Made of"],
    ["Air", "Air made of"],
    ["Climate", "Climates of its land"],
  ]) {
    const sum = (factIn(earth, topic, name).parts ?? []).reduce((all, part) => all + part.share, 0);
    assert.ok(Math.abs(sum - 1) < 0.01, `${name} ${sum}`);
  }
});

test("a fact of the Solar System says where it comes from, one of a made system does not", () => {
  const earth = told(sun, "Earth", "R0");
  assert.equal(factIn(earth, "Orbit", "Distance").mark, "given");
  assert.equal(factIn(earth, "Orbit", "Day").mark, "made by tides");
  assert.equal(
    factIn(told(sun, "Jupiter", "R0"), "Orbit", "Day").mark,
    "from the day given at its birth",
  );
  const marks = young.bodies.flatMap((body) =>
    dossierOf(young, body, null).topics.flatMap(({ facts }) => facts.map((fact) => fact.mark)),
  );
  assert.deepEqual([...new Set(marks)], [undefined]);
});

test("a topic of which a body has nothing holds lacking facts alone", () => {
  const lackingIn = (name: string, topic: string) =>
    told(sun, name, "R0")
      .topics.find((other) => other.name === topic)
      ?.facts.every(lacking);
  assert.equal(lackingIn("Moon", "Air"), true);
  assert.equal(lackingIn("Jupiter", "Sea and ice"), true);
  assert.equal(lackingIn("Earth", "Air"), false);
  assert.equal(lackingIn("Sun", "Air"), undefined);
});

test("figures take one unit, a share in percent and the unit of a span that fits", () => {
  assert.equal(counted(1, "earth"), "1 earth");
  assert.equal(counted(1.004, "earth"), "1 earth");
  assert.equal(counted(0.5, "earth"), "0.5 earths");
  assert.equal(share(0.000448), "0.0448%");
  assert.equal(span(86400), "24 hours");
  assert.equal(span(0.033), "0.033 seconds");
});
