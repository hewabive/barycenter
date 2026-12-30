import assert from "node:assert/strict";
import { test } from "node:test";
import { sharing, spent } from "../census/claims/measures.ts";
import { arranged, sweptShare } from "../src/arranged.ts";
import { zonedClimate } from "../src/bands.ts";
import { GROWN_MOST } from "../src/disks.ts";
import { hardOf, ionizingOf, SUN_IONIZING, starSent, windOf } from "../src/glare.ts";
import {
  ASTRONOMICAL_UNIT,
  centreOf,
  classOf,
  climateOf,
  columnOf,
  createSystem,
  EARTH_AIR,
  EARTH_GRAVITY,
  EARTH_MASS,
  EARTH_RADIUS,
  GIGAYEAR,
  GRAVITY,
  hubOf,
  midplaneOf,
  planeOf,
  poleOf,
  positionOf,
  STAR_LEAST,
  SUN_GLOW,
  SUN_HEAT,
  SUN_MASS,
  seaCover,
  shareOf,
  sketchSystem,
  solarSketch,
  spinOf,
  starborn,
  stocked,
  stoodOf,
  strippedShare,
  surveySystem,
  swayOf,
  turningOf,
  weightOf,
  wrapped,
} from "../src/index.ts";
import { radiusOf } from "../src/interior.ts";
import { coolingOf } from "../src/lots.ts";
import {
  BOLTZMANN,
  DALTON,
  DAY,
  densityOf,
  fledBetween,
  GAS_WEIGHT,
  hillOf,
  lifeOf,
  mainOf,
  recombinedBetween,
  rocheOf,
  seenRadius,
  shoreOf,
  starSpan,
  THICK_AIR,
  wornBetween,
  YEAR,
  yearOf,
} from "../src/physics.ts";
import { sweepTimeOf } from "../src/planets.ts";
import { rockBedOf } from "../src/pour.ts";
import { firstZero } from "../src/solve.ts";
import { lockOf } from "../src/tides.ts";
import { type Body, GASES, type Physics, type Vector } from "../src/types.ts";
import { WATER_CRITICAL } from "../src/vapor.ts";
import { cross, dot, normalize } from "../src/vector.ts";
import { SEEDS, sketched, sketches } from "./systems.ts";
import {
  BELTED,
  CYCLED,
  DRAWN_IN,
  diskGoneOf,
  GIVEN_GIANTS,
  LONE_GIANT,
  laidAs,
  YOUNG_GIANT,
  YOUNG_WIDE,
} from "./worlds.ts";

test("a system has one star at its root and others around it", () => {
  for (const seed of SEEDS) {
    const system = sketched(seed, { star: null });
    assert.deepEqual(
      system.bodies.map((body) => body.id),
      system.bodies.map((_, index) => index),
    );
    assert.equal(system.bodies.filter((body) => body.parent === null).length, 1);
    assert.ok(system.bodies[0].physics.mass >= STAR_LEAST);
    assert.equal(new Set(system.bodies.map((body) => body.name)).size, system.bodies.length);
    for (const body of system.bodies) {
      const at = hubOf(system, body.id, 1234);
      if (body.parent === null) {
        assert.deepEqual(at, { x: 0, y: 0, z: 0 });
        continue;
      }
      const around = system.bodies[body.parent];
      assert.ok(body.orbit > body.radius + around.radius);
      if (sharing(system, body)) {
        continue;
      }
      const share = 1 - swayOf(system, body.id);
      const center = centreOf(system, body.id, 1234);
      const away = Math.hypot(at.x - center.x, at.y - center.y, at.z - center.z) / share;
      assert.ok(Math.abs(away / body.orbit - 1) < 1e-9);
      const later = hubOf(system, body.id, 1234 + body.year);
      const moved = centreOf(system, body.id, 1234 + body.year);
      const drift = Math.hypot(
        later.x - moved.x - at.x + center.x,
        later.y - moved.y - at.y + center.y,
        later.z - moved.z - at.z + center.z,
      );
      assert.ok(drift < 1e-6 * body.orbit);
    }
  }
});

const inGas = (physics: Physics) => wrapped(physics) && !starborn(physics);

const fedGiants = [0.4, 0.55].map((share) => ({
  label: `${GIVEN_GIANTS.label} at ${share} of the life of their disk`,
  system: laidAs(GIVEN_GIANTS, share * diskGoneOf(GIVEN_GIANTS)),
}));

