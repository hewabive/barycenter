import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { parseArgs } from "node:util";
import {
  acceptedOf,
  type Break,
  brokenBy,
  changeOf,
  compared,
  type Golden,
  MEASURES,
  type Move,
  missedBy,
  type Row,
} from "../gate/compare.ts";
import {
  BODIES,
  type Bodied,
  boundsOf,
  SKETCH_STRETCHES,
  STRETCHES,
  type Stretch,
  SURVEY_STRETCHES,
  TIMED,
  TIMED_STRETCH,
  textsOf,
} from "../gate/rows.ts";
import { checkedOf, headOf, sheetOf } from "../gate/sheet.ts";
import { besideOf, FINER, heldAfter, type Parted, partsOf, turnedBeyond } from "../gate/steps.ts";
import { type GateFound, goldenText, type Judged } from "./golden.ts";
import { gateKeyNow, gateRestNow } from "./keys.ts";
import {
  GROWN,
  GROWN_SECONDS,
  momentNow,
  percentOf,
  type Share,
  STEAL_VOID,
  shareLine,
  shareOf,
  voided,
} from "./machine.ts";
import { lastTimedOf, NOT_WHOLE, recorded, recordLine, type Timing } from "./records.ts";

type Group = Bodied | "hash" | "time";

const GOLDEN = new URL("../gate/golden.json", import.meta.url);
const ROWS = new URL("../gate/rows.ts", import.meta.url);
const PARTED = new URL("../gate/parted.json", import.meta.url);
const PARTED_SHOWN = "packages/nature/gate/parted.json";
const SHEET = new URL("../../../docs/generated/gate.md", import.meta.url);
const SHEET_SHOWN = "docs/generated/gate.md";
const KEPT = 16;
const SOLAR = new URL("../src/solar.ts", import.meta.url);
const BODIED: Bodied[] = ["measured", "solar", "venus", "twins", "made"];
const GROUPS: Group[] = [...BODIED, "hash", "time"];
const DETAILS = [2, 4, 8, 16];
const JOBS_MOST = 8;
const JOBS = Math.min(6, availableParallelism());
const COSTLIEST: Stretch["of"][] = ["starred", "sketch", "aged"];
const NAME_WIDTH = 24;
const KIND_WIDTH = 18;
const CELL_WIDTH = 10;
const DETAIL_WIDTH = 8;
const GROUP_WIDTH = 12;
const SECONDS_WIDTH = 10;

const { values } = parseArgs({
  options: {
    group: { type: "string" },
    accept: { type: "boolean", default: false },
    bodies: { type: "boolean", default: false },
    list: { type: "boolean", default: false },
    jobs: { type: "string", default: String(JOBS) },
    part: { type: "string" },
    detail: { type: "string" },
    sheet: { type: "boolean", default: false },
    check: { type: "boolean", default: false },
    found: { type: "string" },
    steps: { type: "boolean", default: false },
    rise: { type: "string" },
    quiet: { type: "boolean", default: false },
  },
});

const asked = [values.list, values.group, values.part, values.detail, values.found];
const others = [...asked, values.accept, values.steps, values.rise, values.quiet];
if (values.check && !values.sheet) {
  throw new Error("Use --check with --sheet.");
}
if (values.sheet && others.some((value) => value !== undefined && value !== false)) {
  throw new Error("Use --sheet alone, or with --check.");
}
if (
  values.steps &&
  [...asked, values.sheet].some((value) => value !== undefined && value !== false)
) {
  throw new Error("Use --steps with none but --accept, --rise <cause>, --quiet and --jobs.");
}
if (values.rise !== undefined && (!values.steps || values.rise.trim() === "")) {
  throw new Error("Use --rise with --steps and a cause.");
}
if (values.quiet && !values.steps) {
  throw new Error("Use --quiet with --steps.");
}

if (
  values.bodies &&
  [values.group, values.part, values.detail, values.sheet, values.steps, values.accept].some(
    (value) => value !== undefined && value !== false,
  )
) {
  throw new Error("Use --bodies with none but --list, --found <file> and --jobs.");
}

