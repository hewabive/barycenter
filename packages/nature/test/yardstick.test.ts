import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { targetsOf } from "../forming/rows.ts";
import { starTargetsOf } from "../forming/stars.ts";
import type { Bound, Golden } from "../gate/compare.ts";
import { ASTRONOMICAL_UNIT, EARTH_RADIUS } from "../src/physics.ts";
import { metOf } from "../yardstick/air.ts";
import {
  answersIn,
  type Body,
  crossedOf,
  hostNamed,
  powerOf,
  sealedLine,
  sealedSheet,
  type Tallied,
  talliedOf,
} from "../yardstick/held.ts";
import { type Entry, FLOORS, LIST } from "../yardstick/list.ts";
import { ASKS } from "../yardstick/sheet.ts";
import {
  boardOf,
  floorLine,
  freeLine,
  linesOf,
  type Sheets,
  unsureLine,
} from "../yardstick/table.ts";

const SOURCES = new URL("../../../docs/sources.md", import.meta.url);
const REGIONS = new URL("../../../docs/nature/disk-regions.md", import.meta.url);
const BIRTH = new URL("../../../docs/nature/disk-birth.md", import.meta.url);
const END = new URL("../../../docs/nature/disk-end.md", import.meta.url);
const LIGHT = new URL("../../../docs/nature/disk-light.md", import.meta.url);
const GAS = new URL("../../../docs/nature/disk-gas.md", import.meta.url);
const NATURE = new URL("../", import.meta.url);
const textOf = (path: string) => readFileSync(new URL(path, NATURE), "utf8");

