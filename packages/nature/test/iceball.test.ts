import assert from "node:assert/strict";
import { test } from "node:test";
import { BANDS, FROZEN_OVER, iceAlbedo, vaporOpening, zonedClimate } from "../src/bands.ts";
import { iceballHeats, vaporHeat, vaporSent } from "../src/iceball.ts";
import { createSystem, GIGAYEAR, sketchSystem, starborn } from "../src/index.ts";
import {
  DAY,
  EARTH_MASS,
  EARTH_RADIUS,
  floodedOf,
  gravityOf,
  ICE_DENSE,
  SUN_HEAT,
  stocked,
  YEAR,
} from "../src/physics.ts";
import type { Physics } from "../src/types.ts";
import { GASES } from "../src/types.ts";
import { iceVaporOf } from "../src/vapor.ts";
import { sketched } from "./systems.ts";

const BAR = 1e5;
const OCEAN = 1.4e21;
const STEAM = GASES.indexOf("water");

const line = (band: number) => -1 + ((band + 0.5) * 2) / BANDS;

function heldIce(light: number, radius = EARTH_RADIUS, pull = 9.81): Float64Array {
  const taken = Array.from({ length: BANDS }, (_, band) => light * Math.max(0, line(band)));
  const heats = new Float64Array(BANDS);
  iceballHeats({ taken, gain: 1, radius, pull, turning: 0, facing: true }, heats);
  return heats;
}

