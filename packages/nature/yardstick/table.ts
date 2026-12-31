import { againAmong, FEW, SURE } from "../forming/sure.ts";
import { type Entry, FLOORS, type Given, type Lit, type Ours } from "./list.ts";
import {
  type Ours as Count,
  unsureAgainst,
  type Where,
  type Whole,
  whereAmong,
  whereIs,
} from "./verdict.ts";

export interface Sheets {
  forming: string;
  stars: string;
  census: string;
  regions: string;
  solar: string;
  page: string;
  gas: string;
  given: string;
  birth: string;
  end: string;
  met: Map<string, boolean>;
}

export interface Reading {
  theirs: string;
  ours: string;
  factor: number | null;
  beside?: number;
  span?: [number, number];
  where: Where | null;
  unsure?: string | null;
  told?: string;
}

export interface Told extends Reading {
  entry: Entry;
  verdict: string;
}

export interface Board {
  floor: number | null;
  holder: Told | null;
  rows: Told[];
}

interface Table {
  heads: string[];
  rows: Map<string, string[]>;
}

const DASH = "—";
const DIGITS = 3;
const PLAIN = [1e-3, 1e5];
const HELD_OUT = "held out";
const NOT_COUNTED = "not counted";
const NOT_ALIKE = "not alike";
const NOT_JUDGED = "not judged";
const SPENT = "spent";
const SPENT_IN_PART = "spent in part";
const HOLDS = ["A", "B"];
const TOGETHER = "together";
const OURS = "ours";
const CARBON = "by carbon";
const UNSEEN = ["unseen at", "unseen by carbon"];
const IN_GIVEN = "In given disks";
const OVER = "ours over theirs";
const LEAST_TO_MOST = "least to most";
const SCATTER = "scatter";
const ERROR = "error";
const UNDER = "under ";
const UNSURE = ", unsure ";
const DISKS = 96;
const LAID = /: (\d+) (?:Sun disks|disks round each)/;
const YOUNG_STARS = 1500;
const OF_MIDDLE = 1.25;

function shown(value: number): string {
  const size = Math.abs(value);
  return size > 0 && (size < PLAIN[0] || size >= PLAIN[1])
    ? value.toExponential(DIGITS - 1)
    : String(Number(value.toPrecision(DIGITS)));
}

const wholeShown = ({ value, low, high }: Whole) =>
  `${shown(value)} (${shown(low)} to ${shown(high)})`;

const cellsOf = (line: string) =>
  line
    .slice(2, -2)
    .split(" | ")
    .map((cell) => cell.trim());

export function tablesOf(text: string): Table[] {
  const tables: Table[] = [];
  let open: Table | null = null;
  for (const line of text.split("\n")) {
    if (!line.startsWith("| ")) {
      open = null;
    } else if (open === null) {
      open = { heads: cellsOf(line), rows: new Map() };
      tables.push(open);
    } else if (!line.startsWith("| ---")) {
      const cells = cellsOf(line);
      open.rows.set(cells[0].replaceAll("`", ""), cells);
    }
  }
  return tables;
}

function rowIn(text: string, id: string, head: string): (name: string, last?: boolean) => string {
  const table = tablesOf(text).find(({ heads, rows }) => heads[0] === head && rows.has(id));
  if (table === undefined) {
    throw new Error(`No sheet holds the row ${id}.`);
  }
  const cells = table.rows.get(id) ?? [];
  return (name, last = false) => {
    const at = last ? table.heads.lastIndexOf(name) : table.heads.indexOf(name);
    if (at < 0) {
      throw new Error(`The row ${id} has no ${name}.`);
    }
    return cells[at];
  };
}

const numberOf = (cell: string) => Number(cell.replace(/[^\d.e+-]/g, ""));

function whereNamed(cell: string): Where | null {
  if (cell === DASH) {
    return null;
  }
  if (cell !== "within" && cell !== "near" && cell !== "out") {
    throw new Error(`A sheet judges a row as ${cell}.`);
  }
  return cell;
}

function judgedIn(cell: string): Pick<Reading, "where" | "unsure"> {
  const [where, unsure = null] = cell.split(UNSURE);
  return { where: whereNamed(where), unsure };
}

const judgedBy = (ours: Count, theirs: Whole): Pick<Reading, "where" | "unsure"> => ({
  where: whereIs(ours, theirs),
  unsure: unsureAgainst(ours, theirs),
});

