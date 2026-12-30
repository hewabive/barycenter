import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { totalsOf } from "../bin/totals.ts";
import {
  acceptedOf,
  brokenBy,
  type Cell,
  changeOf,
  compared,
  type Golden,
  MEASURES,
  meets,
  missedBy,
  type Row,
  STANDING,
} from "../gate/compare.ts";
import { type Held, lackOf, WHOLE } from "../gate/pieces.ts";
import {
  BARE_GUARD,
  boundsOf,
  GUARDED,
  keptOf,
  REACHED,
  REACHED_KEPT,
  turnsOf,
  UNREACHED,
} from "../gate/rows.ts";
import { besideOf, heldAfter, type Parted, partsOf, turnedBeyond } from "../gate/steps.ts";
import type { Surface } from "../src/types.ts";

const SEA: Cell[] = ["sea world", 288, 1, 0.8, 0.0004, 0.2, 0.01, 0.6, 0.05, 2e-6];
const GOLDEN: Golden = { sea: SEA };

function rowOf(change: Partial<Record<(typeof MEASURES)[number], number>>, kind = SEA[0]): Row {
  const cells = STANDING.map((measure, at) => change[measure] ?? SEA[1 + at]);
  return { name: "sea", cells: [kind, ...cells] };
}

test("the parts of the gate are judged only when they hold every system and group once, laid by the tree judged", () => {
  const [key, node] = ["0123", "v1.2.3"];
  const partWith = (names: string[], change: Partial<Held> = {}): Held => ({
    key,
    node,
    seconds: 9,
    pieces: names.map((name) => ({ name, seconds: 1, told: new Uint8Array() })),
    ...change,
  });
  const [one, other] = [WHOLE.slice(0, 300), WHOLE.slice(300)];
  const lack = (...parts: Held[]) => lackOf(parts, key, node);
  assert.equal(lack(partWith(one), partWith(other)), null);
  assert.equal(
    lack(partWith(one), partWith(other.slice(1))),
    `pieces missing: 1 of ${WHOLE.length}, ${other[0]}`,
  );
  assert.equal(
    lack(partWith(other)),
    `pieces missing: 300 of ${WHOLE.length}, ${one.slice(0, 5).join(", ")} and 295 more`,
  );
  assert.match(lack() ?? "", new RegExp(`^pieces missing: ${WHOLE.length} of ${WHOLE.length}, `));
  assert.equal(lack(partWith(one), partWith(other), partWith([one[0]])), "pieces held twice: 1");
  for (const change of [{ key: "4567" }, { node: "v1.2.4" }]) {
    assert.equal(
      lack(partWith(one), partWith(other, change)),
      "parts laid by another tree or Node: 1 of 2",
    );
  }
});

test("a row within its tolerance has not moved", () => {
  assert.deepEqual(compared([rowOf({})], GOLDEN), []);
  assert.deepEqual(compared([rowOf({ heat: 293, dioxide: 0.00047, air: 0.84 })], GOLDEN), []);
  assert.deepEqual(compared([rowOf({ ice: 0.059, open: 0.51 })], GOLDEN), []);
});

test("a row moves by its temperature, a gas, its ice or its kind", () => {
  const moved = compared([rowOf({ heat: 294, dioxide: 0.00049, ice: 0.061 })], GOLDEN);
  assert.deepEqual(moved, [
    { row: "sea", of: "heat", old: 288, now: 294 },
    { row: "sea", of: "dioxide", old: 0.0004, now: 0.00049 },
    { row: "sea", of: "ice", old: 0.05, now: 0.061 },
  ]);
  const turned = compared([rowOf({}, "ocean world")], GOLDEN);
  assert.deepEqual(turned, [{ row: "sea", of: "kind", old: "sea world", now: "ocean world" }]);
});

test("a change is told in percent of a temperature and as a factor of a gas", () => {
  assert.equal(changeOf("heat", 200, 203), "+1.5%");
  assert.equal(changeOf("heat", 200, 200), "=");
  assert.equal(changeOf("dioxide", 0.0004, 0.0008), "x2");
  assert.equal(changeOf("dioxide", 0, 5e-6), "=");
  assert.equal(changeOf("open", 0.5, 0.25), "x0.5");
  assert.equal(changeOf("heat", "none", 200), "other");
});

