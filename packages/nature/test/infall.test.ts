import assert from "node:assert/strict";
import { test } from "node:test";
import { sinkerOf, trackOf } from "../src/infall.ts";
import {
  ASTRONOMICAL_UNIT,
  DAY,
  EARTH_MASS,
  EARTH_RADIUS,
  GIGAYEAR,
  GRAVITY,
  JUPITER_MASS,
  lifeOf,
  SUN_MASS,
  starLife,
  starTurn,
  YEAR,
} from "../src/physics.ts";
import { orbitThen, sketchSystem } from "../src/system.ts";
import { examplesOf, todosOn } from "./examples.ts";
import { fallOf, PICKS, shakenLooseOf, tornFallingOf } from "./picks.ts";
import { girthRoomOf } from "./systems.ts";

const sun = trackOf(SUN_MASS);
const widest = lifeOf(SUN_MASS, starLife(SUN_MASS)).swell;
const jupiters = (count: number) => ({
  mass: count * JUPITER_MASS,
  radius: 7.1e7,
  fluid: true,
});
const earths = (count: number) => ({
  mass: count * EARTH_MASS,
  radius: EARTH_RADIUS * count ** 0.27,
  fluid: false,
});

const survivesFrom = (body: ReturnType<typeof jupiters>) => {
  let low = 0.5 * widest;
  let high = 12 * widest;
  for (let halving = 0; halving < 20; halving++) {
    const middle = Math.sqrt(low * high);
    if (sinkerOf(sun, body, middle, 0).fall(0) === null) {
      high = middle;
    } else {
      low = middle;
    }
  }
  return high / widest;
};

test("a giant draws in heavy planets from farther than light ones", () => {
  const earth = survivesFrom(earths(1));
  const jupiter = survivesFrom(jupiters(1));
  const heavy = survivesFrom(jupiters(5));
  assert.ok(earth > 1.3 && earth < 2.5, `an Earth survives from ${earth} widest radii`);
  assert.ok(jupiter > 3 && jupiter < 4.5, `a Jupiter survives from ${jupiter} widest radii`);
  assert.ok(heavy > jupiter && earth < jupiter, `${earth} < ${jupiter} < ${heavy}`);
});

test("a hot Jupiter falls within the main sequence and one on a three-day orbit outlives it", () => {
  const near = sinkerOf(sun, jupiters(1), 0.02 * ASTRONOMICAL_UNIT, 0);
  const fall = near.fall(0);
  assert.ok(fall !== null && fall < GIGAYEAR, `falls at ${fall}`);
  const wide = sinkerOf(sun, jupiters(1), 0.04 * ASTRONOMICAL_UNIT, 0);
  const now = wide.at(9 * GIGAYEAR);
  assert.equal(now.fell, null);
  assert.ok(now.orbit < 0.04 * ASTRONOMICAL_UNIT && now.orbit > 0.035 * ASTRONOMICAL_UNIT);
  assert.ok((wide.fall(0) ?? 0) > sun.main, "it falls once the star leaves the main sequence");
});

test("an oval orbit rounds as the tide draws it in, and the star gains what the orbit lost", () => {
  const planet = sinkerOf(sun, jupiters(6), 1.13 * ASTRONOMICAL_UNIT, 0.4);
  const fall = planet.fall(0);
  assert.ok(fall !== null && fall > sun.main, `falls at ${fall}`);
  const before = planet.at(fall - 2e-3 * GIGAYEAR);
  assert.equal(before.fell, null);
  assert.ok(before.stretch < 0.2 && before.orbit < 0.9 * ASTRONOMICAL_UNIT, `${before.stretch}`);
  const gains = planet.given(fall + 1);
  assert.ok(gains.every((gain, at) => at === 0 || gain.at >= gains[at - 1].at));
  assert.ok(Math.abs((gains.at(-1)?.at ?? 0) / fall - 1) < 1e-6, "the rest is given at the fall");
  const total = gains.reduce((sum, gain) => sum + gain.spin, 0);
  const whole = 6 * JUPITER_MASS * Math.sqrt(GRAVITY * SUN_MASS * 1.13 * ASTRONOMICAL_UNIT * 0.84);
  assert.ok(Math.abs(total / whole - 1) < 1e-9, `${total} of ${whole}`);
});

