import assert from "node:assert/strict";
import { test } from "node:test";
import { lifeIn, metalTrack, stagesIn } from "../src/metals.ts";
import { GIGAYEAR, lifeOf, SUN_MASS, starDawn, starStages, YEAR } from "../src/physics.ts";

const ZEVES = [1.3299169713397736, 0.18369940095808387];

const near = (value: number, wanted: number, off: number, what: string) =>
  assert.ok(Math.abs(value - wanted) <= off, `${what}: ${value}, not ${wanted} within ${off}`);

function shiftAt(suns: number, metals: number, own: number, plain: number) {
  const born = suns * SUN_MASS;
  const { dawn, ends, at } = metalTrack(born, metals);
  const [settled, main] = [starDawn(born), starStages(born)[0]];
  const star = at(dawn + own * (ends[0] - dawn));
  const sun = lifeOf(born, settled + plain * (main - settled));
  return {
    life: Math.log10((ends[0] - dawn) / (main - settled)),
    light: Math.log10(star.glow / sun.glow),
    width: Math.log10(star.radius / sun.radius),
  };
}

interface Row {
  metals: number;
  life: number;
  share: number;
  light: number;
  width: number;
}

function checkRows(suns: number, sun: Row, rows: Row[], off: number) {
  for (const { metals, life, share, light, width } of rows) {
    const what = `${suns} Suns at ${metals}`;
    const shift = shiftAt(suns, metals, share, sun.share);
    near(shift.life, Math.log10(life / sun.life), off, `life of ${what}`);
    near(shift.light, light - sun.light, off, `light of ${what}`);
    near(shift.width, width - sun.width, off, `radius of ${what}`);
  }
}

test("a star with the metals of the Sun is the star of the generator", () => {
  for (const suns of [0.08, 0.1, 0.22, 0.5, 0.77, 1, 1.33, 2, 2.05, 3, 7, 15, 33, 70, 120]) {
    const track = metalTrack(suns * SUN_MASS, 0);
    for (let step = 0; step < 120; step++) {
      const age = 10 ** (4 + step / 20) * YEAR;
      const [star, life] = [track.at(age), lifeOf(suns * SUN_MASS, age)];
      near(star.glow / life.glow, 1, 1e-9, `light of ${suns} Suns`);
      near(star.radius / life.radius, 1, 1e-9, `radius of ${suns} Suns`);
      assert.equal(star.mass, life.mass);
    }
    const [main, , climbed, relit, last] = starStages(suns * SUN_MASS);
    for (const [index, end] of [main, climbed, relit, last].entries()) {
      near(track.ends[index] / end, 1, 1e-9, `stage of ${suns} Suns`);
    }
  }
});

const MIST_SUN = { metals: 0, life: 9.8776, share: 0.4515, light: 0.0411, width: 0.0094 };
const MIST_HEAVY = { metals: 0, life: 0.64336, share: 0.6901, light: 1.6991, width: 0.4105 };

test("at the nodes of its tables a star shifts as the tracks of MIST 1.2 do", () => {
  checkRows(
    1,
    MIST_SUN,
    [
      { metals: -0.5, life: 6.8516, share: 0.4829, light: 0.2469, width: 0.0253 },
      { metals: 0.25, life: 12.21, share: 0.4245, light: -0.0856, width: -0.0044 },
    ],
    0.002,
  );
  checkRows(
    2.4,
    MIST_HEAVY,
    [{ metals: -0.5, life: 0.50502, share: 0.7181, light: 1.8542, width: 0.3362 }],
    0.002,
  );
  checkRows(
    5,
    { metals: 0, life: 0.098995, share: 0.7148, light: 2.9366, width: 0.5919 },
    [{ metals: 0.5, life: 0.10094, share: 0.6484, light: 2.8505, width: 0.6386 }],
    0.002,
  );
});

test("between the nodes of its tables it stays within a hundredth of those tracks", () => {
  checkRows(
    1,
    MIST_SUN,
    [{ metals: -0.75, life: 6.0818, share: 0.5133, light: 0.3258, width: 0.028 }],
    0.01,
  );
  checkRows(
    1.24,
    { metals: 0, life: 4.4566, share: 0.528, light: 0.4816, width: 0.1424 },
    [{ metals: -0.75, life: 2.8331, share: 0.6032, light: 0.7451, width: 0.1111 }],
    0.01,
  );
  checkRows(
    0.65,
    { metals: 0, life: 45.405, share: 0.4317, light: -0.8095, width: -0.1701 },
    [{ metals: 0.25, life: 54.17, share: 0.402, light: -0.9321, width: -0.1746 }],
    0.01,
  );
  checkRows(
    6.4,
    { metals: 0, life: 0.056343, share: 0.7162, light: 3.3192, width: 0.6513 },
    [{ metals: -1, life: 0.051013, share: 0.7425, light: 3.424, width: 0.5381 }],
    0.01,
  );
});

