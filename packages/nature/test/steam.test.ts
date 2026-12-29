import assert from "node:assert/strict";
import { test } from "node:test";
import { audits } from "../src/books.ts";
import type { Hoard } from "../src/carbon.ts";
import { vaporSent } from "../src/iceball.ts";
import { GIGAYEAR, surveySystem } from "../src/index.ts";
import { radiusOf, rockHeatAt, waterHeld } from "../src/interior.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  classOf,
  climateOf,
  condensesAt,
  condensesUnder,
  DALTON,
  EARTH_LIGHT,
  EARTH_MASS,
  EARTH_RADIUS,
  easeOf,
  GRAVITY,
  givenOff,
  gravityOf,
  hiddenShare,
  lightAt,
  meltingAt,
  moltenOf,
  RADIATION,
  SUN_GLOW,
  SUN_HEAT,
  seenRadius,
  shareOf,
  steamedGround,
  steamTipping,
  stocked,
  swingOf,
  WEIGHT_LIST,
  YEAR,
} from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";
import * as Real from "../src/real.ts";
import { sectionOf } from "../src/section.ts";
import {
  type Beneath,
  companyOf,
  condensedFoot,
  deepGround,
  footOf,
  heatHeld,
  type Lag,
  letThrough,
  limbOf,
  litGround,
  owedBy,
  passedAt,
  rungsOf,
  seaFoot,
  upperAirOf,
  warmedGround,
} from "../src/steam.ts";
import { TRIM_DIGITS } from "../src/trims.ts";
import { GASES, type Gas, type Physics, type Surface } from "../src/types.ts";
import { WATER_CRITICAL } from "../src/vapor.ts";
import { LYING_HEAT } from "../src/warmed.ts";
import { meltingIn, steamy } from "./picks.ts";
import {
  laidAs,
  litByHosts,
  planetOf,
  planOf,
  STEAM_LIMBED,
  STEAM_STANDING,
  STEAM_YOUNG,
} from "./worlds.ts";

const BAR = 1e5;
const EARTH_PULL = 9.81;
const VENUS_PULL = 8.87;
const SUN = 5800;
const FLAT = 1e15;

const WARM_YEAR = 3.15576e7;
const DEAD: Beneath = { rock: 300, own: 0, still: 0, stir: 0, lid: 0 };

function lagged(bars: number, ground: number, years: number): Lag {
  return { ground, span: years * WARM_YEAR, limit: 0, mass: (bars * BAR) / EARTH_PULL };
}

function under(
  light: number,
  hue: number,
  bars: Partial<Record<Gas, number>>,
  pull = EARTH_PULL,
  beneath?: Beneath,
) {
  const stock = stocked(
    Object.fromEntries(Object.entries(bars).map(([gas, bar]) => [gas, bar * BAR])),
  );
  return climateOf({
    glow: 16 * Math.PI * light,
    distance: 1,
    pull,
    well: FLAT,
    hue,
    stock,
    pool: 1,
    frozen: false,
    boil: 0,
    ...(beneath === undefined ? {} : { beneath }),
  });
}

function brightOver(light: number, hue: number, bars: Partial<Record<Gas, number>>): number {
  return under(light, hue, bars).bright ?? Number.NaN;
}

function taking(
  sent: number,
  hue: number,
  bars: Partial<Record<Gas, number>>,
  pull = EARTH_PULL,
): number {
  let light = sent;
  let found = under(light, hue, bars, pull);
  for (let turn = 0; turn < 60; turn++) {
    light *= sent / (light * (1 - (found.bright ?? 0)));
    found = under(light, hue, bars, pull);
  }
  return found.heat;
}

function mixed(bars: number, water: number): Partial<Record<Gas, number>> {
  const weight = water * 18.015 + (1 - water) * 44.01;
  const steam = (bars * water * 18.015) / weight;
  return { water: steam, "carbon dioxide": bars - steam };
}

function near(found: number, wanted: number, share: number, label: string) {
  assert.ok(Math.abs(found / wanted - 1) <= share, `${label}: ${found} for ${wanted}`);
}

test("the light that brings the ground under an ocean of steam to 1400, 1620 and 1950 K is Selsis's", () => {
  const melting: [star: string, hue: number, lights: number[]][] = [
    ["TRAPPIST-1", 2600, [128, 339]],
    ["Proxima", 3000, [24, 100, 519]],
    ["M3", 3400, [8.3, 24, 167]],
    ["K5", 4400, [3.5, 11, 52]],
    ["Sun", SUN, [2.1, 7.4, 32]],
    ["F1", 7000, [1.6, 6.2, 28]],
  ];
  for (const [star, hue, lights] of melting) {
    lights.forEach((light, at) => {
      const ground = under((light * EARTH_LIGHT) / 4, hue, { water: 270 }).heat;
      near(ground, [1400, 1620, 1950][at], 0.035, `${star} at ${light}`);
    });
  }
  near(under(0.98 * 341.5, SUN, { water: 270 }).heat, 1250, 0.02, "the end of the plateau");
});

test("less steam is cooler, as Selsis and Turbet find, and red stars heat the ground least", () => {
  const venus: [bars: number, ground: number][] = [
    [0.1, 493],
    [1, 665],
    [10, 1052],
    [100, 1327],
    [270, 1330],
  ];
  for (const [bars, ground] of venus) {
    near(under(461, SUN, { water: bars }, VENUS_PULL).heat, ground, 0.02, `Venus, ${bars} bar`);
  }
  const trappist: [bars: number, ground: number][] = [
    [1, 540],
    [10, 602],
    [100, 608],
  ];
  for (const [bars, ground] of trappist) {
    near(under(378, 2600, { water: bars }).heat, ground, 0.02, `TRAPPIST-1, ${bars} bar`);
  }
  for (const [hue, ground] of [
    [2600, 609],
    [3000, 660],
    [3400, 776],
  ]) {
    const air = { water: 10.45, nitrogen: 0.55 };
    near(under(500, hue, air).heat, ground, 0.06, `whole air around ${hue} K`);
  }
  for (const [bars, ground, share] of [
    [1, 650, 0.04],
    [3, 803, 0.04],
    [10, 1007, 0.06],
    [30, 1143, 0.11],
  ]) {
    const air = { water: bars, nitrogen: 1 };
    near(under(500, SUN, air, VENUS_PULL).heat, ground, share, `Turbet, ${bars} bar`);
  }
  for (const [light, ground] of [
    [325, 893],
    [375, 939],
    [500, 988],
    [675, 1056],
  ]) {
    const air = { water: 10, nitrogen: 1 };
    near(under(light, SUN, air).heat, ground, 0.08, `Turbet at ${light}`);
  }
});

test("steam in clear sky sends back little of the light of a Sun and less of a red dwarf", () => {
  near(1 - brightOver(341, SUN, { water: 270 }), 286 / 341, 0.03, "Goldblatt");
  for (const [hue, bright] of [
    [2600, 0.002],
    [3000, 0.007],
    [3400, 0.03],
    [4400, 0.1],
    [SUN, 0.182],
    [7000, 0.339],
  ]) {
    const found = brightOver(500, hue, { water: 270 });
    assert.ok(Math.abs(found - bright) < 0.045, `${hue} K: ${found} for ${bright}`);
  }
  for (const [bars, bright] of [
    [1, 0.167],
    [3, 0.176],
    [10, 0.193],
    [30, 0.196],
  ]) {
    const found = brightOver(500, SUN, { water: bars, nitrogen: 1 });
    assert.ok(Math.abs(found - bright) < 0.02, `Turbet ${bars} bar: ${found} for ${bright}`);
  }
});

test("hot ground under thick dry air shines out by the light its air lets in, as Cmiel finds", () => {
  near(taking(1e4, SUN_HEAT, { "carbon dioxide": 260 }), 1272, 0.02, "Cmiel, carbon dioxide");
  for (const [sent, hue, ground] of [
    [1e3, SUN_HEAT, 1011],
    [1e4, SUN_HEAT, 1365],
    [1e5, SUN_HEAT, 1858],
    [1e3, 3400, 925],
    [1e4, 3400, 1261],
    [1e5, 3400, 1702],
    [1e4, 7000, 1393],
  ]) {
    const found = taking(sent, hue, { "carbon dioxide": 1000 });
    near(found, ground, 0.1, `a column of ours, ${sent} W/m² around ${hue} K`);
  }
  for (const hue of [1000, 2600, SUN_HEAT, 10000]) {
    for (const near of [1e-4, 1e-3, 0.01, 0.1, 0.25]) {
      for (const bars of [1, 100, 10000]) {
        const { heat } = under(RADIATION * hue ** 4 * near, hue, { "carbon dioxide": bars });
        assert.ok(heat < hue, `${bars} bar at ${near} of a star of ${hue} K: ${heat}`);
      }
    }
  }
});

test("ground at 300 W/m² under 1000 bar of dry carbon dioxide is that of a column of ours", {
  todo: "it stands at 914 K where the column has 774: issue #64, warmth.md",
}, () => {
  const found = taking(300, SUN_HEAT, { "carbon dioxide": 1000 });
  near(found, 774, 0.1, "a column of ours, 300 W/m²");
});

test("gases beside steam dilute it and hold only the light it lets through, as Cmiel finds", () => {
  const steam = taking(1e4, SUN_HEAT, { water: 260 });
  for (const [water, ground, share] of [
    [0.8, 2231 / 2310, 0.02],
    [0.6, 2179 / 2310, 0.02],
    [0.4, 2095 / 2310, 0.02],
    [0.2, 1983 / 2310, 0.02],
    [0.1, 1911 / 2273, 0.02],
    [0.06, 1863 / 2273, 0.02],
    [0.02, 1769 / 2273, 0.04],
  ]) {
    const found = taking(1e4, SUN_HEAT, mixed(260, water)) / steam;
    near(found, ground, share, `Cmiel, ${water} of steam`);
  }
  near(taking(66300, SUN_HEAT, mixed(493, 33 / 493), 8.52), 2000, 0.06, "Nicholls, HD 63433 d");
  for (const [sent, hue, half, quarter, share] of [
    [300, 2600, 0.972, 0.943, 0.03],
    [1e3, 2600, 0.974, 0.942, 0.03],
    [1e4, 2600, 0.97, 0.944, 0.03],
    [1e3, 3000, 0.933, 0.869, 0.1],
    [5600, 3000, 0.956, 0.918, 0.03],
    [1e4, 3400, 0.963, 0.93, 0.03],
    [1e3, SUN_HEAT, 0.925, 0.851, 0.03],
    [1e5, SUN_HEAT, 0.973, 0.951, 0.03],
  ]) {
    const steam = 100 * BAR;
    const deep = litGround(sent, steam, EARTH_PULL, hue);
    const beside = (carbon: number) => {
      const company = companyOf(stocked({ water: steam, "carbon dioxide": carbon * BAR }));
      return litGround(sent, steam, EARTH_PULL, hue, company) / deep;
    };
    near(beside(100), half, share, `a column, half of it steam, ${sent} W/m² around ${hue} K`);
    near(beside(300), quarter, share, `a column, a quarter, ${sent} W/m² around ${hue} K`);
  }
  for (const [carbon, ground] of [
    [1, 1082],
    [10, 1075],
  ]) {
    const air = { water: 10, "carbon dioxide": carbon };
    near(under(500, SUN_HEAT, air, VENUS_PULL).heat, ground, 0.07, `a column, ${carbon} bar`);
  }
  for (const water of [100, 1000, 10000]) {
    for (const light of [300, 1000, 10000, 100000]) {
      const alone = under(light, SUN, { water }).heat;
      for (const other of ["carbon dioxide", "nitrogen", "oxygen"] as const) {
        const { heat } = under(light, SUN, { water, [other]: 100 });
        assert.ok(heat <= alone, `${water} bar, ${light} W/m², ${other}: ${heat} over ${alone}`);
      }
    }
  }
});

