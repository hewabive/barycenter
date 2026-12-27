import assert from "node:assert/strict";
import { test } from "node:test";
import {
  type Decking,
  deckingOf,
  deckOf,
  FROZEN_OVER,
  type Frost,
  fallenOf,
  heldBands,
  type Lantern,
  lentBands,
  SEA_SALT,
  sharedBands,
  spannedShare,
  spreadBands,
  zonedClimate,
} from "../src/bands.ts";
import { BANDS, CUTS, coveredShare, MIDDLES, profileAt, WEIGHTS } from "../src/grid.ts";
import { sketchSystem } from "../src/index.ts";
import { rockHeatAt, solidOf } from "../src/interior.ts";
import { heldBy, mantleOf } from "../src/oxygen.ts";
import {
  ASTRONOMICAL_UNIT,
  CRITICAL,
  columnOf,
  condensesAt,
  DAY,
  dryMolesOf,
  EARTH_AIR,
  EARTH_GRAVITY,
  EARTH_LIGHT,
  EARTH_MASS,
  EARTH_RADIUS,
  GIGAYEAR,
  MELTING,
  meltingAt,
  RADIATION,
  runawayLight,
  SUN_GLOW,
  SUN_HEAT,
  SUN_MASS,
  sentAround,
  steamTipping,
  stocked,
  YEAR,
} from "../src/physics.ts";
import { type Bed, coverOf, rockBedOf } from "../src/pour.ts";
import * as Real from "../src/real.ts";
import { recordOf, standing } from "../src/record.ts";
import { EARTH_BED } from "../src/skeleton.ts";
import { missesOf } from "../src/solve.ts";
import type { Physics } from "../src/types.ts";
import { activityOf, freezingOf, iceVaporOf, waterBoiling, waterVapor } from "../src/vapor.ts";
import {
  type Course,
  drainedAt,
  type Grown,
  lackedHeat,
  nodesTo,
  pastOf,
  WIDTH_POWER,
  walkOf,
} from "../src/water.ts";
import { iceAlbedo } from "../src/whiteness.ts";
import { examplesOf } from "./examples.ts";
import { PICKS } from "./picks.ts";
import { sketched } from "./systems.ts";

const near = (found: number, wanted: number, within: number, label: string) =>
  assert.ok(Math.abs(found - wanted) <= within, `${label} ${found}`);

const bar = EARTH_AIR;
const OCEAN = 1.4e21;
const earthly = {
  air: 1e5,
  carbon: 37.6,
  moles: dryMolesOf(stocked({ nitrogen: 1e5 - 37.6, "carbon dioxide": 37.6 })),
  pull: EARTH_GRAVITY,
  well: EARTH_GRAVITY * EARTH_RADIUS,
  deck: 0,
  slow: 0,
};
const runsAway = (decking: Decking) =>
  decking.light >= runawayLight({ ...earthly, hue: decking.hue, ...deckingOf(decking) });
const DEGREE = Math.PI / 180;

interface Earthly {
  light?: number;
  carbon?: number;
  lean?: number;
  facing?: boolean;
  hue?: number;
  deck?: number;
  slow?: number;
  boil?: number;
  lent?: number;
  lanterns?: Lantern[];
  bed?: Bed;
  rained?: boolean;
  thin?: number;
  iced?: number;
}

const earth = (asked: Earthly = {}, before: Frost | null = null) => {
  const light = asked.light ?? 1;
  const carbon = asked.carbon ?? 4.2e-4;
  return zonedClimate(
    {
      glow: SUN_GLOW,
      distance: ASTRONOMICAL_UNIT / Math.sqrt(light),
      pull: EARTH_GRAVITY,
      hue: asked.hue ?? SUN_HEAT,
      stock: stocked({
        nitrogen: (asked.thin ?? 0.78) * bar,
        oxygen: asked.thin === undefined ? 0.21 * bar : 0,
        "carbon dioxide": carbon * bar,
        water: (OCEAN * EARTH_GRAVITY) / (4 * Math.PI * EARTH_RADIUS ** 2),
      }),
      pool: bar,
      frozen: false,
      laid: asked.iced === undefined,
      ...(asked.iced === undefined ? {} : { iced: asked.iced }),
      ...(asked.deck === undefined ? {} : { deck: asked.deck }),
      ...(asked.slow === undefined ? {} : { slow: asked.slow }),
      ...(asked.boil === undefined ? {} : { boil: asked.boil }),
    },
    {
      sky: {
        lean: (asked.lean ?? 23.44) * DEGREE,
        stretch: asked.facing ? 0 : 0.0167,
        year: YEAR,
        day: asked.facing ? YEAR / 20 : DAY,
        facing: asked.facing ?? false,
        ...(asked.lanterns === undefined ? {} : { lanterns: asked.lanterns }),
      },
      host: 1361 * light * (1 - (asked.lent ?? 0)),
      lent: 1361 * light * (asked.lent ?? 0),
      fall: 0,
      mass: EARTH_MASS,
      radius: EARTH_RADIUS,
      water: OCEAN,
      salt: SEA_SALT * OCEAN,
      bed: asked.bed ?? EARTH_BED,
    },
    before,
    asked.rained ?? false,
  );
};

const degrees = (sine: number) => Math.asin(sine) / DEGREE;

test("a band field is read straight between the middles of the bands and carried past the end ones, a share held within 0 and 1", () => {
  const sea = Array.from(MIDDLES, (line) => 0.5 + 0.4 * line);
  const land = Array.from(MIDDLES, (_, band) =>
    band === BANDS - 1 ? 0.9 : band === BANDS - 2 ? 0.5 : 0,
  );
  const spans = [0.5, 1];
  const physics = {
    winter: { sea, land },
    bands: { stores: [{ gas: "nitrogen", phase: "liquid", column: 1, cover: 0.25, spans }] },
  } as unknown as Physics;
  for (const line of [-1, -0.97, ...MIDDLES, CUTS[5], 0.3, 1]) {
    const { frozen } = profileAt(physics, line);
    assert.ok(Math.abs(frozen - (0.5 + 0.4 * line)) < 1e-12, `${line}: ${frozen}`);
  }
  MIDDLES.forEach((line, band) => {
    const { snowed, stores } = profileAt(physics, line);
    assert.ok(Math.abs(snowed - land[band]) < 1e-12, `${band}: ${snowed}`);
    assert.ok(Math.abs(stores[0] - coveredShare(spans, band)) < 1e-12, `${band}: ${stores}`);
  });
  const past = (CUTS[BANDS - 1] - MIDDLES[BANDS - 2]) / (MIDDLES[BANDS - 1] - MIDDLES[BANDS - 2]);
  assert.ok(Math.abs(profileAt(physics, CUTS[BANDS - 1]).snowed - (0.5 + 0.4 * past)) < 1e-12);
  const pole = profileAt(physics, 1);
  assert.ok(Math.abs(pole.frozen - 0.9) < 1e-12, `${pole.frozen}`);
  assert.deepEqual([pole.snowed, pole.stores], [1, [1]]);
  assert.deepEqual(profileAt({} as Physics, 0), { frozen: 0, snowed: 0, stores: [] });
});

test("the Earth comes out in bands as the reanalysis has it", () => {
  const { climate, bands, profile, rain } = earth({ rained: true });
  assert.ok(Math.abs(climate.heat - 288) < 1, `${climate.heat}`);
  const second =
    2.5 *
    profile.heat.reduce(
      (sum, heat, band) => sum + heat * (1.5 * MIDDLES[band] ** 2 - 0.5) * 2 * WEIGHTS[band],
      0,
    );
  assert.ok(second > -31 && second < -25, `the second Legendre part ${second}`);
  const belt = (from: number, to: number) => {
    const inside = Array.from(MIDDLES, (line) => {
      const at = Math.abs(degrees(line));
      return at >= from && at < to;
    });
    const area = WEIGHTS.reduce((sum, weight, band) => sum + (inside[band] ? weight : 0), 0);
    return (
      profile.heat.reduce((sum, heat, band) => sum + (inside[band] ? heat * WEIGHTS[band] : 0), 0) /
      area
    );
  };
  assert.ok(Math.abs(belt(0, 10) - 299.5) < 2, `${belt(0, 10)}`);
  assert.ok(Math.abs(belt(30, 50) - 286) < 2, `${belt(30, 50)}`);
  assert.ok(Math.abs(belt(50, 70) - 272) < 3, `${belt(50, 70)}`);
  assert.equal(bands.edges.length, 4);
  assert.ok(bands.edges[0] === -1 && bands.edges[3] === 1);
  assert.ok(rain !== null && rain.land.length === BANDS);
  const drawn = rain.land.reduce(
    (sum, land, band) =>
      sum +
      ((1 - land) * coveredShare(bands.edges, band) + land * coveredShare(bands.snow, band)) *
        WEIGHTS[band],
    0,
  );
  assert.ok(Math.abs(drawn - bands.ice) < 1e-9, `${drawn} ${bands.ice}`);
  assert.ok(bands.ice > 0.02 && bands.ice < 0.08, `${bands.ice}`);
  const swing = (band: number) => (profile.high[band] - profile.low[band]) / 2;
  assert.ok(
    swing(BANDS / 2) < 3 && swing(BANDS - 1) > 9,
    `${swing(BANDS / 2)} ${swing(BANDS - 1)}`,
  );
  assert.ok(Math.abs(bands.salt - 0.035) < 1e-4);
});

test("the Earth's ice begins within 6 of 72 degrees, as North and others and Williams and Kasting put it", {
  todo: "it begins at 65.68 degrees south and 66.10 north on these bands and at 65.74 and 65.94 on 576 of equal area, as the yearly offset of its open sea from its band shrinks with the width of the band; held at its size on 18 bands of equal area it begins at 70.19 and 67.96: issue #521, band-heat.md and band-year.md",
}, () => {
  const { bands } = earth({ rained: true });
  for (const edge of bands.edges.slice(1, 3)) {
    assert.ok(Math.abs(degrees(edge)) > 66 && Math.abs(degrees(edge)) < 76, `${degrees(edge)}`);
  }
});

test("snow covers all the ice of the Earth, as Voigt and others find on the sea ice of a turning body", () => {
  const { bands } = earth({ rained: true });
  assert.ok(bands.edges.length === 4 && bands.bare.length === 0, `${bands.edges} ${bands.bare}`);
});

test("a body with a sea keeps the land of each band without its rain, and its ice spans add up to its ice over that land", () => {
  const rained = earth({ rained: true });
  const { bands, winter, rain } = earth();
  assert.equal(rain, null);
  assert.ok(rained.rain !== null);
  assert.deepEqual(winter.lands, rained.rain.land);
  const mean = winter.lands.reduce((sum, land, band) => sum + land * WEIGHTS[band], 0);
  assert.ok(Math.abs(mean - (1 - bands.flooded)) < 1e-9, `${mean} ${bands.flooded}`);
  assert.ok(
    Math.max(...winter.lands) - Math.min(...winter.lands) > 0.3,
    `${Math.min(...winter.lands)} to ${Math.max(...winter.lands)}`,
  );
  const drawn = winter.lands.reduce(
    (sum, land, band) =>
      sum +
      ((1 - land) * coveredShare(bands.edges, band) + land * coveredShare(bands.snow, band)) *
        WEIGHTS[band],
    0,
  );
  assert.ok(Math.abs(drawn - bands.ice) < 1e-9, `${drawn} ${bands.ice}`);
  const even =
    bands.flooded * spannedShare(bands.edges) + (1 - bands.flooded) * spannedShare(bands.snow);
  assert.ok(Math.abs(even - bands.ice) > 2e-3, `${even} ${bands.ice}`);
});

