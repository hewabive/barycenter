import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf, TURN, TURNING } from "../src/cloud.ts";
import { loneWindingOf } from "../src/kindling.ts";
import { lifeIn } from "../src/metals.ts";
import { midHeatOf, warmthOf } from "../src/midplane.ts";
import {
  deviateOf,
  envelopeOf,
  FALLING,
  type GasDisk,
  gasDiskOf,
  halfLifeOf,
  infallOf,
  landingOf,
  RISING,
  sentOf,
  tidalOf,
} from "../src/nebula.ts";
import { lobeOf } from "../src/pairs.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  EARTH_MASS,
  GAS_WEIGHT,
  GRAVITY,
  RADIATION,
  SUN_GLOW,
  SUN_MASS,
  starTurn,
  YEAR,
} from "../src/physics.ts";
import { createRandom, type Random } from "../src/random.ts";
import { DRIVE } from "../src/torque.ts";
import { GONE_GAS, HORIZON, levelOf } from "../src/viscous.ts";
import { diskUnder, MEGAYEAR, ORION, seatIn } from "../yardstick/regions.ts";
import { COARSE, similarAt } from "./disks.ts";
import {
  CLOUD_LIT,
  diskRound,
  drawnStar,
  litCloudOf,
  medianOf,
  near,
  random,
  starOf,
  toldAt,
  wholeDisk,
} from "./drawndisks.ts";

const AU = ASTRONOMICAL_UNIT;
const sunny = { mass: SUN_MASS, glow: () => SUN_GLOW, ...loneWindingOf(SUN_MASS) };

test("the gas of a disk begins where it goes round in the day its star shows while it has a disk, up to the fastest that holds together", () => {
  for (const suns of [0.2, 1, 2]) {
    const mass = suns * SUN_MASS;
    const star = {
      mass,
      glow: (time: number) => lifeIn(mass, 0, Math.max(time, 1e4 * YEAR)).glow,
      ...loneWindingOf(mass),
    };
    for (const luck of [0.01, 0.3, 0.5, 0.95]) {
      const { inner } = gasDiskOf(star, cloudOf(1), luck, null, 0, COARSE);
      const year = 2 * Math.PI * Math.sqrt(inner ** 3 / (GRAVITY * mass));
      const life = lifeIn(mass, 0, MEGAYEAR);
      const day = starTurn(mass, MEGAYEAR, life, luck, [], undefined, 0, 2 * MEGAYEAR);
      near(year / day, 1, 1e-9, `${suns} Suns, luck ${luck}`);
    }
  }
});

const disks = CLOUD_LIT.map((drawn, seed) => diskRound(drawn, cloudOf(seed + 1)));
const leastToomreOf = (disk: GasDisk, star: number, time: number) => {
  let least = Number.POSITIVE_INFINITY;
  for (let orbit = disk.inner; orbit < Math.min(disk.rim, 500 * AU); orbit *= 1.05) {
    const surface = disk.surfaceAt(orbit, time);
    const sound = Math.sqrt((BOLTZMANN * disk.heatAt(orbit, time)) / (GAS_WEIGHT * DALTON));
    const turn = Math.sqrt((GRAVITY * star) / orbit ** 3);
    const toomre = (sound * turn) / (Math.PI * GRAVITY * surface);
    least = surface > 0 ? Math.min(least, toomre) : least;
  }
  return least;
};

test("the deviate of a share is that of a bell", () => {
  near(deviateOf(0.5), 0, 1e-12, "middle");
  near(deviateOf(0.841344746), 1, 1e-6, "one deviation");
  near(deviateOf(0.001349898), -3, 1e-6, "three below");
  near(deviateOf(0.99), 2.326348, 1e-6, "far above");
  near(deviateOf(0.3) + deviateOf(0.7), 0, 1e-12, "even");
});

const evenly = [1, 2, 3].map((power) => 1.2207440846 ** -power);

