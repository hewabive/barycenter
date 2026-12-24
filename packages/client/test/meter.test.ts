import assert from "node:assert/strict";
import { test } from "node:test";
import { aimOf, createIris, METER_CODES, METER_SPAN, readingOf } from "../src/meter.ts";

const codeOf = (light: number): number[] => {
  const share = (Math.log2(light) - METER_SPAN[0]) / (METER_SPAN[1] - METER_SPAN[0]);
  const code = light > 0 ? Math.round(METER_CODES * share) : 0;
  return [code >> 8, code & 255];
};
const FACE = [255, 255];
const SPOTS = 10000;
const seen = (count: number, light: number, lit: number | null = light) => ({ count, light, lit });
const read = (parts: ReturnType<typeof seen>[], exposure = 1) => {
  const used = parts.reduce((sum, { count }) => sum + count, 0);
  const all = [...parts, seen(SPOTS - used, 0)];
  return readingOf(
    Uint8Array.from(
      all.flatMap(({ count, light, lit }) =>
        Array.from({ length: count }, () => [
          ...codeOf(light),
          ...(lit === null ? FACE : codeOf(lit)),
        ]).flat(),
      ),
    ),
    exposure,
  );
};
const near = (found: number, wanted: number) =>
  assert.ok(Math.abs(found / wanted - 1) < 1e-3, `${found} against ${wanted}`);

test("the exposure for a lit thing does not hang on how much of the frame it fills", () => {
  for (const count of [40, 400, 4000]) {
    near(aimOf(read([seen(count, 4)]), 1000), 1 / 4);
    near(aimOf(read([seen(count / 4, 4), seen(count, 0.5)]), 1000), 1 / 4);
  }
  near(aimOf(read([seen(1, 40), seen(1000, 1)]), 1000), 1);
});

test("the glare of a star is let to burn more where there is something lit beside it", () => {
  const star = [seen(5, 1e5, 0), seen(100, 50, 0), seen(1000, 2, 0)];
  near(aimOf(read(star), 1000), 1 / 50);
  near(aimOf(read([...star, seen(400, 0.5)]), 1000), 1 / 2);
  near(aimOf(read([...star, seen(400, 0.01)]), 1000), 1 / 50);
  const between = aimOf(read([...star, seen(9, 0.5)]), 1000);
  assert.ok(between > 1.5 / 50 && between < 0.6 / 2, `${between}`);
});

test("the camera goes over to the face of a star bit by bit as it grows in the frame", () => {
  const disk = seen(1000, 1);
  const aims = Array.from({ length: 40 }, (_, step) => {
    const count = Math.round(20 * 1.16 ** step);
    return Math.log2(aimOf(read([seen(count, 1e4, null), disk]), 1000));
  });
  assert.ok(Math.abs(aims[0]) < 1e-3 && Math.abs(aims[39] + Math.log2(1e4)) < 1e-3);
  const falls = aims.slice(1).map((aim, at) => aims[at] - aim);
  assert.ok(Math.min(...falls) > -1e-3 && Math.max(...falls) < 1, `${Math.max(...falls)}`);
});

test("light that lies close about one brightness leaves nothing dimmer to open for", () => {
  for (const step of [1.0001, 1.03, 1.1, 1.7]) {
    const parts = Array.from({ length: 40 }, (_, at) => seen(90 + at, 0.013 * step ** (at / 40)));
    const { lit } = read(parts);
    assert.ok(lit.rest <= lit.white, `${lit.rest} beside ${lit.white}`);
  }
});

test("the camera opens no further than told, and a dark frame leaves it there", () => {
  assert.equal(aimOf(read([]), 7), 7);
  near(aimOf(read([seen(400, 4)]), 0.1), 0.1);
});

test("a reading does not hang on the exposure it was taken with", () => {
  const parts = (by: number) => [seen(300, 3 * by), seen(50, 90 * by, 0)];
  near(aimOf(read(parts(1 / 64), 1 / 64), 1000), aimOf(read(parts(1)), 1000));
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

test("a sliver of light lets go of the camera bit by bit as it leaves the frame", () => {
  const night = seen(9000, 1e-6);
  const aims = Array.from({ length: 34 }, (_, step) => {
    const count = Math.round(100 / 1.16 ** step);
    return Math.log2(aimOf(read([seen(count, 1), night]), 1e9));
  });
  assert.ok(Math.abs(aims[0]) < 1e-3 && Math.abs(aims[33] - Math.log2(1e6)) < 1e-2, `${aims}`);
  const opens = aims.slice(1).map((aim, at) => aim - aims[at]);
  assert.ok(Math.min(...opens) > -1e-3 && Math.max(...opens) < 7, `${Math.max(...opens)}`);
});

test("a spot of a star that outshines its face burns until it fills enough of it", () => {
  const starred = (spot: number) => aimOf(read([seen(4000, 1, null), seen(spot, 1000, null)]), 1e9);
  near(starred(30), 1);
  near(starred(600), 1 / 1000);
  const [few, some, many] = [60, 120, 240].map(starred);
  assert.ok(few > some && some > many && many > 1 / 1000, `${[few, some, many]}`);
});
