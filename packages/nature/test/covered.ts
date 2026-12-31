import assert from "node:assert/strict";
import { Session } from "node:inspector/promises";
import { formingReach, type Reach } from "../bin/reach.ts";
import { type Disk, type Host, hostOf, stagedOf } from "../forming/seen.ts";
import { STAGES, STAR_DISKS } from "../forming/stars.ts";

interface Covered {
  url: string;
  functions: { functionName: string; ranges: { startOffset: number; count: number }[] }[];
}

type RanIn = (run: () => void) => Promise<Covered[]>;

export const NATURE = new URL("../", import.meta.url).href;
export const SEEDS = [0, 1, 2];
export const SUNS = [0.2, 1.4];
export const BURNING = 2;
const MADE = /^(?:src|forming)\//;

export function outside(scripts: Covered[], { kept }: Reach): string[] {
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

export async function covering(held: (ranIn: RanIn) => Promise<void>): Promise<void> {
  const session = new Session();
  session.connect();
  await session.post("Profiler.enable");
  await session.post("Profiler.startPreciseCoverage", { callCount: true, detailed: false });
  try {
    await held(async (run) => {
      await session.post("Profiler.takePreciseCoverage");
      run();
      const { result } = await session.post("Profiler.takePreciseCoverage");
      return result as Covered[];
    });
  } finally {
    await session.post("Profiler.stopPreciseCoverage");
    session.disconnect();
  }
}

type Made = (seed: number, host?: Host) => Disk;

const adapterOf = (name: string) => new URL(`../forming/${name}.ts`, import.meta.url);

export async function heldSun(ranIn: RanIn, name: string, made: Made): Promise<void> {
  const sun = await ranIn(() => {
    for (const seed of SEEDS) {
      made(seed);
    }
  });
  assert.deepEqual(outside(sun, formingReach(adapterOf(name), false)), [], name);
}

export async function heldStars(ranIn: RanIn, name: string, made: Made): Promise<void> {
  const hosts = [
    ...SUNS.map((suns) => hostOf(suns, STAR_DISKS)),
    stagedOf(BURNING, STAGES.core, STAR_DISKS),
  ];
  const stars = await ranIn(() => {
    for (const [seed, host] of hosts.entries()) {
      made(seed, host);
    }
  });
  assert.deepEqual(outside(stars, formingReach(adapterOf(name), true)), [], `${name} --stars`);
}
