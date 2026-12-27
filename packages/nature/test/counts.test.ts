import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import { settledEmpty, settledSheet } from "../census/detailed.ts";
import { digestOf } from "../census/digest.ts";
import { flawedKey, flawsEmpty, flawsSheet, solidKey, systemsKey } from "../census/flaws.ts";
import {
  acceptedOf,
  countsIn,
  HELD_ROWS,
  HELD_WHOLE,
  type Held,
  judgedOf,
} from "../census/held.ts";
import { missedCount, missedEmpty, missedFound, missedKey, missedSheet } from "../census/missed.ts";
import { pairsSheet } from "../census/pairs.ts";
import {
  BODY_ROWS,
  ROWS,
  rowsHeldBy,
  SYSTEM_ROWS,
  seenOf,
  sightedOf,
  summed,
  tallyOf,
} from "../census/rows.ts";
import { airApart, keyedOf, movedOf, type Read, setsOf, unsettledOf } from "../census/settled.ts";
import { headOf, seedsOf, sheetOf } from "../census/sheet.ts";
import { sightOf } from "../census/sight.ts";
import { metalsCount, metalsSheet } from "../census/targets.ts";
import {
  trackedCount,
  trackedEmpty,
  trackedKey,
  trackedSheet,
  untrackedOf,
} from "../census/tracked.ts";
import {
  spikedKey,
  spikesOf,
  stateOf,
  turnedCount,
  turnedEmpty,
  turnedKey,
  turnedOf,
  turnedSheet,
  turnsOf,
  type Watch,
} from "../census/turned.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  GIGAYEAR,
  type Physics,
  STAR_LEAST,
  SUN_MASS,
  type Surface,
  starborn,
  withinOf,
  wrapped,
} from "../src/index.ts";
import { holdOf } from "../src/physics.ts";
import { sketched } from "./systems.ts";
import { CYCLED, laidAs } from "./worlds.ts";

const SEEDS = [36, 81, 92, 371];
const KINDS = [
  "sea",
  "frozen-sea",
  "snowball",
  "steam",
  "veiled",
  "lava",
  "ice",
  "desert",
  "barren",
];
const ZONED = ["zone-open", "zone-hot", "zone-cycling", "zone-frozen", "zone-thin"];

test("the digest of a folder follows names and bytes and not the order they were written in", () => {
  const root = mkdtempSync(join(tmpdir(), "census-"));
  const lay = (name: string, files: [string, string][]) => {
    const folder = join(root, name);
    mkdirSync(join(folder, "in"), { recursive: true });
    for (const [file, text] of files) {
      writeFileSync(join(folder, file), text);
    }
    return digestOf(pathToFileURL(`${folder}/`));
  };
  try {
    const first = lay("a", [
      ["one.ts", "1"],
      ["in/two.ts", "2"],
    ]);
    const same = lay("b", [
      ["in/two.ts", "2"],
      ["one.ts", "1"],
    ]);
    const other = lay("c", [
      ["one.ts", "1"],
      ["in/two.ts", "3"],
    ]);
    const renamed = lay("d", [
      ["one.ts", "1"],
      ["in/three.ts", "2"],
    ]);
    assert.equal(first, same);
    assert.equal(new Set([first, other, renamed]).size, 3);
  } finally {
    rmSync(root, { recursive: true });
  }
});

test("every row of the census has its own id, a sentence and a row before it to be a part of", () => {
  assert.ok(ROWS.length <= 162, `${ROWS.length} rows`);
  const known = new Set<string>();
  for (const { id, of, says } of ROWS) {
    assert.ok(!known.has(id), id);
    assert.ok(of === null || known.has(of), `${id} of ${of}`);
    assert.match(says, /^[A-Z][^|]*\.$/, id);
    known.add(id);
  }
  for (const row of SYSTEM_ROWS) {
    assert.ok(row.with === null || BODY_ROWS.some(({ id }) => id === row.with), row.id);
  }
});

