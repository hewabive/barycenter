import assert from "node:assert/strict";
import { test } from "node:test";
import { GIGAYEAR, SUN_MASS, sketchSystem, starborn, surveySystem, wrapped } from "../src/index.ts";
import { hillOf, YEAR } from "../src/physics.ts";

test("a giant gathers its moons in a disk of its own while it takes gas", () => {
  let cradles = 0;
  let mooned = 0;
  let tipped = 0;
  for (let seed = 1; seed <= 16; seed++) {
    const late = { settled: false, star: SUN_MASS, age: 4.5 * GIGAYEAR };
    const grown = surveySystem(seed, late);
    const settledPoses = sketchSystem(seed, late).bodies;
    for (const years of [2e6, 3.5e6, 5e6, 2e8]) {
      const plan = { settled: false, star: SUN_MASS, age: years * YEAR };
      const system = surveySystem(seed, plan);
      const drawn = sketchSystem(seed, plan);
      for (const body of system.bodies) {
        const sun = body.parent === null ? null : system.bodies[body.parent].physics;
        const pieces = body.physics.disks.filter((disk) => disk.lasts === 0);
        if (sun === null || starborn(body.physics) || pieces.length === 0) {
          continue;
        }
        const label = `seed ${seed} at ${years}, ${body.name}`;
        const { mass, radius, orbit, stretch } = body.physics;
        const whole = grown.bodies.find((each) => each.name === body.name)?.physics.mass ?? 0;
        assert.ok(starborn(sun) && years < 1e7 && mass < whole, `${label}: still growing`);
        const hold = hillOf(orbit * (1 - stretch), mass, sun.mass);
        const moons = system.bodies.filter((moon) => moon.parent === body.id);
        const lanes = drawn.bodies[body.id].disks.slice(-pieces.length);
        const pose = drawn.bodies[body.id];
        const later = settledPoses.find((each) => each.name === body.name);
        assert.ok(Math.abs(pose.tilt - pose.slant) < 1e-4, `${label}: upright on its orbit`);
        assert.ok(pose.slant < 1e-4 || Math.abs(pose.swing - pose.node) < 1e-4, label);
        const group = drawn.bodies.filter(
          (each) =>
            each.parent === pose.parent && starborn(each.physics) && each.orbit < pose.orbit,
        );
        const disk =
          group.length === 0
            ? 0
            : group.reduce((one, other) => (other.orbit > one.orbit ? other : one)).slant;
        assert.ok(
          body.parent !== 0 || Math.abs(pose.slant - disk) < 1e-4,
          `${label}: in the plane of the disk`,
        );
        tipped += later !== undefined && Math.abs(later.tilt - later.slant) > 0.02 ? 1 : 0;
        cradles += 1;
        mooned += moons.length > 0 ? 1 : 0;
        pieces.forEach((disk, at) => {
          assert.ok(disk.inner >= 1.999 * radius && disk.outer <= 0.401 * hold, label);
          assert.ok(disk.gas > 0 && disk.depth > 0 && disk.height > 0.02, label);
          assert.ok(at === 0 || disk.inner >= pieces[at - 1].outer, label);
          assert.ok(
            moons.every(({ physics }) => physics.orbit < disk.inner || physics.orbit > disk.outer),
            `${label}: a moon keeps its lane clear`,
          );
          assert.ok(lanes[at].inner > drawn.bodies[body.id].radius, label);
          assert.ok(lanes[at].outer >= lanes[at].inner, label);
          assert.ok(at === 0 || lanes[at].inner >= lanes[at - 1].outer, label);
        });
        for (const moon of drawn.bodies.filter((each) => each.parent === body.id)) {
          assert.ok(
            lanes.every((lane) => moon.orbit < lane.inner || moon.orbit > lane.outer),
            `${label}: ${moon.name} is drawn in its lane`,
          );
        }
      }
    }
  }
  assert.ok(cradles > 20 && mooned > 3, `${cradles} disks, ${mooned} with moons in them`);
  assert.ok(tipped > 0.5 * cradles, `${tipped} of them lean once their system has settled`);
});

