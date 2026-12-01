import assert from "node:assert/strict";
import { test } from "node:test";
import { flawsOf } from "../src/consistency.ts";
import { shieldOf } from "../src/field.ts";
import { warmthOf } from "../src/heat.ts";
import {
  CRITICAL,
  classOf,
  EARTH_AIR,
  EARTH_LIGHT,
  EARTH_MASS,
  EARTH_RADIUS,
  floodedOf,
  GRAVITY,
  runawayLight,
  SUN_GLOW,
  SUN_HEAT,
  SUN_MASS,
  shareOf,
} from "../src/physics.ts";
import { createSystem } from "../src/stub.ts";

const near = (value: number, wanted: number, within: number) =>
  Math.abs(value / wanted - 1) < within;

test("every seed starts on one planet of one star, and only its ground is its own", () => {
  const system = createSystem(1);
  assert.equal(system.bodies.length, 2);
  const [star, home] = system.bodies;
  assert.equal(home.id, system.home);
  assert.equal(home.parent, star.id);
  assert.equal(star.parent, null);
  assert.ok(star.physics.disks.length === 0 && home.physics.disks.length === 0);
  assert.equal(home.radius, 1);
  assert.equal(home.year, 9600);
  assert.equal(home.day, 1200);
  assert.deepEqual(system, createSystem(1));
  const other = createSystem(2);
  assert.notEqual(other.bodies[1].seed, home.seed);
  assert.deepEqual(other.bodies[1].physics, home.physics);
  assert.equal(other.bodies[1].orbit, home.orbit);
});

test("the star is the Sun and the planet the Earth, as nature reckons them", () => {
  const system = createSystem(3);
  const [star, home] = system.bodies;
  assert.ok(near(star.physics.mass, SUN_MASS, 1e-4) && near(star.physics.glow, SUN_GLOW, 0.005));
  assert.ok(near(star.physics.heat, SUN_HEAT, 0.005) && star.physics.life === 0);
  assert.deepEqual(flawsOf(system), []);
  const { physics } = home;
  assert.equal(classOf(physics), "living world");
  assert.equal(physics.life, 1);
  assert.ok(near(physics.mass, EARTH_MASS, 1e-4) && near(physics.radius, EARTH_RADIUS, 1e-4));
  assert.ok(Math.abs(physics.heat - 288) < 1, `${physics.heat}`);
  assert.ok(physics.coldest < physics.heat && physics.hottest > physics.heat);
  assert.ok(near(physics.light, EARTH_LIGHT, 0.005), `${physics.light}`);
  const steam = shareOf(physics, "water") * physics.air;
  assert.ok(near(physics.air - steam, EARTH_AIR, 0.02), `${physics.air}`);
  assert.ok(Math.abs(floodedOf(physics) - 0.71) < 0.01, `${floodedOf(physics)}`);
  assert.ok((physics.bands?.open ?? 0) > 0.5 && (physics.rain?.fall.length ?? 0) > 0);
  const warmth = warmthOf(physics, star.physics);
  assert.ok(warmth?.plates && warmth.rate > 0);
  const shield = shieldOf(system, home.id);
  assert.ok(shield.field !== null && shield.reach > 1.5 * physics.radius, `${shield.reach}`);
});

test("the home lies between the light that freezes and the light that boils, with air to breathe", () => {
  const [star, home] = createSystem(1).bodies;
  const { physics } = home;
  const { light, air, mass, radius, heat } = physics;
  assert.ok(heat > 250 && heat < CRITICAL);
  const hue = star.physics.heat;
  const warm = hue - 5780;
  const faintest =
    0.356 + 6.171e-5 * warm + 1.698e-9 * warm ** 2 - 3.198e-12 * warm ** 3 - 5.575e-16 * warm ** 4;
  assert.ok(hue > 2600 && hue < 7200 && light > faintest * EARTH_LIGHT, `${light}`);
  const steam = shareOf(physics, "water");
  const pull = (GRAVITY * mass) / radius ** 2;
  const edge = runawayLight({
    air: air * (1 - steam),
    carbon: air * shareOf(physics, "carbon dioxide"),
    pull,
    well: pull * radius,
    hue,
    deck: 0,
    slow: 0,
  });
  assert.ok(light < edge && steam < 0.5, `${light} ${edge} ${steam}`);
  const nitrogen = shareOf(physics, "nitrogen") * air;
  const oxygen = shareOf(physics, "oxygen") * air;
  assert.ok(nitrogen > 0.599 * EARTH_AIR && nitrogen < 1.001 * EARTH_AIR);
  assert.ok(oxygen > 0.219 * nitrogen && oxygen < 0.331 * nitrogen);
});