const gainedOf = (
  suns: number,
  body: ReturnType<typeof jupiters>,
  orbit: number,
  stretch: number,
) => {
  const track = trackOf(suns * SUN_MASS);
  const planet = sinkerOf(track, body, orbit * ASTRONOMICAL_UNIT, stretch);
  const girthAt = (age: number) => {
    const { orbit: at, stretch: oval, fell } = planet.at(age);
    return fell === null ? at * (1 - oval ** 2) : 0;
  };
  const ages = Array.from({ length: 400 }, (_, at) => ((at + 1) / 400) * track.end);
  return Math.max(...ages.map(girthAt)) / girthAt(0) - 1;
};

test("the tide of a Sun gives an orbit of any stretch no angular momentum", () => {
  for (const body of [earths(1), jupiters(1)]) {
    for (const stretch of [0.8, 0.85, 0.9, 0.95, 0.99]) {
      for (const orbit of [0.1, 0.3, 1, 3, 10, 40]) {
        const gained = gainedOf(1, body, orbit, stretch);
        assert.ok(gained <= 1e-12, `${gained} at ${orbit} AU on a stretch of ${stretch}`);
      }
    }
  }
});

test("the tide of a star of two Suns gives a Jupiter on an oval orbit no angular momentum past the trim of its stretch", {
  todo: "a(1-e²) of a Jupiter laid at 0.1 AU with a stretch of 0.85 rises by 7.8e-4 before it falls into its star, as the dynamical tide rounds an orbit above a stretch of 0.835 faster than it shrinks it: issue #181, star-tides.md, Known wrong",
}, () => {
  const gained = gainedOf(2, jupiters(1), 0.1, 0.85);
  assert.ok(gained < girthRoomOf(0.85, 0.85), `${gained}`);
});

test("a star turns faster for what it swallowed and brakes again on the main sequence", () => {
  const age = 4.6 * GIGAYEAR;
  const life = lifeOf(SUN_MASS, age);
  const spin = 6e41;
  const calm = starTurn(SUN_MASS, age, life, 0.5);
  const fresh = starTurn(SUN_MASS, age, life, 0.5, [{ at: age, spin }]);
  const old = starTurn(SUN_MASS, age, life, 0.5, [{ at: 0.5 * GIGAYEAR, spin }]);
  assert.ok(fresh < 0.5 * calm, `${fresh / DAY} days after it, ${calm / DAY} without`);
  assert.ok(old > fresh && old < calm, `${old / DAY} days four billion years later`);
  const giant = lifeOf(SUN_MASS, 11.3 * GIGAYEAR);
  const slow = starTurn(SUN_MASS, 11.3 * GIGAYEAR, giant, 0.5);
  const swift = starTurn(SUN_MASS, 11.3 * GIGAYEAR, giant, 0.5, [{ at: 11.2 * GIGAYEAR, spin }]);
  assert.ok(swift < slow, `a giant turns in ${swift / DAY} days, ${slow / DAY} without`);
});

const traced = [
  [0.5, 3, 6],
  [0.7, 0.6, 0.8],
  [0.7, 0.6, 6],
  [0.7, 5, 6],
  [0.25, 3, 6],
  [1, 4.6, 4.6],
  [1, 9, 9],
  [1.3, 3, 3.2],
].map(([suns, at, age]) => ({ born: suns * SUN_MASS, at: at * GIGAYEAR, age: age * GIGAYEAR }));

const spunTo = (spin: number, { born, at, age }: (typeof traced)[number], parts = 1) =>
  starTurn(
    born,
    age,
    lifeOf(born, age),
    0.5,
    Array.from({ length: parts }, () => ({ at, spin: spin / parts })),
  );

test("a trace of spin leaves the day of a star as it was, at any part of its braking", () => {
  const trace = 3.5e30;
  for (const star of traced) {
    const calm = starTurn(star.born, star.age, lifeOf(star.born, star.age), 0.5);
    for (const parts of [1, 4]) {
      const day = spunTo(trace, star, parts);
      assert.ok(Math.abs(day / calm - 1) < 1e-6, `${star.born / SUN_MASS}: ${day} of ${calm}`);
    }
  }
});

test("a star turns the faster the more spin it takes, and swift for a great gain", () => {
  for (const star of traced) {
    let last = Number.POSITIVE_INFINITY;
    for (let power = 34; power <= 42; power += 0.25) {
      const day = spunTo(10 ** power, star);
      assert.ok(day <= last * (1 + 1e-9), `${star.born / SUN_MASS}: ${day / DAY} at 10^${power}`);
      last = day;
    }
  }
  for (const suns of [0.5, 0.7, 1]) {
    const star = { born: suns * SUN_MASS, at: 6 * GIGAYEAR, age: 6 * GIGAYEAR };
    assert.ok(spunTo(6e41, star) < 0.3 * spunTo(0, star), `${spunTo(6e41, star) / DAY} days`);
  }
});

