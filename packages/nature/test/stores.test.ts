import assert from "node:assert/strict";
import { test } from "node:test";
import { type Frost, SEA_SALT, type Zoned, zonedClimate } from "../src/bands.ts";
import { audits } from "../src/books.ts";
import { adsorbingOf, DIOXIDE_WEIGHT, type Hoard } from "../src/carbon.ts";
import { BANDS, MIDDLES, SIZES } from "../src/grid.ts";
import { condensingAt, hydrateVapor, POINTS, thickestCap, vaporOf } from "../src/phases.ts";
import {
  ADSORBED_POWER,
  ASTRONOMICAL_UNIT,
  type Brine,
  aloftIn as borneIn,
  columnOf,
  DAMP_LEAST,
  DAY,
  EARTH_GRAVITY,
  EARTH_MASS,
  EARTH_RADIUS,
  fledApart,
  fledWithin,
  GIGAYEAR,
  gravityOf,
  ICE_DENSE,
  liftingOf,
  partialOf,
  SUN_HEAT,
  shoreOf,
  stocked,
  sumOf,
  YEAR,
} from "../src/physics.ts";
import { pooledOver, pooledWith, pressedPool, soakedUnder } from "../src/pool.ts";
import { rockBedOf } from "../src/pour.ts";
import { type Probe, probeOf } from "../src/probe.ts";
import { missesOf } from "../src/solve.ts";
import { CAPPED, filledOf, groupedBands, sealedUnder } from "../src/stores.ts";
import { TRIM_DIGITS } from "../src/trims.ts";
import { GASES, type Gas, type Physics, type Store, type Surface } from "../src/types.ts";
import { type Steamed, steamedLabel } from "./worlds.ts";

const BAR = 1e5;
const DEGREE = Math.PI / 180;
const DIGIT = 1e-4;
const ADDED = 1e-12;

interface World {
  light: number;
  stock: Partial<Record<Gas, number>>;
  lean?: number;
  water?: number;
  flow?: number;
  mass?: number;
  radius?: number;
  day?: number;
  year?: number;
  stretch?: number;
  frozen?: boolean;
  facing?: boolean;
  cold?: number;
  wet?: number | null;
  sunk?: number;
  brine?: Brine;
  laid?: boolean;
  steady?: boolean;
}

const worldOf = (asked: World, before: Frost | null = null): Zoned => {
  const { light, flow = 0.03, mass = EARTH_MASS, radius = EARTH_RADIUS, water = 0 } = asked;
  const pull = gravityOf(mass, radius);
  const year = asked.year ?? YEAR;
  return zonedClimate(
    {
      glow: 4 * Math.PI * light * ASTRONOMICAL_UNIT ** 2,
      distance: ASTRONOMICAL_UNIT,
      pull,
      hue: SUN_HEAT,
      stock: stocked({
        ...asked.stock,
        water: (water * pull) / (4 * Math.PI * radius ** 2),
      }),
      pool: columnOf(mass, radius) * DAMP_LEAST,
      frozen: asked.frozen ?? false,
      ...(asked.cold === undefined ? {} : { cold: asked.cold }),
      wet: asked.wet,
      ...(asked.sunk === undefined ? {} : { sunk: asked.sunk }),
      ...(asked.brine === undefined ? {} : { brine: asked.brine }),
      ...(asked.laid === undefined ? {} : { laid: asked.laid }),
    },
    {
      sky: {
        lean: (asked.lean ?? 0) * DEGREE,
        stretch: asked.stretch ?? 0,
        year,
        day: asked.facing ? year : (asked.day ?? DAY),
        facing: asked.facing ?? false,
      },
      host: light,
      lent: 0,
      fall: 0,
      mass,
      radius,
      water,
      salt: SEA_SALT * water,
      bed: rockBedOf(mass, radius, true, 0),
      flow,
      ...(asked.steady === undefined ? {} : { steady: asked.steady }),
    },
    before,
  );
};

const settled = (asked: World, before: Zoned | null = null): Zoned => {
  const from = before === null ? {} : { cold: before.cold, wet: before.wet };
  let found = worldOf({ ...asked, ...from }, before?.frost ?? null);
  for (let round = 0; round < 2; round++) {
    found = worldOf({ ...asked, cold: found.cold, wet: found.wet }, found.frost);
  }
  return found;
};

const chilled = (asked: World): Zoned =>
  settled({ ...asked, light: 0.2 * asked.light, stock: { ...asked.stock, "carbon dioxide": 10 } });

const aloftIn = ({ climate }: Zoned, gas: Gas) =>
  (climate.gases[GASES.indexOf(gas)] ?? 0) * climate.air;

const columnIn = ({ bands }: Zoned, gas: Gas): number =>
  bands.stores.filter((store) => store.gas === gas).reduce((sum, { column }) => sum + column, 0);
const storeIn = ({ bands }: Zoned, gas: Gas): Store | undefined =>
  bands.stores.find((store) => store.gas === gas);

const spannedIn = ({ spans }: Store): number =>
  spans.reduce((sum, edge, at) => sum + (at % 2 === 0 ? -edge : edge), 0) / 2;

const trimWidthOf = (value: number): number =>
  value === 0 ? 0 : 0.5 * 10 ** (Math.floor(Math.log10(Math.abs(value))) - (TRIM_DIGITS - 1));

const cagedIn = ({ bands }: Zoned): number =>
  bands.stores.find((store) => store.phase === "clathrate")?.column ?? 0;

test("caps melt at their base as deep as Turbet and others and Stern and others find", () => {
  for (const [flow, metres] of [
    [0.1, 120],
    [0.03, 360],
    [0.01, 1200],
  ]) {
    const top = condensingAt("carbon dioxide", BAR);
    const found = thickestCap("carbon dioxide", top, 2 * BAR, EARTH_GRAVITY, flow);
    assert.ok(Math.abs(found / metres - 1) < 0.12, `${flow}: ${found}`);
  }
  for (const [flow, metres] of [
    [0.018, 300],
    [0.004, 1400],
  ]) {
    const found = thickestCap("nitrogen", 37, 1, 0.617, flow);
    assert.ok(Math.abs(found / metres - 1) < 0.05, `${flow}: ${found}`);
  }
  assert.equal(thickestCap("ammonia", 50, 1, 1, 0.01), Number.POSITIVE_INFINITY);
});

test("caps of carbon dioxide fill to what Turbet and others find and then boil off at once", () => {
  for (const [flow, bars] of [
    [0.03, 4.5],
    [0.01, 15],
  ]) {
    let most = 0;
    let cover = 0;
    let after: Zoned | null = null;
    let frost: Frost | null = null;
    let cold = 150;
    for (let total = 0.5; total <= 30 && after === null; total += 0.5) {
      const world = worldOf(
        {
          light: 580,
          stock: { nitrogen: BAR, "carbon dioxide": total * BAR },
          water: 7e19,
          flow,
          cold,
          laid: true,
        },
        frost,
      );
      const store = storeIn(world, "carbon dioxide");
      const held = ((store?.column ?? 0) * EARTH_GRAVITY) / BAR;
      if (most > 0 && held < 0.1 * most) {
        after = world;
      } else {
        cover = held > most ? (store?.cover ?? 0) : cover;
        most = Math.max(most, held);
      }
      frost = world.frost;
      cold = world.cold;
    }
    assert.ok(most > 0.6 * bars && most < 1.6 * bars, `${flow}: ${most} bar`);
    assert.ok(cover > 0.04 && cover < 0.16, `${flow}: ${cover}`);
    assert.ok(after !== null && after.bands.open > 0.1, `${flow}: no sea opened`);
    assert.ok(aloftIn(after, "carbon dioxide") > most * BAR, `${aloftIn(after, "carbon dioxide")}`);
  }
});

test("full caps over a strong heat flow shrink as the air thickens, as Turbet and others find", () => {
  let frost: Frost | null = null;
  let cold = 150;
  let held = 0;
  const airs: number[] = [];
  for (const total of [1, 2, 3, 4]) {
    const world: Zoned = worldOf(
      {
        light: 580,
        stock: { nitrogen: BAR, "carbon dioxide": total * BAR },
        water: 7e19,
        flow: 0.1,
        cold,
        laid: true,
      },
      frost,
    );
    held = ((storeIn(world, "carbon dioxide")?.column ?? 0) * EARTH_GRAVITY) / BAR;
    assert.ok(held > 0.05 && held < 2, `${total}: ${held}`);
    airs.push(aloftIn(world, "carbon dioxide") / BAR);
    frost = world.frost;
    cold = world.cold;
  }
  assert.ok(
    airs.every((air, at) => at === 0 || air > airs[at - 1]),
    `${airs}`,
  );
  assert.ok(held < 0.5 && airs[3] > 3, `${held} ${airs[3]}`);
});

