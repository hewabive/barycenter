import assert from "node:assert/strict";
import { earthy, icyIn, largeMoon, midway } from "../census/claims/moons.ts";
import { breakOf, limitOf, paceOf, storeOf } from "../src/figure.ts";
import {
  GIGAYEAR,
  type Plan,
  type Sketch,
  SUN_MASS,
  starborn,
  surveySystem,
  wrapped,
} from "../src/index.ts";
import { turningOf } from "../src/interior.ts";
import { densityOf, EARTH_MASS, GRAVITY } from "../src/physics.ts";
import { INTACT_MOST, LARGE_MOST, unitOf } from "../src/strike.ts";
import { gatheringsOf, recordFor } from "../src/system.ts";
import { syncOf, tornAt } from "../src/tides.ts";
import type { Body, Physics } from "../src/types.ts";
import { oligarchsOf } from "./oligarchs.ts";
import { eatenSince, sketched, struckAt, surveyed } from "./systems.ts";
import { besideStar, HELD_BY_MOONS, lowMooned, planOf } from "./worlds.ts";

export interface Taken {
  earths: number;
  lunar: number;
  midway: number;
  midwayLunar: number;
  held: number;
  near: number;
  free: number;
  tied: number;
  nearer: number;
  kept: number;
  spins: number[];
  heaviest: number;
}

const LUMP = 1e-4;
const DOUBLE = 0.04;

function heldBy(body: Body, bodies: Body[]): number {
  const { mass, radius, day } = body.physics;
  const unit = mass * radius ** 2 * breakOf(mass, radius);
  const pace = paceOf({ mass, radius, day });
  assert.ok(pace < limitOf(turningOf(body.physics)) * (1 + 1e-3), body.name);
  return bodies
    .filter((moon) => moon.parent === body.id && moon.shared === null && moon.gathered === null)
    .reduce(
      (sum, { physics: { mass: moon, orbit } }) =>
        sum + ((moon * mass) / (moon + mass)) * Math.sqrt(GRAVITY * (moon + mass) * orbit),
      unit * storeOf(pace, turningOf(body.physics)),
    );
}

function bidOf(system: Sketch, body: Body): number {
  const held = recordFor(system, body.name)?.legs.find(({ what }) => what === "held");
  return held === undefined || !Number.isFinite(held.from)
    ? body.physics.year
    : held.year(held.from) / (held.lock?.(held.from) ?? 1);
}

export const GIVEN = { from: 201, merged: 221, low: 261, held: 267, to: 268 };
const HELD = HELD_BY_MOONS.slice(-2);

export function planFor(seed: number): Plan {
  if (seed < GIVEN.from) {
    return { star: null };
  }
  if (seed >= GIVEN.held) {
    return planOf(HELD[seed - GIVEN.held]);
  }
  if (seed >= GIVEN.low) {
    return planOf(lowMooned(seed));
  }
  return seed < GIVEN.merged
    ? planOf(besideStar(seed))
    : {
        star: null,
        age: 4.5 * GIGAYEAR,
        layout: { star: { mass: SUN_MASS }, zones: [{ planets: oligarchsOf(seed) }] },
      };
}

const isMerged = ({ mass, before = [], lock }: Physics) =>
  before.length > 0 && mass > 0.2 * EARTH_MASS && lock === undefined;

const spinIn = (body: Body, bodies: Body[]) => heldBy(body, bodies) / unitOf(body.physics);

export function spunOf(seeds: number[]): number[] {
  return seeds.flatMap((seed) => {
    const { bodies } = surveySystem(seed, { ...planFor(seed), age: 0.2 * GIGAYEAR });
    return bodies.flatMap((body) => {
      const star = body.parent === null ? null : bodies[body.parent];
      const circles = star !== null && starborn(star.physics) && !starborn(body.physics);
      const rocky = circles && !wrapped(body.physics) && !icyIn(body.physics);
      return rocky && isMerged(body.physics) ? [spinIn(body, bodies)] : [];
    });
  });
}