function besideCarbon(carbon: number): number {
  return under(500, SUN, { water: 10, "carbon dioxide": carbon }, VENUS_PULL).heat;
}

test("a bar of carbon dioxide beside 10 bar of steam leaves an early Venus between the grounds of Turbet and others' two sets of tables", () => {
  const ground = besideCarbon(1);
  assert.ok(
    ground >= 1007 && ground <= 1231,
    `${ground} K, where their tables of nitrogen give 1007 with a bar of it and those of carbon dioxide 1231`,
  );
});

test("10 bar of carbon dioxide beside 10 bar of steam leave an early Venus between the grounds of Turbet and others' two sets of tables", {
  todo: "it stands at 1006 K, under the 1007 of their tables of nitrogen, as it sends back 0.296 of the light where Turbet and others (2021, extended data figure 5) find 0.233: issue #374, steam-ground.md",
}, () => {
  const ground = besideCarbon(10);
  assert.ok(
    ground >= 1007 && ground <= 1200,
    `${ground} K, where their tables of nitrogen give 1007 with a bar of it and those of carbon dioxide 1200`,
  );
});

test("deep steam beside a star keeps its ground far under it, whatever gas it holds", () => {
  const sent = RADIATION * 831 ** 4;
  const alone = taking(sent, 4651, { water: 18800 }, 11);
  near(alone, 2028, 0.04, "a column of ours");
  near(taking(sent, 4651, { water: 18800, "carbon dioxide": 717 }, 11), alone, 0.005, "Oltua");
});

test("light through steam warms no ground past its star, however cold the star", () => {
  for (const hue of [500, 1000, 2000, 2600, 4400, 10000]) {
    for (const near of [1e-6, 1e-4, 0.01, 0.1, 0.25]) {
      const sent = RADIATION * hue ** 4 * near;
      let before = 0;
      for (const bars of [1e-4, 0.1, 1, 100, 10000]) {
        const ground = litGround(sent, bars * BAR, EARTH_PULL, hue);
        assert.ok(ground < hue, `${bars} bar at ${near} of a star of ${hue} K: ${ground}`);
        assert.ok(sent < 274 || ground >= before, `${bars} bar at ${near} of ${hue} K: ${ground}`);
        before = ground;
        const { heat } = under(sent, hue, { water: bars, "carbon dioxide": 100 });
        assert.ok(heat < hue, `and 100 bar of carbon dioxide: ${heat}`);
      }
    }
  }
});

test("light of a colour no air lets through still gives the ground under steam a heat", () => {
  for (const bars of [{ water: 0.02, nitrogen: 2.6 }, { water: 1 }, { water: 100 }]) {
    const scant = under(2500, 150, bars);
    for (const hue of [1e-8, 1, 30, 80]) {
      const none = under(2500, hue, bars);
      const told = `${hue} K: ${none.heat} and ${none.dark} for ${scant.heat} and ${scant.dark}`;
      assert.ok(Math.abs(none.heat / scant.heat - 1) < 1e-6, told);
      assert.ok(Math.abs(none.dark / scant.dark - 1) < 1e-6, told);
    }
  }
});

test("a world lit by its host alone, round a black hole, has a coldest and a warmest season", async (t) => {
  const lit = litByHosts();
  assert.equal(lit.length, 7, "seven worlds with air");
  for (const { label, body } of lit) {
    await t.test(label, () => {
      const { bands, vent } = body.physics;
      assert.ok(bands !== undefined, "no bands");
      for (const [at, { low, high }] of [bands, ...(vent?.past ?? [])].entries()) {
        assert.ok(low > 0 && low <= high, `${at}: ${low} to ${high}`);
      }
    });
  }
});

test("along its path a world under steam warms as its climate does, and no further than its star", () => {
  const over = (heat: number, light: number, sweep: number, star: number, ease: number) => {
    const season = 1e12;
    const still = { mass: EARTH_MASS, radius: EARTH_RADIUS, iron: 0.3, rock: 0.7, ice: 0, gas: 0 };
    const path = { orbit: 1e11, stretch: sweep, year: season, day: 1e5, disks: [] };
    const state = { heat, coldest: heat, hottest: heat, glow: 0, light, air: 0, gases: [] };
    const rest = { lost: 0, life: 0, vigor: 0.5, age: GIGAYEAR };
    return swingOf({ ...still, ...path, ...state, ...rest }, light, sweep, season, 0, star, ease);
  };
  const sweep = 0.3;
  const even = Math.sqrt(1 - sweep ** 2);
  for (const [hue, share] of [
    [3400, 0.06],
    [SUN, 0.03],
    [7000, 0.03],
  ]) {
    for (const light of [1000, 3000, 10000]) {
      const air = { water: 270 };
      const climate = under(light, hue, air);
      const [coldest, hottest] = over(
        climate.heat,
        4 * light,
        sweep,
        hue,
        easeOf(climate, 4 * light),
      );
      const at = (reach: number) => under((light * even) / reach ** 2, hue, air).heat;
      near(hottest, at(1 - sweep), share, `nearest, ${light} W/m² around ${hue} K`);
      near(coldest, at(1 + sweep), share, `farthest, ${light} W/m² around ${hue} K`);
    }
  }
  for (const star of [2000, 4651]) {
    for (const black of [0.1, 0.3, 0.6]) {
      for (const heat of [0.5, 0.8, 0.99]) {
        const light = 4 * RADIATION * (black * star) ** 4;
        for (const path of [0.1, 0.5, 0.9]) {
          const [, hottest] = over(heat * star, light, path, star, 1);
          const nearest = (black * (1 - path ** 2) ** 0.125) / Math.sqrt(1 - path);
          assert.ok(heat < black || nearest > 1 || hottest <= star * (1 + 1e-9), `${hottest}`);
        }
      }
    }
  }
});

test("past the lights Selsis and others give steam lifts its ground as a column has it", () => {
  for (const [sent, hue, bars, ground] of [
    [3e5, 3400, 0.1, 2075],
    [3e5, 3400, 270, 2312],
    [1e6, 3400, 270, 2622],
    [3e5, SUN, 0.1, 2349],
    [3e5, SUN, 270, 2718],
    [1e6, SUN, 1, 3003],
    [1e6, 7000, 0.1, 2897],
  ]) {
    const found = litGround(sent, bars * BAR, EARTH_PULL, hue);
    near(found, ground, 0.1, `${bars} bar under ${sent} W/m² around ${hue} K`);
  }
});

test("the upper air of a body stands on its own weight, higher over a hot ground", () => {
  const under = (heat: number, radiant: number, bars: number, gas: Gas) =>
    ({
      mass: EARTH_MASS,
      radius: EARTH_RADIUS,
      heat,
      radiant,
      air: bars * 1e5,
      gases: GASES.map((name) => (name === gas ? 1 : 0)),
    }) as unknown as Physics;
  const still = upperAirOf(under(288, 288, 1, "nitrogen"));
  assert.deepEqual([still.pressure, still.lift], [1e5, 0]);
  assert.ok(Math.abs(still.scale / 8700 - 1) < 0.01, `${still.scale}`);
  const light = upperAirOf(under(288, 288, 1, "hydrogen"));
  assert.ok(Math.abs(light.scale / still.scale - 14) < 0.2, `${light.scale / still.scale}`);
  const hot = under(735, 230, 92, "nitrogen");
  const { pressure, lift, scale } = upperAirOf(hot);
  const fallen = lift / Real.log(hot.air / pressure);
  assert.ok(fallen > scale && fallen < (scale * 735) / 230, `${lift} ${scale}`);
  const steamy = { ...hot, limb: { radius: 1.1 * EARTH_RADIUS, heat: 300, boiled: false } };
  const above = upperAirOf(steamy);
  const hidden = hiddenShare(steamy);
  assert.ok(hidden > 0.9 && hidden < 1, `${hidden}`);
  near(above.radius, (1 + 0.1 * hidden) * EARTH_RADIUS, 1e-12, "the radius it is drawn at");
  assert.ok(above.pressure < 1e4, `${above.pressure}`);
  assert.ok(above.radius + above.lift > 1.1 * EARTH_RADIUS, `${above.lift}`);
});

test("a trace of steam warms no more than a trace, and more of it warms more, at any light", () => {
  for (const hue of [2600, 3000, 3400, 4400, SUN, 7000]) {
    for (const sent of [300, 6e3, 8e4, 2e5, 1e6]) {
      const bare = litGround(sent, 0, EARTH_PULL, hue);
      const steps = [1e-11, 1e-6, 1e-3, 1, 1e2, 1e4].map((steam) =>
        litGround(sent, steam, EARTH_PULL, hue),
      );
      assert.ok(steps[0] - bare < 1e-3 * bare, `${hue} K, ${sent} W/m²: ${steps[0]} over ${bare}`);
      steps.forEach((ground, at) => {
        assert.ok(ground >= (steps[at - 1] ?? bare), `${hue} K, ${sent} W/m²: ${steps}`);
      });
    }
  }
});

const frozenSea = (light: number, pull: number) =>
  climateOf({
    glow: 16 * Math.PI * light,
    distance: 1,
    pull,
    hue: SUN,
    stock: stocked({ water: 1e7 }),
    pool: 1,
    frozen: true,
    laid: true,
  });

