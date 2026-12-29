import assert from "node:assert/strict";
import { test } from "node:test";
import { sinkerOf, trackOf } from "../src/infall.ts";
import { wrapped } from "../src/interior.ts";
import { wholeIn } from "../src/metals.ts";
import { SHARE_REST } from "../src/moons.ts";
import {
  ASTRONOMICAL_UNIT,
  DAY,
  densityOf,
  EARTH_MASS,
  EARTH_RADIUS,
  GIGAYEAR,
  GRAVITY,
  hillOf,
  JUPITER_MASS,
  lifeOf,
  SUN_MASS,
  starborn,
  starLife,
  starTurn,
  YEAR,
} from "../src/physics.ts";
import { orbitThen, recordFor, sketchSystem, slippedAt, tracedSystem } from "../src/system.ts";
import { type Bearer, fateOf, pathOf, tornAt } from "../src/tides.ts";
import type { Body, Sketch, Swallowed } from "../src/types.ts";
import { examplesOf } from "./examples.ts";
import { fallOf, PICKS } from "./picks.ts";
import { girthRoomOf, trimmedOf } from "./systems.ts";
import {
  FALLING_WITH_GATHERED,
  FALLING_WITH_MOONS,
  GONE_WITH_STAR,
  laidAs,
  planOf,
  ROUND_EIGHT_SUNS,
  SHAKEN_LOOSE,
  SWUNG_LOOSE,
  type World,
} from "./worlds.ts";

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
  todo: "a(1-e²) of a Jupiter laid at 0.1 AU with a stretch of 0.85 rises by 7.8e-4 before it falls into its star, as the dynamical tide rounds an orbit above a stretch of 0.835 faster than it shrinks it: issue #181, star-tides.md",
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

const FALL_EVE = 1e-3;

test("a planet is drawn into its giant star and left in its list", async (t) => {
  for (const world of [...FALLING_WITH_MOONS, ...FALLING_WITH_GATHERED]) {
    await t.test(world.label, () => {
      const [star] = laidAs(world).bodies;
      const planet = star.swallowed.find(({ of }) => of === null);
      assert.ok(planet !== undefined, "its star has swallowed it");
      const { name } = planet;
      const eve = fallOf(star, planet) * (1 - FALL_EVE);
      const drawn = laidAs(world, eve).bodies.find((body) => body.name === name);
      assert.ok(drawn?.drawn !== null && drawn?.drawn !== undefined, `${name} is being drawn in`);
      assert.ok(drawn.physics.orbit < drawn.drawn.from && drawn.drawn.falls !== null);
      const later = laidAs(world, eve + LATER);
      const gone = star.swallowed
        .filter((entry) => fallOf(star, entry) <= eve + LATER)
        .map((entry) => entry.name);
      assert.ok(gone.includes(name) && !later.bodies.some((body) => gone.includes(body.name)));
      const taken = later.bodies[0].swallowed.find((entry) => entry.name === name);
      assert.ok(taken !== undefined && taken.of === null);
      assert.ok(Math.abs(taken.since - (LATER - drawn.drawn.falls)) < 1e-3 * GIGAYEAR);
    });
  }
});

const SHAKEN_FROM = 0.2 * GIGAYEAR;

const shakenOf = (world: World, system: Sketch): string => {
  const { bodies: before } = laidAs(world, SHAKEN_FROM);
  const beside = before.filter(({ shared }) => shared !== null);
  assert.equal(beside.length, 1, "a moon stands at sixty degrees from another");
  const [{ name, shared }] = beside;
  const lead = before[shared?.with ?? 0].name;
  assert.ok(
    system.bodies.some((body) => body.name === lead),
    "the other is there still",
  );
  assert.ok(!system.bodies.some((body) => body.name === name), "and it is not");
  assert.ok(!system.bodies.some(({ swallowed }) => swallowed.some((one) => one.name === name)));
  return name;
};

test("a moon shaken loose from sixty degrees is traced while it is a body and not once it is lost", async (t) => {
  for (const world of SHAKEN_LOOSE) {
    await t.test(world.label, () => {
      const system = tracedSystem(1, planOf(world));
      const name = shakenOf(world, system);
      assert.ok(orbitThen(system, name, SHAKEN_FROM) !== null, "while it is a body");
      assert.equal(orbitThen(system, name, world.age), null, "once it is lost");
    });
  }
});

