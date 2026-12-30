import assert from "node:assert/strict";
import { test } from "node:test";
import { type Cloud, cloudOf, metalsOf } from "../src/cloud.ts";
import { loneWindingOf } from "../src/kindling.ts";
import { lifeIn } from "../src/metals.ts";
import {
  corotationOf,
  type GasDisk,
  gasDiskOf,
  infallOf,
  type Mate,
  passedOn,
  type Sent,
  sentFor,
  sentOf,
  sentTo,
} from "../src/nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  clearOf,
  DALTON,
  GAS_WEIGHT,
  GRAVITY,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { missesOf } from "../src/solve.ts";
import { DRIVE } from "../src/torque.ts";
import {
  blownInOf,
  blownStirOf,
  GONE_GAS,
  HORIZON,
  heavyStirOf,
  type Level,
  levelOf,
  ROUGH,
  type Setup,
  SHELTERED,
} from "../src/viscous.ts";
import { COARSE, cutAt, similarAt } from "./disks.ts";

const MEGAYEAR = 1e6 * YEAR;
const AU = ASTRONOMICAL_UNIT;
const RATE = SUN_MASS / YEAR;
const HALF_AGAIN = 1.5;

const shining = (suns: number) => {
  const mass = suns * SUN_MASS;
  return {
    mass,
    glow: (time: number) => lifeIn(mass, 0, Math.max(time, 1e4 * YEAR)).glow,
    ...loneWindingOf(mass),
  };
};
const sun = shining(1);
const walked = (star: typeof sun, setup: Setup): Level => {
  const level = levelOf(star, setup);
  level.advance(HORIZON);
  return level;
};
const near = (value: number, wanted: number, share: number, what: string) =>
  assert.ok(Math.abs(value - wanted) <= share * wanted, `${what}: ${value}, not ${wanted}`);

const MISSED: [number, number, string][] = [
  [
    80,
    100,
    "issue #100: from 80 AU in 100 Habing the disk lives 2.8 million years against 4.3, as its last gas is that far out, which the light takes, and theirs is that near the star",
  ],
];

test("single disks as Picogna and Ercolano 2026 run them live as long as theirs in the light of each cluster they try, within half again", async (t) => {
  const glowing = { ...sun, xray: () => 2.29e30 * 1e-7, ionizing: () => 0, far: () => 0 };
  const drive = { stirring: 1e-3, draining: 0, lever: 3 };
  const lights = [0, 1, 10, 100];
  for (const [reach, ...theirs] of [
    [5, 2.65, 2.64, 2.64, 2.68],
    [20, 4.11, 4.11, 4.12, 4.18],
    [80, 4.22, 4.22, 4.26, 4.31],
  ]) {
    for (const [at, light] of lights.entries()) {
      const todo = MISSED.find(([orbit, lit]) => orbit === reach && lit === light)?.[2];
      await t.test(`from ${reach} AU in ${light} Habing`, { todo }, () => {
        const disk = walked(glowing, {
          laid: similarAt(0.01 * SUN_MASS, reach * AU, drive),
          light,
          inner: corotationOf(SUN_MASS),
          metals: 0,
          drive,
          thinnest: 0.1,
        });
        assert.ok(disk.ended);
        const ratio = disk.end / (theirs[at] * MEGAYEAR);
        assert.ok(ratio > 1 / HALF_AGAIN && ratio < HALF_AGAIN, `${disk.end / MEGAYEAR}`);
      });
    }
  }
});

test("the example disk of NGPPS I lives as long as their run, under their own winds", () => {
  const reach = 1000 * AU;
  const hole = (0.14 * GRAVITY * SUN_MASS * 1.35 * DALTON) / (BOLTZMANN * 1000);
  const ionized = (0.14 * GRAVITY * SUN_MASS * 0.68 * DALTON) / (BOLTZMANN * 1e4);
  const [outer, inner] = [6.42e-7 * RATE, 3.7e-10 * RATE];
  const disk = walked(sun, {
    laid: cutAt(0.039 * SUN_MASS, 66.5 * AU),
    light: 0,
    inner: 0.091 * AU,
    metals: 0,
    drive: { stirring: 2e-3, draining: 0, lever: 3 },
    sink: (orbit) =>
      (orbit >= hole ? outer / (Math.PI * (reach * reach - hole * hole)) : 0) +
      (orbit >= ionized
        ? (inner / (4 * Math.PI * ionized * ionized)) * (orbit / ionized) ** -2.5
        : 0),
  });
  assert.ok(disk.ended);
  const ratio = disk.end / (5.3 * MEGAYEAR);
  assert.ok(ratio > 1 / HALF_AGAIN && ratio < HALF_AGAIN, `${disk.end / MEGAYEAR}`);
});

