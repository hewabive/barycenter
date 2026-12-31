import assert from "node:assert/strict";
import { test } from "node:test";
import { sightOf } from "../census/sight.ts";
import { layerOf } from "../forming/layer.ts";
import {
  conservedOf,
  countedOf,
  issueOf,
  judgedOf,
  likeSunOf,
  linesOf,
  type Row,
  rebuiltOf,
  rowsOf,
  scoreOf,
  spreadOver,
  tagOf,
  targetsOf,
  unsureIn,
  valleyOf,
  whereOf,
  whereShown,
} from "../forming/rows.ts";
import {
  DISKS,
  type Disk,
  ironsOf,
  type Kept,
  type Looked,
  numberlessIn,
  numberlessOver,
  seenOf,
  unseen,
} from "../forming/seen.ts";
import { apartOf } from "../forming/sized.ts";
import { READINGS, starJudgedOf, starTargetsOf } from "../forming/stars.ts";
import { SURE } from "../forming/sure.ts";
import { HALVES, type Ties, untied } from "../forming/tie.ts";
import {
  ASTRONOMICAL_UNIT,
  DAY,
  EARTH_MASS,
  EARTH_RADIUS,
  GRAVITY,
  SUN_MASS,
} from "../src/physics.ts";

function diskOf(bodies: Kept[], leans = bodies.map(() => 1), ties = untied()): Disk {
  return {
    iron: 0,
    cost: 0,
    formed: bodies,
    fell: 0,
    bodies,
    ejected: [],
    fallen: [],
    drawn: [],
    joined: 0,
    events: 0,
    unsettled: 0,
    numberless: 0,
    excess: 0,
    cut: false,
    crossed: undefined,
    chain: undefined,
    broken: undefined,
    seen: { ...unseen(), leans, ties },
  };
}

const near = (ours: number, theirs: number) =>
  assert.ok(Math.abs(ours - theirs) < 1e-12, `${ours} against ${theirs}`);

test("each bin of Fulton and others 2021 judged in the forming sheet has their own error within the factor of two", () => {
  const binned = targetsOf(ironsOf(DISKS)).filter(({ id }) => /^(orbit|iron)-\d/.test(id));
  assert.ok(binned.length > 0);
  for (const { id, error, bound, theirs } of binned) {
    assert.ok(error !== null, id);
    assert.ok(Math.exp(error.up) < bound[1] / theirs, `${id} above`);
    assert.ok(Math.exp(-error.down) > bound[0] / theirs, `${id} below`);
  }
});

test("a row is out only beyond its bound by more than twice its σ, theirs and ours together", () => {
  const row = (ours: number, up: number): Row => ({
    id: "probe",
    theirs: 1,
    shown: "1",
    bound: [0.5, 2],
    error: { down: 0, up, from: "probe" },
    issues: {},
    says: "probe",
    ours,
  });
  assert.equal(whereOf(row(1.5, 0), 0.1), "within");
  assert.equal(whereOf(row(2.4, 0), 0.01), "out");
  assert.equal(whereOf(row(2.4, 0), 0.3), "near");
  assert.equal(whereOf(row(2.4, 0.2), 0.01), "near");
});

test("a row that counts none is out only where three over the disks it counted lies below its bound", () => {
  const none = (read: number, disks: number) => {
    const bare = Array.from({ length: disks }, () => diskOf([]));
    const some = bare.map(
      (disk, seed): Disk =>
        seed < read ? { ...disk, read: { bodies: [], seen: unseen(), flaws: [] } } : disk,
    );
    const { rows } = starJudgedOf(
      READINGS.map(() => some),
      "module",
      [],
    );
    return new Map(
      rows.map((row) => [
        row.id,
        { few: row.few ?? 0, where: whereOf(row, 0), unsure: unsureIn(row, 0) },
      ]),
    );
  };
  const [few, many] = [none(300, 1200), none(1200, 1200)];
  near(few.get("bryant")?.few ?? 0, 3 / 1200);
  assert.equal(few.get("bryant")?.where, "near");
  assert.equal(few.get("bryant")?.unsure, "none counted");
  near(many.get("bryant")?.few ?? 0, 3 / 4800);
  assert.equal(many.get("bryant")?.where, "out");
  assert.equal(many.get("bryant")?.unsure, null);
  near(few.get("kiefer-brown")?.few ?? 0, 3 / 4800);
  assert.equal(few.get("kiefer-brown")?.where, "out");
  assert.equal(few.get("grether-brown")?.where, "within");
  const { rows } = judgedOf(
    Array.from({ length: 200 }, () => diskOf([])),
    "module",
    [],
  );
  const hot = rows.find(({ id }) => id === "hot");
  assert.ok(hot !== undefined);
  near(hot.few ?? 0, 3 / 200);
  assert.equal(whereOf(hot, 0), "near");
});

