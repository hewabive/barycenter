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
import { basesIn, sharedRecords } from "./bases.ts";
import { SHARES } from "./carried.ts";
import { GATE, type Keyed, keyedOf, type Reaching, treeNow } from "./keys.ts";
import { listsIn } from "./lives.ts";
import { reachOf, sweepsKeyNow } from "./reach.ts";
import { EXAMPLES_PATH, RECORDS, ROOT } from "./records.ts";
import { REGIONS_PATH } from "./sheets.ts";
import { type Ran, ran, ranLine } from "./spawned.ts";
import { laneRan, lanesFound } from "./sweeps.ts";
import { type CheckUnit, checkUnitsNow, gateRan } from "./units.ts";

export const BODIES = "gate-bodies";
export const EMPIRICAL = "census-empirical";
export const TWICE = "census-2";
export const REGIONS = "regions";
export const KINDS = [
  "check",
  "sweeps",
  "gate",
  BODIES,
  "census",
  EMPIRICAL,
  TWICE,
  "forming",
  REGIONS,
  "examples",
] as const;

export type Kind = (typeof KINDS)[number];

export const STAGES = [
  "find",
  "first",
  "lanes",
  "count",
  "found",
  "counted",
  "carry",
  "then",
  "carried",
  "last",
  "whole",
  "compose",
] as const;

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
  beside?: boolean;
  seconds: number;
  sheets: string[];
  keyed?: Reaching & { parts?: Reaching[] };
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
  path: string | null;
  args: string[];
  parted?: boolean;
  alone?: boolean;
  seconds?: number;
}

export interface Costs {
  runs: number[];
  seconds: Record<string, number[]>;
  files?: Record<string, number[]>;
  slow?: Record<string, SlowSeeds>;
}

export type SlowSeeds = Record<string, number>;

const TWICE_SECONDS = 1800;
const REGIONS_SECONDS = 200;