const jobs = Number(values.jobs);
const detail = Number(values.detail ?? 1);
const finer = values.detail !== undefined && values.part === undefined;
const groups = finer || values.bodies ? BODIED : GROUPS;
const chosen = groups.filter((group) => values.group === undefined || values.group === group);
const askedWell = chosen.length > 0 && jobs >= 1 && jobs <= JOBS_MOST;
const foundWell = values.found === undefined || (values.group === undefined && !finer);
if (!askedWell || !foundWell || (finer && (values.accept || !DETAILS.includes(detail)))) {
  throw new Error(
    `Use --group ${GROUPS.join("|")} --jobs 1..${JOBS_MOST} [--list] [--accept], each optional, ` +
      "or --found <file> with no --group, or --bodies, or --steps [--accept] [--rise <cause>] [--quiet], " +
      `or --detail ${DETAILS.join("|")} with --group ${BODIED.join("|")} and --jobs.`,
  );
}

const printed: string[] = [];

function print(line: string): void {
  printed.push(line);
  process.stdout.write(`${line}\n`);
}

interface Post {
  part: string;
  detail: number;
}

const keyOf = ({ part, detail }: Post) => (detail === 1 ? part : `${part} at detail ${detail}`);
const spentOn = new Map<string, number>();
const tookOn = new Map<string, number>();

function hire(post: Post): Promise<Buffer> {
  const { part, detail } = post;
  const key = keyOf(post);
  const start = performance.now();
  return new Promise((resolve, reject) => {
    const words = ["--part", part, "--detail", String(detail)];
    const child = spawn(process.execPath, [process.argv[1], ...words], {
      stdio: ["ignore", "pipe", "inherit", "ipc"],
    });
    const chunks: Buffer[] = [];
    child.stdout?.on("data", (chunk: Buffer) => {
      chunks.push(chunk);
    });
    child.on("message", (spent) => {
      spentOn.set(key, Number(spent));
    });
    child.on("error", reject);
    child.on("close", (code) => {
      tookOn.set(key, (performance.now() - start) / 1000);
      if (code === 0) {
        resolve(Buffer.concat(chunks));
      } else {
        reject(new Error(`The worker on ${key} stopped with code ${code}.`));
      }
    });
  });
}

async function hireAll(posts: Post[]): Promise<Map<string, Buffer>> {
  const told = new Map<string, Buffer>();
  const waiting = [...posts];
  const work = async () => {
    for (let post = waiting.shift(); post !== undefined; post = waiting.shift()) {
      told.set(keyOf(post), await hire(post));
    }
  };
  await Promise.all(Array.from({ length: Math.min(jobs, posts.length) }, work));
  return told;
}

function postsOf(parts: string[], detail = 1): Post[] {
  return parts.map((part) => ({ part, detail }));
}

function rowsIn(told: Map<string, Buffer>, group: Bodied, detail = 1): Row[] {
  return JSON.parse(String(told.get(keyOf({ part: group, detail })))) as Row[];
}

function write(text: string): Promise<void> {
  return new Promise((resolve) => {
    process.stdout.write(text, () => resolve());
  });
}

function told(spent: number): Promise<void> {
  return new Promise((resolve) => {
    if (process.send === undefined) {
      resolve();
    } else {
      process.send(spent, () => resolve());
    }
  });
}

async function serve(part: string): Promise<void> {
  const bodied = BODIED.find((group) => group === part);
  if (bodied !== undefined) {
    await write(JSON.stringify(BODIES[bodied](detail)));
  } else {
    const stretch = STRETCHES.find(({ name }) => name === part);
    if (stretch === undefined) {
      throw new Error(`There is no part ${part}.`);
    }
    let spent = 0;
    for (const { text, seconds: laying } of textsOf(stretch)) {
      spent += laying;
      await write(text);
    }
    await told(spent);
  }
}

function hashed(told: Map<string, Buffer>): Row[] {
  const digest = (parts: Stretch[]) => {
    const hash = createHash("sha256");
    for (const { name } of parts) {
      hash.update(told.get(name) ?? "");
    }
    return hash.digest("hex");
  };
  return [
    { name: "sketches", cells: [digest(SKETCH_STRETCHES)] },
    { name: "with ages and stars", cells: [digest(SURVEY_STRETCHES)] },
    { name: "solar runs", cells: [createHash("sha256").update(readFileSync(SOLAR)).digest("hex")] },
  ];
}

function table(rows: Row[]): void {
  const heads = MEASURES.map((measure) => measure.padStart(CELL_WIDTH)).join("");
  print(`  ${"row".padEnd(NAME_WIDTH)}${"kind".padEnd(KIND_WIDTH)}${heads}`);
  for (const { name, cells, bounds = [] } of rows) {
    const [kind, ...rest] = cells;
    const said = rest.map((cell) => String(cell).padStart(CELL_WIDTH)).join("");
    const issues = [...new Set(bounds.flatMap(({ issue, missed }) => missed ?? issue ?? []))].join(
      " ",
    );
    print(`  ${name.padEnd(NAME_WIDTH)}${String(kind).padEnd(KIND_WIDTH)}${said}  ${issues}`);
  }
}

