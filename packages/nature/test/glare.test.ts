import assert from "node:assert/strict";
import { test } from "node:test";
import { activeRossby, glareAt, glareOf, xrayShare } from "../src/glare.ts";
import { metalTrack, settledIn } from "../src/metals.ts";
import {
  ASTRONOMICAL_UNIT,
  DAY,
  GIGAYEAR,
  lifeOf,
  SUN_GLOW,
  SUN_HEAT,
  SUN_MASS,
  SUN_RADIUS,
  starStages,
  starTurn,
  turnover,
  YEAR,
} from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";

const AU = 4 * Math.PI * ASTRONOMICAL_UNIT ** 2;
const within = (value: number, aim: number, factor: number) =>
  value > aim / factor && value < aim * factor;
const sun = (age: number) => glareAt(SUN_MASS, age * GIGAYEAR, 0.5, null);

test("the X-rays of a star are saturated up to a Rossby number and fall from there", () => {
  assert.equal(xrayShare(0.05), 10 ** -3.13);
  const last = (0.13 * 14.45 * DAY) / turnover(SUN_HEAT);
  assert.ok(within(last, 0.146, 1.01), `${last} on the turnover of the day`);
  assert.equal(xrayShare(last * (1 - 1e-9)), 10 ** -3.13);
  assert.ok(within(xrayShare(10 * last), 10 ** -5.83, 1 + 1e-9));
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

const SUNS_IN_TIME: [string, number, number, number, number][] = [
  ["EK Draconis", 1.06, 2.68, 0.1, 0.9],
  ["Pi1 Ursae Majoris", 1.03, 4.9, 0.3, 0.902],
  ["Chi1 Orionis", 1.01, 5.24, 0.3, 0.902],
  ["Kappa1 Ceti", 1.02, 9.21, 0.65, 0.91],
  ["Beta Comae", 1.1, 12, 1.6, 0.925],
  ["the Sun", 1, 25.4, 4.6, 1],
  ["Beta Hydri", 1.1, 28, 6.7, 1.1],
];
const ribasAt = (age: number) => 29.7 * age ** -1.23;
const sentTo = (hard: number) => (hard / AU) * 1e3;
const middle = (values: number[]) =>
  [...values].sort((left, right) => left - right)[values.length >> 1];

test("each of the suns in time sends, turning in its own day, the hard light Ribas and others (2005) fit to them", () => {
  const ratios = SUNS_IN_TIME.map(([name, suns, days, age, wide]) => {
    const mass = suns * SUN_MASS;
    const { hard } = glareAt(mass, age * GIGAYEAR, 0.5, days * DAY);
    const scaled = ((wide * SUN_RADIUS) / lifeOf(mass, age * GIGAYEAR).radius) ** 2;
    const ratio = (sentTo(hard) * scaled) / ribasAt(age);
    assert.ok(within(ratio, 1, 2), `${name}: ${ratio}`);
    return ratio;
  });
  const mean = Math.exp(ratios.reduce((sum, ratio) => sum + Math.log(ratio), 0) / ratios.length);
  assert.ok(within(mean, 1, 1.5), `${mean} on the mean`);
});

test("the middle Sun sends the hard light of Ribas and others (2005) from 300 million years on", () => {
  for (const age of [0.3, 0.65, 1, 1.6, 2.5, 4.57]) {
    const flux = sentTo(sun(age).hard);
    assert.ok(within(flux, ribasAt(age), 1.5), `${flux} erg/cm²/s at ${age} billion years`);
  }
  assert.ok(within(sun(0.02).xray / lifeOf(SUN_MASS, 0.02 * GIGAYEAR).glow, 10 ** -3.13, 1.001));
});

test("EK Draconis, turning in 2.68 days at 100 million years where Suns of the Pleiades take 4, sends more than the middle Sun and less than a fast one", () => {
  const [slower, faster] = [0.5, 0.05].map((luck) =>
    sentTo(glareAt(SUN_MASS, 0.1 * GIGAYEAR, luck, null).hard),
  );
  const [, suns, days] = SUNS_IN_TIME[0];
  const own = sentTo(glareAt(suns * SUN_MASS, 0.1 * GIGAYEAR, 0.5, days * DAY).hard);
  for (const flux of [own, ribasAt(0.1)]) {
    assert.ok(slower < flux && flux < faster, `${flux} between ${slower} and ${faster}`);
  }
});

const DONAHUE: [string, number, number, number, number][] = [
  ["HD 201092", 0.64, 4073, 37.84, -5.58],
  ["HD 131156 B", 0.67, 4158, 11.94, -4.54],
  ["HD 201091", 0.72, 4298, 35.37, -5.39],
  ["HD 190007", 0.8, 4642, 28.95, -5.11],
  ["HD 16160", 0.84, 4785, 48, -5.76],
  ["HD 115404", 0.86, 4852, 18.47, -5.08],
  ["HD 155886", 0.86, 4856, 20.69, -5.02],
  ["HD 160346", 0.86, 4862, 36.4, -5.59],
  ["HD 4628", 0.88, 4954, 38.5, -6.11],
  ["HD 22049", 0.88, 4937, 11.68, -4.8],
  ["HD 166620", 0.89, 4958, 42.4, -6.18],
  ["HD 17925", 0.91, 5037, 6.76, -4.12],
  ["HD 10476", 0.92, 5098, 35.2, -6.44],
  ["HD 149661", 0.93, 5116, 21.07, -5.08],
  ["HD 131156 A", 0.96, 5248, 6.31, -4.41],
  ["HD 152391", 0.97, 5266, 11.43, -4.4],
  ["HD 101501", 0.99, 5347, 16.68, -5.15],
  ["Sun", 1, 5780, 26.09, -6.24],
  ["HD 26913", 1, 5397, 7.15, -4.63],
  ["HD 155885", 1, 5391, 21.11, -5.04],
  ["HD 82885", 1.04, 5497, 18.6, -5.01],
  ["HD 1835", 1.1, 5687, 7.78, -4.43],
  ["HD 39587", 1.12, 5739, 5.36, -4.53],
  ["HD 206860", 1.13, 5775, 4.86, -4.39],
  ["HD 78366", 1.14, 5827, 9.67, -4.72],
  ["HD 190406", 1.14, 5825, 13.94, -5.68],
  ["HD 114710", 1.17, 5905, 12.35, -5.66],
  ["HD 106516", 1.18, 5945, 6.91, -5.82],
  ["HD 35296", 1.22, 6060, 3.56, -4.39],
  ["HD 141004", 1.24, 6131, 25.8, -6.2],
];

test("the middle star of each span of mass sends the X-rays its day gives, in the unbiased sample of Wright and others (2011)", () => {
  const gaps = DONAHUE.map(([, suns, heat, days, share]) => {
    const rossby = activeRossby({ mass: suns * SUN_MASS, heat }, days * DAY);
    return { suns, gap: Math.log10(xrayShare(rossby)) - share };
  });
  for (const [least, most] of [
    [0.6, 0.9],
    [0.9, 1.25],
  ]) {
    const own = gaps.filter(({ suns }) => suns >= least && suns < most).map(({ gap }) => gap);
    assert.ok(own.length > 9, `${own.length} stars`);
    assert.ok(Math.abs(middle(own)) < Math.log10(1.5), `${least} to ${most}: ${middle(own)}`);
  }
});

test("a red dwarf stirred all through sends its full X-rays for billions of years, as long as Pass and others (2024) find within 1.75 times, and little after", () => {
  const at = (suns: number, age: number, freed: number) => {
    const born = suns * SUN_MASS;
    const time = age * GIGAYEAR;
    const own = lifeOf(born, time);
    const day = starTurn(born, time, own, 0.5, [], undefined, 0, freed * 1e6 * YEAR);
    const { xray, hard } = glareAt(born, time, 0.5, day);
    return { days: day / DAY, share: xray / own.glow, hard: hard / own.glow };
  };
  for (const [suns, freed] of [
    [0.1, 0.23],
    [0.15, 0.53],
    [0.2, 1.1],
    [0.25, 1.22],
    [0.3, 1.49],
  ]) {
    let [low, high] = [0.05, 13];
    for (let halving = 0; halving < 30; halving++) {
      const age = Math.sqrt(low * high);
      [low, high] = at(suns, age, freed).share > 0.99 * 10 ** -3.13 ? [age, high] : [low, age];
    }
    assert.ok(within(low, 5.9 - 15.4 * suns, 1.75), `${suns} Suns are quiet from ${low}`);
    const [before, after] = [0.9, 2].map((times) => at(suns, times * low, freed));
    assert.ok(within(before.share, 10 ** -3.13, 1.001), `${suns} Suns before`);
    const fall = Math.log10(before.hard / after.hard);
    assert.ok(fall > 1 && fall < 3, `${suns} Suns: the hard light falls ${fall} decades`);
    assert.ok(before.days < 21 && after.days > 30, `${suns}: ${before.days}, ${after.days} days`);
  }
});

test("a star of other metals turns by its own track and brakes as a giant once its own main sequence ends", () => {
  const age = 4.57 * GIGAYEAR;
  for (const metals of [-0.5, -0.25, 0.25]) {
    const { rossby } = glareAt(SUN_MASS, age, 0.5, null, metals);
    const alike = (age * settledIn(SUN_MASS, 0).main) / settledIn(SUN_MASS, metals).main;
    const plain = glareAt(SUN_MASS, alike, 0.5, null).rossby;
    assert.ok(within(rossby, plain, 1.1), `a Sun of ${metals} at 4.57 billion years: ${rossby}`);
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

const RED_DWARFS: [
  name: string,
  suns: number,
  radii: number,
  light: number,
  days: number,
  c: number,
  b: number,
  far: number,
][] = [
  ["Proxima", 0.123, 0.147, 0.5997, 88.977, 33.1, 13.6, 180.0],
  ["GJ 1214", 0.181, 0.204, 1.343, 125, 16.1, 25.0, 28.7],
  ["GJ 1132", 0.194, 0.215, 1.67, 129.15, 9.6, 17.0, 36.2],
  ["GJ 581", 0.307, 0.31, 4.56, 132.5, 10.9, 37.0, 15.2],
  ["GJ 667C", 0.327, 0.337, 5.51, 103.9, 25.1, 85.7, 77.6],
  ["GJ 876", 0.346, 0.372, 5.01, 87.3, 15.2, 20.9, 31.4],
  ["GJ 436", 0.425, 0.432, 9.42, 44.09, 20.2, 49.7, 31.5],
  ["GJ 832", 0.441, 0.442, 10.6, 45.7, 41.6, 147.1, 53.0],
  ["GJ 176", 0.485, 0.474, 13.46, 39.3, 41.0, 87.1, 42.1],
];

test("nine red dwarfs send, turning in their own days, the ultraviolet the Hubble telescope saw", () => {
  const gaps = RED_DWARFS.map(([name, suns, radii, light, days, c, b, far]) => {
    const glow = light * 1e24;
    const star = { mass: suns * SUN_MASS, radius: radii * SUN_RADIUS, glow };
    const sent = glareOf(star, days * DAY);
    const own = [sent.c / c, sent.b / b, sent.far / far].map((gap) => (1e6 * gap) / glow);
    own.forEach((gap, index) => {
      const band = ["200 to 280 nm", "280 to 315 nm", "under 200 nm"][index];
      assert.ok(within(gap, 1, 2.7), `${name}: ${gap} times from ${band}`);
    });
    return own.map(Math.log);
  });
  for (const index of [0, 1, 2]) {
    const wide = Math.sqrt(gaps.reduce((sum, own) => sum + own[index] ** 2, 0) / gaps.length);
    assert.ok(wide < Math.log(1.75), `${Math.exp(wide)} times in the root mean`);
  }
});

test("a red dwarf at its full level sends the light below 280 nm of the two liveliest the Hubble telescope saw", () => {
  const glow = 0.0038 * SUN_GLOW;
  const star = { mass: 0.17 * SUN_MASS, radius: 0.2 * SUN_RADIUS, glow };
  const full = (1e6 * glareOf(star, DAY).c) / glow;
  for (const [name, seen] of [
    ["GJ 729", 198],
    ["LHS 2686", 170],
  ] as const) {
    assert.ok(within(full, seen, 1.5), `${full} against ${seen} of ${name}`);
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
  const calm = (0.9 * earthLike(0.426, 0.43, 0.0227, 2.2399)) / 0.094;
  assert.ok(calm > 1 && calm < 3, `AD Leo sends ${calm} times what its calmest spectra show`);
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

const AIRY = [
  { what: "an Earth of the Sun", suns: 1, earths: 1, age: 4.5 * GIGAYEAR },
  { what: "a held world of a red dwarf", suns: 0.2, earths: 0.5, tied: true, light: 0.8 },
  { what: "a small frozen world", suns: 0.7, earths: 0.1, light: 0.3 },
];

test("given worlds that keep a past keep the ultraviolet at the top of their air at every step of it", () => {
  for (const { what, ...world } of AIRY) {
    const past = probeOf({ age: 2 * GIGAYEAR, ...world }).vent?.past ?? [];
    assert.ok(past.length > 20, `${what} keeps ${past.length} steps`);
    for (const { since, ultraviolet: light } of past) {
      const label = `${what} at ${since / GIGAYEAR}`;
      assert.ok(light !== undefined, label);
      assert.ok(light.a > light.far && light.flares[0] >= light.flares[1], label);
    }
  }
});