test("under a deep frozen sea what the caps cannot hold sinks and nothing thaws", () => {
  const asked: World = {
    light: 500,
    lean: 23.5,
    stock: { nitrogen: BAR, "carbon dioxide": 50 * BAR },
    water: 1.4e21,
    laid: true,
  };
  const world = settled(asked, chilled(asked));
  const store = storeIn(world, "carbon dioxide");
  assert.ok(store !== undefined && store.phase === "ice");
  const caged = cagedIn(world);
  assert.ok(caged > store.column && caged > (30 * BAR) / EARTH_GRAVITY, `${caged} ${store.column}`);
  assert.ok(store.cover < 0.12, `${store.cover}`);
  assert.ok(world.climate.heat < 200, `${world.climate.heat}`);
  const shallow = { ...asked, water: 1e20 };
  assert.equal(cagedIn(settled(shallow, chilled(shallow))), 0);
  const warmed = { ...asked, light: 1000, sunk: caged * gravityOf(EARTH_MASS, EARTH_RADIUS) };
  const rest = { ...warmed, stock: { nitrogen: BAR, "carbon dioxide": 0.1 * BAR } };
  const held = worldOf({ ...rest, cold: 260, wet: null }, world.frost);
  assert.ok(Math.abs(cagedIn(held) - caged) < 1 && aloftIn(held, "carbon dioxide") < 0.11 * BAR);
});

test("a cap that just fills its bands reaches into no other, and what it may cover counts only over a sealed sea", () => {
  const heats = MIDDLES.map((_, band) => 40 + band);
  const most = 6.5e5;
  for (const facing of [true, false]) {
    const groups = groupedBands(heats, facing);
    const sizes = groups.map(
      (group) => group.reduce((sum, band) => sum + SIZES[band], 0) / group.length,
    );
    for (let count = 1; count <= groups.length; count++) {
      const room = sizes.slice(0, count).reduce((sum, size) => sum + most * size, 0);
      const lying = { column: room / groups.length, most, phase: "ice" as const, sinks: 0 };
      const { full, part, under } = filledOf(groups, lying);
      const said = `${count} bands: ${full} full and ${part}, ${under} under`;
      assert.equal(part > 0 ? full + 1 : full, count, said);
      assert.ok(Math.abs(full + part - count) < 1e-9 && under === 0, said);
      assert.deepEqual(filledOf(groups, lying, 2), filledOf(groups, lying));
      const sealed = { ...lying, sinks: most };
      const kept = filledOf(groups, sealed, 2);
      assert.ok((kept.part > 0 ? kept.full + 1 : kept.full) <= 2, `${kept.full}, ${kept.part}`);
      const over = room - sizes.slice(0, 2).reduce((sum, size) => sum + most * size, 0);
      const sunk = Math.max(0, over) / groups.length;
      assert.ok(Math.abs(kept.under - sunk) <= 1e-9 * most, `${kept.under} for ${sunk}`);
    }
  }
});

test("a buried store is kept under ice as deep as Turbet and others ask", () => {
  assert.ok(sealedUnder(3000, 210, 0.3, EARTH_GRAVITY));
  assert.ok(!sealedUnder(3000, 210, 0.5, EARTH_GRAVITY));
  assert.ok(sealedUnder(400, 210, 0.05, EARTH_GRAVITY));
  assert.ok(!sealedUnder(360, 210, 0.05, EARTH_GRAVITY));
  assert.ok(!sealedUnder(3000, 280, 0.05, EARTH_GRAVITY));
});

test("clathrate of carbon dioxide stands under the pressures that were measured", () => {
  for (const [heat, pressure] of [
    [151.52, 530],
    [167.07, 2810],
    [192.54, 21880],
    [218.2, 104260],
    [256.8, 545e3],
    [270, 972e3],
    [273.93, 1.365e6],
    [278.17, 2.265e6],
    [281.39, 3.452e6],
    [283.1, 4.468e6],
  ]) {
    const found = hydrateVapor(heat);
    assert.ok(Math.abs(found / pressure - 1) < 0.1, `${heat}: ${found} for ${pressure}`);
  }
  assert.ok(hydrateVapor(282.5) < vaporOf("carbon dioxide", 282.5));
  assert.equal(hydrateVapor(283.8), Number.POSITIVE_INFINITY);
});

test("a cold sea cages what carbon dioxide its air holds beyond the clathrate, and a warm one none", () => {
  const pull = gravityOf(EARTH_MASS, EARTH_RADIUS);
  const asked = (light: number, wet: number): World => ({
    light,
    lean: 23.5,
    stock: { nitrogen: BAR, "carbon dioxide": 25 * BAR },
    water: 1.4e21,
    wet,
  });
  const cold = worldOf(asked(500, 276));
  const limit = 1.75e6;
  assert.ok(Math.abs(aloftIn(cold, "carbon dioxide") / limit - 1) < 0.06);
  assert.ok(Math.abs(cagedIn(cold) * pull + aloftIn(cold, "carbon dioxide") - 25 * BAR) < 1);
  assert.equal(cold.frost.rime, null);
  const warm = worldOf(asked(900, 300));
  assert.ok(Math.abs(aloftIn(warm, "carbon dioxide") - 25 * BAR) < 1 && cagedIn(warm) === 0);
  const dry = worldOf({ ...asked(500, 276), water: 7e19 });
  assert.ok(cagedIn(dry) * 4 * Math.PI * EARTH_RADIUS ** 2 < 0.425 * 7e19, `${cagedIn(dry)}`);
});

const TRITON = { mass: 2.139e22, radius: 1.3534e6, day: 5.877 * DAY, flow: 0.003, frozen: true };

test("Triton holds its nitrogen as the polar frost of Voyager and of Marques Oliveira and others", () => {
  const triton = settled({
    ...TRITON,
    light: 1361 / 30.07 ** 2,
    year: 164.8 * YEAR,
    lean: 37,
    stock: { nitrogen: 200 * 1000 * 0.78, methane: 1e3 },
    water: 5e21,
  });
  const store = storeIn(triton, "nitrogen");
  assert.ok(store !== undefined && store.phase === "ice" && store.cover > 0.05, `${store?.cover}`);
  assert.ok(Math.abs(triton.cold - 37.8) < 0.7, `${triton.cold}`);
  const pressed = aloftIn(triton, "nitrogen");
  assert.ok(pressed > 0.7 && pressed < 2.8, `${pressed} Pa`);
  assert.ok(triton.profile.low[BANDS - 1] > triton.cold - 0.1, "the frost holds through the year");
  assert.ok(triton.profile.high[BANDS - 1] < triton.cold + 0.1);
  const steep = settled({
    ...TRITON,
    light: 1361 / 30.07 ** 2,
    year: 164.8 * YEAR,
    lean: 45,
    stock: { nitrogen: 200 * 1000 * 0.78, methane: 1e3 },
    water: 5e21,
  });
  assert.ok(aloftIn(steep, "nitrogen") < 4 * pressed, `${aloftIn(steep, "nitrogen")}`);
});

test("Pluto holds about a pascal of nitrogen where it was measured and none at its mean light", () => {
  const plutoAt = (distance: number) =>
    settled({
      light: 1361 / distance ** 2,
      mass: 1.303e22,
      radius: 1.1883e6,
      day: 6.387 * DAY,
      year: 248 * YEAR,
      lean: 119.6,
      stretch: 0.2488,
      frozen: true,
      flow: 0.003,
      stock: { nitrogen: 2 * BAR, methane: 1e3 },
      water: 3e21,
    });
  const near = plutoAt(33);
  assert.ok(Math.abs(near.cold - 37) < 1.5, `${near.cold}`);
  assert.ok(aloftIn(near, "nitrogen") > 0.5 && aloftIn(near, "nitrogen") < 3);
  const mean = plutoAt(39.48);
  assert.equal(mean.climate.air, 0);
  assert.ok((storeIn(mean, "nitrogen")?.column ?? 0) > 0);
});

test("Titan keeps its air, with seas of methane at its poles", () => {
  const titan = settled({
    light: 1361 / 9.54 ** 2,
    mass: 1.345e23,
    radius: 2.575e6,
    day: 15.945 * DAY,
    year: 29.46 * YEAR,
    lean: 26.7,
    stretch: 0.0565,
    frozen: true,
    flow: 0.005,
    stock: {
      nitrogen: 1.4 * 101325,
      methane: 2 * 101325,
      "carbon dioxide": 0.3 * 101325,
    },
    water: 6e22,
  });
  assert.ok(Math.abs(titan.climate.heat - 94) < 0.5, `${titan.climate.heat}`);
  assert.ok(Math.abs(titan.climate.air / 1.467e5 - 1) < 0.04, `${titan.climate.air}`);
  const share = aloftIn(titan, "methane") / titan.climate.air;
  assert.ok(Math.abs(share - 0.0565) < 0.0018, `${share}`);
  const sea = storeIn(titan, "methane");
  assert.ok(sea !== undefined && sea.phase === "liquid", `${sea?.phase}`);
  const poleward = Math.sin(70 * DEGREE);
  assert.ok(sea.cover > 0.005 && sea.cover <= 1 - poleward + 1e-9, `${sea.cover}`);
  assert.ok(sea.spans[0] === -1 && sea.spans[sea.spans.length - 1] === 1, `${sea.spans}`);
  assert.ok(
    sea.spans.every((edge) => Math.abs(edge) >= poleward - 1e-9),
    `${sea.spans}`,
  );
  assert.ok(Math.abs(spannedIn(sea) - sea.cover) < 1e-9, `${sea.spans} ${sea.cover}`);
  assert.equal(storeIn(titan, "nitrogen"), undefined);
  assert.equal(storeIn(titan, "carbon dioxide")?.phase, "ice");
});

const MARS: World = {
  light: 586,
  mass: 6.42e23,
  radius: 3.39e6,
  day: 1.026 * DAY,
  year: 1.881 * YEAR,
  lean: 25.19,
  stretch: 0.0934,
  flow: 0.02,
  stock: { nitrogen: 20, "carbon dioxide": 608 },
  water: 1e16,
};