function formedOf(sheet: string, ours: Extract<Ours, { sheet: "forming" | "stars" }>): Reading {
  const cell = rowIn(sheet, ours.row, "Row");
  const value = numberOf(cell("Ours"));
  const sigma = numberOf(cell("σ"));
  const none = cell("σ").startsWith(UNDER);
  const theirs = cell("Theirs");
  const single = Number(theirs);
  const most = theirs.match(/^0, under ([\d.]+)$/)?.[1];
  const error = cell("Their error").match(/^×([\d.]+) to ×([\d.]+)/);
  const whole =
    ours.whole ??
    (error === null
      ? null
      : { value: single, low: single * Number(error[1]), high: single * Number(error[2]) });
  const over = single > 0 && value > 0 ? value / single : null;
  const known =
    ours.shown ??
    (Number.isNaN(single)
      ? theirs
      : whole === null
        ? `${theirs}, held to ${cell("Bound")}`
        : wholeShown(whole));
  const unlike = ours.unlike !== undefined && cell("What is counted").includes(ours.unlike);
  return {
    theirs: known,
    ours: `${cell("Ours")}${none ? ", " : " ± "}${cell("σ")}`,
    factor: most === undefined ? over : value / Number(most),
    ...(unlike
      ? { where: null, told: NOT_ALIKE }
      : ours.whole === undefined
        ? judgedIn(cell("Where"))
        : judgedBy(
            none ? { value, scatter: 0, few: sigma } : { value, scatter: sigma / value },
            ours.whole,
          )),
  };
}

function regionOf(sheet: string, { row, unlike }: Extract<Ours, { sheet: "regions" }>): Reading {
  const cell = rowIn(sheet, row, "Row");
  const [young, old] = cell("Over the ages").split(" to ").map(Number);
  return {
    theirs: cell("Counted"),
    ours: `${cell("Ours there")} at ${cell("Age read")}, ${cell("Ours over them")} over ${cell("Ages of the work")} million years`,
    factor: numberOf(cell("Ours over counted")),
    span: [young, old],
    ...(unlike
      ? { where: null, told: NOT_ALIKE }
      : { where: whereNamed(cell("Over the ages", true)) }),
  };
}

interface Read {
  age: number;
  value: number;
  scatter: number;
  few?: number;
}

const scatterOf = (share: number, count: number) =>
  share > 0 ? Math.sqrt((1 - share) / (share * count)) : 0;

function readsOf(page: string, row: string, head: string, stars: number, shares = false): Read[] {
  const table = tablesOf(page).find(
    ({ heads, rows }) => rows.has(row) && heads.some((name) => name.startsWith(head)),
  );
  const cells = table?.rows.get(row);
  if (table === undefined || cells === undefined) {
    throw new Error(`No table of the page tells ${row} ${head}.`);
  }
  const at = table.heads.findIndex((name) => name.startsWith(head));
  const next = table.heads[at + 1] ?? "";
  const known = next.startsWith(ERROR);
  if (!shares && !known && !next.startsWith(SCATTER)) {
    throw new Error(`No ${SCATTER} or ${ERROR} stands beside ${row} ${head}.`);
  }
  const ages = (table.heads[at].match(/[\d.]+/g) ?? ["0"]).map(Number);
  const [values, spreads = []] = cells
    .slice(at, at + (shares ? 1 : 2))
    .map((cell) => cell.split(", ").map(Number.parseFloat));
  const told = shares ? [values] : [values, spreads];
  if (told.some((cell) => cell.length !== ages.length || cell.some(Number.isNaN))) {
    throw new Error(`Not every age of ${row} ${head} has its value and its ${SCATTER}.`);
  }
  if (shares) {
    return ages.map((age, index) => ({
      age,
      value: values[index],
      scatter: scatterOf(values[index], stars),
      few: FEW / stars,
    }));
  }
  return ages.map((age, index) => ({
    age,
    value: values[index],
    scatter: spreads[index] * Math.LN10 * (known ? 1 : OF_MIDDLE / Math.sqrt(stars)),
  }));
}

function overBoth(
  [ours, carbon]: Read[][],
  theirs: Whole,
  unit: string,
  toldOf: (reads: Read[]) => string,
  page: string,
): Reading {
  const reads = [...ours, ...carbon];
  const factors = reads.map(({ value }) => value / (theirs.value || theirs.high));
  return {
    theirs: `${wholeShown(theirs)} ${unit}`,
    ours: `${toldOf(ours)}, with amorphous carbon ${toldOf(carbon)}, told on \`${page}\``,
    factor: factors[0],
    beside: factors[ours.length],
    ...(ours.length > 1
      ? { span: [Math.min(...factors), Math.max(...factors)] as [number, number] }
      : {}),
    where: whereAmong(reads, theirs),
  };
}

