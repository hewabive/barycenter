import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { deserialize, serialize } from "node:v8";
import { isMainThread, parentPort, workerData } from "node:worker_threads";
import { growthOnce, madeOf } from "../forming/disks.ts";
import { ladderOf } from "../forming/ladder.ts";
import { layerOf } from "../forming/layer.ts";
import type { Grown } from "../forming/module.ts";
import {
  type Conserved,
  conservedOf,
  countedOf,
  DRAWS,
  drawnOf,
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
  type Tag,
  tagOf,
  unsureIn,
  whereOf,
  whereShown,
} from "../forming/rows.ts";
import {
  DISKS,
  type Disk,
  type Host,
  hostAgeOf,
  hostOf,
  ironsOf,
  SUN,
  stagedOf,
  unseen,
} from "../forming/seen.ts";
import { readOf } from "../forming/sizes.ts";
import {
  READINGS,
  readingNamed,
  STAR_DISKS,
  type StarJudged,
  starDrawnOf,
  starJudgedOf,
  starLinesOf,
} from "../forming/stars.ts";
import { SURE } from "../forming/sure.ts";
import {
  basisNow,
  carriedText,
  carryingOf,
  currentIn,
  digestOf,
  IS_CARRIED,
  NOT_CARRIED,
  type Part,
  refusedBy,
  SHARES,
  SMALL_SHARES,
  sharesIn,
  wholeText,
} from "./carried.ts";
import { formingReach, outsideHead, readingReach } from "./reach.ts";
import { bounded, watchedWorker } from "./watch.ts";

interface Laying {
  shown: string;
  stars: string;
  adapter: URL;
  diskOf: (seed: number, host: Host, growthOf: () => Grown, bare?: boolean) => Disk;
  forms: boolean;
  carries: boolean;
  reads: boolean;
  conserved: string[];
  command: string;
  made: string;
  round: string;
  cost: string;
}

type Size = "small" | "full";

interface Share {
  at: number;
  of: number;
  size: Size;
  bare?: true;
}

interface Shared extends Share {
  code: string;
  disks: Disk[][];
}

interface Standing {
  code: string;
  head: string;
  reached: string;
  key: string;
  size: Size;
}

interface Both {
  sun: Disk[];
  stars: Disk[][];
}

interface Making {
  layout: LayoutName;
  stars: boolean;
}

interface Drawing {
  from: number;
  to: number;
  disks: Disk[][];
  stars: boolean;
}

const CONSERVED = ["unsettled", "created", "cut", "numberless"];
const SHARE = /^(\d+)\/(\d+)$/;
const READING = { every: 4, block: 64 };
const ALL = "--full";
const OF_ALL = `\`${ALL}\` lays`;
const DIGESTED: Record<Size, number> = { small: SMALL_SHARES, full: SHARES };
const FLAWS = "## Flaws";
const FLAWS_NAMED = 30;

const isRead = (seed: number) => (seed + Math.floor(seed / READING.block)) % READING.every === 0;

function readDiskOf(seed: number, host: Host, growthOf: () => Grown, bare = false): Disk {
  const { disk, settled } = madeOf(seed, host, growthOf());
  return isRead(seed) && !bare ? { ...disk, read: readOf(settled, seed, host) } : disk;
}

const LAYOUTS: Record<LayoutName, Laying> = {
  module: {
    shown: "docs/generated/forming.md",
    stars: "docs/generated/forming-stars.md",
    adapter: new URL("../forming/disks.ts", import.meta.url),
    diskOf: readDiskOf,
    forms: true,
    carries: true,
    reads: true,
    conserved: CONSERVED,
    command: "pnpm forming",
    made: "formed in their gas and carried by the encounters after it to 5 billion years",
    round:
      "formed in their gas and carried by the encounters after it to the age at which the star has spent as much of its main sequence as a Sun of 5 billion years, at most 5 billion years, a star read past its main sequence to the middle of that stage on the track of its cloud's metals",
    cost: "Encounters cost",
  },
  ladder: {
    shown: "docs/generated/forming-ladder.md",
    stars: "docs/generated/forming-stars-ladder.md",
    adapter: new URL("../forming/ladder.ts", import.meta.url),
    diskOf: ladderOf,
    forms: false,
    carries: false,
    reads: false,
    conserved: CONSERVED,
    command: "pnpm forming --layout ladder",
    made: "each laid by the ladder of `ladderOf` round a Sun of 5 billion years and its leans, as laid, with no tide or later life",
    round:
      "each laid by the ladder of `ladderOf` round its star at the age at which it has spent as much of its main sequence as a Sun of 5 billion years, at most 5 billion years, a star read past its main sequence to the middle of that stage on the track of its cloud's metals, and its leans, as laid, with no tide or later life",
    cost: "Laying costs",
  },
  layer: {
    shown: "docs/generated/forming-layer.md",
    stars: "docs/generated/forming-stars-layer.md",
    adapter: new URL("../forming/layer.ts", import.meta.url),
    diskOf: layerOf,
    forms: false,
    carries: false,
    reads: false,
    conserved: [...CONSERVED, "unrecorded"],
    command: "pnpm forming --layout layer",
    made: "each with the inner planets `innerAmongOf` draws inside 300 days beside the giants `giantsOf` draws beyond them and the bodies under 30 Earths the ladder of `ladderOf` lays there, each inner planet made a body by `lotOf` as a laid body is, born on its own orbit, with the envelope of He and Ford 2026 kept or lost by their loss and the radius HM-C gives it, and each giant made a body by `lotOf` with the generator's own gas, round a Sun of 5 billion years with their leans, the ladder's as laid and the giants' in the plane, with no tide or later life; the inner planets under 10 days and the giants are weighed by their cloud's iron; the planets free or beyond 10 AU follow Sumi and others 2023 in each power of ten of mass, free planets drawn by their law where the layer's bodies beyond 10 AU are fewer, which are so inputs here",
    round:
      "each with the inner planets `innerAmongOf` draws inside 300 days beside the giants `giantsOf` draws beyond them and the bodies under 30 Earths the ladder of `ladderOf` lays there, each inner planet made a body by `lotOf` as a laid body is, born on its own orbit, with the envelope of He and Ford 2026 kept or lost by their loss and the radius HM-C gives it, and each giant made a body by `lotOf` with the generator's own gas, round its star at the age at which it has spent as much of its main sequence as a Sun of 5 billion years, at most 5 billion years, a star read past its main sequence to the middle of that stage on the track of its cloud's metals, with their leans, the ladder's as laid and the giants' in the plane, with no tide or later life. The inner planets take the fit to stars of F2 to late K, their share of hosts by the colour of the star, their number of clusters raised round M dwarfs by a law fitted to the rows of Dressing and Charbonneau 2015 and Hardegree-Ullman and others 2019, which are so inputs here, and those under 10 days weighed by their cloud's iron; round A stars the share of hosts is the FGK line carried. The giants lie by the law of Fulton and others 2021 in AU round every star, as the empirical layout lays them, as many as keep the share Johnson and others 2010 count following their fit in the star's mass and iron, falling past 1.68 Suns as Wolthoff and others 2022, contested, which are so inputs here. The planets free or beyond 10 AU follow Sumi and others 2023 round every star alike, free planets drawn by their law where the layer's bodies beyond 10 AU are fewer",
    cost: "Laying costs",
  },
};
const ROOT = new URL("../../../", import.meta.url);
const NOISE = 2;
const GROWN: LayoutName = "module";
const LONE_SUN = READINGS.findIndex(({ suns, stage }) => suns === 1 && stage === undefined);

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function sheetOf(layout: LayoutName, stars = false): URL {
  return new URL(stars ? LAYOUTS[layout].stars : LAYOUTS[layout].shown, ROOT);
}