test("a solid body is of one kind and one in the zone in one state", () => {
  for (const seed of SEEDS) {
    const system = sketched(seed, { star: null });
    for (const body of system.bodies) {
      const held = rowsHeldBy(seenOf(system, body));
      const times = (ids: string[]) => ids.filter((id) => held.has(id)).length;
      const label = `seed ${seed}, ${body.name}`;
      assert.equal(times(KINDS), held.has("solid") ? 1 : 0, label);
      assert.equal(times(ZONED), held.has("zone") ? 1 : 0, label);
      assert.equal(
        held.has("sea"),
        held.has("solid") && times(["sea-m", "sea-k", "sea-g", "sea-f", "sea-hotter"]) === 1,
        label,
      );
    }
  }
});

test("a body falls in one bin of a target at most, and a pair in one of each", () => {
  const binned: [string, string[], boolean][] = [
    ["giants-near", ["0", "0.1", "0.3", "0.5"].map((key) => `giants-stretch-${key}`), true],
    [
      "giants-sun",
      ["0.03", "0.1", "0.4", "1.3", "4.6", "16"].map((key) => `giants-sun-${key}`),
      false,
    ],
    ["stars-m", ["light", "heavy"].map((key) => `stars-m-${key}`), true],
    ["pairs", ["10", "20", "wide"].map((key) => `pairs-hill-${key}`), true],
  ];
  for (const seed of SEEDS) {
    const system = sketched(seed, { star: null });
    for (const body of system.bodies) {
      const held = rowsHeldBy(seenOf(system, body));
      for (const [whole, bins, filled] of binned) {
        const times = bins.filter((id) => held.has(id)).length;
        const label = `seed ${seed}, ${body.name}, ${whole}`;
        assert.ok(times <= (held.has(whole) ? 1 : 0), label);
        assert.ok(!filled || times === (held.has(whole) ? 1 : 0), label);
      }
    }
  }
});

test("the sight of a system follows its seed and falls evenly over the sky", () => {
  const count = 4000;
  const sights = Array.from({ length: count }, (_, at) => sightOf(at + 1));
  assert.deepEqual(sightOf(17), sights[16]);
  const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / count;
  for (const { x, y, z } of sights) {
    assert.ok(Math.abs(x * x + y * y + z * z - 1) < 1e-12);
  }
  assert.ok(Math.abs(mean(sights.map(({ y }) => y))) < 0.03);
  assert.ok(Math.abs(mean(sights.map(({ y }) => Math.abs(y))) - 0.5) < 0.02);
  assert.ok(Math.abs(mean(sights.map(({ y }) => Math.sqrt(1 - y * y))) - Math.PI / 4) < 0.02);
});

test("a body is seen with no more than its mass and no farther from its star on the sky than in space", () => {
  for (const seed of SEEDS) {
    const system = sketched(seed, { star: null });
    const sighted = sightedOf(system);
    assert.deepEqual(sightedOf(system).sky, sighted.sky);
    for (const { name, parent, physics } of system.bodies) {
      const sky = sighted.sky.get(physics);
      assert.ok(sky !== undefined && sky.lean >= 0 && sky.lean <= 1, name);
      if (parent !== null) {
        assert.ok(sky.apart <= physics.orbit * (1 + physics.stretch) * (1 + 1e-9), name);
      }
    }
  }
});

test("an M dwarf is surveyed for giants only when every other star leaves 30 AU round it stable, as Montet and others (2014) choose", () => {
  assert.ok(Math.abs((30 * ASTRONOMICAL_UNIT) / holdOf(0.5, 0.5) / ASTRONOMICAL_UNIT - 250) < 25);
  let mated = 0;
  for (const seed of SEEDS) {
    const system = sketched(seed, { star: null });
    const sighted = sightedOf(system);
    for (const body of system.bodies) {
      const { physics } = body;
      const suns = physics.mass / SUN_MASS;
      if (
        !starborn(physics) ||
        withinOf(physics)?.stage !== "prime" ||
        suns < 0.1 ||
        suns >= 0.64
      ) {
        continue;
      }
      const mates = (sighted.mates.get(physics) ?? []).filter(
        (mate) => starborn(mate.physics) && mate.physics.mass >= STAR_LEAST,
      );
      mated += mates.length > 0 ? 1 : 0;
      const settled = mates.every(
        (mate) =>
          holdOf(mate.physics.mass / (physics.mass + mate.physics.mass), 0.5) * mate.orbit >=
          30 * ASTRONOMICAL_UNIT,
      );
      const held = rowsHeldBy(seenOf(system, body, undefined, sighted));
      assert.equal(held.has("stars-m"), settled, `seed ${seed}, ${body.name}`);
    }
  }
  assert.ok(mated > 0);
});

