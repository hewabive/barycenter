import assert from "node:assert/strict";
import { test } from "node:test";
import { type Frost, SEA_SALT, type Zoned, zonedClimate } from "../src/bands.ts";
import { audits } from "../src/books.ts";
import type { Hoard } from "../src/carbon.ts";
import { BANDS } from "../src/grid.ts";
import { thickestCap } from "../src/phases.ts";
import {
  columnOf,
  DAMP_LEAST,
  DAY,
  EARTH_MASS,
  EARTH_RADIUS,
  GIGAYEAR,
  gravityOf,
  SUN_HEAT,
  stocked,
} from "../src/physics.ts";
import { rockBedOf } from "../src/pour.ts";
import { type Probe, probeOf } from "../src/probe.ts";
import { missesOf } from "../src/solve.ts";
import { GASES, type Gas } from "../src/types.ts";

const BAR = 1e5;
const DEGREE = Math.PI / 180;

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
  wet?: number | null;
  frost?: Frost;
  lent?: number;
  white?: [ice: number, snow: number];
  salt?: number;
  steady?: boolean;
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
      ...(asked.wet === undefined ? {} : { wet: asked.wet }),
    },
    {
      sky: { lean: 0, stretch: 0, year: asked.day * DAY, day: asked.day * DAY, facing: true },
      host: asked.light,
      lent: asked.lent ?? 0,
      fall: 0,
      mass,
      radius,
      water: asked.water ?? 0,
      salt: asked.salt ?? SEA_SALT * (asked.water ?? 0),
      bed: rockBedOf(mass, radius, false, 0),
      flow: asked.flow ?? 0,
      ...(asked.white === undefined ? {} : { white: asked.white }),
      ...(asked.steady === undefined ? {} : { steady: asked.steady }),
    },
    asked.frost ?? null,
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

test("the night of a held body all of ice is as even as that of dry ground under the same nitrogen, and sends out the same share of the light its body takes in, within a tenth", () => {
  const mass = 0.245;
  const nightly = ({ bands, taken }: Zoned) => (5.670374e-8 * bands.cold ** 4) / taken;
  for (const light of [300, 500]) {
    for (const pressure of [0.03, 0.1, 1, 10]) {
      const body = { light, day: 30, mass, radius: 0.684, hue: 3300, flow: 0.03 };
      const nitrogen = pressure * BAR;
      const dry = held({ ...body, stock: { nitrogen } });
      const iced = held({
        ...body,
        boil: 1e9,
        steady: true,
        water: 0.37 * mass * EARTH_MASS,
        salt: SEA_SALT * 0.01 * mass * EARTH_MASS,
        stock: { nitrogen, water: 1e9 },
      });
      const said = `${light} W/m², ${pressure} bar: ${iced.bands.cold} and ${dry.bands.cold} K`;
      const dark = iced.profile.heat.slice(0, iced.profile.heat.length / 2);
      assert.equal(iced.bands.open, 0, said);
      assert.ok(Math.max(...dark) - Math.min(...dark) < 0.1, `${said}, dark bands ${dark}`);
      assert.ok(Math.abs(nightly(iced) / nightly(dry) - 1) < 0.1, said);
    }
  }
});

const TANIGUCHI_ICE: [ice: number, snow: number] = [0.21, 0.21];
const TOO_WARM_AT_THEIRS =
  "under ice as dark as that of Taniguchi and others a held sea at 0.4 of the light of the Earth is too warm, #635";

const SKY_OF_A_LEAD =
  "an open lead of any size brings the clouds of the Earth over the whole body, and under them the night freezes carbon dioxide out, #584";

const seaUnder = (share: number, day: number, nitrogen: number, carbon: number) =>
  held({
    light: share * 1366,
    day,
    boil: 1e9,
    water: 1.4e21,
    laid: true,
    white: TANIGUCHI_ICE,
    stock: { nitrogen: nitrogen * BAR, "carbon dioxide": carbon * BAR, water: 260 * BAR },
  });

const keeps = (...asked: Parameters<typeof seaUnder>) =>
  aloft(seaUnder(...asked), "carbon dioxide") > 0.99 * asked[3] * BAR;