const HOSTS = READINGS.map(({ suns, stage }) =>
  stage === undefined ? hostOf(suns, STAR_DISKS) : stagedOf(suns, stage, STAR_DISKS),
);

const sizedBy = (layout: LayoutName, full: boolean): Size =>
  LAYOUTS[layout].reads && !full ? "small" : "full";

const sizeIn = (sheet: string): Size =>
  (sheet.split("\n")[0] ?? "").includes(OF_ALL) ? "small" : "full";

function seedsOf(size: Size, stars: boolean): number[] {
  const seeds = Array.from({ length: stars ? STAR_DISKS : DISKS }, (_, seed) => seed);
  return size === "full" ? seeds : seeds.filter(isRead);
}

function seedsIn({ at, of, size }: Share, stars: boolean): number[] {
  return seedsOf(size, stars).filter((_, index) => index % of === at);
}

function commandOf(layout: LayoutName, stars: boolean, size: Size): string {
  const all = LAYOUTS[layout].reads && size === "full";
  return `${LAYOUTS[layout].command}${stars ? " --stars" : ""}${all ? ` ${ALL}` : ""}`;
}

function standingNow(layout: LayoutName, stars: boolean, size: Size): Standing {
  const reach = formingReach(LAYOUTS[layout].adapter, stars);
  const reached = `the ${reach.declarations} declarations of ${reach.files} files it reaches, ${reach.head}`;
  const count = seedsOf(size, stars).length;
  const among =
    size === "full"
      ? ""
      : `, every fourth of the ${stars ? STAR_DISKS : DISKS} ${OF_ALL}, the bounds of all held`;
  const what = stars
    ? `${count} disks round each of ${READINGS.length} readings of stars, ${READINGS.map(readingNamed).join(", ")} Suns, with their clouds' metals${among}, ${LAYOUTS[layout].round}.`
    : `${count} Sun disks with their clouds' metals${among}, ${LAYOUTS[layout].made}.`;
  return {
    code: LAYOUTS[layout].reads ? `${reach.head} ${readingReach().head}` : reach.head,
    head: `Made by \`${commandOf(layout, stars, size)}\` from \`packages/nature/bin/forming.ts\` and ${reached}: ${what}`,
    reached,
    key: outsideHead(reach),
    size,
  };
}

function readingNow(): string {
  const { declarations, files, head } = readingReach();
  return `the ${declarations} declarations of ${files} files that carry them there, ${head}`;
}

function readingLines(layout: LayoutName, size: Size): string[] {
  return LAYOUTS[layout].reads
    ? [
        `Rows that ask a planet's radius, or what Kepler sees, stand on every ${size === "full" ? "fourth disk alone" : "disk here"}: its planets inside 1.2 AU are carried to its age as those of a made system are, with their water, light and air, and read as they cross their star, by ${readingNow()}.`,
        "",
      ]
    : [];
}

function valuelessLines({ rows, valueless }: Pick<Judged, "rows" | "valueless">): string[] {
  const told = rows.flatMap(({ id }, index) =>
    valueless[index] > 0 ? [`\`${id}\` ${valueless[index]}`] : [],
  );
  return told.length > 0
    ? [
        "",
        `Draws that gave a row no value, left out of its σ and, for that row, of the spread of the scores, of ${DRAWS}: ${told.join(", ")}.`,
      ]
    : [];
}

function flawsIn(disks: Disk[][], stars: boolean, size: Size): string[] {
  const seeds = seedsOf(size, stars);
  const flaws = disks.flatMap((some, reading) =>
    some.flatMap(({ read }, index) =>
      (read?.flaws ?? []).map(
        ({ mass, orbit, error }) =>
          `the disk of seed ${seeds[index]}${stars ? ` round ${readingNamed(READINGS[reading])} Suns` : ""}, a planet of ${shown(mass)} Earths at ${shown(orbit)} AU: ${error}`,
      ),
    ),
  );
  const rest = flaws.length - FLAWS_NAMED;
  return rest > 0 ? [...flaws.slice(0, FLAWS_NAMED), `${rest} more`] : flaws;
}

