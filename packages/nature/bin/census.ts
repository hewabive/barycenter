import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { CLAIMED, claimsUnheld } from "../census/claimed.ts";
import { type Counted, countedAll, countedOf, type Detailed } from "../census/counted.ts";
import { flawedOf } from "../census/flaws.ts";
import {
  acceptedLines,
  acceptedOf,
  countsIn,
  HELD_ROWS,
  HELD_WHOLE,
  judgedOf,
} from "../census/held.ts";
import { summed, type Tally } from "../census/rows.ts";
import { DETAIL_SYSTEMS, DETAILS } from "../census/settled.ts";
import {
  type Chosen,
  headOf,
  sheetOf as pageOf,
  SETS,
  SHEETS,
  seedsOf,
  sourceNow,
} from "../census/sheet.ts";
import type { Found } from "../census/turned.ts";
import { LAID_FROM, type LaidFrom, type Sketch, sketchSystem } from "../src/index.ts";
import { baseKept, codeHere, sharedRecords } from "./bases.ts";
import { basisNow } from "./carried.ts";
import { heldNow, heldWritten } from "./held.ts";
import {
  apartLines,
  type Life,
  type Lives,
  livesIn,
  livesKept,
  livesLine,
  livesListed,
  livesOf,
} from "./lives.ts";
import { RECORDS } from "./records.ts";
import { bounded } from "./watch.ts";

interface Share {
  at: number;
  of: number;
}

interface Laid {
  tally: Tally;
  found: Found[];
  lives: Life[];
  detailed: Detailed[];
}

interface Part extends Counted {
  lives: Life[];
}

interface Shared extends Share, Laid {
  head: string;
}

const PARTS = 4;
const SYSTEMS = 1500;
const WHOLE: Share = { at: 0, of: 1 };
const SHARE = /^(\d+)\/(\d+)$/;

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    set: { type: "string", default: "first" },
    layout: { type: "string" },
    both: { type: "boolean", default: false },
    systems: { type: "string", default: String(SYSTEMS) },
    jobs: { type: "string", default: String(PARTS) },
    print: { type: "boolean", default: false },
    check: { type: "boolean", default: false },
    part: { type: "string" },
    parts: { type: "string", default: String(PARTS) },
    share: { type: "string" },
    into: { type: "string" },
    from: { type: "string" },
    detail: { type: "string" },
    apart: { type: "boolean", default: false },
    accept: { type: "boolean", default: false },
    rise: { type: "string" },
  },
});

const chosen = (Object.keys(SETS) as Chosen[]).find((set) => set === values.set);
const laidFrom = LAID_FROM.find((layout) => layout === (values.layout ?? "process"));
const systems = Number(values.systems);
const jobs = Number(values.jobs);
const detail = values.detail === undefined ? null : Number(values.detail);
if (
  chosen === undefined ||
  laidFrom === undefined ||
  !(Number.isInteger(systems) && systems >= 1) ||
  !(Number.isInteger(jobs) && jobs >= 1 && jobs <= PARTS) ||
  (values.both && (values.layout !== undefined || values.print || values.part !== undefined)) ||
  (values.share === undefined) !== (values.into === undefined) ||
  positionals.length !== (values.apart ? 2 : 0) ||
  (detail !== null &&
    (!DETAILS.includes(detail) ||
      laidFrom !== "process" ||
      values.both ||
      values.print ||
      values.check ||
      values.accept ||
      values.rise !== undefined)) ||
  ((values.share !== undefined || values.from !== undefined) &&
    (values.both || values.print || values.check || values.part !== undefined)) ||
  (values.share !== undefined && values.from !== undefined) ||
  (values.rise !== undefined && values.rise.trim() === "") ||
  ((values.accept || values.rise !== undefined) &&
    (values.both ||
      values.print ||
      values.check ||
      values.part !== undefined ||
      values.share !== undefined ||
      values.from !== undefined))
) {
  throw new Error(
    `Use --set ${Object.keys(SETS).join("|")} --layout ${LAID_FROM.join("|")} --systems 1.. ` +
      `--jobs 1..${PARTS} [--print] [--check], each optional, or --both in place of --layout; ` +
      "--share k/n --into <file> counts a share into a file, --from <folder> makes the sheet of the shares there; " +
      `--detail ${DETAILS.join("|")} makes the list of lives alone, laid at that detail, and no sheet; ` +
      "--apart <list> <list> tells which bodies live, or have an open sea, in one list alone; " +
      "--accept lowers the counts held to those of the present sheet, --rise <cause> also raises them, naming why.",
  );
}
const set: Chosen = chosen;
const layouts: LaidFrom[] = values.both ? LAID_FROM : [laidFrom];

function sheetOf(layout: LaidFrom): URL {
  return new URL(`../../../${SHEETS[layout]}`, import.meta.url);
}