const FORMING = [
  "| Row | Ours | σ | Theirs | Their error | Bound | Where | Tag | Issue | What is counted |",
  "| --- | ---: | ---: | ---: | --- | --- | --- | --- | --- | --- |",
  "| `low` | 9 | 0.1 | 1 | ×0.9 to ×1.2, a work | 0.5 to 2 | out | beside | — | cores |",
  "| `lower` | 20 | 0.1 | 1 | ×0.9 to ×1.2, a work | 0.5 to 2 | out | beside | — | cores |",
  "| `high` | 9 | 0.1 | 1 |  | 0.5 to 2 | out | beside | — | P(I|O) of giants |",
  "| `mass` | 1.1 | 0.1 | 1 |  | 0.5 to 2 | within | beside | — | the outer heavier |",
  "| `none` | 0.1 | 0.01 | 0, under 0.05 |  | 0 to 0.05 | near | beside | — | none seen |",
].join("\n");
const SHEETS: Sheets = {
  forming: FORMING,
  stars: "",
  census: [
    "| Row | Number | Of | What is counted |",
    "| --- | ---: | ---: | --- |",
    "| `many` | 1 000 |  | stars |",
    "| `few` | 0 | 1 000 `many` | planets |",
  ].join("\n"),
  regions: [
    "| Row | Age read | Ours there | Ages of the work | Ours over them | Counted | Ours over counted | Over the ages | As many until | At the age read | Over the ages |",
    "| --- | ---: | ---: | --- | --- | --- | ---: | --- | ---: | --- | --- |",
    "| `cluster-trapezium` | 1.5 | 0.14 | 0.3 to 2.7 | 0.90 to 0.85 | 0.10 ± 0.01 | 1.40 | 9.00 to 8.50 | 0.6 | within | out |",
  ].join("\n"),
  solar: "",
  page: [
    "| Suns | smooth |",
    "| ---- | ------ |",
    "| 0.2  | 0.1    |",
    "",
    "| Suns | together at 1, 2, 3 My | scatter       | by carbon at 1, 2, 3 My | scatter by carbon | unseen at 1, 2, 3 My | unseen by carbon at 1, 2, 3 My |",
    "| ---- | ---------------------- | ------------- | ----------------------- | ----------------- | -------------------- | ------------------------------ |",
    "| 0.2  | 0.4, 0.01, 0.002       | 0.6, 0.6, 0.6 | 0.5, 0.02, 0.002        | 0.6, 0.6, 0.6     | 0.1, 0.9, 0.9        | 0, 0.4, 0.8                    |",
    "| 0.5  | 0.1, 0.02, 0.002       | 0.6, 0.6, 0.6 | 1, 0.2, 0.02            | 0.6, 0.6, 0.6     | 0.1, 0.9, 0.9        | 0, 0.7, 0.8                    |",
    "| 1    | 0.1, 0.02, 9           | 0.6, 0.6, 0.6 | 0.1, 0.02, 9            | 0.6, 0.6, 0.6     | 0, 0.9, 0.9          | 0, 0, 0.8                      |",
  ].join("\n"),
  gas: [
    "| Falling | ours | error |",
    "| ------- | ---- | ----- |",
    "| dim     | 0.1  | 0.02  |",
    "| lit     | 9    | 0.02  |",
  ].join("\n"),
  given: [
    "| In given disks | ours over theirs | scatter | least to most | by carbon | scatter by carbon |",
    "| -------------- | ---------------- | ------- | ------------- | --------- | ----------------- |",
    "| dim            | 0.1              | 0.2     | 0.05 to 0.3   | 0.9       | 0.2               |",
    "| dark           | 0.01             | 0.2     | 0.005 to 0.03 | 0.02      | 0.2               |",
    "| torn           | 0.2              | 1       | 0.001 to 9    | 0.3       | 1                 |",
    "| deep           | 9                | 0.1     | 5 to 20       | —         | —                 |",
  ].join("\n"),
  birth: [
    "| Young disks | counted | ours by clocks 1, 2 | scatter  | by carbon by clocks 1, 2 | scatter by carbon |",
    "| ----------- | ------- | ------------------- | -------- | ------------------------ | ----------------- |",
    "| dim, mJy    | 10      | 1, 2                | 0.6, 0.6 | 12, 30                   | 0.6, 0.6          |",
    "| soon, mJy   | 10      | 90, 12              | 0.6, 0.6 | 400, 90                  | 0.6, 0.6          |",
    "| lit, mJy    | 10      | 90, 80              | 0.6, 0.6 | 400, 300                 | 0.6, 0.6          |",
    "| bare, mJy   | 10      | 90, 80              |          | 400, 300                 | 0.6, 0.6          |",
  ].join("\n"),
  end: [
    "| Fall       | counted | ours over 2, 3 My | error    | by carbon over 2, 3 My | error by carbon |",
    "| ---------- | ------- | ----------------- | -------- | ---------------------- | --------------- |",
    "| far, times | 10      | 90, 400           | 0.1, 0.1 | 40, 90                 | 0.1, 0.1        |",
    "| wide, times | 10     | 90, 400           | 0.1, 0.1 | 40, 90                 | 0.4, 0.1        |",
  ].join("\n"),
  met: new Map([["a planet", true]]),
};
const entryOf = (id: string, floor: number, more: Partial<Entry> = {}): Entry => ({
  id,
  floor,
  asks: "population",
  grade: "A",
  why: "a count",
  works: [],
  ours: { sheet: "forming", row: id },
  ...more,
});
const verdictsOf = (list: Entry[]) =>
  Object.fromEntries(boardOf(list, SHEETS).rows.map(({ entry, verdict }) => [entry.id, verdict]));

test("every row of a forming sheet and of the regions has one entry in the list, and no name stands twice", () => {
  const listed = (sheet: string) =>
    LIST.flatMap(({ ours }) => (ours.sheet === sheet && "row" in ours ? [ours.row] : [])).sort();
  const named = (rows: { id: string }[]) => rows.map(({ id }) => id).sort();
  assert.deepEqual(listed("forming"), named(targetsOf([0])));
  assert.deepEqual(listed("stars"), named(starTargetsOf([0])));
  assert.deepEqual(listed("regions"), named(ASKS));
  const names = LIST.map(({ id }) => id);
  assert.equal(new Set(names).size, names.length);
  assert.ok(LIST.every(({ floor }) => FLOORS[floor - 1] !== undefined));
});

test("every constant a measurement is spent on stands in its file, and every work in the sources", () => {
  const sources = readFileSync(SOURCES, "utf8");
  for (const { id, works, spent = [] } of LIST) {
    for (const work of works) {
      assert.ok(sources.includes(`- **${work}.**`), `${id}: ${work}`);
    }
    for (const { constant, file } of spent) {
      const text = textOf(file);
      assert.match(text, new RegExp(`\\b${constant}\\b`), `${id}: ${file}`);
    }
  }
});

