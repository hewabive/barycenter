import assert from "node:assert/strict";
import { test } from "node:test";
import { GRAVITY, SUN_MASS, SUN_RADIUS, YEAR } from "@barycenter/nature";
import { ringOf } from "../src/falls.ts";
import { whirlOf } from "../src/passing.ts";
import { flecksOf, pastOf, RING_ROOM, stirOf, swirlsOf, weaveOf } from "../src/swirls.ts";
import { createAnnulus } from "../src/whirls.ts";

const gainer = { mass: 13 * SUN_MASS, radius: 6 * SUN_RADIUS, heat: 30000 };
const ledges = whirlOf(gainer, (2.1e-5 * SUN_MASS) / YEAR, 30 * SUN_RADIUS, 0);
const pair = Math.sqrt((GRAVITY * 16 * SUN_MASS) / (58 * SUN_RADIUS) ** 3);
const swirls = swirlsOf(ledges, gainer.mass, pair);

test("what lies past a height of a bell is told as its sum tells it", () => {
  for (const height of [0, 0.4, 1.3, 2.7]) {
    const steps = 20000;
    let sum = 0;
    for (let step = 0; step < steps; step++) {
      const at = height + (8 * (step + 0.5)) / steps;
      sum += (Math.exp(-at * at) * 8 * 2) / steps / Math.sqrt(Math.PI);
    }
    assert.ok(Math.abs(pastOf(height) / sum - 1) < 1e-5, `${pastOf(height)} for ${sum}`);
  }
});

test("the gas of a disk hides what lies under the height it is seen at", () => {
  for (const [line, { depth, tall }] of swirls.entries()) {
    const { at, high } = ledges[line];
    const steps = 4000;
    let sum = 0;
    for (let step = 0; step < steps; step++) {
      const height = high / at + (6 * tall * (step + 0.5)) / steps;
      sum += (Math.exp(depth - 0.5 * (height / tall) ** 2) * 6 * tall) / steps;
    }
    assert.ok(Math.abs(sum - 2 / 3) < 0.01, `${sum} over ring ${line}`);
  }
});

test("the arms of a disk trail and wind up tighter toward the star", () => {
  const [inner, rim] = [swirls[12], swirls[swirls.length - 1]];
  assert.ok(rim.wound === 0 && inner.wound > Math.PI, `${inner.wound} radians`);
  const pitches = [inner, rim].map(({ lean }) => (Math.atan(1 / lean) * 180) / Math.PI);
  assert.ok(pitches[0] < pitches[1] && pitches[0] > 2 && pitches[1] < 25, pitches.join(" "));
  assert.ok(swirls.every(({ arms }) => arms > 0 && arms < 0.7));
});

test("the streaks of a disk have no mean and a spread of one", () => {
  const { values, steep } = flecksOf();
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  const spread = values.reduce((sum, value) => sum + value * value, 0) / values.length;
  assert.ok(Math.abs(mean) < 1e-3 && Math.abs(spread - 1) < 1e-3, `${mean}, ${spread}`);
  assert.ok(steep > 1 && steep < 5, `${steep} a cell`);
});

test("streaks are five scale heights long in thick and thin disks and close round them", () => {
  for (const scale of [0.02, 0.03, 0.08, 0.11, 0.155]) {
    const { cells, long } = weaveOf([{ ...ledges[0], at: 1, scale }]);
    const tiles = (2 * Math.PI * cells[1]) / long;
    assert.ok(Math.abs(tiles - Math.round(tiles)) < 1e-9 && long <= 16, `${tiles} of ${long}`);
    const heights = 1 / (cells[1] * scale);
    assert.ok(Math.abs(heights - 5) < 0.4, `${heights} at ${scale}`);
  }
  const { values } = flecksOf(12);
  const spread = values.reduce((sum, value) => sum + value * value, 0) / values.length;
  assert.ok(Math.abs(spread - 1) < 1e-3, `${spread}`);
});

test("streaks fade where they turn faster than frames follow, and stay while time stands", () => {
  const stir = stirOf(ledges, gainer.mass);
  const [still, fast] = [0, 86400].map((gone) => {
    const rings = new Float32Array(4 * RING_ROOM);
    stir.tell(1e9, gone, rings);
    return rings;
  });
  const last = 4 * (stir.rings - 1);
  assert.equal(still[last + 3], 1);
  assert.ok(fast[last + 3] < 0.1 && fast[3] > fast[last + 3], `${fast[3]} ${fast[last + 3]}`);
  assert.deepEqual(still.slice(0, 3), fast.slice(0, 3));
});

test("the gas inside the dust ends where the dust begins", () => {
  const star = { mass: SUN_MASS, radius: 2 * SUN_RADIUS, heat: 4300 };
  const ring = ringOf(star, (1e-7 * SUN_MASS) / YEAR, 3, 9) ?? assert.fail("a disk of gas");
  const { bounds, shape } = createAnnulus(star, ring).mesh.material.uniforms;
  assert.equal(bounds.value.x, 9);
  assert.equal(bounds.value.w, 9);
  assert.ok(Math.abs(shape.value.y - 9) < 1e-9);
});
