import assert from "node:assert/strict";
import { test } from "node:test";
import { SEA_SALT, type Zoned, zonedClimate } from "../src/bands.ts";
import { EARTH_DIOXIDE, sinksOf, type Wash, washedOf, weatheredOf } from "../src/carbon.ts";
import { BANDS, MIDDLES, WEIGHTS } from "../src/grid.ts";
import {
  ASTRONOMICAL_UNIT,
  DAY,
  EARTH_AIR,
  EARTH_GRAVITY,
  EARTH_MASS,
  EARTH_MELT,
  EARTH_RADIUS,
  EARTH_SEA,
  SUN_GLOW,
  SUN_HEAT,
  stocked,
  YEAR,
} from "../src/physics.ts";
import {
  cellWidthOf,
  climateSharesOf,
  fallsOf,
  koppenOf,
  landEvaporationOf,
  rainOf,
} from "../src/rain.ts";
import { EARTH_BED } from "../src/skeleton.ts";
import { latentOf, steamDense, vaporLog, vaporRiseOf, waterVapor } from "../src/vapor.ts";

const bar = EARTH_AIR;
const OCEAN = 1.4e21;
const DEGREE = Math.PI / 180;

interface Asked {
  light?: number;
  carbon?: number;
  facing?: boolean;
  hue?: number;
  day?: number;
  water?: number;
}

const planet = (asked: Asked = {}) => {
  const light = asked.light ?? 1;
  const water = asked.water ?? OCEAN;
  const day = (asked.day ?? 1) * DAY;
  return zonedClimate(
    {
      glow: SUN_GLOW,
      distance: ASTRONOMICAL_UNIT / Math.sqrt(light),
      pull: EARTH_GRAVITY,
      hue: asked.hue ?? SUN_HEAT,
      stock: stocked({
        nitrogen: 0.78 * bar,
        oxygen: 0.21 * bar,
        "carbon dioxide": (asked.carbon ?? 4.2e-4) * bar,
        water: (water * EARTH_GRAVITY) / (4 * Math.PI * EARTH_RADIUS ** 2),
      }),
      pool: bar,
      frozen: false,
    },
    {
      sky: {
        lean: asked.facing ? 0 : 23.44 * DEGREE,
        stretch: asked.facing ? 0 : 0.0167,
        year: asked.facing ? day : YEAR,
        day,
        facing: asked.facing ?? false,
      },
      host: 1361 * light,
      lent: 0,
      fall: 0,
      mass: EARTH_MASS,
      radius: EARTH_RADIUS,
      water,
      salt: SEA_SALT * water,
      bed: EARTH_BED,
    },
    null,
    true,
  );
};

const latitude = (band: number) => Math.asin(MIDDLES[band]) / DEGREE;
const mean = (values: number[]) =>
  values.reduce((sum, value, band) => sum + value * WEIGHTS[band], 0);
const metres = (rain: number) => (rain * YEAR) / 1000;

const driestOf = (fall: number[]) =>
  fall
    .map((each, band) => ({ fall: each, at: Math.abs(latitude(band)) }))
    .filter(({ at }) => at < 45)
    .reduce((driest, each) => (each.fall < driest.fall ? each : driest));

test("the Earth rains about a metre a year, most at its equator and least in its dry belts", () => {
  const { rain, bands } = planet();
  assert.ok(rain !== null);
  const whole = metres(mean(rain.fall));
  assert.ok(whole > 0.9 && whole < 1.1, `${whole} m a year`);
  const equator = metres(rain.fall[BANDS / 2]);
  assert.ok(equator > 1.5 * whole, `${equator} m a year at the equator`);
  const low = driestOf(rain.fall);
  assert.ok(low.at > 10 && low.at < 30, `the driest belt at ${low.at} degrees`);
  const land = 1 - bands.flooded;
  const runoff = (land * mean(rain.runoff)) / (land * mean(rain.fall));
  assert.ok(runoff > 0.25 && runoff < 0.45, `${runoff} of the rain on land runs off`);
});

test("the belts of storms of the Earth rain 1.4 times its driest belt at least, as measured from 1991 to 2020", {
  todo: "1.16 times, and 1.28 with the wind of each latitude, as one wind blows over all bands: issue #775, rain.md",
}, () => {
  const { rain } = planet();
  assert.ok(rain !== null);
  const storms = rain.fall.filter((_, band) => Math.abs(Math.abs(latitude(band)) - 50) < 6);
  const times = Math.min(...storms) / driestOf(rain.fall).fall;
  assert.ok(times > 1.4, `${times} times`);
});

const growthOf = (asked: Asked) => {
  const [earth, other] = [planet(), planet(asked)];
  assert.ok(earth.rain !== null && other.rain !== null);
  const more = Math.log(mean(other.rain.fall) / mean(earth.rain.fall));
  return (100 * more) / (other.climate.heat - earth.climate.heat);
};

