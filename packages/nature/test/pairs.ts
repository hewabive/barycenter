import assert from "node:assert/strict";
import {
  type Body,
  describedOf,
  type GivenSystem,
  type Plan,
  sketchSystem,
  surveySystem,
} from "../src/index.ts";
import { GIGAYEAR, starborn } from "../src/physics.ts";

const AGES = [0.3, 1, 2, 4, 6, 8, 9, 10, 11, 12, 13];
const OLDEST = AGES[AGES.length - 1] * GIGAYEAR;

function starsOf(seed: number, plan: Plan): { stars: Body[]; hosts: (Body | null)[] } {
  const { bodies } = surveySystem(seed, plan);
  const stars = bodies.filter((body) => starborn(body.physics));
  return { stars, hosts: stars.map(({ parent }) => (parent === null ? null : bodies[parent])) };
}

export function aloneIn(made: ReturnType<typeof sketchSystem>): GivenSystem {
  const { zones, ...stars } = describedOf(made) as GivenSystem;
  return { ...stars, zones: zones.map(() => ({ planets: [] })) };
}

export function starsAlone(seed: number, age: number): GivenSystem {
  return aloneIn(sketchSystem(seed, { star: null, age, layout: "empirical" }));
}

function withoutPlanets(seed: number): GivenSystem {
  const plan: Plan = { star: null, age: OLDEST };
  const alone = starsAlone(seed, OLDEST);
  const read = (layout: NonNullable<Plan["layout"]>) =>
    starsOf(seed, { ...plan, layout }).stars.map(({ lobe, passages, physics }) => {
      const { mass, radius, orbit, stretch } = physics;
      return { lobe, mass, radius, orbit, stretch, passages: passages.length };
    });
  assert.deepEqual(read(alone), read("empirical"), `seed ${seed}: its planets move its stars`);
  return alone;
}

export function passagesOf(seeds: number[]): number {
  let passed = 0;
  for (const seed of seeds) {
    const layout = withoutPlanets(seed);
    let before: { names: Set<string>; mass: number } | null = null;
    for (const age of AGES) {
      const { stars, hosts } = starsOf(seed, { star: null, age: age * GIGAYEAR, layout });
      const mass = stars.reduce((sum, body) => sum + body.physics.mass, 0);
      const names = new Set(stars.map((body) => body.name));
      const label = `seed ${seed} at ${age}`;
      for (const [at, body] of stars.entries()) {
        const host = hosts[at]?.physics ?? null;
        const near = body.physics.orbit * (1 - body.physics.stretch);
        assert.ok(body.lobe <= 1 && body.lobe >= 0, `${label}, ${body.name}: ${body.lobe}`);
        assert.ok(
          host === null || !starborn(host) || near > body.physics.radius + host.radius,
          label,
        );
        passed += body.passages.length;
      }
      if (before !== null) {
        assert.ok(mass <= before.mass * (1 + 1e-4), `${label}: ${before.mass} to ${mass}`);
        assert.ok(
          [...names].every((name) => before?.names.has(name)),
          label,
        );
      }
      before = { names, mass };
    }
  }
  return passed;
}
