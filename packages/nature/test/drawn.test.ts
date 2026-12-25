import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ASTRONOMICAL_UNIT,
  classOf,
  createSystem,
  DAY,
  EARTH_AIR,
  EARTH_MASS,
  EARTH_SEEN,
  elevationAt,
  GASES,
  GIGAYEAR,
  innerHeat,
  JUPITER_MASS,
  LUMENS,
  moltenOf,
  type Physics,
  radiusOf,
  roughOf,
  SKY_LIGHT,
  STAR_LEAST,
  SUN_GLOW,
  SUN_MASS,
  seaCover,
  seenGlow,
  seenShare,
  shownLight,
  sketchSystem,
  starborn,
  starDay,
  starHeat,
  stocked,
  swingOf,
  weightOf,
} from "../src/index.ts";
import { kindled } from "../src/kindling.ts";
import {
  BURST_LEAST,
  densityOf,
  dwarfHeat,
  envelopeOf,
  holeRadius,
  lifeOf,
  mainOf,
  SUN_RADIUS,
  starGlow,
  starLife,
  starRadius,
  starSpan,
  turnover,
} from "../src/physics.ts";
import { SEEDS } from "./systems.ts";

test("a system has no life and can be given its star", () => {
  for (const seed of SEEDS) {
    const wild = sketchSystem(seed, { star: null });
    assert.ok(wild.bodies.every((body) => body.physics.life === 0));
    assert.deepEqual(wild, sketchSystem(seed, { star: null }));
    const given = sketchSystem(seed, { star: 2e30 });
    assert.equal(given.bodies[0].physics.mass, 2e30);
  }
});

test("a body in gas keeps heat of its own, more of it when heavy or young", () => {
  const old = 4.5 * GIGAYEAR;
  const jupiter = innerHeat(JUPITER_MASS, old, 0.6);
  assert.ok(jupiter > 85 && jupiter < 115, `jupiter ${jupiter}`);
  const calm = innerHeat(0.046 * JUPITER_MASS, old, 0);
  const lively = innerHeat(0.054 * JUPITER_MASS, old, 1);
  assert.ok(calm < 32 && lively > 45 && lively < 70, `ice giants ${calm} ${lively}`);
  const seen = (earths: number, distance: number, vigor: number) => {
    const mass = earths * EARTH_MASS;
    const inner = innerHeat(mass, old, vigor);
    return envelopeOf(mass, SUN_GLOW, distance * ASTRONOMICAL_UNIT, inner).heat;
  };
  assert.ok(Math.abs(seen(317.8, 5.2, 0.6) / 125.6 - 1) < 0.02, `Jupiter ${seen(317.8, 5.2, 0.6)}`);
  assert.ok(Math.abs(seen(14.5, 19.2, 0) / 59.1 - 1) < 0.03, `Uranus ${seen(14.5, 19.2, 0)}`);
  const dwarf = dwarfHeat(50 * JUPITER_MASS, old);
  assert.ok(dwarf > 900 && dwarf < 1250, `brown dwarf ${dwarf}`);
  const fifty = dwarfHeat(0.05 * SUN_MASS, old);
  assert.ok(Math.abs(fifty / 957 - 1) < 0.05, `a twentieth of a Sun ${fifty}`);
  assert.ok(dwarfHeat(50 * JUPITER_MASS, GIGAYEAR) > 1.3 * dwarf);
  assert.ok(dwarfHeat(20 * JUPITER_MASS, old) < 0.7 * dwarf);
  const least = starHeat(starGlow(STAR_LEAST), starRadius(STAR_LEAST));
  assert.ok(Math.abs(dwarfHeat(0.999 * STAR_LEAST, old) / least - 1) < 0.06);
  const gas = { iron: 0.01, rock: 0.02, ice: 0.02, gas: 0.95 };
  const cool = radiusOf(JUPITER_MASS, gas, 107, 100);
  const puffed = radiusOf(JUPITER_MASS, gas, 107, 1300) / cool;
  assert.ok(puffed > 1.2 && puffed < 1.6, `puffed ${puffed}`);
  const heavy =
    radiusOf(5 * JUPITER_MASS, gas, 240, 1300) / radiusOf(5 * JUPITER_MASS, gas, 240, 100);
  assert.ok(heavy > 1 && heavy < puffed, `heavy ${heavy}`);
});