function pageOf(
  page: string,
  { row, theirs, ages: [young, old], among }: Extract<Ours, { sheet: "page" }>,
): Reading {
  const shares = among !== undefined;
  return overBoth(
    (shares ? UNSEEN : [TOGETHER, CARBON]).map((head) =>
      readsOf(page, row, head, DISKS, shares).filter(({ age }) => age >= young && age <= old),
    ),
    theirs,
    shares ? `of ${among} disks` : "Earths",
    (reads) =>
      `${reads.map(({ age, value }) => `${shown(value)} at ${age}`).join(", ")} million years`,
    "docs/nature/disk-regions.md",
  );
}

function gasOf(page: string, { row, theirs }: Extract<Ours, { sheet: "gas" }>): Reading {
  const [read] = readsOf(page, row, OURS, 0);
  return {
    theirs: `${wholeShown(theirs)} Suns`,
    ours: `${shown(read.value)}, told on \`docs/nature/disk-gas.md\``,
    factor: read.value / theirs.value,
    where: whereIs(read, theirs),
  };
}

const LIT = {
  birth: { path: "docs/nature/disk-birth.md", told: (age: number) => `by clock ${age}` },
  end: { path: "docs/nature/disk-end.md", told: (age: number) => `over ${age} million years` },
};

function litOf(page: string, { sheet, row, theirs }: Lit): Reading {
  const { path, told } = LIT[sheet];
  return overBoth(
    [OURS, CARBON].map((head) => readsOf(page, row, head, YOUNG_STARS)),
    theirs,
    row.split(", ")[1],
    (reads) => reads.map(({ age, value }) => `${shown(value)} ${told(age)}`).join(", "),
    path,
  );
}

function givenOf(
  page: string,
  { row, measured, places, makes, error: [low, high] }: Given,
): Reading {
  const reads = [OVER, CARBON].slice(0, makes).flatMap((head) => readsOf(page, row, head, places));
  const [factor, beside] = reads.map(({ value }) => value);
  const [least, most] = rowIn(page, row, IN_GIVEN)(LEAST_TO_MOST).split(" to ").map(Number);
  return {
    theirs: measured,
    ours: `${reads.map(({ value }) => `${shown(value)} times theirs`).join(", with amorphous carbon ")}, the middle of ${places}, told on \`docs/nature/disk-light.md\``,
    factor,
    ...(beside === undefined ? {} : { beside }),
    span: [least, most],
    where: whereAmong(reads, { value: 1, low, high }),
  };
}

function censusOf(
  sheet: string,
  { hits, of, theirs }: Extract<Ours, { sheet: "census" }>,
): Reading {
  const [counted, among] = [hits, of].map((id) => numberOf(rowIn(sheet, id, "Row")("Number")));
  const value = counted / among;
  return {
    theirs: wholeShown(theirs),
    ours: `${shown(value)}, ${counted} of ${among}`,
    factor: value / theirs.value,
    ...judgedBy(
      { value, scatter: counted > 0 ? 1 / Math.sqrt(counted) : 0, few: FEW / among },
      theirs,
    ),
  };
}

function pairsOf(sheet: string, range: string): Reading {
  const cell = rowIn(sheet, range, "Range (AU)");
  const [value, error] = cell("S_bin").split(" ± ").map(Number);
  const measured = cell("Measured");
  const [middle, low, high] = (measured.match(/[\d.]+/g) ?? []).map(Number);
  const bound = measured.startsWith("under");
  const theirs = bound
    ? { value: 0, low: 0, high: middle }
    : { value: middle, low: low ?? middle, high: high ?? middle };
  return {
    theirs: measured,
    ours: `${cell("S_bin")}, ${cell("Hosts with one")} hosts`,
    factor: value / middle,
    ...judgedBy({ value, scatter: value > 0 ? error / value : 0, few: error }, theirs),
  };
}

