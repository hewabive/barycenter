import assert from "node:assert/strict";
import { test } from "node:test";
import { blownOver } from "../src/blowing.ts";
import {
  ASTRONOMICAL_UNIT,
  aloftOf,
  CRITICAL,
  climateOf,
  columnOf,
  condensesAt,
  DAMP_LEAST,
  EARTH_GRAVITY,
  EARTH_MASS,
  EARTH_RADIUS,
  floodedOf,
  GIGAYEAR,
  gravityOf,
  liquidAt,
  RADIATION,
  runawayLight,
  SUN_HEAT,
  steamTipping,
  stocked,
  YEAR,
} from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";
import { steamWind, swollenSteam } from "../src/steam.ts";
import {
  dryClimb,
  EVAPORATION,
  type Level,
  seaAt,
  seaTakes,
  swellOf,
  swollenSea,
  takenAt,
  wetClimb,
  wetLevel,
  widening,
  windFrom,
} from "../src/swell.ts";
import { GASES } from "../src/types.ts";
import { waterVapor } from "../src/vapor.ts";

const WET = 0.4;
const EARTHLY = EARTH_GRAVITY * EARTH_RADIUS;

const near = (found: number, wanted: number, share: number, label: string) =>
  assert.ok(Math.abs(found / wanted - 1) <= share, `${label}: ${found} for ${wanted}`);

function waterworld(earths: number) {
  const mass = earths * EARTH_MASS;
  const radius = 1.258 * earths ** 0.302 * EARTH_RADIUS;
  const pull = gravityOf(mass, radius);
  const steam = columnOf(mass, radius) * WET;
  const well = pull * radius;
  const swells = widening(dryClimb(steam, pull), well);
  const flat = runawayLight({ ...steamTipping(mass, radius, SUN_HEAT), water: steam }) / swells;
  const limit = condensesAt(mass, radius, SUN_HEAT, steam);
  return { mass, radius, pull, well, steam, swells, flat, limit };
}

type Waterworld = ReturnType<typeof waterworld>;

const litOf = (light: number) => (light * 0.7) / 4;

function levelOf(world: Waterworld, times: number): Level & { ground: number } {
  const { steam, pull, well, swells, flat, limit } = world;
  if (times < swells) {
    const sea = swollenSea(times / swells, pull, well, steam);
    assert.ok(sea !== null, `${times} of the light is over what a flat air sends`);
    return { ...sea, ground: sea.heat };
  }
  const light = times * flat;
  return swollenSteam(litOf(light), light / limit, steam, pull, well, SUN_HEAT);
}

test("the light steam sends out and takes in goes with the energy that lifts it, as Goldblatt finds", () => {
  const mars = 3.721;
  for (const [pull, name, rows] of [
    [
      mars,
      "Mars",
      [
        [350, 749, 205],
        [400, 1054, 426],
        [450, 1306, 649],
        [500, 1514, 846],
        [600, 1815, 1138],
        [640, 1887, 1208],
      ],
    ],
    [
      EARTH_GRAVITY,
      "the Earth",
      [
        [350, 678, 158],
        [400, 982, 346],
        [450, 1235, 549],
        [500, 1443, 738],
        [600, 1744, 1022],
        [640, 1815, 1092],
      ],
    ],
  ] as [pull: number, name: string, rows: number[][]][]) {
    const well = name === "Mars" ? 1.261e7 : EARTHLY;
    for (const [ground, sent, taken] of rows) {
      const climb = wetClimb(ground, pull);
      near(climb / 1e3, sent, 0.02, `${name} at ${ground} K, kJ/kg to the level`);
      const wide = widening(climb, well);
      const published = ((1 - (taken * 1e3) / well) / (1 - (sent * 1e3) / well)) ** 2;
      near(wide, published, 0.01, `${name} at ${ground} K, light sent over light taken`);
    }
  }
});