test("land trades heat with the sea beside it, so its winters at 30 to 40 degrees stay short", () => {
  const { winter, profile } = earth();
  const north = (latitude: number) =>
    CUTS.findLastIndex((cut) => cut <= Math.sin(latitude * DEGREE));
  assert.equal(winter.land[north(30)], 0);
  assert.ok(winter.land[north(38)] <= 0.25, `${winter.land[north(38)]}`);
  const equator = (profile.high[BANDS / 2] - profile.low[BANDS / 2]) / 2;
  assert.ok(equator < 2.5, `${equator}`);
});

test("ice that grows with the warmth it takes away makes a doubling of carbon dioxide warm more", () => {
  const doubled = earth({ carbon: 8.4e-4 }).climate.heat - earth().climate.heat;
  assert.ok(doubled > 2.5 && doubled < 4, `${doubled}`);
});

test("a dimmer Sun freezes the Earth over, and it stays frozen when the light comes back", () => {
  let frost: Frost | null = null;
  let froze = 0;
  for (let light = 1; light > 0.85; light -= 0.01) {
    const zoned = earth({ light }, frost);
    frost = zoned.frost;
    if (froze === 0 && zoned.bands.wet === 0) {
      froze = light;
    }
  }
  assert.ok(froze > 0.88 && froze < 0.94, `freezes over at ${froze}`);
  for (let light = 0.85; light <= 1.0001; light += 0.01) {
    frost = earth({ light }, frost).frost;
  }
  const back = earth({ light: 1 }, frost);
  assert.equal(back.bands.wet, 0);
  assert.ok(back.climate.heat < 260, `${back.climate.heat}`);
});

test("the ice of a cold Earth under thin air ends within a band of one line at one carbon, whether its carbon falls or rises", () => {
  const cold = (step: number, before: Frost | null) =>
    earth({ light: 0.8, thin: 0.25, carbon: 0.3 * 10 ** (-step / 100) }, before);
  const iceEnds = ({ bands }: ReturnType<typeof cold>) => {
    const [south, north] = bands.edges.length === 4 ? bands.edges.slice(1, 3) : [-1, 1];
    return (degrees(north) - degrees(south)) / 2;
  };
  const falling: ReturnType<typeof cold>[] = [];
  let next = cold(0, null);
  while (next.bands.wet > 0) {
    falling.push(next);
    next = cold(falling.length, next.frost);
  }
  const last = iceEnds(falling[falling.length - 1]);
  assert.ok(last > 25 && last < 38, `freezes over from ${last} degrees`);
  let { frost } = falling[falling.length - 3];
  for (let step = falling.length - 4; step >= 0; step--) {
    const risen = cold(step, frost);
    frost = risen.frost;
    const apart = iceEnds(falling[step]) - iceEnds(risen);
    assert.ok(Math.abs(apart) < 180 / BANDS, `${apart} degrees apart at step ${step}`);
  }
});

const frozenEarth =
  (white?: [ice: number, snow: number]) => (light: number, carbon: number, before: Frost | null) =>
    zonedClimate(
      {
        glow: 4 * Math.PI * light * ASTRONOMICAL_UNIT ** 2,
        distance: ASTRONOMICAL_UNIT,
        pull: EARTH_GRAVITY,
        hue: SUN_HEAT,
        stock: stocked({ nitrogen: 1e5, "carbon dioxide": carbon * 1e5, water: 2.6e7 }),
        pool: bar,
        frozen: false,
        laid: true,
      },
      {
        sky: { lean: 23.5 * DEGREE, stretch: 0, year: YEAR, day: DAY, facing: false },
        host: light,
        lent: 0,
        fall: 0,
        mass: EARTH_MASS,
        radius: EARTH_RADIUS,
        water: OCEAN,
        salt: SEA_SALT * OCEAN,
        bed: EARTH_BED,
        ...(white === undefined ? {} : { white }),
      },
      before,
    );

const leaning = (
  light: number,
  [earths, nitrogen, carbon, lean]: [number, number, number, number],
  before: Frost | null,
) => {
  const radius = EARTH_RADIUS * Real.pow(earths, 0.3);
  const pull = (EARTH_GRAVITY * earths) / Real.pow(earths, 0.6);
  const water = (OCEAN * earths * pull) / (4 * Math.PI * radius ** 2);
  const { made, misses } = missesOf(() =>
    zonedClimate(
      {
        glow: 4 * Math.PI * EARTH_LIGHT * light * ASTRONOMICAL_UNIT ** 2,
        distance: ASTRONOMICAL_UNIT,
        pull,
        hue: SUN_HEAT,
        stock: stocked({ nitrogen, "carbon dioxide": carbon, water }),
        pool: bar,
        frozen: false,
        laid: true,
      },
      {
        sky: { lean: lean * DEGREE, stretch: 0.0167, year: YEAR, day: DAY, facing: false },
        host: EARTH_LIGHT * light,
        lent: 0,
        fall: 0,
        mass: EARTH_MASS * earths,
        radius,
        water: OCEAN * earths,
        salt: SEA_SALT * OCEAN * earths,
        bed: EARTH_BED,
      },
      before,
    ),
  );
  return { ...made, jumped: misses.has("rise-jump") };
};

const thawsAsFound = (white?: [ice: number, snow: number]): Frost => {
  const frozen = frozenEarth(white);
  const { frost } = frozen(150, 1e-4, null);
  const thaws = (light: number, carbon: number) => frozen(light, carbon, frost).bands.wet > 0;
  for (const [light, under, over] of [
    [949, 0.4, 1.5],
    [874, 1, 2],
    [808, 1, 3],
  ]) {
    assert.equal(thaws(light, under), false, `${light} W/m², ${under} bar`);
    assert.equal(thaws(light, over), true, `${light} W/m², ${over} bar`);
  }
  return frost;
};

test("as the light of leaning worlds falls no more than a hundredth of the searches for their balance end beside a jump", () => {
  const ended: string[] = [];
  let asked = 0;
  for (const earths of [0.1, 0.3, 1, 3]) {
    for (const nitrogen of [1e3, 1e4]) {
      for (const carbon of [10, 1e3]) {
        for (const lean of [45, 60, 75]) {
          let frost: Frost | null = null;
          for (const light of [1.1, 1, 0.9, 0.8, 0.7, 0.6, 0.5]) {
            const found = leaning(light, [earths, nitrogen, carbon, lean], frost);
            frost = found.frost;
            asked += 1;
            if (found.jumped) {
              ended.push(`${earths} Earths, ${nitrogen} and ${carbon} Pa, ${lean}°, ${light}`);
            }
          }
        }
      }
    }
  }
  assert.ok(ended.length <= asked / 100, `${ended.length} of ${asked}: ${ended.join("; ")}`);
});

test("a frozen Earth thaws under the carbon dioxide Turbet and others find, its poles far colder", () => {
  const frost = thawsAsFound();
  const frozen = frozenEarth();
  const { profile } = frozen(808, 1, frost);
  const apart = profile.heat[BANDS / 2] - profile.heat[BANDS - 1];
  assert.ok(apart > 25 && apart < 60, `${apart}`);
});

test("a frozen Earth whose ice and snow send back the 0.6 of Turbet and others thaws under the carbon dioxide they find", {
  todo: "it thaws at 0.23, 0.47 and 0.78 bar at 949, 874 and 808 W/m², as the sky over ice hides it too much; our brighter snow makes up for that in the test above: issue #584, bands.md",
}, () => {
  thawsAsFound([0.6, 0.6]);
});

test("a planet on its side has warm poles and no ice where the Earth has caps", () => {
  const side = earth({ lean: 90 });
  const equator = side.profile.heat[BANDS / 2];
  assert.ok(side.profile.heat[BANDS - 1] > equator + 5 && side.profile.heat[0] > equator + 5);
  assert.equal(side.bands.ice, 0);
  assert.ok(side.bands.high - side.bands.low > 40, `${side.bands.high - side.bands.low}`);
  assert.ok(earth({ lean: 180 - 90 }).bands.ice === 0);
  const reversed = earth({ lean: 180 - 23.44 });
  assert.ok(Math.abs(reversed.climate.heat - earth().climate.heat) < 0.5);
});

test("a planet held to a red dwarf keeps an open sea under its star and nothing remembers ice", () => {
  const asked = { light: 0.7, facing: true, lean: 0, hue: 3400 };
  const eye = earth(asked);
  assert.ok(eye.bands.open > 0.02 && eye.bands.ice > 0.5, `${eye.bands.open} ${eye.bands.ice}`);
  assert.equal(eye.bands.edges.length, 2);
  assert.equal(eye.bands.edges[0], -1);
  assert.ok(eye.bands.facing);
  const frozen = earth({ ...asked, light: 0.3 });
  assert.equal(frozen.bands.open, 0);
  assert.ok(earth({ ...asked, light: 0.5 }).bands.open > 0);
  const again = earth(asked, frozen.frost);
  assert.ok(Math.abs(again.bands.open - eye.bands.open) < 1e-9);
});

test("a planet held to a red dwarf is frozen over at 0.4 of the light of the Earth, as Checlair and others and Taniguchi and others find", {
  todo: "its sea stays open under its star over 0.0072 of it here, 0.0066 on 144 bands and 0.0061 on 576 of equal area, its point under the star at 276.9 K: issue #522, held-bands.md and band-heat.md",
}, () => {
  assert.equal(earth({ light: 0.4, facing: true, lean: 0, hue: 3400 }).bands.open, 0);
});

test("a deck of cloud under the star of a slow body keeps its sea past the runaway of a fast one", () => {
  const held = (days: number, heat = 3400) => ({
    sky: { lean: 0, stretch: 0, year: days * DAY, day: days * DAY, facing: true },
    hue: heat,
    radius: EARTH_RADIUS,
    air: bar,
  });
  const at = (light: number, days: number, heat = 3400) => deckOf({ ...held(days, heat), light });
  const runs = (light: number, days: number, heat = 3400) =>
    runsAway({ ...held(days, heat), light });
  assert.ok(Math.abs(at(1361, 60) - 0.15) < 1e-6, `${at(1361, 60)}`);
  assert.ok(!runs(1850, 60) && runs(1950, 60));
  assert.ok(runs(2211, 10.79) && at(2211, 10.79) < at(2211, 21.2));
  assert.equal(at(2211, 4), 0);
  assert.ok(!runs(2200, 83, 4500) && runs(2350, 83, 4500));
  const daily = { lean: 23.44 * DEGREE, stretch: 0.0167, year: YEAR, day: DAY, facing: false };
  assert.equal(deckOf({ ...held(60), sky: daily, hue: SUN_HEAT, light: 1361 }), 0);
  const venus = { lean: Math.PI, stretch: 0, year: 224.7 * DAY, day: 243 * DAY, facing: false };
  const slow = deckOf({ ...held(60), sky: venus, hue: SUN_HEAT, light: 2615 });
  const kept = !runsAway({ ...held(60), sky: venus, hue: SUN_HEAT, light: 2615 });
  assert.ok(kept && Math.abs(0.3 + slow - 0.64) < 0.02, `${slow}`);
  assert.equal(deckOf({ ...held(60), air: 0.005 * bar, light: 1361 }), 0);
  const red = { light: 1.3, facing: true, lean: 0, hue: 3400 };
  const plain = earth(red);
  const decked = earth({ ...red, ...deckingOf({ ...held(365.25), light: 1.3 * 1361 }) });
  assert.equal(plain.bands.open, 0);
  assert.ok(decked.bands.open > 0.3 && decked.climate.heat < 300, `${decked.climate.heat}`);
});