test("the frost of Mars comes in winter to its poles and no cap of it lasts the year", () => {
  const mars = settled(MARS);
  assert.ok(Math.abs(mars.climate.heat - 215) < 1, `${mars.climate.heat}`);
  assert.ok(Math.abs(aloftIn(mars, "carbon dioxide") - 608) < 1);
  assert.equal(storeIn(mars, "carbon dioxide"), undefined);
  mars.profile.low.forEach((low, band) => {
    const latitude = Math.asin(Math.abs(MIDDLES[band])) / DEGREE;
    const frosts = low < 148.5;
    assert.ok(latitude > 45 || !frosts, `${latitude}: ${low}`);
    assert.ok(latitude < 70 || frosts, `${latitude}: ${low}`);
    assert.ok(low > 147, `${latitude}: ${low}`);
  });
});

test("the air of Mars freezes to its poles below the lean Watanabe and others find", {
  todo: "one diffusive transport under thin air, which carries to the caps of Mars at its lean the heat Soto and others find, keeps its cold trap above the frost of carbon dioxide at every lean down to 3 degrees, where their models of the air lose it below 10 to 12: issue #510, band-heat.md and frost.md",
}, () => {
  const left = (lean: number) => aloftIn(settled({ ...MARS, lean }), "carbon dioxide");
  assert.ok(left(15) > 600, `${left(15)}`);
  assert.ok(left(13) > 600, `${left(13)}`);
  assert.ok(left(7) < 300, `${left(7)}`);
  assert.ok(left(5) < 60, `${left(5)}`);
});

test("the bodies without air in the solar system stay without", () => {
  const bare = (asked: World) => settled(asked).climate.air;
  const rock: World = { light: 1361, mass: 7.35e22, radius: 1.737e6, day: 29.5 * DAY, stock: {} };
  assert.equal(bare({ ...rock, lean: 1.5, flow: 0.016 }), 0);
  assert.equal(
    bare({ ...rock, light: 9080, mass: 3.3e23, radius: 2.44e6, day: 176 * DAY, flow: 0.02 }),
    0,
  );
  const icy: World = {
    light: 1361 / 5.2 ** 2,
    mass: 1.482e23,
    radius: 2.634e6,
    day: 7.155 * DAY,
    year: 11.86 * YEAR,
    lean: 0.1,
    frozen: true,
    flow: 0.004,
    stock: { "carbon dioxide": 1e4 },
    water: 7e22,
  };
  for (const body of [icy, { ...icy, mass: 1.076e23, radius: 2.41e6, day: 16.69 * DAY }]) {
    const found = settled(body);
    assert.equal(found.climate.air, 0);
    assert.ok(Math.abs(found.climate.heat - 99) < 1, `${found.climate.heat}`);
    assert.equal(found.frost.rime, null);
  }
});

test("a night that only the heat of the ground warms takes thin air whole, and thick air stays", () => {
  const held = (carbon: number) =>
    settled({
      light: 1361,
      facing: true,
      year: 16 * DAY,
      flow: 0.09,
      stock: { "carbon dioxide": carbon },
    });
  const thin = held(500);
  assert.equal(thin.climate.air, 0);
  assert.ok(Math.abs(thin.cold - (0.09 / 5.670374e-8) ** 0.25) < 1, `${thin.cold}`);
  const store = storeIn(thin, "carbon dioxide");
  assert.ok(store !== undefined && Math.abs(store.column - 500 / EARTH_GRAVITY) < 0.1);
  assert.equal(store.spans[0], -1);
  assert.ok(held(BAR).climate.air > 0.99 * BAR);
});

test("no gas is made or lost as it settles and returns", () => {
  const worlds: World[] = [
    { light: 300, lean: 23.5, stock: { nitrogen: BAR, "carbon dioxide": 5 * BAR } },
    { light: 150, stock: { nitrogen: 0.5 * BAR, "carbon dioxide": 2 * BAR, ammonia: 500 } },
    { light: 15, stock: { nitrogen: 20 * BAR, methane: 3 * BAR, "carbon dioxide": BAR } },
    { light: 8, frozen: true, stock: { nitrogen: 4 * BAR, oxygen: BAR, methane: 2e4 } },
    { ...TRITON, light: 1.5, stock: { nitrogen: 3e5, methane: 2e3, "carbon dioxide": 1e4 } },
    { ...MARS, lean: 0, light: MARS.light / 2 },
  ];
  for (const asked of worlds) {
    const pull = gravityOf(asked.mass ?? EARTH_MASS, asked.radius ?? EARTH_RADIUS);
    const cooled = settled(asked, chilled(asked));
    const warmed = worldOf({ ...asked, light: 1500, cold: cooled.cold }, cooled.frost);
    for (const world of [cooled, warmed]) {
      for (const [gas, stock] of Object.entries(asked.stock) as [Gas, number][]) {
        const column = columnIn(world, gas);
        const sum = aloftIn(world, gas) + column * pull;
        const slack = 1e-9 * stock + (world.climate.air === 0 ? 1 : 0);
        assert.ok(Math.abs(sum - stock) < slack, `${asked.light} ${gas}: ${sum} of ${stock}`);
        if (column > 0) {
          assert.ok(world.cold < 305, `${world.cold}`);
        }
      }
    }
    assert.ok(cooled.bands.stores.length > 0);
    for (const { gas } of warmed.bands.stores) {
      assert.ok(columnIn(warmed, gas) <= columnIn(cooled, gas), `${asked.light} ${gas}`);
    }
  }
});

const ICY = { mass: 0.35 * EARTH_MASS, radius: 5.44e6, water: 0.105 * EARTH_MASS };

test("a ball of ice under thick air holds every gas in the air its coldest band lets stay, on its ground or under its ice, come to from a brighter light or from a dimmer", () => {
  const pull = gravityOf(ICY.mass, ICY.radius);
  const airs: World["stock"][] = [
    { hydrogen: 27 * BAR, nitrogen: 1.4 * BAR, "carbon dioxide": 0.54 * BAR },
    { nitrogen: 14 * BAR, methane: 2 * BAR },
    { hydrogen: 5 * BAR, nitrogen: 30 * BAR, "carbon dioxide": 20 * BAR },
  ];
  for (const stock of airs) {
    for (const light of [2, 5]) {
      const asked = { ...ICY, light, stock, frozen: true, steady: true };
      for (const share of [8, 1 / 8]) {
        const world = settled(asked, settled({ ...asked, light: share * light }));
        const { cold = Number.NaN, climate, frozen } = world;
        const label = `${JSON.stringify(stock)} at ${light} from ${share * light} W/m²`;
        assert.ok(frozen && cold > 0 && cold < climate.heat + 0.01, `${label}: ${cold} K`);
        const borne = borneIn(stocked(stock), cold);
        for (const [gas, whole] of Object.entries(stock) as [Gas, number][]) {
          const aloft = aloftIn(world, gas);
          const lying = world.bands.stores
            .filter((store) => store.gas === gas)
            .reduce((sum, { column }) => sum + column * pull, 0);
          assert.ok(
            Math.abs(aloft + lying - whole) < 1e-9 * whole,
            `${label}: ${gas} ${aloft} + ${lying} of ${whole} Pa`,
          );
          assert.ok(
            Math.abs(aloft - borne[GASES.indexOf(gas)]) < 0.01 * whole,
            `${label}: ${gas} ${aloft} of ${borne[GASES.indexOf(gas)]} Pa`,
          );
        }
      }
    }
  }
});

test("a sea holds the carbon its air is in balance with and gives up some as caps draw on the air, and the caps hold the rest", () => {
  const total = 8 * BAR;
  const water = 1.4e21;
  const pull = gravityOf(EARTH_MASS, EARTH_RADIUS);
  const weight = (0.04401 * pull) / (4 * Math.PI * EARTH_RADIUS ** 2);
  const beside = { weight: BAR, lean: (BAR * 44.01) / 28.01 };
  const pool = pressedPool(pooledOver(water, weight, 288, 0, beside, 0.3), weight);
  const { aloft } = pooledWith(total, pool, 1);
  const asked: World = {
    light: 500,
    lean: 23.5,
    stock: { nitrogen: BAR, "carbon dioxide": aloft },
    water,
    laid: true,
  };
  const world = settled({ ...asked, brine: { pool, total, bound: 0 } }, chilled(asked));
  const pressed = aloftIn(world, "carbon dioxide");
  const lying = (storeIn(world, "carbon dioxide")?.column ?? 0) * pull;
  const both = pressed + soakedUnder(pressed, pool);
  assert.ok(Math.abs((total - lying) / both - 1) < 1e-9, `${both} beside ${lying}`);
  assert.ok(lying > aloft - pressed, `${lying} from the ${aloft - pressed} the air lost`);
});

test("hard light takes what is in the air and leaves what lies on the ground", () => {
  const stock = stocked({ nitrogen: 2e4, "carbon dioxide": 5e6 });
  const nitrogen = GASES.indexOf("nitrogen");
  const carbon = GASES.indexOf("carbon dioxide");
  const fleeing = (aloftOf: (now: number[]) => number[]) => ({
    aloftOf,
    lostAt: () => 1e4,
    dragged: stock.map(() => 0),
    recombined: stock.map(() => 0),
    pull: 3.71,
  });
  const vapor = (now: number[]) =>
    now.map((amount, index) => (index === carbon ? Math.min(amount, 1e3) : amount));
  const shares = fledApart(stock, fleeing(vapor));
  const lost = shares[nitrogen] * stock[nitrogen] + shares[carbon] * stock[carbon];
  assert.ok(Math.abs(lost - 1e4) < 1e-6, `${lost}`);
  assert.ok(shares[nitrogen] > 0.45 && shares[carbon] < 1e-3, `${shares}`);
  const even = fledApart(
    stock,
    fleeing((now) => now),
  );
  assert.ok(Math.abs(even[nitrogen] / even[carbon] - 1) < 1e-12);
});

