import assert from "node:assert/strict";
import { test } from "node:test";
import { FROZEN_OVER, iceAlbedo, vaporOpening, type Zoned, zonedClimate } from "../src/bands.ts";
import { audits } from "../src/books.ts";
import type { Hoard } from "../src/carbon.ts";
import { trim } from "../src/digits.ts";
import { BANDS, MIDDLES, SIZES, WEIGHTS } from "../src/grid.ts";
import { iceballHeats, vaporHeat, vaporSent, vaporSlope } from "../src/iceball.ts";
import { createSystem, GIGAYEAR, starborn } from "../src/index.ts";
import { vaporOf } from "../src/phases.ts";
import {
  classOf,
  DAY,
  EARTH_MASS,
  EARTH_RADIUS,
  floodedOf,
  gravityOf,
  ICE_DENSE,
  MELTING,
  runawayLight,
  SUN_HEAT,
  steamTipping,
  stocked,
  YEAR,
} from "../src/physics.ts";
import { rockBedOf } from "../src/pour.ts";
import { probeOf } from "../src/probe.ts";
import { type Misses, missesOf } from "../src/solve.ts";
import type { Gas, Physics, Surface } from "../src/types.ts";
import { GASES } from "../src/types.ts";
import { iceVaporOf } from "../src/vapor.ts";
import { examplesOf } from "./examples.ts";
import { sketched } from "./systems.ts";

const BAR = 1e5;
const DEGREE = Math.PI / 180;
const OCEAN = 1.4e21;
const wholly = (share: number | undefined) => share !== undefined && Math.abs(share - 1) < 1e-12;
const STEAM = GASES.indexOf("water");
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

const MARS_EARTHS = 0.107;
const COLD_OCEANS = 0.32;
const PASCAL_OCEANS = 0.28;
const coldWorlds = new Map<string, Physics>();
const coldMisses = new Map<string, Misses>();

const coldWorldAt = (detail: number, light = 0.431, share = 1, oceans = COLD_OCEANS): Physics => {
  const said = `${detail} ${light} ${share} ${oceans}`;
  const kept = coldWorlds.get(said);
  if (kept !== undefined) {
    return kept;
  }
  const { made, misses } = missesOf(() =>
    probeOf({
      light,
      earths: MARS_EARTHS,
      suns: 1,
      age: 4.567 * GIGAYEAR,
      vigor: 0.7,
      detail,
      water: (share * oceans * OCEAN) / (MARS_EARTHS * EARTH_MASS),
    }),
  );
  coldWorlds.set(said, made);
  coldMisses.set(said, misses);
  return made;
};

const cagedOf = (stores: { phase: string; column: number }[] | undefined) =>
  stores?.find(({ phase }) => phase === "clathrate")?.column ?? 0;

interface Kept {
  left: number;
  caged: number;
}

const keptWorlds = new Map<string, Kept[]>();

const keptOver = (light: number, detail: number): Kept[] => {
  const said = `light ${light} at detail ${detail}`;
  const read = keptWorlds.get(said);
  if (read !== undefined) {
    return read;
  }
  const { vent } = probeOf({
    light,
    earths: MARS_EARTHS,
    suns: 1,
    age: 1.2 * GIGAYEAR,
    vigor: 0.7,
    detail,
    water: (0.3 * OCEAN) / (MARS_EARTHS * EARTH_MASS),
  });
  const past = vent?.past ?? [];
  assert.ok(past.at(-1)?.through === true, `${said}: not frozen through`);
  const kept = past.map(({ left = 1, stores }) => ({ left, caged: cagedOf(stores) }));
  keptWorlds.set(said, kept);
  return kept;
};

const keptAt = (light: number, detail: number): number => keptOver(light, detail).at(-1)?.left ?? 1;

const LIT_TOO_LONG =
  "0.425 against 0.509: hard light sinks under the start of the flow inside the step from 0.56 to 0.75 billion years, which takes the gas given after that moment too, so the sea is laid at 0.87 billion years for 0.70; at light 0.26 it is laid as late, at 0.84 for 0.77, and holds 0.311 against 0.438 at one billion years, but the two shares cross just before the age asked here: issue #548, air-escape.md";
const KEPT_APART = new Map([["light 0.23 at detail 1", LIT_TOO_LONG]]);