const leftAsPing = (ages: number[], hidden: number) => {
  const lights = [
    [1, 0.14],
    [10, 0.72],
    [100, 0.14],
  ];
  const masses = [
    [0.1, 0.76],
    [0.3, 0.134],
    [0.6, 0.062],
    [1, 0.024],
    [1.5, 0.015],
    [3, 0.005],
  ];
  const left = masses.map(([suns, share]) => {
    const mass = suns * SUN_MASS;
    const { glow } = lifeIn(mass, 0, 5 * MEGAYEAR);
    const heat = ((0.05 * glow) / (8 * Math.PI * AU * AU * RADIATION)) ** 0.25;
    const still = { ...sunny, mass, xray: () => 0, ionizing: () => 0, far: () => 0 };
    const count = share > 0.1 ? 100 : 20;
    const draws = Array.from({ length: count }, (_, at) =>
      evenly.map((step) => (0.5 + (at + 1) * step) % 1),
    );
    const made = lights.map(([light, weight]) => ({
      weight,
      shares: draws.map(([stir, laid, wide]) => {
        const drive = { stirring: 10 ** (3 * stir - 5), draining: 0, lever: 3 };
        const gas = mass * 10 ** (-3 + (3 + Math.log10(0.5)) * laid);
        const level = levelOf(still, {
          laid: similarAt(gas, 10 * 20 ** wide * AU, drive),
          light,
          hidden,
          inner: 0.05 * AU,
          metals: 0,
          drive,
          sink: () => 0,
          heat: (orbit) => heat / Math.sqrt(orbit / AU),
          kept: true,
          finer: COARSE,
        });
        level.advance((ages.at(-1) ?? 0) * MEGAYEAR);
        return ages.map((age) => level.massAt(age * MEGAYEAR) / gas);
      }),
    }));
    return ages.map((_, at) =>
      made.reduce(
        (sum, { weight, shares }) =>
          sum + (weight * shares.filter((held) => held[at] > 0.1).length) / draws.length,
        0,
      ),
    );
  });
  const over = (rows: number[], at: number) =>
    rows.reduce((sum, row) => sum + masses[row][1] * left[row][at], 0) /
    rows.reduce((sum, row) => sum + masses[row][1], 0);
  return ages.map((_, at) => ({
    all: over([0, 1, 2, 3, 4, 5], at),
    lightest: left[0][at],
    heavier: over([1, 2, 3, 4, 5], at),
  }));
};

test("disks laid as Ping and others 2026 lay them under the light of a cluster are left as often as theirs, within a tenth", () => {
  const ages = [1, 2, 5, 10];
  const left = leftAsPing(ages, 0);
  for (const [at, theirs] of [0.71, 0.58, 0.42, 0.31].entries()) {
    near(left[at].all, theirs, 0.1, `all at ${ages[at]} million years`);
  }
  for (const [at, lightest, heavier] of [
    [2, 0.32, 0.74],
    [3, 0.21, 0.63],
  ]) {
    near(left[at].lightest, lightest, 0.1, `a tenth of a Sun at ${ages[at]} million years`);
    near(left[at].heavier, heavier, 0.1, `heavier stars at ${ages[at]} million years`);
  }
});

test("disks hidden for a million years are left as often as those whose light Ping and others 2026 turn on then, within a tenth", () => {
  const ages = [0.9, 1.5, 2, 3, 5, 10];
  const left = leftAsPing(ages, MEGAYEAR);
  for (const [at, theirs] of [1, 0.76, 0.67, 0.55, 0.44, 0.32].entries()) {
    near(left[at].all, theirs, 0.1, `all at ${ages[at]} million years`);
  }
});

const FISCHER = [
  { suns: 0.12, first: 0.085, rate: 1.1e-6 },
  { suns: 0.58, first: 0.24, rate: 5.3e-6 },
  { suns: 2.8, first: 0.69, rate: 26e-6 },
];