test("the runaway moves with the air, its carbon dioxide, its star and its pull as published", () => {
  const fast = (
    air: number,
    carbon: number,
    hue = SUN_HEAT,
    pull = EARTH_GRAVITY,
    well = EARTH_GRAVITY * EARTH_RADIUS,
  ) => runawayLight({ ...earthly, air: air * 1e5, carbon: carbon * 1e5, pull, well, hue }) / 4;
  near(fast(0.1, 0), 350, 1e-9, "Chaverot 0.1 bar");
  near(fast(1, 0), 400, 1e-9, "Chaverot 1 bar");
  near(fast(10, 0), 450, 1e-9, "Chaverot 10 bar");
  near(fast(1, 376e-6), 375, 1e-9, "Leconte and Chaverot with carbon dioxide");
  near(fast(0, 0), fast(0.01, 0), 1e-9, "thin air");
  near(fast(0, 0), 335, 0.5, "pure steam");
  assert.ok(fast(1, 287e-6) > 375 && fast(1, 0.003) < 375, "the hump goes with carbon dioxide");
  near(fast(1.03, 0.03), fast(1.03, 0.02), 1e-9, "no hump left");
  near(fast(1, 0.017), 355.6, 0.5, "no hump");
  for (const carbon of [0.01, 0.1, 1, 10, 100]) {
    assert.ok(fast(1 + carbon, carbon) > 1361 / 4, `Ramirez: no runaway under ${carbon} bar`);
  }
  near(fast(1, 376e-6, 2600) / 375, 0.8352, 5e-4, "2600 K");
  near(fast(1, 376e-6, 3400) / 375, 0.8299, 5e-4, "3400 K");
  near(fast(1, 376e-6, 6844) / 375, 1.1223, 5e-4, "6844 K");
  near(fast(1, 376e-6, 10000) / 375, 1.47, 5e-4, "10000 K");
  near(fast(1, 376e-6, 2000), fast(1, 376e-6, 2600), 1e-9, "held below 2600 K");
  near(fast(1, 376e-6, 20000), fast(1, 376e-6, 10000), 1e-9, "held above 10000 K");
  const sized = (earths: number, radii: number) =>
    fast(
      1,
      376e-6,
      SUN_HEAT,
      (earths / radii ** 2) * EARTH_GRAVITY,
      (earths / radii) * EARTH_GRAVITY * EARTH_RADIUS,
    ) / 375;
  for (const [earths, radii, wanted] of [
    [0.107, 0.532, 1.015],
    [0.3, 0.3 ** (1 / 2.7), 0.999],
    [0.815, 0.95, 0.995],
    [1, 1, 1],
    [3, 3 ** (1 / 2.7), 1.015],
    [10, 10 ** (1 / 2.7), 1.04],
  ]) {
    near(sized(earths, radii), wanted, 0.004, `Goldblatt 2015 at ${earths} Earths`);
  }
  assert.ok(sized(0.03, 1.258 * 0.03 ** 0.302) > 1.3, "the air of a light world swells");
  assert.equal(sized(6.17e20 / EARTH_MASS, 5.31e5 / EARTH_RADIUS), Number.POSITIVE_INFINITY);
  const held = (days: number) => ({
    sky: { lean: 0, stretch: 0, year: days * DAY, day: days * DAY, facing: true },
    hue: 2600,
    radius: EARTH_RADIUS,
    air: bar,
  });
  const trappist = (light: number) =>
    light >=
    runawayLight({
      ...earthly,
      air: bar,
      carbon: 0,
      hue: 2600,
      ...deckingOf({ ...held(4.1), light }),
    });
  assert.ok(!trappist(1325) && trappist(1350), "2 percent before Kopparapu and others 2017");
});

test("steam rains out under the water condensation limit of Turbet and others, whatever air it holds", () => {
  const earths = (hue: number) => condensesAt(EARTH_MASS, EARTH_RADIUS, hue) / EARTH_LIGHT;
  for (const [hue, wanted] of [
    [2000, 0.772],
    [2600, 0.779],
    [3050, 0.7915],
    [3400, 0.803],
    [4400, 0.843],
    [5800, 0.951],
    [6500, 1.008],
    [9000, 1.008],
  ]) {
    near(earths(hue), wanted, 1e-4, `${hue} K`);
  }
  for (let hue = 2000; hue <= 12000; hue += 50) {
    for (const mass of [0.1 * EARTH_MASS, EARTH_MASS, 5 * EARTH_MASS]) {
      const radius = EARTH_RADIUS * (mass / EARTH_MASS) ** (1 / 3.7);
      const ratio = runawayLight(steamTipping(mass, radius, hue)) / condensesAt(mass, radius, hue);
      assert.ok(ratio > 1.01, `pure steam runs away at ${ratio} of the limit at ${hue} K`);
    }
  }
  const distance = ASTRONOMICAL_UNIT;
  const lights: [from: number, light: number][] = [
    [0, 1200],
    [1e8 * YEAR, 1600],
    [3e8 * YEAR, 1400],
    [1e9 * YEAR, 1250],
    [3e9 * YEAR, 1400],
  ];
  const recordFor = (lit: [from: number, light: number][]) => {
    const glowAt = (time: number) =>
      4 * Math.PI * distance ** 2 * (lit.findLast(([from]) => from <= time)?.[1] ?? 0);
    const shine = (time: number) => ({
      glow: glowAt(time),
      mass: SUN_MASS,
      heat: SUN_HEAT,
      hue: SUN_HEAT,
      hard: 0,
      ionizing: 0,
      wind: 0,
      ultraviolet: () => ({ hard: 0, far: 0, c: 0, b: 0, a: 0, flares: [] }),
    });
    return recordOf(
      shine,
      lit.slice(1).map(([from]) => from),
      standing(distance, YEAR),
    );
  };
  const course: Course = { done: 1e6 * YEAR, airborne: false, dawn: 0 };
  const body: Grown = {
    whole: EARTH_MASS,
    mass: EARTH_MASS,
    radius: EARTH_RADIUS,
    iceAt: () => 1e-3,
    widthAt: (grown) => EARTH_RADIUS * Real.pow(grown, WIDTH_POWER),
    room: 0,
    age: 6e9 * YEAR,
  };
  const limit = condensesAt(EARTH_MASS, EARTH_RADIUS, SUN_HEAT);
  assert.ok(Math.abs(limit / EARTH_LIGHT - 0.949) < 1e-3, `${limit}`);
  const edge = runawayLight({ ...earthly, hue: SUN_HEAT });
  assert.ok(Math.abs(edge - 1500) < 1, `${edge}`);
  const walked = (air: (time: number) => number) => {
    const walk = walkOf(body, course, recordFor(lights), 1, ({ time, hue }) => ({
      ...earthly,
      air: air(time),
      carbon: 0,
      moles: dryMolesOf(stocked({ nitrogen: air(time) })),
      hue,
    }));
    walk.to(body.age);
    return (time: number) => {
      const node = walk.nodes.findLast((each) => each.time <= time);
      assert.ok(node !== undefined, `${time}`);
      return node;
    };
  };
  for (const air of [() => 1e5, (time: number) => (time < 5e8 * YEAR ? 1e5 : 3e6)]) {
    const at = walked(air);
    const boiling = (time: number) => at(time).light >= at(time).boil;
    assert.equal(boiling(0.9e8 * YEAR), false);
    assert.equal(boiling(2.5e8 * YEAR), true);
    assert.equal(boiling(0.9e9 * YEAR), true, "1400 is above the limit");
    near(at(0.9e9 * YEAR).boil, limit, 1e-9, "the limit");
    assert.equal(boiling(2.9e9 * YEAR), false, "1250 is under the limit");
    assert.equal(boiling(5.9e9 * YEAR), false, "1400 is under the runaway of a sea");
  }
  const startedAt = (light: number, freezing: number) => {
    const walk = walkOf(
      body,
      { done: 0, airborne: false, dawn: 0, steam: freezing },
      recordFor([[0, light]]),
      1,
      ({ hue }) => ({ ...earthly, hue }),
    );
    walk.to(body.age);
    const last = walk.nodes[walk.nodes.length - 1];
    return last.light >= last.boil;
  };
  assert.equal(startedAt(1350, 2e6 * YEAR), true, "a body that freezes under steam keeps it");
  assert.equal(startedAt(1350, 0), false, "one that starts cold holds a sea");
  assert.equal(startedAt(1280, 2e6 * YEAR), false, "under the limit a hot start rains out");
  const steamy = earth({ light: 1400 / 1361, boil: limit });
  assert.equal(steamy.bands.open, 0);
  assert.ok(steamy.climate.heat > 600, `${steamy.climate.heat}`);
  assert.ok(earth({ light: 1400 / 1361 }).bands.open > 0.5);
});

const lightAt = (light: number, marks: number[] = [], hue = SUN_HEAT) =>
  recordOf(
    () => ({
      glow: 4 * Math.PI * ASTRONOMICAL_UNIT ** 2 * light,
      mass: SUN_MASS,
      heat: hue,
      hue,
      hard: 0,
      ionizing: 0,
      wind: 0,
      ultraviolet: () => ({ hard: 0, far: 0, c: 0, b: 0, a: 0, flares: [] }),
    }),
    marks,
    standing(ASTRONOMICAL_UNIT, YEAR),
  );

const STRUCK: Grown = {
  whole: EARTH_MASS,
  mass: EARTH_MASS,
  radius: EARTH_RADIUS,
  iceAt: () => 1e-3,
  widthAt: (grown) => EARTH_RADIUS * Real.pow(grown, WIDTH_POWER),
  room: 0,
  age: 1e9 * YEAR,
};

const STRUCK_COURSE: Course = { done: 1e6 * YEAR, airborne: false, dawn: 0, melts: true };

test("the heat the impact that finishes a body leaves is spent on the light its steam lacks and on what the steam lets through over its magma, and its magma ocean freezes when that heat is spent", () => {
  const face = 4 * Math.PI * EARTH_RADIUS ** 2;
  const steam = columnOf(EARTH_MASS, EARTH_RADIUS) * STRUCK.iceAt(1);
  const mantle = mantleOf(solidOf(EARTH_MASS, { iron: 0.325, rock: 0.675, ice: 0 }).layers);
  assert.ok(mantle !== null);
  const held = heldBy(mantle);
  const foot = (left: number, under: number) =>
    held(left, under, under).heat * rockHeatAt(1, under);
  const lacked = lackedHeat(1000, EARTH_MASS, EARTH_RADIUS, SUN_HEAT);
  const drained = (light: number, left: number) =>
    drainedAt(light, EARTH_MASS, EARTH_RADIUS, SUN_HEAT, steam, foot(left, steam));
  assert.ok(lacked > 0 && drained(1000, 0) === lacked, `${lacked} ${drained(1000, 0)}`);
  assert.ok(meltingAt(steam, steam) > 1000);
  const store = 1e31;
  assert.ok(drained(1000, store) > 10 * lacked, `${drained(1000, store)}`);
  const level = pastOf(STRUCK, STRUCK_COURSE, lightAt(1000), 1, null, {
    heat: store,
    foot: () => 0,
  });
  near(
    (level.frozen - STRUCK_COURSE.done) / (store / (face * lacked)),
    1,
    1e-9,
    "spent at the lack",
  );
  let left = store;
  let spent = 0;
  while (left > 0) {
    const rate = face * drained(1000, left);
    const span = Math.min(store / (4096 * rate), left / rate);
    const half = face * drained(1000, left - (rate * span) / 2);
    left -= half * span;
    spent += span;
  }
  const walked = pastOf(STRUCK, STRUCK_COURSE, lightAt(1000), 1, null, { heat: store, foot });
  near((walked.frozen - STRUCK_COURSE.done) / spent, 1, 1e-2, "spent over the magma");
  assert.ok(walked.frozen < level.frozen);
  const inside = walked.nodes.filter(
    ({ time }) => time > STRUCK_COURSE.done && time <= walked.frozen,
  );
  assert.ok(inside.length > 0);
  let before = walked.nodes.find(({ time }) => time === STRUCK_COURSE.done);
  assert.ok(before !== undefined && before.store === store);
  for (const node of inside) {
    assert.ok(node.molten && node.store < before.store, `${node.time / YEAR}`);
    before = node;
  }
  assert.equal(before.time, walked.frozen);
  assert.equal(before.store, 0);
  const after = walked.nodes.find(({ time }) => time > walked.frozen);
  assert.ok(after !== undefined && !after.molten && after.store === 0);
  const empty = { heat: 0, foot };
  assert.equal(
    pastOf(STRUCK, STRUCK_COURSE, lightAt(1000), 1, null, empty).frozen,
    STRUCK_COURSE.done,
  );
  assert.equal(drained(1800, 0), 0);
  for (const given of [empty, { heat: store, foot }]) {
    const hot = pastOf(STRUCK, STRUCK_COURSE, lightAt(1800), 1, null, given);
    assert.equal(hot.frozen, Number.POSITIVE_INFINITY);
    assert.ok(
      hot.nodes.filter(({ time }) => time > STRUCK_COURSE.done).every((node) => node.molten),
    );
  }
});

