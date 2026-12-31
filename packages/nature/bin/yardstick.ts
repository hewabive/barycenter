import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { parseArgs } from "node:util";
import { isMainThread, parentPort, workerData } from "node:worker_threads";
import { headOf, sourceNow } from "../census/sheet.ts";
import { moduledOf } from "../forming/module.ts";
import type { Golden } from "../gate/compare.ts";
import { BARE_GUARD, boundsOf } from "../gate/rows.ts";
import { pulledOf } from "../src/encounters.ts";
import { metOf } from "../yardstick/air.ts";
import {
  answersIn,
  hostNamed,
  OLD,
  oldOf,
  sealedLine,
  sealedSheet,
  TASKS,
  type Tallied,
  type Task,
  talliedOf,
} from "../yardstick/held.ts";
import { LIST } from "../yardstick/list.ts";
import { readIn } from "../yardstick/regions.ts";
import {
  boardOf,
  disksLine,
  floorLine,
  freeLine,
  linesOf,
  type Sheets,
  unsureLine,
} from "../yardstick/table.ts";
import { formingReach } from "./reach.ts";
import { READ, YARDSTICK_PATH } from "./sheets.ts";
import { bounded, watchedWorker } from "./watch.ts";

const ROOT = new URL("../../../", import.meta.url);
const SEALED_SHOWN = "sealed/yardstick.md";
const GOLDEN = "packages/nature/gate/golden.json";
const OTHER_CODE = "Of the sheets read, ";
const ADAPTER = new URL("../forming/disks.ts", import.meta.url);
const CENSUS = 1500;
const JOBS_MOST = 4;

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

const textOf = (path: string) => readFileSync(new URL(path, ROOT), "utf8");

function sheetsNow(): Sheets {
  const { measured }: { measured: Golden } = JSON.parse(textOf(GOLDEN));
  return {
    forming: textOf(READ.forming),
    stars: textOf(READ.stars),
    census: textOf(READ.census),
    regions: textOf(READ.regions),
    solar: textOf(READ.solar),
    page: textOf(READ.page),
    gas: textOf(READ.gas),
    given: textOf(READ.given),
    birth: textOf(READ.birth),
    end: textOf(READ.end),
    met: metOf(measured, boundsOf("measured"), BARE_GUARD),
  };
}

const commitOf = (sheet: string) => sheet.match(/on a worktree over commit ([0-9a-f]+)/)?.[1];

function codeLine({ forming, stars, census }: Sheets): string {
  const older = [
    ...[
      { path: READ.forming, sheet: forming, starred: false },
      { path: READ.stars, sheet: stars, starred: true },
    ]
      .filter(({ sheet, starred }) => !sheet.includes(formingReach(ADAPTER, starred).head))
      .map(({ path, sheet }) => `\`${path}\` (commit ${commitOf(sheet) ?? "not told"})`),
    ...(census.startsWith(headOf(sourceNow(), "first", CENSUS, "process"))
      ? []
      : [`\`${READ.census}\``]),
  ];
  return older.length === 0
    ? `${OTHER_CODE}all were made from the code that stood here when this table was made.`
    : `${OTHER_CODE}${older.join(", ")} ${older.length === 1 ? "was" : "were"} made from older code than stood here when this table was made: rows read from there tell of that code, not of this one.`;
}

function madeNow(): { sheet: string; floor: string } {
  const sheets = sheetsNow();
  const board = boardOf(LIST, sheets);
  const floor = floorLine(board);
  const sheet = [
    `Made by \`pnpm yardstick\` from \`packages/nature/yardstick/list.ts\`, ${Object.values(READ)
      .map((path) => `\`${path}\``)
      .join(", ")} and \`${GOLDEN}\`. It lays nothing.`,
    "",
    codeLine(sheets),
    "",
    floor,
    "",
    disksLine(sheets),
    "",
    unsureLine(board),
    "",
    freeLine(board),
    "",
    "The rules, the floors, the grades and the verdicts are in `docs/aims.md`. A row is within when ours lies within a factor of two of theirs or inside their whole error, near when it lies beyond by no more than twice the errors of both, else out; counts and dust of regions are judged over the span of ages of their work, and dust told by its light over two makes of grains as well, ours and amorphous carbon, and that of young disks over two clocks of their classes.",
    "",
    ...linesOf(board),
    "",
  ].join("\n");
  return { sheet, floor };
}

