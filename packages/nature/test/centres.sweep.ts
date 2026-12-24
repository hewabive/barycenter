import assert from "node:assert/strict";
import { test } from "node:test";
import {
  angleBetween,
  type Body,
  clearOf,
  GIGAYEAR,
  holdOf,
  hubOf,
  midplaneOf,
  nestOf,
  planeOf,
  poleOf,
  positionOf,
  type Sketch,
  SUN_MASS,
  sketchSystem,
  starborn,
  swayOf,
  weightOf,
} from "../src/index.ts";
import { swung } from "../src/swings.ts";
import { sketchedNow } from "./systems.ts";

test("bodies balance about shared centres, and stars stand in nested groups that hold", () => {
  const stars = [0, 0, 0, 0];
  let double = 0;
  let swayed = 0;
  let owned = 0;
  let around = 0;
  let nested = 0;
  let deep = 0;
  for (let seed = 1; seed <= 400; seed++) {
    const system = sketchedNow(seed, { star: null });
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
        const rounding =
          16 * Number.EPSILON * weightOf(system, body.id) * Math.hypot(hub.x, hub.y, hub.z);
        assert.ok(
          Math.hypot(pull("x"), pull("y"), pull("z")) < 1e-9 * lever + rounding,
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

test("a planet kept from one age to another keeps its lean, whatever its zone has lost between", () => {
  let [kept, lost] = [0, 0];
  for (let seed = 1; seed <= 40; seed++) {
    const [young, old] = [1, 9].map((age) =>
      sketchSystem(seed, { star: null, age: age * GIGAYEAR }).bodies.filter(
        ({ slanted }) => slanted !== null && slanted.by !== "cycles",
      ),
    );
    const then = new Map(young.map(({ name, slanted }) => [name, slanted]));
    for (const { name, slanted } of old) {
      const before = then.get(name);
      if (before !== undefined) {
        assert.deepEqual(slanted, before, `seed ${seed}, ${name}`);
        kept += 1;
      }
    }
    lost += young.length - old.length;
  }
  assert.ok(kept > 160 && lost > 8, `${kept} kept and ${lost} lost`);
});

const leaning: Sketch[] = [];

const leaningSample = () => {
  if (leaning.length === 0) {
    for (let seed = 1; seed <= 320; seed++) {
      leaning.push(sketchedNow(seed, { star: null }));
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
    return swung(start, axis, relativity, 300);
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
