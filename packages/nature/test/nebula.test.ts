import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf } from "../src/cloud.ts";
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
import {
  BY_MASS,
  born,
  CHAMAELEON,
  DUSTY,
  DUSTY_SUNS,
  diskUnder,
  FEEDING,
  KIN,
  LUPUS,
  MEGAYEAR,
  ORION,
  SMALLEST,
  seatIn,
  seenIn,
  TAURUS,
} from "../yardstick/regions.ts";
import { COARSE, similarAt } from "./disks.ts";

const AU = ASTRONOMICAL_UNIT;
const sunny = { mass: SUN_MASS, glow: () => SUN_GLOW, ...loneWindingOf(SUN_MASS) };

const medianOf = (values: number[]) =>
  [...values].sort((left, right) => left - right)[Math.floor(values.length / 2)];
const quantileOf = (values: number[], share: number) =>
  [...values].sort((left, right) => left - right)[Math.floor(share * values.length)];
const near = (value: number, wanted: number, off: number, what: string) =>
  assert.ok(Math.abs(value - wanted) <= off, `${what}: ${value}, not ${wanted} within ${off}`);

const random = createRandom(11);
const litCloudOf = (seed: number, light: number) => {
  const cloud = cloudOf(seed);
  return { ...cloud, crowd: { ...cloud.crowd, light } };
};
const drawnStar = (dice: Random) => {
  const suns = Math.max(0.1, Math.min(3, born(dice)));
  const star = {
    mass: suns * SUN_MASS,
    glow: (time: number) => lifeIn(suns * SUN_MASS, 0, Math.max(time, 1e4 * YEAR)).glow,
    ...loneWindingOf(suns * SUN_MASS),
  };
  return { suns, star };
};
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

const READ_AT = [0, 0.43, 0.5, 1, 1.5, 2, 3, 5].map((age) => age * MEGAYEAR);
const toldAt = (row: number[], time: number) => {
  const at = READ_AT.indexOf(time);
  assert.ok(at >= 0, `no disk is read at ${time / MEGAYEAR} million years`);
  return row[at];
};
const wholeDisk = (cloud: ReturnType<typeof cloudOf>, dice: Random) => {
  const { suns, star } = drawnStar(dice);
  return { suns, disk: gasDiskOf(star, cloud, 0.5, null, 0, COARSE) };
};
const drawnDisk = (cloud: ReturnType<typeof cloudOf>) => {
  const { suns, disk } = wholeDisk(cloud, random);
  return {
    suns,
    end: disk.end,
    held: READ_AT.map(disk.massAt),
    fed: READ_AT.map(disk.feedAt),
  };
};
const disks = Array.from({ length: 1500 }, (_, seed) => drawnDisk(cloudOf(seed + 1)));
const dimDisks = Array.from({ length: 1500 }, (_, seed) =>
  drawnDisk(litCloudOf(seed + 1, LUPUS.light)),
);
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
  const { reach } = cloudOf(5);
  const none = gasDiskOf(sunny, cloudOf(5), 0.5, null, reach, COARSE);
  assert.equal(none.massAt(0.1 * MEGAYEAR), 0);
  const coming = (time: number) =>
    FALLING.whole * SUN_MASS * (1 - (none.level.infall?.fallenBy(time) ?? 1));
  assert.ok(none.end < HORIZON && coming(1.05 * none.end) < GONE_GAS, `${none.end / MEGAYEAR}`);
  assert.ok(coming(0.95 * none.end) > GONE_GAS);
});

const FED = { young: 0.43, share: 0.012 };

test("a disk starts empty, and in the middle of Class I one round a star of a quarter of a Sun holds what Tychoniec and others 2018 and 2020 find there, within half again", () => {
  const some = disks.filter(({ suns }) => suns > 0.2 && suns < 0.31);
  assert.ok(some.length > 30 && some.every(({ held }) => toldAt(held, 0) === 0), `${some.length}`);
  const young = medianOf(some.map(({ held }) => toldAt(held, FED.young * MEGAYEAR))) / SUN_MASS;
  const [least, most] = [(52 * EARTH_MASS) / FED.share / SUN_MASS, 0.033];
  assert.ok(young > least / 1.5 && young < 1.5 * most, `${young}, not ${least} to ${most}`);
});