test("rain grows with carbon dioxide as in the models Lambert and Webb compare, and with light as measured from 1989 to 2008: evaporation.md", () => {
  for (const carbon of [2.1e-4, 8.4e-4, 1.68e-3]) {
    const grown = growthOf({ carbon });
    assert.ok(grown > 1.4 && grown < 3.4, `${grown} percent a kelvin under ${carbon} bar`);
  }
  for (const light of [0.98, 1.02]) {
    const grown = growthOf({ light });
    assert.ok(grown > 2.5 && grown < 4.3, `${grown} percent a kelvin under ${light} of the light`);
  }
});

test("the rain of a sea tells its growth up to the critical point, where a kelvin more leaves none", () => {
  const every = (value: number) => new Array<number>(BANDS).fill(value);
  for (const heat of [600, 640, 646.25, 647]) {
    const heats = { heat: every(heat), ground: every(heat), hottest: every(heat) };
    const { fall, gain } = rainOf({
      ...{ air: 2.2e7, weight: 0.02, warmth: 2000, pull: 4.3, hue: SUN_HEAT, carbon: 2.2e6 },
      ...{ ...heats, coldest: every(heat), seasons: [], links: new Array(BANDS + 1).fill(0) },
      ...{ taken: every(100), given: every(200), open: every(1), bare: every(1), iced: every(0) },
      ...{ land: every(0.3), sea: every(0.7), spin: 1, facing: false, oxygen: 0 },
    });
    assert.ok(mean(fall) > 0 && Math.abs(gain) < 1, `${heat} K: ${gain} of ${mean(fall)}`);
  }
});

test("a body held to its star rains from its open sea however cold its dark side is", () => {
  const { rain, climate } = planet({ facing: true, hue: 3000, light: 900 / 1361, day: 50 });
  assert.ok(rain !== null && climate.heat < 238, `${climate.heat} K`);
  assert.ok(rain.heat[BANDS - 1] > 273.15 && rain.fall[BANDS - 1] > 0, `${rain.fall}`);
});

test("the latent heat of water is that of the slope of its vapor, over supercooled water as Murphy and Koop give it and over warm water as Wagner and Pruss do, to nought at the critical point", () => {
  for (const [heat, mole] of [
    [150, 49119],
    [180, 49314],
    [210, 48841],
    [240, 46567],
    [273.15, 45051],
  ]) {
    const latent = latentOf(heat) * 0.018015;
    assert.ok(Math.abs(latent / mole - 1) < 1e-3, `${heat} K: ${latent} J/mol for ${mole}`);
  }
  const riseAt = (heat: number) => (vaporLog(heat + 0.5) - vaporLog(heat - 0.5)) * heat;
  for (let heat = 125; heat < 273; heat += 5) {
    const own = 461.5 * heat * riseAt(heat);
    assert.ok(Math.abs(latentOf(heat) / own - 1) < 3e-3, `${heat} K: ${latentOf(heat)} ${own}`);
  }
  let before = 1.001;
  for (let heat = 275; heat <= 645; heat += 5) {
    const lifted = (waterVapor(heat) * riseAt(heat)) / steamDense(heat);
    const part = latentOf(heat) / lifted;
    assert.ok(part < before && (heat > 370 || part > 0.998), `${heat} K: ${part}`);
    before = part + 1e-3;
  }
  for (const [heat, liquid, steam] of [
    [273.16, 0.000611786, 2500.5],
    [373.1243, 419.05, 2675.7],
    [647.096, 2086.6, 2086.6],
    [700, 2086.6, 2086.6],
  ]) {
    const latent = latentOf(heat) / 1000;
    assert.ok(Math.abs(latent - (steam - liquid)) < 0.06, `${heat} K: ${latent} kJ/kg`);
  }
  for (let heat = 125; heat < 647; heat++) {
    const rise = vaporRiseOf(heat);
    assert.ok(Math.abs(rise / riseAt(heat) - 1) < 5e-3, `${heat} K: ${rise} ${riseAt(heat)}`);
  }
  assert.equal(vaporRiseOf(650), 0);
  for (let heat = 1; heat <= 125; heat++) {
    assert.ok(latentOf(heat) > 2.7e6 && latentOf(heat) < 2.72e6, `${heat} K: ${latentOf(heat)}`);
  }
});

test("the cell carries more of the heat the slower a body turns", () => {
  assert.ok(Math.abs(cellWidthOf(DAY) - 0.3) < 1e-12);
  const eighth = cellWidthOf(8 * DAY);
  assert.ok(eighth > 0.75 && eighth < 0.9, `${eighth}`);
  assert.ok(cellWidthOf(DAY / 12) < 0.1);
});