function moveLine({ row, of, old, now }: Move): string {
  return `  moved: ${row}, ${of}: ${old ?? "none"} -> ${now ?? "none"}`;
}

function breakLine({ row, bound, now }: Break): string {
  const { of, least, most, source, issue, missed } = bound;
  const span = `${least ?? "any"} to ${most ?? "any"}`;
  const met = missed !== undefined && now !== null;
  const said = met ? `is ${span} again, so its mark is to be taken away` : `is not ${span}`;
  const tied = missed ?? issue;
  return `  out of bounds: ${row}, ${of} ${now ?? "none"} ${said} (${source}${tied === undefined ? "" : `, ${tied}`})`;
}

function missLine({ row, bound, now }: Break): string {
  const { of, least, most, source, missed } = bound;
  return `  known miss: ${row}, ${of} ${now} is not ${least ?? "any"} to ${most ?? "any"} (${source}, ${missed})`;
}

function readGolden(): Record<string, Golden> {
  return existsSync(GOLDEN)
    ? (JSON.parse(readFileSync(GOLDEN, "utf8")) as Record<string, Golden>)
    : {};
}

function readParted(): Parted {
  return existsSync(PARTED)
    ? (JSON.parse(readFileSync(PARTED, "utf8")) as { parted: Parted }).parted
    : {};
}

function writeGolden(golden: Record<string, Golden>): void {
  writeFileSync(GOLDEN, goldenText(golden, GROUPS));
}

function digestOf(file: URL): string {
  return createHash("sha256").update(readFileSync(file)).digest("hex").slice(0, KEPT);
}

function sheetNow(): string {
  const golden = readGolden();
  const groups = GROUPS.filter((group) => group !== "time").map((group) => ({
    group,
    rows: golden[group] ?? {},
    bounds: group === "hash" ? new Map() : boundsOf(group),
  }));
  return sheetOf(headOf(digestOf(GOLDEN), digestOf(ROWS)), groups);
}

function writeSheet(): void {
  writeFileSync(SHEET, sheetNow());
  print(`${SHEET_SHOWN}: written`);
}

function checkSheet(): void {
  const has = existsSync(SHEET) ? readFileSync(SHEET, "utf8") : null;
  const { current, told } = checkedOf(SHEET_SHOWN, has, sheetNow());
  for (const line of told) {
    print(line);
  }
  if (!current) {
    process.exitCode = 1;
  }
}

function kept(start: number, key: string, rest: string, accepted: boolean, timing: Timing): void {
  const unchanged = accepted ? gateRestNow() === rest : gateKeyNow() === key;
  const ended = gateKeyNow();
  if (unchanged) {
    const command = `pnpm gate${accepted ? " --accept" : ""}`;
    const seconds = (performance.now() - start) / 1000;
    recorded("gate", ended, command, seconds, printed.join("\n"), undefined, timing);
  }
  print(recordLine("gate", ended, unchanged));
}

function groupSecondsOf(chosen: Group[], hashParts: Stretch[]): Record<string, number> {
  const tookOf = (part: string, detail = 1) => tookOn.get(keyOf({ part, detail })) ?? 0;
  const groups = chosen.map((group): [string, number] => [
    group,
    group === "hash"
      ? hashParts.reduce((sum, { name }) => sum + tookOf(name), 0)
      : group === "time"
        ? (spentOn.get(TIMED_STRETCH.name) ?? 0)
        : tookOf(group),
  ]);
  const steps = chosen.reduce((sum, group) => sum + tookOf(group, FINER), 0);
  return Object.fromEntries(steps > 0 ? [...groups, ["steps", steps]] : groups);
}

