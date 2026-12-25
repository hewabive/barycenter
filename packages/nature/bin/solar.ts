import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { CARD, readerOf } from "../solar/card.ts";
import {
  checkedOf,
  type Scored,
  scored,
  sealedLine,
  sheetOf,
  type Told,
  type Values,
  valuesOf,
} from "../solar/score.ts";
import { RUNS, type RunName } from "../src/solar.ts";
import { keyedOf, SOLAR as SOLAR_UNIT, solarRestOf, treeNow } from "./keys.ts";
import { recorded, recordLine, SOLAR_PATH } from "./records.ts";

const SOLAR = new URL("../src/solar.ts", import.meta.url);
const CARD_FILE = new URL("../solar/card.ts", import.meta.url);
const SHEET = new URL("../../../docs/generated/solar.md", import.meta.url);
const SEALED = new URL("../../../sealed/solar.md", import.meta.url);
const SHOWN = SOLAR_PATH;
const SEALED_SHOWN = "sealed/solar.md";
const JOBS_MOST = 3;
const KEPT = 16;
const NAMES = Object.keys(RUNS) as RunName[];

const { values } = parseArgs({
  options: {
    jobs: { type: "string", default: String(JOBS_MOST) },
    check: { type: "boolean", default: false },
    sealed: { type: "boolean", default: false },
    part: { type: "string" },
  },
});

const jobs = Number(values.jobs);
const sealed = values.sealed;
if (!(Number.isInteger(jobs) && jobs >= 1 && jobs <= JOBS_MOST) || (sealed && values.check)) {
  throw new Error(`Use --jobs 1..${JOBS_MOST} and one of --check or --sealed, each optional.`);
}

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function digestOf(file: URL): string {
  return createHash("sha256").update(readFileSync(file)).digest("hex").slice(0, KEPT);
}

function headNow(): string {
  return (
    `Made by \`pnpm solar\` from \`packages/nature/src/solar.ts\` ${digestOf(SOLAR)} and ` +
    `\`packages/nature/solar/card.ts\` ${digestOf(CARD_FILE)}: runs R0 to R7 scored, ` +
    "`tuned` beside them and never counted; each run is laid whole as a given system, " +
    "where the tides move every moon and turn every planet from what it is told at its birth."
  );
}

function hire(run: RunName): Promise<Values> {
  const told = ["--part", run, ...(sealed ? ["--sealed"] : [])];
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [process.argv[1], ...told], {
      stdio: ["ignore", "pipe", "inherit"],
    });
    const chunks: Buffer[] = [];
    child.stdout.on("data", (chunk: Buffer) => {
      chunks.push(chunk);
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) {
        resolve(JSON.parse(String(Buffer.concat(chunks))) as Values);
      } else {
        reject(new Error(`The worker on ${run} stopped with code ${code}.`));
      }
    });
  });
}

async function measured(): Promise<Told> {
  const told: Told = {};
  const waiting = [...NAMES];
  const work = async () => {
    for (let run = waiting.shift(); run !== undefined; run = waiting.shift()) {
      told[run] = await hire(run);
    }
  };
  await Promise.all(Array.from({ length: jobs }, work));
  return Object.fromEntries(NAMES.map((run) => [run, told[run]]));
}

async function madeNow(head: string): Promise<{ scores: Scored[]; sheet: string }> {
  const scores = scored(CARD, await measured(), sealed);
  if (headNow() !== head) {
    throw new Error(
      "The card or the runs changed while they were made; nothing is written or checked.",
    );
  }
  return { scores, sheet: sheetOf(head, scores) };
}

function kept(start: number, rest: string, command: string, told: string[]): void {
  const tree = treeNow();
  const unchanged = solarRestOf(tree) === rest;
  const { key } = keyedOf(SOLAR_UNIT, tree);
  if (unchanged) {
    recorded("solar", key, command, (performance.now() - start) / 1000, told.join("\n"));
  }
  print(recordLine("solar", key, unchanged));
}

async function check(head: string): Promise<void> {
  const start = performance.now();
  const rest = solarRestOf(treeNow());
  const { sheet } = await madeNow(head);
  const has = existsSync(SHEET) ? readFileSync(SHEET, "utf8") : null;
  const { current, told } = checkedOf(SHOWN, has, sheet);
  for (const line of told) {
    print(line);
  }
  if (!current) {
    process.exitCode = 1;
    return;
  }
  kept(start, rest, "pnpm solar --check", told);
}

async function make(head: string): Promise<void> {
  const start = performance.now();
  const rest = solarRestOf(treeNow());
  const { scores, sheet } = await madeNow(head);
  const file = sealed ? SEALED : SHEET;
  mkdirSync(new URL("./", file), { recursive: true });
  writeFileSync(file, sheet);
  if (sealed) {
    print(sealedLine(SEALED_SHOWN, scores));
    return;
  }
  process.stdout.write(sheet);
  print(`${SHOWN}: ${((performance.now() - start) / 1000).toFixed(0)} s`);
  kept(start, rest, "pnpm solar", checkedOf(SHOWN, sheet, sheet).told);
}

if (values.part !== undefined) {
  const run = NAMES.find((name) => name === values.part);
  if (run === undefined) {
    throw new Error(`There is no run ${values.part}.`);
  }
  process.stdout.write(JSON.stringify(valuesOf(CARD, readerOf(RUNS[run], 1), sealed)));
} else if (values.check) {
  await check(headNow());
} else {
  await make(headNow());
}
