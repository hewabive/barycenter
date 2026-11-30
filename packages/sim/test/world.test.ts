import assert from "node:assert/strict";
import { test } from "node:test";
import { zonedClimate } from "../src/bands.ts";
import { GROWN_MOST } from "../src/disks.ts";
import { hardOf, starSent } from "../src/glare.ts";
import {
  ASTRONOMICAL_UNIT,
  angleBetween,
  centreOf,
  climateOf,
  columnOf,
  createWorld,
  EARTH_AIR,
  EARTH_GRAVITY,
  EARTH_MASS,
  EARTH_RADIUS,
  elevationAt,
  floodedOf,
  GIGAYEAR,
  hubOf,
  positionOf,
  STAR_LEAST,
  SUN_GLOW,
  SUN_HEAT,
  SUN_MASS,
  seaCover,
  shareOf,
  sketchSystem,
  slerp,
  starborn,
  stocked,
  strippedShare,
  surveySystem,
  swayOf,
  turningOf,
  type Vector,
  weightOf,
  wrapped,
} from "../src/index.ts";
import {
  CRITICAL,
  DAY,
  densityOf,
  EARTH_LIGHT,
  fledBetween,
  GRAVITY,
  hillOf,
  lifeOf,
  mainOf,
  rocheOf,
  runawayLight,
  starSpan,
  YEAR,
  yearOf,
} from "../src/physics.ts";
import { sidesOf } from "../src/sphere.ts";
import { lockOf } from "../src/tides.ts";
import { spread } from "./spread.ts";
import { SEEDS, sharing, sketches, spent, worldOf } from "./systems.ts";
import type { Taken } from "./world.ts";

test("the same seed produces the same world", () => {
  assert.deepEqual(createWorld({ seed: 7 }), createWorld({ seed: 7 }));
});

test("different seeds produce different worlds", () => {
  assert.notDeepEqual(createWorld({ seed: 7 }).map, createWorld({ seed: 8 }).map);
});

test("every cell can be reached from every other cell", () => {
  for (const seed of SEEDS) {
    const { map } = worldOf(seed);
    const reached = new Set([0]);
    const queue = [0];
    for (let head = 0; head < queue.length; head++) {
      for (const link of map.links[queue[head]]) {
        if (!reached.has(link.cell)) {
          reached.add(link.cell);
          queue.push(link.cell);
        }
      }
    }
    assert.equal(reached.size, map.cells.length, `seed ${seed}`);
  }
});

test("a world has about twenty regions of uneven size", () => {
  for (const seed of SEEDS) {
    const { map } = worldOf(seed);
    const sizes = map.regions.map((region) => region.cells.length);
    assert.ok(sizes.length >= 18 && sizes.length <= 30, `seed ${seed}`);
    assert.ok(Math.min(...sizes) <= 5, `seed ${seed}`);
    assert.ok(Math.max(...sizes) >= 15, `seed ${seed}`);
    assert.equal(
      sizes.reduce((sum, size) => sum + size, 0),
      map.cells.length,
    );
  }
});

test("every region is one piece of land", () => {
  for (const seed of SEEDS) {
    const { map } = worldOf(seed);
    for (const region of map.regions) {
      const reached = new Set([region.cells[0]]);
      const queue = [region.cells[0]];
      for (let head = 0; head < queue.length; head++) {
        for (const link of map.links[queue[head]]) {
          if (map.joints[link.joint].edge === null && !reached.has(link.cell)) {
            reached.add(link.cell);
            queue.push(link.cell);
          }
        }
      }
      assert.equal(reached.size, region.cells.length, `seed ${seed}, region ${region.id}`);
      assert.ok(region.cells.includes(region.center));
    }
  }
});

