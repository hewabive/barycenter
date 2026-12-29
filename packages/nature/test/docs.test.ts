import assert from "node:assert/strict";
import { test } from "node:test";
import {
  type Allowed,
  broken,
  comparable,
  countsOf,
  type Found,
  freshOf,
  judged,
  type Known,
  lowered,
  type Page,
  RATCHETS,
  type RuleName,
  valuesIn,
  worksIn,
} from "../docs/rules.ts";

const LIMITS = { pageBytes: 400, lineCharacters: 200 };
const CODE = "export const THIN = 0.13;\nconst PRESSED = 3e4;\nconst COUNTED: number = 1_500;\n";
const SOURCES = [
  "- **Hu and Thomas 2022.** A work.",
  "- **Kite and others 2009.** A work.",
  "- **Johnstone and others 2021a.** A work.",
  "- **Siler, Roe and Armour 2018.** A work.",
  "- **Barr and Bruck Syal 2017.** A work.",
].join("\n");

const KNOWN: Known = {
  files: new Set(["docs", "docs/client.md", "docs/nature/air.md", "packages/nature/src/air.ts"]),
  names: new Set(["airOf", "THIN", "PRESSED"]),
  values: new Map(valuesIn(CODE).map(([name, value]) => [name, [value]])),
  works: worksIn(SOURCES),
};

function foundIn(text: string, index = "- [air](air.md): the air"): Found {
  const pages: Page[] = [
    { path: "docs/nature/index.md", text: index },
    { path: "docs/nature/air.md", text },
  ];
  return judged(pages, KNOWN, LIMITS);
}

function sayings(rule: RuleName, text: string): string[] {
  return foundIn(text)[rule].map(({ says }) => says);
}

function times(rule: RuleName, text: string): number {
  return sayings(rule, text).length;
}

const CLEAN =
  "# Air\n\n- Air is thin (`airOf`, `air.ts`) at 0.13 (`THIN`; Hu and Thomas 2022), as [the client](../client.md) shows.\n";

test("a page in the accepted form breaks no rule", () => {
  assert.deepEqual(countsOf(foundIn(CLEAN)), countsOf(judged([], KNOWN, LIMITS)));
});

test("a link and a page in backticks must lead to a file from the folder of the page", () => {
  assert.deepEqual(sayings("link", "\n[a](../client.md#part) [b](client.md) [c](https://a.b/c)"), [
    "client.md",
  ]);
  assert.deepEqual(sayings("link", "`../client.md`, `docs/client.md` and `client.md`"), [
    "client.md",
  ]);
});

test("the index names every page and no other", () => {
  const { index, link } = foundIn(CLEAN, "- [gone](gone.md): no page");
  assert.deepEqual(
    index.map(({ path }) => path),
    ["docs/nature/air.md"],
  );
  assert.deepEqual(
    link.map(({ path, says }) => [path, says]),
    [["docs/nature/index.md", "gone.md"]],
  );
});

test("a page on what is drawn is held as one on nature, by the index of its own folder", () => {
  const drawn = (index: string) =>
    judged(
      [
        { path: "docs/nature/index.md", text: "- [air](../view/air.md): not its index" },
        { path: "docs/view/index.md", text: index },
        {
          path: "docs/view/air.md",
          text: `${"a".repeat(201)}\n(Moon and others 2011) 3 (unchecked)`,
        },
        { path: "docs/client.md", text: "a".repeat(500) },
      ],
      KNOWN,
      LIMITS,
    );
  const { index, line, citation, size, unchecked } = drawn("# View");
  assert.deepEqual(
    [index, line, citation, unchecked].map((finds) => finds.map(({ path }) => path)),
    [["docs/view/air.md"], ["docs/view/air.md"], ["docs/view/air.md"], ["docs/view/air.md"]],
  );
  assert.equal(size.length, 0);
  assert.equal(drawn("- [air](air.md): the air").index.length, 0);
});

test("a page and a line have a longest length", () => {
  const found = foundIn(`short\n${"a".repeat(201)}\n${"b\n".repeat(120)}`);
  assert.deepEqual(
    found.line.map(({ path, line }) => [path, line]),
    [["docs/nature/air.md", 2]],
  );
  assert.equal(found.size.length, 1);
  assert.equal(times("size", "a".repeat(400)), 0);
});