test("heavy air too thin to take in hard light loses less, and a trace of it is gone in a step", () => {
  const carbon = GASES.indexOf("carbon dioxide");
  const pull = 3.71;
  const fleeing = (lost: number, aloftOf = (now: number[]) => now) => ({
    aloftOf,
    lostAt: () => lost,
    dragged: stocked({}),
    recombined: stocked({}),
    pull,
  });
  const half = (Math.LN2 / 3e-21) * 44.01 * 1.661e-27 * pull;
  assert.ok(half > 5e-5 && half < 8e-5, `${half}`);
  const frosted = stocked({ "carbon dioxide": 1e5 });
  for (const [vapor, share] of [
    [half * 40, 1],
    [half, 0.5],
    [half * 1e-3, 1e-3 * Math.LN2],
  ]) {
    const shares = fledApart(
      frosted,
      fleeing(100, () => stocked({ "carbon dioxide": vapor })),
    );
    const lost = (shares[carbon] * 1e5) / 100;
    assert.ok(Math.abs(lost / share - 1) < 1e-3, `${vapor} Pa: ${lost} for ${share}`);
  }
  const trace = stocked({ "carbon dioxide": 5e-7 });
  assert.ok(fledApart(trace, fleeing(0.1))[carbon] > 1 - 1e-6);
  assert.equal(fledApart(trace, fleeing(0))[carbon], 0);
  const thin = stocked({ "carbon dioxide": 2e-4 });
  const once = fledApart(thin, fleeing(4e-4))[carbon];
  const first = fledApart(thin, fleeing(2e-4))[carbon];
  const then = fledApart(stocked({ "carbon dioxide": 2e-4 * (1 - first) }), fleeing(2e-4))[carbon];
  const twice = 1 - (1 - first) * (1 - then);
  assert.ok(once > 0.5 && once < 0.99, `${once}`);
  assert.ok(Math.abs(once - twice) < 0.02, `${once} at once, ${twice} in two halves`);
});

test("a gas so thin that a tenth of it rounds to nothing leaves whole in one step, in even light and through dark hours", () => {
  const oxygen = GASES.indexOf("oxygen");
  const stock = stocked({ oxygen: 4 * Number.MIN_VALUE });
  assert.ok(stock[oxygen] > 0 && stock[oxygen] / 10 === 0);
  const fleeing = {
    aloftOf: (now: number[]) => now,
    lostAt: () => 30,
    dragged: stocked({}),
    recombined: stocked({}),
    pull: 9.8,
  };
  let asked = 0;
  const lostOver = (_: number, from: number, to: number) => {
    asked += 1;
    assert.ok(asked < 10000, "the walk does not end");
    return 30 * (to - from);
  };
  assert.equal(fledApart(stock, { ...fleeing, lostOver })[oxygen], 1);
  assert.equal(fledApart(stock, fleeing)[oxygen], 1);
});

test("the light of a step tells when it has left a tenth of the nitrogen, and no such time where little leaves or none stood", () => {
  const fleeing = (lost: number) => ({
    aloftOf: (now: number[]) => now,
    lostAt: () => lost,
    dragged: stocked({}),
    recombined: stocked({}),
    pull: 3.71,
  });
  const stock = stocked({ nitrogen: 1e5 });
  for (const [lost, wanted] of [
    [1e5, 0.9],
    [2e5, 0.45],
    [9e5, 0.1],
  ]) {
    const { fallen } = fledWithin(stock, fleeing(lost), null, 1e4);
    assert.ok(Math.abs(fallen - wanted) < 0.05, `${lost} Pa: at ${fallen} for ${wanted}`);
  }
  assert.equal(fledWithin(stock, fleeing(1e4), null, 1e4).fallen, 1);
  assert.equal(fledWithin(stocked({ "carbon dioxide": 1e5 }), fleeing(2e5), null, 0).fallen, 1);
  assert.equal(fledWithin(stocked({}), fleeing(2e5), null, 0).fallen, 1);
});

test("heavy air lost in one step is lost alike in two halves, with the sea giving back its carbon", () => {
  const carbon = GASES.indexOf("carbon dioxide");
  const held = 8e5;
  const aloftOf = (total: number) => (0.78 * total * total) / (total + held);
  const run = (stock: number[], total: number, share: number) => {
    const fleeing = {
      aloftOf: (now: number[]) => now,
      lostAt: (cooled: number) => share * 8e4 * (1 - 0.8 * cooled),
      dragged: stocked({ oxygen: 1e4, nitrogen: 2e3, "carbon dioxide": 1e3 }).map(
        (amount) => share * amount,
      ),
      recombined: stocked({ oxygen: 4e4, "carbon dioxide": 2e3 }).map((amount) => share * amount),
      pull: 9.8,
    };
    const shares = fledApart(stock, fleeing, { total, aloftOf });
    const gone = stock.map((amount, index) => shares[index] * amount);
    const kept = Math.max(0, total - gone[carbon]);
    const left = stock.map((amount, index) =>
      index === carbon ? aloftOf(kept) : amount - gone[index],
    );
    return { left, kept, lost: sumOf(gone) };
  };
  for (const total of [2e4, 2e5, 2e6]) {
    const stock = stocked({ nitrogen: 2e4, oxygen: 3e4, "carbon dioxide": aloftOf(total) });
    const whole = run(stock, total, 1);
    const first = run(stock, total, 0.5);
    const second = run(first.left, first.kept, 0.5);
    const halves = first.lost + second.lost;
    assert.ok(Math.abs(halves / whole.lost - 1) < 0.02, `${total} ${whole.lost} ${halves}`);
    assert.ok(Math.abs(second.kept - whole.kept) < 0.02 * total, `${total} ${whole.kept}`);
  }
});

test("hard light takes the carbon that stands over the edge of a night and no more", () => {
  const carbon = GASES.indexOf("carbon dioxide");
  const start = 1e5;
  const edge = 3e4;
  const goneBy = (light: number, stop: number | null) => {
    const fleeing = {
      aloftOf: (now: number[], under = false) =>
        now.map((amount, index) => (under && index === carbon ? 0 : amount)),
      lostAt: () => light,
      dragged: stocked({}),
      recombined: stocked({}),
      pull: 9.8,
    };
    const dissolved = {
      total: start,
      aloftOf: (total: number) => 0.9 * total,
      ...(stop === null ? {} : { edge: stop }),
    };
    const air = stocked({ "carbon dioxide": 0.9 * start });
    return fledApart(air, fleeing, dissolved)[carbon] * air[carbon];
  };
  for (const light of [1e5, 1e6, 1e8]) {
    const gone = goneBy(light, edge);
    assert.ok(Math.abs(gone / (start - edge) - 1) < 1e-6, `light for ${light} Pa: ${gone}`);
  }
  for (const light of [1e2, 1e4, 5e4]) {
    assert.equal(goneBy(light, edge), goneBy(light, null), `light for ${light} Pa`);
  }
});

test("a thin gas over a sea full of carbon leaves by its share of the air as that falls, in one step as in many", () => {
  const carbon = GASES.indexOf("carbon dioxide");
  const nitrogen = GASES.indexOf("nitrogen");
  const aloftOf = (total: number) => 0.04 * total;
  const after = (steps: number) => {
    let stock = stocked({ nitrogen: 1.3e4, "carbon dioxide": aloftOf(1.4e7) });
    let total = 1.4e7;
    for (let step = 0; step < steps; step++) {
      const fleeing = {
        aloftOf: (now: number[]) => now,
        lostAt: () => 6e5 / steps,
        dragged: stocked({}),
        recombined: stocked({}),
        pull: 6,
      };
      const shares = fledApart(stock, fleeing, { total, aloftOf });
      total -= shares[carbon] * stock[carbon];
      stock = stock.map((amount, index) =>
        index === carbon ? aloftOf(total) : amount * (1 - shares[index]),
      );
    }
    return stock[nitrogen];
  };
  const [once, many] = [after(1), after(64)];
  assert.ok(many > 0.2 * 1.3e4 && many < 0.5 * 1.3e4, `${many}`);
  assert.ok(Math.max(once / many, many / once) < 1.2, `${once} ${many}`);
});

