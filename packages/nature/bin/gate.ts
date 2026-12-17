import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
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
import { lastTimedOf, recorded, recordLine, type Timing } from "./records.ts";

type Group = Bodied | "hash" | "time";

const GOLDEN = new URL("../gate/golden.json", import.meta.url);
const ROWS = new URL("../gate/rows.ts", import.meta.url);
const SHEET = new URL("../../../docs/generated/gate.md", import.meta.url);
const SHEET_SHOWN = "docs/generated/gate.md";
const KEPT = 16;
const SOLAR = new URL("../src/solar.ts", import.meta.url);
const BODIED: Bodied[] = ["measured", "solar", "venus", "twins", "made"];
const GROUPS: Group[] = [...BODIED, "hash", "time"];
const CONVERGING: Bodied[] = ["venus", "solar", "twins"];
const DETAILS = [2, 4, 8, 16];
const JOBS_MOST = 8;
const JOBS = 6;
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
    list: { type: "boolean", default: false },
    jobs: { type: "string", default: String(JOBS) },
    part: { type: "string" },
    detail: { type: "string" },
    sheet: { type: "boolean", default: false },
    check: { type: "boolean", default: false },
    found: { type: "string" },
  },
});

const others = [values.accept, values.list, values.group, values.part, values.detail, values.found];
if (values.check && !values.sheet) {
  throw new Error("Use --check with --sheet.");
}
if (values.sheet && others.some((value) => value !== undefined && value !== false)) {
  throw new Error("Use --sheet alone, or with --check.");
}

const jobs = Number(values.jobs);
const detail = Number(values.detail ?? 1);
const finer = values.detail !== undefined && values.part === undefined;
const groups = finer ? CONVERGING : GROUPS;
const chosen = groups.filter((group) => values.group === undefined || values.group === group);
const askedWell = chosen.length > 0 && jobs >= 1 && jobs <= JOBS_MOST;
const foundWell = values.found === undefined || (values.group === undefined && !finer);
if (!askedWell || !foundWell || (finer && (values.accept || !DETAILS.includes(detail)))) {
  throw new Error(
    `Use --group ${GROUPS.join("|")} --jobs 1..${JOBS_MOST} [--list] [--accept], each optional, ` +
      "or --found <file> with no --group, " +
      `or --detail ${DETAILS.join("|")} with --group ${CONVERGING.join("|")} and --jobs.`,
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

const spentOn = new Map<string, number>();
const tookOn = new Map<string, number>();

function hire({ part, detail }: Post): Promise<Buffer> {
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
      spentOn.set(part, Number(spent));
    });
    child.on("error", reject);
    child.on("close", (code) => {
      tookOn.set(part, (performance.now() - start) / 1000);
      if (code === 0) {
        resolve(Buffer.concat(chunks));
      } else {
        reject(new Error(`The worker on ${part} stopped with code ${code}.`));
      }
    });
  });
}

async function hireAll(parts: string[], detail = 1): Promise<Map<string, Buffer>> {
  const told = new Map<string, Buffer>();
  const waiting = [...parts];
  const work = async () => {
    for (let part = waiting.shift(); part !== undefined; part = waiting.shift()) {
      told.set(part, await hire({ part, detail }));
    }
  };
  await Promise.all(Array.from({ length: Math.min(jobs, parts.length) }, work));
  return told;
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
  const hash = createHash("sha256");
  const take = (parts: Stretch[]) => {
    for (const { name } of parts) {
      hash.update(told.get(name) ?? "");
    }
    return hash.copy().digest("hex");
  };
  return [
    { name: "sketches", cells: [take(SKETCH_STRETCHES)] },
    { name: "with ages and stars", cells: [take(SURVEY_STRETCHES)] },
    { name: "solar runs", cells: [createHash("sha256").update(readFileSync(SOLAR)).digest("hex")] },
  ];
}

function table(rows: Row[]): void {
  const heads = MEASURES.map((measure) => measure.padStart(CELL_WIDTH)).join("");
  print(`  ${"row".padEnd(NAME_WIDTH)}${"kind".padEnd(KIND_WIDTH)}${heads}`);
  for (const { name, cells, bounds = [] } of rows) {
    const [kind, ...rest] = cells;
    const said = rest.map((cell) => String(cell).padStart(CELL_WIDTH)).join("");
    const issues = [...new Set(bounds.flatMap(({ issue }) => issue ?? []))].join(" ");
    print(`  ${name.padEnd(NAME_WIDTH)}${String(kind).padEnd(KIND_WIDTH)}${said}  ${issues}`);
  }
}