export const SHEETS: Sheet[] = [
  {
    name: "forming-stars",
    kind: "forming",
    path: "docs/generated/forming-stars.md",
    args: ["forming", "--stars"],
    parted: true,
  },
  { name: "forming", kind: "forming", path: "docs/generated/forming.md", args: ["forming"] },
  {
    name: "census",
    kind: "census",
    path: "docs/generated/census.md",
    args: ["census", "--layout", "process"],
  },
  {
    name: EMPIRICAL,
    kind: EMPIRICAL,
    path: "docs/generated/census-empirical.md",
    args: ["census", "--layout", "empirical"],
  },
  {
    name: TWICE,
    kind: TWICE,
    path: null,
    args: ["census", "--layout", "process", "--detail", "2"],
    seconds: TWICE_SECONDS,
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
  {
    name: REGIONS,
    kind: REGIONS,
    path: REGIONS_PATH,
    args: [REGIONS],
    alone: true,
    seconds: REGIONS_SECONDS,
  },
];

export const COSTS_PATH = "docs/generated/costs.json";
export const SETUP = "setup";
export const SHARED = /^(.+)-share-(\d+)-of-(\d+)$/;
const EARLY: Kind = "census";
const SLOTS = 20;
const SHARE_SECONDS = 240;
const DISK_SHARE_SECONDS = 600;
const SHARE_SLACK = 0.2;
const CARRY_SECONDS = 180;
const EXAMPLES_SECONDS = 90;
const FIRST_LEAST = 2;
const SETUP_SECONDS = 20;
const LIGHT_SECONDS = 30;
const GROUP_SECONDS = 800;
const LANE_SECONDS = 1000;
const BESIDE = 2;
const KEPT_RUNS = 4;
const JUMP = 2;
const ONLY = /^Only: (.*)$/m;
const LEFT = /^Left: (.*)$/m;
const CARRY = /^Carry: (.*)$/m;
const CARRYING = /^(.+)-carry-(\d+)-of-(\d+)$/;
const DECIDED = /^(.+)-carried$/;
const NUMBERED = /^sweeps-(\d+)$/;
const LAID_SLOWLY =
  /^(?:sketchSystem\((\d+), .* counted by pnpm census|seed (\d+) of the examples laid as .*): (\d+) s$/;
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

export function middleOf(kept: number[]): number | null {
  const sorted = [...kept].sort((one, two) => one - two);
  const half = (sorted.length - 1) / 2;
  return kept.length === 0 ? null : (sorted[Math.floor(half)] + sorted[Math.ceil(half)]) / 2;
}

export function keptTime(kept: number[]): number | null {
  const [newest, ...older] = kept;
  const before = middleOf(older);
  return before !== null && (newest > JUMP * before || JUMP * newest < before)
    ? newest
    : middleOf(kept);
}

function costOf(costs: Costs, name: string, unknown: number): number {
  return keptTime(costs.seconds[name] ?? []) ?? unknown;
}

export function fileCostsOf({ files = {} }: Costs): Map<string, number> {
  return new Map(Object.entries(files).map(([name, kept]) => [name, keptTime(kept) ?? 0]));
}

function groupCostOf(costs: Costs, name: string, files: string[]): number {
  const known = fileCostsOf(costs);
  return files.every((file) => known.has(file))
    ? summed(files.map((file) => known.get(file) ?? 0))
    : Math.max(costOf(costs, name, 0), GROUP_SECONDS);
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

function shareSecondsOf({ seconds }: Costs, sheet: string): number[] {
  const shares = Object.entries(seconds).flatMap(([name, kept]) => {
    const [, of, at, all] = SHARED.exec(name) ?? [];
    return of === sheet ? [{ at: Number(at), of: Number(all), seconds: keptTime(kept) ?? 0 }] : [];
  });
  return shares.every(({ of }) => of === shares.length)
    ? shares.sort((one, two) => one.at - two.at).map((share) => share.seconds)
    : [];
}

function ofOneCut(
  seconds: Record<string, number[]>,
  measured: ReadonlyMap<string, number>,
): Record<string, number[]> {
  const cuts = new Map(
    [...measured.keys()].flatMap((name): [string, string][] => {
      const [, sheet, , of] = SHARED.exec(name) ?? [];
      return sheet === undefined ? [] : [[sheet, of]];
    }),
  );
  return Object.fromEntries(
    Object.entries(seconds).filter(([name]) => {
      const [, sheet, , of] = SHARED.exec(name) ?? [];
      return sheet === undefined || (cuts.get(sheet) ?? of) === of;
    }),
  );
}

export function costsAfter(
  costs: Costs,
  id: number,
  measured: ReadonlyMap<string, number>,
  spent: ReadonlyMap<string, number>,
  slow: Record<string, SlowSeeds>,
): Costs {
  return {
    runs: [id, ...costs.runs.filter((one) => one !== id)].slice(0, KEPT_RUNS),
    seconds: keptWith(ofOneCut(costs.seconds, measured), measured),
    files: keptWith(costs.files ?? {}, spent),
    slow: Object.fromEntries(
      Object.entries({ ...costs.slow, ...slow })
        .filter(([, seeds]) => Object.keys(seeds).length > 0)
        .sort(([one], [two]) => (one < two ? -1 : 1)),
    ),
  };
}

export function slowSeedsIn(told: string[]): SlowSeeds {
  const slow: SlowSeeds = {};
  for (const line of told) {
    const [, counted, laid, seconds] = LAID_SLOWLY.exec(line) ?? [];
    const seed = counted ?? laid;
    if (seed !== undefined) {
      slow[seed] = (slow[seed] ?? 0) + Number(seconds);
    }
  }
  return slow;
}

export function slowSeedsOf({ slow = {} }: Costs): string[] {
  const seeds = new Set(Object.values(slow).flatMap((each) => Object.keys(each)));
  return [...seeds].sort((one, two) => Number(one) - Number(two));
}

export function costsText(costs: Costs): string {
  const lines = (kept: Record<string, number[]>) =>
    Object.entries(kept)
      .map(([name, seconds]) => `    ${JSON.stringify(name)}: [${seconds.join(", ")}]`)
      .join(",\n");
  const { runs, seconds, files = {}, slow = {} } = costs;
  return `{\n  "runs": [${runs.join(", ")}],\n  "seconds": {\n${lines(seconds)}\n  },\n  "files": {\n${lines(files)}\n  },\n  "slow": ${JSON.stringify(slow)}\n}\n`;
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
        ? examplesRan(name, [
            "--share",
            `${at}/${of}`,
            "--into",
            into(data),
            "--slow",
            slowSeedsOf(costsNow()).join(","),
          ])
        : pnpmRan(name, [...sheet.args, "--share", `${at}/${of}`, "--into", into(data)]),
    ],
  };
}

function carryUnit(sheet: Sheet, at: number, of: number, seconds: number): Unit {
  const name = `${sheet.name}-carry-${at}-of-${of}`;
  return {
    name,
    kind: sheet.kind,
    reads: false,
    shared: false,
    seconds,
    sheets: [],
    tasks: ({ data }) => [
      pnpmRan(name, [
        ...sheet.args,
        "--carry",
        `${at}/${of}`,
        "--into",
        join(data, `${name}.json`),
      ]),
    ],
  };
}

function pathsOf({ path }: Sheet): string[] {
  return path === null ? [] : [path];
}

function carriedUnit(sheet: Sheet): Unit {
  const name = `${sheet.name}-carried`;
  return {
    name,
    kind: sheet.kind,
    reads: false,
    shared: false,
    seconds: 0,
    sheets: pathsOf(sheet),
    tasks: ({ data }) => [pnpmRan(name, [...sheet.args, "--carried", data])],
  };
}

function wholeUnit(sheet: Sheet, seconds: number): Unit {
  return {
    name: sheet.name,
    kind: sheet.kind,
    reads: false,
    shared: false,
    seconds,
    sheets: pathsOf(sheet),
    tasks: () => [pnpmRan(sheet.name, sheet.args)],
  };
}

function sheetUnits(sheet: Sheet, costs: Costs): Unit[] {
  const seconds = costOf(costs, sheet.name, sheet.seconds ?? SHARE_SECONDS);
  if (sheet.alone === true) {
    return [wholeUnit(sheet, seconds)];
  }
  const size = sheet.kind === "forming" ? DISK_SHARE_SECONDS : SHARE_SECONDS;
  const own = shareSecondsOf(costs, sheet.name);
  if (own.length > 1 && Math.abs(seconds / own.length / size - 1) <= SHARE_SLACK) {
    return own.map((share, at) => shareUnit(sheet, at, own.length, share));
  }
  const shares = Math.max(1, Math.ceil(seconds / size));
  if (shares === 1) {
    return [wholeUnit(sheet, seconds)];
  }
  const slow = Object.entries(costs.slow?.[sheet.name] ?? {});
  const even = Math.max(0, seconds - summed(slow.map(([, one]) => one))) / shares;
  return Array.from({ length: shares }, (_, at) => {
    const held = slow.filter(([seed]) => (Number(seed) - 1) % shares === at);
    return shareUnit(sheet, at, shares, even + summed(held.map(([, one]) => one)));
  });
}

function readsExamples(files: string[]): boolean {
  const entries = files.map((name) => new URL(`../test/${name}.sweep.ts`, import.meta.url));
  return reachOf(entries).kept.has(READER);
}

export function checkUnitOf(unit: CheckUnit, costs: Costs, reads: boolean): Unit {
  return {
    name: unit.name,
    kind: "check",
    reads,
    shared: false,
    beside: !unit.light && unit.spreads !== true,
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

function sweepUnits(costs: Costs): Unit[] {
  return lanesFound().map((lane, at) => {
    const name = `sweeps-${at + 1}`;
    return {
      name,
      kind: "sweeps",
      reads: readsExamples(lane.files),
      shared: false,
      seconds: Math.max(costOf(costs, name, 0), LANE_SECONDS),
      sheets: [],
      tasks: () => [laneRan(lane)],
    };
  });
}

function gateUnit(costs: Costs, kind: "gate" | typeof BODIES): Unit {
  const args = kind === BODIES ? ["--bodies"] : [];
  return {
    name: kind,
    kind,
    get reads() {
      return GATE.filesOf(treeNow()).includes(EXAMPLES_PATH);
    },
    shared: false,
    seconds: costOf(costs, kind, SHARE_SECONDS),
    sheets: [],
    keyed: GATE,
    tasks: ({ out }, keyed) => [
      gateRan(keyed ?? keyedOf(GATE, treeNow()), [...args, "--found", join(out, "found.json")]),
    ],
  };
}

function composeJob(sheet: Sheet | null, stage: Stage = "compose"): Job {
  const name = sheet?.name ?? "examples";
  return {
    name,
    kind: sheet?.kind ?? "examples",
    stage,
    seconds: 0,
    units: [
      {
        name,
        kind: sheet?.kind ?? "examples",
        reads: false,
        shared: false,
        seconds: 0,
        sheets: sheet === null ? [EXAMPLES_PATH] : pathsOf(sheet),
        tasks: ({ data }) => [
          sheet === null
            ? examplesRan(name, ["--from", data, "--write"])
            : pnpmRan(name, [...sheet.args, "--from", data]),
        ],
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
    composeJob(null, "found"),
  ];
}

function unitsOf(kinds: Kind[], left: ReadonlySet<string>, costs: Costs): Unit[] {
  return [
    ...(kinds.includes("check") ? checkUnits(costs).filter(({ name }) => !left.has(name)) : []),
    ...(kinds.includes("sweeps") && !left.has("sweeps") ? sweepUnits(costs) : []),
    ...(kinds.includes("gate") && !left.has(GATE.name) ? [gateUnit(costs, "gate")] : []),
    ...(kinds.includes(BODIES) ? [gateUnit(costs, BODIES)] : []),
    ...SHEETS.filter(({ name, kind }) => kinds.includes(kind) && !left.has(name)).flatMap((sheet) =>
      sheetUnits(sheet, costs),
    ),
  ];
}

type Waits = (unit: Unit) => boolean;

function paired(units: Unit[], waits: Waits): Unit[][] {
  const [waiting, others] = [true, false].map((held) =>
    units.filter((unit) => waits(unit) === held).sort((one, two) => two.seconds - one.seconds),
  );
  return [waiting, others].flatMap((group) =>
    Array.from({ length: Math.ceil(group.length / BESIDE) }, (_, at) =>
      group.slice(BESIDE * at, BESIDE * (at + 1)),
    ),
  );
}

export function packed(all: Unit[], setup: number, waits: Waits): Omit<Job, "stage">[] {
  const bins: Unit[][] = [];
  const units = all.filter(({ beside }) => beside !== true);
  for (const unit of units.sort((one, two) => two.seconds - one.seconds)) {
    const bin = unit.shared
      ? undefined
      : bins.find(
          ([head, ...rest]) =>
            !head.shared &&
            head.kind === unit.kind &&
            waits(head) === waits(unit) &&
            summed([head, ...rest, unit].map(({ seconds }) => seconds)) <= SHARE_SECONDS,
        );
    if (bin === undefined) {
      bins.push([unit]);
    } else {
      bin.push(unit);
    }
  }
  const jobOf = (units: Unit[], seconds: number) => ({
    name: units.map(({ name }) => name).join("+"),
    kind: units[0].kind,
    seconds: setup + seconds,
    units,
  });
  return [
    ...bins.map((bin) => jobOf(bin, summed(bin.map(({ seconds }) => seconds)))),
    ...paired(
      all.filter(({ beside }) => beside === true),
      waits,
    ).map((pair) => jobOf(pair, Math.max(...pair.map(({ seconds }) => seconds)))),
  ];
}

function carryJobs(sheets: Sheet[], costs: Costs): Job[] {
  const setup = costOf(costs, SETUP, SETUP_SECONDS);
  const parts = sheets.flatMap((sheet) => {
    const seconds = costOf(costs, sheet.name, SHARE_SECONDS) / SHARES;
    const of = sheet.parted === true ? Math.ceil(seconds / CARRY_SECONDS) : 1;
    return Array.from({ length: of }, (_, at) => carryUnit(sheet, at, of, seconds / of));
  });
  const units = sheets.map(carriedUnit);
  return units.length === 0
    ? []
    : [
        ...parts.map(
          (unit): Job => ({
            name: unit.name,
            kind: unit.kind,
            stage: "carry",
            seconds: setup + unit.seconds,
            units: [unit],
          }),
        ),
        {
          name: units.map(({ name }) => name).join("+"),
          kind: units[0].kind,
          stage: "carried",
          seconds: 0,
          units,
        },
      ];
}

export function uncarried(names: string[], carried: ReadonlySet<string>): string[] {
  return names.filter((name) => !carried.has(SHARED.exec(name)?.[1] ?? name));
}

export function carriedBy(made: string[]): Set<string> {
  return new Set(
    SHEETS.filter((sheet) => pathsOf(sheet).some((path) => made.includes(path))).map(
      ({ name }) => name,
    ),
  );
}

export function planOf(
  kinds: Kind[],
  left: ReadonlySet<string>,
  costs: Costs,
  carry: ReadonlySet<string> = new Set(),
): Job[] {
  const examples = kinds.includes("examples") ? examplesJobs(costs) : [];
  const finding = examples.filter(({ stage }) => stage === "find").length;
  const waits = (unit: Unit) => finding > 0 && unit.reads;
  const units = unitsOf(kinds, left, costs);
  const jobs = packed(units, costOf(costs, SETUP, SETUP_SECONDS), waits).sort(
    (one, two) => two.seconds - one.seconds,
  );
  const cut = new Set(units.map(({ name }) => SHARED.exec(name)?.[1]));
  const tried = SHEETS.filter(({ name }) => carry.has(name) && cut.has(name));
  const waiting = new Set(tried.map(({ name }) => name));
  const carrying = carryJobs(tried, costs);
  const parts = carrying.filter(({ stage }) => stage === "carry").length;
  const early = jobs.filter(
    ({ kind, units }) => finding > 0 && kind === EARLY && units.every(({ shared }) => shared),
  );
  const alone = jobs.filter(({ units }) => units.every((unit) => !unit.shared && !waits(unit)));
  const swept = finding === 0 ? [] : alone.filter(({ kind }) => kind === "sweeps");
  const beside = finding === 0 ? 1 + parts : finding + Math.min(early.length + swept.length, 1);
  const first = alone.slice(0, SLOTS - beside);
  const lanes = swept.filter((job) => !first.includes(job));
  const begun = new Set([...first, ...lanes, ...early]);
  const rest = jobs.filter((job) => !begun.has(job));
  const free = rest.filter(({ name }) => uncarried([name], waiting).length > 0);
  const then = free.slice(0, Math.max(0, SLOTS - first.length - 1 - parts));
  const staged = (stage: Stage) => (job: Omit<Job, "stage">) => ({ ...job, stage });
  return [
    ...examples,
    ...first.map(staged("first")),
    ...lanes.map(staged("lanes")),
    ...early.map(staged("count")),
    ...carrying,
    ...then.map(staged("then")),
    ...free.slice(then.length).map(staged("last")),
    ...rest.filter((job) => !free.includes(job)).map(staged("whole")),
    ...SHEETS.filter(({ name }) => cut.has(name)).map((sheet) =>
      composeJob(sheet, early.length > 0 && sheet.kind === EARLY ? "counted" : "compose"),
    ),
  ];
}

function unitNamed(name: string): Unit {
  const shared = SHARED.exec(name);
  const numbered = NUMBERED.exec(name);
  const sheet = SHEETS.find((one) => one.name === (shared?.[1] ?? name));
  const none: Costs = { runs: [], seconds: {} };
  const [part, decided] = [CARRYING.exec(name), DECIDED.exec(name)];
  const tried = SHEETS.find((one) => one.name === (part ?? decided)?.[1]);
  if (tried !== undefined) {
    return part === null
      ? carriedUnit(tried)
      : carryUnit(tried, Number(part[2]), Number(part[3]), 0);
  }
  if (shared !== null && (sheet !== undefined || shared[1] === "examples")) {
    return shareUnit(sheet ?? null, Number(shared[2]), Number(shared[3]), 0);
  }
  const found = (numbered === null ? checkUnits(none) : sweepUnits(none)).find(
    (unit) => unit.name === name,
  );
  if (found !== undefined) {
    return found;
  }
  if (name === "gate" || name === BODIES) {
    return gateUnit(none, name);
  }
  if (sheet !== undefined) {
    return wholeUnit(sheet, 0);
  }
  throw new Error(`No unit is named ${name}.`);
}

function jobNamed(name: string, stage: Stage): Job {
  if (stage === "compose" || stage === "counted" || stage === "found") {
    const sheet = SHEETS.find((one) => one.name === name);
    if (sheet === undefined && name !== "examples") {
      throw new Error(`No sheet is named ${name}.`);
    }
    return composeJob(sheet ?? null, stage);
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
  return KINDS.filter(
    (kind) => kind !== BODIES && kind !== TWICE && (kind !== "examples" || stale),
  );
}

export function onlyOf(message: string): string {
  return ONLY.exec(message)?.[1] ?? "";
}

function namedBy(form: RegExp, message: string): Set<string> {
  return new Set(
    (form.exec(message)?.[1] ?? "")
      .split(/[\s,]+/)
      .map((word) => word.trim())
      .filter((word) => word !== ""),
  );
}

export function leftOf(message: string): Set<string> {
  return namedBy(LEFT, message);
}

export function carryOf(message: string): Set<string> {
  return namedBy(CARRY, message);
}

function trimmed(out: string): void {
  const { made } = JSON.parse(readFileSync(join(out, "result.json"), "utf8")) as Result;
  for (const stage of ["whole", "compose"]) {
    const planned = JSON.parse(process.env[stage.toUpperCase()] ?? "[]") as string[];
    print(`${stage}=${JSON.stringify(uncarried(planned, carriedBy(made)))}`);
  }
}

function plan(kinds: Kind[], left: ReadonlySet<string>, carry: ReadonlySet<string>): void {
  const jobs = planOf(kinds, left, costsNow(), carry);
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
  const reaching = job.units.flatMap(({ keyed }) =>
    keyed === undefined ? [] : [keyed, ...(keyed.parts ?? [])],
  );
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
  const unitRan = async (unit: Unit) => {
    const begun = performance.now();
    const done = await Promise.all(unit.tasks({ out, data }, first.get(unit.name) ?? null));
    ended.push(...done);
    units[unit.name] = (performance.now() - begun) / 1000;
    codes[unit.name] = done.every((one) => one.code === 0) ? 0 : 1;
    const told = [...done.map((one) => one.told.toString().trimEnd()), ...done.map(ranLine)];
    writeFileSync(join(out, "units", `${unit.name}.txt`), `${told.join("\n")}\n`);
  };
  const beside = job.units.filter((unit) => unit.beside === true);
  await Promise.all(beside.map(unitRan));
  for (const unit of job.units.filter((unit) => unit.beside !== true)) {
    await unitRan(unit);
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
  const listed = [...listsIn(RECORDS), ...basesIn(sharedRecords())];
  for (const list of listed.filter((list) => statSync(list).mtimeMs >= since)) {
    copied(list, join(out, "records"));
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
      trimmed: { type: "string" },
    },
  });
  const stage = STAGES.find((one) => one === values.stage);
  if (values.plan) {
    const asked = process.env.ONLY ?? "";
    const message = process.env.MESSAGE ?? "";
    const only = asked === "" ? onlyOf(message) : asked;
    const told = asked === "";
    plan(kindsOf(only), told ? leftOf(message) : new Set(), told ? carryOf(message) : new Set());
  } else if (values.trimmed !== undefined) {
    trimmed(resolve(values.trimmed));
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
      `Use --plan, --trimmed <folder of the job carried>, or --run <job> --stage ${STAGES.join("|")} --out <folder> --data <folder> [--examples <file>] [--apart].`,
    );
  }
}