test("a verdict is unsure where counts drawn anew by the same law give another more than once in twenty", () => {
  const [stars, theirs] = [1000, 0.1];
  const verdictOf = (count: number) => {
    const row: Row = {
      id: "probe",
      theirs,
      shown: String(theirs),
      bound: [theirs / 2, theirs * 2],
      error: null,
      issues: {},
      says: "probe",
      ours: count / stars,
    };
    const sigma = Math.sqrt(count) / stars;
    return { where: whereOf(row, sigma), unsure: unsureIn(row, sigma) };
  };
  const againAt = (count: number) => {
    const { where } = verdictOf(count);
    const chances = Array.from({ length: 4 * count }, () => 0);
    chances[0] = Math.exp(-count);
    for (let drawn = 1; drawn < chances.length; drawn++) {
      chances[drawn] = (chances[drawn - 1] * count) / drawn;
    }
    return chances.reduce(
      (sum, chance, drawn) => sum + (verdictOf(drawn).where === where ? chance : 0),
      0,
    );
  };
  for (const count of [100, 170, 185, 195, 205, 225, 240, 260, 300]) {
    const [{ unsure }, again] = [verdictOf(count), againAt(count)];
    const told = unsure === null ? null : Number.parseInt(unsure, 10) / 100;
    assert.ok(
      told === null ? again > SURE - 0.02 : again < SURE + 0.02 && Math.abs(told - again) < 0.05,
      `${count}: ${unsure}, drawn anew ${again}`,
    );
  }
  assert.equal(verdictOf(100).unsure, null);
  assert.equal(verdictOf(300).unsure, null);
  assert.notEqual(verdictOf(195).unsure, null);
});

test("a power whose sign turns is judged by what it makes over its span and not by its logarithm", () => {
  const fall = targetsOf(ironsOf(DISKS)).find(({ id }) => id === "valley-fall");
  assert.ok(fall !== undefined);
  const missed = [0.06, 1e-6, -1e-6, -0.02].map((ours) => scoreOf([{ ...fall, ours }]).miss);
  const awaited = [0.03, 0.09, 0.09, 0.11].map((apart) => apart * Math.log(10));
  for (const [index, miss] of missed.entries()) {
    assert.ok(Math.abs(miss - awaited[index]) < 1e-5, `${miss} for ${awaited[index]}`);
  }
  assert.equal(whereOf({ ...fall, ours: 0.06 }, 0.01), "within");
  assert.equal(whereOf({ ...fall, ours: -0.02 }, 0.05), "near");
  assert.equal(whereOf({ ...fall, ours: -0.02 }, 0.01), "out");
});

test("an out row names the issue of its own layout and side, or none", () => {
  const row = (ours: number): Row => ({
    id: "probe",
    theirs: 1,
    shown: "1",
    bound: [0.5, 2],
    error: null,
    issues: { module: { high: 1 }, layer: { low: 2, high: 3 } },
    says: "probe",
    ours,
  });
  assert.equal(issueOf(row(4), "module"), 1);
  assert.equal(issueOf(row(0.1), "module"), undefined);
  assert.equal(issueOf(row(0.1), "layer"), 2);
  assert.equal(issueOf(row(4), "layer"), 3);
  assert.equal(issueOf(row(4), "ladder"), undefined);
});

