import assert from "node:assert/strict";
import { test } from "node:test";
import { SEA_SALT, type Zoned, zonedClimate } from "../src/bands.ts";
import { thickestCap } from "../src/phases.ts";
import {
  columnOf,
  DAMP_LEAST,
  DAY,
  EARTH_MASS,
  EARTH_RADIUS,
  gravityOf,
  stocked,
} from "../src/physics.ts";
import { rockBedOf } from "../src/pour.ts";
import { GASES, type Gas } from "../src/types.ts";

const BAR = 1e5;

interface Held {
  light: number;
  day: number;
  mass?: number;
  radius?: number;
  hue?: number;
  water?: number;
  flow?: number;
  cold?: number;
  boil?: number;
  laid?: boolean;
  lent?: number;
  stock: Partial<Record<Gas, number>>;
}

const held = (asked: Held): Zoned => {
  const mass = (asked.mass ?? 1) * EARTH_MASS;
  const radius = (asked.radius ?? 1) * EARTH_RADIUS;
  return zonedClimate(
    {
      glow: 4 * Math.PI * asked.light,
      distance: 1,
      pull: gravityOf(mass, radius),
      hue: asked.hue ?? 2566,
      stock: stocked(asked.stock),
      pool: columnOf(mass, radius) * DAMP_LEAST,
      frozen: false,
      ...(asked.cold === undefined ? {} : { cold: asked.cold }),
      ...(asked.boil === undefined ? {} : { boil: asked.boil }),
      ...(asked.laid === undefined ? {} : { laid: asked.laid }),
    },
    {
      sky: { lean: 0, stretch: 0, year: asked.day * DAY, day: asked.day * DAY, facing: true },
      host: asked.light,
      lent: asked.lent ?? 0,
      fall: 0,
      mass,
      radius,
      water: asked.water ?? 0,
      salt: SEA_SALT * (asked.water ?? 0),
      bed: rockBedOf(mass, radius, false, 0),
      flow: asked.flow ?? 0,
    },
    null,
  );
};

const aloft = ({ climate }: Zoned, gas: Gas) =>
  (climate.gases[GASES.indexOf(gas)] ?? 0) * climate.air;

const OUTER = {
  f: { light: 0.382 * 1361, day: 9.21, mass: 1.039, radius: 1.045 },
  g: { light: 0.258 * 1361, day: 12.35, mass: 1.321, radius: 1.129 },
  h: { light: 0.165 * 1361, day: 18.77, mass: 0.326, radius: 0.755 },
};

test("a companion far fainter than the host warms a thin night by no more than its own light", () => {
  for (const share of [3, 10]) {
    for (const pressure of [0.005, 0.009]) {
      const asked = { light: share * 1361, day: 4, hue: 3000, stock: { nitrogen: pressure * BAR } };
      const alone = held(asked);
      const lent = 1e-6 * asked.light;
      const lit = held({ ...asked, lent });
      const said = `${share} Earths, ${pressure} bar: ${alone.climate.air} and ${lit.climate.air} Pa, nights ${alone.bands.cold} and ${lit.bands.cold} K`;
      assert.ok(Math.abs(lit.climate.air - alone.climate.air) <= 1e-3 * alone.climate.air, said);
      const warmed = 5.670374e-8 * (lit.bands.cold ** 4 - alone.bands.cold ** 4);
      assert.ok(Math.abs(warmed) <= lent, `${said}: ${warmed} of ${lent} W/m²`);
    }
  }
  assert.ok(
    held({ light: 3 * 1361, day: 4, hue: 3000, stock: { nitrogen: 900 } }).climate.air > 899,
  );
});

test("carbon dioxide air collapses on a night side at the pressures Wordsworth finds", () => {
  const published = [
    { mass: 1, radius: 1, fit: [-0.84e-10, 0.73e-6, -0.0022, 6.01] },
    { mass: 10, radius: 1.88, fit: [-0.81e-10, 0.63e-6, -0.0017, 6.34] },
  ];
  for (const { mass, radius, fit } of published) {
    for (const share of mass === 1 ? [0.4, 0.6, 1, 1.5, 2, 3] : [0.6, 1, 1.5, 2, 3]) {
      const light = share * 1366;
      const critical = 10 ** fit.reduce((sum, factor) => sum * light + factor, 0);
      const day = (2 * Math.PI) / (9.2e-9 * light ** 0.75) / DAY;
      const at = (pressure: number) =>
        aloft(
          held({ light, day, mass, radius, hue: 3400, stock: { "carbon dioxide": pressure } }),
          "carbon dioxide",
        );
      assert.ok(at(critical / 2) < 1, `${mass} ${share}: ${at(critical / 2)}`);
      assert.ok(at(2 * critical) > 1.99 * critical, `${mass} ${share}: ${at(2 * critical)}`);
    }
  }
});

