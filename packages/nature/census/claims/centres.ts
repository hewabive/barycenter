import assert from "node:assert/strict";
import {
  angleBetween,
  type Body,
  centreOf,
  clearOf,
  gatheringsOf,
  holdOf,
  hubOf,
  midplaneOf,
  nestOf,
  planeOf,
  poleOf,
  positionOf,
  SUN_MASS,
  sketchSystem,
  starborn,
  swayOf,
  weightOf,
} from "../../src/index.ts";
import { normalize } from "../../src/vector.ts";
import type { Claim, Tell } from "../claimed.ts";
import { clearedOnly, crossed, outlasted, type Pair, placedOnDrawn, sharing } from "./measures.ts";

const TENTH = (10 * Math.PI) / 180;
const STEEP = Math.PI / 3;
const BALANCED = 400;
const LEANING = 320;

const within =
  (tell: Tell, seed: number, last: number) =>
  (name: string, held = true) =>
    tell(name, held && seed <= last ? 1 : 0);

export const CENTRES: Claim = {
  id: "centres",
  says: "bodies balance about shared centres, and stars stand in nested groups that hold",
  layout: "process",
  asks({ seed, system }, tell) {
    const count = within(tell, seed, BALANCED);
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
    count(`stars ${Math.min(born.length, 4)}`);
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
        count("nested", inner.length > 0);
        count("deep", host.parent !== null);
        continue;
      }
      if (!starborn(host.physics)) {
        count("double", host.parent !== null && swayOf(system, body.id) >= 0.03);
        continue;
      }
      count("swayed", swayOf(system, body.id) >= 0.03);
      count("owned", host.parent !== null);
      count(
        "around",
        kin.some((other) => other.physics.orbit < body.physics.orbit),
      );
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
  },
  bounds: (told) => [
    { what: "systems of one star", count: told("stars 1"), over: 220, under: 330 },
    { what: "systems of two", count: told("stars 2"), over: 60, under: 150 },
    { what: "systems of three", count: told("stars 3"), over: 5, under: 45 },
    { what: "systems of four and more", count: told("stars 4"), over: 0, under: 15 },
    { what: "stars around a pair", count: told("nested"), over: 5 },
    { what: "stars with a star of their own", count: told("deep"), over: 5 },
    { what: "planets of a second star", count: told("owned"), over: 30 },
    { what: "planets around a pair", count: told("around"), over: 30 },
    { what: "double planets", count: told("double"), over: 5 },
    { what: "stars swayed by a brown dwarf", count: told("swayed"), over: 0 },
  ],
};

export const LEANS: Claim = {
  id: "leans",
  says: "a star leans against its disk as it was born, and its companion turns it further",
  layout: "process",
  asks({ seed, system }, tell) {
    const count = within(tell, seed, LEANING);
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
        count("locked");
        assert.ok(lean < 1e-3 && skewed.of !== null, `${label}: upright on a locked orbit`);
        continue;
      }
      if (skewed.by === "companion") {
        count("turned");
        assert.ok(skewed.of !== null && skewed.period !== null && skewed.period > 0, label);
        continue;
      }
      assert.ok(Math.abs(skewed.lean - skewed.born) < 0.1, `${label}: as it was born`);
      const sun = body.physics.mass / SUN_MASS;
      if (sun < 1) {
        count("cool");
        count("cool tenth", skewed.born >= TENTH);
      } else if (sun > 1.4) {
        count("hot");
        count("hot steep", skewed.born > STEEP);
      }
    }
  },
  bounds: (told) => {
    const [cool, hot, tenth] = ["cool", "hot", "cool tenth"].map(told);
    return [
      { what: "cool stars", count: cool, over: 80 },
      { what: "hot stars", count: hot, over: 12 },
      {
        what: "cool stars past a tenth of a half turn",
        count: tenth,
        over: (0.36 - 0.08) * cool,
        under: Math.min((0.36 + 0.08) * cool, cool - Math.floor(cool / 2)),
      },
      {
        what: "hot stars at a third of a half turn or less",
        count: hot - told("hot steep"),
        most: hot / 2,
      },
      { what: "stars a companion turned", count: told("turned"), over: 10 },
      { what: "stars locked", count: told("locked"), over: 2 },
    ];
  },
};

