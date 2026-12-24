import assert from "node:assert/strict";
import { givenLonger } from "../bin/longer.ts";
import { ASTRONOMICAL_UNIT, classOf, SUN_MASS, starborn, surveySystem } from "../src/index.ts";
import { quickestOf } from "../src/interior.ts";
import { lifeIn } from "../src/metals.ts";
import { BURST_LEAST, frostOf, roughOf, starGlow } from "../src/physics.ts";
import { PLUNGE } from "../src/tides.ts";
import { closestOf, spent } from "./systems.ts";

export interface Census {
  seen: Map<string, number>;
  overtaken: number;
  gassy: number;
  bright: number;
}

const SPUN_PAST_FIGURE: string[] = [];
export const TORN_BY_ITS_ICE = { seed: 758, name: "Elnoa", issue: "#627" };

export function censusOf(seeds: number[]): Census {
  const seen = new Map<string, number>();
  let overtaken = 0;
  let gassy = 0;
  let bright = 0;
  for (const seed of seeds) {
    givenLonger(`seed ${seed} of censusOf in test/census.ts`);
    const system = surveySystem(seed, { star: null });
    const centre = system.bodies[0].physics;
    const kind = classOf(centre);
    gassy += system.bodies.some(({ physics }) => physics.disks.some((disk) => disk.gas > 0))
      ? 1
      : 0;
    seen.set(kind, (seen.get(kind) ?? 0) + 1);
    const stars = system.bodies.filter((body) => starborn(body.physics));
    const torn = seed === TORN_BY_ITS_ICE.seed ? TORN_BY_ITS_ICE.name : null;
    assert.ok(
      torn === null || system.bodies.some(({ name }) => name === torn),
      `seed ${seed} no longer holds ${torn}, which passes for ${TORN_BY_ITS_ICE.issue}`,
    );
    for (const body of system.bodies) {
      const { physics } = body;
      const label = `seed ${seed}, ${body.name}`;
      assert.ok(
        Object.values(physics).every((value) => !Number.isNaN(value)),
        label,
      );
      assert.ok(physics.mass > 0 && physics.radius > 0 && physics.heat > 0, label);
      assert.ok(physics.day > 0 && physics.glow >= 0, label);
      const firm = !starborn(physics) && roughOf(physics) === 0;
      assert.ok(
        !firm || physics.day > quickestOf(physics) * (1 - 1e-3) || SPUN_PAST_FIGURE.includes(label),
        `${label} turns faster than its figure allows`,
      );
      if (body.parent === null) {
        continue;
      }
      const host = system.bodies[body.parent];
      const near = physics.orbit * (1 - physics.stretch);
      const least = starborn(host.physics)
        ? PLUNGE * (host.physics.radius + physics.radius)
        : closestOf(host.physics, physics);
      assert.equal(
        near > least,
        body.name !== torn,
        `${label} at ${near / least} of the least room to its host, where ${torn ?? "none"} passes`,
      );
      const sun = host.parent === null ? null : system.bodies[host.parent].physics;
      if (sun !== null && starborn(sun) && !starborn(host.physics)) {
        const nearest = host.physics.orbit * (1 - host.physics.stretch);
        const far = physics.orbit * (1 + physics.stretch);
        assert.ok(nearest - far > sun.radius, `${label} passes inside its star`);
      }
      assert.ok(body.parent < body.id, `${label} is listed after what it circles`);
      assert.ok(physics.mass <= host.physics.mass, `${label} is lighter than what it circles`);
      if (starborn(physics)) {
        overtaken += spent(physics) && !spent(host.physics) ? 1 : 0;
        continue;
      }
      if (starborn(host.physics)) {
        assert.notEqual(classOf(host.physics), "neutron star", `${label} circles a neutron star`);
        assert.ok(
          host.physics.mass < BURST_LEAST || physics.orbit > frostOf(starGlow(BURST_LEAST)),
          `${label} circles a star too bright for it`,
        );
        bright += host.physics.mass >= BURST_LEAST ? 1 : 0;
      }
      const alone = system.bodies[0].passages.every((passage) => passage.kind !== "gave");
      if (host.parent === null && stars.length === 1 && kind === "white dwarf" && alone) {
        const born = (SUN_MASS * (centre.mass / SUN_MASS - 0.394)) / 0.109;
        const { swell } = lifeIn(born, centre.metals ?? 0, centre.age);
        assert.ok(swell > 0.5 * ASTRONOMICAL_UNIT, label);
        assert.ok(near > (swell * born) / centre.mass, `${label} was not swallowed`);
      }
    }
  }
  return { seen, overtaken, gassy, bright };
}