test("the physics of every body holds together", () => {
  let fed = 0;
  for (const { label: world, system } of [...sketches(), ...fedGiants]) {
    for (const body of system.bodies) {
      const { physics } = body;
      const label = `${world}, ${body.name}`;
      const whole = physics.iron + physics.rock + physics.ice + physics.gas;
      assert.ok(Math.abs(whole - 1) < 1e-3, label);
      assert.ok(physics.mass > 0 && physics.radius > 0 && physics.heat > 0, label);
      assert.ok(physics.coldest <= physics.heat && physics.heat <= physics.hottest, label);
      const airy = physics.air > 0 || (wrapped(physics) && physics.mass < STAR_LEAST);
      const gases = physics.gases.reduce((sum, part) => sum + part, 0);
      assert.ok(airy ? Math.abs(gases - 1) < 1e-3 : physics.gases.length === 0, label);
      const density = densityOf(physics.mass, physics.radius);
      const swollen =
        starborn(physics) &&
        (physics.age >= starSpan(physics.mass) ||
          physics.radius > mainOf(physics.mass, physics.age).radius);
      assert.ok(
        spent(physics) ||
          swollen ||
          ((inGas(physics) || density > 50) && density < (physics.glow > 0 ? 200000 : 20000)),
        `${label}: ${density}`,
      );
      assert.equal(physics.glow > 0, wrapped(physics), label);
      assert.equal(
        (physics.tide ?? 0) > 0,
        wrapped(physics) && !starborn(physics),
        `${label} yield`,
      );
      assert.equal(physics.light > 0, body.parent !== null, label);
      assert.equal(physics.age, system.bodies[0].physics.age, label);
      assert.equal(body.disks.length, physics.disks.length, label);
      const grown = physics.age >= GROWN_MOST;
      for (const disk of physics.disks) {
        assert.ok(disk.inner > physics.radius && disk.outer > disk.inner, label);
        assert.ok(disk.mass >= 0 && disk.depth >= 0 && disk.gas >= 0, label);
        assert.ok(!grown || (disk.mass > 0 && disk.depth > 0 && disk.gas === 0), label);
        if (body.parent !== null && !starborn(physics) && disk.lasts === 0) {
          const pull = system.bodies[body.parent].physics.mass;
          assert.ok(disk.gas > 0 && disk.gas < 0.021 * physics.mass && !grown, label);
          assert.ok(disk.outer < 0.41 * hillOf(physics.orbit, physics.mass, pull), label);
          assert.ok(disk.height > 0.03 && disk.height <= 0.3 && disk.grain < 1e-4, label);
          fed += 1;
        } else if (body.parent !== null && !starborn(physics)) {
          const pull = system.bodies[body.parent].physics.mass;
          assert.ok(disk.outer < rocheOf(physics.radius, density, 900), label);
          assert.ok(disk.outer < 0.34 * hillOf(physics.orbit, physics.mass, pull), label);
          assert.ok(disk.depth < 1e3, `${label}: ${disk.depth}`);
          assert.ok(disk.gas === 0 && (disk.depth >= 2e-3 || !grown), label);
          const deep = disk.height * Math.sqrt(disk.inner * disk.outer);
          assert.ok(Math.abs(deep - 10) < 0.01 && disk.flare === -1 && disk.grain === 1, label);
          assert.ok(disk.wreck !== null && disk.since >= 0 && disk.since <= physics.age, label);
        } else {
          assert.equal(disk.wreck, null, label);
          assert.ok(disk.depth < 1e-4 || !grown, label);
          assert.ok(disk.depth < 2e-5 || physics.age < 2e9 * YEAR, `${label} dust`);
          assert.ok(disk.height > 0 && disk.height < 0.5 && disk.grain > 0, `${label} stands`);
          assert.ok(disk.gas > 0 ? disk.grain < 1e-4 : disk.flare === 0, label);
          assert.ok(disk.gas > 0 || disk.height >= 0.04, label);
        }
      }
      if (body.parent === null) {
        assert.ok(physics.glow > 0, label);
        continue;
      }
      const around = system.bodies[body.parent].physics;
      const lead = body.shared === null ? body : system.bodies[body.shared.with];
      const beside = system.bodies.filter((kin) => kin.parent === body.parent);
      const yearWith = (isWithin: (orbit: number) => boolean) => {
        const within = beside
          .filter((kin) => isWithin(kin.physics.orbit) || (kin.shared?.with ?? kin.id) === lead.id)
          .reduce((sum, kin) => sum + weightOf(system, kin.id), 0);
        return yearOf(physics.orbit, around.mass + within);
      };
      const years = [
        yearWith((orbit) => orbit < physics.orbit),
        yearWith((orbit) => orbit <= physics.orbit),
      ];
      assert.ok(
        years.some((year) => Math.abs(physics.year / year - 1) < 3e-4),
        label,
      );
      assert.ok(physics.stretch >= 0 && physics.stretch < 1, label);
      assert.ok(physics.orbit * (1 - physics.stretch) > around.radius + physics.radius, label);
      assert.ok(physics.mass < around.mass, label);
      const host = system.bodies[body.parent].parent;
      if (host !== null) {
        const spun = { ...physics, tide: physics.tide ?? null, turning: turningOf(physics) };
        const free = lockOf(spun, around.mass, physics.orbit) > 0.5 * physics.age;
        assert.ok(physics.lock === 1 || around.mass >= STAR_LEAST || free, label);
        const pull = system.bodies[host].physics.mass;
        const nearest = around.orbit * (1 - around.stretch);
        const farthest = physics.orbit * (1 + physics.stretch);
        assert.ok(farthest < hillOf(nearest, around.mass, pull), label);
      }
    }
  }
  assert.ok(fed >= 2 * fedGiants.length, `${fed} disks of planets that take gas`);
});

const HELD_LEAST = 20;

const heldBy = ({ mass, radius, heat }: Pick<Physics, "mass" | "radius" | "heat">) =>
  (GRAVITY * mass * GAS_WEIGHT * DALTON) / (BOLTZMANN * heat * radius);

const looseOf = (bodies: { label: string; physics: Physics }[]) =>
  bodies
    .map(({ label, physics }) => ({ label, held: heldBy(physics) }))
    .filter(({ held }) => !(held >= HELD_LEAST))
    .map(({ label, held }) => `${label}: ${held}`);

test("a planet in gas is no wider than a twentieth of GM/c², where Owen and Wu 2016 see its boil-off end", () => {
  const given = [LONE_GIANT, YOUNG_GIANT, ...CYCLED].map((world) => ({
    label: world.label,
    system: laidAs(world),
  }));
  const bodies = [...sketches(), ...given].flatMap(({ label, system }) =>
    system.bodies
      .filter(({ physics }) => inGas(physics))
      .map(({ name, physics }) => ({ label: `${label}, ${name}`, physics })),
  );
  assert.ok(bodies.length > 15, `${bodies.length} planets in gas`);
  assert.deepEqual(looseOf(bodies), []);
});

const USUAL = 0.6;

const coldDwarfOf = (vigor: number, bare: number) => {
  const [mass, lit, age] = [4.5 * EARTH_MASS, 250, 0.01 * GIGAYEAR];
  const body = { mass, vigor, iron: 0.17, rock: 0.35, ice: 0.33, gas: 0.15 };
  const inner = coolingOf(body, age - bare, lit)(age, lit);
  const heat = (inner ** 4 + lit ** 4) ** 0.25;
  return heldBy({ mass, radius: radiusOf(mass, body, inner, lit), heat });
};

test("the activity drawn for a cold gas dwarf leaves it no wider than a twentieth of GM/c² at ten million years", {
  todo: "the most activity lays it at 13, with a heat it never held: issue #570, gas-cooling.md",
}, () => {
  const held = coldDwarfOf(1, 5e6 * YEAR);
  assert.ok(held >= HELD_LEAST, `${held}`);
});

test("a cold gas dwarf is no wider than a twentieth of GM/c² two million years after its disk went", {
  todo: "it stands at 18, as its clock starts hotter than its loss of gas left it: issue #570, gas-cooling.md",
}, () => {
  const held = coldDwarfOf(USUAL, 2e6 * YEAR);
  assert.ok(held >= HELD_LEAST, `${held}`);
});

test("a young gas dwarf of more than 3 Earths and the usual activity is no wider than a twentieth of GM/c² five million years after its disk went", () => {
  const held = coldDwarfOf(USUAL, 5e6 * YEAR);
  assert.ok(held >= HELD_LEAST, `${held}`);
  const { physics } = laidAs(YOUNG_WIDE, diskGoneOf(YOUNG_WIDE) + 5e6 * YEAR).bodies[1];
  assert.ok(
    classOf(physics) === "gas dwarf" && physics.mass > 3 * EARTH_MASS,
    `${classOf(physics)} of ${physics.mass / EARTH_MASS} Earths`,
  );
  assert.deepEqual(looseOf([{ label: YOUNG_WIDE.label, physics }]), []);
});

test("the ring of a body its star drew in ends at 0.33 of its Hill radius where it circles now", () => {
  const readAt = (age?: number) => {
    const [star, planet] = laidAs(DRAWN_IN, age).bodies;
    return { physics: planet.physics, star: star.physics };
  };
  const { physics, star } = readAt();
  const { orbit, stretch, mass, disks } = physics;
  const room = 0.33 * hillOf(orbit * (1 - stretch), mass, star.mass);
  const younger = readAt(0.5 * physics.age).physics.disks;
  assert.ok(
    disks.length === 1 && younger.length === 1 && younger[0].outer > 1.005 * room,
    "it has a ring that reached farther at half its age than it has room for now",
  );
  assert.ok(Math.abs(disks[0].outer / room - 1) < 1e-3, `${disks[0].outer / room}`);
});