const middleOf = (values: number[], share: number) =>
  [...values].sort((left, right) => left - right)[Math.floor(share * values.length)];

const booksOf = (disk: Level) =>
  disk.held +
  disk.fallen +
  disk.blown +
  disk.escaped +
  disk.lifted +
  disk.taken.reduce((sum, mass) => sum + mass, 0);

test("the gas a disk is born with is kept, falls onto its star, is blown or lifted away or spreads out, to the last cell", () => {
  const born = {
    laid: similarAt(0.2 * SUN_MASS, 30 * AU),
    light: 3000,
    inner: corotationOf(SUN_MASS),
    metals: 0,
  };
  const disk = walked(sun, born);
  near(booksOf(disk), disk.mass, 1e-11, "an open disk");
  assert.ok(disk.fallen > 0.1 * disk.mass && disk.blown > 0.1 * disk.mass);
  assert.equal(disk.massAt(disk.end), 0);
  assert.ok(disk.massAt(MEGAYEAR) < disk.mass && disk.massAt(MEGAYEAR) > 0);
  assert.ok(disk.feedAt(1.5 * MEGAYEAR) < disk.feedAt(MEGAYEAR));
  const walled = walked(sun, { ...born, rim: 8 * AU });
  near(booksOf(walled), walled.mass, 1e-11, "a disk cut by a companion");
  assert.equal(walled.escaped, 0);
});

const PAIRS: [string, number, number, number, number][] = [
  ["a Sun and its like at 1 AU", 1, 1, 1, 0],
  ["a Sun and half of one at 3 AU", 1, 0.5, 3, 0.4],
  ["half a Sun and a fifth of one at 10 AU", 0.5, 0.2, 10, 0.2],
  ["a Sun and its like at 30 AU", 1, 1, 30, 0.5],
  ["half a Sun and its like at 300 AU", 0.5, 0.5, 300, 0.3],
];
const UNEVEN: (typeof PAIRS)[number] = ["a Sun and a fifth of one at 3 AU", 1, 0.2, 3, 0.3];

const ringedIn =
  (cloud: Cloud) =>
  (one: number, other: number, apart: number, stretch: number, sent: Sent, finer = COARSE) => {
    const hole = clearOf(other / (one + other), stretch) * apart * AU;
    const round = gasDiskOf(shining(one + other), cloud, 0.5, null, hole, finer, sent);
    const sides = passedOn(round.level, sent, [[one * SUN_MASS], [other * SUN_MASS]]);
    const each = [one, other].map((suns, side) => {
      const mate = { mass: (one + other - suns) * SUN_MASS, orbit: apart * AU, stretch };
      return gasDiskOf(shining(suns), cloud, 0.5, mate, 0, finer, sides[side]);
    });
    const onStars = each.map(({ rim, inner, level }, side) =>
      rim > inner ? level.fallen : sides[side].whole,
    );
    return { round, sides, each, onStars };
  };

test("a cloud of a pair of which under 10^-12 is to fall sends nothing, and no search misses for it", () => {
  const masses = [SUN_MASS, 0.5 * SUN_MASS];
  const { made: sent, misses } = missesOf(() => sentTo(masses, [1, 1e-22]));
  assert.deepEqual([...misses], []);
  assert.equal(sent.tallies[1](Number.POSITIVE_INFINITY), 0);
  near(sent.whole, sentOf(masses[0]), 1e-12, "what is sent");
});

test("the clouds of a pair send so much that each star ends with the mass it is drawn with, or both together where the gas that crosses to the lighter is more than it weighs", async (t) => {
  for (const [name, one, other, apart, stretch] of [...PAIRS, UNEVEN]) {
    await t.test(name, () => {
      for (const seed of [3, 4]) {
        const ringed = ringedIn(cloudOf(seed));
        const masses = [one * SUN_MASS, other * SUN_MASS];
        const sent = sentFor(
          masses,
          (tried) => ringed(one, other, apart, stretch, tried, ROUGH).onStars,
        );
        const { onStars } = ringed(one, other, apart, stretch, sent);
        near((onStars[0] + onStars[1]) / (masses[0] + masses[1]), 1, 0.05, "both");
        const [heavy, light] = onStars.map((taken, side) => taken / masses[side]);
        const lent = sent.tallies[1](Number.POSITIVE_INFINITY) / sentOf(masses[1]);
        if (lent > 0.05) {
          near(heavy, 1, 0.1, "the heavier");
          near(light, 1, 0.1, "the lighter");
        } else {
          assert.ok(heavy < 1 && light > 1, `${heavy} and ${light}`);
        }
      }
    });
  }
});