test("a held-out row tells no value in the open table, and its sealed line tells only a number of rows", () => {
  const held = LIST.filter((entry) => entry.held);
  assert.equal(held.length, 5);
  const { rows } = boardOf(held, SHEETS);
  assert.ok(rows.every(({ ours, theirs, factor }) => `${ours}${theirs}${factor}` === "——null"));
  assert.ok(rows.every(({ verdict }) => verdict === "held out"));
  const answer = {
    id: "leans",
    what: "pairs",
    theirs: { value: 0.187, low: 0.15, high: 0.224 },
    ours: { value: 0.4321, scatter: 0.1 },
    where: "near" as const,
  };
  assert.match(sealedSheet("Made.", [answer]), /\| 0\.432 ± 0\.0432 \| 2\.31 \| near \|/);
  assert.equal(sealedLine("sealed/yardstick.md", [answer]), "sealed/yardstick.md: 1 held-out rows");
});

test("a count by a lens says that it is made toward the middle of the Galaxy", () => {
  for (const id of ["lenses-cold", "free", "free-slope", "free-jupiters"]) {
    assert.match(LIST.find((entry) => entry.id === id)?.why ?? "", /middle of the Galaxy/);
  }
});

test("the lowest floor with a miss is held by its best grade and then its greatest miss, and a population above it is too early", () => {
  const list = [
    entryOf("high", 4),
    entryOf("law", 7, { asks: "law", ours: { sheet: "gate" } }),
    entryOf("low", 3),
    entryOf("lower", 3),
  ];
  const board = boardOf(list, SHEETS);
  assert.deepEqual(verdictsOf(list), {
    low: "out",
    lower: "out",
    high: "too early (`lower`)",
    law: "within",
  });
  assert.equal(
    floorLine(board),
    "The lowest floor with a miss of grade A or B is 3, growth of cores, held by `lower` of grade A; out there too: `low`.",
  );
  assert.match(linesOf(board).join("\n"), /\| 3 growth of cores \| `low` \|.* \| 9 \| out \|/);
  const graded = boardOf([list[2], { ...list[3], grade: "B" }], SHEETS);
  assert.equal(graded.holder?.entry.id, "low");
});

test("a row that is spent, of grade C or D, or not alike holds no floor", () => {
  const spent = [{ constant: "GAPS", file: "src/dust.ts", how: "chosen by it" }];
  const list = [
    entryOf("low", 1, { spent }),
    entryOf("lower", 2, { spent: [{ ...spent[0], part: true }] }),
    entryOf("high", 3, { grade: "C" }),
    entryOf("none", 4, { grade: "D" }),
    entryOf("mass", 5, { ours: { sheet: "forming", row: "mass", unlike: "outer heavier" } }),
  ];
  const looked = boardOf([entryOf("low", 1, { looked: "ours were counted first" })], SHEETS);
  assert.deepEqual([looked.floor, looked.rows[0].verdict], [null, "spent"]);
  assert.match(
    linesOf(looked).join("\n"),
    /looked at before it was a row: ours were counted first/,
  );
  assert.equal(boardOf(list, SHEETS).floor, null);
  assert.equal(
    freeLine(boardOf([...list, entryOf("low", 1)], SHEETS)),
    "Spent on nothing, so free to judge, of the rows of grade A or B counted beside ours: 1 of 2 of 1 star and cloud, 0 of 1 of 2 disk.",
  );
  assert.deepEqual(verdictsOf(list), {
    low: "spent",
    lower: "spent in part",
    high: "out",
    none: "not judged",
    mass: "not alike",
  });
});

test("a region whose stars are not alike is told with its factor, is not judged and holds no floor", () => {
  const unlike = entryOf("unlike", 2, {
    ours: { sheet: "regions", row: "cluster-trapezium", unlike: true },
  });
  const { floor, rows } = boardOf([unlike], SHEETS);
  assert.equal(floor, null);
  assert.deepEqual([rows[0].verdict, rows[0].factor], ["not alike", 1.4]);
  const alike = entryOf("alike", 2, { ours: { sheet: "regions", row: "cluster-trapezium" } });
  assert.equal(boardOf([alike], SHEETS).floor, 2);
});

const dust = (row: string, ages: [number, number] = [1, 2]): Entry =>
  entryOf(row, 2, {
    ours: { sheet: "page", row, theirs: { value: 1.2, low: 0.8, high: 1.8 }, ages },
  });
