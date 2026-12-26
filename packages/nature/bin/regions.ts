import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { parseArgs } from "node:util";
import { isMainThread, parentPort, workerData } from "node:worker_threads";
import { type Answer, answersOf, DRAWS, sheetOf } from "../yardstick/sheet.ts";
import { keyedOf, type Reaching, treeNow } from "./keys.ts";
import { watchedWorker } from "./watch.ts";

const ENTRY = "packages/nature/yardstick/sheet.ts";
const SHOWN = "docs/generated/regions.md";
const SHEET = new URL(`../../../${SHOWN}`, import.meta.url);
const JOBS_MOST = 4;

const REGIONS: Reaching = {
  name: "regions",
  words: "node packages/nature/bin/regions.ts",
  byForm: false,
  filesOf: (tree) => tree.reachedOf([ENTRY]),
};

const headNow = () =>
  `Made by \`pnpm regions\` from the code \`${keyedOf(REGIONS, treeNow()).key}\`.`;

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function counted(jobs: number): Promise<Map<number, Answer>> {
  const waiting = [...DRAWS];
  const answers = new Map<number, Answer>();
  const work = (): Promise<void> => {
    const draw = waiting.shift();
    return draw === undefined
      ? Promise.resolve()
      : new Promise<void>((resolve, reject) => {
          const worker = watchedWorker(new URL(import.meta.url), draw);
          worker.once("message", (told: [number, Answer][]) => {
            for (const [index, answer] of told) {
              answers.set(index, answer);
            }
            resolve();
          });
          worker.once("error", reject);
        }).then(work);
  };
  return Promise.all(Array.from({ length: jobs }, work)).then(() => answers);
}

async function run(): Promise<void> {
  const { values } = parseArgs({
    options: {
      jobs: { type: "string", default: String(Math.min(JOBS_MOST, availableParallelism())) },
      check: { type: "boolean", default: false },
    },
  });
  const jobs = Number(values.jobs);
  if (!(Number.isInteger(jobs) && jobs >= 1)) {
    throw new Error("Use pnpm regions [--jobs n] [--check], each optional.");
  }
  const head = headNow();
  if (values.check) {
    const current = existsSync(SHEET) && readFileSync(SHEET, "utf8").split("\n")[0] === head;
    print(`${SHOWN} is ${current ? "" : "not "}made from the present code.`);
    process.exitCode = current ? 0 : 1;
    return;
  }
  const start = performance.now();
  const sheet = sheetOf(head, await counted(jobs));
  if (headNow() !== head) {
    throw new Error("The code changed while the regions were counted; nothing is written.");
  }
  writeFileSync(SHEET, sheet);
  process.stdout.write(sheet);
  print(`${SHOWN}: ${((performance.now() - start) / 1000).toFixed(0)} s`);
}

if (isMainThread) {
  await run();
} else {
  parentPort?.postMessage(answersOf(workerData as string));
}
