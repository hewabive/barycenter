import assert from "node:assert/strict";
import { test } from "node:test";
import {
  apartOf,
  GIANT_MASSES,
  HILL_APART,
  hillStable,
  innerEdgeOf,
  overlapOf,
} from "../src/architecture.ts";
import { GROWN_MOST } from "../src/disks.ts";
import { BROWN_LEAST, jacobiOf, standingsOf, starborn, type Zoned, zonesOf } from "../src/index.ts";
import { EARTH_MASS, SUN_MASS } from "../src/physics.ts";
import type { Body } from "../src/types.ts";
import { todosOn } from "./examples.ts";
import { surveyed } from "./systems.ts";

const LEAN = [0.96, 2.269];
const LAID_BY_THE_LAYER = [
  144, 145, 147, 154, 177, 196, 210, 211, 212, 215, 216, 220, 237, 259, 268, 280, 305, 320, 321,
  322, 327, 328, 343, 351, 353, 360, 362, 379, 384, 428, 434, 459, 482, 497, 506, 512, 540, 541,
  554, 557,
];

const kindOf = (body: Body, host: Body, zones: Zoned[]) => {
  if (zones.some(({ star, pair, by }) => star === host.name && !pair && by === "module")) {
    return "module";
  }
  const small = body.physics.mass < GIANT_MASSES[0] * EARTH_MASS;
  const inside = body.physics.orbit <= innerEdgeOf(host.physics.mass);
  return small && inside ? "inner" : small ? "ladder" : "giant";
};

const orbitingOf = ({ physics }: Body) => ({ ...physics, lean: 0, node: 0 });

const outsideBand = (lean: number) => lean < LEAN[0] + 1e-3 || lean > LEAN[1] - 1e-3;

const SWEPT = [
  ...Array.from({ length: 140 }, (_, at) => at + 1),
  181,
  244,
  324,
  ...LAID_BY_THE_LAYER,
];

const PAST_THE_LIMIT = {
  "seed 351, Riraa beside Ars":
    "the inner planets are drawn Hill stable beside their neighbour and lose their gas after it, and a lighter inner planet has a lower limit: issue #565, nature/architecture.md",
};

test("neighbors keep the room of the rule that laid them and moons stay well inside the hold of their host", async (t) => {
  const unproven = new Map<string, () => boolean>();
  let planets = 0;
  let moons = 0;
  let level = 0;
  let tested = 0;
  let spaced = 0;
  for (const seed of SWEPT) {
    const system = surveyed(seed, { star: null });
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
      const led = system.bodies.some((other) => other.shared?.with === id);
      if (starborn(host.physics)) {
        const heavy = system.bodies.some(
          (other) => other.parent === parent && other.physics.mass >= BROWN_LEAST,
        );
        planets += 1;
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
            tested += 1;
            const beside = `${label} beside ${inner.name}`;
            const stable = () => hillStable(orbitingOf(inner), orbitingOf(body), star);
            if (Object.hasOwn(PAST_THE_LIMIT, beside)) {
              unproven.set(beside, stable);
            } else {
              assert.ok(stable(), beside);
            }
          }
          if (pair[0] === "inner" && pair[1] === "inner") {
            spaced += 1;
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
      moons += 1;
      const sun = system.bodies[host.parent];
      const fed = sun.passages.some(({ kind }) => kind === "took");
      const growing = sun.physics.age < GROWN_MOST;
      const dried = Math.cbrt((host.physics.mass + host.physics.lost) / host.physics.mass);
      const most = (fed ? 0.491 : growing ? 0.361 / Math.cbrt(0.6) : 0.361) * dried;
      assert.ok(hold < most, `${label}: ${hold}`);
      assert.ok(led || gap > 4.99 / dried, `${label}: ${gap}`);
      if (laplace > 1.05) {
        level += lean < 1e-3 ? 1 : 0;
        assert.ok(fed || outsideBand(lean), `${label}: ${lean}`);
      }
      const sharers = system.bodies.filter((other) => other.shared?.with === id);
      assert.ok(sharers.length === 0 || hold < 0.07, `${label}: ${hold}`);
    }
  }
  assert.ok(planets > 600 && moons > 600, `${planets} planets, ${moons} moons`);
  assert.ok(tested > 50 && spaced > 50, `${tested} pairs held by Hill, ${spaced} by spacing`);
  assert.ok(level > 0.25 * moons, `${level} of ${moons}`);
  const todoOn = todosOn([...unproven.keys()], PAST_THE_LIMIT);
  for (const [beside, stable] of unproven) {
    await t.test(`${beside} is Hill stable`, { todo: todoOn(beside) }, () => {
      assert.ok(stable(), beside);
    });
  }
});

test("a moon whose planet shrinks under it keeps out of the band of the moons caught beyond its Laplace radius", () => {
  let shrunk = 0;
  for (const seed of SWEPT) {
    const system = surveyed(seed, { star: null });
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
        shrunk += 1;
        assert.ok(outsideBand(lean), `seed ${seed}, ${moon.name}: ${lean} at ${laplace}`);
      }
    }
  }
  assert.ok(shrunk > 0, `${shrunk}`);
});