const light = (row: string): Entry =>
  entryOf(row, 2, { ours: { sheet: "birth", row, theirs: { value: 10, low: 8, high: 12.5 } } });

test("the dust told on a page is out only when it is out at every age of the work, and an age past them does not count", () => {
  const { rows } = boardOf([dust("0.2"), dust("1")], SHEETS);
  assert.deepEqual(
    rows.map(({ verdict }) => verdict),
    ["near", "out"],
  );
  assert.match(rows[0].ours, /^0\.4 at 1, 0\.01 at 2 million years/);
  const older = boardOf([dust("0.2", [2, 3]), dust("1", [2, 3])], SHEETS);
  assert.deepEqual(
    older.rows.map(({ verdict }) => verdict),
    ["out", "within"],
  );
  assert.match(older.rows[1].ours, /^0\.02 at 2, 9 at 3 million years/);
});

test("the share of disks under the reach of a survey is out only by both makes of grains at every age of the work, and stands beside a count of none", () => {
  const unseen = (row: string, theirs: { value: number; low: number; high: number }): Entry =>
    entryOf(row, 2, { ours: { sheet: "page", row, theirs, ages: [2, 3], among: 15 } });
  const none = { value: 0, low: 0, high: 0.2 };
  const { rows } = boardOf(
    [unseen("0.2", { value: 0.3, low: 0.2, high: 0.45 }), unseen("0.5", none), unseen("1", none)],
    SHEETS,
  );
  assert.deepEqual(
    rows.map(({ verdict }) => verdict),
    ["within", "out", "within"],
  );
  assert.match(rows[0].theirs, /of 15 disks$/);
  assert.match(rows[2].ours, /^0\.9 at 2, 0\.9 at 3 million years, with amorphous carbon 0 at 2,/);
  assert.throws(
    () =>
      boardOf([unseen("0.5", none)], { ...SHEETS, page: SHEETS.page.replaceAll("unseen", "dim") }),
    /unseen/,
  );
});

test("what is read by its light is out only when it is out by both makes of grains and by both clocks, and tells both factors", () => {
  const list = [
    dust("0.5"),
    dust("0.5", [2, 3]),
    light("dim, mJy"),
    light("lit, mJy"),
    light("soon, mJy"),
  ];
  const board = boardOf(list, SHEETS);
  assert.deepEqual(
    board.rows.map(({ verdict }) => verdict),
    ["within", "out", "within", "out", "within"],
  );
  assert.match(
    board.rows[3].ours,
    /^90 by clock 1, 80 by clock 2, with amorphous carbon 400 by clock 1, 300 by clock 2,/,
  );
  const table = linesOf(board).join("\n");
  for (const told of [
    "0.0833 or 0.833 (0.0167 to 0.833)",
    "0.1 or 1.2 (0.1 to 3)",
    "9 or 40 (8 to 40)",
  ]) {
    assert.ok(table.includes(`| ${told} |`), told);
  }
  assert.throws(() => boardOf([light("bare, mJy")], SHEETS), /scatter/);
});

test("the fall of the light of disks is judged by the error the page tells beside it", () => {
  const list = ["far, times", "wide, times"].map((row) =>
    entryOf(row, 2, { ours: { sheet: "end", row, theirs: { value: 10, low: 8, high: 12.5 } } }),
  );
  const { rows } = boardOf(list, SHEETS);
  assert.deepEqual(
    rows.map(({ verdict }) => verdict),
    ["out", "near"],
  );
  assert.match(rows[0].ours, /^90 over 2 million years, 400 over 3 million years, with amorphous/);
});

test("a known disk is judged by the middle of its places against the scatter among them, out only by every make of grains it is read with, and tells its least and most", () => {
  const list = (["dim", "dark", "torn", "deep"] as const).map((row) =>
    entryOf(row, 2, {
      asks: "law",
      ours: {
        sheet: "given",
        row,
        measured: "a light",
        places: 7,
        makes: row === "deep" ? 1 : 2,
        error: [0.9, 1.1],
      },
    }),
  );
  const { rows } = boardOf(list, SHEETS);
  assert.deepEqual(
    rows.map(({ verdict }) => verdict),
    ["within", "out", "near", "out"],
  );
  assert.deepEqual(
    rows.map(({ factor, beside }) => [factor, beside]),
    [
      [0.1, 0.9],
      [0.01, 0.02],
      [0.2, 0.3],
      [9, undefined],
    ],
  );
  assert.deepEqual(rows[2].span, [0.001, 9]);
});