test("vapor alone over ice lets out the light that Ding and Pierrehumbert find at 200 to 280 K and that the column of Pierrehumbert has under other pulls at 270 to 290 K", () => {
  const sentAt = (heat: number, pull: number) => {
    const { sent } = frozenSea(330, pull);
    assert.ok(sent !== undefined);
    return sent.light(heat);
  };
  for (let heat = 200; heat <= 280; heat += 10) {
    near(sentAt(heat, EARTH_PULL), vaporSent(heat), 0.025, `${heat} K`);
  }
  const columns: [pull: number, heat: number, sent: number][] = [
    [1, 270, 231],
    [1, 280, 233],
    [10, 270, 270],
    [10, 280, 284],
    [10, 290, 290],
    [20, 270, 278],
    [20, 280, 298],
    [20, 290, 309],
    [100, 270, 290],
    [100, 280, 323],
  ];
  for (const [pull, heat, sent] of columns) {
    near(sentAt(heat, pull), sent, 0.05, `${pull} m/s², ${heat} K`);
  }
});

test("a frozen sea is as warm just over a pascal of vapor as just under it, and a pascal of steam warms ground that has run away by nothing", () => {
  const seas = Array.from({ length: 41 }, (_, step) => frozenSea(200 + step, EARTH_PULL));
  const told = seas.map(({ air, heat }) => `${heat} K under ${air} Pa`).join(", ");
  assert.ok(seas[0].air === 0 && seas[seas.length - 1].air > 1, told);
  for (let step = 1; step < seas.length; step++) {
    const warmed = seas[step].heat - seas[step - 1].heat;
    assert.ok(warmed > 0 && warmed < 0.3, told);
  }
  for (const sent of [500, 5000, 50000]) {
    const bare = litGround(sent, 0, EARTH_PULL, SUN);
    near(litGround(sent, 1, EARTH_PULL, SUN), bare, 1e-3, `${sent} W/m² under a pascal`);
  }
});

test("steam under no light warms nothing, and its ground comes to that as the light fades", () => {
  for (const hue of [2600, 3400, SUN, 7000]) {
    for (const bars of [0, 0.01, 1, 100, 1e4]) {
      const grounds = [1, 1e-30, 1e-90, 1e-270, 0].map((sent) =>
        litGround(sent, bars * BAR, EARTH_PULL, hue),
      );
      const told = `${hue} K, ${bars} bar: ${grounds}`;
      assert.ok(
        grounds.every((ground, at) => at === 0 || ground < grounds[at - 1]),
        told,
      );
      assert.ok(grounds[3] < 1e-20 && grounds[4] === 0, told);
    }
  }
});

test("steam over a body whose heat comes from inside but for a trace has a slope", () => {
  for (const flow of [1e3, 1e4]) {
    for (const share of [1e-3, 1e-2, 0.03, 0.1]) {
      for (const hue of [3200, SUN]) {
        const { heat, slope } = climateOf({
          glow: 16 * Math.PI * flow * share,
          distance: 1,
          pull: EARTH_PULL,
          hue,
          stock: stocked({ water: 16500 * BAR }),
          pool: 1,
          frozen: false,
          boil: 0,
          flow,
          beneath: { rock: 1e4, own: flow, still: 0, stir: 0, lid: 0 },
        });
        const told = `${flow} W/m² and ${share} of it as light: ${heat} K, ${slope}`;
        assert.ok(slope !== undefined && slope > 0 && Number.isFinite(slope), told);
      }
    }
  }
});

test("a climate whose rock takes heat in has a slope and no brighter a night than over rock that gives none, under steam, over ice and with no air", () => {
  const lit = {
    glow: SUN_GLOW,
    distance: ASTRONOMICAL_UNIT,
    pull: EARTH_PULL,
    hue: SUN,
    pool: 1,
    frozen: false,
  };
  const crown = { heat: 500, leads: 2e-3 };
  const kinds = {
    steam: {
      ...lit,
      glow: 1.5 * SUN_GLOW,
      stock: stocked({ water: 2500 * BAR }),
      boil: 0,
      beneath: { rock: 1900, own: 0, still: 0, stir: 0, lid: 0, crown },
    },
    ice: { ...lit, stock: stocked({ nitrogen: BAR }), iced: 0.6, cold: 250 },
    bare: { ...lit, stock: stocked({}) },
  };
  for (const [kind, given] of Object.entries(kinds)) {
    const still = climateOf({ ...given, flow: 0 });
    for (const flow of [-0.01, -0.1, -1]) {
      const { heat, slope, dark } = climateOf({ ...given, flow });
      const told = `${kind}, ${flow} W/m²: ${heat} K, ${slope}, ${dark} K at night`;
      assert.ok(slope !== undefined && slope > 0 && Number.isFinite(slope), told);
      assert.ok(
        heat > 0 && heat <= still.heat * (1 + 1e-9),
        `${told}, ${still.heat} K over still rock`,
      );
      assert.ok(dark > 0 && dark <= still.dark + 1e-3, `${told}, ${still.dark} K over still rock`);
    }
  }
});

test("the heat of a body warms the ground under its steam, but not past its own rock", () => {
  const passing = (own: number): Beneath => ({ rock: 1e4, own, still: 0, stir: 0, lid: 0 });
  const warmed: [light: number, hue: number, bars: number, flow: number, ground: number][] = [
    [461, SUN, 270, 0.1, 1367],
    [461, SUN, 270, 1, 1530],
    [461, SUN, 270, 10, 1841],
    [461, SUN, 100, 0.1, 1340],
    [461, SUN, 10, 10, 1076],
    [378, 2600, 270, 0.1, 837],
    [378, 2600, 270, 1, 1210],
    [378, 2600, 270, 10, 1661],
    [378, 2600, 100, 1, 969],
    [378, 2600, 10, 1, 639],
  ];
  for (const [light, hue, bars, flow, ground] of warmed) {
    const pull = hue === SUN ? VENUS_PULL : EARTH_PULL;
    const found = under(light, hue, { water: bars }, pull, passing(flow)).heat;
    near(found, ground, 0.06, `${hue} K, ${bars} bar, ${flow} W/m²`);
  }
  const oceans = under(1400, 2600, { water: 894 }, 10.8, passing(4.8)).heat;
  near(oceans, 1862, 0.06, "three oceans on TRAPPIST-1b");
  const still = under(1400, 2600, { water: 894 }, 10.8).heat;
  near(still, 698.5, 0.02, "three oceans and no heat within");
  const mantle: Beneath = { rock: 1700, own: 0.05, still: 1.5e-6, stir: 1e-5, lid: 0.08 };
  for (const bars of [1, 10, 100, 1e3, 1e4, 1e5]) {
    const lit = under(400, SUN, { water: bars }).heat;
    const deep = deepGround(lit, mantle, bars * BAR, EARTH_PULL);
    const rock = rockHeatAt(1700, bars * BAR) * (1 + 1e-9);
    assert.ok(deep >= lit && deep <= Math.max(lit, rock), `${bars} bar: ${lit} to ${deep}`);
  }
});

const EARLY_VENUS = 461;
const UNDER_A_TENTH_WATT = 0.01;
const FIT_ROOT_MEAN_SQUARE = 0.027;

test("light alone holds early Venus under steam below its solidus, as Selsis and others find", () => {
  const read: [bars: number, ground: number][] = [
    [10, 1052.4],
    [100, 1327.5],
    [270, 1330.3],
  ];
  for (const [bars, ground] of read) {
    const found = under(EARLY_VENUS, SUN, { water: bars }, VENUS_PULL).heat;
    near(found, ground, UNDER_A_TENTH_WATT, `${bars} bar`);
    const solidus = meltingAt(bars * BAR, bars * BAR);
    assert.ok(found < solidus, `${bars} bar: ${found} K over its solidus of ${solidus} K`);
  }
});

test("heat from below lifts the ground of early Venus under steam as Selsis and others find", {
  todo: "under 100 and 270 bar of steam 1 and 10 W/m² from below lift the ground of early Venus 64 to 150 K less than their extended data figure 6a: issue #332, deep-water.md",
}, () => {
  const passing = (own: number): Beneath => ({ rock: 1e4, own, still: 0, stir: 0, lid: 0 });
  const read: [bars: number, flow: number, ground: number][] = [
    [10, 1, 1054.4],
    [10, 10, 1075.5],
    [100, 1, 1422.2],
    [100, 10, 1660.2],
    [270, 1, 1529.9],
    [270, 10, 1840.9],
  ];
  for (const [bars, flow, ground] of read) {
    const found = under(EARLY_VENUS, SUN, { water: bars }, VENUS_PULL, passing(flow)).heat;
    near(found, ground, FIT_ROOT_MEAN_SQUARE, `${bars} bar, ${flow} W/m²`);
  }
});

test("air sends out from its top the light it takes in and the heat that passes it, not its ground", () => {
  const passing = (own: number): Beneath => ({ rock: 1e4, own, still: 0, stir: 0, lid: 0 });
  const airs: [light: number, hue: number, bars: Partial<Record<Gas, number>>, flow: number][] = [
    [461, SUN, { water: 270 }, 0.1],
    [461, SUN, { water: 270 }, 10],
    [378, 2600, { water: 10 }, 1],
    [1400, 2600, { water: 894 }, 4.8],
    [461, SUN, { water: 1e5 }, 0.1],
    [600, SUN, { "carbon dioxide": 90, nitrogen: 3 }, 0],
    [340, SUN, { nitrogen: 1, "carbon dioxide": 4e-4, water: 0.01 }, 0],
  ];
  for (const [light, hue, bars, flow] of airs) {
    const found = under(light, hue, bars, EARTH_PULL, flow > 0 ? passing(flow) : undefined);
    const taken = light * (1 - (found.bright ?? Number.NaN)) + flow;
    const sent = givenOff(found.radiant ?? Number.NaN);
    near(sent, taken, 1e-9, `${JSON.stringify(bars)} under ${light} W/m²`);
    assert.ok(found.heat > (found.radiant ?? 0), `${found.heat} over ${found.radiant}`);
  }
  const deep = under(461, SUN, { water: 1e5 }, EARTH_PULL, passing(0.1));
  assert.ok(deep.heat > 3000 && givenOff(deep.radiant ?? 0) < 400, `${deep.heat} ${deep.radiant}`);
});