test("nitrogen holds back the collapse of carbon dioxide as Taniguchi and others find, over ice and snow of their one whiteness", () => {
  for (const carbon of [1, 0.1, 1e-2, 1e-3]) {
    assert.ok(!keeps(0.3, 10.8, 0.1, carbon), `0.3 ${carbon}`);
    assert.ok(keeps(0.5, 7.37, 1, carbon), `0.5 ${carbon}`);
  }
  assert.ok(!keeps(0.4, 8.71, 0.1, 0.1));
  assert.ok(!keeps(0.3, 10.8, 1, 0.1) && keeps(0.3, 10.8, 1, 1e-4));
  assert.ok(keeps(0.4, 8.71, 1, 1) && keeps(0.5, 7.37, 0.1, 1));
  for (const [carbon, night] of [
    [0.1, 206],
    [1e-2, 188],
    [1e-3, 181],
    [1e-6, 160],
  ] as const) {
    const { cold } = seaUnder(0.5, 7.37, 1, carbon).bands;
    assert.ok(Math.abs(cold - night) < 16, `0.5 ${carbon}: ${cold}`);
  }
  assert.ok(seaUnder(0.5, 7.37, 1, 1e-3).bands.open > 0);
});

test("a hundredth of a bar of carbon dioxide collapses onto the night of that sea at 0.4 of the light under a tenth of a bar of nitrogen, as Taniguchi and others find", {
  todo: TOO_WARM_AT_THEIRS,
}, () => {
  assert.ok(!keeps(0.4, 8.71, 0.1, 1e-2));
});

test("the night of that sea at 0.4 of the light is within 16 K of what Taniguchi and others find under a bar of nitrogen and two pressures of carbon dioxide", {
  todo: TOO_WARM_AT_THEIRS,
}, () => {
  for (const [carbon, night] of [
    [1e-3, 144],
    [1e-6, 136],
  ] as const) {
    const { cold } = seaUnder(0.4, 8.71, 1, carbon).bands;
    assert.ok(Math.abs(cold - night) < 16, `0.4 ${carbon}: ${cold}`);
  }
});

const WET_AIR = { nitrogen: 2689, "carbon dioxide": 1334, methane: 191, ammonia: 5 };

const wetAt = (light: number, air: Partial<Record<Gas, number>> = WET_AIR) => {
  const mass = 0.245;
  return held({
    light,
    day: 59.3,
    mass,
    radius: 0.794,
    hue: 3300,
    flow: 0.03,
    boil: 1e9,
    steady: true,
    water: 0.37 * mass * EARTH_MASS,
    salt: SEA_SALT * 0.01 * mass * EARTH_MASS,
    stock: { ...air, water: 1e9 },
  });
};

const MENOU_SNOW = [50, 73];

test("ice on the sea of a held body lies bare from the open water out to where Menou finds more water falling than leaving, to a band, open or frozen over and under thin air or a bar", () => {
  const lights = Array.from({ length: 15 }, (_, step) => 500 + 10 * step);
  const worldsUnder = (air: Partial<Record<Gas, number>>) =>
    lights.map((light) => ({ light, bands: wetAt(light, air).bands }));
  const thin = worldsUnder(WET_AIR);
  assert.ok(thin.filter(({ bands }) => bands.open === 0).length > 5);
  assert.ok(thin.filter(({ bands }) => bands.open > 0).length > 5);
  for (const { light, bands } of [...thin, ...worldsUnder({ nitrogen: BAR })]) {
    const said = `${light} W/m²: ${bands.edges} and ${bands.bare}`;
    assert.equal(bands.bare.length, 2, said);
    assert.equal(bands.bare[1], bands.edges[bands.edges.length - 1], said);
    const away = Math.acos(bands.bare[0]) / DEGREE;
    const [near, far] = MENOU_SNOW;
    const band = 180 / BANDS;
    assert.ok(away > near - band && away < far + band, `${said}, snow from ${away} degrees`);
  }
});