export const CYCLES: Claim = {
  id: "cycles",
  says: "the cycles of Kozai and Lidov trade the lean of an orbit for its stretch",
  layout: "process",
  asks({ seed, system }, tell) {
    const count = within(tell, seed, LEANING);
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
          count("triples");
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
      count("cycled");
      const puller = named.get(body.slanted.of ?? "");
      assert.ok(puller !== undefined, `seed ${seed}, ${body.name}`);
      const axis = puller.id === host.parent ? planeOf(host) : planeOf(puller);
      const stretch = body.physics.stretch;
      const level = Math.sqrt(1 - stretch ** 2) * Math.cos(angleBetween(planeOf(body), axis));
      assert.ok(level ** 2 < 0.6 + 1e-3, `seed ${seed}, ${body.name}: inside the window`);
      assert.ok(stretch <= (body.slanted.widest ?? 0) + 1e-3, `seed ${seed}, ${body.name}`);
    }
  },
  bounds: (told) => [
    { what: "orbits that cycled", count: told("cycled"), over: 5 },
    { what: "triples", count: told("triples"), over: 5 },
  ],
};

const crossings =
  (isAsked: (pair: Pair, star: number) => boolean): Claim["asks"] =>
  ({ seed, system }, tell) => {
    const [{ name, physics: star }] = system.bodies;
    const read = { star: null, layout: "process" } as const;
    const gasEnd = () =>
      Math.max(
        ...gatheringsOf(seed, read).map((zone) => (zone.star === name && zone.record?.end) || 0),
      );
    const readAt = (age: number) => sketchSystem(seed, { ...read, age }).bodies;
    system.bodies
      .filter((body) => body.parent === 0 && body.shared === null && body.freed === null)
      .sort((left, right) => left.physics.orbit - right.physics.orbit)
      .forEach((planet, index, planets) => {
        const pair: Pair = [planet, planets[index + 1]];
        if (index + 1 < planets.length && crossed(...pair) && isAsked(pair, star.mass)) {
          tell("crossed");
          tell("overdue", outlasted(pair, star, gasEnd, readAt) ? 1 : 0);
        }
      });
  };

export const NEIGHBORS: Claim = {
  id: "neighbors",
  says: "no neighbors round the first star, but a giant and a lesser planet, stand crossed now and twelve times the mean time to their hit ago",
  layout: "process",
  seeds: [1, 150],
  asks: crossings((pair, star) => !clearedOnly(pair, star)),
  bounds: (told) => [
    { what: "pairs whose orbits cross", count: told("crossed"), over: 20 },
    {
      what: "pairs crossed for twelve times the mean time they take to hit",
      count: told("overdue"),
      most: 0,
    },
  ],
};

export const CLEARED: Claim = {
  id: "cleared",
  says: "no giant round the first star and lesser planet beside it stand crossed now and twelve times the mean time to their hit ago",
  layout: "process",
  seeds: [1, 150],
  todo: "a small planet that a stretched giant crosses waits by a law fit beside round giants, longer than its star lives, issue #796",
  asks: crossings(clearedOnly),
  bounds: (told) => [
    {
      what: "pairs of a giant and a lesser planet crossed for twelve times the mean time they take to hit",
      count: told("overdue"),
      most: 0,
    },
  ],
};

export const STIRRED: Claim = {
  id: "stirred",
  says: "few planets round the first star are stretched or tilted",
  layout: "process",
  seeds: [1, 150],
  todo: "swarms of small bodies far out stretch each other for as long as the star is followed, and little there rounds them: encounters.md",
  asks({ system }, tell) {
    for (const body of system.bodies) {
      if (body.parent === null || sharing(system, body)) {
        continue;
      }
      tell(
        "stirred",
        system.bodies[body.parent].parent === null && body.physics.stretch > 0.15 ? 1 : 0,
      );
      tell("tilted", system.bodies[body.parent].parent === null && body.slant > 0.15 ? 1 : 0);
    }
  },
  bounds: (told) => [
    { what: "bodies stretched above 0.15", count: told("stirred"), over: 5, under: 120 },
    { what: "bodies leaning more than 0.15", count: told("tilted"), under: 150 },
  ],
};

