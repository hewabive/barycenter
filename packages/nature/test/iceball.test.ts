import assert from "node:assert/strict";
import { test } from "node:test";
import { FROZEN_OVER, vaporOpening, type Zoned, zonedClimate } from "../src/bands.ts";
import { audits } from "../src/books.ts";
import type { Hoard } from "../src/carbon.ts";
import { BANDS, MIDDLES, SIZES, WEIGHTS } from "../src/grid.ts";
import { iceballHeats, vaporHeat, vaporSent, vaporSlope } from "../src/iceball.ts";
import { createSystem, GIGAYEAR, warmthOf } from "../src/index.ts";
import { vaporOf } from "../src/phases.ts";
import {
  ASTRONOMICAL_UNIT,
  DAMP_LEAST,
  DAY,
  EARTH_MASS,
  EARTH_RADIUS,
  floodedOf,
  givenOff,
  gravityOf,
  MELTING,
  runawayLight,
  SUN_HEAT,
  SUN_MASS,
  steamTipping,
  stocked,
  YEAR,
} from "../src/physics.ts";
import { rockBedOf } from "../src/pour.ts";
import { probeOf } from "../src/probe.ts";
import { missesOf } from "../src/solve.ts";
import type { Gas, Surface } from "../src/types.ts";
import { GASES } from "../src/types.ts";
import { iceVaporOf } from "../src/vapor.ts";
import { iceAlbedo } from "../src/whiteness.ts";
import { OCEAN } from "./coldworlds.ts";
import { spread } from "./spread.ts";
import { showsWaterUnderVapor, type Watered } from "./watered.ts";
import { laidAs, planetOf } from "./worlds.ts";

const BAR = 1e5;
const DEGREE = Math.PI / 180;
const wholly = (share: number | undefined) => share !== undefined && Math.abs(share - 1) < 1e-12;
const CARBON_DIOXIDE = GASES.indexOf("carbon dioxide");
const SETTLED = 1e-9;

const VAPOR = { light: vaporSent, slope: vaporSlope };
const LIT = new Float64Array(BANDS).fill(1);

const heldLight = (light: number) => Array.from(MIDDLES, (line) => light * Math.max(0, line));
const turningLight = (light: number) =>
  Array.from(MIDDLES, (line) => (light * Math.sqrt(1 - line ** 2)) / Math.PI);

function heldIce(light: number, radius = EARTH_RADIUS, pull = 9.81): Float64Array {
  const taken = heldLight(light);
  const heats = new Float64Array(BANDS);
  iceballHeats({ taken, sent: VAPOR, shining: LIT, radius, pull, turning: 0, facing: true }, heats);
  return heats;
}

function turningIce(light: number, day: number): Float64Array {
  const taken = turningLight(light);
  const heats = new Float64Array(BANDS);
  const turning = (2 * Math.PI) / day;
  iceballHeats(
    { taken, sent: VAPOR, shining: LIT, radius: EARTH_RADIUS, pull: 9.81, turning, facing: false },
    heats,
  );
  return heats;
}

test("vapor evens a world held to its star or stays by its source, as Ding and Pierrehumbert find", () => {
  const warm = heldIce(1112);
  assert.ok(Math.abs(warm[BANDS - 1] - 278.8) < 0.3, `${warm[BANDS - 1]}`);
  assert.ok(warm[BANDS - 1] - warm[0] < 0.1, `${warm[BANDS - 1] - warm[0]}`);
  const cold = heldIce(712);
  const [night, noon] = [cold[0], cold[BANDS - 1]];
  assert.ok(noon > 240 && noon < 252, `${noon}`);
  assert.ok(night > 211 && night < 225, `${night}`);
  const varied = 1 - iceVaporOf(night) / iceVaporOf(noon);
  assert.ok(varied > 0.9 && varied < 0.98, `${varied}`);
});

const MOST_SENT = 283;
const MOST_AT = 600;

const peaked = {
  light: (heat: number) => MOST_SENT * (1 - ((heat - MOST_AT) / MOST_AT) ** 2),
  slope: (heat: number) => (-2 * MOST_SENT * (heat - MOST_AT)) / MOST_AT ** 2,
};

test("a band under steam that takes more than its curve sends at any heat stands where the curve sends the most and the vapor carries the rest", () => {
  const taken = Array.from(MIDDLES, (line) => 800 * Math.max(0, line));
  const took = taken.reduce((sum, light, band) => sum + light * WEIGHTS[band], 0);
  assert.ok(Math.max(...taken) > 2 * MOST_SENT && took < MOST_SENT);
  const heats = new Float64Array(BANDS);
  const turning = (2 * Math.PI) / (30 * DAY);
  iceballHeats(
    { taken, sent: peaked, shining: LIT, radius: 3.18e6, pull: 3.58, turning, facing: true },
    heats,
  );
  for (const heat of heats) {
    assert.ok(Number.isFinite(heat) && heat > 0 && heat <= MOST_AT, `${heat}`);
  }
  const sent = heats.reduce((sum, heat, band) => sum + peaked.light(heat) * WEIGHTS[band], 0);
  assert.ok(Math.abs(sent / took - 1) < 1e-3, `${sent} of ${took}`);
});

