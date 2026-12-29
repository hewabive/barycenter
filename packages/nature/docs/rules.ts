import { posix } from "node:path";

export interface Page {
  path: string;
  text: string;
}

export interface Known {
  files: ReadonlySet<string>;
  names: ReadonlySet<string>;
  values: ReadonlyMap<string, readonly number[]>;
  works: ReadonlySet<string>;
}

export interface Limits {
  pageBytes: number;
  lineCharacters: number;
}

export interface Find {
  path: string;
  line: number;
  says: string;
}

export interface Rule {
  says: string;
  mend: string;
}

export const RULES = {
  link: {
    says: "a link or a page named in backticks leads to no file",
    mend: "name the file from the folder of the page, as [name](../name.md)",
  },
  index: {
    says: "a page of docs/nature or docs/view is not in the index.md of its folder",
    mend: "add it to the index with what it holds in a few words",
  },
  size: {
    says: "a page of docs/nature or docs/view is too long",
    mend: "shorten it or move a topic to a page of its own, and add that to the index",
  },
  line: {
    says: "a line of docs/nature or docs/view is too long",
    mend: "break it into list items, one rule in each",
  },
  name: {
    says: "a name in backticks is in no source or file",
    mend: "write the name the code has now, or leave the backticks out if it is not code",
  },
  value: {
    says: "the value beside the name of a constant is not that of the source",
    mend: "write the value of the source, or set the number apart from the name",
  },
  citation: {
    says: "a work cited in docs/nature or docs/view is not in docs/sources.md",
    mend: "add the work to docs/sources.md, or cite it as it stands there",
  },
  place: {
    says: "an entry of docs/sources.md names no page that cites its work, or only the folder",
    mend: "name the pages that cite the work, as `nature/air.md`, or drop what nothing rests on",
  },
  count: {
    says: "a count over made systems stands in docs/nature or docs/view",
    mend: "let pnpm census count it in docs/generated/census.md, and leave it out of the page",
  },
  seed: {
    says: "a page of docs names a body of a made system by its seed",
    mend: "state the gap by what the model is given, or name the test or pick that finds the body, and put the body in the issue",
  },
  known: {
    says: "a line under Known wrong names an issue",
    mend: "give the issue the label page:<stem> of the page and take the line out; Known wrong holds only what has no issue",
  },
  history: {
    says: "a page of docs/nature or docs/view tells what was before",
    mend: "say what is now; git keeps what was",
  },
  chosen: {
    says: 'a number of docs/nature or docs/view is "chosen for play"',
    mend: "base a number on a published work or a check, this one or another",
  },
  unchecked: {
    says: 'a number of docs/nature or docs/view is "unchecked"',
    mend: "trace the origin of a number, this one or another",
  },
} satisfies Record<string, Rule>;

export type RuleName = keyof typeof RULES;
export type Found = Record<RuleName, Find[]>;
export type Counts = Record<RuleName, number>;

export const RULE_NAMES = Object.keys(RULES) as RuleName[];

export type Ratchet = Exclude<RuleName, "chosen" | "unchecked">;
export type Allowed = Record<Ratchet, number>;

export const RATCHETS = RULE_NAMES.filter(
  (name): name is Ratchet => name !== "chosen" && name !== "unchecked",
);

const TOPICS = ["docs/nature/", "docs/view/"];
const INDEXES = TOPICS.map((folder) => `${folder}index.md`);
const SOURCES = "docs/sources.md";
const GENERATED = "docs/generated/";
const AROUND = 40;
const SAME = 1e-9;

