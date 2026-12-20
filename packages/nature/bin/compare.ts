import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { availableParallelism, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { setTimeout as paused } from "node:timers/promises";
import { parseArgs } from "node:util";
import type { Worker } from "node:worker_threads";
import {
  APART_AIR,
  APART_HEAT,
  type Change,
  changesOf,
  DETAIL_SYSTEMS,
  DETAILS,
  keyedOf,
  movedOf,
  type Read,
  type Reads,
  SETTLING,
  type Sets,
  SPLITS,
  type Split,
  setsOf,
  UNSETTLED_HEAT,
} from "../census/settled.ts";
import type { LaidFrom } from "../src/index.ts";
import type { Done, Task } from "./compared.ts";
import { measured, momentNow, shareLine, shareOf } from "./machine.ts";
import { ROOT } from "./records.ts";
import { ran, stopOnSignals } from "./spawned.ts";
import { watchedWorker } from "./watch.ts";

interface Side {
  name: "A" | "B";
  root: string;
  told: string;
}

interface Layer {
  layout: LaidFrom;
  seeds: [number, number];
  details: number[];
}

type Laid = Map<LaidFrom, Reads[]>;

const EMPIRICAL_SEEDS: [number, number] = [1, 1500];
const FREE_WINDOW = 1000;
const BAR = 1e5;
const SEEDS = /^(\d+)-(\d+)$/;
const WORKER = new URL("./compared.ts", import.meta.url);
const USE =
  "Use pnpm compare <ref> [--empirical] [--seeds a-b] [--details 1,2,4] [--threads n] [--out <file>], each but the ref optional.";
const SAID: Record<Split, string> = {
  heat: `more than ${APART_HEAT} K apart`,
  class: "of another class",
  unsettled: "unsettled",
};

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    empirical: { type: "boolean", default: false },
    seeds: { type: "string", default: `1-${DETAIL_SYSTEMS}` },
    details: { type: "string", default: DETAILS.join(",") },
    threads: { type: "string" },
    out: { type: "string" },
  },
});

const seedsSaid = SEEDS.exec(values.seeds);
const seeds: [number, number] =
  seedsSaid === null ? [0, 0] : [Number(seedsSaid[1]), Number(seedsSaid[2])];
const details = [...new Set(values.details.split(",").map(Number))].sort((one, two) => one - two);
const threadsAsked = values.threads === undefined ? null : Number(values.threads);
if (
  positionals.length !== 1 ||
  !(seeds[0] >= 1 && seeds[1] >= seeds[0]) ||
  details.length === 0 ||
  !details.every((detail) => Number.isFinite(detail) && detail >= 1) ||
  (threadsAsked !== null && !(Number.isInteger(threadsAsked) && threadsAsked >= 1))
) {
  throw new Error(USE);
}

const layers: Layer[] = [
  { layout: "process", seeds, details },
  ...(values.empirical
    ? [{ layout: "empirical" as const, seeds: EMPIRICAL_SEEDS, details: [1] }]
    : []),
];
const tasks: Task[] = layers.flatMap(({ layout, seeds: [first, last], details: asked }) =>
  Array.from({ length: last - first + 1 }, (_, at) => ({
    seed: first + at,
    layout,
    details: asked,
  })),
);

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

async function threadsFree(): Promise<number> {
  const start = momentNow();
  await paused(FREE_WINDOW);
  const share = shareOf(start, momentNow(), 0);
  const processors = availableParallelism();
  return share === null
    ? processors
    : Math.max(1, Math.min(processors, Math.round(share.processors - share.busy)));
}