test("steam over a ground a blow melted sends out no less than the light that would keep it aloft, however little its star gives: warmth.md", () => {
  const melted = { rock: 3000, own: 0, still: 0, stir: 0, lid: 0 };
  const beneath: Beneath = { ...melted, least: { store: 1, under: () => 3000 } };
  for (const bars of [270, 1e4, 1e6]) {
    const keeps = condensesUnder(EARTH_PULL, FLAT, SUN, bars * BAR);
    for (const share of [0.1, 0.5, 0.9]) {
      const light = (share * keeps) / 4;
      const found = under(light, SUN, { water: bars }, EARTH_PULL, beneath);
      const sent = givenOff(found.radiant ?? Number.NaN);
      const least = (keeps / 4) * (1 - (found.bright ?? Number.NaN));
      const told = `${bars} bar under ${light} W/m²: ${sent} of ${least} W/m²`;
      assert.ok(found.heat >= 3000 && sent > 0.99 * least, told);
    }
  }
});

test("the ground lies where what passes its rock is what its steam lets through", () => {
  const lidded: Beneath = { rock: 1900, own: 0.05, still: 1e-6, stir: 2e-3, lid: 0.5 };
  const carried: Beneath = { rock: 1e6, own: 0.55, still: 0, stir: 0, lid: 0 };
  for (const bars of [30, 100, 300, 700]) {
    const ground = deepGround(1300, lidded, bars * BAR, EARTH_PULL);
    const steady = deepGround(1300, carried, bars * BAR, EARTH_PULL);
    assert.ok(Math.abs(ground / steady - 1) < 1e-5, `${bars} bar, ${ground} and ${steady}`);
  }
});

test("the ground under steam on a still lid lies where what the top of the lid gives at that ground is what the steam lets through", () => {
  const crown = { heat: 1750, leads: 2e-3 };
  const lidded: Beneath = { rock: 1900, own: 0.05, still: 0, stir: 0, lid: 0, crown };
  for (const bars of [30, 100, 300, 700]) {
    const ground = deepGround(1300, lidded, bars * BAR, EARTH_PULL);
    const given = 0.05 + crown.leads * (crown.heat - ground);
    const carried: Beneath = { rock: 1e6, own: given, still: 0, stir: 0, lid: 0 };
    const steady = deepGround(1300, carried, bars * BAR, EARTH_PULL);
    assert.ok(
      given > 0 && Math.abs(ground / steady - 1) < 1e-5,
      `${bars} bar, ${ground} and ${steady}`,
    );
  }
});

test("water on its adiabats holds the heat its entropy gives it", () => {
  const published: [number, number, number, number][] = [
    [2.7e7, 289, 614, 1.448e6],
    [1e9, 398, 1585, 3.706e6],
    [1e10, 642, 2242, 5.133e6],
    [1e10, 1141, 2802, 5.07e6],
  ];
  for (const [pressure, cold, warm, heat] of published) {
    const held = (waterHeld(pressure, warm) - waterHeld(pressure, cold)) / pressure;
    assert.ok(Math.abs(held / heat - 1) < 0.02, `${pressure} Pa, ${held}`);
  }
});

test("deep steam cools in the time Kite and Ford give it, by what it sends out over its light", () => {
  for (const bars of [10000, 30000, 100000]) {
    const steam = bars * BAR;
    const [hot, cold] = [rockHeatAt(2000, steam), condensedFoot(steam)];
    let years = 1e3;
    while (
      warmedGround(400, DEAD, steam, EARTH_PULL, lagged(bars, hot, years), -80) >
      1.001 * cold
    ) {
      years *= 1.05;
    }
    assert.ok(years > 6e4 && years < 1e6, `${bars} bar, ${years} years`);
  }
  const ocean = 1e8 * EARTH_PULL;
  const warmed = warmedGround(1000, DEAD, ocean, EARTH_PULL, lagged(ocean / BAR, 350, 1e5), 10);
  assert.ok(warmed < 450, `100 km of ocean under 10 W/m² more than it can send out ${warmed}`);
});

test("a cold ground takes heat through still steam about as fast as a column lets it down", () => {
  const columns: [number, number, number, number][] = [
    [10, 988, 400, 23],
    [100, 1324, 400, 2.2],
    [270, 1323, 400, 0.79],
    [100, 1544, 400, 8.1],
    [100, 684, 400, 0.083],
    [270, 1323, 1230, 0.275],
  ];
  for (const [bars, lit, ground, down] of columns) {
    const sunk = -letThrough(lit, ground, bars * BAR, EARTH_PULL);
    assert.ok(sunk > down / 3 && sunk < 3.1 * down, `${bars} bar, ${sunk} of ${down}`);
  }
  const after = (bars: number, years: number) => {
    const from = footOf(bars * BAR, 350);
    return warmedGround(1300, DEAD, bars * BAR, EARTH_PULL, lagged(bars, from, years), 1e9);
  };
  assert.ok(after(100, 1e6) > 1299 && after(270, 1e7) > 1299);
  assert.ok(after(3000, 1e6) < 400 && after(10000, 1e9) < 500, `${after(10000, 1e9)}`);
});

test("water under steam gains the heat that passes into it, however the time is cut", () => {
  const beneath: Beneath = { rock: 1900, own: 0.05, still: 1e-6, stir: 2e-3, lid: 0.2 };
  for (const [bars, from] of [
    [300, 500],
    [3000, 500],
    [30000, 800],
    [30000, 2200],
    [300000, 700],
  ]) {
    const steam = bars * BAR;
    const end = deepGround(1300, beneath, steam, EARTH_PULL);
    const warmed = (ground: number, years: number) =>
      warmedGround(1300, beneath, steam, EARTH_PULL, lagged(bars, ground, years), 1e9);
    assert.equal(warmed(from, 0), from);
    assert.ok(Math.abs(warmed(from, 1e15) - end) < 1e-3 * end, `${bars} bar at last`);
    for (const years of [1e5, 1e7, 3e8]) {
      const whole = warmed(from, years);
      const cut = warmed(warmed(from, 0.3 * years), 0.7 * years);
      assert.ok(Math.abs(whole / cut - 1) < 2e-3, `${bars} bar, ${years}, ${whole} and ${cut}`);
      assert.ok((whole - from) * (end - from) >= 0 && (end - whole) * (end - from) >= -1e-3);
    }
    let ground = from;
    let given = 0;
    const span = (bars / 300) * 2e4 * WARM_YEAR;
    for (let step = 0; step < 400; step++) {
      const rock = rockHeatAt(beneath.rock, steam);
      const passed = ground < rock ? passedAt(beneath, rock, ground) : 0;
      given += ((passed - letThrough(1300, ground, steam, EARTH_PULL)) * span) / 400;
      const lag = { ...lagged(bars, from, 0), span: ((step + 1) * span) / 400 };
      ground = warmedGround(1300, beneath, steam, EARTH_PULL, lag, 1e9);
    }
    const gained = (waterHeld(steam, ground) - waterHeld(steam, from)) / EARTH_PULL;
    assert.ok(Math.abs(gained / given - 1) < 0.02, `${bars} bar, ${gained} of ${given}`);
  }
});

test("a ground too cold for the table of water under steam stays as warm as it is while no time passes", () => {
  const beneath: Beneath = { rock: 1900, own: 0.05, still: 1e-6, stir: 2e-3, lid: 0.2 };
  for (const steam of [1, 1e3, 1e5]) {
    for (const from of [100, 160, 190]) {
      assert.equal(waterHeld(steam, from), 0, `${steam} Pa over ${from} K`);
      const lag = { ground: from, span: 0, mass: 1, limit: 0 };
      assert.equal(warmedGround(427, beneath, steam, EARTH_PULL, lag, 1e9), from);
    }
  }
});

const ALL_STEAM = 0.99;
const THIN_REST = 0.01;
const ROCK_LEADS = 4.2;
const ROCK_HOLDS = 1265 * 3300;

const jumpsOf = (steps: Surface[]) =>
  steps.slice(1).map(({ heat }, at) => ({
    from: steps[at].since,
    by: heat - steps[at].heat,
  }));

const rockGivesBack = (steps: Surface[]): number => {
  const until = steps[steps.length - 1].since;
  return jumpsOf(steps).reduce(
    (sum, { from, by }) =>
      sum - by * Math.sqrt((ROCK_LEADS * ROCK_HOLDS) / (Math.PI * (until - from))),
    0,
  );
};

const THIN_BOILED = [
  {
    told: "11 bar of steam alone",
    world: { suns: 2.5, age: 0.9 * GIGAYEAR, orbit: 24, earths: 0.1, water: 1e-4, carbon: 1e-6 },
    boilings: 1,
  },
  {
    told: "3 bar and as much carbon dioxide",
    world: { suns: 2.5, age: 0.9 * GIGAYEAR, orbit: 30, earths: 0.23, water: 1.6e-5, carbon: 3 },
    boilings: 1,
  },
  {
    told: "a fifth of a bar",
    world: { suns: 2.5, age: 0.9 * GIGAYEAR, orbit: 24, earths: 0.1, water: 2e-6, carbon: 1 },
    boilings: 1,
  },
  {
    told: "3 bar twice, as its star dims and swells again",
    world: { suns: 1.6, age: 3 * GIGAYEAR, orbit: 30, earths: 0.23, water: 1.6e-5, carbon: 3 },
    boilings: 2,
  },
];

test("a given icy world whose giant star boils all its water to thin steam keeps it aloft from the first step that has it so until that star dims, and has its ground at each within 1 percent of its heat at rest under its own air and light over a half space of rock that held its grounds before, each time it boils", async (t) => {
  for (const { told, world, boilings } of THIN_BOILED) {
    for (const detail of [1, 4]) {
      await t.test(`${told}, at detail ${detail}`, () => {
        const { mass, radius, vent } = probeOf({
          ...world,
          marked: true,
          living: () => null,
          detail,
        });
        const pull = gravityOf(mass, radius);
        const past = vent?.past ?? [];
        const steamed = past.map(
          (step) => step.since > 0.5 * GIGAYEAR && steamOf(step) > 0.1 * BAR,
        );
        const firsts = past.flatMap((_, at) => (steamed[at] && !steamed[at - 1] ? [at] : []));
        assert.equal(firsts.length, boilings);
        for (const first of firsts) {
          const ended = steamed.indexOf(false, first);
          assert.ok(first > 0 && ended > first + 1, `${first} ${ended} of ${past.length}`);
          const frozen = past.findLastIndex(({ ice }, at) => at < first && ice > 0);
          assert.ok(frozen > 0 && past.slice(frozen, first).every(({ sea }) => !sea));
          assert.ok(past[ended].heat < 200, `${past[ended].heat} K`);
          for (const [at, step] of past.slice(first, ended).entries()) {
            const { since, heat, air, gases, light, hue } = step;
            assert.ok(gases !== undefined && light !== undefined && hue !== undefined);
            const aloft = (steamOf(step) * 4 * Math.PI * radius ** 2) / pull / step.water;
            const given = Math.max(0, rockGivesBack(past.slice(first - 1, first + at + 1)));
            const rest = climateOf({
              beneath: { ...DEAD, rock: 1e4, own: given },
              glow: 4 * Math.PI * light,
              distance: 1,
              pull,
              hue,
              stock: gases.map((share) => share * air),
              pool: 0,
              frozen: false,
              boil: 0,
              well: pull * radius,
            }).heat;
            const read = `${since / GIGAYEAR}: ${heat} K, at rest ${rest} K, ${aloft} of the water aloft under ${steamOf(step) / BAR} bar`;
            assert.ok(aloft > ALL_STEAM && steamOf(step) < 100 * BAR, read);
            assert.ok(Math.abs(heat / rest - 1) < THIN_REST, read);
          }
        }
      });
    }
  }
});