test("a name of code in backticks must be in a source or be a file", () => {
  const text =
    "`airOf`, `soilOf`, `THIN`, `THICK`, `air.ts`, `src/air.ts`, `soil.ts`, `thin`, `--x`";
  assert.deepEqual(sayings("name", text), ["soilOf", "THICK", "soil.ts"]);
  assert.equal(times("name", "```\n`soilOf`\n```\n"), 0);
});

test("the value beside the name of a constant is that of the source", () => {
  assert.equal(times("value", "0.13 (`THIN`; fit), 1 500 (`COUNTED`) and `THIN` = 0.13"), 0);
  assert.equal(times("value", "under 0.3 bar (`PRESSED`) and 3·10^4 Pa (`PRESSED`)"), 0);
  assert.deepEqual(sayings("value", "0.14 (`THIN`; fit), 1.3 (`THIN`) and 0.4 bar (`PRESSED`)"), [
    "0.14 beside THIN, which is 0.13",
    "1.3 beside THIN, which is 0.13",
    "0.4 beside PRESSED, which is 30000",
  ]);
  const page = {
    path: "docs/nature/air.md",
    text: "0.1 to 0.2 (`THIN`), 0.13 (`THIN`), 7 (`FREE`)",
  };
  assert.deepEqual(
    comparable(page, KNOWN).map(({ said }) => said),
    ["0.13"],
  );
});

test("a cited work must be in the sources", () => {
  const known = [
    "As Hu and Thomas (2022, their figure 4) find (Kite and others 2009; Siler and others 2018).",
    "Barr and Bruck Syal (2017) and, on Mars, Kite and others (2009, 1900 at 0.44).",
  ];
  assert.deepEqual(sayings("citation", known.join(" ")), []);
  assert.deepEqual(
    sayings("citation", "Hu and Thomas (2023), in the year (Moon and others 2011, read) of 2020"),
    ["Hu and Thomas 2023", "Moon and others 2011"],
  );
  assert.deepEqual(sayings("citation", "(Johnstone and others 2021a, 2021b)"), [
    "Johnstone and others 2021b",
  ]);
});

test("an entry of the sources names a page that cites its work, and not the folder alone", () => {
  const entries = [
    ["Hu and Thomas 2022", "Ice, `nature/`."],
    ["Kite and others 2009", "Crust, `nature/air.md`."],
    ["Barr and Bruck Syal 2017", "Blows, `nature/sea.md`."],
    ["Siler, Roe and Armour 2018", "Clouds, `nature/air.md`, and rain, `nature/`."],
    ["Johnstone and others 2021a", "Light, `nature/air.md`."],
    ["Thomas 2022", "Snow, `nature/sea.md`."],
  ];
  const pages: Page[] = [
    {
      path: "docs/sources.md",
      text: entries.map(([work, at]) => `- **${work}.** ${at}`).join("\n"),
    },
    { path: "docs/nature/air.md", text: "(Hu and Thomas 2022; Kite and others 2009)" },
    { path: "docs/nature/sea.md", text: "Siler and others (2018) and Thomas (2022)" },
    { path: "docs/generated/census.md", text: "(Johnstone and others 2021a)" },
  ];
  assert.deepEqual(
    judged(pages, KNOWN, LIMITS).place.map(({ line, says }) => `${line} ${says}`),
    [
      "1 Hu and Thomas 2022: cited on docs/nature/air.md",
      "3 Barr and Bruck Syal 2017: cited on no page",
      "4 Siler, Roe and Armour 2018: cited on docs/nature/sea.md",
      "5 Johnstone and others 2021a: cited on no page",
    ],
  );
});

test("a count over made systems is found and one of a published sample is not", () => {
  const counts = [
    "Over 1500 made systems one in ten.",
    "it is so in 20 000 systems",
    "1 of the 290 bodies with such a store",
    "Of 23 648 bodies 165 change",
    "With those rules 5 systems lose a body",
    "they cross in 42 of seeds 1 to 150",
    "Over the seeds of the census they have the mean −0.03",
  ];
  for (const text of counts) {
    assert.equal(times("count", text), 1, text);
  }
  assert.equal(times("count", "9 of the 43 planets Raymond and others find in 46 groups"), 0);
});

