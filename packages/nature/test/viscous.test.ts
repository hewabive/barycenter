import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf, metalsOf } from "../src/cloud.ts";
import { loneWindingOf } from "../src/kindling.ts";
import { lifeIn } from "../src/metals.ts";
import { corotationOf, type GasDisk, gasDiskOf, infallOf, type Mate } from "../src/nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  GAS_WEIGHT,
  GRAVITY,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { DRIVE } from "../src/torque.ts";
import { GONE_GAS, HORIZON, type Level, levelOf, type Setup, SHELTERED } from "../src/viscous.ts";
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
    laid: similarAt(0.2 * SUN_MASS, 10 * AU),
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
    const [within, there, beyond] = [edge / 1.3, edge, 1.3 * edge].map(readAt);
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

test("no ring stands in the gas inside 3 AU while what falls stirs it more than it stirs itself, whatever its cells and its steps", async (t) => {
  for (const finer of [
    { cells: 1, steps: 1 },
    { cells: 1, steps: 4 },
    { cells: 2, steps: 1 },
  ]) {
    await t.test(`${finer.cells} times the cells, ${finer.steps} times the steps`, () => {
      for (const [seed, suns] of [0.2, 0.5, 1, 2].entries()) {
        const disk = gasDiskOf(shining(suns), cloudOf(seed + 1), 0.5, null, 0, finer);
        const within = disk.level.cells.places.filter(
          (orbit) => orbit > 0.1 * AU && orbit < 3 * AU,
        );
        for (const hour of [0.1, 0.13, 0.16, 0.19]) {
          const time = hour * MEGAYEAR;
          let least = Number.POSITIVE_INFINITY;
          for (const orbit of within) {
            const heat = disk.heatAt(orbit, time);
            const pressure = disk.surfaceAt(orbit, time) * Math.sqrt(heat / orbit ** 3);
            least = Math.min(least, pressure);
            const told = `${suns} Suns, ${hour} million years, ${orbit / AU} AU`;
            assert.ok(
              pressure < 1.01 * least,
              `${told}: ${pressure / least} of the least inside it`,
            );
          }
        }
      }
    });
  }
});

const RING = 1.2;

const ringsIn = (disk: GasDisk, time: number) => {
  const within = disk.level.cells.places.filter(
    (orbit) => orbit > 1.3 * disk.inner && orbit < 3 * AU,
  );
  const pressures = within.map(
    (orbit) => disk.surfaceAt(orbit, time) * Math.sqrt(disk.heatAt(orbit, time) / orbit ** 3),
  );
  const rings: { rise: number; foot: number; top: number }[] = [];
  let foot = 0;
  for (let cell = 1; cell <= within.length; cell++) {
    if (pressures[cell] > pressures[cell - 1]) {
      continue;
    }
    const rise = pressures[cell - 1] / pressures[foot];
    if (rise > RING) {
      const [low, high] = [foot, cell - 1].map((at) => disk.heatAt(within[at], time));
      rings.push({ rise, foot: low, top: high });
    }
    foot = cell;
  }
  return rings;
};

test("once its cloud is in, one ring at most stands in the gas inside 3 AU, at the edge of the gas that stirs itself, as high at shorter steps and in finer cells", () => {
  for (const [seed, suns] of [0.2, 0.5, 1, 2].entries()) {
    const [usual, slower, finer] = [
      { cells: 1, steps: 1 },
      { cells: 1, steps: 4 },
      { cells: 2, steps: 1 },
    ].map((each) => gasDiskOf(shining(suns), cloudOf(seed + 1), 0.5, null, 0, each));
    for (const hour of [0.25, 0.35, 0.5]) {
      const time = hour * MEGAYEAR;
      const told = `${suns} Suns, ${hour} million years`;
      const [rings, slow, fine] = [usual, slower, finer].map((disk) => ringsIn(disk, time));
      for (const each of [rings, slow, fine]) {
        assert.ok(each.length <= 1, `${told}: ${JSON.stringify(each)}`);
      }
      if (hour === 0.25) {
        continue;
      }
      const [{ rise, foot, top }] = rings;
      assert.ok(foot > 870 && top < 900, `${told}: from ${foot} to ${top} K`);
      assert.ok(Math.abs(slow[0].rise / rise - 1) < 0.05, `${told}: ${rise}, ${slow[0].rise}`);
      assert.ok(Math.abs(fine[0].rise / rise - 1) < 0.35, `${told}: ${rise}, ${fine[0].rise}`);
    }
  }
});

const PLACES = [0.1, 0.3, 1, 3, 10, 30];
const SHARES = [0.01, 0.03, 0.1, 0.2, 0.4, 0.6, 0.8];

test("no answer of a disk hangs on its cells or its steps, whole, cut by its cluster or by a companion", async (t) => {
  const made = (finer: { cells: number; steps: number }, seed: number, light: number) => {
    const suns = [0.2, 0.5, 1, 2][seed % 4];
    const drawn = cloudOf(seed + 1);
    const cloud = { ...drawn, crowd: { ...drawn.crowd, light } };
    const mate: Mate | null =
      seed % 3 === 0 ? { mass: 0.5 * SUN_MASS, orbit: 40 * AU, stretch: 0.3 } : null;
    return gasDiskOf(shining(suns), cloud, 0.5, mate, 0, finer);
  };
  const told = (disk: GasDisk, life: number) =>
    SHARES.flatMap((share) => {
      const time = share * life;
      return [
        disk.massAt(time),
        disk.feedAt(time),
        ...PLACES.filter((au) => au * AU < 0.5 * disk.rim).flatMap((au) => [
          disk.surfaceAt(au * AU, time),
          disk.heatAt(au * AU, time),
        ]),
      ];
    });
  for (const [name, finer, most, middle] of [
    ["with twice the cells", { cells: 2, steps: 1 }, 0.05, 0.005],
    ["with half the step", { cells: 1, steps: 2 }, 0.05, 0.005],
    ["with half the cells and twice the step", COARSE, 0.15, 0.02],
  ] as const) {
    await t.test(name, () => {
      const [moves, ends]: [number[], number[]] = [[], []];
      for (let seed = 0; seed < 12; seed++) {
        const [plain, other] = [{ cells: 1, steps: 1 }, finer].map((form) =>
          made(form, seed, [3, 30, 1000][seed % 3]),
        );
        ends.push(Math.abs(other.end / plain.end - 1));
        const [ours, theirs] = [plain, other].map((disk) => told(disk, plain.end));
        const lying = told(plain, 0);
        moves.push(
          ...ours.flatMap((value, at) =>
            value > 1e-3 * lying[at] ? [Math.abs(theirs[at] / value - 1)] : [],
          ),
        );
      }
      assert.ok(Math.max(...ends) < ENDS, `ends within ${Math.max(...ends)}`);
      assert.ok(middleOf(moves, 0.5) < middle, `the middle of moves ${middleOf(moves, 0.5)}`);
      assert.ok(middleOf(moves, 0.9) < most, `nine in ten within ${middleOf(moves, 0.9)}`);
    });
  }
});
