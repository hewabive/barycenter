import assert from "node:assert/strict";
import { test } from "node:test";
import { wrapped } from "../src/interior.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  balanceHeat,
  classOf,
  columnOf,
  DALTON,
  EARTH_MASS,
  EARTH_RADIUS,
  escapeOf,
  floodedOf,
  GIGAYEAR,
  holdsSteam,
  ICE_DENSE,
  iceOf,
  MELTING,
  SUN_GLOW,
  shareOf,
  starborn,
} from "../src/physics.ts";
import { sketchSystem } from "../src/system.ts";
import type { Body, Physics } from "../src/types.ts";
import { iceVaporOf, WATER_TRIPLE, waterVapor } from "../src/vapor.ts";
import { BARE_ICE } from "../src/water.ts";

const STEAM = 18.015 * DALTON;
const KILOMETRE = 1e6;

const boundAt = (mass: number, radius: number, heat: number) =>
  (escapeOf(mass, radius) ** 2 * STEAM) / (2 * BOLTZMANN * heat);

function leastBound(heat: number): number {
  const vapor = heat < WATER_TRIPLE[0] ? iceVaporOf(heat) : waterVapor(heat);
  const sound = Math.sqrt((BOLTZMANN * heat) / STEAM);
  const pace = KILOMETRE / GIGAYEAR;
  const wind = (bound: number) => (vapor / sound) * (bound / 2) ** 2 * Math.exp(1.5 - bound);
  let low = 4;
  let high = 100;
  for (let turn = 0; turn < 60; turn++) {
    const middle = (low + high) / 2;
    if (wind(middle) > pace) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return low;
}

test("steam is held where a wind of its own heat takes under a kilometre of water in a billion years", () => {
  let light = 0.01 * EARTH_MASS;
  let heavy = EARTH_MASS;
  for (let turn = 0; turn < 60; turn++) {
    const middle = Math.sqrt(light * heavy);
    if (holdsSteam(middle, EARTH_RADIUS, 300)) {
      heavy = middle;
    } else {
      light = middle;
    }
  }
  const margin = boundAt(heavy, EARTH_RADIUS, 300);
  assert.ok(Math.abs(margin - 34.6) < 0.1, `${margin}`);
  for (const heat of [260, 273.2, 300, 320, 350]) {
    const least = leastBound(heat);
    assert.ok(Math.abs(least / margin - 1) < 0.12, `${least} at ${heat} K`);
  }
  const bodies: [name: string, earths: number, width: number, orbit: number, held: boolean][] = [
    ["the Moon", 0.0123, 0.2727, 1, false],
    ["Mercury", 0.0553, 0.3829, 0.387, true],
    ["the Earth", 1, 1, 1, true],
    ["Mars", 0.1074, 0.532, 1.524, true],
    ["Io", 0.01496, 0.2859, 5.2, true],
    ["Europa", 0.00804, 0.245, 5.2, true],
    ["Ganymede", 0.0248, 0.4135, 5.2, true],
    ["Titan", 0.02253, 0.4043, 9.58, true],
  ];
  for (const [name, earths, width, orbit, held] of bodies) {
    const heat = balanceHeat(SUN_GLOW, orbit * ASTRONOMICAL_UNIT, 0);
    const found = holdsSteam(earths * EARTH_MASS, width * EARTH_RADIUS, heat);
    assert.equal(found, held, `${name} at ${heat} K`);
  }
});

const solid = ({ physics }: Body) => !starborn(physics) && !wrapped(physics);
const outsideOf = ({ ice, mass, vent }: Physics) => ice * mass - (vent?.held ?? 0);

test("the water of a solid body is in its rock, outside it or lost, at every age", () => {
  let same = 0;
  let steamy = 0;
  let dry = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const [young, old] = [1, 4].map((age) =>
      sketchSystem(seed, { star: null, age: age * GIGAYEAR }).bodies.filter(solid),
    );
    for (const { name, physics } of [...young, ...old]) {
      const label = `seed ${seed}, ${name} at ${physics.age / GIGAYEAR}`;
      const { mass, radius, heat, air, light } = physics;
      const outside = outsideOf(physics);
      assert.ok(outside >= -1e-4 * physics.ice * mass, `${label}: ${outside} kg outside its rock`);
      const vapor = (shareOf(physics, "water") * air * mass) / columnOf(mass, radius);
      const bright = (light / (4 * 5.670374419e-8)) ** 0.25;
      const bound = boundAt(mass, radius, bright);
      const layer = outside / (ICE_DENSE * 4 * Math.PI * radius ** 2);
      if (classOf(physics) === "steam world" && floodedOf(physics) === 0 && heat > 700) {
        assert.ok(Math.abs(vapor / outside - 1) < 1e-3, `${label}: ${vapor} of ${outside} kg`);
        assert.ok(bound > 34, `${label}: ${bound}`);
        steamy += 1;
      }
      if (bound < 34 && bright > BARE_ICE * 1.02) {
        assert.ok(layer < 1e-3, `${label}: ${layer} m on a body too light for steam`);
        dry += 1;
      }
      assert.ok(
        air > 0 || heat < MELTING || iceOf(physics) > 0 || layer < 100,
        `${label}: ${layer} m at ${heat} K, with no air, sea or ice`,
      );
      for (const then of physics.vent?.past ?? []) {
        const whole = physics.ice * mass + physics.lost;
        assert.ok(then.water + then.held <= whole * (1 + 1e-4), `${label} at ${then.since}`);
      }
    }
    for (const { name, physics } of young) {
      const later = old.find((body) => body.name === name)?.physics;
      const rock = (body: Physics) => (body.rock + body.iron) * body.mass;
      if (later === undefined || Math.abs(rock(later) / rock(physics) - 1) > 1e-6) {
        continue;
      }
      const whole = (body: Physics) => body.ice * body.mass + body.lost;
      assert.ok(
        Math.abs(whole(later) - whole(physics)) <= 1e-4 * whole(physics) + 1e-9 * physics.mass,
        `seed ${seed}, ${name}: ${whole(physics)} and ${whole(later)} kg of water`,
      );
      same += 1;
    }
  }
  assert.ok(same > 250, `${same} bodies read at both ages`);
  assert.ok(steamy > 8, `${steamy} steam worlds`);
  assert.ok(dry > 15, `${dry} bodies too light for steam`);
});