test("carbon drawn down through a step meets the light alike in one step and in two halves", () => {
  const carbon = GASES.indexOf("carbon dioxide");
  const nitrogen = GASES.indexOf("nitrogen");
  const aloftOf = (total: number) => 0.9 * total;
  const start = 4e4;
  for (const pace of [0.5, 5, 50]) {
    const course = (passed: number) => 2e4 + 5e5 * Math.exp(-pace * passed);
    const run = (air: number[], total: number, share: number, leftAt: typeof course) => {
      const fleeing = {
        aloftOf: (now: number[]) => now,
        lostAt: (cooled: number) => share * 4e4 * (1 - 0.8 * cooled),
        dragged: stocked({}),
        recombined: stocked({}),
        pull: 9.8,
      };
      const shares = fledApart(air, fleeing, { total, aloftOf, leftAt });
      return air.map((amount, index) => shares[index] * amount);
    };
    const airOf = (rest: number, total: number) =>
      stocked({ nitrogen: rest, "carbon dioxide": aloftOf(total) });
    const whole = run(airOf(start, course(0)), course(0), 1, course);
    const first = run(airOf(start, course(0)), course(0), 0.5, (passed) => course(passed / 2));
    const left = course(0.5) - first[carbon];
    const second = run(
      airOf(start - first[nitrogen], left),
      left,
      0.5,
      (passed) => course((1 + passed) / 2) - first[carbon],
    );
    for (const index of [carbon, nitrogen]) {
      const halves = first[index] + second[index];
      const said = `${GASES[index]} at pace ${pace}: ${whole[index]} at once, ${halves} in halves`;
      assert.ok(whole[index] > 100 && Math.abs(halves / whole[index] - 1) < 0.05, said);
    }
  }
});

test("carbon that comes through a step is met by the light as in many short steps, whether light takes it all or not", () => {
  const carbon = GASES.indexOf("carbon dioxide");
  const gift = 1e4;
  const steps = 400;
  const through = (power: number, share: number, stood: number, came: number) => {
    const fleeing = {
      aloftOf: (now: number[]) => now,
      lostAt: (cooled: number) => share * power * (1 - 0.8 * cooled),
      dragged: stocked({}),
      recombined: stocked({}),
      pull: 9.8,
    };
    const total = stood + came;
    const air = stocked({ nitrogen: 2, "carbon dioxide": total });
    const leftAt = (passed: number) => stood + came * passed;
    const given = { total, aloftOf: (amount: number) => amount, leftAt };
    return total * (1 - fledApart(air, fleeing, given)[carbon]);
  };
  for (const power of [1e2, 1e4, 1e6, 1e8]) {
    const once = through(power, 1, 0, gift);
    let left = 0;
    for (let step = 0; step < steps; step++) {
      left = through(power, 1 / steps, left, gift / steps);
    }
    assert.ok(Math.abs(once - left) < 0.02 * gift, `${power}: ${once} at once, ${left} in steps`);
    assert.ok(power < 1e8 || once < 1e-4 * gift, `${once} left under light that takes all`);
  }
});

test("hard light that lifts heavy air between two of the hours a span is read at alone is spent evenly over it, and all of it", () => {
  const [mass, radius, distance] = [0.5 * EARTH_MASS, 0.8 * EARTH_RADIUS, ASTRONOMICAL_UNIT];
  const [from, to] = [1e15, 4e15];
  const shore = 4 * Math.PI * distance ** 2 * shoreOf(mass, radius, 1);
  const hard = (time: number) => (time > 1.8e15 && time < 2.1e15 ? 2 : 0.5) * shore;
  const span = { from, to, distance, mass, radius, spare: (driven: number) => driven };
  const { whole, between } = liftingOf(hard, from, [span]);
  const lost = whole(1);
  assert.ok(lost > 0);
  for (const [begun, ended] of [
    [0, 1],
    [0, 0.25],
    [0.3, 0.7],
  ]) {
    const lifted = between(1, begun, ended);
    const even = lost * (ended - begun);
    assert.ok(
      Math.abs(lifted - even) <= 1e-12 * lost,
      `${lifted} from ${begun} to ${ended}, ${even}`,
    );
  }
});

test("air that hard light lifts in a part of the hours alone is gone after them, and what the ground gives after the last of them stays, in one step as in ten, however little of its step a tenth of the air takes", () => {
  const carbon = GASES.indexOf("carbon dioxide");
  const stood = 95;
  const gift = 100;
  const pastOf = (lit: number[][], lifts: number, steps: number) => {
    let [fed, alone] = [stood, stood];
    for (let step = 0; step < steps; step++) {
      const at = (part: number) => (step + part) / steps;
      const lostOver = (_: number, begun: number, ended: number) =>
        lit.reduce(
          (sum, [from, to]) =>
            sum + Math.max(0, Math.min(at(ended), to) - Math.max(at(begun), from)),
          0,
        ) *
        lifts *
        stood;
      const fleeing = {
        aloftOf: (now: number[]) => now,
        lostAt: (cooled: number) => lostOver(cooled, 0, 1),
        lostOver,
        dragged: stocked({}),
        recombined: stocked({}),
        pull: 9.8,
      };
      const began = fed;
      const leftAt = (passed: number) => began + (gift * passed) / steps;
      const total = leftAt(1);
      const given = { total, aloftOf: (amount: number) => amount, leftAt };
      fed = total * (1 - fledApart(stocked({ "carbon dioxide": total }), fleeing, given)[carbon]);
      alone *= 1 - fledApart(stocked({ oxygen: alone }), fleeing)[GASES.indexOf("oxygen")];
    }
    return { fed, alone };
  };
  for (const lit of [
    [[0.7, 0.8]],
    [
      [0, 0.3],
      [0.7, 0.8],
    ],
  ]) {
    for (const lifts of [300, 1e5, 1e8]) {
      const told = `${JSON.stringify(lit)} ${lifts}`;
      const { made, misses } = missesOf(() => [1, 10].map((steps) => pastOf(lit, lifts, steps)));
      assert.equal(misses.size, 0, `${told}: ${[...misses]}`);
      const [once, tenfold] = made;
      const kept = gift * 0.2;
      assert.ok(Math.max(once.alone, tenfold.alone) < 1e-6 * stood, `${told}: ${once.alone}`);
      assert.ok(Math.abs(tenfold.fed - kept) < 0.02 * gift, `${told}: ${tenfold.fed} in ten`);
      assert.ok(Math.abs(once.fed - kept) < 0.1 * (stood + gift), `${told}: ${once.fed} in one`);
    }
  }
});

test("a frozen world whose ground gives carbon at one rate keeps what comes after its falling hard light no longer lifts it, in one step as in ten", () => {
  const carbon = GASES.indexOf("carbon dioxide");
  const mass = 0.5 * EARTH_MASS;
  const radius = 0.8 * EARTH_RADIUS;
  const distance = ASTRONOMICAL_UNIT;
  const gift = 1e4;
  const start = 1e15;
  const span = 1.5e14;
  const dark = 0.6;
  const shore = 4 * Math.PI * distance ** 2 * shoreOf(mass, radius, 1);
  const hard = (time: number) => shore * (1.3 - (0.3 * (time - start)) / (dark * span));
  const over = (from: number, to: number) =>
    liftingOf(hard, start + from * span, [
      {
        from: start + from * span,
        to: start + to * span,
        distance,
        mass,
        radius,
        spare: (driven) => driven,
      },
    ]);
  const lifts = 3;
  const pressed = (gift * lifts * dark) / 2 / over(0, 1).whole(1);
  const through = (from: number, to: number, stood: number) => {
    const { whole, between } = over(from, to);
    const fleeing = {
      aloftOf: (now: number[]) => now,
      lostAt: (cooled: number) => pressed * whole(cooled),
      lostOver: (cooled: number, begun: number, ended: number) =>
        pressed * between(cooled, begun, ended),
      dragged: stocked({}),
      recombined: stocked({}),
      pull: 9.8,
    };
    const leftAt = (passed: number) => stood + gift * (to - from) * passed;
    const total = leftAt(1);
    const given = { total, aloftOf: (amount: number) => amount, leftAt };
    return total * (1 - fledApart(stocked({ "carbon dioxide": total }), fleeing, given)[carbon]);
  };
  const met = dark * (1 - 1 / lifts);
  const lawful = gift * (1 - met - (dark - met) / 2);
  const once = through(0, 1, 0);
  let left = 0;
  for (let step = 0; step < 10; step++) {
    left = through(step / 10, (step + 1) / 10, left);
  }
  for (const [said, kept] of [
    ["one step", once],
    ["ten steps", left],
  ] as const) {
    assert.ok(Math.abs(kept - lawful) < 0.02 * gift, `${said}: ${kept} Pa for ${lawful}`);
  }
});

test("carbon made good as it flees leaves in step with the light, many times over what stands, and the search for it ends", () => {
  const carbon = GASES.indexOf("carbon dioxide");
  const stands = 10;
  const goneUnder = (power: number) => {
    const fleeing = {
      aloftOf: (now: number[]) => now,
      lostAt: (cooled: number) => power * (1 - 0.8 * cooled),
      dragged: stocked({}),
      recombined: stocked({}),
      pull: 9.8,
    };
    const held = { total: stands, aloftOf: (amount: number) => amount, renewed: true };
    const air = stocked({ "carbon dioxide": stands });
    const { made, misses } = missesOf(() => fledApart(air, fleeing, held));
    assert.deepEqual([...misses.keys()], [], `${power}`);
    return made[carbon] * stands;
  };
  const least = goneUnder(1);
  assert.ok(least > 0 && least < stands, `${least}`);
  for (const times of [1e2, 1e4, 1e6]) {
    const gone = goneUnder(times);
    assert.ok(Math.abs(gone / (times * least) - 1) < 1e-6, `${times}: ${gone} for ${least}`);
  }
});

