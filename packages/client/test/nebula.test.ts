import assert from "node:assert/strict";
import { test } from "node:test";
import { LUMENS, SUN_MASS, SUN_RADIUS, YEAR } from "@barycenter/nature";
import { ionizing, type Nebula, nebulaOf } from "../src/nebula.ts";
import { lumaOf } from "../src/spectra.ts";

const PARSEC = 3.0857e16;
const kernel = { radius: 0.35 * SUN_RADIUS, heat: 80000 };
const spent = { radius: 0.013 * SUN_RADIUS, heat: 140000 };
const shellAt = (years: number, physics: { radius: number; heat: number }) => {
  const since = years * YEAR;
  const shell = { radius: 1, reach: 42000 * since, since, mass: 0.94 * SUN_MASS };
  const nebula = nebulaOf({ shell, physics } as Parameters<typeof nebulaOf>[0]);
  assert.ok(nebula !== null);
  return nebula;
};

const lumaAcross = ({ reach, layers }: Nebula, off: number): number => {
  const half = (out: number) => Math.sqrt(Math.max(0, out * out - off * off));
  return layers.reduce((sum, { out, sent }, at) => {
    const before = at === 0 ? 0 : half(layers[at - 1].out);
    return sum + 2 * reach * lumaOf(sent) * (half(out) - before);
  }, 0);
};

test("a star of 80 000 K and of 4500 Suns of light sends some 10^47.5 photons that ionize", () => {
  const photons = Math.log10(ionizing(kernel, 13.6));
  assert.ok(Math.abs(photons - 47.5) < 0.15, `10^${photons}`);
});

test("a shell round a bright core glows in the red of hydrogen as real ones of its size", () => {
  for (const years of [2500, 5000, 10000, 20000]) {
    const { reach, balmer } = shellAt(years, kernel);
    const mean = (1000 * balmer) / (4 * Math.PI ** 2 * reach ** 2);
    const seen = -5.4 - 3.63 * Math.log10(reach / PARSEC);
    const off = Math.log10(mean) - seen;
    assert.ok(Math.abs(off) < 0.6, `${years} years: ${off} of a power of ten off`);
  }
});

test("a faint core lights only the inside of its shell, and all of it as the shell thins", () => {
  const [young, old] = [1000, 20000].map((years) => shellAt(years, spent));
  assert.ok(young.lit < 0.1 * young.gathered, `${young.lit / young.gathered} of the young`);
  assert.ok(Math.abs(old.lit / old.gathered - 1) < 1e-6, `${old.lit / old.gathered} of the old`);
});

test("a shell is a ring brighter at its rim than in its middle, and darker as it grows", () => {
  const shells = [1000, 3000, 9000].map((years) => shellAt(years, spent));
  for (const shell of shells) {
    assert.ok(lumaAcross(shell, 0.45) > 1.5 * lumaAcross(shell, 0));
  }
  const middles = shells.map((shell) => LUMENS * lumaAcross(shell, 0));
  assert.ok(middles[0] > 5 * middles[1] && middles[1] > 5 * middles[2], `${middles}`);
});