test("that sea freezes over with no jump of its heat over 3 K under three airs, by its light in steps of 5 W/m²", async (t) => {
  const lights = Array.from({ length: 31 }, (_, step) => 480 + 5 * step);
  for (const [label, air] of [
    ["with methane", WET_AIR],
    ["without it", { nitrogen: 2700, "carbon dioxide": 1300 }],
    ["under ten times the carbon dioxide", { nitrogen: 2700, "carbon dioxide": 13000 }],
  ] as const) {
    const worlds = lights.map((light) => wetAt(light, air));
    const heats = worlds.map(({ climate }) => climate.heat);
    assert.ok(worlds[0].bands.open === 0 && worlds[30].bands.open > 0, label);
    await t.test(
      label,
      { todo: "carbon dioxide" in air && air["carbon dioxide"] > 1e4 ? SKY_OF_A_LEAD : false },
      () => {
        for (let at = 1; at < heats.length; at++) {
          const said = `${heats[at - 1]} to ${heats[at]} K at ${lights[at]} W/m²`;
          assert.ok(Math.abs(heats[at] - heats[at - 1]) < 3, said);
        }
      },
    );
  }
});

const stillAt = (share: number) => seaUnder(share, 8.71, 1, 1e-4).bands.open;

const OCEAN = 1.4e21;

interface Falling {
  earths: number;
  nitrogen: number;
  carbon: number;
  salty: number;
}

const fallingThrough = ({ earths, nitrogen, carbon, salty }: Falling) => {
  const water = OCEAN * earths;
  const radius = earths ** 0.27;
  const pull = gravityOf(earths * EARTH_MASS, radius * EARTH_RADIUS);
  const under = (light: number) =>
    held({
      light,
      day: 20,
      mass: earths,
      radius,
      hue: SUN_HEAT,
      water,
      flow: 0.03,
      laid: true,
      salt: SEA_SALT * water * salty,
      stock: {
        nitrogen,
        "carbon dioxide": carbon,
        water: (water * pull) / (4 * Math.PI * (radius * EARTH_RADIUS) ** 2),
      },
    });
  const opens = (light: number) => under(light).bands.open > 0;
  let high = 1500;
  while (high > 100 && !opens(high)) {
    high *= 0.96;
  }
  while (high > 100 && opens(high)) {
    high *= 0.96;
  }
  assert.ok(high > 100, `${earths} Earths, ${nitrogen} Pa, ${salty} times the salt: no edge`);
  let [low, edge] = [high, high / 0.96];
  while (edge - low > 5e-4 * edge) {
    const middle = (low + edge) / 2;
    if (opens(middle)) {
      edge = middle;
    } else {
      low = middle;
    }
  }
  return Array.from({ length: 25 }, (_, step) => {
    const light = edge * (1.002 - (0.004 * step) / 24);
    const { made, misses } = missesOf(() => under(light));
    return { light, open: made.bands.open, jumped: misses.has("rise-jump") };
  });
};

test("none of twelve held seas under ten millibars to a bar opens again as its light falls past where it freezes over, by steps of a sixtieth of a percent", () => {
  const turned: string[] = [];
  for (const earths of [1, 2]) {
    for (const [nitrogen, carbon] of [
      [1e3, 10],
      [1e4, 100],
      [1e5, 1e3],
    ]) {
      for (const salty of [1, 6]) {
        const open = fallingThrough({ earths, nitrogen, carbon, salty }).map((sea) => sea.open > 0);
        const turns = open.filter((now, step) => step > 0 && now !== open[step - 1]).length;
        if (turns > 1) {
          turned.push(`${earths} Earths, ${nitrogen} Pa, ${salty} times the salt: ${turns} times`);
        }
      }
    }
  }
  assert.deepEqual(turned, []);
});

test("a salty sea under one or two millibars opens no more than a hundredth of itself again as its light falls past where it freezes over, and near there the search for its balance ends beside a jump in no more than a thirtieth of the reads", () => {
  const jumped: string[] = [];
  const opened: string[] = [];
  for (const earths of [0.15, 0.2, 0.25]) {
    for (const nitrogen of [100, 200]) {
      for (const salty of [6, 8]) {
        const reads = fallingThrough({ earths, nitrogen, carbon: 0, salty });
        const sea = `${earths} Earths, ${nitrogen} Pa, ${salty} times the salt`;
        jumped.push(
          ...reads.filter((read) => read.jumped).map(({ light }) => `${sea}, ${light} W/m²`),
        );
        const shut = reads.findIndex(({ open }) => open === 0);
        const again = reads.slice(shut).filter(({ open }) => open > 0.01);
        opened.push(...again.map(({ light, open }) => `${sea}, ${light} W/m²: ${open}`));
      }
    }
  }
  assert.deepEqual(opened, []);
  assert.ok(jumped.length <= (3 * 2 * 2 * 25) / 30, `${jumped.length}: ${jumped.join("; ")}`);
});

