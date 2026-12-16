import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { basename, join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { reachOf, sweepsKeyNow } from "./reach.ts";
import { EXAMPLES_PATH, entriesNow, keyOf, RECORDS, ROOT } from "./records.ts";
import { type Ran, ran, ranLine } from "./spawned.ts";
import { laneRan, lanesFound } from "./sweeps.ts";
import { groupsFound, STEPS, stepRan, testsRan } from "./tests.ts";

export const KINDS = ["check", "sweeps", "gate", "census", "forming", "examples"] as const;

export type Kind = (typeof KINDS)[number];

export const STAGES = ["find", "found", "run", "share", "compose"] as const;

export type Stage = (typeof STAGES)[number];

interface Folders {
  out: string;
  data: string;
}

export interface Job {
  name: string;
  kind: Kind;
  stage: Stage;
  sheets: string[];
  tasks: (folders: Folders) => Promise<Ran>[];
}

export interface Result {
  name: string;
  kind: Kind;
  code: number;
  seconds: number;
  node: string;
  key: string[];
  check: string[];
  sweeps: string[];
  ran: { files: string[]; code: number; seconds: number }[];
  made: string[];
}

interface Sheet {
  name: string;
  kind: Kind;
  path: string;
  args: string[];
  shares: number;
}

export const SHEETS: Sheet[] = [
  {
    name: "forming-stars",
    kind: "forming",
    path: "docs/generated/forming-stars.md",
    args: ["forming", "--stars"],
    shares: 12,
  },
  {
    name: "forming",
    kind: "forming",
    path: "docs/generated/forming.md",
    args: ["forming"],
    shares: 4,
  },
  {
    name: "census",
    kind: "census",
    path: "docs/generated/census.md",
    args: ["census", "--layout", "process"],
    shares: 2,
  },
  {
    name: "census-empirical",
    kind: "census",
    path: "docs/generated/census-empirical.md",
    args: ["census", "--layout", "empirical"],
    shares: 2,
  },
  {
    name: "forming-ladder",
    kind: "forming",
    path: "docs/generated/forming-ladder.md",
    args: ["forming", "--layout", "ladder"],
    shares: 1,
  },
  {
    name: "forming-layer",
    kind: "forming",
    path: "docs/generated/forming-layer.md",
    args: ["forming", "--layout", "layer"],
    shares: 1,
  },
  {
    name: "forming-stars-ladder",
    kind: "forming",
    path: "docs/generated/forming-stars-ladder.md",
    args: ["forming", "--layout", "ladder", "--stars"],
    shares: 1,
  },
  {
    name: "forming-stars-layer",
    kind: "forming",
    path: "docs/generated/forming-stars-layer.md",
    args: ["forming", "--layout", "layer", "--stars"],
    shares: 1,
  },
];

const ONLY = /^Only: (.*)$/m;
const EXAMPLES_SHARES = 20;
const EXAMPLES = "packages/nature/bin/examples.ts";

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function pnpmRan(name: string, args: string[]): Promise<Ran> {
  return ran("pnpm", args, { cwd: ROOT, shown: true }).then(({ code, seconds, told }) => ({
    files: [name],
    code,
    seconds,
    told,
  }));
}

function examplesRan(name: string, args: string[]): Promise<Ran> {
  return ran(process.execPath, [EXAMPLES, ...args], { cwd: ROOT, shown: true }).then(
    ({ code, seconds, told }) => ({ files: [name], code, seconds, told }),
  );
}

function shareOf(sheet: Sheet, at: number): string {
  return `${sheet.name}-share-${at}`;
}

function wholeJobs(): Job[] {
  const whole = SHEETS.filter(({ shares }) => shares === 1);
  return KINDS.flatMap((kind) => {
    const sheets = whole.filter((sheet) => sheet.kind === kind);
    return sheets.length === 0
      ? []
      : [
          {
            name: `${kind}-sheets`,
            kind,
            stage: "run",
            sheets: sheets.map(({ path }) => path),
            tasks: () => sheets.map(({ name, args }) => pnpmRan(name, args)),
          },
        ];
  });
}

function sharedJobs(sheet: Sheet): Job[] {
  const { name, kind, path, args, shares } = sheet;
  return [
    ...Array.from(
      { length: shares },
      (_, at): Job => ({
        name: shareOf(sheet, at),
        kind,
        stage: "share",
        sheets: [],
        tasks: ({ data }) => [
          pnpmRan(shareOf(sheet, at), [
            ...args,
            "--share",
            `${at}/${shares}`,
            "--into",
            join(data, `${shareOf(sheet, at)}.share`),
          ]),
        ],
      }),
    ),
    {
      name,
      kind,
      stage: "compose",
      sheets: [path],
      tasks: ({ data }) => [pnpmRan(name, [...args, "--from", data])],
    },
  ];
}

function examplesJobs(): Job[] {
  const named = (at: number) => `examples-share-${at}`;
  return [
    ...Array.from(
      { length: EXAMPLES_SHARES },
      (_, at): Job => ({
        name: named(at),
        kind: "examples",
        stage: "find",
        sheets: [],
        tasks: ({ data }) => [
          examplesRan(named(at), [
            "--share",
            `${at}/${EXAMPLES_SHARES}`,
            "--into",
            join(data, `${named(at)}.share`),
          ]),
        ],
      }),
    ),
    {
      name: "examples",
      kind: "examples",
      stage: "found",
      sheets: [EXAMPLES_PATH],
      tasks: ({ data }) => [examplesRan("examples", ["--from", data, "--write"])],
    },
  ];
}

export function jobsOf(): Job[] {
  return [
    ...examplesJobs(),
    ...SHEETS.filter(({ shares }) => shares > 1).flatMap(sharedJobs),
    ...lanesFound().map(
      (lane, at): Job => ({
        name: `sweeps-${at + 1}`,
        kind: "sweeps",
        stage: "run",
        sheets: [],
        tasks: () => [laneRan(lane)],
      }),
    ),
    ...groupsFound().map(
      (group, at): Job => ({
        name: `check-${at + 1}`,
        kind: "check",
        stage: "run",
        sheets: [],
        tasks: () => [testsRan(group)],
      }),
    ),
    {
      name: "gate",
      kind: "gate",
      stage: "run",
      sheets: [],
      tasks: ({ out }) => [pnpmRan("gate", ["gate", "--found", join(out, "found.json")])],
    },
    ...wholeJobs(),
    {
      name: "check-steps",
      kind: "check",
      stage: "run",
      sheets: [],
      tasks: () => STEPS.map(stepRan),
    },
  ];
}

export function examplesStale(): boolean {
  const path = join(ROOT, EXAMPLES_PATH);
  const kept = existsSync(path)
    ? (JSON.parse(readFileSync(path, "utf8")) as { head: string })
    : null;
  return reachOf([new URL("../test/examples.ts", import.meta.url)]).head !== kept?.head;
}

export function kindsOf(said: string): Kind[] {
  const named = said
    .split(/[\s,]+/)
    .map((word) => word.trim())
    .filter((word) => word !== "");
  const kinds = KINDS.filter((kind) => named.includes(kind));
  if (kinds.length < named.length) {
    throw new Error(`Name kinds among ${KINDS.join(", ")}: ${said}`);
  }
  if (kinds.length > 0) {
    return kinds;
  }
  const stale = examplesStale();
  return KINDS.filter((kind) => kind !== "examples" || stale);
}

export function onlyOf(message: string): string {
  return ONLY.exec(message)?.[1] ?? "";
}

function plan(kinds: Kind[]): void {
  const chosen = jobsOf().filter(({ kind }) => kinds.includes(kind));
  for (const stage of STAGES) {
    print(
      `${stage}=${JSON.stringify(chosen.filter((job) => job.stage === stage).map(({ name }) => name))}`,
    );
  }
}

function copied(from: string, into: string): boolean {
  if (!existsSync(from)) {
    return false;
  }
  mkdirSync(into, { recursive: true });
  copyFileSync(from, join(into, basename(from)));
  return true;
}

async function run(job: Job, { out, data }: Folders, examples?: string): Promise<number> {
  mkdirSync(out, { recursive: true });
  mkdirSync(data, { recursive: true });
  if (examples !== undefined && existsSync(examples)) {
    copyFileSync(examples, join(ROOT, EXAMPLES_PATH));
    print(`${EXAMPLES_PATH}: taken from the examples job`);
  }
  const since = Date.now();
  const entries = [entriesNow()];
  const sweeps = [sweepsKeyNow()];
  const start = performance.now();
  const ended = await Promise.all(job.tasks({ out, data }));
  const seconds = (performance.now() - start) / 1000;
  entries.push(entriesNow());
  sweeps.push(sweepsKeyNow());
  const key = entries.map((one) => keyOf(one));
  const lines = ended.map(ranLine);
  print(lines.join("\n"));
  const code = ended.every((one) => one.code === 0) ? 0 : 1;
  const made = job.sheets.filter((path) => {
    const file = join(ROOT, path);
    return existsSync(file) && statSync(file).mtimeMs >= since && copied(file, join(out, "made"));
  });
  if (job.kind === "gate") {
    for (const ending of ["json", "log"]) {
      copied(join(RECORDS, `gate-${key[1]}.${ending}`), join(out, "records"));
    }
  }
  const told = [...ended.map((one) => one.told.toString()), ...lines].join("\n");
  writeFileSync(join(out, "log.txt"), `${told}\n`);
  const result: Result = {
    name: job.name,
    kind: job.kind,
    code,
    seconds,
    node: process.version,
    key,
    check: entries.map((one) => keyOf(one, "check")),
    sweeps,
    ran: ended.map(({ files, code, seconds }) => ({ files, code, seconds })),
    made,
  };
  writeFileSync(join(out, "result.json"), `${JSON.stringify(result, null, 2)}\n`);
  return code;
}

if (import.meta.main) {
  const { values } = parseArgs({
    options: {
      plan: { type: "boolean", default: false },
      run: { type: "string" },
      out: { type: "string" },
      data: { type: "string" },
      examples: { type: "string" },
    },
  });
  if (values.plan) {
    const asked = process.env.ONLY ?? "";
    plan(kindsOf(asked === "" ? onlyOf(process.env.MESSAGE ?? "") : asked));
  } else if (values.run !== undefined && values.out !== undefined && values.data !== undefined) {
    const job = jobsOf().find(({ name }) => name === values.run);
    if (job === undefined) {
      throw new Error(`No job is named ${values.run}.`);
    }
    const folders = { out: resolve(values.out), data: resolve(values.data) };
    process.exitCode = await run(job, folders, values.examples);
  } else {
    throw new Error(
      "Use --plan, or --run <job> --out <folder> --data <folder> [--examples <file>].",
    );
  }
}
