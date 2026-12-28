import assert from "node:assert/strict";
import { test } from "node:test";
import { HYDROGEN_ADIABATS, WATER_ADIABATS } from "../src/adiabats.ts";
import {
  bodyOf,
  bulgeOf,
  denseAt,
  flatOf,
  interiorOf,
  radiusOf,
  rockHeatAt,
  solidOf,
  solidWidth,
  turningOf,
  weightOf,
  wrapped,
} from "../src/interior.ts";
import { bornMarks } from "../src/kindling.ts";
import {
  ASTRONOMICAL_UNIT,
  BAR,
  cloudsOf,
  EARTH_AIR,
  EARTH_MASS,
  EARTH_RADIUS,
  GIGAYEAR,
  GRAVITY,
  RADIATION,
  SUN_MASS,
  SUN_RADIUS,
  saltedShare,
  starborn,
  starHeat,
  tracesOf,
  youngRadius,
} from "../src/physics.ts";
import { coverOf, pressOn, rockBedOf } from "../src/pour.ts";
import { probeOf } from "../src/probe.ts";
import { laidRun, SOLAR_NOW } from "../src/runs.ts";
import { RUNS } from "../src/solar.ts";
import { dwarfedOf } from "./picks.ts";
import { sketched } from "./systems.ts";
import { laidAs, planetOf, STEAM_DWARFED, type World } from "./worlds.ts";

const within = (value: number, wanted: number, share: number) =>
  Math.abs(value / wanted - 1) <= share;
const rocky = (iron: number) => ({ iron, rock: 1 - iron, ice: 0 });
const icy = (iron: number, ice: number) => ({ iron, rock: 1 - iron - ice, ice });

test("the water on the rock weighs what its layer weighs, on the Earth, on moons of ice and under a deep ocean", () => {
  const { bodies } = laidRun(RUNS.R0, SOLAR_NOW, 1);
  const worlds = (["Earth", "Europa", "Ganymede", "Titan"] as const).map((name) => {
    const made = bodies[name];
    assert.ok(made !== undefined, name);
    const { mass, iron, rock, ice, vent } = made;
    const water = ice * mass - (vent?.held ?? 0);
    return { name, mass, water, core: iron / (iron + rock) };
  });
  for (const { name, mass, water, core } of [
    ...worlds,
    { name: "a deep ocean", mass: EARTH_MASS, water: 0.5 * EARTH_MASS, core: 0.3 },
  ]) {
    const { radius } = solidOf(mass, {
      iron: core * (mass - water),
      rock: (1 - core) * (mass - water),
      ice: water,
    });
    const shells = 20000;
    let left = mass;
    let at = radius;
    let walked = 0;
    for (let shell = 0; shell < shells; shell++) {
      const face = 4 * Math.PI * at ** 2;
      walked += (GRAVITY * left * (water / shells)) / (at ** 2 * face);
      at -= water / shells / (denseAt("ice", walked) * face);
      left -= water / shells;
    }
    const weight = weightOf(water, mass - water, core);
    assert.ok(
      within(weight, walked, 0.01),
      `${name}: ${weight} Pa where its shells add to ${walked}`,
    );
    const bed = rockBedOf(mass, radius, name === "Earth", 0);
    const pressed = pressOn(water, mass, radius, core, bed);
    const covered = coverOf(water, mass, radius, bed);
    assert.ok(within(pressed * covered, weight, 1e-12), `${name}: ${pressed} Pa on its floor`);
  }
});

test("the Earth comes out with its size, its core, its pressure and its moment of inertia", () => {
  const earth = solidOf(5.97217e24, rocky(0.325));
  const [core, mantle] = earth.layers;
  assert.ok(within(earth.radius, 6.371e6, 0.005), `radius ${earth.radius}`);
  assert.equal(core.matter, "iron");
  assert.equal(mantle.matter, "rock");
  assert.ok(within(core.radius, 3.48e6, 0.005), `core ${core.radius}`);
  assert.ok(within(mantle.pressure, 135.75e9, 0.02), `under the rock ${mantle.pressure}`);
  assert.ok(within(earth.centre, 363.85e9, 0.02), `centre ${earth.centre}`);
  assert.ok(within(earth.turning, 0.3308, 0.01), `turning ${earth.turning}`);
});

