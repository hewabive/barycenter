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
  holdsGas,
  SUN_GLOW,
  shareOf,
} from "../src/physics.ts";
import { sketchSystem } from "../src/system.ts";
import type { Gas } from "../src/types.ts";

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
  [54541, "Tatuth"],
  [236678, "Sudos"],
  [332102, "Suveth"],
  [696376, "Ridon"],
  [787501, "Viraa"],
];

test("a planet whose ground is as hot as its mantle gives off its carbon and loses its air", () => {
  for (const [seed, name] of MELTED) {
    const { bodies } = sketchSystem(seed, { star: null });
    const body = bodies.find((each) => each.name === name)?.physics;
    const label = `seed ${seed}, ${name}`;
    assert.ok(body?.vent !== undefined && body.vent.past.length > 20, label);
    assert.ok(Number.isFinite(body.vent.carbon), `${label} gives off ${body.vent.carbon}`);
    assert.ok(Math.max(...body.vent.past.map(({ heat }) => heat)) > 2000, label);
    assert.equal(body.air, 0, `${label}: ${shareOf(body, "nitrogen") * body.air} of nitrogen`);
  }
});
