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
import { type Job, jobsOf, KINDS, type Kind, kindsOf, type Result } from "./jobs.ts";
import { sweepsKeyNow } from "./reach.ts";
import { keyNow, type Passed, ROOT, recorded } from "./records.ts";

interface Taken {
  parent: string;
  tree: string;
  changed: string[];
  key: string;
  sweeps: string;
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
const GATE_GROUP = /^(\S+): \d+ rows, \d+ bounds, (\d+) moves, (\d+) out of bounds$/gm;
const DATA = "-data";
const STOPPED = 130;
const SECOND = 1000;

const { values } = parseArgs({
  options: {
    name: { type: "string" },
    only: { type: "string", default: "" },
    write: { type: "boolean", default: false },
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
    const key = keyNow();
    const sweeps = sweepsKeyNow();
    said("git", ["add", "-A", "--", "."], undefined, { GIT_INDEX_FILE: index });
    const tree = said("git", ["write-tree"], undefined, { GIT_INDEX_FILE: index });
    const changed = said("git", ["diff-tree", "-r", "--name-status", "--no-renames", parent, tree])
      .split("\n")
      .filter((line) => line !== "");
    return { parent, tree, changed, key, sweeps };
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

function committed(taken: Taken, branch: string, only: string): Snapshot {
  const message = [
    `Run the checks of ${branch} in GitHub Actions`,
    "",
    `A snapshot of a worktree on ${taken.parent.slice(0, 12)}, pushed by pnpm actions only to`,
    `run ${WORKFLOW}. It is never merged and is deleted when its run ends.`,
    ...(only === "" ? [] : ["", `Only: ${only}`]),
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
  const other = Array.from({ length: Math.max(one.length, two.length) }, (_, at) => at)
    .slice(1)
    .filter((at) => one[at] !== two[at]).length;
  return `differs from here: its head ${one[0] === two[0] ? "kept" : "moved"}, ${other} other lines differ`;
}

function gateLines(jobs: string): string[] {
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

function rowOf(cells: string[]): string {
  const [name, ...rest] = cells;
  return [name.padEnd(26), ...rest.map((cell) => cell.padStart(10))].join("").trimEnd();
}

const kinds: Kind[] = kindsOf(values.only);
const only = kinds.length === KINDS.length ? "" : kinds.join(", ");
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
const final = committed(taken, branch, only);
print(`folder ${out}`);
print(`snapshot ${final.commit.slice(0, 12)} of the worktree on ${final.parent.slice(0, 12)}`);
print(
  final.changed.length === 0
    ? "it changes nothing beside HEAD"
    : `it pushes these changes beside HEAD:\n${final.changed.map((line) => `  ${line}`).join("\n")}`,
);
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
  const names = said("gh", [
    "api",
    `repos/{owner}/{repo}/actions/runs/${id}/artifacts`,
    "--paginate",
    "--jq",
    ".artifacts[].name",
  ])
    .split("\n")
    .filter((one) => one !== "" && !one.endsWith(DATA));
  await Promise.all(names.map((one) => downloaded(id as number, one, join(jobs, one))));
  const ran = view.jobs.filter(
    ({ name: one, conclusion }) => one !== "plan" && conclusion !== "skipped",
  );
  const results = ran.map((job) => ({ job, result: resultOf(jobs, job.name) }));
  const ends = ran.map(({ completedAt }) => Date.parse(completedAt));
  const wall =
    (Math.max(Date.parse(view.createdAt), ...ends) - Date.parse(view.createdAt)) / SECOND;
  const rows = results.map(({ job, result }) => {
    const step = job.steps.find((one) => one.name === STEP);
    return rowOf([
      job.name,
      result === null ? job.conclusion : String(result.code),
      result === null ? "" : result.seconds.toFixed(0),
      secondsOf(job.startedAt, job.completedAt),
      step === undefined ? "" : secondsOf(job.startedAt, step.startedAt),
    ]);
  });
  const sheets = results.flatMap(({ job, result }) =>
    (result?.made ?? []).map((file) => ({
      job: job.name,
      file,
      text: readFileSync(join(jobs, job.name, "made", file), "utf8"),
    })),
  );
  const sheetLines = sheets.map(
    ({ file, text }) =>
      `docs/generated/${file}: ${comparedOf(text, join(ROOT, "docs/generated", file))}`,
  );
  if (values.write) {
    for (const { file, text } of sheets) {
      writeFileSync(join(ROOT, "docs/generated", file), text);
    }
  }
  const planned = jobsOf().filter(({ kind }) => kinds.includes(kind));
  const ofKind = (kind: Kind) => planned.filter((job) => job.kind === kind);
  const records = [
    ...(kinds.includes("check")
      ? [placed("check", ofKind("check"), jobs, final.key, ({ key }) => key, id, final.parent)]
      : []),
    ...(kinds.includes("sweeps")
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
    ...(kinds.includes("gate") ? [gatePlaced(jobs, final.key, id, final.parent)] : []),
  ];
  const failed = results.filter(
    ({ job, result }) =>
      (result !== null && result.code !== 0) ||
      (result === null && job.conclusion !== "success" && job.conclusion !== "skipped"),
  );
  const missing = planned.filter(({ name: one }) => !ran.some((job) => job.name === one));
  const summary = [
    `run ${view.url}: ${view.conclusion}, ${(wall / 60).toFixed(1)} minutes from its start to its last job's end`,
    `branch ${branch}, commit ${final.commit.slice(0, 12)} on ${final.parent.slice(0, 12)}`,
    `key of this tree for records: ${final.key}, of the sweeps: ${final.sweeps}`,
    "",
    rowOf(["job", "exit", "seconds", "wall", "setup"]),
    ...rows,
    "seconds: of its commands; wall: of the job on its runner; setup: before its commands",
    "",
    ...gateLines(jobs),
    ...sheetLines,
    ...(values.write && sheets.length > 0 ? ["made sheets written into docs/generated"] : []),
    ...records,
    ...(missing.length > 0 ? [`not run: ${missing.map(({ name: one }) => one).join(", ")}`] : []),
    `folder ${out}`,
    `actions ${failed.length === 0 && missing.length === 0 ? "passed" : "failed"}${failed.length === 0 ? "" : `: ${failed.map(({ job }) => job.name).join(", ")}`}`,
  ];
  writeFileSync(join(out, "summary.txt"), `${summary.join("\n")}\n`);
  print("");
  for (const line of summary) {
    print(line);
  }
  process.exitCode = failed.length === 0 && missing.length === 0 ? 0 : 1;
} finally {
  removed();
}
