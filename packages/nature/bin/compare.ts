import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { availableParallelism, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { setTimeout as paused } from "node:timers/promises";
import { parseArgs } from "node:util";
import type { Worker } from "node:worker_threads";
import { detailKey } from "../census/detailed.ts";
import { acceptedLines, acceptedOf, judgedOf } from "../census/held.ts";
import {
  APART_AIR,
  APART_HEAT,
  type Change,
  changesOf,
  DETAIL_SYSTEMS,
  DETAILS,
  keyedOf,
  movedOf,
  OXYGEN_LEAST,
  type Read,
  type Reads,
  SETTLING,
  type Sets,
  SPLITS,
  type Split,
  setsOf,
  UNSETTLED_HEAT,
} from "../census/settled.ts";
import { CAUSES, type Found, spikedKey, turnedKey } from "../census/turned.ts";
import type { LaidFrom } from "../src/index.ts";
import { baseIn, baseKept, codeAt, codeHere, type Laying, sharedRecords } from "./bases.ts";
import type { Done, Task } from "./compared.ts";
import { heldNow, heldWritten } from "./held.ts";
import { measured, momentNow, shareLine, shareOf } from "./machine.ts";
import { ROOT } from "./records.ts";
import { stopOnSignals } from "./spawned.ts";
import { totalsOf } from "./totals.ts";
import { watchedWorker } from "./watch.ts";

interface Side {
  name: "A" | "B";
  root: string;
  told: string;
  code: string | null;
}

interface Layer {
  layout: LaidFrom;
  seeds: [number, number];
  details: number[];
}

type Laid = Map<LaidFrom, Reads[]>;

type Watched = Map<LaidFrom, Found[][]>;

interface Made {
  laid: Laid;
  watched: Watched;
}

type Known = Map<string, Map<number, Laying>>;

const EMPIRICAL_SEEDS: [number, number] = [1, 1500];
const FREE_WINDOW = 1000;
const BAR = 1e5;
const SEEDS = /^(\d+)-(\d+)$/;
const WORKER = new URL("./compared.ts", import.meta.url);
const USE =
  "Use pnpm compare <ref> [--empirical] [--seeds a-b] [--details 1,2,4] [--threads n] [--out <file>] [--fresh] [--accept] [--rise <cause>] [--quiet], each but the ref optional; --fresh lays both trees anew; --quiet prints the totals alone, and --out still keeps each body; --accept and --rise only with the seeds and details of the census.";
const SAID: Record<Split, string> = {
  heat: `more than ${APART_HEAT} K apart`,
  class: "of another class",
  life: "holding life at one alone",
  oxygen: `with oxygen more than ${APART_AIR} times apart, less than ${OXYGEN_LEAST / BAR} bar counting as that`,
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
    fresh: { type: "boolean", default: false },
    accept: { type: "boolean", default: false },
    rise: { type: "string" },
    quiet: { type: "boolean", default: false },
  },
});

const seedsSaid = SEEDS.exec(values.seeds);
const seeds: [number, number] =
  seedsSaid === null ? [0, 0] : [Number(seedsSaid[1]), Number(seedsSaid[2])];
const details = [...new Set(values.details.split(",").map(Number))].sort((one, two) => one - two);
const threadsAsked = values.threads === undefined ? null : Number(values.threads);
const heldLaid =
  seeds[0] === 1 && seeds[1] === DETAIL_SYSTEMS && details.join(",") === DETAILS.join(",");
