import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { relative } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { isMainThread, parentPort, Worker, workerData } from "node:worker_threads";
import { DISKS, type Disk, diskOf, ironsOf } from "../forming/disks.ts";
import {
  type Conserved,
  conservedOf,
  DRAWS,
  issueOf,
  type Judged,
  judgedOf,
  linesOf,
  missOf,
  type Row,
  rebuiltOf,
  type Score,
  scoreOf,
  whereOf,
} from "../forming/rows.ts";

const SHEET = new URL("../../../docs/generated/forming.md", import.meta.url);
const ROOT = new URL("../../../", import.meta.url);
const SHOWN = "docs/generated/forming.md";
const PARTS = 4;
const KEPT = 16;
const IMPORTED = /from "(\.{1,2}\/[^"]+\.ts)"/g;
const NOISE = 2;
const CONSERVED = ["unsettled", "created", "cut"];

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

function errorShown({ error }: Row): string {
  return error === null
    ? ""
    : `×${shown(Math.exp(-error.down))} to ×${shown(Math.exp(error.up))}, ${error.from}`;
}

function sheetOf(head: string, judged: Judged, conserved: Conserved[], lines: string[]): string {
  const { rows, sigmas, score, spread } = judged;
  const wheres = rows.map((row, index) => whereOf(row, sigmas[index]));
  const counted = (where: string) => wheres.filter((one) => one === where).length;
  return [
    head,
    "",
    "## Score",
    "",
    `Each row is held to the published data: their value within a factor of two, or their published span. A row is out when it lies beyond its bound by more than twice its σ, the σ of ours by a bootstrap of ${DRAWS} draws of the disks combined in ln with their error where they give one, and near when it lies beyond by less. An out row names its open issue, or — if there is none. Bins of Fulton and others 2021 are merged, the same in every run, where they hold fewer than 20 of our giants or their own error reaches past the factor of two. \`pnpm forming --compare <sha>\` sets this score beside the sheet of a commit.`,
    "",
    "| Score | Value | σ | What is counted |",
    "| --- | ---: | ---: | --- |",
    `| \`within\` | ${score.within} | ${shown(spread.within)} | rows of ${rows.length} within their bounds |`,
    `| \`miss\` | ${shown(score.miss)} | ${shown(spread.miss)} | mean over the ${rows.length} rows of the absolute ln of ours over theirs, a factor of ${shown(Math.exp(score.miss))} |`,
    `| \`near\` | ${counted("near")} |  | rows beyond their bounds by less than twice their σ |`,
    `| \`out\` | ${counted("out")} |  | rows beyond their bounds by more than twice their σ |`,
    "",
    "## Rows",
    "",
    "| Row | Ours | σ | Theirs | Their error | Bound | Where | Issue | What is counted |",
    "| --- | ---: | ---: | ---: | --- | --- | --- | --- | --- |",
    ...rows.map((row, index) => {
      const issue = issueOf(row);
      const named = wheres[index] !== "out" ? "" : issue === undefined ? "—" : `#${issue}`;
      return `| \`${row.id}\` | ${shown(row.ours)} | ${shown(sigmas[index])} | ${row.shown} | ${errorShown(row)} | ${shown(row.bound[0])} to ${shown(row.bound[1])} | ${wheres[index]} | ${named} | ${row.says} |`;
    }),
    "",
    "## Conservation",
    "",
    "`pnpm forming` and its `--check` fail when one is above 0.",
    "",
    "| Row | Disks | What is counted |",
    "| --- | ---: | --- |",
    ...conserved.map(({ id, count, says }) => `| \`${id}\` | ${count} | ${says} |`),
    "",
    "## Lines",
    "",
    ...lines.map((line) => `- ${line}`),
    "",
  ].join("\n");
}

function sectionOf(lines: string[], title: string): string[] {
  const start = lines.indexOf(title);
  if (start < 0) {
    return [];
  }
  const end = lines.findIndex((line, index) => index > start && line.startsWith("## "));
  return lines.slice(start, end < 0 ? lines.length : end);
}