test("the counts of parts of a set add up to those of the whole", () => {
  const pair = SEEDS.slice(0, 2);
  const whole = tallyOf(pair);
  assert.deepEqual(summed(pair.map((seed) => tallyOf([seed]))), whole);
  assert.equal(whole.systems, pair.length);
  assert.ok(whole.solid > 0 && whole.bodies > whole.solid + whole.gas);
});

test("the sheet says what it was made from and each number with what it is of", () => {
  assert.deepEqual(seedsOf("first", 3), [1, 2, 3]);
  assert.deepEqual(seedsOf("document", 3), [13, 7932, 15851]);
  const head = headOf({ code: "ab", rows: "cd" }, "first", 1500, "process");
  const tally = {
    ...Object.fromEntries(ROWS.map(({ id }) => [id, id === "bodies" ? 12345 : 7])),
    ...missedEmpty(false),
    ...trackedEmpty(),
    [missedKey("all", "systems")]: 1500,
    [missedKey("all", "relax")]: 3,
  };
  const lines = sheetOf(head, tally, "empirical", []).split("\n");
  assert.equal(lines[0], head);
  assert.match(
    head,
    /^Made by `pnpm census` .* ab,.* cd: 1500 systems of the set first .* process layout/,
  );
  const empirical = headOf({ code: "ab", rows: "cd" }, "first", 1500, "empirical");
  assert.match(empirical, /^Made by `pnpm census --layout empirical` .* empirical layout\.$/);
  assert.ok(lines.some((line) => line.startsWith("| `solid` | 7 | 12 345 `bodies` | ")));
  assert.equal(
    lines.length,
    ROWS.length +
      8 +
      metalsSheet(tally).length +
      pairsSheet(tally).length +
      trackedSheet(tally).length +
      missedSheet(tally, false, []).length,
  );
  assert.ok(lines.includes("| `relax` | 3 |"));
  assert.equal(lines[2], "Counted: 7 of 7 systems.");
  const lacking = sheetOf(head, { ...tally, systems: 1498 }, "empirical", [], [1159, 20]);
  assert.equal(
    lacking.split("\n")[2],
    "Counted: 1498 of 1500 systems. Seeds ended as over 750 s: 20, 1159.",
  );
  assert.equal(countsIn(lacking)["slow-empirical"], 2);
  assert.equal(countsIn(sheetOf(head, tally, "empirical", []))["slow-empirical"], 0);
  const flawed = {
    ...tally,
    ...flawsEmpty(),
    ...settledEmpty(),
    ...missedEmpty(true),
    ...turnedEmpty(),
    [systemsKey("own")]: 1500,
    [solidKey("own")]: 20241,
    [systemsKey("young")]: 1000,
  };
  const laid = sheetOf(head, flawed, "process", []).split("\n");
  assert.equal(
    laid.length,
    lines.length +
      flawsSheet(flawed).length +
      settledSheet(flawed).length +
      turnedSheet(flawed, []).length +
      missedSheet(flawed, true, []).length -
      missedSheet(tally, false, []).length,
  );
  assert.ok(laid.includes("| its own age | 1 500 | 20 241 | 0 |"));
  assert.ok(laid.includes("| 0.03 billion years | 1 000 | 0 | 0 |"));
  assert.equal(flawed[flawedKey("young")], 0);
});

test("a solver that seldom misses is named with its system, and one miss more than is held rises", () => {
  const tally = missedEmpty(false);
  const misses = new Set(["vapor-flow", "rime"] as const);
  missedCount(misses, "all", tally);
  const found = missedFound(misses, 7, 1);
  assert.deepEqual(
    found.map(({ row, line }) => [row, line]),
    [["vapor-flow", "seed 7 at detail 1"]],
  );
  const sheet = missedSheet(tally, false, found);
  assert.deepEqual(sheet.slice(-2), ["- `vapor-flow`: seed 7 at detail 1", ""]);
  const held: Held = Object.fromEntries(
    HELD_WHOLE.map((row) => [row, { most: 0, cause: "first" }]),
  );
  const counts = {
    ...Object.fromEntries(HELD_ROWS.map((row) => [row, 0])),
    ...countsIn(sheet.join("\n")),
  };
  assert.deepEqual(judgedOf(counts, held, HELD_WHOLE), {
    rose: ["rose: vapor-flow 1 over 0 held"],
    slack: [],
  });
  assert.deepEqual(judgedOf(counts, held), { rose: [], slack: [] });
});