test("rock, iron and water worlds are as wide as published models make them", () => {
  const listed: [share: ReturnType<typeof icy>, radii: number[]][] = [
    [rocky(1), [0.676, 0.823, 0.99]],
    [rocky(0.3), [0.823, 1.005, 1.22]],
    [rocky(0), [0.872, 1.067, 1.3]],
    [icy(0, 0.5), [1.039, 1.27, 1.54]],
  ];
  for (const [shares, radii] of listed) {
    [0.5, 1, 2].forEach((earths, index) => {
      const found = solidOf(earths * 5.9742e24, shares).radius / 6.371e6;
      assert.ok(within(found, radii[index], 0.01), `${JSON.stringify(shares)} ${earths}: ${found}`);
    });
  }
});

function turningMass(shares: ReturnType<typeof icy>, turns: number): number {
  let [low, high] = [1e20, 1e26];
  for (let cut = 0; cut < 60; cut++) {
    const middle = Math.sqrt(low * high);
    [low, high] = solidOf(middle, shares).centre < turns ? [middle, high] : [low, middle];
  }
  return low;
}

test("a body widens with its mass as the ice or the rock at its centre turns denser", () => {
  for (const [shares, turns] of [
    [icy(0, 1), 0.213e9],
    [icy(0, 1), 0.6708e9],
    [rocky(0), 23.83e9],
  ] as const) {
    const turning = turningMass(shares, turns);
    const radii = Array.from(
      { length: 201 },
      (_, at) => solidOf(turning * (1 + (at - 50) * 1e-5), shares).radius,
    );
    for (const [at, radius] of radii.slice(1).entries()) {
      assert.ok(radius > radii[at], `${turns} Pa, ${at}: ${radii[at]} to ${radius}`);
    }
  }
});

test("given balls of ice of the masses at which the ice at their centre turns denser are made at every age, each wider than the lighter one", () => {
  for (const turns of [0.213e9, 0.6708e9, 2.216e9]) {
    const turning = turningMass(icy(0, 1), turns);
    for (const age of [0.01, 0.3, 4.5]) {
      let last = 0;
      let within = 0;
      for (let step = -4; step <= 20; step++) {
        const earths = (turning * (1 + step * 5e-5)) / EARTH_MASS;
        const ball = probeOf({
          suns: 1,
          age: age * GIGAYEAR,
          light: 0.01,
          earths,
          kept: 1,
          beyond: true,
        });
        const label = `${turns} Pa at ${age}, ${step}: ${ball.radius} m after ${last}`;
        const above = solidOf(ball.mass, ball).centre / turns - 1;
        within += above > 0 && above < 1e-3 ? 1 : 0;
        assert.equal(ball.ice, 1, label);
        assert.ok(ball.radius > last && Number.isFinite(ball.heat), label);
        last = ball.radius;
      }
      assert.ok(within > 4, `${within} centres within a thousandth above ${turns} Pa`);
    }
  }
});

test("the solid bodies of the Sun come out at their size", () => {
  const bodies: [name: string, mass: number, shares: ReturnType<typeof icy>, radius: number][] = [
    ["Venus", 4.86731e24, rocky(0.325), 6.0518e6],
    ["Mars", 6.41691e23, rocky(0.24), 3.3895e6],
    ["Mercury", 3.30103e23, rocky(0.74), 2.4394e6],
    ["Moon", 7.3458e22, rocky(0.015), 1.7374e6],
    ["Ganymede", 1.48148e23, icy(0.06, 0.45), 2.6312e6],
    ["Callisto", 1.07566e23, icy(0, 0.5), 2.4103e6],
    ["Pluto", 1.30246e22, icy(0, 1 / 3), 1.1883e6],
  ];
  for (const [name, mass, shares, radius] of bodies) {
    const found = solidOf(mass, shares).radius;
    assert.ok(within(found, radius, 0.02), `${name} ${found / radius}`);
  }
  const moon = solidOf(7.3458e22, rocky(0.015));
  assert.ok(
    Math.abs(moon.layers[0].radius - 3.3e5) < 2e4,
    `core of the Moon ${moon.layers[0].radius}`,
  );
  assert.ok(within(moon.turning, 0.3931, 0.015), `turning of the Moon ${moon.turning}`);
  const mercury = solidOf(3.30103e23, rocky(0.74));
  assert.ok(
    within(mercury.layers[0].radius, 2.024e6, 0.03),
    `core of Mercury ${mercury.layers[0].radius}`,
  );
  assert.ok(Math.abs(mercury.turning - 0.346) < 0.009, `turning of Mercury ${mercury.turning}`);
});