async function laidOn(root: string, threads: number): Promise<Laid> {
  const waiting = [...tasks];
  const done: Done[] = [];
  const workers: Worker[] = Array.from({ length: Math.min(threads, tasks.length) }, () =>
    watchedWorker(WORKER, root),
  );
  try {
    await Promise.all(
      workers.map(
        (worker) =>
          new Promise<void>((finished, failed) => {
            const next = () => {
              const task = waiting.shift();
              if (task === undefined) {
                finished();
              } else {
                worker.postMessage(task);
              }
            };
            worker.on("message", (one: Done) => {
              done.push(one);
              next();
            });
            worker.once("error", failed);
            next();
          }),
      ),
    );
  } finally {
    await Promise.all(workers.map((worker) => worker.terminate()));
  }
  done.sort((one, two) => one.seed - two.seed);
  return new Map(
    layers.map(({ layout, details: asked }) => [
      layout,
      asked.map((_, at) =>
        keyedOf(done.filter((one) => one.layout === layout).flatMap(({ reads }) => reads[at])),
      ),
    ]),
  );
}

function bodyOf(read: Read): string {
  return `seed ${read.seed} ${read.name}`;
}

function heatOf(read: Read): string {
  return `${read.heat.toFixed(1)} K`;
}

function airOf(read: Read): string {
  return `${Number((read.air / BAR).toPrecision(3))} bar`;
}

function changeLines(changes: Change[], said: string, shown: (read: Read) => string): string[] {
  return changes.map(
    ({ one, two }) => `    ${said}: ${bodyOf(one)}, ${shown(one)} on A, ${shown(two)} on B`,
  );
}

function betweenLines(sides: Side[], laid: Laid[], layer: Layer): string[] {
  const [one, two] = laid.map((each) => each.get(layer.layout) as Reads[]);
  return [
    `Between the trees, ${layer.layout} layout, seeds ${layer.seeds.join(" to ")}:`,
    ...layer.details.flatMap((detail, at) => {
      const changes = changesOf(one[at], two[at]);
      const alone = (keys: string[], side: Side, reads: Reads) =>
        keys.map((key) => `    on ${side.name} alone: ${bodyOf(reads.get(key) as Read)}`);
      return [
        `  detail ${detail}: ${changes.both} bodies on both, ${changes.one.length} on A alone, ${changes.two.length} on B alone; ` +
          `${changes.class.length} of another class, ${changes.heat.length} more than ${APART_HEAT} K apart, ` +
          `${changes.air.length} with air more than ${APART_AIR} times apart`,
        ...changeLines(changes.class, "class", (read) => `${read.kind} at ${heatOf(read)}`),
        ...changeLines(changes.heat, "heat", (read) => `${heatOf(read)}, ${read.kind}`),
        ...changeLines(changes.air, "air", (read) => `${airOf(read)}, ${read.kind}`),
        ...alone(changes.one, sides[0], one[at]),
        ...alone(changes.two, sides[1], two[at]),
      ];
    }),
  ];
}

function traceOf(reads: Reads[], key: string, layer: Layer, count: number): string {
  return layer.details
    .slice(0, count)
    .map((detail, at) => {
      const read = reads[at].get(key);
      return `d${detail} ${read === undefined ? "none" : `${read.kind} ${heatOf(read)}`}`;
    })
    .join(", ");
}