test("the envelopes whose fall adds up to the three stars of Fischer and others 2017 begin with the mass and the rate of their table 5, within three percent", () => {
  for (const { suns, first, rate } of FISCHER) {
    const mass = suns * SUN_MASS;
    const envelope = envelopeOf(mass, halfLifeOf(mass));
    near(envelope.leftAt(0) / mass, 1, 1e-9, `what falls onto ${suns} Suns`);
    near(envelope.first / SUN_MASS / first, 1, 0.03, `the envelope of ${suns} Suns`);
    const falling = (envelope.leftAt(0) - envelope.leftAt(YEAR)) / SUN_MASS;
    near(falling / rate, 1, 0.03, `what falls at first onto ${suns} Suns`);
  }
});

const GAUDEL = [
  { turn: 4.5, dust: 0.005, lands: 50 },
  { turn: 16, dust: 0.042, lands: 500 },
  { turn: 6, dust: 0.025, lands: 70 },
  { turn: 3.8, dust: 0.02, lands: 30 },
  { turn: 2.5, dust: 0.019, lands: 10 },
  { turn: 2.5, dust: 0.003, lands: 10 },
  { turn: 5.6, dust: 0.001, lands: 70 },
  { turn: 3.9, dust: 0.002, lands: 40 },
];

test("gas with the turn of each envelope of table 4 of Gaudel and others 2020 lands where they reckon it round the heavier star they give it, within ten AU", () => {
  for (const { turn, dust, lands } of GAUDEL) {
    const landing = landingOf((0.2 + dust) * SUN_MASS, turn * 1e-4 * TURNING)(1) / AU;
    near(landing, lands, 10, `a turn of ${turn}`);
  }
});

test("the first gas falls with the turn Pineda and others 2019 fit to where it comes from, so it lands inside the 60 AU they allow round 0.05 Suns or beyond them by no more than the error of their fit, and what follows lands nearer the heavier its star has grown", () => {
  for (const suns of [0.2, 0.5, 1]) {
    const landing = landingOf(suns * SUN_MASS, TURN[0]);
    const early = landing(0.05 / suns) / AU;
    assert.ok(early < 60 * 10 ** (2 * 0.15), `${early} AU round ${suns} Suns`);
    const { first } = envelopeOf(suns * SUN_MASS, halfLifeOf(suns * SUN_MASS));
    const shares = [0.4, 0.6, 0.8, 1];
    const whole = TURN[0] ** 2 / (GRAVITY * suns * SUN_MASS);
    for (const share of shares) {
      near((landing(share) * share) / whole, 1, 1e-9, `${share} of ${suns} Suns`);
    }
    const from = (FALLING.within * suns * SUN_MASS) / first;
    const met = (RISING.from / from) * (TURN[0] / RISING.turn) ** (1 / RISING.steep);
    near(landing(met) / landing(met * (1 + 1e-9)), 1, 1e-6, "where the two turns meet");
  }
});

const CLASSES = [
  { dust: 232.3, reach: 2130.4, grown: 0.5, lasting: 0.1, halving: 0.047 },
  { dust: 24.5, reach: 3513.6, grown: 1, lasting: 0.34, halving: 0.088 },
  { dust: 13.7, reach: 4031.6, grown: 1, lasting: 0.35, halving: 0.087 },
];