test("a ring is the wreck of a moon: it comes late, thins and is gone", () => {
  const ages = [0.4, 0.8, 1.4, 2.2, 3.2, 4.5, 6.5, 9];
  let born = 0;
  let gone = 0;
  let thinned = 0;
  let torn = 0;
  let gathered = 0;
  let later = 0;
  const wrecks = new Set<string>();
  let giants = 0;
  let ringed = 0;
  let dense = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const looks = ages.map((age) =>
      surveySystem(seed, { settled: false, star: SUN_MASS, age: age * GIGAYEAR }),
    );
    const ringOf = (at: number, name: string) =>
      looks[at].bodies.find((body) => body.name === name)?.physics.disks[0];
    for (const body of looks[0].bodies) {
      if (body.parent === null || starborn(body.physics)) {
        continue;
      }
      for (let at = 1; at < ages.length; at++) {
        const label = `seed ${seed}, ${body.name} at ${ages[at]}`;
        const before = ringOf(at - 1, body.name);
        const now = ringOf(at, body.name);
        const passed = (ages[at] - ages[at - 1]) * GIGAYEAR;
        if (now !== undefined) {
          assert.ok(now.lasts >= 1e8 * YEAR && now.lasts <= 1e9 * YEAR, label);
          assert.ok(now.since >= 0 && now.since <= ages[at] * GIGAYEAR, label);
          assert.ok(now.wreck !== null, label);
          wrecks.add(now.wreck);
        }
        if (before === undefined && now !== undefined) {
          born += 1;
          const wide = looks[at - 1].bodies.find((each) => each.name === body.name);
          const covered = wide !== undefined && now.inner < 1.05 * wide.physics.radius;
          assert.ok(covered || now.since <= 1.001 * passed, `${label}: fed since the last look`);
          const host = looks[at].bodies.find((each) => each.name === body.name);
          const lost = looks[at - 1].bodies.filter(
            (moon) =>
              moon.parent !== null &&
              looks[at - 1].bodies[moon.parent].name === body.name &&
              !looks[at].bodies.some((each) => each.name === moon.name),
          );
          torn += host !== undefined && lost.length > 0 ? 1 : 0;
        } else if (before !== undefined && now === undefined) {
          gone += 1;
        } else if (
          before !== undefined &&
          now !== undefined &&
          Math.abs(now.since - before.since - passed) < 1e-3 * passed
        ) {
          thinned += 1;
          assert.ok(now.mass < before.mass, `${label}: ${before.mass} to ${now.mass}`);
        }
      }
    }
    const known = new Set(looks[0].bodies.map((body) => body.name));
    looks.forEach((look, at) => {
      for (const body of look.bodies) {
        const label = `seed ${seed}, ${body.name} at ${ages[at]}`;
        gathered += known.has(body.name) ? 0 : 1;
        assert.ok(known.has(body.name) || body.gathered !== null, `${label}: new from a ring`);
        known.add(body.name);
        if (body.gathered !== null) {
          const host = body.parent === null ? null : look.bodies[body.parent];
          assert.ok(host !== null && host.parent !== null && !starborn(host.physics), label);
          assert.ok(body.gathered.turn >= 1 && body.gathered.since >= 0, label);
          assert.ok(body.gathered.since <= ages[at] * GIGAYEAR, label);
          later += body.gathered.turn > 1 ? 1 : 0;
        }
      }
    });
    for (const body of looks[5].bodies) {
      const host = body.parent === null ? null : looks[5].bodies[body.parent];
      if (host === null || !starborn(host.physics) || !wrapped(body.physics)) {
        continue;
      }
      const [ring] = body.physics.disks;
      giants += starborn(body.physics) ? 0 : 1;
      ringed += ring === undefined ? 0 : 1;
      dense += ring !== undefined && ring.depth >= 0.2 ? 1 : 0;
    }
  }
  assert.ok(born > 20 && gone > 20 && thinned > 40, `${born} born, ${gone} gone, ${thinned}`);
  assert.ok(torn > 0, `${torn} rings came as a moon was lost`);
  assert.ok(gathered > 0, `${gathered} moons were gathered from a ring`);
  assert.ok(later > 0, `${later} looks at a moon that followed another`);
  assert.deepEqual([...wrecks].sort(), ["break", "gas", "return", "tide"]);
  assert.ok(ringed > 0.3 * giants && ringed < 0.65 * giants, `${ringed} of ${giants} ringed`);
  assert.ok(dense > 0.1 * giants && dense < 0.35 * giants, `${dense} of ${giants} dense`);
});

test("a moon keeps no moon of its own for long, and one that still has it holds it", () => {
  const found = [3e6, 3e7, null].map((years) => {
    let count = 0;
    for (let seed = 1; seed <= 100; seed++) {
      const age = years === null ? null : years * YEAR;
      const { bodies } = sketchSystem(seed, { settled: false, star: null, age });
      for (const body of bodies) {
        const moon = body.parent === null ? null : bodies[body.parent];
        const planet = moon === null || moon.parent === null ? null : bodies[moon.parent];
        if (moon === null || planet === null || planet.parent === null) {
          continue;
        }
        if (starborn(planet.physics)) {
          continue;
        }
        count += 1;
        const hold = hillOf(moon.physics.orbit, moon.physics.mass, planet.physics.mass);
        assert.ok(body.physics.orbit < 0.34 * hold, `seed ${seed}, ${body.name}`);
        assert.ok(body.physics.orbit >= 1.4 * moon.physics.radius, `seed ${seed}, ${body.name}`);
        assert.ok(hold > 9 * moon.physics.radius, `seed ${seed}, ${body.name}`);
      }
    }
    return count;
  });
  assert.ok(found[2] < 3 && found[2] <= found[1], `found ${found}`);
});
