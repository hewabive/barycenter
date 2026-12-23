import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { type Counted, countedAll, countedOf } from "../census/counted.ts";
import { flawedOf } from "../census/flaws.ts";
import {
  acceptedLines,
  acceptedOf,
  countsIn,
  heldNow,
  heldWritten,
  judgedOf,
} from "../census/held.ts";
import { summed, type Tally } from "../census/rows.ts";
import { DETAIL_SYSTEMS } from "../census/settled.ts";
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
import { LAID_FROM, type LaidFrom } from "../src/index.ts";
import { givenLonger } from "./longer.ts";
import { bounded } from "./watch.ts";

interface Share {
  at: number;
  of: number;
}

interface Laid {
  tally: Tally;
  found: Found[];
}

interface Shared extends Share, Laid {
  head: string;
}

const PARTS = 4;
const SYSTEMS = 1500;
const WHOLE: Share = { at: 0, of: 1 };
const SHARE = /^(\d+)\/(\d+)$/;

const { values } = parseArgs({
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
    accept: { type: "boolean", default: false },
    rise: { type: "string" },
  },
});

const chosen = (Object.keys(SETS) as Chosen[]).find((set) => set === values.set);
const laidFrom = LAID_FROM.find((layout) => layout === (values.layout ?? "process"));
const systems = Number(values.systems);
const jobs = Number(values.jobs);
if (
  chosen === undefined ||
  laidFrom === undefined ||
  !(Number.isInteger(systems) && systems >= 1) ||
  !(Number.isInteger(jobs) && jobs >= 1 && jobs <= PARTS) ||
  (values.both && (values.layout !== undefined || values.print || values.part !== undefined)) ||
  (values.share === undefined) !== (values.into === undefined) ||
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
      "--accept lowers the counts held to those of the present sheet, --rise <cause> also raises them, naming why.",
  );
}
const set: Chosen = chosen;
const layouts: LaidFrom[] = values.both ? LAID_FROM : [laidFrom];

function sheetOf(layout: LaidFrom): URL {
  return new URL(`../../../${SHEETS[layout]}`, import.meta.url);
}

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function hire(part: number, parts: number, layout: LaidFrom): Promise<Counted> {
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
        resolve(JSON.parse(String(Buffer.concat(chunks))) as Counted);
      } else {
        reject(new Error(`The worker on part ${part} stopped with code ${code}.`));
      }
    });
  });
}

async function counted(layout: LaidFrom, { at, of }: Share): Promise<Laid> {
  const waiting = Array.from({ length: PARTS }, (_, part) => at + of * part);
  const parts: Counted[] = [];
  const work = async () => {
    for (let part = waiting.shift(); part !== undefined; part = waiting.shift()) {
      parts.push(await hire(part, of * PARTS, layout));
    }
  };
  await Promise.all(Array.from({ length: jobs }, work));
  const { tally, flaws, found } = countedAll(parts);
  unflawed(tally, flaws);
  return { tally, found };
}

function guarded(layout: LaidFrom): boolean {
  return set === "first" && layout === "process" && systems >= DETAIL_SYSTEMS;
}

function judged(counts: Tally): void {
  const { rose, slack } = judgedOf(counts, heldNow());
  for (const line of [...rose, ...slack]) {
    print(line);
  }
  if (rose.length > 0) {
    print(
      "A count of the step dependence rose over the one held; pnpm compare <ref> --rise <cause> or pnpm census --rise <cause> takes it with its cause.",
    );
    process.exitCode = 1;
  }
}

function unflawed(tally: Tally, flaws: string[]): void {
  for (const flaw of flaws) {
    print(`flawed: ${flaw}`);
  }
  const flawed = flawedOf(tally);
  if (flaws.length > 0 || flawed > 0) {
    throw new Error(
      `${flawed} readings of solid bodies are flawed, each flaw named above by its seed and body; nothing is written.`,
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
  const accepted = acceptedOf(countsIn(made), heldNow(), values.rise ?? null);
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
  if (headOf(sourceNow(), set, systems, layout) !== head) {
    throw new Error("The code changed while its systems were counted; nothing is written.");
  }
  const shared: Shared = { head, ...share, ...laid };
  writeFileSync(into, `${JSON.stringify(shared)}\n`);
  print(
    `Share ${share.at} of ${share.of} of ${SHEETS[layout]} in ${into}: ${((performance.now() - start) / 1000).toFixed(0)} s`,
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
  };
}

async function make(head: string, layout: LaidFrom): Promise<void> {
  const start = performance.now();
  const { tally, found } =
    values.from === undefined
      ? await counted(layout, WHOLE)
      : composedOf(head, pathOf(values.from));
  unflawed(tally, []);
  const page = pageOf(head, tally, layout, found);
  if (values.print) {
    process.stdout.write(page);
    return;
  }
  if (headOf(sourceNow(), set, systems, layout) !== head) {
    throw new Error("The code changed while its systems were counted; nothing is written.");
  }
  mkdirSync(new URL("./", sheetOf(layout)), { recursive: true });
  writeFileSync(sheetOf(layout), page);
  print(`${SHEETS[layout]}: ${((performance.now() - start) / 1000).toFixed(0)} s`);
  if (guarded(layout)) {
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
  const each = placed.map(({ seed, at }) => {
    const label = `sketchSystem(${seed}, { star: null, layout: "${layout}" }) counted by pnpm census`;
    return bounded(label, () => {
      givenLonger(label);
      return countedOf(seed, at, layout);
    });
  });
  process.stdout.write(JSON.stringify(countedAll(each)));
} else {
  const heads = layouts.map((layout) => headOf(sourceNow(), set, systems, layout));
  if (values.check) {
    for (const [at, layout] of layouts.entries()) {
      check(heads[at], layout);
    }
  } else if (values.accept || values.rise !== undefined) {
    accept(heads[0], laidFrom);
  } else if (values.share !== undefined && values.into !== undefined) {
    await shareInto(heads[0], laidFrom, shareNamed(values.share), pathOf(values.into));
  } else {
    await Promise.all(layouts.map((layout, at) => make(heads[at], layout)));
  }
}
