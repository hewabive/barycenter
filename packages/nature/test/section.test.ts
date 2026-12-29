import assert from "node:assert/strict";
import { test } from "node:test";
import {
  denseAt,
  groundedShares,
  interiorOf,
  radiusOf,
  SOLIDUS_REACH,
  solidusAt,
  wrapped,
} from "../src/interior.ts";
import { waterFrozen } from "../src/oxygen.ts";
import {
  BAR,
  EARTH_MASS,
  GIGAYEAR,
  JUPITER_MASS,
  lifeOf,
  RADIATION,
  SUN_MASS,
  starHeat,
} from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";
import { type Section, sectionOf } from "../src/section.ts";
import { createSystem } from "../src/stub.ts";
import type { Physics } from "../src/types.ts";

const AGE = 4.567 * GIGAYEAR;
const between = (value: number, least: number, most: number) => value >= least && value <= most;

function made(mass: number, iron: number, ice: number, heat: number, gas = 0): Physics {
  const shares = { iron, rock: 1 - iron - ice - gas, ice, gas };
  return {
    lost: 0,
    mass,
    radius: radiusOf(mass, shares),
    ...shares,
    heat,
    coldest: heat,
    hottest: heat,
    glow: 0,
    light: 0,
    air: 0,
    gases: [],
    life: 0,
    vigor: 0.5,
    age: AGE,
    orbit: 1.5e11,
    stretch: 0,
    year: 3e7,
    day: 1e5,
    disks: [],
  };
}

function star(suns: number, age: number): Physics {
  const life = lifeOf(suns * SUN_MASS, age);
  return {
    ...made(SUN_MASS, 0, 0, 0),
    iron: 0,
    rock: 0,
    ice: 0,
    gas: 1,
    mass: life.mass,
    radius: life.radius,
    glow: life.glow,
    heat: starHeat(life.glow, life.radius),
    age,
  };
}

function cut(physics: Physics, host: Physics | null = null): Section {
  const section = sectionOf(physics, host);
  assert.ok(section !== null);
  section.zones.forEach((zone, index) => {
    assert.equal(zone.inner, section.zones[index - 1]?.outer ?? 0, `zone ${index} starts`);
    assert.ok(zone.outer > zone.inner, `zone ${index} has width`);
  });
  assert.equal(section.zones[section.zones.length - 1].outer, section.radius);
  return section;
}

test("the Earth is cut into a solid and a molten core, a mantle that turns over and a lid", () => {
  const system = createSystem(1);
  const home = system.bodies[system.home].physics;
  const shares = { iron: 0.325, rock: 0.675 - home.ice, ice: home.ice, gas: 0 };
  const earth = {
    ...home,
    ...shares,
    mass: EARTH_MASS,
    radius: radiusOf(EARTH_MASS, shares),
    age: AGE,
  };
  const { zones } = cut(earth, system.bodies[0].physics);
  const [inner, outer] = zones;
  assert.ok(inner.stuff === "iron" && inner.solid, "inner core");
  assert.ok(between(inner.outer, 1.1e6, 1.35e6), `inner core to ${inner.outer}`);
  assert.ok(outer.stuff === "iron" && !outer.solid && outer.stirred, "outer core");
  assert.deepEqual(
    zones.filter(({ stuff }) => stuff === "rock").map(({ form, stirred }) => [form, stirred]),
    [
      ["lower", true],
      ["transition", true],
      ["upper", true],
      ["upper", false],
    ],
  );
  const lid = zones.find(({ stuff, stirred }) => stuff === "rock" && !stirred);
  assert.ok(lid !== undefined && between(lid.outer - lid.inner, 5e4, 1.5e5), "lid");
});

test("Ganymede keeps a sea between its ice and the ice that meets water under it", () => {
  const { zones } = cut(made(1.48148e23, 0.06, 0.45, 110));
  const order = zones.map(({ stuff, form }) => (form === null ? stuff : `${stuff} ${form}`));
  const sea = order.indexOf("sea");
  assert.ok(sea > 0, order.join(", "));
  assert.equal(order[sea + 1], "ice Ih");
  assert.equal(order[sea - 1], "ice V");
  assert.ok(
    order.slice(0, sea).some((name) => name === "ice VI"),
    order.join(", "),
  );
});

