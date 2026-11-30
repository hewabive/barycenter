import assert from "node:assert/strict";
import { test } from "node:test";
import { GIGAYEAR, sketchSystem } from "../src/index.ts";
import { climateOf, EARTH_LIGHT, moltenOf, stocked } from "../src/physics.ts";
import { type Beneath, deepGround } from "../src/steam.ts";
import type { Gas } from "../src/types.ts";

const BAR = 1e5;
const EARTH_PULL = 9.81;
const VENUS_PULL = 8.87;
const SUN = 5800;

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
    const rock = 1700 * (bars > 1e4 ? 1.2 : 1.01);
    assert.ok(deep >= lit && deep <= Math.max(lit, rock), `${bars} bar: ${lit} to ${deep}`);
  }
});

test("the ground of a world that ran away warms as its star brightens and melts only late", () => {
  const ages = [0.98, 1.05, 1.1, 1.15, 1.17];
  const grounds = ages.map((age) => {
    const system = sketchSystem(410114, { settled: false, star: null, age: age * GIGAYEAR });
    const norath = system.bodies.find(({ name }) => name === "Norath");
    assert.ok(norath !== undefined);
    return norath.physics;
  });
  assert.ok(moltenOf(grounds[0]) === 0 && grounds[0].heat > 1100, `${grounds[0].heat}`);
  for (let at = 1; at < grounds.length; at++) {
    assert.ok(grounds[at].heat > grounds[at - 1].heat + 20, `${ages[at]}: ${grounds[at].heat}`);
  }
  assert.ok(moltenOf(grounds[grounds.length - 1]) > 0.5, `${grounds[grounds.length - 1].heat}`);
});