test("a step in which light takes all the gas aloft early on loses what comes over the rest of it too, as many short steps do", () => {
  const carbon = GASES.indexOf("carbon dioxide");
  const gift = 1e4;
  const steps = 400;
  const comeBy = (passed: number) =>
    2 * gift * (Math.min(passed, 0.25) + Math.max(0, passed - 0.75));
  const through = (power: number, from: number, to: number, stood: number) => {
    const fleeing = {
      aloftOf: (now: number[]) => now,
      lostAt: () => (to - from) * power,
      dragged: stocked({}),
      recombined: stocked({}),
      pull: 9.8,
    };
    const leftAt = (passed: number) => stood + comeBy(from + (to - from) * passed) - comeBy(from);
    const total = leftAt(1);
    if (!(total > 0)) {
      return 0;
    }
    const given = { total, aloftOf: (amount: number) => amount, leftAt };
    return total * (1 - fledApart(stocked({ "carbon dioxide": total }), fleeing, given)[carbon]);
  };
  for (const power of [2e6, 1e8]) {
    const once = through(power, 0, 1, 0);
    let left = 0;
    for (let step = 0; step < steps; step++) {
      left = through(power, step / steps, (step + 1) / steps, left);
    }
    assert.ok(Math.abs(once - left) < 0.02 * gift, `${power}: ${once} at once, ${left} in steps`);
    assert.ok(once < 0.1 * gift, `${power}: ${once} of ${gift} left`);
  }
});

test("gas that rock draws down at the start of a step and that comes back over the rest of it is met by the light as in many short steps, and the light never runs out of parts", () => {
  const carbon = GASES.indexOf("carbon dioxide");
  const gift = 1e4;
  const steps = 400;
  type Course = (passed: number) => number;
  const sinking: Course = (passed) => gift * (5 * Math.exp(-60 * passed) + 0.2 + passed);
  const dipping: Course = (passed) => gift * (5 + 2 * Math.abs(passed - 0.5));
  const cresting: Course = (passed) => gift * (10 + 0.2 * Math.min(passed, 50 * (1 - passed)));
  const peaking: Course = (passed) => 1e3 * gift * passed * Math.exp(-60 * passed);
  const through = (
    course: Course,
    [power, aloft]: number[],
    from: number,
    to: number,
    stood: number,
  ) => {
    const fleeing = {
      aloftOf: (now: number[]) => now,
      lostAt: () => (to - from) * power,
      dragged: stocked({}),
      recombined: stocked({}),
      pull: 9.8,
    };
    const leftAt = (passed: number) => stood + course(from + (to - from) * passed) - course(from);
    const total = leftAt(1);
    if (!(total > 0)) {
      return 0;
    }
    const given = { total, aloftOf: (amount: number) => aloft * amount, leftAt };
    const { made, misses } = missesOf(() =>
      fledApart(stocked({ "carbon dioxide": total }), fleeing, given),
    );
    const said = `${course.name} by ${power} with ${aloft} aloft from ${from} to ${to}`;
    assert.deepEqual([...misses], [], said);
    return Math.max(0, total * (1 - made[carbon]));
  };
  const courses: [Course, number][] = [
    [sinking, 1],
    [dipping, 1],
    [peaking, 1],
    [cresting, 1e-7],
  ];
  for (const [course, aloft] of courses) {
    for (const power of [0.5 * gift, 2 * gift, 10 * gift, 100 * gift]) {
      const light = [power, aloft];
      const once = through(course, light, 0, 1, course(0));
      let left = course(0);
      for (let step = 0; step < steps; step++) {
        left = through(course, light, step / steps, (step + 1) / steps, left);
      }
      const said = `${course.name} by ${light}: ${once} at once, ${left} in steps`;
      assert.ok(Math.abs(once - left) < 0.02 * gift, said);
    }
  }
});

test("the light does not run out of parts on the last trace of nitrogen over a night that holds its carbon dioxide as frost", () => {
  const nitrogen = GASES.indexOf("nitrogen");
  const total = 1e4;
  const aloftOf = (amount: number) => 1e-60 * amount;
  const fleeing = {
    aloftOf: (now: number[]) => now,
    lostAt: () => 1e16,
    dragged: stocked({}),
    recombined: stocked({}),
    pull: 9.8,
  };
  const stock = stocked({ nitrogen: 1e3, "carbon dioxide": aloftOf(total) });
  const { made, misses } = missesOf(() => fledApart(stock, fleeing, { total, aloftOf }));
  assert.deepEqual([...misses], []);
  assert.ok(made[nitrogen] > 1 - 1e-8, `${1 - made[nitrogen]} of it left`);
});

test("a gas at its triple point lies as a sea with frost round it, whatever cold its world came from", () => {
  const courses: [gas: Gas, bars: number, lights: number[]][] = [
    ["nitrogen", 1, [6.5, 7, 8, 9]],
    ["oxygen", 1, [13, 14]],
    ["methane", 1, [24, 28, 32]],
    ["carbon dioxide", 40, [455]],
  ];
  for (const [gas, bars, lights] of courses) {
    const melting = POINTS[gas]?.triple[0] ?? Number.NaN;
    let [before, colder] = [1, 0];
    for (const light of lights) {
      const worlds = [{ cold: 0.6 * melting }, { cold: 1.3 * melting }, {}].map((from) =>
        worldOf({ light, stock: { [gas]: bars * BAR }, ...from }),
      );
      const [{ climate }] = worlds;
      for (const world of worlds) {
        const stores = world.bands.stores.filter((store) => store.gas === gas);
        const said = `${gas} under ${light}: ${world.climate.heat} K, ${world.bands.cold} K, ${stores.map(({ phase, cover }) => `${phase} ${cover}`)}`;
        assert.deepEqual(
          stores.map(({ phase }) => phase),
          ["liquid", "ice"],
          said,
        );
        assert.ok(Math.abs(world.bands.cold / melting - 1) < 1e-4, said);
        assert.ok(Math.abs(world.climate.heat / climate.heat - 1) < 1e-4, said);
        const [, frost] = stores;
        const lies = stores.reduce((sum, { column }) => sum + column, 0) * EARTH_GRAVITY;
        const whole = (lies + aloftIn(world, gas)) / (bars * BAR);
        assert.ok(Math.abs(whole - 1) < 2e-3, `${said}: ${whole} of it is found`);
        assert.ok(frost.column / frost.cover < 2, `${said}: ${frost.column} kg/m² of frost`);
      }
      const [{ bands }] = worlds;
      const { cover } = bands.stores.filter((store) => store.gas === gas)[1];
      assert.ok(cover < before && climate.heat > colder, `${gas} under ${light}: ${cover}`);
      [before, colder] = [cover, climate.heat];
    }
  }
});

test("a world too cold for the triple point of its nitrogen keeps the thin air its ice gives, whatever cold it came from", () => {
  const starts = [{ cold: 38 }, { cold: 82 }, {}];
  for (const light of [0.3, 0.45, 0.6, 1]) {
    const worlds = starts.map((from) =>
      worldOf({ light, stock: { nitrogen: 100 * BAR }, ...from }),
    );
    const [{ climate }] = worlds;
    for (const { climate: found, bands } of worlds) {
      const said = `under ${light}: ${found.heat} K, coldest ${bands.cold} K`;
      assert.ok(Math.abs(found.heat / climate.heat - 1) < 1e-4, said);
      assert.ok(Math.abs(bands.cold / found.heat - 1) < 1e-3, said);
    }
  }
});

test("a world that could lie white all over or at the triple point of its nitrogen stays what it was", () => {
  const phasesOf = ({ bands }: Zoned) => bands.stores.map(({ phase }) => phase);
  const asked: World = { light: 6, stock: { nitrogen: BAR } };
  const [white, thawed] = [5.5, 6.5].map((light) => {
    const first = settled({ ...asked, light });
    return settled(asked, first);
  });
  assert.deepEqual(phasesOf(white), ["ice"]);
  assert.deepEqual(phasesOf(thawed), ["liquid", "ice"]);
  assert.ok(thawed.climate.heat - white.climate.heat > 1, `${thawed.climate.heat}`);
  for (const world of [white, thawed]) {
    const again = settled(asked, world);
    const off = again.climate.heat - world.climate.heat;
    assert.ok(Math.abs(off) < 0.01, `${world.climate.heat} K moves by ${off}`);
  }
});

test("frost at a triple point reaches from the sea over all other bands as its share grows, and moves no sea", () => {
  const heats = MIDDLES.map((_, band) => 40 + band);
  const covered = (shares: number[]) =>
    shares.reduce((sum, share, band) => sum + share * SIZES[band], 0) / BANDS;
  for (const facing of [true, false]) {
    const groups = groupedBands(heats, facing);
    for (const column of [1e2, 1e5, 6e5]) {
      const lying = { column, most: 1e6, phase: "liquid" as const, sinks: 0 };
      const sea = filledOf(groups, lying);
      let before = covered(sea.shares);
      const bare = filledOf(groups, { ...lying, frosted: 0 });
      assert.ok(
        bare.frost?.every((share) => share >= 0 && share < 1e-12),
        `${bare.frost}`,
      );
      for (const frosted of [0.1, 0.35, 0.6, 0.85, 1]) {
        const { shares, frost, full, part } = filledOf(groups, { ...lying, frosted });
        const said = `${frosted} of the way from ${column} kg/m²: ${full} and ${part}`;
        assert.ok(
          frost?.every((share) => share >= 0),
          said,
        );
        const rest = shares.map((share, band) => share - (frost?.[band] ?? 0));
        rest.forEach((share, band) => {
          assert.ok(Math.abs(share - sea.shares[band]) < 1e-12, said);
        });
        assert.ok(covered(shares) > before, said);
        before = covered(shares);
      }
      assert.ok(Math.abs(before - 1) < 1e-9, `${before}`);
    }
  }
});