function moveLine({ row, of, old, now }: Move): string {
  return `  moved: ${row}, ${of}: ${old ?? "none"} -> ${now ?? "none"}`;
}

function breakLine({ row, bound, now }: Break): string {
  const { of, least, most, source, issue } = bound;
  const span = `${least ?? "any"} to ${most ?? "any"}`;
  return `  out of bounds: ${row}, ${of} ${now ?? "none"} is not ${span} (${source}${issue === undefined ? "" : `, ${issue}`})`;
}

function readGolden(): Record<string, Golden> {
  return existsSync(GOLDEN)
    ? (JSON.parse(readFileSync(GOLDEN, "utf8")) as Record<string, Golden>)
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
  const tookOf = (part: string) => tookOn.get(part) ?? 0;
  return Object.fromEntries(
    chosen.map((group) => [
      group,
      group === "hash"
        ? hashParts.reduce((sum, { name }) => sum + tookOf(name), 0)
        : group === "time"
          ? (spentOn.get(TIMED_STRETCH.name) ?? 0)
          : tookOf(group),
    ]),
  );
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
    "  hash: the seconds of its workers summed; time: those laying the stretch; each other: its worker's",
  );
  print(
    `machine: ${shareLine(share)}${lost ? `; its times are void, steal over ${percentOf(STEAL_VOID)}` : ""}`,
  );
}

async function judge(): Promise<void> {
  const start = performance.now();
  const moment = momentNow();
  const whole = values.group === undefined;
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
  const told = await hireAll([...hashParts.map(({ name }) => name), ...bodyParts]);
  const share = shareOf(moment, momentNow(), Math.min(jobs, hashParts.length + bodyParts.length));
  const golden = readGolden();
  const accepted = { ...golden };
  const judged: Judged[] = [];
  let moved = 0;
  let broken = 0;
  for (const group of chosen.filter((each) => each !== "time")) {
    const rows = group === "hash" ? hashed(told) : (JSON.parse(String(told.get(group))) as Row[]);
    const moves = compared(rows, golden[group] ?? {});
    const breaks = brokenBy(rows);
    const bounds = rows.reduce((sum, row) => sum + (row.bounds?.length ?? 0), 0);
    print(
      `${group}: ${rows.length} rows, ${bounds} bounds, ` +
        `${moves.length} moves, ${breaks.length} out of bounds`,
    );
    if (group !== "hash" && (values.list || values.group !== undefined)) {
      table(rows);
    }
    for (const line of [...breaks.map(breakLine), ...moves.map(moveLine)]) {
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
  }
  if (chosen.includes("time")) {
    print(`time: ${(spentOn.get(TIMED_STRETCH.name) ?? 0).toFixed(1)} s for ${TIMED} systems`);
  }
  const groups = groupSecondsOf(chosen, hashParts);
  timesTold(groups, share, whole);
  if (values.found !== undefined) {
    const seconds = (performance.now() - start) / 1000;
    const found: GateFound = { groups: GROUPS, judged, printed: [...printed], seconds };
    writeFileSync(values.found, `${JSON.stringify(found)}\n`);
  }
  if (values.accept && moved > 0) {
    writeGolden(accepted);
    print(`accepted: ${moved} moves`);
  }
  if (values.accept) {
    writeSheet();
  }
  if (broken > 0 || (moved > 0 && !values.accept)) {
    process.exitCode = 1;
  } else if (whole) {
    kept(start, key, rest, values.accept && moved > 0, {
      groups,
      ...(share === null ? {} : { steal: share.steal }),
    });
  }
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
    const changes = MEASURES.map((of, place) => changeOf(of, was[place], rest[place]));
    line(name, "1", String(wasKind), was.map(String));
    line("", String(detail), String(kind), rest.map(String));
    line("", "", wasKind === kind ? "" : "other", changes);
  }
}

async function converge(): Promise<void> {
  const groups = CONVERGING.filter((group) => chosen.includes(group));
  const coarse = await hireAll(groups);
  const start = performance.now();
  const fine = await hireAll(groups, detail);
  const seconds = (performance.now() - start) / 1000;
  const read = (told: Map<string, Buffer>, group: string) =>
    JSON.parse(String(told.get(group))) as Row[];
  const counts = groups.map((group) => {
    const [was, now] = [read(coarse, group), read(fine, group)];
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
} else {
  await judge();
}