test("all the gas that comes to a disk is in it, on its star or blown away, and its own weight never comes near to breaking it", () => {
  let least = Number.POSITIVE_INFINITY;
  const dice = createRandom(12);
  for (let seed = 1; seed <= 200; seed++) {
    const { suns, disk } = wholeDisk(cloudOf(seed), dice);
    const { level } = disk;
    const eaten = level.taken.reduce((sum, mass) => sum + mass, 0);
    const gone = level.fallen + level.blown + level.escaped + level.lifted + eaten;
    near((level.held + gone) / disk.mass, 1, 1e-9, `the gas of a disk round ${suns} Suns`);
    const sent = disk.mass / (suns * SUN_MASS);
    near(sent, FALLING.whole, 1e-3, "what its cloud sends, but what falls once it is gone");
    for (const time of [0.01, 0.03, 0.1, 0.2, 0.35, 0.6, 1]) {
      least = Math.min(least, leastToomreOf(disk, suns * SUN_MASS, time * MEGAYEAR));
    }
  }
  assert.ok(least > 1.3, `the least Toomre parameter is ${least}`);
});

test("at the age of Taurus they hold more than Andrews and others find there from dust, up to the gap of issue #100", () => {
  const held = dimDisks
    .map(({ suns, held }) => toldAt(held, TAURUS.age * MEGAYEAR) / (suns * SUN_MASS))
    .filter((share) => share > 0);
  const median = medianOf(held);
  assert.ok(median > 2 * 0.003 && median < 8 * 0.003, `${median}`);
});

const feedingAt = (time: number, least: number, most: number) =>
  dimDisks.filter(
    ({ suns, end, fed }) => suns >= least && suns < most && end > time && toldAt(fed, time) > 0,
  );
const ratesAt = (time: number, least: number, most: number) =>
  feedingAt(time, least, most).map(({ fed }) => Math.log10(toldAt(fed, time) / (SUN_MASS / YEAR)));

test("what falls onto stars of 0.4 to 0.8 Suns at a million years is near what Hartmann and others measure in Taurus and Chamaeleon I, within their factor of three", () => {
  const rates = ratesAt(MEGAYEAR, 0.4, 0.8);
  const median = medianOf(rates);
  assert.ok(Math.abs(median + 8) < Math.log10(3), `${10 ** median}`);
  const wide = quantileOf(rates, 0.84) - quantileOf(rates, 0.16);
  assert.ok(wide > 0.4 && wide < 1.2, `${wide}`);
});

const HARTMANN_LEAST = -9.4;
const HARTMANN_FALLS = [
  { power: 1.4, error: 0.29 },
  { power: 2.68, error: 0.62 },
];

test("what falls onto them falls with age from half a million years to five as Hartmann and others measure, within the span of their two fits, over the least rate they list", () => {
  const ages = [0.5, 1, 2, 3, 5];
  const logs = ages.map((age) => Math.log10(age));
  const theirs = dimDisks.filter(({ suns }) => suns >= 0.4 && suns < 0.8);
  const rates = ages.map((age) => {
    const counted = theirs
      .map(({ fed }) => Math.log10(toldAt(fed, age * MEGAYEAR) / (SUN_MASS / YEAR)))
      .filter((rate) => rate >= HARTMANN_LEAST);
    assert.ok(counted.length > 0, `none is counted at ${age} million years`);
    return medianOf(counted);
  });
  const [meanAge, meanRate] = [logs, rates].map(
    (values) => values.reduce((sum, value) => sum + value, 0) / values.length,
  );
  const fall =
    -logs.reduce((sum, age, index) => sum + (age - meanAge) * (rates[index] - meanRate), 0) /
    logs.reduce((sum, age) => sum + (age - meanAge) ** 2, 0);
  const [slowest, fastest] = [
    Math.min(...HARTMANN_FALLS.map(({ power, error }) => power - error)),
    Math.max(...HARTMANN_FALLS.map(({ power, error }) => power + error)),
  ];
  assert.ok(fall > slowest && fall < fastest, `${fall}`);
});

const manaraOf = (suns: number) => {
  const mass = Math.log10(suns);
  const broken = mass < -0.53 ? -6.45 + 4.31 * mass : -8.44 + 0.56 * mass;
  return [Math.min(broken, -8.1 + 2.3 * mass), Math.max(broken, -8.1 + 2.3 * mass)];
};