const SHED = 1.2;

const STAR_LEFT = 0.5 * GIGAYEAR;

const lossIn = (read: Sketch, name: string, from: number, until: number) => {
  let [held, lost] = [from, until];
  for (let halving = 0; halving < 60; halving++) {
    const middle = (held + lost) / 2;
    if (orbitThen(read, name, middle) === null) {
      lost = middle;
    } else {
      held = middle;
    }
  }
  return lost;
};

test("a moon shaken loose from sixty degrees is lost at one time, whatever age it is read at", async (t) => {
  for (const world of SHAKEN_LOOSE) {
    await t.test(world.label, () => {
      const { age } = world;
      const system = tracedSystem(1, planOf(world));
      const name = shakenOf(world, system);
      const { name: sun, physics } = system.bodies[0];
      const ended = wholeIn(SUN_MASS, physics.metals ?? 0) * SHED;
      const later = [2 * age, ended].map((read) => tracedSystem(1, planOf(world, read)));
      const left = later[1].bodies.find((body) => body.name === sun);
      assert.ok(left !== undefined && left.physics.mass < 0.6 * SUN_MASS, "its star has shed");
      const loss = lossIn(system, name, SHAKEN_FROM, age);
      const bodyAt = (moment: number) =>
        laidAs(world, moment).bodies.some((body) => body.name === name);
      assert.ok(loss > SHAKEN_FROM && loss < age, `lost at ${loss / GIGAYEAR}`);
      for (const read of later) {
        assert.equal(lossIn(read, name, SHAKEN_FROM, age), loss, "read later");
        assert.ok(!read.bodies.some((body) => body.name === name), "it comes back");
      }
      assert.ok(bodyAt(loss * (1 - 1e-9)), "just before its loss");
      assert.ok(!bodyAt(loss * (1 + 1e-9)), "just after its loss");
    });
  }
});

test("a ringed planet in gas goes with a star that leaves the system, which is laid at each age after", async (t) => {
  for (const world of GONE_WITH_STAR) {
    await t.test(world.label, () => {
      const { bodies: laid } = laidAs(world);
      const planet = laid.find(({ parent, physics }) => parent === 1 && !starborn(physics));
      assert.ok(planet !== undefined && wrapped(planet.physics), "a planet in gas");
      assert.ok(planet.physics.disks.length > 0, "with a ring");
      const gone = [planet.name, laid[1].name];
      for (const age of [STAR_LEFT, 6 * STAR_LEFT, 24 * STAR_LEFT]) {
        const { bodies } = sketchSystem(1, planOf(world, age));
        assert.ok(!bodies.some(({ name }) => gone.includes(name)), `${gone} at ${age / GIGAYEAR}`);
        for (const { name, physics } of bodies) {
          const read = [physics.orbit, physics.radius, physics.heat, physics.glow];
          assert.ok(read.every(Number.isFinite), `${name} at ${age / GIGAYEAR}: ${read}`);
        }
      }
    });
  }
});

const SWUNG_BY = 10 * GIGAYEAR;

test("a moon the swing of a resonance shakes loose from sixty degrees is a body until then, whatever age it is read at", async (t) => {
  for (const world of SWUNG_LOOSE) {
    await t.test(world.label, () => {
      const { bodies: laid } = laidAs(world);
      const beside = laid.filter(({ shared }) => shared !== null);
      assert.equal(beside.length, 1, "a moon stands at sixty degrees from another");
      const [{ name, shared }] = beside;
      const led = laid[shared?.with ?? 0].name;
      const reads = [SWUNG_BY, 1.3 * SWUNG_BY].map((age) => tracedSystem(1, planOf(world, age)));
      const [loss, again] = reads.map((read) => lossIn(read, name, world.age, SWUNG_BY));
      assert.ok(loss > 1.1 * world.age && loss < SWUNG_BY, `lost at ${loss / GIGAYEAR}`);
      const { bodies } = laidAs(world, loss * (1 - 1e-9));
      const [lead] = bodies.filter((body) => body.name === led).map(({ physics }) => physics);
      const [star, planet] = bodies.map(({ physics }) => physics);
      const hold = hillOf(planet.orbit * (1 - planet.stretch), planet.mass, star.mass);
      assert.ok(lead.stretch > 0.03, "a resonance has stretched the orbit of the two");
      assert.ok(lead.orbit * (1 + lead.stretch) < SHARE_REST * hold, "deep in the planet's hold");
      assert.equal(again, loss, "read later");
      assert.ok(
        bodies.some((body) => body.name === name),
        "just before its loss",
      );
      const after = [loss * (1 + 1e-9), ...reads.map(({ bodies: [sun] }) => sun.physics.age)];
      for (const age of after) {
        const gone = !laidAs(world, age).bodies.some((body) => body.name === name);
        assert.ok(gone, `after its loss, read at ${age / GIGAYEAR}`);
      }
    });
  }
});

