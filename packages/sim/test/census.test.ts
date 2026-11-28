import assert from "node:assert/strict";
import { test } from "node:test";
import { ASTRONOMICAL_UNIT, classOf, SUN_MASS, starborn, surveySystem } from "../src/index.ts";
import { BURST_LEAST, frostOf, lifeOf, starGlow } from "../src/physics.ts";
import { PLUNGE } from "../src/tides.ts";
import { spent } from "./systems.ts";

test("systems with no home hold stars at every time of life", () => {
  const seen = new Map<string, number>();
  const count = 1400;
  let overtaken = 0;
  let gassy = 0;
  let bright = 0;
  for (let seed = 1; seed <= count; seed++) {
    const system = surveySystem(seed, { settled: false, star: null });
    const centre = system.bodies[0].physics;
    const kind = classOf(centre);
    gassy += system.bodies.some(({ physics }) => physics.disks.some((disk) => disk.gas > 0))
      ? 1
      : 0;
    seen.set(kind, (seen.get(kind) ?? 0) + 1);
    const stars = system.bodies.filter((body) => starborn(body.physics));
    for (const body of system.bodies) {
      const { physics } = body;
      const label = `seed ${seed}, ${body.name}`;
      assert.ok(
        Object.values(physics).every((value) => !Number.isNaN(value)),
        label,
      );
      assert.ok(physics.mass > 0 && physics.radius > 0 && physics.heat > 0, label);
      assert.ok(physics.day > 0 && physics.glow >= 0, label);
      if (body.parent === null) {
        continue;
      }
      const host = system.bodies[body.parent];
      const near = physics.orbit * (1 - physics.stretch);
      const least = starborn(host.physics) ? PLUNGE : 1.4;
      assert.ok(near > least * (host.physics.radius + physics.radius), label);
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
        const { swell } = lifeOf(born, centre.age);
        assert.ok(swell > 0.5 * ASTRONOMICAL_UNIT, label);
        assert.ok(near > (swell * born) / centre.mass, `${label} was not swallowed`);
      }
    }
  }
  const share = (test: (kind: string) => boolean) =>
    [...seen].reduce((sum, [kind, times]) => sum + (test(kind) ? times : 0), 0) / count;
  const dwarfs = share((kind) => kind === "white dwarf");
  assert.ok(dwarfs > 0.04 && dwarfs < 0.12, `white dwarfs ${dwarfs}`);
  const giants = share((kind) => kind.endsWith(" giant") || kind.endsWith("subgiant"));
  assert.ok(giants > 0.015 && giants < 0.06, `giants ${giants}`);
  const hot = share((kind) => kind.startsWith("blue"));
  assert.ok(hot > 0.01 && hot < 0.05, `hot stars ${hot}`);
  for (const kind of ["neutron star", "black hole", "red giant", "blue star"]) {
    assert.ok(seen.has(kind), `no ${kind} among ${count} systems`);
  }
  assert.ok(share((kind) => kind.endsWith("supergiant") || kind === "Wolf-Rayet star") > 0);
  assert.ok(overtaken > 5, `${overtaken} stars that shed mass now circle a heavier companion`);
  assert.ok(bright > 0, "no planet beyond the frost line of a heavy star");
  assert.ok(seen.has("T Tauri star"), `no young star among ${count} systems`);
  assert.ok(gassy > 0.008 * count && gassy < 0.04 * count, `${gassy} systems with a disk of gas`);
});
