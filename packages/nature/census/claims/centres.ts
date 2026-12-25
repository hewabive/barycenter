import assert from "node:assert/strict";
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
  SUN_MASS,
  starborn,
  swayOf,
  weightOf,
} from "../../src/index.ts";
import type { Claim, Tell } from "../claimed.ts";
import { placedOnDrawn, sharing } from "./measures.ts";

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
  holds(told) {
    const [single, pair, triple, more] = [1, 2, 3, 4].map((stars) => told(`stars ${stars}`));
    const [nested, deep, owned, around, double, swayed] = [
      "nested",
      "deep",
      "owned",
      "around",
      "double",
      "swayed",
    ].map(told);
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
  },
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
  holds(told) {
    const [cool, hot, turned, locked] = ["cool", "hot", "turned", "locked"].map(told);
    assert.ok(cool > 80 && hot > 12, `${cool} ${hot}`);
    const tenth = told("cool tenth") / cool;
    assert.ok(Math.abs(tenth - 0.36) < 0.08, `cool ${tenth}`);
    const upright = cool - told("cool tenth");
    assert.ok(
      upright > Math.floor(cool / 2),
      "most cool stars stand nearly upright on their disks",
    );
    const low = hot - told("hot steep");
    assert.ok(low <= Math.floor(hot / 2), `hot ${low} of ${hot} at a third of a half turn or less`);
    assert.ok(turned > 10 && locked > 2, `turned ${turned}, locked ${locked}`);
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
  holds(told) {
    const [cycled, triples] = ["cycled", "triples"].map(told);
    assert.ok(cycled > 5 && triples > 5, `cycled ${cycled}, triples ${triples}`);
  },
};

export const NEIGHBORS: Claim = {
  id: "neighbors",
  says: "neighbors round the first star keep their orbits apart, few of them stretched or tilted",
  layout: "process",
  seeds: [1, 150],
  todo: "the module keeps 41 pairs of neighbors whose orbits cross in 33 of seeds 1 to 150, 211 bodies round a first star stretched above 0.15 and 212 leaning more than 0.15 radians: issue #182, layout.md",
  asks({ system }, tell) {
    const planets = system.bodies
      .filter((body) => body.parent === 0 && body.shared === null && body.freed === null)
      .sort((left, right) => left.physics.orbit - right.physics.orbit);
    planets.forEach((planet, index) => {
      const next = planets[index + 1];
      const far = planet.physics.orbit * (1 + planet.physics.stretch);
      if (next && far >= next.physics.orbit * (1 - next.physics.stretch)) {
        tell("crossed");
      }
    });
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
  holds(told) {
    const [crossed, stirred, tilted] = ["crossed", "stirred", "tilted"].map(told);
    assert.equal(crossed, 0, `pairs whose orbits cross ${crossed}`);
    assert.ok(stirred > 5 && stirred < 120, `stretched ${stirred}`);
    assert.ok(tilted < 150, `tilted ${tilted}`);
  },
};

export const PLACED: Claim = {
  id: "placed",
  says: "a step of the numbers of the drawn scale is within a thousandth of how near a body comes to what it circles",
  layout: "process",
  seeds: [1, 300],
  todo: "1 body of seed 102 is not: 24 pairs of its neighbors cross, each widens the drawn scale anew, to 4 x 10^14 units in all, and the place of that body is told to a hundredth of its orbit: issue #703, orbits.md",
  asks({ system }, tell) {
    const adrift = system.bodies.filter(
      (body) => body.parent !== null && !placedOnDrawn(system, body),
    );
    tell("bodies", adrift.length);
    tell("systems", adrift.length > 0 ? 1 : 0);
  },
  holds(told) {
    assert.equal(told("bodies"), 0, `${told("bodies")} bodies in ${told("systems")} systems`);
  },
};

export const OVALS: Claim = {
  id: "ovals",
  says: "an orbit is an oval in a plane of its own, swept as the pull of its centre bids, and drawn as it is",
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
        for (const [at, tick] of ticks.entries()) {
          const [real, drawn] = [places[at], from(tick, false)];
          const off = Math.hypot(drawn.x - real.x, drawn.y - real.y, drawn.z - real.z);
          const told = `${label}: at ${tick} drawn ${off} of its orbit off`;
          assert.ok(off < 1e-6 + drawn.rounding, told);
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
  holds(told) {
    const [tilted, tied, backward] = ["tilted", "tied", "backward"].map(told);
    assert.ok(tilted > 10, `tilted ${tilted}`);
    assert.ok(tied > 30, `tied ${tied}`);
    assert.ok(backward > 1, `backward ${backward}`);
  },
};
