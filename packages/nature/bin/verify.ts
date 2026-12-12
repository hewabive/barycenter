import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { sweepsKeyNow } from "./reach.ts";
import { commitNow, commitsSince, type Kept, keptOf, keyNow, RECORDS } from "./records.ts";
import { ran, stopOnSignals } from "./spawned.ts";
import { testsFound } from "./tests.ts";

interface Threads {
  least: number;
  most: number;
}

interface Heavy extends Threads {
  name: string;
  seconds: number;
  run: (jobs: number) => Promise<void>;
}

interface Sheet {
  name: string;
  path: string;
  args: string[];
  made: (Threads & { seconds: number; jobs: boolean }) | null;
}

interface Done {
  name: string;
  code: number;
  seconds: number;
  peak: number;
}

interface Remade {
  sheet: Sheet;
  jobs: number;
  moved: string;
}

interface Timed {
  seconds: number;
  peak: number;
  commit: string;
  at: string;
}

interface Choice {
  kept: Kept | null;
  line: string;
}

const ROOT = fileURLToPath(new URL("../../../", import.meta.url));
const NATURE = fileURLToPath(new URL("../", import.meta.url));
const BUDGET = join(RECORDS, "verify.json");
const THREADS = 8;
const AT_ONCE = 2;
const LIGHT_AT_ONCE = 4;
const SWEEPS_BEHIND = 10;
const GROWN = 0.05;
const GROWN_SECONDS = 2;
const FOLDERS = ["src", "census", "test"];
const CHANGE =
  "{ git diff HEAD --binary -- . ':(exclude)docs/generated'; git ls-files --others --exclude-standard -z -- . ':(exclude)docs/generated' | xargs -0 -r sha1sum; } | sha1sum";
const MOVES_SHOWN = 20;
const GATE_GROUP = /^(\S+): \d+ rows, \d+ bounds, (\d+) moves, (\d+) out of bounds$/;
const GATE_LINE = /^ {2}(moved|out of bounds): /;
const GATE_TIMED = /^time: [\d.]+ s for \d+ systems$/m;
const GATE_ACCEPTED = /^accepted: \d+ moves$/m;
const GROUP_PASSED = /passed in \d+ s: ([\w ]+)$/gm;
const GROUP_FAILED = /failed in \d+ s: /;

const census = (seconds: number) => ({ least: 4, most: 4, seconds, jobs: true });
const forming = (seconds: number) => ({ least: 2, most: THREADS, seconds, jobs: true });

const SHEETS: Sheet[] = [
  { name: "solar", path: "docs/generated/solar.md", args: ["solar"], made: null },
  { name: "gate-sheet", path: "docs/generated/gate.md", args: ["gate", "--sheet"], made: null },
  { name: "census", path: "docs/generated/census.md", args: ["census"], made: census(300) },
  {
    name: "census-empirical",
    path: "docs/generated/census-empirical.md",
    args: ["census", "--layout", "empirical"],
    made: census(360),
  },
  { name: "forming", path: "docs/generated/forming.md", args: ["forming"], made: forming(240) },
  {
    name: "forming-stars",
    path: "docs/generated/forming-stars.md",
    args: ["forming", "--stars"],
    made: forming(600),
  },
  {
    name: "forming-ladder",
    path: "docs/generated/forming-ladder.md",
    args: ["forming", "--layout", "ladder"],
    made: forming(25),
  },
  {
    name: "forming-stars-ladder",
    path: "docs/generated/forming-stars-ladder.md",
    args: ["forming", "--layout", "ladder", "--stars"],
    made: forming(15),
  },
  {
    name: "forming-layer",
    path: "docs/generated/forming-layer.md",
    args: ["forming", "--layout", "layer"],
    made: forming(40),
  },
  {
    name: "forming-stars-layer",
    path: "docs/generated/forming-stars-layer.md",
    args: ["forming", "--layout", "layer", "--stars"],
    made: forming(25),
  },
];