test("what the clouds of the stars of a pair send is told once: it is on a star, in a disk or blown away, from the disk round both to the disks of each", async (t) => {
  const cloud = cloudOf(3);
  const ringed = ringedIn(cloud);
  const lostFrom = ({ level }: GasDisk) => booksOf(level) - level.fallen;
  const assertTold = (all: number, outer: GasDisk[], own: GasDisk[], onStars: number[]) => {
    const ends = [...onStars, ...[...outer, ...own].map(lostFrom)];
    near(
      ends.reduce((sum, mass) => sum + mass, 0),
      all,
      1e-3,
      "all but what falls once a disk is gone",
    );
  };
  for (const [name, one, other, apart, stretch] of PAIRS) {
    await t.test(name, () => {
      const sent = sentTo([one * SUN_MASS, other * SUN_MASS]);
      const all = sentOf(one * SUN_MASS) + sentOf(other * SUN_MASS);
      near(sent.whole, all, 1e-9, "what is sent");
      const { round, sides, each, onStars } = ringed(one, other, apart, stretch, sent);
      assertTold(all, [round], each, onStars);
      for (const time of [0.03, 0.1, 0.3, 1]) {
        const at = time * MEGAYEAR;
        const inward = sides.reduce((sum, side) => sum + side.landedBy(at) + side.passedBy(at), 0);
        near(inward, round.fallenAt(at), 0.01, `what has come inward by ${time} million years`);
      }
      const { landing } = infallOf(shining(one + other), cloud);
      const reach = Math.max(...Array.from({ length: 100 }, (_, at) => landing((at + 1) / 100)));
      const { caught } = round.level;
      assert.equal(caught > 0, reach > round.inner, `caught ${caught} from ${reach / AU} AU`);
      if (caught === 0) {
        const alone = gasDiskOf(
          shining(one),
          cloud,
          0.5,
          { mass: other * SUN_MASS, orbit: apart * AU, stretch },
          0,
          COARSE,
        );
        assert.equal(each[0].end, alone.end);
      }
    });
  }
  await t.test("three stars, a pair at 4 AU and a third at 40", () => {
    const masses = [0.8, 0.5, 0.6].map((suns) => suns * SUN_MASS);
    const sent = sentTo(masses);
    const hole = clearOf(0.6 / 1.9, 0.2) * 40 * AU;
    const round = gasDiskOf(shining(1.9), cloud, 0.5, null, hole, COARSE, sent);
    const [pair, third] = passedOn(round.level, sent, [masses.slice(0, 2), masses.slice(2)]);
    const { round: within, each, onStars } = ringed(0.8, 0.5, 4, 0.1, pair);
    const far = gasDiskOf(
      shining(0.6),
      cloud,
      0.5,
      { mass: 1.3 * SUN_MASS, orbit: 40 * AU, stretch: 0.2 },
      0,
      COARSE,
      third,
    );
    assertTold(sent.whole, [round, within], [...each, far], [...onStars, far.level.fallen]);
  });
});

test("what the light of its star and the field lift from each place of a disk adds up to what its books say they took, within a twentieth", () => {
  const disk = walked(sun, {
    laid: similarAt(0.05 * SUN_MASS, 30 * AU),
    light: 0,
    inner: corotationOf(SUN_MASS),
    metals: 0,
    kept: true,
  });
  const { places, areas } = disk.cells;
  const stride = 1.005;
  const lying = { heat: 0, heatFall: 0, surface: 0, surfaceFall: 0 };
  let taken = 0;
  for (let time = 1e3 * YEAR; time < disk.end; time *= stride) {
    const span = Math.min(time * (stride - 1), disk.end - time);
    for (const [cell, orbit] of places.entries()) {
      disk.readAt(orbit, time + span / 2, lying);
      const blown = disk.blowingAt(orbit, time + span / 2) * span;
      taken += Math.min(blown, lying.surface) * areas[cell];
    }
  }
  assert.ok(disk.lifted > 0.1 * disk.mass && disk.blown > 0.1 * disk.mass);
  near(taken, disk.lifted + disk.blown, 0.05, "lifted and blown");
});