test("a sea of 0.08 Earths stands at 445 K under 1.19 times the light a flat air sends", () => {
  const world = waterworld(0.08);
  const hot = seaAt(445, world.pull, world.well);
  const whole = swollenSea(1, world.pull, world.well, world.steam);
  assert.ok(whole !== null);
  near((world.swells * seaTakes(hot)) / seaTakes(whole), 1.19, 0.02, "the light at 445 K");
  const groundAt = (times: number, open = true) =>
    climateOf({
      open,
      glow: 4 * Math.PI * ASTRONOMICAL_UNIT ** 2 * times * world.flat,
      distance: ASTRONOMICAL_UNIT,
      pull: world.pull,
      well: world.well,
      hue: SUN_HEAT,
      stock: stocked({ water: world.steam }),
      pool: 1e4,
      frozen: false,
      rise: 0,
    });
  const swollen = groundAt(1.19);
  assert.ok(swollen.heat > 400 && swollen.heat < 460, `a ground of ${swollen.heat} K`);
  const heats = Array.from({ length: 40 }, (_, step) => groundAt(1.1 + step * 0.003).heat);
  for (let step = 1; step < heats.length; step++) {
    const [was, now] = [heats[step - 1], heats[step]];
    assert.ok(now > was && now - was < 40, `from ${was} to ${now} K in 0.3 percent of light`);
  }
  const shut = groundAt(1.19, false).heat;
  assert.ok(shut < swollen.heat - 50, `a sea the past left frozen swells to ${shut} K`);
});

test("a sea the light swells stands as warm where its steam leaves a film too thin for a sea, or none, whether it is laid or not", () => {
  const { mass, radius, pull, well } = waterworld(0.05);
  const pool = columnOf(mass, radius) * DAMP_LEAST;
  for (const [part, rise] of [
    [0.97, 0],
    [0.99, 0],
    [0.99, -0.014],
  ]) {
    for (const laid of [undefined, true, false]) {
      const read = Array.from({ length: 80 }, (_, step) => {
        const water = 0.5 * pool * 1.03 ** step;
        const light = part * runawayLight({ ...steamTipping(mass, radius, SUN_HEAT), water });
        const { heat } = climateOf({
          open: true,
          ...(laid === undefined ? {} : { laid }),
          glow: 4 * Math.PI * ASTRONOMICAL_UNIT ** 2 * light,
          distance: ASTRONOMICAL_UNIT,
          pull,
          well,
          hue: SUN_HEAT,
          stock: stocked({ water }),
          pool,
          frozen: false,
          rise,
        });
        const limit = Math.min(1, part * (1 - rise / 0.7));
        const swells = swollenSea(limit, pull, well, water)?.heat ?? 0;
        return { water, heat, swells };
      });
      const lying = read.map(({ water, swells }) => water - waterVapor(swells));
      assert.ok(lying.some((left) => left < pool));
      assert.equal(
        lying.some((left) => left >= pool),
        rise === 0,
      );
      for (const { water, heat, swells } of read) {
        const told = `${part} of the limit, ${water / pool} of the least sea, laid ${laid}`;
        near(heat, swells, 1e-3, told);
      }
    }
  }
});

