import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf, metalsOf } from "../src/cloud.ts";
import {
  ASTRONOMICAL_UNIT,
  classOf,
  GIGAYEAR,
  JUPITER_MASS,
  type Physics,
  SUN_GLOW,
  SUN_MASS,
  scaleHeight,
  starborn,
  surveySystem,
  wrapped,
} from "../src/index.ts";
import { kindled } from "../src/kindling.ts";
import { ageIn, lifeIn } from "../src/metals.ts";
import { frostOf, lifeOf, mainOf, SUN_RADIUS, starDawn, starSpan, YEAR } from "../src/physics.ts";
import { TRIM_DIGITS } from "../src/trims.ts";
import type { Body } from "../src/types.ts";
import { closestOf, SEEDS, surveyed } from "./systems.ts";

const girthOf = ({ physics }: Body) => physics.orbit * (1 - physics.stretch ** 2);
const trimmedOf = (value: number) =>
  value === 0 ? 0 : 0.5 * 10 ** (Math.floor(Math.log10(Math.abs(value))) + 1 - TRIM_DIGITS);
const trimmedShareOf = (...values: number[]) =>
  values.reduce((sum, value) => sum + trimmedOf(value) / Math.abs(value), 0);
const metalsAt = (seed: number) => metalsOf(cloudOf(seed));
const sunAt = (seed: number, age: number) => ageIn(SUN_MASS, metalsAt(seed), age);

const AGED_SEEDS = [...SEEDS, 21, 59];
const KEPT_WET = ["9 Artur"];

test("a system can be given the age of its star", () => {
  let icy = 0;
  let dried = 0;
  let lone = 0;
  for (const seed of AGED_SEEDS) {
    const system = surveyed(seed, { star: SUN_MASS, age: sunAt(seed, 11.39 * GIGAYEAR) });
    const centre = system.bodies[0].physics;
    const calm = system.bodies.every((body) => body.passages.length === 0);
    lone += calm ? 1 : 0;
    assert.ok(!calm || classOf(centre) === "red giant", `seed ${seed}: ${classOf(centre)}`);
    assert.ok(system.bodies.every((body) => body.physics.age === centre.age));
    for (const body of system.bodies.filter((other) => other.parent === 0)) {
      const near = body.physics.orbit * (1 - body.physics.stretch);
      assert.ok(near > centre.radius, `seed ${seed}, ${body.name}`);
      const born = body.physics.orbit > 3.5 * ASTRONOMICAL_UNIT && body.physics.gas < 0.5;
      if (born && !starborn(body.physics) && body.physics.orbit < frostOf(centre.glow)) {
        const { ice, heat } = body.physics;
        icy += ice > 0.25 ? 1 : 0;
        dried += ice < 1e-3 ? 1 : 0;
        if (!KEPT_WET.includes(`${seed} ${body.name}`)) {
          assert.ok(ice > 0.25 || (ice < 1e-3 && heat > 200), `seed ${seed}, ${body.name}`);
        }
        const frozen = classOf(body.physics).startsWith("ice ");
        assert.ok(wrapped(body.physics) || frozen === (ice > 0.25 && heat < 273));
      }
    }
  }
  assert.ok(icy > 3 && dried > 1, `${icy} bodies kept the ice they formed of, ${dried} lost it`);
  assert.ok(lone >= 8, `${lone} of ${AGED_SEEDS.length} stars were left alone by their companions`);
});

test("a body born beyond 3.5 AU with less than a quarter of water dries out under heat", {
  todo: "Artur of seed 9 round the Sun, 0.358 Earths at 8.15 AU, holds 0.053 of water at 409 K under its red giant at 11.39 billion years: issue #210, layout.md, Known wrong",
}, () => {
  const system = surveyed(9, { star: SUN_MASS, age: sunAt(9, 11.39 * GIGAYEAR) });
  assert.equal(classOf(system.bodies[0].physics), "red giant");
  const artur = system.bodies.find((body) => body.name === "Artur");
  assert.ok(artur !== undefined);
  const { ice, heat } = artur.physics;
  assert.ok(ice > 0.25 || (ice < 1e-3 && heat > 200), `${ice} ${heat}`);
});

const OUTWARD: string[] = [];
const SPRUNG: string[] = [];