test("what bodies ask of the gas is taken in the step that spreads it, never more than lies there, and told by cell", () => {
  const open = levelOf(sun, {
    laid: similarAt(0.02 * SUN_MASS, 20 * AU),
    light: 0,
    inner: corotationOf(SUN_MASS),
    metals: 0,
    kept: true,
  });
  const eaten = open.cells.places.findIndex((orbit) => orbit > 5 * AU);
  const free = open.flowAt(3 * AU, 0);
  const asked = new Float64Array(open.cells.places.length);
  asked[eaten] = 1 / (10 * YEAR);
  open.advance(0.2 * MEGAYEAR, () => asked);
  assert.equal(open.time, 0.2 * MEGAYEAR);
  near(booksOf(open), open.mass, 1e-11, "with a sink");
  const [within, beyond] = [open.cells.places[eaten - 1], open.cells.places[eaten + 1]];
  const place = { heat: 0, heatFall: 0, surface: 0, surfaceFall: 0 };
  open.readAt(open.cells.places[eaten], open.time, place);
  const there = place.surface;
  assert.ok(there > 0 && open.taken[eaten] > 0.01 * open.mass);
  assert.ok(open.taken.every((mass, cell) => (cell === eaten) === mass > 0));
  open.readAt(beyond, open.time, place);
  assert.ok(place.surface > 5 * there, "a gap at the sink");
  open.readAt(within, open.time, place);
  assert.ok(open.flowAt(3 * AU, open.time) < 0.5 * free, "less passes inward of it");
});

const KRATTER = [
  { toomre: 1, share: 0.1, near: 0.0856, far: 0.0249 },
  { toomre: 1, share: 0.5, near: 0.0435, far: 0.00333 },
  { toomre: 1.2, share: 0.3, near: 0.0161, far: 0.0046 },
  { toomre: 1.5, share: 0.3, near: 0, far: 0.00257 },
];

test("a heavy disk stirs itself as equations 15 to 17 of Kratter and others 2008 fit it, no more under a Toomre parameter of one, and not at all from two up", () => {
  for (const { toomre, share, near: short, far } of KRATTER) {
    near(heavyStirOf(toomre, share), Math.hypot(short, far), 0.01, `at ${toomre} and ${share}`);
  }
  assert.equal(heavyStirOf(0.3, 0.5), heavyStirOf(1, 0.5));
  assert.equal(heavyStirOf(2, 0.3), 0);
});

const LESUR = [
  { falling: 1e-8, reach: 255, slim: 0.1, stir: 1.6e-3 },
  { falling: 1e-7, reach: 199, slim: 0.1, stir: 4.5e-3 },
  { falling: 1e-6, reach: 167, slim: 0.1, stir: 1e-2 },
  { falling: 1e-8, reach: 225, slim: 0.05, stir: 3.8e-4 },
  { falling: 1e-7, reach: 164, slim: 0.05, stir: 8.3e-4 },
  { falling: 1e-6, reach: 135, slim: 0.05, stir: 1.5e-3 },
];

test("what falls stirs the middle of a disk as in the runs of table 1 of Lesur and others 2015, within a third where it is a tenth as deep as wide and 2.2 times where it is half that", () => {
  for (const { falling, reach, slim, stir } of LESUR) {
    const off = Math.log(blownStirOf((falling * reach ** 1.5) / 0.048, slim) / stir);
    const most = slim === 0.1 ? 4 / 3 : 2.2;
    assert.ok(Math.abs(off) < Math.log(most), `${falling} at ${slim}: ${Math.exp(off)}`);
  }
});

test("what falls from one side stirs a disk half as much at a fifth of its rim as halfway, as in the runs of Hennebelle and others 2017, and within that by the fall of those of Lesur and others 2015 from half the rim to a tenth", () => {
  near(blownInOf(0.5), 1, 1e-12, "halfway");
  near(blownInOf(0.2), 0.5, 0.01, "at a fifth");
  const theirs = Math.log(3.5e-3 / 3.8e-4) / Math.log(5);
  for (const share of [0.02, 0.05, 0.1]) {
    const steep = Math.log(blownInOf(0.2) / blownInOf(share)) / Math.log(0.2 / share);
    near(steep, theirs, 0.02, `from a fifth to ${share}`);
  }
});

