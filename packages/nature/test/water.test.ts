import assert from "node:assert/strict";
import { test } from "node:test";
import { radiusOf, wrapped } from "../src/interior.ts";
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
  ICE_DENSE,
  iceOf,
  MELTING,
  SUN_GLOW,
  SUN_HEAT,
  SUN_MASS,
  shareOf,
  starborn,
  vaporStands,
  YEAR,
} from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";
import { recordOf, standing } from "../src/record.ts";
import type { Body, Physics } from "../src/types.ts";
import { waterVapor } from "../src/vapor.ts";
import { coolingLimit, type Grown, pastOf } from "../src/water.ts";
import { examplesOf } from "./examples.ts";
import { grownSince, sketched } from "./systems.ts";

const STEAM = 18.015 * DALTON;
const KILOMETRE = 1e6;
const EVAPORATION = 2.5e6;

const boundAt = (mass: number, radius: number, heat: number) =>
  (escapeOf(mass, radius) ** 2 * STEAM) / (2 * BOLTZMANN * heat);

const windOf = (mass: number, radius: number, heat: number) => {
  const bound = boundAt(mass, radius, heat);
  const sound = Math.sqrt((BOLTZMANN * heat) / STEAM);
  const share = Math.min(1 / Math.sqrt(2 * Math.PI), (bound / 2) ** 2 * Math.exp(1.5 - bound));
  return (waterVapor(heat) * share) / sound;
};

test("a cooling step whose end is the mark before it takes the boil itself as its limit, the value the limit runs into as the step shrinks from a million years towards nought", () => {
  const [boil, light, rising] = [1070, 278, 100 / (1e6 * YEAR)];
  const lackedOver = (span: number) => (boil - light) * span + (rising * span * span) / 2;
  let gap = Number.POSITIVE_INFINITY;
  for (const span of [1e6 * YEAR, 1e3 * YEAR, YEAR, 1]) {
    const next = Math.abs(coolingLimit(light, lackedOver(span), span, boil) - boil);
    assert.ok(next < gap, `${next} W/m2 from the boil over ${span} s`);
    gap = next;
  }
  assert.ok(gap < 1e-9 * boil, `${gap} W/m2 from the boil over a second`);
  assert.equal(coolingLimit(light, 0, 0, boil), boil);
});

test("vapor stands over water where its wind takes under a hundredth of what the water gives to empty space", () => {
  let light = 1e-4 * EARTH_MASS;
  let heavy = EARTH_MASS;
  for (let turn = 0; turn < 60; turn++) {
    const middle = Math.sqrt(light * heavy);
    if (vaporStands(middle, EARTH_RADIUS, 300)) {
      heavy = middle;
    } else {
      light = middle;
    }
  }
  const margin = boundAt(heavy, EARTH_RADIUS, 300);
  const thinned = (margin / 2) ** 2 * Math.exp(1.5 - margin) * Math.sqrt(2 * Math.PI);
  assert.ok(Math.abs(thinned / 0.01 - 1) < 0.02, `${thinned} at a bound of ${margin}`);
  const bodies: [name: string, earths: number, width: number, orbit: number, stands: boolean][] = [
    ["the Moon", 0.0123, 0.2727, 1, true],
    ["Mercury", 0.0553, 0.3829, 0.387, true],
    ["the Earth", 1, 1, 1, true],
    ["Mars", 0.1074, 0.532, 1.524, true],
    ["Io", 0.01496, 0.2859, 5.2, true],
    ["Europa", 0.00804, 0.245, 5.2, true],
    ["Ganymede", 0.0248, 0.4135, 5.2, true],
    ["Titan", 0.02253, 0.4043, 9.58, true],
    ["Ceres", 0.000157, 0.0737, 2.77, false],
    ["Enceladus", 0.0000181, 0.0396, 9.58, false],
  ];
  for (const [name, earths, width, orbit, stands] of bodies) {
    const heat = balanceHeat(SUN_GLOW, orbit * ASTRONOMICAL_UNIT, 0);
    const found = vaporStands(earths * EARTH_MASS, width * EARTH_RADIUS, heat);
    assert.equal(found, stands, `${name} at ${heat} K`);
  }
});

const solid = ({ physics }: Body) => !starborn(physics) && !wrapped(physics);
const outsideOf = ({ ice, mass, vent }: Physics) => ice * mass - (vent?.held ?? 0);

const losesKilometre = ({ mass, radius, age }: Physics, light: number) => {
  const bright = (light / (4 * 5.670374419e-8)) ** 0.25;
  const blown = Math.min(windOf(mass, radius, 0.95 * bright), light / 4 / EVAPORATION);
  return bright > 1.1 * MELTING && 0.01 * blown * age > KILOMETRE;
};