function headNow(layout: LaidFrom): string {
  const head = headOf(sourceNow(), set, systems, layout);
  return detail === null ? head : `${head} The lives alone, at detail ${detail}.`;
}

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function hire(part: number, parts: number, layout: LaidFrom): Promise<Part> {
  const told = [
    "--set",
    set,
    "--layout",
    layout,
    "--systems",
    String(systems),
    "--part",
    String(part),
    "--parts",
    String(parts),
    ...(detail === null ? [] : ["--detail", String(detail)]),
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
        resolve(JSON.parse(String(Buffer.concat(chunks))) as Part);
      } else {
        reject(new Error(`The worker on part ${part} stopped with code ${code}.`));
      }
    });
  });
}

async function counted(layout: LaidFrom, { at, of }: Share): Promise<Laid> {
  const waiting = Array.from({ length: PARTS }, (_, part) => at + of * part);
  const parts: Part[] = [];
  const work = async () => {
    for (let part = waiting.shift(); part !== undefined; part = waiting.shift()) {
      parts.push(await hire(part, of * PARTS, layout));
    }
  };
  await Promise.all(Array.from({ length: jobs }, work));
  const { tally, flaws, broken, known, found, detailed } = countedAll(parts);
  for (const claim of known) {
    print(`known: ${claim}`);
  }
  unflawed(tally, flaws, broken);
  return { tally, found, lives: parts.flatMap(({ lives }) => lives), detailed };
}

function guarded(layout: LaidFrom): boolean {
  return set === "first" && layout === "process" && systems >= DETAIL_SYSTEMS;
}

function rowsHeld(): string[] {
  return systems === CLAIMED ? HELD_WHOLE : HELD_ROWS;
}

function judged(counts: Tally): void {
  const { rose, slack } = judgedOf(counts, heldNow(), rowsHeld());
  for (const line of [...rose, ...slack]) {
    print(line);
  }
  if (rose.length > 0) {
    print(
      "A count rose over the one held; pnpm compare <ref> --rise <cause> or pnpm census --rise <cause> takes it with its cause.",
    );
    process.exitCode = 1;
  }
}

function unflawed(tally: Tally, flaws: string[], broken: string[]): void {
  for (const flaw of flaws) {
    print(`flawed: ${flaw}`);
  }
  for (const claim of broken) {
    print(`broken: ${claim}`);
  }
  const flawed = flawedOf(tally);
  if (flaws.length > 0 || flawed > 0) {
    throw new Error(
      `${Math.max(flawed, flaws.length)} readings are flawed, each flaw named above by its seed; nothing is written.`,
    );
  }
  if (broken.length > 0) {
    throw new Error(
      `${broken.length} answers to the claims of census/claims broke them, each named above; nothing is written.`,
    );
  }
}

function check(head: string, layout: LaidFrom): void {
  const sheet = sheetOf(layout);
  const shown = SHEETS[layout];
  const page = existsSync(sheet) ? readFileSync(sheet, "utf8") : null;
  const made = page === null ? null : page.split("\n")[0];
  if (page !== null && made === head) {
    if (guarded(layout)) {
      judged(countsIn(page));
    }
    print(`${shown} is made from the present code.`);
    return;
  }
  print(made === null ? `${shown} is missing.` : `${shown} is not made from the present code.`);
  print(`  has:  ${made ?? "nothing"}`);
  print(`  want: ${head}`);
  process.exitCode = 1;
}

function accept(head: string, layout: LaidFrom): void {
  const sheet = sheetOf(layout);
  const made = existsSync(sheet) ? readFileSync(sheet, "utf8") : null;
  if (!guarded(layout) || made === null || made.split("\n")[0] !== head) {
    throw new Error(
      `${SHEETS[layout]} is not made from the present code for the first set of at least ${DETAIL_SYSTEMS} systems in the process layout; nothing is accepted.`,
    );
  }
  const accepted = acceptedOf(countsIn(made), heldNow(), values.rise ?? null, rowsHeld());
  const written = accepted.refused.length === 0;
  if (written) {
    heldWritten(accepted.held);
  }
  for (const line of acceptedLines(accepted, written)) {
    print(line);
  }
  process.exitCode = written ? 0 : 1;
}

function shareNamed(said: string): Share {
  const found = SHARE.exec(said);
  const [at, of] = found === null ? [0, 0] : [Number(found[1]), Number(found[2])];
  if (!(of >= 1 && at < of)) {
    throw new Error("Use --share k/n with 0 <= k < n.");
  }
  return { at, of };
}

function pathOf(said: string): string {
  return resolve(process.env.INIT_CWD ?? process.cwd(), said);
}

async function shareInto(
  head: string,
  layout: LaidFrom,
  share: Share,
  into: string,
): Promise<void> {
  const start = performance.now();
  const laid = await counted(layout, share);
  if (headNow(layout) !== head) {
    throw new Error("The code changed while its systems were counted; nothing is written.");
  }
  const shared: Shared = { head, ...share, ...laid };
  writeFileSync(into, `${JSON.stringify(shared)}\n`);
  print(
    `Share ${share.at} of ${share.of} of ${detail === null ? SHEETS[layout] : `the lives at detail ${detail}`} in ${into}: ${((performance.now() - start) / 1000).toFixed(0)} s`,
  );
}