test("a body holds the mass asked for, in layers that press less the higher they lie", () => {
  for (const mass of [1e17, 4e20, 2e22, 6e24, 3e25, 6e26]) {
    for (const shares of [rocky(0.3), rocky(0), icy(0.1, 0.5), icy(0, 1), icy(0.6, 0.2)]) {
      const label = `${mass} ${JSON.stringify(shares)}`;
      const found = solidOf(mass, shares);
      const held = found.layers.reduce((sum, layer) => sum + layer.mass, 0);
      assert.ok(within(held, mass, 1e-6), label);
      assert.ok(found.turning > 0.2 && found.turning < 0.4005, `${label} ${found.turning}`);
      assert.ok(Math.abs(found.layers[found.layers.length - 1].radius - found.radius) < 1, label);
      assert.equal(found.layers[0].pressure, found.centre, label);
      found.layers.slice(1).forEach((layer, index) => {
        assert.ok(layer.radius > found.layers[index].radius, label);
        assert.ok(layer.pressure < found.layers[index].pressure, label);
      });
    }
  }
});

test("a heavier body is wider and a body of more iron narrower", () => {
  let last = 0;
  for (let power = 15; power <= 26.5; power += 0.25) {
    const radius = solidOf(10 ** power, icy(0.2, 0.3)).radius;
    assert.ok(radius > last, `${power}`);
    last = radius;
  }
  for (const earths of [0.01, 1, 10]) {
    const mass = earths * EARTH_MASS;
    assert.ok(solidOf(mass, rocky(0.6)).radius < solidOf(mass, rocky(0.2)).radius);
    assert.ok(solidOf(mass, icy(0.2, 0.5)).radius > solidOf(mass, rocky(0.2)).radius);
  }
});

test("the width asked for alone is that of the interior, first and once it is kept", () => {
  for (const mass of [0, 1e15, 1e19, 1e22, 0.1 * EARTH_MASS, EARTH_MASS, 10 * EARTH_MASS]) {
    for (const shares of [rocky(0), rocky(0.3), icy(0.2, 0.01), icy(0.2, 0.4), icy(0, 1)]) {
      const alone = [solidWidth(mass, shares), solidWidth(mass, shares)];
      const { radius } = solidOf(mass, shares);
      assert.deepEqual(alone, [radius, radius], `${mass} kg`);
    }
  }
});

test("a small body is one mix and a round one lies in layers", () => {
  const lump = solidOf(1e19, icy(0.2, 0.4));
  assert.deepEqual(
    lump.layers.map(({ matter }) => matter),
    ["blend"],
  );
  assert.ok(Math.abs(lump.turning - 0.4) < 1e-3);
  const round = solidOf(1e22, icy(0.2, 0.4));
  assert.deepEqual(
    round.layers.map(({ matter }) => matter),
    ["iron", "rock", "ice"],
  );
  assert.ok(round.turning < 0.35);
  assert.deepEqual(
    solidOf(1e19, icy(0, 1)).layers.map(({ matter }) => matter),
    ["ice"],
  );
});

test("what a body is made of is read back from its physics, and a star has no such layers", () => {
  const shares = { ...rocky(0.3), gas: 0 };
  const radius = radiusOf(EARTH_MASS, shares);
  const world = {
    mass: EARTH_MASS,
    radius,
    ...shares,
    heat: 288,
    glow: 0,
    day: 86164,
    age: 1.4e17,
  };
  const inside = interiorOf(world);
  assert.ok(inside !== null && within(inside.radius, radius, 1e-12));
  assert.ok(within(turningOf(world), 0.33, 0.02));
  const love =
    (3 * bulgeOf(world) * 6.674e-11 * world.mass * world.day ** 2) /
    (4 * Math.PI ** 2 * radius ** 5);
  assert.ok(love > 0.9 && love < 0.97, `love ${love}`);
  assert.ok(within(flatOf(world), 1 / 298.3, 0.05), `flat ${1 / flatOf(world)}`);
  assert.ok(within(EARTH_RADIUS, radius, 0.01));
  const star = { mass: SUN_MASS, radius: SUN_RADIUS, ...rocky(0), rock: 0, gas: 1, heat: 5772 };
  assert.equal(interiorOf({ ...star, glow: 3.828e26 }), null);
});

const JUPITER = 1.898125e27;
const SATURN = 5.68317e26;
const JUPITER_WIDE = 7.1492e7;
const cored = (iron: number, rock: number, ice: number) => ({
  iron,
  rock,
  ice,
  gas: 1 - iron - rock - ice,
});
const GAS = cored(0, 0, 0);