test("frost at a triple point ends where ice of no thickness would end, over the coldest tenth where the rest sinks", () => {
  const heats = MIDDLES.map((_, band) => 40 + band);
  const column = 1e5;
  for (const facing of [true, false]) {
    const groups = groupedBands(heats, facing);
    for (const sinks of [0, 0.4 * column, column, 3 * column]) {
      const thin = filledOf(groups, { column, most: 1, phase: "ice", sinks });
      const lying = { column, most: 1e6, phase: "liquid" as const, sinks };
      const { shares } = filledOf(groups, { ...lying, frosted: 1 });
      const covered = shares.reduce((sum, share, band) => sum + share * SIZES[band], 0) / BANDS;
      const said = `${sinks} of ${column} kg/m² sink, facing ${facing}: ${shares}`;
      shares.forEach((share, band) => {
        assert.ok(Math.abs(share - thin.shares[band]) < 1e-9, said);
      });
      assert.ok(Math.abs(covered - (sinks < column ? 1 : CAPPED)) < 1e-9, `${said}: ${covered}`);
      const { frost } = filledOf(groups, { ...lying, frosted: 0 });
      assert.ok(
        frost?.every((share) => share >= 0 && share < 1e-12),
        said,
      );
    }
  }
});

test("a frozen sea that lets its carbon dioxide sink lies one way, whatever cold it came from, with ice on its coldest tenth or frost on part of it", () => {
  const lights = [440, 475, 484, 487];
  const melting = POINTS["carbon dioxide"]?.triple[0] ?? Number.NaN;
  const pull = gravityOf(0.107 * EARTH_MASS, 0.517 * EARTH_RADIUS);
  let before = 1;
  const carbon = 24 * BAR;
  for (const light of lights) {
    const worlds = [146, 205, 223].map((cold) =>
      worldOf({
        light,
        stock: { "carbon dioxide": carbon },
        water: 2.92e20,
        mass: 0.107 * EARTH_MASS,
        radius: 0.517 * EARTH_RADIUS,
        flow: 0.054,
        wet: null,
        cold,
      }),
    );
    const [{ climate }] = worlds;
    for (const world of worlds) {
      const stores = world.bands.stores.filter((store) => store.gas === "carbon dioxide");
      const said = `under ${light}: ${world.climate.heat} K, ${world.bands.cold} K, ${stores.map(({ phase, cover }) => `${phase} ${cover}`)}`;
      assert.deepEqual(
        stores.map(({ phase }) => phase),
        ["ice", "clathrate"],
        said,
      );
      const [ice] = stores;
      const melts = Math.abs(world.bands.cold / melting - 1) < 1e-4;
      assert.ok(melts || Math.abs(ice.cover / CAPPED - 1) < 1e-6, said);
      assert.ok(!melts || (ice.cover < before && ice.column < 2 * ice.cover), said);
      assert.ok(Math.abs(world.climate.heat / climate.heat - 1) < 1e-4, said);
      const lies = stores.reduce((sum, { column }) => sum + column, 0) * pull;
      const whole = (lies + aloftIn(world, "carbon dioxide")) / carbon;
      assert.ok(Math.abs(whole - 1) < 2e-3, `${said}: ${whole} of it is found`);
    }
    before = worlds[0].bands.stores[0].cover * (1 + 1e-6);
  }
});

interface Aged extends Steamed {
  years: number;
  tied?: boolean;
}

const agedLabel = ({ years, ...world }: Aged) =>
  `${steamedLabel(world)}, ${years} billion years old`;

const agedProbe = ({ years, ...world }: Aged): Probe => ({ ...world, age: years * GIGAYEAR });

const NITROGEN_SEAS: Aged[] = [
  { suns: 0.54, orbit: 3, earths: 0.17, kept: 0.04, years: 8.6 },
  { suns: 0.82, orbit: 7, earths: 0.26, kept: 0.077, years: 3 },
  { suns: 0.82, orbit: 7, earths: 0.5, kept: 0.02, years: 3 },
  { suns: 0.82, orbit: 6, earths: 0.5, kept: 0.02, years: 3 },
  { suns: 0.82, orbit: 5, earths: 1, kept: 0.1, years: 3 },
  { suns: 0.82, orbit: 6, earths: 3, kept: 0.05, years: 3 },
];

const HYDROGEN_SEAS: Aged[] = [
  { suns: 0.82, orbit: 7, earths: 1, kept: 0.02, years: 3 },
  { suns: 0.82, orbit: 5, earths: 1, kept: 0.02, years: 3 },
];

test("seas of nitrogen lie on cold worlds that hold its vapor", () => {
  for (const world of [...NITROGEN_SEAS, ...HYDROGEN_SEAS]) {
    const name = agedLabel(world);
    const { bands } = probeOf(agedProbe(world));
    assert.ok(bands !== undefined, name);
    for (const store of bands.stores) {
      const width =
        trimWidthOf(store.cover) +
        store.spans.reduce((sum, edge) => sum + trimWidthOf(edge) / 2, 0);
      const off = Math.abs(spannedIn(store) - store.cover);
      assert.ok(
        off <= width,
        `${name} ${store.gas}: ${off} over ${width}, half a unit of the digit ${TRIM_DIGITS} of its trimmed cover and of each trimmed edge, halved as the spans are`,
      );
    }
    const [sea, frost] = bands.stores.filter((store) => store.gas === "nitrogen");
    assert.ok(sea?.phase === "liquid" && sea.cover > 0, `${name} ${sea?.cover}`);
    if (frost !== undefined) {
      const melting = POINTS.nitrogen?.triple[0] ?? Number.NaN;
      assert.ok(Math.abs(bands.cold / melting - 1) < 1e-4, `${name}: frost at ${bands.cold} K`);
    }
  }
  let covered = 0;
  for (const bars of [1, 2, 4]) {
    const told = storeIn(settled({ light: 8, stock: { nitrogen: bars * BAR } }), "nitrogen");
    const said = `${told?.cover} of a told Earth under ${bars} bar, ${covered} under half of it`;
    assert.ok(told?.phase === "liquid" && told.cover > covered, said);
    covered = told.cover;
  }
});

const PARTIAL_TRIMMED = 3 * trimWidthOf(1);
const WEIGHED_ROOM = 1e-3;

const LIGHT_AIR =
  "the partial pressure of nitrogen over its sea is under the vapor of its coldest band by the share of lighter gases in its air, as the vapor caps the weight of a gas and not its pressure: issue #326, vapor.md";

test("a sea of nitrogen stands where the vapor of its coldest band is its partial pressure, below its critical point", async (t) => {
  const nitrogen = GASES.indexOf("nitrogen");
  const told = [{}, { hydrogen: 0.1 * BAR }, { helium: 0.3 * BAR }].map((lighter) => {
    const { bands, climate } = settled({ light: 8, stock: { nitrogen: BAR, ...lighter } });
    const [beside] = Object.keys(lighter);
    const label = `a told Earth with ${beside ?? "nothing"} beside its nitrogen`;
    return { label, bands, held: climate, todo: beside !== undefined ? LIGHT_AIR : false };
  });
  const given = [...NITROGEN_SEAS, ...HYDROGEN_SEAS].map((world) => {
    const label = agedLabel(world);
    const physics = probeOf(agedProbe(world));
    const lighter = physics.gases?.[GASES.indexOf("hydrogen")] ?? 0;
    assert.equal(lighter > 0, HYDROGEN_SEAS.includes(world), `${label}: ${lighter} of hydrogen`);
    return { label, bands: physics.bands, held: physics, todo: lighter > 0 ? LIGHT_AIR : false };
  });
  const points = POINTS.nitrogen;
  assert.ok(points !== null);
  const [critical] = points.critical;
  for (const { label, bands, held, todo } of [...told, ...given]) {
    const sea = bands?.stores.find(({ gas, phase }) => gas === "nitrogen" && phase === "liquid");
    assert.ok(bands !== undefined && sea !== undefined, `${label} holds a sea of nitrogen`);
    const { cold } = bands;
    const [least, most] = [-1, 1].map((side) =>
      vaporOf("nitrogen", cold + side * trimWidthOf(cold)),
    );
    const partial = partialOf(held, nitrogen);
    const weighed = (held.gases?.[nitrogen] ?? 0) * held.air;
    const reaches = (pressure: number) => least <= pressure * (1 + PARTIAL_TRIMMED);
    assert.ok(cold < critical, `${label}: its coldest band at ${cold} K`);
    assert.ok(
      partial * (1 - PARTIAL_TRIMMED) <= most,
      `${label}: ${partial} Pa of nitrogen over ${most} Pa, its vapor at ${cold} K`,
    );
    assert.ok(
      least <= weighed * (1 + WEIGHED_ROOM),
      `${label}: ${weighed} Pa of nitrogen by weight under ${least} Pa, its vapor at ${cold} K`,
    );
    await t.test(label, { todo }, () => {
      assert.ok(
        reaches(partial),
        `${label}: ${partial} Pa of nitrogen under ${least} Pa, its vapor at ${cold} K`,
      );
    });
  }
});

test("a body under the light of a Sun at 1 AU keeps no store", () => {
  const earth = settled({
    light: 1361,
    lean: 23.4,
    stock: { nitrogen: 0.79e5, oxygen: 0.21e5, "carbon dioxide": 42 },
    water: 1.4e21,
  });
  assert.deepEqual(earth.bands.stores, []);
  assert.equal(earth.frost.rime, null);
});