function composedOf(head: string, folder: string): Laid {
  const shares = readdirSync(folder)
    .map((name) => JSON.parse(readFileSync(join(folder, name), "utf8")) as Shared)
    .sort((one, two) => one.at - two.at);
  const of = shares[0]?.of ?? 0;
  if (shares.some((share) => share.head !== head)) {
    throw new Error(`A share in ${folder} was counted by other code or for another sheet.`);
  }
  if (
    of === 0 ||
    shares.length !== of ||
    shares.some((share, index) => share.of !== of || share.at !== index)
  ) {
    throw new Error(`${folder} does not hold each share of 0 to n - 1 of one n once.`);
  }
  return {
    tally: summed(shares.map(({ tally }) => tally)),
    found: shares.flatMap(({ found }) => found),
    lives: shares.flatMap(({ lives }) => lives),
    detailed: shares.flatMap(({ detailed }) => detailed),
  };
}

function listedOf(lives: Life[]): Lives {
  const { code } = sourceNow();
  return livesListed({ set, systems, detail: detail ?? 1, code, commit: basisNow() }, lives);
}

function kept(listed: Lives): void {
  print(livesLine(listed, livesKept(listed, RECORDS)));
}

function comparable(detailed: Detailed[]): void {
  const code = codeHere();
  if (code === null) {
    return;
  }
  for (const detail of DETAILS) {
    const laid = new Map(
      detailed
        .filter((one) => one.detail === detail)
        .map(({ seed, reads, found }) => [seed, { reads, found }]),
    );
    const path = baseKept(sharedRecords(), { code, layout: "process", detail }, laid);
    print(`${laid.size} systems at detail ${detail} kept for pnpm compare in ${path}`);
  }
}

async function list(head: string): Promise<void> {
  const { lives } =
    values.from === undefined
      ? await counted("process", WHOLE)
      : composedOf(head, pathOf(values.from));
  if (headNow("process") !== head) {
    throw new Error("The code changed while its systems were laid; nothing is written.");
  }
  kept(listedOf(lives));
}

async function make(head: string, layout: LaidFrom): Promise<void> {
  const start = performance.now();
  const { tally, found, lives, detailed } =
    values.from === undefined
      ? await counted(layout, WHOLE)
      : composedOf(head, pathOf(values.from));
  const unheld =
    set === "first" && systems >= CLAIMED ? claimsUnheld(tally, layout) : { broken: [], slack: [] };
  for (const line of unheld.slack) {
    print(`slack: ${line}`);
  }
  unflawed(tally, [], unheld.broken);
  const page = pageOf(head, tally, layout, found);
  if (values.print) {
    process.stdout.write(page);
    return;
  }
  if (headNow(layout) !== head) {
    throw new Error("The code changed while its systems were counted; nothing is written.");
  }
  if (layout === "process") {
    const listed = listedOf(lives);
    if (listed.living !== tally.living || listed.seas !== tally.sea) {
      throw new Error(
        `The list holds ${listed.living} living bodies and ${listed.seas} open seas, the sheet ${tally.living} and ${tally.sea}; nothing is written.`,
      );
    }
    kept(listed);
  }
  mkdirSync(new URL("./", sheetOf(layout)), { recursive: true });
  writeFileSync(sheetOf(layout), page);
  print(`${SHEETS[layout]}: ${((performance.now() - start) / 1000).toFixed(0)} s`);
  if (guarded(layout)) {
    comparable(detailed);
    judged(countsIn(page));
  }
}

if (values.part !== undefined) {
  const layout = laidFrom;
  const part = Number(values.part);
  const parts = Number(values.parts);
  const placed = seedsOf(set, systems).flatMap((seed, at) =>
    at % parts === part ? [{ seed, at }] : [],
  );
  const lives: Life[] = [];
  const each = placed.flatMap(({ seed, at }) => {
    const told = detail === null ? "" : `detail: ${detail}, `;
    const label = `sketchSystem(${seed}, { star: null, ${told}layout: "${layout}" }) counted by pnpm census`;
    return bounded(label, () => {
      if (detail !== null) {
        lives.push(...livesOf(sketchSystem(seed, { star: null, layout, detail }).bodies, seed));
        return [];
      }
      const seen = ({ bodies }: Sketch) => {
        lives.push(...livesOf(layout === "process" ? bodies : [], seed));
      };
      return [countedOf(seed, at, layout, seen)];
    });
  });
  const told: Part = { ...countedAll(each), lives };
  process.stdout.write(JSON.stringify(told));
} else if (values.apart) {
  const [one, two] = positionals.map((said) => livesIn(pathOf(said)));
  for (const line of apartLines(one, two)) {
    print(line);
  }
} else {
  const heads = layouts.map(headNow);
  if (values.check) {
    for (const [at, layout] of layouts.entries()) {
      check(heads[at], layout);
    }
  } else if (values.accept || values.rise !== undefined) {
    accept(heads[0], laidFrom);
  } else if (values.share !== undefined && values.into !== undefined) {
    await shareInto(heads[0], laidFrom, shareNamed(values.share), pathOf(values.into));
  } else if (detail !== null) {
    await list(heads[0]);
  } else {
    await Promise.all(layouts.map((layout, at) => make(heads[at], layout)));
  }
}
