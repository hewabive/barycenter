import assert from "node:assert/strict";
import { test } from "node:test";
import {
  angleBetween,
  type Body,
  centreOf,
  clearOf,
  holdOf,
  hubOf,
  midplaneOf,
  nestOf,
  planeOf,
  poleOf,
  positionOf,
  type Sketch,
  SUN_MASS,
  starborn,
  swayOf,
  weightOf,
} from "../src/index.ts";
import { swung } from "../src/system.ts";
import { sharing, sketched } from "./systems.ts";

test("an orbit is an oval in a plane of its own, swept as the pull of its centre bids", () => {
  let stirred = 0;
  let tilted = 0;
  let tied = 0;
  let backward = 0;
  for (let seed = 1; seed <= 150; seed++) {
    const system = sketched(seed, { settled: seed % 3 === 0, star: null });
    const planets = system.bodies
      .filter((body) => body.parent === 0 && body.shared === null && body.freed === null)
      .sort((left, right) => left.physics.orbit - right.physics.orbit);
    planets.forEach((planet, index) => {
      const next = planets[index + 1];
      const far = planet.physics.orbit * (1 + planet.physics.stretch);
      assert.ok(!next || far < next.physics.orbit * (1 - next.physics.stretch), `seed ${seed}`);
    });
    for (const body of system.bodies) {
      const label = `seed ${seed}, ${body.name}`;
      if (body.parent === null || sharing(system, body)) {
        continue;
      }
      const around = system.bodies[body.parent];
      const whole = 1 - swayOf(system, body.id);
      const from = (tick: number) => {
        const at = hubOf(system, body.id, tick);
        const middle = centreOf(system, body.id, tick);
        return {
          x: (at.x - middle.x) / whole,
          y: (at.y - middle.y) / whole,
          z: (at.z - middle.z) / whole,
        };
      };
      const oval = body.physics.stretch;
      const nearest = (-body.phase * body.year) / (2 * Math.PI);
      const near = from(nearest);
      const far = from(nearest + body.year / 2);
      assert.ok(
        Math.abs(Math.hypot(near.x, near.y, near.z) / body.orbit - (1 - oval)) < 1e-6,
        label,
      );
      assert.ok(Math.abs(Math.hypot(far.x, far.y, far.z) / body.orbit - (1 + oval)) < 1e-6, label);
      const start = from(100);
      const later = from(100 + body.year / 8);
      const sweep = {
        x: start.y * later.z - start.z * later.y,
        y: start.z * later.x - start.x * later.z,
        z: start.x * later.y - start.y * later.x,
      };
      const size = Math.hypot(sweep.x, sweep.y, sweep.z);
      const up = {
        x: Math.sin(body.slant) * Math.sin(body.node),
        y: Math.cos(body.slant),
        z: Math.sin(body.slant) * Math.cos(body.node),
      };
      const along = (sweep.x * up.x + sweep.y * up.y + sweep.z * up.z) / size;
      assert.ok(Math.abs(along - 1) < 1e-6, `${label}: ${along}`);
      const pole = poleOf(body);
      const level = pole.x * up.x + pole.y * up.y + pole.z * up.z;
      if (body.physics.lock !== undefined) {
        assert.ok(Math.abs(level - 1) < 1e-6, label);
      }
      if (around.parent !== null && body.slant === around.tilt) {
        const host = poleOf(around);
        assert.ok(Math.abs(host.x * up.x + host.y * up.y + host.z * up.z - 1) < 1e-6, label);
      }
      stirred += around.parent === null && oval > 0.15 ? 1 : 0;
      tilted += around.parent === null && body.slant > 0.15 ? 1 : 0;
      tied += around.parent === null && body.physics.lock !== undefined ? 1 : 0;
      backward += body.slant > Math.PI / 2 ? 1 : 0;
    }
    if (system.home !== null) {
      const home = system.bodies[system.home];
      assert.ok(home.physics.stretch <= 0.03, `seed ${seed}`);
      assert.notEqual(home.physics.day, home.physics.year);
    }
  }
  assert.ok(stirred > 5 && stirred < 120, `stretched ${stirred}`);
  assert.ok(tilted > 10 && tilted < 150, `tilted ${tilted}`);
  assert.ok(tied > 30, `tied ${tied}`);
  assert.ok(backward > 1, `backward ${backward}`);
});

