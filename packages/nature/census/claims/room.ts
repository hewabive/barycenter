import assert from "node:assert/strict";
import {
  apartOf,
  GIANT_MASSES,
  HILL_APART,
  innerEdgeOf,
  overlapOf,
  staysApart,
} from "../../src/architecture.ts";
import { GROWN_MOST } from "../../src/disks.ts";
import {
  BROWN_LEAST,
  jacobiOf,
  type Sketch,
  type Survey,
  standingsOf,
  starborn,
  type Zoned,
  zonesOf,
} from "../../src/index.ts";
import { EARTH_MASS, litReach, SUN_MASS } from "../../src/physics.ts";
import { type Chronicle, legAt } from "../../src/record.ts";
import { orbitThen, recordFor } from "../../src/system.ts";
import type { Body } from "../../src/types.ts";
import type { Claim } from "../claimed.ts";

const LEAN = [0.96, 2.269];
const TORN = 0.4;
const AFTER = 1 + 1e-9;
const CAUGHT_MOST = 1e20;
const LAID_BY_THE_LAYER = [
  144, 145, 147, 154, 177, 196, 210, 211, 212, 215, 216, 220, 237, 259, 268, 280, 305, 320, 321,
  322, 327, 328, 343, 351, 353, 360, 362, 379, 384, 428, 434, 459, 482, 497, 506, 512, 540, 541,
  554, 557,
];

const CATCHES = [2, 3 / 2, 4 / 3, 5 / 4, 6 / 5, 7 / 6, 8 / 7, 3, 5 / 3, 7 / 5];
const WIDE_OF_CATCH = [1 - 1e-3, 1 + 0.021];
const HILL_STABLE = 2 * Math.sqrt(3);

const caughtWith = (one: Body, two: Body) => {
  const years = [one, two].map(({ physics }) => physics.year).sort((left, right) => left - right);
  return CATCHES.some((ratio) => {
    const wide = years[1] / years[0] / ratio;
    return wide > WIDE_OF_CATCH[0] && wide < WIDE_OF_CATCH[1];
  });
};

const besideOf = (traced: Sketch, system: Survey, host: Body) => {
  const leads = ({ id }: Body) => system.bodies.some(({ shared }) => shared?.with === id);
  const orbitOf = ({ name, physics }: Body) =>
    orbitThen(traced, name, physics.age) ?? physics.orbit;
  const moons = system.bodies
    .filter(({ parent, shared }) => parent === host.id && shared === null)
    .sort((one, two) => one.physics.orbit - two.physics.orbit);
  return moons
    .slice(1)
    .map((outer, at) => ({ inner: moons[at], outer }))
    .filter(({ inner, outer }) => !(leads(inner) && leads(outer)))
    .map(({ inner, outer }) => {
      const [near, far] = [orbitOf(inner), orbitOf(outer)];
      const both = inner.physics.mass + outer.physics.mass;
      const hill = (Math.cbrt(both / (3 * host.physics.mass)) * (near + far)) / 2;
      const clear = far * (1 - outer.physics.stretch) - near * (1 + inner.physics.stretch);
      return { inner, outer, room: clear / hill, caught: caughtWith(inner, outer) };
    });
};

const driedOf = ({ physics: { mass, lost } }: Body) => Math.cbrt((mass + lost) / mass);

const kindOf = (body: Body, host: Body, zones: Zoned[]) => {
  if (zones.some(({ star, pair, by }) => star === host.name && !pair && by === "module")) {
    return "module";
  }
  const small = body.physics.mass < GIANT_MASSES[0] * EARTH_MASS;
  const inside = body.physics.orbit <= innerEdgeOf(host.physics.mass);
  return small && inside ? "inner" : small ? "ladder" : "giant";
};

const nearIn = (record: Chronicle, time: number) => {
  const { distance, stretch } = legAt(record, time);
  const oval = stretch(time);
  return (distance(time) / litReach(1, oval)) * (1 - oval);
};

const drawnIn = (record: Chronicle | null, age: number) => {
  if (record === null) {
    return 1;
  }
  const times = record.marks.filter((mark) => mark > 0 && mark < age);
  const nears = times.flatMap((mark) => [mark, mark * AFTER]).map((time) => nearIn(record, time));
  return Math.min(1, nearIn(record, age) / Math.max(...nears, 0));
};

const outsideBand = (lean: number) => lean < LEAN[0] + 1e-3 || lean > LEAN[1] - 1e-3;

const COUNTED = new Set([
  ...Array.from({ length: 140 }, (_, at) => at + 1),
  181,
  244,
  324,
  ...LAID_BY_THE_LAYER,
]);