test("a system is the same at every age, less what its star and its tides took", () => {
  const outward = new Set<string>();
  const at = (seed: number, age: number) =>
    surveySystem(seed, { star: SUN_MASS, age: sunAt(seed, age * GIGAYEAR) });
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
  for (let seed = 11; seed <= 50; seed++) {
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
      circling(young, false).filter(
        (name) => !thrown(young, prime)(name) && !fallen(prime).has(name),
      ),
      since(young, prime),
      `seed ${seed} when young`,
    );
    assert.deepEqual(circling(old, false), since(old, prime), `seed ${seed} when old`);
    const then = circling(prime, true);
    const last = circling(old, true);
    assert.ok(
      then.every((name) => names(young).includes(name) || SPRUNG.includes(`${seed} ${name}`)),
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
      const { swell } = lifeIn(SUN_MASS, metalsAt(seed), sunAt(seed, age * GIGAYEAR));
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
          const drawn = body.physics.orbit < 0.99 * once.physics.orbit;
          assert.ok(lost >= -(drawn ? 1e-4 : 1e-9) * mass, `${label}, ${body.name} grew`);
          assert.ok(lost <= once.physics.ice * once.physics.mass * (1 + 1e-4) + 1e-4 * mass, label);
          const kept = (iron * mass) / (once.physics.iron * once.physics.mass);
          const trimmed = trimmedShareOf(iron, mass, once.physics.iron, once.physics.mass);
          assert.ok(Math.abs(kept - 1) <= trimmed, `${label}, ${body.name}: iron ${kept}`);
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
          const wider = (girthOf(now) * sun.mass) / (girthOf(once) * SUN_MASS);
          if (!(wider < 1 + 1e-4)) {
            outward.add(`${seed} ${once.name}`);
          }
          assert.ok(wider > 1 - 1e-3 || now.drawn !== null, `${label}, ${once.name} drawn in`);
        }
      }
    }
  }
  assert.ok(swallowed > 100 && kept > 100, `${swallowed} swallowed, ${kept} kept`);
  assert.ok(drawn > 5, `${drawn} moons drawn down between the ages`);
  assert.ok(
    crowded > 0 && crowded < 0.2 * kept,
    `${crowded} crowded out by a lighter star or a drawn planet`,
  );
  assert.deepEqual([...outward], OUTWARD, "moved out by more than 1e-4 of the orbit");
});

test("the tide of a star gives a planet on a very oval orbit no angular momentum", {
  todo: "Taraon of seed 112 round the Sun, 3.02 Earths at 11.6 AU with a stretch of 0.9576, reads a(1-e²)M 1.16e-4 above its value at 4.5 billion years at 11.3, and Morais of seed 186, at 5.50 AU and 0.9900, 4.8e-4 at 10.9; the stretch kept to five digits spans 2.3e-4 and 9.9e-4 of it over the two reads, so the bound cannot tell a move from the trim: issue #215, star-tides.md, Known wrong",
}, () => {
  const at = (age: number) =>
    surveySystem(112, { star: SUN_MASS, age: sunAt(112, age * GIGAYEAR) }).bodies;
  const once = at(4.5).find((body) => body.name === "Taraon");
  const late = at(11.3);
  const now = late.find((body) => body.name === "Taraon");
  assert.ok(once !== undefined && now !== undefined);
  const wider = (girthOf(now) * late[0].physics.mass) / (girthOf(once) * SUN_MASS);
  assert.ok(wider < 1 + 1e-4, `moved out ${wider}`);
});