const FAR_DRAWN_SEEDS = [174, 367];

test("the drawn scale keeps the order and the nesting of the real one", () => {
  const far = FAR_DRAWN_SEEDS.map((seed) => ({
    label: `seed ${seed}`,
    system: sketched(seed, { star: null }),
  }));
  for (const { label: world, system } of [...sketches(), ...far]) {
    const own = (id: number): number => {
      const body = system.bodies[id];
      const rings = body.parent === null || starborn(body.physics) ? [] : body.disks;
      return Math.max(body.radius, ...rings.map((lane) => lane.outer));
    };
    const reach = (id: number): number => {
      const moons = system.bodies.filter((moon) => moon.parent === id);
      return Math.max(own(id), ...moons.map((moon) => moon.orbit + reach(moon.id)));
    };
    const root = system.bodies[0];
    root.disks.forEach((lane, index) => {
      const belt = root.physics.disks[index];
      assert.ok(lane.outer > lane.inner && lane.inner > root.radius, world);
      for (const planet of system.bodies.filter((body) => body.parent === 0)) {
        const within = planet.physics.orbit >= belt.inner && planet.physics.orbit <= belt.outer;
        const span = reach(planet.id);
        const [near, far] = [planet.orbit - span, planet.orbit + span];
        const inside = planet.physics.orbit < belt.inner;
        assert.ok(
          within
            ? near > lane.inner && far < lane.outer
            : inside
              ? far < lane.inner
              : near > lane.outer,
          `${world}, ${planet.name} and a belt`,
        );
      }
    });
    for (const body of system.bodies) {
      const label = `${world}, ${body.name}`;
      const around = system.bodies
        .filter((other) => other.parent === body.id && other.shared === null)
        .sort((left, right) => left.physics.orbit - right.physics.orbit);
      for (const other of system.bodies.filter((kin) => kin.shared?.with === body.id)) {
        assert.equal(other.orbit, body.orbit, label);
        assert.equal(other.year, body.year, label);
        assert.equal(other.parent, body.parent, label);
      }
      around.forEach((child, index) => {
        const before = index === 0 ? null : around[index - 1];
        const edge = before === null ? own(body.id) : before.orbit + reach(before.id);
        const clear = child.orbit - reach(child.id) > edge;
        const [crowded, close] = [child, before].map(
          (kin) => kin !== null && sweptShare(system.bodies, kin) < 1,
        );
        const kept = crowded && close && before !== null ? child.orbit >= before.orbit : clear;
        assert.ok(kept, `${label}, ${before?.name}, ${child.name}`);
        assert.equal(child.day === child.year, child.physics.day === child.physics.year, label);
      });
      for (const other of system.bodies) {
        if (seenRadius(other.physics) > seenRadius(body.physics)) {
          assert.ok(other.radius >= body.radius, label);
        }
        if (other.parent === body.parent && other.physics.year > body.physics.year) {
          assert.ok(other.year >= body.year, label);
        }
      }
    }
  }
});

test("a planet is drawn clear of a belt it lies on the edge of", () => {
  const [root, inside, outside] = laidAs(BELTED).bodies;
  assert.equal(root.disks.length, 1);
  const [[lane], [belt]] = [root.disks, root.physics.disks];
  const near = [inside.physics.orbit / belt.inner, outside.physics.orbit / belt.outer];
  assert.ok(near[0] > 0.99 && near[0] < 1 && near[1] > 1 && near[1] < 1.01, `${near}`);
  assert.ok(inside.orbit + inside.radius < lane.inner);
  assert.ok(outside.orbit - outside.radius > lane.outer);
});

test("on the drawn scale what circles a star goes round in one plane, and a moon over the equator of its planet, each the way it goes", () => {
  let moons = 0;
  for (const { label: world, system } of sketches()) {
    const flat = ({ x, y, z }: Vector) => Math.hypot(x, z) < 1e-9 * Math.abs(y);
    for (const body of system.bodies) {
      if (body.parent === null) {
        continue;
      }
      const label = `${world}, ${body.name}`;
      const host = system.bodies[body.parent];
      const up = planeOf(stoodOf(body));
      if (starborn(host.physics)) {
        assert.ok(flat(up), label);
        assert.ok(flat(midplaneOf(stoodOf(host))), label);
        const along = dot(planeOf(body), midplaneOf(host));
        assert.ok(along * dot(up, midplaneOf(stoodOf(host))) >= 0, label);
      } else {
        const equator = poleOf(stoodOf(host));
        assert.ok(Math.abs(Math.abs(dot(up, equator)) - 1) < 1e-9, label);
        assert.ok(dot(up, equator) * dot(planeOf(body), poleOf(host)) >= 0, label);
        moons += 1;
      }
    }
  }
  assert.ok(moons > 10, `${moons} moons`);
});

test("on the drawn scale a body turns to the middle it circles the ground it turns there on the real one", () => {
  const seenFrom = (
    { tilt, swing }: { tilt: number; swing: number },
    turn: number,
    way: Vector,
  ) => {
    const up = poleOf({ tilt, swing });
    const zero = { x: Math.cos(swing), y: 0, z: -Math.sin(swing) };
    const angle = Math.atan2(-dot(way, cross(zero, up)), dot(way, zero)) - turn;
    return { level: dot(way, up), across: Math.cos(angle), along: Math.sin(angle) };
  };
  let read = 0;
  for (const { label: world, system } of sketches()) {
    for (const body of system.bodies) {
      if (body.parent === null || sharing(system, body)) {
        continue;
      }
      for (const tick of [0, 777]) {
        const from = (real: boolean) => {
          const [at, middle] = [
            hubOf(system, body.id, tick, real),
            centreOf(system, body.id, tick, real),
          ];
          return normalize({ x: middle.x - at.x, y: middle.y - at.y, z: middle.z - at.z });
        };
        const turn = spinOf(body, tick);
        const real = seenFrom(body, turn, from(true));
        const drawn = seenFrom(stoodOf(body), turn + (body.scheme?.roll ?? 0), from(false));
        const label = `${world}, ${body.name} at ${tick}`;
        assert.ok(Math.abs(real.level - drawn.level) < 1e-6, `${label}: height of its noon`);
        if (Math.abs(real.level) < 0.99) {
          const off = Math.hypot(real.across - drawn.across, real.along - drawn.along);
          assert.ok(off < 1e-5, `${label}: ${off} off its noon`);
        }
        read += 1;
      }
    }
  }
  assert.ok(read > 100);
});