test("the adiabats are those of the published tables where they start", () => {
  const at = (traced: typeof HYDROGEN_ADIABATS, row: number, pascals: number) =>
    traced.density[row][Math.round((pascals - traced.pressure.from) / traced.pressure.step)];
  assert.ok(Math.abs(at(HYDROGEN_ADIABATS, 6, 5) - 1e4 * Math.log10(0.17703)) < 5);
  assert.ok(Math.abs(at(HYDROGEN_ADIABATS, 14, 5) - 1e4 * Math.log10(0.028072)) < 5);
  assert.ok(Math.abs(at(WATER_ADIABATS, 0, 9) - 1e4 * Math.log10(1377.2)) < 10);
  assert.ok(Math.abs(at(WATER_ADIABATS, 7, 9) - 1e4 * Math.log10(912.5)) < 10);
  for (const traced of [HYDROGEN_ADIABATS, WATER_ADIABATS]) {
    const start = Math.round((traced.at - traced.pressure.from) / traced.pressure.step);
    traced.density.forEach((row, index) => {
      const warm = traced.warmth.from + traced.warmth.step * index;
      assert.ok(Math.abs(traced.heat[index][start] * traced.fine - warm) < 2e-3, `row ${index}`);
      row.forEach((dense, step) => {
        assert.ok(step === 0 || dense >= row[step - 1], `row ${index} step ${step}`);
      });
    });
  }
});

test("rock that turns over warms downward by the published adiabat of the Earth and its steps", () => {
  const potential = 1646 / rockHeatAt(1, 1.5e9);
  assert.ok(Math.abs(potential - 1619) < 5, `${potential} K at rest`);
  for (const [pressure, heat, most] of [
    [7.1, 1726, 4],
    [12.6, 1788, 4],
    [14.1, 1863, 4],
    [17.1, 1892, 4],
    [18.7, 1950, 4],
    [22.6, 1987, 4],
    [25.2, 1976, 4],
    [47.8, 2158, 10],
    [86.9, 2394, 10],
    [119, 2541, 10],
    [130.4, 2587, 60],
  ]) {
    const warm = rockHeatAt(potential, pressure * 1e9);
    assert.ok(Math.abs(warm - heat) < most, `${warm} K at ${pressure} GPa`);
  }
});

test("rock warms downward in every phase and steps by its latent heat alone between two", () => {
  let above = 1;
  for (let pressure = 0.05; pressure < 3000; pressure *= 1.01) {
    const under = rockHeatAt(1, pressure * 1e9);
    assert.ok(under > above * 0.983 && under < above * 1.04, `${pressure} GPa`);
    const stepped = [13.35, 17.9, 23.83, 120.1].some(
      (border) => border <= pressure && border > pressure / 1.01,
    );
    assert.ok(stepped || (under > above && under < above * 1.005), `${pressure} GPa`);
    above = under;
  }
});

test("Jupiter and Saturn come out with their size, their air and their weight within", async (t) => {
  assert.ok(within((7.49 / RADIATION) ** 0.25, 107, 0.01), "laid at the heat measured");
  const jupiter = bodyOf(JUPITER, cored(0.01, 0.015, 0.015), 107, 102.5);
  assert.ok(within(jupiter.radius, 6.9911e7, 0.02), `radius ${jupiter.radius}`);
  await t.test(
    "Jupiter is as warm at one bar as measured",
    {
      todo: "it comes to 156 K, as the still layer has the metals of the Sun: issue #538, gas-cooling.md",
    },
    () => assert.ok(Math.abs(jupiter.skin - 166) < 3, `one bar ${jupiter.skin}`),
  );
  assert.ok(within(jupiter.turning, 0.276, 0.04), `turning ${jupiter.turning}`);
  const [metal, gas] = jupiter.layers.slice(-2);
  assert.deepEqual([metal.matter, gas.matter], ["metal", "gas"]);
  assert.ok(within(gas.pressure, 140e9, 1e-6), `metal from ${gas.pressure}`);
  assert.ok(metal.radius > 0.83 * jupiter.radius && metal.radius < 0.9 * jupiter.radius);
  const saturn = bodyOf(SATURN, cored(0.03, 0.06, 0.09), 77.2, 81.3);
  assert.ok(within(saturn.radius, 5.8232e7, 0.03), `radius ${saturn.radius}`);
  assert.ok(Math.abs(saturn.skin - 134) < 12, `one bar ${saturn.skin}`);
  assert.ok(within(saturn.turning, 0.234, 0.04), `turning ${saturn.turning}`);
  const coreless = bodyOf(JUPITER, GAS, 107, 78);
  await t.test(
    "a Jupiter without a core is as wide as published",
    {
      todo: "it comes out 3.8 percent narrower than in Fortney and others (2007), under the same cool still layer: issue #538, gas-cooling.md",
    },
    () => assert.ok(within(coreless.radius / JUPITER_WIDE, 1.019, 0.035), `${coreless.radius}`),
  );
});

