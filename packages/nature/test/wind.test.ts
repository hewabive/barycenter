import assert from "node:assert/strict";
import { test } from "node:test";
import { blownOver, crustedOver, leftOver, runOver } from "../src/blowing.ts";
import { radiusOf } from "../src/interior.ts";
import {
  ASTRONOMICAL_UNIT,
  BAR,
  BOLTZMANN,
  balanceHeat,
  DALTON,
  EARTH_MASS,
  EARTH_RADIUS,
  escapeOf,
  GIGAYEAR,
  GRAVITY,
  HEAVY,
  holdsGas,
  liftable,
  moltenOf,
  RADIATION,
  ROCK_MELT,
  SUN_GLOW,
  SUN_HEAT,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";
import * as Real from "../src/real.ts";
import { recordOf, standing } from "../src/record.ts";
import { EVAPORATION } from "../src/swell.ts";
import { gatheringsOf } from "../src/system.ts";
import { GASES, type Gas, type Physics, type Surface } from "../src/types.ts";
import { iceVaporOf, waterVapor } from "../src/vapor.ts";
import { type Course, pastOf } from "../src/water.ts";
import { examplesOf } from "./examples.ts";
import { PICKS } from "./picks.ts";
import { partsOf, trimmedOf } from "./systems.ts";
import { LOST_SEAS, laidAs, MELTED, steamedLabel } from "./worlds.ts";

const WEIGHTS: Partial<Record<Gas, number>> = {
  nitrogen: 28.014,
  oxygen: 31.998,
  "carbon dioxide": 44.009,
};

type Named = [name: string, mass: number, radius: number, orbit: number];

const MOON: Named = ["the Moon", 7.342e22, 1.7374e6, 1];
const MERCURY: Named = ["Mercury", 3.301e23, 2.4397e6, 0.387];
const MARS: Named = ["Mars", 6.417e23, 3.3895e6, 1.524];
const CERES: Named = ["Ceres", 9.38e20, 4.697e5, 2.77];
const GANYMEDE: Named = ["Ganymede", 1.4819e23, 2.6341e6, 5.2];
const TITAN: Named = ["Titan", 1.3452e23, 2.5747e6, 9.58];
const TRITON: Named = ["Triton", 2.139e22, 1.3534e6, 30.07];
const PLUTO: Named = ["Pluto", 1.303e22, 1.1883e6, 39.48];
const CHARON: Named = ["Charon", 1.586e21, 6.06e5, 39.48];
const LUMP: Named = ["a lump of ten kilometres", 1.2e16, 1e4, 1];

const heatOf = ([, , , orbit]: Named) => balanceHeat(SUN_GLOW, orbit * ASTRONOMICAL_UNIT, 0);

function lastsFor([, mass, radius]: Named, heat: number, gas: Gas, pressure: number): number {
  const weight = (WEIGHTS[gas] ?? 0) * DALTON;
  const sound = Math.sqrt((BOLTZMANN * heat) / weight);
  const turn = (GRAVITY * mass) / (2 * sound ** 2);
  const sunk = (GRAVITY * mass) / sound ** 2;
  const dense = pressure / sound ** 2;
  const wind =
    dense * sound * (turn / radius) ** 2 * Math.exp(-0.5 + sunk * (1 / turn - 1 / radius));
  return (pressure * radius ** 2) / (GRAVITY * mass) / wind;
}

test("a gas is held where a wind of its own heat leaves its column more than a billion years", () => {
  const held: [body: Named, gas: Gas, held: boolean][] = [
    [MOON, "nitrogen", false],
    [MOON, "oxygen", false],
    [MOON, "carbon dioxide", true],
    [MERCURY, "nitrogen", true],
    [MERCURY, "carbon dioxide", true],
    [MARS, "nitrogen", true],
    [CERES, "carbon dioxide", false],
    [GANYMEDE, "nitrogen", true],
    [TITAN, "nitrogen", true],
    [TRITON, "nitrogen", true],
    [PLUTO, "nitrogen", true],
    [CHARON, "nitrogen", false],
    [LUMP, "carbon dioxide", false],
  ];
  for (const [body, gas, expected] of held) {
    const [name, mass, radius] = body;
    const heat = heatOf(body);
    const label = `${gas} on ${name} at ${heat} K`;
    assert.equal(holdsGas(mass, radius, heat, gas), expected, label);
    const weight = (WEIGHTS[gas] ?? 0) * DALTON;
    if (escapeOf(mass, radius) ** 2 * weight > 4 * BOLTZMANN * heat) {
      const [thick, thin] = [1e7, 1].map((pressure) => lastsFor(body, heat, gas, pressure));
      assert.ok(Math.abs(thick / thin - 1) < 1e-9, label);
      assert.equal(thick >= GIGAYEAR, expected, `${label} lasts ${thick / GIGAYEAR}`);
    }
  }
});

test("the bound of a gas is near forty for any body and lies lower for a heavier molecule", () => {
  for (const body of [CERES, MOON, MARS, TITAN, PLUTO]) {
    const [name, mass, radius] = body;
    const bounds = (["nitrogen", "oxygen", "carbon dioxide"] as const).map((gas) => {
      let cold = 1;
      let hot = 1e5;
      for (let turn = 0; turn < 60; turn++) {
        const middle = Math.sqrt(cold * hot);
        if (holdsGas(mass, radius, middle, gas)) {
          cold = middle;
        } else {
          hot = middle;
        }
      }
      return (escapeOf(mass, radius) ** 2 * (WEIGHTS[gas] ?? 0) * DALTON) / (2 * BOLTZMANN * cold);
    });
    for (const bound of bounds) {
      assert.ok(bound > 38 && bound < 43, `${name} ${bounds}`);
    }
    assert.ok(Math.max(...bounds) - Math.min(...bounds) < 0.5, `${name} ${bounds}`);
  }
});

const STEAM = 18.015 * DALTON;
const MILLION = 1e6 * YEAR;

const EUROPA: Named = ["Europa", 4.8e22, 1.5608e6, 5.2];
const CALLISTO: Named = ["Callisto", 1.0759e23, 2.4103e6, 5.2];

test("what a wind leaves of water gathered as it blows is what small steps leave", () => {
  const parts = 20000;
  for (const water of [0, 0.1, 5]) {
    for (const supply of [0, 0.3, 2]) {
      for (const thinning of [0, 1e-12, 0.01, 0.7, 40]) {
        for (const most of [0, 1e-9, 0.2, 1, 3, 1e9]) {
          let left = water;
          for (let part = 0; part < parts; part++) {
            left += ((supply - Math.min(thinning * left, most)) * 3) / parts;
          }
          const found = leftOver(water, supply, thinning, most, 3);
          const label = `${water}, ${supply}, ${thinning}, ${most}: ${found} and ${left}`;
          assert.ok(Math.abs(found - left) < 1e-3 * (1 + left), label);
        }
      }
    }
  }
});

test("water that thins by its own pace runs to where the closed form leaves it, also where nothing comes and nothing goes", () => {
  for (const water of [0, 0.2, 1, 40]) {
    for (const supply of [0, 0.5, 2]) {
      for (const thinning of [0, 0.3, 2]) {
        for (const most of [0, 0.5, 5]) {
          const { left } = runOver(water, supply, 3, 1e-4, (held) =>
            Math.min(most, thinning * held),
          );
          const closed = leftOver(water, supply, thinning, most, 3);
          const label = `${water}, ${supply}, ${thinning}, ${most}: ${left} and ${closed}`;
          assert.ok(Math.abs(left - closed) < 0.02 * closed + 1e-3, label);
        }
      }
    }
  }
});

test("ice that falls on a moon faster than its wind takes it stays, though the fall ends before the step does, in one step or in many", () => {
  const [mass, radius, fallen, span] = [1.05e22, 1.378e6, 2.6e21, 0.85e6 * YEAR];
  const [turns, light] = [0.1, 400];
  const share = (time: number) => 1 - (1 - time / span) ** 3;
  const stateAt = (time: number) => {
    const heat = time < turns * span ? 204 : 167;
    return { mass, radius, heat, light, aloft: false, icy: 1, leaving: null };
  };
  const leftIn = (steps: number) => {
    let blown = { lost: 0, crust: 0 };
    for (let step = 0; step < steps; step++) {
      const [from, to] = [step, step + 1].map((end) => (end * span) / steps);
      blown = blownOver(from, to, blown, stateAt, (time) => fallen * share(time));
    }
    return fallen - blown.lost;
  };
  const left = leftIn(1000);
  assert.ok(left > 0.5 * fallen && left < 0.8 * fallen, `${left / fallen}`);
  for (const steps of [1, 2, 3, 8, 50]) {
    assert.ok(Math.abs(leftIn(steps) / left - 1) < 0.03, `${steps}: ${leftIn(steps) / left}`);
  }
});

test("the dust that frozen water leaves on it slows its loss by its grain over its depth, in one step or in many", () => {
  const sent = 1e-6;
  const icy = 0.5;
  const crusted = (span: number, parts: number, from = 0) => {
    let crust = from;
    for (let part = 0; part < parts; part++) {
      crust += crustedOver(sent, span / parts, icy, crust);
    }
    return crust - from;
  };
  const [once, often] = [1, 1000].map((parts) => crusted(GIGAYEAR, parts));
  assert.ok(Math.abs(often / once - 1) < 1e-9, `${once} and ${often} kg/m²`);
  const metre = (1700 * icy) / (1 - icy);
  const slowed = crusted(YEAR, 1, metre) / (sent * YEAR);
  assert.ok(Math.abs(slowed / 1e-4 - 1) < 0.01, `${slowed} of the bare pace under a metre`);
  assert.equal(crustedOver(sent, YEAR, 1, metre), sent * YEAR);
});

test("a moon loses as much ice through its dust in one step as in many while the light of its giant falls", () => {
  const [mass, radius, born] = [1.8e-5 * EARTH_MASS, 2.3e5, 4.4 * MILLION];
  const ice = 0.42 * mass;
  const stateAt = (time: number) => {
    const dimmed = Real.pow(born / time, 4);
    const heat = 233 * Real.pow(dimmed, 1 / 4);
    return { mass, radius, heat, light: 760 * dimmed, aloft: false, icy: 0.42, leaving: null };
  };
  const lostIn = (span: number, steps: number) => {
    let blown = { lost: 0, crust: 0 };
    for (let step = 0; step < steps; step++) {
      const [from, to] = [step, step + 1].map((end) => born + (end * span) / steps);
      blown = blownOver(from, to, blown, stateAt, () => ice);
    }
    return blown.lost;
  };
  for (const span of [0.1, 0.3, 0.6, 1.2].map((share) => share * MILLION)) {
    const [once, often] = [1, 1000].map((steps) => lostIn(span, steps));
    assert.ok(often > 1e-4 * ice, `${often / ice} of its ice`);
    assert.ok(Math.abs(once / often - 1) < 0.02, `${span / MILLION}: ${once / often}`);
  }
});

const blownIn = (
  [, mass, radius]: Named,
  heat: number,
  icy: number,
  span: number,
  light = 4 * RADIATION * heat ** 4,
) => {
  const state = () => ({ mass, radius, heat, light, aloft: false, icy, leaving: null });
  const { lost } = blownOver(0, span, { lost: 0, crust: 0 }, state, () => 0.4 * mass);
  return lost / (4 * Math.PI * radius ** 2);
};

test("warm water leaves a moon at the pace of a wind of its own steam, frozen water no faster than ice gives it to empty space", () => {
  for (const [body, heat] of [
    [GANYMEDE, 275],
    [GANYMEDE, 300],
    [TITAN, 275],
    [TITAN, 290],
    [CALLISTO, 275],
  ] as const) {
    const [name, mass, radius] = body;
    const sound = Math.sqrt((BOLTZMANN * heat) / STEAM);
    const turn = (GRAVITY * mass) / (2 * sound ** 2);
    const speed = (turn / radius) ** 2 * Math.exp(1.5 - (2 * turn) / radius);
    const wind = (waterVapor(heat) * speed * MILLION) / sound;
    const lost = blownIn(body, heat, 0.4, MILLION);
    const label = `${name} at ${heat} K: ${lost} kg/m² for ${wind} in a million years`;
    assert.ok(Math.abs(lost / wind - 1) < 0.04, label);
  }
  const deep = blownIn(GANYMEDE, 300, 0.4, MILLION) / 1e6;
  assert.ok(deep > 0.35 && deep < 0.47, `Ganymede at 300 K loses ${deep} km of water`);
  for (const heat of [180, 200, 220]) {
    const free = iceVaporOf(heat) * Math.sqrt(STEAM / (2 * Math.PI * BOLTZMANN * heat));
    const bare = blownIn(LUMP, heat, 1, YEAR, 1e5);
    const label = `${bare} kg/m² a year from bare ice at ${heat} K`;
    assert.ok(Math.abs(bare / (free * YEAR) - 1) < 1e-3, label);
    const lit = (RADIATION * heat ** 4 * YEAR) / 2.5e6;
    const held = blownIn(LUMP, heat, 1, YEAR);
    assert.ok(held <= lit * (1 + 1e-9), `${held} for the ${lit} its light gives at ${heat} K`);
  }
});

const lastsOf = (mass: number, widthOf: (mass: number) => number, heat: number) => {
  const whole = 0.4 * mass;
  const light = 4 * RADIATION * heat ** 4;
  const state = (_: number, lost: number) => {
    const left = mass - lost;
    return { mass: left, radius: widthOf(left), heat, light, aloft: false, icy: 1, leaving: null };
  };
  const { lost } = blownOver(0, GIGAYEAR, { lost: 0, crust: 0 }, state, () => whole);
  return lost < 0.999 * whole;
};

test("the water of a moon lasts a billion years where published winds of steam leave it", () => {
  const widthOf = (mass: number) => Math.cbrt((3 * mass) / (4 * Math.PI * 2000));
  for (const [albedo, europa] of [
    [0.2, 1.49],
    [0.8, 0.74],
  ]) {
    const heatAt = (orbit: number) => balanceHeat(SUN_GLOW, orbit * ASTRONOMICAL_UNIT, albedo);
    let near = 0.3;
    let far = 4;
    for (let turn = 0; turn < 30; turn++) {
      const middle = (near + far) / 2;
      if (lastsOf(EUROPA[1], widthOf, heatAt(middle))) {
        far = middle;
      } else {
        near = middle;
      }
    }
    assert.ok(Math.abs(far / europa - 1) < 0.12, `a Europa of albedo ${albedo} from ${far} AU`);
  }
  const warm = balanceHeat(SUN_GLOW, 1.05 * ASTRONOMICAL_UNIT, 0.2);
  assert.ok(lastsOf(GANYMEDE[1], widthOf, warm), `a Ganymede at the ${warm} K of 1.05 AU`);
  const swollen = (mass: number) => 1.258 * EARTH_RADIUS * (mass / EARTH_MASS) ** 0.302;
  assert.ok(lastsOf(0.0268 * EARTH_MASS, swollen, 273.16), "a sea on 0.0268 Earths");
  assert.ok(!lastsOf(0.0268 * EARTH_MASS * 0.5, swollen, 273.16), "a sea on half of that");
});

test("the water a wind leaves on a growing body does not hang on the step", () => {
  const steadily = (light: number) =>
    recordOf(
      () => ({
        glow: 4 * Math.PI * ASTRONOMICAL_UNIT ** 2 * light,
        mass: SUN_MASS,
        heat: SUN_HEAT,
        hue: SUN_HEAT,
        hard: 0,
        ionizing: 0,
        wind: 0,
        ultraviolet: () => ({ hard: 0, far: 0, c: 0, b: 0, a: 0, flares: [] }),
      }),
      [],
      standing(ASTRONOMICAL_UNIT, YEAR),
    );
  let torn = 0;
  const planet: Course = { done: 10 * MILLION, airborne: false, dawn: 0 };
  const moon: Course = {
    ...planet,
    done: 3 * MILLION,
    host: { ...planet, done: 3 * MILLION, airborne: true, cubed: true },
  };
  const late = 100 * MILLION;
  const slow: Course = {
    ...planet,
    born: 60 * MILLION,
    done: late,
    host: { ...planet, done: late, airborne: true },
  };
  for (const [earths, icy, light, course = planet] of [
    [1e-8, 0.55, 265, slow],
    [1e-8, 0.55, 272, slow],
    [1e-8, 0.55, 285, slow],
    [4.6e-8, 0.55, 285, slow],
    [1e-8, 0.47, 310, moon],
    [1e-9, 0.47, 280, moon],
    [3e-8, 0.47, 320, moon],
    [0.0248, 0.45, 1100],
    [0.0248, 0.45, 1400],
    [0.0248, 0.45, 1800],
    [0.3, 0.5, 2e4],
    [1, 0.5, 2e5],
  ] as [earths: number, icy: number, light: number, course?: Course][]) {
    const whole = earths * EARTH_MASS;
    const widthAt = (grown: number, lying: number) => {
      const stony = whole * grown * (1 - icy);
      const mass = stony + lying;
      const rock = stony / mass;
      return radiusOf(mass, { iron: 0.3 * rock, rock: 0.7 * rock, ice: lying / mass, gas: 0 });
    };
    const lefts = [1, 2, 4, 8, 16].map((detail) => {
      const body = {
        whole,
        mass: whole,
        radius: widthAt(1, whole * icy),
        iceAt: () => icy,
        widthAt,
        room: 0,
        age: Math.max(10 * MILLION, course.done + MILLION),
      };
      return (pastOf(body, course, steadily(light), detail).nodes.at(-1)?.water ?? 0) / whole;
    });
    const label = `${earths} Earths, ${icy} of it water, under ${light} W/m²: ${lefts}`;
    const close = course === planet ? 1e-3 : 3e-3;
    assert.ok(Math.max(...lefts) - Math.min(...lefts) < close * icy, label);
    torn += lefts[0] > 0.01 * icy && lefts[0] < 0.9 * icy ? 1 : 0;
  }
  assert.ok(torn > 2, `${torn} bodies keep a part of their water`);
});

test("a body loses what the middle of a step takes, though neither end of the step takes any", () => {
  const span = 1e5 * YEAR;
  const [first, whole] = [2.2e19, 1.3e24];
  const grown = (time: number) => (Math.sqrt(first / whole) + time / span) ** 2 * whole;
  const cases = {
    "a body that is lit once it is born and grows too heavy to lose water": {
      massAt: grown,
      stateAt: (time: number) => ({ heat: 860, light: time > 0 ? 1.26e5 : 0, aloft: time > 0 }),
    },
    "a moon that is hot for two fifths of the step": {
      massAt: () => 0.025 * EARTH_MASS,
      stateAt: (time: number) => {
        const lit = time > 0.2 * span && time < 0.6 * span;
        return { heat: lit ? 300 : 120, light: lit ? 1900 : 50, aloft: lit };
      },
    },
  };
  for (const [name, { massAt, stateAt }] of Object.entries(cases)) {
    const waterAt = (time: number) => 0.4 * massAt(time);
    const state = (time: number, lost: number) => {
      const mass = massAt(time) - lost;
      return {
        ...stateAt(time),
        mass,
        radius: Math.cbrt((3 * mass) / (4 * Math.PI * 3000)),
        icy: 1,
        leaving: null,
      };
    };
    const over = (parts: number) => {
      let blown = { lost: 0, crust: 0 };
      for (let part = 0; part < parts; part++) {
        const [from, to] = [(part * span) / parts, ((part + 1) * span) / parts];
        blown = blownOver(from, to, blown, state, waterAt);
      }
      return blown.lost / waterAt(span);
    };
    const [one, many] = [over(1), over(512)];
    assert.ok(many > 0.01, `${name}: ${many} of its water`);
    assert.ok(Math.abs(one / many - 1) < 0.02, `${name}: ${one} in one step, ${many} in 512`);
  }
});

test("a moon loses its ice in the last bright days of its star, however long its steps", () => {
  for (const water of [0.2, 0.3, 0.5]) {
    const lefts = [1, 2, 4].map(
      (detail) =>
        probeOf({ suns: 2.1, orbit: 15, age: 1.2 * GIGAYEAR, earths: 2.5e-4, water, detail }).ice,
    );
    const label = `${water} of water: ${lefts}`;
    assert.ok(Math.max(...lefts) < 0.05 * water, label);
    assert.ok(Math.max(...lefts) - Math.min(...lefts) < 1e-3 * water, label);
  }
});

const meltedWorlds = () =>
  MELTED.map((world) => ({ label: world.label, physics: laidAs(world).bodies[1].physics }));

const WATER = GASES.indexOf("water");
const WATER_PER_HYDROGEN = 9;

const RAINED = 100 * BAR;

const fullest = (past: Surface[]) =>
  past.reduce((most, step, at) => (step.water > past[most].water ? at : most), 0);

const rainedOut = (past: Surface[]) =>
  past.findIndex(
    ({ gases, air }, at) => at > fullest(past) && (gases?.[WATER] ?? 0) * air < RAINED,
  );

function steamLiftedOf(
  { mass, lost, radius, vent }: Physics,
  { startOf = fullest, gasEnds = 0, thinnest = 0 } = {},
) {
  const past = vent?.past ?? [];
  const born = mass + lost;
  const start = startOf(past);
  assert.ok(start >= 0);
  let least = 0;
  let most = 0;
  for (let at = start + 1; at < past.length; at++) {
    const ends = [past[at - 1], past[at]];
    const span = ends[1].since - ends[0].since;
    const hard = ends.map(({ ultraviolet }) => ultraviolet?.hard ?? 0);
    const steam = Math.min(
      ...ends.map(({ gases, air }) => {
        const share = gases?.[WATER] ?? 0;
        return share * air < thinnest ? 0 : share;
      }),
    );
    const clear = Math.min(span, Math.max(0, ends[1].since - gasEnds));
    least += steam * liftable(born, radius, Math.min(...hard) * clear);
    const blown = ends.some(({ heat }) => !holdsGas(born, radius, heat, "water"));
    most += blown
      ? (Math.PI * radius ** 2 * Math.max(...ends.map(({ light }) => light ?? 0)) * span) /
        (EVAPORATION + escapeOf(born, radius) ** 2 / 2)
      : WATER_PER_HYDROGEN * liftable(born, radius, Math.max(...hard) * span);
  }
  const held = past[start]?.water ?? 0;
  const [first, last] = [past[start], past.at(-1)].map((step) =>
    step === undefined ? 0 : step.water + step.held,
  );
  return {
    dropped: first - last,
    least: Math.min(least, held),
    most,
    slack: trimmedOf(first),
  };
}

function meltedLoses(body: Physics | undefined, label: string, gasEnds?: number): void {
  assert.ok(body?.vent !== undefined, label);
  const parts = partsOf(body);
  const steps = parts.flatMap(({ vent }) => vent?.past ?? []);
  assert.ok(steps.length > 20, `${label}: ${steps.length} steps`);
  assert.ok(Number.isFinite(body.vent.carbon), `${label} gives off ${body.vent.carbon}`);
  const hottest = Math.max(...steps.map(({ heat }) => heat));
  assert.ok(hottest > 2000, `${label}: the most heat of its past, ${hottest} K`);
  const bare = (body.light / (4 * RADIATION)) ** 0.25;
  for (const [at, gas] of GASES.entries()) {
    if (HEAVY[at] && !holdsGas(body.mass + body.lost, body.radius, bare, gas)) {
      assert.equal(
        body.air * (body.gases[at] ?? 0),
        0,
        `${label}: ${gas} its wind takes at ${bare} K`,
      );
    }
  }
  for (const [at, part] of parts.entries()) {
    if ((part.vent?.past.length ?? 0) > 0) {
      const { dropped, least, most, slack } = steamLiftedOf(part, {
        gasEnds,
        thinnest: RAINED,
      });
      assert.ok(
        dropped >= least - slack && dropped <= most + slack,
        `${label}, part ${at}: ${dropped} kg of water lost since the most it held, where hard light lifts ${least} to ${most}`,
      );
    }
  }
}

const MELT_UNSEEN =
  "a held body reports the mean of its bands, and its molten ground is read from 1.41 times that mean, under the 1400 K at which rock melts, where its bands reach 2210 K: issue #503, rock.md and held-bands.md";

const STEAM_KEPT =
  "a world whose steam rained out keeps its water under thin air of nearly pure steam: from then to 12 billion years it loses at most 0.09 of the least that hard light lifts from it: issue #470, moist-leak.md";

test("a world whose steam rained out loses water as hard light lifts it: moist-leak.md", async (t) => {
  for (const world of LOST_SEAS) {
    await t.test(steamedLabel(world), { todo: STEAM_KEPT }, () => {
      const body = probeOf({ ...world, age: 12 * GIGAYEAR });
      const { dropped, least } = steamLiftedOf(body, { startOf: rainedOut });
      assert.ok(dropped >= least, `${dropped} kg of water lost where hard light lifts ${least}`);
    });
  }
});

test("a planet whose ground is as hot as its mantle gives off its carbon, keeps no gas its wind takes and loses steam as hard light lifts it: grip.md, water-loss.md", async (t) => {
  for (const { label, physics } of meltedWorlds()) {
    await t.test(label, () => {
      meltedLoses(physics, label);
    });
  }
  for (const { seed, name, body, label } of examplesOf("meltedGround")) {
    await t.test(label, () => {
      const gathered = gatheringsOf(seed, PICKS.meltedGround.plan);
      const home = gathered.find(({ record }) =>
        record?.bodies.some(({ fate }) => fate.kind === "listed" && fate.name === name),
      );
      assert.ok(home?.record, `${label}: no record of its growth`);
      meltedLoses(body.physics, label, home.record.end);
    });
  }
});

test("a bare planet held to its star has molten ground while a band of it is hotter than melting rock: rock.md, held-bands.md", async (t) => {
  for (const { label, physics } of meltedWorlds()) {
    const molten = partsOf(physics)
      .flatMap(({ vent }) => vent?.past ?? [])
      .filter(({ facing, air, high }) => facing && air === 0 && high > ROCK_MELT);
    assert.ok(molten.length > 5, `${label}: ${molten.length} such steps`);
    await t.test(label, { todo: MELT_UNSEEN }, () => {
      for (const step of molten) {
        const share = moltenOf({ ...physics, heat: step.heat, air: 0, gases: [], bands: step });
        const told = `${label} at ${step.since / GIGAYEAR} billion years, ${step.high} K by day`;
        assert.ok(share > 0, `${told}: ${share} of its ground is molten`);
      }
    });
  }
});