const DIP = [200, 273];
const DIP_RISE = 2.12e-5;
const STANDING = 511;

const dipped = {
  light: (heat: number) => {
    const [top, foot] = DIP;
    const over = heat - foot;
    return 49 + DIP_RISE * (over ** 3 / 3 + ((foot - top) * over ** 2) / 2);
  },
  slope: (heat: number) => DIP_RISE * (heat - DIP[0]) * (heat - DIP[1]),
};

test("a body whose thick air sends less from 273 K than from 200 K stands at its own mean, above that dip, and not at the top before it", () => {
  assert.ok(dipped.light(DIP[0]) > dipped.light(DIP[1]));
  const light = 4 * dipped.light(STANDING);
  for (const facing of [true, false]) {
    const taken = facing ? heldLight(light) : turningLight(light);
    const sum = taken.reduce((all, one, band) => all + one * WEIGHTS[band], 0);
    const heats = new Float64Array(BANDS);
    const shares = taken.map((one) => (one * dipped.light(STANDING)) / sum);
    const turning = (2 * Math.PI) / (30 * DAY);
    const body = {
      taken: shares,
      sent: dipped,
      shining: LIT,
      radius: 3e6,
      pull: 3,
      turning,
      facing,
    };
    iceballHeats({ ...body, mean: STANDING }, heats);
    for (const heat of heats) {
      assert.ok(Math.abs(heat - STANDING) < 1, `${facing}: ${heat}`);
    }
  }
});

const RAINED_HELD = [
  { light: 0.35, earths: 0.06, water: 0.0145 },
  { light: 0.35, earths: 0.06, water: 0.021 },
  { light: 0.48, earths: 0.06, water: 0.012 },
  { light: 0.48, earths: 0.06, water: 0.017 },
  { light: 0.48, earths: 0.08, water: 0.0085 },
  { light: 0.48, earths: 0.08, water: 0.0165 },
];

const HELD_STEAM_SEAS = 4;

test("a held world whose sea first lies under deep steam is laid with every step finite and its heat within its bands", () => {
  let steamed = 0;
  for (const world of RAINED_HELD) {
    const physics = probeOf({
      suns: 0.34,
      age: 0.1 * GIGAYEAR,
      ...world,
      tied: true,
      living: () => null,
    });
    const label = `${world.earths} Earths, ${world.water} of it water, at ${world.light}`;
    const past = physics.vent?.past ?? [];
    for (const step of past) {
      assert.ok(Number.isFinite(step.heat) && Number.isFinite(step.air), `${label}: ${step.since}`);
    }
    const water = GASES.indexOf("water");
    const deep = past.some(
      ({ sea, laid, heat, air, gases }) =>
        sea && laid === true && heat > 373 && air > 1e6 && (gases?.[water] ?? 0) > 0.15,
    );
    steamed += deep ? 1 : 0;
    assert.ok(physics.bands !== undefined, label);
    const { cold, warm } = physics.bands;
    assert.ok(Number.isFinite(cold) && Number.isFinite(warm) && cold <= physics.heat, label);
    assert.ok(physics.heat <= warm, label);
  }
  assert.ok(steamed >= HELD_STEAM_SEAS, `${steamed} had a sea under deep steam`);
});

test("vapor evens ice whose poles take in more light than its equator as it evens ice whose equator takes in more", () => {
  for (const poles of [-0.6, 0.6]) {
    for (const day of [DAY, 20 * DAY]) {
      const taken = Array.from(MIDDLES, (line) => 240 * (1 + poles * (line ** 2 - 1 / 3)));
      const lone = taken.map(vaporHeat);
      const heats = new Float64Array(BANDS);
      const turning = (2 * Math.PI) / day;
      iceballHeats(
        {
          taken,
          sent: VAPOR,
          shining: LIT,
          radius: EARTH_RADIUS,
          pull: 9.81,
          turning,
          facing: false,
        },
        heats,
      );
      const label = `poles ${poles}, a day of ${day / DAY}`;
      assert.ok(Math.max(...lone) - Math.min(...lone) > 25, label);
      const span = Math.max(...heats) - Math.min(...heats);
      assert.ok(span < 4, `${label}: ${span} K`);
      assert.equal(heats[0] > heats[BANDS / 2], poles > 0, label);
    }
  }
});