test("brown dwarfs and giants are as wide as cooling models make them", async (t) => {
  const listed = [
    [0.001, 111, 1.006],
    [0.001, 169, 1.053],
    [0.001, 310, 1.175],
    [0.001, 518, 1.315],
    [0.005, 238, 1.053],
    [0.005, 596, 1.2],
    [0.01, 334, 1.02],
    [0.01, 931, 1.182],
    [0.019, 476, 0.949],
    [0.038, 780, 0.853],
    [0.038, 1213, 0.923],
    [0.058, 1141, 0.804],
  ];
  const held = ([suns, heat, wide]: number[]) => {
    const found = bodyOf(suns * 1.98841e30, GAS, heat).radius / JUPITER_WIDE;
    assert.ok(within(found, wide, 0.04), `${suns} suns at ${heat} K: ${found} against ${wide}`);
  };
  for (const row of listed) {
    held(row);
  }
  for (const row of [
    [0.001, 657, 1.391],
    [0.001, 930, 1.566],
  ]) {
    await t.test(
      `a Jupiter of ${row[1]} K`,
      {
        todo: "a Jupiter of 1 to 4 million years comes out 5 to 7 percent wider than in Marley and others (2021): issue #566, gas-bodies.md",
      },
      () => held(row),
    );
  }
  const hot = bodyOf(0.038 * 1.98841e30, GAS, 2183).radius / JUPITER_WIDE;
  assert.ok(hot > 1 && hot < 1.242, `a hot young dwarf ${hot}`);
});

test("a thin wrap of gas stands as high as published models have it", () => {
  const listed = [
    [5.5, 0.01, 2.13],
    [5.5, 0.05, 2.86],
    [8.5, 0.01, 2.25],
    [8.5, 0.05, 2.95],
  ];
  for (const [earths, gas, wide] of listed) {
    const mass = earths * 5.972e24;
    const inner = 107 * (mass / JUPITER) ** 0.25 * 0.45 ** 0.3;
    const shares = { iron: (1 - gas) / 3, rock: (2 * (1 - gas)) / 3, ice: 0, gas };
    const found = bodyOf(mass, shares, inner, 449).radius / 6.371e6;
    assert.ok(within(found, wide, 0.05), `${earths} earths, ${gas} of gas: ${found}`);
  }
});

test("a giant swells under a near star, and a light one more", () => {
  const shares = cored(0, 0.0158, 0.0158);
  const far = bodyOf(JUPITER, shares, 107, 100).radius;
  const near = bodyOf(JUPITER, shares, 107, 1261).radius / far;
  assert.ok(within(near * (far / 6.9911e7), 1.27, 0.03), `near ${near}`);
  const light = bodyOf(0.5 * JUPITER, shares, 90, 1300).radius;
  assert.ok(light / bodyOf(0.5 * JUPITER, shares, 90, 100).radius > near);
  const cool = bodyOf(JUPITER, shares, 107, 600).radius / far;
  assert.ok(cool > 1 && cool < 1.1, `cool ${cool}`);
  assert.ok(bodyOf(JUPITER, shares, 0, 0).radius < far);
});

test("a young giant lit far beyond its own heat swells smoothly and never shrinks", () => {
  const shares = cored(0, 0.0165, 0);
  const lits = [300, 1000, 1500, 2000, 2300, 2600, 3000, 3500];
  const widths = lits.map((lit) => bodyOf(JUPITER, shares, 1100, lit).radius / 6.9911e7);
  for (const [index, width] of widths.entries()) {
    assert.ok(width > 1.4 && width < 25, `${lits[index]} K ${width}`);
  }
  const old = bodyOf(JUPITER, shares, 160, 3500).radius / 6.9911e7;
  assert.ok(old > 1.3 && old < 2.2, `an old giant at 3500 K ${old}`);
});