const LINK = /\]\(([^()\s]+)\)/g;
const TICKED = /`([^`\n]+)`/g;
const FENCED = /^```[^\n]*\n[\s\S]*?^```/gm;
const ENTRY = /^- \*\*(.+?)\.\*\*/;
const BARE_FOLDERS = ["`nature/`", "`view/`"];
const PAGE_NAME = /^[\w./-]+\.md$/;
const FILE_NAME = /^[\w./-]+\.(?:ts|json|html|css)$/;
const FOLDER_NAME = /^(?:packages|docs)(?:\/[\w.-]+)+\/?$/;
const CODE_NAME = /^(?=.*(?:[A-Z]|_))[A-Za-z][A-Za-z0-9_]*$/;

const YEAR = "(?:1[6-9]|20)\\d\\d[a-z]?(?!\\d)";
const YEARS = `${YEAR}(?:(?:,|;| and) ${YEAR}(?=[,;)]))*`;
const AUTHOR =
  "(?:(?:van der|van den|van|von|de la|de|der|den|Le|La|Di|Del|El) )?(?!Pa\\b)\\p{Lu}[\\p{L}'’-]*\\p{L}";
const AUTHORS = `${AUTHOR}(?:, ${AUTHOR})*(?: and others| and ${AUTHOR})?`;
const CITED = new RegExp(`(${AUTHORS}) (\\()?(${YEARS})`, "gu");
const YEAR_ALONE = new RegExp(YEAR, "g");

const NUMBER = "-?(?:10\\^-?\\d+|\\d{1,3}(?: \\d{3})+|\\d+(?:\\.\\d+)?(?:·10\\^-?\\d+)?)";
const UNIT = "(?: ?[\\p{L}%°][\\p{L}/²³%°^\\d·-]*){0,3}";
const VALUE_FIRST = new RegExp(`(?<![\\d.^])(${NUMBER})(${UNIT}) \\(\`([A-Z][A-Z0-9_]+)\``, "gu");
const NAME_FIRST = new RegExp(
  `\`([A-Z][A-Z0-9_]+)\`(?: \\(| = | is | of )(${NUMBER})( ?[\\p{L}%°])?`,
  "gu",
);
const SPREAD = /\d (?:to|and|or|±) $/;

const COUNTED = new RegExp(
  [
    "\\b(?:\\d{1,3}(?: \\d{3})+|\\d+) (?:made |wild |drawn )*systems\\b",
    "\\bof (?:the |such )?(?:\\d{1,3}(?: \\d{3})+|\\d{3,})(?: (?!to\\b|K\\b|km\\b|bar\\b)[a-z-]+){0,2} (?:bodies|worlds|planets|moons|climates|walks|steps|seas|stocks)\\b",
    "\\bseeds \\d+ to \\d+\\b",
    "\\bover the seeds\\b",
  ].join("|"),
  "gi",
);
const SEEDED = new RegExp(
  [
    "\\bof seed \\d",
    "\\(seed \\d",
    "\\bseed \\d+['’]s\\b",
    "\\bup to seed \\d",
    "\\b(?:on|pins) seed \\d",
    "\\bseed \\d+ round\\b",
  ].join("|"),
  "gi",
);
const SEEDS_SPANNED = /\bseeds \d+ (?:to|and) \d/gi;
const PAST = "\\b(?:did|held|were|was|had|ran|came|fell|turned)\\b";
const CLAUSE = "(?:[^.;]|\\.\\d)";
const HISTORY = new RegExp(
  [
    "\\bBefore,",
    "\\b(?:as|than|of) before\\b(?! that)",
    `\\bwhere (?:it|they|\\d[\\d ,]*(?: (?:and|of) [\\d ]+)?) ?${PAST}`,
    `${PAST} ${CLAUSE}{0,60}?(?<!\\b(?:step|past) )\\bbefore\\b(?! that)`,
    `\\bbefore ${CLAUSE}{0,90}?\\b(?:did|held|were)\\b`,
    "\\b(?:formerly|previously)\\b",
  ].join("|"),
  "gi",
);
const KNOWN_WRONG = /^(#+) Known wrong\s*$/;
const HEADING = /^(#+) /;
const ISSUE = /(?<![\w/&])#\d+\b/g;
const CHOSEN = /\bchosen for play\b/gi;
const UNCHECKED = /\bunchecked\b/gi;

function onTopic({ path }: Page): boolean {
  return TOPICS.some((folder) => path.startsWith(folder));
}

function written({ path }: Page): boolean {
  return path.startsWith("docs/") && !path.startsWith(GENERATED);
}

function lineAt(text: string, at: number): number {
  let line = 1;
  for (
    let from = text.indexOf("\n");
    from !== -1 && from < at;
    from = text.indexOf("\n", from + 1)
  ) {
    line++;
  }
  return line;
}

function around(text: string, at: number, length: number): string {
  const start = text.lastIndexOf("\n", at) + 1;
  const end = text.indexOf("\n", at + length);
  const from = Math.max(start, at - AROUND);
  const to = Math.min(end === -1 ? text.length : end, at + length + AROUND);
  return `…${text.slice(from, to)}…`;
}

function findsOf({ path, text }: Page, pattern: RegExp): Find[] {
  return [...text.matchAll(pattern)].map((match) => ({
    path,
    line: lineAt(text, match.index),
    says: around(text, match.index, match[0].length),
  }));
}

function bare({ path, text }: Page): Page {
  return { path, text: text.replace(FENCED, (fence) => fence.replace(/[^\n]/g, " ")) };
}

function reaches(from: Page, to: string, files: ReadonlySet<string>): boolean {
  const path = posix.normalize(to).replace(/\/$/, "");
  return files.has(posix.join(posix.dirname(from.path), path)) || files.has(path);
}

function brokenLinks(page: Page, { files }: Known): Find[] {
  const { path, text } = page;
  const linked = [...text.matchAll(LINK)].flatMap(({ 1: to, index }) => {
    const file = decodeURI(to.split("#")[0]);
    const leads =
      /^[a-z]+:/.test(to) ||
      file === "" ||
      files.has(posix.join(posix.dirname(path), file).replace(/\/$/, ""));
    return leads ? [] : [{ path, line: lineAt(text, index), says: to }];
  });
  const named = [...text.matchAll(TICKED)].flatMap(({ 1: to, index }) =>
    PAGE_NAME.test(to) && !reaches(page, to, files)
      ? [{ path, line: lineAt(text, index), says: to }]
      : [],
  );
  return [...linked, ...named];
}

function isKnown(name: string, page: Page, { files, names }: Known): boolean {
  if (FILE_NAME.test(name)) {
    return [...files].some((file) => file === name || file.endsWith(`/${name}`));
  }
  if (FOLDER_NAME.test(name)) {
    return reaches(page, name, files);
  }
  return !CODE_NAME.test(name) || names.has(name);
}

function unknownNames(page: Page, known: Known): Find[] {
  const { path, text } = page;
  return [...text.matchAll(TICKED)].flatMap(({ 1: name, index }) =>
    isKnown(name, page, known) ? [] : [{ path, line: lineAt(text, index), says: name }],
  );
}

export interface Stated {
  name: string;
  said: string;
  unit: boolean;
  at: number;
}

export function statedIn({ text }: Page): Stated[] {
  const first = [...text.matchAll(VALUE_FIRST)].flatMap(({ 1: said, 2: unit, 3: name, index }) =>
    SPREAD.test(text.slice(Math.max(0, index - 6), index))
      ? []
      : [{ name, said, unit: unit !== "", at: index }],
  );
  const after = [...text.matchAll(NAME_FIRST)].map(({ 1: name, 2: said, 3: unit, index }) => ({
    name,
    said,
    unit: unit !== undefined,
    at: index,
  }));
  return [...first, ...after];
}

function numberOf(said: string): number {
  const [mantissa, power] = said.replaceAll(" ", "").split(/·?10\^/);
  return power === undefined ? Number(mantissa) : Number(`${mantissa || "1"}e${power}`);
}

function agrees({ said, unit }: Stated, value: number): boolean {
  const number = numberOf(said);
  if (Math.abs(number - value) <= SAME * Math.abs(value)) {
    return true;
  }
  const powers = Math.log10(number / value);
  return unit && Math.abs(powers - Math.round(powers)) <= SAME;
}

export function comparable(page: Page, { values }: Known): Stated[] {
  return statedIn(page).filter(({ name }) => values.has(name));
}

function wrongValues(page: Page, known: Known): Find[] {
  return comparable(page, known).flatMap((stated) => {
    const held = known.values.get(stated.name) ?? [];
    const says = `${stated.said} beside ${stated.name}, which is ${held.join(" or ")}`;
    return held.some((value) => agrees(stated, value))
      ? []
      : [{ path: page.path, line: lineAt(page.text, stated.at), says }];
  });
}

function depthAt(text: string, at: number): number {
  const start = text.lastIndexOf("\n", at) + 1;
  let depth = 0;
  for (const letter of text.slice(start, at)) {
    depth = letter === "(" ? depth + 1 : letter === ")" ? Math.max(0, depth - 1) : depth;
  }
  return depth;
}

function citedIn({ text }: Page): { authors: string; years: string[]; at: number }[] {
  return [...text.matchAll(CITED)].flatMap(({ 1: authors, 2: opened, 3: years, index }) =>
    opened === undefined && depthAt(text, index) === 0
      ? []
      : [{ authors, years: years.match(YEAR_ALONE) ?? [], at: index }],
  );
}

function shortened(work: string): string {
  return work.replace(/^([^,]+), .+ and (?!others\b).+ (\S+)$/, "$1 and others $2");
}

function readingsOf(work: string): string[] {
  const words = shortened(work).split(" ");
  return words.slice(0, -1).map((_, from) => words.slice(from).join(" "));
}

function waysToRead(authors: string): string[] {
  const names = authors.replace(/['’]s$/, "").split(", ");
  const ways = names.map((_, from) => names.slice(from).join(", "));
  const last = names[names.length - 1].split(" and ").pop() ?? "";
  return last === "others" ? ways : [...ways, last];
}

function unlistedWorks(page: Page, { works }: Known): Find[] {
  return citedIn(page).flatMap(({ authors, years, at }) =>
    years
      .filter((year) => !waysToRead(authors).some((way) => works.has(shortened(`${way} ${year}`))))
      .map((year) => ({
        path: page.path,
        line: lineAt(page.text, at),
        says: `${authors} ${year}`,
      })),
  );
}

interface Entry {
  work: string;
  line: number;
  named: string[];
  bare: boolean;
}

function entriesIn({ text }: Page): Entry[] {
  return text.split("\n").flatMap((line, at) => {
    const work = ENTRY.exec(line)?.[1];
    const named = [...line.matchAll(TICKED)]
      .filter(({ 1: name }) => PAGE_NAME.test(name))
      .map(({ 1: name }) => posix.join("docs", name));
    return work === undefined
      ? []
      : [{ work, line: at + 1, named, bare: BARE_FOLDERS.some((folder) => line.includes(folder)) }];
  });
}

function citingIn(works: string[], pages: Page[]): Map<string, Set<string>> {
  const readings = new Map<string, string[]>();
  for (const work of works) {
    for (const reading of readingsOf(work)) {
      readings.set(reading, [...(readings.get(reading) ?? []), work]);
    }
  }
  const citing = new Map(works.map((work) => [work, new Set<string>()]));
  for (const page of pages) {
    for (const { authors, years } of citedIn(page)) {
      for (const year of years) {
        const said = waysToRead(authors)
          .map((way) => shortened(`${way} ${year}`))
          .find((way) => readings.has(way));
        const found = said === undefined ? [] : (readings.get(said) ?? []);
        const whole = found.filter((work) => shortened(work) === said);
        for (const work of whole.length > 0 ? whole : found) {
          citing.get(work)?.add(page.path);
        }
      }
    }
  }
  return citing;
}

function unplacedWorks(pages: Page[]): Find[] {
  const sources = pages.find(({ path }) => path === SOURCES);
  const entries = sources === undefined ? [] : entriesIn(sources);
  const citing = citingIn(
    entries.map(({ work }) => work),
    pages.filter(({ path }) => path !== SOURCES && !path.startsWith(GENERATED)),
  );
  return entries.flatMap(({ work, line, named, bare }) => {
    const cited = [...(citing.get(work) ?? [])];
    return !bare && named.some((path) => cited.includes(path))
      ? []
      : [
          {
            path: SOURCES,
            line,
            says: `${work}: cited on ${cited.length > 0 ? cited.join(", ") : "no page"}`,
          },
        ];
  });
}

function knownLines(text: string): string[] {
  let within = 0;
  return text.split("\n").map((line) => {
    const heading = HEADING.exec(line)?.[1].length;
    if (heading !== undefined && (within === 0 || heading <= within)) {
      within = KNOWN_WRONG.test(line) ? heading : 0;
      return "";
    }
    return within > 0 ? line : "";
  });
}

function issuesUnderKnown({ path, text }: Page): Find[] {
  return findsOf({ path, text: knownLines(text).join("\n") }, ISSUE);
}

function tooLong({ path, text }: Page, { pageBytes }: Limits): Find[] {
  const bytes = Buffer.byteLength(text);
  return bytes > pageBytes ? [{ path, line: 1, says: `${bytes} bytes, over ${pageBytes}` }] : [];
}

function longLines({ path, text }: Page, { lineCharacters }: Limits): Find[] {
  return text.split("\n").flatMap((line, at) =>
    line.length > lineCharacters
      ? [
          {
            path,
            line: at + 1,
            says: `${line.length} characters, over ${lineCharacters}: ${line.slice(0, AROUND)}…`,
          },
        ]
      : [],
  );
}

function notIndexed(pages: Page[]): Find[] {
  return TOPICS.flatMap((folder) => {
    const index = `${folder}index.md`;
    const text = pages.find(({ path }) => path === index)?.text ?? "";
    const linked = new Set([...text.matchAll(LINK)].map(({ 1: to }) => posix.join(folder, to)));
    return pages
      .filter(({ path }) => path.startsWith(folder) && path !== index && !linked.has(path))
      .map(({ path }) => ({ path, line: 1, says: "not in the index" }));
  });
}

export function worksIn(sources: string): Set<string> {
  return new Set(
    sources.split("\n").flatMap((line) => {
      const work = ENTRY.exec(line)?.[1];
      return work === undefined ? [] : readingsOf(work);
    }),
  );
}

export function namesIn(code: string): string[] {
  return code.match(/[A-Za-z_$][A-Za-z0-9_$]*/g) ?? [];
}

export function valuesIn(code: string): [string, number][] {
  return [
    ...code.matchAll(
      /^(?:export )?const ([A-Z][A-Z0-9_]*)(?:: number)? = (-?\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?);/gm,
    ),
  ].map(({ 1: name, 2: value }) => [name, Number(value.replaceAll("_", ""))]);
}

export function judged(pages: Page[], known: Known, limits: Limits): Found {
  const texts = pages.map(bare);
  const topics = texts.filter(onTopic);
  const marks = topics.filter(({ path }) => !INDEXES.includes(path));
  return {
    link: texts.flatMap((page) => brokenLinks(page, known)),
    index: notIndexed(texts),
    size: topics.flatMap((page) => tooLong(page, limits)),
    line: topics.flatMap((page) => longLines(page, limits)),
    name: texts.flatMap((page) => unknownNames(page, known)),
    value: texts.flatMap((page) => wrongValues(page, known)),
    citation: topics.flatMap((page) => unlistedWorks(page, known)),
    place: unplacedWorks(texts),
    count: topics.flatMap((page) => findsOf(page, COUNTED)),
    seed: [
      ...texts.filter(written).flatMap((page) => findsOf(page, SEEDED)),
      ...topics.flatMap((page) => findsOf(page, SEEDS_SPANNED)),
    ],
    known: texts.filter(written).flatMap(issuesUnderKnown),
    history: topics.flatMap((page) => findsOf(page, HISTORY)),
    chosen: marks.flatMap((page) => findsOf(page, CHOSEN)),
    unchecked: marks.flatMap((page) => findsOf(page, UNCHECKED)),
  };
}

export function countsOf(found: Found): Counts {
  return Object.fromEntries(RULE_NAMES.map((name) => [name, found[name].length])) as Counts;
}

export function broken(found: Counts, allowed: Allowed): Ratchet[] {
  return RATCHETS.filter((name) => found[name] > allowed[name]);
}

export function lowered(found: Counts, allowed: Allowed): Allowed {
  return Object.fromEntries(
    RATCHETS.map((name) => [name, Math.min(found[name], allowed[name])]),
  ) as Allowed;
}

export function freshOf(now: Find[], then: Find[]): Find[] {
  const key = ({ path, says }: Find) => `${path}\n${says.replace(/^\d+ /, "")}`;
  const left = new Map<string, number>();
  for (const find of then) {
    left.set(key(find), (left.get(key(find)) ?? 0) + 1);
  }
  return now.filter((find) => {
    const times = left.get(key(find)) ?? 0;
    left.set(key(find), times - 1);
    return times <= 0;
  });
}
