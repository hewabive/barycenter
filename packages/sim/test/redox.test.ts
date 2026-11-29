import assert from "node:assert/strict";
import { test } from "node:test";
import { EARTH_MELT, EARTH_SEA } from "../src/carbon.ts";
import { ERUPTED } from "../src/heat.ts";
import { EARTH_AIR, EARTH_MASS, EARTH_RADIUS, gravityOf, YEAR } from "../src/physics.ts";
import {
  breathOf,
  CRUST_FERRIC,
  degassedSulfurOf,
  EMPTY_LEDGER,
  hydrogenOf,
  magmaRoomOf,
  reductantsOf,
  sulfurOf,
} from "../src/redox.ts";

const between = (value: number, low: number, high: number) => value >= low && value <= high;
const FACE = 4 * Math.PI * EARTH_RADIUS ** 2;
const PULL = gravityOf(EARTH_MASS, EARTH_RADIUS);
const OCEAN_OXYGEN = (1.4e21 * 8) / 9;
const TERA = 1e12 / YEAR;

test("the ridges of an Earth turn rock to serpentine for 1.2·10^12 mol of hydrogen a year", () => {
  const plated = reductantsOf(0, EARTH_MELT, true, EARTH_SEA, CRUST_FERRIC);
  assert.ok(between(plated.serpentine / TERA, 1.15, 1.25), `${plated.serpentine / TERA}`);
  assert.equal(reductantsOf(0, EARTH_MELT, false, EARTH_SEA, CRUST_FERRIC).serpentine, 0);
});

test("a crust as oxidized as the Earth's gives off the abiotic 0.6 Tmol of O2 equivalents a year", () => {
  const now = reductantsOf(0, EARTH_MELT, true, EARTH_SEA, 0.2).metamorphic / TERA;
  assert.ok(between(now, 1.15, 1.25), `${now} Tmol H2`);
  const fresh = reductantsOf(0, EARTH_MELT, true, EARTH_SEA, CRUST_FERRIC).metamorphic / TERA;
  assert.ok(between(fresh / now, 3, 5), `${fresh / now}`);
  const spent = reductantsOf(0, EARTH_MELT, true, EARTH_SEA, 0.6).metamorphic / TERA;
  assert.ok(spent < 0.1 * now, `${spent}`);
});

test("lava gives off most of its sulfur in thin air and little of it under a deep sea", () => {
  const melt = 8e-4 / 0.032065;
  assert.ok(between(degassedSulfurOf(EARTH_AIR) / melt, 0.85, 0.95));
  assert.ok(between(degassedSulfurOf(400 * EARTH_AIR) / melt, 0.13, 0.17));
  assert.equal(degassedSulfurOf(3000 * EARTH_AIR), 0);
  const ridges = (ERUPTED * EARTH_MELT * degassedSulfurOf(4e7)) / (1e11 / YEAR);
  assert.ok(between(ridges, 0.2, 1.8), `ridges give ${ridges}·10^11 mol of sulfur`);
  assert.ok(sulfurOf(100 * EARTH_AIR) > 2 * degassedSulfurOf(100 * EARTH_AIR) * 0.9);
  assert.ok(sulfurOf(EARTH_AIR) < degassedSulfurOf(EARTH_AIR));
});

test("hydrogen given off at 10^12 mol a year holds 1.5·10^-4 of the air of an Earth", () => {
  const air = [0, 0, 0, EARTH_AIR, 0, 0];
  const weights = [16, 17, 28, 28, 32, 44];
  const held = hydrogenOf(TERA, FACE, PULL, air, weights);
  const ratio = held / 2 / (EARTH_AIR / 28);
  assert.ok(between(ratio, 1.4e-4, 1.7e-4), `${ratio}`);
  const dioxide = hydrogenOf(TERA, FACE, PULL, [0, 0, 0, 0, 0, EARTH_AIR], weights);
  assert.ok(dioxide / 2 / (EARTH_AIR / 44) < ratio, "heavier air lets it escape faster");
  assert.equal(hydrogenOf(0, FACE, PULL, air, weights), 0);
});

test("the magma of an Earth takes the oxygen of about nine oceans before a third of its iron is ferric", () => {
  const oceans = magmaRoomOf(0.675 * EARTH_MASS) / OCEAN_OXYGEN;
  assert.ok(between(oceans, 8, 10), `${oceans}`);
});

test("oxygen left by lost water stays in the air only past the gas that reduces", () => {
  const span = 1e8 * YEAR;
  const flows = { ...EMPTY_LEDGER.flows, melted: EARTH_MELT * span, crust: 1e22 };
  const step = {
    time: span,
    flows,
    molten: 0,
    freed: 0,
    volcanic: TERA,
    plates: true,
    sea: EARTH_SEA,
    floor: 4e7,
    air: EARTH_AIR,
    mantle: 0.675 * EARTH_MASS,
    oxygen: 0,
  };
  const dry = breathOf(EMPTY_LEDGER, step);
  assert.equal(dry.ledger.oxygen, 0);
  assert.ok(dry.spare > TERA, `${dry.spare / TERA}`);
  const wet = breathOf(EMPTY_LEDGER, { ...step, freed: OCEAN_OXYGEN });
  assert.equal(wet.spare, 0);
  const kept = (wet.ledger.oxygen * 0.032) / OCEAN_OXYGEN;
  assert.ok(between(kept, 0.9, 1), `${kept}`);
  const molten = breathOf(EMPTY_LEDGER, { ...step, molten: OCEAN_OXYGEN });
  assert.equal(molten.ledger.oxygen, 0);
  assert.ok(Math.abs(molten.ledger.sunk - OCEAN_OXYGEN) < 1e-9 * OCEAN_OXYGEN);
  assert.ok(between(dry.ledger.ferric, CRUST_FERRIC, 0.3), `${dry.ledger.ferric}`);
});
