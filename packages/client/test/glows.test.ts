import assert from "node:assert/strict";
import { test } from "node:test";
import { glowTable } from "../src/glows.ts";
import { GLOW_CELLS, GLOW_SPAN } from "../src/shaders.ts";

function shownAt(cells: ArrayLike<number>, heat: number): number[] {
  const [low, high] = GLOW_SPAN;
  const cell = Math.round(((Math.log2(heat) - low) / (high - low)) * (GLOW_CELLS - 1));
  return [0, 1, 2].map((part) => 2 ** cells[4 * cell + part]);
}

test("the plain colors of heat go from red to blue and never past what a screen can show", () => {
  const cells = glowTable([3000, 24000]).image.data as unknown as ArrayLike<number>;
  const heats = [3000, 5000, 8000, 14000];
  const shown = heats.map((heat) => shownAt(cells, heat));
  shown.forEach(([red, green, blue], at) => {
    assert.ok(
      [red, green, blue].every((part) => part >= 0 && part < 1),
      `${heats[at]} K`,
    );
    if (at > 0) {
      const before = shown[at - 1];
      assert.ok(blue / red > before[2] / before[0], `${heats[at]} K is no bluer`);
      assert.ok(red + green + blue > before[0] + before[1] + before[2], `${heats[at]} K is dimmer`);
    }
  });
});

test("the coolest gas of a disk is shown however wide its heats go", () => {
  for (const [cool, hot] of [
    [600, 1400],
    [3000, 30000],
    [900, 900],
  ]) {
    const cells = glowTable([hot, cool]).image.data as unknown as ArrayLike<number>;
    assert.ok(shownAt(cells, cool)[0] > 0.3, `${cool} K under ${hot}`);
  }
});
