import assert from "node:assert/strict";
import { breakOf, limitOf, paceOf, storeOf } from "../src/figure.ts";
import {
  GIGAYEAR,
  type Sketch,
  sketchSystem,
  starborn,
  surveySystem,
  wrapped,
} from "../src/index.ts";
import { turningOf } from "../src/interior.ts";
import {
  ASTRONOMICAL_UNIT,
  densityOf,
  EARTH_MASS,
  GRAVITY,
  HOUR,
  ICY_SHARE,
} from "../src/physics.ts";
import { INTACT_MOST, LARGE_MOST } from "../src/strike.ts";
import { recordFor } from "../src/system.ts";
import { syncOf, tornAt } from "../src/tides.ts";
import type { Body } from "../src/types.ts";
import { sketched, surveyed } from "./systems.ts";

export interface Mooned {
  earths: number;
  lunar: number;
  midway: number;
  midwayLunar: number;
}

export interface Taken extends Mooned {
  held: number;
  near: number;
  free: number;
  tied: number;
  nearer: number;
  kept: number;
  days: number[];
  heaviest: number;
}

const HALF_MOON = 0.5 * 7.342e22;
const MIDWAY = [0.5 * ASTRONOMICAL_UNIT, 4 * ASTRONOMICAL_UNIT];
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

const icyIn = ({ ice, lost, mass }: Body["physics"]) => ice + lost / mass >= ICY_SHARE;

type Placed = Pick<Body, "id" | "parent" | "physics">;

const noneMooned = (): Mooned => ({ earths: 0, lunar: 0, midway: 0, midwayLunar: 0 });

function countMooned(found: Mooned, { id, physics }: Placed, bodies: Placed[]): void {
  if (wrapped(physics) || icyIn(physics) || physics.mass <= 0.5 * EARTH_MASS) {
    return;
  }
  const large = bodies.some((moon) => moon.parent === id && moon.physics.mass > HALF_MOON);
  found.earths += 1;
  found.lunar += large ? 1 : 0;
  if (physics.orbit >= MIDWAY[0] && physics.orbit <= MIDWAY[1]) {
    found.midway += 1;
    found.midwayLunar += large ? 1 : 0;
  }
}

export function moonedOf(seeds: number[]): Mooned {
  const found = noneMooned();
  for (const seed of seeds) {
    const { bodies } = sketchSystem(seed, { star: null, age: 0.2 * GIGAYEAR });
    for (const body of bodies) {
      const star = body.parent === null ? null : bodies[body.parent];
      if (star !== null && starborn(star.physics) && !starborn(body.physics)) {
        countMooned(found, body, bodies);
      }
    }
  }
  return found;
}

function bidOf(system: Sketch, body: Body): number {
  const held = recordFor(system, body.name)?.legs.find(({ what }) => what === "held");
  return held === undefined || !Number.isFinite(held.from)
    ? body.physics.year
    : held.year(held.from) / (held.lock?.(held.from) ?? 1);
}

export function takenOf(seeds: number[]): Taken {
  let held = 0;
  let near = 0;
  let free = 0;
  let tied = 0;
  let nearer = 0;
  let kept = 0;
  const days: number[] = [];
  const mooned = noneMooned();
  let heaviest = 0;
  for (const seed of seeds) {
    const drawn = sketched(seed, { star: null });
    const { bodies } = surveyed(seed, { star: null });
    const once = surveySystem(seed, { star: null, age: 0.2 * GIGAYEAR }).bodies;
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
        const before = heldBy(young, once);
        assert.ok(heldBy(body, bodies) < 1.01 * before, `${label} gained angular momentum`);
        kept += moons.length > 0 ? 1 : 0;
      }
      if (young !== undefined && !wrapped(young.physics)) {
        const { physics } = young;
        const icy = icyIn(physics);
        const own = once.filter((moon) => moon.parent === young.id);
        const most = Math.max(0, ...own.map((moon) => moon.physics.mass));
        const past = physics.mass > LARGE_MOST[icy ? "ice" : "rock"];
        const solid = !wrapped(drawn.bodies[body.id].physics);
        assert.ok(!solid || !past || most <= LUMP * physics.mass, `${label} has too large a moon`);
        const born = physics.mass + physics.lost;
        const whole = !icy || born < INTACT_MOST;
        assert.ok(whole || most < DOUBLE * born, `${label} is a pair too heavy`);
        if (!icy) {
          heaviest = Math.max(heaviest, most / physics.mass);
          if (physics.mass > 0.2 * EARTH_MASS && physics.lock === undefined) {
            days.push(physics.day / HOUR);
          }
        }
        countMooned(mooned, young, once);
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
  return { held, near, free, tied, nearer, kept, days, heaviest, ...mooned };
}
