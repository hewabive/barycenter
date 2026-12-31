import assert from "node:assert/strict";
import { GIANT_MASSES } from "../src/architecture.ts";
import { GROWN_MOST } from "../src/disks.ts";
import {
  type Body,
  GIGAYEAR,
  type Plan,
  SUN_MASS,
  sketchSystem,
  starborn,
  surveySystem,
  wrapped,
} from "../src/index.ts";
import { MOON_REST } from "../src/moons.ts";
import { EARTH_MASS, GRAVITY, hillOf, JUPITER_MASS, YEAR } from "../src/physics.ts";
import { gatheringsOf, ridersOf } from "../src/system.ts";
import { yieldOf } from "../src/tides.ts";
import type { Disk } from "../src/types.ts";
import { spread } from "./spread.ts";
import { grownSince, sketched, sprungSince, surveyed } from "./systems.ts";
import { FALLS_LATE, FEEDING_GIANTS, planOf } from "./worlds.ts";

export interface Wrecks {
  born: number;
  gone: number;
  thinned: number;
  torn: number;
  gathered: number;
  giants: number;
  ringed: number;
  dense: number;
}

const madeAt = (age: number): Plan => ({ star: SUN_MASS, age });

export function wrecksOf(seeds: number[], planAt = madeAt): Wrecks {
  const ages = [0.4, 0.8, 1.4, 2.2, 3.2, 4.5, 6.5, 9];
  let born = 0;
  let gone = 0;
  let thinned = 0;
  let torn = 0;
  let gathered = 0;
  let giants = 0;
  let ringed = 0;
  let dense = 0;
  for (const seed of seeds) {
    const looks = ages.map((age) => surveyed(seed, planAt(age * GIGAYEAR)));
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
        const wide = looks[at - 1].bodies.find((each) => each.name === body.name);
        const host = looks[at].bodies.find((each) => each.name === body.name);
        const merged = wide !== undefined && grownSince(wide.physics, host?.physics);
        if (now !== undefined) {
          assert.ok(now.lasts >= 1e8 * YEAR && now.lasts <= 1e9 * YEAR, label);
          assert.ok(now.since >= 0 && now.since <= ages[at] * GIGAYEAR, label);
          assert.ok(now.wreck !== null, label);
        }
        if (before === undefined && now !== undefined) {
          born += 1;
          const covered = wide !== undefined && now.inner < 1.05 * wide.physics.radius;
          const isFresh = covered || now.since <= 1.001 * passed;
          const said = `${label}: fed since the last look, or its planet merged since: issue #709`;
          assert.ok(isFresh || merged, said);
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
          const said = `${label}: ${before.mass} to ${now.mass}, or its planet merged since: issue #709`;
          assert.ok(now.mass < before.mass || merged, said);
        }
      }
    }
    const known = new Set(looks[0].bodies.map((body) => body.name));
    looks.forEach((look, at) => {
      const plan = planAt(ages[at] * GIGAYEAR);
      const seeds = at > 0 ? sprungSince(seed, plan, looks[at - 1], look) : new Set<string>();
      for (const body of look.bodies) {
        const label = `seed ${seed}, ${body.name} at ${ages[at]}`;
        const host = body.parent === null ? body.name : look.bodies[body.parent].name;
        const begun = seeds.has(body.name) || seeds.has(host);
        const waited = begun || (at > 0 && hostGrown(looks[at - 1], look, body));
        gathered += known.has(body.name) || waited ? 0 : 1;
        assert.ok(
          known.has(body.name) || body.gathered !== null || waited || chasingAtRim(look, body),
          `${label}: new from a ring, from a seed that became a body, of a planet that grew, or of a pair at a rim`,
        );
        known.add(body.name);
        if (body.gathered !== null) {
          const planet = body.parent === null ? null : look.bodies[body.parent];
          assert.ok(planet !== null && planet.parent !== null && !starborn(planet.physics), label);
          assert.ok(body.gathered.turn >= 1 && body.gathered.since >= 0, label);
          assert.ok(body.gathered.since <= ages[at] * GIGAYEAR, label);
        }
      }
    });
    const counted = ringedIn(looks[5]);
    giants += counted.giants;
    ringed += counted.ringed;
    dense += counted.dense;
  }
  return { born, gone, thinned, torn, gathered, giants, ringed, dense };
}

type Look = ReturnType<typeof surveySystem>;

