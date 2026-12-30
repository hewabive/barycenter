import assert from "node:assert/strict";
import { test } from "node:test";
import { CLUMPING, dustOf, TRAPS, wallOf } from "../src/dust.ts";
import {
  drivenOver,
  GRAINS,
  growthOf,
  gustsOf,
  leanOf,
  meanSizeOf,
  millOf,
  type Surroundings,
  underOf,
} from "../src/grains.ts";
import {
  ASTRONOMICAL_UNIT as AU,
  BOLTZMANN,
  DALTON,
  EARTH_MASS,
  GRAVITY,
  SUN_MASS,
  SUN_RADIUS,
  YEAR,
} from "../src/physics.ts";
import type { Level } from "../src/viscous.ts";

const milledFrom = () => ({
  sweeping: 0,
  breaking: 0,
  grown: 0,
  middle: 0,
  small: 0,
  large: 0,
});

const PLACE: Surroundings = {
  heat: 100,
  gas: 1e5,
  squared: 3.55e5,
  turn: 2e-8,
  pull: 0,
  stirring: 1e-2,
  bulk: 1670,
};

const steepOf = (more: Partial<Surroundings>, breaking: number, size: number, turns = 4000) => {
  const place = { ...PLACE, ...more };
  const grains = { ...GRAINS, breaking };
  const milled = milledFrom();
  const dust = 0.01 * place.gas;
  let [small, large, top] = [0.2 * dust, 0.8 * dust, size];
  for (let turn = 0; turn < turns; turn++) {
    millOf(place, small, large, top, 10 * YEAR, grains, milled);
    top = milled.grown;
    const swept = milled.sweeping / (milled.sweeping + milled.breaking);
    [small, large] = [dust * (1 - swept), dust * swept];
  }
  const ratio = Math.sqrt(grains.least / top);
  return 4 - leanOf(small, large, ratio);
};

test("the stirring of the gas drives grains apart by the limits of Ormel and Cuzzi 2007: three times the larger Stokes number where the other is tiny, twice where they are alike, and equation 29 for heavy ones", () => {
  assert.ok(Math.abs(gustsOf(0.01, 1e-9, 1e-6) / 0.01 - 3) < 0.05, `${gustsOf(0.01, 1e-9, 1e-6)}`);
  assert.ok(Math.abs(gustsOf(0.01, 0.01, 1e-6) / 0.01 - 2) < 0.05, `${gustsOf(0.01, 0.01, 1e-6)}`);
  assert.equal(gustsOf(3, 1, 1e-6), 1 / 4 + 1 / 2);
  const [high, low, eddy] = [1e-8, 4e-9, 1e-4];
  const linear = (high - low) ** 2 / eddy;
  assert.ok(Math.abs(gustsOf(high, low, eddy) / linear - 1) < 1e-3);
});

test("grains grow through a long step as through many short ones, up to the speed that breaks them from below and down to it from above", () => {
  for (const speed of [1e-3, 0.3, 0.99, 1.4, 30]) {
    for (const growing of [0.1, 1, 10]) {
      let [size, count] = [1, 20000];
      for (let turn = 0; turn < count; turn++) {
        const cubed = (speed * Math.sqrt(size)) ** 3;
        size *= Math.exp(((growing / count) * (1 - cubed)) / (1 + cubed));
      }
      const once = growthOf(speed, growing);
      assert.ok(Math.abs(once / size - 1) < 1e-3, `${speed}, ${growing}: ${once} for ${size}`);
    }
  }
});

test("dust that lies still comes to the slopes of Pfeil and others 2024: 3.5 where stirred grains break, 3.75 where they break by drift or are held by the smallest eddies, 3 where none break", () => {
  const told = [
    [steepOf({}, 10, 1e-3), GRAINS.steep.broken],
    [steepOf({ pull: 1000, stirring: 1e-6 }, 1, 1e-3), GRAINS.steep.slow],
    [steepOf({ gas: 1000, stirring: 1e-3 }, 0.3, 1e-5), GRAINS.steep.slow],
    [steepOf({}, 1e6, 1e-3, 50), GRAINS.steep.swept],
  ];
  for (const [ours, theirs] of told) {
    assert.ok(Math.abs(ours - theirs) < 0.03, `${told}`);
  }
});

test("the share of dust in grains up to a size, their mean size, and the share of the drift of the larger half that those over a size carry, are those of a power law cut off at both ends", () => {
  const [least, lean, count] = [0.02, 0.4, 200000];
  const ratio = Math.sqrt(least);
  const sizes = Array.from({ length: count }, (_, at) => least ** (1 - (at + 0.5) / count));
  const massOf = (low: number, high: number) => {
    const within = sizes.filter((size) => size > low && size < high);
    const mass = within.reduce((sum, size) => sum + size ** lean, 0);
    return { mass, mean: within.reduce((sum, size) => sum + size ** (lean + 1), 0) / mass };
  };
  const whole = massOf(0, 1).mass;
  for (const part of [0.03, ratio, 0.7]) {
    assert.ok(Math.abs(underOf(part, lean, ratio) - massOf(0, part).mass / whole) < 1e-4);
  }
  assert.ok(Math.abs(meanSizeOf(0.1, 0.6, lean) / massOf(0.1, 0.6).mean - 1) < 1e-4);
  const drivenOf = (low: number) => massOf(low, 1).mass * massOf(low, 1).mean;
  for (const part of [0.03, 0.3, 0.7]) {
    const driven = drivenOf(Math.max(ratio, part)) / drivenOf(ratio);
    assert.ok(Math.abs(drivenOver(part, lean, ratio) - driven) < 1e-4, `${part}: ${driven}`);
  }
  assert.equal(underOf(least / 2, lean, ratio), 0);
  assert.equal(underOf(2, lean, ratio), 1);
});

