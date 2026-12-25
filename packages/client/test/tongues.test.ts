import assert from "node:assert/strict";
import { test } from "node:test";
import { type Physics, SUN_GLOW, SUN_RADIUS } from "@barycenter/nature";
import { MathUtils, Vector3 } from "three";
import { createStreams, fieldAxis, footingOf, glareOfTongues } from "../src/falls.ts";
import {
  rootTurn,
  sizedFor,
  TONGUE_LONG,
  TONGUE_WIDE,
  type Tonguing,
  tongueAt,
  tonguedAt,
  tonguingOf,
  usualWeight,
} from "../src/tongues.ts";

const EDGE = MathUtils.degToRad(17);
const degrees = MathUtils.degToRad;

test("gas breaks through a field that lags far behind the edge of the disk", () => {
  assert.equal(tonguingOf(0.75, 3, 1), null);
  assert.equal(tonguedAt(0.7, degrees(20)), 0, "a leaning field holds longer");
  assert.ok(tonguedAt(0.7, degrees(5)) > 0);
  assert.equal(tonguedAt(0.5, degrees(10)), 1);
  assert.equal(tonguedAt(0.5, degrees(35)), 0, "at a great lean it runs in streams");
  assert.equal(tonguingOf(0.5, 3, 1)?.ordered, true);
  assert.equal(tonguingOf(0.5, 5, 1)?.ordered, false, "a wide field is broken in many places");
  assert.equal(tonguingOf(0.65, 3, 1)?.ordered, false);
});

test("two tongues last and go round with the edge of the disk", () => {
  const tonguing = tonguingOf(0.5, 3, 5) as Tonguing;
  const [first, second] = [0, 1].map((slot) => tongueAt(tonguing, slot, 0, EDGE));
  assert.deepEqual(tongueAt(tonguing, 1, 7.3, EDGE), second);
  assert.ok(second.weight <= first.weight && second.weight > 0);
  const gone = rootTurn(tonguing, 0.1) - rootTurn(tonguing, 0);
  const ahead = 2 * Math.PI * 0.1 * (0.5 ** -1.5 - 1);
  assert.ok(Math.abs(MathUtils.euclideanModulo(gone - ahead + 1, 2 * Math.PI) - 1) < 1e-9);
});

test("many tongues come and go without a jump, and give the light the core tells", () => {
  const tonguing = tonguingOf(0.6, 4.5, 9) as Tonguing;
  const { grown, peak } = sizedFor(tonguing, 0.02);
  let [weights, covered] = [0, 0];
  const steps = 4000;
  for (let slot = 0; slot < tonguing.count; slot++) {
    let before = tongueAt(tonguing, slot, 0, EDGE);
    for (let step = 1; step <= steps; step++) {
      const now = tongueAt(tonguing, slot, (step * 20 * tonguing.life) / steps, EDGE);
      assert.ok(Math.abs(now.weight - before.weight) < 0.03);
      assert.ok(now.lands >= EDGE - 1e-9 && now.lands <= degrees(50));
      if (Math.max(now.weight, before.weight) > 0.01) {
        assert.ok(Math.abs(now.lands - before.lands) < 0.02 && now.stray === before.stray);
      }
      weights += now.weight / steps / tonguing.count;
      covered += (0.5 * now.weight * TONGUE_LONG * TONGUE_WIDE * Math.sin(now.lands)) / steps;
      before = now;
    }
  }
  assert.ok(Math.abs(weights / usualWeight(tonguing) - 1) < 0.02, `${weights}`);
  const told = (covered * grown ** 2 * peak) / 0.02;
  assert.ok(Math.abs(told - 1) < 0.12, `${told} of the share the core tells`);
  assert.ok(sizedFor(tonguing, 0.001).grown < 1 && sizedFor(tonguing, 0.1).peak > 1);
});

test("tongues shine by their size where they are deep and by their gas where they are thin", () => {
  const footing = footingOf(2.7, degrees(10), 0.5, 0.03);
  const tonguing = tonguingOf(0.5, 2.7, 3) as Tonguing;
  const sized = sizedFor(tonguing, 0.03);
  const [thin, twice, deep, deeper] = glareOfTongues(
    footing,
    tonguing,
    sized,
    [1e-6, 2e-6, 1e5, 2e5],
  );
  assert.ok(Math.abs(twice / thin - 2) < 0.05, `${twice / thin} of a thin one`);
  assert.ok(deeper / deep > 1 && deeper / deep < 1.15, `${deeper / deep} of a deep one`);
  const [small] = glareOfTongues(footing, tonguing, { ...sized, grown: 0.5 * sized.grown }, [1e5]);
  assert.ok(small < 0.7 * deep, `${small / deep} of the light of one twice as wide`);
});

test("a star that turns goes on taking its gas in the same way", () => {
  const tonguing = tonguingOf(0.5, 2.7, 3);
  const streams = createStreams(
    {
      fall: { rate: 1e19, edge: 2.7, light: SUN_GLOW, speed: 3e5, spots: 0.03, heat: 8000 },
      lifted: null,
      shut: 3,
      strands: 4,
      around: 3,
      footings: [0, 20, 40].map((lean) => footingOf(2.7, degrees(lean), 0.5, 0.03)),
      tonguing,
      axis: fieldAxis(degrees(12), 0.3),
      haste: 0.1,
    },
    { radius: 2 * SUN_RADIUS, heat: 4400 } as Physics,
  );
  const dents = [0, 1, 2, 3, 4, 5].map((turn) => {
    streams.hold(new Vector3().setFromSphericalCoords(1, degrees(14), turn));
    return streams.torn?.root.value.w;
  });
  assert.ok((dents[0] ?? 0) > 0);
  assert.deepEqual(new Set(dents).size, 1, `${dents}`);
});