export const ROOM: Claim = {
  id: "room",
  says: "planets keep the room of the rule that laid them, moons their tides caught beside each other that of Hill, and moons stay well inside the hold of their host",
  layout: "process",
  asks({ seed, system: traced, survey: system }, tell) {
    const count = (name: string, held = true) => tell(name, held && COUNTED.has(seed) ? 1 : 0);
    const jacobi = jacobiOf(system);
    const standings = standingsOf(system, jacobi);
    const zones = zonesOf(system);
    for (const body of system.bodies) {
      const { id, parent, physics } = body;
      const parted =
        body.freed !== null || system.bodies.some(({ freed }) => freed?.from === body.name);
      if (parent === null || starborn(physics) || body.shared !== null || parted) {
        continue;
      }
      const label = `seed ${seed}, ${body.name}`;
      const { gap, hold, lean, laplace } = standings[id];
      const host = system.bodies[parent];
      if (starborn(host.physics)) {
        const heavy = system.bodies.some(
          (other) => other.parent === parent && other.physics.mass >= BROWN_LEAST,
        );
        count("planets");
        const kin = system.bodies
          .filter((other) => other.parent === parent && !starborn(other.physics))
          .filter((other) => other.shared === null && other.freed === null)
          .sort((one, two) => one.physics.orbit - two.physics.orbit);
        const at = kin.indexOf(body);
        const kinds = [kin[at - 1], body, kin[at + 1]].map((each) =>
          each === undefined ? "ladder" : kindOf(each, host, zones),
        );
        assert.ok(
          heavy || kinds.some((kind) => kind !== "ladder") || gap > 5.99,
          `${label}: ${gap}`,
        );
        const inner = kin[at - 1];
        if (inner !== undefined && !heavy) {
          const pair = [kindOf(inner, host, zones), kinds[1]];
          const drawn = (kind: string) =>
            kind === "inner" || (kind === "giant" && host.physics.mass < 0.5 * SUN_MASS);
          const star = host.physics.mass;
          if (pair[0] !== pair[1] && pair.some(drawn)) {
            tell("tested");
            const stable = staysApart(inner.physics, body.physics, star);
            assert.ok(stable, `${label} beside ${inner.name}`);
          }
          if (pair[0] === "inner" && pair[1] === "inner") {
            count("spaced");
            const [one, two] = [inner, body].map(({ physics }) => ({
              mass: physics.mass,
              period: physics.year,
            }));
            const apart = apartOf(one, two, star) >= HILL_APART;
            const clear = (one.period / two.period) ** (2 / 3) < overlapOf(one, two, star);
            assert.ok(apart && clear, `${label} beside ${inner.name}`);
          }
        }
        continue;
      }
      if (host.parent === null || !starborn(system.bodies[host.parent].physics)) {
        continue;
      }
      count("moons");
      const sun = system.bodies[host.parent];
      const fed = sun.passages.some(({ kind }) => kind === "took");
      const growing = sun.physics.age < GROWN_MOST;
      const dried = driedOf(host);
      const most = (fed ? 0.491 : growing ? 0.361 / Math.cbrt(0.6) : 0.361) * dried;
      const met = hold >= most && hold < TORN * dried;
      const laid = met ? hold * drawnIn(recordFor(traced, host.name), host.physics.age) : hold;
      assert.ok(laid < most, `${label}: ${hold}, laid at ${laid}`);
      for (const { inner, outer, room, caught } of besideOf(traced, system, host)) {
        const held = !caught || (inner !== body && outer !== body) || room > HILL_STABLE;
        assert.ok(held, `${label}: ${room} between ${inner.name} and ${outer.name}`);
      }
      if (laplace > 1.05) {
        const born = physics.mass > CAUGHT_MOST;
        count("level", born && !fed);
        assert.ok(fed || outsideBand(lean), `${label}: ${lean}`);
        const off = Math.min(lean, Math.PI - lean);
        assert.ok(fed || !born || off < 1e-3, `${label}, too heavy to be caught: ${lean}`);
      }
      const trails = system.bodies.some(
        ({ shared }) => shared?.with === id && shared.sway < Math.PI / 2,
      );
      assert.ok(!trails || hold < 0.07, `${label}: ${hold} with one at sixty degrees`);
    }
  },
  bounds: (told) => [
    { what: "planets", count: told("planets"), over: 600 },
    { what: "moons", count: told("moons"), over: 600 },
    { what: "neighbors held by Hill", count: told("tested"), over: 50 },
    { what: "neighbors held by spacing", count: told("spaced"), over: 50 },
    {
      what: "moons too heavy to be caught beyond the Laplace radius",
      count: told("level"),
      over: 50,
    },
  ],
};

export const PRESSED: Claim = {
  id: "pressed",
  says: "two moons beside each other that no tide caught keep the room of the rule that laid them",
  layout: "process",
  todo: "the pair at the rim of a ring is asked room of the moons near it at their birth, not of one tides bring later: issue #662, orbits.md",
  asks({ system: traced, survey: system }, tell) {
    for (const host of system.bodies) {
      const sun = host.parent === null ? null : system.bodies[host.parent];
      if (sun === null || starborn(host.physics) || !starborn(sun.physics)) {
        continue;
      }
      for (const { room, caught } of besideOf(traced, system, host)) {
        tell("pressed", !caught && room <= 4.99 / driedOf(host) ? 1 : 0);
      }
    }
  },
  bounds: (told) => [{ what: "pairs of moons nearer than that", count: told("pressed"), most: 0 }],
};

export const SHRUNK: Claim = {
  id: "shrunk",
  says: "a moon whose planet shrinks under it keeps out of the band of the moons caught beyond its Laplace radius",
  layout: "process",
  asks({ seed, survey: system }, tell) {
    const standings = standingsOf(system, jacobiOf(system));
    for (const moon of system.bodies) {
      const { parent, physics, gathered, shared } = moon;
      const parted =
        moon.freed !== null || system.bodies.some(({ freed }) => freed?.from === moon.name);
      if (parent === null || starborn(physics) || gathered !== null || shared !== null || parted) {
        continue;
      }
      const host = system.bodies[parent];
      const sun = host.parent === null ? null : system.bodies[host.parent];
      if (starborn(host.physics) || sun === null || !starborn(sun.physics)) {
        continue;
      }
      const { lean, laplace } = standings[moon.id];
      if (host.physics.gas > 0 && laplace > 1.05) {
        tell("shrunk", COUNTED.has(seed) ? 1 : 0);
        assert.ok(outsideBand(lean), `seed ${seed}, ${moon.name}: ${lean} at ${laplace}`);
      }
    }
  },
  bounds: (told) => [{ what: "moons of shrunk planets", count: told("shrunk"), over: 0 }],
};
