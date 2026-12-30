import assert from "node:assert/strict";
import { test } from "node:test";
import { BANDS, MIDDLES } from "../src/grid.ts";
import {
  dot,
  litPathOf,
  normalize,
  planeOf,
  poleOf,
  positionOf,
  type Sketch,
  seasonAt,
  solarSketch,
  solarSurvey,
  stoodOf,
  subtract,
} from "../src/index.ts";
import { longerOf, NO_SPELLS, spanOf, spelled, spellsUnder } from "../src/winters.ts";

const survey = solarSurvey("R0", {});
const sketch = solarSketch("R0", {});
const named = (system: Sketch, name: string) => {
  const body = system.bodies.find((one) => one.name === name);
  assert.ok(body !== undefined, name);
  return body;
};

const sampled = (count: number, heat: (part: number) => number) =>
  Float64Array.from({ length: count * BANDS }, (_, at) => heat(Math.floor(at / BANDS) / count));

test("a cold spell ends where the year crosses the melt, however many moments it is read at", () => {
  const swing = (part: number) => Math.cos(2 * Math.PI * part);
  for (const level of [-0.8, -0.3, 0, 0.4, 0.9]) {
    const half = Math.acos(-level) / (2 * Math.PI);
    for (const count of [8, 32, 128]) {
      const [from, to] = spellsUnder(sampled(count, swing), 3, count, level);
      const told = `${count} at ${level}: ${from} to ${to}, not ${0.5 - half} to ${0.5 + half}`;
      assert.ok(Math.abs(from - (0.5 - half)) < 0.01, told);
      assert.ok(Math.abs(to - (0.5 + half)) < 0.01, told);
    }
  }
  const across = spellsUnder(
    sampled(16, (part) => -swing(part)),
    0,
    16,
    0,
  );
  assert.equal(across.length, 2);
  assert.ok(Math.abs(across[0] - 0.75) < 0.01 && Math.abs(across[1] - 1.25) < 0.01, `${across}`);
  const twice = spellsUnder(
    sampled(32, (part) => swing(2 * part)),
    0,
    32,
    0,
  );
  assert.equal(twice.length, 4);
  assert.ok(Math.abs(spanOf(twice) - 0.5) < 0.01, `${twice}`);
});

const DAYS = 3652;

function lightOfDay(sine: number, rise: number): number {
  const level = Math.sqrt((1 - sine * sine) * (1 - rise * rise));
  const half = Math.acos(Math.min(1, Math.max(-1, (-sine * rise) / level)));
  return half * sine * rise + level * Math.sin(half);
}

function lightReturns(sine: number, tilt: number, stretch: number): number {
  const year = Array.from({ length: DAYS }, (_, day) => {
    const mean = (2 * Math.PI * day) / DAYS;
    const rise = Math.sin(tilt) * Math.cos(mean + 2 * stretch * Math.sin(mean));
    return lightOfDay(sine, rise) / (1 - stretch * Math.cos(mean)) ** 2;
  });
  const usual = year.reduce((sum, light) => sum + light, 0) / DAYS;
  const winter = sine > 0 ? DAYS / 2 : 0;
  return year.findIndex((_, day) => year[(winter + day) % DAYS] >= usual) / DAYS;
}

test("the cold spells of the Earth add up to the share of its year under ice, half a year apart in its two halves, each about a time after midwinter at which the light of its band is still under its mean", () => {
  const { physics, tilt } = named(survey, "Earth");
  const { winter, stretch } = physics;
  assert.ok(Math.abs(lightReturns(Math.SQRT1_2, tilt, 0) - 0.25) < 0.002);
  assert.ok(winter?.spells !== undefined);
  for (const ground of ["sea", "land"] as const) {
    winter[ground].forEach((share, band) => {
      const spells = winter.spells?.[ground][band] ?? NO_SPELLS;
      assert.equal(spells.length > 0, share > 0 && share < 1, `${ground} ${band}: ${share}`);
      if (spells.length > 0) {
        assert.ok(Math.abs(spanOf(spells) - share) < 0.0065, `${ground} ${band}: ${spells}`);
        const middle = ((spells[0] + spells[1]) / 2) % 1;
        const late = middle - (MIDDLES[band] > 0 ? 0.5 : 0);
        const returns = lightReturns(MIDDLES[band], tilt, stretch);
        const told = `${ground} ${band}: ${late} of a year late, its light back at ${returns}`;
        assert.ok(late > 0 && late < returns, told);
      }
    });
  }
});

test("of two climates each band keeps the spells of the one it is longer under ice in", () => {
  const filled = <T>(value: T) => new Array<T>(BANDS).fill(value);
  const winterOf = (share: number, ends: number[]) => ({
    sea: [],
    land: filled(share),
    lands: [],
    ...spelled([], filled(ends)),
  });
  const [short, long] = [winterOf(0.2, [0.4, 0.6]), winterOf(0.4, [0.3, 0.7])];
  assert.deepEqual(longerOf(short, long).spells?.land, filled([0.3, 0.7]));
  assert.deepEqual(longerOf(long, short).spells?.sea, []);
  assert.deepEqual(longerOf(short, winterOf(1, [])), {});
});

test("the year of a body is told from its northern summer, or from its nearest point where that sets its seasons", () => {
  for (const [system, real] of [
    [survey, true],
    [sketch, false],
  ] as const) {
    for (const name of ["Earth", "Moon", "Mars", "Titan"]) {
      const body = named(system, name);
      const path = litPathOf(system, body.id);
      const axis = planeOf(real ? path : stoodOf(path));
      const lean = Math.sqrt(1 - dot(poleOf(body), axis) ** 2);
      let before = seasonAt(system, body.id, 0, real);
      for (let step = 1; step <= 40; step++) {
        const tick = (path.year * step) / 40;
        const [star, here] = [path.parent as number, path.id].map((id) =>
          positionOf(system, id, tick, real),
        );
        const high = dot(poleOf(body), normalize(subtract(star, here)));
        const phase = seasonAt(system, body.id, tick, real);
        const gone = (phase - before + 1) % 1;
        const told = `${name} ${real} at ${step}: ${phase}, the star at ${high} of ${lean}`;
        assert.ok(gone > 0.01 && gone < 0.05, told);
        const swung = Math.cos(2 * Math.PI * phase);
        assert.ok(Math.abs(high / lean - swung) < 2.2 * path.physics.stretch + 1e-3, told);
        before = phase;
      }
    }
  }
  const mercury = named(survey, "Mercury");
  const near = -(mercury.phase * mercury.year) / (2 * Math.PI);
  assert.ok(Math.abs(seasonAt(survey, mercury.id, near + 0.25 * mercury.year, true) - 0.25) < 1e-6);
});