test("an open sea sends the light it takes in at its own heat, and no less when hotter, past the critical point of water as before it", () => {
  const told = { swollen: 0, hot: 0 };
  for (const earths of [0.05, 0.08, 0.15, 0.3]) {
    const { mass, radius, pull, well, steam, flat, swells } = waterworld(earths);
    for (const nitrogen of [0, 1e4, 1e5, 1e6]) {
      for (const boils of [true, false]) {
        const most = boils ? swells : 3 * swells;
        for (let step = 0; step <= 40; step++) {
          const times = most - (most - 0.96) * (1 - step / 40) ** 3;
          const { heat, sent, radiant } = climateOf({
            open: true,
            ...(boils ? {} : { laid: true, boil: Number.POSITIVE_INFINITY }),
            glow: 4 * Math.PI * ASTRONOMICAL_UNIT ** 2 * times * flat,
            distance: ASTRONOMICAL_UNIT,
            pull,
            well,
            hue: SUN_HEAT,
            stock: stocked({ water: steam, nitrogen }),
            pool: columnOf(mass, radius) * DAMP_LEAST,
            frozen: false,
            rise: 0,
          });
          if (sent === undefined || radiant === undefined || heat >= CRITICAL) {
            continue;
          }
          const label = `${earths} Earths, ${nitrogen} Pa, ${times} of the light: ${heat} K`;
          near(sent.light(heat), RADIATION * radiant ** 4, 1e-3, label);
          told.swollen += boils && times > 1 ? 1 : 0;
          told.hot += !boils && 1.4 * heat > CRITICAL ? 1 : 0;
          const lights = Array.from({ length: 41 }, (_, more) =>
            sent.light(heat * (1 + more / 100)),
          );
          for (let more = 1; more < lights.length; more++) {
            const [was, now] = [lights[more - 1], lights[more]];
            assert.ok(
              now > 0.998 * was,
              `${label}, ${now} after ${was} W/m² at ${more} percent more`,
            );
          }
        }
      }
    }
  }
  assert.ok(told.swollen > 400 && told.hot > 100, `${told.swollen} swollen, ${told.hot} hot`);
});

test("a deep sea the light swells up to the threshold is still a sea under its steam, and no water that is neither", () => {
  for (const earths of [0.05, 0.1, 0.3]) {
    const { mass, radius, pull, well, steam } = waterworld(earths);
    for (const [part, rise] of [
      [0.999999, 0],
      [0.99, -0.014],
      [0.999999, -0.1],
    ]) {
      for (const exact of [1e-8, 1e-3]) {
        const light =
          part * runawayLight({ ...steamTipping(mass, radius, SUN_HEAT), water: steam });
        const { heat, air, gases } = climateOf({
          open: true,
          exact,
          glow: 4 * Math.PI * ASTRONOMICAL_UNIT ** 2 * light,
          distance: ASTRONOMICAL_UNIT,
          pull,
          well,
          hue: SUN_HEAT,
          stock: stocked({ water: steam }),
          pool: columnOf(mass, radius) * DAMP_LEAST,
          frozen: false,
          rise,
        });
        const aloft = air * gases[GASES.indexOf("water")];
        const told = `${earths} Earths at ${part} of the limit, rise ${rise}, exact to ${exact}: ${heat} K under ${aloft} of ${steam} Pa of steam`;
        assert.ok(aloft < 0.5 * steam, told);
        assert.ok(liquidAt(heat, air, 0), told);
        assert.ok(heat > 640, told);
      }
    }
  }
});

const BOILING_UNDER_HYDROGEN = [
  {
    earths: 0.677,
    water: 0.2157,
    gas: 0.00072656,
    age: 0.15,
    suns: 0.924,
    lights: [0.0098, 0.00986, 0.00988, 0.0099, 0.00992, 0.00994],
  },
  {
    earths: 0.578,
    water: 0.174,
    gas: 0.00027,
    age: 0.42,
    suns: 2,
    lights: [0.0342, 0.0343, 0.0346, 0.0349, 0.035],
  },
];

test("a given body of deep water under the hydrogen it was born with has all its water in its air or in a sea as its light boils the sea past the critical point", () => {
  for (const { earths, water, gas, age, suns, lights } of BOILING_UNDER_HYDROGEN) {
    const lies = { sea: 0, aloft: 0 };
    for (const light of lights) {
      const physics = probeOf({
        suns,
        age: age * GIGAYEAR,
        earths,
        water,
        gas,
        light,
        beyond: true,
      });
      const left = physics.ice - aloftOf(physics);
      const told = `${earths} Earths, ${water} of them water, at ${light} of the light of the Earth: ${physics.heat} K, ${left} of its mass neither in its air`;
      assert.ok((physics.whole?.frozen ?? Number.NaN) < physics.age, `${told}, not whole`);
      assert.ok(left <= 2 * DAMP_LEAST || floodedOf(physics) > 0, `${told} nor in a sea`);
      lies.sea += floodedOf(physics) > 0 ? 1 : 0;
      lies.aloft += physics.heat > CRITICAL ? 1 : 0;
    }
    assert.ok(lies.sea > 0 && lies.aloft > 0, `${earths} Earths: ${JSON.stringify(lies)}`);
  }
});

