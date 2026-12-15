import { copyFileSync, existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { sweepsKeyNow } from "./reach.ts";
import { keyNow, RECORDS, ROOT } from "./records.ts";
import { type Ran, ran, ranLine } from "./spawned.ts";
import { laneRan, lanesFound } from "./sweeps.ts";
import { groupsFound, STEPS, stepRan, testsRan } from "./tests.ts";

export const KINDS = ["check", "sweeps", "gate", "census", "forming"] as const;

export type Kind = (typeof KINDS)[number];

export type Stage = "run" | "share" | "compose";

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

export function jobsOf(): Job[] {
  return [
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
      tasks: () => [pnpmRan("gate", ["gate"])],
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

export function kindsOf(said: string): Kind[] {
  const named = said
    .split(/[\s,]+/)
    .map((word) => word.trim())
    .filter((word) => word !== "");
  const kinds = KINDS.filter((kind) => named.includes(kind));
  if (kinds.length < named.length) {
    throw new Error(`Name kinds among ${KINDS.join(", ")}: ${said}`);
  }
  return kinds.length === 0 ? [...KINDS] : kinds;
}

export function onlyOf(message: string): string {
  return ONLY.exec(message)?.[1] ?? "";
}

function plan(kinds: Kind[]): void {
  const chosen = jobsOf().filter(({ kind }) => kinds.includes(kind));
  for (const stage of ["run", "share", "compose"] as const) {
    print(
      `${stage}=${JSON.stringify(chosen.filter((job) => job.stage === stage).map(({ name }) => name))}`,
    );
  }
}

function copied(from: string, into: string): string[] {
  if (!existsSync(from)) {
    return [];
  }
  mkdirSync(into, { recursive: true });
  copyFileSync(from, join(into, basename(from)));
  return [basename(from)];
}

async function run(job: Job, { out, data }: Folders): Promise<number> {
  mkdirSync(out, { recursive: true });
  mkdirSync(data, { recursive: true });
  const since = Date.now();
  const key = [keyNow()];
  const sweeps = [sweepsKeyNow()];
  const start = performance.now();
  const ended = await Promise.all(job.tasks({ out, data }));
  const seconds = (performance.now() - start) / 1000;
  key.push(keyNow());
  sweeps.push(sweepsKeyNow());
  const lines = ended.map(ranLine);
  print(lines.join("\n"));
  const code = ended.every((one) => one.code === 0) ? 0 : 1;
  const made = job.sheets
    .map((path) => join(ROOT, path))
    .filter((path) => existsSync(path) && statSync(path).mtimeMs >= since)
    .flatMap((path) => copied(path, join(out, "made")));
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
    process.exitCode = await run(job, { out: resolve(values.out), data: resolve(values.data) });
  } else {
    throw new Error("Use --plan, or --run <job> --out <folder> --data <folder>.");
  }
}