test("ice held to its star finds its heats though its night is too cold to send vapor", () => {
  const moons = [
    { radius: 1.68e6, pull: 1.73 },
    { radius: 2.65e6, pull: 1.9 },
  ];
  for (const light of [30, 75, 150]) {
    for (const night of [0.003, 0.02, 0.1]) {
      for (const day of [48 * DAY, 78 * DAY]) {
        for (const moon of moons) {
          const taken = Array.from(
            MIDDLES,
            (line) => night * (1.3 - 0.3 * line) + light * Math.max(0, line),
          );
          const heats = new Float64Array(BANDS);
          const turning = (2 * Math.PI) / day;
          const { misses } = missesOf(() =>
            iceballHeats(
              { taken, sent: VAPOR, shining: LIT, ...moon, turning, facing: true },
              heats,
            ),
          );
          const label = `${light} W/m², a night of ${night}, ${moon.radius} m, ${day / DAY} days`;
          assert.equal(misses.size, 0, `${label}: ${[...misses.keys()]}`);
          assert.ok(heats[0] < 45, `${label}: ${heats[0]} K`);
          const due = taken.reduce((all, lit, band) => all + lit * WEIGHTS[band], 0);
          const sent = heats.reduce((all, heat, band) => all + vaporSent(heat) * WEIGHTS[band], 0);
          assert.ok(Math.abs(sent / due - 1) < 1e-6, `${label}: ${sent} of ${due}`);
        }
      }
    }
  }
});

test("ice with a whiter belt under its own vapor sends the light it takes in, and no band of it more than the most any takes", () => {
  const lights = [25, 70, 200, 470, 800, 1300];
  const belts = [0, 10, 35].flatMap((from) => [5, 12, 40].map((wide) => [from, from + wide]));
  for (const facing of [false, true]) {
    for (const light of lights) {
      for (const [from, to] of belts) {
        const taken = (facing ? heldLight(light) : turningLight(light)).map((lit, band) => {
          const line = Math.asin(MIDDLES[band]) / DEGREE;
          const away = facing ? 90 - line : Math.abs(line);
          return (lit + light / 1000) * (away > from && away < to ? 0.2 : 0.47);
        });
        const heats = new Float64Array(BANDS);
        const turning = facing ? 0 : (2 * Math.PI) / DAY;
        const body = {
          taken,
          sent: VAPOR,
          shining: LIT,
          radius: EARTH_RADIUS,
          pull: 9.81,
          turning,
          facing,
        };
        const { misses } = missesOf(() => iceballHeats(body, heats));
        const label = `${facing ? "held" : "turning"}, ${light} W/m², white from ${from} to ${to}`;
        assert.equal(misses.size, 0, `${label}: ${[...misses.keys()]}`);
        const sum = (of: (band: number) => number) =>
          taken.reduce((all, _, band) => all + of(band) * SIZES[band], 0) / BANDS;
        const due = sum((band) => taken[band]);
        const given = sum((band) => vaporSent(heats[band]));
        assert.ok(Math.abs(given - due) < 1e-6 * due, `${label}: ${given} of ${due}`);
        const most = Math.max(...Array.from(heats, vaporSent));
        assert.ok(most <= 1.0001 * Math.max(...taken), `${label}: ${most}`);
      }
    }
  }
});

test("vapor evens a body whose steam sends nearly one light at every heat, whether the last digit of that light is met or not", () => {
  for (const facing of [true, false]) {
    for (const mean of [420, 520, 600, 640, 646, 647, 660]) {
      for (const slope of [1e-3, 1e-4, 1e-5, 1e-6]) {
        for (const light of [182.5, 282, 640]) {
          const taken = (facing ? heldLight(4 * light) : turningLight(4 * light)).map(
            (lit) => lit + light / 50,
          );
          const sum = taken.reduce((all, lit, band) => all + lit * SIZES[band], 0) / BANDS;
          const sent = {
            light: (heat: number) =>
              sum * Math.min(1, (2 * heat) / mean) ** 4 + slope * (heat - mean),
            slope: (heat: number) =>
              2 * heat < mean ? (64 * sum * (heat / mean) ** 3) / mean + slope : slope,
          };
          const heats = new Float64Array(BANDS);
          const { misses } = missesOf(() =>
            iceballHeats(
              {
                taken,
                sent,
                shining: LIT,
                radius: EARTH_RADIUS,
                pull: 9.81,
                turning: (2 * Math.PI) / ((facing ? 30 : 1) * DAY),
                facing,
                mean,
              },
              heats,
            ),
          );
          const label = `${facing ? "held" : "turning"}, ${light} W/m², ${mean} K, ${slope} W/m²/K`;
          assert.equal(misses.size, 0, `${label}: ${[...misses.keys()]}`);
          const far = Math.max(...Array.from(heats, (heat) => Math.abs(heat - mean)));
          assert.ok(far < 0.1, `${label}: a band ${far} K off`);
        }
      }
    }
  }
});

