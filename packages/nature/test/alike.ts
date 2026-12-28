import assert from "node:assert/strict";
import { bounded } from "../bin/watch.ts";
import {
  type Body,
  GIGAYEAR,
  SUN_MASS,
  type Survey,
  starborn,
  surveySystem,
} from "../src/index.ts";
import { lifeIn } from "../src/metals.ts";
import { recordFor } from "../src/system.ts";
import { spread } from "./spread.ts";
import {
  girthOf,
  girthRoomOf,
  grownSince,
  metalsAt,
  shovedOf,
  sketched,
  sprungSince,
  sunAt,
  surveyed,
  trimmedOf,
} from "./systems.ts";

const trimmedShareOf = (...values: number[]) =>
  values.reduce((sum, value) => sum + trimmedOf(value) / Math.abs(value), 0);
const BOILED_WITHIN = 1e-4;
const SPRUNG: string[] = [];

export interface Looked {
  drawn: number;
  swallowed: number;
  crowded: number;
  kept: number;
  outward: string[];
}

export function lookedOf(seeds: number[]): Looked {
  const outward = new Set<string>();
  const planAt = (seed: number, age: number) => ({
    star: SUN_MASS,
    age: sunAt(seed, age * GIGAYEAR),
  });
  const laidAt = (seed: number, age: number, lay: typeof surveySystem) =>
    bounded(`seed ${seed} at ${age} billion years in test/alike.ts`, () =>
      lay(seed, planAt(seed, age)),
    );
  const names = (system: Survey) => system.bodies.map((body) => body.name);
  const circling = (system: Survey, moons: boolean) =>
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
    const at = (age: number) => laidAt(seed, age, surveyed);
    const ageOf = ({ bodies }: Survey) => bodies[0].physics.age;
    const recordIn = (system: Survey, name: string) =>
      recordFor(sketched(seed, { star: SUN_MASS, age: ageOf(system) }), name);
    const prime = at(4.5);
    const known = new Map(prime.bodies.map((body) => [body.name, body]));
    const hostOf = (system: Survey, name: string) => {
      const { parent } = system.bodies.find((body) => body.name === name) ?? { parent: null };
      return parent === null ? null : system.bodies[parent].name;
    };
    const struckSince = (before: Survey, after: Survey, name: string | null) => {
      const [early, late] = [before, after].map(
        ({ bodies }) => bodies.find((body) => body.name === name)?.physics,
      );
      return early !== undefined && grownSince(early, late);
    };
    const young = at(0.3);
    const old = at(9.9);
    const fallen = (system: Survey) =>
      new Set(system.bodies.flatMap((body) => body.swallowed.map((taken) => taken.name)));
    const cycled = (system: Survey) =>
      new Set(
        system.bodies.filter((body) => body.slanted?.by === "cycles").map(({ name }) => name),
      );
    const shoved = (name: string, system: Survey) => {
      const record = recordIn(system, name);
      return record === null ? 1 : shovedOf(record, ageOf(prime), ageOf(system));
    };
    const swungBy = (name: string, system: Survey) =>
      recordIn(system, name)?.legs.some(({ what }) => what === "swings") ?? false;
    const metBy = ({ parent, physics }: Body, system: Survey, later: Survey) => {
      const beside = system.bodies.filter((body) => body.parent === parent);
      const stays = beside
        .filter(({ name }) => names(later).includes(name))
        .map((body) => body.physics.orbit);
      const low = Math.max(0, ...stays.filter((orbit) => orbit < physics.orbit));
      const high = Math.min(...stays.filter((orbit) => orbit > physics.orbit));
      return beside.filter(
        ({ physics: { mass, orbit } }) => mass >= physics.mass && orbit >= low && orbit <= high,
      );
    };
    const thrown = (system: Survey, later: Survey) => (name: string) => {
      const own = system.bodies.find((body) => body.name === name);
      return (
        own !== undefined &&
        !names(later).includes(name) &&
        metBy(own, system, later).some(
          (body) => cycled(system).has(body.name) || swungBy(body.name, later),
        )
      );
    };
    const freedAfter = (system: Survey, early: Survey) => {
      const loose = system.bodies.filter(
        ({ freed, physics }) => freed !== null && physics.age - freed.since > ageOf(early),
      );
      for (const { name, freed } of loose) {
        const born = names(early).includes(name);
        const host = freed?.from ?? null;
        assert.ok(born || struckSince(early, system, host), `seed ${seed}: ${name} is new`);
      }
      return new Set(loose.map(({ name }) => name));
    };
    const since = (system: Survey, before: Survey) =>
      circling(before, false).filter(
        (name) => !fallen(system).has(name) && !thrown(before, system)(name),
      );
    const plan = planAt(seed, 4.5);
    const sprung = [sprungSince(seed, plan, young, prime), sprungSince(seed, plan, prime, old)];
    const lately = [freedAfter(prime, young), freedAfter(old, prime)].map(
      (freed, at) => new Set([...freed, ...sprung[at]]),
    );
    assert.deepEqual(
      circling(young, false).filter(
        (name) => !thrown(young, prime)(name) && !fallen(prime).has(name),
      ),
      since(young, prime).filter((name) => !lately[0].has(name)),
      `seed ${seed} when young`,
    );
    assert.deepEqual(
      circling(old, false).filter((name) => !lately[1].has(name)),
      since(old, prime),
      `seed ${seed} when old`,
    );
    const then = circling(prime, true);
    const last = circling(old, true);
    assert.ok(
      then.every(
        (name) =>
          names(young).includes(name) ||
          sprung[0].has(hostOf(prime, name) ?? "") ||
          SPRUNG.includes(`${seed} ${name}`) ||
          struckSince(young, prime, hostOf(prime, name)),
      ),
      `seed ${seed}: no moon is new but round a planet that grew or is new itself`,
    );
    assert.ok(
      last.every(
        (name) =>
          names(prime).includes(name) ||
          sprung[1].has(hostOf(old, name) ?? "") ||
          struckSince(prime, old, hostOf(old, name)),
      ),
      `seed ${seed}: no moon comes back but round a planet that grew or is new itself`,
    );
    drawn += names(young).filter((name) => !names(old).includes(name)).length;
    const lone = prime.bodies.filter((body) => starborn(body.physics)).length === 1;
    const boiled = new Map<string, boolean>();
    const boiledBy = ({ name, freed, physics }: (typeof prime.bodies)[number], gone: number) => {
      let [there, after] = [4.5, freed === null || physics.ice < 1 ? 4.5 : gone];
      while (!boiled.has(name) && after - there > BOILED_WITHIN) {
        const middle = (there + after) / 2;
        const { bodies } = laidAt(seed, middle, surveySystem);
        const left = bodies.find((body) => body.name === name)?.physics;
        if (left !== undefined && left.lost > left.mass) {
          boiled.set(name, true);
        }
        [there, after] = left === undefined ? [there, middle] : [middle, after];
      }
      return boiled.get(name) ?? false;
    };
    for (const age of [10.9, 11.3, 11.42, 11.56, 12.5]) {
      const late = at(age);
      const label = `seed ${seed} at ${age}`;
      const { swell } = lifeIn(SUN_MASS, metalsAt(seed), sunAt(seed, age * GIGAYEAR));
      const here = new Set(names(late));
      const begun = sprungSince(seed, plan, prime, late);
      for (const body of late.bodies) {
        const once = known.get(body.name);
        const moon = body.parent !== null && !starborn(late.bodies[body.parent].physics);
        const isKnown = once !== undefined || moon || begun.has(body.name);
        assert.ok(isKnown, `${label}, ${body.name} was there at first or became a body since`);
        if (once === undefined) {
          continue;
        }
        assert.equal(body.seed, once.seed, label);
        assert.equal(starborn(body.physics), starborn(once.physics), label);
        if (!starborn(body.physics) && !moon && !struckSince(prime, late, body.name)) {
          const { mass, iron } = body.physics;
          const lost = once.physics.mass - mass;
          const drawn = body.physics.orbit < 0.99 * once.physics.orbit;
          assert.ok(lost >= -(drawn ? 1e-4 : 1e-9) * mass, `${label}, ${body.name} grew`);
          assert.ok(lost <= once.physics.ice * once.physics.mass * (1 + 1e-4) + 1e-4 * mass, label);
          if (once.physics.iron === 0) {
            assert.equal(iron, 0, `${label}, ${body.name}: iron from none`);
          } else {
            const kept = (iron * mass) / (once.physics.iron * once.physics.mass);
            const trimmed = trimmedShareOf(iron, mass, once.physics.iron, once.physics.mass);
            assert.ok(Math.abs(kept - 1) <= trimmed, `${label}, ${body.name}: iron ${kept}`);
          }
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
          taken || !gone || sun.mass < SUN_MASS || nudged || boiledBy(once, age),
          `${label}, ${once.name} was let go`,
        );
        swallowed += taken ? 1 : 0;
        crowded += gone && !taken ? 1 : 0;
        kept += gone ? 0 : 1;
        const now = late.bodies.find((body) => body.name === once.name);
        if (now !== undefined && !struckSince(prime, late, once.name)) {
          const moved = (girthOf(now) * sun.mass) / (girthOf(once) * SUN_MASS);
          const room = girthRoomOf(once.physics.stretch, now.physics.stretch);
          const held = moved < 1 + room && (moved > 1 - 1e-3 || now.drawn !== null);
          const wider = held ? moved : moved / shoved(once.name, late);
          if (!(wider < 1 + room)) {
            outward.add(`${seed} ${once.name}`);
          }
          assert.ok(wider > 1 - 1e-3 || now.drawn !== null, `${label}, ${once.name} drawn in`);
        }
      }
    }
  }
  return { drawn, swallowed, crowded, kept, outward: [...outward] };
}