const STAMMLER = {
  gas: 0.05 * SUN_MASS,
  reach: 30 * AU,
  stirring: 1e-3,
  heat: 0.025 ** 0.25 * 5772,
  gap: 5 * AU,
  least: 5.23e-7,
  passed: [
    [0.03, 0.221],
    [0.1, 0.597],
    [0.2, 0.822],
    [0.3, 0.909],
    [0.5, 0.963],
    [1, 0.984],
  ],
};

const passingBy = (
  earths: number,
  hours: number[],
  finer: { cells: number; steps: number },
  breaking = 10,
) => {
  const { gas, reach, stirring, heat, gap, least } = STAMMLER;
  const heatAt = (orbit: number) => heat * Math.sqrt((2 * SUN_RADIUS) / orbit);
  const squaredAt = (orbit: number) => (BOLTZMANN * heatAt(orbit)) / (2.3 * DALTON);
  const turnAt = (orbit: number) => Math.sqrt((GRAVITY * SUN_MASS) / orbit ** 3);
  const slow = (reach ** 2 * turnAt(reach)) / (3 * stirring * squaredAt(reach));
  const agedBy = (time: number) => 1 + time / slow;
  const level = {
    cells: { inner: AU, outer: 1000 * AU, open: false, stride: 1 / 16 },
    infall: undefined,
    readAt: (orbit: number, time: number, place: { heat: number; surface: number }) => {
      const wide = reach * agedBy(time);
      place.heat = heatAt(orbit);
      place.surface =
        ((gas / (2 * Math.PI * reach * orbit)) * Math.exp(-orbit / wide)) / agedBy(time) ** 1.5;
    },
    flowAt: (orbit: number, time: number) => {
      const wide = reach * agedBy(time);
      const falling = Math.exp(-orbit / wide) * (1 - (2 * orbit) / wide);
      return ((gas / (2 * slow)) * falling) / agedBy(time) ** 1.5;
    },
    galeAt: () => null,
    stirAt: () => 0,
    blowingAt: () => 0,
  } as unknown as Level;
  const height = Math.sqrt(squaredAt(gap)) / (turnAt(gap) * gap);
  const mass = earths * EARTH_MASS;
  const ring = gap * (1 + wallOf(mass / SUN_MASS, height, stirring));
  const dust = dustOf(level, SUN_MASS, [0.01, 0, 0, 0], {
    traps: { ...TRAPS, share: 0 },
    clumping: { ...CLUMPING, neededAt: () => Number.POSITIVE_INFINITY },
    grains: { ...GRAINS, breaking, bulk: { icy: 1670, rocky: 1670 }, least },
    stirring,
    finer,
    ...(earths > 0 ? { gap: { hour: 0, mass, ring } } : {}),
  });
  const wider = Math.exp(1 / 960);
  const outside = () => {
    let sum = 0;
    for (let orbit = gap * Math.sqrt(wider); orbit < 399 * AU; orbit *= wider) {
      sum += dust.grainsAt(orbit).solid * orbit * orbit;
    }
    return sum;
  };
  dust.advance(YEAR);
  const first = outside();
  return hours.map((hour) => {
    dust.advance(hour * 1e6 * YEAR);
    return 1 - outside() / first;
  });
};

test("the dust outside 5 AU of a disk with no gap drifts in as in the run of all grain sizes by Stammler and others 2023, read from the curves of their figure 3, within a twelfth", () => {
  const { passed } = STAMMLER;
  const ours = passingBy(
    0,
    passed.map(([hour]) => hour),
    { cells: 1, steps: 1 },
  );
  for (const [at, [hour, theirs]] of passed.entries()) {
    assert.ok(Math.abs(ours[at] / theirs - 1) < 1 / 12, `${hour} My: ${ours[at]} for ${theirs}`);
  }
});

test("a gap lets through the same dust by cells three times narrower and steps four times shorter, within a quarter", () => {
  for (const earths of [30, 95]) {
    const [plain, cells, steps] = [
      { cells: 1, steps: 1 },
      { cells: 3, steps: 1 },
      { cells: 1, steps: 4 },
    ].map((finer) => passingBy(earths, [1, 3], finer));
    for (const other of [cells, steps]) {
      for (const [at, share] of other.entries()) {
        assert.ok(Math.abs(plain[at] / share - 1) < 1 / 4, `${earths}: ${plain} for ${other}`);
      }
    }
  }
});

test("nothing passes a gap once the grains have grown where they never break, and much does where they do", () => {
  for (const earths of [30, 95]) {
    const [unbroken, broken] = [1e6, 10].map((breaking) => {
      const [young, old] = passingBy(earths, [0.1, 10], { cells: 1, steps: 1 }, breaking);
      return old - young;
    });
    assert.ok(unbroken < 1e-4, `${earths} Earths: ${unbroken}`);
    assert.ok(broken > 0.05, `${earths} Earths: ${broken}`);
  }
});
