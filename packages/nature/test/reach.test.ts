import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Session } from "node:inspector/promises";
import { test } from "node:test";
import {
  formingReach,
  outsideHead,
  type Reach,
  reachOf,
  readingReach,
  sweepsReach,
} from "../bin/reach.ts";
import { madeOf } from "../forming/disks.ts";
import { ladderOf } from "../forming/ladder.ts";
import { layerOf } from "../forming/layer.ts";
import { type Disk, type Host, hostOf, SUN, stagedOf } from "../forming/seen.ts";
import { readOf } from "../forming/sizes.ts";
import { STAGES, STAR_DISKS } from "../forming/stars.ts";
import type { Settled } from "../src/history.ts";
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
const settledRoundSuns: Settled[][] = [];

function diskOf(seed: number, host?: Host): Disk {
  const { disk, settled } = madeOf(seed, host);
  if (host === undefined) {
    settledRoundSuns.push(settled);
  }
  return disk;
}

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

test("the key of a forming sheet holds how disks form and none of what reads their radii: no climate, no air, no system laid", () => {
  const readers = ["forming/sizes.ts", "forming/sized.ts", "src/layout.ts", "src/shaped.ts"];
  const read = readingReach();
  for (const name of readers) {
    assert.ok(read.kept.has(new URL(name, NATURE).href), name);
  }
  for (const stars of [false, true]) {
    const { kept } = formingReach(new URL("../forming/disks.ts", import.meta.url), stars);
    for (const name of readers) {
      assert.ok(!kept.has(new URL(name, NATURE).href), name);
    }
  }
});

test("another issue or other words of a row leave the key of a forming sheet and what lets a share carry it, another bound or figure moves both", () => {
  const headsWith = (name = "", from = /^/, to = "") => {
    const reach = reachOf([new URL("bin/forming.ts", NATURE)], new Set(), (file) => {
      const text = readFileSync(file, "utf8");
      if (file.href !== `${NATURE}${name}`) {
        return text;
      }
      assert.match(text, from, `${name} holds ${from}`);
      return text.replace(from, to);
    });
    return [reach.head, outsideHead(reach)];
  };
  const plain = headsWith();
  const named: [string, RegExp, string][] = [
    ["forming/rows.ts", /INNER_ISSUE = \d+/, "INNER_ISSUE = 1"],
    ["forming/rows.ts", /issues: \{ module: \{ low: COLD_GIANTS_ISSUE \} \}/, "issues: {}"],
    ["forming/rows.ts", /says: "giants of 30 to 6000 Earths there/, 'says: "giants'],
    ["forming/rows.ts", /says: `giants of 30 to 6000 Earths a hundred/, "says: `giants a hundred"],
    ["forming/stars.ts", /RISE_ISSUE = \d+/, "RISE_ISSUE = 1"],
    ["forming/stars.ts", /says: `subgiants of/, "says: `stars of"],
    ["forming/stars.ts", /says: "?[^"]*"planets of 1 to 4 Earth radii/s, 'says: "planets'],
  ];
  for (const [name, from, to] of named) {
    assert.deepEqual(headsWith(name, from, to), plain, `${from}`);
  }
  const counted: [string, RegExp, string][] = [
    ["forming/rows.ts", /HOT = \{ days: 10/, "HOT = { days: 11"],
    ["forming/rows.ts", /giants: 16\.6/, "giants: 16.7"],
    ["forming/rows.ts", /MISS_MOST = /, "MISS_MOST = 2 * "],
    ["forming/stars.ts", /\[0\.0281, 0\.0508\]/, "[0.0281, 0.0509]"],
  ];
  for (const [name, from, to] of counted) {
    const [head, outside] = headsWith(name, from, to);
    assert.notEqual(head, plain[0], `${from}`);
    assert.notEqual(outside, plain[1], `${from}`);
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

test("a layer laid on the disk the ladder has just laid is the layer laid alone, and so is the ladder after it", () => {
  const hosts = [SUN, hostOf(SUNS[0], STAR_DISKS), stagedOf(BURNING, STAGES.core, STAR_DISKS)];
  const laid = (made: typeof ladderOf, seed: number, host: Host) => ({
    ...made(seed, host),
    cost: 0,
  });
  for (const [at, host] of hosts.entries()) {
    const seed = SEEDS[0] + at;
    const apart = [ladderOf, layerOf].map((made) => {
      ladderOf(seed + 1, host);
      return laid(made, seed, host);
    });
    ladderOf(seed + 1, host);
    const together = [ladderOf, layerOf, ladderOf].map((made) => laid(made, seed, host));
    assert.deepEqual(together, [...apart, apart[0]]);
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
    assert.equal(settledRoundSuns.length, SEEDS.length);
    const read = await ranIn(session, () => {
      for (const [at, settled] of settledRoundSuns.entries()) {
        readOf(settled, SEEDS[at], SUN);
      }
    });
    assert.deepEqual(outside(read, readingReach()), [], "the radii");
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