test("a struck body whose light holds its ground under steam over the solidus keeps its magma ocean, whatever step of its past ends after the blow", () => {
  const mass = 3.525 * EARTH_MASS;
  const radius = 1.412 * EARTH_RADIUS;
  const hue = 6229;
  const body: Grown = {
    whole: mass,
    mass,
    radius,
    iceAt: () => 3e-5,
    widthAt: (grown) => radius * Real.pow(grown, WIDTH_POWER),
    room: 0,
    age: 109.6e6 * YEAR,
  };
  const course: Course = { done: 1e8 * YEAR, airborne: false, dawn: 0, melts: true };
  const steam = columnOf(mass, radius) * body.iceAt(1);
  const mantle = mantleOf(solidOf(mass, { iron: 0.325, rock: 0.675, ice: 0 }).layers);
  assert.ok(mantle !== null);
  const held = heldBy(mantle);
  const foot = (left: number, under: number) =>
    held(left, under, under).heat * rockHeatAt(1, under);
  for (const light of [2e4, 5e4]) {
    assert.equal(drainedAt(light, mass, radius, hue, steam, foot(0, steam)), 0);
    for (const after of [null, 1.001, 1.02, 1.07]) {
      const marks = after === null ? [] : [after * course.done];
      const walked = pastOf(body, course, lightAt(light, marks, hue), 1, null, {
        heat: 1.687e32,
        foot,
      });
      assert.equal(
        walked.frozen,
        Number.POSITIVE_INFINITY,
        `${light} W/m² with a step at ${after}: frozen at ${walked.frozen / course.done}`,
      );
    }
  }
});

test("the step that ends at the last impact is read as the ground was until then, and the impact has a step a thousandth of its time long after it", () => {
  const { done } = STRUCK_COURSE;
  const walked = pastOf(STRUCK, STRUCK_COURSE, lightAt(1000), 1, null, {
    heat: 1e31,
    foot: () => 0,
  });
  const at = (time: number) => walked.nodes.find((node) => node.time === time);
  const after = (time: number) => walked.nodes.find((node) => node.time > time);
  assert.ok(walked.frozen > 1.01 * done, `${walked.frozen / YEAR}`);
  assert.equal(at(done)?.molten, false);
  const struck = after(done);
  assert.ok(
    struck?.molten === true && Math.abs(struck.time / done - 1.001) < 1e-12,
    `${struck?.time}`,
  );
  assert.equal(at(walked.frozen)?.molten, true);
});

test("a body read one unit of the last place of its time after a step of its past spends the heat of its impact over that unit at the lack, and a system so read is laid", () => {
  const age = 0.7498942093324559 * GIGAYEAR;
  const step = nodesTo(age, 1).findLast((time) => time < age);
  assert.ok(step !== undefined && age - step <= Number.EPSILON * age, `${step}`);
  const lack =
    4 * Math.PI * EARTH_RADIUS ** 2 * lackedHeat(1000, EARTH_MASS, EARTH_RADIUS, SUN_HEAT);
  const store = 2 * lack * age;
  const level = { heat: store, foot: () => 0 };
  const past = pastOf({ ...STRUCK, age }, STRUCK_COURSE, lightAt(1000), 1, null, level);
  const [before, last] = past.nodes.slice(-2);
  assert.deepEqual([before.time, last.time], [step, age]);
  assert.ok(last.molten && past.frozen === Number.POSITIVE_INFINITY);
  near(last.store / (store - lack * (age - STRUCK_COURSE.done)), 1, 1e-9, "spent at the lack");
  assert.ok(sketchSystem(6, { star: null, age }).bodies.length > 0);
});

const ALOFT_MOVES = [-2e-5, -1e-5, 0, 1e-5, 2e-5];

const eyed = (nitrogen: number, carbon: number, light = 1200, helium = 0) =>
  zonedClimate(
    {
      glow: 4 * Math.PI * light * ASTRONOMICAL_UNIT ** 2,
      distance: ASTRONOMICAL_UNIT,
      pull: EARTH_GRAVITY,
      hue: 3400,
      stock: stocked({
        nitrogen: nitrogen * 1e5,
        "carbon dioxide": carbon * 1e5,
        helium: helium * 1e5,
        water: 2.7e7,
      }),
      pool: 1e5,
      frozen: false,
      boil: 1e9,
    },
    {
      sky: { lean: 0, stretch: 0, year: 40 * DAY, day: 40 * DAY, facing: true },
      host: light,
      lent: 0,
      fall: 0,
      mass: EARTH_MASS,
      radius: EARTH_RADIUS,
      water: 10 * OCEAN,
      salt: 0,
      bed: rockBedOf(EARTH_MASS, EARTH_RADIUS, false, 0),
    },
    null,
  );

test("ice on the night of a body without air is found however hot its day, past the 1118.6 K at which the fit of its vapor turns", () => {
  for (let light = 1e5; light < 1e8; light *= 1.5) {
    const { made, misses } = missesOf(() =>
      zonedClimate(
        {
          glow: 4 * Math.PI * light * ASTRONOMICAL_UNIT ** 2,
          distance: ASTRONOMICAL_UNIT,
          pull: EARTH_GRAVITY,
          hue: SUN_HEAT,
          stock: stocked({}),
          pool: 1e5,
          frozen: true,
        },
        {
          sky: { lean: 0, stretch: 0, year: 40 * DAY, day: 40 * DAY, facing: true },
          host: light,
          lent: 0,
          fall: 0,
          mass: EARTH_MASS,
          radius: EARTH_RADIUS,
          water: 1e21,
          salt: 0,
          bed: rockBedOf(EARTH_MASS, EARTH_RADIUS, false, 0),
        },
        null,
      ),
    );
    const label = `${light} W/m²: ${made.bands.ice} of ice, ${[...misses]}`;
    assert.ok(made.bands.ice > 0.1 && made.bands.ice < 0.5, label);
    assert.equal(misses.size, 0, label);
  }
});

test("water all aloft leaves no film of brine, whatever rounding keeps of it", async (t) => {
  for (const water of [1e15, 3.3e18, 1.4e21, 7.7e23]) {
    for (const ulps of [-4, -1, 0, 1, 4]) {
      assert.equal(fallenOf(water, water * (1 + ulps * Number.EPSILON)), 0);
    }
    near(fallenOf(water, 0.999 * water) / water, 1e-3, 1e-12, `a thousandth of ${water}`);
  }
  for (const { seed, body, label } of examplesOf("aloft")) {
    await t.test(`${label}, its age moved in the fifth digit`, () => {
      let steamy = 0;
      for (const moved of ALOFT_MOVES) {
        const age = body.physics.age * (1 + moved);
        const { bodies } = sketched(seed, { ...PICKS.aloft.plan, age });
        for (const { name, physics } of bodies) {
          if (physics.bands !== undefined && physics.air > 0 && physics.heat > CRITICAL) {
            assert.equal(physics.bands.salt, 0, `${name} at ${age / GIGAYEAR}`);
            steamy += 1;
          }
        }
      }
      assert.ok(steamy > 0);
    });
  }
});

test("ice on a sea held to its star lies in one span around its night, with no ring of it in the open water", () => {
  let eyes = 0;
  for (const [nitrogen, carbon] of [
    [0.01, 0.01],
    [0.03, 1e-4],
  ]) {
    for (let light = 700; light <= 1300; light += 50) {
      const { bands } = eyed(nitrogen, carbon, light);
      if (bands.open > 0 && bands.ice > 0) {
        const told = `${nitrogen} and ${carbon} bar under ${light} W/m2: ${bands.edges}`;
        assert.ok(bands.edges.length === 2 && bands.edges[0] === -1, told);
        eyes += 1;
      }
    }
  }
  assert.ok(eyes > 20, `${eyes} eyes`);
});

test("a sea held to its star under an air so thick that its bands stand within a few degrees opens all over or nowhere", () => {
  const met = { open: 0, frozen: 0 };
  for (const helium of [30, 100]) {
    for (let light = 500; light <= 1300; light += 100) {
      const { bands } = eyed(0, 0, light, helium);
      const told = `${helium} bar of helium under ${light} W/m2, at ${bands.cold} to ${bands.warm} K, open`;
      near(bands.open, bands.warm < MELTING ? 0 : 1, 1e-9, told);
      met[bands.open > 0 ? "open" : "frozen"] += 1;
    }
  }
  assert.ok(met.open > 0 && met.frozen > 0, JSON.stringify(met));
});

test("thin wet air evens a sea held to its star as Ding and Pierrehumbert find", () => {
  const { climate, bands } = eyed(0.03, 0.02);
  assert.ok(Math.abs(climate.heat - 276) < 3, `${climate.heat}`);
  assert.ok(Math.abs(bands.warm - bands.cold - 34) < 10, `${bands.cold} ${bands.warm}`);
  const thick = eyed(1, 2e-3);
  assert.ok(Math.abs(thick.climate.heat - 276) < 3, `${thick.climate.heat}`);
  assert.ok(thick.bands.warm - thick.bands.cold > 1.5 * (bands.warm - bands.cold));
});

const SENT_NODES = [
  0.05, 0.1, 0.2, 0.35, 0.5, 0.6, 0.68, 0.76, 0.83, 0.89, 0.95, 1, 1.05, 1.11, 1.18, 1.27, 1.4,
];

interface BandRead {
  heat: number;
  sent: number[];
  taken: number[];
  flow: number;
  gases: number[];
  air: number;
  transport: number;
}

const HELIUM: BandRead = {
  heat: 158.01,
  sent: [
    8.126e-7, 5.413e-5, 3.228e-3, 0.0717, 0.4419, 1.0624, 1.9032, 3.1573, 4.6801, 6.3641, 8.4517,
    10.5364, 12.9648, 16.3683, 20.1357, 24.3772, 30.4378,
  ],
  taken: [18.212, 27.291, 34.772, 40.856, 45.797, 49.699, 52.606, 54.537, 55.501],
  flow: 0.0721,
  gases: stocked({
    helium: 0.7955,
    nitrogen: 0.1162,
    "carbon dioxide": 0.0751,
    methane: 0.01264,
    ammonia: 5.8e-4,
  }),
  air: 8.6845e6,
  transport: 1.8647,
};