test("what falls onto a star of a quarter of a Sun is what the envelopes of Sheehan and others 2022 feed it, within twice in Classes 0 and I by the ages of Evans and others 2009, and with a flat spectrum between those ages and the ones of Kristensen and Dunham 2018", () => {
  const mass = 0.25 * SUN_MASS;
  const { whole, fallenBy } = infallOf({ mass, glow: () => 0 }, cloudOf(1));
  const theirs = CLASSES.map(
    ({ dust, reach, grown }) =>
      (150 * dust * EARTH_MASS * Math.sqrt(GRAVITY * grown * mass)) / (reach * AU) ** 1.5,
  );
  const sharesBy = (lives: number[]) => {
    let begun = 0;
    return lives.map((life, at) => {
      const middle = (begun + life / 2) * MEGAYEAR;
      begun += life;
      return (whole * (fallenBy(middle + YEAR) - fallenBy(middle))) / YEAR / theirs[at];
    });
  };
  const late = sharesBy(CLASSES.map(({ lasting }) => lasting));
  const soon = sharesBy(CLASSES.map(({ halving }) => halving / Math.LN2));
  assert.ok(
    late.slice(0, 2).every((share) => share > 0.5 && share < 2),
    `${late}`,
  );
  assert.ok(late[2] < 1 && soon[2] > 1, `${late[2]} to ${soon[2]} of theirs with a flat spectrum`);
});

test("a disk whose gas all lands inside its hole is gone once what is still to fall could make none", () => {
  const { landing } = infallOf(sunny, cloudOf(5));
  const lands = Array.from({ length: 1000 }, (_, at) => landing((at + 1) / 1000));
  const none = gasDiskOf(sunny, cloudOf(5), 0.5, null, 1.01 * Math.max(...lands), COARSE);
  assert.equal(none.massAt(0.1 * MEGAYEAR), 0);
  const coming = (time: number) =>
    sentOf(SUN_MASS) * (1 - (none.level.infall?.fallenBy(time) ?? 1));
  assert.ok(none.end < HORIZON && coming(1.05 * none.end) < GONE_GAS, `${none.end / MEGAYEAR}`);
  assert.ok(coming(0.95 * none.end) > GONE_GAS);
});

const FED = { young: 0.43, share: 0.012 };

test("a disk starts empty, and in the middle of Class I one round a star of a quarter of a Sun holds what Tychoniec and others 2018 and 2020 find there, within half again", async (t) => {
  const some = disks.filter(({ suns }) => suns > 0.2 && suns < 0.31);
  assert.ok(some.length > 30 && some.every(({ held }) => toldAt(held, 0) === 0), `${some.length}`);
  const young = medianOf(some.map(({ held }) => toldAt(held, FED.young * MEGAYEAR))) / SUN_MASS;
  const [least, most] = [(52 * EARTH_MASS) / FED.share / SUN_MASS, 0.033];
  assert.ok(young > least / 1.5, `${young}, not ${least} and more`);
  await t.test(
    "no more than the heaviest reading",
    { todo: "issue #100: they hold 0.069 Suns on the median, where 0.049 is the most allowed" },
    () => {
      assert.ok(young < 1.5 * most, `${young}, not up to ${most}`);
    },
  );
});

test("all the gas that comes to a disk is in it, on its star or blown away, and its own weight breaks none round stars of up to 0.3 Suns", () => {
  let least = Number.POSITIVE_INFINITY;
  const dice = createRandom(12);
  for (let seed = 1; seed <= 200; seed++) {
    const { suns, disk } = wholeDisk(cloudOf(seed), dice);
    const { level } = disk;
    const eaten = level.taken.reduce((sum, mass) => sum + mass, 0);
    const gone = level.fallen + level.blown + level.escaped + level.lifted + eaten;
    near((level.held + gone) / disk.mass, 1, 1e-9, `the gas of a disk round ${suns} Suns`);
    near(
      disk.mass / sentOf(suns * SUN_MASS),
      1,
      1e-3,
      "what its cloud sends, but what falls once it is gone",
    );
    for (const time of suns > 0.3 ? [] : [0.01, 0.03, 0.1, 0.2, 0.35, 0.6, 1]) {
      const gathered = Math.min(suns * SUN_MASS, disk.fallenAt(time * MEGAYEAR));
      least = Math.min(least, leastToomreOf(disk, gathered, time * MEGAYEAR));
    }
  }
  assert.ok(least > 1, `the least Toomre parameter is ${least}`);
});

