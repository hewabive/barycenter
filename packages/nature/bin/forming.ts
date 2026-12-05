import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { relative } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { isMainThread, parentPort, Worker, workerData } from "node:worker_threads";
import { DISKS, type Disk, diskOf } from "../forming/disks.ts";
import { type Beside, BOUNDS, besideOf, type Held, heldOf, linesOf } from "../forming/rows.ts";

const SHEET = new URL("../../../docs/generated/forming.md", import.meta.url);
const ROOT = new URL("../../../", import.meta.url);
const SHOWN = "docs/generated/forming.md";
const PARTS = 4;
const KEPT = 16;
const IMPORTED = /from "(\.{1,2}\/[^"]+\.ts)"/g;

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function reachedFrom(start: URL): URL[] {
  const seen = new Map<string, URL>();
  const visit = (file: URL) => {
    if (seen.has(file.href)) {
      return;
    }
    seen.set(file.href, file);
    for (const [, path] of readFileSync(file, "utf8").matchAll(IMPORTED)) {
      visit(new URL(path, file));
    }
  };
  visit(start);
  return [...seen.values()].sort((one, two) => one.href.localeCompare(two.href));
}

function headNow(): string {
  const files = reachedFrom(new URL(import.meta.url));
  const hash = createHash("sha256");
  for (const file of files) {
    const bytes = readFileSync(file);
    hash.update(`${relative(fileURLToPath(ROOT), fileURLToPath(file))} ${bytes.length}\n`);
    hash.update(bytes);
  }
  return (
    `Made by \`pnpm forming\` from \`packages/nature/bin/forming.ts\` and the ${files.length - 1} ` +
    `files it reaches, ${hash.digest("hex").slice(0, KEPT)}: ${DISKS} Sun disks with their ` +
    "clouds' metals, formed in their gas and carried by the encounters after it to 5 billion years."
  );
}

function partOf(part: number): Disk[] {
  return Array.from({ length: DISKS }, (_, seed) => seed)
    .filter((seed) => seed % PARTS === part)
    .map(diskOf);
}

async function made(): Promise<Disk[]> {
  const workers = Array.from(
    { length: PARTS - 1 },
    (_, index) => new Worker(new URL(import.meta.url), { workerData: index + 1 }),
  );
  const together = Promise.all(
    workers.map(
      (worker) =>
        new Promise<Disk[]>((done, fail) => {
          worker.once("message", done);
          worker.once("error", fail);
        }),
    ),
  );
  together.catch(() => undefined);
  try {
    const here = partOf(0);
    return [here, ...(await together)].flat();
  } catch (error) {
    await Promise.all(workers.map((worker) => worker.terminate()));
    throw error;
  }
}

const shown = (value: number) => String(Number(value.toPrecision(3)));
const within = (value: number, [low, high]: [number, number]) => value >= low && value <= high;
const issueOf = (issue: number | null) => (issue === null ? "" : `#${issue}`);

function sheetOf(head: string, held: Held[], beside: Beside[], lines: string[]): string {
  return [
    head,
    "",
    "## Held",
    "",
    "`pnpm forming --check` fails when a row leaves its bound. A bound that names an issue is what the model meets today.",
    "",
    "| Row | Ours | Theirs | Held | Bound | Issue | What is held |",
    "| --- | ---: | ---: | ---: | --- | --- | --- |",
    ...held.map(
      ({ id, ours, theirs, held: value, bound, issue, says }) =>
        `| \`${id}\` | ${shown(ours)} | ${theirs} | ${shown(value)} | ${bound[0]} to ${bound[1]} | ${issueOf(issue)} | ${says} |`,
    ),
    "",
    "## Beside",
    "",
    "Set beside published values and not held: within or outside a factor of two or the published span.",
    "",
    "| Row | Made | Target | Span | Where | Issue | What is counted |",
    "| --- | ---: | ---: | --- | --- | --- | --- |",
    ...beside.map(
      ({ id, made: value, target, bound, issue, says }) =>
        `| \`${id}\` | ${shown(value)} | ${shown(target)} | ${shown(bound[0])} to ${shown(bound[1])} | ${within(value, bound) ? "within" : "outside"} | ${issueOf(issue)} | ${says} |`,
    ),
    "",
    "## Lines",
    "",
    ...lines.map((line) => `- ${line}`),
    "",
  ].join("\n");
}

function leaving(held: { id: string; held: number }[]): string[] {
  return held.flatMap(({ id, held: value }) => {
    const bound = BOUNDS.get(id);
    if (bound === undefined) {
      return [`${id}: no such row is held now`];
    }
    return within(value, bound) ? [] : [`${id}: ${shown(value)} leaves ${bound[0]} to ${bound[1]}`];
  });
}

function check(head: string): void {
  const sheet = existsSync(SHEET) ? readFileSync(SHEET, "utf8") : null;
  const lines = sheet?.split("\n") ?? [];
  const current = lines[0] === head;
  if (current) {
    print(`${SHOWN} is made from the present code.`);
  } else {
    print(sheet === null ? `${SHOWN} is missing.` : `${SHOWN} is not made from the present code.`);
    print(`  has:  ${lines[0] ?? "nothing"}`);
    print(`  want: ${head}`);
  }
  const table = lines.slice(lines.indexOf("## Held"), lines.indexOf("## Beside"));
  const rows = table.flatMap((line) => {
    const cells = line.split("|").map((cell) => cell.trim());
    const id = /^`([^`]+)`$/.exec(cells[1] ?? "")?.[1];
    return id === undefined ? [] : [{ id, held: Number(cells[4]) }];
  });
  const missing = [...BOUNDS.keys()].filter((id) => !rows.some((row) => row.id === id));
  const left = [...leaving(rows), ...missing.map((id) => `${id}: missing from ${SHOWN}`)];
  for (const line of left) {
    print(`  ${line}`);
  }
  if (!current || left.length > 0) {
    process.exitCode = 1;
  }
}

async function make(head: string): Promise<void> {
  const start = performance.now();
  const disks = await made();
  const held = heldOf(disks);
  const sheet = sheetOf(head, held, besideOf(disks), linesOf(disks));
  if (headNow() !== head) {
    throw new Error("The code changed while its disks were made; nothing is written.");
  }
  mkdirSync(new URL("./", SHEET), { recursive: true });
  writeFileSync(SHEET, sheet);
  const left = leaving(held);
  for (const line of left) {
    print(`  ${line}`);
  }
  if (left.length > 0) {
    process.exitCode = 1;
  }
  const costs = disks.map(({ cost }) => cost).sort((one, two) => one - two);
  print(
    `Encounters cost ${(costs.reduce((sum, cost) => sum + cost, 0) / costs.length).toFixed(1)} ms a disk on the mean, ` +
      `${costs[costs.length >> 1].toFixed(1)} on the median, ${costs[costs.length - 1].toFixed(0)} at most.`,
  );
  print(`${SHOWN}: ${((performance.now() - start) / 1000).toFixed(0)} s`);
}

if (!isMainThread) {
  parentPort?.postMessage(partOf(workerData as number));
} else {
  const { values } = parseArgs({ options: { check: { type: "boolean", default: false } } });
  const head = headNow();
  if (values.check) {
    check(head);
  } else {
    await make(head);
  }
}
