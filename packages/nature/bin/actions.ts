import { spawn, spawnSync } from "node:child_process";
import {
  appendFileSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
import { setTimeout as paused } from "node:timers/promises";
import { parseArgs } from "node:util";
import { acceptedOf, type Golden } from "../gate/compare.ts";
import { asked, ghRan, passing } from "./asked.ts";
import { basePlaced, basesIn, sharedRecords } from "./bases.ts";
import { SLOW_SECONDS, slowIn } from "./bounds.ts";
import { IS_CARRIED, NOT_CARRIED, SNAPSHOT_ON, TRIED } from "./carried.ts";
import { type Cut, dearLines, unevenLines } from "./even.ts";
import { type GateFound, goldenText } from "./golden.ts";
import {
  BODIES,
  COSTS_PATH,
  carriedBy,
  carryOf,
  costsAfter,
  costsNow,
  costsText,
  EMPIRICAL,
  examplesStale,
  fileCostsOf,
  type Job,
  type Kind,
  kindsOf,
  leftOf,
  onlyOf,
  planOf,
  type Result,
  SETUP,
  SHARED,
  SHEETS,
  type SlowSeeds,
  STAGES,
  slowSeedsIn,
  TWICE,
  uncarried,
} from "./jobs.ts";
import { GATE, keyedOf, treeNow } from "./keys.ts";
import { listsIn, livesIn, livesKept, livesLine } from "./lives.ts";
import { namedIn } from "./named.ts";
import { flaggedIn } from "./picked.ts";
import { type Branch, branchOf } from "./pushed.ts";
import { sweepsKeyNow, sweepsKeyOf, sweepsReach } from "./reach.ts";
import {
  EXAMPLES_PATH,
  GOLDEN_PATH,
  gateStanding,
  NOT_WHOLE,
  type Passed,
  RECORDS,
  ROOT,
  recorded,
  sweepsStanding,
} from "./records.ts";
import { heldTo, type Resumed, resumedOf, runIdOf } from "./resumed.ts";
import { timesReused } from "./reused.ts";
import { ran } from "./spawned.ts";
import { spentIn } from "./spent.ts";
import { lanesFound } from "./sweeps.ts";
import { STAYING } from "./tests.ts";
import { checkUnitsNow, partsLine, partsRecorded, standingNow } from "./units.ts";
import { type Look, watchedTo } from "./watching.ts";

type Keys = Map<string, string>;

interface Taken {
  parent: string;
  tree: string;
  changed: string[];
  keys: Keys;
  sweeps: { head: string; key: string };
}

interface Made {
  job: string;
  path: string;
  text: string;
}

interface Accepted {
  golden: string | null;
  moves: number;
  refused: boolean;
  told: string[];
}

interface Snapshot extends Taken {
  commit: string;
}

interface Stepped {
  name: string;
  startedAt: string;
  completedAt: string;
}

interface Worked {
  name: string;
  conclusion: string;
  startedAt: string;
  completedAt: string;
  steps: Stepped[];
}

interface Begun {
  url: string;
  attempt: number;
}

interface Viewed {
  conclusion: string;
  createdAt: string;
  jobs: Worked[];
}

interface Left {
  name: string;
  why: string;
}

interface Standing {
  left: Left[];
  carry: Left[];
}

interface Row {
  start: number;
  cells: string[];
}

const WORKFLOW = ".github/workflows/checks.yml";
const PINNED = /^ {2}NODE: ([\d.]+)$/m;
const NAMED = /^[\w.-]+$/;
const TRAILER = "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>";
const FOUND_TRIES = 40;
const FOUND_PAUSE = 3000;
const DOWNLOAD_TRIES = 4;
const DOWNLOAD_PAUSE = 10000;
const STEP = "Run";
const UNSHOWN = ["plan", "begun", "paced"];
const GATE_GROUP = /^(\S+): \d+ rows, \d+ bounds, (\d+) moves, (\d+) out of bounds$/gm;
const GATE_LINE = /^ {2}(moved|out of bounds|apart|slack): /;
const SHEET = "packages/nature/bin/gate.ts";
const YARDSTICK = "packages/nature/bin/yardstick.ts";
const DATA = "-data";
const TOLD = /^(?:flawed|broken|known|near|ended|rose|slack): .*$/gm;
const COUNTED = ["census", EMPIRICAL, TWICE];
const STOPPED = 130;
const SECOND = 1000;

const { values } = parseArgs({
  options: {
    name: { type: "string" },
    only: { type: "string", default: "" },
    stale: { type: "boolean", default: false },
    write: { type: "boolean", default: false },
    accept: { type: "string" },
    bodies: { type: "boolean", default: false },
    whole: { type: "boolean", default: false },
    out: { type: "string" },
    take: { type: "string" },
  },
});

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function said(command: string, args: string[], input?: string, env?: NodeJS.ProcessEnv): string {
  const { status, stdout, stderr } = spawnSync(command, args, {
    cwd: ROOT,
    encoding: "utf8",
    input,
    env: { ...process.env, ...env },
    maxBuffer: 1 << 26,
  });
  if (status !== 0) {
    throw new Error(`${command} ${args.join(" ")} failed: ${stderr.trim()}`);
  }
  return stdout.trim();
}

function gh(args: string[]): Promise<string> {
  return asked(`gh ${args.slice(0, 3).join(" ")}`, () => ghRan(args, ROOT), { print });
}

function keysNow(overrides: ReadonlyMap<string, Buffer> = new Map()): Keys {
  const tree = treeNow(overrides);
  return new Map(
    [...checkUnitsNow(tree).flatMap((unit) => [unit, ...(unit.parts ?? [])]), GATE].map((unit) => [
      unit.name,
      keyedOf(unit, tree).key,
    ]),
  );
}

function sameKeys(one: Keys, two: Keys): boolean {
  return one.size === two.size && [...one].every(([name, key]) => two.get(name) === key);
}

function takenNow(): Taken {
  const parent = said("git", ["rev-parse", "HEAD"]);
  const scratch = mkdtempSync(join(tmpdir(), "actions-index-"));
  const index = join(scratch, "index");
  const own = resolve(ROOT, said("git", ["rev-parse", "--git-path", "index"]));
  if (existsSync(own)) {
    copyFileSync(own, index);
  }
  try {
    const keys = keysNow();
    const sweeps = { head: sweepsReach().head, key: sweepsKeyNow() };
    said("git", ["add", "-A", "--", "."], undefined, { GIT_INDEX_FILE: index });
    const tree = said("git", ["write-tree"], undefined, { GIT_INDEX_FILE: index });
    const changed = said("git", ["diff-tree", "-r", "--name-status", "--no-renames", parent, tree])
      .split("\n")
      .filter((line) => line !== "");
    return { parent, tree, changed, keys, sweeps };
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

function standingLeft(kinds: Kind[], accepting: boolean): Left[] {
  const keys = keysNow();
  const units = kinds.includes("check") ? checkUnitsNow() : [];
  const tree = treeNow();
  const checks = units.flatMap((unit) => {
    const { kept, line } = standingNow(unit, tree);
    return kept === null ? [] : [{ name: unit.name, why: `${unit.name}: ${line}` }];
  });
  const gate =
    kinds.includes("gate") && !accepting ? gateStanding(keys.get(GATE.name) ?? "") : null;
  return [
    ...checks,
    ...(gate?.kept == null ? [] : [{ name: GATE.name, why: `${GATE.name}: ${gate.line}` }]),
  ];
}

async function leftNow(kinds: Kind[], accepting: boolean): Promise<Standing> {
  const sheets = SHEETS.filter(({ kind }) => kinds.includes(kind));
  const checked = await Promise.all(
    sheets.map(({ args }) => ran("pnpm", [...args, "--check"], { cwd: ROOT })),
  );
  const current = sheets.flatMap((sheet, at) => {
    const { code, told } = checked[at];
    const said = told.toString().trim().split("\n").at(-1) ?? "";
    return code === 0
      ? [{ name: sheet.name, why: `${sheet.path}: current, as --check says: ${said}` }]
      : [];
  });
  const carry = sheets.flatMap((sheet, at) => {
    const { code, told } = checked[at];
    const said = told
      .toString()
      .split("\n")
      .find((line) => line.includes(TRIED));
    return values.whole || code === 0 || said === undefined
      ? []
      : [{ name: sheet.name, why: `${sheet.path}: ${said.trim()}` }];
  });
  const sweeps = kinds.includes("sweeps") ? sweepsStanding(sweepsKeyNow()) : null;
  return {
    left: [
      ...standingLeft(kinds, accepting),
      ...current,
      ...(sweeps?.kept == null ? [] : [{ name: "sweeps", why: `sweeps: ${sweeps.line}` }]),
    ],
    carry,
  };
}

function committed(
  taken: Taken,
  branch: string,
  only: string,
  { left, carry }: Standing,
): Snapshot {
  const message = [
    `Run the checks of ${branch} in GitHub Actions`,
    "",
    `${SNAPSHOT_ON} ${taken.parent.slice(0, 12)}, pushed by pnpm actions only to`,
    `run ${WORKFLOW}. It is never merged and is deleted when its run ends.`,
    ...(only === "" ? [] : ["", `Only: ${only}`]),
    ...(left.length === 0 ? [] : ["", `Left: ${left.map(({ name }) => name).join(", ")}`]),
    ...(carry.length === 0 ? [] : ["", `Carry: ${carry.map(({ name }) => name).join(", ")}`]),
    "",
    TRAILER,
    "",
  ].join("\n");
  const commit = said("git", ["commit-tree", taken.tree, "-p", taken.parent, "-F", "-"], message);
  if (!sameKeys(keysNow(), taken.keys) || sweepsKeyNow() !== taken.sweeps.key) {
    throw new Error("The tree changed while it was taken; nothing is pushed.");
  }
  return { ...taken, commit };
}

function begunOf(pushed: Branch): number | null {
  try {
    return pushed.runs()[0]?.databaseId ?? null;
  } catch (error) {
    if (!passing(String(error))) {
      throw error;
    }
    print(`${error}`);
    return null;
  }
}

async function runOf(pushed: Branch): Promise<number> {
  for (let tried = 0; tried < FOUND_TRIES; tried += 1) {
    const found = begunOf(pushed);
    if (found !== null) {
      return found;
    }
    await paused(FOUND_PAUSE);
  }
  throw new Error(`No run of ${WORKFLOW} started for the branch pushed.`);
}

function watched(view: (fields: string) => Promise<string>, log: string): Promise<void> {
  return watchedTo(
    async () => JSON.parse(await view("status,jobs")) as Look,
    (lines) => {
      const time = new Date().toTimeString().slice(0, 8);
      appendFileSync(log, lines.map((line) => `${time} ${line}\n`).join(""));
    },
  );
}

function standingOf({ message }: Resumed): Standing {
  const [left, carry] = [leftOf(message), carryOf(message)].map((names) =>
    [...names].map((one) => ({ name: one, why: `${one}: as the commit of the run says` })),
  );
  return { left, carry };
}

function secondsOf(from: string, to: string): string {
  const [start, end] = [Date.parse(from), Date.parse(to)];
  return start > 0 && end >= start ? ((end - start) / SECOND).toFixed(0) : "";
}

function fetched(id: number, name: string, into: string): Promise<boolean> {
  return new Promise((done, fail) => {
    const child = spawn("gh", ["run", "download", String(id), "-n", name, "-D", into], {
      cwd: ROOT,
      stdio: "ignore",
    });
    child.on("error", fail);
    child.on("close", (code) => done(code === 0));
  });
}

async function downloaded(id: number, name: string, into: string): Promise<void> {
  for (let tried = 1; tried <= DOWNLOAD_TRIES; tried += 1) {
    if (await fetched(id, name, into)) {
      return;
    }
    rmSync(into, { recursive: true, force: true });
    if (tried < DOWNLOAD_TRIES) {
      print(`gh could not download ${name} of run ${id}; trying again`);
      await paused(DOWNLOAD_PAUSE);
    }
  }
  throw new Error(`gh could not download ${name} of run ${id} in ${DOWNLOAD_TRIES} tries.`);
}

function resultOf(jobs: string, name: string): Result | null {
  const path = join(jobs, name, "result.json");
  return existsSync(path) ? (JSON.parse(readFileSync(path, "utf8")) as Result) : null;
}

function comparedOf(made: string, path: string): string {
  if (!existsSync(path)) {
    return "none here";
  }
  const here = readFileSync(path, "utf8");
  if (made === here) {
    return "the same bytes as here";
  }
  const [one, two] = [made, here].map((text) => text.split("\n"));
  const lines = Array.from({ length: Math.max(one.length, two.length) }, (_, at) => at);
  if (path.endsWith(EXAMPLES_PATH)) {
    return `differs from here: ${lines.filter((at) => one[at] !== two[at]).length} lines differ`;
  }
  const other = lines.slice(1).filter((at) => one[at] !== two[at]).length;
  return `differs from here: its head ${one[0] === two[0] ? "kept" : "moved"}, ${other} other lines differ`;
}

function censusLines(jobs: string, names: string[]): string[] {
  return names.flatMap((name) => {
    const path = join(jobs, name, "log.txt");
    return existsSync(path)
      ? [...readFileSync(path, "utf8").matchAll(TOLD)].map(([line]) => `${name}: ${line}`)
      : [];
  });
}

function weighedLines(jobs: string): string[] {
  const path = join(jobs, "examples", "log.txt");
  return existsSync(path) ? flaggedIn(readFileSync(path, "utf8")) : [];
}

function slowOf(jobs: string, name: string): string[] {
  const path = join(jobs, name, "log.txt");
  return existsSync(path) ? slowIn(readFileSync(path, "utf8")) : [];
}

function slowSeedsFor(jobs: string, names: string[], sheet: string): SlowSeeds {
  return slowSeedsIn(
    names.filter((name) => SHARED.exec(name)?.[1] === sheet).flatMap((name) => slowOf(jobs, name)),
  );
}

function slowLineOf(jobs: string, names: string[]): string {
  const slow = names.flatMap((name) => slowOf(jobs, name).map((told) => `${told} in ${name}`));
  return `systems over ${SLOW_SECONDS} s: ${slow.length === 0 ? "none" : slow.join("; ")}`;
}

function gateFoundOf(jobs: string, name: string): GateFound | null {
  const path = join(jobs, name, "found.json");
  return existsSync(path) ? (JSON.parse(readFileSync(path, "utf8")) as GateFound) : null;
}

function gateLines(jobs: string, name: string, found: GateFound | null): string[] {
  if (found !== null) {
    const moves = found.judged.reduce((sum, { moves }) => sum + moves.length, 0);
    const out = found.judged.reduce((sum, { out }) => sum + out, 0);
    return [
      `gate: ${moves} moves, ${out} out of bounds in ${found.judged.length} groups, ${found.apart} gaps between its details beyond those held`,
      ...found.printed.filter((line) => GATE_LINE.test(line)),
    ];
  }
  const path = join(jobs, name, "log.txt");
  if (!existsSync(path)) {
    return [];
  }
  const groups = [...readFileSync(path, "utf8").matchAll(GATE_GROUP)];
  if (groups.length === 0) {
    return [`gate: no rows read; see ${name}/log.txt`];
  }
  const moves = groups.reduce((sum, found) => sum + Number(found[2]), 0);
  const out = groups.reduce((sum, found) => sum + Number(found[3]), 0);
  return [`gate: ${moves} moves, ${out} out of bounds in ${groups.length} groups`];
}

function namesOf(said: string | undefined, kinds: Kind[]): string[] {
  if (said === undefined) {
    return [];
  }
  if (!kinds.includes("gate")) {
    throw new Error("--accept needs the gate: name it in --only, or leave --only out.");
  }
  const golden = JSON.parse(readFileSync(join(ROOT, GOLDEN_PATH), "utf8")) as Record<
    string,
    Golden
  >;
  const known = new Set([
    ...Object.keys(golden),
    ...Object.values(golden).flatMap((rows) => Object.keys(rows)),
  ]);
  const names = namedIn(said, known);
  const unknown = names.filter((one) => !known.has(one));
  if (names.length === 0 || unknown.length > 0) {
    throw new Error(
      `Name with --accept groups or rows of ${GOLDEN_PATH}, between commas: ${unknown.join(", ")}`,
    );
  }
  return names;
}

function blobOf(tree: string, path: string): string {
  const { status, stdout } = spawnSync("git", ["cat-file", "blob", `${tree}:${path}`], {
    cwd: ROOT,
    encoding: "utf8",
    maxBuffer: 1 << 26,
  });
  if (status !== 0) {
    throw new Error(`${path} is missing from the tree pushed.`);
  }
  return stdout;
}

function acceptedOfRun(
  found: GateFound | null,
  names: string[],
  result: Result | null,
  pushed: string,
  tree: string,
): Accepted {
  const refused = (why: string): Accepted => ({
    golden: null,
    moves: 0,
    refused: true,
    told: [`gate: nothing accepted, as ${why}`],
  });
  if (found === null) {
    return refused("the gate reported nothing it found");
  }
  if (result === null || (result.keys[GATE.name] ?? [""]).some((one) => one !== pushed)) {
    return refused(`the gate did not judge the tree pushed, key ${pushed.slice(0, 8)}`);
  }
  const out = found.judged.reduce((sum, { out }) => sum + out, 0);
  if (out > 0) {
    return refused(`${out} rows lie out of bounds`);
  }
  if (found.apart > 0) {
    return refused(
      `${found.apart} gaps between its details are beyond those held; pnpm gate --steps --rise <cause> takes them`,
    );
  }
  const moved = found.judged.flatMap(({ group, moves }) =>
    [...new Set(moves.map(({ row }) => row))].map((row) => ({ group, row })),
  );
  const unnamed = moved.filter(({ group, row }) => !names.includes(group) && !names.includes(row));
  if (unnamed.length > 0) {
    return refused(
      `these rows moved and --accept names neither them nor their group: ${unnamed.map(({ group, row }) => `${group} ${row}`).join(", ")}`,
    );
  }
  const moves = found.judged.reduce((sum, { moves }) => sum + moves.length, 0);
  if (moves === 0) {
    return {
      golden: null,
      moves: 0,
      refused: false,
      told: ["gate: nothing moved, nothing to accept"],
    };
  }
  const was = blobOf(tree, GOLDEN_PATH);
  if (readFileSync(join(ROOT, GOLDEN_PATH), "utf8") !== was) {
    return refused(`${GOLDEN_PATH} changed here since the tree was pushed`);
  }
  const golden = JSON.parse(was) as Record<string, Golden>;
  const accepted = { ...golden };
  for (const { group, rows } of found.judged) {
    accepted[group] = acceptedOf(rows, golden[group] ?? {});
  }
  const written = goldenText(accepted, found.groups);
  writeFileSync(join(ROOT, GOLDEN_PATH), written);
  const sheet = spawnSync(process.execPath, [join(ROOT, SHEET), "--sheet"], {
    cwd: ROOT,
    encoding: "utf8",
  });
  const rows = moved.map(({ group, row }) => `${group} ${row}`).join(", ");
  return {
    golden: written,
    moves,
    refused: false,
    told: [
      `gate: accepted ${moves} moves into ${GOLDEN_PATH}: ${rows}`,
      sheet.status === 0
        ? sheet.stdout.trim()
        : `pnpm gate --sheet failed: ${sheet.stderr.trim()}; run it before pnpm verify`,
    ],
  };
}

function yardstickMade(): string {
  const { status, stdout, stderr } = spawnSync(process.execPath, [join(ROOT, YARDSTICK)], {
    cwd: ROOT,
    encoding: "utf8",
  });
  return status === 0
    ? (stdout.trim().split("\n").at(-1) ?? "")
    : `pnpm yardstick failed: ${stderr.trim()}; run it before pnpm verify`;
}

function acceptPlaced(
  found: GateFound,
  accepted: Accepted,
  key: string,
  id: number,
  parent: string,
): string {
  const log = [...found.printed, `accepted: ${accepted.moves} moves`].join("\n");
  const command = `pnpm gate --accept, run ${id} of GitHub Actions`;
  recorded("gate", key, command, found.seconds, log, parent);
  return `gate recorded for pnpm verify as ${key.slice(0, 8)} in .records, with the moves accepted`;
}

function checkPlaced(
  planned: Job[],
  jobs: string,
  keys: Keys,
  moved: ReadonlySet<string>,
  id: number,
  parent: string,
): string[] {
  const units = new Map(checkUnitsNow().map((unit) => [unit.name, unit]));
  const command = `pnpm check, run ${id} of GitHub Actions`;
  return planned.flatMap((job) =>
    job.units.flatMap(({ name }) => {
      const result = resultOf(jobs, job.name);
      const key = keys.get(name) ?? "";
      const ran = result?.keys[name] ?? [];
      const why =
        result === null
          ? `its job ${job.name} did not report`
          : result.codes[name] !== 0
            ? "it failed"
            : result.node !== process.version
              ? `it ran on Node ${result.node}, this is ${process.version}`
              : moved.has(name)
                ? "the worktree changed what it reaches during the run"
                : ran.length === 0 || ran.some((one) => one !== key)
                  ? `its key there is not this tree's ${key.slice(0, 8)}`
                  : null;
      const unit = units.get(name);
      const told = join(jobs, job.name, "units", `${name}.txt`);
      const log = result !== null && existsSync(told) ? readFileSync(told, "utf8") : "";
      const files =
        unit?.parts === undefined || result === null || result.node !== process.version
          ? []
          : partsRecorded(
              unit,
              log,
              (part) => {
                const [own, there] = [keys.get(part.name), result.keys[part.name] ?? []];
                return own !== undefined && there.length > 0 && there.every((one) => one === own)
                  ? own
                  : null;
              },
              command,
              parent,
            );
      if (why !== null || result === null) {
        const kept = files.length > 0 && unit !== undefined ? `; ${partsLine(unit, files)}` : "";
        return [`${name}: no record, as ${why}${kept}`];
      }
      recorded(name, key, command, result.units[name] ?? result.seconds, log, parent);
      return [`${name} recorded for pnpm verify as ${key.slice(0, 8)} in .records`];
    }),
  );
}

function sweepsPlaced(
  expected: Job[],
  jobs: string,
  [key, apart]: [string, string],
  id: number,
  parent: string,
): string {
  const kind = "sweeps";
  const keysOf = ({ sweeps }: Result) => sweeps;
  const results = expected.map(({ name }) => ({ name, result: resultOf(jobs, name) }));
  const missing = results.filter(({ result }) => result === null).map(({ name }) => name);
  const found = results.flatMap(({ result }) => (result === null ? [] : [result]));
  const failed = found.filter(({ code }) => code !== 0).map(({ name }) => name);
  const node = found.find((result) => result.node !== process.version)?.node;
  const keyed = found.filter((result) =>
    keysOf(result).some((one) => one !== key && one !== apart),
  );
  const why =
    missing.length > 0
      ? `${missing.join(", ")} did not report`
      : failed.length > 0
        ? `${failed.join(", ")} failed`
        : node !== undefined
          ? `they ran on Node ${node}, this is ${process.version}`
          : keyed.length > 0
            ? `the key of ${keyed.map(({ name }) => name).join(", ")} is not this tree's ${key.slice(0, 8)}`
            : null;
  if (why !== null) {
    return `${kind}: no record, as ${why}`;
  }
  const log = found.map(({ name }) => readFileSync(join(jobs, name, "log.txt"), "utf8")).join("\n");
  const seconds = Math.max(...found.map(({ seconds }) => seconds));
  recorded(kind, key, `pnpm ${kind}, run ${id} of GitHub Actions`, seconds, log, parent);
  return `${kind} recorded for pnpm verify as ${key.slice(0, 8)} in .records`;
}

function gatePlaced(jobs: string, key: string, id: number, parent: string): string {
  const result = resultOf(jobs, "gate");
  const [json, log] = ["json", "log"].map((ending) =>
    join(jobs, "gate", "records", `gate-${key}.${ending}`),
  );
  if (result === null || result.code !== 0 || !existsSync(json) || !existsSync(log)) {
    return `gate: no record, as ${result === null ? "it did not report" : result.code !== 0 ? "it failed" : `it wrote none for this tree's key ${key.slice(0, 8)}`}`;
  }
  const passed = JSON.parse(readFileSync(json, "utf8")) as Passed;
  const told = readFileSync(log, "utf8").trimEnd().split("\n").slice(0, -1).join("\n");
  const command = `${passed.command}, run ${id} of GitHub Actions`;
  recorded("gate", key, command, passed.seconds, told, parent);
  return `gate recorded for pnpm verify as ${key.slice(0, 8)} in .records`;
}

function livesPlaced(jobs: string, names: string[]): string[] {
  return names
    .flatMap((name) => listsIn(join(jobs, name, "records")))
    .map(livesIn)
    .map((lives) => livesLine(lives, livesKept(lives, RECORDS)));
}

function basesPlaced(jobs: string, names: string[]): string[] {
  return names
    .flatMap((name) => basesIn(join(jobs, name, "records")))
    .map((path) => basePlaced(path, sharedRecords()));
}

function rowOf(cells: string[], width: number): string {
  const [name, ...rest] = cells;
  const [cpu, ...times] = rest.reverse();
  return [name.padEnd(width), ...times.reverse().map((cell) => cell.padStart(8)), `  ${cpu}`]
    .join("")
    .trimEnd();
}

function planLines(planned: Job[]): string[] {
  return STAGES.flatMap((stage) => {
    const jobs = planned.filter((job) => job.stage === stage);
    const shown = jobs.map(({ name, seconds }) =>
      seconds > 0 ? `${name} ${seconds.toFixed(0)} s` : name,
    );
    return jobs.length === 0 ? [] : [`  ${stage}, ${jobs.length}: ${shown.join(", ")}`];
  });
}

function carriedLines(jobs: string, results: { result: Result | null }[]): string[] {
  return results.flatMap(({ result }) =>
    result?.stage !== "carried"
      ? []
      : readFileSync(join(jobs, result.name, "log.txt"), "utf8")
          .split("\n")
          .filter((line) => line.includes(IS_CARRIED) || line.includes(NOT_CARRIED)),
  );
}

function endedWhole({ name, kind, code }: Result, jobs: string): boolean {
  return code === 0 || (kind === "gate" && existsSync(join(jobs, name, "found.json")));
}

function measuredOf(
  results: { job: Worked; result: Result | null }[],
  jobs: string,
): Map<string, number> {
  const measured = new Map<string, number>();
  const shares = new Map<string, { of: number; seconds: Map<string, number> }>();
  for (const { result } of results) {
    if (
      result === null ||
      !endedWhole(result, jobs) ||
      result.stage === "compose" ||
      result.stage === "counted" ||
      result.stage === "carry" ||
      result.stage === "carried" ||
      result.stage === "found"
    ) {
      continue;
    }
    for (const [name, seconds] of Object.entries(result.units)) {
      const shared = SHARED.exec(name);
      if (shared === null) {
        measured.set(name, seconds);
      } else {
        const one = shares.get(shared[1]) ?? { of: Number(shared[3]), seconds: new Map() };
        one.seconds.set(name, seconds);
        shares.set(shared[1], one);
      }
    }
  }
  for (const [name, { of, seconds }] of shares) {
    if (seconds.size === of) {
      measured.set(
        name,
        [...seconds.values()].reduce((sum, one) => sum + one, 0),
      );
      for (const [share, one] of name === "examples" ? [] : seconds) {
        measured.set(share, one);
      }
    }
  }
  const setups = results.flatMap(({ job }) => {
    const step = job.steps.find((one) => one.name === STEP);
    const seconds = step === undefined ? "" : secondsOf(job.startedAt, step.startedAt);
    return seconds === "" ? [] : [Number(seconds)];
  });
  if (setups.length > 0) {
    measured.set(SETUP, setups.reduce((sum, one) => sum + one, 0) / setups.length);
  }
  return measured;
}

function spentOf(results: (Result | null)[], jobs: string, groups: Cut[]): Map<string, number> {
  return new Map(
    results.flatMap((result) =>
      groups
        .filter(({ name }) => result?.codes[name] === 0)
        .flatMap(({ name }) => [
          ...spentIn(readFileSync(join(jobs, result?.name ?? "", "units", `${name}.txt`), "utf8")),
        ]),
    ),
  );
}

if (values.bodies && (values.only.trim() !== "gate" || values.accept !== undefined)) {
  throw new Error("Use --bodies with --only gate, and with no --accept.");
}
const asks = values.bodies || values.stale || values.whole || values.only.trim() !== "";
if (values.take !== undefined && (asks || values.name !== undefined)) {
  throw new Error("Use --take with --write, --accept and --out alone.");
}
const resumed = values.take === undefined ? null : await resumedOf(runIdOf(values.take), gh);
const named = resumed === null ? values.only : onlyOf(resumed.message);
const kinds: Kind[] = kindsOf(values.bodies ? BODIES : named).filter(
  (kind) => kind !== "examples" || !values.stale || examplesStale(),
);
const only = named.trim() === "" ? "" : kinds.join(", ");
const accepting = namesOf(values.accept, kinds);
const none: Standing = { left: [], carry: [] };
const standingHere =
  resumed !== null
    ? standingOf(resumed)
    : only === "" || values.stale
      ? await leftNow(kinds, values.accept !== undefined)
      : none;
const { left, carry } = standingHere;
const costs = costsNow();
const [leftNames, carryNames] = [left, carry].map((some) => new Set(some.map(({ name }) => name)));
const planned = planOf(kinds, leftNames, costs, carryNames);
const leftLines = [
  ...(left.length === 0 ? [] : ["left out, current for the tree pushed:"]),
  ...left.map(({ why }) => `  ${why}`),
  ...(carry.length === 0 ? [] : ["carried if a share gives what it gave, else made whole:"]),
  ...carry.map(({ why }) => `  ${why}`),
];
said("gh", ["auth", "status"]);
if (!existsSync(join(ROOT, WORKFLOW))) {
  throw new Error(`${WORKFLOW} is missing from this tree.`);
}
const pinned = PINNED.exec(readFileSync(join(ROOT, WORKFLOW), "utf8"))?.[1];
const out =
  values.out === undefined
    ? mkdtempSync(join(tmpdir(), "actions-"))
    : resolve(process.env.INIT_CWD ?? process.cwd(), values.out);
const jobs = join(out, "jobs");
mkdirSync(jobs, { recursive: true });
if (planned.length === 0) {
  for (const line of [
    "nothing to run: every unit asked stands for the tree as it is",
    ...leftLines,
  ]) {
    print(line);
  }
  process.exit(0);
}
const taken = takenNow();
const name = values.name ?? taken.tree.slice(0, 12);
if (!NAMED.test(name)) {
  throw new Error("Use --name with letters, digits, dots, dashes or underscores.");
}
const branch = resumed?.branch ?? `ci/${name}`;
if (resumed !== null) {
  heldTo(resumed, taken.tree);
} else if (said("git", ["ls-remote", "--heads", "origin", `refs/heads/${branch}`]) !== "") {
  throw new Error(`${branch} stands on origin already: give another --name.`);
}
const final: Snapshot =
  resumed === null
    ? committed(taken, branch, only, standingHere)
    : { ...taken, parent: resumed.parent, commit: resumed.commit };
print(`folder ${out}`);
print(`snapshot ${final.commit.slice(0, 12)} of the worktree on ${final.parent.slice(0, 12)}`);
print(
  final.changed.length === 0
    ? "it changes nothing beside HEAD"
    : `it pushes these changes beside HEAD:\n${final.changed.map((line) => `  ${line}`).join("\n")}`,
);
print(`plan, by the costs of ${COSTS_PATH}:`);
for (const line of [...planLines(planned), ...leftLines]) {
  print(line);
}
if (pinned === undefined || `v${pinned}` !== process.version) {
  print(
    `Node here is ${process.version}, ${WORKFLOW} pins ${pinned ?? "none"}: no record can be placed`,
  );
}

let id: number | null = resumed?.id ?? null;
let whole = false;
const pushed = branchOf({
  cwd: ROOT,
  branch,
  commit: final.commit,
  workflow: basename(WORKFLOW),
  standing: resumed !== null,
});

function removed(): void {
  for (const line of pushed.remove(id)) {
    print(line);
  }
}

for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"] as const) {
  process.on(signal, () => {
    if (id !== null && resumed === null) {
      pushed.cancel(id);
      print(`cancelled run ${id}`);
    }
    removed();
    process.exit(STOPPED);
  });
}

try {
  if (id === null) {
    pushed.push();
    print(`pushed ${branch}`);
    id = await runOf(pushed);
  }
  const run = ["run", "view", String(id)];
  const { url: started, attempt } = JSON.parse(
    await gh([...run, "--json", "url,attempt"]),
  ) as Begun;
  const view = (fields: string) => gh([...run, "--attempt", String(attempt), "--json", fields]);
  print(`run ${started}; its progress goes to ${join(out, "watch.log")}`);
  await watched(view, join(out, "watch.log"));
  const ended = JSON.parse(await view("conclusion,createdAt,jobs")) as Viewed;
  const kept = await gh([
    "api",
    `repos/{owner}/{repo}/actions/runs/${id}/artifacts`,
    "--paginate",
    "--jq",
    ".artifacts[].name",
  ]);
  const artifacts = kept.split("\n").filter((one) => one !== "" && !one.endsWith(DATA));
  await Promise.all(artifacts.map((one) => downloaded(id as number, one, join(jobs, one))));
  const worked = ended.jobs.filter(
    ({ name: one, conclusion }) => !UNSHOWN.includes(one) && conclusion !== "skipped",
  );
  const results = worked.map((job) => ({ job, result: resultOf(jobs, job.name) }));
  const ends = ended.jobs
    .map(({ completedAt }) => Date.parse(completedAt))
    .filter((end) => end > 0);
  const wall =
    (Math.max(Date.parse(ended.createdAt), ...ends) - Date.parse(ended.createdAt)) / SECOND;
  const width = Math.max(4, ...results.map(({ job }) => job.name.length)) + 2;
  const rows = results
    .map(({ job, result }): Row => {
      const step = job.steps.find((one) => one.name === STEP);
      return {
        start: Date.parse(job.startedAt),
        cells: [
          job.name,
          result === null ? job.conclusion : String(result.code),
          secondsOf(ended.createdAt, job.startedAt),
          secondsOf(ended.createdAt, job.completedAt),
          result === null ? "" : result.seconds.toFixed(0),
          secondsOf(job.startedAt, job.completedAt),
          step === undefined ? "" : secondsOf(job.startedAt, step.startedAt),
          result?.cpu ?? "",
        ],
      };
    })
    .sort((one, two) => one.start - two.start)
    .map(({ cells }) => rowOf(cells, width));
  const measured = measuredOf(results, jobs);
  const groups = checkUnitsNow()
    .filter(({ light }) => !light)
    .map(({ name: one, passes, cheap }) => ({ name: one, files: passes, cheap: cheap === true }));
  const spent = spentOf(
    results.map(({ result }) => result),
    jobs,
    groups,
  );
  const names = results.map(({ job }) => job.name);
  const slow = Object.fromEntries(
    [...measured.keys()]
      .filter((sheet) => names.some((one) => SHARED.exec(one)?.[1] === sheet))
      .map((sheet) => [sheet, slowSeedsFor(jobs, names, sheet)]),
  );
  const before = costsNow();
  const reused = timesReused({
    left: leftNames,
    keys: new Map([...final.keys, ["sweeps", final.sweeps.key]]),
    units: checkUnitsNow(),
    lanes: lanesFound(),
    counted: before.runs,
  });
  const after = costsAfter(
    before,
    id,
    new Map([...reused.measured, ...measured]),
    new Map([...reused.spent, ...spent]),
    slow,
  );
  if (values.write && measured.size > 0) {
    writeFileSync(join(ROOT, COSTS_PATH), costsText(after));
  }
  const costLines =
    measured.size === 0
      ? []
      : [
          `costs measured: ${[...measured]
            .filter(([name]) => !SHARED.test(name))
            .map(([name, seconds]) => `${name} ${seconds.toFixed(0)}`)
            .join(", ")}`,
          ...(reused.measured.size === 0
            ? []
            : [
                `costs of records no run counted: ${[...reused.measured]
                  .map(([name, seconds]) => `${name} ${seconds.toFixed(0)}`)
                  .join(", ")}`,
              ]),
          values.write ? `written into ${COSTS_PATH}` : `--write keeps them in ${COSTS_PATH}`,
          ...(spent.size === 0
            ? []
            : [
                ...unevenLines(groups, new Set(STAYING), fileCostsOf(after)),
                ...dearLines(groups, fileCostsOf(after)),
              ]),
        ];
  const made: Made[] = results.flatMap(({ job, result }) =>
    (result?.made ?? []).map((path) => ({
      job: job.name,
      path,
      text: readFileSync(join(jobs, job.name, "made", basename(path)), "utf8"),
    })),
  );
  const madeLines = made.map(({ path, text }) => `${path}: ${comparedOf(text, join(ROOT, path))}`);
  const examples = made.find(({ path }) => path === EXAMPLES_PATH);
  const overrides = new Map(
    examples === undefined ? [] : [[EXAMPLES_PATH, Buffer.from(examples.text)]],
  );
  const here = keysNow();
  const moved = new Set(
    [...final.keys].filter(([one, key]) => here.get(one) !== key).map(([one]) => one),
  );
  const expected = examples === undefined ? final.keys : keysNow(overrides);
  const { head } = final.sweeps;
  const swept = examples === undefined ? final.sweeps.key : sweepsKeyOf(head, examples.text);
  if (values.write) {
    for (const { path, text } of made) {
      writeFileSync(join(ROOT, path), text);
    }
  }
  const gated = kinds.includes(BODIES) ? BODIES : "gate";
  const found = kinds.includes(gated) ? gateFoundOf(jobs, gated) : null;
  const gateResult = resultOf(jobs, GATE.name);
  const gateKey = expected.get(GATE.name) ?? "";
  const accepted =
    values.accept === undefined
      ? null
      : moved.has(GATE.name)
        ? {
            golden: null,
            moves: 0,
            refused: true,
            told: [
              "gate: nothing accepted, as the worktree changed what it reaches during the run",
            ],
          }
        : acceptedOfRun(found, accepting, gateResult, gateKey, final.tree);
  const yardstick =
    (values.write && made.length > 0) || accepted?.golden != null ? [yardstickMade()] : [];
  const acceptedKey =
    accepted?.golden == null
      ? gateKey
      : keyedOf(GATE, treeNow(new Map([...overrides, [GOLDEN_PATH, Buffer.from(accepted.golden)]])))
          .key;
  const ofKind = (kind: Kind) => planned.filter((job) => job.kind === kind);
  const gating = ofKind("gate").length > 0;
  const records = [
    ...checkPlaced(ofKind("check"), jobs, expected, moved, id, final.parent),
    ...(ofKind("sweeps").length > 0
      ? [sweepsPlaced(ofKind("sweeps"), jobs, [swept, sweepsKeyOf(head, null)], id, final.parent)]
      : []),
    ...(!gating
      ? []
      : found !== null && accepted?.golden != null
        ? [acceptPlaced(found, accepted, acceptedKey, id, final.parent)]
        : moved.has(GATE.name)
          ? ["gate: no record, as the worktree changed what it reaches during the run"]
          : [gatePlaced(jobs, gateKey, id, final.parent)]),
  ];
  const standing = new Map([...expected, [GATE.name, acceptedKey], ["sweeps", swept]]);
  const recordedNames = [
    ...[...ofKind("check").flatMap((job) => job.units), ...ofKind("gate")].map(
      ({ name: one }) => one,
    ),
    ...(ofKind("sweeps").length > 0 ? ["sweeps"] : []),
  ];
  const now = new Map([...keysNow(), ["sweeps", sweepsKeyNow()]]);
  const away = recordedNames.filter((one) => now.get(one) !== standing.get(one));
  const herewith =
    away.length === 0
      ? []
      : [
          examples !== undefined && !values.write
            ? `the worktree lacks the examples made, which the keys of ${away.join(", ")} count: --write puts them here`
            : `the worktree is not the tree the records of ${away.join(", ")} stand for: it changed during the run`,
        ];
  const failed = results.filter(
    ({ job, result }) =>
      !(job.name === "gate" && accepted?.golden != null) &&
      ((result !== null && result.code !== 0) ||
        (result === null && job.conclusion !== "success" && job.conclusion !== "skipped")),
  );
  const refused = accepted?.refused === true ? ["--accept"] : [];
  const carried = carriedBy(
    results.flatMap(({ result }) => (result?.stage === "carried" ? result.made : [])),
  );
  const missing = planned.filter(
    ({ name: one }) =>
      uncarried([one], carried).length > 0 && !worked.some((job) => job.name === one),
  );
  const summary = [
    `run ${started}: ${ended.conclusion}, ${(wall / 60).toFixed(1)} minutes from its start to its last job's end`,
    `branch ${branch}, commit ${final.commit.slice(0, 12)} on ${final.parent.slice(0, 12)}`,
    `keys of the tree pushed for records: ${[...final.keys]
      .filter(([one]) => !one.startsWith("file-"))
      .map(([one, key]) => `${one} ${key.slice(0, 8)}`)
      .join(", ")}, of the sweeps ${swept}`,
    "",
    rowOf(["job", "exit", "start", "end", "seconds", "wall", "setup", "cpu"], width),
    ...rows,
    "start, end: from the start of the run; seconds: of its commands; wall: of the job on its runner; setup: before its commands",
    "",
    "plan:",
    ...planLines(planned),
    ...leftLines,
    "",
    ...gateLines(jobs, gated, found),
    ...(kinds.includes(BODIES) ? [NOT_WHOLE] : []),
    ...(accepted?.told ?? []),
    ...madeLines,
    ...carriedLines(jobs, results),
    ...censusLines(
      jobs,
      results
        .map(({ job }) => job.name)
        .filter((one) => COUNTED.includes(SHARED.exec(one)?.[1] ?? one)),
    ),
    ...weighedLines(jobs),
    slowLineOf(
      jobs,
      results.map(({ job }) => job.name),
    ),
    ...(values.write && made.length > 0 ? ["made files written here"] : []),
    ...yardstick,
    ...records,
    ...livesPlaced(
      jobs,
      results.map(({ job }) => job.name),
    ),
    ...basesPlaced(
      jobs,
      results.map(({ job }) => job.name),
    ),
    ...costLines,
    ...herewith,
    ...(missing.length > 0 ? [`not run: ${missing.map(({ name: one }) => one).join(", ")}`] : []),
    `folder ${out}`,
    `actions ${failed.length === 0 && missing.length === 0 && refused.length === 0 ? "passed" : "failed"}${failed.length + refused.length === 0 ? "" : `: ${[...failed.map(({ job }) => job.name), ...refused].join(", ")}`}`,
  ];
  writeFileSync(join(out, "summary.txt"), `${summary.join("\n")}\n`);
  print("");
  for (const line of summary) {
    print(line);
  }
  process.exitCode = failed.length === 0 && missing.length === 0 && refused.length === 0 ? 0 : 1;
  whole = true;
} finally {
  if (!whole && id !== null) {
    print(`run ${id} is not lost: pnpm actions --take ${id} takes it up on this same tree`);
  }
  removed();
}
