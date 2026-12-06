import assert from "node:assert/strict";
import { test } from "node:test";
import { hybridOf } from "../forming/hybrid.ts";
import { layerOf } from "../forming/layer.ts";
import { moduledOf } from "../forming/module.ts";
import { conservedOf } from "../forming/rows.ts";
import { hostOf, SUN } from "../forming/seen.ts";
import { GIANT_MASSES, PERIOD_SPAN, wolthoffClassOf } from "../src/architecture.ts";
import { massOf } from "../src/encounters.ts";
import { ASTRONOMICAL_UNIT, DAY, EARTH_MASS, GRAVITY, SUN_MASS } from "../src/physics.ts";

const edgeOf = (star: number) =>
  Math.cbrt((GRAVITY * star * (PERIOD_SPAN[1] * DAY) ** 2) / (4 * Math.PI ** 2)) /
  ASTRONOMICAL_UNIT;

test("the hybrid keeps the module's giants and outer bodies, draws the inner small planets and ledgers what it replaced", () => {
  const seed = 2;
  const { after } = moduledOf(seed);
  const hybrid = hybridOf(seed);
  const edge = edgeOf(SUN_MASS);
  const [least] = GIANT_MASSES;
  const kept = after.bodies.filter(
    (planet) => massOf(planet) >= least * EARTH_MASS || planet.orbit / ASTRONOMICAL_UNIT > edge,
  );
  for (const planet of kept) {
    assert.ok(
      hybrid.bodies.some(
        ({ mass, orbit }) =>
          Math.abs(mass - massOf(planet) / EARTH_MASS) < 1e-9 &&
          Math.abs(orbit - planet.orbit / ASTRONOMICAL_UNIT) < 1e-12,
      ),
    );
  }
  assert.ok(
    hybrid.bodies
      .filter(({ orbit }) => orbit <= edge)
      .every(
        ({ mass }) => mass < least || kept.some((planet) => massOf(planet) / EARTH_MASS === mass),
      ),
  );
  assert.equal(hybrid.conditioned?.replaced?.bodies, after.bodies.length - kept.length);
  assert.ok((hybrid.unledgered ?? 1) < 1e-12);
  assert.ok(hybrid.bodies.length > kept.length);
  assert.equal(hybrid.ejected.length, after.ejected.length);
  assert.ok((hybrid.free?.added.length ?? 0) > 0);
  const layer = layerOf(seed);
  assert.ok((layer.free?.added.length ?? 0) > 0);
  for (const disk of [hybrid, layer]) {
    assert.equal(conservedOf([disk]).find(({ id }) => id === "unrecorded")?.count, 0);
  }
  assert.deepEqual({ ...hybridOf(seed, SUN), cost: 0 }, { ...hybrid, cost: 0 });
});

test("round A stars the module's disk is drawn again until it holds a giant of Wolthoff's class as the draw asks", () => {
  const suns = 2;
  const hybrid = hybridOf(4, hostOf(suns, 1200));
  const thinned = hybrid.conditioned?.thinned;
  assert.ok(thinned?.met);
  const holds = hybrid.bodies.some(({ mass, orbit }) =>
    wolthoffClassOf(mass * EARTH_MASS, orbit * ASTRONOMICAL_UNIT, suns * SUN_MASS),
  );
  assert.equal(holds, thinned.wanted);
  assert.ok((hybrid.unledgered ?? 1) < 1e-12);
});