test("a sheet with one row a bin is merged into the present rows: orbits by their mean, iron by its stars", () => {
  const irons = [-0.45, -0.3, -0.3, -0.1, -0.1, -0.1];
  const found = new Map<string, number>([
    ["orbit-8", 6],
    ["orbit-9", 3],
    ["orbit-10", 0],
    ["iron-0", 0],
    ["iron-1", 10],
    ["iron-2", 4],
  ]);
  const rows = new Map(rebuiltOf(found, irons).map((row) => [row.id, row.ours]));
  assert.equal(rows.get("orbit-8-10"), 3);
  assert.ok(Math.abs((rows.get("iron-0-2") ?? 0) - (0 + 2 * 10 + 3 * 4) / 6) < 1e-12);
});

test("a count over all of Kepler's primaries is held from its print to that of lone stars", () => {
  const targets = new Map(targetsOf(ironsOf(1)).map((target) => [target.id, target]));
  const small = targets.get("hsu-1-8");
  assert.ok(small !== undefined);
  assert.equal(small.shown, "0.187 to 0.337");
  assert.deepEqual(small.bound, [0.187 / 2, 0.187 * 1.8 * 2]);
  assert.ok((small.error?.up ?? 0) > Math.log(2 / 1.8));
  for (const id of ["desert", "valley-1.59"]) {
    assert.ok((targets.get(id)?.upTo ?? 0) > (targets.get(id)?.theirs ?? 0), id);
  }
  for (const id of ["rv-inner", "hot", "valley"]) {
    assert.equal(targets.get(id)?.upTo, undefined, id);
  }
  const stars = new Map(starTargetsOf(ironsOf(1)).map((target) => [target.id, target]));
  assert.deepEqual(stars.get("dressing")?.bound, [2.5 / 2, 2.5 * 1.4 * 2]);
  assert.ok((stars.get("hardegree-m4")?.upTo ?? 0) > 1.36);
  for (const id of ["johnson-0.4", "bryant", "montet"]) {
    assert.equal(stars.get(id)?.upTo, undefined, id);
  }
  const missOver = (ours: number) => scoreOf([{ ...small, ours }]).miss;
  assert.equal(missOver(0.25), 0);
  assert.ok(Math.abs(missOver(0.187 / 3) - Math.log(3)) < 1e-12);
  assert.ok(Math.abs(missOver(0.187 * 1.8 * 3) - Math.log(3)) < 1e-12);
});

test("giants of heavy stars are held to the span of the three forms Wolthoff and others 2022 cannot decide between", () => {
  const targets = new Map(starTargetsOf([0]).map((target) => [target.id, target]));
  const spanOf = (id: string) => {
    const { theirs, error } = targets.get(id) ?? { theirs: Number.NaN, error: null };
    return [-(error?.down ?? 0), error?.up ?? 0].map((side) => theirs * Math.exp(side));
  };
  const close = (ours: number, theirs: number) => Math.abs(ours / theirs - 1) < 0.01;
  const [level, spread] = [0.128, 0.027 / 0.128];
  const bellOf = (suns: number) => level * Math.exp(-0.5 * ((suns - 1.68) / 0.7) ** 2);
  const third = 0.673 * 3 ** 3.41 * Math.exp(-3 / 0.47);
  const last = 0.268 * 3 ** 1.57 * Math.exp(-3 / 0.9);
  assert.ok(close(targets.get("wolthoff-3")?.theirs ?? 0, bellOf(3)));
  const [low, high] = spanOf("wolthoff-3");
  assert.ok(close(low, bellOf(3) * (1 - spread)), `${low}`);
  assert.ok(close(high, Math.max(third, last) * (1 + spread)), `${high}`);
  const [least, most] = spanOf("wolthoff-2");
  assert.ok(least < bellOf(2) * (1 - spread) && close(most, bellOf(2) * (1 + spread)));
});

test("close giants of evolved stars are the mean of our readings by the stars of Wolthoff and others 2022 in each", () => {
  const near = starTargetsOf([0]).find(({ id }) => id === "wolthoff-80-285");
  assert.ok(near !== undefined);
  const slope = () => Number.NaN;
  assert.ok(Math.abs(near.oursOf(() => 0.3, slope) - 0.3) < 1e-12);
  const heavy = near.oursOf((_, [{ suns }]) => (suns > 2.25 ? 1 : 0), slope);
  assert.ok(Math.abs(heavy - (94 + 56 + 21) / 639) < 1e-12);
  assert.ok(near.covers.every((reading) => READINGS.includes(reading)));
});