const { values } = parseArgs({
  options: {
    remake: { type: "boolean", default: false },
    engines: { type: "boolean", default: false },
    fresh: { type: "boolean", default: false },
    sweeps: { type: "boolean", default: false },
    plan: { type: "boolean", default: false },
    logs: { type: "string" },
  },
});

const start = performance.now();
const done: Done[] = [];
const remade: Remade[] = [];

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function since(): string {
  return `${((performance.now() - start) / 1000).toFixed(0).padStart(5)} s`;
}

function said(args: string[]): string {
  return spawnSync("git", args, { cwd: ROOT, encoding: "utf8" }).stdout.trim();
}

function treeOf(): string {
  const changed = said(["status", "--porcelain"]).split("\n").filter(Boolean).length;
  return changed === 0 ? "clean" : `${changed} paths changed`;
}

function sha1Of(folder: string): string {
  const { stdout } = spawnSync(
    "bash",
    ["-c", `(for f in $(ls ${folder}/*.ts | sort); do echo "== $f"; cat $f; done) | sha1sum`],
    { cwd: NATURE, encoding: "utf8" },
  );
  return stdout.split(" ")[0] ?? "";
}

function changeOf(): string {
  const { stdout } = spawnSync("bash", ["-c", CHANGE], { cwd: ROOT, encoding: "utf8" });
  return stdout.split(" ")[0] ?? "";
}

function sha1s(): string[] {
  return [...FOLDERS.map(sha1Of), changeOf()];
}

function checkHeld(log: string): boolean {
  const passed = new Set([...log.matchAll(GROUP_PASSED)].flatMap(([, files]) => files.split(" ")));
  return !GROUP_FAILED.test(log) && testsFound().every((file) => passed.has(file));
}

function gateHeld(log: string): boolean {
  const groups = log.split("\n").flatMap((line) => {
    const found = GATE_GROUP.exec(line);
    return found === null ? [] : [{ moves: Number(found[2]), out: Number(found[3]) }];
  });
  const accepted = GATE_ACCEPTED.test(log);
  return (
    groups.length > 0 &&
    GATE_TIMED.test(log) &&
    groups.every(({ moves, out }) => out === 0 && (moves === 0 || accepted))
  );
}

function dated(at: string): string {
  return at.slice(0, 16).replace("T", " ");
}

function reusedLine({ passed }: Kept): string {
  return `reused: ${passed.command} passed on this tree, record ${passed.key.slice(0, 8)} of ${dated(passed.at)} UTC, ${passed.seconds.toFixed(0)} s`;
}

function reuseOf(kind: "check" | "gate", key: string, held: (log: string) => boolean): Choice {
  if (values.fresh) {
    return { kept: null, line: "runs: --fresh" };
  }
  const kept = keptOf(kind, key);
  if (kept === null) {
    return {
      kept: null,
      line: `runs: no passing record of this tree; pnpm ${kind} on it writes one`,
    };
  }
  return held(kept.log)
    ? { kept, line: reusedLine(kept) }
    : { kept: null, line: `runs: its record ${key.slice(0, 8)} has a log that does not hold` };
}

function sweepsOf(key: string): Choice {
  if (values.sweeps || values.fresh) {
    return { kept: null, line: `runs: ${values.sweeps ? "--sweeps" : "--fresh"}` };
  }
  const kept = keptOf("sweeps", key);
  if (kept === null) {
    return { kept: null, line: `runs: their reach ${key} has no passing record` };
  }
  const behind = commitsSince(kept.passed.commit);
  if (behind === null || behind >= SWEEPS_BEHIND) {
    const why = behind === null ? "is not behind HEAD" : `is ${behind} commits back`;
    return { kept: null, line: `runs: the commit of their last pass ${why}` };
  }
  return {
    kept,
    line: `skipped: their reach ${key} passed at ${dated(kept.passed.at)} UTC on ${kept.passed.commit.slice(0, 8)}, ${behind} commits back`,
  };
}

