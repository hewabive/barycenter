import assert from "node:assert/strict";
import { test } from "node:test";
import { SUN_MIXTURE } from "../src/cloud.ts";
import type { Gathering } from "../src/gathering.ts";
import { SULFUR_EARTH, SULFUR_MOST } from "../src/heat.ts";
import type { Joined, Line } from "../src/history.ts";
import { bareHeatAt } from "../src/lots.ts";
import { type Grower, makeUpOf } from "../src/makeup.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, SUN_GLOW } from "../src/physics.ts";
import { FREEZING } from "../src/solids.ts";

const between = (value: number, least: number, most: number) => value >= least && value <= most;
const heatAt = (orbit: number) => bareHeatAt(SUN_GLOW, 0, orbit);
const bandOf = (heat: number) => FREEZING.findIndex((freezing) => heat <= freezing);
const eaten = (
  time: number,
  units: number,
  taken: [units: number, earths: number][],
): Gathering => {
  const boulders = FREEZING.map(() => 0);
  for (const [from, earths] of taken) {
    boulders[bandOf(heatAt(from * ASTRONOMICAL_UNIT))] += earths * EARTH_MASS;
  }
  return {
    time,
    orbit: units * ASTRONOMICAL_UNIT,
    stretch: 0,
    pebbles: FREEZING.map(() => 0),
    boulders,
    stirred: 0,
    fresh: 0,
    gas: 0,
  };
};
const madeAt = (units: number, earths = 1): Pick<Line, "since" | "growth" | "joinings"> => ({
  since: 1,
  growth: [eaten(0, units, [[units, earths / 2]]), eaten(1, units, [[units, earths]])],
  joinings: [],
});
const joinedAt = (units: number, earths: number): Joined => ({
  time: 1,
  blow: { mass: 0, whole: 0, speed: 0, heat: 0 },
  joined: { ...madeAt(units, earths), orbit: units, solids: earths * EARTH_MASS, gas: 0 },
});
const makeUp = (line: Grower) => makeUpOf(line, SUN_MIXTURE, heatAt);

test("a body that gathered where the Earth goes has the sulfur of the Earth and its iron within a twentieth: core-field.md", () => {
  const { metal, sulfur } = makeUp(madeAt(1));
  assert.ok(between(sulfur / SULFUR_EARTH, 0.98, 1.02), `${sulfur}`);
  assert.ok(between(metal / 0.325, 0.95, 1.05), `${metal}`);
});

test("a body from beyond the ice has all its sulfur and more iron for it, and one from near the star next to none", () => {
  const [near, earth, far] = [0.3, 1, 5].map((units) => makeUp(madeAt(units)));
  assert.equal(far.sulfur, SULFUR_MOST);
  assert.ok(far.silicon < 1e-3 && near.silicon > 0.06, `${far.silicon} ${near.silicon}`);
  assert.ok(near.sulfur < 0.01 * SULFUR_EARTH, `${near.sulfur}`);
  assert.ok(far.metal > 1.1 * earth.metal, `${far.metal} ${earth.metal}`);
});

test("what a body gathered in two places, by itself or by a merger, gives it one make-up between theirs", () => {
  const [inner, outer] = [makeUp(madeAt(1)), makeUp(madeAt(5))];
  const first = eaten(0, 5, [[5, 0.5]]);
  const moved = eaten(1, 1, [
    [5, 0.5],
    [1, 0.5],
  ]);
  const walked = makeUp({ since: 1, growth: [first, moved], joinings: [] });
  const merged = makeUp({ ...madeAt(1, 0.5), joinings: [joinedAt(5, 0.5)] });
  assert.ok(between(walked.sulfur, inner.sulfur, outer.sulfur), `${walked.sulfur}`);
  assert.ok(between(walked.metal, inner.metal, outer.metal), `${walked.metal}`);
  assert.ok(Math.abs(walked.sulfur - merged.sulfur) < 1e-12, `${walked.sulfur} ${merged.sulfur}`);
  assert.ok(Math.abs(walked.metal - merged.metal) < 1e-12, `${walked.metal} ${merged.metal}`);
});