test("a planet in gas narrows smoothly as it cools wherever its gas is held", async (t) => {
  const wrap = (gas: number) => ({ iron: 0.3 * (1 - gas), rock: 0.7 * (1 - gas), ice: 0, gas });
  type Wrap = ReturnType<typeof wrap>;
  const cooled = (mass: number, shares: Wrap, lit: number, most: number, steep = false) => {
    const wide = (inner: number) => bodyOf(mass * EARTH_MASS, shares, inner, lit).radius;
    const even = (warm: number, cool: number, halvings = 6): boolean => {
      const middle = Math.sqrt(warm * cool);
      const half = Math.log(wide(warm) / wide(middle)) / Math.log(wide(warm) / wide(cool));
      if (halvings === 0) {
        return true;
      }
      const split = half < 0.7 && half > 0.3;
      return split && even(warm, middle, halvings - 1) && even(middle, cool, halvings - 1);
    };
    let before: number | null = null;
    let held = 0;
    for (let inner = 400; inner > 20; inner *= 0.99) {
      const now = bodyOf(mass * EARTH_MASS, shares, inner, lit);
      const label = `${mass} Earths, ${shares.gas} of gas, lit ${lit} K at ${inner} K`;
      if (before !== null) {
        assert.ok(now.held, `${label}: held once and not when cooler`);
        const fall = Math.log(before / now.radius);
        assert.ok(fall > -1e-3, `${label}: widens by ${-fall}`);
        const smooth = fall < most || (steep && even(inner / 0.99, inner));
        assert.ok(smooth, `${label}: narrows by ${fall}`);
      }
      before = now.held ? now.radius : null;
      held += now.held ? 1 : 0;
    }
    return held;
  };
  assert.ok(cooled(4.31, { iron: 0.267, rock: 0.668, ice: 0.02, gas: 0.045 }, 538, 0.03) > 250);
  assert.ok(cooled(4.2, { iron: 0.32, rock: 0.655, ice: 0, gas: 0.025 }, 538, 0.03) > 250);
  assert.ok(cooled(1.512, { iron: 0.163, rock: 0.327, ice: 0.41, gas: 0.1 }, 141.65, 0.03) > 150);
  let held = 0;
  for (const mass of [2, 8, 16]) {
    for (const lit of [100, 900]) {
      held += cooled(mass, wrap(0.03), lit, 0.1);
    }
  }
  held += cooled(2, wrap(0.3), 100, 0.1) + cooled(2, wrap(0.3), 900, 0.1);
  held += cooled(8, wrap(0.3), 100, 0.1, true) + cooled(8, wrap(0.3), 900, 0.1);
  held += cooled(16, wrap(0.3), 100, 0.1, true);
  await t.test(
    "16 Earths with much gas under a near star",
    {
      todo: "a second, narrower width appears at 276 K inside and the planet falls to it at once: gas-cooling.md",
    },
    () => assert.ok(cooled(16, wrap(0.3), 900, 0.1, true) > 200),
  );
  assert.ok(held > 2000, `${held} readings with their gas held`);
});

test("gas under the light of a very hot star has a width", () => {
  for (const [mass, own, lit] of [
    [32.6, 2618, 13507],
    [5.3, 2618, 6122],
    [0.65, 719, 9000],
  ]) {
    const { radius } = bodyOf(mass * JUPITER, cored(0.005, 0.015, 0.015), own, lit);
    assert.ok(radius > JUPITER_WIDE, `${mass} Jupiters lit to ${lit} K: ${radius}`);
  }
});

test("gas no width holds is told apart", () => {
  const shares = { iron: 0.21, rock: 0.49, ice: 0, gas: 0.3 };
  assert.equal(bodyOf(EARTH_MASS, shares, 300, 900).held, false);
  assert.equal(bodyOf(8 * EARTH_MASS, shares, 50, 300).held, true);
  assert.equal(solidOf(EARTH_MASS, shares).held, true);
});