test("the bands make and lose no water as they carry it, on 18 and 72 bands", () => {
  const equalArea = Array.from({ length: 18 }, () => 1);
  const equalLatitude = Array.from(
    { length: 72 },
    (_, band) =>
      (Math.sin(((band + 1) * Math.PI) / 72 - Math.PI / 2) -
        Math.sin((band * Math.PI) / 72 - Math.PI / 2)) *
      36,
  );
  for (const sizes of [equalArea, equalLatitude]) {
    for (const net of [-0.4, 0, 0.4]) {
      const count = sizes.length;
      const middle = (band: number) => (band + 0.5) / count;
      const given = sizes.map((_, band) => (2 + Math.cos(6 * middle(band))) / DAY / 1000);
      const divergence = sizes.map(
        (_, band) => ((3 * Math.sin(9 * middle(band)) + net) * given[band]) / 2,
      );
      const land = sizes.map((_, band) => 0.8 * middle(band) ** 2);
      const potential = given.map((each) => 1.5 * each);
      const falls = fallsOf(divergence, given, land, potential, sizes);
      const sum = (values: number[]) =>
        values.reduce((total, value, band) => total + value * sizes[band], 0);
      const evaporated =
        sum(given) +
        sum(falls.map((fall, band) => land[band] * landEvaporationOf(fall, potential[band])));
      assert.ok(
        Math.abs(sum(falls) / evaporated - 1) < 1e-4,
        `${count} bands, net ${net}: ${sum(falls)} rained of ${evaporated}`,
      );
      assert.ok(
        divergence.some((each, band) => each > given[band]),
        "a band sends more than its sea gives",
      );
    }
  }
});

test("a body held to its star rains under its star and hardly on its night side", () => {
  const { rain } = planet({ facing: true, hue: 3400, light: 0.9, day: 30 });
  assert.ok(rain !== null);
  const under = rain.fall[BANDS - 1];
  assert.equal(Math.max(...rain.fall), under);
  for (let band = 0; band < BANDS / 2; band++) {
    assert.ok(rain.fall[band] < 0.1 * under, `${band}`);
  }
});

test("a body with no water has no rain and its months hold its seasons", () => {
  const { rain } = planet({ water: 0 });
  assert.ok(rain !== null);
  assert.equal(Math.max(...rain.fall), 0);
  for (let band = 0; band < BANDS; band++) {
    assert.ok(rain.hottest[band] >= rain.heat[band] && rain.heat[band] >= rain.coldest[band]);
  }
  const swing = (band: number) => rain.hottest[band] - rain.coldest[band];
  assert.ok(swing(0) > 3 * swing(BANDS / 2), `${swing(0)} ${swing(BANDS / 2)}`);
  assert.ok(climateSharesOf(rain).BWh + climateSharesOf(rain).BWk > 0.5);
});

test("climates follow table 1 of Peel and others, the arid ones first", () => {
  const at = (rain: number, heat: number, hottest: number, coldest: number) =>
    koppenOf(rain / YEAR, heat + 273.15, hottest + 273.15, coldest + 273.15);
  assert.equal(at(2000, 26, 27, 25), "A");
  assert.equal(at(100, 25, 33, 15), "BWh");
  assert.equal(at(250, 8, 20, -5), "BSk");
  assert.equal(at(140, 8, 20, -5), "BWk");
  assert.equal(at(500, 24, 30, 18), "BSh");
  assert.equal(at(800, 15, 22, 5), "C");
  assert.equal(at(600, 5, 18, -10), "D");
  assert.equal(at(400, -10, 5, -30), "ET");
  assert.equal(at(100, -30, -5, -50), "EF");
});

test("land weathers by its runoff, and about the Earth by e for each 34 K, the middle of what Krissansen-Totton and Catling leave, of which its runoff alone gives e for each 36.8", () => {
  const face = 4 * Math.PI * EARTH_RADIUS ** 2;
  const flowsOf = (zoned: Zoned) => {
    assert.ok(zoned.rain !== null);
    const wash: Wash = {
      land: zoned.rain.land,
      runoff: zoned.rain.runoff,
      bare: zoned.frost.snow.map((snow) => 1 - snow),
      heat: zoned.climate.heat,
      gain: zoned.rain.gain,
    };
    const sinks = sinksOf(wash, EARTH_SEA, EARTH_MELT, face, false);
    const { heat } = zoned.climate;
    return { land: weatheredOf(sinks, EARTH_DIOXIDE, heat).land, washed: washedOf(wash, heat) };
  };
  const earth = planet();
  const now = (flowsOf(earth).land * YEAR) / 1e12;
  assert.ok(now > 6 && now < 6.3, `${now} Tmol a year`);
  const cold = planet({ carbon: 2.1e-4 });
  const warm = planet({ carbon: 8.4e-4 });
  const [most, least] = [flowsOf(warm), flowsOf(cold)];
  const over = (part: "land" | "washed") =>
    (warm.climate.heat - cold.climate.heat) / Math.log(most[part] / least[part]);
  assert.ok(Math.abs(over("land") - 34) < 1.5, `land weathers e times more over ${over("land")} K`);
  assert.ok(Math.abs(over("washed") - 36.8) < 1.5, `runoff alone over ${over("washed")} K`);
});
