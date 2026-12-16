import { spawn, spawnSync } from "node:child_process";
import {
  closeSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  openSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
import { setTimeout as paused } from "node:timers/promises";
import { parseArgs } from "node:util";
import { acceptedOf, type Golden } from "../gate/compare.ts";
import { type GateFound, goldenText } from "./golden.ts";
import {
  COSTS_PATH,
  costsAfter,
  costsNow,
  type Job,
  type Kind,
  kindsOf,
  planOf,
  type Result,
  SETUP,
  SHARED,
  SHEETS,
  STAGES,
} from "./jobs.ts";
import { sweepsKeyNow } from "./reach.ts";
import {
  type Entries,
  EXAMPLES_PATH,
  entriesNow,
  entryOf,
  GOLDEN_PATH,
  keyNow,
  keyOf,
  type Passed,
  ROOT,
  recorded,
  sweepsStanding,
} from "./records.ts";
import { ran } from "./spawned.ts";

interface Taken {
  parent: string;
  tree: string;
  changed: string[];
  entries: Entries;
  key: string;
  check: string;
  sweeps: string;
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

interface Viewed {
  url: string;
  conclusion: string;
  createdAt: string;
  jobs: Worked[];
}

interface Listed {
  databaseId: number;
  headSha: string;
}

interface Left {
  name: string;
  why: string;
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
const WATCHED_EVERY = 30;
const STEP = "Run";
const UNSHOWN = ["plan", "paced"];
const GATE_GROUP = /^(\S+): \d+ rows, \d+ bounds, (\d+) moves, (\d+) out of bounds$/gm;
const GATE_LINE = /^ {2}(moved|out of bounds): /;
const SHEET = "packages/nature/bin/gate.ts";
const DATA = "-data";
const STOPPED = 130;
const SECOND = 1000;

const { values } = parseArgs({
  options: {
    name: { type: "string" },
    only: { type: "string", default: "" },
    write: { type: "boolean", default: false },
    accept: { type: "string" },
    out: { type: "string" },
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

function treeNow(): Taken {
  const parent = said("git", ["rev-parse", "HEAD"]);
  const scratch = mkdtempSync(join(tmpdir(), "actions-index-"));
  const index = join(scratch, "index");
  const own = resolve(ROOT, said("git", ["rev-parse", "--git-path", "index"]));
  if (existsSync(own)) {
    copyFileSync(own, index);
  }
  try {
    const entries = entriesNow();
    const sweeps = sweepsKeyNow();
    said("git", ["add", "-A", "--", "."], undefined, { GIT_INDEX_FILE: index });
    const tree = said("git", ["write-tree"], undefined, { GIT_INDEX_FILE: index });
    const changed = said("git", ["diff-tree", "-r", "--name-status", "--no-renames", parent, tree])
      .split("\n")
      .filter((line) => line !== "");
    const [key, check] = [keyOf(entries), keyOf(entries, "check")];
    return { parent, tree, changed, entries, key, check, sweeps };
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

async function leftNow(kinds: Kind[]): Promise<Left[]> {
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
  const sweeps = kinds.includes("sweeps") ? sweepsStanding(sweepsKeyNow()) : null;
  return [
    ...current,
    ...(sweeps?.kept == null ? [] : [{ name: "sweeps", why: `sweeps: ${sweeps.line}` }]),
  ];
}

function committed(taken: Taken, branch: string, only: string, left: Left[]): Snapshot {
  const message = [
    `Run the checks of ${branch} in GitHub Actions`,
    "",
    `A snapshot of a worktree on ${taken.parent.slice(0, 12)}, pushed by pnpm actions only to`,
    `run ${WORKFLOW}. It is never merged and is deleted when its run ends.`,
    ...(only === "" ? [] : ["", `Only: ${only}`]),
    ...(left.length === 0 ? [] : ["", `Left: ${left.map(({ name }) => name).join(", ")}`]),
    "",
    TRAILER,
    "",
  ].join("\n");
  const commit = said("git", ["commit-tree", taken.tree, "-p", taken.parent, "-F", "-"], message);
  if (keyNow() !== taken.key || sweepsKeyNow() !== taken.sweeps) {
    throw new Error("The tree changed while it was taken; nothing is pushed.");
  }
  return { ...taken, commit };
}

async function runOf(branch: string, commit: string): Promise<number> {
  for (let tried = 0; tried < FOUND_TRIES; tried += 1) {
    const listed = JSON.parse(
      said("gh", [
        "run",
        "list",
        "--workflow",
        basename(WORKFLOW),
        "--branch",
        branch,
        "--json",
        "databaseId,headSha",
        "--limit",
        "20",
      ]),
    ) as Listed[];
    const found = listed.find(({ headSha }) => headSha === commit);
    if (found !== undefined) {
      return found.databaseId;
    }
    await paused(FOUND_PAUSE);
  }
  throw new Error(`No run of ${WORKFLOW} started for ${branch}.`);
}

function watched(id: number, log: string): Promise<void> {
  const file = openSync(log, "w");
  const child = spawn("gh", ["run", "watch", String(id), "--interval", String(WATCHED_EVERY)], {
    cwd: ROOT,
    stdio: ["ignore", file, file],
  });
  return new Promise((done) => {
    child.on("close", () => {
      closeSync(file);
      done();
    });
  });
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

function gateFoundOf(jobs: string): GateFound | null {
  const path = join(jobs, "gate", "found.json");
  return existsSync(path) ? (JSON.parse(readFileSync(path, "utf8")) as GateFound) : null;
}

function gateLines(jobs: string, found: GateFound | null): string[] {
  if (found !== null) {
    const moves = found.judged.reduce((sum, { moves }) => sum + moves.length, 0);
    const out = found.judged.reduce((sum, { out }) => sum + out, 0);
    return [
      `gate: ${moves} moves, ${out} out of bounds in ${found.judged.length} groups`,
      ...found.printed.filter((line) => GATE_LINE.test(line)),
    ];
  }
  const path = join(jobs, "gate", "log.txt");
  if (!existsSync(path)) {
    return [];
  }
  const groups = [...readFileSync(path, "utf8").matchAll(GATE_GROUP)];
  if (groups.length === 0) {
    return ["gate: no rows read; see gate/log.txt"];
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
  const names = said
    .split(",")
    .map((one) => one.trim())
    .filter((one) => one !== "");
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
  entries: Entries,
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
  const pushed = keyOf(entries);
  if (result === null || result.key.some((one) => one !== pushed)) {
    return refused(`the gate did not judge the tree pushed, key ${pushed.slice(0, 8)}`);
  }
  const out = found.judged.reduce((sum, { out }) => sum + out, 0);
  if (out > 0) {
    return refused(`${out} rows lie out of bounds`);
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

function acceptPlaced(
  found: GateFound,
  accepted: Accepted,
  entries: Entries,
  id: number,
  parent: string,
): string {
  const after = new Map(entries);
  after.set(GOLDEN_PATH, entryOf(GOLDEN_PATH, Buffer.from(accepted.golden ?? "")));
  const key = keyOf(after);
  const log = [...found.printed, `accepted: ${accepted.moves} moves`].join("\n");
  const command = `pnpm gate --accept, run ${id} of GitHub Actions`;
  recorded("gate", key, command, found.seconds, log, parent);
  return `gate recorded for pnpm verify as ${key.slice(0, 8)} in .records, with the moves accepted`;
}

function placed(
  kind: "check" | "sweeps",
  expected: Job[],
  jobs: string,
  key: string,
  keysOf: (result: Result) => string[],
  id: number,
  parent: string,
): string {
  const results = expected.map(({ name }) => ({ name, result: resultOf(jobs, name) }));
  const missing = results.filter(({ result }) => result === null).map(({ name }) => name);
  const found = results.flatMap(({ result }) => (result === null ? [] : [result]));
  const failed = found.filter(({ code }) => code !== 0).map(({ name }) => name);
  const node = found.find((result) => result.node !== process.version)?.node;
  const keyed = found.filter((result) => keysOf(result).some((one) => one !== key));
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

function measuredOf(results: { job: Worked; result: Result | null }[]): Map<string, number> {
  const measured = new Map<string, number>();
  const shares = new Map<string, { of: number; seconds: number[] }>();
  for (const { result } of results) {
    if (
      result === null ||
      result.code !== 0 ||
      result.stage === "compose" ||
      result.stage === "found"
    ) {
      continue;
    }
    for (const [name, seconds] of Object.entries(result.units)) {
      const shared = SHARED.exec(name);
      if (shared === null) {
        measured.set(name, seconds);
      } else {
        const one = shares.get(shared[1]) ?? { of: Number(shared[3]), seconds: [] };
        one.seconds.push(seconds);
        shares.set(shared[1], one);
      }
    }
  }
  for (const [name, { of, seconds }] of shares) {
    if (seconds.length === of) {
      measured.set(
        name,
        seconds.reduce((sum, one) => sum + one, 0),
      );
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

const kinds: Kind[] = kindsOf(values.only);
const only = values.only.trim() === "" ? "" : kinds.join(", ");
const accepting = namesOf(values.accept, kinds);
const left = only === "" ? await leftNow(kinds) : [];
const costs = costsNow();
const planned = planOf(kinds, new Set(left.map(({ name }) => name)), costs);
const leftLines = [
  ...(left.length === 0 ? [] : ["left out, current for the tree pushed:"]),
  ...left.map(({ why }) => `  ${why}`),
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
const taken = treeNow();
const name = values.name ?? taken.tree.slice(0, 12);
if (!NAMED.test(name)) {
  throw new Error("Use --name with letters, digits, dots, dashes or underscores.");
}
const branch = `ci/${name}`;
if (said("git", ["ls-remote", "--heads", "origin", `refs/heads/${branch}`]) !== "") {
  throw new Error(`${branch} stands on origin already: give another --name.`);
}
const final = committed(taken, branch, only, left);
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

let id: number | null = null;
let pushed = false;

function removed(): void {
  if (!pushed) {
    return;
  }
  pushed = false;
  const { status } = spawnSync("git", ["push", "--quiet", "origin", "--delete", branch], {
    cwd: ROOT,
    stdio: "ignore",
  });
  print(
    status === 0
      ? `deleted ${branch} on origin`
      : `could not delete ${branch}: run git push origin --delete ${branch}`,
  );
}

for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"] as const) {
  process.on(signal, () => {
    if (id !== null) {
      spawnSync("gh", ["run", "cancel", String(id)], { cwd: ROOT, stdio: "ignore" });
      print(`cancelled run ${id}`);
    }
    removed();
    process.exit(STOPPED);
  });
}

try {
  said("git", ["push", "--quiet", "origin", `${final.commit}:refs/heads/${branch}`]);
  pushed = true;
  print(`pushed ${branch}`);
  id = await runOf(branch, final.commit);
  const started = (JSON.parse(said("gh", ["run", "view", String(id), "--json", "url"])) as Viewed)
    .url;
  print(`run ${started}; its progress goes to ${join(out, "watch.log")}`);
  await watched(id, join(out, "watch.log"));
  const view = JSON.parse(
    said("gh", ["run", "view", String(id), "--json", "url,conclusion,createdAt,jobs"]),
  ) as Viewed;
  const artifacts = said("gh", [
    "api",
    `repos/{owner}/{repo}/actions/runs/${id}/artifacts`,
    "--paginate",
    "--jq",
    ".artifacts[].name",
  ])
    .split("\n")
    .filter((one) => one !== "" && !one.endsWith(DATA));
  await Promise.all(artifacts.map((one) => downloaded(id as number, one, join(jobs, one))));
  const worked = view.jobs.filter(
    ({ name: one, conclusion }) => !UNSHOWN.includes(one) && conclusion !== "skipped",
  );
  const results = worked.map((job) => ({ job, result: resultOf(jobs, job.name) }));
  const ends = view.jobs.map(({ completedAt }) => Date.parse(completedAt)).filter((end) => end > 0);
  const wall =
    (Math.max(Date.parse(view.createdAt), ...ends) - Date.parse(view.createdAt)) / SECOND;
  const width = Math.max(4, ...results.map(({ job }) => job.name.length)) + 2;
  const rows = results
    .map(({ job, result }): Row => {
      const step = job.steps.find((one) => one.name === STEP);
      return {
        start: Date.parse(job.startedAt),
        cells: [
          job.name,
          result === null ? job.conclusion : String(result.code),
          secondsOf(view.createdAt, job.startedAt),
          secondsOf(view.createdAt, job.completedAt),
          result === null ? "" : result.seconds.toFixed(0),
          secondsOf(job.startedAt, job.completedAt),
          step === undefined ? "" : secondsOf(job.startedAt, step.startedAt),
          result?.cpu ?? "",
        ],
      };
    })
    .sort((one, two) => one.start - two.start)
    .map(({ cells }) => rowOf(cells, width));
  const measured = measuredOf(results);
  if (values.write && measured.size > 0) {
    writeFileSync(
      join(ROOT, COSTS_PATH),
      `${JSON.stringify(costsAfter(costs, id, measured), null, 2)}\n`,
    );
  }
  const costLines =
    measured.size === 0
      ? []
      : [
          `costs measured: ${[...measured].map(([name, seconds]) => `${name} ${seconds.toFixed(0)}`).join(", ")}`,
          values.write ? `written into ${COSTS_PATH}` : `--write keeps them in ${COSTS_PATH}`,
        ];
  const made: Made[] = results.flatMap(({ job, result }) =>
    (result?.made ?? []).map((path) => ({
      job: job.name,
      path,
      text: readFileSync(join(jobs, job.name, "made", basename(path)), "utf8"),
    })),
  );
  const madeLines = made.map(({ path, text }) => `${path}: ${comparedOf(text, join(ROOT, path))}`);
  if (values.write) {
    for (const { path, text } of made) {
      writeFileSync(join(ROOT, path), text);
    }
  }
  const examples = made.find(({ path }) => path === EXAMPLES_PATH);
  const entries = new Map(final.entries);
  if (examples !== undefined) {
    entries.set(EXAMPLES_PATH, entryOf(EXAMPLES_PATH, Buffer.from(examples.text)));
  }
  const found = kinds.includes("gate") ? gateFoundOf(jobs) : null;
  const gateResult = resultOf(jobs, "gate");
  const accepted =
    values.accept === undefined
      ? null
      : acceptedOfRun(found, accepting, gateResult, entries, final.tree);
  const ofKind = (kind: Kind) => planned.filter((job) => job.kind === kind);
  const records = [
    ...(kinds.includes("check")
      ? [
          placed(
            "check",
            ofKind("check"),
            jobs,
            keyOf(entries, "check"),
            ({ check }) => check,
            id,
            final.parent,
          ),
        ]
      : []),
    ...(ofKind("sweeps").length > 0
      ? [
          placed(
            "sweeps",
            ofKind("sweeps"),
            jobs,
            final.sweeps,
            ({ sweeps }) => sweeps,
            id,
            final.parent,
          ),
        ]
      : []),
    ...(!kinds.includes("gate")
      ? []
      : found !== null && accepted?.golden != null
        ? [acceptPlaced(found, accepted, entries, id, final.parent)]
        : [gatePlaced(jobs, keyOf(entries), id, final.parent)]),
  ];
  const standing = new Map(entries);
  if (accepted?.golden != null) {
    standing.set(GOLDEN_PATH, entryOf(GOLDEN_PATH, Buffer.from(accepted.golden)));
  }
  const recording = kinds.some((kind) => kind === "check" || kind === "gate");
  const here =
    !recording || keyNow() === keyOf(standing)
      ? []
      : [
          examples !== undefined && !values.write
            ? "the worktree lacks the examples made, which the records count: --write puts them here"
            : "the worktree is not the tree the records stand for: it changed during the run",
        ];
  const failed = results.filter(
    ({ job, result }) =>
      !(job.name === "gate" && accepted?.golden != null) &&
      ((result !== null && result.code !== 0) ||
        (result === null && job.conclusion !== "success" && job.conclusion !== "skipped")),
  );
  const refused = accepted?.refused === true ? ["--accept"] : [];
  const missing = planned.filter(({ name: one }) => !worked.some((job) => job.name === one));
  const summary = [
    `run ${view.url}: ${view.conclusion}, ${(wall / 60).toFixed(1)} minutes from its start to its last job's end`,
    `branch ${branch}, commit ${final.commit.slice(0, 12)} on ${final.parent.slice(0, 12)}`,
    `keys of the tree pushed for records: check ${final.check}, gate ${final.key}, of the sweeps: ${final.sweeps}`,
    "",
    rowOf(["job", "exit", "start", "end", "seconds", "wall", "setup", "cpu"], width),
    ...rows,
    "start, end: from the start of the run; seconds: of its commands; wall: of the job on its runner; setup: before its commands",
    "",
    "plan:",
    ...planLines(planned),
    ...leftLines,
    "",
    ...gateLines(jobs, found),
    ...(accepted?.told ?? []),
    ...madeLines,
    ...(values.write && made.length > 0 ? ["made files written here"] : []),
    ...records,
    ...costLines,
    ...here,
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
} finally {
  removed();
}
