import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { cpus } from "node:os";
import { basename, join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { GATE, type Keyed, keyedOf, type Reaching, treeNow } from "./keys.ts";
import { reachOf, sweepsKeyNow } from "./reach.ts";
import { EXAMPLES_PATH, RECORDS, ROOT } from "./records.ts";
import { type Ran, ran, ranLine } from "./spawned.ts";
import { type Lane, laneComposedRan, laneRan, laneShareRan, lanesFound } from "./sweeps.ts";
import { type CheckUnit, checkUnitsNow, gateRan } from "./units.ts";

export const KINDS = ["check", "sweeps", "gate", "census", "forming", "examples"] as const;

export type Kind = (typeof KINDS)[number];

export const STAGES = ["find", "first", "found", "then", "last", "compose"] as const;

export type Stage = (typeof STAGES)[number];

interface Folders {
  out: string;
  data: string;
}

export interface Unit {
  name: string;
  kind: Kind;
  reads: boolean;
  shared: boolean;
  seconds: number;
  sheets: string[];
  keyed?: Reaching;
  tasks: (folders: Folders, keyed: Keyed | null) => Promise<Ran>[];
}

export interface Job {
  name: string;
  kind: Kind;
  stage: Stage;
  seconds: number;
  units: Unit[];
}

export interface Result {
  name: string;
  kind: Kind;
  stage: Stage;
  code: number;
  seconds: number;
  node: string;
  cpu: string;
  keys: Record<string, string[]>;
  codes: Record<string, number>;
  sweeps: string[];
  ran: { files: string[]; code: number; seconds: number }[];
  units: Record<string, number>;
  made: string[];
}

export interface Sheet {
  name: string;
  kind: Kind;
  path: string;
  args: string[];
}

export interface Costs {
  runs: number[];
  seconds: Record<string, number[]>;
  files?: Record<string, number[]>;
}

export const SHEETS: Sheet[] = [
  {
    name: "forming-stars",
    kind: "forming",
    path: "docs/generated/forming-stars.md",
    args: ["forming", "--stars"],
  },
  { name: "forming", kind: "forming", path: "docs/generated/forming.md", args: ["forming"] },
  {
    name: "census",
    kind: "census",
    path: "docs/generated/census.md",
    args: ["census", "--layout", "process"],
  },
  {
    name: "census-empirical",
    kind: "census",
    path: "docs/generated/census-empirical.md",
    args: ["census", "--layout", "empirical"],
  },
  {
    name: "forming-ladder",
    kind: "forming",
    path: "docs/generated/forming-ladder.md",
    args: ["forming", "--layout", "ladder"],
  },
  {
    name: "forming-layer",
    kind: "forming",
    path: "docs/generated/forming-layer.md",
    args: ["forming", "--layout", "layer"],
  },
  {
    name: "forming-stars-ladder",
    kind: "forming",
    path: "docs/generated/forming-stars-ladder.md",
    args: ["forming", "--layout", "ladder", "--stars"],
  },
  {
    name: "forming-stars-layer",
    kind: "forming",
    path: "docs/generated/forming-stars-layer.md",
    args: ["forming", "--layout", "layer", "--stars"],
  },
];

export const COSTS_PATH = "docs/generated/costs.json";
export const SETUP = "setup";
export const SHARED = /^(.+)-share-(\d+)-of-(\d+)$/;
const SLOTS = 20;
const SHARE_SECONDS = 240;
const EXAMPLES_SECONDS = 90;
const FIRST_LEAST = 2;
const SETUP_SECONDS = 20;
const LIGHT_SECONDS = 30;
const GROUP_SECONDS = 800;
const KEPT_RUNS = 4;
const ONLY = /^Only: (.*)$/m;
const LEFT = /^Left: (.*)$/m;
const NUMBERED = /^sweeps-(\d+)$/;
const EXAMPLES = "packages/nature/bin/examples.ts";
const READER = new URL("../test/examples.ts", import.meta.url).href;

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

function summed(values: number[]): number {
  return values.reduce((sum, value) => sum + value, 0);
}

export function costsNow(): Costs {
  const path = join(ROOT, COSTS_PATH);
  return existsSync(path)
    ? (JSON.parse(readFileSync(path, "utf8")) as Costs)
    : { runs: [], seconds: {} };
}

function meanOf(kept: number[]): number | null {
  return kept.length === 0 ? null : summed(kept) / kept.length;
}

function costOf(costs: Costs, name: string, unknown: number): number {
  return meanOf(costs.seconds[name] ?? []) ?? unknown;
}

export function fileCostsOf({ files = {} }: Costs): Map<string, number> {
  return new Map(Object.entries(files).map(([name, kept]) => [name, meanOf(kept) ?? 0]));
}

function groupCostOf(costs: Costs, name: string, files: string[]): number {
  const known = fileCostsOf(costs);
  return files.every((file) => known.has(file))
    ? summed(files.map((file) => known.get(file) ?? 0))
    : costOf(costs, name, GROUP_SECONDS);
}

function keptWith(
  kept: Record<string, number[]>,
  measured: ReadonlyMap<string, number>,
): Record<string, number[]> {
  const all = { ...kept };
  for (const [name, value] of measured) {
    all[name] = [Math.round(value), ...(all[name] ?? [])].slice(0, KEPT_RUNS);
  }
  return Object.fromEntries(
    Object.keys(all)
      .sort()
      .map((name) => [name, all[name]]),
  );
}

export function costsAfter(
  costs: Costs,
  id: number,
  measured: ReadonlyMap<string, number>,
  spent: ReadonlyMap<string, number>,
): Costs {
  return {
    runs: [id, ...costs.runs.filter((one) => one !== id)].slice(0, KEPT_RUNS),
    seconds: keptWith(costs.seconds, measured),
    files: keptWith(costs.files ?? {}, spent),
  };
}

export function costsText(costs: Costs): string {
  const lines = (kept: Record<string, number[]>) =>
    Object.entries(kept)
      .map(([name, seconds]) => `    ${JSON.stringify(name)}: [${seconds.join(", ")}]`)
      .join(",\n");
  const { runs, seconds, files = {} } = costs;
  return `{\n  "runs": [${runs.join(", ")}],\n  "seconds": {\n${lines(seconds)}\n  },\n  "files": {\n${lines(files)}\n  }\n}\n`;
}

function shareUnit(sheet: Sheet | null, at: number, of: number, seconds: number): Unit {
  const name = `${sheet?.name ?? "examples"}-share-${at}-of-${of}`;
  const into = (data: string) => join(data, `${name}.share`);
  return {
    name,
    kind: sheet?.kind ?? "examples",
    reads: false,
    shared: true,
    seconds,
    sheets: [],
    tasks: ({ data }) => [
      sheet === null
        ? examplesRan(name, ["--share", `${at}/${of}`, "--into", into(data)])
        : pnpmRan(name, [...sheet.args, "--share", `${at}/${of}`, "--into", into(data)]),
    ],
  };
}

function wholeUnit(sheet: Sheet, seconds: number): Unit {
  return {
    name: sheet.name,
    kind: sheet.kind,
    reads: false,
    shared: false,
    seconds,
    sheets: [sheet.path],
    tasks: () => [pnpmRan(sheet.name, sheet.args)],
  };
}

function sheetUnits(sheet: Sheet, costs: Costs): Unit[] {
  const seconds = costOf(costs, sheet.name, SHARE_SECONDS);
  const shares = Math.max(1, Math.ceil(seconds / SHARE_SECONDS));
  return shares === 1
    ? [wholeUnit(sheet, seconds)]
    : Array.from({ length: shares }, (_, at) => shareUnit(sheet, at, shares, seconds / shares));
}

function readsExamples(files: string[]): boolean {
  const entries = files.map((name) => new URL(`../test/${name}.sweep.ts`, import.meta.url));
  return reachOf(entries).kept.has(READER);
}

function checkUnitOf(unit: CheckUnit, costs: Costs, reads: boolean): Unit {
  return {
    name: unit.name,
    kind: "check",
    reads,
    shared: false,
    seconds: unit.light
      ? costOf(costs, unit.name, LIGHT_SECONDS)
      : groupCostOf(costs, unit.name, unit.passes),
    sheets: [],
    keyed: unit,
    tasks: (_, keyed) => [unit.run(keyed ?? keyedOf(unit, treeNow()), true)],
  };
}

function checkUnits(costs: Costs): Unit[] {
  const tree = treeNow();
  return checkUnitsNow(tree).map((unit) =>
    checkUnitOf(unit, costs, unit.filesOf(tree).includes(EXAMPLES_PATH)),
  );
}

function laneNamed(at: number): string {
  return `sweeps-${at + 1}`;
}

function laneOf(name: string): Lane | undefined {
  const numbered = NUMBERED.exec(name);
  return numbered === null ? undefined : lanesFound()[Number(numbered[1]) - 1];
}

function laneShareUnit(
  lane: Lane,
  of: string,
  [at, shares]: [number, number],
  seconds: number,
  reads: boolean,
): Unit {
  const name = `${of}-share-${at}-of-${shares}`;
  return {
    name,
    kind: "sweeps",
    reads,
    shared: true,
    seconds,
    sheets: [],
    tasks: ({ data }) => [laneShareRan(lane, at, shares, join(data, `${name}.share`))],
  };
}

function sweepUnits(costs: Costs): Unit[] {
  return lanesFound().flatMap((lane, at): Unit[] => {
    const name = laneNamed(at);
    const reads = readsExamples(lane.files);
    const seconds = costOf(costs, name, SHARE_SECONDS);
    const shares = lane.cut === true ? Math.max(1, Math.ceil(seconds / SHARE_SECONDS)) : 1;
    return shares === 1
      ? [
          {
            name,
            kind: "sweeps",
            reads,
            shared: false,
            seconds,
            sheets: [],
            tasks: () => [laneRan(lane)],
          },
        ]
      : Array.from({ length: shares }, (_, share) =>
          laneShareUnit(lane, name, [share, shares], seconds / shares, reads),
        );
  });
}

function gateUnit(costs: Costs): Unit {
  return {
    name: GATE.name,
    kind: "gate",
    reads: GATE.filesOf(treeNow()).includes(EXAMPLES_PATH),
    shared: false,
    seconds: costOf(costs, GATE.name, SHARE_SECONDS),
    sheets: [],
    keyed: GATE,
    tasks: ({ out }, keyed) => [
      gateRan(keyed ?? keyedOf(GATE, treeNow()), ["--found", join(out, "found.json")]),
    ],
  };
}

function composeJob(sheet: Sheet | null): Job {
  const name = sheet?.name ?? "examples";
  return {
    name,
    kind: sheet?.kind ?? "examples",
    stage: sheet === null ? "found" : "compose",
    seconds: 0,
    units: [
      {
        name,
        kind: sheet?.kind ?? "examples",
        reads: false,
        shared: false,
        seconds: 0,
        sheets: [sheet?.path ?? EXAMPLES_PATH],
        tasks: ({ data }) => [
          sheet === null
            ? examplesRan(name, ["--from", data, "--write"])
            : pnpmRan(name, [...sheet.args, "--from", data]),
        ],
      },
    ],
  };
}

function laneComposeJob(lane: Lane, name: string): Job {
  return {
    name,
    kind: "sweeps",
    stage: "compose",
    seconds: 0,
    units: [
      {
        name,
        kind: "sweeps",
        reads: false,
        shared: false,
        seconds: 0,
        sheets: [],
        tasks: ({ data }) => [laneComposedRan(lane, data)],
      },
    ],
  };
}

function examplesJobs(costs: Costs): Job[] {
  const seconds = costOf(costs, "examples", (SLOTS - FIRST_LEAST) * EXAMPLES_SECONDS);
  const shares = Math.min(SLOTS - FIRST_LEAST, Math.max(1, Math.ceil(seconds / EXAMPLES_SECONDS)));
  return [
    ...Array.from({ length: shares }, (_, at): Job => {
      const unit = shareUnit(null, at, shares, seconds / shares);
      return {
        name: unit.name,
        kind: "examples",
        stage: "find",
        seconds: unit.seconds,
        units: [unit],
      };
    }),
    composeJob(null),
  ];
}

function unitsOf(kinds: Kind[], left: ReadonlySet<string>, costs: Costs): Unit[] {
  return [
    ...(kinds.includes("check") ? checkUnits(costs).filter(({ name }) => !left.has(name)) : []),
    ...(kinds.includes("sweeps") && !left.has("sweeps") ? sweepUnits(costs) : []),
    ...(kinds.includes("gate") && !left.has(GATE.name) ? [gateUnit(costs)] : []),
    ...SHEETS.filter(({ name, kind }) => kinds.includes(kind) && !left.has(name)).flatMap((sheet) =>
      sheetUnits(sheet, costs),
    ),
  ];
}

function packed(units: Unit[], setup: number): Omit<Job, "stage">[] {
  const bins: Unit[][] = [];
  for (const unit of [...units].sort((one, two) => two.seconds - one.seconds)) {
    const bin = unit.shared
      ? undefined
      : bins.find(
          ([head, ...rest]) =>
            !head.shared &&
            head.kind === unit.kind &&
            head.reads === unit.reads &&
            summed([head, ...rest, unit].map(({ seconds }) => seconds)) <= SHARE_SECONDS,
        );
    if (bin === undefined) {
      bins.push([unit]);
    } else {
      bin.push(unit);
    }
  }
  return bins.map((units) => ({
    name: units.map(({ name }) => name).join("+"),
    kind: units[0].kind,
    seconds: setup + summed(units.map(({ seconds }) => seconds)),
    units,
  }));
}

export function planOf(kinds: Kind[], left: ReadonlySet<string>, costs: Costs): Job[] {
  const examples = kinds.includes("examples") ? examplesJobs(costs) : [];
  const finding = examples.filter(({ stage }) => stage === "find").length;
  const units = unitsOf(kinds, left, costs);
  const jobs = packed(units, costOf(costs, SETUP, SETUP_SECONDS)).sort(
    (one, two) => two.seconds - one.seconds,
  );
  const first = jobs
    .filter(({ units }) => units.every(({ reads, shared }) => !shared && (finding === 0 || !reads)))
    .slice(0, SLOTS - Math.max(finding, 1));
  const rest = jobs.filter((job) => !first.includes(job));
  const then = rest.slice(0, SLOTS - first.length - 1);
  const staged = (stage: Stage) => (job: Omit<Job, "stage">) => ({ ...job, stage });
  return [
    ...examples,
    ...first.map(staged("first")),
    ...then.map(staged("then")),
    ...rest.slice(then.length).map(staged("last")),
    ...SHEETS.filter(({ name }) => units.some((unit) => SHARED.exec(unit.name)?.[1] === name)).map(
      composeJob,
    ),
    ...lanesFound().flatMap((lane, at) =>
      units.some((unit) => SHARED.exec(unit.name)?.[1] === laneNamed(at))
        ? [laneComposeJob(lane, laneNamed(at))]
        : [],
    ),
  ];
}

function unitNamed(name: string): Unit {
  const shared = SHARED.exec(name);
  const numbered = NUMBERED.exec(name);
  const sheet = SHEETS.find((one) => one.name === (shared?.[1] ?? name));
  const none: Costs = { runs: [], seconds: {} };
  if (shared !== null && (sheet !== undefined || shared[1] === "examples")) {
    return shareUnit(sheet ?? null, Number(shared[2]), Number(shared[3]), 0);
  }
  const lane = shared === null ? undefined : laneOf(shared[1]);
  if (shared !== null && lane !== undefined) {
    return laneShareUnit(lane, shared[1], [Number(shared[2]), Number(shared[3])], 0, false);
  }
  const found = (numbered === null ? checkUnits(none) : sweepUnits(none)).find(
    (unit) => unit.name === name,
  );
  if (found !== undefined) {
    return found;
  }
  if (name === GATE.name) {
    return gateUnit(none);
  }
  if (sheet !== undefined) {
    return wholeUnit(sheet, 0);
  }
  throw new Error(`No unit is named ${name}.`);
}

function jobNamed(name: string, stage: Stage): Job {
  const lane = stage === "compose" ? laneOf(name) : undefined;
  if (lane !== undefined) {
    return laneComposeJob(lane, name);
  }
  if (stage === "compose" || stage === "found") {
    const sheet = SHEETS.find((one) => one.name === name);
    if (sheet === undefined && name !== "examples") {
      throw new Error(`No sheet is named ${name}.`);
    }
    return composeJob(sheet ?? null);
  }
  const units = name.split("+").map(unitNamed);
  return { name, kind: units[0].kind, stage, seconds: 0, units };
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

export function leftOf(message: string): Set<string> {
  return new Set(
    (LEFT.exec(message)?.[1] ?? "")
      .split(/[\s,]+/)
      .map((word) => word.trim())
      .filter((word) => word !== ""),
  );
}

function plan(kinds: Kind[], left: ReadonlySet<string>): void {
  const jobs = planOf(kinds, left, costsNow());
  for (const stage of STAGES) {
    print(
      `${stage}=${JSON.stringify(jobs.filter((job) => job.stage === stage).map(({ name }) => name))}`,
    );
  }
  print(`apart=${jobs.some(({ stage }) => stage === "find")}`);
}

function copied(from: string, into: string): boolean {
  if (!existsSync(from)) {
    return false;
  }
  mkdirSync(into, { recursive: true });
  copyFileSync(from, join(into, basename(from)));
  return true;
}

async function run(
  job: Job,
  { out, data }: Folders,
  examples: string | undefined,
  apart: boolean,
): Promise<number> {
  mkdirSync(out, { recursive: true });
  mkdirSync(data, { recursive: true });
  if (examples !== undefined && existsSync(examples)) {
    copyFileSync(examples, join(ROOT, EXAMPLES_PATH));
    print(`${EXAMPLES_PATH}: taken from the examples job`);
  }
  if (apart) {
    rmSync(join(ROOT, EXAMPLES_PATH), { force: true });
    print(`${EXAMPLES_PATH}: removed, as the examples are made beside this job`);
  }
  const since = Date.now();
  const reaching = job.units.flatMap(({ keyed }) => (keyed === undefined ? [] : [keyed]));
  const keyedNow = () => {
    const tree = treeNow();
    return new Map(reaching.map((one) => [one.name, keyedOf(one, tree)]));
  };
  const first = keyedNow();
  const sweeps = [sweepsKeyNow()];
  const start = performance.now();
  const ended: Ran[] = [];
  const units: Record<string, number> = {};
  const codes: Record<string, number> = {};
  mkdirSync(join(out, "units"), { recursive: true });
  for (const unit of job.units) {
    const begun = performance.now();
    const done = await Promise.all(unit.tasks({ out, data }, first.get(unit.name) ?? null));
    ended.push(...done);
    units[unit.name] = (performance.now() - begun) / 1000;
    codes[unit.name] = done.every((one) => one.code === 0) ? 0 : 1;
    const told = [...done.map((one) => one.told.toString().trimEnd()), ...done.map(ranLine)];
    writeFileSync(join(out, "units", `${unit.name}.txt`), `${told.join("\n")}\n`);
  }
  const seconds = (performance.now() - start) / 1000;
  const last = keyedNow();
  sweeps.push(sweepsKeyNow());
  const keys = Object.fromEntries(
    reaching.map(({ name }) => [name, [first, last].map((one) => one.get(name)?.key ?? "")]),
  );
  const lines = ended.map(ranLine);
  print(lines.join("\n"));
  const code = ended.every((one) => one.code === 0) ? 0 : 1;
  const made = job.units
    .flatMap(({ sheets }) => sheets)
    .filter((path) => {
      const file = join(ROOT, path);
      return existsSync(file) && statSync(file).mtimeMs >= since && copied(file, join(out, "made"));
    });
  const gateKey = keys[GATE.name]?.[1];
  if (gateKey !== undefined) {
    for (const ending of ["json", "log"]) {
      copied(join(RECORDS, `gate-${gateKey}.${ending}`), join(out, "records"));
    }
  }
  const told = [...ended.map((one) => one.told.toString()), ...lines].join("\n");
  writeFileSync(join(out, "log.txt"), `${told}\n`);
  const result: Result = {
    name: job.name,
    kind: job.kind,
    stage: job.stage,
    code,
    seconds,
    node: process.version,
    cpu: cpus()[0]?.model.trim() ?? "unknown",
    keys,
    codes,
    sweeps,
    ran: ended.map(({ files, code, seconds }) => ({ files, code, seconds })),
    units,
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
      stage: { type: "string" },
      out: { type: "string" },
      data: { type: "string" },
      examples: { type: "string" },
      apart: { type: "boolean", default: false },
    },
  });
  const stage = STAGES.find((one) => one === values.stage);
  if (values.plan) {
    const asked = process.env.ONLY ?? "";
    const message = process.env.MESSAGE ?? "";
    const only = asked === "" ? onlyOf(message) : asked;
    plan(kindsOf(only), asked === "" ? leftOf(message) : new Set());
  } else if (
    values.run !== undefined &&
    stage !== undefined &&
    values.out !== undefined &&
    values.data !== undefined
  ) {
    const folders = { out: resolve(values.out), data: resolve(values.data) };
    const job = jobNamed(values.run, stage);
    process.exitCode = await run(job, folders, values.examples, values.apart);
  } else {
    throw new Error(
      `Use --plan, or --run <job> --stage ${STAGES.join("|")} --out <folder> --data <folder> [--examples <file>] [--apart].`,
    );
  }
}