test("an open sea ends where water as warm as its ground meets its ice, never on ice II", async (t) => {
  const under = (heat: number, ice = 0.5, air = 1e5) => {
    const { zones } = cut({ ...made(0.45 * EARTH_MASS, 0.1, ice, heat), air });
    const sea = zones.findIndex(({ stuff }) => stuff === "sea");
    assert.equal(sea, zones.length - 1, `${heat} K: the sea is on top`);
    const [floor, ground] = [zones[sea], zones[sea - 1]];
    return { foot: floor.pressure ?? 0, below: `${ground.stuff} ${ground.form}`, zones };
  };
  for (const [heat, frozen] of [
    [300, 996.1e6],
    [351, 2101.1e6],
  ]) {
    await t.test(`a sea at ${heat} K`, () => {
      const { foot, below } = under(heat);
      assert.ok(Math.abs(foot / waterFrozen(heat) - 1) < 1e-9, `${foot}`);
      assert.ok(Math.abs(foot / frozen - 1) < 1e-3, `${foot}`);
      assert.equal(below, "ice VI");
    });
  }
  await t.test("a cold sea", () => {
    const { foot, below } = under(275);
    assert.ok(foot > 632.4e6 && foot < 670.8e6, `${foot}`);
    assert.equal(below, "ice VI");
  });
  await t.test("a sea over 375 K", () => {
    const { below, zones } = under(376, 0.5, 2e5);
    assert.equal(below, "rock transition");
    assert.ok(zones.every(({ stuff }) => stuff !== "ice"));
  });
  await t.test("a sea of little water", () => {
    const { foot, below } = under(300, 0.02);
    assert.ok(foot < waterFrozen(300), `${foot}`);
    assert.equal(below.split(" ")[0], "rock");
  });
});

test("Jupiter has a metal of hydrogen under its gas and a core of heavier stuff", () => {
  const jupiter = { ...made(JUPITER_MASS, 0.01, 0.02, 124, 0.95), radius: 6.99e7 };
  const { zones } = cut(jupiter);
  const metal = zones.find(({ stuff }) => stuff === "metal");
  assert.ok(metal !== undefined);
  assert.ok(metal.stirred);
  assert.ok(between(metal.outer / jupiter.radius, 0.75, 0.9), `metal to ${metal.outer}`);
  assert.equal(zones[zones.length - 1].stuff, "gas");
  assert.ok(zones.every(({ heat }) => heat !== null && heat > 0));
});

const inGas = (earths: number, gas: number, inner: number, lit: number) => {
  const mass = earths * EARTH_MASS;
  const body = made(mass, 0.3 * (1 - gas), 0, 0, gas);
  const radius = radiusOf(mass, body, inner, lit);
  const glow = 4 * Math.PI * radius ** 2 * RADIATION * inner ** 4;
  const physics = { ...body, radius, glow, heat: (inner ** 4 + lit ** 4) ** 0.25 };
  assert.ok(wrapped(physics));
  return cut(physics).zones;
};

const UNDER_HYDROGEN = { suns: 1, age: 4.5 * GIGAYEAR, earths: 0.26, kept: 0.44, beyond: true };

const laidIn = (physics: Physics) =>
  (interiorOf(physics)?.layers ?? []).reduce((sum, { mass }) => sum + mass, 0);

const wholeBy = (physics: Physics) => {
  const { mass } = groundedShares(physics);
  const aloft = wrapped(physics) ? 0 : physics.mass - mass + physics.gas * physics.mass;
  return (laidIn(physics) + aloft) / physics.mass;
};

test("a small icy body under 900 and 998 bar of hydrogen is cut into a sea under its air, and under 1002 into water under its gas, with all its mass laid once, whether its inside has parted or not", async (t) => {
  for (const parted of [1, 0.5, 0]) {
    for (const [bar, gas] of [
      [900, 0.0048614],
      [998, 0.0053875],
      [1002, 0.0054089],
    ]) {
      await t.test(`${bar} bar, ${parted} of it parted`, () => {
        const physics = probeOf({ ...UNDER_HYDROGEN, orbit: 30, gas, parted });
        const section = cut(physics);
        const stuffs = section.zones.map(({ stuff }) => stuff);
        const wraps = bar > 1000;
        assert.equal(wrapped(physics), wraps);
        assert.equal(stuffs.includes("gas"), wraps, `${stuffs}`);
        assert.equal(stuffs.at(-1), wraps ? "gas" : "air");
        assert.ok(wraps || Math.abs(physics.air / BAR / bar - 1) < 2e-3, `${physics.air / BAR}`);
        assert.ok(wraps || stuffs.at(-2) === "sea", `${stuffs}`);
        assert.ok(Math.abs(wholeBy(physics) - 1) < 1e-6, `${wholeBy(physics)} of its mass`);
      });
    }
  }
});

