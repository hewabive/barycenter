import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf } from "../src/cloud.ts";
import { accompany, likely } from "../src/companions.ts";
import { edgedOf } from "../src/edged.ts";
import { glowsOf, loneWindingOf, type Star, starOf, windingOf } from "../src/kindling.ts";
import { lifeIn } from "../src/metals.ts";
import {
  BORN_REACH,
  bornOf,
  bornWithinOf,
  corotationOf,
  deviateOf,
  type GasDisk,
  gasDiskOf,
  gasOpacityOf,
  heatFallOf,
  heatOf,
  heatsOf,
  heightOf,
  type Mate,
  opacityOf,
  SELF_LIFE,
  SHELTERED,
  SPREAD_LIT,
  TOOMRE,
  thinningOf,
  tidalOf,
  toomreOf,
  VISCOSITY,
  windowOf,
} from "../src/nebula.ts";
import { lobeOf } from "../src/pairs.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  clearOf,
  DALTON,
  GAS_WEIGHT,
  GRAVITY,
  RADIATION,
  SUN_GLOW,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { createRandom, RANDOM_STEP, type Random } from "../src/random.ts";
import { KIN_EDGE, quickEndOf } from "../src/system.ts";
import { viscousDiskOf, viscousOf } from "../src/viscous.ts";

const MEGAYEAR = 1e6 * YEAR;
const AU = ASTRONOMICAL_UNIT;
const sunny = { mass: SUN_MASS, glow: () => SUN_GLOW, ...loneWindingOf(SUN_MASS) };

const medianOf = (values: number[]) =>
  [...values].sort((left, right) => left - right)[Math.floor(values.length / 2)];
const quantileOf = (values: number[], share: number) =>
  [...values].sort((left, right) => left - right)[Math.floor(share * values.length)];
const near = (value: number, wanted: number, off: number, what: string) =>
  assert.ok(Math.abs(value - wanted) <= off, `${what}: ${value}, not ${wanted} within ${off}`);