test("a young star is wide and cool and settles on the main sequence", () => {
  const still = { next: () => 0.5 };
  const at = (suns: number, years: number) => kindled(suns * SUN_MASS, years * YEAR, still);
  const sun = at(1, 1e6);
  assert.equal(classOf(sun), "T Tauri star");
  assert.ok(Math.abs(sun.radius / SUN_RADIUS - 2.4) < 0.1 && Math.abs(sun.heat - 4300) < 50);
  assert.ok(sun.glow > 1.5 * SUN_GLOW && sun.glow < 2.1 * SUN_GLOW);
  const dim = at(1, 1e7);
  assert.equal(classOf(dim), "T Tauri star");
  assert.ok(Math.abs(dim.radius / SUN_RADIUS - 1.19) < 0.05);
  assert.ok(dim.glow > 0.4 * SUN_GLOW && dim.glow < 0.5 * SUN_GLOW);
  assert.equal(classOf(at(1, 2e7)), "orange star");
  assert.ok(sun.day < at(1, 1e8).day && at(1, 1e8).day < at(1, 4.5e9).day);
  assert.equal(classOf(at(3, 5e5)), "Herbig star");
  const middle = at(1.9, 2e5);
  assert.equal(classOf(middle), "intermediate-mass T Tauri star");
  const fed = { ...at(1.9, 3e6), disks: [{ gas: 1 } as never] };
  assert.equal(classOf(fed), "Herbig star");
  assert.ok(!/Tauri|Herbig/.test(classOf({ ...fed, disks: [] })));
  assert.equal(classOf(at(0.1, 1e8)), "T Tauri star");
  assert.equal(classOf(at(0.1, 5e8)), "red dwarf");
  assert.ok(Math.abs(at(0.1, 1e6).radius / SUN_RADIUS - 1) < 0.1);
  for (const suns of [0.08, 0.1, 0.3, 0.6, 1, 1.5, 2.5, 5, 9, 20, 60]) {
    const mass = suns * SUN_MASS;
    const dawn = starDawn(mass);
    assert.ok(dawn < 0.5 * starSpan(mass), `${suns} suns settle in ${dawn / YEAR} years`);
    const settled = lifeOf(mass, dawn);
    assert.equal(settled.radius, mainOf(mass, dawn).radius);
    assert.equal(settled.glow, mainOf(mass, dawn).glow);
    let before = lifeOf(mass, Math.min(1e4 * YEAR, dawn / 2));
    const youngest = Math.min(1e5 * YEAR, dawn);
    assert.equal(before.radius, lifeOf(mass, youngest).radius);
    for (let step = 1; step <= 60 && dawn > youngest; step++) {
      const now = lifeOf(mass, 1e5 * YEAR * (dawn / (1e5 * YEAR)) ** (step / 60));
      const label = `${suns} suns at step ${step}`;
      assert.ok(now.radius <= before.radius * (1 + 1e-12), label);
      assert.ok(now.radius >= settled.radius && now.mass === mass && now.spent === 0, label);
      assert.ok(now.glow > (suns < 3 ? 0.25 : 1 - 1e-12) * settled.glow, label);
      assert.ok(now.swell === settled.radius && now.peak === settled.glow, label);
      before = now;
    }
  }
  assert.ok(Math.abs(starDawn(SUN_MASS) / (4e7 * YEAR) - 1) < 1e-9);
  assert.ok(starDawn(0.1 * SUN_MASS) > 0.9 * GIGAYEAR && starDawn(0.1 * SUN_MASS) < 1.1 * GIGAYEAR);
});

const GROWING = [
  1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 21, 22, 23, 24, 25, 26, 27, 31,
];
const BARED_BY_COMPANION = [17];
const SWALLOWED_BY_SWELLING = ["seed 6 at 10000000 years, Keras"];

