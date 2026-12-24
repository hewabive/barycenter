import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ASTRONOMICAL_UNIT,
  type Body,
  type Disk,
  GIGAYEAR,
  SUN_GLOW,
  surveySystem,
} from "@barycenter/nature";
import { crossing, girdleHeat, girdleKind, girdleName, sweptOf } from "../src/girdles.ts";
import { heirsOf, rosterOf, unfolded } from "../src/roster.ts";

const { bodies } = surveySystem(6, { star: null, age: 0.003 * GIGAYEAR, layout: "empirical" });
const [star, ...others] = bodies;
const planets = others.filter((body) => body.parent === star.id);
const belt = (from: number, to: number, given: Partial<Disk> = {}): Disk => ({
  ...star.physics.disks[0],
  inner: from,
  outer: to,
  ice: 0,
  gas: 0,
  lasts: 0,
  ...given,
});
const strewn = (disks: Disk[]): Body[] => [
  { ...star, physics: { ...star.physics, disks } },
  ...others.map((body) => ({
    ...body,
    physics: { ...body.physics, disks: [belt(1, 2, { lasts: 1 })] },
  })),
];

test("belts stand in the list by where they begin, those with no planet between them as one", () => {
  const [near, next] = planets.map((body) => body.physics.orbit);
  const inside = [belt(0.5 * near, 0.6 * near), belt(0.2 * near, 0.3 * near)];
  const between = belt(near + 0.4 * (next - near), 2 * next);
  const beyond = belt(1e4 * next, 2e4 * next);
  const rows = rosterOf(strewn([beyond, between, ...inside]));
  assert.deepEqual(
    rows.filter(({ girdles }) => girdles.length === 0).map(({ body }) => body.name),
    bodies.map((body) => body.name),
  );
  assert.deepEqual(rows[1].girdles, [inside[1], inside[0]]);
  assert.equal(rows[2].body.name, planets[0].name);
  const at = rows.findIndex(({ girdles }) => girdles[0] === between);
  assert.equal(rows[at + 1].body.name, planets[1].name);
  assert.deepEqual(rows.at(-1)?.girdles, [beyond]);
});

test("a folded body hides what circles it, and never a star", () => {
  const made = (id: number, name: string, parent: number | null, glows = false): Body => ({
    ...(glows || parent === null ? star : others[0]),
    id,
    name,
    parent,
    physics: {
      ...(glows || parent === null ? star : others[0]).physics,
      orbit: id * ASTRONOMICAL_UNIT,
      disks: id === 0 ? [belt(1.2 * ASTRONOMICAL_UNIT, 1.4 * ASTRONOMICAL_UNIT)] : [],
    },
  });
  const pair = [
    made(0, "Sun", null),
    made(1, "Near", 0),
    made(2, "Far", 0),
    made(3, "Moon", 2),
    made(4, "Mate", 0, true),
    made(5, "Its", 4),
  ];
  const seen = (...folded: string[]) =>
    unfolded(rosterOf(pair), pair, new Set(folded)).map(({ body, girdles }) =>
      girdles.length > 0 ? "belt" : body.name,
    );
  assert.deepEqual(seen(), ["Sun", "Near", "belt", "Far", "Moon", "Mate", "Its"]);
  assert.deepEqual(seen("Far"), ["Sun", "Near", "belt", "Far", "Mate", "Its"]);
  assert.deepEqual(seen("Sun"), ["Sun", "Mate", "Its"]);
  assert.deepEqual(seen("Sun", "Mate"), ["Sun", "Mate"]);
  assert.deepEqual(
    [0, 1, 2, 4].map((id) => heirsOf(pair, id)),
    [3, 0, 1, 1],
  );
});

test("a belt is as warm as a black body where it lies, colder at its outer edge", () => {
  const sun = { ...star, physics: { ...star.physics, glow: SUN_GLOW } };
  const alone = [sun, ...others];
  assert.ok(Math.abs(girdleHeat(alone, sun, ASTRONOMICAL_UNIT) - 278.6) < 1);
  const far = girdleHeat(alone, sun, 4 * ASTRONOMICAL_UNIT);
  assert.ok(Math.abs(far - 139.3) < 1);
});

test("a belt tells which planet sweeps it, and where", () => {
  const [near] = planets;
  const orbit = near.physics.orbit;
  const heavy = { ...near, physics: { ...near.physics, mass: 0.001 * star.physics.mass } };
  const inside = belt(0.45 * orbit, 0.7 * orbit);
  const swept = sweptOf([star, heavy], star, inside);
  assert.deepEqual(
    swept.map(({ planet, ats }) => [
      planet.name,
      ats.map((at) => Math.round(10 * (orbit / at) ** 1.5) / 10),
    ]),
    [[near.name, [3, 2.5, 2.3, 2]]],
  );
  assert.deepEqual(crossing([star, heavy], star, inside), []);
  assert.deepEqual(crossing([star, heavy], star, belt(0.5 * orbit, 2 * orbit)), [heavy]);
});

test("a belt is named by what it is made of", () => {
  const [rock, ice] = [belt(1, 2), belt(3, 4, { ice: 0.6 })];
  assert.deepEqual(
    [[rock], [ice, ice], [rock, ice], [rock, belt(5, 6, { gas: 1 })]].map((some) => [
      girdleName(some),
      girdleKind(some),
    ]),
    [
      ["Belt", "rocky"],
      ["2 belts", "icy"],
      ["2 belts", "rocky to icy"],
      ["Disk", "gas and dust"],
    ],
  );
});