const random = createRandom(11);
const born = (dice: Random) => {
  const luck = 3.954 * dice.next();
  return luck < 3.008
    ? (2.1335 - 0.3 * luck) ** (-1 / 0.3)
    : (2.4623 - 2.6 * (luck - 3.008)) ** (-1 / 1.3);
};
const litCloudOf = (seed: number, light: number) => {
  const cloud = cloudOf(seed);
  return { ...cloud, crowd: { ...cloud.crowd, light } };
};
const drawnDisk = (cloud: ReturnType<typeof cloudOf>) => {
  const suns = Math.max(0.1, Math.min(3, born(random)));
  const star = {
    mass: suns * SUN_MASS,
    glow: (time: number) => lifeIn(suns * SUN_MASS, 0, Math.max(time, 1e4 * YEAR)).glow,
    ...loneWindingOf(suns * SUN_MASS),
  };
  const luck = random.next();
  return { suns, luck, disk: gasDiskOf(star, cloud, luck, 0.5) };
};
const TAURUS = { name: "Taurus", light: 2.9, age: 1.5 };
const LUPUS = { name: "Lupus", light: 3.5, age: 2 };
const CHAMAELEON = { name: "Chamaeleon I", light: 4.6, age: 2 };
const SCORPIUS = { name: "Upper Scorpius", light: 20, age: 6.3 };
const disks = Array.from({ length: 6000 }, (_, seed) => drawnDisk(cloudOf(seed + 1)));
const dimDisks = Array.from({ length: 3000 }, (_, seed) =>
  drawnDisk(litCloudOf(seed + 1, LUPUS.light)),
);
const leastToomreOf = (disk: GasDisk, star: number) => {
  let least = Number.POSITIVE_INFINITY;
  for (let orbit = disk.inner; orbit < 2 * disk.radius; orbit *= TOOMRE.step) {
    const ring = { orbit, surface: disk.surfaceAt(orbit, 0), heat: disk.heatAt(orbit, 0) };
    least = Math.min(least, toomreOf(ring, star));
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

test("the gas past a hole of one to a thousand radii holds the mass its disk says, at birth and later", () => {
  const disk = gasDiskOf(sunny, litCloudOf(3, 0), 0.6, 0.5);
  const open = Number.POSITIVE_INFINITY;
  for (const holes of [1, 1.01, 2, 5, 10, 20, 30, 35, 40, 100, 300, 700, 800, 1000]) {
    const edge = holes * disk.radius;
    const ring = windowOf(disk, edge, open, open);
    assert.equal(ring.end, disk.end);
    for (const time of [0, 0.02 * disk.end, 0.9 * disk.end]) {
      const wide = disk.radius * (1 + time / disk.spreading);
      const heldTo = (far: number) => {
        const steps = 4000;
        let sum = 0;
        for (let step = 0; step < steps; step++) {
          const root = (far * (step + 0.5)) / steps;
          const orbit = edge + root * root * wide;
          const strip = (2 * root * wide * far) / steps;
          sum += 2 * Math.PI * orbit * ring.surfaceAt(orbit, time) * strip;
        }
        return sum;
      };
      near(heldTo(6.5) / ring.massAt(time), 1, 1e-5, `${holes} radii at ${time / MEGAYEAR}`);
      if (time === 0) {
        const within = bornWithinOf(ring, edge + 0.49 * wide) / disk.mass;
        near(heldTo(0.7) / disk.mass, within, 1e-5, `within 0.49 of ${holes} radii`);
        assert.ok(within > 0.05 && within < 0.5, `${within}`);
      }
    }
  }
});

test("the gas past a hole holds the mass its disk says up to the edge the wind of a cluster holds, and is gone once that edge is inside the hole", () => {
  const disk = gasDiskOf(sunny, litCloudOf(3, 1e4), 0.6, 0.5);
  const open = Number.POSITIVE_INFINITY;
  let ended = 0;
  for (const au of [6, 15, 30, 60]) {
    const ring = windowOf(disk, au * AU, open, open);
    ended += ring.end < disk.end ? 1 : 0;
    for (const time of [0, 0.02, 0.3, 0.6, 0.9].map((share) => share * ring.end)) {
      let [low, high] = [1, 1e4 / au];
      for (let round = 0; round < 60; round++) {
        const middle = Math.sqrt(low * high);
        [low, high] = ring.surfaceAt(middle * au * AU, time) > 0 ? [middle, high] : [low, middle];
      }
      const steps = 4000;
      const far = Math.sqrt(low - 1);
      let sum = 0;
      for (let step = 0; step < steps; step++) {
        const root = (far * (step + 0.5)) / steps;
        const orbit = au * AU * (1 + root * root);
        const strip = (2 * root * au * AU * far) / steps;
        sum += 2 * Math.PI * orbit * ring.surfaceAt(orbit, time) * strip;
      }
      near(sum / ring.massAt(time), 1, 5e-5, `${au} AU at ${time / MEGAYEAR}`);
    }
    assert.equal(ring.massAt(ring.end), 0);
  }
  assert.ok(ended > 0, "no hole outlives the gas outside it");
});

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
  const dice = createRandom(77);
  const draws = Array.from({ length: 200 }, () => [dice.next(), dice.next(), dice.next()]);
  const left = masses.map(([suns]) => {
    const mass = suns * SUN_MASS;
    const { glow } = lifeIn(mass, 0, 5 * MEGAYEAR);
    const heat = ((0.05 * glow) / (8 * Math.PI * AU * AU * RADIATION)) ** 0.25;
    const sound = (BOLTZMANN * heat) / (2.3 * 1.00784 * DALTON);
    const stirred = sound / Math.sqrt((GRAVITY * mass) / AU ** 3) / AU;
    const made = lights.map(([light, weight]) => ({
      weight,
      shares: draws.map(([stir, share, wide]) => {
        const gas = mass * 10 ** (-3 + (3 + Math.log10(0.5)) * share);
        const radius = 10 * 20 ** wide * AU;
        const spreading = radius / (3 * 10 ** (3 * stir - 5) * stirred);
        const edged = edgedOf({ mass }, { mass: gas, radius, spreading, light, hidden });
        return ages.map((age) => edged.held(age * MEGAYEAR) / gas);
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

test("what is left of its cloud hides a disk from the light of its cluster, in closed form and in one dimension", () => {
  const born = { mass: 0.05 * SUN_MASS, radius: 10 * AU, spreading: 0.1 * MEGAYEAR };
  const [bright, dark] = [1e4, 0].map((light) =>
    edgedOf(sunny, { ...born, light, hidden: SHELTERED }),
  );
  const setup = { gas: born.mass, radius: born.radius, inner: 0.05 * AU, metals: 0 };
  const star = { ...sunny, radius: () => 1.5e9 };
  const [lit, unlit] = [1e4, 0].map((light) =>
    viscousOf(star, { ...setup, light, hidden: SHELTERED, profile: "similar" }),
  );
  for (const share of [0, 0.5, 0.99]) {
    const time = share * SHELTERED;
    assert.equal(bright.held(time), dark.held(time));
    assert.equal(bright.blown(time), 0);
    assert.equal(lit.massAt(time), unlit.massAt(time));
  }
  const later = 2 * SHELTERED;
  assert.ok(bright.held(later) < 0.9 * dark.held(later), "the closed form is bared");
  assert.ok(lit.massAt(later) < 0.9 * unlit.massAt(later), "the level is bared");
  assert.equal(bright.edge(SHELTERED * 0.99), Number.POSITIVE_INFINITY);
});

test("disks are drawn as heavy as what falls onto young stars asks, steeper than the mass of their star", () => {
  for (const suns of [0.1, 0.5, 1, 2]) {
    const shares = Array.from({ length: 2001 }, (_, index) =>
      Math.log10(bornOf(suns * SUN_MASS, (index + 0.5) / 2001) / (suns * SUN_MASS)),
    );
    const mean = -0.7 + 0.9 * Math.log10(suns);
    near(medianOf(shares), mean, 1e-9, `median at ${suns}`);
    near(quantileOf(shares, 0.841344746) - mean, 0.35, 1e-3, `spread at ${suns}`);
  }
});

test("a disk is drawn only at a luck from 0 to under 1, and a luck of 0 as the middle of the first step of the random", () => {
  for (const luck of [-RANDOM_STEP, 1, 1.0625, Number.NaN]) {
    assert.throws(() => bornOf(SUN_MASS, luck), RangeError, `${luck}`);
  }
  assert.equal(bornOf(SUN_MASS, 0), bornOf(SUN_MASS, RANDOM_STEP / 2));
  assert.ok(bornOf(SUN_MASS, 0) > 0, "the least draw holds gas");
  assert.ok(bornOf(SUN_MASS, Number.MIN_VALUE) > 0);
});

test("no disk is born with a ring whose Toomre parameter is under 1: what is drawn above that breaks where it cools fast and goes onto its star", () => {
  let [spilled, broken] = [0, 0];
  for (const { suns, luck, disk } of disks) {
    const star = suns * SUN_MASS;
    const least = leastToomreOf(disk, star);
    const fragments = disk.fragments.reduce((sum, { mass }) => sum + mass, 0);
    assert.ok(least > TOOMRE.least, `${suns} Suns: ${least}`);
    assert.ok(disk.spilled >= 0);
    near((disk.mass + disk.spilled + fragments) / bornOf(star, luck), 1, 1e-12, "drawn");
    if (disk.fragments.length > 0) {
      broken++;
      assert.ok(disk.fragments.every(({ orbit }) => orbit > disk.inner && orbit < 2 * disk.radius));
    } else if (disk.spilled > 0) {
      spilled++;
      assert.ok(least < TOOMRE.least * (1 + 1e-6), `${suns} Suns at its bound: ${least}`);
    }
  }
  assert.ok(spilled > 0 && broken > 0, `${spilled} ${broken}`);
  const heavy = gasDiskOf(sunny, cloudOf(3), 0.999, 0.5);
  const drawn = bornOf(SUN_MASS, 0.999);
  const fragments = heavy.fragments.reduce((sum, { mass }) => sum + mass, 0);
  near((heavy.mass + heavy.spilled + fragments) / drawn, 1, 1e-12, "a heavy draw");
  assert.ok(heavy.mass < drawn && leastToomreOf(heavy, SUN_MASS) > 1);
});

test("at the age of Taurus they hold more than Andrews and others find there from dust, up to the gap of issue #100", () => {
  const held = dimDisks
    .map(({ suns, disk }) => disk.massAt(TAURUS.age * MEGAYEAR) / (suns * SUN_MASS))
    .filter((share) => share > 0);
  const median = medianOf(held);
  assert.ok(median > 2 * 0.003 && median < 8 * 0.003, `${median}`);
});

const feedingAt = (time: number, least: number, most: number) =>
  dimDisks.filter(
    ({ suns, disk }) => suns >= least && suns < most && disk.end > time && disk.feedAt(time) > 0,
  );
const ratesAt = (time: number, least: number, most: number) =>
  feedingAt(time, least, most).map(({ disk }) => Math.log10(disk.feedAt(time) / (SUN_MASS / YEAR)));

test("what falls onto stars of 0.4 to 0.8 Suns at a million years is near what Hartmann and others measure in Taurus and Chamaeleon I, within their factor of three", () => {
  const rates = ratesAt(MEGAYEAR, 0.4, 0.8);
  const median = medianOf(rates);
  assert.ok(Math.abs(median + 8) < Math.log10(3), `${10 ** median}`);
  const wide = quantileOf(rates, 0.84) - quantileOf(rates, 0.16);
  assert.ok(wide > 0.4 && wide < 1.2, `${wide}`);
});

const HARTMANN_LEAST = -9.4;

test("what falls onto them falls with age as Hartmann and others measure, within their error, over the least rate they list", async (t) => {
  const ages = [0.5, 1, 2, 3, 5];
  const logs = ages.map((age) => Math.log10(age));
  const fallOf = (list: { feedAt(time: number): number }[]) => {
    const rates = ages.map((age) => {
      const counted = list
        .map((disk) => Math.log10(disk.feedAt(age * MEGAYEAR) / (SUN_MASS / YEAR)))
        .filter((rate) => rate >= HARTMANN_LEAST);
      assert.ok(counted.length > 0, `none is counted at ${age} million years`);
      return medianOf(counted);
    });
    const [meanAge, meanRate] = [logs, rates].map(
      (values) => values.reduce((sum, value) => sum + value, 0) / values.length,
    );
    return (
      -logs.reduce((sum, age, index) => sum + (age - meanAge) * (rates[index] - meanRate), 0) /
      logs.reduce((sum, age) => sum + (age - meanAge) ** 2, 0)
    );
  };
  const theirs = dimDisks.flatMap(({ suns, luck, disk }, seed) =>
    suns >= 0.4 && suns < 0.8 ? [{ suns, luck, disk, seed: seed + 1 }] : [],
  );
  await t.test("in closed form", () => {
    const fall = fallOf(theirs.map(({ disk }) => disk));
    assert.ok(Math.abs(fall - 1.4) < 0.29, `${fall}`);
  });
  await t.test("in one dimension", () => {
    const fall = fallOf(
      theirs.map(({ suns, luck, seed }) => {
        const life = (time: number) => lifeIn(suns * SUN_MASS, 0, Math.max(time, 1e4 * YEAR));
        const star = {
          mass: suns * SUN_MASS,
          glow: (time: number) => life(time).glow,
          radius: (time: number) => life(time).radius,
          ...loneWindingOf(suns * SUN_MASS),
        };
        return viscousDiskOf(star, litCloudOf(seed, LUPUS.light), luck, 0.5);
      }),
    );
    assert.ok(Math.abs(fall - 1.4) < 0.29, `${fall}`);
  });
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
  await t.test(
    "stars of 0.15 to 3 Suns",
    {
      todo: "issue #100: in the light of Lupus it rises with the mass to about the power 2.3, where they fit 1.2 and 1.3 within 0.4",
    },
    () => {
      const rates = ratesAt(LUPUS.age * MEGAYEAR, 0.15, 3.01);
      const [meanMass, meanRate] = [masses, rates].map(
        (values) => values.reduce((sum, value) => sum + value, 0) / values.length,
      );
      const rise =
        masses.reduce((sum, mass, at) => sum + (mass - meanMass) * (rates[at] - meanRate), 0) /
        masses.reduce((sum, mass) => sum + (mass - meanMass) ** 2, 0);
      assert.ok(rise > 1.2 - 0.4 && rise < 1.3 + 0.4, `${rise}`);
    },
  );
});

test("what falls onto those of the smallest stars that still feed is as Manara and others 2017 fit", () => {
  const smallest = dimDisks.filter(({ suns }) => suns >= 0.1 && suns < 0.2);
  assert.ok(smallest.length > 0, "stars of 0.1 to 0.2 Suns");
  const middle = medianOf(smallest.map(({ suns }) => suns));
  const [low, high] = manaraOf(middle);
  const median = medianOf(ratesAt(CHAMAELEON.age * MEGAYEAR, 0.1, 0.2));
  assert.ok(median > low - 0.35 && median < high + 0.35, `${median}`);
});

interface Counted {
  suns: [number, number];
  over: number;
  share: number;
  error: number;
  todo?: string;
}

interface Region {
  name: string;
  light: number;
  age: number;
  counted: Counted[];
}

const SUNLIKE = { suns: [0.25, 2] satisfies [number, number], over: 1e-11 };
const SMALLEST = { suns: [0.08, 0.15] satisfies [number, number], over: 1e-12 };
const REGIONS: Region[] = [
  {
    ...TAURUS,
    counted: [
      { ...SUNLIKE, share: 0.59, error: 0.09 },
      {
        ...SMALLEST,
        share: 0.32,
        error: 0.1,
        todo: "issue #100: 4 in 100 of the smallest stars feed at 1.5 million years in the light of Taurus, as that light ends their disks before",
      },
    ],
  },
  {
    ...CHAMAELEON,
    counted: [
      { ...SUNLIKE, share: 0.44, error: 0.08 },
      {
        ...SMALLEST,
        share: 0.32,
        error: 0.1,
        todo: "issue #100: no smallest star in the light of Chamaeleon I feeds at 2 million years, as that light ends its disk before",
      },
    ],
  },
  {
    ...SCORPIUS,
    counted: [
      { ...SUNLIKE, share: 0.07, error: 0.02 },
      { ...SMALLEST, share: 0.05, error: 0.05 },
    ],
  },
];

const bornIn = ([least, most]: [number, number], dice: Random): number => {
  for (;;) {
    const suns = born(dice);
    if (suns >= least && suns < most) {
      return suns;
    }
  }
};

const NOTHING = { fed: 0, kept: false, cool: false };
const COOL_WITHIN = 50 * AU;

const seenIn = (light: number, age: number, range: [number, number], count = 300) => {
  const [dice, kin] = [createRandom(23), createRandom(24)];
  const time = age * MEGAYEAR;
  return Array.from({ length: count }, (_, seed) => {
    const suns = bornIn(range, dice);
    const star = starOf(suns * SUN_MASS, time, dice);
    const { mass } = star.physics;
    accompany(star, KIN_EDGE * Math.sqrt(suns), likely(mass), dice, kin, false);
    const cloud = cloudOf(seed + 1);
    const held = { ...cloud, crowd: { ...cloud.crowd, light } };
    const [luck, spin, draw, span] = Array.from({ length: 4 }, () => dice.next());
    const laidBy = (within: Star[], mate: Mate | null) => {
      const weighed = within.reduce((sum, { physics }) => sum + physics.mass, 0);
      const lit = { mass: weighed, glow: glowsOf(within), ...windingOf(within) };
      return gasDiskOf(lit, held, luck, spin, mate);
    };
    const seenBy = (disk: GasDisk) => {
      const kept = disk.end > time;
      return { fed: disk.feedAt(time) / (SUN_MASS / YEAR), kept, cool: kept };
    };
    const next = star.kin.at(0);
    if (next === undefined) {
      return { suns, apart: 0, ...seenBy(laidBy([star], null)) };
    }
    const { mass: other, orbit, stretch } = next.physics;
    if (time > quickEndOf(orbit, draw, span)) {
      return { suns, apart: orbit, ...NOTHING };
    }
    const both = laidBy([star, next], null);
    if (orbit < AU) {
      return { suns, apart: orbit, ...seenBy(both) };
    }
    const hole = clearOf(other / (mass + other), stretch) * orbit;
    const round = seenBy(windowOf(both, hole, Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY));
    const each = [
      seenBy(laidBy([star], { mass: other, orbit, stretch })),
      seenBy(laidBy([next], { mass, orbit, stretch })),
    ];
    const kept = each.some((one) => one.kept);
    return {
      suns,
      apart: orbit,
      fed: round.kept ? round.fed : Math.max(...each.map(({ fed }) => fed)),
      kept,
      cool: kept || (round.kept && hole < COOL_WITHIN),
    };
  });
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

for (const { name, light, age, counted } of REGIONS) {
  test(`stars and pairs in the light of ${name} feed as often as Mohanty and others count them there`, async (t) => {
    for (const { suns, over, share, error, todo } of counted) {
      const stars = seenIn(light, age, suns);
      await t.test(`from ${suns.join(" to ")} Suns`, { todo }, () => {
        const fed = stars.map((star) => star.fed > over);
        assertCounted(fed, share, error);
      });
    }
  });
}

test("pairs closer than 40 AU keep a disk, round either star or both, as often as Kraus and others count them in Taurus", () => {
  const stars = seenIn(TAURUS.light, TAURUS.age, [0.25, 2.5], 1500);
  const close = stars.filter(({ apart }) => apart > 0 && apart < 40 * AU);
  assert.ok(close.length > 200, `${close.length}`);
  const cool = close.map((star) => star.cool);
  assertCounted(cool, 0.37, 0.09);
});

interface Dusty {
  name: string;
  light: number;
  age: number;
  share: number;
  error: number;
  cool?: [number, number];
  todo?: string;
}

const DUSTY: Dusty[] = [
  { ...LUPUS, share: 0.53, error: 0.05, cool: [0.57, 0.06] },
  { ...TAURUS, share: 0.61, error: 0.04, cool: [0.76, 0.06] },
  { ...CHAMAELEON, share: 0.51, error: 0.04, cool: [0.71, 0.06] },
  { name: "Chamaeleon II", light: 2.8, age: 2, share: 0.75, error: 0.08, cool: [0.82, 0.07] },
  { name: "Serpens", light: 3.9, age: 2, share: 0.57, error: 0.04, cool: [0.57, 0.07] },
  { name: "Corona Australis", light: 9.9, age: 2, share: 0.4, error: 0.1 },
  {
    name: "sigma Orionis",
    light: 233,
    age: 2.5,
    share: 0.34,
    error: 0.06,
  },
  {
    name: "lambda Orionis",
    light: 537,
    age: 4,
    share: 0.23,
    error: 0.07,
    todo: "issue #100: 6 in 100 keep a disk in this light where 23 are counted",
  },
  {
    name: "25 Orionis",
    light: 18,
    age: 8.5,
    share: 0.12,
    error: 0.07,
    todo: "issue #100: 3 in 100 keep a disk to this age where 12 are counted",
  },
  { ...SCORPIUS, share: 0.09, error: 0.02, cool: [0.14, 0.03] },
];

test("stars and pairs of ten regions keep disks as often as Ribas and others count them, each region in its own light", async (t) => {
  for (const { name, light, age, share, error, cool, todo } of DUSTY) {
    const stars = seenIn(light, age, [0.1, 3]);
    await t.test(name, { todo }, () => {
      const kept = stars.map((star) => star.kept);
      assertCounted(kept, share, error);
    });
    if (cool !== undefined) {
      const heavier = seenIn(light, age, [0.4, 3]);
      await t.test(`${name} at 24 µm, stars of 0.4 Suns and up`, () => {
        assertCounted(
          heavier.map((star) => star.cool),
          ...cool,
        );
      });
    }
  }
});

test("stars and pairs in the light of Chamaeleon I keep disks by their mass as Luhman and others count them there", async (t) => {
  const counted: (Pick<Counted, "suns" | "share" | "error"> & { drawn: number })[] = [
    { suns: [0.1, 0.3], share: 0.43, error: 0.05, drawn: 3000 },
    { suns: [0.3, 1], share: 0.64, error: 0.06, drawn: 300 },
    { suns: [1, 3], share: 0.74, error: 0.1, drawn: 300 },
  ];
  for (const { suns, share, error, drawn } of counted) {
    const stars = seenIn(CHAMAELEON.light, CHAMAELEON.age, suns, drawn);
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
      ({ fed }) => fed > SMALLEST.over,
    );
    const todo =
      suns === SMALLEST.suns
        ? "issue #100: none of them feeds at two million years, as the light of the cluster ends its disk before"
        : undefined;
    await t.test(`from ${suns.join(" to ")} Suns`, { todo }, () => {
      assert.ok(stars.length > 0, "stars that feed");
      const [low, high] = manaraOf(medianOf(stars.map((star) => star.suns)));
      const median = medianOf(stars.map(({ fed }) => Math.log10(fed)));
      assert.ok(median > low - 0.35 && median < high + 0.35, `${median}, not ${low} to ${high}`);
    });
  }
});

test("the gas a disk loses falls onto its star or is blown away, and its surface holds its mass", () => {
  const disk = gasDiskOf(sunny, cloudOf(5), 0.5, 0.5);
  assert.ok(disk.end > 0.5 * MEGAYEAR);
  const step = disk.end / 20000;
  let fallen = 0;
  for (let time = step / 2; time < disk.end * 0.9; time += step) {
    fallen += disk.feedAt(time) * step;
  }
  const at = disk.end * 0.9 - ((disk.end * 0.9) % step);
  assert.ok(disk.lostAt(at) > 0.1 * disk.mass, `${disk.lostAt(at) / disk.mass}`);
  near((fallen + disk.lostAt(at) + disk.massAt(at)) / disk.mass, 1, 1e-4, "kept, fallen and blown");
  for (const time of [0, 0.3 * MEGAYEAR, 2 * MEGAYEAR, 0.9 * disk.end]) {
    let held = 0;
    const steps = 20000;
    const edge = disk.inner;
    const far = 2e4 * disk.radius;
    for (let index = 0; index < steps; index++) {
      const inner = edge * (far / edge) ** (index / steps);
      const outer = edge * (far / edge) ** ((index + 1) / steps);
      const middle = Math.sqrt(inner * outer);
      held += disk.surfaceAt(middle, time) * Math.PI * (outer ** 2 - inner ** 2);
    }
    near(held / disk.massAt(time), 1, 1e-3, `surface at ${time / MEGAYEAR} million years`);
  }
  const [young, old] = [0.2, 0.8].map((share) => disk.feedAt(share * disk.end));
  const stretched = (share: number) => 1 + (share * disk.end) / disk.spreading;
  assert.ok(old / young < (stretched(0.8) / stretched(0.2)) ** -1.5, "the winds starve the rate");
  assert.equal(disk.massAt(disk.end), 0);
  assert.equal(disk.feedAt(disk.end), 0);
  assert.equal(disk.surfaceAt(AU, disk.end), 0);
});

test("a moment asked again after others gives the same digits and is summed over the rings once", () => {
  const inner = 0.05 * AU;
  const shed = {
    mass: 0.05 * SUN_MASS,
    radius: 30 * AU,
    spreading: 0.1 * MEGAYEAR,
    light: 0,
    hidden: 0,
  };
  const reader = () => {
    const edged = edgedOf(sunny, shed);
    const shape = edged.shapeFrom(inner);
    let asked = 0;
    const surfaceAt = thinningOf(sunny, shed, edged, inner).surfaceOf((orbit, time) => {
      asked++;
      return shape(orbit, time);
    }, inner);
    return (time: number) => {
      const before = asked;
      return { surface: surfaceAt(AU, time), asked: asked - before };
    };
  };
  const read = reader();
  const [first, other, again] = [MEGAYEAR, 2 * MEGAYEAR, MEGAYEAR].map(read);
  assert.ok(first.surface > 0 && other.surface > 0 && other.surface !== first.surface);
  assert.ok(first.asked > 1 && other.asked > 1, `${first.asked} and ${other.asked}`);
  assert.deepEqual(again, { surface: first.surface, asked: 1 });
  for (let step = 1; step <= 200; step++) {
    read(MEGAYEAR + step * YEAR);
  }
  assert.deepEqual(read(MEGAYEAR), first, "summed anew once many others were asked");
  const late = reader();
  assert.deepEqual([late(2 * MEGAYEAR), late(MEGAYEAR)], [other, first], "in the other order");
});

test("a disk spreads in the viscous time of its viscosity and its heat", () => {
  const disk = gasDiskOf(sunny, cloudOf(9), 0.5, 0.5);
  near(disk.radius, cloudOf(9).reach * BORN_REACH, 0, "a share of the radius of the cloud");
  const height = heightOf(150 * (disk.radius / AU) ** (-3 / 7), disk.radius, SUN_MASS);
  const turn = Math.sqrt((GRAVITY * SUN_MASS) / disk.radius ** 3);
  near(disk.spreading * 3 * VISCOSITY * height ** 2 * turn, 1, 1e-12, "r^2 / 3 nu");
});

const NGC_2024_LIGHT = 126463;
const ORION_LIGHT = 33714;

test("disks end as Haisch and others count them, to three million years", async (t) => {
  assert.ok(disks.every(({ disk }) => disk.end <= SELF_LIFE));
  const litAt = (light: number) =>
    Array.from({ length: 600 }, (_, seed) => drawnDisk(litCloudOf(seed + 1, light)));
  const counted = async (
    what: string,
    list: typeof disks,
    age: number,
    share: number,
    todo?: string,
  ) => {
    const found = list.filter(({ disk }) => disk.end > age * MEGAYEAR).length / list.length;
    await t.test(`${what} at ${age} million years`, { todo }, () => {
      assert.ok(found > share / 2 && found <= Math.min(1, 2 * share), `${found}, not ${share}`);
    });
  };
  const above = (list: typeof disks, least: number) => list.filter(({ suns }) => suns >= least);
  await counted(
    "NGC 2024 in the most light it may have",
    above(litAt(NGC_2024_LIGHT), 0.13),
    0.3,
    0.85,
  );
  await counted(
    "the Trapezium in the light of its Orion Nebula Cluster",
    above(litAt(ORION_LIGHT), 0.16),
    1.5,
    0.8,
    "issue #100: 15 in 100 disks are left in that light where 80 in 100 are counted",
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
      radius: (time: number) => life(time).radius,
      ...loneWindingOf(mass),
    };
    return { star, cloud: cloudOf(seed + 1), luck: random.next() };
  });
  const forms = [
    {
      name: "in closed form",
      made: gasDiskOf,
      todo: "issue #464: 65 of 400 disks keep their gas past five million years in closed form, as it lingers after the star's far ultraviolet rises",
    },
    {
      name: "in one dimension",
      made: viscousDiskOf,
      todo: "issue #464: in one dimension the gas lingers after the star's far ultraviolet rises, and 31 of 400 disks keep it past five million years",
    },
  ];
  for (const { name, made, todo } of forms) {
    const ends = drawn.map(({ star, cloud, luck }) => made(star, cloud, luck, 0.5).end);
    const kept = ends.filter((end) => end > 5 * MEGAYEAR).length;
    assert.ok(ends.every((end) => end > 0) && kept < drawn.length / 2, `${kept} ${name}`);
    await t.test(name, { todo }, () => {
      assert.ok(kept <= drawn.length / 20, `${kept} of ${drawn.length}`);
    });
  }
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
      todo: "issue #100: disks of 1 to 3 Suns live about 5.4 times those of 0.1 to 0.5 Suns, which end too soon",
    },
    () => {
      const ended = (list: typeof disks) => medianOf(list.map(({ disk }) => disk.end));
      near(
        Math.log10(ended(heavy) / ended(light)),
        0,
        0.3,
        "lives hardly follow the mass, up to the rise of issue #100",
      );
    },
  );
});

test("a disk is warmed by its gas and its star as Liu and others give it", () => {
  const rate = (1e-8 * SUN_MASS) / YEAR;
  const plain = heatsOf(SUN_MASS, SUN_GLOW, rate, 0, 1e-2);
  near(plain.lit, 150, 1e-9, "lit at 1 AU");
  near(plain.fed, 280, 1e-9, "fed at 1 AU");
  near(heightOf(150, AU, SUN_MASS), 0.0245, 2e-4, "lit height at 1 AU");
  near(heightOf(280, AU, SUN_MASS), 0.034, 7e-4, "fed height at 1 AU");
  const turned = heatsOf(0.5 * SUN_MASS, 2 * SUN_GLOW, 4 * rate, 1, 1e-3);
  near(turned.lit / 150, 0.5 ** (-1 / 7) * 2 ** (2 / 7), 1e-12, "lit by mass and light");
  near(turned.fed / 280, 2 * 0.5 ** (3 / 8) * 0.1 ** -0.25 * 10 ** 0.25, 1e-12, "fed by rate");
  const ice = 1.56 * AU;
  near(heatOf(plain, ice) / 170, 1, 0.01, "frost at 1.56 AU");
  assert.equal(heatFallOf(plain, AU), 9 / 8);
  assert.equal(heatFallOf(plain, 10 * AU), 3 / 7);
  const disk = gasDiskOf(sunny, cloudOf(3), 0.5, 0.5);
  near(
    disk.heightAt(30 * AU, 0),
    heightOf(disk.heatAt(30 * AU, 0), 30 * AU, SUN_MASS),
    1e-15,
    "one heat",
  );
});

test("its gas is warmed through evaporating grains near its edge, as Bell and Lin give them", () => {
  const rate = (1e-8 * SUN_MASS) / YEAR;
  const heats = heatsOf(SUN_MASS, SUN_GLOW, rate, 0);
  const edge = 1.1 * corotationOf(SUN_MASS);
  const heat = heatOf(heats, edge);
  assert.equal(heatFallOf(heats, edge), 15 / 61);
  const grains = heats.fed * (edge / AU) ** (-9 / 8);
  const sound = (BOLTZMANN * heat) / (GAS_WEIGHT * DALTON);
  const turn = Math.sqrt((GRAVITY * SUN_MASS) / edge ** 3);
  const surface = rate / (3 * Math.PI * VISCOSITY * (sound / turn));
  const density = (surface * turn) / (Math.sqrt(2 * Math.PI) * Math.sqrt(sound));
  const evaporating = 2e77 * density * heat ** -24;
  near(heat ** 5 / evaporating / (grains ** 4 / 1e-3), 1, 1e-9, "the balance of Liu and others");
  assert.ok(evaporating < 1e-3 * heat, "past the grains");
  const rich = heatsOf(SUN_MASS, SUN_GLOW, rate, 0.5);
  near(heatOf(rich, edge) / heat, 1, 1e-9, "at the dust of NGPPS");
});

test("its heat thins at its inner edge as its surface does", () => {
  const rate = (1e-8 * SUN_MASS) / YEAR;
  const inner = corotationOf(SUN_MASS);
  const plain = heatsOf(SUN_MASS, SUN_GLOW, rate, 0);
  const tapered = heatsOf(SUN_MASS, SUN_GLOW, rate, 0, VISCOSITY, inner);
  const shareAt = (orbit: number) => 1 - Math.sqrt(inner / orbit);
  near(heatOf(tapered, AU) / heatOf(plain, AU), Math.sqrt(shareAt(AU)), 1e-12, "grains");
  const edge = 1.1 * inner;
  near(
    heatOf(tapered, edge) / heatOf(plain, edge),
    shareAt(edge) ** (6 / 61),
    1e-12,
    "evaporating",
  );
  near(heatOf(tapered, edge) / 1250, 1, 0.2, "Ogihara and others at the inner edge");
  assert.ok(heatOf(tapered, edge) < 1400, "no hotter than silicates sublimate");
  for (const orbit of [1.02 * inner, edge, 1.5 * inner, 3 * inner, AU, 10 * AU]) {
    const step = 1e-5;
    const slope =
      Math.log(heatOf(tapered, orbit * (1 + step)) / heatOf(tapered, orbit * (1 - step))) /
      Math.log((1 + step) / (1 - step));
    near(heatFallOf(tapered, orbit), -slope, 1e-4, `fall at ${orbit / inner}`);
  }
  assert.ok(heatFallOf(tapered, edge) < 0, "rising outward near the edge");
});

test("its gas is as opaque as its grains until they evaporate, then as Bell and Lin give it", () => {
  const density = 1e-6;
  assert.equal(gasOpacityOf(800, density, 0.3), opacityOf(800, 0.3));
  const evaporated = 0.1 * 2e81 * (density / 1000) * 1400 ** -24;
  near(gasOpacityOf(1400, density, 0.3) / evaporated, 1, 1e-9, "their fourth law");
  assert.ok(gasOpacityOf(1400, density, 0) < 1e-4 * opacityOf(1400, 0), "past the grains");
});

test("its height is near that of the disks of Bitsch and others around a young Sun", () => {
  const read: [number, number, number[]][] = [
    [1e-7, 1.47, [0.048, 0.054, 0.052, 0.056, 0.062]],
    [3.5e-8, 1.31, [0.045, 0.045, 0.045, 0.051, 0.06]],
    [1.75e-8, 1.16, [0.04, 0.041, 0.041, 0.049, 0.059]],
    [8.75e-9, 0.98, [0.029, 0.03, 0.043, 0.048, 0.055]],
    [4.375e-9, 0.8, [0.026, 0.026, 0.036, 0.045, 0.054]],
  ];
  for (const [rate, glow, heights] of read) {
    const heats = heatsOf(SUN_MASS, glow * SUN_GLOW, (rate * SUN_MASS) / YEAR, 0, 0.0054);
    for (const [at, au] of [1, 5, 10, 20, 40].entries()) {
      const ratio = heightOf(heatOf(heats, au * AU), au * AU, SUN_MASS) / heights[at];
      assert.ok(ratio > 0.95 && ratio < 1.5, `${rate} at ${au} AU: ${ratio}`);
    }
  }
});

test("a disk round a star with a companion is born cut where the fit of Manara and others puts it", () => {
  const lit = heatsOf(SUN_MASS, SUN_GLOW, 0, 0);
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
  const whole = gasDiskOf(sunny, cloud, 0.5, 0.5);
  const cut = gasDiskOf(sunny, cloud, 0.5, 0.5, { ...round, orbit: 10 * AU });
  near(cut.rim / AU, 0.33 * 10, 0.05, "its rim");
  near(cut.radius, cut.rim, 0, "its radius");
  near(cut.mass / whole.mass, cut.radius / whole.radius, 1e-12, "the mass inside its cut");
  for (const au of [0.1, 0.3, 0.6]) {
    near(cut.surfaceAt(au * AU, 0) / whole.surfaceAt(au * AU, 0), 1, 0.1, `surface at ${au} AU`);
  }
  assert.ok(cut.spreading < whole.spreading, "it spreads sooner");
  assert.equal(cut.surfaceAt(cut.rim * 1.01, 0), 0);
  const far = gasDiskOf(sunny, cloud, 0.5, 0.5, { ...round, orbit: 1000 * AU });
  assert.equal(far.mass, whole.mass);
  assert.equal(far.end, whole.end);
});

test("a disk cut by a companion ends sooner than the whole", () => {
  const round = { mass: SUN_MASS, orbit: 10 * AU, stretch: 0 };
  const whole = gasDiskOf(sunny, cloudOf(9), 0.5, 0.5);
  const cut = gasDiskOf(sunny, cloudOf(9), 0.5, 0.5, round);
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
          glow: (time: number) => lifeIn(mass, 0, Math.max(time, SPREAD_LIT)).glow,
          ...loneWindingOf(mass),
        });
        const orbit = au * AU;
        const [heavy, lighter] = [
          gasDiskOf(star(SUN_MASS), cloudOf(9), 0.5, 0.5, { mass: light, orbit, stretch }),
          gasDiskOf(star(light), cloudOf(9), 0.5, 0.5, { mass: SUN_MASS, orbit, stretch }),
        ];
        ratios.push(Math.min(heavy.end, lighter.end) / Math.max(heavy.end, lighter.end));
      }
    }
  }
  const mean = ratios.reduce((sum, ratio) => sum + ratio, 0) / ratios.length;
  assert.ok(mean > 0.6 / 1.5 && mean < 0.6 * 1.5, `the mean ratio ${mean}`);
});