test("what falls onto stars above 0.3 Suns at two million years lies between the two fits of Manara and others 2017, within their error of a rate", () => {
  for (const [least, most] of [
    [0.4, 0.8],
    [0.8, 1.25],
    [1.5, 3.01],
  ]) {
    const middle = medianOf(
      dimDisks.filter(({ suns }) => suns >= least && suns < most).map(({ suns }) => suns),
    );
    const [low, high] = manaraOf(middle);
    const median = medianOf(ratesAt(CHAMAELEON.age * MEGAYEAR, least, most));
    assert.ok(median > low - 0.35 && median < high + 0.35, `${least}: ${median}`);
  }
});

test("what falls onto stars of 0.15 Suns and up rises with their mass as Testi and others 2022 fit it in Lupus and Chamaeleon I, within their error", async (t) => {
  const masses = feedingAt(LUPUS.age * MEGAYEAR, 0.15, 3.01).map(({ suns }) => Math.log10(suns));
  assert.ok(masses.length > 0, "stars that feed");
  const rates = ratesAt(LUPUS.age * MEGAYEAR, 0.15, 3.01);
  const [meanMass, meanRate] = [masses, rates].map(
    (values) => values.reduce((sum, value) => sum + value, 0) / values.length,
  );
  const rise =
    masses.reduce((sum, mass, at) => sum + (mass - meanMass) * (rates[at] - meanRate), 0) /
    masses.reduce((sum, mass) => sum + (mass - meanMass) ** 2, 0);
  await t.test("at two million years", () => {
    assert.ok(rise > 1.2 - 0.4 && rise < 1.3 + 0.4, `${rise}`);
  });
});

test("what falls onto those of the smallest stars that still feed is as Manara and others 2017 fit", async (t) => {
  const smallest = dimDisks.filter(({ suns }) => suns >= 0.1 && suns < 0.2);
  assert.ok(smallest.length > 0, "stars of 0.1 to 0.2 Suns");
  const middle = medianOf(smallest.map(({ suns }) => suns));
  const [low, high] = manaraOf(middle);
  const rates = ratesAt(CHAMAELEON.age * MEGAYEAR, 0.1, 0.2);
  assert.ok(rates.length > 0, "smallest stars that feed");
  const todo =
    "issue #100: they take in 10^-9.82 Suns a year on the median, where the most their fits and the error of a rate allow is 10^-9.85";
  await t.test("from 0.1 to 0.2 Suns", { todo }, () => {
    const median = medianOf(rates);
    assert.ok(median > low - 0.35 && median < high + 0.35, `${median}`);
  });
});

const FEEDING_TODO: Record<string, string> = {
  "25 Orionis":
    "issue #100: 1 in 100 feeds at the age of 25 Orionis in its light, where 6 are counted",
};

const assertCounted = (seen: boolean[], share: number, error: number) => {
  const found = seen.filter(Boolean).length / seen.length;
  const scatter = Math.sqrt((found * (1 - found)) / seen.length);
  const [least, most] = [Math.min(share / 2, share - error), Math.max(2 * share, share + error)];
  assert.ok(
    found >= least && found < most,
    `${found} with a scatter of ${scatter}, not ${share} within ${error}, from ${least} to ${most}`,
  );
};

for (const {
  region: { name, light, age },
  counted,
} of FEEDING) {
  const todo = FEEDING_TODO[name];
  test(`stars and pairs in the light of ${name} feed as often as Mohanty and others and Fedele and others count them there`, async (t) => {
    for (const { suns, over, share, error } of counted) {
      const stars = seenIn(light, age, suns);
      await t.test(`from ${suns.join(" to ")} Suns`, { todo }, () => {
        const fed = stars.map((star) => star.fed > over(star.suns, age * MEGAYEAR));
        assertCounted(fed, share, error);
      });
    }
  });
}

test("pairs closer than 40 AU keep a disk, round either star or both, as often as Kraus and others count them in Taurus", () => {
  const stars = seenIn(TAURUS.light, TAURUS.age, KIN.suns, KIN.count);
  const close = stars.filter(({ apart }) => apart > 0 && apart < KIN.within);
  assert.ok(close.length > 200, `${close.length}`);
  const kept = close.filter(({ cool }) => cool).length / close.length;
  const { share, error, up } = KIN.close;
  assert.ok(kept > share - error && kept < share + up, `${kept} of ${close.length} pairs`);
});

