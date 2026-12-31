import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { SLOW_SECONDS, slowIn, slowLine } from "../bin/bounds.ts";
import {
  BODIES,
  type Costs,
  checkUnitOf,
  costsAfter,
  costsText,
  EMPIRICAL,
  gateSharesOf,
  keptTime,
  kindsOf,
  MATRIX_MOST,
  middleOf,
  packed,
  planOf,
  REGIONS,
  SHARED,
  SHEETS,
  slowSeedsIn,
  TOGETHER,
} from "../bin/jobs.ts";
import { keyedOf, SOLAR, solarRestOf, type Tree, treeNow } from "../bin/keys.ts";
import {
  DIGESTS,
  gateStanding,
  NOT_WHOLE,
  recorded,
  SOLAR_PATH,
  solarStanding,
} from "../bin/records.ts";
import { timesReused } from "../bin/reused.ts";
import { SHEETS as CHECKED, READ, REGIONS_PATH, YARDSTICK_PATH } from "../bin/sheets.ts";
import { groupsFound } from "../bin/tests.ts";
import { groupUnit, partsRecorded, standingNow, unitsAsked } from "../bin/units.ts";
import { WHOLE as PIECES, SKETCHES, SURVEYS } from "../gate/pieces.ts";
import { checkedOf } from "../solar/score.ts";

const COSTS: Costs = { runs: [], seconds: {} };
const SETUP = 20;
const KEY = "0123456789abcdef";
const ROWS = ["measured: 84 rows, 99 bounds, 0 moves, 0 out of bounds"];
const STEPS = "steps: 174 rows at details 1 and 2, 10 apart, 0 gaps beyond those held";
const TIME = "time: 91.0 s for 100 systems";
const WHOLE = [...ROWS, `${DIGESTS}: 3 rows, 0 bounds, 0 moves, 0 out of bounds`, STEPS, TIME];