test("a body whose water is all steam over hot rock has no layer of the hydrogen in that steam", () => {
  const steamy = probeOf({
    ...UNDER_HYDROGEN,
    earths: 0.4,
    kept: 0.31,
    iron: 0.25,
    orbit: 0.5,
    gas: 0.002,
  });
  const { mass, shares } = groundedShares(steamy);
  assert.ok(!wrapped(steamy) && mass < 0.8 * steamy.mass, `${mass / steamy.mass} lies`);
  assert.ok(wrapped({ mass, ...shares }), "what lies would be wrapped by as much gas");
  const { layers } = interiorOf(steamy) ?? { layers: [] };
  assert.deepEqual(
    layers.map(({ matter }) => matter),
    ["iron", "rock"],
  );
  assert.equal(layers[1].radius, steamy.radius);
  assert.ok(Math.abs(wholeBy(steamy) - 1) < 1e-6, `${wholeBy(steamy)} of its mass`);
});

test("rock and iron under gas warm downward, and rock is molten where it is over its solidus", async (t) => {
  const seen = { molten: 0, solid: 0, uncharted: 0 };
  for (const [earths, gas, inner, lit] of [
    [2, 0.004, 40, 150],
    [2, 0.004, 60, 500],
    [3.84, 0.0014, 60, 900],
    [3.84, 0.01, 60, 900],
    [6, 0.03, 60, 300],
    [8, 0.05, 100, 700],
  ]) {
    await t.test(`${earths} Earths with ${gas} of gas lit to ${lit} K`, () => {
      const zones = inGas(earths, gas, inner, lit);
      const hard = zones.filter(({ stuff }) => stuff === "rock" || stuff === "iron");
      hard.forEach((zone, index) => {
        const { heat, top, pressure } = zone;
        const above = zones[zones.indexOf(zone) + 1];
        assert.ok(heat !== null && top !== null && pressure !== null && above.pressure !== null);
        const thinning = denseAt("rock", 7.1e9) / denseAt("rock", 0);
        assert.ok(heat >= top * thinning, `${heat} K under ${top}`);
        assert.ok(Math.abs(top / (above.heat ?? 0) - 1) < 0.12, `${top} K under ${above.heat}`);
        if (zone.stuff !== "rock") {
          return;
        }
        assert.ok(index > 0);
        const middle = (pressure + above.pressure) / 2;
        if (zone.uncharted) {
          seen.uncharted += 1;
          assert.ok(above.pressure >= SOLIDUS_REACH * (1 - 1e-9) && zone.solid);
          assert.ok(top > solidusAt(SOLIDUS_REACH));
        } else if (zone.solid) {
          seen.solid += 1;
          assert.ok(top < solidusAt(Math.min(above.pressure, SOLIDUS_REACH)) + 1);
        } else {
          seen.molten += 1;
          assert.ok(zone.stirred && zone.form === null);
          assert.ok(pressure <= SOLIDUS_REACH * (1 + 1e-9));
          assert.ok((heat + top) / 2 > solidusAt(middle) - 50);
        }
      });
    });
  }
  assert.ok(seen.molten > 0 && seen.solid > 0 && seen.uncharted > 0, JSON.stringify(seen));
});

test("the Sun burns within the quarter of its radius that Model S gives", () => {
  const sun = cut(star(1, AGE));
  const [still, stirred] = sun.zones;
  assert.ok(!still.stirred && stirred.stirred);
  assert.ok(between(still.outer / sun.radius, 0.7, 0.74), `still to ${still.outer}`);
  const [fire] = sun.fires;
  assert.equal(fire.fuel, "hydrogen");
  assert.ok(between(fire.outer / sun.radius, 0.235, 0.275), `burns to ${fire.outer}`);
});

test("a heavy star is stirred at its centre and a giant burns in a shell around its helium", () => {
  const heavy = cut(star(10, 0.01 * GIGAYEAR));
  assert.ok(heavy.zones[0].stirred && heavy.zones[0].stuff === "hydrogen");
  assert.ok(heavy.fires[0].outer <= heavy.zones[0].outer);
  const giant = cut(star(1, 11.3 * GIGAYEAR));
  assert.equal(giant.zones[0].stuff, "helium");
  assert.ok(giant.zones[0].outer < 0.01 * giant.radius);
  assert.ok(giant.fires.some(({ fuel, inner }) => fuel === "hydrogen" && inner > 0));
});

test("remnants have the layers of white dwarfs and neutron stars, and a black hole none", () => {
  const dwarf = cut(star(2, 3 * GIGAYEAR));
  assert.deepEqual(
    dwarf.zones.map(({ stuff }) => stuff),
    ["carbon", "helium", "hydrogen"],
  );
  const pulsar = cut(star(12, 0.1 * GIGAYEAR));
  const crust = pulsar.zones[1];
  assert.equal(crust.stuff, "crust");
  assert.ok(between(crust.outer - crust.inner, 300, 1500), `crust ${crust.outer - crust.inner}`);
  assert.equal(sectionOf(star(40, 0.1 * GIGAYEAR), null), null);
});