function hostGrown(before: Look, look: Look, body: Body): boolean {
  const own = body.parent === null ? undefined : look.bodies[body.parent].name;
  const from = body.freed?.from ?? own;
  const [then, host] = [before, look].map(({ bodies }) => bodies.find(({ name }) => name === from));
  if (then === undefined) {
    return host !== undefined && hostGrown(before, look, host);
  }
  return grownSince(then.physics, host?.physics);
}

function chasingAtRim(look: Look, body: Body): boolean {
  const host = body.parent === null ? null : look.bodies[body.parent];
  const pair = [body, ...look.bodies.filter(({ shared }) => shared?.with === body.id)];
  return (
    host !== null &&
    host.physics.disks.length > 0 &&
    pair.some(({ shared }) => shared !== null && shared.sway > Math.PI / 2)
  );
}

export interface Ringed {
  giants: number;
  ringed: number;
  dense: number;
}

function ringedIn(look: ReturnType<typeof surveySystem>): Ringed {
  const counted = { giants: 0, ringed: 0, dense: 0 };
  for (const body of look.bodies) {
    const host = body.parent === null ? null : look.bodies[body.parent];
    if (
      host === null ||
      !starborn(host.physics) ||
      starborn(body.physics) ||
      !wrapped(body.physics) ||
      body.physics.mass < GIANT_MASSES[0] * EARTH_MASS
    ) {
      continue;
    }
    const [ring] = body.physics.disks;
    counted.giants += 1;
    counted.ringed += ring === undefined ? 0 : 1;
    counted.dense += ring !== undefined && ring.depth >= 0.2 ? 1 : 0;
  }
  return counted;
}

export function ringedOf(seeds: number[]): Ringed {
  return seeds
    .map((seed) => ringedIn(surveySystem(seed, { star: SUN_MASS, age: 4.5 * GIGAYEAR })))
    .reduce((sum, part) => ({
      giants: sum.giants + part.giants,
      ringed: sum.ringed + part.ringed,
      dense: sum.dense + part.dense,
    }));
}

export interface Cradles {
  cradles: number;
  tipped: number;
  heavy: number;
}

const SATURN_LEAST = 0.3 * JUPITER_MASS;
const GAS_STANDS = 0.1;
const LOWER_BY_MASS = 3 / 8;
const STANDS_WITHIN = 4;
const DUST_FLOATS = 1000;

const standingOf = (disk: Disk, mass: number): number =>
  (disk.height * (mass / JUPITER_MASS) ** LOWER_BY_MASS) / GAS_STANDS;

const gatheredOf = ({ mass, lost }: Pick<Body["physics"], "mass" | "lost">) => mass + lost;

