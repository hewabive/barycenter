import assert from "node:assert/strict";
import test from "node:test";
import { createGauge } from "../src/gauge.ts";

const AREA = 1e6;
const run = (gauge: ReturnType<typeof createGauge>, gap: number, frames: number, area = AREA) => {
  for (let frame = 0; frame < frames; frame++) {
    gauge.note(gap, area);
  }
};

test("dust stays fine while the frames come in time", () => {
  const gauge = createGauge();
  run(gauge, 17, 600);
  assert.equal(gauge.texel(AREA), 2);
});

test("dust gets coarser once the frames are late, and no coarser than three pixels", () => {
  const gauge = createGauge();
  run(gauge, 40, 11);
  assert.equal(gauge.texel(AREA), 2);
  run(gauge, 40, 1);
  assert.equal(gauge.texel(AREA), 3);
  run(gauge, 40, 120);
  assert.equal(gauge.texel(AREA), 3);
});

test("a card that is late with a wide layer still draws a small one finely", () => {
  const gauge = createGauge();
  run(gauge, 40, 12);
  assert.equal(gauge.texel(AREA), 3);
  assert.equal(gauge.texel(AREA / 3), 2);
});

test("one long halt does not count as a late frame", () => {
  const gauge = createGauge();
  for (let turn = 0; turn < 40; turn++) {
    run(gauge, 14, 11);
    gauge.note(2000, AREA);
  }
  assert.equal(gauge.texel(AREA), 2);
});