test("poor in metals it shifts as the tracks of other codes, rich in them further", () => {
  const dartmouth = [
    [0.7, -0.5, -0.163, 0.221],
    [1, -0.5, -0.162, 0.215],
    [1.5, -0.5, -0.146, 0.186],
    [1, -1, -0.228, 0.334],
    [0.7, 0.5, 0.038, -0.118],
    [1, 0.5, 0.016, -0.123],
    [1.5, 0.5, 0.05, -0.122],
  ];
  const yale = [
    [0.7, -0.5, -0.171, 0.197],
    [1, -0.5, -0.16, 0.193],
    [1.5, -0.5, -0.134, 0.171],
    [1, -1, -0.24, 0.316],
    [0.7, 0.5, 0.083, -0.131],
    [1, 0.5, 0.083, -0.154],
    [1.5, 0.5, 0.091, -0.159],
  ];
  const garching = [
    [0.7, -0.5, -0.156, 0.201],
    [1, -0.5, -0.151, 0.196],
    [1.5, -0.5, -0.134, 0.168],
    [1, -1, -0.241, 0.326],
    [0.7, 0.5, 0.052, -0.137],
    [1, 0.5, 0.071, -0.148],
    [1.5, 0.5, 0.094, -0.149],
  ];
  const parsec = [
    [1, -0.3, -0.098, 0.126],
    [2.5, -0.3, -0.063, 0.085],
    [1, 0.3, 0.07, -0.113],
    [2.5, 0.3, 0.046, -0.08],
  ];
  const codes = { dartmouth, yale, garching, parsec };
  for (const [code, rows] of Object.entries(codes)) {
    for (const [suns, metals, life, light] of rows) {
      const off = metals < 0 ? 0.035 : code === "dartmouth" ? 0.12 : 0.08;
      const shift = shiftAt(suns, metals, 0.5, 0.5);
      near(shift.life, life, off, `life of ${suns} Suns at ${metals} against ${code}`);
      near(shift.light, light, off, `light of ${suns} Suns at ${metals} against ${code}`);
    }
  }
});

test("a red dwarf dims with metals no further than PARSEC makes it", () => {
  for (const suns of [0.1, 0.2, 0.3]) {
    const born = suns * SUN_MASS;
    const light = (metals: number) =>
      Math.log10(metalTrack(born, metals).at(5 * GIGAYEAR).glow / lifeOf(born, 5 * GIGAYEAR).glow);
    const [poor, rich, richest] = [-0.28, 0.3, 0.5].map(light);
    assert.ok(poor > -0.005 && poor < 0.075, `${suns} Suns at -0.28: ${poor}`);
    assert.ok(rich <= 0.005 && rich > -0.075, `${suns} Suns at +0.3: ${rich}`);
    assert.ok(richest <= 0.005 && richest > -0.1, `${suns} Suns at +0.5: ${richest}`);
  }
});

test("more metals make a star dimmer, cooler and longer-lived", () => {
  for (const suns of [0.7, 1, 1.5, 2.5, 4]) {
    const tracks = [-2, -1, -0.5, -0.25, 0, 0.25, 0.5].map((metals) =>
      metalTrack(suns * SUN_MASS, metals),
    );
    for (const [index, track] of tracks.entries()) {
      const before = tracks[index - 1];
      if (before === undefined) {
        continue;
      }
      assert.ok(track.ends[0] > before.ends[0], `life of ${suns} Suns`);
      const age = 0.5 * before.ends[0];
      assert.ok(track.at(age).glow < before.at(age).glow, `light of ${suns} Suns`);
      assert.ok(track.at(age).heat < before.at(age).heat, `heat of ${suns} Suns`);
    }
  }
});