function flawLines(layout: LayoutName, command: string, flaws: string[]): string[] {
  return LAYOUTS[layout].reads
    ? [
        FLAWS,
        "",
        `Planets whose climate ended in an error. The rows of radii, and of what Kepler sees, leave them out, and \`${command}\` and its \`--check\` fail while one stands here.`,
        "",
        ...(flaws.length === 0 ? ["None."] : flaws.map((flaw) => `- ${flaw}`)),
        "",
      ]
    : [];
}

function codeNow(layout: LayoutName, stars = false): string {
  return standingNow(layout, stars, "full").code;
}

function partOf(share: Share, layouts: LayoutName[]): Disk[][] {
  const laid = seedsIn(share, false).map((seed) =>
    layouts.map((layout) =>
      bounded(`the disk of seed ${seed} in ${LAYOUTS[layout].command}`, () =>
        LAYOUTS[layout].diskOf(seed, SUN, growthOnce(seed, SUN), share.bare),
      ),
    ),
  );
  return layouts.map((_, layout) => laid.map((disks) => disks[layout]));
}

function roundsOf(seed: number, layouts: LayoutName[], readings: number[], bare?: true): Disk[][] {
  const rounds: Disk[][] = layouts.map(() => []);
  for (const mass of new Set(readings.map((reading) => HOSTS[reading].mass))) {
    const alike = [...readings.entries()].filter(([, reading]) => HOSTS[reading].mass === mass);
    const growthOf = growthOnce(seed, HOSTS[alike[0][1]]);
    for (const [at, reading] of alike) {
      for (const [index, layout] of layouts.entries()) {
        rounds[index][at] = bounded(
          `the disk of seed ${seed} round ${readingNamed(READINGS[reading])} Suns in ${LAYOUTS[layout].command} --stars`,
          () => LAYOUTS[layout].diskOf(seed, HOSTS[reading], growthOf, bare),
        );
      }
    }
  }
  return rounds;
}

function starPartOf(share: Share, layouts: LayoutName[], readings: number[]): Disk[][][] {
  const laid = seedsIn(share, true).map((seed) => roundsOf(seed, layouts, readings, share.bare));
  return layouts.map((_, layout) =>
    readings.map((_, at) => laid.map((disks) => disks[layout][at])),
  );
}

function unlooked({ read, ...disk }: Disk): Disk {
  const alone = { ...disk, seen: unseen() };
  return read === undefined ? alone : { ...alone, read: { ...read, seen: unseen() } };
}

function bothPartOf(share: Share): Both {
  const [sun] = partOf(share, [GROWN]);
  const others = [...READINGS.keys()].filter((reading) => reading !== LONE_SUN);
  const [stars] = starPartOf(share, [GROWN], others);
  stars.splice(LONE_SUN, 0, sun.slice(0, seedsIn(share, true).length).map(unlooked));
  return { sun, stars };
}

function inTurn<T>(parts: T[][]): T[] {
  return Array.from(
    { length: parts.reduce((sum, part) => sum + part.length, 0) },
    (_, index) => parts[index % parts.length][Math.floor(index / parts.length)],
  );
}

const partIn = ({ at, of, ...share }: Share, part: number, parts: number): Share => ({
  ...share,
  at: at + of * part,
  of: of * parts,
});

async function spread<T>(given: unknown[], here: () => T): Promise<T[]> {
  const workers = given.map((data) => watchedWorker(new URL(import.meta.url), data));
  const together = Promise.all(
    workers.map(
      (worker) =>
        new Promise<T>((done, fail) => {
          worker.once("message", done);
          worker.once("error", fail);
        }),
    ),
  );
  together.catch(() => undefined);
  try {
    const mine = here();
    return [mine, ...(await together)];
  } catch (error) {
    await Promise.all(workers.map((worker) => worker.terminate()));
    throw error;
  }
}

function inParts<T>(
  layouts: LayoutName[],
  readings: number[],
  share: Share,
  jobs: number,
  here: (part: Share) => T,
): Promise<T[]> {
  return spread(
    Array.from({ length: jobs - 1 }, (_, index) => ({
      part: partIn(share, index + 1, jobs),
      layouts,
      readings,
    })),
    () => here(partIn(share, 0, jobs)),
  );
}

const ironsAll = (stars: boolean): number[] => ironsOf(stars ? STAR_DISKS : DISKS);

function drawsOf({ from, to, disks, stars }: Drawing): number[][] {
  return stars
    ? starDrawnOf(disks, from, to, ironsAll(true))
    : drawnOf(disks[0], from, to, ironsAll(false));
}

async function drawn(disks: Disk[][], stars: boolean, jobs: number): Promise<number[][]> {
  const edge = (part: number) => Math.floor((part * DRAWS) / jobs);
  const drawing = (part: number): Drawing => ({
    from: edge(part),
    to: edge(part + 1),
    disks,
    stars,
  });
  const parts = await spread(
    Array.from({ length: jobs - 1 }, (_, index) => ({ drawing: drawing(index + 1) })),
    () => drawsOf(drawing(0)),
  );
  return parts.flat();
}

async function madeBy(layouts: LayoutName[], share: Share, jobs: number): Promise<Disk[][]> {
  const parts = await inParts(layouts, [], share, jobs, (part) => partOf(part, layouts));
  return layouts.map((_, layout) => inTurn(parts.map((part) => part[layout])));
}

