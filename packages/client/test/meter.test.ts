import assert from "node:assert/strict";
import { test } from "node:test";
import { createIris, METER_CODES, METER_SPAN, whiteOf } from "../src/meter.ts";

const told = (lights: number[]): Uint8Array =>
  Uint8Array.from(
    lights.flatMap((light) => {
      const share = (Math.log2(light) - METER_SPAN[0]) / (METER_SPAN[1] - METER_SPAN[0]);
      const code = light > 0 ? Math.round(METER_CODES * share) : 0;
      return [code >> 8, code & 255, 0, 255];
    }),
  );

test("the camera takes for white what two in a hundred spots of the picture pass", () => {
  const spots = Array.from({ length: 1000 }, (_, at) => (at < 19 ? 5000 : at < 60 ? 3 : 0));
  assert.ok(Math.abs(whiteOf(told(spots)) / 3 - 1) < 1e-3);
  const blazing = spots.map((light, at) => (at < 22 ? 5000 : light));
  assert.ok(Math.abs(whiteOf(told(blazing)) / 5000 - 1) < 1e-3);
  assert.equal(whiteOf(told(spots.map(() => 0))), 0);
  assert.equal(whiteOf(told(spots.map((light) => (light > 3 ? light : 0)))), 0);
});

test("the iris shuts in a fifth of a second, opens in three, and then rests", () => {
  const turned = (from: number, to: number, seconds: number) => {
    const iris = createIris();
    iris.snap(from);
    for (let frame = 0; frame < Math.round(60 * seconds); frame++) {
      iris.turn(to, 1 / 60);
    }
    return Math.log2(iris.opened() / from) / Math.log2(to / from);
  };
  assert.ok(Math.abs(turned(1, 1 / 1024, 0.2) - 0.95) < 0.01);
  assert.ok(Math.abs(turned(1, 1024, 0.6) - 0.95) < 0.01);
  assert.ok(turned(1, 1024, 0.2) < 0.7);
  const iris = createIris();
  iris.snap(1);
  assert.equal(iris.turn(1.015, 1 / 60), false);
  assert.equal(iris.opened(), 1);
  let frames = 0;
  while (iris.turn(8, 1 / 60)) {
    frames++;
  }
  assert.ok(frames < 100 && Math.abs(Math.log2(iris.opened() / 8)) < 0.003, `${frames}`);
});
