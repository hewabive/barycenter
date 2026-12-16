import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { availableParallelism, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { measured, percentOf, type Share, STEAL_VOID, shareLine, voided } from "./machine.ts";
import { inProbes, type Probe, probed, probeLine } from "./probe.ts";
import { ROOT } from "./records.ts";
import { ran, stopOnSignals } from "./spawned.ts";

interface Slice {
  name: string;
  shown: string;
  threads: number;
  command: (tree: string, into: string) => string[];
  ready: (tree: string) => boolean;
}

interface Side {
  name: "A" | "B";
  root: string;
  told: string;
}

interface Timed {
  seconds: number;
  code: number;
  share: Share | null;
}

interface Priced {
  slice: Slice;
  before: Timed[];
  after: Timed[];
}

interface Verdict {
  change: number;
  spread: number;
  steal: number;
  told: "failed" | "void" | "beyond" | "within";
}

const NATURE = "packages/nature";
const CENSUS_SEEDS = 60;
const CENSUS_THREADS = 3;
const ROUNDS = 2;
const NOISE_TIMES = 2;
const NOISE_LEAST = 0.03;
const SHARE = "0/100";
const THREADS = availableParallelism();
const WIDTHS = [42, 15, 15, 9, 9, 9, 8, 8];
const SHARED = /\bshare: \{ type: "string" \}/;
const TIMED = /"time"/;

function holds(tree: string, file: string, found?: RegExp): boolean {
  const path = join(tree, NATURE, file);
  return existsSync(path) && (found === undefined || found.test(readFileSync(path, "utf8")));
}

const SLICES: Slice[] = [
  {
    name: "gate",
    shown: "gate --group time, seeds 1 to 100",
    threads: 1,
    command: (tree) => [join(tree, NATURE, "bin/gate.ts"), "--group", "time"],
    ready: (tree) => holds(tree, "bin/gate.ts", TIMED),
  },
  {
    name: "forming",
    shown: `forming --share ${SHARE}, 40 Sun disks`,
    threads: THREADS,
    command: (tree, into) => [
      join(tree, NATURE, "bin/forming.ts"),
      "--share",
      SHARE,
      "--into",
      into,
    ],
    ready: (tree) => holds(tree, "bin/forming.ts", SHARED),
  },
  {
    name: "stars",
    shown: `forming --stars --share ${SHARE}, 120 disks`,
    threads: THREADS,
    command: (tree, into) => [
      join(tree, NATURE, "bin/forming.ts"),
      "--stars",
      "--share",
      SHARE,
      "--into",
      into,
    ],
    ready: (tree) => holds(tree, "bin/forming.ts", SHARED),
  },
  {
    name: "census",
    shown: `census.sweep.ts, seeds 1 to ${CENSUS_SEEDS}`,
    threads: CENSUS_THREADS,
    command: (tree) => [import.meta.filename, "--census", tree],
    ready: (tree) => holds(tree, "test/census.ts") && holds(tree, "test/spread.ts"),
  },
];

const USE =
  `Use pnpm price [<ref>] [--with <ref>] [--rounds 2..] ` +
  `[--slices ${SLICES.map(({ name }) => name).join(",")}] [--logs <dir>], each optional.`;

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function said(args: string[]): { status: number; out: string } {
  const { status, stdout, stderr } = spawnSync("git", args, { cwd: ROOT, encoding: "utf8" });
  return { status: status ?? 1, out: (status === 0 ? stdout : stderr).trim() };
}

function commitOf(ref: string): string {
  const { status, out } = said(["rev-parse", "--verify", `${ref}^{commit}`]);
  if (status !== 0) {
    throw new Error(`${ref} names no commit: ${out}`);
  }
  return out;
}

async function census(tree: string): Promise<void> {
  const test = join(tree, NATURE, "test");
  const { spread } = (await import(pathToFileURL(join(test, "spread.ts")).href)) as {
    spread: (task: URL, name: string, seeds: number[], parts: number) => Promise<unknown[]>;
  };
  const seeds = Array.from({ length: CENSUS_SEEDS }, (_, at) => at + 1);
  await spread(pathToFileURL(join(test, "census.ts")), "censusOf", seeds, CENSUS_THREADS);
}

function meanOf(times: Timed[]): number {
  return times.reduce((sum, { seconds }) => sum + seconds, 0) / times.length;
}

function rangeOf(times: Timed[]): number {
  const seconds = times.map((one) => one.seconds);
  return (Math.max(...seconds) - Math.min(...seconds)) / meanOf(times);
}

function verdictOf({ before, after }: Priced): Verdict {
  const change = meanOf(after) / meanOf(before) - 1;
  const spread = Math.max(rangeOf(before), rangeOf(after));
  const all = [...before, ...after];
  const steal = Math.max(...all.map(({ share }) => share?.steal ?? 0));
  const told = all.some(({ code }) => code !== 0)
    ? "failed"
    : all.some(({ share }) => voided(share))
      ? "void"
      : Math.abs(change) > Math.max(NOISE_TIMES * spread, NOISE_LEAST)
        ? "beyond"
        : "within";
  return { change, spread, steal, told };
}

function signed(share: number): string {
  return `${share >= 0 ? "+" : ""}${(100 * share).toFixed(1)} %`;
}

function rowOf(cells: string[]): string {
  const [name, ...rest] = cells;
  return [name.padEnd(WIDTHS[0]), ...rest.map((one, at) => one.padStart(WIDTHS[at + 1] ?? 0))]
    .join("")
    .trimEnd();
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    census: { type: "string" },
    with: { type: "string" },
    rounds: { type: "string", default: String(ROUNDS) },
    slices: { type: "string", default: SLICES.map(({ name }) => name).join(",") },
    logs: { type: "string" },
  },
});