test("a sea frozen through keeps a share of its ice that does not hang on the step", async (t) => {
  for (const light of [0.2, 0.23, 0.26]) {
    for (const detail of [1, 2]) {
      const label = `light ${light} at detail ${detail}`;
      await t.test(label, { todo: KEPT_APART.get(label) ?? false }, () => {
        const [kept, fine] = [keptAt(light, detail), keptAt(light, 4)];
        assert.ok(Math.abs(kept - fine) < 0.1 * fine, `${kept} against ${fine}`);
      });
    }
  }
});

test("a sea frozen through keeps the less of its ice the warmer it lies", () => {
  const kept = [0.2, 0.23, 0.26].map((light) => keptAt(light, 4));
  assert.ok(kept[0] < 1 && kept[1] < kept[0] && kept[2] < kept[1] && kept[2] > 0, `${kept}`);
});

test("a cold world of Mars's mass whose frozen sea's ice moves reads that leaving on its caps, so its water never lies as ice over the whole body", async (t) => {
  for (const detail of [1, 2]) {
    await t.test(`detail ${detail}`, () => {
      const past = coldWorldAt(detail).vent?.past ?? [];
      const laid = past.findIndex((step) => step.laid === true);
      assert.ok(laid >= 0, "no sea laid");
      assert.ok(
        past.some((step) => step.laid === true && step.open === 0 && step.ice > 0.999),
        "no sea frozen over",
      );
      for (const step of past.slice(laid)) {
        const when = `${step.since / GIGAYEAR}`;
        assert.ok(step.laid === true || step.ice < 0.999, `${when}: ice ${step.ice}`);
      }
    });
  }
});

const LEAVING_WATERS = [0.99, 1, 1.01];

const leavingAt = (
  detail: number,
  share = 1,
  oceans = COLD_OCEANS,
): { past: Surface[]; at: number } => {
  const past = coldWorldAt(detail, 0.431, share, oceans).vent?.past ?? [];
  const at = past.findIndex(({ through }) => through === true);
  assert.ok(at > 0, `detail ${detail}: not frozen through`);
  return { past, at };
};

const alike = (heats: number[]) => {
  assert.ok(Math.max(...heats) - Math.min(...heats) < 0.01 * heats[2], `${heats} K`);
};

test("a frozen sea whose plates stop as it freezes through, so the heat under it falls to a fifth, leaves whole for its caps at once, and its ground has one heat at 1.8 billion years, whatever the step, under 1 percent more or less water too", {
  todo: "at detail 4 one of the three waters keeps 0.070 of its ice in the step after it freezes through, where all should leave: issue #648, water-caps.md",
}, () => {
  for (const share of LEAVING_WATERS) {
    const heats = [1, 2, 4].map((detail) => {
      const { past, at } = leavingAt(detail, share);
      const [frozen, gone] = [past[at], past[at + 1]];
      const said = `${share} of the water, detail ${detail}`;
      assert.ok((gone.flow ?? 0) < 0.2 * (frozen.flow ?? 0), `${said}: ${gone.flow} W/m²`);
      assert.ok(gone.laid !== true && gone.left === undefined, `${said}: ${gone.left} left`);
      const then = past.findLastIndex(({ since }) => since <= 1.8 * GIGAYEAR);
      assert.ok(then > at, `${said}: leaves at ${gone.since / GIGAYEAR}`);
      return past[then].heat;
    });
    alike(heats);
  }
});

const leavesAlike = (oceans: number) => {
  for (const share of LEAVING_WATERS) {
    alike(
      [1, 2, 4].map((detail) => {
        const { past, at } = leavingAt(detail, share, oceans);
        return past[at + 1].heat;
      }),
    );
  }
};

test(
  "a frozen sea whose plates stop as it freezes through leaves its ground at one heat right after, whatever the step, under 1 percent more or less water too",
  {
    todo: "one of the three waters stands at 227.5 K at detail 4 for 218.7 at 1 and 2, as it keeps 0.070 of its ice there: issue #648, water-caps.md",
  },
  () => leavesAlike(COLD_OCEANS),
);

test("so does one that freezes through under about a pascal of gas, on either side of the line under which its air counts as none", () =>
  leavesAlike(PASCAL_OCEANS));

