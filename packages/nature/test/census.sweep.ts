import assert from "node:assert/strict";
import { test } from "node:test";
import { surveySystem } from "../src/index.ts";
import type { Census } from "./census.ts";
import { spread } from "./spread.ts";
import { closestOf } from "./systems.ts";

test("systems with no home hold stars at every time of life", async () => {
  const count = 1400;
  const seeds = Array.from({ length: count }, (_, at) => at + 1);
  const parts = await spread<Census>(new URL("./census.ts", import.meta.url), "censusOf", seeds, 3);
  const seen = new Map<string, number>();
  for (const part of parts) {
    for (const [kind, times] of part.seen) {
      seen.set(kind, (seen.get(kind) ?? 0) + times);
    }
  }
  const overtaken = parts.reduce((sum, part) => sum + part.overtaken, 0);
  const gassy = parts.reduce((sum, part) => sum + part.gassy, 0);
  const bright = parts.reduce((sum, part) => sum + part.bright, 0);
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

test("a moon lies outside its planet at the age its system is read", {
  todo: "Viveth of seed 1347, 8.0e-6 Earths, circles at 4.28e7 m inside Moshax, a gas dwarf of 4.31 Earths read 4.56e7 m wide at its age of 3.66 million years and 2.14e7 m at 3.5, as the radius of Moshax flips between the two a degree of inner heat apart: issue #349, layers.md, Known wrong",
}, () => {
  const { bodies } = surveySystem(1347, { star: null });
  const viveth = bodies.find(({ name }) => name === "Viveth");
  assert.ok(viveth !== undefined && viveth.parent !== null);
  const { physics } = viveth;
  const near = physics.orbit * (1 - physics.stretch);
  assert.ok(near > closestOf(bodies[viveth.parent].physics, physics), `${near}`);
});