test("the heat vapor carries over ice is neither made nor lost", () => {
  const weighed = (heats: ArrayLike<number>) =>
    Array.from(heats).reduce((sum, heat, band) => sum + heat * WEIGHTS[band], 0);
  for (const light of Array.from({ length: 507 }, (_, at) => 100 + 2 * at)) {
    for (const [way, taken, heats] of [
      ["held", heldLight(light), heldIce(light)],
      ["turning in a day", turningLight(light), turningIce(light, DAY)],
      ["turning in ten", turningLight(light), turningIce(light, 10 * DAY)],
    ] as const) {
      const [sent, given] = [weighed(heats.map(vaporSent)), weighed(taken)];
      assert.ok(Math.abs(given / (light / 4) - 1) < 0.035, `${way} under ${light}: ${given}`);
      assert.ok(Math.abs(sent / given - 1) < 0.001, `${way} under ${light}: ${sent} of ${given}`);
    }
  }
  for (const sent of [5, 60, 150, 240, 269]) {
    assert.ok(Math.abs(vaporSent(vaporHeat(sent)) - sent) < 1e-6 * sent);
  }
});

interface Iced {
  hue?: number;
  nitrogen?: number;
  carbon?: number;
  mass?: number;
  radius?: number;
  oceans?: number;
  facing?: boolean;
  day?: number;
  laid?: boolean;
}

function icedOver(light: number, asked: Iced) {
  const { hue = SUN_HEAT, nitrogen = 1, carbon = 3e-4, mass = EARTH_MASS } = asked;
  const { radius = EARTH_RADIUS, oceans = 10, facing = false, day = DAY, laid = true } = asked;
  const pull = gravityOf(mass, radius);
  const water = oceans * OCEAN;
  return zonedClimate(
    {
      glow: 4 * Math.PI * light,
      distance: 1,
      pull,
      hue,
      stock: stocked({
        nitrogen: nitrogen * BAR,
        "carbon dioxide": carbon * BAR,
        water: (water * pull) / (4 * Math.PI * radius ** 2),
      }),
      pool: BAR / 100,
      frozen: false,
      boil: Number.POSITIVE_INFINITY,
      well: pull * radius,
      wet: null,
      laid,
    },
    {
      sky: { lean: 0, stretch: 0, year: facing ? day : YEAR, day, facing },
      host: light,
      lent: 0,
      fall: 0,
      mass,
      radius,
      steady: true,
      water,
      salt: 0,
      bed: rockBedOf(mass, radius, false, 0),
      flow: 0.05,
    },
    FROZEN_OVER,
  );
}