test("a ball of gas that begins hot is as warm at 5 billion years as Burrows and others find one that begins so", () => {
  for (const [jupiters, heat] of [
    [2, 134],
    [10, 284],
    [20, 421],
    [25, 483],
  ]) {
    const found = dwarfHeat(jupiters * JUPITER_MASS, 5 * GIGAYEAR);
    assert.ok(Math.abs(found / heat - 1) < 0.1, `${jupiters} Jupiters ${found}`);
  }
});

test("light is drawn on a scale that keeps what is brighter brighter", () => {
  assert.ok(Math.abs(LUMENS * seenShare(5772) - 92) < 1);
  assert.ok(Math.abs(LUMENS * seenShare(2900) - 17.6) < 0.5);
  assert.ok(Math.abs(LUMENS * EARTH_SEEN - 125000) < 1500);
  const ember = (LUMENS * seenGlow(1000)) / Math.PI;
  assert.ok(ember > 1 && ember < 6, `a thousand kelvin ${ember}`);
  assert.equal(seenGlow(30), 0);
  assert.equal(seenGlow(0), 0);
  assert.deepEqual(shownLight([EARTH_SEEN], 0), shownLight([EARTH_SEEN], 288));

  const home = shownLight([EARTH_SEEN], 288);
  assert.ok(Math.abs(home.lamps[0] - 1) < 1e-9);
  assert.equal(home.glow, 0);
  assert.ok(Math.abs(home.sky - 0.025) < 1e-9);
  const far = shownLight([EARTH_SEEN / 900], 50);
  assert.ok(
    far.lamps[0] > 0.45 && far.lamps[0] < 0.55,
    `at thirty times the distance ${far.lamps[0]}`,
  );
  assert.ok(shownLight([EARTH_SEEN / 30], 100).lamps[0] > far.lamps[0]);
  assert.ok(shownLight([EARTH_SEEN * 1000], 288).lamps[0] <= 1.35);

  const dwarf = shownLight([EARTH_SEEN * 1.66e-5], 1013);
  assert.ok(dwarf.glow > dwarf.lamps[0] && dwarf.lamps[0] > 0.2 * dwarf.glow);
  assert.ok(dwarf.glow > 0.3 && dwarf.glow < 0.7, `far brown dwarf ${dwarf.glow}`);
  const scorched = shownLight([EARTH_SEEN * 1000], 1436);
  assert.ok(scorched.lamps[0] > 5 * scorched.glow && scorched.glow > 0.05);
  const even = seenGlow(1500) / 0.3;
  const level = shownLight([even], 1500);
  assert.ok(Math.abs(level.lamps[0] - level.glow) < 1e-9);
  assert.ok(shownLight([even], 2000).glow > level.glow);
  assert.equal(shownLight([EARTH_SEEN], 600).glow, 0);

  const dark = shownLight([], 300);
  assert.ok(dark.sky > 0.08 && dark.sky < 0.2, `under the stars alone ${dark.sky}`);
  const pair = shownLight([SKY_LIGHT * 1e4, SKY_LIGHT * 10], 100);
  assert.ok(pair.lamps[0] > pair.lamps[1] && pair.lamps[1] > pair.sky);
});

test("given worlds on a long oval are hot at their nearest and cold at their farthest", () => {
  const year = 3.156e7;
  const world = (air: number, ice: number, heat: number): Physics => {
    const shares = { iron: 0.3 * (1 - ice), rock: 0.7 * (1 - ice), ice, gas: 0 };
    const paths = { orbit: 1.5e11, stretch: 0.5, year, day: 9e4, disks: [] };
    const state = { heat, coldest: heat, hottest: heat, glow: 0, light: 1361, air, gases: [1] };
    const rest = { life: 0, vigor: 0.5, age: GIGAYEAR };
    return {
      lost: 0,
      mass: EARTH_MASS,
      radius: radiusOf(EARTH_MASS, shares),
      ...shares,
      ...state,
      ...rest,
      ...paths,
    };
  };
  const bare = world(0, 0, 280);
  const [cold, hot] = swingOf(bare, 1361, 0.5, year);
  assert.ok(hot / 280 > 1.25 && hot / 280 < 1.37, `bare rock at its nearest ${hot}`);
  assert.ok(cold / 280 > 0.78 && cold / 280 < 0.86, `bare rock at its farthest ${cold}`);
  assert.deepEqual(swingOf(bare, 1361, 0, year), [280, 280]);
  const wet = world(EARTH_AIR, 3e-5, 288);
  assert.ok(seaCover(wet) > 0);
  const [chill, warm] = swingOf(wet, 1361, 0.5, year);
  assert.ok(warm - 288 < 0.35 * (hot - 280) && warm > 288, `sea world at its nearest ${warm}`);
  assert.ok(chill > 265 && chill < 288, `sea world at its farthest ${chill}`);
  const [, lent] = swingOf(bare, 1361 / 4, 0.5, year);
  assert.ok(lent < hot && lent > 280);
  assert.ok(swingOf(bare, 1361, 0.2, year)[1] < hot);
});