test("a disk is stirred more where it is hotter than 900 K, and its gas is at least twice as deep outside that edge as inside it", () => {
  const { level } = gasDiskOf(sun, cloudOf(1), 0.5);
  for (const time of [1, 2].map((age) => age * MEGAYEAR)) {
    const readAt = (orbit: number) => {
      const place = { heat: 0, heatFall: 0, surface: 0, surfaceFall: 0 };
      level.readAt(orbit, time, place);
      return { ...place, stir: level.stirAt(orbit, time) };
    };
    let edge = 0.3 * AU;
    while (readAt(edge).heat < 900) {
      edge /= 1.005;
    }
    const told = `${time / MEGAYEAR} million years, ${edge / AU} AU`;
    assert.ok(edge > 0.05 * AU && edge < 0.12 * AU, told);
    const [within, there, beyond] = [edge / 1.3, edge, 1.5 * edge].map(readAt);
    assert.ok(within.stir > 2.85e-2 && within.stir <= 3e-2, `${told}: ${within.stir} inside`);
    assert.ok(there.stir > 3e-3 && there.stir < 2.7e-2, `${told}: ${there.stir} on it`);
    near(beyond.stir, DRIVE.stirring, 0.01, `${told}, outside`);
    assert.ok(beyond.surface > 2 * within.surface, `${told}: ${beyond.surface / within.surface}`);
  }
});

test("a disk walked in many turns, or read in any order, is the disk walked at once", () => {
  const born = {
    laid: similarAt(0.02 * SUN_MASS, 20 * AU),
    light: 30,
    inner: corotationOf(SUN_MASS),
    metals: 0,
    kept: true,
  };
  const whole = walked(sun, born);
  const parted = levelOf(sun, born);
  for (let time = 1e4 * YEAR; parted.end === Number.POSITIVE_INFINITY; time *= 1.3) {
    parted.advance(time);
  }
  near(parted.end, whole.end, 0.01, "its end");
  const times = [0.6, 0.1, 0.3].map((share) => share * whole.end);
  const read = (level: Level, time: number) => {
    const place = { heat: 0, heatFall: 0, surface: 0, surfaceFall: 0 };
    level.readAt(3 * AU, time, place);
    return [level.feedAt(time), level.massAt(time), place.surface, place.heat];
  };
  const first = times.map((time) => read(whole, time));
  assert.deepEqual(
    times.toReversed().map((time) => read(whole, time)),
    first.toReversed(),
  );
  for (const [at, time] of times.entries()) {
    for (const [index, value] of read(parted, time).entries()) {
      near(value, first[at][index], 0.02, `value ${index} at ${time / MEGAYEAR}`);
    }
  }
});

test("what is left of its cloud hides a disk from the light of its cluster", () => {
  const [lit, unlit] = [1e4, 0].map((light) =>
    walked(sun, {
      laid: similarAt(0.05 * SUN_MASS, 10 * AU),
      light,
      hidden: SHELTERED,
      inner: 0.05 * AU,
      metals: 0,
    }),
  );
  for (const share of [0, 0.5, 0.99]) {
    assert.equal(lit.massAt(share * SHELTERED), unlit.massAt(share * SHELTERED));
  }
  assert.ok(lit.massAt(2 * SHELTERED) < 0.9 * unlit.massAt(2 * SHELTERED), "it is bared");
});

test("a disk does not end while its cloud still falls, close in or far out, open or cut at a fifth of an AU", () => {
  for (const [far, steep, rim] of [
    [200, 2.2, Number.POSITIVE_INFINITY],
    [0.3, 0, Number.POSITIVE_INFINITY],
    [0.3, 0, 0.2],
    [11, 0, 0.2],
  ]) {
    const infall = {
      ...infallOf(sun, cloudOf(5)),
      landing: (share: number) => far * AU * share ** steep,
    };
    const { end } = walked(sun, {
      laid: (cells) => new Float64Array(cells.places.length),
      infall,
      light: 3.5,
      hidden: SHELTERED,
      inner: corotationOf(SUN_MASS),
      rim: rim * AU,
      metals: 0,
      finer: COARSE,
    });
    const coming = infall.whole * (1 - infall.fallenBy(end));
    assert.ok(
      coming < GONE_GAS,
      `landing at ${far} AU, cut at ${rim}: ${coming / GONE_GAS} times what counts as gone is still to come at its end, ${end / MEGAYEAR}`,
    );
  }
});

