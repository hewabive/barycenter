import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { summed, type Tally, tallyOf } from "../census/rows.ts";
import { type Chosen, headOf, SETS, SHEETS, seedsOf, sheetOf, sourceNow } from "../census/sheet.ts";
import { LAID_FROM, type LaidFrom } from "../src/index.ts";
import { bounded } from "./watch.ts";

const PARTS = 4;
const SYSTEMS = 1500;

const { values } = parseArgs({
  options: {
    set: { type: "string", default: "first" },
    layout: { type: "string", default: "process" },
    systems: { type: "string", default: String(SYSTEMS) },
    jobs: { type: "string", default: String(PARTS) },
    print: { type: "boolean", default: false },
    check: { type: "boolean", default: false },
    part: { type: "string" },
  },
});

const chosen = (Object.keys(SETS) as Chosen[]).find((set) => set === values.set);
const laidFrom = LAID_FROM.find((layout) => layout === values.layout);
const systems = Number(values.systems);
const jobs = Number(values.jobs);
if (
  chosen === undefined ||
  laidFrom === undefined ||
  !(Number.isInteger(systems) && systems >= 1) ||
  !(Number.isInteger(jobs) && jobs >= 1 && jobs <= PARTS)
) {
  throw new Error(
    `Use --set ${Object.keys(SETS).join("|")} --layout ${LAID_FROM.join("|")} --systems 1.. ` +
      `--jobs 1..${PARTS} [--print] [--check], each optional.`,
  );
}
const set: Chosen = chosen;
const layout: LaidFrom = laidFrom;
const SHOWN = SHEETS[layout];
const SHEET = new URL(`../../../${SHOWN}`, import.meta.url);

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function hire(part: number): Promise<Tally> {
  const told = [
    "--set",
    set,
    "--layout",
    layout,
    "--systems",
    String(systems),
    "--part",
    String(part),
  ];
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
        resolve(JSON.parse(String(Buffer.concat(chunks))) as Tally);
      } else {
        reject(new Error(`The worker on part ${part} stopped with code ${code}.`));
      }
    });
  });
}

async function counted(): Promise<Tally> {
  const waiting = Array.from({ length: PARTS }, (_, part) => part);
  const tallies: Tally[] = [];
  const work = async () => {
    for (let part = waiting.shift(); part !== undefined; part = waiting.shift()) {
      tallies.push(await hire(part));
    }
  };
  await Promise.all(Array.from({ length: jobs }, work));
  return summed(tallies);
}

function check(head: string): void {
  const made = existsSync(SHEET) ? readFileSync(SHEET, "utf8").split("\n")[0] : null;
  if (made === head) {
    print(`${SHOWN} is made from the present code.`);
    return;
  }
  print(made === null ? `${SHOWN} is missing.` : `${SHOWN} is not made from the present code.`);
  print(`  has:  ${made ?? "nothing"}`);
  print(`  want: ${head}`);
  process.exitCode = 1;
}

async function make(head: string): Promise<void> {
  const start = performance.now();
  const sheet = sheetOf(head, await counted());
  if (values.print) {
    process.stdout.write(sheet);
    return;
  }
  if (headOf(sourceNow(), set, systems, layout) !== head) {
    throw new Error("The code changed while its systems were counted; nothing is written.");
  }
  mkdirSync(new URL("./", SHEET), { recursive: true });
  writeFileSync(SHEET, sheet);
  print(`${SHOWN}: ${((performance.now() - start) / 1000).toFixed(0)} s`);
}

if (values.part !== undefined) {
  const part = Number(values.part);
  const seeds = seedsOf(set, systems).filter((_, at) => at % PARTS === part);
  const tallies = seeds.map((seed) =>
    bounded(
      `sketchSystem(${seed}, { star: null, layout: "${layout}" }) counted by pnpm census`,
      () => tallyOf([seed], layout),
    ),
  );
  process.stdout.write(JSON.stringify(summed(tallies)));
} else {
  const head = headOf(sourceNow(), set, systems, layout);
  if (values.check) {
    check(head);
  } else {
    await make(head);
  }
}