const NEAR_BOILING: BandRead = {
  heat: 247.63,
  sent: [
    1.119e-3, 0.01804, 0.2889, 2.711, 11.284, 23.317, 38.132, 55.805, 76.374, 97.385, 120.814,
    141.715, 163.435, 190.041, 221.134, 260.322, 314.598,
  ],
  taken: [41.084, 71.878, 91.423, 106.052, 117.323, 125.903, 132.134, 136.203, 138.214],
  flow: 0.0329,
  gases: stocked({
    nitrogen: 0.4871,
    "carbon dioxide": 0.2733,
    water: 0.21,
    methane: 0.02785,
    ammonia: 1.74e-3,
  }),
  air: 1054.4,
  transport: 0.024225,
};

const PEAKED: BandRead = {
  heat: 177.85,
  sent: [
    1.7e-5, 1.007e-3, 0.04343, 0.6357, 3.053, 6.62, 11.16, 17.64, 25.16, 33.08, 42.32, 50.91, 52.82,
    52.25, 51.49, 50.54, 49.63,
  ],
  taken: [21.37, 33.176, 42.243, 49.486, 55.319, 59.903, 63.309, 65.568, 66.695],
  flow: 0.1274,
  gases: stocked({ nitrogen: 0.0139, "carbon dioxide": 0.9861 }),
  air: 8.845e6,
  transport: 0.3047,
};

const SHOULDERED: BandRead = {
  heat: 277.337,
  sent: [
    2.0436e-3, 0.032744, 0.52395, 4.914, 20.412, 41.781, 56.983, 63.182, 72.554, 82.999, 95.486,
    107.38, 120.59, 138.15, 160.45, 190.46, 231.59,
  ],
  taken: [106.944, 106.128, 103.392, 104.334, 106.328, 107.843, 109.582, 110.064, 110.41],
  flow: 0.15553,
  gases: stocked({
    hydrogen: 5.921e-5,
    methane: 3.8475e-6,
    water: 6.8004e-3,
    nitrogen: 8.371e-6,
    "carbon dioxide": 0.993128,
  }),
  air: 96635.7,
  transport: 0.3002,
};

const byArea = (even: number[]) =>
  Array.from({ length: BANDS }, (_, band) => {
    let sum = 0;
    even.forEach((value, at) => {
      const low = -1 + (2 * at) / even.length;
      const high = -1 + (2 * (at + 1)) / even.length;
      sum += value * Math.max(0, Math.min(high, CUTS[band + 1]) - Math.max(low, CUTS[band]));
    });
    return sum / (CUTS[band + 1] - CUTS[band]);
  });

const curveOf = (read: Pick<BandRead, "heat" | "sent">) =>
  sentAround(read.heat, (heat) => {
    const at = heat / read.heat;
    const low = Math.max(
      0,
      SENT_NODES.findLastIndex((node) => node <= at),
    );
    const high = Math.min(SENT_NODES.length - 1, low + 1);
    const part = high === low ? 0 : (at - SENT_NODES[low]) / (SENT_NODES[high] - SENT_NODES[low]);
    return read.sent[low] + part * (read.sent[high] - read.sent[low]);
  });

const spreadRead = (read: BandRead) => {
  const curve = curveOf(read);
  const taken = byArea([...read.taken, ...read.taken.toReversed()]);
  const absorbed = taken.reduce((sum, light, band) => sum + light * WEIGHTS[band], 0);
  const heats = spreadBands({
    forced: taken,
    mean: read.heat,
    slope: curve.slope(read.heat),
    flow: read.flow,
    sent: curve,
    gases: read.gases,
    air: read.air,
    transport: read.transport,
  });
  const balance = curve.light(read.heat);
  const whole = (balance - read.flow) / absorbed;
  const supplies = taken.map((light) => light * whole + read.flow);
  const sent = heats.map((heat) => curve.light(heat));
  const mean = sent.reduce((sum, light, band) => sum + light * WEIGHTS[band], 0);
  assert.ok(Math.abs(mean - balance) <= 1e-3 * balance, `${mean} ${balance}`);
  assert.ok(Math.max(...sent) <= (1 + 1e-3) * Math.max(...supplies), `${Math.max(...sent)}`);
  assert.ok(Math.min(...sent) >= (1 - 1e-3) * Math.min(...supplies), `${Math.min(...sent)}`);
  return { curve, heats, absorbed, balance };
};

test("bands that send back a quarter of the light they take close by energy beside the heat of the settle", () => {
  const { curve, heats, absorbed, balance } = spreadRead(HELIUM);
  assert.ok(balance < 0.3 * absorbed);
  let bend = 0;
  for (let step = 0; step < 96; step++) {
    const low = HELIUM.heat * (0.5 + (1.5 * step) / 96);
    const high = HELIUM.heat * (0.5 + (1.5 * (step + 1)) / 96);
    bend = Math.max(bend, Math.abs(curve.slope(high) - curve.slope(low)) / (high - low));
  }
  const reach = curve.slope(HELIUM.heat) / bend;
  for (const heat of heats) {
    assert.ok(
      Math.abs(heat - HELIUM.heat) <= reach,
      `${heat} beyond ${HELIUM.heat} by more than ${reach}`,
    );
  }
});

const peakedRead = () => {
  const { curve, heats } = spreadRead(PEAKED);
  let top = 0;
  let peak = PEAKED.heat;
  for (let step = 0; step <= 96; step++) {
    const heat = PEAKED.heat * (0.5 + step / 96);
    if (curve.light(heat) > top) {
      top = curve.light(heat);
      peak = heat;
    }
  }
  return { heats, top, peak };
};

test("a band whose brightest day is its mean day is held at its steady heat and no lower, whatever heat the others bring it", () => {
  const mean = 262;
  const sent = {
    light: (heat: number) => 205 + 1.8 * (heat - mean),
    slope: () => 1.8,
  };
  const lit = Array.from(MIDDLES, (line) => 1.25 - 0.75 * line * line);
  const share = lit.reduce((sum, light, band) => sum + light * WEIGHTS[band], 0);
  const given = {
    forced: lit.map((light) => (light * 205) / share),
    mean,
    slope: 1.8,
    flow: 0,
    sent,
    gases: stocked({ nitrogen: 1 }),
    air: 3e4,
    transport: 0.4,
  };
  const heats = spreadBands(given);
  const held = heldBands(given, given.forced);
  const brighter = heldBands(
    given,
    given.forced.map((light) => 1.5 * light),
  );
  assert.ok(sent.light(heats[BANDS - 1]) > 1.1 * given.forced[BANDS - 1], "no heat is brought");
  heats.forEach((heat, band) => {
    assert.ok(held[band] > heat - 0.01, `${held[band]} under ${heat}, band ${band}`);
    near(brighter[band] - held[band], given.forced[band] / 2 / 1.8, 0.01, `band ${band}`);
  });
});

test("a band of which only the slope of its light is told is held on a day of four times its light as its curve would hold it", () => {
  const mean = 1600;
  const balance = RADIATION * mean ** 4;
  const forced = Array.from(MIDDLES, () => balance);
  const given = {
    forced,
    mean,
    slope: (4 * balance) / mean,
    flow: 0,
    gases: stocked({ "carbon dioxide": 1 }),
    air: 45,
    transport: 0.01,
  };
  const sent = {
    light: (heat: number) => RADIATION * heat ** 4,
    slope: (heat: number) => 4 * RADIATION * heat ** 3,
  };
  const brightest = forced.map((light) => 4 * light);
  const told = heldBands({ ...given, sent }, brightest);
  heldBands({ ...given, sent: undefined }, brightest).forEach((heat, band) => {
    near(heat, told[band], 1, `band ${band}`);
    near(heat, mean * Math.SQRT2, 1, `band ${band}`);
  });
});

test("bands that take in more than their curve sends at any heat close by energy", () => {
  const { heats, top } = peakedRead();
  assert.ok(top < Math.max(...PEAKED.taken), `${top}`);
  assert.ok(heats.every(Number.isFinite), `${heats}`);
});

test("bands that take in more than their curve sends at any heat stand past its peak, their links carrying the rest", () => {
  const { heats, peak } = peakedRead();
  assert.ok(Math.max(...heats) > peak, `${Math.max(...heats)} at a peak of ${peak}`);
});

test("bands whose stirring leaves them no balance past the peak of their curve stir as little as gives one, and close by energy", () => {
  const hottest = [0.2, 0.35, 0.5, 0.65, 0.75, 0.85, 1, 2].map((part) => {
    const transport = part * PEAKED.transport;
    const { made, misses } = missesOf(() => spreadRead({ ...PEAKED, transport }));
    assert.deepEqual([...misses], [], `${part} of the transport`);
    return Math.max(...made.heats);
  });
  const said = hottest.map((heat) => heat.toFixed(1)).join(", ");
  for (const heat of hottest.slice(1, 4)) {
    assert.ok(Math.abs(heat - hottest[0]) < 1, said);
  }
  for (let at = 4; at < hottest.length; at++) {
    assert.ok(hottest[at] < hottest[at - 1], said);
  }
});

test("bands whose stirring all but balances above where it does end their march past that place", () => {
  for (let part = 0.65; part < 0.67; part += 0.0005) {
    const transport = part * SHOULDERED.transport;
    const { misses } = missesOf(() => spreadRead({ ...SHOULDERED, transport }));
    assert.deepEqual([...misses], [], `${part.toFixed(4)} of the transport`);
  }
});

test("bands of a sea under 10 mbar close by energy short of boiling, none sending more than the most light a band takes in nor less than the least", () => {
  const { heats } = spreadRead(NEAR_BOILING);
  assert.ok(Math.max(...heats) < waterBoiling(NEAR_BOILING.air));
});

test("a solve of the bands under air near steam that hardly stirs ends once it comes back to a state it had, and closes by energy", () => {
  const mean = 240;
  const asked: number[] = [];
  const sent = {
    light: (heat: number) => RADIATION * heat ** 4,
    slope: (heat: number) => {
      asked.push(heat);
      return 4 * RADIATION * heat ** 3;
    },
  };
  const overBands = (values: number[]) =>
    values.reduce((sum, value, band) => sum + value * WEIGHTS[band], 0);
  const lit = Array.from(MIDDLES, (line) => Math.sqrt(1 - line * line));
  const balance = sent.light(mean);
  const heats = spreadBands({
    forced: lit.map((light) => (light * balance) / overBands(lit)),
    mean,
    slope: sent.slope(mean),
    flow: 0,
    sent,
    gases: stocked({ nitrogen: 1 }),
    air: 8 * waterVapor(mean),
    transport: 3e-6,
  });
  let again = 0;
  let longest = 0;
  for (let at = 2 * BANDS; at < asked.length; at++) {
    again = asked[at] === asked[at - 2 * BANDS] ? again + 1 : 0;
    longest = Math.max(longest, again);
  }
  assert.ok(longest >= BANDS, `${longest} heats asked again: the solve no longer comes back`);
  assert.ok(longest < 3 * BANDS, `${longest} heats asked again`);
  assert.ok(Math.abs(overBands(heats.map(sent.light)) / balance - 1) < 1e-3);
});