test("a body of a made system named by its seed is found, and seeds that name no body are not", () => {
  const named = [
    "Vimia of seed 39 by up to",
    "Talil (seed 160), 0.41",
    "Sudois (seed 2, at detail 8)",
    "seed 5's moon",
    "up to seed 80",
    "a test on seed 24, where",
    "a todo pins seed 6, which",
    "seed 49 round 0.1 Suns",
    "Nos, seed 5 round a Sun",
    "in 42 of seeds 1 to 150",
    "as seeds 27 and 97 do",
  ];
  for (const text of named) {
    assert.equal(times("seed", text), 1, text);
  }
  const plain = [
    "100 seeds of 0.01 Earths",
    "from the seed of the world",
    "a slow Sun, seed 2.",
    "with 10 or 20 seeds",
    "Seeds stand inside a star",
    "whose place from seed 1 is k",
  ];
  for (const text of plain) {
    assert.equal(times("seed", text), 0, text);
  }
  const elsewhere: [path: string, text: string, found: number][] = [
    ["docs/verify.md", "the sketches of seeds 1 to 100 in one process", 0],
    ["docs/verify.md", "the systems of seeds 1 to 1500", 0],
    ["docs/verify.md", "a todo reads Elras of seed 746", 1],
    ["docs/generated/census.md", "Vimia of seed 39", 0],
    ["README.md", "pnpm match --seed 1", 0],
  ];
  for (const [path, text, found] of elsewhere) {
    assert.equal(judged([{ path, text }], KNOWN, LIMITS).seed.length, found, `${path}: ${text}`);
  }
});

test("what was before is found and the order of events is not", () => {
  const history = [
    "Before, the light was spent twice.",
    "of them, where 352 and 239 did before carbon was kept",
    "to 267 K, where it was 283",
    "it is 48 and was 5 before the bands were uneven",
    "they are drawn as before",
  ];
  for (const text of history) {
    assert.equal(times("history", text), 1, text);
  }
  const events = ["Before a star settles it shrinks.", "what it had at the step before is kept"];
  for (const text of events) {
    assert.equal(times("history", text), 0, text);
  }
});

test("a line under Known wrong names no issue, and a page names one elsewhere", () => {
  const page = [
    "# Air",
    "",
    "- Thin air is held at 0.13 (issue #12); see [air](air.md#3).",
    "",
    "## Known wrong",
    "",
    "- Thin air is too warm by 10 K. Issue #14.",
    "  - Read at 1 bar (issues #15 and #16).",
    "- Thick air is too cold by 3 K.",
    "",
    "### Kept",
    "",
    "- At 2 bar (#17).",
    "",
    "## Left out",
    "",
    "- Ice, issue #18.",
  ].join("\n");
  assert.deepEqual(
    foundIn(page).known.map(({ line }) => line),
    [7, 8, 8, 13],
  );
  assert.equal(
    judged([{ path: "docs/generated/census.md", text: page }], KNOWN, LIMITS).known.length,
    0,
  );
});

test("the marks of numbers without a published origin are counted", () => {
  const { chosen, unchecked } = countsOf(
    foundIn("5 (chosen for play) and 6 (unchecked), 7 (Unchecked)"),
  );
  assert.deepEqual([chosen, unchecked], [1, 2]);
});

test("a ratchet lets a number fall and never rise", () => {
  const all = (number: number) =>
    Object.fromEntries(RATCHETS.map((name) => [name, number])) as Allowed;
  const found = { ...all(3), size: 2, name: 5, chosen: 9, unchecked: 9 };
  assert.deepEqual(broken(found, all(3)), ["name"]);
  assert.deepEqual(lowered(found, all(3)), { ...all(3), size: 2 });
});

test("what is new among finds is told from what was there", () => {
  const find = (line: number, says: string) => ({ path: "docs/nature/air.md", line, says });
  const then = [find(1, "a"), find(2, "700 characters: b")];
  const now = [find(1, "c"), find(4, "a"), find(5, "a"), find(6, "720 characters: b")];
  assert.deepEqual(freshOf(now, then), [now[0], now[2]]);
});