test("a row a layout drew from is shown and not counted; the module counts every row it gives", () => {
  const rows: Row[] = targetsOf(ironsOf(40)).map((target) => ({ ...target, ours: target.theirs }));
  const told = rows.filter(({ id }) => tagOf("module", id) !== "beside");
  assert.deepEqual(
    told.map(({ id }) => id),
    ["chains"],
  );
  const ladder = rows.filter((row) => countedOf(row, tagOf("ladder", row.id)));
  const ids = new Set(ladder.map(({ id }) => id));
  for (const input of [
    "giants-300",
    "giants-30",
    "orbit-0",
    "orbit-8-10",
    "stretch",
    "seen-together",
  ]) {
    assert.equal(tagOf("ladder", input), "input", input);
    assert.ok(!ids.has(input), input);
  }
  assert.equal(tagOf("ladder", "iron-slope"), "held");
  assert.equal(tagOf("ladder", "seen-2"), "beside");
  for (const input of [
    "giants-30",
    "orbit-5",
    "orbit-8-10",
    "hsu-2-0.5",
    "seen-alone",
    "apart-10",
    "heavier",
    "periods-2.1",
    "iron-slope",
    "orbit-0",
    "orbit-4",
    "free",
    "free-slope",
  ]) {
    assert.equal(tagOf("layer", input), "input", input);
  }
  assert.equal(tagOf("ladder", "hot"), "input");
  for (const held of ["iron-3", "hot", "free-jupiters"]) {
    assert.equal(tagOf("layer", held), "held", held);
  }
  const missing = { ...rows[0], ours: Number.NaN };
  assert.equal(countedOf(missing, "held"), false);
});

test("a draw that gives a row no value is left out of its σ and of the scores, and is counted", () => {
  const [one, two, three] = targetsOf(ironsOf(40)).map((target) => ({
    ...target,
    ours: target.theirs,
  }));
  const none = Number.NaN;
  const drawn = [
    [one.theirs, two.theirs, none],
    [one.theirs, none, none],
    [one.theirs, 1.5 * two.theirs, none],
  ];
  const { sigmas, valueless, spread } = spreadOver(
    [one, two, three],
    ["held", "held", "held"],
    drawn,
  );
  assert.deepEqual(valueless, [0, 1, 3]);
  assert.equal(sigmas[0], 0);
  near(sigmas[1] / two.theirs, 0.5 / Math.sqrt(2));
  assert.ok(Number.isNaN(sigmas[2]));
  assert.ok(Number.isFinite(spread.within) && Number.isFinite(spread.miss));
});

test("the chains kept whole are told in every layout, held to nothing and out of the score", () => {
  const chains = targetsOf(ironsOf(40)).find(({ id }) => id === "chains");
  assert.ok(chains !== undefined);
  const row = { ...chains, ours: 1 };
  assert.equal(whereOf(row, 0.01), "out");
  for (const layout of ["module", "ladder", "layer"] as const) {
    const tag = tagOf(layout, row.id);
    assert.equal(tag, "told");
    assert.equal(countedOf(row, tag), false);
    assert.equal(whereShown(row, 0.01, tag), "—");
  }
  assert.equal(whereShown(row, 0.01, "beside"), "out");
});