test("the water of a deep world is whole while its steam rains out: what is not aloft lies as a sea, and what has gathered is there or lost to the light", () => {
  const kept = 0.1;
  for (const detail of [1, 2]) {
    const readAt = (age: number) =>
      probeOf({ suns: 1, orbit: 1, earths: 1, kept, living: () => null, detail, age });
    const past = readAt(1e9 * YEAR).vent?.past ?? [];
    const rains = past.findIndex(({ heat }, step) => step > 0 && past[step - 1].heat > heat + 200);
    assert.ok(rains > 0 && past[rains].heat > 500, `${past[rains]?.heat} K as its steam rains out`);
    let gone = Number.NaN;
    for (let step = rains - 1; step <= rains + 2; step++) {
      const { since, water, held, heat, laid, air, gases = [], flooded = 0 } = past[step];
      const { mass, radius, ice, light } = readAt(since);
      const told = `detail ${detail}, ${since / YEAR} years, ${heat} K`;
      near(water + held, ice * mass, 1e-4, `${told}: water in and on its rock`);
      const steam = ((gases[GASES.indexOf("water")] ?? 0) * air * mass) / columnOf(mass, radius);
      assert.ok(steam <= water * (1 + 1e-4), `${told}: ${steam} of ${water} kg aloft`);
      if (water - steam > 2 * DAMP_LEAST * mass) {
        assert.ok(laid === true && flooded > 0, `${told}: ${water - steam} kg are no sea`);
      }
      const lost = ((1 - ice) * mass * kept) / (1 - kept) - ice * mass;
      if (step >= rains) {
        const span = since - past[step - 1].since;
        const lifts = (Math.PI * radius ** 2 * light * span) / EVAPORATION;
        assert.ok(lost >= gone - 1e-4 * water, `${told}: ${gone} to ${lost} kg lost`);
        assert.ok(lost <= gone + lifts, `${told}: ${gone} to ${lost} kg lost, ${lifts} lifted`);
      }
      gone = lost;
    }
  }
});

const GROWING_LIGHTS = [0.45, 0.46, 0.47];
const RAINS_BY = 2e6 * YEAR;
const ROSE_MOST = 2;

test("a growing body cools with its falling light as its steam rains out, and rises by no more than the water still falling on it asks", () => {
  for (const detail of [1, 2]) {
    for (const light of GROWING_LIGHTS) {
      const grown = { suns: 1, age: 4e7 * YEAR, earths: 0.3, water: 3e-4 };
      const past = (probeOf({ ...grown, light, detail }).vent?.past ?? []).filter(
        ({ since }) => since < RAINS_BY,
      );
      const hottest = past.findIndex(
        ({ heat }) => heat === Math.max(...past.map((one) => one.heat)),
      );
      const rains = past.findIndex(({ flooded }, step) => step > hottest && (flooded ?? 0) > 0);
      assert.ok(hottest >= 0 && rains > hottest, `${light}, detail ${detail}: steam, then a sea`);
      for (let step = hottest + 1; step < past.length; step++) {
        const [was, now] = [past[step - 1], past[step]];
        const told = `${light}, detail ${detail}, ${now.since / YEAR} years`;
        assert.ok((now.light ?? 0) <= (was.light ?? 0), `${told}: the light falls`);
        assert.ok(now.heat <= was.heat + ROSE_MOST, `${told}: from ${was.heat} to ${now.heat} K`);
      }
    }
  }
});

