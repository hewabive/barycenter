import assert from "node:assert/strict";
import { test } from "node:test";
import { type Body, type Doom, GIGAYEAR, sketchSystem, YEAR } from "@barycenter/nature";
import { dossierOf } from "../src/bodyfacts.ts";
import { rosterOf, standInOf } from "../src/roster.ts";

const system = sketchSystem(6, { star: null, age: 0.003 * GIGAYEAR, layout: "empirical" });
const [star, first] = system.bodies;
const HOUR = first.physics.age;

const planetAt = (id: number, name: string, orbit: number, doomed?: Doom): Body => ({
  ...first,
  id,
  name,
  parent: 0,
  physics: { ...first.physics, orbit },
  ...(doomed === undefined ? {} : { doomed }),
});
const struckBy = (into: string): Doom => ({ kind: "joined", at: HOUR + 2e6 * YEAR, into });

const near = 0.5 * first.physics.orbit;
const early = [
  star,
  planetAt(1, "Stays", near),
  planetAt(2, "Farther", 4 * near),
  planetAt(3, "Between", 2 * near, struckBy("Stays")),
  planetAt(4, "Inner", 0.5 * near, struckBy("Between")),
  planetAt(5, "Thrown", 8 * near, { kind: "thrown", at: HOUR + 3e7 * YEAR, into: null }),
];

test("bodies a system will lose stand in the list among its planets, by their distance", () => {
  assert.deepEqual(
    rosterOf(early).flatMap(({ body, girdles }) => (girdles.length === 0 ? [body.name] : [])),
    [star.name, "Inner", "Stays", "Between", "Farther", "Thrown"],
  );
});

test("a later hour keeps in focus a body that still stands, else the one that took it, else its star", () => {
  const later = [star, planetAt(1, "Stays", near), planetAt(2, "Farther", 4 * near)];
  assert.deepEqual(
    early.map((body) => standInOf(body, early, later)?.name),
    [star.name, "Stays", "Farther", "Stays", "Stays", star.name],
  );
  assert.equal(standInOf(early[3], early, early), early[3]);
});

test("a body its system will lose tells how it ends and when, and one that stays tells no end", () => {
  const endOf = (doomed?: Doom) => {
    const { topics } = dossierOf(system, { ...first, ...(doomed && { doomed }) }, null);
    const told = topics.flatMap(({ facts }) => facts).find(({ name }) => name === "End")?.told;
    return Array.isArray(told) ? told.join(" ") : told;
  };
  const alone = (kind: Doom["kind"]) => endOf({ kind, at: HOUR + 3e7 * YEAR, into: null });
  assert.equal(endOf(), undefined);
  assert.equal(endOf(struckBy("Stays")), "strikes Stays and is gathered whole in 2 million years");
  assert.equal(alone("joined"), "strikes a neighbor and is gathered whole in 30 million years");
  assert.equal(alone("thrown"), "is thrown out of the system in 30 million years");
  assert.equal(alone("fallen"), "falls into its star in 30 million years");
  assert.equal(alone("drawn"), "is drawn down into its star by tides in 30 million years");
});