test("the stability of nested orbits follows the published fits", () => {
  const near = (value: number, wanted: number) => Math.abs(value / wanted - 1) < 0.02;
  assert.ok(near(holdOf(0.5, 0), 0.274) && near(holdOf(0.5, 0.5), 0.118));
  assert.ok(near(clearOf(0.5, 0), 2.39) && near(clearOf(0.5, 0.5), 3.6));
  assert.ok(clearOf(0.2, 0.3) === clearOf(0.8, 0.3) && holdOf(0.9, 0.7) > 0);
  assert.ok(near(nestOf(0.5, 0), 3.29) && nestOf(0.5, 0.4) > nestOf(0.5, 0));
  assert.ok(holdOf(0.2, 0.2) > holdOf(0.6, 0.2) && clearOf(0.5, 0.4) > clearOf(0.5, 0.1));
});

test("bodies balance about shared centres, and stars stand in nested groups that hold", () => {
  const stars = [0, 0, 0, 0];
  let double = 0;
  let swayed = 0;
  let owned = 0;
  let around = 0;
  let nested = 0;
  let deep = 0;
  for (let seed = 1; seed <= 400; seed++) {
    const system = sketched(seed, { settled: seed % 4 === 0, star: null });
    const whole = weightOf(system, 0);
    const widest = Math.max(...system.bodies.map((body) => body.orbit));
    for (const tick of [0, 777, 5000]) {
      for (const real of [false, true]) {
        const span = real ? Math.max(...system.bodies.map((body) => body.physics.orbit)) : widest;
        const pull = (axis: "x" | "y" | "z") =>
          system.bodies.reduce(
            (sum, body) => sum + body.physics.mass * positionOf(system, body.id, tick, real)[axis],
            0,
          );
        assert.ok(
          Math.hypot(pull("x"), pull("y"), pull("z")) <= 1e-9 * whole * span,
          `seed ${seed}: the middle of all the mass stays where it is`,
        );
      }
    }
    const born = system.bodies.filter((body) => starborn(body.physics));
    stars[Math.min(born.length, stars.length) - 1] += 1;
    const far = (body: Body) => body.physics.orbit * (1 + body.physics.stretch);
    const close = (body: Body) => body.physics.orbit * (1 - body.physics.stretch);
    for (const body of system.bodies) {
      const kids = system.bodies.filter((kin) => kin.parent === body.id);
      for (const tick of [0, 777]) {
        const hub = hubOf(system, body.id, tick);
        const one = positionOf(system, body.id, tick);
        const pull = (axis: "x" | "y" | "z") =>
          kids.reduce(
            (sum, kin) =>
              sum + weightOf(system, kin.id) * (hubOf(system, kin.id, tick)[axis] - hub[axis]),
            body.physics.mass * (one[axis] - hub[axis]),
          );
        const lever =
          weightOf(system, body.id) * Math.max(body.radius, ...kids.map((k) => k.orbit));
        assert.ok(
          Math.hypot(pull("x"), pull("y"), pull("z")) < 1e-9 * lever,
          `seed ${seed}, ${body.name}: a body and all around it balance about their middle`,
        );
      }
      if (body.parent === null) {
        continue;
      }
      const label = `seed ${seed}, ${body.name}`;
      const host = system.bodies[body.parent];
      const kin = system.bodies.filter(
        (other) => other.parent === host.id && other.id !== body.id && starborn(other.physics),
      );
      const within = (other: Body) =>
        kin
          .filter((inner) => inner.id !== other.id && inner.physics.orbit < other.physics.orbit)
          .reduce((sum, inner) => sum + weightOf(system, inner.id), host.physics.mass);
      const share = (other: Body) =>
        weightOf(system, other.id) / (within(other) + weightOf(system, other.id));
      if (starborn(body.physics)) {
        assert.ok(starborn(host.physics), label);
        assert.ok(body.physics.mass <= host.physics.mass, label);
        const inner = kin.filter((other) => other.physics.orbit < body.physics.orbit);
        const reach = Math.max(0, ...inner.map(far));
        const ratio = weightOf(system, body.id) / within(body);
        assert.ok(
          close(body) > 1.25 * nestOf(ratio, body.physics.stretch) * reach,
          `${label}: a group inside a wider orbit holds together`,
        );
        nested += inner.length > 0 ? 1 : 0;
        deep += host.parent !== null ? 1 : 0;
        continue;
      }
      if (!starborn(host.physics)) {
        double += host.parent !== null && swayOf(system, body.id) >= 0.03 ? 1 : 0;
        continue;
      }
      swayed += swayOf(system, body.id) >= 0.03 ? 1 : 0;
      owned += host.parent !== null ? 1 : 0;
      around += kin.some((other) => other.physics.orbit < body.physics.orbit) ? 1 : 0;
      for (const other of kin) {
        const { orbit, stretch } = other.physics;
        const kept =
          body.physics.orbit < orbit
            ? far(body) < 0.83 * holdOf(share(other), stretch) * orbit
            : close(body) > 1.12 * clearOf(share(other), stretch) * orbit;
        assert.ok(kept, `${label}: a planet keeps clear of ${other.name}`);
      }
      if (host.parent !== null) {
        const { orbit, stretch } = host.physics;
        assert.ok(
          far(body) < 0.83 * holdOf(1 - swayOf(system, host.id), stretch) * orbit,
          `${label}: a planet stays in the hold of its star`,
        );
      }
    }
    for (const host of born) {
      const planets = system.bodies.filter(
        (body) => body.parent === host.id && body.slanted !== null && body.slanted.by !== "cycles",
      );
      const kin = born.filter((other) => other.parent === host.id);
      const inside = (body: Body) =>
        kin
          .filter((other) => other.physics.orbit < body.physics.orbit)
          .reduce<Body | null>(
            (last, other) =>
              last === null || other.physics.orbit > last.physics.orbit ? other : last,
            null,
          );
      for (const lead of new Set(planets.map(inside))) {
        const zone = planets.filter((body) => inside(body) === lead);
        const base = lead !== null ? planeOf(lead) : midplaneOf(host);
        const spin = zone.reduce(
          (sum, body) => {
            const { mass, orbit, stretch } = body.physics;
            const moment = mass * Math.sqrt(orbit * (1 - stretch ** 2));
            const up = planeOf(body);
            return { x: sum.x + moment * up.x, y: sum.y + moment * up.y, z: sum.z + moment * up.z };
          },
          { x: 0, y: 0, z: 0 },
        );
        const size = Math.hypot(spin.x, spin.y, spin.z);
        const along = (spin.x * base.x + spin.y * base.y + spin.z * base.z) / size;
        assert.ok(
          along > 1 - 1e-6,
          `seed ${seed}, ${host.name}: the planets of a zone turn about its plane as a whole`,
        );
      }
    }
    if (system.home !== null) {
      const kin = system.bodies.filter((other) => other.parent === system.home);
      assert.ok(
        kin.every((other) => swayOf(system, other.id) < 0.03),
        `seed ${seed}`,
      );
      assert.equal(system.bodies[system.home].parent, 0, `seed ${seed}`);
    }
  }
  const [single, pair, triple, more] = stars;
  assert.ok(single > 220 && single < 330, `systems of one star ${single}`);
  assert.ok(pair > 60 && pair < 150, `of two ${pair}`);
  assert.ok(triple > 5 && triple < 45, `of three ${triple}`);
  assert.ok(more > 0 && more < 15, `of four and more ${more}`);
  assert.ok(nested > 5, `stars around a pair ${nested}`);
  assert.ok(deep > 5, `stars with a star of their own ${deep}`);
  assert.ok(owned > 30, `planets of a second star ${owned}`);
  assert.ok(around > 30, `planets around a pair ${around}`);
  assert.ok(double > 5, `double planets ${double}`);
  assert.ok(swayed > 0, `stars swayed by a brown dwarf ${swayed}`);
});

