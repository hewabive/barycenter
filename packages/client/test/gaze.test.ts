import assert from "node:assert/strict";
import { test } from "node:test";
import { EARTH_SEEN, SKY_LIGHT } from "@barycenter/nature";
import { exposureTold } from "../src/figures.ts";
import {
  DRAWN,
  daylightsOf,
  exposedAt,
  exposedBy,
  FLAGS,
  FULL_SHARE,
  gazeOf,
  gazeQuery,
  HELD_LEAST,
  heldOf,
  litInView,
  phaseOf,
  REALISTIC,
  STOPS_MOST,
  sentShare,
  shownBy,
  soilOf,
  soilShare,
} from "../src/gaze.ts";

test("an address with no word on the view draws as before", () => {
  assert.deepEqual(gazeOf("?seed=34&scale=real"), DRAWN);
  assert.equal(gazeQuery(DRAWN), "");
});

test("every switch of the view goes to the address and back", () => {
  for (const preset of [DRAWN, REALISTIC]) {
    assert.deepEqual(gazeOf(`?${gazeQuery(preset)}`), preset);
    for (const name of FLAGS) {
      const gaze = { ...preset, [name]: !preset[name] };
      assert.deepEqual(gazeOf(`?${gazeQuery(gaze)}`), gaze, name);
    }
  }
  const slow = { ...REALISTIC, stops: 2.5, names: true };
  assert.deepEqual(gazeOf(`?${gazeQuery(slow)}`), slow);
  assert.equal(gazeOf("?view=real&stops=400").stops, STOPS_MOST);
  assert.equal(gazeOf("?view=real&stops=wide").stops, 0);
  const still = { ...REALISTIC, stops: -1, held: -10.25 };
  assert.deepEqual(gazeOf(`?${gazeQuery(still)}`), still);
  assert.equal(gazeOf("?view=real").held, null);
  assert.equal(gazeOf("?view=real&ev=-400").held, HELD_LEAST);
});

test("a realistic view that cannot be shown is the plain one whole, names and orbits too", () => {
  const slow = { ...REALISTIC, stops: 2.5 };
  assert.deepEqual(shownBy(slow, false), DRAWN);
  assert.deepEqual(shownBy(slow, true), slow);
  const bare = { ...DRAWN, names: false };
  assert.deepEqual(shownBy(bare, false), bare);
});

test("a white card that faces the lamp of the body in focus reads one", () => {
  for (const lamp of [EARTH_SEEN, 40 * EARTH_SEEN, EARTH_SEEN / 900]) {
    assert.ok(Math.abs((lamp / Math.PI) * exposedBy(lamp) - 1) < 1e-12);
  }
  assert.equal(exposedBy(0), exposedBy(32 * SKY_LIGHT));
  assert.ok(exposedBy(64 * SKY_LIGHT) < exposedBy(32 * SKY_LIGHT));
});

test("an exposure held by hand counts from a white card in the Sun at the Earth", () => {
  assert.ok(Math.abs((EARTH_SEEN / Math.PI) * exposedAt(0) - 1) < 1e-12);
  assert.ok(Math.abs(exposedAt(3) / exposedAt(0) - 8) < 1e-12);
  assert.equal(heldOf(exposedAt(-7.35)), -7.35);
  assert.equal(heldOf(0), HELD_LEAST);
});

test("a round body sends all the light a white ball takes in", () => {
  const steps = 2000;
  let sent = 0;
  for (let step = 0; step < steps; step++) {
    const angle = (Math.PI * (step + 0.5)) / steps;
    sent += 2 * FULL_SHARE * phaseOf(angle) * Math.sin(angle) * (Math.PI / steps);
  }
  assert.ok(Math.abs(sent - 1) < 1e-5, String(sent));
});

test("bare soil dims with phase as the Moon and Mercury do", () => {
  const moon = [0, 0.27, 0.53, 0.8, 1.07, 1.31, 1.57, 1.84, 2.14, 2.48, 2.87, 3.32, 3.84];
  const mercury = [6.617e-2, -1.867e-3, 4.103e-5, -4.583e-7, 2.643e-9, -7.012e-12, 6.592e-15];
  const turn = (degrees: number) => soilShare((degrees * Math.PI) / 180);
  for (let step = 1; step <= 12; step++) {
    const measured = 10 ** (-0.4 * (moon[step] - moon[2]));
    const made = turn(10 * step) / turn(20);
    assert.ok(Math.abs(made / measured - 1) < 0.125, `Moon at ${10 * step}: ${made / measured}`);
    const dimmed = mercury.reduce((sum, factor, at) => sum + factor * (10 * step) ** (at + 1), 0);
    const share = turn(10 * step) / 10 ** (-0.4 * dimmed);
    assert.ok(share > 0.8 && share < 1.05, `Mercury at ${10 * step}: ${share}`);
  }
  assert.ok(Math.abs(turn(0) - 1) < 0.02);
  assert.equal(sentShare(1, 0), FULL_SHARE * phaseOf(1));
  assert.equal(sentShare(1, 1), soilShare(1));
  assert.deepEqual([0.05, 0.16, 0.78, 1].map(soilOf), [1, 1, 0, 0]);
});

test("the light of a body counts while a lit part of it is in view, and goes out bit by bit", () => {
  const seen = (degrees: number, away: number, corner = 0.6) =>
    litInView((degrees * Math.PI) / 180, away, corner);
  for (const away of [1.2, 3, 50]) {
    assert.equal(seen(0, away), 1);
    assert.equal(seen(90, away) === 1, away > 1.2, `half lit from ${away} radii`);
    assert.ok(seen(180, away) < 2 ** -25, `the night side from ${away} radii`);
    const stops = Array.from({ length: 361 }, (_, at) =>
      Math.log2(Math.max(seen(at / 2, away), 2 ** -25)),
    );
    const falls = stops.slice(1).map((stop, at) => stops[at] - stop);
    assert.ok(Math.min(...falls) >= 0 && Math.max(...falls) < 9, `${Math.max(...falls)}`);
  }
  assert.ok(seen(120, 1.05) < seen(120, 3), "the horizon hides the day from an eye close by");
});

test("the exposure is told in words beside that for daylight", () => {
  const told = (stops: number) => exposureTold(daylightsOf(exposedAt(stops)));
  assert.equal(told(-0.05), "Exposure as in daylight");
  assert.equal(told(-11), "Exposure 1/2,000 of daylight");
  assert.equal(told(1.8), "Exposure 3.5 × daylight");
  assert.equal(told(24.19), "Exposure 19 million × daylight");
});
