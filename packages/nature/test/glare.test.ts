import assert from "node:assert/strict";
import { test } from "node:test";
import { glareAt, glareOf, xrayShare } from "../src/glare.ts";
import { metalTrack } from "../src/metals.ts";
import {
  ASTRONOMICAL_UNIT,
  DAY,
  GIGAYEAR,
  lifeOf,
  SUN_GLOW,
  SUN_MASS,
  SUN_RADIUS,
  spunDown,
  starStages,
  starTurn,
  YEAR,
} from "../src/physics.ts";
import { sketched } from "./systems.ts";

const AU = 4 * Math.PI * ASTRONOMICAL_UNIT ** 2;
const within = (value: number, aim: number, factor: number) =>
  value > aim / factor && value < aim * factor;
const sun = (age: number) => glareAt(SUN_MASS, age * GIGAYEAR, 0.5, null);

test("the X-rays of a star are saturated up to a Rossby number and fall from there", () => {
  assert.equal(xrayShare(0.05), 10 ** -3.13);
  assert.equal(xrayShare(0.16), 10 ** -3.13);
  assert.ok(within(xrayShare(1.6), 10 ** -5.83, 1.01));
  const now = sun(4.57);
  const ergs = now.xray * 1e7;
  assert.ok(ergs > 1e27 && ergs < 5e27, `the Sun sends ${ergs} erg/s of X-rays`);
});

test("a hot star sends 1e-7 of its light as X-rays before its main sequence, as Kunitomo and others (2021) take it, and next to none after", () => {
  const hot = 3 * SUN_MASS;
  const shareAt = (age: number) =>
    glareAt(hot, age * 1e6 * YEAR, 0.5, null).xray / lifeOf(hot, age * 1e6 * YEAR).glow;
  assert.ok(within(shareAt(0.3), 10 ** -3.13, 1.01), `${shareAt(0.3)} while it is stirred`);
  for (const age of [1.2, 2]) {
    assert.ok(within(shareAt(age), 1e-7, 1 + 1e-9), `${shareAt(age)} at ${age} million years`);
  }
  const settled = glareAt(hot, 0.1 * GIGAYEAR, 0.5, null).xray / lifeOf(hot, 0.1 * GIGAYEAR).glow;
  assert.ok(settled < 1e-10, `${settled} once settled`);
  const fed = glareAt(hot, 2e6 * YEAR, 0.5, null, 0, undefined, true).xray;
  assert.equal(fed, glareAt(hot, 2e6 * YEAR, 0.5, null).xray);
});

test("a young star sends 10^-0.43 as many X-rays while its disk feeds it, as Preibisch and others (2005) find in Orion", () => {
  for (const suns of [0.1, 0.5, 1, 1.5]) {
    const young = (fed: boolean) =>
      glareAt(suns * SUN_MASS, 2e6 * YEAR, 0.5, null, 0, undefined, fed).xray;
    const ratio = young(true) / young(false);
    assert.ok(within(ratio, 10 ** -0.43, 1 + 1e-9), `${ratio} at ${suns} Suns`);
  }
});

test("the hard light of a Sun follows the suns in time of Ribas and others (2005)", () => {
  for (const age of [0.1, 0.3, 0.65, 1, 1.6, 2.5, 4.57]) {
    const flux = (sun(age).hard / AU) * 1e3;
    const ribas = 29.7 * age ** -1.23;
    assert.ok(within(flux, ribas, 1.5), `${flux} erg/cm²/s at ${age} billion years`);
  }
  assert.ok(within(sun(0.02).xray / lifeOf(SUN_MASS, 0.02 * GIGAYEAR).glow, 10 ** -3.13, 1.001));
});

test("a red dwarf stirred all through stays fast and saturated until it spins down as Pass and others (2024) find", () => {
  const day = (suns: number, age: number) => {
    const born = suns * SUN_MASS;
    const time = age * GIGAYEAR;
    return starTurn(born, time, lifeOf(born, time), 0.5) / DAY;
  };
  assert.ok(day(0.25, 0.6) < 2.1, `${day(0.25, 0.6)} days at 600 million years`);
  assert.ok(day(0.25, 1.5) > 2 && day(0.25, 1.5) < 10, `${day(0.25, 1.5)} days at 1.5 billion`);
  for (const suns of [0.1, 0.2, 0.3]) {
    const down = spunDown(suns * SUN_MASS) / GIGAYEAR;
    assert.ok(within(down, 5.9 - 15.4 * Math.max(suns, 0.1), 1.001));
    const before = glareAt(suns * SUN_MASS, 0.9 * down * GIGAYEAR, 0.5, null);
    const after = glareAt(suns * SUN_MASS, 1.3 * down * GIGAYEAR, 0.5, null);
    const glow = (age: number) => lifeOf(suns * SUN_MASS, age * down * GIGAYEAR).glow;
    assert.ok(within(before.xray / glow(0.9), 10 ** -3.13, 1.001), `${suns} Suns before`);
    const fall = Math.log10(before.hard / glow(0.9) / (after.hard / glow(1.3)));
    assert.ok(fall > 1 && fall < 3, `${suns} Suns: the hard light falls ${fall} decades`);
    assert.ok(day(suns, 1.3 * down) > 30, `${suns} Suns turn in ${day(suns, 1.3 * down)} days`);
  }
});