test("a system grows out of the disk of its young star", () => {
  const at = (seed: number, years: number) =>
    surveySystem(seed, { star: SUN_MASS, age: years * YEAR });
  const ages = [1e5, 5e5, 2e6, 5e6, 1e7, 3e7, 6e7, 1e8, 1.5e8];
  let early = 0;
  let late = 0;
  let sheets = 0;
  let heavy = 0;
  let molten = 0;
  for (const seed of GROWING) {
    const grown = at(seed, 4.5e9);
    const whole = new Map(grown.bodies.map((body) => [body.name, body]));
    let before = new Map<string, Physics>();
    let tided = new Set<string>();
    let gas = Number.POSITIVE_INFINITY;
    for (const years of ages) {
      const system = at(seed, years);
      const label = `seed ${seed} at ${years} years`;
      const masses = new Map(system.bodies.map((body) => [body.name, body.physics]));
      for (const [name, then] of before) {
        const now = tided.has(name) ? then : masses.get(name);
        const dry = (physics: Physics) => physics.mass * (1 - physics.ice);
        const kept = now !== undefined && (now.mass >= then.mass || dry(now) >= dry(then) * 0.9999);
        assert.ok(kept, `${label}, ${name} has not shrunk but by its water, nor gone`);
      }
      tided = new Set(
        system.bodies
          .filter(({ parent }) => parent !== null && !starborn(system.bodies[parent].physics))
          .map((body) => body.name),
      );
      for (const body of system.bodies) {
        const end = whole.get(body.name);
        assert.ok(
          end !== undefined || tided.has(body.name),
          `${label}, ${body.name} is of the grown system`,
        );
        const full = tided.has(body.name) ? body : (end ?? body);
        const { mass, lost } = full.physics;
        const slack = trimmedOf(body.physics.mass) + trimmedOf(mass) + trimmedOf(lost);
        assert.ok(body.physics.mass <= mass + lost + slack, `${label}, ${body.name}`);
        assert.equal(body.seed, (end ?? body).seed, label);
        if (body.parent !== null && !starborn(body.physics)) {
          const host = system.bodies[body.parent].physics;
          const near = body.physics.orbit * (1 - body.physics.stretch);
          assert.ok(
            near > closestOf(host, body.physics) ||
              SWALLOWED_BY_SWELLING.includes(`${label}, ${body.name}`),
            `${label}, ${body.name}`,
          );
          molten += body.physics.mass < full.physics.mass && body.physics.heat > 1000 ? 1 : 0;
        }
      }
      const disks = system.bodies.flatMap((body) => body.physics.disks);
      const left = disks.reduce((sum, disk) => sum + disk.gas, 0);
      assert.ok(left <= gas, `${label}: the gas does not come back`);
      assert.equal(left, years >= 6e7 ? 0 : left, label);
      const paired = system.bodies.some(
        (body) =>
          body.parent !== null &&
          starborn(body.physics) &&
          body.physics.orbit < 40 * ASTRONOMICAL_UNIT,
      );
      if (years === 5e5 && !paired) {
        assert.equal(classOf(system.bodies[0].physics), "T Tauri star", label);
        const stars = system.bodies
          .filter((body) => starborn(body.physics))
          .reduce((sum, body) => sum + body.physics.mass, 0);
        if (!BARED_BY_COMPANION.includes(seed)) {
          assert.ok(left > 1e-4 * SUN_MASS && left < 0.0075 * stars, `${label}: ${left} of gas`);
          assert.ok(
            disks.some((disk) => disk.gas > 0 && disk.depth > 0.1),
            label,
          );
        }
        heavy += left > 0.0025 * SUN_MASS ? 1 : 0;
        sheets += disks.filter((disk) => disk.gas > 0).length;
        early += system.bodies.length;
      }
      if (years >= 1e8) {
        assert.deepEqual(
          [...masses.keys()].filter((name) => !tided.has(name)),
          grown.bodies
            .filter(({ parent }) => parent === null || starborn(grown.bodies[parent].physics))
            .map((body) => body.name),
          label,
        );
        const dust = (body: (typeof system.bodies)[number]) =>
          body.physics.disks.map(({ depth, grain, ...kept }) => ({
            ...kept,
            dust: body.parent === null || starborn(body.physics) ? 0 : depth * grain,
          }));
        for (const body of system.bodies) {
          const end = whole.get(body.name);
          if (end === undefined) {
            continue;
          }
          if (tided.has(body.name)) {
            continue;
          }
          const laid = (physics: Physics) => physics.mass + physics.lost;
          const grownTo = laid(body.physics) / laid(end.physics);
          assert.ok(Math.abs(grownTo - 1) < 1e-4, `${label}, ${body.name}`);
          if (body.parent !== null && !starborn(body.physics)) {
            continue;
          }
          assert.deepEqual(dust(body), dust(end), `${label}, ${body.name}`);
          body.physics.disks.forEach((disk, at) => {
            const worn = starborn(body.physics);
            const late = end.physics.disks[at];
            assert.ok(worn ? late.depth < disk.depth : late.depth === disk.depth, label);
            assert.ok(worn ? late.grain > disk.grain : late.grain === disk.grain, label);
          });
        }
      }
      before = masses;
      gas = left;
    }
    late += grown.bodies.length;
  }
  assert.ok(early < 0.4 * late, `${early} bodies at half a million years of ${late} in the end`);
  assert.ok(
    sheets > 24 && molten > 10,
    `${sheets} sheets of gas and dust, ${molten} molten bodies`,
  );
  assert.ok(
    heavy > 8,
    `${heavy} disks of ${GROWING.length} as heavy as a quarter of a hundredth of a Sun`,
  );
});

test("Elrar of seed 6 leaves room for its moon Keras as it loses its disk", {
  todo: "Elrar, 5.67 Earths, widens from 3.48·10^7 m at 5 million years to 6.69·10^7 at 10, over its moon Keras at 6.13·10^7: issue #400, gas-bodies.md, Known wrong",
}, () => {
  const system = surveySystem(6, { star: SUN_MASS, age: 1e7 * YEAR });
  const keras = system.bodies.find((body) => body.name === "Keras");
  assert.ok(keras !== undefined && keras.parent !== null);
  const host = system.bodies[keras.parent].physics;
  const near = keras.physics.orbit * (1 - keras.physics.stretch);
  assert.ok(near > closestOf(host, keras.physics), `${near} ${host.radius}`);
});
test("the air of a cold heavy giant is a thin skin and of a hot light one a deep one", () => {
  const jupiter = scaleHeight({ mass: JUPITER_MASS, radius: 6.9911e7, heat: 125 });
  assert.ok(jupiter > 15e3 && jupiter < 20e3, `Jupiter thins by e every ${jupiter} m`);
  const puffed = { mass: 0.3 * JUPITER_MASS, radius: 8.4e7, heat: 1500 };
  const share = scaleHeight(puffed) / puffed.radius;
  assert.ok(share > 0.01 && share < 0.02, `a hot light giant at ${share} of its radius`);
  assert.ok(scaleHeight({ ...puffed, heat: 750 }) < scaleHeight(puffed));
});