const DUSTY_TODO: Record<string, string> = {
  "lambda Orionis":
    "issue #100: 9 in 100 keep a disk at 4 million years in the light of lambda Orionis, where 23 are counted",
  "25 Orionis":
    "issue #100: 2 in 100 keep a disk to the age of 25 Orionis in its light, where 12 in 100 are counted",
  "Upper Scorpius at 24 µm":
    "issue #100: 29 in 100 are seen at 24 µm at 6.3 million years, where 14 are counted",
};

test("stars and pairs of ten regions keep disks as often as Ribas and others count them, each region in its own light", async (t) => {
  for (const { region, warm, cool } of DUSTY) {
    const { name, light, age } = region;
    const stars = seenIn(light, age, DUSTY_SUNS.warm);
    await t.test(name, { todo: DUSTY_TODO[name] }, () => {
      const kept = stars.map((star) => star.kept);
      assertCounted(kept, warm.share, warm.error);
    });
    if (cool !== undefined) {
      const heavier = seenIn(light, age, DUSTY_SUNS.cool);
      const seen = heavier.map((star) => star.cool);
      const missed = { todo: DUSTY_TODO[`${name} at 24 µm`] };
      await t.test(`${name} at 24 µm, stars of 0.4 Suns and up`, missed, () =>
        assertCounted(seen, cool.share, cool.error),
      );
    }
  }
});

test("stars and pairs in the light of Chamaeleon I keep disks by their mass as Luhman and others count them there", async (t) => {
  for (const { suns, share, error } of BY_MASS) {
    const stars = seenIn(CHAMAELEON.light, CHAMAELEON.age, suns);
    await t.test(`from ${suns.join(" to ")} Suns`, () => {
      const cool = stars.map((star) => star.cool);
      assertCounted(cool, share, error);
    });
  }
});

test("stars and pairs in the light of Chamaeleon I take what Manara and others 2017 fit there, within their error of a rate", async (t) => {
  const bins: [number, number][] = [SMALLEST.suns, [0.25, 0.6], [0.6, 2]];
  for (const suns of bins) {
    const stars = seenIn(CHAMAELEON.light, CHAMAELEON.age, suns).filter(
      ({ fed }) => fed > SMALLEST.over(),
    );
    assert.ok(stars.length > 0, `stars from ${suns.join(" to ")} Suns that feed`);
    await t.test(`from ${suns.join(" to ")} Suns`, () => {
      const [low, high] = manaraOf(medianOf(stars.map((star) => star.suns)));
      const median = medianOf(stars.map(({ fed }) => Math.log10(fed)));
      assert.ok(median > low - 0.35 && median < high + 0.35, `${median}, not ${low} to ${high}`);
    });
  }
});

test("the gas of a disk is told at any orbit and time as its rings hold it, and ends with it", () => {
  const disk = gasDiskOf(sunny, cloudOf(5), 0.5);
  assert.ok(disk.end > 0.5 * MEGAYEAR && disk.end <= HORIZON);
  near(disk.radius, cloudOf(5).reach, 0, "the radius of its cloud");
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
  const round = gasDiskOf(sunny, { ...cloudOf(5), reach: 200 * AU }, 0.5, null, hole, COARSE);
  assert.equal(round.inner, hole);
  const [early, late] = [0.1 * MEGAYEAR, 0.5 * MEGAYEAR];
  assert.equal(round.surfaceAt(0.9 * hole, late), 0);
  assert.ok(round.surfaceAt(1.5 * hole, late) > 0 && round.feedAt(early) > 0);
  near(round.mass / SUN_MASS, FALLING.whole, 1e-4, "what its cloud sends");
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
    Array.from({ length: 150 }, (_, seed) => drawnDisk(litCloudOf(seed + 1, light)));
  const counted = async (
    what: string,
    list: { end: number; age?: number }[],
    age: number,
    share: number,
    todo?: string,
  ) => {
    const left = list.filter(({ end, age: own }) => end > (own ?? age) * MEGAYEAR);
    const found = left.length / list.length;
    await t.test(`${what} at ${age} million years`, { todo }, () => {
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
    "issue #100: 39 in 100 disks are left there where 80 in 100 are counted",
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
  await t.test("stars of 2 to 5 Suns", () => {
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
      todo: "issue #100: disks of 1 to 3 Suns live 3.3 times those of 0.1 to 0.5 Suns, which end too soon",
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
  near(cut.radius, cut.rim, 0, "its radius");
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