test("the light of falling gas is read on the page of the gas and judged by its middle, and the page tells every row of it", () => {
  const theirs = { value: 1, low: 0.9, high: 1.1 };
  const lit = (row: string) => entryOf(row, 2, { ours: { sheet: "gas", row, theirs } });
  assert.deepEqual(verdictsOf([lit("dim"), lit("lit")]), { dim: "out", lit: "out" });
  assert.equal(boardOf([lit("lit")], SHEETS).rows[0].factor, 9);
  const { rows } = boardOf(
    LIST.filter(({ ours }) => ours.sheet === "gas"),
    { ...SHEETS, gas: readFileSync(GAS, "utf8") },
  );
  assert.deepEqual(
    rows.map(({ entry: { ours }, factor }) => ["row" in ours && ours.row, (factor ?? 0) > 0]),
    [
      ["0.2 to 0.4", true],
      ["0.4 to 0.8", true],
      ["0.7 to 1.4", true],
    ],
  );
});

test("the pages of the regions, of the birth, of the end and of given disks tell what stands in the list, by both makes of grains", () => {
  const pages = {
    page: readFileSync(REGIONS, "utf8"),
    birth: readFileSync(BIRTH, "utf8"),
    end: readFileSync(END, "utf8"),
    given: readFileSync(LIGHT, "utf8"),
  };
  const { rows } = boardOf(
    LIST.filter(({ ours }) => ["page", "birth", "end", "given"].includes(ours.sheet)),
    { ...SHEETS, ...pages },
  );
  assert.equal(rows.length, 31);
  assert.ok(
    rows.every(
      ({ entry: { ours }, factor, beside = -1 }) =>
        (factor ?? 0) > 0 && beside >= 0 === !(ours.sheet === "given" && ours.makes === 1),
    ),
  );
  for (const { ours } of LIST) {
    if (ours.sheet === "birth" || ours.sheet === "end") {
      const counted = pages[ours.sheet]
        .split("\n")
        .find((line) => line.startsWith(`| ${ours.row} `));
      assert.equal(Number(counted?.split("|")[2]), ours.theirs.value, ours.row);
    }
  }
});

test("a widened error, a bound and a count of none are judged as they are", () => {
  const whole = { value: 1, low: 0.5, high: 8 };
  const census = (theirs: typeof whole): Entry["ours"] => ({
    sheet: "census",
    hits: "few",
    of: "many",
    theirs,
  });
  const list = [
    entryOf("low", 3, { ours: { sheet: "forming", row: "low", whole } }),
    entryOf("none", 3),
    entryOf("few", 3, { ours: census({ value: 0.09, low: 0.05, high: 0.14 }) }),
    entryOf("rare", 3, { ours: census({ value: 0.004, low: 0.002, high: 0.006 }) }),
  ];
  assert.deepEqual(verdictsOf(list), {
    low: "near",
    none: "near",
    few: "out",
    rare: "near, unsure none counted",
  });
  const [, none] = boardOf(list, SHEETS).rows;
  assert.equal(none.factor, 2);
});

test("an unsure row holds its floor as any row that is out, says so beside its verdict, and is only counted while too early", () => {
  const unsure = (sheet: string, row: string, chance: string) =>
    sheet
      .split("\n")
      .map((line) =>
        line.startsWith(`| \`${row}\``) ? line.replace(" out |", ` out, unsure ${chance} |`) : line,
      )
      .join("\n");
  const forming = unsure(unsure(FORMING, "lower", "60 %"), "high", "80 %");
  const board = boardOf([entryOf("low", 3), entryOf("lower", 3), entryOf("high", 4)], {
    ...SHEETS,
    forming,
  });
  assert.deepEqual(
    board.rows.map(({ verdict }) => verdict),
    ["out", "out, unsure 60 %", "too early (`lower`)"],
  );
  assert.match(floorLine(board), /held by `lower` of grade A, unsure 60 %; out there too: `low`/);
  assert.match(
    unsureLine(board),
    /of the 2 judged here 1 is unsure, `lower`; of the 1 too early to judge 1 would be\./,
  );
});