const FROZEN_MELT = 1e-3;
const SENT_BACK = 0.3;

test("the last magma ocean of a given cold Earth lifts its ice as steam that its star does not keep aloft, its ground stands at the melting point of its rock as that ocean freezes, and it is ice again at the next step, after longer than its steam takes to cool, at detail 1 and 4", () => {
  for (const detail of [1, 4]) {
    const { mass, radius, vent } = probeOf({
      suns: 0.75,
      age: 0.2 * GIGAYEAR,
      orbit: 1.6,
      earths: 1,
      water: 1e-5,
      whole: 0.08 * GIGAYEAR,
      marked: true,
      living: () => null,
      detail,
    });
    const past = vent?.past ?? [];
    const steamed = past.flatMap((step, at) => (steamOf(step) > BAR ? [at] : []));
    const [first, last] = [steamed[0] ?? 0, steamed.at(-1) ?? 0];
    assert.ok(first > 0 && last === first + steamed.length - 1, `steam at steps ${steamed}`);
    const [before, molten, after] = [past[first - 1], past[last], past[last + 1]];
    assert.ok(before.ice > 0 && !before.sea && after.ice > 0 && !after.sea);
    assert.ok(molten.light !== undefined && molten.hue !== undefined);
    const lacked = condensesAt(mass, radius, molten.hue) - molten.light;
    assert.ok(lacked > 0, `${lacked} W/m² under the light that keeps steam aloft`);
    const melts = meltingAt(molten.air, steamOf(molten));
    assert.ok(Math.abs(molten.heat / melts - 1) < FROZEN_MELT, `${molten.heat} K of ${melts}`);
    const owed = owedBy(steamOf(molten), molten.heat, gravityOf(mass, radius));
    const cooled = owed / (((1 - SENT_BACK) * lacked) / 4);
    const passed = after.since - molten.since;
    assert.ok(passed > cooled, `${passed / YEAR} years, and ${cooled / YEAR} to cool`);
  }
});

const DRIED = [
  { earths: 0.9, orbit: 0.15, water: 6e-3 },
  { earths: 0.9, orbit: 0.2, water: 4e-3 },
  { earths: 2, orbit: 0.15, water: 2e-3 },
];

const driedOf = (given: (typeof DRIED)[number], detail: number) => {
  const hoards: Hoard[] = [];
  const audit = (hoard: Hoard) => {
    hoards.push({ ...hoard });
  };
  audits.push(audit);
  try {
    const made = probeOf({
      ...given,
      suns: 1,
      age: 0.2 * GIGAYEAR,
      whole: 0.03 * GIGAYEAR,
      tied: true,
      marked: true,
      living: () => null,
      detail,
    });
    return { past: made.vent?.past ?? [], frozen: made.whole?.frozen ?? Number.NaN, hoards };
  } finally {
    audits.splice(audits.indexOf(audit), 1);
  }
};

test("the magma ocean of a given hot planet ends within a step, as its steam grows too thin to hold its ground molten, at one hour at detail 1, 2 and 4: steam.md", () => {
  for (const given of DRIED) {
    const label = JSON.stringify(given);
    const [coarse, ...finer] = [1, 2, 4].map((detail) => driedOf(given, detail));
    for (const { frozen } of finer) {
      const apart = Math.abs(frozen / coarse.frozen - 1);
      assert.ok(apart < 0.01, `${label}: ${frozen / GIGAYEAR} and ${coarse.frozen / GIGAYEAR}`);
    }
    for (const { past, frozen } of [coarse, ...finer]) {
      const at = past.findIndex(({ since }) => Math.abs(since / frozen - 1) < 1e-9);
      const [before, freezing, after] = past.slice(at - 1, at + 2);
      const heats = `${label}: ${before.heat}, ${freezing.heat}, ${after.heat} K`;
      assert.ok(before.heat > freezing.heat && freezing.heat > after.heat, heats);
      const most = Math.max(...past.map(steamOf));
      assert.ok(steamOf(freezing) < 0.03 * most, `${steamOf(freezing) / BAR} of ${most / BAR} bar`);
      assert.equal(past.filter(({ since }) => Math.abs(since / frozen - 1) < 1e-9).length, 1);
    }
  }
});

test("over its last magma ocean a given hot planet holds the carbon dioxide its melt does not, more as the melt freezes, loses it with its steam and keeps count of all of it: carbon.md C2", () => {
  for (const given of DRIED) {
    const label = JSON.stringify(given);
    const { past, frozen, hoards } = driedOf(given, 2);
    const molten = hoards.filter(({ time }) => time > 0.03 * GIGAYEAR && time <= frozen);
    const aloft = molten.map(({ surface, mantle }) => surface / (surface + mantle));
    const [first, last] = [aloft[0], aloft[aloft.length - 1]];
    assert.ok(aloft.length > 4 && first > 0.6 && first < 0.8, `${label}: ${aloft}`);
    assert.ok(last > first + 0.1 && last < 0.95, `${label}: ${aloft}`);
    aloft.slice(1).forEach((share, at) => {
      assert.ok(share > aloft[at] - 1e-3, `${label}: ${aloft}`);
    });
    assert.ok(molten[molten.length - 1].fled > 0.3 * molten[0].gathered, label);
    for (const hoard of hoards) {
      const { mantle, crust, store, surface, fled, organic, methane, gathered } = hoard;
      const held = mantle + crust + store + surface + fled + organic + methane;
      assert.ok(Math.abs(held / gathered - 1) < 1e-9, `${label}: ${held} of ${gathered} mol`);
    }
    const dioxide = ({ gases = [], air }: Surface) => shareOf({ gases }, "carbon dioxide") * air;
    const thick = past.filter(({ since }) => since > 0.03 * GIGAYEAR && since < frozen);
    assert.ok(
      thick.every((step) => dioxide(step) > 10 * BAR),
      label,
    );
  }
});

const RAINED_FROM_STEAM = [
  { suns: 0.3, orbit: 0.12, earths: 1 },
  { suns: 0.3, orbit: 0.12, earths: 2 },
  { suns: 0.5, orbit: 0.25, earths: 1 },
].flatMap((world) => [0.005, 0.02].map((kept) => ({ ...world, kept })));

const COLUMN_TAKES = 0.15;
const halfDigit = (heat: number) => 0.5 * 10 ** (Math.floor(Math.log10(heat)) - (TRIM_DIGITS - 1));

test("steam outlasts its light by the time its water takes to give back its heat", async (t) => {
  for (const bars of [10000, 30000, 100000]) {
    const steam = bars * BAR;
    const owed = owedBy(steam, rockHeatAt(2000, steam), EARTH_PULL);
    const years = owed / 80 / WARM_YEAR;
    assert.ok(years > 6e4 && years < 1e6, `${bars} bar, ${years} years`);
  }
  for (const world of RAINED_FROM_STEAM) {
    const { suns, orbit, earths, kept } = world;
    const label = `${earths} Earths, ${kept} of it water, at ${orbit} AU from ${suns} Suns`;
    await t.test(label, () => {
      const kindAt = (age: number) => classOf(probeOf({ ...world, age }));
      const past = probeOf({ ...world, age: 12 * GIGAYEAR }).vent?.past ?? [];
      const sea = past.findIndex(
        (step, at) => at > 1 && step.sea && steamy(past[at - 1]) && steamy(past[at - 2]),
      );
      assert.ok(sea > 1, `${label} never rains out of its steam`);
      const [steaming, last, rained] = past.slice(sea - 2, sea + 1).map(({ since }) => since);
      assert.equal(kindAt(steaming), "steam world", `${label} at ${steaming / GIGAYEAR}`);
      assert.equal(kindAt(last), "steam world", `${label} at ${last / GIGAYEAR}`);
      const kind = kindAt(rained);
      const seas = ["sea world", "ocean world"];
      assert.ok(seas.includes(kind), `${label} at ${rained / GIGAYEAR}: ${kind}`);
    });
  }
});