export function takenOf(seeds: number[]): Taken {
  let held = 0;
  let near = 0;
  let free = 0;
  let tied = 0;
  let nearer = 0;
  let kept = 0;
  const spins: number[] = [];
  let earths = 0;
  let lunar = 0;
  let between = 0;
  let betweenLunar = 0;
  let heaviest = 0;
  for (const seed of seeds) {
    const plan = planFor(seed);
    const drawn = sketched(seed, plan);
    const { bodies } = surveyed(seed, plan);
    const once = surveySystem(seed, { ...plan, age: 0.2 * GIGAYEAR }).bodies;
    const gathered = gatheringsOf(seed, plan);
    for (const body of bodies) {
      const star = body.parent === null ? null : bodies[body.parent];
      if (star === null || !starborn(star.physics) || starborn(body.physics)) {
        continue;
      }
      const label = `seed ${seed}, ${body.name}`;
      const { mass, radius, day, lock } = body.physics;
      const moons = bodies.filter((moon) => moon.parent === body.id);
      const bound = lock !== undefined;
      tied += bound ? moons.length : 0;
      free += bound ? 0 : moons.length;
      const dense = densityOf(mass, radius);
      for (const moon of moons) {
        const grain = densityOf(moon.physics.mass, moon.physics.radius);
        assert.ok(moon.physics.orbit > tornAt(radius, dense, grain), `${label}, ${moon.name}`);
        near += moon.shared === null && moon.physics.orbit < syncOf(mass, day) ? 1 : 0;
        const before = once.find((each) => each.name === moon.name);
        const earlier = before !== undefined && body.physics.age > 0.5 * GIGAYEAR;
        nearer += earlier && before.physics.orbit < 0.98 * moon.physics.orbit ? 1 : 0;
      }
      const young = once.find((each) => each.name === body.name);
      const alike =
        young !== undefined &&
        Math.abs(young.physics.mass / mass - 1) < 1e-4 &&
        Math.abs(young.physics.radius / radius - 1) < 1e-3;
      const quick = young !== undefined && young.physics.day < bidOf(drawn, body);
      if (alike && quick && !bound && young.physics.age < body.physics.age) {
        const gained = heldBy(body, bodies) / heldBy(young, once) - 1;
        const eats = gained >= 0.01 && eatenSince(gathered, body.name, young.physics.age) > 0.01;
        assert.ok(gained < 0.01 || eats, `${label} gained ${gained} of its angular momentum`);
        kept += moons.length > 0 ? 1 : 0;
      }
      if (young !== undefined && !wrapped(young.physics)) {
        const { physics } = young;
        const icy = icyIn(physics);
        const own = once.filter((moon) => moon.parent === young.id);
        const most = Math.max(0, ...own.map((moon) => moon.physics.mass));
        const made = drawn.bodies[body.id].physics;
        const hit = struckAt(gathered, drawn.bodies[body.id]);
        const past = hit > LARGE_MOST[icy ? "ice" : "rock"];
        const solid = !wrapped(made);
        assert.ok(!solid || !past || most <= LUMP * physics.mass, `${label} has too large a moon`);
        const born = physics.mass + physics.lost;
        const whole = !icy || Math.min(born, hit) < INTACT_MOST;
        assert.ok(whole || most < DOUBLE * born, `${label} is a pair too heavy`);
        if (!icy) {
          heaviest = Math.max(heaviest, most / physics.mass);
          if (isMerged(physics)) {
            spins.push(spinIn(young, once));
          }
          const mooned = earthy(physics) && largeMoon({ mass: most }) ? 1 : 0;
          earths += earthy(physics) ? 1 : 0;
          lunar += mooned;
          if (midway(physics)) {
            between += 1;
            betweenLunar += mooned;
          }
        }
      }
      const holder = moons.find((moon) => moon.physics.year === day);
      if (holder !== undefined) {
        held += 1;
        assert.ok(!bound, label);
        assert.equal(drawn.bodies[body.id].day, drawn.bodies[holder.id].year, label);
        assert.ok(holder.physics.mass > 1e-4 * mass, `${label}: a heavy moon`);
      }
    }
  }
  return {
    earths,
    lunar,
    midway: between,
    midwayLunar: betweenLunar,
    held,
    near,
    free,
    tied,
    nearer,
    kept,
    spins,
    heaviest,
  };
}