test("caps that melt into a sea cold enough to freeze through leave it frozen through, with no plates under it, whatever step they melt in", () => {
  for (const share of [0.99, 0.992, 0.994]) {
    const past = coldWorldAt(2, share * 0.431).vent?.past ?? [];
    const at = past.findIndex(
      ({ since, laid }, step) =>
        since > 2 * GIGAYEAR && laid === true && past[step - 1].laid !== true,
    );
    assert.ok(at > 0, `light ${share}: no caps melt`);
    const [melted, next] = [past[at], past[at + 1]];
    const told = `light ${share}: ${melted.flow} then ${next.flow} W/m²`;
    assert.ok(melted.freezes === true && next.through === true, told);
    assert.ok(Math.abs((next.flow ?? 0) / (melted.flow ?? 0) - 1) < 0.05, told);
  }
});

const AIRLESS_WATERS = Array.from({ length: 40 }, (_, at) => 2e-4 * (1 + at / 40));

test("a small world without air whose caps melt at their base by a hair lays no sea for it, whatever the last digit of its water", () => {
  const laid = AIRLESS_WATERS.flatMap((water) => {
    const { vent } = probeOf({
      suns: 1,
      earths: 0.12,
      light: 0.26,
      water,
      carbon: 0,
      nitrogen: 0,
      age: 1.5 * GIGAYEAR,
      detail: 1,
    });
    return (vent?.past ?? [])
      .filter((step) => step.since > 0.1 * GIGAYEAR && step.laid === true)
      .map((step) => `${water} at ${step.since / GIGAYEAR}: ${step.left} of its ice`);
  });
  assert.deepEqual(laid, []);
});

test("a frozen sea whose ice goes on leaving frees of the gas it caged the share of its ice that goes", () => {
  for (const detail of [1, 2, 4]) {
    const kept = keptOver(0.2, detail);
    const going = kept.slice(kept.findIndex(({ left }) => left < 1));
    const most = going.reduce((one, other) => (other.left > one.left ? other : one));
    const last = going[going.length - 1];
    const [ice, gas] = [last.left / most.left, last.caged / most.caged];
    const said = `detail ${detail}: ${ice} of its ice, ${gas} of its gas`;
    assert.ok(ice < 0.98, said);
    assert.ok(Math.abs(gas - ice) < 0.2 * (1 - ice), said);
  }
});

const NEAR_WATERS = [0.99, 0.995, 1, 1.005, 1.01];

const nearWorldsAt = (detail: number) =>
  NEAR_WATERS.map((share) => coldWorldAt(detail, 0.431, share));

const middleOf = (five: number[]) => five.toSorted((low, high) => low - high)[2];

test("a frozen sea whose ice moves gives up its store only until its ice melts back, in cold worlds of Mars's mass and 0.32 oceans, 1 percent more or less, at detail 1, 2 and 4", {
  todo: "one of the five keeps 0.061 of its ice at detail 2 as it freezes through, where all should leave, so its sea lies there for 1.4 billion years more and gives up its whole store as it melts: issue #648, water-caps.md",
}, () => {
  for (const { vent } of [1, 2, 4].flatMap(nearWorldsAt)) {
    const past = vent?.past ?? [];
    const frozen = past.findIndex(({ through }) => through === true);
    assert.ok(frozen > 0, "not frozen through");
    const gone = past.slice(frozen).find(({ laid }) => laid !== true);
    const most = Math.max(...past.map((step) => cagedOf(step.stores)));
    const left = cagedOf(gone?.stores);
    assert.ok(most > 0 && left > 0.5 * most && left < most, `store ${left} of ${most} kg/m²`);
  }
});

test("cold worlds of Mars's mass and 0.32 oceans, 1 percent more or less, whose frozen sea leaves for its caps have one class at detail 1, 2 and 4, and in the middle of five one heat at 2 and 4 within 2 %", () => {
  const [coarse, fine, finest] = [1, 2, 4].map(nearWorldsAt);
  const said = [coarse, fine, finest]
    .map((five) => five.map((world) => `${classOf(world)} ${world.heat} K`).join(", "))
    .join(" / ");
  assert.equal(new Set([...coarse, ...fine, ...finest].map(classOf)).size, 1, said);
  const [middle, other] = [fine, finest].map((five) => middleOf(five.map(({ heat }) => heat)));
  assert.ok(Math.abs(other - middle) <= 0.02 * middle, said);
});

test("cold worlds of Mars's mass and 0.32 oceans, 1 percent more or less, whose frozen sea leaves for its caps end in the middle of five under one air at detail 2 and 4, within a factor of 1.2", () => {
  const airs = [2, 4].map((detail) => nearWorldsAt(detail).map(({ air }) => air));
  const middles = airs.map(middleOf);
  assert.ok(Math.max(...middles) <= 1.2 * Math.min(...middles), `${airs.join(" / ")} Pa`);
});