async function price(): Promise<void> {
  const rounds = Number(values.rounds);
  const named = values.slices.split(",").map((name) => SLICES.find((one) => one.name === name));
  const slices = named.filter((one) => one !== undefined);
  if (!(Number.isInteger(rounds) && rounds >= 2) || slices.length < named.length) {
    throw new Error(USE);
  }
  if (positionals.length > 1) {
    throw new Error(USE);
  }
  const ref = positionals[0] ?? "HEAD";
  const refs = [ref, ...(values.with === undefined ? [] : [values.with])];
  const commits = refs.map(commitOf);
  const logs =
    values.logs === undefined
      ? mkdtempSync(join(tmpdir(), "price-"))
      : resolve(process.env.INIT_CWD ?? process.cwd(), values.logs);
  mkdirSync(logs, { recursive: true });
  const holder = mkdtempSync(join(tmpdir(), "price-trees-"));
  const added: string[] = [];
  const removed = (): void => {
    for (const tree of added.splice(0)) {
      if (said(["worktree", "remove", "--force", tree]).status !== 0) {
        rmSync(tree, { recursive: true, force: true });
        said(["worktree", "prune"]);
      }
    }
    rmSync(holder, { recursive: true, force: true });
  };
  process.on("exit", removed);
  stopOnSignals(`price stopped; its worktrees removed; logs in ${logs}`);
  try {
    const trees = await Promise.all(
      commits.map(async (commit, at) => {
        const tree = join(holder, at === 0 ? "a" : "b");
        const adding = said(["worktree", "add", "--detach", tree, commit]);
        if (adding.status !== 0) {
          throw new Error(`git worktree add failed: ${adding.out}`);
        }
        added.push(tree);
        const log = join(logs, `install-${at === 0 ? "a" : "b"}.log`);
        const installed = await ran("pnpm", ["install", "--frozen-lockfile", "--offline"], {
          cwd: tree,
          log,
        });
        if (installed.code !== 0) {
          throw new Error(`pnpm install --offline failed in the worktree of ${commit}; see ${log}`);
        }
        return tree;
      }),
    );
    const changed = said(["status", "--porcelain"]).out.split("\n").filter(Boolean).length;
    const here = `this tree on ${said(["log", "-1", "--format=%h"]).out}${changed === 0 ? "" : `, ${changed} paths changed`}`;
    const sides: Side[] = [
      { name: "A", root: trees[0], told: `${ref} (${commits[0].slice(0, 7)})` },
      values.with === undefined
        ? { name: "B", root: ROOT, told: here }
        : { name: "B", root: trees[1], told: `${values.with} (${commits[1].slice(0, 7)})` },
    ];
    print(`logs in ${logs}`);
    print(sides.map(({ name, told }) => `${name}: ${told}`).join("; "));
    await priced(sides, slices, rounds, logs);
  } finally {
    removed();
  }
}