test("orbits that lie close are drawn close, and the gaps between groups stay", () => {
  const [home] = createSystem(1).bodies.slice(1);
  const at = (id: number, orbit: number, stretch: number): Body => ({
    ...home,
    id,
    physics: { ...home.physics, orbit: orbit * home.physics.orbit, stretch },
  });
  const star = createSystem(1).bodies[0];
  const planets = [1, 1.02, 1.04, 1.6].map((orbit, index) => at(index + 1, orbit, 0.6));
  const { radius, orbit, year, day } = home.physics;
  const [, one, two, three, far] = arranged([star, ...planets], { radius, orbit, year, day });
  const free = (inner: Body, outer: Body) =>
    outer.orbit - inner.orbit - inner.radius - outer.radius;
  for (const [inner, outer] of [
    [one, two],
    [two, three],
  ]) {
    assert.ok(free(inner, outer) > 0.4 && free(inner, outer) < 0.6, `${free(inner, outer)}`);
  }
  assert.ok(free(three, far) > 10 * free(one, two), `${free(three, far)}`);
});

test("9 and 36 bodies of 300 Earths from 26 to 44 AU are drawn as wide on orbits stretched 0.99 that all cross as on round ones", () => {
  const { bodies } = solarSketch("R0", {});
  const [sun, earth] = ["Sun", "Earth"].map((name) => {
    const body = bodies.find((one) => one.name === name);
    assert.ok(body !== undefined, name);
    return body;
  });
  const { radius, orbit, year, day } = earth.physics;
  const drawn = (many: number, stretch: number) => {
    const crowd = Array.from({ length: many }, (_, index): Body => {
      const at = (26 + (18 * index) / (many - 1)) * ASTRONOMICAL_UNIT;
      const path = { orbit: at, stretch, year: yearOf(at, sun.physics.mass) };
      const physics = { ...earth.physics, ...path, mass: 300 * EARTH_MASS };
      return { ...earth, id: index + 1, parent: 0, physics };
    });
    const [, ...around] = arranged([sun, ...crowd], { radius, orbit, year, day });
    return Math.max(...around.map((body) => body.orbit));
  };
  for (const many of [9, 36]) {
    const [round, long] = [drawn(many, 0), drawn(many, 0.99)];
    assert.ok(Math.abs(long / round - 1) < 1e-9, `${many}: ${long} for ${round}`);
  }
});

test("the time a body takes to sweep its orbit is that of Margot 2015", () => {
  const table = [
    [317.9, 5.2, 4.0e4],
    [95.19, 9.54, 6.1e3],
    [0.815, 0.723, 9.5e2],
    [1, 1, 8.1e2],
    [14.54, 19.19, 4.2e2],
    [17.15, 30.07, 3.0e2],
    [0.055, 0.387, 1.3e2],
    [0.107, 1.524, 5.4e1],
    [1.6e-4, 2.77, 4.0e-2],
    [2.2e-3, 39.5, 2.8e-2],
    [2.8e-3, 67.7, 2.0e-2],
  ];
  for (const [mass, orbit, margin] of table) {
    const time = sweepTimeOf(mass * EARTH_MASS, orbit * ASTRONOMICAL_UNIT, SUN_MASS);
    const told = ((1e10 * YEAR) / time) ** 0.75;
    assert.ok(Math.abs(told / margin - 1) < 0.05, `${mass} at ${orbit}: ${told} for ${margin}`);
  }
});

test("bodies too light to sweep their orbit share one lane between those that do", () => {
  const { bodies } = solarSketch("R0", {});
  const [sun, earth, mars, pluto] = ["Sun", "Earth", "Mars", "Pluto"].map((name) => {
    const body = bodies.find((one) => one.name === name);
    assert.ok(body !== undefined, name);
    return body;
  });
  const suited = bodies.filter(({ parent }) => parent === sun.id);
  assert.deepEqual(
    suited.filter((body) => sweptShare(bodies, body) < 1).map(({ name }) => name),
    ["Pluto"],
  );
  const [now, late] = [1, 10].map((times) => {
    const older = bodies.map((body) => ({
      ...body,
      physics: { ...body.physics, age: times * body.physics.age },
    }));
    return sweptShare(older, older[pluto.id]);
  });
  assert.ok(now > 0 && now < 0.01 && Math.abs(late / now - 10) < 1e-9, `${now}, ${late}`);
  const placed = (body: Body, id: number, orbit: number): Body => ({
    ...body,
    id,
    parent: 0,
    physics: { ...body.physics, orbit, year: yearOf(orbit, sun.physics.mass) },
  });
  const { radius, orbit, year, day } = earth.physics;
  const [near, far] = [1, 1.2].map((share) => share * orbit);
  const drawn = (many: number) => {
    const crowd = Array.from({ length: many }, (_, index) =>
      placed(pluto, index + 3, near + ((index + 1) / (many + 1)) * (far - near)),
    );
    const heads = [placed(earth, 1, near), placed(mars, 2, far)];
    return arranged([sun, ...heads, ...crowd], { radius, orbit, year, day });
  };
  const [few, many] = [drawn(1), drawn(60)];
  assert.ok(many[2].orbit - many[1].orbit < few[2].orbit - few[1].orbit + 1e-3);
  many.slice(3).forEach((body, index) => {
    const label = `${index}: ${body.orbit}`;
    assert.ok(body.orbit - body.radius > many[1].orbit + many[1].radius, label);
    assert.ok(body.orbit + body.radius < many[2].orbit - many[2].radius, label);
    assert.ok(index === 0 || body.orbit > many[index + 2].orbit, label);
  });
});

test("a void about a small star is drawn narrower, and the orbits beyond it keep their gaps", () => {
  const [star, home] = createSystem(1).bodies;
  const { radius, orbit, year, day } = home.physics;
  const drawn = (share: number, small: number) => {
    const planets = [1, 1.5, 2.2].map((span, index) => ({
      ...home,
      id: index + 1,
      physics: { ...home.physics, orbit: share * span * orbit },
    }));
    const sun = { ...star, physics: { ...star.physics, radius: small * star.physics.radius } };
    return arranged([sun, ...planets], { radius, orbit, year, day });
  };
  const [near, wide, dead] = [drawn(0.2, 1), drawn(5, 1), drawn(5, 0.012)];
  const free = ([sun, first]: Body[]) => first.orbit / sun.radius;
  assert.ok(free(near) < 3 && free(wide) > 3, `${free(near)}, ${free(wide)}`);
  assert.ok(dead[1].orbit < 0.6 * wide[1].orbit, `${dead[1].orbit} by ${wide[1].orbit}`);
  for (const at of [2, 3]) {
    const [gap, same] = [dead, wide].map((bodies) => bodies[at].orbit - bodies[at - 1].orbit);
    assert.ok(Math.abs(gap / same - 1) < 1e-3, `${gap} for ${same}`);
  }
});