export function cradlesOf(seeds: number[], planAt = madeAt): Cradles {
  let cradles = 0;
  let tipped = 0;
  let heavy = 0;
  for (const seed of seeds) {
    const old = 4.5 * GIGAYEAR;
    const late = planAt(old);
    const grown = [old, 2e8 * YEAR, 1e7 * YEAR].map((age) => surveyed(seed, planAt(age)));
    const settledPoses = sketched(seed, late).bodies;
    const recorded = gatheringsOf(seed, late).flatMap(({ record }) => record?.bodies ?? []);
    for (const years of [2e6, 3.5e6, 5e6, 2e8]) {
      const plan = planAt(years * YEAR);
      const system = surveyed(seed, plan);
      const drawn = sketched(seed, plan);
      for (const body of system.bodies) {
        const sun = body.parent === null ? null : system.bodies[body.parent].physics;
        const pieces = body.physics.disks.filter((disk) => disk.lasts === 0);
        if (sun === null || starborn(body.physics) || pieces.length === 0) {
          continue;
        }
        const label = `seed ${seed} at ${years}, ${body.name}`;
        const { mass, gas, radius, orbit, stretch } = body.physics;
        const listed = grown
          .flatMap(({ bodies }) => bodies)
          .find(({ name }) => name === body.name)?.physics;
        const last = recorded
          .find(({ fate }) => fate.kind === "listed" && fate.name === body.name)
          ?.points.at(-1);
        const whole = listed ?? (last && { mass: last.solids + last.gas, lost: 0, gas: 0 });
        const gathered = gatheredOf(body.physics);
        const isGrowing =
          whole !== undefined &&
          (gathered < gatheredOf(whole) || (gathered === gatheredOf(whole) && gas < whole.gas));
        assert.ok(starborn(sun) && years < 1e7 && isGrowing, `${label}: still growing`);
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
        pieces.forEach((disk, at) => {
          assert.ok(disk.inner >= 1.999 * radius && disk.outer <= 0.401 * hold, label);
          assert.ok(disk.gas > 0 && disk.depth > 0 && disk.height > 0, label);
          const over = disk.gas / (Math.PI * (disk.outer ** 2 - disk.inner ** 2));
          if (mass >= SATURN_LEAST && over > DUST_FLOATS) {
            heavy += 1;
            const stands = standingOf(disk, mass);
            assert.ok(
              stands > 1 / STANDS_WITHIN && stands < STANDS_WITHIN,
              `${label}: ${stands} of the height of a disk of Jupiter`,
            );
          }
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
  return { cradles, tipped, heavy };
}

export const CRADLES = Array.from({ length: 48 }, (_, at) => at + 45);

export async function heldCradles(seeds: number[]): Promise<void> {
  const made = await spread<Cradles>(new URL(import.meta.url), "cradlesOf", seeds, 2);
  const parts = [...made, cradlesOf([1, 2], (age) => planOf(FEEDING_GIANTS, age))];
  const sum = (key: keyof Cradles) => parts.reduce((total, part) => total + part[key], 0);
  const cradles = sum("cradles");
  const tipped = sum("tipped");
  const heavy = sum("heavy");
  assert.ok(heavy > 10, `${heavy} disks of planets of Saturn's mass`);
  assert.ok(cradles > 20, `${cradles} disks`);
  assert.ok(tipped > 0.5 * cradles, `${tipped} of them lean once their system has settled`);
}

function lastsOf(moon: number, host: Body["physics"], from: number): number {
  const { mass, radius, ice, tide = null } = host;
  const drawn = Math.sqrt(GRAVITY * (mass + moon)) * radius ** 5;
  return from ** 6.5 / (19.5 * yieldOf({ mass, radius, ice, tide }) * (moon / mass) * drawn);
}

export function nestedIn(bodies: Body[], world: string): number {
  const births = new Map(ridersOf({ bodies }).map(({ name, born }) => [name, born]));
  let count = 0;
  for (const body of bodies) {
    const moon = body.parent === null ? null : bodies[body.parent];
    const planet = moon === null || moon.parent === null ? null : bodies[moon.parent];
    if (moon === null || planet === null || planet.parent === null || starborn(planet.physics)) {
      continue;
    }
    count += 1;
    const label = `${world}, ${body.name}`;
    const hold = hillOf(moon.physics.orbit, moon.physics.mass, planet.physics.mass);
    assert.ok(body.physics.orbit < 0.34 * hold, label);
    assert.ok(body.physics.orbit >= 1.4 * moon.physics.radius, label);
    assert.ok(hold > 9 * moon.physics.radius, label);
    const lasts = lastsOf(body.physics.mass, moon.physics, MOON_REST * hold);
    const kept = bodies[0].physics.age - (births.get(body.name) ?? 0);
    const said = `${kept / GIGAYEAR} billion years, its tide allows ${lasts / GIGAYEAR}`;
    assert.ok(kept < lasts, `${label}: ${said}`);
  }
  return count;
}

export function heldNested(seeds: number[]): void {
  for (const age of [3e6 * YEAR, 3e7 * YEAR, GROWN_MOST, null]) {
    for (const seed of seeds) {
      nestedIn(sketchSystem(seed, { star: null, age }).bodies, `seed ${seed}`);
    }
  }
}

const WRECKS = Array.from({ length: 60 }, (_, at) => at + 1);

export function wrecksThrough(third: number): Promise<Wrecks[]> {
  const seeds = WRECKS.filter((seed) => seed % 3 === third);
  return spread<Wrecks>(new URL(import.meta.url), "wrecksOf", seeds, 3);
}

export function heldWrecks(parts: Wrecks[]): void {
  const sum = (key: keyof Wrecks) => parts.reduce((total, part) => total + part[key], 0);
  const [born, gone, thinned] = [sum("born"), sum("gone"), sum("thinned")];
  const [torn, gathered] = [sum("torn"), sum("gathered")];
  assert.ok(born > 20 && gone > 20 && thinned > 40, `${born} born, ${gone} gone, ${thinned}`);
  const given = wrecksOf([1], (age) => planOf(FALLS_LATE, age));
  assert.ok(given.torn > 0, `${given.torn} came as a moon was lost, and ${torn} of made planets`);
  assert.ok(given.gathered > 0, `${given.gathered} moons, and ${gathered} of made planets`);
}