async function timed(slice: Slice, side: Side, round: number, logs: string): Promise<Timed> {
  const name = `${slice.name}-${side.name}${round}`;
  const into = join(logs, `${name}.made`);
  const { value, share } = await measured(slice.threads, () =>
    ran(process.execPath, slice.command(side.root, into), {
      cwd: join(side.root, NATURE),
      log: join(logs, `${name}.log`),
    }),
  );
  rmSync(into, { force: true });
  print(
    `${name}: ${value.code === 0 ? "" : `exit ${value.code}, see ${name}.log; `}` +
      `${value.seconds.toFixed(1)} s; ${shareLine(share)}`,
  );
  return { seconds: value.seconds, code: value.code, share };
}

async function priced(sides: Side[], asked: Slice[], rounds: number, logs: string) {
  const slices = asked.filter((slice) => sides.every(({ root }) => slice.ready(root)));
  const left = asked
    .filter((slice) => !slices.includes(slice))
    .map((slice) => {
      const unable = sides.filter(({ root }) => !slice.ready(root)).map(({ name }) => name);
      return `skipped ${slice.name}: ${unable.join(" and ")} cannot run it`;
    });
  for (const line of left) {
    print(line);
  }
  const probes: { when: string; probe: Probe }[] = [];
  const probeNow = async (when: string) => {
    const one = await probed();
    probes.push({ when, probe: one });
    print(`${when}: ${probeLine(one)}`);
  };
  await probeNow("probe before");
  const done: Priced[] = [];
  for (const slice of slices) {
    const before: Timed[] = [];
    const after: Timed[] = [];
    for (let round = 1; round <= rounds; round += 1) {
      before.push(await timed(slice, sides[0], round, logs));
      after.push(await timed(slice, sides[1], round, logs));
    }
    done.push({ slice, before, after });
  }
  await probeNow("probe after");
  const probeMean = probes.reduce((sum, { probe }) => sum + probe.seconds, 0) / probes.length;
  const runs = (times: Timed[]) => times.map(({ seconds }) => seconds.toFixed(1)).join(" ");
  const rows = done.map((one) => {
    const { change, spread, steal, told } = verdictOf(one);
    return rowOf([
      one.slice.shown,
      runs(one.before),
      runs(one.after),
      inProbes(meanOf(one.before), probeMean),
      inProbes(meanOf(one.after), probeMean),
      signed(change),
      percentOf(spread),
      percentOf(steal),
      `  ${told}`,
    ]);
  });
  const quoted = done.map((one) => {
    const { change, spread, told } = verdictOf(one);
    const [was, now] = [one.before, one.after].map((times) => meanOf(times).toFixed(1));
    return `${one.slice.name} ${was} to ${now} s, ${signed(change)}, spread ${percentOf(spread)}, ${told}`;
  });
  const summary = [
    `price of B, ${sides[1].told}, against A, ${sides[0].told}, ${rounds} rounds of A then B`,
    "",
    rowOf(["slice", "A s", "B s", "A probes", "B probes", "change", "spread", "steal"]),
    ...rows,
    "A s, B s: the seconds of each run; probes: their mean over the mean probe",
    "change: of the mean of B over that of A; spread: the larger range of A or of B over its mean",
    `steal: the most of any run; beyond: the change is more than ${NOISE_TIMES} times the spread and more than ${percentOf(NOISE_LEAST)}; void: a run had steal over ${percentOf(STEAL_VOID)}`,
    ...probes.map(({ when, probe }) => `${when}: ${probeLine(probe)}`),
    ...left,
    "",
    `Price against ${sides[0].told}, ${rounds} rounds A B: ${quoted.join("; ")}.`,
    `logs in ${logs}`,
  ];
  writeFileSync(join(logs, "summary.txt"), `${summary.join("\n")}\n`);
  print("");
  for (const line of summary) {
    print(line);
  }
  process.exitCode = done.some((one) => verdictOf(one).told === "failed") ? 1 : 0;
}

if (values.census !== undefined) {
  await census(values.census);
} else {
  await price();
}