test("the middle star ends with the mass it is drawn with, within a tenth, from a tenth of a Sun to two", async (t) => {
  for (const suns of [0.1, 0.25, 0.5, 1, 2]) {
    await t.test(`${suns} Suns`, () => {
      const ends = Array.from({ length: 40 }, (_, seed) => {
        const { level } = gasDiskOf(starOf(suns), cloudOf(seed + 1), 0.5, null, 0, COARSE);
        return level.fallen / (suns * SUN_MASS);
      });
      near(medianOf(ends), 1, 0.1, "the share of its mass that falls onto it");
    });
  }
});

test("the gas of a disk is told at any orbit and time as its rings hold it, and ends with it", () => {
  const disk = gasDiskOf(sunny, cloudOf(5), 0.5);
  assert.ok(disk.end > 0.5 * MEGAYEAR && disk.end <= HORIZON);
  assert.equal(disk.massAt(0), 0);
  for (const share of [0.02, 0.1, 0.5, 0.9]) {
    const time = share * disk.end;
    const steps = 4000;
    const far = 990 * AU;
    let held = 0;
    for (let index = 0; index < steps; index++) {
      const [inner, outer] = [index, index + 1].map(
        (step) => disk.inner * (far / disk.inner) ** (step / steps),
      );
      held += disk.surfaceAt(Math.sqrt(inner * outer), time) * Math.PI * (outer ** 2 - inner ** 2);
    }
    near(held / disk.massAt(time), 1, 0.01, `surface at ${time / MEGAYEAR} million years`);
  }
  let fallen = 0;
  const step = disk.end / 4000;
  for (let time = disk.end / 10 + step / 2; time < 0.9 * disk.end; time += step) {
    fallen += disk.feedAt(time) * step;
  }
  const [early, late] = [0.1, 0.9].map((share) => disk.fallenAt(share * disk.end));
  near(fallen / (late - early), 1, 0.01, "what falls onto its star");
  assert.equal(disk.massAt(disk.end), 0);
  assert.equal(disk.feedAt(disk.end), 0);
  assert.equal(disk.surfaceAt(AU, disk.end), 0);
  assert.equal(disk.surfaceAt(0.5 * disk.inner, 0), 0);
});

test("a disk round both stars of a pair holds all it is drawn with outside the hole they keep", () => {
  const hole = 8 * AU;
  const turn = Math.sqrt(200 * AU * GRAVITY * SUN_MASS);
  const round = gasDiskOf(sunny, { ...cloudOf(5), turn }, 0.5, null, hole, COARSE);
  assert.equal(round.inner, hole);
  const [early, late] = [0.1 * MEGAYEAR, 0.5 * MEGAYEAR];
  assert.equal(round.surfaceAt(0.9 * hole, late), 0);
  assert.ok(round.surfaceAt(1.5 * hole, late) > 0 && round.feedAt(early) > 0);
  near(round.mass / sentOf(SUN_MASS), 1, 1e-4, "what its cloud sends");
  const none = gasDiskOf(sunny, cloudOf(5), 0.5, {
    mass: SUN_MASS,
    orbit: 0.1 * AU,
    stretch: 0,
  });
  assert.equal(none.mass, 0);
  for (const time of [0, 0.1 * MEGAYEAR]) {
    assert.equal(none.massAt(time) + none.feedAt(time) + none.surfaceAt(AU, time), 0);
  }
});

const NGC_2024_LIGHT = 126463;
const orionDisk = (seed: number, dice: Random) => {
  const { suns, star } = drawnStar(random);
  const { born, hidden, light } = seatIn(ORION.light, dice);
  const { end } = diskUnder(star, litCloudOf(seed, light), 0.5, hidden);
  return { suns, age: ORION.age - born, end };
};