test("bands under air near steam close by their fast solve, though its first step asks the cold ones for less heat than none", () => {
  const overBands = (values: number[]) =>
    values.reduce((sum, value, band) => sum + value * WEIGHTS[band], 0);
  const lit = Array.from(MIDDLES, (line) => Math.sqrt(1 - line * line));
  for (const mean of [245, 268]) {
    for (const vapors of [2, 4, 8]) {
      for (const transport of [0.001, 0.003]) {
        const label = `${mean} K, ${vapors} times its vapor, ${transport} W/m²/K`;
        const asked: number[] = [];
        const sent = {
          light: (heat: number) => 0.7 * RADIATION * heat ** 4,
          slope: (heat: number) => {
            asked.push(heat);
            return 2.8 * RADIATION * heat ** 3;
          },
        };
        const balance = sent.light(mean);
        const forced = lit.map((light) => (light * balance) / overBands(lit));
        const heats = spreadBands({
          forced,
          mean,
          slope: sent.slope(mean),
          flow: 0,
          sent,
          gases: stocked({ nitrogen: 1 }),
          air: vapors * waterVapor(mean),
          transport,
        });
        assert.ok(asked.length < 30 * BANDS, `${label}: ${asked.length} heats asked`);
        const least = sent.light(Math.min(...asked)) / Math.min(...forced);
        assert.ok(least > 1 - 1e-3, `${label}: a band at ${least} of the least light taken in`);
        assert.ok(Math.abs(overBands(heats.map(sent.light)) / balance - 1) < 1e-3, label);
      }
    }
  }
});

test("ice lies bare toward the poles of a frozen body only where no vapor comes, under the 123 K at which its curve ends", () => {
  for (const light of [0.06, 0.07, 0.08, 0.09]) {
    const { bands, rain } = earth({ light, carbon: 0, thin: 1e-4, iced: 0.3, rained: true });
    assert.ok(rain !== null && bands.bare.length === 6, `${light}: ${bands.bare}`);
    const bare = rain.heat.filter((_, band) => Math.abs(MIDDLES[band]) > bands.bare[4]);
    assert.ok(bare.length > 0 && Math.max(...bare) < 123, `${light}: ${bare}`);
    assert.ok(Math.max(...rain.heat) > 130, `${light}: ${Math.max(...rain.heat)}`);
  }
});

test("bands whose light hardly rises with their heat stand alike to 0.01 K, whether the whole is given the slope of a gray body or that of their light", () => {
  const mean = 100;
  const gray = 4 * RADIATION * mean ** 3;
  const overBands = (values: number[]) =>
    values.reduce((sum, value, band) => sum + value * WEIGHTS[band], 0);
  const lit = Array.from(MIDDLES, (line) => Math.sqrt(1 - line * line));
  for (const [part, turn, transport] of [
    [0.3, 15, 0.03],
    [0.3, 15, 0.1],
    [0.3, 25, 0.1],
    [0.1, 25, 0.03],
    [0.1, 40, 0.003],
  ]) {
    const label = `${part} of a gray body's light, flat past ${turn} K, ${transport} W/m²/K`;
    const most = (part * gray * mean) / 4;
    let asked = 0;
    const sent = {
      light: (heat: number) => (most * heat ** 4) / (heat ** 4 + turn ** 4),
      slope: (heat: number) => {
        asked += 1;
        return (4 * most * heat ** 3 * turn ** 4) / (heat ** 4 + turn ** 4) ** 2;
      },
    };
    const balance = sent.light(mean);
    const spreadAs = (slope: number) =>
      spreadBands({
        forced: lit.map((light) => (light * balance) / overBands(lit)),
        mean,
        slope,
        flow: 0,
        sent,
        gases: stocked({ nitrogen: 1 }),
        air: 1000,
        transport,
      });
    const heats = spreadAs(gray);
    const rounds = asked / BANDS;
    spreadAs(sent.slope(mean)).forEach((heat, band) => {
      assert.ok(Math.abs(heats[band] - heat) < 0.01, `${label}, ${band}: ${heats[band]}, ${heat}`);
    });
    assert.ok(Math.abs(overBands(heats.map(sent.light)) / balance - 1) < 1e-6, label);
    assert.ok(rounds < 100, `${label}: ${rounds} rounds`);
  }
});

test("bands of thin air near boiling end their solve, and stand as those of the same body turned upside down", () => {
  for (const [mean, air, transport, dark] of [
    [226, 8, 0.005, 0.05],
    [230, 8, 0.005, 0.05],
    [242, 44, 0.01, 0.1],
    [246, 44, 0.01, 0.05],
  ]) {
    const balance = RADIATION * mean ** 4;
    const spreadToward = (pole: number) => {
      const lit = Array.from(MIDDLES, (line) => dark + Math.max(0, pole * line));
      const whole = lit.reduce((sum, light, band) => sum + light * WEIGHTS[band], 0);
      const { made, misses } = missesOf(() =>
        spreadBands({
          forced: lit.map((light) => (light * balance) / whole),
          mean,
          slope: 4 * RADIATION * mean ** 3,
          flow: 0,
          sent: {
            light: (heat) => RADIATION * heat ** 4,
            slope: (heat) => 4 * RADIATION * heat ** 3,
          },
          gases: stocked({ nitrogen: 1 }),
          air,
          transport,
        }),
      );
      assert.deepEqual([...misses], [], `${mean} K under ${air} Pa`);
      return made;
    };
    const turned = spreadToward(-1).toReversed();
    spreadToward(1).forEach((heat, band) => {
      const label = `${mean} K under ${air} Pa, ${band}: ${heat}, ${turned[band]}`;
      assert.ok(Math.abs(heat - turned[band]) < 0.01, label);
    });
  }
});

test("bands too cold for vapor share their heat alike at any heat, those under one light standing alike", () => {
  const lit = Array.from(MIDDLES, (line) => Math.sqrt(1 - line * line));
  const sent = {
    light: (heat: number) => 0.7 * RADIATION * heat ** 4,
    slope: (heat: number) => 2.8 * RADIATION * heat ** 3,
  };
  const share = lit.reduce((sum, light, band) => sum + light * WEIGHTS[band], 0);
  const spreadAt = (mean: number) =>
    spreadBands({
      forced: lit.map((light) => (light * sent.light(mean)) / share),
      mean,
      slope: sent.slope(mean),
      flow: 0,
      sent,
      gases: stocked({ nitrogen: 1 }),
      air: 10,
      transport: 3e-4 * mean ** 0.6,
    }).map((heat) => heat / mean);
  const even = spreadAt(100);
  assert.ok(even[0] < 0.7 && even[BANDS / 2] > 1.02, `${even[0]} to ${even[BANDS / 2]}`);
  for (const mean of [25, 33.5, 34, 34.5, 40, 60]) {
    const heats = spreadAt(mean);
    for (let band = 0; band < BANDS; band++) {
      const label = `${mean} K, band ${band}: ${heats[band]} of the mean`;
      assert.ok(Math.abs(heats[band] - even[band]) < 1e-3, `${label}, ${even[band]} at 100 K`);
      assert.ok(Math.abs(heats[band] - heats[BANDS - 1 - band]) < 1e-3, label);
    }
  }
});

test("a world under little but steam is even to a tenth of a kelvin and its sea does not boil", () => {
  const { climate, bands } = eyed(1e-4, 2e-3, 1600);
  assert.ok(climate.heat > 273 && bands.open > 0.9, `${climate.heat} ${bands.open}`);
  assert.ok(bands.warm - bands.cold < 0.1, `${bands.warm - bands.cold}`);
  assert.ok(climate.air >= 0.999 * waterVapor(climate.heat), `${climate.air}`);
});

test("no sea is warmer than water boils under its air, in any season", () => {
  let near = 0;
  for (const [nitrogen, carbon, light] of [
    [0.03, 0.01, 1200],
    [0.03, 0.01, 1500],
    [0.005, 0.005, 1300],
    [0.1, 0.05, 1500],
    [1, 0.3, 1500],
  ]) {
    const { climate, bands } = eyed(nitrogen, carbon, light);
    const boils = waterBoiling(climate.air);
    assert.ok(bands.high <= boils + 0.02, `${nitrogen} bar: ${bands.high} ${boils}`);
    assert.ok(climate.heat <= boils + 0.02, `${nitrogen} bar: ${climate.heat} ${boils}`);
    near += bands.high > boils - 25 ? 1 : 0;
  }
  assert.ok(near > 1, `${near}`);
});

test("Venus stays even from pole to equator, Titan nearly and Mars does not", () => {
  const venus = zonedClimate(
    {
      glow: SUN_GLOW,
      distance: 0.723 * ASTRONOMICAL_UNIT,
      pull: 8.87,
      hue: SUN_HEAT,
      stock: stocked({ nitrogen: 3.2 * bar, "carbon dioxide": 87.6 * bar }),
      pool: bar,
      frozen: false,
    },
    {
      sky: {
        lean: 177.4 * DEGREE,
        stretch: 0.0068,
        year: 0.615 * YEAR,
        day: 243 * DAY,
        facing: false,
      },
      host: 1361 / 0.723 ** 2,
      lent: 0,
      fall: 0,
      mass: 4.87e24,
      radius: 6.052e6,
      water: 0,
      salt: 0,
      bed: rockBedOf(4.87e24, 6.052e6, false, 0),
    },
    null,
  );
  assert.ok(venus.bands.warm - venus.bands.cold < 3, `${venus.bands.warm - venus.bands.cold}`);
  const titan = zonedClimate(
    {
      glow: SUN_GLOW,
      distance: 9.54 * ASTRONOMICAL_UNIT,
      pull: 1.352,
      hue: SUN_HEAT,
      frozen: true,
      stock: stocked({
        nitrogen: 1.4 * bar,
        methane: 2 * bar,
        "carbon dioxide": 0.3 * bar,
        water: 1e4 * bar,
      }),
      pool: bar,
    },
    {
      sky: {
        lean: 26.7 * DEGREE,
        stretch: 0.0565,
        year: 29.46 * YEAR,
        day: 15.945 * DAY,
        facing: false,
      },
      host: 1361 / 9.54 ** 2,
      lent: 0,
      fall: 0,
      mass: 1.345e23,
      radius: 2.575e6,
      water: 6e22,
      salt: SEA_SALT * 6e22,
      bed: rockBedOf(1.345e23, 2.575e6, false, 0),
    },
    null,
  );
  const apart = titan.bands.warm - titan.bands.cold;
  assert.ok(apart > 0.5 && apart < 4, `${apart}`);
  assert.ok(titan.bands.ice > 0.99);
  const mars = zonedClimate(
    {
      glow: SUN_GLOW,
      distance: 1.524 * ASTRONOMICAL_UNIT,
      pull: 3.71,
      hue: SUN_HEAT,
      stock: stocked({ nitrogen: 2e-4 * bar, "carbon dioxide": 0.006 * bar, water: 2 * bar }),
      pool: bar,
      frozen: false,
    },
    {
      sky: {
        lean: 25.19 * DEGREE,
        stretch: 0.0934,
        year: 1.881 * YEAR,
        day: 1.026 * DAY,
        facing: false,
      },
      host: 1361 / 1.524 ** 2,
      lent: 0,
      fall: 0,
      mass: 6.42e23,
      radius: 3.39e6,
      water: 1e16,
      salt: 0,
      bed: rockBedOf(6.42e23, 3.39e6, false, 0),
    },
    null,
  );
  assert.ok(mars.bands.warm - mars.bands.cold > 25, `${mars.bands.warm - mars.bands.cold}`);
  assert.ok(
    mars.bands.low > 147 && mars.bands.low < 150,
    `the frost of carbon dioxide ${mars.bands.low}`,
  );
});

interface Dry {
  layer: number;
  lean?: number;
  air?: boolean;
  distance?: number;
  mass?: number;
  radius?: number;
  day?: number;
  left?: number | null;
}