const uncoded = (sheet: string) =>
  sheet
    .split("\n")
    .filter((line) => !line.startsWith(OTHER_CODE))
    .join("\n");

function check(): void {
  const file = new URL(YARDSTICK_PATH, ROOT);
  const has = existsSync(file) ? readFileSync(file, "utf8") : "";
  const current = uncoded(has) === uncoded(madeNow().sheet);
  print(`${YARDSTICK_PATH} is ${current ? "" : "not "}what its list and the sheets it reads give.`);
  process.exitCode = current ? 0 : 1;
}

function make(): void {
  const { sheet, floor } = madeNow();
  writeFileSync(new URL(YARDSTICK_PATH, ROOT), sheet);
  process.stdout.write(sheet);
  print(`${YARDSTICK_PATH}: made; ${floor}`);
}

function partOf({ suns, from, to }: Task): Tallied[] {
  const host = hostNamed(suns);
  return Array.from({ length: to - from }, (_, at) => {
    const seed = from + at;
    const { disk, after } = bounded(`the disk of seed ${seed} in pnpm yardstick --sealed`, () =>
      moduledOf(seed, host),
    );
    const bodies = after.bodies.map((planet) => ({
      orbit: planet.orbit,
      stretch: planet.stretch,
      tilt: planet.tilt,
      radius: pulledOf(planet).radius,
    }));
    return talliedOf(disk.iron, bodies, seed, host);
  });
}

function hire(task: Task): Promise<Tallied[]> {
  return new Promise((resolve, reject) => {
    const worker = watchedWorker(new URL(import.meta.url), task);
    worker.once("message", resolve);
    worker.once("error", reject);
  });
}

async function seal(jobs: number): Promise<void> {
  const waiting = [...TASKS];
  const told = new Map<number, Tallied[]>();
  const work = async () => {
    for (let task = waiting.shift(); task !== undefined; task = waiting.shift()) {
      const part = await hire(task);
      told.set(task.suns, [...(told.get(task.suns) ?? []), ...part]);
    }
  };
  await Promise.all(Array.from({ length: jobs }, work));
  const stars = readIn(OLD.light, OLD.age, OLD.suns, OLD.count, [OLD.age, ...OLD.ages]);
  const answers = [oldOf(stars), ...answersIn(told)];
  const file = new URL(SEALED_SHOWN, ROOT);
  mkdirSync(new URL("./", file), { recursive: true });
  writeFileSync(
    file,
    sealedSheet(
      "Made by `pnpm yardstick --sealed`: the rows held out until the calibration.",
      answers,
    ),
  );
  print(sealedLine(SEALED_SHOWN, answers));
}

async function run(): Promise<void> {
  const { values } = parseArgs({
    options: {
      jobs: { type: "string", default: String(Math.min(JOBS_MOST, availableParallelism())) },
      check: { type: "boolean", default: false },
      sealed: { type: "boolean", default: false },
    },
  });
  const jobs = Number(values.jobs);
  if (!(Number.isInteger(jobs) && jobs >= 1) || (values.check && values.sealed)) {
    throw new Error("Use pnpm yardstick [--check] or pnpm yardstick --sealed [--jobs n].");
  }
  if (values.sealed) {
    await seal(jobs);
  } else if (values.check) {
    check();
  } else {
    make();
  }
}

if (isMainThread) {
  await run();
} else {
  parentPort?.postMessage(partOf(workerData as Task));
}