function likeOf(sheet: string): Reading {
  const line = sheet.split("\n").find((one) => one.startsWith("- Like the Solar System, of "));
  const all = line?.match(/, of (\d+) Suns: .* ([\d.]+) % with all three\.$/);
  if (all === null || all === undefined) {
    return {
      theirs: "one system",
      ours: DASH,
      factor: null,
      where: null,
      told: `${NOT_COUNTED} until the forming sheet is next made`,
    };
  }
  const share = Number(all[2]);
  const hits = Math.round((share / 100) * Number(all[1]));
  return {
    theirs: "one system",
    ours: `${all[2]} percent of ${all[1]} Suns`,
    factor: null,
    where: share > 0 ? "within" : "out",
    unsure: againAmong(hits),
  };
}

function airOf(met: Map<string, boolean>): Reading {
  const held = [...met.values()].filter(Boolean).length;
  return {
    theirs: `${met.size} planets with a measured bound`,
    ours: `${held} meet it`,
    factor: null,
    where: held === met.size ? "within" : "out",
  };
}

function cardOf(sheet: string, status: string): Reading {
  const [table] = tablesOf(sheet);
  const [as, score] = [table.heads.indexOf("Status"), table.heads.indexOf("Score")];
  const scores = [...table.rows.values()]
    .filter((cells) => cells[as] === status)
    .map((cells) => cells[score]);
  const tally = [...new Set(scores)].map(
    (name) => `${scores.filter((one) => one === name).length} ${name}`,
  );
  return {
    theirs: `${scores.length} rows of the card`,
    ours: tally.join(", "),
    factor: null,
    where: scores.includes("fails") ? "out" : scores.includes("fragile") ? "near" : "within",
  };
}

export function readingOf({ held, ours }: Entry, sheets: Sheets): Reading {
  if (held) {
    return { theirs: DASH, ours: DASH, factor: null, where: null, told: HELD_OUT };
  }
  switch (ours.sheet) {
    case "forming":
    case "stars":
      return formedOf(sheets[ours.sheet], ours);
    case "regions":
      return regionOf(sheets.regions, ours);
    case "page":
      return pageOf(sheets.page, ours);
    case "gas":
      return gasOf(sheets.gas, ours);
    case "given":
      return givenOf(sheets.given, ours);
    case "birth":
    case "end":
      return litOf(sheets[ours.sheet], ours);
    case "census":
      return censusOf(sheets.census, ours);
    case "pairs":
      return pairsOf(sheets.census, ours.row);
    case "like":
      return likeOf(sheets.forming);
    case "gate":
      return airOf(sheets.met);
    case "card":
      return cardOf(sheets.solar, ours.status);
    case "none":
      return {
        theirs: ours.theirs ?? DASH,
        ours: ours.where,
        factor: null,
        where: null,
        told: `${NOT_COUNTED} here`,
      };
  }
}

function spentAs({ spent, looked }: Entry): string | null {
  if (looked !== undefined) {
    return SPENT;
  }
  if (spent === undefined) {
    return null;
  }
  return spent.every(({ part }) => part) ? SPENT_IN_PART : SPENT;
}

const missOf = ({ factor, beside = factor ?? 0 }: Reading) =>
  Math.min(
    ...[factor ?? 0, beside].map((one) =>
      one <= 0 ? Number.POSITIVE_INFINITY : Math.abs(Math.log(one)),
    ),
  );

const byHold = (one: Told, two: Told) =>
  one.entry.grade.localeCompare(two.entry.grade) || missOf(two) - missOf(one);

function verdictOf(entry: Entry, { where, told, unsure }: Reading, holder: Told | null): string {
  const plain = entry.grade === "D" ? NOT_JUDGED : (spentAs(entry) ?? told ?? where ?? NOT_COUNTED);
  const beside = plain === where && typeof unsure === "string" ? `${UNSURE}${unsure}` : "";
  const early =
    holder !== null &&
    entry.asks === "population" &&
    entry.floor > holder.entry.floor &&
    plain === where;
  return early ? `too early (\`${holder.entry.id}\`)` : `${plain}${beside}`;
}

export function boardOf(list: Entry[], sheets: Sheets): Board {
  const read = list
    .map((entry): Told => ({ entry, ...readingOf(entry, sheets), verdict: "" }))
    .sort((one, two) => one.entry.floor - two.entry.floor);
  const missed = read.filter(
    ({ entry, where }) =>
      where === "out" && spentAs(entry) === null && HOLDS.includes(entry.grade) && !entry.held,
  );
  const floor = missed.length === 0 ? null : missed[0].entry.floor;
  const [holder = null] = missed.filter(({ entry }) => entry.floor === floor).sort(byHold);
  return {
    floor,
    holder,
    rows: read.map((told) => ({ ...told, verdict: verdictOf(told.entry, told, holder) })),
  };
}