async function starsMadeBy(
  layouts: LayoutName[],
  share: Share,
  jobs: number,
  readings: number[] = [...READINGS.keys()],
): Promise<Disk[][][]> {
  const parts = await inParts(layouts, readings, share, jobs, (part) =>
    starPartOf(part, layouts, readings),
  );
  return layouts.map((_, layout) =>
    readings.map((_, at) => inTurn(parts.map((part) => part[layout][at]))),
  );
}

async function bothMade(share: Share, jobs: number): Promise<Both> {
  const parts = await spread(
    Array.from({ length: jobs - 1 }, (_, index) => ({ both: partIn(share, index + 1, jobs) })),
    () => bothPartOf(partIn(share, 0, jobs)),
  );
  return {
    sun: inTurn(parts.map(({ sun }) => sun)),
    stars: READINGS.map((_, reading) => inTurn(parts.map(({ stars }) => stars[reading]))),
  };
}

async function made(layout: LayoutName, share: Share, jobs: number): Promise<Disk[]> {
  return (await madeBy([layout], share, jobs))[0];
}

async function starsMade(
  layout: LayoutName,
  share: Share,
  jobs: number,
  readings?: number[],
): Promise<Disk[][]> {
  return (await starsMadeBy([layout], share, jobs, readings))[0];
}

const meanOf = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;

function agesOf(seeds: number[]): number[] {
  return HOSTS.map((host) => meanOf(seeds.map((seed) => hostAgeOf(seed, host))));
}

function starSaid(disks: Disk[][], seeds: number[]): string[] {
  return [
    ...starLinesOf(disks, agesOf(seeds)),
    ...linesOf(disks.flat(), false).filter(
      (line) => line.startsWith("Inner systems") || line.startsWith("Systems left"),
    ),
  ];
}

function unread({ read: _, ...disk }: Disk): Disk {
  return { ...disk, cost: 0 };
}

function wordless(judged: Judged | StarJudged): unknown {
  return { ...judged, rows: judged.rows.map(({ says: _, issues: __, ...row }) => row) };
}

function shareDigestOf(
  given: Disk[],
  reading: number | null,
  share: Share,
  layout: LayoutName,
): string {
  const disks = given.map(unread);
  const alone = READINGS.map((_, index) => (index === reading ? disks : []));
  const stars = reading !== null;
  const read = stars ? alone : [disks];
  const draws = drawsOf({ from: 0, to: 1, disks: read, stars });
  const seeds = seedsIn(share, stars);
  return digestOf([
    disks,
    wordless(
      stars
        ? starJudgedOf(read, layout, draws, ironsAll(true))
        : judgedOf(disks, layout, draws, ironsAll(false)),
    ),
    stars ? starSaid(read, seeds) : linesOf(disks, LAYOUTS[layout].forms),
    conservedOf(disks).map(({ id, count }) => ({ id, count })),
  ]);
}

function digestsOf(disks: Disk[][], layout: LayoutName, stars: boolean, size: Size): string[][] {
  const of = DIGESTED[size];
  return Array.from({ length: of }, (_, at) =>
    disks.map((some, reading) =>
      shareDigestOf(
        some.filter((_, index) => index % of === at),
        stars ? reading : null,
        { at, of, size },
        layout,
      ),
    ),
  );
}

function keptPage(
  page: string,
  disks: Disk[][],
  layout: LayoutName,
  stars: boolean,
  { key, size }: Standing,
): string {
  return LAYOUTS[layout].carries
    ? wholeText(page, basisNow(), { key, digests: digestsOf(disks, layout, stars, size) })
    : page;
}

const shown = (value: number) => String(Number(value.toPrecision(3)));

function errorShown({ error }: Row): string {
  return error === null
    ? ""
    : `×${shown(Math.exp(-error.down))} to ×${shown(Math.exp(error.up))}, ${error.from}`;
}

const sigmaShown = ({ few }: Row, sigma: number) =>
  few !== undefined ? `under ${shown(few)}` : Number.isFinite(sigma) ? shown(sigma) : "—";

const unsureShown = (unsure: string | null) => (unsure === null ? "" : `, unsure ${unsure}`);

const toldBy = (tags: Tag[]) => tags.filter((tag) => tag === "told").length;