function timesTold(groups: Record<string, number>, share: Share | null, whole: boolean): void {
  const last = whole ? lastTimedOf("gate") : null;
  print(
    !whole
      ? "seconds of each group, set beside no other: a run of some groups shares the machine less"
      : last === null
        ? "seconds of each group, beside no passing local gate in .records that kept them"
        : `seconds of each group, beside the last passing local gate, record ${last.key.slice(0, 8)} of ${last.at.slice(0, 16).replace("T", " ")} UTC:`,
  );
  const lost = voided(share);
  for (const [group, seconds] of Object.entries(groups)) {
    const was = last?.groups?.[group];
    const grown = was === undefined ? null : seconds - was;
    const change = grown === null || was === undefined || !(was > 0) ? null : grown / was;
    const over =
      !lost && change !== null && grown !== null && change > GROWN && grown > GROWN_SECONDS;
    print(
      [
        `  ${group.padEnd(GROUP_WIDTH)}`,
        seconds.toFixed(1).padStart(SECONDS_WIDTH),
        (was === undefined ? "" : was.toFixed(1)).padStart(SECONDS_WIDTH),
        (change === null ? "" : `${(100 * change).toFixed(0)} %`).padStart(SECONDS_WIDTH),
        over ? "  over 5 %" : "",
      ]
        .join("")
        .trimEnd(),
    );
  }
  print(
    "  hash, steps: the seconds of their workers summed; time: those laying the stretch; each other: its worker's",
  );
  print(
    `machine: ${shareLine(share)}${lost ? `; its times are void, steal over ${percentOf(STEAL_VOID)}` : ""}`,
  );
}

function stepsTold(groups: Bodied[], told: Map<string, Buffer>, parted: Parted): number {
  const judged = groups.map((group) => {
    const parts = partsOf(rowsIn(told, group), rowsIn(told, group, FINER));
    return {
      rows: rowsIn(told, group).length,
      parts,
      ...besideOf(group, parts, parted[group] ?? {}),
      turned: turnedBeyond(group, parts, parted[group] ?? {}),
    };
  });
  const rows = judged.reduce((sum, one) => sum + one.rows, 0);
  const apart = judged.reduce(
    (sum, { parts }) => sum + new Set(parts.map(({ row }) => row)).size,
    0,
  );
  const beyond = judged.flatMap((one) => one.beyond);
  print(
    `steps: ${rows} rows at details 1 and ${FINER}, ${apart} apart, ${beyond.length} gaps beyond those held`,
  );
  const slack = judged.flatMap((one) => one.slack);
  if (values.quiet) {
    const turned = judged.flatMap((one) => one.turned);
    for (const line of turned) {
      print(`  of another class: ${line}`);
    }
    print(
      `  left out by --quiet: ${beyond.length - turned.length} other gaps beyond, ${slack.length} of slack`,
    );
    return beyond.length;
  }
  for (const line of beyond) {
    print(`  apart: ${line}`);
  }
  for (const line of slack) {
    print(`  slack: ${line}`);
  }
  return beyond.length;
}

async function judgeSteps(): Promise<void> {
  const told = await hireAll([...postsOf(BODIED), ...postsOf(BODIED, FINER)]);
  const parted = readParted();
  const cause = values.rise ?? null;
  const beyond = stepsTold(BODIED, told, parted);
  if (beyond > 0 && cause === null) {
    print(`${PARTED_SHOWN} left as it was; --rise <cause> takes the gaps beyond it`);
    process.exitCode = 1;
  } else if (values.accept || cause !== null) {
    const after = Object.fromEntries(
      BODIED.map((group) => [
        group,
        heldAfter(
          partsOf(rowsIn(told, group), rowsIn(told, group, FINER)),
          parted[group] ?? {},
          cause,
        ),
      ]),
    );
    writeFileSync(PARTED, `${JSON.stringify({ parted: after }, null, 2)}\n`);
    print(`${PARTED_SHOWN} written`);
  }
}