function opensAt(asked: Iced): number {
  let low = 300;
  let high = 4000;
  for (let halving = 0; halving < 9; halving++) {
    const middle = (low + high) / 2;
    if (icedOver(middle, asked).frozen) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return high;
}

test("a frozen world opens at the light Yang and others find, less of it around a redder star", () => {
  const sun = opensAt({});
  assert.ok(sun > 1500 && sun < 1900, `around a Sun ${sun}`);
  const hot = opensAt({ hue: 7200 });
  assert.ok(hot > 1700 && hot < 2200, `around a star of type F ${hot}`);
  const orange = opensAt({ hue: 4500 });
  assert.ok(orange > 1150 && orange < 1500, `around a star of type K ${orange}`);
  const europa = opensAt({ mass: 4.8e22, radius: 1.561e6, oceans: 0.03, carbon: 4e-5 });
  assert.ok(europa > 1400 && europa < 1600, `Europa's pull ${europa}`);
  const thick = opensAt({ carbon: 0.1 });
  assert.ok(thick > 1200 && thick < 1400, `under a tenth of carbon dioxide ${thick}`);
  const held = opensAt({ hue: 3400, facing: true, day: 20 * DAY });
  assert.ok(held < 0.6 * orange, `held to its star ${held}`);
});

test("ice under its own vapor opens no sooner than its light holds bare ice at 273 K, its snow where vapor settles holding it a little longer", () => {
  const [ice] = iceAlbedo(SUN_HEAT);
  const opens = opensAt({ nitrogen: 0, carbon: 0, laid: false });
  const bare = (4 * 269.5) / (1 - ice);
  assert.ok(opens > bare && opens / bare - 1 < 0.04, `${opens}`);
  assert.ok(Math.abs(opens / vaporOpening(0, 0, SUN_HEAT) - 1) < 0.04, `${opens}`);
  assert.equal(vaporOpening(0, 5000, SUN_HEAT), 5000);
  const shut = icedOver(opens - 100, { nitrogen: 0, carbon: 0, laid: false });
  assert.ok(wholly(shut.bands.ice), `${shut.bands.ice}`);
  assert.ok(shut.climate.air < 611, `${shut.climate.air}`);
  assert.ok(shut.bands.warm < 273.15 && shut.bands.warm > 255, `${shut.bands.warm}`);
});

test("clear ice sends back one light whether it lies over the whole body or over a frozen sea, round a Sun and red stars, and that of Europa, Mimas, Dione and Rhea round the Sun: ice.md", () => {
  for (const suns of [1, 0.6, 0.3]) {
    const [sea, ball] = [0.09, 0.11].map((kept) =>
      probeOf({
        ...{ suns, age: 4.57 * GIGAYEAR, light: 0.001, earths: 0.01, kept, blend: {} },
        ...{ beyond: true, nitrogen: 0, vent: 0, keeps: 0 },
      }),
    );
    assert.equal(sea.air + ball.air, 0);
    assert.ok(Math.abs(sea.heat / ball.heat - 1) < 0.01, `${suns}: ${sea.heat}, ${ball.heat}`);
  }
  const [ice] = iceAlbedo(SUN_HEAT);
  for (const [name, back, low, high] of [
    ["Europa", 0.62, 0.14, 0.14],
    ["Mimas", 0.49, 0.14, 0.05],
    ["Dione", 0.44, 0.13, 0.13],
    ["Rhea", 0.58, 0.12, 0.12],
  ] as const) {
    assert.ok(ice > back - low && ice < back + high, `${name} ${back}, ours ${ice}`);
  }
});

test("cold ground holds what a sheet can of a little water, and more lies over the whole body", () => {
  const bare = { nitrogen: 0, carbon: 0, hue: 3400, facing: true, day: 20 * DAY, laid: false };
  const little = icedOver(800, { ...bare, oceans: 0.2 });
  assert.ok(little.bands.ice > 0.03 && little.bands.ice < 0.6, `${little.bands.ice}`);
  assert.ok(little.bands.warm > 320, `${little.bands.warm}`);
  const much = icedOver(800, { ...bare, oceans: 5 });
  assert.ok(wholly(much.bands.ice), `${much.bands.ice}`);
  assert.ok(much.bands.warm < 245, `${much.bands.warm}`);
  assert.ok(little.frozen && much.frozen);
});

const OPEN_FROST = {
  sea: new Array<number>(BANDS).fill(0),
  cover: new Array<number>(BANDS).fill(0),
  snow: new Array<number>(BANDS).fill(0),
  veil: 1,
  rime: null,
};

function marsAt(light: number, carbon: number, frozenOver: boolean) {
  const mass = 0.107 * EARTH_MASS;
  const radius = 3.39e6;
  const pull = gravityOf(mass, radius);
  const water = 0.3 * OCEAN;
  const host = light * 1361;
  return zonedClimate(
    {
      glow: 4 * Math.PI * host,
      distance: 1,
      pull,
      hue: SUN_HEAT,
      stock: stocked({
        nitrogen: 0.002 * BAR,
        "carbon dioxide": carbon * BAR,
        water: (water * pull) / (4 * Math.PI * radius ** 2),
      }),
      pool: BAR / 100,
      frozen: false,
      boil: Number.POSITIVE_INFINITY,
      well: pull * radius,
      wet: null,
      laid: false,
    },
    {
      sky: { lean: 0.44, stretch: 0, year: 1.88 * YEAR, day: DAY, facing: false },
      host,
      lent: 0,
      fall: 0,
      mass,
      radius,
      steady: true,
      water,
      salt: 0,
      bed: rockBedOf(mass, radius, false, 0),
      flow: 0.03,
    },
    frozenOver ? FROZEN_OVER : OPEN_FROST,
  );
}

const turnsOf = (branches: boolean[]) =>
  branches.filter((branch, at) => at > 0 && branch !== branches[at - 1]).length;

test("a body keeps the branch its past held and leaves it only where that branch ends", () => {
  const carbons = [0, 0.5, 1, 1.5, 2, 3, 5, 10, 30];
  const frozen = carbons.map((carbon) => marsAt(0.431, carbon, true));
  const open = carbons.map((carbon) => marsAt(0.431, carbon, false));
  for (const [at, carbon] of carbons.entries()) {
    const { bands, climate } = frozen[at];
    assert.ok(wholly(bands.ice), `frozen over under ${carbon} bar`);
    const capped = bands.stores.some(
      (store) => store.gas === "carbon dioxide" && store.phase === "ice",
    );
    const capAir = 1.02 * vaporOf("carbon dioxide", bands.cold);
    const overCap = (climate.gases[CARBON_DIOXIDE] ?? 0) * climate.air;
    assert.ok(
      !capped || overCap <= capAir,
      `${carbon} bar: ${overCap} Pa over a cap, 2 percent chosen for play over ${capAir}`,
    );
    assert.ok(
      at === 0 || climate.air >= (1 - SETTLED) * frozen[at - 1].climate.air,
      `${carbon} bar: ${climate.air} Pa`,
    );
    assert.ok(open[at].bands.ice < 1, `open under ${carbon} bar: ${open[at].bands.ice}`);
    assert.ok(at === 0 || open[at].climate.heat > open[at - 1].climate.heat, `${carbon} bar`);
  }
  assert.equal(turnsOf(open.map((read) => read.melts)), 1);
  const lights = [0.3, 0.5, 0.7, 0.9, 1.1, 1.3];
  const held = lights.map((light) => marsAt(light, 1, true));
  const warm = lights.map((light) => marsAt(light, 1, false));
  const iced = held.map((read) => wholly(read.bands.ice));
  assert.equal(turnsOf(iced), 1);
  const turn = iced.indexOf(false);
  assert.ok(turn > 1, `${turn}`);
  assert.ok(held[turn].melts && held[turn - 1].bands.warm < 273.15, `${held[turn - 1].bands.warm}`);
  assert.ok(warm.every((read) => read.bands.ice < 1));
  assert.ok(held[1].climate.heat < warm[1].climate.heat - 30, `${held[1].climate.heat}`);
});

const AIRLESS_WATERS = Array.from({ length: 40 }, (_, at) => 2e-4 * (1 + at / 40));

test("a small world without air whose caps melt at their base by a hair lays no sea for it, whatever the last digit of its water", () => {
  let short = 0;
  const laid = AIRLESS_WATERS.flatMap((water) => {
    const { mass, vent } = probeOf({
      suns: 1,
      earths: 0.12,
      light: 0.26,
      water,
      carbon: 0,
      nitrogen: 0,
      age: 1.5 * GIGAYEAR,
      detail: 1,
    });
    const past = vent?.past ?? [];
    const late = past.filter(({ since }) => since > 0.1 * GIGAYEAR);
    const early = past.filter(({ since }) => since <= 0.1 * GIGAYEAR);
    assert.ok(
      early.some((step) => step.laid === true),
      `${water}: no sea left for its caps`,
    );
    const least = DAMP_LEAST * mass;
    short += late.filter((step) => (least / step.water) * step.water < least).length;
    return late
      .filter((step) => step.laid === true)
      .map((step) => `${water} at ${step.since / GIGAYEAR}: ${step.left} of its ice`);
  });
  assert.ok(short >= 10, `${short} steps fall short of the least sea by their last digit`);
  assert.deepEqual(laid, []);
});

const sealedAt = (detail: number, suns: number, light: number): number => {
  const lying = new Map<number, number>();
  const audit = ({ time, surface }: Hoard) => {
    lying.set(time, surface);
  };
  audits.push(audit);
  try {
    const { vent } = probeOf({
      suns,
      light,
      earths: 0.113,
      water: 0.107,
      tied: true,
      age: GIGAYEAR,
      detail,
    });
    const past = vent?.past ?? [];
    const closing = past.find(({ open }, at) => open === 0 && (past[at - 1]?.open ?? 0) > 0);
    return lying.get(closing?.since ?? 0) ?? 0;
  } finally {
    audits.splice(audits.indexOf(audit), 1);
  }
};

const SEALED_LIGHTS = [0.99, 0.999, 1, 1.001, 1.01];

const sealedApart = (coarser: number[], finest: number[]) =>
  coarser.map((carbon, at) => carbon / finest[at] - 1);

const middleWithin = (apart: number[], within: number, told: string) => {
  const middle = apart.toSorted((one, other) => one - other)[apart.length >> 1];
  const said = apart.map((each) => (100 * each).toFixed(1)).join(" ");
  assert.ok(Math.abs(middle) < within, `${told}: ${said} percent`);
};

test("the ice of given hot deep seas under five lights within 1 percent seals the carbon they held as they closed, in the middle of the five within a tenth of that at detail 8 and round a star of 0.12 Suns within a fifth, while light and rock empty them", async (t) => {
  const litAt = (detail: number, suns: number, light: number) =>
    SEALED_LIGHTS.map((share) => sealedAt(detail, suns, light * share));
  for (const [suns, light, within] of [
    [0.246, 0.367, 0.1],
    [0.3, 0.4, 0.1],
    [0.12, 0.4, 0.2],
  ] as const) {
    await t.test(`round ${suns} Suns at detail 1, 2 and 4`, () => {
      const finest = litAt(8, suns, light);
      assert.ok(finest.every((carbon) => carbon > 4e19));
      for (const detail of [1, 2, 4]) {
        middleWithin(sealedApart(litAt(detail, suns, light), finest), within, `detail ${detail}`);
      }
    });
  }
});

const NEAR_ORBITS = Array.from({ length: 17 }, (_, at) => (279 + at) / 2000);

const freezeIn = (past: Surface[]) =>
  past.findIndex(({ open }, each) => open === 0 && (past[each - 1]?.open ?? 0) > 0);

const closedAt = (orbit: number, age: number) => {
  const { vent } = probeOf({ suns: 0.246, orbit, earths: 0.113, water: 0.107, tied: true, age });
  const past = vent?.past ?? [];
  const at = freezeIn(past);
  assert.ok(at > 0, `at ${orbit} astronomical units it is open still, read at ${age}`);
  return past[at].since;
};

test("given seas on near orbits freeze over at one moment, read soon after it and at a hundred million years", () => {
  for (const orbit of NEAR_ORBITS) {
    const closed = closedAt(orbit, 0.1 * GIGAYEAR);
    for (const read of [1.0001, 1.01]) {
      assert.equal(closedAt(orbit, read * closed), closed, `${orbit}, read at ${read} of it`);
    }
  }
});

const WATERED_SEEDS = Array.from({ length: 45 }, (_, at) => at + 1);

const STILL_ICE =
  "ice too cold to move that would cover less than half of the ground lies nowhere, 480 m to 1.9 km of it over four given bodies: issue #744, ice.md";

test("a given small body of rock shows its ice wherever it circles a Sun and however little it is: ice.md", async (t) => {
  for (const [units, damp, isLost] of [
    [10, 0.0005, false],
    [10, 0.002, false],
    [15, 0.002, true],
    [40, 0.0005, true],
    [40, 0.001, true],
    [40, 0.002, true],
    [40, 0.0035, false],
  ] as const) {
    const label = `0.0012 Earths with ${damp} of water at ${units} AU`;
    await t.test(label, { todo: isLost ? STILL_ICE : false }, () => {
      const planet = {
        ...{ orbit: units * ASTRONOMICAL_UNIT, mass: 0.0012 * EARTH_MASS, stretch: 0, moons: [] },
        told: { gas: 0, damp },
      };
      const layout = { star: { mass: SUN_MASS }, zones: [{ planets: [planet] }] };
      const { physics } = planetOf(laidAs({ label, age: 3 * GIGAYEAR, layout }));
      showsWaterUnderVapor(`${label}, ${physics.heat} K`, physics);
    });
  }
});

test("the water of a body is in its rock, or ice, sea or vapor", async (t) => {
  const shown = await spread<Watered>(
    new URL("./watered.ts", import.meta.url),
    "holdWater",
    WATERED_SEEDS,
    3,
  );
  const under = shown.reduce((sum, part) => sum + part.under, 0);
  const still = shown.flatMap((part) => part.still);
  for (const said of still) {
    await t.test(`seed ${said}`, { todo: STILL_ICE }, () => {
      assert.fail(`${said}: it lies nowhere`);
    });
  }
  assert.ok(under > 100, `${under} bodies hold their water under its vapor`);
  assert.ok(still.length < 0.1 * under, `${still.length} of ${under} hold ice too cold to move`);
});

test("a body of much ice is flooded where its water opens in any part of the year, and dry where in none", () => {
  const [, { physics }] = createSystem(1).bodies;
  const { bands } = physics;
  assert.ok(bands !== undefined);
  const icy = (ice: number, open: number, wet: number) =>
    floodedOf({ ...physics, ice, bands: { ...bands, open, wet, flooded: 0.9 } });
  assert.equal(icy(0.2, 0, 0.4), 0.9);
  assert.equal(icy(0.2, 0.3, 0.4), 0.9);
  assert.equal(icy(0.2, 0, 0), 0);
  assert.equal(icy(0.05, 0, 0), 0.9);
});

const THAW_LIGHTS = Array.from({ length: 9 }, (_, at) => (184 + at) / 200);
const THAWS_LEFT = 2;
const THAWN_DRY =
  "none of the nine opens: each lies frozen whole for two to five steps past a billion years, then its ice leaves for the caps, and it ends at 252 to 255 K with ice over 0.10 to 0.17 of its face and no sea: issue #648, water-caps.md";

const thawsIn = (past: Surface[]) => {
  const thaws: { frozen: Surface; opened: Surface }[] = [];
  let frozen: Surface | null = null;
  for (const step of past) {
    if (step.ice === 1) {
      frozen = step;
    } else if (frozen !== null && (step.sea || step.heat > MELTING)) {
      thaws.push({ frozen, opened: step });
      frozen = null;
    }
  }
  return thaws.filter(({ frozen }) => frozen.since > GIGAYEAR);
};

test("small frozen worlds that thaw as their Sun brightens, short of the light of the runaway, open into a sea, not into steam", async (t) => {
  const worlds = THAW_LIGHTS.map((light) => {
    const { mass, radius, vent } = probeOf({
      suns: 1,
      age: 3.5 * GIGAYEAR,
      light,
      earths: 0.3,
      water: (0.1 * OCEAN) / (0.3 * EARTH_MASS),
      carbon: 0.3,
    });
    return {
      light,
      thaws: thawsIn(vent?.past ?? []),
      tipping: steamTipping(mass, radius, SUN_HEAT),
    };
  });
  await t.test(`all but ${THAWS_LEFT} of ${THAW_LIGHTS.length} open`, { todo: THAWN_DRY }, () => {
    const shut = worlds.filter(({ thaws }) => thaws.length === 0).map(({ light }) => light);
    assert.ok(shut.length <= THAWS_LEFT, `${shut} stay frozen`);
  });
  for (const { light, thaws, tipping } of worlds) {
    await t.test(`light ${light} at 3.5 billion years`, () => {
      for (const { frozen, opened } of thaws) {
        const told = `${opened.since / GIGAYEAR}: ${opened.heat} K, ${opened.air} Pa`;
        assert.ok(frozen.heat < MELTING && !frozen.sea, `${frozen.heat}`);
        assert.ok(opened.light !== undefined, told);
        assert.ok(
          opened.light < runawayLight({ ...tipping, air: frozen.air }),
          `${opened.light} W/m²`,
        );
        assert.ok(opened.sea && opened.heat < 330, told);
      }
    });
  }
});

const WARMED_BY_STAR = [
  { orbit: 0.26, earths: 0.78, water: 0.143 },
  { orbit: 0.28, earths: 0.78, water: 0.143 },
  { orbit: 0.3, earths: 0.78, water: 0.143 },
  { orbit: 0.26, earths: 0.6, water: 0.143 },
  { orbit: 0.26, earths: 1, water: 0.143 },
  { orbit: 0.26, earths: 0.78, water: 0.08 },
  { orbit: 0.26, earths: 0.78, water: 0.25 },
  { orbit: 0.26, earths: 0.78, water: 0.143, tied: true },
];
const WARMED_TURN = 11.8 * 3600;

test("a frozen world held to its star throughout or never warms as its star brightens and stays frozen whole short of the melt of its own ice", async (t) => {
  for (const world of WARMED_BY_STAR) {
    const { orbit, earths, water, tied = false } = world;
    const hold = tied ? "held" : "never held";
    await t.test(`${earths} Earths, ${water} of it water, at ${orbit} AU, ${hold}`, () => {
      const reads = [0.6, 0.75, 0.85, 0.94].map((age) =>
        probeOf({
          suns: 0.463,
          ...world,
          beyond: true,
          ...(tied ? {} : { turn: WARMED_TURN }),
          age: age * GIGAYEAR,
        }),
      );
      for (const physics of reads) {
        assert.equal(physics.bands?.facing, tied);
        const flow = warmthOf(physics, null)?.flow ?? 0;
        assert.ok(flow < 0.1 * givenOff(physics.heat), `${flow} W/m² of its own`);
      }
      for (let at = 1; at < reads.length; at++) {
        assert.ok(reads[at].light > reads[at - 1].light, `${reads[at].light} W/m²`);
        assert.ok(
          reads[at].heat > reads[at - 1].heat && reads[at].heat < 255,
          `${reads[at].heat} K`,
        );
        assert.ok(wholly(reads[at].bands?.ice));
      }
    });
  }
});

const RED = 2600;

function bornIcyUnder(gases: Partial<Record<Gas, number>>, light: number, from: Zoned | null) {
  const mass = 0.35 * EARTH_MASS;
  const radius = 5.44e6;
  const pull = gravityOf(mass, radius);
  const water = 0.3 * mass;
  return zonedClimate(
    {
      glow: 4 * Math.PI * light,
      distance: 1,
      pull,
      hue: RED,
      stock: stocked({ ...gases, water: (water * pull) / (4 * Math.PI * radius ** 2) }),
      pool: BAR / 100,
      frozen: true,
      boil: Number.POSITIVE_INFINITY,
      well: pull * radius,
      wet: from?.wet ?? null,
      ...(from?.cold === undefined ? {} : { cold: from.cold }),
    },
    {
      sky: { lean: 0.3, stretch: 0.01, year: 0.74 * YEAR, day: DAY, facing: false },
      host: light,
      lent: 0,
      fall: 0,
      mass,
      radius,
      steady: true,
      water,
      salt: 0,
      bed: rockBedOf(mass, radius, false, 0),
      flow: 0.05,
    },
    from?.frost ?? null,
  );
}

test("a body born icy under thick hydrogen freezes over to one state from a brighter light and from a dimmer, and sends back the light of its ice", () => {
  const gases = { hydrogen: 27 * BAR, nitrogen: 1.4 * BAR, "carbon dioxide": 0.54 * BAR };
  const come = (start: number): Zoned => {
    let last = bornIcyUnder(gases, 3.2 * start, null);
    for (let step = 1; step <= 12; step++) {
      last = bornIcyUnder(gases, 3.2 * start ** (1 - Math.min(step, 10) / 10), last);
    }
    return last;
  };
  assert.ok(bornIcyUnder(gases, 40, null).bands.open > 0.9);
  const [cooled, warmed] = [come(8), come(1 / 8)];
  for (const { climate, bands, frozen } of [cooled, warmed]) {
    assert.ok(frozen && wholly(bands.ice), `${climate.heat} K, ice ${bands.ice}`);
    assert.equal(climate.bright, iceAlbedo(RED)[0]);
  }
  assert.ok(Math.abs(cooled.climate.heat - warmed.climate.heat) < 0.5);
});
