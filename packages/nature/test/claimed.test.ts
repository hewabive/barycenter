import assert from "node:assert/strict";
import { test } from "node:test";
import { CLAIMS, type Claim, claimed, claimsUnheld } from "../census/claimed.ts";
import { SHARED } from "../census/claims/shared.ts";
import { STARS } from "../census/claims/stars.ts";
import type { Tally } from "../census/rows.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  GIGAYEAR,
  SUN_MASS,
  starborn,
  surveySystem,
} from "../src/index.ts";
import { tracedSystem } from "../src/system.ts";
import { CHASING_AT_RIM, planOf, type World, YOUNG_STAR } from "./worlds.ts";

const SEED = 6;
const PLAN = { star: null };

const RARE_STARS: (World & { kind: string })[] = [
  { kind: "red giant", suns: 1, age: 11.52 },
  { kind: "white supergiant", suns: 15, age: 0.0142 },
  { kind: "Wolf-Rayet star", suns: 60, age: 0.00462 },
  { kind: "black hole", suns: 30, age: 0.01 },
].map(({ kind, suns, age }) => ({
  kind,
  label: `a ${kind}, born with ${suns} Suns`,
  age: age * GIGAYEAR,
  layout: { star: { mass: suns * SUN_MASS }, zones: [{ planets: [] }] },
}));

const DRAWS_A_SHARER = 18;

const SIXTY_DEGREES_APART: World[] = [
  { suns: 0.6, units: 2, earths: 20, gas: 0.2 },
  { suns: 1, units: 5, earths: 100, gas: 0.8 },
].map(({ suns, units, earths, gas }) => ({
  label: `a planet of ${earths} Earths with a small one sixty degrees from it`,
  age: GIGAYEAR,
  seed: DRAWS_A_SHARER,
  layout: {
    star: { mass: suns * SUN_MASS },
    zones: [
      {
        planets: [{ orbit: units * ASTRONOMICAL_UNIT, mass: earths * EARTH_MASS, made: { gas } }],
      },
    ],
  },
}));

test("each claim of the census has an id and words of its own, and no id begins another", () => {
  const ids = CLAIMS.map(({ id }) => id);
  assert.equal(new Set(CLAIMS.map(({ says }) => says)).size, CLAIMS.length);
  for (const id of ids) {
    assert.deepEqual(
      ids.filter((other) => `${other}-`.startsWith(`${id}-`)),
      [id],
    );
  }
});

test("a claim a system breaks is told by its words, its seed and its body, and the others are asked all the same", () => {
  const system = tracedSystem(SEED, PLAN);
  const asked = { seed: SEED, system, survey: surveySystem(SEED, PLAN) };
  assert.deepEqual(claimed(asked, "process", {}), { broken: [], known: [] });
  const planet = asked.survey.bodies.find(
    ({ parent, physics }) => parent !== null && !starborn(physics),
  );
  assert.ok(planet !== undefined);
  planet.physics.heat = Number.NaN;
  const tally: Tally = {};
  const { broken, known } = claimed(asked, "process", tally);
  assert.equal(broken[0], `${CLAIMS[0].says}: seed ${SEED}, ${planet.name}`);
  assert.deepEqual(known, []);
  assert.equal(tally["claim-centres-stars 1"], 1);
});

const toldOf = (claim: Claim, world: World): Tally => {
  const { label, seed = 1 } = world;
  const plan = planOf(world);
  const asked = { seed, system: tracedSystem(seed, plan), survey: surveySystem(seed, plan) };
  const tally: Tally = {};
  assert.deepEqual(claimed(asked, claim.layout, tally, [claim]), { broken: [], known: [] }, label);
  return tally;
};

test("given pairs trade places at the rim of a ring, and hold what the census asks of made ones", () => {
  for (const world of CHASING_AT_RIM) {
    const told = toldOf(SHARED, world);
    assert.equal(told["claim-shared-chases"], 1, world.label);
    assert.equal(told["claim-shared-rimmed"], 1, world.label);
  }
});

test("a small planet stands ahead of or behind a given one, and holds what the census asks of made ones", () => {
  for (const world of SIXTY_DEGREES_APART) {
    assert.equal(toldOf(SHARED, world)["claim-shared-planets"], 1, world.label);
  }
});

test("a given star in its first million years has a disk of gas, and holds what the census asks of made ones", () => {
  assert.equal(toldOf(STARS, YOUNG_STAR)["claim-stars-gassy"], 1);
});

test("given stars near and past their end are of each rare kind, and hold what the census asks of made ones", () => {
  for (const world of RARE_STARS) {
    assert.equal(toldOf(STARS, world)[`claim-stars-holds ${world.kind}`], 1, world.label);
  }
});

test("a claim whose counts are out of their bounds is told by its words", () => {
  for (const layout of ["process", "empirical"] as const) {
    const told = claimsUnheld({}, layout).broken;
    const [words] = CLAIMS.filter((claim) => claim.layout === layout).map(({ says }) => says);
    assert.ok(told.length > 0 && told.some((line) => line.startsWith(`${words}: `)), `${told}`);
  }
});

test("a claim broken beyond the seeds it is held for is told apart, and only more such systems than are held fail it", () => {
  const most = 3;
  const claim: Claim = {
    id: "made",
    says: "a claim no system holds",
    layout: "process",
    known: { beyond: (seed) => seed > SEED, most, cause: "it is made for this test" },
    asks: ({ seed }) => assert.fail(`seed ${seed}`),
    holds: () => {},
  };
  const system = tracedSystem(SEED, PLAN);
  const survey = surveySystem(SEED, PLAN);
  const tally: Tally = {};
  const [within, beyond] = [SEED, SEED + 1].map((seed) =>
    claimed({ seed, system, survey }, claim.layout, tally, [claim]),
  );
  assert.deepEqual(within, { broken: [`${claim.says}: seed ${SEED}`], known: [] });
  assert.deepEqual(beyond, { broken: [], known: [`${claim.says}: seed ${SEED + 1}`] });
  assert.deepEqual(tally, { "claim-made-known": 1 });
  const linesAt = (count: number) => {
    const { broken, slack } = claimsUnheld({ "claim-made-known": count }, claim.layout, [claim]);
    const words = `${claim.says}: ${count} systems beyond its seeds break it, ${most} held`;
    return [broken.includes(words), slack.includes(words)];
  };
  assert.deepEqual([most - 1, most, most + 1].map(linesAt), [
    [false, true],
    [false, false],
    [true, false],
  ]);
});

test("a claim with a todo is told once it holds, and never while it does not", () => {
  const [claim] = CLAIMS.filter(({ todo }) => todo !== undefined);
  const toldWith = (tally: Tally) =>
    claimsUnheld(tally, claim.layout).broken.filter((line) => line.startsWith(`${claim.says}: `));
  assert.deepEqual(toldWith({}), []);
  assert.equal(claim.id, "neighbors");
  assert.equal(toldWith({ "claim-neighbors-stirred": 6 }).length, 1);
});