test("the air of the Earth does not swell its sea, as its threshold holds what its air does", () => {
  for (const part of [0.9, 0.98, 0.999, 1]) {
    assert.equal(swollenSea(part, EARTH_GRAVITY, EARTHLY, 2.7e6), null, `${part} of the light`);
    const heavy = EARTH_GRAVITY * 1.6;
    assert.equal(
      swollenSea(part, heavy, heavy * 1.36 * EARTH_RADIUS, 2.7e6),
      null,
      `${part}, 3 Earths`,
    );
  }
  near(swellOf(Number.POSITIVE_INFINITY, EARTH_GRAVITY, EARTHLY), 1, 1e-12, "the Earth");
});

const FOLD = [1, 2].map((detail) => {
  const [from, turn, to] = [1, 2, 3].map((time) => time * GIGAYEAR);
  const share = (time: number) =>
    time < turn
      ? 1 - (0.25 * (time - from)) / (turn - from)
      : 0.75 + (1.65 * (time - turn)) / (to - turn);
  const readAt = (age: number) =>
    probeOf({
      suns: 0.6,
      orbit: 0.29,
      earths: 0.08,
      water: 0.2,
      carbon: 1,
      detail,
      age,
      dimmed: { from, to, share },
    });
  const past = (readAt(to).vent?.past ?? []).filter(({ since }) => since > from);
  const shutAt = past.findIndex(({ ice }) => ice >= 0.999);
  const opens = past.findIndex(({ ice }, step) => step > shutAt && ice < 0.999);
  return { detail, readAt, past, shutAt, opens };
});

test("a body that cannot hold its last water aloft has no light at which its steam stands, however little water it has", () => {
  const limitsOf = (earths: number) => {
    const { mass, radius } = waterworld(earths);
    return [0, 1, 1e3, 1e8].map((steam) => condensesAt(mass, radius, SUN_HEAT, steam));
  };
  for (const earths of [1e-6, 1e-4, 0.002, 0.007]) {
    assert.deepEqual(new Set(limitsOf(earths)), new Set([Number.POSITIVE_INFINITY]), `${earths}`);
  }
  const heavier = limitsOf(0.02);
  assert.ok(heavier.every(Number.isFinite), `${heavier}`);
});

test("a light world freezes at one light and opens at another, the same at every detail", () => {
  const lights = FOLD.map(({ past, shutAt, opens }) => {
    assert.ok(shutAt > 0 && opens > shutAt, "open, then frozen, then open");
    assert.ok(
      past.slice(0, shutAt).every(({ sea }) => sea),
      "one stretch of open sea",
    );
    const [open, shut, last, first] = [shutAt - 1, shutAt, opens - 1, opens].map(
      (step) => past[step].light ?? Number.NaN,
    );
    return { open, shut, last, first };
  });
  const most = (list: number[]) => Math.max(...list);
  const least = (list: number[]) => Math.min(...list);
  const freezes = [most(lights.map(({ shut }) => shut)), least(lights.map(({ open }) => open))];
  const thaws = [most(lights.map(({ last }) => last)), least(lights.map(({ first }) => first))];
  assert.ok(freezes[0] <= freezes[1], `the sea freezes from ${freezes[1]} to ${freezes[0]} W/m²`);
  near(freezes[0], freezes[1], 0.01, "the light at which the sea freezes");
  assert.ok(thaws[0] <= thaws[1], `the ice opens from ${thaws[0]} to ${thaws[1]} W/m²`);
  assert.ok(thaws[0] > 1.2 * freezes[1], `frozen at ${freezes[1]} W/m², ice at ${thaws[0]}`);
});

test("a read at the age of a step of the past finds the state of that step, on both sides of the fold", () => {
  for (const { readAt, past, shutAt, opens, detail } of FOLD) {
    for (const step of [shutAt - 1, shutAt, opens - 1, opens]) {
      const { since, heat } = past[step];
      near(readAt(since).heat, heat, 0.002, `detail ${detail}, ${since / GIGAYEAR} Gyr`);
    }
  }
});