const leaning: Sketch[] = [];

const leaningSample = () => {
  if (leaning.length === 0) {
    for (let seed = 1; seed <= 160; seed++) {
      leaning.push(sketched(seed, { settled: seed % 3 === 0, star: null }));
    }
  }
  return leaning;
};

test("a star leans against its disk as it was born, and its companion turns it further", () => {
  const leans = { cool: [] as number[], hot: [] as number[] };
  let turned = 0;
  let locked = 0;
  for (const [at, system] of leaningSample().entries()) {
    const seed = at + 1;
    for (const body of system.bodies) {
      const { skewed, midplane } = body;
      if (!starborn(body.physics) || skewed === null || midplane === null) {
        continue;
      }
      const label = `seed ${seed}, ${body.name}`;
      const disk = midplaneOf(body);
      const lean = angleBetween(poleOf(body), disk);
      assert.ok(Math.abs(lean - skewed.lean) < 1e-3, `${label}: the axis leans as told`);
      if (skewed.by === "locked") {
        locked += 1;
        assert.ok(lean < 1e-3 && skewed.of !== null, `${label}: upright on a locked orbit`);
        continue;
      }
      if (skewed.by === "companion") {
        turned += 1;
        assert.ok(skewed.of !== null && skewed.period !== null && skewed.period > 0, label);
        continue;
      }
      assert.ok(Math.abs(skewed.lean - skewed.born) < 0.1, `${label}: as it was born`);
      const sun = body.physics.mass / SUN_MASS;
      if (sun < 1) {
        leans.cool.push(skewed.born);
      } else if (sun > 1.4) {
        leans.hot.push(skewed.born);
      }
    }
  }
  const share = (list: number[], least: number) =>
    list.filter((lean) => lean >= least).length / list.length;
  const middle = (list: number[]) => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)];
  assert.ok(
    leans.cool.length > 80 && leans.hot.length > 12,
    `${leans.cool.length} ${leans.hot.length}`,
  );
  const tenth = (10 * Math.PI) / 180;
  assert.ok(Math.abs(share(leans.cool, tenth) - 0.36) < 0.08, `cool ${share(leans.cool, tenth)}`);
  assert.ok(middle(leans.cool) < tenth, "most cool stars stand nearly upright on their disks");
  assert.ok(middle(leans.hot) > Math.PI / 3, `hot ${middle(leans.hot)}`);
  assert.ok(turned > 10 && locked > 2, `turned ${turned}, locked ${locked}`);
});

