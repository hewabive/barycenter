import assert from "node:assert/strict";
import { test } from "node:test";
import { DISKS, ironsOf } from "../forming/disks.ts";
import { type Row, rebuiltOf, targetsOf, whereOf } from "../forming/rows.ts";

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