test("gas that lies deep makes a body one of gas, and thin air leaves it its ground", () => {
  const rock = { iron: 0.3, rock: 0.7, ice: 0 };
  const ground = solidOf(5 * EARTH_MASS, rock).radius;
  const weight = (share: number) =>
    (GRAVITY * (5 * EARTH_MASS) ** 2 * share) / (4 * Math.PI * ground ** 4);
  const thin = { iron: 0.3 * (1 - 1e-5), rock: 0.7 * (1 - 1e-5), ice: 0, gas: 1e-5 };
  assert.ok(weight(1e-5) < 1e8 && !wrapped({ mass: 5 * EARTH_MASS, ...thin }));
  assert.ok(within(radiusOf(5 * EARTH_MASS, thin, 40, 300), ground, 1e-4));
  const deep = { iron: 0.3 * 0.99, rock: 0.7 * 0.99, ice: 0, gas: 0.01 };
  assert.ok(weight(0.01) > 1e8 && wrapped({ mass: 5 * EARTH_MASS, ...deep }));
  const wide = bodyOf(5 * EARTH_MASS, deep, 40, 300);
  assert.ok(wide.radius > 1.2 * ground && wide.radius < 2 * ground, `${wide.radius / ground}`);
  assert.deepEqual(
    wide.layers.map(({ matter }) => matter),
    ["iron", "rock", "gas"],
  );
  assert.ok(wide.layers[1].radius < ground, "the weight of the gas presses the rock");
});

const GIVEN_GIANTS: World = {
  label: "planets of 318, 95 and 17 Earths at 5.2, 9.6 and 30 AU",
  age: 4.5 * GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [
          { orbit: 5.2, mass: 318, gas: 0.93 },
          { orbit: 9.6, mass: 95, gas: 0.8 },
          { orbit: 30, mass: 17, gas: 0.15 },
        ].map(({ orbit, mass, gas }) => ({
          orbit: orbit * ASTRONOMICAL_UNIT,
          mass: mass * EARTH_MASS,
          made: { gas },
          moons: [],
        })),
      },
    ],
  },
};

test("the inside of a body in gas is read back from what the system keeps of it", () => {
  const seen = { given: 0, made: 0 };
  const systems = [
    { from: "given" as const, label: GIVEN_GIANTS.label, bodies: laidAs(GIVEN_GIANTS).bodies },
    ...Array.from({ length: 16 }, (_, at) => ({
      from: "made" as const,
      label: `seed ${at + 1}`,
      bodies: sketched(at + 1, { star: null }).bodies,
    })),
  ];
  for (const { from, label, bodies } of systems) {
    for (const { physics, name } of bodies) {
      if (!wrapped(physics) || (starborn(physics) && physics.mass >= 0.075 * SUN_MASS)) {
        continue;
      }
      const inner = starHeat(physics.glow, physics.radius);
      const lit = Math.max(0, physics.heat ** 4 - inner ** 4) ** 0.25;
      const found = bodyOf(physics.mass, physics, inner, lit);
      const width = Math.max(found.radius, youngRadius(physics.mass, physics.age));
      assert.ok(within(width, physics.radius, 5e-3), `${label}, ${name}`);
      const inside = interiorOf(physics);
      assert.ok(inside !== null && inside.skin > 0 && inside.radius === physics.radius);
      assert.ok(inside.held, `${label}, ${name} holds its gas`);
      assert.equal(inside.layers[inside.layers.length - 1].matter, "gas");
      assert.equal(turningOf(physics), 0.25);
      seen[from] += 1;
    }
  }
  assert.ok(seen.given === 3 && seen.made > 0, `bodies in gas ${JSON.stringify(seen)}`);
});

const DWARF_READS = [-3e-6, 1e-9, 1e-7, 2e-6].map((offset) => offset * GIGAYEAR);

test("a steam world read just after the last step of its past cools with its white dwarf", () => {
  const old = laidAs(STEAM_DWARFED);
  const born = dwarfedOf(planetOf(old), old);
  assert.ok(born !== null, `${STEAM_DWARFED.label}: no steam when it does`);
  const groundAt = (offset: number) => {
    const system = laidAs(STEAM_DWARFED, born + offset);
    for (const each of system.bodies) {
      const { heat } = each.physics;
      assert.ok(Number.isFinite(heat) && heat > 0, `${each.name} ${heat}`);
    }
    const { physics } = planetOf(system);
    assert.ok(physics.air > 0);
    return physics.heat;
  };
  const [before, read, soon, after] = DWARF_READS.map(groundAt);
  assert.ok(before >= read && read > soon && soon > after, `${before} ${read} ${soon} ${after}`);
});

test("giants hold the ammonia and the hydrogen sulfide measured under their clouds within 2.2 times", () => {
  const measured: [name: string, earths: number, ammonia: number, sulfide: number][] = [
    ["Jupiter", 317.8, 4.07e-4, 8e-5],
    ["Uranus", 14.54, 1.7e-4, 8.7e-4],
    ["Neptune", 17.15, 4.7e-4, 1.3e-3],
  ];
  for (const [name, earths, ammonia, sulfide] of measured) {
    const made = tracesOf(earths * EARTH_MASS);
    for (const share of [made.ammonia / ammonia, made.sulfide / sulfide]) {
      assert.ok(share > 1 / 2.2 && share < 2.2, `${name}: ${share} of what is measured`);
    }
  }
});

