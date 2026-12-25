import assert from "node:assert/strict";
import { test } from "node:test";
import { CLAIMS, claimed, claimsUnheld } from "../census/claimed.ts";
import type { Tally } from "../census/rows.ts";
import { starborn, surveySystem } from "../src/index.ts";
import { tracedSystem } from "../src/system.ts";

const SEED = 6;
const PLAN = { star: null };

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

test("a claim whose counts are out of their bounds is told by its words", () => {
  for (const layout of ["process", "empirical"] as const) {
    const told = claimsUnheld({}, layout).broken;
    const [words] = CLAIMS.filter((claim) => claim.layout === layout).map(({ says }) => says);
    assert.ok(told.length > 0 && told.some((line) => line.startsWith(`${words}: `)), `${told}`);
  }
});

test("a claim broken beyond the seeds it is held for is told apart, and only more such systems than are held fail it", () => {
  const [claim] = CLAIMS.filter(({ known }) => known !== undefined);
  assert.ok(claim.known !== undefined);
  const { most } = claim.known;
  const linesAt = (count: number) => {
    const { broken, slack } = claimsUnheld({ [`claim-${claim.id}-known`]: count }, claim.layout);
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