const dry = (asked: Dry) => {
  const mass = asked.mass ?? 6.42e23;
  const radius = asked.radius ?? 3.39e6;
  const area = 4 * Math.PI * radius ** 2;
  const pull = (6.674e-11 * mass) / radius ** 2;
  const water = asked.layer * area * 1000;
  const distance = asked.distance ?? 1.524;
  return zonedClimate(
    {
      glow: SUN_GLOW,
      distance: distance * ASTRONOMICAL_UNIT,
      pull,
      hue: SUN_HEAT,
      stock: stocked({
        ...(asked.air === false ? {} : { "carbon dioxide": 0.006 * bar, nitrogen: 2e-4 * bar }),
        water: (water * pull) / area,
      }),
      pool: bar,
      frozen: false,
      ...(asked.left === undefined ? {} : { laid: true, leaving: true }),
      ...(typeof asked.left === "number" ? { left: asked.left } : {}),
    },
    {
      sky: {
        lean: (asked.lean ?? 25.19) * DEGREE,
        stretch: 0.0934,
        year: distance ** 1.5 * YEAR,
        day: (asked.day ?? 1.026) * DAY,
        facing: false,
      },
      host: 1361 / distance ** 2,
      lent: 0,
      fall: 0,
      mass,
      radius,
      water,
      salt: SEA_SALT * water,
      bed: rockBedOf(mass, radius, false, 0),
    },
    null,
  );
};

test("water on thin air gathers where the year takes least of it, as much as there is", () => {
  const mars = dry({ layer: 20 });
  assert.equal(mars.bands.snow.length, 4);
  assert.ok(mars.bands.snow[0] === -1 && mars.bands.snow[3] === 1);
  const edge = degrees(mars.bands.snow[2]);
  assert.ok(edge > 80 && edge < 85, `the caps reach down to ${edge}`);
  assert.deepEqual(mars.winter.land, []);
  const wetter = dry({ layer: 300 });
  assert.ok(wetter.bands.ice > 4 * mars.bands.ice && wetter.bands.ice < 0.2, `${wetter.bands.ice}`);
  const leaning = dry({ layer: 20, lean: 45 });
  assert.equal(leaning.bands.snow.length, 2);
  assert.ok(degrees(leaning.bands.snow[1]) < 10, `${degrees(leaning.bands.snow[1])}`);
});

test("a frozen sea with all its ice in its basins reads the same as one of which no share is told", () => {
  const read = (layer: number, left: number | null) => {
    const { climate, ...zoned } = dry({ layer, left });
    const { heat, air, gases } = climate;
    return { ...zoned, climate: { heat, air, gases } };
  };
  for (const layer of [300, 1500]) {
    const whole = read(layer, 1);
    assert.ok(whole.bands.flooded > 0, `${layer} m floods nothing`);
    assert.deepEqual(whole, read(layer, null), `${layer} m`);
  }
});

test("a frozen sea that has lost part of its ice floods what the rest fills, and its caps hold what is gone", () => {
  const [mass, radius] = [6.42e23, 3.39e6];
  const pull = (6.674e-11 * mass) / radius ** 2;
  const area = 4 * Math.PI * radius ** 2;
  const bed = rockBedOf(mass, radius, false, 0);
  const sheet = (edge: number, apex: number) => {
    const steps = 2000;
    const reach = apex - Math.asin(edge);
    const step = (Math.PI / 2 - Math.asin(edge)) / steps;
    let volume = 0;
    for (let at = 0; at < steps; at++) {
      const place = Math.asin(edge) + (at + 0.5) * step;
      const inward = Math.max(0, reach - Math.abs(place - apex));
      const high = Math.sqrt((2 * 1e5 * radius * inward) / (930 * pull));
      volume += high * 2 * Math.PI * radius ** 2 * Math.cos(place) * step;
    }
    return volume * 930;
  };
  const apexes = [Math.PI / 2, Math.asin(MIDDLES[BANDS - 1])];
  for (const layer of [100, 300]) {
    const water = layer * area * 1000;
    for (const left of [0.9, 0.5, 0.1]) {
      const { bands, caps } = dry({ layer, left });
      const label = `${left} of ${layer} m`;
      near(bands.flooded, coverOf(left * water, mass, radius, bed), 1e-3, `${label} flooded`);
      assert.equal(caps.length, 4, label);
      const missed = apexes.map((apex) => {
        const gone = sheet(caps[2], apex) + sheet(-caps[1], apex);
        return Math.abs(gone / water - (1 - left));
      });
      assert.ok(Math.min(...missed) < 1e-3, `${label} in caps, ${missed} off`);
    }
  }
});

test("an airless body keeps no ice where a billion years would take a metre, nor moves what is cold", () => {
  const moon = dry({
    layer: 1,
    air: false,
    distance: 1,
    mass: 7.35e22,
    radius: 1.737e6,
    day: 29.53,
  });
  assert.equal(moon.bands.ice, 0);
  const far = dry({ layer: 30, air: false, distance: 30, day: 1 });
  assert.equal(far.bands.ice, 0);
  const between = dry({ layer: 100, air: false, distance: 5.2, day: 16.69, lean: 3 });
  assert.ok(between.bands.ice > 0 && between.bands.ice < 0.05, `${between.bands.ice}`);
});

interface HeldRead {
  heat: number;
  sent: number[];
  absorbed: number;
  water: number;
  air: number;
  plain: number;
  reach: number;
}

const heldLight = (absorbed: number) =>
  Array.from(
    { length: BANDS },
    (_, band) =>
      (2 * absorbed * (Math.max(0, CUTS[band + 1]) ** 2 - Math.max(0, CUTS[band]) ** 2)) /
      (CUTS[band + 1] - CUTS[band]),
  );

const HELD_READS: HeldRead[] = [
  {
    heat: 207.67,
    sent: [
      5.508e-4, 8.922e-3, 0.14305, 1.3422, 5.5904, 11.586, 19.081, 29.632, 41.799, 53.389, 67.795,
      81.589, 96.779, 116.59, 141.4, 174.95, 224.22,
    ],
    absorbed: 81.57,
    water: 0.0025,
    air: 708.2,
    plain: 0.1968,
    reach: 0.6422,
  },
  {
    heat: 247.48,
    sent: [
      1.1171e-3, 0.018011, 0.28859, 2.7074, 11.271, 23.291, 38.093, 56.89, 78.466, 100.17, 124.27,
      145.69, 167.89, 195, 226.56, 266.17, 320.77,
    ],
    absorbed: 145.67,
    water: 0.0998,
    air: 784.75,
    plain: 0.202,
    reach: 0.715,
  },
];

test("the air of a sea held to its star gives the night no more than its day gives up and no less than the share its ground gets, and every band toward the star is warmer, near boiling as well", () => {
  for (const read of HELD_READS) {
    const { heat, absorbed, water, air, plain, reach } = read;
    const curve = curveOf(read);
    const forced = heldLight(absorbed);
    const heats = sharedBands({
      forced,
      mean: heat,
      slope: curve.slope(heat),
      flow: 0,
      sent: curve,
      gases: stocked({ nitrogen: 1 - water, water }),
      air,
      plain,
      reach,
    });
    let given = 0;
    let got = 0;
    heats.forEach((each, band) => {
      const over = (forced[band] / absorbed) * curve.light(heat) - curve.light(each);
      given += WEIGHTS[band] * Math.max(0, over);
      got += WEIGHTS[band] * Math.max(0, -over);
    });
    const said = `${heat} K: ${got} of ${given} W/m², ${heats.map((each) => each.toFixed(1))}`;
    assert.ok(got <= given && got >= reach * given, said);
    for (let band = 1; band < BANDS; band++) {
      const apart = heats[band] - heats[band - 1];
      assert.ok(forced[band] > forced[band - 1] ? apart > 0 : Math.abs(apart) < 0.02, said);
    }
  }
});

test("the night of a body held to its star sends what x/(1 + x) of its mean light brings there, as Koll has it, on light that hardly rises with heat", () => {
  for (const [most, turn, gray, x, mean] of [
    [60, 80, 0.05, 19, 174],
    [120, 120, 0.02, 19, 260],
    [60, 80, 0.05, 12, 291],
    [30, 80, 0.05, 12, 246],
    [60, 120, 0.05, 19, 211],
  ]) {
    const reach = 0.55;
    const part = gray * RADIATION;
    const sent = {
      light: (heat: number) => (most * heat ** 4) / (heat ** 4 + turn ** 4) + part * heat ** 4,
      slope: (heat: number) =>
        4 * heat ** 3 * ((most * turn ** 4) / (heat ** 4 + turn ** 4) ** 2 + part),
    };
    const absorbed = sent.light(mean);
    const heats = sharedBands({
      forced: heldLight(absorbed),
      mean,
      slope: sent.slope(mean),
      flow: 0,
      sent,
      gases: stocked({ nitrogen: 1 }),
      air: 1e9,
      plain: x,
      reach,
    });
    const night = sent.light(Math.min(...heats));
    const brought = (reach * absorbed * x) / (1 + x);
    const label = `${most} W/m² past ${turn} K and ${gray} of a gray body, at ${mean} K, x ${x}`;
    assert.ok(Math.abs(night / brought - 1) < 2e-3, `${label}: ${night} of ${brought} W/m²`);
  }
});

test("the dark ground under air that evens day and night gets what that air lets through of what the lit ground gives", () => {
  for (const [mean, passed, x, reach] of [
    [2460, 0.53, 2e5, 0.86],
    [900, 0.2, 1e5, 0.7],
    [300, 0.6, 100, 0.6],
  ]) {
    const sent = {
      light: (heat: number) => passed * RADIATION * heat ** 4,
      slope: (heat: number) => 4 * passed * RADIATION * heat ** 3,
    };
    const absorbed = sent.light(mean);
    const forced = heldLight(absorbed);
    const slope = sent.slope(mean);
    const gases = stocked({ nitrogen: 1 });
    const air = 1e12;
    const heats = sharedBands({ forced, mean, slope, flow: 0, sent, gases, air, plain: x, reach });
    let given = 0;
    let got = 0;
    heats.forEach((heat, band) => {
      const over = forced[band] - sent.light(heat);
      given += WEIGHTS[band] * Math.max(0, over);
      got += WEIGHTS[band] * Math.max(0, -over);
    });
    const missed = Math.abs(got - reach * given) / slope;
    assert.ok(missed < 0.02, `at ${mean} K, x ${x}: ${got} of ${given} W/m², ${missed} K off`);
  }
});

interface Lone {
  distance: number;
  nitrogen: number;
  mass?: number;
  radius?: number;
  layer?: number;
  sea?: boolean;
  facing?: boolean;
}

const lone = (asked: Lone) => {
  const { distance, nitrogen, sea = true, facing = false } = asked;
  const { layer = 1500, mass = 6.42e23, radius = 3.39e6 } = asked;
  const year = distance ** 1.5 * YEAR;
  const area = 4 * Math.PI * radius ** 2;
  const pull = (6.674e-11 * mass) / radius ** 2;
  const water = layer * area * 1000;
  const read = zonedClimate(
    {
      glow: SUN_GLOW,
      distance: distance * ASTRONOMICAL_UNIT,
      pull,
      hue: SUN_HEAT,
      stock: stocked({
        ...(nitrogen > 0 ? { nitrogen } : {}),
        water: (water * pull) / area,
      }),
      pool: bar,
      frozen: false,
      laid: sea,
    },
    {
      sky: {
        lean: facing ? 0 : 25 * DEGREE,
        stretch: 0,
        year,
        day: facing ? year : DAY,
        facing,
      },
      host: 1361 / distance ** 2,
      lent: 0,
      fall: 0,
      mass,
      radius,
      water,
      salt: SEA_SALT * water,
      flow: 0.03,
      steady: true,
      bed: rockBedOf(mass, radius, false, 0),
    },
    sea ? null : FROZEN_OVER,
  );
  const sent = read.profile.albedo.reduce((sum, share) => sum + share, 0) / BANDS;
  return { read, sent, heat: read.climate.heat };
};

