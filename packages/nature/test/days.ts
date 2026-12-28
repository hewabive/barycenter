import assert from "node:assert/strict";
import { bounded } from "../bin/watch.ts";
import type { Sketch } from "../src/index.ts";
import { quickestOf } from "../src/interior.ts";
import { starborn, YEAR } from "../src/physics.ts";
import { legAt, skyAt } from "../src/record.ts";
import { recordFor } from "../src/system.ts";
import { examplesOf } from "./examples.ts";
import { spread } from "./spread.ts";
import { sketched } from "./systems.ts";
import { besideStar, HELD_BY_MOONS, laidAs } from "./worlds.ts";

export interface Shown {
  spun: number;
  held: number;
  paired: number;
  moved: number;
}

const AGES = [null, 5e7, 2e9, 9e9];
const GIVEN = [...[1, 2, 3, 4].map(besideStar), ...HELD_BY_MOONS];

function subjectAt(place: number): { whose: string; at: (then?: number) => Sketch } {
  const world = GIVEN[place];
  if (world !== undefined) {
    return { whose: world.label, at: (then) => laidAs(world, then) };
  }
  const seed = place - GIVEN.length;
  return {
    whose: `seed ${seed}`,
    at: (then) => sketched(seed, { star: null, ...(then && { age: then }) }),
  };
}

function placesNow(): number[] {
  const seeds = new Set([
    ...Array.from({ length: 40 }, (_, at) => at + 31),
    ...examplesOf("moonHeld").map(({ seed }) => seed),
  ]);
  return [...GIVEN.keys(), ...[...seeds].map((seed) => GIVEN.length + seed)];
}

const close = (one: number, other: number, share: number) =>
  Math.abs(one - other) <= share * Math.max(Math.abs(one), Math.abs(other));

export function shownOf(places: number[]): Shown {
  const shown = { spun: 0, held: 0, paired: 0, moved: 0 };
  for (const place of places) {
    const { whose, at } = subjectAt(place);
    for (const years of AGES) {
      const read = `${whose} at ${years}`;
      const system = bounded(`${read} years in test/days.ts`, () =>
        at(years === null ? undefined : years * YEAR),
      );
      const { bodies } = system;
      for (const body of bodies) {
        const { name, parent, physics, shared } = body;
        const host = parent === null ? null : bodies[parent].physics;
        const record = recordFor(system, name);
        if (record === null || host === null || starborn(physics)) {
          continue;
        }
        const label = `${read}, ${name}`;
        const age = years === null ? physics.age : years * YEAR;
        const { day } = skyAt(record, age, physics.year);
        const lead = bodies.find(
          (moon) => moon.parent === body.id && moon.physics.year === physics.day,
        );
        const loss = lead === undefined ? 0 : lead.physics.lost / lead.physics.mass;
        if (physics.lock === undefined && lead === undefined) {
          const least = skyAt(record, age * (1 - 6e-5), physics.year).day;
          const most = skyAt(record, age * (1 + 6e-5), physics.year).day;
          const [low, high] = [Math.min(least, day, most), Math.max(least, day, most)];
          const off = physics.day < low || physics.day > high;
          assert.ok(!off || quickestOf(physics) >= physics.day * (1 - 1e-4), `${label}: ${day}`);
          const first = legAt(record, 0).spin?.(0) ?? day;
          shown.moved += Math.abs(first / physics.day - 1) > 0.05 ? 1 : 0;
          shown.spun += 1;
        } else if (starborn(host) && shared === null && loss < 1e-4) {
          const inside = bodies
            .filter((other) => other.parent === parent && other.physics.orbit <= physics.orbit)
            .reduce((sum, other) => sum + other.physics.mass, 0);
          const alone = lead === undefined ? Math.sqrt(1 + inside / host.mass) : 1;
          assert.ok(close(day, physics.day * alone, 1e-4), `${label}: ${day} ${physics.day}`);
          shown[lead === undefined ? "held" : "paired"] += 1;
        }
      }
    }
  }
  return shown;
}

export async function shownThrough(): Promise<Shown> {
  const parts = await spread<Shown>(new URL(import.meta.url), "shownOf", placesNow(), 3);
  const sum = (key: keyof Shown) => parts.reduce((total, part) => total + part[key], 0);
  return { spun: sum("spun"), held: sum("held"), paired: sum("paired"), moved: sum("moved") };
}