test("small bodies are loose and not round, and rock melts where it is hot", () => {
  const body = (mass: number, ice: number, heat = 200, air = 0): Physics => {
    const shares = { iron: 0.2 * (1 - ice), rock: 0.8 * (1 - ice), ice, gas: 0 };
    const dark = { glow: 0, light: 0, stretch: 0 };
    const rest = { gases: [], life: 0, vigor: 0.5, age: GIGAYEAR, orbit: 1, year: 1, ...dark };
    return {
      lost: 0,
      mass,
      radius: radiusOf(mass, shares),
      ...shares,
      heat,
      coldest: heat,
      hottest: heat,
      air,
      ...rest,
      day: 1,
      disks: [],
    };
  };
  const pebble = body(1e16, 0);
  assert.equal(roughOf(pebble), 1);
  assert.equal(classOf(pebble), "barren lump");
  assert.ok(densityOf(pebble.mass, pebble.radius) < 2600);
  assert.ok(roughOf(body(5.6e18, 0.7)) > 0.9);
  const middling = roughOf(body(2.6e20, 0));
  assert.ok(middling > 0.2 && middling < 0.8, `vesta ${middling}`);
  const potato = body(4.34e20, 0);
  assert.ok(Math.abs(potato.radius / 3e5 - 1) < 0.02 && Math.abs(roughOf(potato) - 0.5) < 0.03);
  assert.equal(roughOf(body(9.4e20, 0.25)), 0);
  assert.equal(roughOf(body(EARTH_MASS, 0)), 0);

  assert.equal(moltenOf(body(EARTH_MASS, 0, 288, EARTH_AIR)), 0);
  assert.equal(moltenOf(body(EARTH_MASS, 0, 900)), 0);
  const bare = moltenOf(body(EARTH_MASS, 0, 1500));
  assert.ok(bare > 0.3 && bare <= 0.5, `bare ${bare}`);
  assert.equal(moltenOf(body(EARTH_MASS, 0, 1600, 100 * EARTH_AIR)), 1);
  assert.equal(classOf(body(EARTH_MASS, 0, 1500)), "lava world");
  assert.equal(classOf(body(EARTH_MASS, 0.4, 150)), "ice world");
  const steamy = body(EARTH_MASS, 0.4, 700, 9 * EARTH_AIR);
  assert.equal(classOf({ ...steamy, gases: stocked({ water: 1 }) }), "steam world");
  assert.equal(classOf({ ...steamy, gases: stocked({ "carbon dioxide": 1 }) }), "desert world");
  assert.equal(classOf(body(EARTH_MASS, 0.4, 600)), "barren world");
  const thick = body(EARTH_MASS, 0.4, 700, 11 * EARTH_AIR);
  for (const gas of GASES.filter((each) => each !== "water")) {
    const mixed = stocked({
      [gas]: 0.45,
      water: 0.4,
      [gas === "helium" ? "oxygen" : "helium"]: 0.15,
    });
    assert.equal(classOf({ ...thick, gases: mixed }), `${gas} world`);
  }
  const wet = stocked({ water: 0.4, nitrogen: 0.35, oxygen: 0.25 });
  assert.equal(classOf({ ...thick, gases: wet }), "veiled world");
  assert.equal(classOf({ ...thick, gases: stocked({ water: 0.5, oxygen: 0.5 }) }), "steam world");
});