function factorShown({ factor, beside, span }: Reading): string {
  if (factor === null) {
    return DASH;
  }
  const told = beside === undefined ? shown(factor) : `${shown(factor)} or ${shown(beside)}`;
  return span === undefined ? told : `${told} (${span.map(shown).join(" to ")})`;
}

function whyOf({ why, spent = [], looked }: Entry): string {
  return [
    why,
    ...(looked === undefined ? [] : [`looked at before it was a row: ${looked}`]),
    ...spent.map(({ constant, file, how }) => `spent on \`${constant}\` in \`${file}\`: ${how}`),
  ].join("; ");
}

export function linesOf({ rows }: Board): string[] {
  return [
    "| Floor | Row | Asks | Grade | Theirs, with their whole error | Ours | Ours over theirs | Verdict | Why this grade | Works |",
    "| --- | --- | --- | --- | --- | --- | ---: | --- | --- | --- |",
    ...rows.map((told) => {
      const { entry } = told;
      return `| ${[
        `${entry.floor} ${FLOORS[entry.floor - 1]}`,
        `\`${entry.id}\``,
        entry.asks,
        entry.grade,
        told.theirs,
        told.ours,
        factorShown(told),
        told.verdict,
        whyOf(entry),
        entry.works.length === 0 ? DASH : entry.works.join("; "),
      ].join(" | ")} |`;
    }),
  ];
}

export function floorLine({ floor, holder, rows }: Board): string {
  if (floor === null || holder === null) {
    return "No floor has a row of grade A or B that is out.";
  }
  const others = rows.filter(
    ({ entry, verdict }) =>
      entry.floor === floor &&
      verdict.startsWith("out") &&
      HOLDS.includes(entry.grade) &&
      entry !== holder.entry,
  );
  const beside =
    others.length === 0
      ? ""
      : `; out there too: ${others.map(({ entry }) => `\`${entry.id}\``).join(", ")}`;
  return `The lowest floor with a miss of grade A or B is ${floor}, ${FLOORS[floor - 1]}, held by \`${holder.entry.id}\` of grade ${holder.entry.grade}${typeof holder.unsure === "string" ? `${UNSURE}${holder.unsure}` : ""}${beside}.`;
}

export function unsureLine({ rows }: Board): string {
  const asked = rows.filter(
    ({ entry, where, unsure }) =>
      where !== null && unsure !== undefined && entry.grade !== "D" && spentAs(entry) === null,
  );
  const isEarly = ({ verdict, where }: Told) => !verdict.startsWith(where ?? DASH);
  const [judged, early] = [asked.filter((told) => !isEarly(told)), asked.filter(isEarly)];
  const unsureAmong = (some: Told[]) => some.filter(({ unsure }) => typeof unsure === "string");
  const named = unsureAmong(judged).map(({ entry }) => `\`${entry.id}\``);
  return `Beside a verdict stands unsure, with how likely it is, where other disks or systems laid by the same law would give it again less than ${100 * SURE} percent of the time, by the error of ours alone. Asked of the rows read from the sheets of disks and from the census: of the ${judged.length} judged here ${named.length} ${named.length === 1 ? "is" : "are"} unsure${named.length === 0 ? "" : `, ${named.join(", ")}`}; of the ${early.length} too early to judge ${unsureAmong(early).length} would be. A row that is out holds its floor though it be unsure: out or near, ours lies beyond the bound.`;
}

export function disksLine({ forming, stars }: Pick<Sheets, "forming" | "stars">): string {
  const [suns, others] = [forming, stars].map(
    (sheet) => LAID.exec(sheet.split("\n")[0] ?? "")?.[1] ?? "no",
  );
  return `The rows of the sheets of disks stand on ${suns} disks round the Sun and ${others} round each reading of a star. Fewer disks leave more rows unsure and move no bound.`;
}

export function freeLine({ rows }: Board): string {
  const judged = rows.filter(
    ({ entry, where }) => where !== null && HOLDS.includes(entry.grade) && !entry.held,
  );
  const told = FLOORS.flatMap((name, at) => {
    const here = judged.filter(({ entry }) => entry.floor === at + 1);
    const free = here.filter(({ entry }) => spentAs(entry) === null);
    return here.length === 0 ? [] : [`${free.length} of ${here.length} of ${at + 1} ${name}`];
  });
  return `Spent on nothing, so free to judge, of the rows of grade A or B counted beside ours: ${told.join(", ")}.`;
}