test("an edge gathers the joints between two regions, wide and narrow", () => {
  for (const seed of SEEDS) {
    const { map } = worldOf(seed);
    for (const joint of map.joints) {
      const from = map.cells[joint.a].region;
      const to = map.cells[joint.b].region;
      if (from === to) {
        assert.equal(joint.edge, null);
        assert.equal(joint.kind, "land");
        continue;
      }
      assert.notEqual(joint.edge, null);
      const edge = map.edges[joint.edge ?? 0];
      assert.deepEqual([edge.a, edge.b], [Math.min(from, to), Math.max(from, to)]);
      assert.ok(edge.joints.includes(joint.id));
    }
    const crossing = map.joints.filter((joint) => joint.edge !== null);
    assert.ok(crossing.some((joint) => joint.kind === "land"));
    assert.ok(crossing.some((joint) => joint.kind !== "land"));
  }
});

test("each power starts with the same few cells around its capital and sees its surroundings", () => {
  for (const seed of SEEDS) {
    const state = createWorld({ seed, powers: 3 });
    const homes = state.powers.map((power) => state.map.cells[power.capital].region);
    assert.equal(new Set(homes).size, 3, `seed ${seed}`);
    state.powers.forEach((power, id) => {
      const own = state.cells.filter((cell) => cell.owner === id);
      assert.equal(own.length, state.constants.startCells, `seed ${seed}`);
      assert.equal(state.cells[power.capital].owner, id);
      assert.equal(state.cells[power.capital].level, state.constants.startLevel);
      assert.ok(power.explored[homes[id]]);
      for (const neighbor of state.map.neighbors[homes[id]]) {
        assert.ok(power.explored[neighbor.region]);
      }
    });
  }
});

test("land is where the relief of the home body rises above its sea", () => {
  for (const seed of SEEDS) {
    const { map } = worldOf(seed);
    const home = map.system.bodies[map.system.home];
    assert.equal(home.physics.life, 1);
    assert.ok(floodedOf(home.physics) > 0, `seed ${seed}`);
    assert.ok(home.physics.heat > 250 && home.physics.heat < CRITICAL, `seed ${seed}`);
    assert.ok((home.physics.bands?.open ?? 0) > 0, `seed ${seed}`);
    const { light, air, mass, radius } = home.physics;
    const hue = home.physics.vent?.past.at(-1)?.hue ?? 0;
    const warm = hue - 5780;
    const faintest =
      0.356 +
      6.171e-5 * warm +
      1.698e-9 * warm ** 2 -
      3.198e-12 * warm ** 3 -
      5.575e-16 * warm ** 4;
    assert.ok(hue > 2600 && hue < 7200 && light > faintest * EARTH_LIGHT, `seed ${seed} ${light}`);
    const steam = shareOf(home.physics, "water");
    const pull = (GRAVITY * mass) / radius ** 2;
    const edge = runawayLight({
      air: air * (1 - steam),
      carbon: air * shareOf(home.physics, "carbon dioxide"),
      pull,
      well: pull * radius,
      hue,
      deck: 0,
      slow: 0,
    });
    assert.ok(light < edge && steam < 0.5, `seed ${seed} ${light} ${edge} ${steam}`);
    const nitrogen = shareOf(home.physics, "nitrogen") * home.physics.air;
    const oxygen = shareOf(home.physics, "oxygen") * home.physics.air;
    assert.ok(nitrogen > 0.599 * EARTH_AIR && nitrogen < 1.001 * EARTH_AIR, `seed ${seed}`);
    assert.ok(oxygen > 0.219 * nitrogen && oxygen < 0.331 * nitrogen, `seed ${seed}`);
    const sea = home.relief.sea;
    assert.ok(sea !== null);
    for (const cell of map.cells) {
      const height = elevationAt(home.seed, home.relief, cell.position);
      assert.ok(height > sea, `seed ${seed}, cell ${cell.id}`);
      assert.equal(cell.terrain === "mountain", height > home.relief.peak);
    }
    const land = map.cells.length / 400;
    assert.ok(Math.abs(land - 0.62) < 0.01, `seed ${seed}`);
  }
});