test("a survey is the same system on its real scale, with its clock in seconds", () => {
  for (const seed of [1, 2, 26, 396]) {
    const plan = { star: null };
    const drawn = sketchSystem(seed, plan);
    const real = surveySystem(seed, plan);
    assert.equal(real.unit, EARTH_RADIUS);
    assert.equal(real.bodies.length, drawn.bodies.length);
    for (const body of real.bodies) {
      const label = `seed ${seed} ${body.name}`;
      const { physics } = body;
      const sketched = drawn.bodies[body.id];
      assert.deepEqual(physics, sketched.physics, label);
      assert.equal(body.name, sketched.name, label);
      assert.equal(body.phase, sketched.phase, label);
      assert.ok(Math.abs((body.radius * real.unit) / seenRadius(physics) - 1) < 1e-12, label);
      assert.equal(body.day, physics.day, label);
      assert.equal(body.year, body.parent === null ? 0 : physics.year, label);
      assert.equal(body.disks.length, physics.disks.length, label);
      for (const [index, lane] of body.disks.entries()) {
        const disk = physics.disks[index];
        assert.ok(Math.abs((lane.outer * real.unit) / disk.outer - 1) < 1e-12, label);
        assert.ok(lane.year > 0 && lane.inner < lane.outer, label);
      }
      if (body.shared !== null) {
        assert.equal(body.shared.year, body.shared.chase, label);
      }
      const moment = 5e7 + 1e5 * seed;
      const here = positionOf(real, body.id, moment);
      const truly = positionOf(real, body.id, moment, true);
      const far = Math.hypot(truly.x, truly.y, truly.z);
      const off = Math.hypot(
        here.x * real.unit - truly.x,
        here.y * real.unit - truly.y,
        here.z * real.unit - truly.z,
      );
      assert.ok(off <= 1e-9 * (far + 1), label);
      const alone = !real.bodies.some((other) => other.shared?.with === body.id);
      if (body.parent !== null && body.shared === null && alone) {
        const from = (time: number) => {
          const hub = hubOf(real, body.id, time, true);
          const centre = centreOf(real, body.id, time, true);
          return { x: hub.x - centre.x, y: hub.y - centre.y, z: hub.z - centre.z };
        };
        const start = from(moment);
        const round = from(moment + physics.year);
        const moved = Math.hypot(round.x - start.x, round.y - start.y, round.z - start.z);
        assert.ok(moved < 1e-6 * physics.orbit, label);
        const reach = Math.hypot(start.x, start.y, start.z);
        assert.ok(reach <= physics.orbit * (1 + physics.stretch) * (1 + 1e-9), label);
      }
    }
  }
});

test("the air of a body follows from what it keeps and how warm it is", () => {
  const bar = EARTH_AIR;
  const sun = {
    glow: SUN_GLOW,
    pool: bar,
    frozen: false,
    pull: EARTH_GRAVITY,
    hue: SUN_HEAT,
  };
  const share = (found: { gases: number[] }, gas: Parameters<typeof shareOf>[1]) =>
    shareOf({ gases: found.gases } as Parameters<typeof shareOf>[0], gas);

  const earth = climateOf({
    ...sun,
    distance: ASTRONOMICAL_UNIT,
    stock: stocked({
      nitrogen: 0.78 * bar,
      oxygen: 0.21 * bar,
      "carbon dioxide": 4.2e-4 * bar,
      water: 260 * bar,
    }),
  });
  assert.ok(earth.heat > 280 && earth.heat < 295, `earth ${earth.heat}`);
  assert.ok(Math.abs(earth.air / bar - 1) < 0.05);
  assert.ok(share(earth, "carbon dioxide") < 0.001 && share(earth, "water") < 0.03);

  const kept = (
    carbon: number,
    light = 1,
    air = { nitrogen: 0.78, oxygen: 0.21 },
    hue = SUN_HEAT,
  ) =>
    climateOf({
      ...sun,
      hue,
      distance: ASTRONOMICAL_UNIT / Math.sqrt(light),
      stock: stocked({
        nitrogen: air.nitrogen * bar,
        oxygen: air.oxygen * bar,
        "carbon dioxide": carbon * bar,
        water: 260 * bar,
      }),
    });
  const before = kept(4.2e-4).heat;
  const doubled = kept(8.4e-4).heat - before;
  assert.ok(Math.abs(before - 288) < 1, `the Earth before industry ${before}`);
  assert.ok(doubled > 2 && doubled < 2.4, `a doubling of carbon dioxide warms ${doubled}`);
  const edge = (light: number) => kept(10, light, { nitrogen: 1, oxygen: 0 }).heat;
  assert.ok(edge(0.38) >= 273, `carbon dioxide keeps a sea at 0.38 of the light, ${edge(0.38)}`);
  assert.ok(edge(0.32) < 273, `no carbon dioxide keeps a sea at 0.32 of the light, ${edge(0.32)}`);
  const most = (light: number, hue: number) =>
    Math.max(
      ...[1, 2, 4, 8, 16, 32].map(
        (carbon) => kept(carbon, light, { nitrogen: 1, oxygen: 0 }, hue).heat,
      ),
    );
  assert.ok(most(0.37, SUN_HEAT) >= 273, `the outer edge of a Sun ${most(0.37, SUN_HEAT)}`);
  assert.ok(most(0.33, SUN_HEAT) < 273, `beyond the outer edge of a Sun ${most(0.33, SUN_HEAT)}`);
  assert.ok(most(0.27, 3400) >= 273, `the outer edge of a red dwarf ${most(0.27, 3400)}`);
  assert.ok(most(0.37, 7200) < 273, `beyond the outer edge of a hot star ${most(0.37, 7200)}`);

  const venus = climateOf({
    ...sun,
    pull: 8.87,
    distance: 0.723 * ASTRONOMICAL_UNIT,
    stock: stocked({ nitrogen: 3.2 * bar, "carbon dioxide": 87.6 * bar }),
  });
  assert.ok(venus.heat > 710 && venus.heat < 765, `venus ${venus.heat}`);
  assert.ok(Math.abs(venus.air / 92e5 - 1) < 0.05, `venus ${venus.air}`);
  assert.ok(share(venus, "carbon dioxide") > 0.9);

  const mars = zonedClimate(
    {
      ...sun,
      pull: 3.71,
      distance: 1.524 * ASTRONOMICAL_UNIT,
      stock: stocked({ nitrogen: 2e-4 * bar, "carbon dioxide": 0.006 * bar, water: 2 * bar }),
    },
    {
      sky: { lean: 0.44, stretch: 0.0934, year: 1.881 * YEAR, day: 1.026 * DAY, facing: false },
      host: 586,
      lent: 0,
      fall: 0,
      mass: 6.42e23,
      radius: 3.39e6,
      water: 1e16,
      salt: 0,
      bed: rockBedOf(6.42e23, 3.39e6, false, 0),
    },
    null,
  ).climate;
  assert.ok(mars.heat > 200 && mars.heat < 225, `mars ${mars.heat}`);
  assert.ok(share(mars, "water") < 1e-4);

  const titan = climateOf({
    ...sun,
    frozen: true,
    pull: 1.352,
    distance: 9.54 * ASTRONOMICAL_UNIT,
    stock: stocked({
      nitrogen: 1.4 * bar,
      methane: 2 * bar,
      "carbon dioxide": 0.3 * bar,
      water: 1e4 * bar,
    }),
  });
  assert.ok(Math.abs(titan.heat - 94) < 1.5, `titan ${titan.heat}`);
  assert.ok(Math.abs(titan.air / bar - 1.47) < 0.1, `titan ${titan.air / bar} bar`);
  assert.ok(share(titan, "methane") > 0.04 && share(titan, "methane") < 0.08);
  assert.equal(share(titan, "carbon dioxide") < 1e-6, true);

  const cold = climateOf({
    ...sun,
    distance: 1.25 * ASTRONOMICAL_UNIT,
    stock: stocked({ nitrogen: 0.5 * bar, "carbon dioxide": 20 * bar, water: 260 * bar }),
  });
  assert.ok(cold.heat > 340 && cold.heat < 400, `twenty bar of carbon dioxide ${cold.heat}`);
  assert.ok(share(cold, "carbon dioxide") > share(earth, "carbon dioxide"));
  const thick = (light: number) => kept(10, light, { nitrogen: 0.8, oxygen: 0 }).heat;
  assert.ok(
    thick(1) > 380 && thick(1) < 420,
    `ten bar of carbon dioxide under the Sun ${thick(1)}`,
  );
  assert.ok(thick(0.7) > 345 && thick(0.7) < 385, `ten bar under the young Sun ${thick(0.7)}`);

  const wrapped = (distance: number, hydrogen: number, star = { glow: SUN_GLOW, hue: 6000 }) =>
    climateOf({
      ...sun,
      ...star,
      pull: 17,
      distance: distance * ASTRONOMICAL_UNIT,
      stock: stocked({ hydrogen: hydrogen * bar, water: 260 * bar }),
    });
  const outer = wrapped(10, 40);
  assert.ok(outer.heat > 270 && outer.heat < 290, `hydrogen at 10 AU ${outer.heat}`);
  const red = wrapped(1.5, 40, { glow: 0.013 * SUN_GLOW, hue: 3500 });
  assert.ok(red.heat > 265 && red.heat < 290, `hydrogen at 1.5 AU from a red dwarf ${red.heat}`);
  const inner = wrapped(1.4, 300);
  assert.ok(inner.heat > 1000, `hydrogen at 1.4 AU ${inner.heat}`);
  assert.ok(share(inner, "water") > 0.1);
  const trace = climateOf({
    ...sun,
    distance: 1.4 * ASTRONOMICAL_UNIT,
    stock: stocked({ hydrogen: 0.01 * bar, nitrogen: bar, water: 1e4 * bar }),
  });
  assert.ok(trace.air < 10 * bar, `a trace of hydrogen keeps ${trace.air / bar} bar`);

  const far = climateOf({
    ...sun,
    frozen: true,
    distance: 39.5 * ASTRONOMICAL_UNIT,
    stock: stocked({ nitrogen: bar, water: 1e4 * bar }),
  });
  assert.equal(far.air, 0);
  assert.deepEqual(far.gases, []);
});