const accepting = values.accept || values.rise !== undefined;
if (
  (accepting && !heldLaid) ||
  (values.rise !== undefined && values.rise.trim() === "") ||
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
const RECORDS_SHARED = sharedRecords();
const reading = (layout: LaidFrom, detail: number) => `${layout} ${detail}`;

function seedsIn({ seeds: [first, last] }: Layer): number[] {
  return Array.from({ length: last - first + 1 }, (_, at) => first + at);
}

function knownOf(code: string | null): Known {
  return new Map(
    layers.flatMap(({ layout, details: asked }) =>
      asked.map((detail) => [
        reading(layout, detail),
        code === null || values.fresh
          ? new Map<number, Laying>()
          : baseIn(RECORDS_SHARED, { code, layout, detail }),
      ]),
    ),
  );
}

function tasksOf(known: Known): Task[] {
  return layers.flatMap((layer) =>
    seedsIn(layer).flatMap((seed) => {
      const { layout, details: asked } = layer;
      const lacking = asked.filter((detail) => !known.get(reading(layout, detail))?.has(seed));
      return lacking.length === 0 ? [] : [{ seed, layout, details: lacking }];
    }),
  );
}

function keptBy(code: string, done: Done[]): void {
  for (const { layout, details: asked } of layers) {
    for (const detail of asked) {
      const laid = new Map(
        done.flatMap((one) => {
          const at = one.layout === layout ? one.details.indexOf(detail) : -1;
          return at < 0 ? [] : [[one.seed, { reads: one.reads[at], found: one.found[at] }]];
        }),
      );
      if (laid.size > 0) {
        baseKept(RECORDS_SHARED, { code, layout, detail }, laid);
      }
    }
  }
}

function madeOf(known: Known, done: Done[]): Made {
  for (const { seed, layout, details: asked, reads, found } of done) {
    for (const [at, detail] of asked.entries()) {
      known.get(reading(layout, detail))?.set(seed, { reads: reads[at], found: found[at] });
    }
  }
  const of = (layer: Layer, detail: number) =>
    seedsIn(layer).flatMap((seed) => {
      const one = known.get(reading(layer.layout, detail))?.get(seed);
      return one === undefined ? [] : [one];
    });
  return {
    laid: new Map(
      layers.map((layer) => [
        layer.layout,
        layer.details.map((detail) => keyedOf(of(layer, detail).flatMap(({ reads }) => reads))),
      ]),
    ),
    watched: new Map(
      layers.map((layer) => [
        layer.layout,
        layer.details.map((detail) => of(layer, detail).flatMap(({ found }) => found)),
      ]),
    ),
  };
}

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

async function laidOn(root: string, tasks: Task[], threads: number): Promise<Done[]> {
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
  return done;
}

function foundKey({ row, seed, name }: Found): string {
  return `${row} ${seed} ${name}`;
}

function turnLines(sides: Side[], watched: Watched[], layer: Layer): string[] {
  const found = watched.map((each) => each.get(layer.layout) as Found[][]);
  const rows = (detail: number) => [
    turnedKey(detail),
    ...CAUSES.map((cause) => spikedKey(cause, detail)),
  ];
  const width = 9;
  const cell = (value: string | number) => String(value).padStart(width);
  return [
    `On each tree, ${layer.layout} layout, seeds ${layer.seeds.join(" to ")}: bodies whose past turns at two steps in a row, and spiked after 10 million years for each cause (census/turned.ts, issue #530)`,
    `  ${"tree".padEnd(6)}${layer.details.flatMap((detail) => ["turned", ...CAUSES].map((word) => cell(`${word}-${detail}`))).join("")}`,
    ...sides.map(
      (side, at) =>
        `  ${side.name.padEnd(6)}${layer.details
          .flatMap((detail, index) =>
            rows(detail).map((row) =>
              cell(found[at][index].filter((one) => one.row === row).length),
            ),
          )
          .join("")}`,
    ),
    ...layer.details.flatMap((_, index) => {
      const [one, two] = found.map(
        (each) => new Map(each[index].map((entry) => [foundKey(entry), entry])),
      );
      const { entered, left } = movedOf(new Set(one.keys()), new Set(two.keys()));
      return [
        ...entered.map((key) => {
          const entry = two.get(key) as Found;
          return `    entered: \`${entry.row}\` ${entry.line}`;
        }),
        ...left.map((key) => {
          const entry = one.get(key) as Found;
          return `    left: \`${entry.row}\` ${entry.line}`;
        }),
      ];
    }),
  ];
}

function heldLines(reads: Reads[], found: Found[][], layer: Layer): string[] {
  if (layer.layout !== "process" || !heldLaid) {
    return [];
  }
  const sets = setsOf(reads);
  const counts = Object.fromEntries([
    [detailKey("lone"), sets.lone.size],
    ...SPLITS.map((split) => [detailKey(split), sets[split]?.size ?? 0]),
    ...layer.details.flatMap((detail, index) =>
      [turnedKey(detail), ...CAUSES.map((cause) => spikedKey(cause, detail))].map((row) => [
        row,
        found[index].filter((one) => one.row === row).length,
      ]),
    ),
  ]);
  const held = heldNow();
  const { rose, slack } = judgedOf(counts, held);
  if (!accepting) {
    return [
      "Held in packages/nature/docs/held.json, against B:",
      ...[...rose, ...slack].map((line) => `  ${line}`),
      ...(rose.length > 0 ? ["  --rise <cause> takes a rise with its cause, --accept a fall"] : []),
      ...(rose.length === 0 && slack.length === 0 ? ["  every count as held"] : []),
    ];
  }
  const accepted = acceptedOf(counts, held, values.rise ?? null);
  const written = accepted.refused.length === 0;
  if (written) {
    heldWritten(accepted.held);
  } else {
    process.exitCode = 1;
  }
  return [
    "Held in packages/nature/docs/held.json, against B:",
    ...acceptedLines(accepted, written).map((line) => `  ${line}`),
  ];
}

function bodyOf(read: Read): string {
  return `seed ${read.seed} ${read.name}`;
}

function heatOf(read: Read): string {
  return `${read.heat.toFixed(1)} K`;
}

function barsOf(pressure: number): string {
  return `${Number((pressure / BAR).toPrecision(3))} bar`;
}

function airOf(read: Read): string {
  return barsOf(read.air);
}

function stateOf(read: Read, split: Split): string {
  const said = `${read.kind} ${heatOf(read)}`;
  return split === "life"
    ? `${said} ${read.living ? "with" : "without"} life`
    : split === "oxygen"
      ? `${said}, ${barsOf(read.oxygen)} of oxygen`
      : said;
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

function traceOf(reads: Reads[], key: string, layer: Layer, count: number, split: Split): string {
  return layer.details
    .slice(0, count)
    .map((detail, at) => {
      const read = reads[at].get(key);
      return `d${detail} ${read === undefined ? "none" : stateOf(read, split)}`;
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
        `    ${word}: ${named(key)}; A ${traceOf(reads[0], key, layer, count, split)}; B ${traceOf(reads[1], key, layer, count, split)}`;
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
  const treeAdded = (): void => {
    const adding = said(["worktree", "add", "--detach", tree, commit]);
    if (adding.status !== 0) {
      throw new Error(`git worktree add failed: ${adding.out}`);
    }
    added = true;
  };
  try {
    const threads = threadsAsked ?? (await threadsFree());
    const changed = said(["status", "--porcelain"]).out.split("\n").filter(Boolean).length;
    const sides: Side[] = [
      {
        name: "A",
        root: tree,
        told: `${ref} (${commit.slice(0, 7)})`,
        code: codeAt(commit),
      },
      {
        name: "B",
        root: ROOT,
        told: `this tree on ${said(["log", "-1", "--format=%h"]).out}${changed === 0 ? "" : `, ${changed} paths changed`}`,
        code: codeHere(),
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
    const watched: Watched[] = [];
    for (const side of sides) {
      const known = knownOf(side.code);
      const taken = [...known.values()].reduce((sum, { size }) => sum + size, 0);
      const tasks = tasksOf(known);
      const lacked = tasks.reduce((sum, { details: asked }) => sum + asked.length, 0);
      if (tasks.length > 0 && side.root === tree) {
        treeAdded();
      }
      const { value, seconds, share } = await measured(threads, () =>
        laidOn(side.root, tasks, threads),
      );
      const unchanged = side.root === tree || codeHere() === side.code;
      if (side.code !== null && tasks.length > 0 && unchanged) {
        keptBy(side.code, value);
      }
      const made = madeOf(known, value);
      laid.push(made.laid);
      watched.push(made.watched);
      const line = `${side.name}: ${
        lacked === 0
          ? "no system laid"
          : `${lacked} readings of a system laid in ${seconds.toFixed(1)} s; ${shareLine(share)}`
      }; ${taken === 0 ? "none" : taken} taken from ${RECORDS_SHARED}`;
      lines.push(line);
      print(line);
    }
    const report = layers.flatMap((layer) => [
      "",
      ...betweenLines(sides, laid, layer),
      ...eachLines(sides, laid, layer),
      ...turnLines(sides, watched, layer),
      ...heldLines(
        laid[1].get(layer.layout) as Reads[],
        watched[1].get(layer.layout) as Found[][],
        layer,
      ),
    ]);
    for (const line of values.quiet ? totalsOf(report) : report) {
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