function pageOf(
  { head, size }: Standing,
  layout: LayoutName,
  judged: Judged,
  conserved: Conserved[],
  flaws: string[],
  lines: string[],
): string {
  const { rows, tags, sigmas, score, spread } = judged;
  const wheres = rows.map((row, index) => whereShown(row, sigmas[index], tags[index]));
  const unsures = rows.map((row, index) =>
    wheres[index] === "—" ? null : unsureIn(row, sigmas[index]),
  );
  const counted = rows.map((row, index) => countedOf(row, tags[index]));
  const unsure = unsures.filter((one, index) => counted[index] && one !== null).length;
  const among = (where: string) =>
    wheres.filter((one, index) => counted[index] && one === where).length;
  const scored = counted.filter((one) => one).length;
  const inputs = tags.filter((tag) => tag === "input").length;
  return [
    head,
    "",
    "## Score",
    "",
    `Each row is held to the published data: their value within a factor of two, or their published span. Where theirs count planets a star over all of Kepler's primaries, close pairs among them, and ours stand round lone Suns, theirs runs from what they print to what lone stars would have by Moe and Kratter 2021, and ours is held within a factor of two of either end. A row is out when it lies beyond its bound by more than twice its σ, the σ of ours by a bootstrap of ${DRAWS} draws of the disks combined in ln with their error where they give one, and near when it lies beyond by less. A row that counts none has for its σ the most that none leaves likely at 95 percent, three over the disks it counted, and is out where that lies below its bound and near where it does not. Beside a verdict stands unsure, with how likely it is, where other disks laid by the same law would give it again less than ${100 * SURE} percent of the time: ours drawn about its value by its σ, that σ growing as the root of a count does, the bound and their error held. An out row names its open issue, or — if there is none. Bins of Fulton and others 2021 are merged, the same in every run, where they hold fewer than 20 of our giants or their own error reaches past the factor of two. Each row is tagged for this layout: input where the layout drew from its data, so its pass proves nothing and it is not counted; held where nothing the layout draws from used its data; beside where the layout was made with it in sight; told where theirs is only reckoned, so ours stands beside it, held to nothing and not counted. A row the layout gives no value is shown with —, not counted. \`${LAYOUTS[layout].command} --compare <sha>\` sets this score beside the sheet of a commit.`,
    "",
    "| Score | Value | σ | What is counted |",
    "| --- | ---: | ---: | --- |",
    `| \`within\` | ${score.within} | ${shown(spread.within)} | counted rows of ${scored} within their bounds |`,
    `| \`miss\` | ${shown(score.miss)} | ${shown(spread.miss)} | mean over the ${scored} counted rows of the absolute ln of ours over theirs, over the nearer end where theirs runs between two, a factor of ${shown(Math.exp(score.miss))} |`,
    `| \`near\` | ${among("near")} |  | counted rows beyond their bounds by less than twice their σ |`,
    `| \`out\` | ${among("out")} |  | counted rows beyond their bounds by more than twice their σ |`,
    `| \`unsure\` | ${unsure} |  | counted rows whose verdict other disks would give again less than ${100 * SURE} percent of the time |`,
    `| \`input\` | ${inputs} |  | rows this layout drew from, shown and not counted |`,
    `| \`told\` | ${toldBy(tags)} |  | rows theirs only reckon, shown and not counted |`,
    "",
    "## Rows",
    "",
    ...readingLines(layout, size),
    "| Row | Ours | σ | Theirs | Their error | Bound | Where | Tag | Issue | What is counted |",
    "| --- | ---: | ---: | ---: | --- | --- | --- | --- | --- | --- |",
    ...rows.map((row, index) => {
      const issue = issueOf(row, layout);
      const named = wheres[index] !== "out" ? "" : issue === undefined ? "—" : `#${issue}`;
      const value = (number: number) => (Number.isFinite(number) ? shown(number) : "—");
      return `| \`${row.id}\` | ${value(row.ours)} | ${sigmaShown(row, sigmas[index])} | ${row.shown} | ${errorShown(row)} | ${shown(row.bound[0])} to ${shown(row.bound[1])} | ${wheres[index]}${unsureShown(unsures[index])} | ${tags[index]} | ${named} | ${row.says} |`;
    }),
    ...valuelessLines(judged),
    "",
    "## Conservation",
    "",
    "`pnpm forming` and its `--check` fail when one is above 0.",
    "",
    "| Row | Disks | What is counted |",
    "| --- | ---: | --- |",
    ...conserved.map(({ id, count, says }) => `| \`${id}\` | ${count} | ${says} |`),
    "",
    ...flawLines(layout, commandOf(layout, false, size), flaws),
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

function brokenOf(
  conserved: { id: string; count: number }[],
  shown: string,
  layout: LayoutName,
): string[] {
  return LAYOUTS[layout].conserved.flatMap((id) => {
    const row = conserved.find((one) => one.id === id);
    if (row === undefined) {
      return [`${id}: missing from ${shown}`];
    }
    return row.count === 0 ? [] : [`${id}: ${row.count} disks, where 0 are allowed`];
  });
}

function check(asked: Size, layout: LayoutName, stars: boolean): void {
  const shown = stars ? LAYOUTS[layout].stars : LAYOUTS[layout].shown;
  const path = sheetOf(layout, stars);
  const sheet = existsSync(path) ? readFileSync(path, "utf8") : null;
  const lines = sheet?.split("\n") ?? [];
  const has = sheet === null ? asked : sizeIn(sheet);
  const size = asked === "full" ? asked : has;
  const { head, reached, key } = standingNow(layout, stars, size);
  const current = sheet !== null && has === size && currentIn(sheet, head, reached);
  if (current) {
    print(`${shown} is made from the present code.`);
    if (LAYOUTS[layout].reads && !lines.some((line) => line.includes(readingNow()))) {
      print(
        "  Its radii are read by an older climate than the present: made whole, it reads them anew.",
      );
    }
  } else {
    print(sheet === null ? `${shown} is missing.` : `${shown} is not made from the present code.`);
    print(`  has:  ${lines[0] ?? "nothing"}`);
    print(`  want: ${head}`);
    if (sheet !== null && has === size && LAYOUTS[layout].carries) {
      print(`  ${carryingOf(sheet, key).why}`);
    }
  }
  const conserved = cellsOf(sectionOf(lines, "## Conservation")).map(({ id, cells }) => ({
    id,
    count: Number(cells[0]),
  }));
  const flaws = sectionOf(lines, FLAWS)
    .filter((line) => line.startsWith("- "))
    .map((line) => line.slice(2));
  const broken = [...brokenOf(conserved, shown, layout), ...flaws];
  for (const line of broken) {
    print(`  ${line}`);
  }
  if (!current || broken.length > 0) {
    process.exitCode = 1;
  }
}

interface Side {
  reached: boolean;
  disks: number;
  rows: Row[];
  spread: Score | null;
}

function sideOf(text: string, { head, reached }: Standing): Side {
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
    reached: currentIn(text, head, reached),
    disks,
    rows: rebuiltOf(values, ironsAll(false)),
    spread: within !== undefined && miss !== undefined ? { within, miss } : null,
  };
}

function compare(sha: string, layout: LayoutName, against: LayoutName): void {
  const { shown: own, command } = LAYOUTS[layout];
  const path = LAYOUTS[against].shown;
  const sheet = existsSync(sheetOf(layout)) ? readFileSync(sheetOf(layout), "utf8") : "";
  const standing = standingNow(layout, false, sizeIn(sheet));
  const now = sideOf(sheet, standing);
  if (!now.reached) {
    print(`${own} is not made from the present code: run ${command} first.`);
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
  const then = sideOf(stdout, standing);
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

async function write(
  standing: Standing,
  layout: LayoutName,
  disks: Disk[],
  start: number,
  jobs: number,
): Promise<void> {
  const draws = await drawn([disks], false, jobs);
  const judged = judgedOf(disks, layout, draws, ironsAll(false));
  const conserved = conservedOf(disks);
  const flaws = flawsIn([disks], false, standing.size);
  const lines = linesOf(disks, LAYOUTS[layout].forms);
  const page = pageOf(standing, layout, judged, conserved, flaws, lines);
  const sheet = keptPage(page, [disks], layout, false, standing);
  if (codeNow(layout) !== standing.code) {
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
  const broken = [...brokenOf(conserved, LAYOUTS[layout].shown, layout), ...flaws];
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

function starPageOf(
  { head, size }: Standing,
  layout: LayoutName,
  judged: StarJudged,
  conserved: Conserved[],
  flaws: string[],
  lines: string[],
): string {
  const { rows, tags, sigmas, score, spread } = judged;
  const wheres = rows.map((row, index) => whereShown(row, sigmas[index], tags[index]));
  const unsures = rows.map((row, index) =>
    wheres[index] === "—" ? null : unsureIn(row, sigmas[index]),
  );
  const counted = rows.map((row, index) => countedOf(row, tags[index]));
  const unsure = unsures.filter((one, index) => counted[index] && one !== null).length;
  const among = (where: string) =>
    wheres.filter((one, index) => counted[index] && one === where).length;
  const scored = counted.filter((one) => one).length;
  const inputs = tags.filter((tag) => tag === "input").length;
  const value = (number: number) => (Number.isFinite(number) ? shown(number) : "—");
  return [
    head,
    "",
    "## Score",
    "",
    `Each row is held to published data by the mass of the star, as the rows of the sheet of Sun disks are: their value within a factor of two, or their published span; out when beyond its bound by more than twice its σ, the σ of ours by a bootstrap of ${DRAWS} draws of the disks of each star combined in ln with their error where they give one, and near when beyond by less. A row that counts none has for its σ the most that none leaves likely at 95 percent, three over the disks it counted, and is out where that lies below its bound and near where it does not. Beside a verdict stands unsure, with how likely it is, where other disks laid by the same law would give it again less than ${100 * SURE} percent of the time: ours drawn about its value by its σ, that σ growing as the root of a count does, the bound and their error held. A row counts the bodies round the readings of stars it names, a star on its main sequence or as a subgiant, a red giant or a giant burning helium, the mean of them where it names several, standing for a bin of the stars of its work by their masses and stages, and counts the companions its work counts. Masses are true masses, where radial velocities give the least, and a planet is seen by its own radius, with no eye of a survey. Each row is tagged for this layout as on the sheet of Sun disks: input where the layout drew from its data, not counted; held where nothing it draws from used its data; beside where it was made with them in sight. An out row names its open issue, or — if there is none.`,
    "",
    "| Score | Value | σ | What is counted |",
    "| --- | ---: | ---: | --- |",
    `| \`within\` | ${score.within} | ${shown(spread.within)} | counted rows of ${scored} within their bounds |`,
    `| \`miss\` | ${shown(score.miss)} | ${shown(spread.miss)} | mean over the ${scored} counted rows of the absolute ln of ours over theirs, over the nearer end where theirs runs between two, a factor of ${shown(Math.exp(score.miss))} |`,
    `| \`near\` | ${among("near")} |  | counted rows beyond their bounds by less than twice their σ |`,
    `| \`out\` | ${among("out")} |  | counted rows beyond their bounds by more than twice their σ |`,
    `| \`unsure\` | ${unsure} |  | counted rows whose verdict other disks would give again less than ${100 * SURE} percent of the time |`,
    `| \`input\` | ${inputs} |  | rows this layout drew from, shown and not counted |`,
    "",
    "## Rows",
    "",
    ...readingLines(layout, size),
    "| Row | Stars | Ours | σ | Theirs | Their error | Bound | Where | Tag | Issue | What is counted |",
    "| --- | --- | ---: | ---: | ---: | --- | --- | --- | --- | --- | --- |",
    ...rows.map((row, index) => {
      const issue = issueOf(row, layout);
      const named = wheres[index] !== "out" ? "" : issue === undefined ? "—" : `#${issue}`;
      return `| \`${row.id}\` | ${row.covers.map(readingNamed).join(", ")} | ${value(row.ours)} | ${sigmaShown(row, sigmas[index])} | ${row.shown} | ${errorShown(row)} | ${shown(row.bound[0])} to ${shown(row.bound[1])} | ${wheres[index]}${unsureShown(unsures[index])} | ${tags[index]} | ${named} | ${row.says} |`;
    }),
    ...valuelessLines(judged),
    "",
    "## Conservation",
    "",
    `\`${LAYOUTS[layout].command} --stars\` and its \`--check\` fail when one is above 0.`,
    "",
    "| Row | Disks | What is counted |",
    "| --- | ---: | --- |",
    ...conserved.map(({ id, count, says }) => `| \`${id}\` | ${count} | ${says} |`),
    "",
    ...flawLines(layout, commandOf(layout, true, size), flaws),
    "## Stars",
    "",
    ...lines.map((line) => `- ${line}`),
    "",
  ].join("\n");
}

async function writeStars(
  standing: Standing,
  layout: LayoutName,
  disks: Disk[][],
  start: number,
  jobs: number,
): Promise<void> {
  const judged = starJudgedOf(disks, layout, await drawn(disks, true, jobs), ironsAll(true));
  const all = disks.flat();
  const conserved = conservedOf(all);
  const lines = starSaid(disks, seedsOf(standing.size, true));
  const flaws = flawsIn(disks, true, standing.size);
  const page = starPageOf(standing, layout, judged, conserved, flaws, lines);
  const sheet = keptPage(page, disks, layout, true, standing);
  if (codeNow(layout, true) !== standing.code) {
    throw new Error("The code changed while its disks were made; nothing is written.");
  }
  writeFileSync(sheetOf(layout, true), sheet);
  const scored = judged.rows.filter((row, index) => countedOf(row, judged.tags[index])).length;
  print(
    `Within ${judged.score.within} of ${scored} (σ ${shown(judged.spread.within)}), miss ${shown(judged.score.miss)} (σ ${shown(judged.spread.miss)}).`,
  );
  for (const [index, row] of judged.rows.entries()) {
    const where = whereOf(row, judged.sigmas[index]);
    print(
      `  ${row.id} [${judged.tags[index]}] ${shown(row.ours)} σ ${shown(judged.sigmas[index])} (${shown(judged.sigmas[index] / Math.max(Math.abs(row.ours), 1e-12))}), bound ${shown(row.bound[0])} to ${shown(row.bound[1])}: ${where}`,
    );
  }
  const broken = [...brokenOf(conserved, LAYOUTS[layout].stars, layout), ...flaws];
  for (const line of broken) {
    print(`  ${line}`);
  }
  if (broken.length > 0) {
    process.exitCode = 1;
  }
  const costs = all.map(({ cost }) => cost);
  print(
    `${LAYOUTS[layout].cost} ${(costs.reduce((sum, cost) => sum + cost, 0) / costs.length).toFixed(1)} ms a disk on the mean.`,
  );
  print(`${LAYOUTS[layout].stars}: ${((performance.now() - start) / 1000).toFixed(0)} s`);
}

async function carryInto(
  { code, key, reached }: Standing,
  layout: LayoutName,
  stars: boolean,
  { at, of }: Omit<Share, "size">,
  jobs: number,
  into: string,
): Promise<void> {
  const start = performance.now();
  const shown = stars ? LAYOUTS[layout].stars : LAYOUTS[layout].shown;
  const sheet = readFileSync(sheetOf(layout, stars), "utf8");
  const { share, why } = carryingOf(sheet, key);
  const digests = sharesIn(sheet)?.digests ?? [];
  const kept = share === null ? undefined : digests[share];
  if (share === null || kept === undefined) {
    throw new Error(`${shown}${NOT_CARRIED}${why}.`);
  }
  if (!stars && of > 1) {
    throw new Error("Only a sheet of stars is carried in parts.");
  }
  const mine = kept.map((_, reading) => reading).filter((reading) => reading % of === at);
  const given: Share = { at: share, of: digests.length, size: sizeIn(sheet), bare: true };
  let [count, differs]: [number, string | null] = [0, null];
  for (const reading of mine) {
    const disks = stars
      ? (await starsMade(layout, given, jobs, [reading]))[0]
      : await made(layout, given, jobs);
    count += disks.length;
    if (shareDigestOf(disks, stars ? reading : null, given, layout) !== kept[reading]) {
      differs = stars ? `round ${readingNamed(READINGS[reading])} Suns` : "round the Sun";
      break;
    }
  }
  if (codeNow(layout, stars) !== code) {
    throw new Error("The code changed while its disks were made; nothing is written.");
  }
  const part: Part = { shown, reached, share, at, of, count, differs };
  writeFileSync(into, `${JSON.stringify(part)}\n`);
  print(
    `Share ${share} of ${digests.length} of ${shown}, part ${at} of ${of}, ${count} disks in ${((performance.now() - start) / 1000).toFixed(0)} s: ${differs === null ? "the same to the last digit" : `other disks ${differs}`}.`,
  );
}

function carriedFrom(
  { key, reached }: Standing,
  layout: LayoutName,
  stars: boolean,
  folder: string,
): void {
  const shown = stars ? LAYOUTS[layout].stars : LAYOUTS[layout].shown;
  const path = sheetOf(layout, stars);
  const sheet = readFileSync(path, "utf8");
  const { share, why } = carryingOf(sheet, key);
  const parts = readdirSync(folder)
    .filter((name) => name.endsWith(".json"))
    .map((name) => JSON.parse(readFileSync(join(folder, name), "utf8")) as Part)
    .filter((part) => part.shown === shown);
  const refused = share === null ? why : refusedBy(parts, share, reached);
  if (refused !== null) {
    print(`${shown}${NOT_CARRIED}${refused}.`);
    return;
  }
  writeFileSync(path, carriedText(sheet, reached));
  const count = parts.reduce((sum, part) => sum + part.count, 0);
  const of = sharesIn(sheet)?.digests.length;
  print(
    `${shown}${IS_CARRIED}its share ${share} of ${of}, ${count} disks, is the same to the last digit.`,
  );
}

function shareNamed(said: string): Omit<Share, "size"> {
  const found = SHARE.exec(said);
  const [at, of] = found === null ? [0, 0] : [Number(found[1]), Number(found[2])];
  if (!(of >= 1 && at < of)) {
    throw new Error("Use k/n with 0 <= k < n.");
  }
  return { at, of };
}

function pathOf(said: string): string {
  return resolve(process.env.INIT_CWD ?? process.cwd(), said);
}

async function laidOf(making: Making[], share: Share, jobs: number): Promise<Disk[][][]> {
  const [layouts, [{ stars }]] = [making.map(({ layout }) => layout), making];
  if (making.some((one) => one.stars !== stars)) {
    const both = await bothMade(share, jobs);
    return [[both.sun], both.stars];
  }
  return stars
    ? starsMadeBy(layouts, share, jobs)
    : (await madeBy(layouts, share, jobs)).map((disks) => [disks]);
}

async function shareInto(
  making: Making[],
  share: Share,
  jobs: number,
  into: string[],
): Promise<void> {
  const start = performance.now();
  const codesNow = () => making.map(({ layout, stars }) => codeNow(layout, stars));
  const codes = codesNow();
  const laid = await laidOf(making, share, jobs);
  if (codesNow().some((code, at) => code !== codes[at])) {
    throw new Error("The code changed while its disks were made; nothing is written.");
  }
  for (const [at, disks] of laid.entries()) {
    const { layout, stars } = making[at];
    const [shown, path] = [LAYOUTS[layout][stars ? "stars" : "shown"], into[at]];
    const shared: Shared = { code: codes[at], ...share, disks };
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, serialize(shared));
    const count = disks.reduce((sum, one) => sum + one.length, 0);
    print(
      `Share ${share.at} of ${share.of}, ${count} disks of ${shown}, in ${path}: ${((performance.now() - start) / 1000).toFixed(0)} s`,
    );
  }
}

function composedOf({ code, size }: Standing, folder: string): Disk[][] {
  const shares = readdirSync(folder)
    .sort()
    .map((name) => deserialize(readFileSync(join(folder, name))) as Shared)
    .sort((one, two) => one.at - two.at);
  const of = shares[0]?.of ?? 0;
  if (shares.some((share) => share.code !== code)) {
    throw new Error(`A share in ${folder} was made by other code than the present.`);
  }
  if (shares.some((share) => share.size !== size)) {
    throw new Error(
      `A share in ${folder} is not of the ${size} set of disks: ${ALL} takes every disk, the command without it every fourth.`,
    );
  }
  if (
    of === 0 ||
    shares.length !== of ||
    shares.some((share, index) => share.of !== of || share.at !== index)
  ) {
    throw new Error(`${folder} does not hold each share of 0 to n - 1 of one n once.`);
  }
  return shares[0].disks.map((_, host) => inTurn(shares.map(({ disks }) => disks[host])));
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
  const given = workerData as
    | { drawing: Drawing }
    | { both: Share }
    | { part: Share; layouts: LayoutName[]; readings: number[] };
  if ("drawing" in given) {
    parentPort?.postMessage(drawsOf(given.drawing));
  } else if ("both" in given) {
    parentPort?.postMessage(bothPartOf(given.both));
  } else {
    const { part, layouts, readings } = given;
    parentPort?.postMessage(
      readings.length > 0 ? starPartOf(part, layouts, readings) : partOf(part, layouts),
    );
  }
} else {
  const { values } = parseArgs({
    options: {
      check: { type: "boolean", default: false },
      carry: { type: "string" },
      carried: { type: "string" },
      compare: { type: "string" },
      against: { type: "string" },
      layout: { type: "string", multiple: true, default: ["module"] },
      stars: { type: "boolean", default: false },
      both: { type: "boolean", default: false },
      full: { type: "boolean", default: false },
      jobs: { type: "string", default: String(availableParallelism()) },
      share: { type: "string" },
      into: { type: "string", multiple: true, default: [] },
      from: { type: "string" },
    },
  });
  const layouts = values.layout.map(layoutNamed);
  const [layout] = layouts;
  const carrying = values.carry !== undefined || values.carried !== undefined;
  const making = !values.check && !carrying && values.compare === undefined;
  const sheets: Making[] = values.both
    ? [false, true].map((stars) => ({ layout, stars }))
    : layouts.map((one) => ({ layout: one, stars: values.stars }));
  if (
    values.into.length !== ((values.share ?? values.carry) === undefined ? 0 : sheets.length) ||
    (layouts.length > 1 && values.share === undefined) ||
    (values.both &&
      (values.stars || layouts.length > 1 || layout !== GROWN || values.share === undefined)) ||
    (values.share !== undefined && values.from !== undefined) ||
    (!making && (values.share !== undefined || values.from !== undefined))
  ) {
    throw new Error(
      "Use --share k/n with --into <file>, or --from <folder>, to make a sheet, and --carry k/n with --into <file>, then --carried <folder>, to carry one. Only --share takes several --layout, or --both for the module's sheets of the Sun and of stars, with an --into for each. --full lays every disk of the module, not every fourth.",
    );
  }
  const jobs = Number(values.jobs);
  if (!(Number.isInteger(jobs) && jobs >= 1)) {
    throw new Error("Use --jobs with a whole number of 1 or more.");
  }
  const size = sizedBy(layout, values.full);
  const standing = standingNow(layout, values.stars, size);
  if (values.check) {
    check(size, layout, values.stars);
  } else if (values.carry !== undefined) {
    const part = shareNamed(values.carry);
    await carryInto(standing, layout, values.stars, part, jobs, pathOf(values.into[0]));
  } else if (values.carried !== undefined) {
    carriedFrom(standing, layout, values.stars, pathOf(values.carried));
  } else if (values.compare !== undefined) {
    if (values.stars) {
      throw new Error("--compare takes the sheet of Sun disks only.");
    }
    compare(values.compare, layout, layoutNamed(values.against ?? layout));
  } else if (values.share !== undefined) {
    const share = { ...shareNamed(values.share), size };
    await shareInto(sheets, share, jobs, values.into.map(pathOf));
  } else {
    const start = performance.now();
    const whole: Share = { at: 0, of: 1, size };
    const disks =
      values.from !== undefined
        ? composedOf(standing, pathOf(values.from))
        : values.stars
          ? await starsMade(layout, whole, jobs)
          : [await made(layout, whole, jobs)];
    if (values.stars) {
      await writeStars(standing, layout, disks, start, jobs);
    } else {
      await write(standing, layout, disks[0], start, jobs);
    }
  }
}
