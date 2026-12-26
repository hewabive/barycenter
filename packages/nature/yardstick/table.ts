import { type Entry, FLOORS, type Ours } from "./list.ts";
import { FEW, type Where, type Whole, whereAmong, whereIs } from "./verdict.ts";

export interface Sheets {
  forming: string;
  stars: string;
  census: string;
  regions: string;
  solar: string;
  page: string;
  met: Map<string, boolean>;
}

export interface Reading {
  theirs: string;
  ours: string;
  factor: number | null;
  span?: [number, number];
  where: Where | null;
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
const TOGETHER = "together at ";
const DISKS = 32;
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

function formedOf(sheet: string, ours: Extract<Ours, { sheet: "forming" | "stars" }>): Reading {
  const cell = rowIn(sheet, ours.row, "Row");
  const value = numberOf(cell("Ours"));
  const sigma = numberOf(cell("σ"));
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
    ours: `${cell("Ours")} ± ${cell("σ")}`,
    factor: most === undefined ? over : value / Number(most),
    where: unlike
      ? null
      : ours.whole === undefined
        ? whereNamed(cell("Where"))
        : whereIs({ value, scatter: sigma / value }, ours.whole),
    ...(unlike ? { told: NOT_ALIKE } : {}),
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

function pageOf(
  page: string,
  { row, theirs, ages: [young, old], spread }: Extract<Ours, { sheet: "page" }>,
): Reading {
  const head = tablesOf(page)
    .flatMap(({ heads }) => heads)
    .find((name) => name.startsWith(TOGETHER));
  if (head === undefined) {
    throw new Error(`No table of the page tells the dust ${TOGETHER}each age.`);
  }
  const told = rowIn(page, row, "Suns")(head).split(", ").map(Number);
  const span = (head.match(/[\d.]+/g) ?? [])
    .map((age, at) => ({ age: Number(age), value: told[at] }))
    .filter(({ age }) => age >= young && age <= old)
    .map((one, at) => ({
      ...one,
      scatter: (spread[at] * Math.LN10 * OF_MIDDLE) / Math.sqrt(DISKS),
    }));
  const factors = span.map(({ value }) => value / theirs.value);
  return {
    theirs: `${wholeShown(theirs)} Earths`,
    ours: `${span.map(({ age, value }) => `${shown(value)} at ${age}`).join(", ")} million years, told on \`docs/nature/disk-regions.md\``,
    factor: factors[0],
    span: [factors[0], factors[factors.length - 1]],
    where: whereAmong(span, theirs),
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
    where: whereIs(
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
    where: whereIs({ value, scatter: value > 0 ? error / value : 0, few: error }, theirs),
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
  return {
    theirs: "one system",
    ours: `${all[2]} percent of ${all[1]} Suns`,
    factor: null,
    where: share > 0 ? "within" : "out",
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

function spentAs({ spent }: Entry): string | null {
  if (spent === undefined) {
    return null;
  }
  return spent.every(({ part }) => part) ? SPENT_IN_PART : SPENT;
}

const missOf = ({ factor }: Reading) =>
  factor === null || factor <= 0 ? Number.POSITIVE_INFINITY : Math.abs(Math.log(factor));

const byHold = (one: Told, two: Told) =>
  one.entry.grade.localeCompare(two.entry.grade) || missOf(two) - missOf(one);

function verdictOf(entry: Entry, { where, told }: Reading, holder: Told | null): string {
  const plain = entry.grade === "D" ? NOT_JUDGED : (spentAs(entry) ?? told ?? where ?? NOT_COUNTED);
  const early =
    holder !== null &&
    entry.asks === "population" &&
    entry.floor > holder.entry.floor &&
    plain === where;
  return early ? `too early (\`${holder.entry.id}\`)` : plain;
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

function factorShown({ factor, span }: Reading): string {
  if (factor === null) {
    return DASH;
  }
  return span === undefined ? shown(factor) : `${shown(factor)} (${span.map(shown).join(" to ")})`;
}

function whyOf({ why, spent = [] }: Entry): string {
  return [
    why,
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
      verdict === "out" &&
      HOLDS.includes(entry.grade) &&
      entry !== holder.entry,
  );
  const beside =
    others.length === 0
      ? ""
      : `; out there too: ${others.map(({ entry }) => `\`${entry.id}\``).join(", ")}`;
  return `The lowest floor with a miss of grade A or B is ${floor}, ${FLOORS[floor - 1]}, held by \`${holder.entry.id}\` of grade ${holder.entry.grade}${beside}.`;
}
