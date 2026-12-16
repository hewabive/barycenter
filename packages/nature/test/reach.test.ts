import assert from "node:assert/strict";
import { Session } from "node:inspector/promises";
import { test } from "node:test";
import { formingReach, type Reach, sweepsReach } from "../bin/reach.ts";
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
