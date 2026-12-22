import assert from "node:assert/strict";
import { test } from "node:test";
import type { Gas, Physics } from "@barycenter/nature";
import { vaporOver } from "../src/clouds.ts";
import { columnOf, type Given, sentOf } from "../src/column.ts";
import { onScreen } from "../src/spectra.ts";

const BAR = 1e5;
const JUPITER = { mass: 1.898e27, radius: 6.99e7 };
const NEPTUNE = { mass: 1.024e26, radius: 2.46e7 };

const bodyOf = (heat: number, { mass, radius } = JUPITER) => ({ mass, radius, heat }) as Physics;

const warmed = (heat: number, skin: number) => (pressure: number) =>
  Math.max(0.84 * heat, skin * (pressure / BAR) ** (2 / 7));

function skinFor(gas: Gas, share: number, base: number): number {
  let [low, high] = [40, 600];
  for (let turn = 0; turn < 50; turn++) {
    const heat = (low + high) / 2;
    [low, high] = vaporOver(gas, heat) < share * base * BAR ? [heat, high] : [low, heat];
  }
  return low * base ** (-2 / 7);
}

test("the ammonia cloud of Jupiter weighs and falls as in the published model", () => {
  const heatAt = (pressure: number) => Math.max(110, 129 * (pressure / (0.42 * BAR)) ** 0.286);
  const { decks } = columnOf(bodyOf(124), { shares: { ammonia: 3e-5 }, heatAt });
  assert.equal(decks.length, 1);
  const [{ base, mass, drop, stalled }] = decks;
  assert.ok(Math.abs(base / BAR / 0.42 - 1) < 0.25, `${base}`);
  assert.ok(mass / 0.052 > 0.5 && mass / 0.052 < 2, `${mass}`);
  assert.ok(Math.abs(drop / 46e-6 - 1) < 0.3, `${drop}`);
  assert.equal(stalled, false);
});

test("a clouded giant sends back what the published models send", () => {
  const cases: [string, number, typeof JUPITER, number, Gas, number, number, number][] = [
    ["Jupiter at 10 au", 1, JUPITER, 100, "ammonia", 0.6, 10, 0.51],
    ["Jupiter at 10 au, three times as rich", 3, JUPITER, 100, "ammonia", 0.86, 10, 0.34],
    ["Jupiter at 5 au, three times as rich", 3, JUPITER, 125, "ammonia", 0.15, 10, 0.65],
    ["Neptune at 10 au, ten times as rich", 10, NEPTUNE, 100, "ammonia", 3.4, 10, 0.45],
    ["Jupiter at 2 au, three times as rich", 3, JUPITER, 190, "water", 2.9, 6, 1.0],
  ];
  for (const [name, rich, size, heat, gas, base, rain, sent] of cases) {
    const shares = { methane: 5e-4 * rich, ammonia: 1.4e-4 * rich, water: 1e-3 * rich };
    const heatAt = warmed(heat, skinFor(gas, shares[gas as keyof typeof shares], base));
    const [, green] = onScreen(sentOf(columnOf(bodyOf(heat, size), { shares, heatAt, rain }), 1));
    assert.ok(Math.abs(green - sent) < 0.12, `${name}: ${green} for ${sent}`);
  }
});

test("methane takes the red out of clear gas", () => {
  const sent = (methane: number) => {
    const given: Given = { shares: { methane }, heatAt: warmed(120, 170) };
    return onScreen(sentOf(columnOf(bodyOf(120), given), 1));
  };
  const [bare, dressed] = [sent(0), sent(0.03)];
  assert.ok(bare[0] > 0.7, `${bare}`);
  assert.ok(dressed[0] < 0.3 && dressed[2] > 0.7, `${dressed}`);
  assert.ok(dressed[0] < dressed[1] && dressed[1] < dressed[2], `${dressed}`);
});

test("vapor too heavy to rise makes no deck but whitens where a storm lifts it", () => {
  const deck = (methane: number) =>
    columnOf(bodyOf(60, NEPTUNE), { shares: { methane }, heatAt: warmed(60, 75) });
  assert.equal(deck(0.008).decks[0].stalled, false);
  const heavy = deck(0.036);
  assert.equal(heavy.decks[0].stalled, true);
  assert.deepEqual(sentOf(heavy, 1), sentOf(heavy, 0));
  const [red] = onScreen(sentOf(heavy, 1, 0.5));
  assert.ok(red > 0.9 && red > 2 * onScreen(sentOf(heavy, 1))[0], `${red}`);
});

test("a card that sends all light of the Sun is white", () => {
  onScreen(Array.from({ length: 69 }, () => 1)).forEach((share) => {
    assert.ok(Math.abs(share - 1) < 1e-9);
  });
});