const ENDS = 0.04;
const thinFrom = (disk: GasDisk) => {
  let [low, high] = [0.5 * disk.end, disk.end];
  while (high - low > 1e-6 * disk.end) {
    const middle = (low + high) / 2;
    [low, high] = disk.massAt(middle) > GONE_GAS ? [middle, high] : [low, middle];
  }
  return high;
};

test("a disk a cloud still feeds round a tenth of a Sun is thin as near the same hour at half the step and in half the cells as other disks end, holds the same last gas and ends in the same hour", () => {
  for (const seed of [1, 3]) {
    const cloud = cloudOf(seed);
    const metals = metalsOf(cloud);
    const mass = 0.1 * SUN_MASS;
    const star = {
      mass,
      glow: (time: number) => lifeIn(mass, metals, Math.max(time, 1e4 * YEAR)).glow,
      ...loneWindingOf(mass),
    };
    const [plain, fine] = [1, 2].map((finer) =>
      gasDiskOf(star, cloud, 0.5, null, 0, { cells: finer, steps: finer }),
    );
    const hour = `cloud ${seed}: ends at ${(plain.end / MEGAYEAR).toFixed(4)} and ${(fine.end / MEGAYEAR).toFixed(4)}`;
    assert.ok(Math.abs(plain.end / fine.end - 1) < 1e-4, hour);
    const [thin, thinner] = [plain, fine].map(thinFrom);
    const fall = `cloud ${seed}: thin from ${(thin / MEGAYEAR).toFixed(4)} and ${(thinner / MEGAYEAR).toFixed(4)}`;
    assert.ok(thin < 0.95 * plain.end && Math.abs(thin / thinner - 1) < ENDS, fall);
    for (const share of [0.93, 0.95, 0.97, 0.99]) {
      const [one, two] = [plain, fine].map((disk) => disk.surfaceAt(0.1 * AU, share * fine.end));
      const told = `cloud ${seed}, ${share} of its life: ${one.toPrecision(3)} and ${two.toPrecision(3)}`;
      assert.ok(two > 0 && Math.abs(one / two - 1) < 0.05, told);
    }
  }
});

test("the light of its cluster takes less from a disk while its pebbles have not come from its edge", () => {
  const livesWith = (dustAt?: Setup["dustAt"]) =>
    walked(sun, {
      laid: similarAt(0.05 * SUN_MASS, 20 * AU),
      light: 1000,
      inner: corotationOf(SUN_MASS),
      metals: 0,
      ...(dustAt === undefined ? {} : { dustAt }),
    }).end;
  const [grown, growing, never] = [undefined, () => 0.01, () => 0].map(livesWith);
  assert.ok(
    grown < growing && growing < never,
    `${[grown, growing, never].map((life) => life / MEGAYEAR)}`,
  );
});

test("the gas of a disk falls off at its edge no faster than over its own height, whatever its cells", () => {
  const slopesWith = (cells: number) => {
    const disk = walked(sun, {
      laid: similarAt(0.02 * SUN_MASS, 20 * AU),
      light: 1000,
      inner: corotationOf(SUN_MASS),
      metals: 0,
      kept: true,
      finer: { cells, steps: 1 },
    });
    const place = { heat: 0, heatFall: 0, surface: 0, surfaceFall: 0 };
    return [0.3, 0.6, 0.9].flatMap((share) =>
      Array.from({ length: 200 }, (_, at) => {
        const orbit = AU * 10 ** (at / 100);
        disk.readAt(orbit, share * disk.end, place);
        const height = Math.sqrt(
          (BOLTZMANN * place.heat * orbit) / (GAS_WEIGHT * DALTON * GRAVITY * SUN_MASS),
        );
        const steepness = Math.abs(place.surfaceFall - 1) * height;
        assert.ok(steepness < 1 + 1e-9, `${steepness} at ${orbit / AU} AU`);
        return place.surfaceFall * height;
      }),
    );
  };
  const [plain, finer] = [1, 2].map(slopesWith);
  const moves = plain.map((slope, at) => Math.abs(slope - finer[at]));
  assert.ok(middleOf(moves, 0.9) < 0.05, `nine in ten within ${middleOf(moves, 0.9)}`);
});