test("a world of 8270 bar of frozen water at 10 W/m² from a red dwarf finds its balance from a start far above it, across the heat at which its sea comes down", () => {
  const frozenDeep = {
    glow: 0.0027 * SUN_GLOW,
    distance: 0.6 * ASTRONOMICAL_UNIT,
    pull: 3.2,
    hue: 2920,
    stock: stocked({ water: 8.27e8, nitrogen: 7640, "carbon dioxide": 3.85e5 }),
    pool: 1.23e5,
    frozen: false,
    laid: true,
    cold: 76.4,
  };
  const { heat } = climateOf(frozenDeep);
  for (const hint of [300, 600, 1200, 1225, 1300, 3000]) {
    const from = climateOf({ ...frozenDeep, hint }).heat;
    assert.ok(Math.abs(from / heat - 1) < 1e-7, `from ${hint} K: ${from} K, from none ${heat} K`);
  }
});

test("a world of 7780 bar of water under 42.6 Suns at 3.74 AU has a balance under the critical point of water and one over it, and comes to the lower from below and to the upper from above", () => {
  const steamy = {
    glow: 42.6 * SUN_GLOW,
    distance: 3.74 * ASTRONOMICAL_UNIT,
    pull: 1.94,
    hue: 4620,
    stock: stocked({ water: 7.78e8 }),
    pool: 4.5e4,
    frozen: true,
    boil: 1.42e4,
    well: 2.67e6,
    laid: true,
    flow: 0.457,
    salt: 0.0375,
  };
  const lower = climateOf(steamy).heat;
  const upper = climateOf({ ...steamy, hint: 2000 }).heat;
  assert.ok(lower < WATER_CRITICAL[0] && upper > WATER_CRITICAL[0], `${lower} K, ${upper} K`);
  for (const hint of [300, 458, 600, 646]) {
    const found = climateOf({ ...steamy, hint }).heat;
    assert.ok(Math.abs(found / lower - 1) < 1e-7, `from ${hint} K: ${found} K, not ${lower} K`);
  }
  for (const hint of [648, 900]) {
    const found = climateOf({ ...steamy, hint }).heat;
    assert.ok(Math.abs(found / upper - 1) < 1e-7, `from ${hint} K: ${found} K, not ${upper} K`);
  }
});

test("a sea under 8710 bar of water at 6.65 AU of a star of 42.5 Suns stays where its steam reaches 10 mbar, whose thick air would cool it and thin air warm it, from below and from above", () => {
  const edged = {
    glow: 42.5 * SUN_GLOW,
    distance: 6.65 * ASTRONOMICAL_UNIT,
    pull: 1.78,
    hue: 9830,
    stock: stocked({ water: 8.71e8 }),
    pool: 3.76e4,
    frozen: false,
    well: 4.28e6,
    flow: 0.0224,
  };
  const { heat, air } = climateOf(edged);
  assert.ok(Math.abs(air / THICK_AIR - 1) < 1e-6, `${air} Pa at ${heat} K`);
  for (const hint of [200, 260, 290, 320]) {
    const found = climateOf({ ...edged, hint }).heat;
    assert.ok(Math.abs(found / heat - 1) < 1e-7, `from ${hint} K: ${found} K, not ${heat} K`);
  }
});