test("a planet in gas past the table of tracks is counted by the side it lies on", () => {
  const planet = (earths: number, gas: number, lit: number) =>
    untrackedOf({ mass: earths * EARTH_MASS, gas, ice: 0, lit });
  assert.deepEqual(planet(5, 0.05, 300), []);
  assert.deepEqual(planet(0.06, 0.0005, 60), ["light"]);
  assert.deepEqual(planet(3, 0.8, 900), ["full"]);
  assert.deepEqual(planet(0.06, 0.5, 300), ["light", "full"]);
  assert.deepEqual(planet(60, 0.9, 900), []);
  const tally = trackedEmpty();
  const given = laidAs(CYCLED[0]);
  for (const system of [given, ...SEEDS.map((seed) => sketched(seed, { star: null }))]) {
    trackedCount(system, tally);
  }
  const dwarfs = given.bodies.filter(({ physics }) => !starborn(physics) && wrapped(physics));
  const gassy = tallyOf(SEEDS).gas + dwarfs.length;
  assert.ok(tally[trackedKey("read")] > 0 && tally[trackedKey("read")] <= gassy);
  assert.ok(tally[trackedKey("light")] <= tally[trackedKey("read")]);
  assert.ok(tally[trackedKey("full")] <= tally[trackedKey("read")]);
  assert.equal(trackedSheet(tally).filter((line) => /^\| .* \| \d+ \|$/.test(line)).length, 3);
});

test("the metals of the stars of a census have the mean, the median and the spread of the stars counted", () => {
  const [seed] = SEEDS;
  const system = sketched(seed, { star: null });
  const star = seenOf(system, system.bodies[0]);
  const countedAt = (irons: number[]) => {
    const tally = {};
    for (const iron of irons) {
      metalsCount({ ...star, iron }, tally);
    }
    return tally;
  };
  const values = (irons: number[]) =>
    metalsSheet(countedAt(irons))
      .filter((line) => line.startsWith("| `metals-"))
      .map((line) => line.split(" | ")[1]);
  assert.deepEqual(values([0.1, -0.3, 0.2]), ["0.000", "0.100", "0.216"]);
  assert.deepEqual(values([-0.3, -0.1, -0.1, 0.1, 0.1]), ["−0.060", "−0.100", "0.150"]);
  const whole = tallyOf(SEEDS.slice(0, 2));
  const counted = Object.keys(whole).filter((key) => key.startsWith("iron:"));
  assert.equal(
    counted.reduce((sum, key) => sum + whole[key], 0),
    whole.stars,
  );
});