const key = keyNow();
const checkChoice = reuseOf("check", key, checkHeld);
const gateChoice = reuseOf("gate", key, gateHeld);
const sweepsChoice = sweepsOf(sweepsKeyNow());
const choices = [
  `key of this tree for records: ${key}`,
  `check ${checkChoice.line}`,
  `gate ${gateChoice.line}`,
  `sweeps ${sweepsChoice.line}`,
];
if (values.plan) {
  for (const line of choices) {
    print(line);
  }
  process.exit(0);
}

const logs =
  values.logs === undefined
    ? mkdtempSync(join(tmpdir(), "verify-"))
    : resolve(process.env.INIT_CWD ?? process.cwd(), values.logs);
mkdirSync(logs, { recursive: true });

async function pnpm(name: string, args: string[]): Promise<number> {
  print(`${since()}  started ${name}: pnpm ${args.join(" ")}`);
  const { code, seconds, peak } = await ran("pnpm", args, {
    cwd: ROOT,
    log: join(logs, `${name}.log`),
  });
  done.push({ name, code, seconds, peak });
  print(`${since()}  ${code === 0 ? "passed" : "failed"} ${name} in ${seconds.toFixed(0)} s`);
  return code;
}

async function inTurns(tasks: (() => Promise<unknown>)[], most: number): Promise<void> {
  const waiting = [...tasks];
  const work = async () => {
    for (let task = waiting.shift(); task !== undefined; task = waiting.shift()) {
      await task();
    }
  };
  await Promise.all(Array.from({ length: most }, work));
}

function scheduled(queue: Heavy[]): Promise<void> {
  const waiting = [...queue].sort((one, two) => two.seconds - one.seconds);
  let used = 0;
  let running = 0;
  return new Promise((finished) => {
    const next = () => {
      for (let at = 0; at < waiting.length && running < AT_ONCE; ) {
        const heavy = waiting[at];
        const free = THREADS - used;
        if (heavy.least > free && running > 0) {
          at += 1;
          continue;
        }
        waiting.splice(at, 1);
        const jobs = Math.min(heavy.most, Math.max(heavy.least, free));
        used += jobs;
        running += 1;
        void heavy.run(jobs).then(() => {
          used -= jobs;
          running -= 1;
          next();
        });
      }
      if (waiting.length === 0 && running === 0) {
        finished();
      }
    };
    next();
  });
}

function common(one: string[], two: string[]): number {
  let row = new Array<number>(two.length + 1).fill(0);
  for (const line of one) {
    const next = [0];
    for (const [at, other] of two.entries()) {
      next.push(line === other ? row[at] + 1 : Math.max(row[at + 1], next[at]));
    }
    row = next;
  }
  return row[two.length];
}

function movedOf(before: string | null, after: string | null): string {
  if (before === null || after === null) {
    return before === null ? "made where there was none" : "missing after it was made";
  }
  const [was, now] = [before, after].map((text) => text.split("\n").slice(1));
  const kept = common(was, now);
  const moved = Math.max(was.length, now.length) - kept;
  const head = before.split("\n")[0] === after.split("\n")[0] ? "its head kept" : "its head moved";
  return moved === 0
    ? `${head}, no other line moved`
    : `${head}, ${moved} other ${moved === 1 ? "line" : "lines"} moved`;
}

function textOf(path: string): string | null {
  const file = join(ROOT, path);
  return existsSync(file) ? readFileSync(file, "utf8") : null;
}

function remakeOf(sheet: Sheet, made: NonNullable<Sheet["made"]>): Heavy {
  return {
    name: `${sheet.name}-remake`,
    least: made.least,
    most: made.most,
    seconds: made.seconds,
    run: async (jobs) => {
      const before = textOf(sheet.path);
      await pnpm(`${sheet.name}-remake`, [...sheet.args, "--jobs", String(jobs)]);
      remade.push({ sheet, jobs, moved: movedOf(before, textOf(sheet.path)) });
      await pnpm(`${sheet.name}-recheck`, [...sheet.args, "--check"]);
    },
  };
}

