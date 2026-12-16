import assert from "node:assert/strict";
import { test } from "node:test";
import { surveySystem } from "../src/index.ts";
import { type Census, INSIDE_ITS_PLANET } from "./census.ts";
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

test("a small moon is laid outside the radius at which its planet tears it", {
  todo: "small moons are laid from 1.9 of their planet's radii, inside the radius at which a planet of rock tears a lump of ice: issue #441, moon-tides.md, Known wrong",
}, () => {
  for (const held of INSIDE_ITS_PLANET) {
    const [, seed, name] = /^seed (\d+), (.+)$/.exec(held) ?? [];
    const { bodies } = surveySystem(Number(seed), { star: null });
    const moon = bodies.find((body) => body.name === name);
    assert.ok(moon !== undefined && moon.parent !== null, held);
    const host = bodies[moon.parent].physics;
    const near = moon.physics.orbit * (1 - moon.physics.stretch);
    assert.ok(
      near > closestOf(host, moon.physics),
      `${held}: ${near / closestOf(host, moon.physics)}`,
    );
  }
});