test("two details part a body by its heat, class, life or oxygen, and it is unsettled when the next does not halve its gap in heat beyond 5 K, or moves its class or loses it", () => {
  const read = (name: string, kind: string, heat: number, air = 1e5): Read => ({
    seed: 7,
    name,
    kind,
    heat,
    air,
    oxygen: 0,
    living: false,
  });
  const first = keyedOf([
    read("Halved", "ice world", 200),
    read("Kept", "ice world", 200),
    read("Faint", "desert world", 300),
    read("Turned", "ice world", 100),
    read("Turning", "ice world", 100),
    read("Lost", "ice world", 100),
    read("Early", "ice world", 100),
    { ...read("Living", "sea world", 280), living: true },
    { ...read("Breathed", "sea world", 280), oxygen: 0.021e5 },
    { ...read("Traced", "sea world", 280), oxygen: 0.019e5 },
  ]);
  const second = keyedOf([
    read("Halved", "ice world", 220),
    read("Kept", "ice world", 220),
    read("Faint", "desert world", 300.001),
    read("Turned", "snowball world", 100),
    read("Turning", "ice world", 100),
    read("Lost", "ice world", 100),
    read("Late", "ice world", 100),
    read("Living", "sea world", 280),
    read("Breathed", "sea world", 280),
    read("Traced", "sea world", 280),
  ]);
  const third = keyedOf([
    read("Halved", "ice world", 229),
    read("Kept", "ice world", 231),
    read("Faint", "desert world", 300.5),
    read("Turned", "snowball world", 100),
    read("Turning", "desert world", 100),
    ...["Living", "Breathed", "Traced"].map((name) => read(name, "sea world", 280)),
  ]);
  const sets = setsOf([first, second, third]);
  const names = (keys: Set<string> | null) => [...(keys ?? [])].map((key) => key.split(" ")[1]);
  assert.deepEqual(names(sets.bodies), [
    "Halved",
    "Kept",
    "Faint",
    "Turned",
    "Turning",
    "Lost",
    "Living",
    "Breathed",
    "Traced",
  ]);
  assert.deepEqual(names(sets.lone), ["Early", "Late"]);
  assert.deepEqual(names(sets.heat), ["Halved", "Kept"]);
  assert.deepEqual(names(sets.class), ["Turned"]);
  assert.deepEqual(names(sets.life), ["Living"]);
  assert.deepEqual(names(sets.oxygen), ["Breathed"]);
  assert.deepEqual(names(sets.unsettled), ["Kept", "Turning", "Lost"]);
  assert.equal(setsOf([first, second]).unsettled, null);
  const faint = first.get("7 Faint") as Read;
  assert.equal(unsettledOf(faint, faint, undefined), true);
  assert.equal(airApart(read("A", "", 0, 1e5), read("A", "", 0, 2.1e5)), true);
  assert.equal(airApart(read("A", "", 0, 0.5), read("A", "", 0, 1.5)), false);
  assert.equal(airApart(read("A", "", 0, 0), read("A", "", 0, 3)), true);
  assert.deepEqual(movedOf(new Set(["a", "b"]), new Set(["b", "c"])), {
    entered: ["c"],
    left: ["a"],
  });
});

const MYR = GIGAYEAR / 1000;

function stepOf(myr: number, heat: number, given: Partial<Surface> = {}): Surface {
  return {
    since: myr * MYR,
    heat,
    sea: false,
    air: 1e5,
    water: 0,
    held: 0,
    open: 0,
    wet: 0,
    flooded: 0,
    ice: 0,
    cold: heat,
    warm: heat,
    low: 0,
    high: 0,
    edges: [],
    snow: [],
    bare: [],
    salt: 0,
    facing: false,
    stores: [],
    light: 1000,
    ...given,
  };
}