test("a kilogram of water costs its light from the ground on, wherever its wind starts", () => {
  for (const earths of [0.0268, 0.05, 0.08, 0.3, 1]) {
    const world = waterworld(earths);
    const cost = EVAPORATION + world.well;
    let least = 0;
    for (const times of [1.05, 1.1, 1.19, 1.37, 1.7, 2.3, 4, 10, 30]) {
      const lit = litOf(times * world.flat);
      const level = levelOf(world, times);
      const wind = windFrom(level, lit);
      const label = `${earths} Earths under ${times}`;
      assert.ok(wind * cost <= lit * (1 + 1e-9), `${label}: ${wind} for ${lit / cost}`);
      assert.ok(wind >= least * (1 - 1e-6), `${label}: ${wind} after ${least}`);
      const afloat = 1 / (1 - level.climb / world.well) ** 2;
      const caught = (takenAt(level) * afloat) / widening(level.climb, world.well);
      const spent = afloat * level.sent + wind * cost;
      assert.ok(spent <= caught * (1 + 1e-6), `${label}: ${spent} of the ${caught} it takes in`);
      if (wind * cost < lit * 0.999) {
        near(spent, caught, 1e-6, `${label}, light spent`);
      }
      if (times >= world.swells) {
        near(takenAt(level), lit, 1e-4, `${label}, light taken in`);
      }
      least = wind;
    }
  }
});

test("a light body loses its steam as fast as the light lifts it, without a jump, a heavier one keeps it", () => {
  const spanOf = (earths: number, times: number) => {
    const world = waterworld(earths);
    const lit = litOf(times * world.flat);
    const wind = windFrom(levelOf(world, times), lit);
    const column = (WET * world.mass) / (4 * Math.PI * world.radius ** 2);
    return {
      years: column / wind / YEAR,
      lit: (column * (EVAPORATION + world.well)) / lit / YEAR,
    };
  };
  const light = spanOf(0.0268, 4);
  near(light.years, light.lit, 0.01, "0.0268 Earths under 4 times the light");
  const middling = spanOf(0.05, 2.3).years;
  assert.ok(middling > 1e6 && middling < 1e8, `0.05 Earths: ${middling} years`);
  const heavy = spanOf(0.08, 2.3).years;
  assert.ok(heavy > 1e10, `0.08 Earths: ${heavy} years`);
  let last = 0;
  for (let times = 1.9; times < 6; times *= 1.01) {
    const { years } = spanOf(0.0268, times);
    assert.ok(last === 0 || (years <= last * 1.0001 && years > last / 2), `${last} to ${years}`);
    last = years;
  }
});

const SWIFT_SPAN = 6e5 * YEAR;

function swiftWind(
  earths: number,
  lightAt: (share: number) => number,
  fallenAt: (share: number) => number,
  span = SWIFT_SPAN,
) {
  const mass = earths * EARTH_MASS;
  const radius = 1.05 * earths ** 0.302 * EARTH_RADIUS;
  const pull = gravityOf(mass, radius);
  const well = pull * radius;
  const face = 4 * Math.PI * radius ** 2;
  const brim = wetLevel(pull).vapor;
  const windOf = (water: number, light: number) => {
    const steam = (water * pull) / face;
    const part = light / condensesAt(mass, radius, SUN_HEAT, steam);
    return steamWind(litOf(light), part, steam, pull, well, SUN_HEAT);
  };
  const outsideAt = (time: number) => fallenAt(time / span);
  const stateAt = (time: number, lost: number) => {
    const light = lightAt(time / span);
    const heat = (light / (4 * RADIATION)) ** 0.25;
    const water = outsideAt(time) - lost;
    const leaving = water > 0 ? () => ({ wind: windOf(water, light), brim }) : null;
    return { mass, radius, heat, light, aloft: true, icy: 1, leaving };
  };
  const lossOf = (water: number, time: number) =>
    windOf(water, lightAt(time / span)) * Math.min(face, (water * pull) / brim);
  return {
    leftInSmall: () => {
      const supply = (fallenAt(1) - fallenAt(0)) / span;
      let water = Math.max(fallenAt(0), 1e-6 * supply * span);
      for (let time = 0; time < span; ) {
        const gain = supply - lossOf(water, time);
        const part = Math.min(span - time, span / 400, (0.01 * water) / Math.abs(gain));
        const half = water + (gain * part) / 2;
        water += (supply - lossOf(half, time + part / 2)) * part;
        time += part;
      }
      return water;
    },
    leftIn: (steps: number) => {
      let blown = { lost: 0, crust: 0 };
      for (let step = 0; step < steps; step++) {
        const [from, to] = [step, step + 1].map((end) => (end * span) / steps);
        blown = blownOver(from, to, blown, stateAt, outsideAt);
      }
      return outsideAt(span) - blown.lost;
    },
  };
}