test("the walk to a balance stops at the first zero of the lack in the way it points, or at a leap of the law where the lack turns back", () => {
  const three = (at: number) => -(at - 639) * (at - 645) * (at - 851);
  const edgeAt = (heat: number) => (at: number) => (at >= heat ? "over" : "under");
  const cases = [
    { lack: three, law: edgeAt(647.1), from: 458, first: 639 },
    { lack: three, law: edgeAt(647.1), from: 700, first: 851 },
    { lack: three, law: edgeAt(647.1), from: 2000, first: 851 },
    { lack: (at: number) => (at < 647.1 ? 5 : -5), law: edgeAt(647.1), from: 458, first: 647.1 },
    {
      lack: (at: number) => 2 - 4 * Math.exp(-(((at - 512) / 18) ** 2)),
      law: edgeAt(1e9),
      from: 400,
      first: 497.01,
    },
    { lack: (at: number) => -1e-7 * (at - 450), law: edgeAt(1e9), from: 300, first: 450 },
  ];
  for (const { lack, law, from, first } of cases) {
    const walked = firstZero(lack, law, from, 1e-10, 400);
    assert.ok(
      walked.met && Math.abs(walked.at - first) < 0.01,
      `from ${from} K: ${walked.at} K, not ${first} K`,
    );
  }
});

test("the light of the star takes a thin wrap of gas from a body near it", () => {
  const mass = 3 * EARTH_MASS;
  const radius = 1.35 * EARTH_RADIUS;
  const wrap = (40 * EARTH_AIR) / columnOf(mass, radius);
  const lost = (suns: number, distance: number) =>
    strippedShare(mass, radius, starSent(suns * SUN_MASS), distance * ASTRONOMICAL_UNIT) / wrap;
  assert.ok(lost(1, 1) > 1 && lost(1, 4) < 1);
  assert.ok(lost(1, 2) > 0.5 && lost(1, 2) < 2, `${lost(1, 2)} of the wrap at 2 AU from a Sun`);
  assert.ok(lost(0.515, 1.5) > 0.5 && lost(0.515, 1.5) < 2, "1.5 AU from a star of 3500 K");
  assert.ok(lost(0.3, 0.1) > lost(1, 1));
  for (let seed = 1; seed <= 40; seed++) {
    for (const body of sketched(seed, { star: null }).bodies) {
      const hot = seaCover(body.physics) > 0 && body.physics.heat > 647;
      assert.equal(hot, false, `seed ${seed}, ${body.name}`);
    }
  }
});

const LTT_1445_B = { suns: 0.257, light: 5.43, age: 4, earths: 2.38, radii: 1.296 };

function lost(
  planet: { suns: number; light: number; age: number; earths: number; radii: number },
  cooled: number,
  from: number,
  luck?: number,
): number {
  const born = planet.suns * SUN_MASS;
  const end = planet.age * GIGAYEAR;
  const glow = lifeOf(born, end).glow;
  const distance = Math.sqrt(glow / (4 * Math.PI * planet.light * 1361));
  const hard = (time: number) => hardOf(born, time, lifeOf(born, time).glow, luck);
  const body = { mass: planet.earths * EARTH_MASS, radius: planet.radii * EARTH_RADIUS, cooled };
  const steps = 64;
  let sum = 0;
  for (let step = 0; step < steps; step++) {
    const at = (part: number) => from * YEAR * (end / (from * YEAR)) ** part;
    sum += fledBetween(hard, at(step / steps), at((step + 1) / steps), distance, body);
  }
  return (sum * columnOf(body.mass, body.radius)) / body.mass / EARTH_AIR;
}

test("the hard light takes the heavy air of the rocky planets of red dwarfs and leaves the Earth its own", () => {
  const earth = { suns: 1, light: 1, age: 4.567, earths: 1, radii: 1 };
  const venus = { suns: 1, light: 1.91, age: 4.567, earths: 0.815, radii: 0.949 };
  const trappist = { suns: 0.0898, light: 2.214, age: 7.6, earths: 1.308, radii: 1.097 };
  const lhs = { suns: 0.18, light: 0.43, age: 5, earths: 5.6, radii: 1.73 };
  assert.ok(lost(earth, 0.3, 3.2e7) < 0.1, `the Earth loses ${lost(earth, 0.3, 3.2e7)} bar`);
  assert.ok(lost(venus, 0.2, 2.1e7) < 10, `Venus loses ${lost(venus, 0.2, 2.1e7)} bar`);
  assert.ok(lost(trappist, 1, 1e7) > 100, `TRAPPIST-1 c loses ${lost(trappist, 1, 1e7)} bar`);
  const byFast = lost(LTT_1445_B, 1, 1e9, 0.25);
  assert.ok(byFast > 100, `LTT 1445 A b loses ${byFast} bar around a star of luck 0.25`);
  assert.ok(lost(lhs, 0, 1e7) < 5, `LHS 1140 b loses ${lost(lhs, 0, 1e7)} bar`);
  assert.ok(nitrogenLost(60) < 1.8e6, `${nitrogenLost(60)} kg/s at 60 times the hard light of now`);
});

test("the middle star of LTT 1445 A takes over 100 bar of carbon dioxide from its planet b after a billion years", {
  todo: "it goes quiet at 0.87 billion years: issue #563, evidence/star-day.md",
}, () => {
  const byMiddle = lost(LTT_1445_B, 1, 1e9);
  assert.ok(byMiddle > 100, `${byMiddle} bar`);
});

function nitrogenLost(times: number): number {
  const now = 4.567 * GIGAYEAR;
  const sent = times * hardOf(SUN_MASS, now, lifeOf(SUN_MASS, now).glow);
  const span = 1e6 * YEAR;
  const body = { mass: EARTH_MASS, radius: EARTH_RADIUS, cooled: 0 };
  return fledBetween(() => sent, GIGAYEAR, GIGAYEAR + span, ASTRONOMICAL_UNIT, body) / span;
}

test("an Earth of nitrogen loses at least the published 48 kg/s at sixty times the hard light of now", {
  todo: "under the light at which air starts to flow away nothing leaves: issue #546, air-escape.md",
}, () => {
  assert.ok(nitrogenLost(60) > 48, `${nitrogenLost(60)} kg/s`);
});

test("carbon dioxide raises the hard light at which an Earth loses its air as published, and not that of a Mars or of more than ten Earths", () => {
  const raised = (earths: number, radii: number, share: number) => {
    const body: [mass: number, radius: number] = [earths * EARTH_MASS, radii * EARTH_RADIUS];
    return shoreOf(...body, share) / shoreOf(...body, 0);
  };
  const read: [share: number, flux: number][] = [
    [0.0014, 2.08],
    [0.012, 2.78],
    [0.09, 4.61],
    [0.282, 7.26],
    [0.787, 11.3],
    [1, 13],
  ];
  for (const [share, flux] of read) {
    const ratio = raised(1, 1, share) / (flux / 2);
    assert.ok(Math.abs(ratio - 1) < 0.1, `${ratio} of the published at a share of ${share}`);
  }
  assert.equal(raised(0.107, 0.532, 1), 1);
  assert.equal(raised(12, 12 ** (1 / 3), 1), 1);
});

const LOST_SPAN = 1e6 * YEAR;