async function judge(): Promise<void> {
  const start = performance.now();
  const moment = momentNow();
  const whole = values.group === undefined && !values.bodies;
  const key = whole ? gateKeyNow() : "";
  const rest = whole && values.accept ? gateRestNow() : "";
  const longestFirst = [
    TIMED_STRETCH,
    ...COSTLIEST.flatMap((of) =>
      STRETCHES.filter((stretch) => stretch.of === of && stretch !== TIMED_STRETCH),
    ),
  ];
  const hashParts = chosen.includes("hash")
    ? longestFirst
    : chosen.includes("time")
      ? [TIMED_STRETCH]
      : [];
  const bodyParts = BODIED.filter((group) => chosen.includes(group));
  const posts = [
    ...postsOf(hashParts.map(({ name }) => name)),
    ...postsOf(bodyParts),
    ...postsOf(bodyParts, FINER),
  ];
  const told = await hireAll(posts);
  const share = shareOf(moment, momentNow(), Math.min(jobs, posts.length));
  const golden = readGolden();
  const accepted = { ...golden };
  const judged: Judged[] = [];
  let moved = 0;
  let broken = 0;
  let known = 0;
  for (const group of chosen.filter((each) => each !== "time")) {
    const rows = group === "hash" ? hashed(told) : rowsIn(told, group);
    const moves = compared(rows, golden[group] ?? {});
    const breaks = brokenBy(rows);
    const misses = missedBy(rows);
    const bounds = rows.reduce((sum, row) => sum + (row.bounds?.length ?? 0), 0);
    print(
      `${group}: ${rows.length} rows, ${bounds} bounds, ` +
        `${moves.length} moves, ${breaks.length} out of bounds`,
    );
    if (group !== "hash" && (values.list || values.group !== undefined)) {
      table(rows);
    }
    for (const line of [
      ...breaks.map(breakLine),
      ...misses.map(missLine),
      ...moves.map(moveLine),
    ]) {
      print(line);
    }
    accepted[group] = acceptedOf(rows, golden[group] ?? {});
    judged.push({
      group,
      rows: rows.map(({ name, cells }) => ({ name, cells })),
      moves,
      out: breaks.length,
    });
    moved += moves.length;
    broken += breaks.length;
    known += misses.length;
  }
  const apart = bodyParts.length > 0 ? stepsTold(bodyParts, told, readParted()) : 0;
  if (chosen.includes("time")) {
    print(`time: ${(spentOn.get(TIMED_STRETCH.name) ?? 0).toFixed(1)} s for ${TIMED} systems`);
  }
  const groups = groupSecondsOf(chosen, hashParts);
  timesTold(groups, share, whole);
  if (values.bodies) {
    print(NOT_WHOLE);
  }
  if (values.found !== undefined) {
    const seconds = (performance.now() - start) / 1000;
    const found: GateFound = { groups: GROUPS, judged, apart, printed: [...printed], seconds };
    writeFileSync(values.found, `${JSON.stringify(found)}\n`);
  }
  if (values.accept && moved > 0) {
    writeGolden(accepted);
    print(`accepted: ${moved} moves`);
  }
  if (values.accept) {
    writeSheet();
  }
  if (broken > 0 || apart > 0 || (moved > 0 && !values.accept)) {
    process.exitCode = 1;
  } else if (whole) {
    kept(start, key, rest, values.accept && moved > 0, {
      groups,
      ...(share === null ? {} : { steal: share.steal }),
    });
  }
  print(`bounds: ${broken} out of bounds, ${known} known ${known === 1 ? "miss" : "misses"}`);
}

function sideBySide(coarse: Row[], fine: Row[]): void {
  const line = (name: string, level: string, kind: string, cells: string[]) =>
    print(
      `  ${name.padEnd(NAME_WIDTH)}${level.padEnd(DETAIL_WIDTH)}${kind.padEnd(KIND_WIDTH)}` +
        cells.map((cell) => cell.padStart(CELL_WIDTH)).join(""),
    );
  line("row", "detail", "kind", [...MEASURES]);
  for (const [at, { name, cells }] of fine.entries()) {
    const [kind, ...rest] = cells;
    const [wasKind, ...was] = coarse[at].cells;
    const told = MEASURES.slice(0, Math.max(was.length, rest.length));
    const changes = told.map((of, place) => changeOf(of, was[place] ?? "", rest[place] ?? ""));
    line(name, "1", String(wasKind), was.map(String));
    line("", String(detail), String(kind), rest.map(String));
    line("", "", wasKind === kind ? "" : "other", changes);
  }
}

async function converge(): Promise<void> {
  const groups = BODIED.filter((group) => chosen.includes(group));
  const coarse = await hireAll(postsOf(groups));
  const start = performance.now();
  const fine = await hireAll(postsOf(groups, detail));
  const seconds = (performance.now() - start) / 1000;
  const counts = groups.map((group) => {
    const [was, now] = [rowsIn(coarse, group), rowsIn(fine, group, detail)];
    const golden = Object.fromEntries(was.map(({ name, cells }) => [name, cells]));
    const moves = compared(now, golden);
    print(`${group}:`);
    sideBySide(was, now);
    return { group, rows: now.length, moved: new Set(moves.map(({ row }) => row)).size };
  });
  for (const { group, rows, moved } of counts) {
    print(`${group}: ${moved} of ${rows} rows move beyond the tolerances at detail ${detail}`);
  }
  print(`time: ${seconds.toFixed(1)} s at detail ${detail}`);
}

if (values.sheet) {
  if (values.check) {
    checkSheet();
  } else {
    writeSheet();
  }
} else if (values.part !== undefined) {
  await serve(values.part);
} else if (finer) {
  await converge();
} else if (values.steps) {
  await judgeSteps();
} else {
  await judge();
}
