import assert from "node:assert/strict";
import { GIGAYEAR, starborn } from "../src/physics.ts";
import { surveySystem } from "../src/system.ts";

export function passagesOf(seeds: number[]): number {
  const ages = [0.3, 1, 2, 4, 6, 8, 9, 10, 11, 12, 13];
  let passed = 0;
  for (const seed of seeds) {
    let before: { names: Set<string>; mass: number } | null = null;
    for (const age of ages) {
      const system = surveySystem(seed, { settled: false, star: null, age: age * GIGAYEAR });
      const stars = system.bodies.filter((body) => starborn(body.physics));
      const mass = stars.reduce((sum, body) => sum + body.physics.mass, 0);
      const names = new Set(stars.map((body) => body.name));
      const label = `seed ${seed} at ${age}`;
      for (const body of stars) {
        const host = body.parent === null ? null : system.bodies[body.parent].physics;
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