test("a disk's life hardly follows the radius it is born with under a bright cluster, as its wind meets the edge it spreads to", () => {
  const lives = [10, 37, 100].map(
    (radius) =>
      walked(sun, {
        laid: similarAt(0.2 * SUN_MASS, radius * AU),
        light: 3000,
        inner: corotationOf(SUN_MASS),
        metals: 0,
      }).end,
  );
  assert.ok(
    Math.max(...lives) / Math.min(...lives) < HALF_AGAIN,
    `${lives.map((life) => life / MEGAYEAR)}`,
  );
});

const RING = 1.2;

const FINER = [
  { cells: 1, steps: 1 },
  { cells: 1, steps: 4 },
  { cells: 2, steps: 1 },
];

const highestIn = (disk: GasDisk, time: number) => {
  const highest = { rise: 1, heat: 0, orbit: 0 };
  let least = Number.POSITIVE_INFINITY;
  for (const orbit of disk.level.cells.places) {
    if (orbit > 0.1 * AU && orbit < 3 * AU) {
      const heat = disk.heatAt(orbit, time);
      const pressure = disk.surfaceAt(orbit, time) * Math.sqrt(heat / orbit ** 3);
      least = Math.min(least, pressure);
      if (pressure > highest.rise * least) {
        Object.assign(highest, { rise: pressure / least, heat, orbit });
      }
    }
  }
  return highest;
};

test("from 0.1 to 3 AU the gas is pressed outward only where it begins to stir itself by its heat, from the first hours of a disk on, as much at shorter steps and near it in finer cells, and by 0.4 million years that is a ring round half a Sun and up and none round a fifth, which runs inward and stands within a cell of the same place at shorter steps", () => {
  for (const [seed, suns] of [0.2, 0.5, 1, 2].entries()) {
    const disks = FINER.map((each) =>
      gasDiskOf(shining(suns), cloudOf(seed + 1), 0.5, null, 0, each),
    );
    for (const hour of [0.1, 0.16, 0.25, 0.4, 0.6]) {
      const time = hour * MEGAYEAR;
      const [usual, slower, smaller] = disks.map((disk) => highestIn(disk, time));
      const told = `${suns} Suns, ${hour} million years: ${JSON.stringify([usual, slower, smaller])}`;
      for (const { rise, heat } of [usual, slower, smaller]) {
        assert.ok(rise < 1.01 || (heat > 780 && heat < 920), told);
      }
      assert.ok(Math.abs(smaller.rise / usual.rise - 1) < 0.35, told);
      if (hour === 0.4) {
        assert.equal(usual.rise > RING, suns > 0.2, told);
        const { places } = disks[0].level.cells;
        const [here, there] = [usual, slower].map(({ orbit }) => places.indexOf(orbit));
        assert.ok(Math.abs(here - there) <= 1, told);
      } else {
        assert.ok(Math.abs(slower.rise / usual.rise - 1) < 0.05, told);
      }
    }
  }
});

test("the last gas inside the rim of a disk cut by a companion lies as steady beside the gas before it as time goes on, and does not swing from step to step", () => {
  for (const [suns, apart] of [
    [1, 15],
    [1, 100],
    [2, 15],
  ]) {
    const mate = { mass: 0.5 * suns * SUN_MASS, orbit: apart * AU, stretch: 0.3 };
    const disk = gasDiskOf(shining(suns), cloudOf(3), 0.5, mate);
    const [before, last] = disk.level.cells.places.slice(-2);
    const ratios = Array.from({ length: 300 }, (_, read) => {
      const time = 2e4 * YEAR * 1.01 ** read;
      return Math.log(disk.surfaceAt(last, time) / disk.surfaceAt(before, time));
    });
    const most = Math.max(...ratios.slice(1).map((ratio, at) => Math.abs(ratio - ratios[at])));
    assert.ok(most < 0.05, `${suns} Suns, a mate at ${apart} AU: ${most}`);
  }
});

test("while the dust of a young disk and its heat follow each other, neither its heat near the star nor what feeds the star is thrown to and fro, at whole steps or at half", () => {
  for (const [suns, seed] of [
    [0.3, 5],
    [0.3, 7],
    [1, 7],
  ]) {
    for (const steps of [1, 2]) {
      const disk = gasDiskOf(shining(suns), cloudOf(seed), 0.5, null, 0, { cells: 1, steps });
      const told = Array.from({ length: 60 }, (_, read) => {
        const time = 5e4 * YEAR * 1.03 ** read;
        const heats = [0.2, 0.3, 0.5].map((orbit) => disk.heatAt(orbit * AU, time));
        return [...heats, disk.feedAt(time)].map(Math.log);
      });
      const most = Math.max(
        ...told.slice(1).flatMap((now, at) => now.map((one, of) => Math.abs(one - told[at][of]))),
      );
      assert.ok(most < 0.1, `${suns} Suns, cloud ${seed}, steps ${steps}: ${most}`);
    }
  }
});

