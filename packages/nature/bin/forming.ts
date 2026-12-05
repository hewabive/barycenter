import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { relative } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { isMainThread, parentPort, Worker, workerData } from "node:worker_threads";
import { diskOf } from "../forming/disks.ts";
import { ladderOf } from "../forming/ladder.ts";
import { layerOf } from "../forming/layer.ts";
import {
  type Conserved,
  conservedOf,
  countedOf,
  DRAWS,
  issueOf,
  type Judged,
  judgedOf,
  type LayoutName,
  linesOf,
  missOf,
  type Row,
  rebuiltOf,
  type Score,
  scoreOf,
  tagOf,
  whereOf,
} from "../forming/rows.ts";
import { DISKS, type Disk, ironsOf } from "../forming/seen.ts";

interface Laying {
  shown: string;
  adapter: URL;
  diskOf: (seed: number) => Disk;
  forms: boolean;
  command: string;
  made: string;
  cost: string;
}

const LAYOUTS: Record<LayoutName, Laying> = {
  module: {
    shown: "docs/generated/forming.md",
    adapter: new URL("../forming/disks.ts", import.meta.url),
    diskOf,
    forms: true,
    command: "pnpm forming",
    made: "formed in their gas and carried by the encounters after it to 5 billion years",
    cost: "Encounters cost",
  },
  ladder: {
    shown: "docs/generated/forming-ladder.md",
    adapter: new URL("../forming/ladder.ts", import.meta.url),
    diskOf: ladderOf,
    forms: false,
    command: "pnpm forming --layout ladder",
    made: "each laid by the ladder of `layoutOf` round a Sun of 5 billion years and its leans, as laid, with no tide or later life",
    cost: "Laying costs",
  },
  layer: {
    shown: "docs/generated/forming-layer.md",
    adapter: new URL("../forming/layer.ts", import.meta.url),
    diskOf: layerOf,
    forms: false,
    command: "pnpm forming --layout layer",
    made: "each with the inner planets `innerAmongOf` draws inside 300 days beside the bodies the ladder of `layoutOf` lays beyond them, with the radii of its initial law, before any loss, as no radius is yet made from their masses, and those bodies, round a Sun of 5 billion years with their leans, as laid, with no tide or later life",
    cost: "Laying costs",
  },
};
const ROOT = new URL("../../../", import.meta.url);
const PARTS = 4;
const KEPT = 16;
const IMPORTED = /from "(\.{1,2}\/[^"]+\.ts)"/g;
const NOISE = 2;
const CONSERVED = ["unsettled", "created", "cut"];

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function reachedFrom(start: URL, skipped: Set<string>): URL[] {
  const seen = new Map<string, URL>();
  const visit = (file: URL) => {
    if (seen.has(file.href) || skipped.has(file.href)) {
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

function sheetOf(layout: LayoutName): URL {
  return new URL(LAYOUTS[layout].shown, ROOT);
}

function headNow(layout: LayoutName): string {
  const others = Object.values(LAYOUTS)
    .filter((one) => one !== LAYOUTS[layout])
    .map(({ adapter }) => adapter.href);
  const files = reachedFrom(new URL(import.meta.url), new Set(others));
  const hash = createHash("sha256");
  for (const file of files) {
    const bytes = readFileSync(file);
    hash.update(`${relative(fileURLToPath(ROOT), fileURLToPath(file))} ${bytes.length}\n`);
    hash.update(bytes);
  }
  return (
    `Made by \`${LAYOUTS[layout].command}\` from \`packages/nature/bin/forming.ts\` and the ${files.length - 1} ` +
    `files it reaches, ${hash.digest("hex").slice(0, KEPT)}: ${DISKS} Sun disks with their ` +
    `clouds' metals, ${LAYOUTS[layout].made}.`
  );
}

function partOf(part: number, layout: LayoutName): Disk[] {
  return Array.from({ length: DISKS }, (_, seed) => seed)
    .filter((seed) => seed % PARTS === part)
    .map((seed) => LAYOUTS[layout].diskOf(seed));
}

async function made(layout: LayoutName): Promise<Disk[]> {
  const workers = Array.from(
    { length: PARTS - 1 },
    (_, index) => new Worker(new URL(import.meta.url), { workerData: { part: index + 1, layout } }),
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
    const here = partOf(0, layout);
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

function pageOf(
  head: string,
  layout: LayoutName,
  judged: Judged,
  conserved: Conserved[],
  lines: string[],
): string {
  const { rows, tags, sigmas, score, spread } = judged;
  const wheres = rows.map((row, index) =>
    Number.isFinite(row.ours) ? whereOf(row, sigmas[index]) : "—",
  );
  const counted = rows.map((row, index) => countedOf(row, tags[index]));
  const among = (where: string) =>
    wheres.filter((one, index) => counted[index] && one === where).length;
  const scored = counted.filter((one) => one).length;
  const inputs = tags.filter((tag) => tag === "input").length;
  return [
    head,
    "",
    "## Score",
    "",
    `Each row is held to the published data: their value within a factor of two, or their published span. A row is out when it lies beyond its bound by more than twice its σ, the σ of ours by a bootstrap of ${DRAWS} draws of the disks combined in ln with their error where they give one, and near when it lies beyond by less. An out row names its open issue, or — if there is none. Bins of Fulton and others 2021 are merged, the same in every run, where they hold fewer than 20 of our giants or their own error reaches past the factor of two. Each row is tagged for this layout: input where the layout drew from its data, so its pass proves nothing and it is not counted; held where nothing the layout draws from used its data; beside where the layout was made with it in sight. A row the layout gives no value is shown with —, not counted. \`${LAYOUTS[layout].command} --compare <sha>\` sets this score beside the sheet of a commit.`,
    "",
    "| Score | Value | σ | What is counted |",
    "| --- | ---: | ---: | --- |",
    `| \`within\` | ${score.within} | ${shown(spread.within)} | counted rows of ${scored} within their bounds |`,
    `| \`miss\` | ${shown(score.miss)} | ${shown(spread.miss)} | mean over the ${scored} counted rows of the absolute ln of ours over theirs, a factor of ${shown(Math.exp(score.miss))} |`,
    `| \`near\` | ${among("near")} |  | counted rows beyond their bounds by less than twice their σ |`,
    `| \`out\` | ${among("out")} |  | counted rows beyond their bounds by more than twice their σ |`,
    `| \`input\` | ${inputs} |  | rows this layout drew from, shown and not counted |`,
    "",
    "## Rows",
    "",
    "| Row | Ours | σ | Theirs | Their error | Bound | Where | Tag | Issue | What is counted |",
    "| --- | ---: | ---: | ---: | --- | --- | --- | --- | --- | --- |",
    ...rows.map((row, index) => {
      const issue = issueOf(row, layout);
      const named = wheres[index] !== "out" ? "" : issue === undefined ? "—" : `#${issue}`;
      const value = (number: number) => (Number.isFinite(number) ? shown(number) : "—");
      return `| \`${row.id}\` | ${value(row.ours)} | ${value(sigmas[index])} | ${row.shown} | ${errorShown(row)} | ${shown(row.bound[0])} to ${shown(row.bound[1])} | ${wheres[index]} | ${tags[index]} | ${named} | ${row.says} |`;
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

function brokenOf(conserved: { id: string; count: number }[], shown: string): string[] {
  return CONSERVED.flatMap((id) => {
    const row = conserved.find((one) => one.id === id);
    if (row === undefined) {
      return [`${id}: missing from ${shown}`];
    }
    return row.count === 0 ? [] : [`${id}: ${row.count} disks, where 0 are allowed`];
  });
}

function check(head: string, layout: LayoutName): void {
  const { shown } = LAYOUTS[layout];
  const sheet = existsSync(sheetOf(layout)) ? readFileSync(sheetOf(layout), "utf8") : null;
  const lines = sheet?.split("\n") ?? [];
  const current = lines[0] === head;
  if (current) {
    print(`${shown} is made from the present code.`);
  } else {
    print(sheet === null ? `${shown} is missing.` : `${shown} is not made from the present code.`);
    print(`  has:  ${lines[0] ?? "nothing"}`);
    print(`  want: ${head}`);
  }
  const broken = brokenOf(
    cellsOf(sectionOf(lines, "## Conservation")).map(({ id, cells }) => ({
      id,
      count: Number(cells[0]),
    })),
    shown,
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

function compare(head: string, sha: string, layout: LayoutName): void {
  const { shown: path, command } = LAYOUTS[layout];
  const sheet = existsSync(sheetOf(layout)) ? readFileSync(sheetOf(layout), "utf8") : "";
  if (sheet.split("\n")[0] !== head) {
    print(`${path} is not made from the present code: run ${command} first.`);
    process.exitCode = 1;
    return;
  }
  const { status, stdout } = spawnSync("git", ["show", `${sha}:${path}`], {
    cwd: fileURLToPath(ROOT),
    encoding: "utf8",
  });
  if (status !== 0) {
    print(`${sha} holds no ${path}.`);
    process.exitCode = 1;
    return;
  }
  const [now, then] = [sideOf(sheet), sideOf(stdout)];
  const before = new Set(then.rows.map(({ id }) => id));
  const ours = now.rows.filter(
    (row) => before.has(row.id) && countedOf(row, tagOf(layout, row.id)),
  );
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

async function make(head: string, layout: LayoutName): Promise<void> {
  const start = performance.now();
  const disks = await made(layout);
  const judged = judgedOf(disks, layout);
  const conserved = conservedOf(disks);
  const sheet = pageOf(head, layout, judged, conserved, linesOf(disks, LAYOUTS[layout].forms));
  if (headNow(layout) !== head) {
    throw new Error("The code changed while its disks were made; nothing is written.");
  }
  mkdirSync(new URL("./", sheetOf(layout)), { recursive: true });
  writeFileSync(sheetOf(layout), sheet);
  const scored = judged.rows.filter((row, index) => countedOf(row, judged.tags[index])).length;
  print(
    `Within ${judged.score.within} of ${scored} (σ ${shown(judged.spread.within)}), miss ${shown(judged.score.miss)} (σ ${shown(judged.spread.miss)}).`,
  );
  for (const [index, row] of judged.rows.entries()) {
    if (countedOf(row, judged.tags[index]) && whereOf(row, judged.sigmas[index]) === "out") {
      print(
        `  out: ${row.id} ${shown(row.ours)} beyond ${shown(row.bound[0])} to ${shown(row.bound[1])}`,
      );
    }
  }
  const broken = brokenOf(conserved, LAYOUTS[layout].shown);
  for (const line of broken) {
    print(`  ${line}`);
  }
  if (broken.length > 0) {
    process.exitCode = 1;
  }
  const costs = disks.map(({ cost }) => cost).sort((one, two) => one - two);
  print(
    `${LAYOUTS[layout].cost} ${(costs.reduce((sum, cost) => sum + cost, 0) / costs.length).toFixed(1)} ms a disk on the mean, ` +
      `${costs[costs.length >> 1].toFixed(1)} on the median, ${costs[costs.length - 1].toFixed(0)} at most.`,
  );
  print(`${LAYOUTS[layout].shown}: ${((performance.now() - start) / 1000).toFixed(0)} s`);
}

function isLayout(name: string): name is LayoutName {
  return Object.hasOwn(LAYOUTS, name);
}

function layoutNamed(name: string): LayoutName {
  if (!isLayout(name)) {
    throw new Error(`Use --layout ${Object.keys(LAYOUTS).join("|")}.`);
  }
  return name;
}

if (!isMainThread) {
  const { part, layout } = workerData as { part: number; layout: LayoutName };
  parentPort?.postMessage(partOf(part, layout));
} else {
  const { values } = parseArgs({
    options: {
      check: { type: "boolean", default: false },
      compare: { type: "string" },
      layout: { type: "string", default: "module" },
    },
  });
  const layout = layoutNamed(values.layout);
  const head = headNow(layout);
  if (values.check) {
    check(head, layout);
  } else if (values.compare !== undefined) {
    compare(head, values.compare, layout);
  } else {
    await make(head, layout);
  }
}
