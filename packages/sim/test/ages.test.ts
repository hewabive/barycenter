import assert from "node:assert/strict";
import { test } from "node:test";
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
import { frostOf, lifeOf, mainOf, SUN_RADIUS, starDawn, starSpan, YEAR } from "../src/physics.ts";
import { kindled } from "../src/system.ts";
import type { Kept } from "./ages.ts";
import { spread } from "./spread.ts";
import { SEEDS } from "./systems.ts";

test("a system can be given the age of its star", () => {
  const plan = { settled: false, star: SUN_MASS, age: 11.39 * GIGAYEAR };
  let icy = 0;
  let dried = 0;
  let lone = 0;
  for (const seed of SEEDS) {
    const system = surveySystem(seed, plan);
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
        assert.ok(ice > 0.25 || (ice < 1e-3 && heat > 200), `seed ${seed}, ${body.name}`);
        const frozen = classOf(body.physics).startsWith("ice ");
        assert.ok(wrapped(body.physics) || frozen === (ice > 0.25 && heat < 273));
      }
    }
    const home = surveySystem(seed, { ...plan, settled: true }).bodies[0].physics;
    assert.equal(home.mass, SUN_MASS);
    assert.equal(classOf(home), "yellow star");
  }
  assert.ok(icy > 3 && dried > 1, `${icy} bodies kept the ice they formed of, ${dried} lost it`);
  assert.ok(lone >= 8, `${lone} of ${SEEDS.length} stars were left alone by their companions`);
});

test("a system is the same at every age, less what its star and its tides took", async () => {
  const seeds = Array.from({ length: 40 }, (_, at) => 153 + at);
  const parts = await spread<Kept>(new URL("./ages.ts", import.meta.url), "keptOf", seeds, 1);
  const sum = (key: keyof Kept) => parts.reduce((total, part) => total + part[key], 0);
  const drawn = sum("drawn");
  const swallowed = sum("swallowed");
  const crowded = sum("crowded");
  const kept = sum("kept");
  assert.ok(swallowed > 100 && kept > 100, `${swallowed} swallowed, ${kept} kept`);
  assert.ok(drawn > 5, `${drawn} moons drawn down between the ages`);
  assert.ok(
    crowded > 0 && crowded < 0.2 * kept,
    `${crowded} crowded out by a lighter star or a drawn planet`,
  );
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

test("a system grows out of the disk of its young star", () => {
  const at = (seed: number, years: number) =>
    surveySystem(seed, { settled: false, star: SUN_MASS, age: years * YEAR });
  const ages = [1e5, 5e5, 2e6, 5e6, 1e7, 3e7, 6e7, 1e8, 1.5e8];
  let early = 0;
  let late = 0;
  let sheets = 0;
  let heavy = 0;
  let molten = 0;
  for (let seed = 1; seed <= 24; seed++) {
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
        assert.ok(
          body.physics.mass <= full.physics.mass + full.physics.lost,
          `${label}, ${body.name}`,
        );
        assert.equal(body.seed, (end ?? body).seed, label);
        if (body.parent !== null && !starborn(body.physics)) {
          const host = system.bodies[body.parent].physics;
          const near = body.physics.orbit * (1 - body.physics.stretch);
          assert.ok(near > 1.4 * (host.radius + body.physics.radius), `${label}, ${body.name}`);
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
        assert.ok(left > 1e-4 * SUN_MASS && left < 0.0075 * stars, `${label}: ${left} of gas`);
        heavy += left > 0.0025 * SUN_MASS ? 1 : 0;
        assert.ok(
          disks.some((disk) => disk.gas > 0 && disk.depth > 0.1),
          label,
        );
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
  assert.ok(heavy > 8, `${heavy} disks of 24 as heavy as a quarter of a hundredth of a Sun`);
});

test("the air of a cold heavy giant is a thin skin and of a hot light one a deep one", () => {
  const jupiter = scaleHeight({ mass: JUPITER_MASS, radius: 6.9911e7, heat: 125 });
  assert.ok(jupiter > 15e3 && jupiter < 20e3, `Jupiter thins by e every ${jupiter} m`);
  const puffed = { mass: 0.3 * JUPITER_MASS, radius: 8.4e7, heat: 1500 };
  const share = scaleHeight(puffed) / puffed.radius;
  assert.ok(share > 0.01 && share < 0.02, `a hot light giant at ${share} of its radius`);
  assert.ok(scaleHeight({ ...puffed, heat: 750 }) < scaleHeight(puffed));
});
