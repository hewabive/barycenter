import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  balanceHeat,
  DALTON,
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
} from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";
import { GASES, type Gas, type Physics } from "../src/types.ts";
import { examplesOf } from "./examples.ts";
import { sketched } from "./systems.ts";
import { LOST_SEAS, steamedLabel } from "./worlds.ts";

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

const MELTED: [seed: number, name: string][] = [
  [55, "Arvem"],
  [60, "Rituth"],
];

const WATER = GASES.indexOf("water");
const WATER_PER_HYDROGEN = 9;

function steamLiftedOf({ mass, lost, radius, vent }: Physics) {
  const past = vent?.past ?? [];
  const born = mass + lost;
  const peak = past.reduce((most, step, at) => (step.water > past[most].water ? at : most), 0);
  let least = 0;
  let most = 0;
  for (let at = peak + 1; at < past.length; at++) {
    const ends = [past[at - 1], past[at]];
    const span = ends[1].since - ends[0].since;
    const hard = ends.map(({ ultraviolet }) => ultraviolet?.hard ?? 0);
    const steam = Math.min(...ends.map(({ gases }) => gases?.[WATER] ?? 0));
    least += steam * liftable(born, radius, Math.min(...hard) * span);
    most += WATER_PER_HYDROGEN * liftable(born, radius, Math.max(...hard) * span);
  }
  const held = past[peak]?.water ?? 0;
  return { dropped: held - (past.at(-1)?.water ?? 0), least: Math.min(least, held), most };
}

function meltedLoses(body: Physics | undefined, label: string): void {
  assert.ok(body?.vent !== undefined && body.vent.past.length > 20, label);
  assert.ok(Number.isFinite(body.vent.carbon), `${label} gives off ${body.vent.carbon}`);
  const hottest = Math.max(...body.vent.past.map(({ heat }) => heat));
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
  const { dropped, least, most } = steamLiftedOf(body);
  assert.ok(
    dropped >= least && dropped <= most,
    `${label}: ${dropped} kg of water lost since the most it held, where hard light lifts ${least} to ${most}`,
  );
}

const MELT_UNSEEN =
  "a held body reports the mean of its bands, and its molten ground is read from 1.41 times that mean, under the 1400 K at which rock melts, where its bands reach 1979 K: issue #503, rock.md and held-bands.md";

const STEAM_KEPT =
  "a world whose steam rained out and froze over keeps its water under 2 to 32 Pa of air: at 12 billion years it has lost 0.29 to 0.92 of the least that hard light lifts from it: issue #470, moist-leak.md";

test("a world that froze over after its steam rained out loses water as hard light lifts it: moist-leak.md", async (t) => {
  for (const world of LOST_SEAS) {
    await t.test(steamedLabel(world), { todo: STEAM_KEPT }, () => {
      const { dropped, least } = steamLiftedOf(probeOf({ ...world, age: 12 * GIGAYEAR }));
      assert.ok(dropped >= least, `${dropped} kg of water lost where hard light lifts ${least}`);
    });
  }
});

test("a planet whose ground is as hot as its mantle gives off its carbon, keeps no gas its wind takes and loses steam as hard light lifts it: grip.md, water-loss.md", async (t) => {
  for (const [seed, name] of MELTED) {
    const label = `seed ${seed}, ${name}`;
    await t.test(label, () => {
      const { bodies } = sketched(seed, { star: null });
      meltedLoses(bodies.find((each) => each.name === name)?.physics, label);
    });
  }
  for (const { body, label } of examplesOf("meltedGround")) {
    await t.test(label, () => {
      meltedLoses(body.physics, label);
    });
  }
});

test("a bare planet held to its star has molten ground while a band of it is hotter than melting rock: rock.md, held-bands.md", async (t) => {
  for (const [seed, name] of MELTED) {
    const label = `seed ${seed}, ${name}`;
    const { bodies } = sketched(seed, { star: null });
    const physics = bodies.find((each) => each.name === name)?.physics;
    const molten = (physics?.vent?.past ?? []).filter(
      ({ facing, air, high }) => facing && air === 0 && high > ROCK_MELT,
    );
    assert.ok(physics !== undefined && molten.length > 5, `${label}: ${molten.length} such steps`);
    await t.test(label, { todo: MELT_UNSEEN }, () => {
      for (const step of molten) {
        const share = moltenOf({ ...physics, heat: step.heat, air: 0, gases: [], bands: step });
        const told = `${label} at ${step.since / GIGAYEAR} billion years, ${step.high} K by day`;
        assert.ok(share > 0, `${told}: ${share} of its ground is molten`);
      }
    });
  }
});