test("a sea frozen over sends back the light of its ice at any air, as ice over a whole body does, within a quarter of what snow adds to ice, and stands at the heat of the light it takes in", () => {
  const [ice, snow] = iceAlbedo(SUN_HEAT);
  for (const nitrogen of [0, 100, 900]) {
    const sea = lone({ distance: 1.7, nitrogen, layer: 6000 });
    const whole = lone({ distance: 1.7, nitrogen, layer: 6000, sea: false });
    assert.equal(sea.read.bands.open, 0);
    assert.ok(sea.read.bands.flooded > 0.999 && whole.read.bands.flooded === 0);
    near(sea.sent, whole.sent, (snow - ice) / 4, `the light sent back under ${nitrogen} Pa`);
    const due = whole.heat * (sea.read.taken / whole.read.taken) ** 0.25;
    near(sea.heat, due, 0.01 * due, `the heat under ${nitrogen} Pa`);
  }
});

test("a frozen sea without air that always shows one face to its star has a night only its ground warms", () => {
  const kept = (0.03 / RADIATION) ** 0.25;
  for (const distance of [1.5, 1.6, 1.8, 2]) {
    const { read } = lone({ distance, nitrogen: 0, facing: true });
    assert.equal(read.climate.air, 0);
    near(read.cold, kept, 1, `the night's heat at ${distance}`);
    assert.ok(read.climate.heat > 3 * kept, `${read.climate.heat} K at ${distance}`);
  }
});

test("a body with a sea crosses 10 mbar of air with no jump in the light it sends back or its heat", () => {
  const earths = { mass: EARTH_MASS, radius: EARTH_RADIUS };
  for (const body of [
    { distance: 1.7 },
    { distance: 1.04, ...earths },
    { distance: 1.1, ...earths },
  ]) {
    const under = lone({ ...body, nitrogen: 980 });
    const over = lone({ ...body, nitrogen: 1020 });
    assert.ok(under.read.climate.air < 1000 && over.read.climate.air > 1000);
    near(under.sent, over.sent, 1e-3, `the light sent back at ${body.distance}`);
    near(under.heat, over.heat, 0.1, `the heat at ${body.distance}`);
  }
});

test("the vapor over ice is that of Murphy and Koop", () => {
  assert.ok(Math.abs(iceVaporOf(150) / 6.106e-6 - 1) < 1e-3, `${iceVaporOf(150)}`);
  assert.ok(Math.abs(iceVaporOf(210) / 0.70202 - 1) < 1e-3, `${iceVaporOf(210)}`);
});

test("salt lowers the freezing point down to the eutectic and the water activity with it", () => {
  assert.ok(Math.abs(freezingOf(0.035) - 273.15 + 1.98) < 0.02, `${freezingOf(0.035)}`);
  assert.equal(freezingOf(0), 273.15);
  assert.equal(freezingOf(0.3), 236.95);
  assert.ok(Math.abs(activityOf(0.035) - 0.981) < 0.002, `${activityOf(0.035)}`);
  assert.ok(activityOf(0.25) < 0.7 && activityOf(0.25) > 0.6, `${activityOf(0.25)}`);
});

test("ice and snow send back less of the light of a red star", () => {
  const [ice, snow] = iceAlbedo(5772);
  const [redIce, redSnow] = iceAlbedo(3400);
  assert.ok(Math.abs(ice - 0.532) < 0.01 && Math.abs(snow - 0.796) < 0.015, `${ice} ${snow}`);
  assert.ok(Math.abs(redIce - 0.303) < 0.01 && Math.abs(redSnow - 0.519) < 0.015);
});

const lampSky = { lean: 0.4, stretch: 0, year: YEAR, day: DAY, facing: false };

const SERIES_HOLDS = 0.95;

test("the light a lamp lends falls alike on both halves, as its mean over a year, and all of it", () => {
  const legendre = (x: number) => [
    (3 * x ** 2 - 1) / 2,
    (35 * x ** 4 - 30 * x ** 2 + 3) / 8,
    (231 * x ** 6 - 315 * x ** 4 + 105 * x ** 2 - 5) / 16,
  ];
  const weights = [5 / 8, 9 / 64, 65 / 1024];
  for (const tilt of [0, 5, 23.44, 45, 54.7, 70, 83, 90, 97, 140]) {
    const lean = tilt * DEGREE;
    const lit = lentBands({ ...lampSky, lanterns: [{ share: 1, lean }] });
    const whole = lit.reduce((sum, light, band) => sum + light * WEIGHTS[band], 0);
    assert.ok(Math.abs(whole - 1) < 1e-12, `${whole} at ${tilt}`);
    const turned = legendre(Math.cos(lean));
    lit.forEach((light, band) => {
      assert.ok(Math.abs(light - lit[BANDS - 1 - band]) < 1e-12, `${tilt} ${band}`);
      if (Math.abs(MIDDLES[band]) < SERIES_HOLDS) {
        const series = legendre(MIDDLES[band]).reduce(
          (sum, part, at) => sum - weights[at] * turned[at] * part,
          1,
        );
        assert.ok(Math.abs(light - series) < 0.06, `${light} ${series} at ${tilt}, ${band}`);
      }
    });
  }
  const over = lentBands({ ...lampSky, lanterns: [{ share: 1, lean: 0 }] });
  for (let band = 1; band < BANDS / 2; band++) {
    assert.ok(over[band] > over[band - 1]);
  }
  const mixed = lentBands({
    ...lampSky,
    lanterns: [
      { share: 0.3, lean: 0 },
      { share: 0.7, lean: 1.4 },
    ],
  });
  const aside = lentBands({ ...lampSky, lanterns: [{ share: 1, lean: 1.4 }] });
  mixed.forEach((light, band) => {
    assert.ok(Math.abs(light - 0.3 * over[band] - 0.7 * aside[band]) < 1e-12);
  });
  const face = lentBands({ ...lampSky, lean: 0, facing: true });
  assert.ok(face[0] > 1.2 && face[BANDS - 1] > 1.2 && face[BANDS / 2] < 0.9);
});

test("a world lit by the planet it circles is warmest at its equator, its halves alike", () => {
  const { profile, climate } = earth({
    lean: 20,
    lent: 0.98,
    lanterns: [{ share: 1, lean: 0 }],
  });
  const { heat } = profile;
  const [south, north] = [heat[0], heat[BANDS - 1]];
  assert.ok(Math.abs(south - north) < 1, `${south} ${north}`);
  assert.ok(Math.max(...heat) === Math.max(heat[BANDS / 2 - 1], heat[BANDS / 2]));
  assert.ok(heat[BANDS / 2] > north + 20 && climate.heat > 260, `${heat[BANDS / 2]} ${north}`);
});

const frozenMars = (light: number, layer: number, flow: number) => {
  const distance = Math.sqrt(1361 / light);
  const [mass, radius] = [6.42e23, 3.39e6];
  const area = 4 * Math.PI * radius ** 2;
  const pull = (6.674e-11 * mass) / radius ** 2;
  const water = layer * area * 1000;
  const bed = rockBedOf(mass, radius, false, 0);
  return (
    sun: number,
    gas: { carbon: number; nitrogen: number },
    { laid, left }: { laid: boolean; left?: number },
    before: Frost | null,
  ) =>
    zonedClimate(
      {
        glow: SUN_GLOW,
        distance: Math.sqrt(1361 / sun) * ASTRONOMICAL_UNIT,
        pull,
        hue: SUN_HEAT,
        stock: stocked({
          "carbon dioxide": gas.carbon * bar,
          nitrogen: gas.nitrogen * bar,
          water: (water * pull) / area,
        }),
        pool: bar,
        frozen: false,
        laid,
        leaving: true,
        ...(left === undefined ? {} : { left }),
      },
      {
        sky: {
          lean: 25.19 * DEGREE,
          stretch: 0.0934,
          year: distance ** 1.5 * YEAR,
          day: 1.026 * DAY,
          facing: false,
        },
        host: sun,
        lent: 0,
        fall: 0,
        mass,
        radius,
        water,
        salt: SEA_SALT * water,
        bed,
        flow,
      },
      before,
    );
};

test("ice leaves a Mars under thin air as fast from ground with no sea laid as from a sea frozen through, as it and the caps keep the heat of their own whiteness", () => {
  for (const light of [420, 587]) {
    const marsUnder = frozenMars(light, 640, 0.035);
    const thin = { carbon: 0.005, nitrogen: 0 };
    const [bare, shared] = [{ laid: false }, { laid: true, left: 0.12 }].map(
      (lying) => marsUnder(light, thin, lying, null).moving?.pace ?? 0,
    );
    const said = `${light} W/m²: ${bare} and ${shared} kg/m² a second`;
    assert.ok(bare > 0 && shared > 0, said);
    assert.ok(Math.abs(Math.log(shared / bare)) < Math.log(4), said);
  }
});

test("a frozen sea on a Mars under 520 W/m² opens at most once as its carbon dioxide grows from 5 to 8 bar", () => {
  const light = 520;
  const marsUnder = frozenMars(light, 3000, 0.02);
  const { frost } = marsUnder(150, { carbon: 1e-3, nitrogen: 0.02 }, { laid: true }, null);
  const told: string[] = [];
  let open = false;
  for (let carbon = 5; carbon < 8; carbon *= 1.02) {
    const { bands, climate } = marsUnder(
      light,
      { carbon, nitrogen: 0.02 },
      { laid: true, left: 0.999 },
      frost,
    );
    if (bands.open > 0 !== open) {
      open = bands.open > 0;
      told.push(
        `${carbon.toFixed(2)} bar ${open ? "opens" : "shuts"} at ${climate.heat.toFixed(0)} K`,
      );
    }
  }
  assert.ok(told.length <= 1, told.join(", "));
});

test("an Earth under 0.6 to 0.8 of its light freezes over once as its carbon dioxide falls in small steps, and never warms on the way there", () => {
  for (const [light, most] of [
    [0.6, 0.62],
    [0.7, 0.18],
    [0.75, 0.08],
    [0.8, 0.03],
  ]) {
    const { frost } = earth({ light, carbon: most });
    const told: string[] = [];
    let before = { heat: Number.POSITIVE_INFINITY, open: true };
    for (let carbon = most; carbon > most / 3; carbon /= 1.005) {
      const { climate, bands } = earth({ light, carbon }, frost);
      const now = { heat: climate.heat, open: bands.open > 0 };
      const said = `${now.heat.toFixed(2)} K after ${before.heat.toFixed(2)} at ${light}`;
      assert.ok(
        !now.open || now.heat <= before.heat + 0.1,
        `${said} under ${carbon.toPrecision(4)} bar`,
      );
      if (now.open !== before.open) {
        told.push(`${carbon.toPrecision(4)} bar`);
      }
      before = now;
    }
    assert.ok(told.length === 1 && !before.open, `turns at ${told.join(", ")} under ${light}`);
  }
});

test("a planet with a far companion over a steep orbit keeps both its halves alike", () => {
  const bed = rockBedOf(EARTH_MASS, EARTH_RADIUS, true, 0);
  for (const lean of [10, 60, 83]) {
    const { profile, bands } = earth({
      light: 0.9,
      lean,
      lent: 0.25,
      lanterns: [{ share: 1, lean: lean * DEGREE }],
      bed,
    });
    const alone = earth({ light: 0.9, lean, bed });
    const apart = ({ heat }: { heat: number[] }) => Math.abs(heat[0] - heat[BANDS - 1]);
    assert.ok(apart(profile) <= apart(alone.profile) + 0.5, `${apart(profile)} at ${lean}`);
    const spans = bands.edges.map((edge) => Math.abs(edge)).sort((left, right) => left - right);
    spans.forEach((edge, at) => {
      assert.ok(at % 2 === 1 || Math.abs(edge - spans[at + 1]) < 0.1, `${spans} at ${lean}`);
    });
  }
});