test("a body read over its magma ocean is steam, whatever the last bit of the light it is read under", () => {
  const born = 1e7 * YEAR;
  const reads = [1.01, 1.02, 1.05, 1.1, 1.2].flatMap((share) =>
    [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((ulps) => {
      const age = share * born;
      const orbit = 0.93 * (1 + ulps * Number.EPSILON);
      const physics = probeOf({ suns: 1, earths: 1, water: 1e-3, lent: 3, born, age, orbit });
      return { physics, label: `${age / (1e6 * YEAR)} million years, ${ulps} ulps out` };
    }),
  );
  for (const { physics, label } of reads) {
    assert.ok((physics.whole?.frozen ?? 0) > physics.age, label);
    assert.equal(classOf(physics), "steam world", `${label}: ${physics.heat} K`);
  }
  const back = ({ orbit, light }: Physics) =>
    lightAt(4 * Math.PI * Real.pow(orbit, 2) * light, orbit);
  assert.ok(reads.some(({ physics }) => back(physics) < physics.light));
});

const steamOf = ({ air, gases }: Surface) => (gases?.[GASES.indexOf("water")] ?? 0) * air;

function columnOf(physics: Physics, steps: Surface[]): { gained: number; given: number } {
  const dry = 1 - physics.ice;
  const shares = { iron: physics.iron / dry, rock: physics.rock / dry, ice: 0, gas: 0 };
  const face = 4 * Math.PI * radiusOf(physics.mass * dry, shares) ** 2;
  let gained = 0;
  let given = 0;
  for (let at = 1; at < steps.length; at++) {
    const [before, now] = [steps[at - 1], steps[at]];
    const steam = steamOf(now);
    const from = footOf(steam, before.heat, steamOf(before));
    const heat = (waterHeld(steam, now.heat) - waterHeld(steam, from)) / steam;
    gained += (heat * now.water) / face;
    given += (now.flow ?? 0) * (now.since - before.since);
  }
  return { gained, given };
}

const boiledLate = (age: number, detail: number) =>
  probeOf({
    suns: 2.5,
    age: age * GIGAYEAR,
    orbit: 24,
    earths: 0.1,
    water: 0.3,
    marked: true,
    living: () => null,
    detail,
  });

test("deep water under steam keeps the same share of what its rock gives however finely its past is cut, within a tenth", () => {
  const kept = [1, 2, 4, 8].map((detail) => {
    const physics = boiledLate(0.9, detail);
    const steps = (physics.vent?.past ?? []).filter(
      (step) => step.since > 0.5 * GIGAYEAR && steamOf(step) > 1e4 * BAR,
    );
    assert.ok(steps.length > 8 * detail, `${steps.length} steps at detail ${detail}`);
    const { gained, given } = columnOf(physics, steps);
    return gained / given;
  });
  assert.ok(Math.min(...kept) > 0.9 * Math.max(...kept), `${kept}`);
});

test("deep water keeps one past read at two ages while the steam lies over it", () => {
  for (const detail of [1, 8]) {
    const [early, late] = [0.7045, 0.7085].map(
      (age) => boiledLate(age, detail).vent?.past.slice(0, -1) ?? [],
    );
    const steamed = early.filter((step) => steamOf(step) > 1e4 * BAR);
    assert.ok(steamed.length > 5 * detail, `${steamed.length} steps at detail ${detail}`);
    assert.deepEqual(late.slice(0, early.length), early);
  }
});

const boiledDeep = (carbon: number, detail: number, age = 0.9 * GIGAYEAR) =>
  probeOf({
    suns: 2.5,
    age,
    orbit: 24,
    earths: 0.26,
    water: 0.1,
    carbon,
    marked: true,
    living: () => null,
    detail,
  });

const FLOW_LATE =
  "in the third step of its steam the water takes 1.9·10^11 J/m² where the rock is told to give 1.2, as its heat comes back from none under ground that has just warmed by 220 K: issue #667, steam.md";

const DEEP_BOILED = [
  { carbon: 1e-6, told: "with next to no carbon it goes from ice to steam", opens: false },
  { carbon: 1e-4, told: "with a little carbon a cool sea opens first", opens: true },
  { carbon: 1e-2, told: "with much carbon a hot sea opens first", opens: true },
];

test("a given icy world its giant star boils keeps its deep water cold, whether its ice goes straight to steam or a sea opens first, by the heat its rock gives in a step, some of which is told a step late (issue #667)", async (t) => {
  for (const { carbon, told, opens } of DEEP_BOILED) {
    for (const detail of [1, 4]) {
      await t.test(`${told}, at detail ${detail}`, () => {
        const physics = boiledDeep(carbon, detail);
        const past = physics.vent?.past ?? [];
        const first = past.findIndex(
          (step) => step.since > 0.5 * GIGAYEAR && steamOf(step) > 1e4 * BAR,
        );
        const ended = past.findIndex((step, at) => at > first && steamOf(step) < 1e4 * BAR);
        assert.ok(first > 0 && ended > first + 8, `${first} ${ended} of ${past.length}`);
        const iced = past.findLastIndex(({ sea, ice }, at) => at < first && !sea && ice === 1);
        const between = past.slice(iced + 1, first).map(({ sea, ice }) => (sea ? "sea" : ice));
        assert.ok(iced >= 0, "never whole under ice");
        assert.equal(past[first - 1].sea, opens, `${between}`);
        assert.ok(opens || between.length === 0, `${between}`);
        assert.ok(past[ended].ice === 1 && past[ended].heat < 200, `${past[ended].heat} K`);
        const [boiled, steaming] = [past[first].since, past[ended - 1].since];
        for (const share of [0.125, 0.375, 0.875]) {
          const age = boiled + share * (steaming - boiled);
          assert.equal(
            classOf(boiledDeep(carbon, detail, age)),
            "steam world",
            `${age / GIGAYEAR}`,
          );
        }
      });
      const heated = `${told}, at detail ${detail}: it takes no more heat than its rock gives`;
      const late = carbon === 1e-6 && detail === 1;
      await t.test(heated, late ? { todo: FLOW_LATE } : {}, () => {
        const physics = boiledDeep(carbon, detail);
        const past = physics.vent?.past ?? [];
        const first = past.findIndex(
          (step) => step.since > 0.5 * GIGAYEAR && steamOf(step) > 1e4 * BAR,
        );
        const ended = past.findIndex((step, at) => at > first && steamOf(step) < 1e4 * BAR);
        const dry = 1 - physics.ice;
        const shares = { iron: physics.iron / dry, rock: physics.rock / dry, ice: 0, gas: 0 };
        const face = 4 * Math.PI * radiusOf(physics.mass * dry, shares) ** 2;
        const pull = gravityOf(physics.mass, physics.radius);
        for (let at = first; at < ended; at++) {
          const [before, now] = [past[at - 1], past[at]];
          const steam = steamOf(now);
          const from =
            before.sea || at > first
              ? footOf(steam, Math.max(before.heat, LYING_HEAT), steamOf(before))
              : footOf(steam, Math.max(before.heat, LYING_HEAT));
          assert.ok(now.light !== undefined && now.hue !== undefined);
          const lit = steamedGround(
            now.light,
            steamTipping(physics.mass, physics.radius, now.hue),
            steam,
          );
          const [least, most] = [now.heat - halfDigit(now.heat), from + halfDigit(from)];
          const gained =
            ((waterHeld(steam, least) - waterHeld(steam, most)) / steam) * (now.water / face);
          const down = Math.max(0, -letThrough(lit, from, steam, pull));
          const late = at + 1 < ended ? (past[at + 1].flow ?? 0) : 0;
          const given = (Math.max(now.flow ?? 0, late) + down) * (now.since - before.since);
          const read = `at ${now.since / GIGAYEAR}: ${now.heat} K from ${from} K under ${lit} K`;
          assert.ok(now.heat < lit, read);
          assert.ok(
            gained <= (1 + COLUMN_TAKES) * given,
            `${read}, took ${gained} of ${given} J/m²`,
          );
        }
      });
    }
  }
});

test("a small icy world its star boils late reads, as its steam begins and as it ends, what its past has there", async (t) => {
  const past = (boiledLate(0.9, 1).vent?.past ?? []).filter(({ since }) => since > 0.5 * GIGAYEAR);
  const boiled = past.findIndex((step) => steamOf(step) > 1e4 * BAR);
  const ended = past.findIndex((step, at) => at > boiled && steamOf(step) < 1e4 * BAR);
  assert.ok(boiled > 0 && ended > boiled + 4, `${boiled} ${ended} of ${past.length}`);
  assert.ok(past[boiled - 1].sea && past[ended].ice === 1, `${past[boiled - 1].heat} K`);
  await t.test(
    "it is no steam world a ten-thousandth of its age before its past boils",
    {
      todo: "a given body of 0.1 Earths, three tenths of it water, 24 AU from a star of 2.5 Suns, boils in its past at 0.699715 billion years, after a sea at 0.699430, while read at 0.699645 it is a steam world of 682 K: issue #458, steam.md",
    },
    () => {
      const age = (past[boiled].since / GIGAYEAR) * (1 - 1e-4);
      assert.notEqual(classOf(boiledLate(age, 1)), "steam world", `${age}`);
    },
  );
  await t.test("it is a steam world at the last step of its past that has steam", () => {
    const age = past[ended - 1].since / GIGAYEAR;
    assert.equal(classOf(boiledLate(age, 1)), "steam world", `${age}`);
  });
});

const RAN_LATE = [0.2, 0.26, 0.33].flatMap((earths) =>
  [0.02, 0.03, 0.04, 0.05, 0.06, 0.07, 0.08].map((water) => ({
    earths,
    water,
    label: `${earths} Earths, ${water} of it water`,
  })),
);
const RUN_AWAY = 0.575 * GIGAYEAR;

const ranLate = () =>
  RAN_LATE.map(({ earths, water, label }) => {
    const physics = probeOf({
      suns: 2.5,
      age: RUN_AWAY,
      orbit: 6.4,
      earths,
      water,
      marked: true,
      living: () => null,
    });
    const past = physics.vent?.past ?? [];
    const since = past.findLastIndex(({ sea }) => sea);
    assert.ok(since > 0, `${label}: no sea`);
    const [sea, ...later] = past.slice(since);
    const steps = later.slice(0, -1);
    assert.ok(
      past.slice(0, since).some(({ ice }) => ice === 1),
      `${label}: never frozen`,
    );
    assert.ok(sea.since > 0.5 * GIGAYEAR, `${label}: ${sea.since / GIGAYEAR}`);
    assert.ok(steps.every((step) => steamOf(step) > 1e3 * BAR));
    const melted = physics.vent?.molten?.to ?? 0;
    const frozen = past.findLastIndex((step, at) => at < since && !step.sea);
    const cool = past.findLastIndex((step, at) => at < since && steamOf(step) < BAR);
    const lain = past[cool]?.sea === true ? cool : frozen + 1;
    assert.ok(
      lain > 0 && past[lain].sea === true && (lain === cool || past[lain - 1].since <= melted),
      `${label}: no sea since it was last cool or molten`,
    );
    return { label, physics, sea, seas: past.slice(lain, since + 1), steps, next: later.at(-1) };
  });

const rockGave = (steps: Surface[], next: Surface | undefined): [least: number, most: number] => {
  const late = [...steps, ...(next === undefined ? [] : [next])];
  const sums: [number, number] = [0, 0];
  for (let at = 1; at < steps.length; at++) {
    const span = steps[at].since - steps[at - 1].since;
    const flows = late.slice(at, at + 2).map(({ flow }) => flow ?? 0);
    sums[0] += steps[at].heat === steps[at - 1].heat ? 0 : Math.min(...flows) * span;
    sums[1] += Math.max(...flows) * span;
  }
  return sums;
};

test("no world that ran away after it froze has its last sea past the critical point of water", () => {
  const hot = ranLate().filter(({ sea }) => sea.heat >= WATER_CRITICAL[0]);
  const told = hot.map(({ label, sea }) => `${label}: ${sea.heat} K`);
  assert.equal(hot.length, 0, `${hot.length} of ${RAN_LATE.length}: ${told.join("; ")}`);
});

test("the deep water of a world that ran away after it froze begins no warmer than its last sea and the heat of that step make it and has gained no more than its rock gave since its last cool one, and gains under its steam what the rock gives, some of which is told a step late (issue #667), but while it rests as warm as its rock", async (t) => {
  for (const { label, physics, sea, seas, steps, next } of ranLate()) {
    await t.test(label, () => {
      assert.ok(steps.length > 4, `${steps.length} steps`);
      const [first] = steps;
      const steam = steamOf(first);
      const [coolest, hottest] = [seas[0], sea].map(({ heat }) => seaFoot(steam, heat));
      const begun = `${first.heat} K, of ${coolest} to ${hottest}`;
      const face = 4 * Math.PI * physics.radius ** 2;
      const least = waterHeld(steam, first.heat - halfDigit(first.heat));
      const over = ((least - waterHeld(steam, hottest)) / steam) * (first.water / face);
      const [, arising] = rockGave([sea, first], steps[1]);
      assert.ok(first.heat > coolest && over < (1 + COLUMN_TAKES) * arising, begun);
      const soaked = ((least - waterHeld(steam, coolest)) / steam) * (first.water / face);
      const [, sent] = rockGave([...seas, first], steps[1]);
      assert.ok(soaked < (1 + COLUMN_TAKES) * sent, `${soaked} of ${sent} at first`);
      const { gained } = columnOf(physics, steps);
      const [low, high] = rockGave(steps, next);
      const gave = `${gained} of ${low} to ${high}`;
      assert.ok(gained > (1 - COLUMN_TAKES) * low && gained < (1 + COLUMN_TAKES) * high, gave);
    });
  }
});

test("a step of the past of a steam world is what the world read at that time is", async (t) => {
  for (const world of [...STEAM_STANDING, ...STEAM_YOUNG]) {
    const { label } = world;
    await t.test(label, () => {
      const { physics } = planetOf(laidAs(world));
      assert.equal(classOf(physics), "steam world", label);
      const steps = (physics.vent?.past ?? []).filter(steamy);
      assert.ok(steps.length > 0, `${label} has no step of steam`);
      const step = steps[Math.floor(steps.length / 2)];
      const { physics: read } = planetOf(laidAs(world, step.since));
      const said = `${label} ${step.heat} ${read.heat}, ${step.air} ${read.air}`;
      assert.ok(Math.abs(read.heat / step.heat - 1) < 2e-3, said);
      assert.ok(Math.abs(read.air / step.air - 1) < 5e-3, said);
    });
  }
});

const RAN_AWAY = [
  { suns: 2.5, orbit: 6.3, earths: 0.33, water: 0.02 },
  { suns: 2.5, orbit: 6.3, earths: 0.33, water: 0.015 },
  { suns: 2.5, orbit: 6.3, earths: 0.28, water: 0.02 },
  { suns: 2.5, orbit: 6.3, earths: 0.4, water: 0.02 },
  { suns: 1.56, orbit: 2.2, earths: 0.0566, water: 0.0514 },
  { suns: 1.56, orbit: 2.52, earths: 0.2, water: 0.0514 },
];

test("the ground of a world that ran away warms at each read as its star brightens, as long as its steam stays, and melts only late: steam-ground.md", async (t) => {
  let stayed = 0;
  for (const { suns, orbit, earths, water } of RAN_AWAY) {
    await t.test(`${earths} Earths, ${water} of it water, at ${orbit} AU from ${suns} Suns`, () => {
      const readAt = (age: number) =>
        probeOf({ suns, age, orbit, earths, water, marked: true, living: () => null });
      const melting = meltingIn(readAt(12 * GIGAYEAR));
      assert.ok(melting !== null, "it melts over a solid ground");
      assert.ok(steamy(melting.solid), "its ground is solid under steam before it melts");
      const [before, after] = [melting.solid.since, melting.molten.since];
      const ages = [0, 0.25, 0.5, 0.75, 1].map((share) => before + share * (after - before));
      const grounds = ages.map(readAt);
      assert.ok(moltenOf(grounds[0]) === 0, `${grounds[0].heat}`);
      const steams = grounds.map(({ air, gases }) => air * shareOf({ gases }, "water"));
      const stays = steams.map((steam, at) => at > 0 && steam > 0.99 * steams[at - 1]);
      for (let at = 1; at < grounds.length; at++) {
        if (stays[at]) {
          stayed++;
          assert.ok(grounds[at].heat > grounds[at - 1].heat, `${ages[at]}: ${grounds[at].heat}`);
        }
      }
      assert.ok(moltenOf(grounds[grounds.length - 1]) > 0.5, `${grounds[grounds.length - 1].heat}`);
    });
  }
  assert.ok(stayed > 0, "no world keeps its steam from one read to the next");
});

function sea(light: number, bars: Partial<Record<Gas, number>>, hue = SUN_HEAT) {
  const stock = Object.entries({ ...bars, water: 260 }).map(([gas, bar]) => [gas, bar * BAR]);
  return climateOf({
    glow: SUN_GLOW,
    distance: ASTRONOMICAL_UNIT / Math.sqrt(light),
    pull: EARTH_PULL,
    hue,
    stock: stocked(Object.fromEntries(stock)),
    pool: BAR,
    frozen: false,
  });
}

test("thick carbon dioxide over a sea warms it as the cloudless models find", () => {
  const thick: [bars: number, kasting: number, ramirez: number][] = [
    [1, 351, 356],
    [2, 361, 364],
    [5, 379, 385],
    [10, 398, 406],
    [20, 423, 430],
    [50, 467, 469],
  ];
  for (const [bars, kasting, ramirez] of thick) {
    const found = sea(1, { nitrogen: 0.8, "carbon dioxide": bars });
    near(found.heat, (kasting + ramirez) / 2, 0.04, `${bars} bar`);
  }
  const bright = (bars: number) => sea(1, { nitrogen: 0.8, "carbon dioxide": bars }).bright ?? 1;
  assert.ok(bright(50) < 0.5, `${bright(50)} of the light where Kasting sends back 0.37`);
  assert.ok(bright(50) > bright(10) && bright(10) > bright(1));
});

test("the most carbon dioxide can do keeps a cold sea where Kopparapu and others find", () => {
  const edges: [hue: number, light: number, share: number][] = [
    [SUN_HEAT, 0.356, 0.03],
    [4600, 0.29, 0.03],
    [3400, 0.244, 0.05],
    [7200, 0.436, 0.1],
  ];
  for (const [hue, light, share] of edges) {
    const warmest = (at: number) =>
      Math.max(
        ...Array.from(
          { length: 25 },
          (_, step) =>
            sea(at, { nitrogen: 1, "carbon dioxide": 0.5 * 70 ** (step / 24) }, hue).heat,
        ),
      );
    let low = 0.15;
    let high = 0.7;
    for (let halving = 0; halving < 16; halving++) {
      const middle = (low + high) / 2;
      if (warmest(middle) > 273) {
        high = middle;
      } else {
        low = middle;
      }
    }
    near(high, light, share, `${hue} K`);
  }
});

test("more air warms a sea less and less, between the models that disagree on it", () => {
  const thicker = (times: number) =>
    sea(1, { nitrogen: 0.78 * times, oxygen: 0.21 * times, "carbon dioxide": 4.2e-4 * times }).heat;
  const now = thicker(1);
  near(now, 288, 0.002, "the Earth");
  const ten = thicker(10) - now;
  assert.ok(ten > 1 && ten < 30, `Keles +1 and Paradise +25 at ten times: ${ten}`);
  const thirty = thicker(30) - now;
  assert.ok(thirty < 1.5 * ten, `thirty times ${thirty} for ${ten} at ten`);
  const cold = (times: number) => sea(0.8, { nitrogen: 0.78 * times, oxygen: 0.21 }).heat;
  assert.ok(cold(2) > cold(1) && cold(3) > cold(2));
});

const dry = (light: number, hue: number, bars: Partial<Record<Gas, number>>, pull = EARTH_PULL) => {
  const stock = Object.entries(bars).map(([gas, bar]) => [gas, bar * BAR]);
  return climateOf({
    glow: 4 * Math.PI * light * EARTH_LIGHT,
    distance: 1,
    pull,
    hue,
    stock: stocked(Object.fromEntries(stock)),
    pool: 1,
    frozen: false,
  });
};

test("nitrogen widens the lines of carbon dioxide until they overlap, as Taki and others find", () => {
  const held = (nitrogen: number, carbon: number) =>
    dry(0.8, SUN, { nitrogen, "carbon dioxide": carbon }).heat;
  const one = held(1, 0.214);
  for (const [nitrogen, carbon] of [
    [2.15, 0.195],
    [4.64, 0.198],
    [9.99, 0.259],
    [21.5, 0.193],
    [46.4, 0.281],
  ]) {
    const found = held(nitrogen, carbon);
    assert.ok(Math.abs(found - one) < 8, `${nitrogen} bar: ${found} for ${one}`);
  }
  assert.ok(held(100, 0.1) < held(30, 0.1) && held(30, 0.1) < held(10, 0.1));
  assert.ok(held(10, 0.1) - held(1, 0.1) < 5, `${held(10, 0.1)} for ${held(1, 0.1)}`);
});

test("thick oxygen takes light the ground does not get, as Lincowski and Meadows find", () => {
  const planets: [light: number, pull: number, ten: number, hundred: number][] = [
    [4.245, 7.94, 406, 386],
    [2.265, 9.46, 343, 329],
    [1.14, 4.74, 284, 273],
    [0.6603, 9.15, 244, 237],
    [0.381, 8.37, 208, 201],
    [0.258, 8.55, 183, 180],
    [0.148, 5.43, 152, 153],
  ];
  for (const [light, pull, ten, hundred] of planets) {
    const under = (bars: number) =>
      dry(
        light,
        2500,
        { oxygen: 0.95 * bars, nitrogen: 0.05 * bars - 0.05, "carbon dioxide": 0.05 },
        pull,
      ).heat;
    near(under(10), ten, 0.075, `${light} under 10 bar`);
    near(under(100), hundred, 0.12, `${light} under 100 bar`);
    assert.ok(under(100) < 1.06 * under(10), `${light}: ${under(100)} for ${under(10)}`);
  }
  const proxima = (bars: Partial<Record<Gas, number>>) => dry(0.65, 3042, bars, 10.9).heat;
  near(proxima({ oxygen: 9.5, nitrogen: 0.45, "carbon dioxide": 0.05 }), 257, 0.04, "oxygen");
  near(proxima({ oxygen: 4.5, nitrogen: 1, "carbon dioxide": 4.5 }), 342, 0.04, "half of each");
});

test("oxygen takes light from what its air and dry ground send back, as its column does", () => {
  const sent = (hue: number, oxygen: number) =>
    dry(0.3, hue, { nitrogen: 1, oxygen }).bright ?? Number.NaN;
  assert.ok(sent(2500, 0.2) > 0.2999, `${sent(2500, 0.2)}`);
  for (const [hue, oxygen, wanted] of [
    [2500, 3, 0.274],
    [2500, 10, 0.268],
    [3400, 10, 0.268],
    [5800, 10, 0.347],
    [5800, 30, 0.38],
  ]) {
    const found = sent(hue, oxygen);
    assert.ok(Math.abs(found - wanted) < 0.05, `${hue} K, ${oxygen} bar: ${found} for ${wanted}`);
  }
});

const LIMB_AIR = 1e4;

const COLD: Beneath = { rock: 1900, own: 0, still: 0, stir: 0, lid: 0 };

function raised(earths: number, radii: number, bar: number, light: number, hue: number) {
  const radius = radii * EARTH_RADIUS;
  const mass = earths * EARTH_MASS;
  const gases = stocked({ water: 1 });
  const sent = (light * EARTH_LIGHT * 0.75) / 4;
  const heat = under(4 * sent, hue, { water: bar }).heat;
  const air = bar * BAR;
  const limb = limbOf({ mass, radius, air, gases, heat, sent, hue, boiled: true, beneath: COLD });
  assert.ok(limb !== null);
  return { limb, radius, mass, heat, height: (limb.radius - radius) / EARTH_RADIUS };
}

test("steam reaches 0.1 bar as high as its own warmth holds it up, under what stirred air would reach", () => {
  const turbet: [earths: number, radii: number, bar: number, light: number, wanted: number][] = [
    [1, 1, 264, 1.2, 0.081],
    [1, 0.99, 11970, 1.2, 0.167],
    [0.3, 0.68, 24200, 1.2, 0.437],
  ];
  for (const [earths, radii, bar, light, wanted] of turbet) {
    const { height } = raised(earths, radii, bar, light, 5800);
    const label = `${earths} Earths under ${bar} bar, ${height} of ${wanted}`;
    assert.ok(height > 0.4 * wanted && height < wanted, label);
  }
  const thin = raised(1, 1, 10, 1.2, 5800);
  const tall = (heat: number) => {
    const held = GRAVITY * thin.mass;
    const span = ((BOLTZMANN * heat) / (18.015 * DALTON)) * Math.log(100);
    return 1 / (1 / thin.radius - span / held);
  };
  assert.ok(thin.limb.radius > tall(thin.limb.heat) && thin.limb.radius < tall(thin.heat));
  const red = raised(1, 1, 264, 1.2, 2600).height;
  assert.ok(red < 0.75 * raised(1, 1, 264, 1.2, 5800).height, `around a red dwarf ${red}`);
  for (const [earths, radii, bar] of [
    [0.06, 0.35, 1e5],
    [1.7, 0.83, 4e6],
  ]) {
    const { limb, radius } = raised(earths, radii, bar, 4, 5800);
    assert.ok(limb.radius > radius && limb.radius < 20 * radius, `${earths}: ${limb.radius}`);
  }
  const bare = {
    mass: EARTH_MASS,
    radius: EARTH_RADIUS,
    hue: SUN,
    heat: 900,
    sent: 300,
    boiled: true,
  };
  const gases = stocked({ water: 1 });
  assert.equal(limbOf({ ...bare, gases, air: 0.05 * BAR, beneath: COLD }), null);
});

test("the heat of a gas follows its vibrations, as the tables of Chase have it", () => {
  const tables: [gas: Gas, share: number, heats: number[]][] = [
    ["hydrogen", 0.031, [28.849, 29.26, 30.205, 32.298, 34.28]],
    ["methane", 0.001, [35.708, 46.342, 71.795, 86.556, 94.399]],
    ["ammonia", 0.018, [35.701, 42.048, 56.491, 66.564, 72.833]],
    ["water", 0.02, [33.596, 35.226, 41.268, 47.09, 51.18]],
    ["nitrogen", 0.012, [29.125, 29.58, 32.697, 34.843, 35.971]],
    ["oxygen", 0.031, [29.385, 31.091, 34.87, 36.544, 37.741]],
    ["carbon dioxide", 0.012, [37.221, 44.627, 54.308, 58.379, 60.35]],
  ];
  const molar = 8.314462618;
  for (const [gas, share, heats] of tables) {
    [300, 500, 1000, 1500, 2000].forEach((heat, at) => {
      const found = heatHeld(stocked({ [gas]: 1 }), heat) * molar;
      near(found, heats[at], share, `${gas} at ${heat} K`);
    });
  }
  assert.equal(heatHeld(stocked({ helium: 1 }), 700), 2.5);
});

const VENUS = {
  mass: (8.8694 * 6.052e6 ** 2) / GRAVITY,
  radius: 6.052e6,
  air: 92.16 * BAR,
  gases: stocked({ "carbon dioxide": 0.9777, nitrogen: 0.0223 }),
  heat: 730.9,
  sent: (0.24 * 2601.3) / 4,
  hue: SUN,
  boiled: false,
  beneath: COLD,
};

test("the air of Venus stands as high and as warm as Seiff and others measured it", () => {
  const limb = limbOf(VENUS);
  assert.ok(limb !== null && !limb.boiled);
  const height = (limb.radius - VENUS.radius) / 1000;
  for (const measured of [64.41, 64.6]) {
    assert.ok(Math.abs(height - measured) < 1, `${height} km for ${measured}`);
  }
  const rungs = rungsOf(VENUS);
  const at = (bars: number) =>
    rungs.reduce((near, rung) =>
      Math.abs(Math.log(rung.pressure / bars / BAR)) <
      Math.abs(Math.log(near.pressure / bars / BAR))
        ? rung
        : near,
    ).heat;
  near(at(10), 499, 0.02, "10 bar");
  near(at(1), 347, 0.06, "1 bar");
  near(limb.heat, 247, 0.03, "0.1 bar");
});

test("mixed air passes smoothly from dry gas to steam as its share of steam grows", () => {
  const bare = { mass: EARTH_MASS, radius: EARTH_RADIUS, hue: SUN, sent: 300, beneath: COLD };
  for (const [bars, heat] of [
    [30, 900],
    [300, 1600],
    [3000, 2400],
  ]) {
    const height = (wet: number) => {
      const gases = stocked({ water: wet, "carbon dioxide": 1 - wet });
      const limb = limbOf({ ...bare, air: bars * BAR, gases, heat, boiled: true });
      assert.ok(limb !== null);
      return limb.radius - EARTH_RADIUS;
    };
    const steps = 64;
    const heights = Array.from({ length: steps + 1 }, (_, at) => height(at / steps));
    const span = heights[steps] - heights[0];
    assert.ok(span > 0, `${bars} bar: ${span}`);
    heights.slice(1).forEach((next, at) => {
      const risen = (next - heights[at]) / span;
      assert.ok(risen > 0 && risen < 0.1, `${bars} bar, ${at} of ${steps}: ${risen}`);
    });
    near(height(1e-9), heights[0], 1e-3, `${bars} bar, a trace of steam`);
    near(height(1 - 1e-9), heights[steps], 1e-6, `${bars} bar, a trace of gas`);
  }
});

test("a body is drawn no wider at once as its air or the steam in it passes 0.1 bar", () => {
  const bare = { mass: 0.8 * EARTH_MASS, radius: 0.94 * EARTH_RADIUS };
  const drawn = (oxygen: number, steam: number, heat: number) => {
    const air = (oxygen + steam) * BAR;
    const gases = stocked({ oxygen: oxygen / (oxygen + steam), water: steam / (oxygen + steam) });
    const sky = { hue: SUN, sent: 300, boiled: true, beneath: COLD };
    const limb = limbOf({ ...bare, ...sky, air, gases, heat }) ?? undefined;
    assert.equal(limb?.boiled ?? false, steam > 0.1);
    return seenRadius({ ...bare, air, gases, ...(limb === undefined ? {} : { limb }) });
  };
  const [dry, wet] = [drawn(5600, 0.0999, 1500), drawn(5600, 0.1001, 1500)];
  assert.ok(dry > 1.01 * bare.radius, `${dry}`);
  assert.ok(Math.abs(wet - dry) < 100, `${wet - dry} m as steam passes 0.1 bar`);
  const thin = drawn(0.1001, 0, 288) - drawn(0.0999, 0, 288);
  assert.ok(thin >= 0 && thin < 10, `${thin} m as air passes 0.1 bar`);
});

const OWN_VOLUME = (BOLTZMANN * WATER_CRITICAL[0]) / (8 * WATER_CRITICAL[1]);

test("a steam world is drawn toward the top of its steam by the share of its ground it hides, and cut to that top", async (t) => {
  let topped = 0;
  for (const world of STEAM_LIMBED) {
    const { label } = world;
    await t.test(label, () => {
      const { bodies, unit } = surveySystem(1, planOf(world));
      const body = bodies.find(({ parent }) => parent === 0);
      const limb = body?.physics.limb;
      assert.ok(body !== undefined && limb?.boiled === true, `${label} has no limb of steam`);
      assert.equal(classOf(body.physics), "steam world", label);
      const { mass, radius, air, heat, gases = [] } = body.physics;
      const moles = gases.reduce((sum, share, at) => sum + share / WEIGHT_LIST[at], 0);
      const weight = gases.reduce((sum, share) => sum + share, 0) / moles;
      const tall = (warmth: number, own = 0) => {
        const work = BOLTZMANN * warmth * Math.log(air / LIMB_AIR) + own * (air - LIMB_AIR);
        const span = work / (weight * DALTON);
        const bound = 1 / radius - span / (GRAVITY * mass);
        return bound > 0 ? 1 / bound : Number.POSITIVE_INFINITY;
      };
      const [low, high] = [tall(limb.heat), tall(heat, OWN_VOLUME)];
      topped += Number.isFinite(high) ? 1 : 0;
      assert.ok(limb.radius > low && limb.radius < high, `${low} ${limb.radius} ${high}`);
      const drawn = radius + (limb.radius - radius) * hiddenShare(body.physics);
      assert.ok(Math.abs((body.radius * unit) / drawn - 1) < 1e-9, `${body.radius}`);
      const section = sectionOf(body.physics, null);
      const last = section?.zones[section.zones.length - 1];
      assert.equal(section?.radius, limb.radius);
      assert.ok(last?.stuff === "air" && last.outer === limb.radius);
      assert.ok(Math.abs(last.inner / body.physics.radius - 1) < 1e-9);
    });
  }
  assert.ok(topped > 0, "one of them would hold its steam at the heat of its ground");
});