test("while a cloud falls, what feeds the star neither jumps as the rim of its disk passes from cell to cell nor swings as its face is read anew", () => {
  const reads = 160;
  for (const suns of [0.2, 1, 2]) {
    for (const seed of [1, 2, 3]) {
      const drawn = cloudOf(seed);
      const cloud = { ...drawn, crowd: { ...drawn.crowd, light: 3 } };
      const disk = gasDiskOf(shining(suns), cloud, 0.5);
      const fed = Array.from({ length: reads + 1 }, (_, read) =>
        Math.log(disk.feedAt(4e4 * YEAR * 5 ** (read / reads))),
      );
      const bends = fed.slice(2).map((last, at) => Math.abs(last - 2 * fed[at + 1] + fed[at]));
      const most = Math.max(...bends);
      assert.ok(most < 0.02, `${suns} Suns, cloud ${seed}: a bend of ${most}`);
    }
  }
});

const PLACES = [0.1, 0.3, 1, 3, 10, 30];
const SHARES = [0.01, 0.03, 0.1, 0.2, 0.4, 0.6, 0.8];
const FED = [0.02, 0.05, 0.1, 0.2].map((age) => age * 1e6 * YEAR);

test("no answer of a disk hangs on its cells or its steps, whole, cut by its cluster or by a companion, least of all while its cloud falls", async (t) => {
  const made = (finer: { cells: number; steps: number }, seed: number, light: number) => {
    const suns = [0.2, 0.5, 1, 2][seed % 4];
    const drawn = cloudOf(seed + 1);
    const cloud = { ...drawn, crowd: { ...drawn.crowd, light } };
    const mate: Mate | null =
      seed % 3 === 0 ? { mass: 0.5 * SUN_MASS, orbit: 40 * AU, stretch: 0.3 } : null;
    return gasDiskOf(shining(suns), cloud, 0.5, mate, 0, finer);
  };
  const told = (disk: GasDisk, times: number[]) =>
    times.flatMap((time) => [
      disk.massAt(time),
      disk.feedAt(time),
      ...PLACES.filter((au) => au * AU < 0.5 * disk.rim).flatMap((au) => [
        disk.surfaceAt(au * AU, time),
        disk.heatAt(au * AU, time),
      ]),
    ]);
  const movesOf = (disks: GasDisk[], times: number[], least: number[]) => {
    const [ours, theirs] = disks.map((disk) => told(disk, times));
    return ours.flatMap((value, at) =>
      value > least[at] ? [Math.abs(theirs[at] / value - 1)] : [],
    );
  };
  for (const [name, finer, most, middle, fed] of [
    ["with twice the cells", { cells: 2, steps: 1 }, 0.05, 0.005, 0.05],
    ["with half the step", { cells: 1, steps: 2 }, 0.05, 0.005, 0.05],
    ["with half the cells and twice the step", COARSE, 0.15, 0.02, 0.15],
  ] as const) {
    await t.test(name, () => {
      const [moves, ends, young]: [number[], number[], number[]] = [[], [], []];
      for (let seed = 0; seed < 12; seed++) {
        const disks = [{ cells: 1, steps: 1 }, finer].map((form) =>
          made(form, seed, [3, 30, 1000][seed % 3]),
        );
        const [plain, other] = disks;
        ends.push(Math.abs(other.end / plain.end - 1));
        const times = SHARES.map((share) => share * plain.end);
        const lying = told(
          plain,
          times.map(() => 0),
        );
        moves.push(
          ...movesOf(
            disks,
            times,
            lying.map((value) => 1e-3 * value),
          ),
        );
        young.push(
          ...movesOf(
            disks,
            FED,
            lying.map(() => 0),
          ),
        );
      }
      assert.ok(Math.max(...ends) < ENDS, `ends within ${Math.max(...ends)}`);
      assert.ok(middleOf(moves, 0.5) < middle, `the middle of moves ${middleOf(moves, 0.5)}`);
      assert.ok(middleOf(moves, 0.9) < most, `nine in ten within ${middleOf(moves, 0.9)}`);
      assert.ok(Math.max(...young) < fed, `while its cloud falls within ${Math.max(...young)}`);
    });
  }
});
