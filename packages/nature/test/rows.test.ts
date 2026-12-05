import assert from "node:assert/strict";
import { test } from "node:test";
import {
  countedOf,
  type Row,
  rebuiltOf,
  rowsOf,
  tagOf,
  targetsOf,
  whereOf,
} from "../forming/rows.ts";
import { DISKS, type Disk, ironsOf, type Kept } from "../forming/seen.ts";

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
  ]) {
    assert.equal(tagOf("layer", input), "input", input);
  }
  for (const held of ["orbit-0", "orbit-4", "iron-3", "iron-slope", "free"]) {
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