const litEarlier = (seed: number, { name, physics }: Body) => {
  const { bodies } = sketched(seed, { star: null, age: 0.99 * physics.age });
  return bodies.find((body) => body.name === name)?.physics.light ?? 0;
};

const layerOf = (physics: Physics) =>
  outsideOf(physics) / (ICE_DENSE * 4 * Math.PI * physics.radius ** 2);

test("a given world with two fifths of water, whose wind takes a kilometre in a hundredth of its age, holds none outside its rock", () => {
  const worlds: [earths: number, lights: number[]][] = [
    [0.003, [1.5, 2.5]],
    [0.01, [1.5, 2.5, 4]],
    [0.03, [2.5, 4]],
  ];
  for (const [earths, lights] of worlds) {
    for (const light of lights) {
      const world = probeOf({ suns: 1, light, earths, water: 0.4, age: 4 * GIGAYEAR });
      const label = `${earths} Earths in ${light} times the light of the Earth`;
      assert.ok(losesKilometre(world, world.light), `${label}: its wind takes less`);
      assert.ok(layerOf(world) < 1e-3, `${label}: ${layerOf(world)} m`);
    }
  }
});

test("the water of a solid body is in its rock, outside it or lost, at every age", () => {
  let same = 0;
  let steamy = 0;
  let dry = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const [early, late] = [1, 4].map(
      (age) => sketched(seed, { star: null, age: age * GIGAYEAR }).bodies,
    );
    const [young, old] = [early, late].map((bodies) => bodies.filter(solid));
    for (const body of [...young, ...old]) {
      const { name, physics } = body;
      const label = `seed ${seed}, ${name} at ${physics.age / GIGAYEAR}`;
      const [sun] = young.includes(body) ? early : late;
      const swelling = classOf(sun.physics).endsWith("giant");
      const { mass, radius, heat, air, light } = physics;
      const outside = outsideOf(physics);
      assert.ok(outside >= -1e-4 * physics.ice * mass, `${label}: ${outside} kg outside its rock`);
      const vapor = (shareOf(physics, "water") * air * mass) / columnOf(mass, radius);
      const bright = (light / (4 * 5.670374419e-8)) ** 0.25;
      const bound = boundAt(mass, radius, bright);
      const layer = layerOf(physics);
      if (classOf(physics) === "steam world" && floodedOf(physics) === 0 && heat > 700) {
        assert.ok(Math.abs(vapor / outside - 1) < 1e-3, `${label}: ${vapor} of ${outside} kg`);
        assert.ok(bound > 34 || swelling, `${label}: ${bound}`);
        steamy += 1;
      }
      if (
        losesKilometre(physics, light) &&
        (!swelling || losesKilometre(physics, litEarlier(seed, body)))
      ) {
        assert.ok(layer < 1e-3, `${label}: ${layer} m its wind takes at ${bright} K`);
        dry += 1;
      }
      assert.ok(
        air > 0 || heat < MELTING || iceOf(physics) > 0 || layer < 100,
        `${label}: ${layer} m at ${heat} K, with no air, sea or ice`,
      );
      for (const then of physics.vent?.past ?? []) {
        const whole = physics.ice * mass + physics.lost;
        const most = whole * (1 + 1e-4) + Number.EPSILON * mass;
        assert.ok(then.water + then.held <= most, `${label} at ${then.since}`);
      }
    }
    const growing = ({ parent }: Body) => {
      const host = parent === null ? undefined : early[parent];
      return (
        host !== undefined &&
        !starborn(host.physics) &&
        grownSince(host.physics, late.find(({ name }) => name === host.name)?.physics)
      );
    };
    for (const body of young.filter((one) => !growing(one))) {
      const { name, physics } = body;
      const later = old.find((one) => one.name === name)?.physics;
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
  assert.ok(dry > 0, "no body whose wind takes a kilometre");
});

const steadily = (light: number) =>
  recordOf(
    () => ({
      glow: 4 * Math.PI * ASTRONOMICAL_UNIT ** 2 * light,
      mass: SUN_MASS,
      heat: SUN_HEAT,
      hue: SUN_HEAT,
      hard: 0,
      ionizing: 0,
      wind: 0,
      ultraviolet: () => ({ hard: 0, far: 0, c: 0, b: 0, a: 0, flares: [] }),
    }),
    [],
    standing(ASTRONOMICAL_UNIT, YEAR),
  );

test("a melt that freezes in the last ten-thousandth of the time before a step ends", async (t) => {
  const end = 0.1 * GIGAYEAR;
  const readUnder = (light: number) => {
    const { vent, whole } = probeOf({
      suns: 0.0974,
      age: 1.1 * GIGAYEAR,
      light,
      earths: 0.55,
      water: 0.018,
      tied: true,
    });
    return { held: vent?.held ?? Number.NaN, frozen: whole?.frozen ?? Number.NaN };
  };
  const [dim, bright] = [0.2275, 0.2285];
  const [early, late] = [readUnder(dim), readUnder(bright)];
  const lightAt = (time: number) =>
    dim + ((bright - dim) * (time - early.frozen)) / (late.frozen - early.frozen);
  const near = readUnder(lightAt((1 - 0.5e-4) * end));
  const label = `it freezes at ${near.frozen / end} of the end of the step`;
  assert.ok(near.frozen < end && near.frozen > (1 - 0.9e-4) * end, label);
  await t.test("leaves its rock the water that one a little sooner or later leaves it", () => {
    assert.ok(Math.abs(early.held / late.held - 1) < 0.02, `${early.held} and ${late.held} kg`);
    assert.ok(Math.abs(near.held / late.held - 1) < 0.02, `${near.held} for ${late.held} kg`);
  });
});

const BALANCED_AWAY = 1e-6;

test("a growing body holds its vapor by the mass and the width it has once the water it lost is gone", () => {
  let [parted, dried, kept] = [0, 0, 0];
  for (const earths of [0.03, 0.3, 3]) {
    for (const icy of [0.2, 0.5]) {
      for (const light of [2e3, 2e4]) {
        const whole = earths * EARTH_MASS;
        const stony = 1 - icy;
        const widthAt = (grown: number, lying: number) => {
          const mass = whole * grown * stony + lying;
          const rock = (whole * grown * stony) / mass;
          return radiusOf(mass, { iron: 0.3 * rock, rock: 0.7 * rock, ice: lying / mass, gas: 0 });
        };
        const body: Grown = {
          whole,
          mass: whole,
          radius: widthAt(1, whole * icy),
          iceAt: () => icy,
          widthAt,
          room: 0,
          age: 2e7 * YEAR,
        };
        const course = { done: 1e7 * YEAR, airborne: false, dawn: 0 };
        const { nodes } = pastOf(body, course, steadily(light), 1);
        const label = `${earths} Earths, ${icy} of it water, under ${light} W/m²`;
        for (const { time, grown, mass, radius, water, bare, steady } of nodes) {
          const at = `${label} at ${time / YEAR} years`;
          const there = whole * grown * stony + water;
          assert.ok(Math.abs(mass / there - 1) < 1e-9, `${at}: ${mass} of ${there} kg`);
          assert.equal(steady, vaporStands(mass, radius, bare), at);
          parted += vaporStands(whole * grown, radius, bare) === steady ? 0 : 1;
        }
        const gathered = whole * nodes[0].grown * icy;
        dried += nodes[0].water < BALANCED_AWAY * gathered ? 1 : 0;
        kept += (nodes.at(-1)?.water ?? 0) > BALANCED_AWAY * whole * icy ? 1 : 0;
      }
    }
  }
  assert.ok(parted > 0 && dried > 0, `${parted} steps part the two masses, ${dried} bodies dry`);
  assert.ok(kept > 8, `${kept} bodies keep water`);
});

test("steam stays with a body that binds it, however hot the top of its air", () => {
  for (const { body, label } of examplesOf("steamBound")) {
    const { physics } = body;
    const steam = shareOf(physics, "water") * physics.air;
    const outside = (outsideOf(physics) * columnOf(physics.mass, physics.radius)) / physics.mass;
    assert.ok(steam / outside > 0.8 && steam / outside < 1.25, `${label}: ${steam} of ${outside}`);
  }
});

test("a sea and the cloud over it are found together and do not come and go by turns", async (t) => {
  for (const { body, label } of examplesOf("clouded")) {
    await t.test(label, () => {
      const past = body.physics.vent?.past ?? [];
      let turns = 0;
      let most = 0;
      past.forEach(({ open, flooded }, at) => {
        const before = past[at - 1];
        const turned =
          before !== undefined && flooded > 0 && before.flooded > 0 && open > 0 !== before.open > 0;
        turns = turned ? turns + 1 : 0;
        most = Math.max(most, turns);
      });
      assert.ok(most < 3, `${label} turns ${most} times in a row`);
    });
  }
});
