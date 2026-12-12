import assert from "node:assert/strict";
import { test } from "node:test";
import { layerOf } from "../forming/layer.ts";
import {
  conservedOf,
  countedOf,
  issueOf,
  type Row,
  rebuiltOf,
  rowsOf,
  tagOf,
  targetsOf,
  valleyOf,
  whereOf,
} from "../forming/rows.ts";
import { DISKS, type Disk, ironsOf, type Kept } from "../forming/seen.ts";
import { ASTRONOMICAL_UNIT, DAY, GRAVITY, SUN_MASS } from "../src/physics.ts";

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

test("a row a layout drew from is shown and not counted; the module counts every row it gives", () => {
  const rows: Row[] = targetsOf(ironsOf(40)).map((target) => ({ ...target, ours: target.theirs }));
  assert.ok(rows.every(({ id }) => tagOf("module", id) === "beside"));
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

test("the conditional rows count stars with one class among stars with the other, held for every laid layout", () => {
  const disk = (bodies: Kept[]): Disk => ({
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
    excess: 0,
    cut: false,
    crossed: undefined,
    chain: undefined,
    broken: undefined,
    seen: {
      counts: [0, 0, 0, 0, 0, 0],
      singles: [0, 0],
      multis: [0, 0],
      ratios: [],
      apart: [],
      heavier: [0, 0],
      found: [0, 0, 0],
    },
  });
  const inner: Kept = { mass: 5, orbit: 0.1, stretch: 0, size: 2 };
  const giant: Kept = { mass: 300, orbit: 3, stretch: 0.1, size: 11 };
  const found = [disk([inner, giant]), disk([inner]), disk([inner]), disk([giant]), disk([])];
  const rows = new Map(rowsOf(found, targetsOf(ironsOf(5))).map((row) => [row.id, row.ours]));
  assert.equal(rows.get("rv-inner"), 3 / 5);
  assert.equal(rows.get("cold-inner"), 1 / 3);
  assert.equal(rows.get("inner-cold"), 1 / 2);
  assert.equal(rows.get("cold-small-2023"), 1 / 3);
  assert.equal(rows.get("super-cold"), 1 / 2);
  for (const id of ["rv-inner", "cold-inner", "inner-cold", "cold-super", "small-cold-2025"]) {
    assert.equal(tagOf("ladder", id), "held", id);
    assert.equal(tagOf("layer", id), "held", id);
    assert.equal(tagOf("module", id), "beside", id);
  }
});

test("radii are judged smeared as measured, the valley where planets are fewest, and the spread about a power of the mass", () => {
  const orbitOf = (days: number) =>
    Math.cbrt((GRAVITY * SUN_MASS * (days * DAY) ** 2) / (4 * Math.PI ** 2)) / ASTRONOMICAL_UNIT;
  const disk = (bodies: Kept[]): Disk => ({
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
    excess: 0,
    cut: false,
    crossed: undefined,
    chain: undefined,
    broken: undefined,
    seen: {
      counts: [0, 0, 0, 0, 0, 0],
      singles: [0, 0],
      multis: [0, 0],
      ratios: [],
      apart: [],
      heavier: [0, 0],
      found: [0, 0, 0],
    },
  });
  const rowsFor = (bodies: Kept[]) =>
    new Map(rowsOf([disk(bodies)], targetsOf(ironsOf(1))).map((row) => [row.id, row.ours]));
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

test("the layer of a Sun disk draws free planets and records each power of ten of mass", () => {
  const layer = layerOf(2);
  assert.ok((layer.free?.added.length ?? 0) > 0);
  assert.equal(conservedOf([layer]).find(({ id }) => id === "unrecorded")?.count, 0);
});