test("disks end as Haisch and others count them, to three million years", async (t) => {
  assert.ok(disks.every(({ end }) => end <= HORIZON));
  const litAt = (light: number) =>
    Array.from({ length: 150 }, (_, seed) =>
      diskRound(drawnStar(random), litCloudOf(seed + 1, light)),
    );
  const counted = async (
    what: string,
    list: { end: number; age?: number }[],
    age: number,
    share: number,
  ) => {
    const left = list.filter(({ end, age: own }) => end > (own ?? age) * MEGAYEAR);
    const found = left.length / list.length;
    await t.test(`${what} at ${age} million years`, () => {
      assert.ok(found > share / 2 && found <= Math.min(1, 2 * share), `${found}, not ${share}`);
    });
  };
  const above = <T extends { suns: number }>(list: T[], least: number) =>
    list.filter(({ suns }) => suns >= least);
  await counted(
    "NGC 2024 in the most light it may have",
    above(litAt(NGC_2024_LIGHT), 0.13),
    0.3,
    0.85,
  );
  const dice = createRandom(13);
  await counted(
    "the Trapezium, born and lit as Winter and others 2019 tell its cluster,",
    above(
      Array.from({ length: 150 }, (_, seed) => orionDisk(seed + 1, dice)),
      0.16,
    ),
    ORION.age,
    0.8,
  );
  await counted(
    "IC 348, whose light is not known, in the light clouds draw",
    above(disks, 0.19),
    2.3,
    0.65,
  );
  await counted(
    "NGC 2264, whose light is not known, in the light clouds draw",
    above(disks, 0.85),
    3.2,
    0.52,
  );
});

test("no more than a twentieth of stars of 2 to 5 Suns, drawn by their masses at birth, keep their gas five million years, as Mamajek counts the dust of Herbig stars", async (t) => {
  const [from, to] = [2, 5].map((suns) => suns ** -1.3);
  const drawn = Array.from({ length: 400 }, (_, seed) => {
    const mass = (from - random.next() * (from - to)) ** (-1 / 1.3) * SUN_MASS;
    const life = (time: number) => lifeIn(mass, 0, Math.max(time, 1e4 * YEAR));
    const star = {
      mass,
      glow: (time: number) => life(time).glow,
      ...loneWindingOf(mass),
    };
    return { star, cloud: cloudOf(seed + 1) };
  });
  const ends = drawn.map(({ star, cloud }) => gasDiskOf(star, cloud, 0.5, null, 0, COARSE).end);
  const kept = ends.filter((end) => end > 5 * MEGAYEAR).length;
  assert.ok(ends.every((end) => end > 0) && kept < drawn.length / 2, `${kept}`);
  const todo = "issue #100: 25 of 400 keep it, where 20 are allowed";
  await t.test("stars of 2 to 5 Suns", { todo }, () => {
    assert.ok(kept <= drawn.length / 20, `${kept} of ${drawn.length}`);
  });
});

test("lives hardly follow the mass of the star from a tenth of a Sun to three", async (t) => {
  const [light, heavy] = [
    [0.1, 0.5],
    [1, 3],
  ].map(([from, to]) => disks.filter(({ suns }) => suns >= from && suns < to));
  assert.ok(light.length > 0 && heavy.length > 0, `${light.length} and ${heavy.length} stars`);
  await t.test(
    "stars of 0.1 to 0.5 and of 1 to 3 Suns",
    {
      todo: "issue #100: disks of 1 to 3 Suns live 2.5 times those of 0.1 to 0.5 Suns",
    },
    () => {
      const ended = (list: typeof disks) => medianOf(list.map(({ end }) => end));
      near(
        Math.log10(ended(heavy) / ended(light)),
        0,
        0.3,
        "lives hardly follow the mass, up to the rise of issue #100",
      );
    },
  );
});