const LATER = 0.05 * GIGAYEAR;

test("a planet is drawn into its giant star and left in its list", async (t) => {
  for (const { seed, body: star, moments, label } of examplesOf("fallenPlanet")) {
    await t.test(label, () => {
      const [eve] = moments;
      const [{ name }] = star.swallowed.filter(({ of }) => of === null);
      const at = (age: number) => sketchSystem(seed, { star: SUN_MASS, age });
      const drawn = at(eve).bodies.find((body) => body.name === name);
      assert.ok(drawn?.drawn !== null && drawn?.drawn !== undefined, `${name} is being drawn in`);
      assert.ok(drawn.physics.orbit < drawn.drawn.from && drawn.drawn.falls !== null);
      const later = at(eve + LATER);
      const gone = star.swallowed
        .filter((entry) => fallOf(star, entry) <= eve + LATER)
        .map((entry) => entry.name);
      assert.ok(!later.bodies.some((body) => gone.includes(body.name)), `${gone}`);
      const taken = later.bodies[0].swallowed.find((entry) => entry.name === name);
      assert.ok(taken !== undefined && taken.of === null);
      assert.ok(Math.abs(taken.since - (LATER - drawn.drawn.falls)) < 1e-3 * GIGAYEAR);
    });
  }
});

test("a moon shaken loose from sixty degrees is traced while it is a body and not once it is lost", async (t) => {
  for (const { seed, body: planet, system, moments, label } of examplesOf("shakenLoose")) {
    await t.test(label, () => {
      const [before] = moments;
      const { age } = planet.physics;
      const shaken = shakenLooseOf(planet, system, seed);
      assert.ok(shaken.length > 0);
      for (const name of shaken) {
        assert.ok(orbitThen(system, name, before) !== null, `${name} at ${before / GIGAYEAR}`);
        assert.equal(orbitThen(system, name, age), null, `${name} at ${age / GIGAYEAR}`);
      }
    });
  }
});

test("a mark is no later than the age asked, before the star stands and after", () => {
  const dwarf = trackOf(0.1 * SUN_MASS);
  const since = 0.1 * dwarf.dawn;
  const near = sinkerOf(dwarf, earths(1), 0.03 * ASTRONOMICAL_UNIT, 0.2);
  const passed = ({ time }: { time: number }) => time >= since;
  for (const age of [0.2 * since, 0.9 * since]) {
    assert.equal(near.first(age, passed), null);
  }
  for (const age of [1.1 * since, 0.9 * dwarf.dawn, 1.5 * dwarf.dawn, 50 * dwarf.dawn]) {
    const mark = near.first(age, passed);
    assert.ok(mark !== null && mark.time <= age, `asked at ${age / dwarf.dawn}`);
    assert.ok(Math.abs(mark.time / since - 1) < 1e-3, `${mark.time / since} at ${age}`);
    assert.deepEqual([mark.orbit, mark.stretch], [0.03 * ASTRONOMICAL_UNIT, 0.2]);
  }
});

test("a moon its planet's oval orbit leaves less room for rests within it and is not freed", async (t) => {
  const { star } = PICKS.bigOvalMoon.plan;
  for (const { seed, name, system, body, label } of examplesOf("bigOvalMoon")) {
    await t.test(label, () => {
      const planet = system.bodies[body.parent ?? 0].name;
      for (const age of [0.01, 0.02, 0.04, 0.06, 0.2]) {
        const { bodies } = sketchSystem(seed, { star, age: age * GIGAYEAR });
        const moon = bodies.find((each) => each.name === name);
        assert.equal(moon?.freed, null, `at ${age}`);
        const host = bodies[moon?.parent ?? 0];
        assert.equal(host.name, planet);
        const { orbit, stretch, mass, lost } = host.physics;
        const sun = bodies[host.parent ?? 0].physics;
        const hold = orbit * (1 - stretch) * Math.cbrt((mass + lost) / (3 * sun.mass));
        const far = (moon?.physics.orbit ?? hold) * (1 + (moon?.physics.stretch ?? 0));
        assert.ok(far < 0.361 * hold, `at ${age}: ${far / hold} of the hold`);
      }
    });
  }
});

