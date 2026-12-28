import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Session } from "node:inspector/promises";
import { test } from "node:test";
import { formingReach, type Reach, sweepsFilesNow, sweepsReach } from "../bin/reach.ts";
import { diskOf } from "../forming/disks.ts";
import { ladderOf } from "../forming/ladder.ts";
import { layerOf } from "../forming/layer.ts";
import { type Disk, type Host, hostOf, stagedOf } from "../forming/seen.ts";
import { STAGES, STAR_DISKS } from "../forming/stars.ts";
import { sketchSystem, surveySystem } from "../src/index.ts";

interface Covered {
  url: string;
  functions: { functionName: string; ranges: { startOffset: number; count: number }[] }[];
}

const NATURE = new URL("../", import.meta.url).href;
const MADE = /^(?:src|forming)\//;
const SEEDS = [0, 1, 2];
const SUNS = [0.2, 1.4];
const BURNING = 2;
const WORLD = 3;
const LAYOUTS: [string, (seed: number, host?: Host) => Disk][] = [
  ["disks", diskOf],
  ["ladder", ladderOf],
  ["layer", layerOf],
];

function outside(scripts: Covered[], { kept }: Reach): string[] {
  return scripts.flatMap(({ url, functions }) => {
    const file = url.startsWith(NATURE) ? url.slice(NATURE.length) : "";
    const spans = kept.get(url) ?? [];
    return MADE.test(file)
      ? functions
          .map(({ functionName, ranges: [{ startOffset, count }] }) => ({
            functionName,
            startOffset,
            count,
          }))
          .filter(({ startOffset, count }) => count > 0 && startOffset > 0)
          .filter(
            ({ startOffset }) =>
              !spans.some(([from, to]) => startOffset >= from && startOffset < to),
          )
          .map(({ functionName, startOffset }) => `${file}:${startOffset} ${functionName}`)
      : [];
  });
}

async function ranIn(session: Session, run: () => void): Promise<Covered[]> {
  await session.post("Profiler.takePreciseCoverage");
  run();
  const { result } = await session.post("Profiler.takePreciseCoverage");
  return result as Covered[];
}

test("no forming sheet hashes the list of solvers, so a solver named anew leaves its head alone", () => {
  const solve = new URL("../src/solve.ts", import.meta.url);
  const text = readFileSync(solve, "utf8");
  const listed = text.indexOf("const SOLVERS = [");
  assert.ok(listed >= 0, "src/solve.ts lists the solvers");
  for (const [name] of LAYOUTS) {
    const adapter = new URL(`../forming/${name}.ts`, import.meta.url);
    for (const stars of [false, true]) {
      const spans = formingReach(adapter, stars).kept.get(solve.href) ?? [];
      const label = `${name}${stars ? " --stars" : ""}`;
      assert.ok(spans.length > 0, `${label} reaches src/solve.ts`);
      assert.ok(!spans.some(([from, to]) => listed >= from && listed < to), label);
    }
  }
});

test("the sweeps hash the code of each sweep and what starts it, and not the number of disks round a star", () => {
  const { kept } = sweepsReach();
  for (const name of ["test/rings.sweep.ts", "bin/spawned.ts", "src/layout.ts"]) {
    assert.ok((kept.get(new URL(name, NATURE).href) ?? []).length > 0, name);
  }
  const stars = new URL("forming/stars.ts", NATURE);
  const counted = readFileSync(stars, "utf8").indexOf("const STAR_DISKS = ");
  assert.ok(counted >= 0, "forming/stars.ts holds the number of disks");
  const spans = kept.get(stars.href) ?? [];
  assert.ok(!spans.some(([from, to]) => counted >= from && counted < to));
});

test("no sweep reaches the examples, so finding them anew leaves the key of the sweeps", () => {
  const files = sweepsFilesNow();
  assert.ok(files.includes("packages/nature/test/lasting.ts"));
  for (const name of ["examples.json", "examples.ts"]) {
    assert.ok(!files.includes(`packages/nature/test/${name}`), name);
  }
});

test("the head of each forming sheet hashes every function its disks run, and that of the sweeps every function a system runs", async () => {
  const session = new Session();
  session.connect();
  await session.post("Profiler.enable");
  await session.post("Profiler.startPreciseCoverage", { callCount: true, detailed: false });
  try {
    for (const [name, made] of LAYOUTS) {
      const adapter = new URL(`../forming/${name}.ts`, import.meta.url);
      const sun = await ranIn(session, () => {
        for (const seed of SEEDS) {
          made(seed);
        }
      });
      assert.deepEqual(outside(sun, formingReach(adapter, false)), [], name);
      const hosts = [
        ...SUNS.map((suns) => hostOf(suns, STAR_DISKS)),
        stagedOf(BURNING, STAGES.core, STAR_DISKS),
      ];
      const stars = await ranIn(session, () => {
        for (const [seed, host] of hosts.entries()) {
          made(seed, host);
        }
      });
      assert.deepEqual(outside(stars, formingReach(adapter, true)), [], `${name} --stars`);
    }
    const system = await ranIn(session, () => {
      sketchSystem(WORLD, { star: null });
      surveySystem(WORLD, { star: null });
    });
    assert.deepEqual(outside(system, sweepsReach()), [], "the sweeps");
  } finally {
    await session.post("Profiler.stopPreciseCoverage");
    session.disconnect();
  }
});