test("nights under nitrogen are as cold as Turbet and others find on the outer TRAPPIST-1 planets", () => {
  for (const [name, thin, thick] of [
    ["f", 110, 140],
    ["g", 84, 123],
    ["h", 84, 120],
  ] as const) {
    const under = (pressure: number) => held({ ...OUTER[name], stock: { nitrogen: pressure } });
    const colder = under(0.1 * BAR).bands.cold;
    const warmer = under(BAR).bands.cold;
    assert.ok(Math.abs(colder - thin) < 21, `${name} ${colder}`);
    assert.ok(Math.abs(warmer - thick) < 15, `${name} ${warmer}`);
    assert.ok(aloft(under(0.025 * BAR), "nitrogen") > 0.0249 * BAR, name);
    assert.equal(under(0.004 * BAR).climate.air, 0);
  }
});

test("nitrogen holds back the collapse of carbon dioxide as Taniguchi and others find", () => {
  const at = (share: number, day: number, nitrogen: number, carbon: number) =>
    held({
      light: share * 1366,
      day,
      boil: 1e9,
      water: 1.4e21,
      laid: true,
      stock: { nitrogen: nitrogen * BAR, "carbon dioxide": carbon * BAR, water: 260 * BAR },
    });
  const kept = (...asked: Parameters<typeof at>) =>
    aloft(at(...asked), "carbon dioxide") > 0.99 * asked[3] * BAR;
  for (const carbon of [1, 0.1, 1e-2, 1e-3]) {
    assert.ok(!kept(0.3, 10.8, 0.1, carbon), `0.3 ${carbon}`);
    assert.ok(kept(0.5, 7.37, 1, carbon), `0.5 ${carbon}`);
  }
  for (const carbon of [0.1, 1e-2]) {
    assert.ok(!kept(0.4, 8.71, 0.1, carbon), `0.4 ${carbon}`);
  }
  assert.ok(!kept(0.3, 10.8, 1, 0.1) && kept(0.3, 10.8, 1, 1e-4));
  assert.ok(kept(0.4, 8.71, 1, 1) && kept(0.5, 7.37, 0.1, 1));
  for (const [share, day, nitrogen, carbon, night] of [
    [0.4, 8.71, 1, 1e-3, 144],
    [0.4, 8.71, 1, 1e-6, 136],
    [0.5, 7.37, 1, 0.1, 206],
    [0.5, 7.37, 1, 1e-2, 188],
    [0.5, 7.37, 1, 1e-3, 181],
    [0.5, 7.37, 1, 1e-6, 160],
  ] as const) {
    const { cold } = at(share, day, nitrogen, carbon).bands;
    assert.ok(Math.abs(cold - night) < 16, `${share} ${carbon}: ${cold}`);
  }
  assert.ok(at(0.5, 7.37, 1, 1e-3).bands.open > 0);
});

test("a still sea under a bar of nitrogen and 0.1 millibar of carbon dioxide is frozen over at 0.4 of the light, as Taniguchi and others find", {
  todo: "it stays open under its star over 0.0017 of it here, 0.0135 on 144 bands and 0.0150 on 576 of equal area: issue #522, held-bands.md and band-heat.md",
}, () => {
  const still = held({
    light: 0.4 * 1366,
    day: 8.71,
    boil: 1e9,
    water: 1.4e21,
    laid: true,
    stock: { nitrogen: BAR, "carbon dioxide": 1e-4 * BAR, water: 260 * BAR },
  });
  assert.equal(still.bands.open, 0);
});

test("ice on a dark night is as thick as Turbet and others let it be before it melts below", () => {
  const thick = (gas: Gas, flow: number) =>
    thickestCap(gas, (flow / 5.670374e-8) ** 0.25, 0, 9, flow);
  for (const [gas, flow, depth] of [
    ["carbon dioxide", 0.1, 915],
    ["carbon dioxide", 0.3, 287],
    ["oxygen", 0.1, 74.5],
    ["oxygen", 0.3, 9.2],
    ["methane", 0.1, 221],
    ["methane", 0.8, 14.9],
  ] as const) {
    assert.ok(Math.abs(thick(gas, flow) / depth - 1) < 0.06, `${gas} ${flow} ${thick(gas, flow)}`);
  }
  assert.ok(thick("nitrogen", 0.1) > 50 && thick("nitrogen", 0.1) < 90);
  assert.equal(thick("oxygen", 0.6), 0);
});

test("a night that cannot hold its ice gives all of it back, and one that can keeps it", () => {
  const under = (carbon: number, cold: number) =>
    held({
      light: 2 * 1361,
      day: 10,
      flow: 0.1,
      cold,
      hue: 3400,
      stock: { nitrogen: 2e4, "carbon dioxide": carbon * BAR },
    });
  const airless = (0.1 / 5.670374e-8) ** 0.25;
  const full = (1500 * 915 * 9.81 * 0.5) / BAR;
  const collapsed = under(0.5 * full, airless);
  assert.equal(collapsed.climate.air, 0);
  const lying = collapsed.bands.stores.find(({ gas }) => gas === "carbon dioxide");
  assert.ok(lying !== undefined && lying.cover > 0.2 && lying.cover < 0.45, `${lying?.cover}`);
  const back = under(1.2 * full, airless);
  assert.ok(aloft(back, "carbon dioxide") > 1.19 * full * BAR, `${back.climate.air}`);
  assert.equal(back.bands.stores.length, 0);
  assert.ok(
    aloft(under(0.5 * full, Number.POSITIVE_INFINITY), "carbon dioxide") > 0.49 * full * BAR,
  );
});