test("a past turns where its state differs from both neighbours at two steps in a row, and spikes by its cause", () => {
  const frozen = { flooded: 0.6 };
  const open = { flooded: 0.6, sea: true };
  const turning = [
    stepOf(100, 200, frozen),
    stepOf(150, 200, open),
    stepOf(200, 200, frozen),
    stepOf(250, 200, open),
    stepOf(300, 200, frozen),
  ];
  assert.equal(stateOf(turning[0]), "flooded");
  assert.equal(stateOf(turning[1]), "flooded+open");
  assert.equal(stateOf(stepOf(1, 300, { laid: true, through: true })), "laid+through");
  assert.equal(stateOf(stepOf(1, 300)), "bare");
  assert.deepEqual(turnsOf(turning), [1, 2]);
  const lone = [stepOf(100, 200, frozen), stepOf(150, 200, open), stepOf(200, 200, frozen)];
  assert.deepEqual(turnsOf([...lone, stepOf(250, 200, frozen)]), []);
  const from = 0.01 * GIGAYEAR;
  const spiked = [
    stepOf(5, 300),
    stepOf(6, 400),
    stepOf(20, 300),
    stepOf(25, 300),
    stepOf(30, 600, { light: 1200 }),
    stepOf(35, 300),
    stepOf(40, 300),
    stepOf(50, 1400),
    stepOf(55, 300),
    stepOf(60, 300),
    stepOf(70, 280),
    stepOf(80, 295),
    stepOf(90, 300),
  ];
  assert.deepEqual(spikesOf(spiked, from, 50 * MYR), [
    { at: 4, cause: "star" },
    { at: 7, cause: "impact" },
    { at: 10, cause: "other" },
  ]);
  const drawn = { land: 0, sea: 0 };
  const dioxide = { froze: 100, thawed: 1e4 };
  const cycled = { cycling: true, turns: { warm: 0.2, period: 20 * MYR, dioxide, drawn } };
  const phases = turning.map((step, at) => ({ ...step, heat: 200 + 80 * (at % 2), ...cycled }));
  assert.ok(phases.every((step) => stateOf(step) === "turning"));
  assert.deepEqual(turnsOf(phases), []);
  assert.deepEqual(spikesOf([turning[0], ...phases], from, null), []);
  assert.deepEqual(
    spikesOf(spiked, from, Number.POSITIVE_INFINITY).map(({ cause }) => cause),
    ["star", "other", "other"],
  );
  const watch: Watch = {
    classOf: () => "sea world",
    starborn: () => false,
    wrapped: () => false,
    GIGAYEAR,
  };
  const bodyOf = (name: string, past: Surface[]) => ({
    name,
    physics: { vent: { past }, impacts: { since: 50 * MYR } } as unknown as Physics,
  });
  const found = turnedOf(
    [bodyOf("Turner", turning), bodyOf("Spiker", spiked), bodyOf("Calm", lone)],
    17,
    2,
    watch,
  );
  assert.deepEqual(
    found.map(({ row, name }) => `${row} ${name}`),
    [
      `${turnedKey(2)} Turner`,
      `${spikedKey("other", 2)} Spiker`,
      `${spikedKey("star", 2)} Spiker`,
      `${spikedKey("impact", 2)} Spiker`,
    ],
  );
  assert.equal(
    found[0].line,
    "seed 17 Turner, sea world: 2 from 150 Myr, flooded / flooded+open / flooded / flooded+open",
  );
  assert.equal(found[1].line, "seed 17 Spiker, sea world: 1 from 70.0 Myr, 300 / 280 / 295 K");
  const tally = turnedEmpty();
  turnedCount(found, 2, tally);
  assert.equal(tally[turnedKey(2)], 1);
  assert.equal(tally[spikedKey("other", 2)], 1);
  assert.equal(tally[turnedKey(1)], 0);
  const sheet = turnedSheet(tally, [...found].reverse());
  assert.ok(sheet.some((line) => line.startsWith(`| \`${turnedKey(2)}\` | 1 | Bodies whose`)));
  assert.deepEqual(countsIn(sheet.join("\n"))[spikedKey("impact", 2)], 1);
  assert.deepEqual(sheet.slice(-3), [
    `- \`${turnedKey(2)}\`: ${found[0].line}`,
    `- \`${spikedKey("other", 2)}\`: ${found[1].line}`,
    "",
  ]);
});

test("a count of the step dependence only falls: a rise needs its cause, which is kept beside it, and a fall waits for an acceptance", () => {
  const counts = Object.fromEntries(HELD_ROWS.map((row) => [row, 5]));
  const held: Held = Object.fromEntries(HELD_ROWS.map((row) => [row, { most: 5, cause: "first" }]));
  assert.deepEqual(judgedOf(counts, held), { rose: [], slack: [] });
  const [first, second] = HELD_ROWS;
  const moved = { ...counts, [first]: 7, [second]: 3 };
  assert.deepEqual(judgedOf(moved, held), {
    rose: [`rose: ${first} 7 over 5 held`],
    slack: [`slack: ${second} 3 under 5 held`],
  });
  const refused = acceptedOf(moved, held, null);
  assert.deepEqual(refused.refused, [`${first} 7 over 5 held`]);
  const fallen = acceptedOf({ ...counts, [second]: 3 }, held, null);
  assert.deepEqual(fallen.refused, []);
  assert.deepEqual(fallen.held[second], { most: 3, cause: "first" });
  const risen = acceptedOf(moved, held, "#45: a rounding flip");
  assert.deepEqual(risen.held[first], { most: 7, cause: "#45: a rounding flip" });
  assert.deepEqual(risen.held[second], { most: 3, cause: "first" });
  assert.deepEqual(judgedOf(moved, risen.held), { rose: [], slack: [] });
  assert.deepEqual(judgedOf(counts, {}).rose.length, HELD_ROWS.length);
  assert.throws(() => judgedOf({}, held), /hold no row/);
  assert.deepEqual(countsIn("| `detail-heat` | 2 734 | x |\n| `solid` | 7 | 12 `bodies` |\n"), {
    "detail-heat": 2734,
    solid: 7,
  });
});