test("cells joined by land meet on dry ground and a strait crosses water", () => {
  for (const seed of SEEDS) {
    const { map } = worldOf(seed);
    const home = map.system.bodies[map.system.home];
    const dry = (at: Vector) => elevationAt(home.seed, home.relief, at) > (home.relief.sea ?? 0);
    const sides = new Map(
      sidesOf(map.cells.map((cell) => cell.position)).map((side) => [`${side.a}:${side.b}`, side]),
    );
    assert.ok(sides.size >= map.joints.length);
    for (const joint of map.joints) {
      const side = sides.get(`${Math.min(joint.a, joint.b)}:${Math.max(joint.a, joint.b)}`);
      assert.ok(side, `seed ${seed}, joint ${joint.id}`);
      const shore = Array.from({ length: 201 }, (_, step) => slerp(side.from, side.to, step / 200));
      const near = shore.filter((at) => angleBetween(at, map.cells[joint.a].position) <= map.reach);
      assert.equal(near.some(dry), joint.kind !== "strait", `seed ${seed}, joint ${joint.id}`);
    }
  }
});

test("a system has one star, a home body and others around them", () => {
  for (const seed of SEEDS) {
    const { system } = worldOf(seed).map;
    assert.deepEqual(
      system.bodies.map((body) => body.id),
      system.bodies.map((_, index) => index),
    );
    assert.equal(system.bodies.filter((body) => body.parent === null).length, 1);
    assert.ok(system.bodies[0].physics.mass >= STAR_LEAST);
    assert.equal(new Set(system.bodies.map((body) => body.name)).size, system.bodies.length);
    assert.ok(system.bodies.some((body) => body.parent === system.home));
    for (const body of system.bodies) {
      const at = hubOf(system, body.id, 1234);
      if (body.parent === null) {
        assert.deepEqual(at, { x: 0, y: 0, z: 0 });
        continue;
      }
      const around = system.bodies[body.parent];
      const oval = body.physics.stretch;
      assert.ok(body.orbit * (1 - oval) > body.radius + around.radius);
      if (sharing(system, body)) {
        continue;
      }
      const share = 1 - swayOf(system, body.id);
      const center = centreOf(system, body.id, 1234);
      const away = Math.hypot(at.x - center.x, at.y - center.y, at.z - center.z) / share;
      assert.ok(away > body.orbit * (1 - oval) - 1e-9 && away < body.orbit * (1 + oval) + 1e-9);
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

test("the physics of every body holds together", () => {
  for (const { label: world, system } of sketches()) {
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
          (density > 50 && density < (physics.glow > 0 ? 200000 : 20000)),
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
      const within = system.bodies
        .filter((kin) => kin.parent === body.parent)
        .filter(
          (kin) => kin.physics.orbit < physics.orbit || (kin.shared?.with ?? kin.id) === lead.id,
        )
        .reduce((sum, kin) => sum + weightOf(system, kin.id), 0);
      const year = yearOf(physics.orbit, around.mass + within);
      assert.ok(Math.abs(physics.year / year - 1) < 3e-4, label);
      assert.ok(physics.stretch >= 0 && physics.stretch < 0.7, label);
      assert.ok(physics.orbit * (1 - physics.stretch) > around.radius + physics.radius, label);
      assert.ok(physics.mass < around.mass, label);
      const host = system.bodies[body.parent].parent;
      if (host !== null) {
        const spun = { ...physics, tide: physics.tide ?? null, turning: turningOf(physics) };
        const free = lockOf(spun, around.mass, physics.orbit) > 0.5 * physics.age;
        assert.ok(physics.lock === 1 || around.mass >= STAR_LEAST || free, label);
        if (body.parent !== system.home) {
          const pull = system.bodies[host].physics.mass;
          const nearest = around.orbit * (1 - around.stretch);
          const farthest = physics.orbit * (1 + physics.stretch);
          assert.ok(farthest < hillOf(nearest, around.mass, pull), label);
        }
      }
    }
  }
});

test("the drawn scale keeps the order and the nesting of the real one", () => {
  for (const { label: world, system } of sketches()) {
    if (system.home !== null) {
      const home = system.bodies[system.home];
      assert.equal(home.radius, 1);
      assert.equal(home.year, 9600);
      assert.equal(home.day, 1200);
    }
    const own = (id: number): number => {
      const body = system.bodies[id];
      const rings = body.parent === null || starborn(body.physics) ? [] : body.disks;
      return Math.max(body.radius, ...rings.map((lane) => lane.outer));
    };
    const reach = (id: number): number => {
      const moons = system.bodies.filter((moon) => moon.parent === id);
      return Math.max(
        own(id),
        ...moons.map((moon) => moon.orbit * (1 + moon.physics.stretch) + reach(moon.id)),
      );
    };
    const root = system.bodies[0];
    root.disks.forEach((lane, index) => {
      const belt = root.physics.disks[index];
      assert.ok(lane.outer > lane.inner && lane.inner > root.radius, world);
      for (const planet of system.bodies.filter((body) => body.parent === 0)) {
        const span = reach(planet.id);
        const inside = planet.physics.orbit < belt.inner;
        const oval = planet.physics.stretch;
        assert.ok(
          inside
            ? planet.orbit * (1 + oval) + span < lane.inner
            : planet.orbit * (1 - oval) - span > lane.outer,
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
        const edge =
          before === null
            ? own(body.id)
            : before.orbit * (1 + before.physics.stretch) + reach(before.id);
        assert.ok(child.orbit * (1 - child.physics.stretch) - reach(child.id) > edge, label);
        assert.equal(child.day === child.year, child.physics.day === child.physics.year, label);
      });
      for (const other of system.bodies) {
        if (other.physics.radius > body.physics.radius) {
          assert.ok(other.radius >= body.radius, label);
        }
        if (other.parent === body.parent && other.physics.year > body.physics.year) {
          assert.ok(other.year >= body.year, label);
        }
      }
    }
  }
});

test("a survey is the same system on its real scale, with its clock in seconds", () => {
  for (const seed of [1, 2, 26, 396]) {
    for (const settled of [true, false]) {
      const plan = { settled, star: null };
      const drawn = sketchSystem(seed, plan);
      const real = surveySystem(seed, plan);
      const homeRadius =
        drawn.home === null ? EARTH_RADIUS : drawn.bodies[drawn.home].physics.radius;
      assert.equal(real.home, drawn.home);
      assert.equal(real.unit, homeRadius);
      assert.equal(real.bodies.length, drawn.bodies.length);
      for (const body of real.bodies) {
        const label = `seed ${seed} ${body.name}`;
        const { physics } = body;
        const sketched = drawn.bodies[body.id];
        assert.deepEqual(physics, sketched.physics, label);
        assert.equal(body.name, sketched.name, label);
        assert.equal(body.phase, sketched.phase, label);
        assert.ok(Math.abs((body.radius * real.unit) / physics.radius - 1) < 1e-12, label);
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
    for (const body of sketchSystem(seed, { settled: false, star: null }).bodies) {
      const hot = seaCover(body.physics) > 0 && body.physics.heat > 647;
      assert.equal(hot, false, `seed ${seed}, ${body.name}`);
    }
  }
});

test("the hard light takes the heavy air of the rocky planets of red dwarfs and leaves the Earth its own", () => {
  const lost = (
    planet: { suns: number; light: number; age: number; earths: number; radii: number },
    cooled: number,
    from: number,
  ) => {
    const born = planet.suns * SUN_MASS;
    const end = planet.age * GIGAYEAR;
    const glow = lifeOf(born, end).glow;
    const distance = Math.sqrt(glow / (4 * Math.PI * planet.light * 1361));
    const hard = (time: number) => hardOf(born, time, lifeOf(born, time).glow);
    const body = { mass: planet.earths * EARTH_MASS, radius: planet.radii * EARTH_RADIUS, cooled };
    const steps = 64;
    let sum = 0;
    for (let step = 0; step < steps; step++) {
      const at = (part: number) => from * YEAR * (end / (from * YEAR)) ** part;
      sum += fledBetween(hard, at(step / steps), at((step + 1) / steps), distance, body);
    }
    return (sum * columnOf(body.mass, body.radius)) / body.mass / EARTH_AIR;
  };
  const earth = { suns: 1, light: 1, age: 4.567, earths: 1, radii: 1 };
  const venus = { suns: 1, light: 1.91, age: 4.567, earths: 0.815, radii: 0.949 };
  const trappist = { suns: 0.0898, light: 2.214, age: 7.6, earths: 1.308, radii: 1.097 };
  const ltt = { suns: 0.257, light: 5.43, age: 4, earths: 2.38, radii: 1.296 };
  const lhs = { suns: 0.18, light: 0.43, age: 5, earths: 5.6, radii: 1.73 };
  assert.ok(lost(earth, 0.3, 3.2e7) < 0.1, `the Earth loses ${lost(earth, 0.3, 3.2e7)} bar`);
  assert.ok(lost(venus, 0.2, 2.1e7) < 10, `Venus loses ${lost(venus, 0.2, 2.1e7)} bar`);
  assert.ok(lost(trappist, 1, 1e7) > 100, `TRAPPIST-1 c loses ${lost(trappist, 1, 1e7)} bar`);
  assert.ok(lost(ltt, 1, 1e9) > 100, `LTT 1445 A b loses ${lost(ltt, 1, 1e9)} bar`);
  assert.ok(lost(lhs, 0, 1e7) < 5, `LHS 1140 b loses ${lost(lhs, 0, 1e7)} bar`);
  const now = 4.567 * GIGAYEAR;
  const rate = (times: number) => {
    const sent = times * hardOf(SUN_MASS, now, lifeOf(SUN_MASS, now).glow);
    const span = 1e6 * YEAR;
    const body = { mass: EARTH_MASS, radius: EARTH_RADIUS, cooled: 0 };
    return fledBetween(() => sent, GIGAYEAR, GIGAYEAR + span, ASTRONOMICAL_UNIT, body) / span;
  };
  assert.ok(
    rate(60) > 48 && rate(60) < 1.8e6,
    `${rate(60)} kg/s at 60 times the hard light of now`,
  );
});

let taken: Promise<Taken[]> | null = null;

const takenBy = (): Promise<Taken[]> => {
  const seeds = Array.from({ length: 200 }, (_, at) => at + 1);
  taken ??= spread<Taken>(new URL("./world.ts", import.meta.url), "takenOf", seeds, 3);
  return taken;
};

type Counted = Exclude<keyof Taken, "days">;

test("tides have taken the moons they could reach and left a planet turning with a heavy one", async () => {
  const parts = await takenBy();
  const sum = (key: Counted) => parts.reduce((total, part) => total + part[key], 0);
  const held = sum("held");
  const near = sum("near");
  const free = sum("free");
  const tied = sum("tied");
  const nearer = sum("nearer");
  assert.ok(held > 0 && held < 60, `${held} planets turn with a moon`);
  assert.ok(near > 50 && near < 0.2 * free, `${near} of ${free} moons circle faster than the turn`);
  assert.ok(tied < 0.06 * free, `${tied} moons of planets held by their star, ${free} of others`);
  assert.ok(nearer > 20, `${nearer} moons were nearer when their system was young`);
  const kept = sum("kept");
  assert.ok(kept > 80, `${kept} planets with moons gained no angular momentum`);
});

test("impacts leave rocky planets turning in hours, some with a large moon and none with a like one", async () => {
  const parts = await takenBy();
  const days = parts.flatMap((part) => part.days).sort((left, right) => left - right);
  const middle = days[Math.floor(days.length / 2)];
  const under = days.filter((day) => day < 8).length / days.length;
  assert.ok(days.length > 60 && middle > 2.5 && middle < 4, `${middle} of ${days.length}`);
  assert.ok(under > 0.75, `${under} turn in under 8 hours`);
  const heaviest = Math.max(...parts.map((part) => part.heaviest));
  assert.ok(heaviest > 0.01 && heaviest < 0.06, `${heaviest}`);
  const earths = parts.reduce((total, part) => total + part.earths, 0);
  const lunar = parts.reduce((total, part) => total + part.lunar, 0);
  assert.ok(earths > 80 && lunar > 0.02 * earths && lunar < 0.25 * earths, `${lunar} of ${earths}`);
});