test("each of five cold worlds of Mars's mass and 0.32 oceans, 1 percent more or less, ends at detail 1 within 2 % of the middle heat of the five at 2, and under its middle air within a factor of 1.2", () => {
  const [coarse, fine] = [1, 2].map(nearWorldsAt);
  const heat = middleOf(fine.map((world) => world.heat));
  const air = middleOf(fine.map((world) => world.air));
  assert.ok(
    coarse.every(
      (world) =>
        Math.abs(world.heat - heat) <= 0.02 * heat &&
        Math.max(world.air / air, air / world.air) <= 1.2,
    ),
    `${coarse.map((world) => `${world.heat} K ${world.air} Pa`).join(", ")}, where the middle at 2 is ${heat} K and ${air} Pa`,
  );
});

test("no value that is not a number is read as cold worlds of Mars's mass and 0.32 oceans, 1 percent more or less, are laid at detail 1, 2 and 4", () => {
  [1, 2, 4].forEach(nearWorldsAt);
  const read = [...coldMisses].filter(([, misses]) => misses.has("number"));
  assert.deepEqual(
    read.map(([world]) => world),
    [],
  );
});

const sealedAt = (detail: number, suns: number, light: number): number => {
  const lying = new Map<number, number>();
  const audit = ({ time, surface }: Hoard) => {
    lying.set(trim(time), surface);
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
const FREEZE_MOVES = 3e-3;

const freezeIn = (past: Surface[]) =>
  past.findIndex(({ open }, each) => open === 0 && (past[each - 1]?.open ?? 0) > 0);

const closedAt = (orbit: number, age: number) => {
  const { vent } = probeOf({ suns: 0.246, orbit, earths: 0.113, water: 0.107, tied: true, age });
  const past = vent?.past ?? [];
  const at = freezeIn(past);
  assert.ok(at > 0, `at ${orbit} astronomical units it is open still, read at ${age}`);
  return past[at].since;
};

test(`given seas on near orbits freeze over within ${FREEZE_MOVES} of one age, read soon after it and at a hundred million years`, () => {
  for (const orbit of NEAR_ORBITS) {
    const closed = closedAt(orbit, 0.1 * GIGAYEAR);
    for (const read of [1.0001, 1.01]) {
      const moved = Math.abs(closedAt(orbit, read * closed) / closed - 1);
      assert.ok(moved <= FREEZE_MOVES, `${orbit}: ${moved}, read at ${read} of it`);
    }
  }
});

const lateStaysAt = (detail: number) =>
  nearWorldsAt(detail).map(({ vent }, near) => {
    const past = vent?.past ?? [];
    const caps = past.findLastIndex(({ laid }) => laid !== true);
    const late = past.slice(caps + 1);
    const told = `detail ${detail}, ${NEAR_WATERS[near]} of the water: ${late.map(({ open }) => open)}`;
    assert.ok(caps >= 0 && late.length > 0 && !(late[late.length - 1].open > 0), told);
    const stay = late.reduce(
      (sum, { open, since }, at) => (open > 0 ? sum + late[at + 1].since - since : sum),
      0,
    );
    return stay / (1e-3 * GIGAYEAR);
  });

test("the late sea of cold worlds of Mars's mass and 0.32 oceans, 1 percent more or less, freezes over again in each at detail 1, 2 and 4 and lies open 10 to 25 million years in the middle of five at 2 and 4", () => {
  const [, ...finer] = [1, 2, 4].map(lateStaysAt);
  for (const stays of finer) {
    const middle = middleOf(stays);
    assert.ok(middle > 10 && middle < 25, `${stays} million years`);
  }
});

test("the late sea of each of five cold worlds of Mars's mass and 0.32 oceans, 1 percent more or less, lies open 10 to 25 million years at detail 1", {
  todo: "one of the five lies open 25.3 million, 4.8 million of them in one last step before it freezes: issue #608, water-caps.md",
}, () => {
  const stays = lateStaysAt(1);
  assert.ok(
    stays.every((stay) => stay > 10 && stay < 25),
    `${stays} million years`,
  );
});

const layerOf = ({ ice, mass, radius, vent }: Physics) =>
  (ice * mass - (vent?.held ?? 0)) / (ICE_DENSE * 4 * Math.PI * radius ** 2);

const holdsVapor = ({ mass, radius, light }: Physics) => {
  const black = (light / (4 * 5.670374e-8)) ** 0.25;
  return (6.6743e-11 * mass * 18.015 * 1.66054e-27) / (radius * 1.380649e-23 * black) > 34.6;
};

const restUnderVapor = ({ air, gases, mass, radius }: Physics, layer: number) =>
  layer - ((gases[STEAM] ?? 0) * air) / gravityOf(mass, radius) / ICE_DENSE;

const showsWaterUnderVapor = (said: string, physics: Physics) => {
  const { air, bands, mass, radius } = physics;
  assert.ok(bands !== undefined, said);
  const rest = restUnderVapor(physics, layerOf(physics));
  const sheet = 2 * Math.sqrt((2 * BAR * radius) / (ICE_DENSE * gravityOf(mass, radius)));
  const shown = bands.flooded > 0 || bands.ice >= 0.95 || (bands.ice > 0 && rest < sheet);
  assert.ok(shown, said);
  assert.ok(rest < 1e4 || air >= 1000 || bands.warm < 273.2, said);
};

test("the water of a body is in its rock, or ice, sea or vapor", () => {
  for (const seed of [
    20, 30, 37, 38, 43, 567, 570, 583, 589, 592, 593, 599, 602, 606, 620, 637, 638, 641, 650, 654,
    672, 680, 681, 684, 688, 708, 710, 712, 719, 730, 734, 735, 737, 739, 740, 742, 743, 744, 745,
    746, 747, 748, 749, 750,
  ]) {
    const system = sketched(seed, { star: null });
    for (const { name, parent, physics } of system.bodies) {
      const { bands, mass, radius, gas } = physics;
      if (parent === null || starborn(physics) || gas > 0 || bands === undefined) {
        continue;
      }
      const layer = layerOf(physics);
      const said = `${seed} ${name} ${layer} m, ${physics.heat} K, ice ${bands.ice}`;
      const whole = (physics.ice * mass) / (ICE_DENSE * 4 * Math.PI * radius ** 2);
      assert.ok(layer >= -1e-4 * whole, said);
      const rest = restUnderVapor(physics, layer);
      if (!holdsVapor(physics) || rest < 1e-3 * layer || rest < 1000) {
        continue;
      }
      showsWaterUnderVapor(said, physics);
    }
  }
});

test("over a hundred bodies that hold their water under its vapor show it as ice, sea or flood", async (t) => {
  const held = examplesOf("vaporHeld");
  assert.ok(held.length > 100, `${held.length}`);
  for (const { label, body } of held) {
    await t.test(label, () => {
      showsWaterUnderVapor(`${label}, ${body.physics.heat} K`, body.physics);
    });
  }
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

test("a frozen world warms as its star brightens and stays frozen whole short of the melt of its own ice", () => {
  for (const { seed, name, label, body } of examplesOf("warmedByStar")) {
    const reads = [body.physics];
    for (const age of [0.75, 0.85, 0.94]) {
      const later = sketched(seed, { star: null, age: age * GIGAYEAR }).bodies;
      const again = later.find((one) => one.name === name);
      assert.ok(again !== undefined, `${label} at ${age}`);
      reads.push(again.physics);
    }
    for (let at = 1; at < reads.length; at++) {
      assert.ok(
        reads[at].heat > reads[at - 1].heat && reads[at].heat < 255,
        `${label}: ${reads[at].heat}`,
      );
      assert.ok(wholly(reads[at].bands?.ice), label);
    }
  }
});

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
      hue: 2600,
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
    let last = bornIcyUnder(gases, 5 * start, null);
    for (let step = 1; step <= 12; step++) {
      last = bornIcyUnder(gases, 5 * start ** (1 - Math.min(step, 10) / 10), last);
    }
    return last;
  };
  assert.ok(bornIcyUnder(gases, 40, null).bands.open > 0.9);
  const [cooled, warmed] = [come(8), come(1 / 8)];
  for (const { climate, bands, frozen } of [cooled, warmed]) {
    assert.ok(frozen && wholly(bands.ice), `${climate.heat} K, ice ${bands.ice}`);
    assert.ok(Math.abs((climate.bright ?? 0) - 0.55) < 0.01, `${climate.bright}`);
  }
  assert.ok(Math.abs(cooled.climate.heat - warmed.climate.heat) < 0.5);
});
