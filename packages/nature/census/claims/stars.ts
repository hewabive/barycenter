import assert from "node:assert/strict";
import { ASTRONOMICAL_UNIT, classOf, SUN_MASS, starborn } from "../../src/index.ts";
import { bulgeOf, flatOf, quickestOf } from "../../src/interior.ts";
import { lifeIn } from "../../src/metals.ts";
import { BURST_LEAST, frostOf, roughOf, starGlow } from "../../src/physics.ts";
import { withinOf } from "../../src/stars.ts";
import { PLUNGE } from "../../src/tides.ts";
import type { Claim } from "../claimed.ts";
import { closestOf, spent } from "./measures.ts";

const SPUN_PAST_FIGURE: string[] = [];

export const STARS: Claim = {
  id: "stars",
  says: "systems with no home hold stars at every time of life",
  layout: "process",
  asks({ seed, survey: system }, tell) {
    const centre = system.bodies[0].physics;
    const kind = classOf(centre);
    if (system.bodies.some(({ physics }) => physics.disks.some((disk) => disk.gas > 0))) {
      tell("gassy");
    }
    tell(`kind ${kind}`);
    const stars = system.bodies.filter((body) => starborn(body.physics));
    for (const held of new Set(stars.map(({ physics }) => classOf(physics)))) {
      tell(`holds ${held}`);
    }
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
      assert.ok(near > least, `${label} at ${near / least} of the least room to its host`);
      const sun = host.parent === null ? null : system.bodies[host.parent].physics;
      if (sun !== null && starborn(sun) && !starborn(host.physics)) {
        const nearest = host.physics.orbit * (1 - host.physics.stretch);
        const far = physics.orbit * (1 + physics.stretch);
        assert.ok(nearest - far > sun.radius, `${label} passes inside its star`);
      }
      assert.ok(body.parent < body.id, `${label} is listed after what it circles`);
      assert.ok(physics.mass <= host.physics.mass, `${label} is lighter than what it circles`);
      if (starborn(physics)) {
        tell("overtaken", spent(physics) && !spent(host.physics) ? 1 : 0);
        continue;
      }
      if (starborn(host.physics)) {
        assert.notEqual(classOf(host.physics), "neutron star", `${label} circles a neutron star`);
        assert.ok(
          host.physics.mass < BURST_LEAST || physics.orbit > frostOf(starGlow(BURST_LEAST)),
          `${label} circles a star too bright for it`,
        );
        tell("bright", host.physics.mass >= BURST_LEAST ? 1 : 0);
      }
      const alone = system.bodies[0].passages.every((passage) => passage.kind !== "gave");
      if (host.parent === null && stars.length === 1 && kind === "white dwarf" && alone) {
        const born = (SUN_MASS * (centre.mass / SUN_MASS - 0.394)) / 0.109;
        const { swell } = lifeIn(born, centre.metals ?? 0, centre.age);
        assert.ok(swell > 0.5 * ASTRONOMICAL_UNIT, label);
        assert.ok(near > (swell * born) / centre.mass, `${label} was not swallowed`);
      }
    }
  },
  bounds(told, systems) {
    const counted = (start: string, test: (kind: string) => boolean) =>
      told.named(start).reduce((sum, [kind, times]) => sum + (test(kind) ? times : 0), 0);
    const first = (test: (kind: string) => boolean) => counted("kind ", test);
    return [
      {
        what: "white dwarfs",
        count: first((kind) => kind === "white dwarf"),
        over: 0.04 * systems,
        under: 0.12 * systems,
      },
      {
        what: "giants",
        count: first((kind) => kind.endsWith(" giant") || kind.endsWith("subgiant")),
        over: 0.015 * systems,
        under: 0.06 * systems,
      },
      {
        what: "hot stars",
        count: first((kind) => kind.startsWith("blue")),
        over: 0.01 * systems,
        under: 0.05 * systems,
      },
      ...["neutron star", "blue star", "T Tauri star"].map((kind) => ({
        what: `systems with a ${kind}`,
        count: told(`holds ${kind}`),
        over: 0,
      })),
      { what: "systems with a red giant", count: told("holds red giant") },
      { what: "systems with a black hole", count: told("holds black hole") },
      {
        what: "systems with a supergiant or a Wolf-Rayet star",
        count: counted(
          "holds ",
          (kind) => kind.endsWith("supergiant") || kind === "Wolf-Rayet star",
        ),
      },
      { what: "spent stars round a heavier one", count: told("overtaken"), over: 5 },
      { what: "planets of a heavy star", count: told("bright"), over: 0 },
      { what: "systems with a disk of gas", count: told("gassy"), over: 0, under: 0.04 * systems },
    ];
  },
};

const between = (value: number, least: number, most: number) => value >= least && value <= most;

export const WITHIN: Claim = {
  id: "within",
  says: "every star of a made system can be read from the table of tracks",
  layout: "process",
  seeds: [1, 80],
  asks({ seed, system }, tell) {
    const { bodies } = system;
    for (const { name, physics } of bodies.filter((body) => starborn(body.physics))) {
      const within = withinOf(physics);
      if (within === null) {
        assert.ok(physics.radius < 1e5, `${seed} ${name} is no black hole`);
        continue;
      }
      tell("read");
      const { core, wrap, floor, spent, turning, love, heat, dense } = within;
      const label = `${seed} ${name} ${JSON.stringify(within)}`;
      assert.ok(
        [core, wrap, floor, spent].every((share) => between(share, 0, 1)),
        label,
      );
      assert.ok(between(turning, 1e-3, 0.45) && between(love, 1e-5, 0.4), label);
      assert.ok(heat >= 0 && dense >= 0 && Number.isFinite(heat + dense), label);
      assert.ok(flatOf(physics) >= 0 && bulgeOf(physics) >= 0, label);
    }
  },
  bounds: (told) => [{ what: "stars read", count: told("read"), over: 80 }],
};