test("the tie rows count as their surveys measured: M sin i along the census's line of sight, Kepler's finds, the halves of each work and Bayes from three parts", () => {
  const inner: Kept = { mass: 5, orbit: 0.1, stretch: 0, size: 2 };
  const giant: Kept = { mass: 300, orbit: 3, stretch: 0.1, size: 11 };
  const tied = (ties: Partial<Ties>): Ties => ({ ...untied(), ...ties });
  const found = [
    diskOf(
      [inner, giant],
      [1, 1],
      tied({ bonomo2023: [0.02, 0.02], bonomo2025: [0.02, 0.02], zhu: [0.01, 0.01] }),
    ),
    diskOf([inner], [1], tied({ bonomo2023: [0.04, 0], bonomo2025: [0.02, 0], zhu: [0.03, 0] })),
    diskOf([inner], [0.3]),
    diskOf([giant], [1]),
    diskOf([inner, giant], [1, 0.05]),
  ];
  const rows = new Map(rowsOf(found, targetsOf(ironsOf(5))).map((row) => [row.id, row.ours]));
  assert.equal(rows.get("rv-inner"), 3 / 5);
  assert.equal(rows.get("cold-inner"), 1 / 3);
  assert.equal(rows.get("inner-cold"), 1 / 2);
  near(rows.get("cold-small-2023") ?? 0, 1 / 3);
  const halved = (
    { transit, sighted }: { transit: number; sighted: number },
    looked: number,
    seen: number,
  ) => (transit * looked + sighted * seen) / (transit + sighted);
  const coldSmall = halved(HALVES.bonomo2025, 1 / 2, 1 / 4);
  const coldSuper = halved(HALVES.zhu, 1 / 4, 1 / 3);
  near(rows.get("cold-small-2025") ?? 0, coldSmall);
  near(rows.get("small-cold-2025") ?? 0, (3 / 5) * coldSmall * (5 / 2));
  near(rows.get("cold-super") ?? 0, coldSuper);
  near(rows.get("super-cold") ?? 0, (4 / 5) * coldSuper * (5 / 2));
  const mixed: Kept = { mass: 30, orbit: 0.2, stretch: 0, size: 5 };
  const coldSmallOf = (lean: number) =>
    rowsOf(
      [
        diskOf([inner, mixed, giant], [1, lean, 1]),
        diskOf([inner], [1], tied({ bonomo2025: [0.02, 0] })),
      ],
      targetsOf(ironsOf(2)),
    ).find(({ id }) => id === "cold-small-2025")?.ours;
  assert.equal(coldSmallOf(1), 0);
  near(coldSmallOf(0.5) ?? 0, halved(HALVES.bonomo2025, 0, 1 / 2));
  assert.throws(() => rowsOf([diskOf([inner], [])], targetsOf(ironsOf(1))), /no lean/);
  const tieLineOf = (disks: Disk[]) =>
    linesOf(disks, false).some((line) => line.startsWith("Stars with a planet of each class"));
  assert.ok(tieLineOf(found));
  assert.ok(!tieLineOf([diskOf([inner], [])]));
  for (const id of ["rv-inner", "cold-inner", "inner-cold", "cold-super", "small-cold-2025"]) {
    assert.equal(tagOf("ladder", id), "held", id);
    assert.equal(tagOf("layer", id), "held", id);
    assert.equal(tagOf("module", id), "beside", id);
  }
});

test("Kepler's eye leans each body to the census's line of sight of its seed and ties a cold giant to the small planets it finds along the same look", () => {
  const body = (mass: number, gas: number, orbit: number, size: number): Looked => ({
    solids: (mass - gas) * EARTH_MASS,
    gas: gas * EARTH_MASS,
    orbit: orbit * ASTRONOMICAL_UNIT,
    stretch: 0,
    tilt: 0,
    radius: size * EARTH_RADIUS,
  });
  const small = body(5, 0, 0.05, 2);
  const giant = body(300, 280, 3, 11);
  const seed = 17;
  const sight = sightOf(seed);
  const alone = seenOf([small, giant], seed);
  for (const lean of alone.leans) {
    near(lean, Math.sqrt(1 - sight.z ** 2));
  }
  for (const name of ["bonomo2023", "bonomo2025", "zhu"] as const) {
    assert.ok(alone.ties[name][0] > 0, name);
    assert.equal(alone.ties[name][1], alone.ties[name][0], name);
  }
  const mixed = seenOf([small, body(30, 3, 0.2, 5), giant], seed);
  assert.equal(mixed.ties.bonomo2025[0], 0);
  assert.ok(mixed.ties.bonomo2023[0] > 0);
});