const ONCE_BARE: [seed: number, name: string, light: number][] = [
  [1314, "Armiis", 11381],
  [838918, "Nonoth", 27420],
  [244597, "Viliis", 18426],
  [455299, "Sushax", 2120],
  [662098, "Elmix", 10454],
  [814765, "Zeveon", 116430],
  [257324, "Zelia", 10454],
  [443477, "Modon", 6445],
  [443477, "Kelis", 1635],
  [103356, "Ketul", 258710],
];

test("steam stays with a body that binds it, however hot the top of its air", () => {
  for (const [seed, name, light] of ONCE_BARE) {
    const body = sketchSystem(seed, { star: null }).bodies.find((each) => each.name === name);
    const label = `seed ${seed}, ${name}`;
    assert.ok(body !== undefined && Math.abs(body.physics.light / light - 1) < 0.01, label);
    const { physics } = body;
    assert.equal(classOf(physics), "steam world", label);
    const steam = shareOf(physics, "water") * physics.air;
    const outside = (outsideOf(physics) * columnOf(physics.mass, physics.radius)) / physics.mass;
    assert.ok(steam / outside > 0.8 && steam / outside < 1.25, `${label}: ${steam} of ${outside}`);
  }
});

const ONCE_ALTERNATING: [seed: number, name: string][] = [
  [142046, "Kenois"],
  [316264, "Kerath"],
  [700788, "Momis"],
];

test("a sea and the cloud over it are found together and do not come and go by turns", () => {
  for (const [seed, name] of ONCE_ALTERNATING) {
    const { bodies } = sketchSystem(seed, { star: null });
    const past = bodies.find((body) => body.name === name)?.physics.vent?.past ?? [];
    let turns = 0;
    let most = 0;
    past.forEach(({ open, flooded }, at) => {
      const before = past[at - 1];
      const turned =
        before !== undefined && flooded > 0 && before.flooded > 0 && open > 0 !== before.open > 0;
      turns = turned ? turns + 1 : 0;
      most = Math.max(most, turns);
    });
    assert.ok(past.filter(({ open }) => open > 0).length > 2, `seed ${seed}, ${name}`);
    assert.ok(most < 3, `seed ${seed}, ${name} turns ${most} times in a row`);
  }
});