function eachLines(sides: Side[], laid: Laid[], layer: Layer): string[] {
  const [first, second, third] = layer.details;
  if (second === undefined) {
    return [];
  }
  const reads = laid.map((each) => each.get(layer.layout) as Reads[]);
  const sets = reads.map(setsOf);
  const named = (key: string) => {
    const read = reads.map((each) => each[0].get(key) ?? each[1].get(key)).find(Boolean);
    return read === undefined ? key : bodyOf(read);
  };
  const width = 11;
  const cell = (value: string | number) => String(value).padStart(width);
  const columns = ["bodies", "lone", ...SPLITS];
  const splits = SPLITS.filter((split) => sets.every((one) => one[split] !== null));
  return [
    `On each tree, ${layer.layout} layout, seeds ${layer.seeds.join(" to ")}: detail ${first} against ${second} (issue #45)` +
      `${third === undefined ? "" : `, unsettled with detail ${third}: heat more than ${UNSETTLED_HEAT} K from that at ${second} and further from it than ${SETTLING} of the gap between ${first} and ${second}, or another class or none at ${third}`}`,
    `  ${"tree".padEnd(6)}${columns.map(cell).join("")}`,
    ...sides.map(
      (side, at) =>
        `  ${side.name.padEnd(6)}${columns.map((column) => cell(sets[at][column as keyof Sets]?.size ?? "-")).join("")}`,
    ),
    ...splits.flatMap((split) => {
      const { entered, left } = movedOf(
        sets[0][split] as Set<string>,
        sets[1][split] as Set<string>,
      );
      const count = split === "unsettled" ? 3 : 2;
      const shown = (word: string) => (key: string) =>
        `    ${word}: ${named(key)}; A ${traceOf(reads[0], key, layer, count)}; B ${traceOf(reads[1], key, layer, count)}`;
      return [
        `  ${SAID[split]}: ${entered.length} entered and ${left.length} left on B`,
        ...entered.map(shown("entered")),
        ...left.map(shown("left")),
      ];
    }),
  ];
}

async function compare(): Promise<void> {
  const [ref] = positionals;
  const commit = commitOf(ref);
  const holder = mkdtempSync(join(tmpdir(), "compare-"));
  const tree = join(holder, "a");
  let added = false;
  const removed = (): void => {
    if (added && said(["worktree", "remove", "--force", tree]).status !== 0) {
      rmSync(tree, { recursive: true, force: true });
      said(["worktree", "prune"]);
    }
    added = false;
    rmSync(holder, { recursive: true, force: true });
  };
  process.on("exit", removed);
  stopOnSignals("compare stopped; its worktree removed", removed);
  try {
    const adding = said(["worktree", "add", "--detach", tree, commit]);
    if (adding.status !== 0) {
      throw new Error(`git worktree add failed: ${adding.out}`);
    }
    added = true;
    const installed = await ran("pnpm", ["install", "--frozen-lockfile", "--offline"], {
      cwd: tree,
    });
    if (installed.code !== 0) {
      throw new Error(
        `pnpm install --offline failed in the worktree of ${commit}:\n${installed.told}`,
      );
    }
    const threads = threadsAsked ?? (await threadsFree());
    const changed = said(["status", "--porcelain"]).out.split("\n").filter(Boolean).length;
    const sides: Side[] = [
      { name: "A", root: tree, told: `${ref} (${commit.slice(0, 7)})` },
      {
        name: "B",
        root: ROOT,
        told: `this tree on ${said(["log", "-1", "--format=%h"]).out}${changed === 0 ? "" : `, ${changed} paths changed`}`,
      },
    ];
    const lines = [
      `compare: A ${sides[0].told}; B ${sides[1].told}`,
      `laid: ${layers.map(({ layout, seeds: [first, last], details: asked }) => `${layout} layout, seeds ${first} to ${last}, detail ${asked.join(", ")}`).join("; ")}; each seed's details one after another in a thread, on ${threads} threads`,
    ];
    for (const line of lines) {
      print(line);
    }
    const laid: Laid[] = [];
    for (const side of sides) {
      const { value, seconds, share } = await measured(threads, () => laidOn(side.root, threads));
      laid.push(value);
      const line = `${side.name}: laid in ${seconds.toFixed(1)} s; ${shareLine(share)}`;
      lines.push(line);
      print(line);
    }
    const report = layers.flatMap((layer) => [
      "",
      ...betweenLines(sides, laid, layer),
      ...eachLines(sides, laid, layer),
    ]);
    for (const line of report) {
      print(line);
    }
    if (values.out !== undefined) {
      const out = resolve(process.env.INIT_CWD ?? process.cwd(), values.out);
      writeFileSync(out, `${[...lines, ...report].join("\n")}\n`);
      print(`written to ${out}`);
    }
  } finally {
    removed();
  }
}

await compare();