const AFTER = 0.0034 * GIGAYEAR;
const CHAINED = 0.04047 * GIGAYEAR;
const LATE = 0.0234 * GIGAYEAR;

const TORN_LATE: Record<string, string> = {
  "seed 2, Elves":
    "Ollis, the outer moon of Sudois of seed 2, reaches 0.44 of the hold of Sudois at the eve of its fall into its red giant at 11.1429 billion years, past the 0.40 beyond which a moon is torn away, and is freed only as Sudois falls: issue #466, star-tides.md, Known wrong",
};

test("the moons of a planet drawn into its star are torn away or go in with it", async (t) => {
  const falling = examplesOf("tornFalling");
  const tornLate = todosOn(
    falling.map(({ label }) => label),
    TORN_LATE,
  );
  for (const { seed, body: star, moments, label } of falling) {
    await t.test(label, { todo: tornLate(label) }, () => {
      const [eve] = moments;
      const falling = tornFallingOf(star);
      assert.ok(falling !== undefined);
      const { planet, torn, kept } = falling;
      const at = (age: number) => sketchSystem(seed, { star: SUN_MASS, age });
      const last = at(eve);
      const sun = last.bodies[0];
      const host = last.bodies.find((body) => body.name === planet.name);
      assert.ok(host !== undefined);
      const nearest = host.physics.orbit * (1 - host.physics.stretch);
      for (const moon of last.bodies.filter((body) => body.parent === host.id)) {
        const far = moon.physics.orbit * (1 + moon.physics.stretch);
        assert.ok(nearest - far > sun.physics.radius, `${moon.name} passes inside the star`);
      }
      const freedName = torn[0].name;
      const freed = last.bodies.find((body) => body.name === freedName);
      assert.equal(freed?.freed?.from, planet.name);
      assert.deepEqual(
        [freed?.slant, freed?.node, freed?.apse],
        [host.slant, host.node, host.apse],
        `${freedName} keeps the plane of ${planet.name}`,
      );
      const held = last.bodies.filter((body) => body.parent === host.id).map((body) => body.name);
      assert.deepEqual(held.sort(), kept.map(({ name }) => name).sort());
      const after = at(eve + AFTER);
      const left = after.bodies.find((body) => body.name === freedName);
      assert.equal(left?.parent, 0);
      assert.equal(left?.freed?.from, planet.name);
      assert.ok(left?.freed?.falls !== null && (left?.freed?.falls ?? 0) > 0);
      const eaten = new Map(after.bodies[0].swallowed.map((entry) => [entry.name, entry]));
      const fell = eaten.get(planet.name)?.since ?? 0;
      for (const { name } of kept) {
        assert.equal(eaten.get(name)?.of, planet.name);
        const dove = (eaten.get(name)?.since ?? 0) - fell;
        assert.ok(
          dove > 0 && dove < 1e-5 * GIGAYEAR,
          `${name} went in ${dove / YEAR} years before`,
        );
      }
      const late = new Map(at(eve + LATE).bodies[0].swallowed.map((entry) => [entry.name, entry]));
      assert.equal(late.get(freedName)?.of, planet.name);
      const since = late.get(planet.name)?.since ?? 0;
      assert.ok(
        (late.get(freedName)?.since ?? since) < since,
        `${freedName} was torn away and fell later`,
      );
      assert.deepEqual(
        [...late.keys()].sort(),
        star.swallowed
          .filter((entry) => fallOf(star, entry) <= eve + LATE)
          .map(({ name }) => name)
          .sort(),
      );
    });
  }
  for (const { seed, name, system, moments, label } of examplesOf("gatheredFalling")) {
    await t.test(label, () => {
      const [eve] = moments;
      const chained = (age: number) => sketchSystem(seed, { star: SUN_MASS, age });
      const before = chained(eve);
      const planet = before.bodies.find((body) => body.name === name);
      assert.ok(planet !== undefined);
      const gathered = before.bodies
        .filter((body) => body.parent === planet.id && body.gathered !== null)
        .map((body) => body.name);
      const picked = system.bodies.find((body) => body.name === name);
      assert.deepEqual(
        gathered,
        system.bodies
          .filter((body) => body.parent === picked?.id && body.gathered !== null)
          .map((body) => body.name),
      );
      const swallowed = new Map(
        chained(eve + CHAINED).bodies[0].swallowed.map((entry) => [entry.name, entry]),
      );
      for (const moon of gathered) {
        assert.equal(swallowed.get(moon)?.of, name, moon);
      }
    });
  }
});