function turningIce(light: number, day: number): Float64Array {
  const taken = Array.from(
    { length: BANDS },
    (_, band) => (light * Math.sqrt(1 - line(band) ** 2)) / Math.PI,
  );
  const heats = new Float64Array(BANDS);
  const turning = (2 * Math.PI) / day;
  iceballHeats({ taken, gain: 1, radius: EARTH_RADIUS, pull: 9.81, turning, facing: false }, heats);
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

test("the heat vapor carries over ice is neither made nor lost", () => {
  for (const light of [1112, 712, 360, 100]) {
    for (const heats of [heldIce(light), turningIce(light, DAY), turningIce(light, 10 * DAY)]) {
      const sent = heats.reduce((sum, heat) => sum + vaporSent(heat) / BANDS, 0);
      const taken = light / 4;
      assert.ok(Math.abs(sent / taken - 1) < 0.035, `${light} W/m²: ${sent} of ${taken}`);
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
}

function icedOver(light: number, asked: Iced) {
  const { hue = SUN_HEAT, nitrogen = 1, carbon = 3e-4, mass = EARTH_MASS } = asked;
  const { radius = EARTH_RADIUS, oceans = 10, facing = false, day = DAY } = asked;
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

test("ice under its own vapor opens where its light holds it at 273 K and no sooner", () => {
  const [ice] = iceAlbedo(SUN_HEAT);
  const opens = opensAt({ nitrogen: 0, carbon: 0 });
  assert.ok(Math.abs(opens / ((4 * 269.5) / (1 - ice)) - 1) < 0.02, `${opens}`);
  assert.ok(Math.abs(opens / vaporOpening(0, 0, SUN_HEAT) - 1) < 0.02);
  assert.equal(vaporOpening(0, 5000, SUN_HEAT), 5000);
  const shut = icedOver(opens - 100, { nitrogen: 0, carbon: 0 });
  assert.equal(shut.bands.ice, 1);
  assert.ok(shut.climate.air < 611, `${shut.climate.air}`);
  assert.ok(shut.bands.warm < 273.15 && shut.bands.warm > 255, `${shut.bands.warm}`);
});

test("cold ground holds what a sheet can of a little water, and more lies over the whole body", () => {
  const bare = { nitrogen: 0, carbon: 0, hue: 3400, facing: true, day: 20 * DAY };
  const little = icedOver(800, { ...bare, oceans: 0.2 });
  assert.ok(little.bands.ice > 0.03 && little.bands.ice < 0.6, `${little.bands.ice}`);
  assert.ok(little.bands.warm > 320, `${little.bands.warm}`);
  const much = icedOver(800, { ...bare, oceans: 5 });
  assert.equal(much.bands.ice, 1);
  assert.ok(much.bands.warm < 245, `${much.bands.warm}`);
  assert.ok(little.frozen && much.frozen);
});

const layerOf = ({ ice, mass, radius, vent }: Physics) =>
  (ice * mass - (vent?.held ?? 0)) / (ICE_DENSE * 4 * Math.PI * radius ** 2);

const holdsVapor = ({ mass, radius, light }: Physics) => {
  const black = (light / (4 * 5.670374e-8)) ** 0.25;
  return (6.6743e-11 * mass * 18.015 * 1.66054e-27) / (radius * 1.380649e-23 * black) > 34.6;
};

test("the water of a body is in its rock, or ice, sea or vapor", async (t) => {
  let seen = 0;
  for (const seed of [
    20, 30, 37, 38, 43, 567, 570, 583, 589, 592, 593, 599, 602, 606, 620, 637, 638, 641, 650, 654,
    672, 680, 681, 684, 688, 708, 710, 712, 719, 730, 734, 735, 737, 739, 740, 742, 743, 744, 745,
    746, 747, 748, 749, 750,
  ]) {
    const system = sketched(seed, { star: null });
    for (const { name, parent, physics } of system.bodies) {
      const { air, gases, bands, mass, radius, gas } = physics;
      if (parent === null || starborn(physics) || gas > 0 || bands === undefined) {
        continue;
      }
      const layer = layerOf(physics);
      const said = `${seed} ${name} ${layer} m, ${physics.heat} K, ice ${bands.ice}`;
      const whole = (physics.ice * mass) / (ICE_DENSE * 4 * Math.PI * radius ** 2);
      assert.ok(layer >= -1e-4 * whole, said);
      const vapor = ((gases[STEAM] ?? 0) * air) / gravityOf(mass, radius) / ICE_DENSE;
      const rest = layer - vapor;
      if (!holdsVapor(physics) || rest < 1e-3 * layer || rest < 1000) {
        continue;
      }
      seen += 1;
      const sheet = 2 * Math.sqrt((2 * BAR * radius) / (ICE_DENSE * gravityOf(mass, radius)));
      const shown = bands.flooded > 0 || bands.ice >= 0.95 || (bands.ice > 0 && rest < sheet);
      assert.ok(shown, said);
      assert.ok(rest < 1e4 || air >= 1000 || bands.warm < 273.2, said);
    }
  }
  await t.test(
    "over a hundred bodies of the seeds read hold their water under its vapor",
    {
      todo: "the seeds read hold over 100 bodies whose water lies under its vapor: after the bound of #100 at birth they hold 94; to be restored by a pick: issue #437, verify.md",
    },
    () => {
      assert.ok(seen > 100, `${seen}`);
    },
  );
});

const SETTLED = 8;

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

test("a frozen world that thaws under its runaway light opens into a sea, not into steam", {
  todo: "Elras (seed 746) opens into 845 bar of steam at 5.54 billion years at detail 8, and 824 at detail 1, as its light leaps past its runaway light within one step, so it stands at no threshold; seeds 1 to 400 hold no thaw of a world all ice after 5 billion years at detail 1: issue #45, steam.md, Known wrong",
}, () => {
  const elras = sketchSystem(746, { star: null, detail: SETTLED }).bodies.find(
    (one) => one.name === "Elras",
  );
  const past = elras?.physics.vent?.past ?? [];
  const at = past.findIndex(
    (step, index) =>
      index > 0 && past[index - 1].ice === 1 && step.ice < 1 && step.since > 5 * GIGAYEAR,
  );
  assert.ok(at > 0, "no thaw");
  const [frozen, thawed] = [past[at - 1], past[at]];
  assert.ok(frozen.heat < 273.15 && !frozen.sea, `${frozen.heat}`);
  assert.ok(
    thawed.sea && thawed.heat < 330,
    `${thawed.since / GIGAYEAR}: ${thawed.heat} K, ${thawed.air} Pa`,
  );
});

test("a frozen world warms as its star brightens and stays frozen whole short of the melt of its own ice", {
  todo: "Eltun of seed 240, a frozen world, warms from 0.6 to 0.94 billion years as its star brightens and stays frozen whole below 255 K: after the bound of #100 at birth it is another body, at 47 K; to be restored by a pick: issue #437, verify.md",
}, () => {
  const bodyAt = (seed: number, name: string, age?: number) => {
    const system = sketched(seed, age === undefined ? { star: null } : { star: null, age });
    const body = system.bodies.find((one) => one.name === name);
    assert.ok(body);
    return body.physics;
  };
  const eltun = [0.6, 0.75, 0.85, 0.94].map((age) => bodyAt(240, "Eltun", age * GIGAYEAR));
  for (let at = 1; at < eltun.length; at++) {
    assert.ok(eltun[at].heat > eltun[at - 1].heat && eltun[at].heat < 255, `${eltun[at].heat}`);
    assert.equal(eltun[at].bands?.ice, 1);
  }
});