function cellsOf(lines: string[]): { id: string; cells: string[] }[] {
  return lines.flatMap((line) => {
    const cells = line.split("|").map((cell) => cell.trim());
    const id = /^`([^`]+)`$/.exec(cells[1] ?? "")?.[1];
    return id === undefined ? [] : [{ id, cells: cells.slice(2) }];
  });
}

function brokenOf(conserved: { id: string; count: number }[]): string[] {
  return CONSERVED.flatMap((id) => {
    const row = conserved.find((one) => one.id === id);
    if (row === undefined) {
      return [`${id}: missing from ${SHOWN}`];
    }
    return row.count === 0 ? [] : [`${id}: ${row.count} disks, where 0 are allowed`];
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
  const broken = brokenOf(
    cellsOf(sectionOf(lines, "## Conservation")).map(({ id, cells }) => ({
      id,
      count: Number(cells[0]),
    })),
  );
  for (const line of broken) {
    print(`  ${line}`);
  }
  if (!current || broken.length > 0) {
    process.exitCode = 1;
  }
}

interface Side {
  disks: number;
  rows: Row[];
  spread: Score | null;
}

function sideOf(text: string): Side {
  const lines = text.split("\n");
  const disks = Number(/: (\d+) Sun disks/.exec(lines[0] ?? "")?.[1] ?? Number.NaN);
  const values = new Map<string, number>();
  for (const { id, cells } of cellsOf(lines)) {
    const value = Number(cells[0]);
    if (Number.isFinite(value) && !values.has(id)) {
      values.set(id, value);
    }
  }
  const scored = new Map(
    cellsOf(sectionOf(lines, "## Score")).map(({ id, cells }) => [id, Number(cells[1])]),
  );
  const [within, miss] = [scored.get("within"), scored.get("miss")];
  return {
    disks,
    rows: rebuiltOf(values, ironsOf(disks)),
    spread: within !== undefined && miss !== undefined ? { within, miss } : null,
  };
}

function compare(head: string, sha: string): void {
  const sheet = existsSync(SHEET) ? readFileSync(SHEET, "utf8") : "";
  if (sheet.split("\n")[0] !== head) {
    print(`${SHOWN} is not made from the present code: run pnpm forming first.`);
    process.exitCode = 1;
    return;
  }
  const { status, stdout } = spawnSync("git", ["show", `${sha}:${SHOWN}`], {
    cwd: fileURLToPath(ROOT),
    encoding: "utf8",
  });
  if (status !== 0) {
    print(`${sha} holds no ${SHOWN}.`);
    process.exitCode = 1;
    return;
  }
  const [now, then] = [sideOf(sheet), sideOf(stdout)];
  const before = new Set(then.rows.map(({ id }) => id));
  const ours = now.rows.filter(({ id }) => before.has(id));
  const kept = new Set(ours.map(({ id }) => id));
  const thenRows = then.rows.filter(({ id }) => kept.has(id));
  const [scoreNow, scoreThen] = [scoreOf(ours), scoreOf(thenRows)];
  const spreadNow = now.spread ?? { within: 0, miss: 0 };
  const scaled = Math.sqrt(now.disks / then.disks);
  const spreadThen = then.spread ?? {
    within: spreadNow.within * scaled,
    miss: spreadNow.miss * scaled,
  };
  print(
    `Now, ${now.disks} disks: ${scoreNow.within} of ${ours.length} rows within (σ ${shown(spreadNow.within)}), miss ${shown(scoreNow.miss)} (σ ${shown(spreadNow.miss)}).`,
  );
  print(
    `${sha}, ${then.disks} disks: ${scoreThen.within} of ${thenRows.length} rows within (σ ${shown(spreadThen.within)}), miss ${shown(scoreThen.miss)} (σ ${shown(spreadThen.miss)})${then.spread === null ? `; its sheet has no score, so its rows are scored by the present bounds and its σ is the present one times ${shown(scaled)}, the root of the ratio of disks` : ""}.`,
  );
  const withinNoise = NOISE * Math.hypot(spreadNow.within, spreadThen.within);
  const missNoise = NOISE * Math.hypot(spreadNow.miss, spreadThen.miss);
  const fewer = scoreThen.within - scoreNow.within;
  const wider = scoreNow.miss - scoreThen.miss;
  print(
    `Rows within: ${fewer > 0 ? "−" : "+"}${Math.abs(fewer)} against a noise of ${shown(withinNoise)}; miss: ${wider >= 0 ? "+" : "−"}${shown(Math.abs(wider))} against ${shown(missNoise)}.`,
  );
  for (const row of ours) {
    const past = thenRows.find(({ id }) => id === row.id);
    if (past !== undefined && (missOf(row) === 0) !== (missOf(past) === 0)) {
      print(
        `  ${row.id}: ${shown(past.ours)} to ${shown(row.ours)}, ${missOf(row) === 0 ? "now within" : "now beyond"} ${shown(row.bound[0])} to ${shown(row.bound[1])}`,
      );
    }
  }
  const worse = fewer > withinNoise || wider > missNoise;
  print(worse ? "Worse beyond noise." : "Not worse beyond noise.");
  if (worse) {
    process.exitCode = 1;
  }
}

async function make(head: string): Promise<void> {
  const start = performance.now();
  const disks = await made();
  const judged = judgedOf(disks);
  const conserved = conservedOf(disks);
  const sheet = sheetOf(head, judged, conserved, linesOf(disks));
  if (headNow() !== head) {
    throw new Error("The code changed while its disks were made; nothing is written.");
  }
  mkdirSync(new URL("./", SHEET), { recursive: true });
  writeFileSync(SHEET, sheet);
  print(
    `Within ${judged.score.within} of ${judged.rows.length} (σ ${shown(judged.spread.within)}), miss ${shown(judged.score.miss)} (σ ${shown(judged.spread.miss)}).`,
  );
  for (const [index, row] of judged.rows.entries()) {
    if (whereOf(row, judged.sigmas[index]) === "out") {
      print(
        `  out: ${row.id} ${shown(row.ours)} beyond ${shown(row.bound[0])} to ${shown(row.bound[1])}`,
      );
    }
  }
  const broken = brokenOf(conserved);
  for (const line of broken) {
    print(`  ${line}`);
  }
  if (broken.length > 0) {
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
  const { values } = parseArgs({
    options: {
      check: { type: "boolean", default: false },
      compare: { type: "string" },
    },
  });
  const head = headNow();
  if (values.check) {
    check(head);
  } else if (values.compare !== undefined) {
    compare(head, values.compare);
  } else {
    await make(head);
  }
}