function heavyOf(name: string, args: string[], threads: number, seconds: number): Heavy {
  return {
    name,
    least: threads,
    most: threads,
    seconds,
    run: async () => {
      await pnpm(name, args);
    },
  };
}

function codeOf(name: string): number | null {
  return done.findLast((one) => one.name === name)?.code ?? null;
}

function gateLines(): string[] {
  const path = join(logs, "gate.log");
  if ((codeOf("gate") === null && gateChoice.kept === null) || !existsSync(path)) {
    return [];
  }
  const lines = readFileSync(path, "utf8").split("\n");
  const groups = lines.flatMap((line) => {
    const found = GATE_GROUP.exec(line);
    return found === null ? [] : [{ moves: Number(found[2]), out: Number(found[3]) }];
  });
  if (groups.length === 0) {
    return ["gate: no rows read; see gate.log"];
  }
  const moves = groups.reduce((sum, { moves }) => sum + moves, 0);
  const out = groups.reduce((sum, { out }) => sum + out, 0);
  const listed = lines.filter((line) => GATE_LINE.test(line));
  return [
    `gate: ${moves} moves, ${out} out of bounds${GATE_ACCEPTED.test(lines.join("\n")) ? ", accepted" : ""}`,
    ...listed.slice(0, MOVES_SHOWN),
    ...(listed.length > MOVES_SHOWN
      ? [`  and ${listed.length - MOVES_SHOWN} more in gate.log`]
      : []),
  ];
}

function budgetOf(): Record<string, Timed> {
  try {
    return JSON.parse(readFileSync(BUDGET, "utf8")) as Record<string, Timed>;
  } catch {
    return {};
  }
}

function rowOf(name: string, exit: string, seconds: number, peak: string, note: string): string {
  const last = budget[name];
  const grown = last === undefined ? 0 : seconds - last.seconds;
  const change =
    last === undefined || last.seconds === 0
      ? ""
      : `${((100 * grown) / last.seconds).toFixed(0)} %`;
  const over =
    note === "" && last !== undefined && grown > GROWN * last.seconds && grown > GROWN_SECONDS;
  return [
    name.padEnd(28),
    exit.padStart(5),
    seconds.toFixed(0).padStart(9),
    (last === undefined ? "" : last.seconds.toFixed(0)).padStart(9),
    change.padStart(8),
    peak.padStart(9),
    `  ${over ? "over 5 %" : note}`,
  ]
    .join("")
    .trimEnd();
}

const budget = budgetOf();
stopOnSignals(`verify stopped; logs in ${logs}`);
print(`logs in ${logs}`);
for (const line of choices) {
  print(line);
}
const commit = said(["log", "-1", "--format=%h %s"]);
const treeBefore = treeOf();
const before = sha1s();
for (const [name, choice] of [
  ["check", checkChoice],
  ["gate", gateChoice],
] as const) {
  if (choice.kept !== null) {
    writeFileSync(join(logs, `${name}.log`), choice.kept.log);
  }
}

await inTurns(
  SHEETS.map((sheet) => () => pnpm(`${sheet.name}-check`, [...sheet.args, "--check"])),
  LIGHT_AT_ONCE,
);
const stale = SHEETS.filter((sheet) => codeOf(`${sheet.name}-check`) !== 0);
if (values.remake) {
  for (const sheet of stale.filter(({ made }) => made === null)) {
    const was = textOf(sheet.path);
    await pnpm(`${sheet.name}-remake`, sheet.args);
    remade.push({ sheet, jobs: 0, moved: movedOf(was, textOf(sheet.path)) });
    await pnpm(`${sheet.name}-recheck`, [...sheet.args, "--check"]);
  }
}
await scheduled([
  ...(checkChoice.kept === null ? [heavyOf("check", ["check"], THREADS, 455)] : []),
  ...(sweepsChoice.kept === null ? [heavyOf("sweeps", ["sweeps"], THREADS, 720)] : []),
  ...(gateChoice.kept === null ? [heavyOf("gate", ["gate"], 6, 135)] : []),
  ...(values.engines ? [heavyOf("engines", ["engines"], 3, 720)] : []),
  ...(values.remake
    ? stale.flatMap((sheet) => (sheet.made === null ? [] : [remakeOf(sheet, sheet.made)]))
    : []),
]);
await pnpm("docs", ["run", "docs"]);