test("beyond the tables it goes on straight", () => {
  for (const suns of [0.1, 0.5, 1, 2.5, 8, 40]) {
    const born = suns * SUN_MASS;
    const age = 0.4 * starStages(born)[0];
    for (const end of [-2, 0.5]) {
      const [inside, outside] = [end - 1e-6, end + 1e-6].map((metals) =>
        metalTrack(born, metals).at(age),
      );
      near(outside.glow / inside.glow, 1, 1e-4, `light of ${suns} Suns at ${end}`);
    }
    for (const metals of [-4, -3, 0.7, 1]) {
      const track = metalTrack(born, metals);
      for (const share of [0.001, 0.3, 0.9, 1.05, 2]) {
        const star = track.at(share * track.ends[0]);
        assert.ok(star.glow > 0 && star.radius > 0 && Number.isFinite(star.heat));
      }
      assert.ok(track.ends.every((end, index) => index === 0 || end > track.ends[index - 1]));
    }
  }
  const sun = (metals: number) => metalTrack(SUN_MASS, metals).at(4.57 * GIGAYEAR);
  assert.ok(sun(1).glow < sun(0.5).glow && sun(1).glow > 0.5 * sun(0.5).glow);
  assert.ok(sun(-3).glow > sun(-2).glow && sun(-3).glow < 2 * sun(-2).glow);
});

test("a star changes without a step as it settles and as it leaves the main sequence", () => {
  for (const suns of [0.2, 0.8, 1, 1.6, 3, 9]) {
    for (const metals of [-1, -0.4, 0.3]) {
      const { dawn, ends, at } = metalTrack(suns * SUN_MASS, metals);
      for (const moment of [dawn, ends[0]]) {
        const [before, after] = [at(moment * (1 - 1e-7)), at(moment * (1 + 1e-7))];
        near(after.radius / before.radius, 1, 0.01, `radius of ${suns} Suns at ${metals}`);
        near(after.glow / before.glow, 1, 0.01, `light of ${suns} Suns at ${metals}`);
      }
    }
  }
});

test("a star's swell and peak are the widest and brightest it has been since it settled, the tip of each stage included", () => {
  const masses = [0.8, 1, 1.5, 2.4, 4, 9, 20, 40];
  const stars = [
    ZEVES,
    ...masses.flatMap((suns) => [-1.5, -0.5, 0, 0.3, 0.5].map((metals) => [suns, metals])),
  ];
  for (const [suns, metals] of stars) {
    const born = suns * SUN_MASS;
    const ends = [starDawn(born), ...stagesIn(born, metals)];
    const ages = [...ends.slice(-1).flatMap((end) => [1.001, 1.1, 2].map((past) => end * past))];
    for (const [stage, end] of ends.slice(1).entries()) {
      const from = ends[stage];
      ages.push(...Array.from({ length: 400 }, (_, at) => from + ((end - from) * at) / 400));
      ages.push(...[1e-9, 1e-6].flatMap((off) => [end * (1 - off), end, end * (1 + off)]));
    }
    let [widest, brightest] = [0, 0];
    for (const age of ages.sort((left, right) => left - right)) {
      const { radius, glow, swell, peak } = lifeIn(born, metals, age);
      [widest, brightest] = [Math.max(widest, radius), Math.max(brightest, glow)];
      const when = `${suns} Suns at ${metals}, ${age / GIGAYEAR} billion years`;
      assert.ok(swell >= widest * (1 - 1e-12), `${when}: swell ${swell} under ${widest}`);
      assert.ok(peak >= brightest * (1 - 1e-12), `${when}: peak ${peak} under ${brightest}`);
    }
  }
});

test("just past the tip of its first climb a star's swell and peak are the radius and light its tracks give it there", () => {
  const stars = [
    ZEVES,
    ...[0.8, 1, 2, 3, 5].flatMap((suns) => [-1, -0.4, 0, 0.4].map((metals) => [suns, metals])),
  ];
  for (const [suns, metals] of stars) {
    const born = suns * SUN_MASS;
    const tip = stagesIn(born, metals)[2];
    const plain = lifeOf(born, starStages(born)[2] * (1 + 1e-9));
    const [brighter, wider] = metalTrack(born, metals).shift(tip);
    const { swell, peak } = lifeIn(born, metals, tip * (1 + 1e-9));
    const what = `${suns} Suns at ${metals} past its tip`;
    near(Math.log10(swell / plain.swell) - wider, 0, 0.002, `swell of ${what}`);
    near(Math.log10(peak / plain.peak) - brighter, 0, 0.002, `peak of ${what}`);
  }
});