function lostAt(
  times: number,
  orbit: number,
  mass: number,
  radius: number,
  cooled: number,
): number {
  const now = 4.567 * GIGAYEAR;
  const hard = times * hardOf(SUN_MASS, now, lifeOf(SUN_MASS, now).glow);
  const body = { mass, radius, cooled };
  const at = orbit * ASTRONOMICAL_UNIT;
  return fledBetween(() => hard, GIGAYEAR, GIGAYEAR + LOST_SPAN, at, body);
}

function marsLost(times: number): number {
  const [mass, radius] = [0.107 * EARTH_MASS, 0.532 * EARTH_RADIUS];
  return (1000 * lostAt(times, 1.524, mass, radius, 1) * columnOf(mass, radius)) / mass / EARTH_AIR;
}

test("a Mars loses carbon dioxide at twenty times the hard light of now and none at ten, and a Titan nitrogen at a hundred and four hundred, as published", () => {
  assert.ok(marsLost(20) > 86 / 2 && marsLost(20) < 86 * 2, `${marsLost(20)} mbar`);
  assert.equal(marsLost(10), 0);
  const published: [times: number, atoms: number][] = [
    [100, 1.4e28],
    [400, 4.6e29],
  ];
  for (const [times, atoms] of published) {
    const titan = lostAt(times, 9.58, 0.02253 * EARTH_MASS, 0.4041 * EARTH_RADIUS, 0);
    const ratio = titan / (14 * DALTON) / LOST_SPAN / atoms;
    assert.ok(ratio > 0.5 && ratio < 2, `${ratio} of the nitrogen of a Titan at ${times} times`);
  }
});

test("the light at which air starts to flow makes no jump at the escape speed of Mars, whatever the density", () => {
  for (const density of [1900, 3930, 5430]) {
    const startAt = (speed: number) => {
      const radius = speed / Math.sqrt((8 / 3) * Math.PI * GRAVITY * density);
      return shoreOf((4 / 3) * Math.PI * density * radius ** 3, radius, 1);
    };
    const jump = startAt(5030 * 1.0001) / startAt(5030 * 0.9999);
    assert.ok(jump > 1 && jump < 1.001, `${jump} at ${density} kg/m³`);
  }
});

test("a Mars loses within twice of the carbon dioxide drawn at six lights of 14.7 to 33 times that of now", {
  todo: "one share of the hard light lifts every air, and this one needs 2.4 to 2.5 times as much: issue #547, air-escape.md",
}, () => {
  const drawn: [times: number, mbar: number][] = [
    [14.7, 50],
    [15.3, 59],
    [16.7, 72],
    [20, 113],
    [26.7, 186],
    [33.3, 273],
  ];
  for (const [times, mbar] of drawn) {
    const ratio = marsLost(times) / mbar;
    assert.ok(ratio > 0.5 && ratio < 2, `${ratio} of the published at ${times} times`);
  }
});

test("the wind of the Sun wears from Mars the air it meets and from Venus less", () => {
  const now = 4.567 * GIGAYEAR;
  const wind = (time: number) => windOf(SUN_MASS, time, lifeOf(SUN_MASS, time).glow);
  const mars = { mass: 0.107 * EARTH_MASS, radius: 0.532 * EARTH_RADIUS, orbit: 1.524 };
  const venus = { mass: 0.815 * EARTH_MASS, radius: 0.949 * EARTH_RADIUS, orbit: 0.723 };
  const worn = (planet: typeof mars, from: number, to: number) =>
    wornBetween(wind, from, to, planet.orbit * ASTRONOMICAL_UNIT, planet);
  const met = (planet: typeof mars) =>
    (wind(now) * planet.radius ** 2) / (4 * (planet.orbit * ASTRONOMICAL_UNIT) ** 2);
  const span = 1e6 * YEAR;
  const grams = (planet: typeof mars) => (1000 * worn(planet, now - span, now)) / span;
  assert.ok(grams(mars) > 40 && grams(mars) < 640, `Mars loses ${grams(mars)} g/s`);
  assert.ok(grams(venus) > 37 && grams(venus) < 600, `Venus loses ${grams(venus)} g/s`);
  const kept = (planet: typeof mars) => grams(planet) / (1000 * met(planet));
  const ratio = kept(venus) / kept(mars);
  assert.ok(
    ratio > 0.035 && ratio < 0.14,
    `Venus loses ${ratio} of what Mars does of the wind met`,
  );
  const steps = 16;
  let sum = 0;
  for (let step = 0; step < steps; step++) {
    const at = (part: number) => 0.767 * GIGAYEAR * (now / (0.767 * GIGAYEAR)) ** part;
    sum += worn(mars, at(step / steps), at((step + 1) / steps));
  }
  const millibar = (1000 * sum * columnOf(mars.mass, mars.radius)) / mars.mass / EARTH_AIR;
  assert.ok(millibar > 1 && millibar < 600, `Mars loses ${millibar} mbar since 3.8 billion years`);
});

test("light makes atoms hot that leave Mars, none from Venus and the Earth", () => {
  const now = 4.567 * GIGAYEAR;
  const ionized = (time: number) =>
    ionizingOf(SUN_MASS, time, lifeOf(SUN_MASS, time).glow) / SUN_IONIZING;
  const mars = { mass: 0.107 * EARTH_MASS, radius: 0.532 * EARTH_RADIUS, orbit: 1.524 };
  const venus = { mass: 0.815 * EARTH_MASS, radius: 0.949 * EARTH_RADIUS, orbit: 0.723 };
  const earth = { mass: EARTH_MASS, radius: EARTH_RADIUS, orbit: 1 };
  const freed = (planet: typeof mars, from: number, to: number) =>
    recombinedBetween(ionized, from, to, planet.orbit * ASTRONOMICAL_UNIT, planet);
  const oxygen = GASES.indexOf("oxygen");
  const carbon = GASES.indexOf("carbon dioxide");
  const span = 1e6 * YEAR;
  const atoms = freed(mars, now - span, now)[oxygen] / (16 * DALTON) / span;
  assert.ok(atoms > 1.9e25 && atoms < 9.6e25, `Mars loses ${atoms} atoms of oxygen a second`);
  for (const planet of [venus, earth]) {
    assert.deepEqual(
      freed(planet, now - span, now),
      GASES.map(() => 0),
    );
  }
  const steps = 16;
  let sum = 0;
  for (let step = 0; step < steps; step++) {
    const at = (part: number) => 0.767 * GIGAYEAR * (now / (0.767 * GIGAYEAR)) ** part;
    sum += freed(mars, at(step / steps), at((step + 1) / steps))[carbon];
  }
  const millibar = (1000 * sum * columnOf(mars.mass, mars.radius)) / mars.mass / EARTH_AIR;
  assert.ok(
    millibar > 3.2 && millibar < 36,
    `Mars loses ${millibar} mbar of carbon dioxide since 3.8 billion years`,
  );
});