test("a centre too light to be a star is a brown dwarf with small worlds close to it", () => {
  for (const seed of SEEDS) {
    const system = sketchSystem(seed, { star: 0.04 * SUN_MASS });
    const { bodies } = system;
    const centre = bodies[0].physics;
    const whole = weightOf(system, 0);
    const label = `seed ${seed}`;
    assert.ok(classOf(centre).startsWith("brown dwarf"), label);
    assert.ok(centre.glow > 0 && centre.glow < 1e-3 * SUN_GLOW, label);
    assert.ok(centre.heat > 400 && centre.heat < 2900, `${label}: ${centre.heat}`);
    assert.ok(Math.abs(centre.radius / 7.15e7 - 1) < 0.3, label);
    for (const body of bodies.filter((other) => other.parent === 0 && !starborn(other.physics))) {
      const most = 0.0105 * Math.sqrt(whole / SUN_MASS) * whole;
      assert.ok(body.physics.mass <= most, `${label}, ${body.name}`);
      assert.ok(body.physics.orbit < 5 * ASTRONOMICAL_UNIT, `${label}, ${body.name}`);
    }
  }
});

test("relief is the same at the same place and smooth between places", () => {
  const system = createSystem(3);
  const home = system.bodies[system.home];
  const at = { x: 0.36, y: 0.48, z: 0.8 };
  const height = elevationAt(home.seed, home.relief, at);
  assert.equal(elevationAt(home.seed, home.relief, { ...at }), height);
  assert.notEqual(elevationAt(home.seed + 1, home.relief, at), height);
  const beside = elevationAt(home.seed, home.relief, { x: 0.36, y: 0.4801, z: 0.8 });
  assert.ok(Math.abs(beside - height) < 0.01);
});

test("a star turns slower as it ages, an orange dwarf stalls, a red dwarf brakes later than a Sun, and a hot star stays fast", () => {
  const day = (suns: number, age: number, luck = 0.5) => {
    const mass = suns * SUN_MASS;
    const heat = starHeat(starGlow(mass), starRadius(mass));
    return { days: starDay(mass, heat, age * GIGAYEAR, luck) / DAY, heat };
  };
  const sun = day(1, 4.57);
  assert.ok(sun.days > 24 && sun.days < 27, `the Sun turns in ${sun.days} days`);
  assert.ok(Math.abs(turnover(sun.heat) / DAY - 12.9) < 0.3);
  assert.ok(day(1, 0.1).days < 5);
  assert.ok(day(1, 0.6).days > 7 && day(1, 0.6).days < 12);
  assert.ok(day(1, 9).days < 1.15 * sun.days);
  assert.ok(day(0.2, 0.6).days < day(1, 0.6).days);
  assert.ok(day(0.2, 4.57).days > 80);
  assert.ok(day(2, 4.57).days < 2 && day(2, 0.1).days < 2);
  assert.ok(day(1, 4.57, 0).days < day(1, 4.57, 1).days);
  assert.ok(Math.abs(day(0.6, 1).days / day(0.6, 0.67).days - 1) < 0.01);
  assert.ok(Math.abs(day(0.7, 2.7).days / 22 - 1) < 0.1);
  assert.ok(Math.abs(day(0.7, 6).days / 35 - 1) < 0.1);
});