test("the cycles of Kozai and Lidov trade the lean of an orbit for its stretch", () => {
  const axis = { x: 0, y: 0, z: 1 };
  const from = (degrees: number, relativity = 0) => {
    const lean = (degrees * Math.PI) / 180;
    const start = {
      j: {
        x: 0,
        y: -Math.sin(lean) * Math.sqrt(1 - 1e-6),
        z: Math.cos(lean) * Math.sqrt(1 - 1e-6),
      },
      e: { x: 1e-3, y: 0, z: 0 },
    };
    return swung(start, axis, relativity, 300, 0.999);
  };
  for (const degrees of [45, 60, 75, 85]) {
    const most = Math.sqrt(1 - (5 / 3) * Math.cos((degrees * Math.PI) / 180) ** 2);
    assert.ok(Math.abs(from(degrees).widest - most) < 1e-3, `${degrees}°`);
  }
  assert.ok(from(35).widest < 0.01, "no cycle below 39.2 degrees");
  const quenched = (relativity: number) => {
    const x = (4 / 3) * relativity;
    return Math.sqrt(1 - (Math.sqrt(0.25 + (2 / 3) * x) - 0.5) ** 2);
  };
  assert.ok(Math.abs(from(89.9, 1).widest - quenched(1)) < 2e-3, "relativity holds it back");
  assert.ok(from(89.9, 3).widest < 0.01, "and stops it");
  let cycled = 0;
  let triples = 0;
  for (const [at, system] of leaningSample().entries()) {
    const seed = at + 1;
    const named = new Map(system.bodies.map((body) => [body.name, body]));
    for (const body of system.bodies) {
      const host = body.parent === null ? null : system.bodies[body.parent];
      if (host !== null && starborn(body.physics) && starborn(host.physics)) {
        const inner = system.bodies.find(
          (other) =>
            other.parent === host.id &&
            starborn(other.physics) &&
            other.physics.orbit < body.physics.orbit,
        );
        const pair = inner ?? (host.parent === null ? null : host);
        if (pair !== null) {
          triples += 1;
          const between = angleBetween(planeOf(body), planeOf(pair));
          assert.ok(
            between < 0.685 || between > Math.PI - 0.685,
            `seed ${seed}, ${body.name}: a triple keeps out of the cycles`,
          );
        }
      }
      if (body.slanted?.by !== "cycles" || host === null) {
        continue;
      }
      cycled += 1;
      const puller = named.get(body.slanted.of ?? "");
      assert.ok(puller !== undefined, `seed ${seed}, ${body.name}`);
      const axis = puller.id === host.parent ? planeOf(host) : planeOf(puller);
      const stretch = body.physics.stretch;
      const level = Math.sqrt(1 - stretch ** 2) * Math.cos(angleBetween(planeOf(body), axis));
      assert.ok(level ** 2 < 0.6 + 1e-3, `seed ${seed}, ${body.name}: inside the window`);
      assert.ok(stretch <= (body.slanted.widest ?? 0) + 1e-3, `seed ${seed}, ${body.name}`);
    }
  }
  assert.ok(cycled > 5 && triples > 5, `cycled ${cycled}, triples ${triples}`);
});