test("radii are judged smeared as measured, the valley where planets are fewest, and the spread about a power of the mass", () => {
  const orbitOf = (days: number) =>
    Math.cbrt((GRAVITY * SUN_MASS * (days * DAY) ** 2) / (4 * Math.PI ** 2)) / ASTRONOMICAL_UNIT;
  const rowsFor = (bodies: Kept[]) =>
    new Map(rowsOf([diskOf(bodies)], targetsOf(ironsOf(1))).map((row) => [row.id, row.ours]));
  const one = rowsFor([{ mass: 4, orbit: orbitOf(10), stretch: 0, size: 1.68 }]);
  const floor = one.get("valley-1.59") ?? 0;
  assert.ok(floor > 0.3 && floor < 0.4, `${floor}`);
  const bins = ["valley-1.29", "valley-1.59", "valley-2.19"].map((id) => one.get(id) ?? 0);
  assert.ok(bins.reduce((sum, share) => sum + share, 0) < 1);
  assert.equal(
    rowsFor([{ mass: 4, orbit: orbitOf(200), stretch: 0, size: 1.68 }]).get("valley-1.59"),
    0,
  );
  const planets: Kept[] = [];
  for (let step = 0; step < 40; step++) {
    const days = 3 * 10 ** (step / 39);
    for (let size = 0; size < 200; size++) {
      const radius = 4 ** (size / 199);
      if (Math.abs(Math.log(radius / 1.9) + 0.09 * Math.log(days / 10)) > 0.08) {
        planets.push({ mass: 5, orbit: orbitOf(days), stretch: 0, size: radius });
      }
    }
  }
  const valley = valleyOf(planets);
  assert.ok(Math.abs(valley.fall - 0.09) <= 0.02, `${valley.fall}`);
  assert.ok(Math.abs(valley.at - 1.9) < 0.1, `${valley.at}`);
  const powered = [3, 5, 10, 30, 100].map((mass) => ({
    mass,
    orbit: orbitOf(10),
    stretch: 0,
    size: mass ** 0.5,
  }));
  assert.ok((rowsFor(powered).get("scatter-neptunian") ?? 1) < 1e-9);
  for (const id of ["valley", "valley-1.59", "valley-fall", "desert", "scatter-terran"]) {
    assert.equal(tagOf("ladder", id), "held", id);
    assert.equal(tagOf("module", id), "beside", id);
  }
  for (const id of ["valley", "valley-1.29", "valley-1.59", "valley-2.19"]) {
    assert.equal(tagOf("layer", id), "input", id);
  }
  for (const id of ["valley-fall", "desert"]) {
    assert.equal(tagOf("layer", id), "beside", id);
  }
  for (const id of ["scatter-terran", "scatter-neptunian", "scatter-jovian"]) {
    assert.equal(tagOf("layer", id), "held", id);
  }
});

test("rows of radii stand on the disks whose planets are read at their age, rows of masses on every disk", () => {
  const giant = { mass: 300, orbit: 3, stretch: 0, size: 11 };
  const [cold, warm] = [1.9, 2.3].map((size) => ({ mass: 6, orbit: 0.05, stretch: 0, size }));
  const plain = [diskOf([cold]), diskOf([cold, giant]), diskOf([cold, giant]), diskOf([])];
  const read = [
    { ...plain[0], read: { bodies: [warm], seen: unseen(), flaws: [] } },
    ...plain.slice(1),
  ];
  const valuesIn = (disks: Disk[]) =>
    new Map(rowsOf(disks, targetsOf(ironsOf(4))).map((row) => [row.id, row.ours]));
  const told = ["giants-30", "hsu-1-0.5", "hsu-2-0.5"];
  assert.deepEqual(
    [plain, read].map((disks) => told.map((id) => valuesIn(disks).get(id))),
    [
      [50, 0.75, 0],
      [50, 0, 1],
    ],
  );
  const starred = [plain, read].map((disks) => {
    const { rows } = starJudgedOf(
      READINGS.map(() => disks),
      "module",
      [],
    );
    return ["mass-0.9-1.1", "dressing"].map((id) => rows.find((row) => row.id === id)?.ours);
  });
  assert.deepEqual(starred, [
    [50, 0.75],
    [50, 1],
  ]);
});