const carbonIn = (stores: Store[], phase?: Store["phase"]) =>
  stores
    .filter((store) => store.gas === "carbon dioxide" && (phase ?? store.phase) === store.phase)
    .reduce((sum, { column }) => sum + column, 0);

const holdsCage = ({ stores }: Surface) => carbonIn(stores, "clathrate") > 0;

const heldUnder = ({ mass, radius }: Physics, { water, heat, cold, flow = 0 }: Surface) =>
  sealedUnder(
    water / (ICE_DENSE * 4 * Math.PI * radius ** 2),
    Math.min(heat, cold),
    flow,
    gravityOf(mass, radius),
  );

const pullOf = ({ mass, radius }: Physics) => gravityOf(mass, radius);

const lyingIn = (physics: Physics, { stores, gases, air }: Surface) =>
  carbonIn(stores) + ((gases?.[GASES.indexOf("carbon dioxide")] ?? 0) * air) / pullOf(physics);

const stuckIn = (physics: Physics, { gases, air }: Surface, { heat, flooded }: Surface) => {
  const pull = pullOf(physics);
  const aloft = (gases?.[GASES.indexOf("carbon dioxide")] ?? 0) * air;
  return (adsorbingOf(heat, pull, 1 - flooded) * aloft ** ADSORBED_POWER) / pull;
};

function buriedStretches(physics: Physics, past: Surface[]): [formed: number, ended: number][] {
  const stretches: [number, number][] = [];
  const shut = (step: Surface) => step.flooded > 0 && !(step.open > 0) && heldUnder(physics, step);
  for (let at = 0; at < past.length; at++) {
    if (holdsCage(past[at])) {
      const formed = at;
      while (at < past.length && shut(past[at])) {
        at++;
      }
      stretches.push([formed, at]);
    }
  }
  return stretches;
}

interface Booked {
  physics: Physics;
  books: Hoard[];
}

const bookedOf = (probe: Probe): Booked => {
  const books: Hoard[] = [];
  const audit = (hoard: Hoard) => {
    books.push(hoard);
  };
  audits.push(audit);
  try {
    return { physics: probeOf(probe), books };
  } finally {
    audits.splice(audits.indexOf(audit), 1);
  }
};

interface Laid {
  label: string;
  probe: Probe;
}

const litBy = (light: number, earths: number, water: number, years: number): Laid => ({
  label: `${earths} Earths, ${water} of it water, under ${light} of the Earth's light, ${years} billion years old`,
  probe: { suns: 1, light, earths, water, age: years * GIGAYEAR },
});

const BURIED: Laid[] = [
  ...[
    { suns: 0.19, orbit: 0.23, earths: 0.159, kept: 0.017, tied: true, years: 4.75 },
    { suns: 0.19, orbit: 0.62, earths: 0.134, kept: 0.059, years: 4.75 },
    { suns: 0.19, orbit: 16.9, earths: 0.011, kept: 0.043, years: 4.75 },
  ].map((world) => ({ label: agedLabel(world), probe: agedProbe(world) })),
  litBy(0.5, 0.134, 0.01, 4.5),
  litBy(0.5, 0.12, 0.02, 4.5),
  litBy(0.3, 0.19, 2.5e-4, 3),
  litBy(0.28, 0.19, 2.5e-4, 3),
  litBy(0.3, 0.17, 3.5e-4, 3),
  litBy(0.3, 0.17, 3e-4, 3),
];

const CAGED_BARE = [litBy(0.3, 0.2, 3e-4, 3), litBy(0.3, 0.2, 4e-4, 3)];

const LEFT_CAGED =
  "the sea leaves for its caps, and what they do not hold as frost, 1.0 and 2.7e5 kg/m² of carbon dioxide, stays as clathrate where no sea lies: issue #491, frost.md";

const comesIn = (past: Surface[], at: number) => !((past[at - 1]?.flooded ?? 0) > 0);

test("what a frozen world buried stays below while its sea lies shut under a shell that bears it, lies as frost, in the air and on dry ground but for what space took once its sea has left for its caps, and is all in the air, the sea, the rock or space once its sea opens or its shell thins", async (t) => {
  let [opened, bared] = [0, 0];
  for (const world of [...BURIED, ...CAGED_BARE]) {
    const { label, probe } = world;
    const booked = bookedOf(probe);
    const { bands, vent } = booked.physics;
    assert.ok(vent !== undefined && bands !== undefined, label);
    assert.equal(bands.open, 0, label);
    const { past } = vent;
    const stretches = buriedStretches(booked.physics, past);
    const longest = Math.max(...stretches.map(([formed, ended]) => ended - formed));
    assert.ok(stretches[0]?.[0] > 0 && longest > 10, `${label}: ${JSON.stringify(stretches)}`);
    const after = stretches.flatMap(([, ended]) => past.slice(ended, ended + 1));
    opened += after.some(({ flooded }) => flooded > 0) ? 1 : 0;
    bared += after.some(({ flooded }) => !(flooded > 0)) ? 1 : 0;
    await t.test(label, { todo: CAGED_BARE.includes(world) ? LEFT_CAGED : false }, () => {
      for (const [formed, ended] of stretches) {
        const buried = past.slice(formed, ended).map(({ stores }) => carbonIn(stores, "clathrate"));
        assert.ok(
          Math.min(...buried) > 0,
          `${label}: clathrate formed at step ${formed}, gone ${buried.indexOf(0)} steps after, its sea shut to step ${ended}`,
        );
        if (ended === past.length) {
          continue;
        }
        if (past[ended].flooded > 0) {
          if (!comesIn(past, ended - 1)) {
            opensWhole(booked, ended);
          }
          continue;
        }
        leavesWhole(booked, ended, label);
      }
    });
  }
  assert.ok(opened > 1 && bared > 1, `${opened} seas open and ${bared} leave for their caps`);
});

const SHOWN_TWICE =
  "the books dissolve nine tenths of the carbon dioxide in the new sea, and the step still shows it beside the sea, 10 to 11 times what lies there: issue #702, frozen-sea.md";

const SEAS_COME: Aged[] = [
  { suns: 0.19, orbit: 0.62, earths: 0.134, kept: 0.02, years: 0.1 },
  { suns: 0.19, orbit: 0.62, earths: 0.12, kept: 0.02, years: 0.1 },
];

test("and what lies beside a sea in the step it comes and freezes is what its books leave there", async (t) => {
  for (const world of SEAS_COME) {
    const label = agedLabel(world);
    const booked = bookedOf(agedProbe(world));
    const past = booked.physics.vent?.past ?? [];
    const coming = buriedStretches(booked.physics, past).filter(
      ([, ended]) => ended < past.length && past[ended].flooded > 0 && comesIn(past, ended - 1),
    );
    assert.ok(coming.length > 0, `${label}: no sea comes and freezes in one step`);
    await t.test(label, { todo: SHOWN_TWICE }, () => {
      for (const [, ended] of coming) {
        opensWhole(booked, ended);
      }
    });
  }
});

function leavesWhole({ physics, books }: Booked, left: number, label: string): void {
  const [earlier, before, after] = (physics.vent?.past ?? []).slice(left - 2);
  assert.equal(carbonIn(after.stores, "clathrate"), 0, label);
  const weight = DIOXIDE_WEIGHT / (4 * Math.PI * physics.radius ** 2);
  const [fled, gone] = [before, after].map(({ since }) => {
    const hoard = books.findLast(({ time }) => Math.abs(time / since - 1) < DIGIT);
    assert.ok(hoard !== undefined, `${label}: no book at ${since / GIGAYEAR}`);
    return weight * hoard.fled;
  });
  const held = lyingIn(physics, before) + stuckIn(physics, before, earlier);
  const kept = lyingIn(physics, after) + stuckIn(physics, after, before);
  const lost = gone - fled;
  assert.ok(
    Math.abs((kept + lost) / held - 1) < 0.05,
    `${label}: ${held} kg/m² before, ${kept} after and ${lost} gone to space`,
  );
}

function opensWhole({ physics, books }: Booked, opened: number): void {
  const { radius, vent } = physics;
  const [before, after] = (vent?.past ?? []).slice(opened - 1);
  const weight = DIOXIDE_WEIGHT / (4 * Math.PI * radius ** 2);
  const wholeOf = ({ mantle, crust, store, surface, fled, organic, methane }: Hoard) =>
    mantle + crust + store + surface + fled + organic + methane;
  const at = (step: Surface) => books.filter(({ time }) => Math.abs(time / step.since - 1) < DIGIT);
  const shut = at(before).find(
    ({ surface, under }) =>
      Math.abs((weight * (surface - under)) / lyingIn(physics, before) - 1) < DIGIT,
  );
  assert.ok(shut !== undefined, `${lyingIn(physics, before)} kg/m² lie in no book`);
  const open = at(after).find((hoard) => Math.abs(wholeOf(hoard) / wholeOf(shut) - 1) < ADDED);
  assert.ok(open !== undefined, `the ${wholeOf(shut) * weight} kg/m² of the whole are not kept`);
  assert.equal(carbonIn(after.stores, "clathrate"), 0);
  const [aloft, surface] = [lyingIn(physics, after), weight * open.surface];
  assert.ok(aloft <= surface * (1 + DIGIT), `${aloft} of ${surface} kg/m² on the surface`);
}