test("a trace of gas or of ice counts as none", () => {
  const bare: Golden = { sea: ["barren world", 270, 0, 0, 0, 0, 0, 0, 0, 0] };
  const held = (dioxide: number, ice: number): Row => ({
    name: "sea",
    cells: ["barren world", 270, 0, 0, dioxide, 0, 0, 0, ice, 0],
  });
  assert.deepEqual(compared([held(1e-5, 0.02)], bare), []);
  assert.deepEqual(
    compared([held(2e-5, 0.03)], bare).map(({ of }) => of),
    ["dioxide", "ice"],
  );
});

test("a row can say its own tolerance", () => {
  const loose = { ...rowOf({ heat: 300, dioxide: 0.0008 }), tolerance: { heat: 0.1, factor: 3 } };
  assert.deepEqual(compared([loose], GOLDEN), []);
});

test("a row that is new, gone or without its body has moved", () => {
  const other: Row = { ...rowOf({}), name: "other" };
  assert.deepEqual(compared([other], GOLDEN), [
    { row: "other", of: "row", old: null, now: "sea world" },
    { row: "sea", of: "row", old: "sea world", now: null },
  ]);
  const lost = compared([{ name: "sea", cells: ["no such body"] }], GOLDEN);
  assert.equal(lost.length, SEA.length);
});

test("a hash is compared as it stands", () => {
  const golden: Golden = { sketches: ["a1"] };
  assert.deepEqual(compared([{ name: "sketches", cells: ["a1"] }], golden), []);
  assert.equal(compared([{ name: "sketches", cells: ["a2"] }], golden).length, 1);
});

test("a bound holds its ends and fails a row without a body", () => {
  const bounds = [{ of: "heat" as const, least: 285, most: 291, source: "measured" }];
  assert.deepEqual(brokenBy([{ ...rowOf({ heat: 291 }), bounds }]), []);
  const broken = brokenBy([
    { ...rowOf({ heat: 284.9 }), bounds },
    { name: "lost", cells: ["no such body"], bounds },
  ]);
  assert.deepEqual(
    broken.map(({ row, now }) => [row, now]),
    [
      ["sea", 284.9],
      ["lost", null],
    ],
  );
});

test("a bound marked missed is a known miss while its row does not meet it, and breaks once met or with no body", () => {
  const bounds = [
    { of: "heat" as const, least: 285, most: 291, source: "measured", missed: "#1" as const },
  ];
  const out = { ...rowOf({ heat: 284.9 }), bounds };
  const met = { ...rowOf({ heat: 291 }), bounds };
  const lost = { name: "lost", cells: ["no such body"], bounds };
  assert.deepEqual(brokenBy([out]), []);
  assert.deepEqual(
    missedBy([out, met, lost]).map(({ row, now }) => [row, now]),
    [["sea", 284.9]],
  );
  assert.deepEqual(
    brokenBy([met, lost]).map(({ row, now }) => [row, now]),
    [
      ["sea", 291],
      ["lost", null],
    ],
  );
});