export const PLACED: Claim = {
  id: "placed",
  says: "a step of the numbers of the drawn scale is within a thousandth of how near a body comes to what it circles",
  layout: "process",
  seeds: [1, 300],
  asks({ system }, tell) {
    const adrift = system.bodies.filter(
      (body) => body.parent !== null && !placedOnDrawn(system, body),
    );
    tell("bodies", adrift.length);
    tell("systems", adrift.length > 0 ? 1 : 0);
  },
  bounds: (told) => [{ what: "bodies placed too coarsely", count: told("bodies"), most: 0 }],
};

export const OVALS: Claim = {
  id: "ovals",
  says: "an orbit is an oval in a plane of its own, swept as the pull of its centre bids, and drawn as a circle on the side it is on",
  layout: "process",
  seeds: [1, 150],
  asks({ seed, system }, tell) {
    for (const body of system.bodies) {
      const label = `seed ${seed}, ${body.name}`;
      if (body.parent === null || sharing(system, body)) {
        continue;
      }
      const around = system.bodies[body.parent];
      const from = (tick: number, real: boolean) => {
        const at = hubOf(system, body.id, tick, real);
        const middle = centreOf(system, body.id, tick, real);
        const reach = (1 - swayOf(system, body.id)) * (real ? body.physics.orbit : body.orbit);
        const span = Math.hypot(at.x, at.y, at.z) + Math.hypot(middle.x, middle.y, middle.z);
        return {
          x: (at.x - middle.x) / reach,
          y: (at.y - middle.y) / reach,
          z: (at.z - middle.z) / reach,
          rounding: (Number.EPSILON * span) / reach,
        };
      };
      const oval = body.physics.stretch;
      const nearest = (-body.phase * body.year) / (2 * Math.PI);
      const farthest = nearest + body.year / 2;
      const ticks = [nearest, farthest, 100, 100 + (body.year / 8) * (1 - oval) ** 1.5];
      const places = ticks.map((tick) => from(tick, true));
      const [near, far, start, later] = places;
      assert.ok(
        Math.abs(Math.hypot(near.x, near.y, near.z) - (1 - oval)) < 1e-6,
        `${label}: nearest`,
      );
      assert.ok(
        Math.abs(Math.hypot(far.x, far.y, far.z) - (1 + oval)) < 1e-6,
        `${label}: farthest`,
      );
      if (placedOnDrawn(system, body)) {
        const first = from(nearest, false);
        for (const [at, tick] of ticks.entries()) {
          const [real, drawn] = [places[at], from(tick, false)];
          const off = Math.abs(Math.hypot(drawn.x, drawn.y, drawn.z) - 1);
          const told = `${label}: at ${tick} drawn ${off} of its orbit off its circle`;
          assert.ok(off < 1e-6 + drawn.rounding, told);
          const aside = Math.abs(
            angleBetween(normalize(drawn), normalize(first)) -
              angleBetween(normalize(real), normalize(near)),
          );
          const slack = 1e-6 + Math.sqrt(8 * drawn.rounding);
          assert.ok(aside < slack, `${label}: at ${tick} drawn ${aside} radians off its side`);
        }
      }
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
        assert.ok(Math.abs(level - 1) < 1e-6, `${label}: held, off its pole by ${1 - level}`);
      }
      if (around.parent !== null && body.slant === around.tilt) {
        const host = poleOf(around);
        const plumb = host.x * up.x + host.y * up.y + host.z * up.z;
        assert.ok(Math.abs(plumb - 1) < 1e-6, `${label}: off the pole of its host by ${1 - plumb}`);
      }
      tell("tilted", around.parent === null && body.slant > 0.15 ? 1 : 0);
      tell("tied", around.parent === null && body.physics.lock !== undefined ? 1 : 0);
      tell("backward", body.slant > Math.PI / 2 ? 1 : 0);
    }
  },
  bounds: (told) => [
    { what: "tilted orbits", count: told("tilted"), over: 10 },
    { what: "tied orbits", count: told("tied"), over: 30 },
    { what: "backward orbits", count: told("backward"), over: 1 },
  ],
};