test("ammonia and hydrogen sulfide bind one to one until their vapors press as their salt lets them", () => {
  const pressing = (heat: number) => 10 ** (14.82 - 4705 / heat);
  for (const [ammonia, sulfide] of [
    [3e-4, 6e-5],
    [3e-4, 3e-4],
    [3e-4, 1.5e-3],
  ]) {
    const least = Math.min(ammonia, sulfide);
    for (const [heat, bars] of [
      [140, 1],
      [200, 3],
      [230, 20],
      [260, 40],
    ]) {
      const bound = saltedShare(ammonia, sulfide, heat, bars * BAR);
      const press = (ammonia - bound) * (sulfide - bound) * ((bars * BAR) / EARTH_AIR) ** 2;
      const label = `${ammonia} and ${sulfide} at ${heat} K and ${bars} bar: ${bound}`;
      assert.ok(bound >= 0 && bound <= least, label);
      assert.ok(bound === 0 ? press <= pressing(heat) : press < 1.001 * pressing(heat), label);
    }
    assert.ok(saltedShare(ammonia, sulfide, 140, BAR) > 0.999 * least);
    assert.equal(saltedShare(ammonia, sulfide, 400, BAR), 0);
  }
});

test("a giant names the cloud that stands highest, of methane, sulfide, ammonia, their salt or water", () => {
  const { bodies } = laidRun(RUNS.R0, SOLAR_NOW, 1);
  const named = (name: "Jupiter" | "Uranus", heat: number) => {
    const physics = bodies[name];
    return physics && cloudsOf({ ...physics, heat });
  };
  assert.equal(named("Uranus", 58), "methane");
  assert.equal(named("Uranus", 100), "hydrogen sulfide");
  assert.equal(named("Uranus", 150), "ammonium hydrosulfide");
  assert.equal(named("Jupiter", 124), "ammonia");
  assert.equal(named("Jupiter", 180), "ammonium hydrosulfide");
  assert.equal(named("Jupiter", 250), "water");
  assert.equal(named("Jupiter", 600), "none");
});

const COOLING_READS = [1e-9, 2e-7].map((offset) => offset * GIGAYEAR);

const COOLED_LATE =
  "at 1 year and at 200 after the star of 2.5 Suns becomes a white dwarf the ground and some 50 bar of steam are the same, and all that steam falls at once, near 310 years at 20 AU and 230 at 30, when the light it lacks has taken the heat of it all: issue #468, steam.md";

const COOLED = [
  { orbit: 20, todo: COOLED_LATE },
  { orbit: 30, todo: COOLED_LATE },
  { orbit: 50, todo: false },
  { orbit: 74, todo: false },
];

test("a steam world rains out its steam while it cools under its white dwarf", async (t) => {
  const suns = 2.5;
  const dies = Math.max(...bornMarks(suns * SUN_MASS));
  for (const { orbit, todo } of COOLED) {
    const [first, last] = COOLING_READS.map(
      (offset) =>
        probeOf({ suns, age: dies + offset, orbit, earths: 0.342, kept: 1e-4, marked: true }).air,
    );
    assert.ok(first > 1e6, `${first} Pa of steam at ${orbit} AU as the star dies`);
    await t.test(`at ${orbit} AU`, { todo }, () => {
      assert.ok(last < first / 2, `${first} ${last}`);
    });
  }
});

test("a solid body ends at its ground under steam too, however near its gas comes to an envelope", () => {
  const widthWith = (gas: number) =>
    probeOf({
      suns: 1,
      age: 4.5 * GIGAYEAR,
      orbit: 0.3,
      earths: 1.6,
      kept: 0.015,
      beyond: true,
      gas,
    });
  const thin = widthWith(3e-4);
  assert.ok(thin.heat > 1500 && thin.ice > 5e-3, `${thin.ice} of water at ${thin.heat} K`);
  for (const gas of [5e-4, 5.7e-4, 5.8e-4, 5.9e-4]) {
    const { radius } = widthWith(gas);
    assert.ok(Math.abs(radius / thin.radius - 1) < 1e-3, `${radius} with ${gas} of gas`);
  }
});