test("a bound marked missed names its issue", () => {
  for (const group of ["measured", "solar", "venus", "twins"] as const) {
    for (const [name, bounds] of boundsOf(group)) {
      for (const { of, missed } of bounds) {
        assert.ok(missed === undefined || /^#[1-9]\d*$/.test(missed), `${group} ${name}, ${of}`);
      }
    }
  }
});

test("what is accepted takes rows that moved and keeps the values of those that did not", () => {
  const drifted = rowOf({ heat: 289 });
  const fresh: Row = { ...rowOf({ heat: 300 }), name: "fresh" };
  const golden = { sea: SEA, gone: SEA };
  assert.deepEqual(acceptedOf([drifted, fresh], golden), { sea: SEA, fresh: fresh.cells });
});

test("a body that freezes and thaws is told by its last five turns, however long the steps that passed them", () => {
  const million = 3.15576e13;
  const step = (since: number, warm: number | null) => ({
    ...({} as Surface),
    since: since * million,
    ...(warm === null
      ? {}
      : {
          cycling: true,
          turns: {
            warm,
            period: 10 * million,
            dioxide: { froze: 1000, thawed: 25000 },
            drawn: { land: 0, sea: 0 },
          },
        }),
  });
  const told = [10, 0.1, 0.01, 0.25];
  const nearTold = (past: Surface[]) => {
    const turns = turnsOf(past) ?? [];
    assert.equal(turns.length, told.length);
    turns.forEach((value, at) => {
      assert.ok(Math.abs(value / told[at] - 1) < 1e-3, `${value} for ${told[at]}`);
    });
  };
  nearTold([step(100, null), step(160, 0.1)]);
  nearTold([step(90, null), step(100, 0.9), step(135, 0.1), step(140, 0), step(160, 0.125)]);
  nearTold([step(155, null), step(157, 0.2), step(159, 0)]);
  assert.equal(turnsOf([step(100, 0.1), step(160, null)]), null);
  assert.equal(turnsOf([]), null);
});

test("a row of turns moves by their period, their open share, the gas at either end or as they cease, and not by the state of its hour", () => {
  const turns = (period: number, warm: number, froze: number, thawed: number): Row => ({
    name: "sea",
    cells: ["freezes and thaws", ...STANDING.map(() => "turns"), period, warm, froze, thawed],
  });
  const golden = { sea: turns(17, 0.09, 0.01, 0.256).cells };
  assert.deepEqual(compared([turns(20, 0.135, 0.0118, 0.22)], golden), []);
  const moved = compared([turns(21, 0.15, 0.0125, 0.2)], golden);
  assert.deepEqual(
    moved.map(({ of }) => of),
    ["period", "warm", "froze", "thawed"],
  );
  assert.deepEqual(
    partsOf([turns(17, 0.09, 0.01, 0.256)], [turns(17, 0.15, 0.01, 0.256)]).map(({ of, gap }) => [
      of,
      gap,
    ]),
    [["warm", 0.06]],
  );
  assert.ok(compared([rowOf({})], golden).some(({ of }) => of === "kind"));
});

test("the golden rows are whole", () => {
  const url = new URL("../gate/golden.json", import.meta.url);
  const golden = JSON.parse(readFileSync(url, "utf8")) as Record<string, Golden>;
  assert.deepEqual(Object.keys(golden), ["measured", "solar", "venus", "twins", "made", "hash"]);
  for (const rows of Object.values(golden)) {
    for (const [name, cells] of Object.entries(rows)) {
      assert.ok([1, 1 + STANDING.length, 1 + MEASURES.length].includes(cells.length), name);
    }
  }
});

test("a gap between details 1 and 2 is held row by row and measure by measure, rises with a cause alone and is dropped once closed", () => {
  const coarse = [rowOf({})];
  assert.deepEqual(partsOf(coarse, [rowOf({ heat: 290, air: 1.1 })]), []);
  const parts = partsOf(coarse, [rowOf({ heat: 300, oxygen: 0.4 }, "living world")]);
  const gaps = { kind: "sea world to living world", heat: 0.042, oxygen: 2 };
  assert.deepEqual(Object.fromEntries(parts.map(({ of, gap }) => [of, gap])), gaps);
  assert.equal(besideOf("solar", parts, {}).beyond.length, 3);
  assert.deepEqual(turnedBeyond("solar", parts, {}), [
    "solar sea, kind: sea world at detail 1, living world at 2, gap sea world to living world, held none",
  ]);
  assert.throws(() => heldAfter(parts, {}, null), /sea, kind, parts further/);
  const held = heldAfter(parts, {}, "#45");
  assert.deepEqual(held, { sea: { gaps, cause: "#45" } });
  assert.deepEqual(besideOf("solar", parts, held), { beyond: [], slack: [] });
  assert.deepEqual(turnedBeyond("solar", parts, held), []);

  const drifted = partsOf(coarse, [rowOf({ heat: 303, oxygen: 0.42 }, "living world")]);
  assert.deepEqual(besideOf("solar", drifted, held), { beyond: [], slack: [] });
  assert.deepEqual(heldAfter(drifted, held, null), held);

  const other = partsOf(coarse, [rowOf({ heat: 300, oxygen: 0.6, methane: 1e-5 })]);
  const { beyond, slack } = besideOf("solar", other, held);
  assert.deepEqual(beyond, [
    "solar sea, oxygen: 0.2 at detail 1, 0.6 at 2, gap 3, held 2",
    "solar sea, methane: 0.000002 at detail 1, 0.00001 at 2, gap 5, held none",
  ]);
  assert.deepEqual(slack, [
    "solar sea, kind: alike at details 1 and 2, held sea world to living world",
  ]);
  assert.deepEqual(heldAfter(other, held, "#61"), {
    sea: { gaps: { heat: 0.042, oxygen: 3, methane: 5 }, cause: "#61" },
  });
  assert.deepEqual(heldAfter([], held, null), {});
});

test("the quiet form of a comparison keeps every total and tells how many lines of single bodies it leaves out", () => {
  const report = [
    "Between the trees, process layout, seeds 1 to 200:",
    "  detail 1: 1200 bodies on both, 30 on A alone, 31 on B alone",
    "    class: seed 3 Sul, sea world at 288.0 K on A, ice world at 240.0 K on B",
    "    on A alone: seed 4 Orn",
    "  A        3",
    "  raised: detail-heat 12, 10 before: #100",
  ];
  assert.deepEqual(totalsOf(report), [
    report[0],
    report[1],
    ...report.slice(4),
    "2 lines of single bodies left out by --quiet",
  ]);
  assert.deepEqual(totalsOf(report.slice(0, 2)), report.slice(0, 2));
});

test("each gap held between details 1 and 2 is of a row the gate lays and says its cause", () => {
  const read = (name: string) => readFileSync(new URL(name, import.meta.url), "utf8");
  const golden = JSON.parse(read("../gate/golden.json")) as Record<string, Golden>;
  const { parted } = JSON.parse(read("../gate/parted.json")) as { parted: Parted };
  for (const [group, rows] of Object.entries(parted)) {
    for (const [name, { gaps, cause }] of Object.entries(rows)) {
      assert.ok(golden[group]?.[name], `${group} ${name}`);
      assert.ok(cause.trim() !== "" && Object.keys(gaps).length > 0, `${group} ${name}`);
      for (const of of Object.keys(gaps)) {
        assert.ok(["kind", ...MEASURES].includes(of), `${group} ${name}, ${of}`);
      }
    }
  }
});

test("a bound the gate asks is a number it can break", () => {
  for (const group of ["measured", "solar", "venus", "twins"] as const) {
    for (const [name, bounds] of boundsOf(group)) {
      for (const { of, least = 0, most = 0 } of bounds) {
        assert.ok(Number.isFinite(least) && Number.isFinite(most), `${group} ${name}, ${of}`);
      }
    }
  }
});

test("a published bound on a water not known is met by a row, or marked missed with its issue", () => {
  const url = new URL("../gate/golden.json", import.meta.url);
  const golden = JSON.parse(readFileSync(url, "utf8")) as Record<string, Golden>;
  const free = [...boundsOf("venus")].filter(([name]) => name.startsWith("free "));
  const reaching = free.filter(([, bounds]) =>
    bounds.some(({ of, source }) => of === "oxygen" && source.startsWith(REACHED)),
  );
  assert.ok(reaching.length > 0, "no free Venus claims Venus as measured");
  assert.ok(
    reaching.some(([name, bounds]) =>
      bounds.some(
        (bound) =>
          bound.source.startsWith(REACHED) &&
          (bound.missed !== undefined || meets(bound, golden.venus[name])),
      ),
    ),
    "no free Venus is Venus as measured, and none is marked missed",
  );
  for (const [name, bounds] of free) {
    const kept = keptOf(Number(name.split(" ")[1]));
    const inside = kept >= REACHED_KEPT.least && kept <= REACHED_KEPT.most;
    const [oxygen] = bounds.filter(({ of }) => of === "oxygen");
    const said = inside ? [REACHED, GUARDED] : [UNREACHED];
    assert.ok(
      said.some((source) => oxygen.source.startsWith(source)),
      `${name}, ${kept} kept: ${oxygen.source}`,
    );
  }
  const rocks = new Map<string, string[]>();
  for (const [name, bounds] of boundsOf("measured")) {
    const rock = name.slice(0, name.lastIndexOf(" "));
    rocks.set(rock, [...(rocks.get(rock) ?? []), ...bounds.map(({ source }) => source)]);
  }
  for (const [rock, sources] of rocks) {
    assert.ok(
      sources.length === 0 || sources.some((source) => !source.startsWith(BARE_GUARD)),
      `${rock} claims its bare air from no water`,
    );
  }
});