test("a still sea under a bar of nitrogen and 0.1 millibar of carbon dioxide is frozen over on our bands at 0.4 of the light, as Taniguchi and others find", {
  todo: TOO_WARM_AT_THEIRS,
}, () => {
  assert.equal(stillAt(0.4), 0);
});

test("that still sea has one edge between 0.3825 and 0.385 of the light: frozen over at each light below, open at each above and the more so the more light", () => {
  const frozen = [0.37, 0.375, 0.3775, 0.38, 0.3825].map(stillAt);
  assert.ok(
    frozen.every((open) => open === 0),
    `${frozen}`,
  );
  const opened = [0.385, 0.3875, 0.39, 0.4, 0.42, 0.44, 0.46, 0.5].map(stillAt);
  assert.ok(
    opened.every((open, at) => open > (opened[at - 1] ?? 0)),
    `${opened}`,
  );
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

const shored = (metres: number, bars: number): Omit<Held, "light"> => {
  const [mass, radius] = [0.18, 0.6];
  const layer = 1000 * metres;
  return {
    mass,
    radius,
    day: 20,
    hue: 5772,
    flow: 0.15,
    laid: true,
    water: layer * 4 * Math.PI * (radius * EARTH_RADIUS) ** 2,
    stock: {
      "carbon dioxide": bars * BAR,
      water: layer * gravityOf(mass * EARTH_MASS, radius * EARTH_RADIUS),
    },
  };
};

const FROZEN_NIGHT = { cold: 45, wet: null };

const after = (asked: Held, { cold, wet, frost }: Zoned): Zoned =>
  held({ ...asked, cold, wet, frost });

test("a frozen held world keeps its air on its night as the light rises to one edge, and in its day as it falls to a lower one, in long steps as in short", () => {
  const bars = 3;
  const asked = shored(100, bars);
  const lies = (world: Zoned) => aloft(world, "carbon dioxide") < 0.5 * bars * BAR;
  const edgesBy = (step: number) => {
    let light = 400;
    let world = held({ ...asked, light, ...FROZEN_NIGHT });
    assert.ok(lies(world), `${world.cold} K under ${light} W/m²`);
    while (lies(world) && light < 1400) {
      light += step;
      world = after({ ...asked, light }, world);
    }
    const thaws = light;
    while (!lies(world) && light > 100) {
      light -= step;
      world = after({ ...asked, light }, world);
    }
    return { thaws, freezes: light };
  };
  const long = edgesBy(40);
  const short = edgesBy(10);
  const said = JSON.stringify({ long, short });
  assert.ok(Math.abs(long.thaws - short.thaws) <= 40, said);
  assert.ok(Math.abs(long.freezes - short.freezes) <= 40, said);
  assert.ok(short.thaws > 1.3 * short.freezes, said);
});

test("over a sealed sea a night holds the coldest tenth of the body or what of it is cold enough, and cages the rest, with no leap as that tenth warms", () => {
  const bars = 6;
  const asked = shored(2500, bars);
  const pull = gravityOf(0.18 * EARTH_MASS, 0.6 * EARTH_RADIUS);
  const lies = ({ bands }: Zoned, phase: string) =>
    bands.stores.reduce((sum, store) => sum + (store.phase === phase ? store.column : 0), 0) *
    (pull / BAR);
  const first = { ...asked, light: 700 };
  let world = after(first, held({ ...first, ...FROZEN_NIGHT }));
  let before = lies(world, "ice");
  const caps: number[] = [];
  for (let light = 710; light < 1400; light += 10) {
    world = after({ ...asked, light }, world);
    if (world.bands.open > 0) {
      break;
    }
    const cap = lies(world, "ice");
    const said = `${light} W/m²: ${cap} bar in the cap and ${lies(world, "clathrate")} caged`;
    assert.ok(Math.abs(cap + lies(world, "clathrate") - bars) < 1e-6 * bars, said);
    assert.ok(cap > 0 && cap < before + 0.05 && cap > before - 1, `${said}, ${before} before`);
    caps.push(cap);
    before = cap;
  }
  assert.ok(caps.length > 10 && caps[0] > 3 && caps[caps.length - 1] < 0.2 * caps[0], `${caps}`);
  assert.ok(world.bands.open > 0 && world.bands.stores.length === 0, `${world.bands.open}`);
  assert.ok(aloft(world, "carbon dioxide") > 0.99 * bars * BAR, `${world.climate.air} Pa`);
});

test("a frozen world held to its star under nothing but its own vapor warms by less than a kelvin for each watt more, over a pascal of it too", () => {
  const [mass, radius] = [0.13, 0.58];
  const water = 0.13 * OCEAN;
  const pull = gravityOf(mass * EARTH_MASS, radius * EARTH_RADIUS);
  const worlds = Array.from({ length: 121 }, (_, step) =>
    held({
      light: 540 + step,
      day: 20,
      mass,
      radius,
      hue: 3400,
      water,
      flow: 0.03,
      laid: true,
      salt: SEA_SALT * water,
      stock: { water: (water * pull) / (4 * Math.PI * (radius * EARTH_RADIUS) ** 2) },
    }),
  );
  const crossed = worlds.findIndex(({ climate }) => climate.air > 0);
  assert.ok(crossed > 0, `${crossed}`);
  for (let step = 1; step < worlds.length; step++) {
    const [last, next] = [worlds[step - 1].climate, worlds[step].climate];
    const told = `${540 + step} W/m²: ${last.heat} K under ${last.air} Pa, then ${next.heat} under ${next.air}`;
    assert.ok(Math.abs(next.heat - last.heat) < 1, told);
  }
});

test("where no sea is sealed a night gives all back once its frost reaches ten millibars", () => {
  const light = 925;
  const asked = (bars: number) => ({ ...shored(100, bars), light });
  const start = held({ ...asked(0.1), ...FROZEN_NIGHT });
  for (const [bars, lies] of [
    [0.5, true],
    [1, true],
    [3, false],
  ] as const) {
    const world = after(asked(bars), start);
    const over = aloft(world, "carbon dioxide");
    assert.ok(lies ? over < 1 : over > 0.99 * bars * BAR, `${bars} bar: ${over} Pa`);
    assert.ok(world.bands.stores.every(({ phase }) => phase !== "clathrate"));
  }
});

test("what a sealed sea caged comes back as its star opens it, and no carbon is made or lost by it", () => {
  const [from, to] = [0.8 * GIGAYEAR, GIGAYEAR];
  const hoards: Hoard[] = [];
  const audit = (hoard: Hoard) => hoards.push(hoard);
  audits.push(audit);
  try {
    const { mass, radius, vent } = probeOf({
      suns: 0.8,
      age: 1.2 * GIGAYEAR,
      earths: 0.5,
      water: 3e-3,
      tied: true,
      light: 0.3,
      dimmed: { from, to, share: 1 / 0.3 },
    });
    const past = vent?.past ?? [];
    const opens = past.findIndex(({ since }) => since >= from);
    const [shut, open] = [past[opens - 1], past[opens]];
    const lain = (phase: string) =>
      (shut.stores ?? []).reduce(
        (sum, store) => sum + (store.phase === phase ? store.column : 0),
        0,
      ) * gravityOf(mass, radius);
    const [cap, caged] = [lain("ice"), lain("clathrate")];
    const back = open.air * (open.gases?.[GASES.indexOf("carbon dioxide")] ?? 0);
    const said = `${cap} and ${caged} Pa lay, ${back} Pa came back`;
    assert.ok(caged > 10 * cap && cap > 0, said);
    assert.ok(open.open > 0.9 && (open.stores ?? []).length === 0, said);
    assert.ok(Math.abs(back / (cap + caged) - 1) < 0.02, said);
  } finally {
    audits.splice(audits.indexOf(audit), 1);
  }
  for (const { time, gathered, mantle, crust, store, surface, fled, organic, methane } of hoards) {
    const kept = mantle + crust + store + surface + fled + organic + methane;
    assert.ok(Math.abs(kept - gathered) <= 1e-9 * gathered, `${time}: ${kept} of ${gathered}`);
  }
  assert.ok(hoards.length > 20);
});

test("a night holds as much given at once as given bit by bit, and a world with no night behind it starts with its gas in the air", () => {
  const light = 540;
  const given = (bars: number) => ({ ...shored(100, bars), light });
  const lying = (world: Zoned) => aloft(world, "carbon dioxide") < 1;
  let bitten = held({ ...given(1), ...FROZEN_NIGHT });
  const start = bitten;
  let most = 0;
  for (let bars = 1; bars <= 20; bars++) {
    bitten = after(given(bars), bitten);
    const whole = after(given(bars), start);
    assert.equal(lying(whole), lying(bitten), `${bars} bar: ${whole.cold} and ${bitten.cold} K`);
    most = lying(whole) ? bars : most;
  }
  assert.ok(most > 8 && most < 20, `${most} bar`);
  const fresh = aloft(held(given(8)), "carbon dioxide");
  assert.ok(fresh > 0.99 * 8 * BAR, `${fresh} Pa with no night behind`);
});

const LIT_FROM = 0.8 * GIGAYEAR;
const LIT_TO = GIGAYEAR;

function litAfter(
  world: Pick<Probe, "suns" | "earths" | "water" | "nitrogen">,
  before: number,
  light: number,
  detail: number,
) {
  const { vent } = probeOf({
    ...world,
    age: 1.2 * GIGAYEAR,
    tied: true,
    light: before,
    dimmed: { from: LIT_FROM, to: LIT_TO, share: light / before },
    detail,
  });
  const steps = (vent?.past ?? []).filter(({ since }) => since >= LIT_FROM && since < LIT_TO);
  assert.ok(steps.length > 0, `no step under ${light}`);
  return steps;
}

const GROWING = { suns: 1.3, earths: 0.5, water: 4e-4, nitrogen: 0.01 };
const GROWING_LIGHT = 0.405;

test("a growing world whose gas lay on its night has it in its air once its ocean of magma has frozen, though its light would keep a frozen one so, at detail 1, 2 and 4", () => {
  for (const detail of [1, 2, 4]) {
    const { vent } = probeOf({
      ...GROWING,
      age: 0.1 * GIGAYEAR,
      tied: true,
      light: GROWING_LIGHT,
      detail,
    });
    const past = vent?.past ?? [];
    const young = past[past.findIndex(({ heat }) => heat > 900) - 1];
    assert.ok(young?.low < 40 && (young.stores ?? []).length > 0, `detail ${detail}`);
    const hottest = Math.max(...past.map(({ heat }) => heat));
    const blow = past.findIndex(({ heat }) => heat === hottest);
    const cooled = past.slice(blow).find(({ heat }) => heat < 600);
    assert.ok(hottest > 2000 && cooled !== undefined, `detail ${detail}: ${hottest} K`);
    const { low, heat, open, stores } = cooled;
    const said = `detail ${detail}: ${heat} and ${low} K, ${open} open`;
    assert.ok(open > 0.9 && low > 0.9 * heat && (stores ?? []).length === 0, said);
    const frozen = litAfter(GROWING, 0.3, GROWING_LIGHT, detail);
    assert.ok(
      frozen.every((step) => step.open === 0),
      `detail ${detail}: a frozen one thaws`,
    );
  }
});

test("a given world held to its star is as its past left it between the light that freezes it and the one that thaws it, at detail 1, 2 and 4", () => {
  const world = { suns: 0.8, earths: 0.5, water: 3e-3 };
  const opened = (before: number, light: number, detail: number) =>
    litAfter(world, before, light, detail)[0].open > 0;
  for (const detail of [1, 2, 4]) {
    const told = [
      opened(0.3, 0.6, detail),
      opened(0.3, 1, detail),
      opened(0.9, 0.6, detail),
      opened(0.9, 0.2, detail),
    ];
    assert.deepEqual(told, [false, true, true, false], `detail ${detail}`);
  }
});