const after = sha1s();
const changed = after.some((sha1, at) => sha1 !== before[at]);
const failed = [
  ...["check", "sweeps", "gate", "docs", "engines"].filter((name) => (codeOf(name) ?? 0) !== 0),
  ...SHEETS.filter((sheet) =>
    remade.some((one) => one.sheet === sheet)
      ? codeOf(`${sheet.name}-remake`) !== 0 || codeOf(`${sheet.name}-recheck`) !== 0
      : codeOf(`${sheet.name}-check`) !== 0,
  ).map((sheet) => sheet.name),
  ...(changed ? ["the code changed while it ran"] : []),
];
const reused = [
  { name: "check", choice: checkChoice },
  { name: "gate", choice: gateChoice },
  { name: "sweeps", choice: sweepsChoice },
].flatMap(({ name, choice }) => (choice.kept === null ? [] : [{ name, kept: choice.kept }]));
const minutes = ((performance.now() - start) / 60000).toFixed(1);
const summary = [
  `commit ${commit}`,
  `tree ${treeBefore} at the start, ${treeOf()} at the end`,
  ...FOLDERS.map((folder, at) => `sha1 of nature ${folder}/*.ts: ${before[at]}`),
  `sha1 of the change from HEAD but docs/generated: ${before[FOLDERS.length]}`,
  changed
    ? `the code changed while it ran: ${[...FOLDERS, "change"].map((folder, at) => `${folder} ${after[at]}`).join(", ")}`
    : "the same four sha1s at the end",
  ...choices,
  ...gateLines(),
  ...(values.engines ? [] : ["engines: not run; --engines runs them"]),
  "",
  `${"command".padEnd(28)}${"exit".padStart(5)}${"seconds".padStart(9)}${"last".padStart(9)}${"change".padStart(8)}${"peak MB".padStart(9)}`,
  ...done.map(({ name, code, seconds, peak }) =>
    rowOf(name, String(code), seconds, peak > 0 ? peak.toFixed(0) : "", ""),
  ),
  ...reused.map(({ name, kept }) =>
    rowOf(
      name,
      "0",
      kept.passed.seconds,
      "",
      `${name === "sweeps" ? "skipped" : "reused"}, record ${kept.passed.key.slice(0, 8)} of ${dated(kept.passed.at)} UTC`,
    ),
  ),
  `last: the seconds of the last passing verify that ran each, verify.json in ${RECORDS}`,
  "",
  ...(remade.length === 0
    ? [
        stale.length > 0 && !values.remake
          ? `not current: ${stale.map(({ path }) => path).join(", ")}; --remake makes them again`
          : "no sheet remade",
      ]
    : remade.map(
        ({ sheet, jobs, moved }) =>
          `remade ${sheet.path}${jobs > 0 ? ` with --jobs ${jobs}` : ""}: ${moved}`,
      )),
  `logs in ${logs}`,
  `verify ${failed.length === 0 ? "passed" : "failed"} in ${minutes} minutes${failed.length === 0 ? "" : `: ${failed.join("; ")}`}`,
];
writeFileSync(join(logs, "summary.txt"), `${summary.join("\n")}\n`);
if (failed.length === 0) {
  const at = new Date().toISOString();
  const now = commitNow();
  const timed = Object.fromEntries(
    done.map(({ name, seconds, peak }) => [name, { seconds, peak, commit: now, at }]),
  );
  mkdirSync(RECORDS, { recursive: true });
  writeFileSync(BUDGET, `${JSON.stringify({ ...budget, ...timed }, null, 2)}\n`);
}
print("");
for (const line of summary) {
  print(line);
}
process.exitCode = failed.length === 0 ? 0 : 1;