test("a star lives by its mass and leaves what that mass allows", () => {
  const still = { next: () => 0.5 };
  const at = (suns: number, age: number) => kindled(suns * SUN_MASS, age * GIGAYEAR, still);
  const sun = at(1, 4.57);
  assert.equal(classOf(sun), "yellow star");
  assert.equal(sun.mass, SUN_MASS);
  assert.equal(sun.radius, starRadius(SUN_MASS));
  assert.equal(sun.glow, starGlow(SUN_MASS));
  assert.ok(Math.abs(starRadius(0.231 * SUN_MASS) / (0.2534 * SUN_RADIUS) - 1) < 0.03);
  assert.equal(classOf(at(1, 10.7)), "orange subgiant");
  const giant = at(1, 11.384);
  assert.equal(classOf(giant), "red giant");
  assert.ok(giant.radius > 80 * SUN_RADIUS && giant.radius < 200 * SUN_RADIUS);
  assert.ok(giant.glow > 500 * SUN_GLOW && giant.heat > 3000 && giant.heat < 3900);
  const clump = at(1, 11.45);
  assert.equal(classOf(clump), "orange giant");
  assert.ok(clump.radius > 8 * SUN_RADIUS && clump.radius < 15 * SUN_RADIUS);
  const dwarf = at(1, 12.5);
  assert.equal(classOf(dwarf), "white dwarf");
  assert.ok(dwarf.mass > 0.45 * SUN_MASS && dwarf.mass < 0.56 * SUN_MASS);
  assert.ok(Math.abs(dwarf.radius / 8.9e6 - 1) < 0.15, `as wide as ${dwarf.radius}`);
  assert.ok(dwarf.heat > 7000 && dwarf.heat < 9500, `a billion years on ${dwarf.heat}`);
  assert.ok(at(1, 11.6).heat > 2 * dwarf.heat);
  assert.ok(at(3, 10).heat < 5500);
  assert.ok(at(7, 1).mass > at(1.5, 5).mass && at(7, 1).radius < at(1.5, 5).radius);

  assert.equal(classOf(at(5, 0.1)), "blue-white star");
  assert.equal(classOf(at(25, 0.003)), "blue star");
  assert.ok(Math.abs(starSpan(20 * SUN_MASS) / (8.5e-3 * GIGAYEAR) - 1) < 0.1);
  const red = at(15, 0.01524);
  assert.equal(classOf(red), "red supergiant");
  assert.ok(red.radius > 400 * SUN_RADIUS && red.radius < 1000 * SUN_RADIUS);
  assert.ok(red.heat > 3300 && red.heat < 3900, `as cool as ${red.heat}`);
  const lit = (suns: number) =>
    lifeOf(suns * SUN_MASS, 1.1 * starSpan(suns * SUN_MASS)).peak / SUN_GLOW;
  assert.ok(Math.abs(lit(5) / 3130 - 1) < 0.02 && Math.abs(lit(10) / 25100 - 1) < 0.02);
  assert.equal(classOf(at(15, 0.01406)), "white supergiant");
  assert.equal(classOf(at(60, 0.0046)), "Wolf-Rayet star");
  const pulsar = at(15, 0.01587);
  assert.equal(classOf(pulsar), "neutron star");
  assert.ok(pulsar.mass > 1.2 * SUN_MASS && pulsar.mass < 2 * SUN_MASS);
  assert.ok(pulsar.radius > 1e4 && pulsar.radius < 1.3e4);
  assert.ok(pulsar.day < 1 && pulsar.heat > 3e5 && pulsar.heat < 2e6);
  assert.ok(at(15, 0.5).heat < 0.1 * pulsar.heat && at(15, 0.5).day > pulsar.day);
  const hole = at(30, 0.01);
  assert.equal(classOf(hole), "black hole");
  assert.equal(hole.radius, holeRadius(hole.mass));
  assert.ok(Math.abs(hole.radius / 26600 - 1) < 0.02);
  assert.ok(hole.heat > 0 && hole.heat < 1e-6 && hole.glow > 0 && hole.glow < 1e-20);
  assert.ok(hole.day > 0 && hole.day < 0.1);

  for (const suns of [1, 1.7, 2.2, 3, 5, 7.9, 8.1, 12, 19, 21, 30, 45, 60]) {
    const mass = suns * SUN_MASS;
    const main = starSpan(mass);
    const whole = starLife(mass);
    assert.ok(whole > 1.1 * main && whole < 1.22 * main, `${suns} suns live ${whole / main}`);
    const just = lifeOf(mass, 1.000001 * main);
    const last = mainOf(mass, main).radius;
    assert.ok(Math.abs(just.radius / last - 1) < 1e-3, `${suns} suns leave gently`);
    let before = lifeOf(mass, 0.5 * main);
    assert.equal(before.spent, 0);
    for (let step = 0; step <= 400; step++) {
      const now = lifeOf(mass, main + ((whole - main) * 1.2 * step) / 400);
      const label = `${suns} suns at step ${step}`;
      assert.ok(now.swell >= before.swell && now.peak >= before.peak, label);
      assert.ok(now.mass <= before.mass && now.radius <= now.swell * (1 + 1e-12), label);
      assert.ok(now.glow > 0 && now.radius > 0 && Number.isFinite(now.glow), label);
      assert.equal(now.spent > 0, step > 333, label);
      before = now;
    }
    assert.equal(before.radius > 1e6, mass < BURST_LEAST, `${suns} suns leave a white dwarf`);
  }
});