const LOOKED = [...Array.from({ length: 40 }, (_, at) => at + 11), 174];
export const FIRST = [31, 11, 35, 17, 40, 47, 36, 32, 43, 26, 37, 12, 14, 20, 46, 15, 21];
export const REST = LOOKED.filter((seed) => !FIRST.includes(seed));
const OUTWARD: string[] = [];

export async function heldAlike(seeds: number[]): Promise<void> {
  const parts = await spread<Looked>(new URL(import.meta.url), "lookedOf", seeds, 3);
  const sum = (key: Exclude<keyof Looked, "outward">) =>
    parts.reduce((total, part) => total + part[key], 0);
  const [drawn, swallowed] = [sum("drawn"), sum("swallowed")];
  const [crowded, kept] = [sum("crowded"), sum("kept")];
  const outward = parts.flatMap((part) => part.outward);
  assert.ok(swallowed > 100 && kept > 100, `${swallowed} swallowed, ${kept} kept`);
  assert.ok(drawn > 5, `${drawn} moons drawn down between the ages`);
  assert.ok(crowded < 0.2 * kept, `${crowded} crowded out by a lighter star or a drawn planet`);
  assert.ok(crowded > 0, "no body is crowded out by a lighter star or a drawn planet");
  assert.deepEqual(outward, OUTWARD, "moved out past the trim of their stretch");
}
