import assert from "node:assert/strict";
import { GIGAYEAR, SUN_MASS, starborn, surveySystem } from "../src/index.ts";
import { lifeOf } from "../src/physics.ts";

export interface Kept {
  drawn: number;
  swallowed: number;
  crowded: number;
  kept: number;
}

export function keptOf(seeds: number[]): Kept {
  const at = (seed: number, age: number) =>
    surveySystem(seed, { settled: false, star: SUN_MASS, age: age * GIGAYEAR });
  const names = (system: ReturnType<typeof at>) => system.bodies.map((body) => body.name);
  const circling = (system: ReturnType<typeof at>, moons: boolean) =>
    system.bodies
      .filter(({ parent, gathered }) => {
        const host = parent === null ? null : system.bodies[parent].physics;
        const moon = host !== null && !starborn(host);
        return moons ? moon && gathered === null : !moon;
      })
      .map((body) => body.name);
  let drawn = 0;
  let swallowed = 0;
  let crowded = 0;
  let kept = 0;
  for (const seed of seeds) {
    const prime = at(seed, 4.5);
    const known = new Map(prime.bodies.map((body) => [body.name, body]));
    const hostOf = (system: ReturnType<typeof at>, name: string) => {
      const { parent } = system.bodies.find((body) => body.name === name) ?? { parent: null };
      return parent === null ? null : system.bodies[parent].name;
    };
    const young = at(seed, 0.3);
    const old = at(seed, 9.9);
    const fallen = (system: ReturnType<typeof at>) =>
      new Set(system.bodies[0].swallowed.map((taken) => taken.name));
    const cycled = (system: ReturnType<typeof at>) =>
      new Set(
        system.bodies.filter((body) => body.slanted?.by === "cycles").map(({ name }) => name),
      );
    const thrown =
      (system: ReturnType<typeof at>, later: ReturnType<typeof at>) => (name: string) =>
        cycled(system).has(name) && !names(later).includes(name);
    const since = (system: ReturnType<typeof at>, before: ReturnType<typeof at>) =>
      circling(before, false).filter(
        (name) => !fallen(system).has(name) && !thrown(before, system)(name),
      );
    assert.deepEqual(
      circling(young, false).filter((name) => !thrown(young, prime)(name)),
      since(young, prime),
      `seed ${seed} when young`,
    );
    assert.deepEqual(circling(old, false), since(old, prime), `seed ${seed} when old`);
    const then = circling(prime, true);
    const last = circling(old, true);
    assert.ok(
      then.every((name) => names(young).includes(name)),
      `seed ${seed}: no moon is new`,
    );
    assert.ok(
      last.every((name) => names(prime).includes(name)),
      `seed ${seed}: no moon comes back`,
    );
    drawn += names(young).filter((name) => !names(old).includes(name)).length;
    const lone = prime.bodies.filter((body) => starborn(body.physics)).length === 1;
    for (const age of [10.9, 11.3, 11.42, 11.56, 12.5]) {
      const late = at(seed, age);
      const label = `seed ${seed} at ${age}`;
      const { swell } = lifeOf(SUN_MASS, age * GIGAYEAR);
      const here = new Set(names(late));
      for (const body of late.bodies) {
        const once = known.get(body.name);
        const moon = body.parent !== null && !starborn(late.bodies[body.parent].physics);
        assert.ok(once !== undefined || moon, `${label}, ${body.name} was there at first`);
        if (once === undefined) {
          continue;
        }
        assert.equal(body.seed, once.seed, label);
        assert.equal(starborn(body.physics), starborn(once.physics), label);
        if (!starborn(body.physics) && !moon) {
          const { mass, iron } = body.physics;
          const lost = once.physics.mass - mass;
          assert.ok(lost >= -1e-9 * mass, `${label}, ${body.name} grew`);
          assert.ok(lost <= once.physics.ice * once.physics.mass * (1 + 1e-4) + 1e-4 * mass, label);
          assert.ok(Math.abs((iron * mass) / (once.physics.iron * once.physics.mass) - 1) < 1e-4);
        }
      }
      if (!lone) {
        continue;
      }
      const sun = late.bodies[0].physics;
      const eaten = fallen(late);
      const nudged = late.bodies.some((body) => body.drawn !== null);
      for (const once of prime.bodies) {
        const host = hostOf(prime, once.name);
        if (host === null) {
          continue;
        }
        const near = once.physics.orbit * (1 - once.physics.stretch);
        const gone = !here.has(once.name);
        if (host !== prime.bodies[0].name) {
          const freed = late.bodies.find((body) => body.name === once.name)?.freed ?? null;
          const loose = freed !== null && freed.from === host;
          assert.ok(gone || here.has(host) || loose, `${label}, ${once.name} goes with ${host}`);
          continue;
        }
        const taken = eaten.has(once.name);
        assert.ok(!taken || gone, `${label}, ${once.name} was swallowed and is still there`);
        assert.ok(gone || near > swell, `${label}, ${once.name} at ${near} was reached`);
        assert.ok(!taken || near < 8 * swell, `${label}, ${once.name} at ${near} was drawn in`);
        assert.ok(
          taken || !gone || sun.mass < SUN_MASS || nudged,
          `${label}, ${once.name} was let go`,
        );
        swallowed += taken ? 1 : 0;
        crowded += gone && !taken ? 1 : 0;
        kept += gone ? 0 : 1;
        const now = late.bodies.find((body) => body.name === once.name);
        if (now !== undefined) {
          const wider = (now.physics.orbit * sun.mass) / (once.physics.orbit * SUN_MASS);
          assert.ok(wider < 1 + 1e-4, `${label}, ${once.name} moved out ${wider}`);
          assert.ok(wider > 1 - 1e-3 || now.drawn !== null, `${label}, ${once.name} drawn in`);
        }
      }
    }
  }
  return { drawn, swallowed, crowded, kept };
}
