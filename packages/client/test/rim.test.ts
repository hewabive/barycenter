import assert from "node:assert/strict";
import test from "node:test";
import { EARTH_MASS, EARTH_RADIUS, GASES, type Physics } from "@barycenter/nature";
import { rimOf, veilOf } from "../src/looks.ts";

const steamy = (more: Partial<Physics>) =>
  ({
    mass: 0.05 * EARTH_MASS,
    heat: 700,
    radiant: 430,
    gases: GASES.map((gas) => (gas === "water" ? 1 : 0)),
    ...more,
  }) as unknown as Physics;

test("air that stands wide is as deep over its limb as the pull there makes it", () => {
  const ground = 0.4 * EARTH_RADIUS;
  const alone = steamy({ air: 1e4, radius: 8 * ground });
  const swollen = steamy({
    air: 1e9,
    radius: ground,
    heat: 1700,
    limb: { radius: 8 * ground, heat: 700, boiled: true },
  });
  const wanted = rimOf(alone, veilOf(alone));
  const found = rimOf(swollen, veilOf(swollen));
  assert.ok(Math.abs(found.thin / wanted.thin - 1) < 1e-9, `${found.thin} ${wanted.thin}`);
  found.aloft.forEach((depth, at) => {
    assert.ok(Math.abs(depth / wanted.aloft[at] - 1) < 1e-3, `${depth} ${wanted.aloft[at]}`);
  });
  assert.ok(Math.abs(found.top / wanted.top - 1) < 1e-3, `${found.top} ${wanted.top}`);
});

test("a deck in air that stands wide has the more over it the higher it lies", () => {
  const ground = 0.4 * EARTH_RADIUS;
  const limb = { radius: 3 * ground, heat: 700, boiled: true };
  const low = steamy({ air: 1e9, radius: ground });
  const wide = steamy({ air: 1e9, radius: ground, limb });
  const gain = (share: number) => veilOf(wide, share)[1] / veilOf(low, share)[1];
  assert.equal(gain(1), 1);
  assert.ok(gain(0.1) > 1 && gain(1e-3) > gain(0.1) && gain(1e-5) > gain(1e-3));
  assert.ok(Math.abs(gain(1e-7) - 9) < 1e-9, `${gain(1e-7)}`);
});

test("only ground its air hides gives way to air at the rim", () => {
  const thin = steamy({ air: 1e4, radius: 0.4 * EARTH_RADIUS });
  const deep = steamy({ air: 1e8, radius: 0.4 * EARTH_RADIUS });
  assert.equal(rimOf(thin, veilOf(thin)).groundless, 0);
  assert.equal(rimOf(deep, veilOf(deep)).groundless, 1);
});