test("the Solar System is like itself, and no more with a planet inside Mercury, without its giants or with too few bare planets", () => {
  const planet = (mass: number, orbit: number, fluid = false) => ({
    mass,
    orbit,
    stretch: 0,
    size: 1,
    fluid,
  });
  const inner = [planet(0.055, 0.387), planet(0.815, 0.723), planet(1, 1), planet(0.107, 1.524)];
  const outer = [
    planet(317.8, 5.2, true),
    planet(95.2, 9.58, true),
    planet(14.5, 19.2, true),
    planet(17.1, 30.1, true),
  ];
  const likeOf = (bodies: Kept[]) => likeSunOf(diskOf(bodies));
  assert.deepEqual(likeOf([...inner, ...outer]), [true, true, true]);
  assert.deepEqual(likeOf([planet(3, 0.1), ...inner, ...outer]), [true, true, false]);
  assert.deepEqual(likeOf([...inner, ...outer.slice(2)]), [false, true, true]);
  assert.deepEqual(likeOf([...inner.slice(1), planet(5, 2, true)]), [false, false, true]);
  const likeLineOf = (bodies: Kept[]) =>
    linesOf([diskOf(bodies)], true).find((line) => line.startsWith("Like the Solar System"));
  assert.match(likeLineOf([...inner, ...outer]) ?? "", /100\.00 % with all three/);
  assert.equal(likeLineOf([{ mass: 1, orbit: 1, stretch: 0, size: 1 }]), undefined);
});

test("a planet whose climate throws is named with its error, and hides none of its neighbours", () => {
  const thrown = new Error("the walk ends beyond its bound");
  const readBut = (fails: (some: number[]) => boolean) => (some: number[]) => {
    if (fails(some)) {
      throw thrown;
    }
    return some.map((one) => one * 10);
  };
  const planets = [1, 2, 3];
  const readIf = (fails: (some: number[]) => boolean) => apartOf(planets, readBut(fails));
  assert.deepEqual(
    readIf(() => false),
    [10, 20, 30],
  );
  assert.deepEqual(
    readIf((some) => some.includes(2)),
    [10, thrown, 30],
  );
  assert.deepEqual(
    readIf((some) => some.length > 1),
    [thrown, thrown, thrown],
    "an error of the planets together is told of each",
  );
});

test("the layer of a Sun disk draws free planets and records each power of ten of mass", () => {
  const layer = layerOf(2);
  assert.ok((layer.free?.added.length ?? 0) > 0);
  assert.equal(conservedOf([layer]).find(({ id }) => id === "unrecorded")?.count, 0);
});

test("a sheet counts each disk with a body whose mass, orbit, stretch or tilt is no finite number", () => {
  const sound: Looked = {
    solids: EARTH_MASS,
    gas: 0,
    orbit: ASTRONOMICAL_UNIT,
    stretch: 0,
    tilt: 0,
  };
  assert.equal(numberlessIn([sound]), 0);
  for (const place of ["solids", "gas", "orbit", "stretch", "tilt"] as const) {
    for (const value of [Number.NaN, Number.POSITIVE_INFINITY]) {
      assert.equal(numberlessIn([sound, { ...sound, [place]: value }]), 1, `${place} ${value}`);
    }
  }
  const [formed, lost] = [sound, { ...sound, solids: Number.NaN }];
  assert.equal(numberlessOver([formed, lost], [sound]), 1, "left out as the gas ends");
  assert.equal(numberlessOver([formed, { ...sound, orbit: Number.NaN }], [sound]), 1);
  assert.equal(numberlessOver([formed, lost], [sound, { ...sound, tilt: Number.NaN }]), 1);
  assert.equal(numberlessOver([formed], [sound]), 0);
  const countOf = (found: Disk[]) => conservedOf(found).find(({ id }) => id === "numberless");
  const disk = diskOf([]);
  assert.equal(countOf([disk, disk])?.count, 0);
  assert.equal(countOf([disk, { ...disk, numberless: 2 }])?.count, 1);
  assert.match(countOf([disk, { ...disk, numberless: 2 }])?.says ?? "", /: 2 bodies$/);
});