test("a moon that tides carry past a twentieth of its planet's hold stays lost once its star sheds and the hold widens", () => {
  const { mass, radius, fluid } = earths(1);
  const orbit = 3 * ASTRONOMICAL_UNIT;
  const planet = sinkerOf(sun, { mass, radius, fluid }, orbit, 0);
  const bearer: Bearer = {
    stages: [{ from: 0, mass, radius, ice: 0 }],
    born: 0,
    day: 86164,
    bid: Number.POSITIVE_INFINITY,
    tide: null,
    turning: 0.331,
    tied: Number.POSITIVE_INFINITY,
    hold: hillOf(orbit, mass, SUN_MASS),
    rest: 0.4,
    edge: 0.4,
  };
  const path = pathOf(bearer, {
    mass: 5e21,
    orbit: 1.2e8,
    born: 0,
    stretch: 0,
    grain: 3300,
    far: Number.POSITIVE_INFINITY,
    led: false,
    seed: 0,
    regular: false,
    damping: null,
  });
  const far = (time: number) => fateOf(bearer, path, time).orbit;
  const carried = (time: number) => {
    const drift = planet.at(time);
    assert.equal(drift.fell, null);
    const star = sun.life(time).mass;
    return { time, near: ((drift.orbit * SUN_MASS) / star) * (1 - drift.stretch), mass, star };
  };
  const shareAt = (time: number) => {
    const { near, star } = carried(time);
    return far(time) / hillOf(near, mass, star);
  };
  const lossBy = (age: number) =>
    slippedAt({ from: 0.01 * GIGAYEAR, turns: [], share: SHARE_REST, far, carried }, age);
  const shed = starLife(SUN_MASS) * SHED;
  assert.ok(shareAt(2 * GIGAYEAR) < SHARE_REST && shareAt(9 * GIGAYEAR) > SHARE_REST);
  assert.ok(shareAt(shed) < 0.6 * SHARE_REST, `the hold widens: ${shareAt(shed)}`);
  assert.ok(lossBy(2 * GIGAYEAR) > 2 * GIGAYEAR, "it is a body before");
  const loss = lossBy(9 * GIGAYEAR);
  assert.ok(Math.abs(shareAt(loss) / SHARE_REST - 1) < 1e-9, `${shareAt(loss)}`);
  for (const age of [loss * (1 + 1e-9), 5 * GIGAYEAR, shed, 1.2 * shed]) {
    assert.equal(lossBy(age), loss, `read at ${age / GIGAYEAR}`);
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

test("a mark is at one time, whatever age it is asked at", () => {
  const dwarf = trackOf(0.1 * SUN_MASS);
  const far = sinkerOf(dwarf, earths(1), 30 * ASTRONOMICAL_UNIT, 0.2);
  for (const since of [0.1 * dwarf.dawn, 7 * dwarf.dawn]) {
    const marks = [1.001, 1.1, 2, 9, 60].map((late) =>
      far.first(late * since, ({ time }) => time >= since),
    );
    assert.ok(marks[0] !== null && Math.abs(marks[0].time / since - 1) < 1e-6);
    for (const mark of marks) {
      assert.deepEqual(mark, marks[0]);
    }
  }
  const sun = trackOf(SUN_MASS);
  const swept = sinkerOf(sun, earths(1), 3 * ASTRONOMICAL_UNIT, 0);
  const since = 3 * GIGAYEAR;
  const [young, old] = [1.001 * since, sun.end].map((age) =>
    swept.first(age, ({ time }) => time >= since),
  );
  assert.ok(young !== null && Math.abs(young.time / since - 1) < 1e-6);
  assert.deepEqual(old, young);
});

test("a mark is found round a star that burns hydrogen from its birth", () => {
  const giant = trackOf(20 * SUN_MASS);
  assert.equal(giant.dawn, 0);
  const far = sinkerOf(giant, earths(1), 30 * ASTRONOMICAL_UNIT, 0.2);
  const since = 0.3 * giant.main;
  const marks = [1.001, 2, 3].map((late) => far.first(late * since, ({ time }) => time >= since));
  assert.ok(marks[0] !== null && Math.abs(marks[0].time / since - 1) < 1e-6);
  for (const mark of marks) {
    assert.deepEqual(mark, marks[0]);
  }
});

test("the planets of a star that burns hydrogen from its birth are held at one time, and their moons are laid", () => {
  const star = 8 * SUN_MASS;
  assert.equal(trackOf(star).dawn, 0);
  const [young, old] = [0.3, 0.6].map((share) =>
    tracedSystem(1, planOf(ROUND_EIGHT_SUNS, share * starLife(star))),
  );
  const [{ physics: sun }, held, giant] = young.bodies;
  assert.ok(Math.abs(sun.mass / star - 1) < 0.01, `${sun.mass / SUN_MASS} Suns`);
  assert.equal(young.bodies.filter(({ parent }) => parent === giant.id).length, 2, "its moons");
  for (const { name } of young.bodies) {
    const [since, again] = [young, old].map(
      (system) => recordFor(system, name)?.legs.find(({ what }) => what === "held")?.from,
    );
    assert.equal(again, since, name);
    assert.ok(name !== held.name || (since ?? sun.age) < sun.age, `${name} is not held yet`);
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

interface Falling {
  planet: Swallowed;
  torn: Swallowed[];
  kept: Swallowed[];
}

function fallingOf(star: Body): Falling[] {
  return star.swallowed
    .filter(({ of }) => of === null)
    .map((planet) => {
      const moons = star.swallowed.filter(({ of }) => of === planet.name);
      return {
        planet,
        torn: moons
          .filter(({ since }) => since < planet.since)
          .sort((one, two) => two.since - one.since),
        kept: moons.filter(({ since }) => since >= planet.since),
      };
    });
}

function tornFallingOf(star: Body): Falling {
  const falling = fallingOf(star).find(({ torn, kept }) => torn.length > 0 && kept.length > 0);
  assert.ok(falling !== undefined, "a planet falls in with one moon and without another");
  return falling;
}

const eveOf = (star: Body, sinces: number[]) => {
  const first = Math.max(...sinces);
  return star.physics.age - first - 2 * trimmedOf(first);
};

function tornEveOf(star: Body, { planet, kept }: Falling): number {
  return eveOf(star, [planet.since, ...kept.map(({ since }) => since)]);
}

const readsAfter = (star: Body, { planet, torn }: Falling) => {
  const [down, last] = [planet, torn[0]].map((one) => fallOf(star, one));
  return { between: (down + last) / 2, late: last + AFTER };
};

test("a moon is torn from a planet its star draws in at the edge of the hold, by the stretch it has", async (t) => {
  for (const world of FALLING_WITH_MOONS) {
    await t.test(world.label, () => {
      const [star] = laidAs(world).bodies;
      const falling = tornFallingOf(star);
      const eve = tornEveOf(star, falling);
      const { planet, torn } = falling;
      const { between } = readsAfter(star, falling);
      const read = (age: number) => tracedSystem(1, planOf(world, age));
      const [first, later] = [eve, between].map(read);
      for (const { name } of torn) {
        const loss = lossIn(first, name, GIGAYEAR, eve);
        assert.ok(loss < eve, `${name} is torn away before ${eve / GIGAYEAR}`);
        assert.equal(
          lossIn(later, name, GIGAYEAR, eve),
          loss,
          `${name} read at ${between / GIGAYEAR}`,
        );
        const before = read(loss * (1 - 1e-9)).bodies;
        const moon = before.find((body) => body.name === name);
        const host = before.find((body) => body.name === planet.name);
        assert.ok(moon !== undefined && host !== undefined && moon.parent === host.id, name);
        const { mass, lost, orbit, stretch } = host.physics;
        const hold =
          orbit * (1 - stretch) * Math.cbrt((mass + lost) / (3 * before[0].physics.mass));
        const share = (moon.physics.orbit * (1 + moon.physics.stretch)) / hold;
        assert.ok(share > 0.39 && share < 0.401, `${name} is torn at ${share} of the hold`);
      }
    });
  }
});

test("the moons of a planet drawn into its star are torn away or go in with it", async (t) => {
  for (const world of FALLING_WITH_MOONS) {
    await t.test(world.label, () => {
      const [star] = laidAs(world).bodies;
      const falling = tornFallingOf(star);
      const eve = tornEveOf(star, falling);
      const { planet, torn, kept } = falling;
      const reads = readsAfter(star, falling);
      const at = (age: number) => sketchSystem(1, planOf(world, age));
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
      const after = at(reads.between);
      const left = after.bodies.find((body) => body.name === freedName);
      assert.equal(left?.parent, 0);
      assert.equal(left?.freed?.from, planet.name);
      assert.ok(left?.freed?.falls !== null && (left?.freed?.falls ?? 0) > 0);
      const eaten = new Map(after.bodies[0].swallowed.map((entry) => [entry.name, entry]));
      const wentIn = (name: string) => {
        const since = eaten.get(name)?.since ?? 0;
        const [told, close] = [reads.between - since, 2 * trimmedOf(since)];
        let [held, gone] = [told - close, told + close];
        for (let halving = 0; halving < 12; halving++) {
          const middle = (held + gone) / 2;
          if (at(middle).bodies.some((body) => body.name === name)) {
            held = middle;
          } else {
            gone = middle;
          }
        }
        return held;
      };
      const fell = wentIn(planet.name);
      for (const { name } of kept) {
        assert.equal(eaten.get(name)?.of, planet.name);
        const dove = wentIn(name);
        assert.ok(dove < fell, `${name} went in ${(fell - dove) / YEAR} years before`);
        const { bodies } = at(dove);
        const [taker, held, moon] = [sun.name, planet.name, name].map(
          (one) => bodies.find((body) => body.name === one)?.physics,
        );
        assert.ok(taker !== undefined && held !== undefined && moon !== undefined, name);
        const near = held.orbit * (1 - held.stretch) - moon.orbit * (1 + moon.stretch);
        const grain = densityOf(moon.mass, moon.radius);
        const met = near / tornAt(taker.radius, densityOf(taker.mass, taker.radius), grain);
        assert.ok(
          met > 0.999 && met < 1.001,
          `${name} went in at ${met} of where its star tears it`,
        );
      }
      const late = new Map(at(reads.late).bodies[0].swallowed.map((entry) => [entry.name, entry]));
      assert.equal(late.get(freedName)?.of, planet.name);
      const since = late.get(planet.name)?.since ?? 0;
      assert.ok(
        (late.get(freedName)?.since ?? since) < since,
        `${freedName} was torn away and fell later`,
      );
      assert.deepEqual(
        [...late.keys()].sort(),
        star.swallowed
          .filter((entry) => fallOf(star, entry) <= reads.late)
          .map(({ name }) => name)
          .sort(),
      );
    });
  }
  for (const world of FALLING_WITH_GATHERED) {
    await t.test(world.label, () => {
      const [star] = laidAs(world).bodies;
      const { name } = star.swallowed.find(({ of }) => of === null) ?? {};
      const chained = (age: number) => sketchSystem(1, planOf(world, age));
      const gatheredAt = (age: number) => {
        const { bodies } = chained(age);
        const planet = bodies.find((body) => body.name === name);
        assert.ok(planet !== undefined);
        return bodies
          .filter((body) => body.parent === planet.id && body.gathered !== null)
          .map((body) => body.name);
      };
      const gathered = gatheredAt(4.5 * GIGAYEAR);
      assert.ok(gathered.length > 0, "its ring has gathered a moon");
      const eve = eveOf(
        star,
        star.swallowed
          .filter((entry) => entry.of === null || gathered.includes(entry.name))
          .map(({ since }) => since),
      );
      assert.deepEqual(gatheredAt(eve), gathered);
      const swallowed = new Map(
        chained(eve + CHAINED).bodies[0].swallowed.map((entry) => [entry.name, entry]),
      );
      for (const moon of gathered) {
        assert.equal(swallowed.get(moon)?.of, name, moon);
      }
    });
  }
});
