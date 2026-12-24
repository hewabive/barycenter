import assert from "node:assert/strict";
import { test } from "node:test";
import { ASTRONOMICAL_UNIT, SUN_GLOW } from "@barycenter/nature";
import { beamLight, girthAt, lineOf } from "../src/beams.ts";
import { lumaOf } from "../src/looks.ts";
import { lineLight } from "../src/spectra.ts";

const FWHM = 2 * Math.sqrt(2 * Math.LN2);
const perLength = (out: number) =>
  (lumaOf(beamLight(SUN_GLOW, out)) *
    4 *
    Math.PI *
    Math.sqrt(2 * Math.PI) *
    girthAt(out) *
    ASTRONOMICAL_UNIT) /
  FWHM;

test("a jet is as wide as those measured near their stars", () => {
  assert.ok(girthAt(50) > 15 && girthAt(50) < 20, `${girthAt(50)} AU at 50`);
  assert.ok(girthAt(70) < 20, `${girthAt(70)} AU at 70`);
  const grows = (girthAt(700) - girthAt(200)) / 500;
  assert.ok(Math.abs(grows - 0.05) < 0.002, `${grows} of the way`);
});

test("the light of a jet within a slit is that of its line of oxygen", () => {
  const steps = 3000;
  const step = (75 * ASTRONOMICAL_UNIT) / steps;
  const sum = Array.from({ length: steps }, (_, at) => perLength((75 * (at + 0.5)) / steps));
  const told =
    lineOf(SUN_GLOW) *
    lumaOf(
      lineLight([
        [630, 1],
        [636.4, 1 / 3],
      ]),
    );
  const found = sum.reduce((whole, light) => whole + light * step, 0);
  assert.ok(Math.abs(found / told - 1) < 0.01, `${found / told} of the light`);
});

test("the light of a length of jet falls with the square of the distance", () => {
  const power = Math.log(perLength(700) / perLength(70)) / Math.log(10);
  assert.ok(power < -1.9 && power > -2.05, `as the distance to the power ${power}`);
});