test("water that falls into a swift wind of its own steam stands where small steps leave it, in one step or in eight", () => {
  const supply = 2.2e9;
  for (const [earths, light] of [
    [0.0154, 7000],
    [0.0771, 90000],
  ]) {
    for (const start of [0, 1.6e20]) {
      const fallenAt = (share: number) => start + supply * SWIFT_SPAN * share;
      const { leftInSmall, leftIn } = swiftWind(earths, () => light, fallenAt);
      const water = leftInSmall();
      for (const steps of [1, 8]) {
        near(leftIn(steps), water, 0.03, `${earths} Earths from ${start} kg in ${steps} steps`);
      }
    }
  }
});

test("water a wind turns over from three to three hundred times in a step stands where small steps leave it, though the light changes", () => {
  const [earths, light, supply] = [0.029, 8600, 3.6e9];
  const steady = swiftWind(
    earths,
    () => light,
    (share) => supply * SWIFT_SPAN * share,
  ).leftIn(1);
  for (const turns of [3, 10, 30, 100, 300]) {
    const span = (turns * steady) / supply;
    for (const change of [-0.2, -0.1, 0.1, 0.2]) {
      const lightAt = (share: number) => light * (1 + change * (share - 1));
      for (const start of [0.5, 1, 2]) {
        const fallenAt = (share: number) => (start + turns * share) * steady;
        const { leftInSmall, leftIn } = swiftWind(earths, lightAt, fallenAt, span);
        const water = leftInSmall();
        for (const steps of [1, 2, 4]) {
          const said = `turned over ${turns} times from ${start} in light that changes by ${change}`;
          near(leftIn(steps), water, 0.1, `${said}, in ${steps} steps`);
        }
      }
    }
  }
});

test("a wind that comes, goes or loses what falls into it within a step leaves what it leaves at that moment", () => {
  const [earths, light, fallen] = [0.0771, 90000, 2.2e9 * SWIFT_SPAN];
  const risenAt = (moment: number) => (share: number) =>
    1 / (1 + Math.exp((moment - share) / 0.005));
  const evenly = (share: number) => fallen * share;
  const steady = swiftWind(earths, () => light, evenly).leftIn(8);
  const stopping = swiftWind(
    earths,
    () => light,
    (share) => fallen * Math.min(share, 0.6),
  );
  const coming = swiftWind(earths, (share) => light * (0.02 + 0.98 * risenAt(0.9)(share)), evenly);
  const going = swiftWind(earths, (share) => light * (1 - 0.98 * risenAt(0.95)(share)), evenly);
  for (const steps of [1, 8]) {
    const left = stopping.leftIn(steps);
    assert.ok(left < 1e-6 * fallen, `${left} kg left in ${steps} steps, though no more falls`);
    near(coming.leftIn(steps), steady, 0.03, `a wind that comes, in ${steps} steps`);
    near(going.leftIn(steps), 0.05 * fallen, 0.03, `a wind that goes, in ${steps} steps`);
  }
});