test("a star of other metals turns by its own track and brakes as a giant once its own main sequence ends", () => {
  const plain = sun(4.57).rossby;
  for (const metals of [-0.5, -0.25, 0.25]) {
    const rossby = glareAt(SUN_MASS, 4.57 * GIGAYEAR, 0.5, null, metals).rossby;
    assert.ok(within(rossby, plain, 1.25), `a Sun of ${metals} at 4.57 billion years: ${rossby}`);
  }
  for (const [suns, metals] of [
    [1, -0.5],
    [2, -0.3],
  ]) {
    const born = suns * SUN_MASS;
    const track = metalTrack(born, metals);
    const [, turned, climbed] = track.stages;
    const time = (turned + climbed) / 2;
    assert.ok(time < starStages(born)[0], `${suns} Suns of ${metals} climb first`);
    assert.equal(track.life(time).spent, 0);
    const rossby = glareAt(born, time, 0.5, null, metals).rossby;
    assert.ok(rossby >= 2 * (1 - 1e-9), `${suns} Suns of ${metals} past it: ${rossby}`);
  }
});

test("the ultraviolet of a Sun follows Claire and others (2012), and that of red dwarfs is far weaker", () => {
  const at = (age: number) => {
    const glare = sun(age);
    return [glare.c, glare.b, glare.a].map((power) => power / AU);
  };
  const claire: [number, number[]][] = [
    [0.16, [3.891, 10.72, 55.31]],
    [4.56, [6.863, 17.47, 85.89]],
  ];
  for (const [age, bands] of claire) {
    at(age).forEach((flux, index) => {
      assert.ok(within(flux, bands[index], 1.2), `${flux} W/m² at ${age} in band ${index}`);
    });
  }
  assert.ok(within(((sun(4.56).far / AU) * 1e3) / 113, 1, 1.5));
  const young = sun(0.66).c / AU;
  const earthLike = (suns: number, radii: number, glow: number, days: number) => {
    const glare = glareOf(
      { mass: suns * SUN_MASS, radius: radii * SUN_RADIUS, glow: glow * SUN_GLOW },
      days * DAY,
    );
    return (glare.c / (glow * SUN_GLOW)) * 1361;
  };
  const quiet = young / earthLike(0.31, 0.3, 0.012, 130);
  assert.ok(quiet > 100 && quiet < 1000, `a quiet red dwarf sends ${quiet} times less`);
  const active = earthLike(0.42, 0.43, 0.024, 2.23) / 0.9;
  assert.ok(within(active, 0.094, 2), `AD Leo sends ${active} W/m² below 280 nm`);
});

test("flares come as often as measured on the Sun and on saturated red dwarfs", () => {
  const [often, rare] = sun(4.57).flares.map((rate) => rate * YEAR);
  assert.ok(often > 0.3 && often < 1.5, `${often} flares above 10^32 erg a year`);
  assert.ok(rare > 1.7e-4 && rare < 1e-2, `${rare} flares above 10^34 erg a year`);
  const dwarf = glareOf(
    { mass: 0.2 * SUN_MASS, radius: 0.22 * SUN_RADIUS, glow: 0.0045 * SUN_GLOW },
    DAY,
  );
  const medina = (dwarf.flares[0] * DAY) / 1.52;
  assert.ok(within(medina, Math.exp(-1.32), 3), `${medina} flares a day above 1.5·10^32 erg`);
});

test("every body that keeps a past keeps the ultraviolet at the top of its air", () => {
  const { bodies } = sketched(14, { star: null });
  let kept = 0;
  for (const body of bodies) {
    for (const surface of body.physics.vent?.past ?? []) {
      const light = surface.ultraviolet;
      assert.ok(light !== undefined, body.name);
      assert.ok(light.a > light.far && light.flares[0] >= light.flares[1], body.name);
      kept += 1;
    }
  }
  assert.ok(kept > 20, `${kept} steps`);
});