test("a disk round a star with a companion is born cut where the fit of Manara and others puts it", () => {
  const shone = { glow: SUN_GLOW, grazing: sunny.grazing(0) };
  const lit = (orbit: number) => midHeatOf(warmthOf(SUN_MASS, 0, DRIVE.warming, orbit), shone, 0);
  const round = { mass: SUN_MASS, orbit: 30 * AU, stretch: 0 };
  near(tidalOf(SUN_MASS, round, lit) / round.orbit, 0.33, 0.005, "equal stars on a circle");
  for (const share of [0.15, 0.3, 0.5]) {
    const other = (share / (1 - share)) * SUN_MASS;
    for (const [mass, mate] of [
      [SUN_MASS, other],
      [other, SUN_MASS],
    ]) {
      const calm = lobeOf(mass / mate) * 0.88 * share ** 0.01;
      near(tidalOf(mass, { mass: mate, orbit: AU, stretch: 0 }, lit) / AU, calm, 1e-12, "round");
      const stretched = tidalOf(mass, { mass: mate, orbit: AU, stretch: 0.4 }, lit) / AU;
      assert.ok(stretched > 0.4 * calm && stretched < 0.7 * calm, `at 0.4: ${stretched / calm}`);
    }
  }
  const cloud = cloudOf(9);
  const whole = gasDiskOf(sunny, cloud, 0.5);
  const cut = gasDiskOf(sunny, cloud, 0.5, { ...round, orbit: 10 * AU });
  near(cut.rim / AU, 0.33 * 10, 0.05, "its rim");
  near(cut.mass / whole.mass, 1, 1e-5, "its cloud sends as much, but what falls once it is gone");
  for (const time of [0.1, 0.3, 0.9].map((share) => share * cut.end)) {
    const held = cut.massAt(time) / whole.massAt(time);
    assert.ok(held > 0 && held < 1, `cut it holds ${held} at ${time / MEGAYEAR} million years`);
    assert.equal(cut.surfaceAt(cut.rim * 1.01, time), 0);
    assert.ok(whole.surfaceAt(cut.rim * 1.01, time) > 0);
  }
  const far = gasDiskOf(sunny, cloud, 0.5, { ...round, orbit: 1000 * AU });
  near(far.massAt(MEGAYEAR) / whole.massAt(MEGAYEAR), 1, 0.02, "a far companion leaves its mass");
  near(far.end / whole.end, 1, 0.02, "and its life");
});

test("a disk cut by a companion ends sooner than the whole", () => {
  const round = { mass: SUN_MASS, orbit: 10 * AU, stretch: 0 };
  const whole = gasDiskOf(sunny, cloudOf(9), 0.5);
  const cut = gasDiskOf(sunny, cloudOf(9), 0.5, round);
  assert.ok(cut.end < whole.end, `${cut.end} against ${whole.end}`);
});

test("the shorter of the two disks of a pair lives near six tenths of the longer, as Monin and others find", () => {
  const ratios: number[] = [];
  for (const share of [0.2, 0.4, 0.6, 0.8, 1]) {
    for (const au of [20, 50, 100]) {
      for (const stretch of [0, 0.25, 0.5]) {
        const light = share * SUN_MASS;
        const star = (mass: number) => ({
          mass,
          glow: (time: number) => lifeIn(mass, 0, Math.max(time, 1e4 * YEAR)).glow,
          ...loneWindingOf(mass),
        });
        const orbit = au * AU;
        const [heavy, lighter] = [
          gasDiskOf(star(SUN_MASS), cloudOf(9), 0.5, { mass: light, orbit, stretch }),
          gasDiskOf(star(light), cloudOf(9), 0.5, { mass: SUN_MASS, orbit, stretch }),
        ];
        ratios.push(Math.min(heavy.end, lighter.end) / Math.max(heavy.end, lighter.end));
      }
    }
  }
  const mean = ratios.reduce((sum, ratio) => sum + ratio, 0) / ratios.length;
  assert.ok(mean > 0.6 / 1.5 && mean < 0.6 * 1.5, `the mean ratio ${mean}`);
});