function standingWith(log: string[]): string {
  const folder = mkdtempSync(join(tmpdir(), "standing-"));
  try {
    recorded("gate", KEY, "pnpm gate", 60, log.join("\n"), "abcdef012345", {}, folder);
    return gateStanding(KEY, folder).line;
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

test("a record of the whole gate stands, and one of the gate without its digests leaves it to run", () => {
  assert.match(standingWith(WHOLE), /^reused: pnpm gate passed on its key 01234567 /);
  for (const short of [
    [...ROWS, STEPS, NOT_WHOLE],
    [...ROWS, STEPS, TIME],
    [...ROWS, STEPS, TIME, NOT_WHOLE],
  ]) {
    assert.equal(standingWith(short), "runs: its record 01234567 has a log that does not hold");
  }
});

test("a record of the solar sheet stands where the sheet held its rows, and not where a row had moved", () => {
  const lineWith = (has: string, want: string) => {
    const folder = mkdtempSync(join(tmpdir(), "standing-"));
    try {
      const log = checkedOf(SOLAR_PATH, has, want).told.join("\n");
      recorded("solar", KEY, "pnpm solar --check", 60, log, "abcdef012345", {}, folder);
      return solarStanding(KEY, folder).line;
    } finally {
      rmSync(folder, { recursive: true, force: true });
    }
  };
  const [one, other] = ["1", "2"].map((heat) => `head\n\n| E1 | Earth | ${heat} |\n`);
  assert.match(lineWith(one, one), /^reused: pnpm solar --check passed on its key 01234567 /);
  assert.equal(lineWith(one, other), "runs: its record 01234567 has a log that does not hold");
});

test("the key of the solar sheet moves with the source, the card and the sheet itself, and never reads the rows held out", () => {
  const reached = ["packages/nature/src/heat.ts", "packages/nature/solar/card.ts"];
  const held = "sealed/solar.md";
  const said = [...reached, held].map((path) => `import "../../../${path}";`).join("\n");
  const files = [...reached, held, SOLAR_PATH].map((path) => [path, "one"] as const);
  const given = (...others: string[]) =>
    treeNow(
      new Map(
        [
          ["packages/nature/bin/solar.ts", said] as const,
          ...files,
          ...others.map((path) => [path, "other"] as const),
        ].map(([path, words]) => [path, Buffer.from(words)]),
      ),
    );
  const now = given();
  assert.ok(now.reachedOf(["packages/nature/bin/solar.ts"]).includes(held));
  const { key, files: keyed } = keyedOf(SOLAR, now);
  assert.ok([...reached, SOLAR_PATH].every((path) => keyed.includes(path)));
  for (const path of [...reached, SOLAR_PATH]) {
    assert.notEqual(keyedOf(SOLAR, given(path)).key, key, path);
  }
  assert.equal(solarRestOf(given(SOLAR_PATH)), solarRestOf(now));
  assert.notEqual(solarRestOf(given(reached[0])), solarRestOf(now));
  assert.equal(keyedOf(SOLAR, given(held)).key, key);
});

test("a group asks only for the files that lack a record of their own key, and stands when each has one", () => {
  const files = ["made-one", "made-two", "made-three"];
  const unit = groupUnit({ threads: 1, kept: 20, files }, 90);
  const pathOf = (file: string) => `packages/nature/test/${file}.test.ts`;
  const treeWith = (changed: string[], shared = "one") =>
    treeNow(
      new Map([
        ...files.map((file) => {
          const text = `import "./made-shared.ts";\n${changed.includes(file) ? "changed" : "first"}`;
          return [pathOf(file), Buffer.from(text)] as const;
        }),
        ["packages/nature/test/made-shared.ts", Buffer.from(shared)] as const,
      ]),
    );
  const folder = mkdtempSync(join(tmpdir(), "standing-"));
  const told = (passed: string[]) =>
    passed.map((file) => `file passed: test/${file}.test.ts\n`).join("");
  const recordedOn = (tree: Tree, log: string) =>
    partsRecorded(
      unit,
      log,
      (part) => keyedOf(part, tree).key,
      "pnpm check",
      "abcdef012345",
      folder,
    );
  const asksOf = (tree: Tree) => {
    const { kept, asks } = standingNow(unit, tree, folder);
    return kept === null ? asks : null;
  };
  try {
    const first = treeWith([]);
    assert.equal(asksOf(first), "check-91");
    assert.deepEqual(recordedOn(first, told(["made-one", "made-three"])), [
      "made-one",
      "made-three",
    ]);
    assert.equal(asksOf(first), "check-91/made-two");
    const mended = treeWith(["made-two"]);
    assert.equal(asksOf(mended), "check-91/made-two");
    assert.deepEqual(recordedOn(mended, told(["made-two"])), ["made-two"]);
    assert.equal(asksOf(mended), null);
    assert.equal(asksOf(treeWith(["made-one", "made-two"])), "check-91/made-one");
    assert.equal(asksOf(treeWith(["made-two"], "two")), "check-91");
    const outside = "\ncheck-91 read 1 files of the repository outside its key: a.ts\n";
    assert.deepEqual(recordedOn(mended, `${told(files)}${outside}`), []);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
  const [narrow] = unitsAsked([unit], ["check-91/made-three,made-one"]);
  assert.deepEqual(narrow.passes, ["made-one", "made-three"]);
  assert.ok(!keyedOf(narrow, treeWith([])).files.includes(pathOf("made-two")));
  const [twice] = unitsAsked([unit], ["check-91/made-three", "check-91/made-one"]);
  assert.deepEqual(twice.passes, narrow.passes);
  assert.deepEqual(unitsAsked([unit], ["check-91/made-one", "check-91"]), [unit]);
  assert.throws(() => unitsAsked([unit], ["check-91/made-four"]), /holds no made-four/);
  assert.throws(() => unitsAsked([unit], ["check-92"]), /No unit of the check is named check-92/);
});

test("a check key leaves out the words of a todo, and holds which claims have one", () => {
  const path = "packages/nature/test/made.test.ts";
  const unit = {
    name: "made",
    words: "node --test",
    filesOf: (tree: Tree) => tree.reachedOf([path]),
  };
  const keyWith = (text: string, byForm = true) =>
    keyedOf({ ...unit, byForm }, treeNow(new Map([[path, Buffer.from(text)]]))).key;
  const writtenWith = (first: string, second: string, most = 3, beside = "none") =>
    [
      `test("one", { ${first} }, () => assert.ok(read() < ${most}));`,
      `test("two", { ${second} }, () => assert.ok(read() > 1));`,
      `const beside = '${beside}';`,
    ].join("\n");
  const [firm, todo] = ["", 'todo: "4 for 3: issue #1"'];
  const key = keyWith(writtenWith(todo, firm));
  const reworded = ['todo: "5 for 3: issue #2"', 'todo: "a \\"b\\", c: \'d\'"', 'todo:\n  "long"'];
  for (const said of reworded) {
    assert.equal(keyWith(writtenWith(said, firm)), key, said);
    assert.notEqual(
      keyWith(writtenWith(said, firm), false),
      keyWith(writtenWith(todo, firm), false),
    );
  }
  const moved = {
    "the claim turned firm": writtenWith(firm, firm),
    "the todo on the other claim": writtenWith(firm, todo),
    "a todo on both claims": writtenWith(todo, todo),
    "the todo turned off": writtenWith("todo: false", firm),
    "the todo under a condition": writtenWith(`todo: late ? "4 for 3: issue #1" : false`, firm),
    "the bound of the claim": writtenWith(todo, firm, 4),
    "a string that holds a todo": writtenWith(todo, firm, 3, todo),
  };
  const keys = Object.entries(moved).map(([what, text]) => [what, keyWith(text)] as const);
  for (const [what, other] of keys) {
    assert.notEqual(other, key, what);
  }
  assert.equal(new Set(keys.map(([, other]) => other)).size, keys.length);
  assert.notEqual(
    keyWith(writtenWith(todo, firm, 3, todo)),
    keyWith(writtenWith(todo, firm, 3, reworded[0])),
  );
});

test("a run in GitHub Actions makes the gate without its digests only when it is named, as a job of its own", () => {
  assert.equal(kindsOf("").includes(BODIES), false);
  assert.deepEqual(kindsOf(BODIES), [BODIES]);
  const named = (kinds: Parameters<typeof planOf>[0]) =>
    planOf(kinds, new Set(), COSTS).map(({ name }) => name);
  assert.deepEqual(named([BODIES]), [BODIES]);
  assert.deepEqual(named(["gate"]), ["gate"]);
});

test("the gate is cut into shares of 1000 s, judged in one job named as the gate", () => {
  const cut = (seconds: number) =>
    planOf(["gate"], new Set(), { ...COSTS, seconds: { gate: [seconds] } }).map(
      ({ name, stage }) => `${name} ${stage}`,
    );
  assert.deepEqual(cut(1000), ["gate first"]);
  assert.deepEqual(cut(3700), [
    ...[0, 1, 2, 3].map((at) => `gate-share-${at}-of-4 then`),
    "gate compose",
  ]);
  assert.deepEqual(
    planOf(["gate"], new Set(["gate"]), { ...COSTS, seconds: { gate: [3700] } }),
    [],
  );
});

test("the shares of the gate hold each of its systems and groups once, and cost alike by the seconds of each", () => {
  const secondsOf = (at: number) => 5 + ((at * at) % 37) + (at % 101 === 0 ? 300 : 0);
  const pieces = Object.fromEntries(PIECES.map((name, at) => [name, secondsOf(at)]));
  const lone = Object.fromEntries(SKETCHES.map(({ name }, at) => [name, secondsOf(at)]));
  for (const known of [{}, lone, pieces]) {
    const shares = gateSharesOf({ ...COSTS, pieces: known }, 4);
    assert.equal(shares.length, 4);
    assert.deepEqual(shares.flat().sort(), [...PIECES].sort());
  }
  const shares = gateSharesOf({ ...COSTS, pieces }, 4).map((share) =>
    share.map((name) => pieces[name]),
  );
  for (const share of shares) {
    assert.deepEqual(
      share,
      [...share].sort((one, two) => two - one),
    );
  }
  const costs = shares.map((share) => share.reduce((sum, seconds) => sum + seconds, 0));
  assert.ok(Math.max(...costs) < 1.01 * Math.min(...costs), costs.join(" "));
});

test("the seconds of the systems of the gate are kept from the last run that laid them", () => {
  const [one, other, third] = [SKETCHES[4], SURVEYS[2], SKETCHES[0]].map(({ name }) => name);
  const after = (costs: Costs, pieces?: Record<string, number>) =>
    costsAfter(costs, 1, new Map(), new Map(), {}, pieces);
  const first = after(COSTS, { [other]: 7.4, [one]: 20.6 });
  assert.deepEqual(Object.entries(first.pieces ?? {}), [
    [one, 21],
    [other, 7],
  ]);
  assert.deepEqual(after(first).pieces, first.pieces);
  const second = after({ ...first, pieces: { ...first.pieces, "sketch gone": 9 } }, { [third]: 3 });
  assert.deepEqual(second.pieces, { [third]: 3, [one]: 21, [other]: 7 });
  assert.deepEqual(JSON.parse(costsText(second)).pieces, second.pieces);
});

test("a run in GitHub Actions makes the sheet of the regions whole in a job of its own, with the rest or by name, unless it is current", () => {
  assert.ok(kindsOf("").includes(REGIONS));
  assert.deepEqual(kindsOf(REGIONS), [REGIONS]);
  for (const seconds of [{}, { [REGIONS]: [2000] }]) {
    const jobs = planOf(["gate", REGIONS], new Set(), { ...COSTS, seconds });
    const [job, ...others] = jobs.filter(({ kind }) => kind === REGIONS);
    assert.deepEqual([job.name, job.stage, others.length], [REGIONS, "first", 0]);
    assert.deepEqual(job.units[0].sheets, [REGIONS_PATH]);
  }
  assert.deepEqual(planOf([REGIONS], new Set([REGIONS]), COSTS), []);
});

test("pnpm verify checks every sheet a run makes, and the table of the yardstick after all it reads", () => {
  const checked = CHECKED.map(({ path }) => path);
  const made = SHEETS.flatMap(({ path }) => (path === null ? [] : [path]));
  assert.deepEqual(
    made.filter((path) => !checked.includes(path)),
    [],
  );
  assert.equal(made.includes(YARDSTICK_PATH), false);
  const last = CHECKED.filter((sheet) => sheet.last);
  assert.deepEqual(
    last.map(({ path }) => path),
    [YARDSTICK_PATH],
  );
  const read = Object.values(READ).filter((path) => !path.startsWith("docs/nature/"));
  assert.ok(read.every((path) => checked.includes(path) && path !== YARDSTICK_PATH));
});

test("two runs beside each other each add their costs to what the other wrote", () => {
  const costs: Costs = { runs: [1], seconds: { gate: [300], forming: [900] }, slow: {} };
  const rest = costsAfter(costs, 2, new Map([["gate", 310]]), new Map([["a.test.ts", 5]]), {});
  const both = costsAfter(rest, 3, new Map([["forming", 950]]), new Map(), {});
  assert.deepEqual(both.runs, [3, 2, 1]);
  assert.deepEqual(both.seconds, { gate: [310, 300], forming: [950, 900] });
  assert.deepEqual(both.files, { "a.test.ts": [5] });
});

test("a unit left out gives the times of its record once, and only when its run is newer than those counted", () => {
  const files = ["made-one", "made-two"];
  const units = [90, 91].map((at) => groupUnit({ threads: 1, kept: 20, files }, at));
  const parts = files.map((file) => `file-${file}`);
  const names = [...units.map(({ name }) => name), "gate", "sweeps"];
  const keys = new Map([...names, ...parts].map((name) => [name, KEY]));
  const lanes = [["made-lane"], ["made-lane", "made-last"]].map((some) => ({
    threads: 1,
    kept: 20,
    files: some,
  }));
  const folder = mkdtempSync(join(tmpdir(), "standing-"));
  const timed = (log: string[], seconds: number, run: number | null, name: string) => {
    const by = run === null ? "" : `, run ${run} of GitHub Actions`;
    recorded(name, KEY, `pnpm made${by}`, seconds, log.join("\n"), "abcdef012345", {}, folder);
  };
  const timesOf = (counted: number[], left = names) =>
    timesReused({ left: new Set(left), keys, units, lanes, counted }, folder);
  const nothing = { measured: new Map(), spent: new Map() };
  const spent = ["spent 41.2 s: test/made-one.test.ts", "spent 9.0 s: test/made-two.test.ts"];
  try {
    timed([...spent, "passed in 51 s: made-one made-two"], 50.6, 7, "check-91");
    timed(["passed in 3 s: made-one"], 3.4, 8, "file-made-one");
    timed(["passed in 2 s: made-two"], 2.1, 5, "file-made-two");
    timed(WHOLE, 600, 7, "gate");
    timed(["passed in 30 s: made-lane", "passed in 90 s: made-lane made-last"], 90, 7, "sweeps");
    const whole = timesOf([6, 4], ["check-91", "gate", "sweeps"]);
    assert.deepEqual(
      whole.measured,
      new Map([
        ["check-91", 50.6],
        ["gate", 600],
        ["sweeps-1", 30],
        ["sweeps-2", 90],
      ]),
    );
    assert.deepEqual(
      whole.spent,
      new Map([
        ["made-one", 41.2],
        ["made-two", 9],
      ]),
    );
    const inParts = timesOf([6, 4], ["check-92"]);
    assert.deepEqual(inParts, { ...nothing, spent: new Map([["made-one", 3.4]]) });
    assert.deepEqual(timesOf([6, 4], []), nothing);
    const costs = { runs: [6, 4], seconds: { gate: [500] } };
    const after = costsAfter(costs, 9, whole.measured, whole.spent, {});
    assert.deepEqual(after.seconds.gate, [600, 500]);
    assert.deepEqual(timesOf(after.runs), nothing);
    assert.deepEqual(timesOf([6, 8]), nothing);
    timed(WHOLE, 600, null, "gate");
    assert.deepEqual(timesOf([], ["gate"]), nothing);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});

test("one slow run of the last four moves no unit in the plan", () => {
  assert.equal(middleOf([]), null);
  assert.equal(middleOf([300]), 300);
  assert.equal(middleOf([400, 300]), 350);
  assert.equal(middleOf([310, 2000, 300]), 310);
  assert.equal(middleOf([310, 2000, 300, 290]), 305);
  const planned = (gate: number[]) =>
    planOf(["gate"], new Set(), { ...COSTS, seconds: { ...COSTS.seconds, gate } }).map(
      ({ seconds }) => seconds,
    );
  assert.deepEqual(planned([310, 2000, 300, 290]), planned([305]));
});

test("a unit whose newest time is over twice or under half the middle of the older ones counts by it alone", () => {
  assert.equal(keptTime([]), null);
  assert.equal(keptTime([40000, 13000, 13000, 13000]), 40000);
  assert.equal(keptTime([40000, 40000, 13000, 13000]), 40000);
  assert.equal(keptTime([41000, 40000, 40000, 13000]), 40000);
  assert.equal(keptTime([310, 2000, 300, 290]), 305);
  assert.equal(keptTime([200, 110, 100, 90]), 105);
  assert.equal(keptTime([201, 110, 100, 90]), 201);
  assert.equal(keptTime([50, 110, 100, 90]), 95);
  assert.equal(keptTime([49, 110, 100, 90]), 49);
});

test("a forming sheet is cut into shares of 600 s and a census into shares of 240 s", () => {
  const costs: Costs = { runs: [], seconds: { forming: [1800], census: [1800] } };
  const shares = (kind: "forming" | "census") =>
    planOf([kind], new Set(["forming-stars"]), costs).filter(
      ({ name }) => SHARED.exec(name)?.[1] === kind,
    ).length;
  assert.equal(shares("forming"), 3);
  assert.equal(shares("census"), 8);
});

test("no part of a run holds more jobs than a matrix of GitHub takes, and a run too long for two is refused", () => {
  const costs = (seconds: number): Costs => ({ runs: [], seconds: { "forming-both": [seconds] } });
  const jobs = planOf(["forming"], new Set(), costs(400 * 600), new Set());
  const held = new Map<string, number>();
  for (const { stage } of jobs) {
    held.set(stage, (held.get(stage) ?? 0) + 1);
  }
  assert.ok(jobs.length > MATRIX_MOST);
  assert.ok(Math.max(...held.values()) <= MATRIX_MOST);
  assert.throws(() => planOf(["forming"], new Set(), costs(600 * 600), new Set()), /name fewer/);
});

test("a job that lays two sheets names them in the order the command lays them", () => {
  const named = TOGETHER.map(({ name, sheets = [] }) => [name, sheets.map((one) => one.name)]);
  assert.deepEqual(named, [
    ["forming-both", ["forming", "forming-stars"]],
    ["forming-laid", ["forming-ladder", "forming-layer"]],
    ["forming-stars-laid", ["forming-stars-ladder", "forming-stars-layer"]],
  ]);
});

test("the shares that hold a system the last run took long over start before the rest of their sheet, until a run finds it fast", () => {
  const told = (seed: number, seconds: number) =>
    slowLine(
      `sketchSystem(${seed}, { star: null, layout: "empirical" }) counted by pnpm census`,
      seconds,
    ) ?? "";
  const log = [told(10, 300), told(13, 400), told(14, 20)].join("\n");
  const slow = slowSeedsIn(slowIn(log));
  assert.deepEqual(slow, { 10: 300, 13: 400 });
  assert.deepEqual(slowSeedsIn(slowIn([told(9, 300), told(9, 301)].join("\n"))), { 9: 601 });
  const spent = new Map([[EMPIRICAL, 1900]]);
  const kept = costsAfter(COSTS, 1, spent, new Map(), { [EMPIRICAL]: slow });
  const sharesOf = (costs: Costs) =>
    planOf(kindsOf(EMPIRICAL), new Set(), costs).flatMap(({ name, seconds }) => {
      const share = SHARED.exec(name);
      return share === null ? [] : [{ at: Number(share[2]), of: Number(share[3]), seconds }];
    });
  const shares = sharesOf(kept);
  assert.ok(shares.every(({ of }) => of === 8));
  assert.deepEqual(
    shares.slice(0, 2).map(({ at }) => at),
    [(13 - 1) % 8, (10 - 1) % 8],
  );
  const setup = shares[2].seconds - (1900 - 700) / 8;
  assert.equal(shares[0].seconds, setup + (1900 - 700) / 8 + 400);
  const fast = costsAfter(kept, 2, spent, new Map(), { [EMPIRICAL]: {} });
  assert.equal(new Set(sharesOf(fast).map(({ seconds }) => seconds)).size, 1);
  const other = costsAfter(kept, 2, new Map([["census", 900]]), new Map(), { census: {} });
  assert.deepEqual(other.slow, kept.slow);
});

test("a slow system reaches the summary of a run", () => {
  assert.equal(slowLine("seed 1 of a lane", SLOW_SECONDS), null);
  const slow = slowLine("seed 1 of a lane", SLOW_SECONDS + 0.5);
  const before = `seed 3 of a lane: 300 s, over ${SLOW_SECONDS}`;
  const stopped = "seed 2 of a lane: not done within 750 s, so its process is stopped";
  assert.deepEqual(slowIn(`one\n\n${slow}\ntwo\n\n${stopped}\n\n${before}\n`), [
    `seed 1 of a lane: ${SLOW_SECONDS + 1} s`,
    "seed 2 of a lane: not done within 750 s",
    "seed 3 of a lane: 300 s",
  ]);
});

test("the shares of a sheet start by their own measured times, longest first, and keep their number while they are near the size of a share", () => {
  const spent = (of: number, seconds: (at: number) => number) =>
    new Map([
      [
        EMPIRICAL,
        Array.from({ length: of }, (_, at) => seconds(at)).reduce((sum, one) => sum + one),
      ],
      ...Array.from({ length: of }, (_, at): [string, number] => [
        `${EMPIRICAL}-share-${at}-of-${of}`,
        seconds(at),
      ]),
    ]);
  const sharesOf = (costs: Costs) =>
    planOf(kindsOf(EMPIRICAL), new Set(), costs)
      .map(({ name }) => SHARED.exec(name))
      .flatMap((share) => (share === null ? [] : [{ at: Number(share[2]), of: Number(share[3]) }]));
  const early: Costs = { runs: [], seconds: {} };
  const once = costsAfter(
    early,
    1,
    spent(8, (at) => 180 + 20 * ((3 * at) % 8)),
    new Map(),
    {},
  );
  const first = sharesOf(once);
  assert.deepEqual(
    first.map(({ at }) => at),
    [5, 2, 7, 4, 1, 6, 3, 0],
  );
  const slower = costsAfter(once, 2, new Map([[EMPIRICAL, 2500]]), new Map(), {});
  assert.ok(sharesOf(slower).every(({ of }) => of === 8));
  const doubled = costsAfter(
    early,
    1,
    spent(8, () => 480),
    new Map(),
    {},
  );
  assert.ok(sharesOf(doubled).every(({ of }) => of === 16));
  const cutAnew = costsAfter(
    once,
    2,
    spent(9, () => 220),
    new Map(),
    {},
  );
  assert.deepEqual(
    new Set(Object.keys(cutAnew.seconds).flatMap((name) => SHARED.exec(name)?.[3] ?? [])),
    new Set(["9"]),
  );
});

test("the groups of the check run two side by side on a runner there, and one that spreads its seeds has a runner to itself", () => {
  const groups = groupsFound().map((group, at) => groupUnit(group, at));
  const jobs = packed(
    groups.map((unit) => checkUnitOf(unit, COSTS)),
    SETUP,
  );
  const held = jobs.map(({ units }) => units.map(({ name }) => name));
  assert.deepEqual(held.flat().sort(), groups.map(({ name }) => name).sort());
  const spreading = groups.filter(({ spreads }) => spreads === true).map(({ name }) => name);
  assert.ok(spreading.length > 0);
  for (const name of spreading) {
    assert.ok(
      held.some((units) => units.length === 1 && units[0] === name),
      name,
    );
  }
  const beside = held.filter((units) => !spreading.includes(units[0]));
  assert.equal(beside.length, Math.ceil((groups.length - spreading.length) / 2));
  assert.equal(new Set(jobs.map(({ seconds }) => seconds)).size, 1);
});