test("a system like ours is told as possible once a forming sheet counts it", () => {
  const like = entryOf("like", 5, { asks: "possible", ours: { sheet: "like" } });
  const toldBy = (forming: string) => boardOf([like], { ...SHEETS, forming }).rows[0];
  assert.match(toldBy("").verdict, /^not counted/);
  const line = (share: string) =>
    `- Like the Solar System, of 4000 Suns: 5 % with a giant; ${share} % with all three.`;
  assert.equal(toldBy(line("0.10")).verdict, "within");
  assert.equal(toldBy(line("0.05")).verdict, "within, unsure 86 %");
  assert.equal(toldBy(line("0.00")).verdict, "out, unsure none counted");
});

test("a planet of the gate meets its measured bound when one of its waters does, and a guard is no measurement", () => {
  const air = (most: number, source = "a work"): Bound[] => [{ of: "air", most, source }];
  const golden: Golden = {
    "b 0.01": ["bare", 300, 0],
    "b 0.02": ["thick", 300, 50],
    "c 0.01": ["thick", 300, 50],
    "d 0.01": ["bare", 300, 0],
  };
  const bounds = new Map([
    ["b 0.01", air(1)],
    ["b 0.02", air(1)],
    ["c 0.01", air(1)],
    ["d 0.01", air(1, "guard")],
  ]);
  assert.deepEqual(
    [...metOf(golden, bounds, "guard")],
    [
      ["b", true],
      ["c", false],
    ],
  );
});

const bodyAt = (au: number, more: Partial<Body> = {}): Body => ({
  orbit: au * ASTRONOMICAL_UNIT,
  stretch: 0,
  tilt: 0,
  node: 0,
  radius: 2.5 * EARTH_RADIUS,
  ...more,
});

test("the inner of two planets in one plane takes longer to cross for its orbit, and planets that lean apart part evenly", () => {
  const flat = [0.06, 0.12];
  const summed = (tilt: number) =>
    Array.from({ length: 200 }, (_, seed) =>
      crossedOf(
        flat.map((au, at) => bodyAt(au, { tilt: at * tilt })),
        seed,
      ),
    ).reduce((sum, { over, under, wide }) => ({
      over: sum.over + over,
      under: sum.under + under,
      wide: sum.wide + wide,
    }));
  const [plane, leaning] = [summed(0), summed(0.35)];
  assert.ok(plane.over > 0 && plane.under === 0, `${plane.over} ${plane.under}`);
  const uneven = (leaning.over - leaning.under) / (leaning.over + leaning.under);
  assert.ok(Math.abs(uneven) < 0.4, `${uneven}`);
  assert.ok(leaning.wide > 0);
});

test("the rise of a count with iron is found again from stars given it", () => {
  const irons = Array.from({ length: 2000 }, (_, at) => -0.4 + (0.8 * at) / 1999);
  for (const given of [-0.3, 1.6]) {
    const { power, error } = powerOf(
      irons,
      irons.map((iron) => 10 ** (given * iron)),
    );
    assert.ok(Math.abs(power - given) < 1e-6, `${power}`);
    assert.ok(error > 0 && error < 0.1, `${error}`);
  }
});

test("the held-out rows are counted on given planets round each star", () => {
  const sun = hostNamed(1);
  const told = (suns: number, bodies: Body[]): Tallied[] =>
    Array.from({ length: 100 }, (_, seed) =>
      talliedOf(seed % 2 === 0 ? 0.2 : -0.2, bodies, seed, suns === 1 ? sun : hostNamed(suns)),
    );
  const inner = [
    bodyAt(0.05, { radius: 1.2 * EARTH_RADIUS }),
    bodyAt(0.09, { radius: 1.7 * EARTH_RADIUS, tilt: 0.02 }),
    bodyAt(0.2, { radius: 5 * EARTH_RADIUS }),
  ];
  const answers = answersIn(
    new Map([
      [1, told(1, inner)],
      [0.4, told(0.4, inner)],
      [0.6, told(0.6, inner)],
    ]),
  );
  const valuesOf = (id: string) =>
    answers.filter((one) => one.id === id).map(({ ours }) => ours.value);
  assert.equal(valuesOf("iron-small").length, 4);
  assert.ok(Math.abs(valuesOf("iron-small")[0] - 1) < 1e-6);
  assert.deepEqual(valuesOf("red-sizes"), [1]);
  assert.deepEqual(valuesOf("hsu-4"), [0, 1]);
  assert.equal(valuesOf("leans").length, 2);
});
