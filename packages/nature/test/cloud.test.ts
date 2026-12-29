import assert from "node:assert/strict";
import { test } from "node:test";
import {
  alphaOf,
  type Cloud,
  cloudOf,
  cutBy,
  elementsOf,
  lightSpan,
  metalsOf,
  passOf,
  SUN_MIXTURE,
  TURNING,
} from "../src/cloud.ts";
import { ASTRONOMICAL_UNIT, SUN_MASS, YEAR } from "../src/physics.ts";
import { createRandom } from "../src/random.ts";

const MEGAYEAR = 1e6 * YEAR;
const clouds: Cloud[] = Array.from({ length: 40000 }, (_, seed) => cloudOf(seed + 1));

const meanOf = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;
const spreadOf = (values: number[]) => {
  const mean = meanOf(values);
  return Math.sqrt(meanOf(values.map((value) => (value - mean) ** 2)));
};
const medianOf = (values: number[]) =>
  [...values].sort((left, right) => left - right)[Math.floor(values.length / 2)];
const near = (value: number, wanted: number, off: number, what: string) =>
  assert.ok(Math.abs(value - wanted) <= off, `${what}: ${value}, not ${wanted} within ${off}`);

test("the metals of clouds are those of the stars near the Sun of Casagrande and others", () => {
  const irons = clouds.map(({ iron }) => iron);
  near(meanOf(irons), -0.06, 0.005, "mean");
  near(medianOf(irons), -0.05, 0.005, "median");
  near(spreadOf(irons), 0.22, 0.005, "spread");
  const bins = new Map<number, number>();
  for (const iron of irons) {
    const bin = Math.round(iron / 0.04);
    bins.set(bin, (bins.get(bin) ?? 0) + 1);
  }
  const most = Math.max(...bins.values());
  const wide = [...bins].filter(([, count]) => count > most / 2).length * 0.04;
  near(wide / 2, 0.19, 0.03, "half width at half the peak");
  const peak = [...bins].find(([, count]) => count === most)?.[0] ?? Number.NaN;
  near(peak * 0.04, 0, 0.081, "peak");
});

test("no cloud lies at the ends of the metals it is drawn between", () => {
  const irons = clouds.map(({ iron }) => iron);
  assert.ok(irons.every((iron) => iron > -2 && iron < 0.5));
  const last = irons.filter((iron) => iron > 0.48).length;
  const before = irons.filter((iron) => iron > 0.44 && iron <= 0.48).length;
  assert.ok(last < before, `${last} clouds in the last step and ${before} in the one before`);
});

test("alpha elements are raised in clouds with few metals as Bensby and others take them", () => {
  assert.deepEqual([0.3, 0, -0.5, -1, -1.7].map(alphaOf), [0, 0, 0.15, 0.3, 0.3]);
});

test("carbon over oxygen is that of the thin disk of Nissen and others", () => {
  const around = (iron: number) =>
    clouds.filter((cloud) => Math.abs(cloud.iron - iron) < 0.03).map(({ carbon }) => carbon);
  near(meanOf(around(0)), 0.559, 0.01, "at the iron of the Sun");
  near(spreadOf(around(0)), 0.061, 0.005, "spread at the iron of the Sun");
  near(meanOf(around(0.3)), 0.645, 0.015, "at +0.3");
  near(meanOf(around(-0.5)), 0.416, 0.015, "at -0.5");
  const carbons = clouds.map(({ carbon }) => carbon);
  assert.ok(carbons.every((carbon) => carbon > 0 && carbon < 1));
  assert.ok(carbons.filter((carbon) => carbon > 0.8).length < 0.01 * clouds.length);
});

test("thorium follows the solar twins of Botelho and others", () => {
  const twins = clouds.filter(({ iron }) => Math.abs(iron) < 0.1);
  near(meanOf(twins.map(({ thorium }) => thorium)), 0.081, 0.01, "mean of the twins");
  const same = clouds.filter(({ iron }) => Math.abs(iron) < 0.01);
  near(spreadOf(same.map(({ thorium }) => thorium)), 0.04, 0.005, "spread at one iron");
  const part = (from: number, to: number) =>
    meanOf(clouds.filter(({ iron }) => iron > from && iron < to).map(({ thorium }) => thorium));
  near(part(0.08, 0.12) - part(-0.12, -0.08), 0.134, 0.015, "rise from -0.1 to +0.1");
});

test("uranium, potassium and aluminium 26 are gaps, not numbers", () => {
  for (const { uranium, potassium, aluminium } of clouds.slice(0, 100)) {
    assert.deepEqual([uranium, potassium, aluminium], [undefined, undefined, undefined]);
  }
});

const GAUDEL = [4.5, 16, 6, 3.8, 2.5, 2.5, 5.6, 3.9];

test("clouds turn as the eight envelopes of table 4 of Gaudel and others 2020 do inside 1600 AU, on the middle and in scatter", () => {
  const theirs = GAUDEL.map((turn) => Math.log10(turn * 1e-4));
  const ours = clouds.map(({ turn }) => Math.log10(turn / TURNING));
  near(meanOf(ours), meanOf(theirs), 0.02, "middle");
  near(spreadOf(ours), spreadOf(theirs) * Math.sqrt(8 / 7), 0.01, "spread");
});

test("the light of the cluster ends disks in about the times of Winter and others", () => {
  const random = createRandom(7);
  const born = () => {
    const luck = 3.954 * random.next();
    return luck < 3.008
      ? (2.1335 - 0.3 * luck) ** (-1 / 0.3)
      : (2.4623 - 2.6 * (luck - 3.008)) ** (-1 / 1.3);
  };
  const lives = clouds.map(({ crowd }) => {
    const suns = born();
    const life = lightSpan(MEGAYEAR / Math.sqrt(suns), suns * SUN_MASS, crowd.light) / MEGAYEAR;
    return { suns, life };
  });
  near(medianOf(lives.map(({ life }) => life)), 2.9, 0.5, "all stars");
  const heavy = lives.filter(({ suns }) => suns > 1).map(({ life }) => life);
  near(medianOf(heavy), 5.6, 0.6, "stars over a Sun");
  const lights = clouds.map(({ crowd }) => crowd.light);
  assert.ok(lights.every((light) => light > 0.1));
  assert.ok(lights.filter((light) => light > 1e5).length < 0.02 * clouds.length);
});

test("more light ends a disk sooner, down to a floor", () => {
  const lives = [1, 10, 100, 1e3, 1e4, 1e5, 1e6].map(
    (light) => lightSpan(MEGAYEAR, SUN_MASS, light) / MEGAYEAR,
  );
  for (const [index, life] of lives.entries()) {
    assert.ok(index === 0 || life < lives[index - 1]);
  }
  assert.ok(lives[0] > 20 && lives[6] > 0.59 && lives[6] < 0.75);
});

test("encounters hardly ever cut a disk near the Sun", () => {
  near(cutBy({ distance: 100, mass: SUN_MASS }, SUN_MASS), 28, 1e-9, "a pass of an equal star");
  assert.ok(
    cutBy({ distance: 100, mass: 4 * SUN_MASS }, SUN_MASS) <
      cutBy({ distance: 100, mass: SUN_MASS }, SUN_MASS),
  );
  const cuts = clouds.map(({ crowd }) => cutBy(passOf(crowd, SUN_MASS, 5 * MEGAYEAR), SUN_MASS));
  const cut = cuts.filter((reach) => reach < 100 * ASTRONOMICAL_UNIT).length / cuts.length;
  assert.ok(cut > 0 && cut < 0.03, `${cut} of disks cut inside 100 AU`);
  for (const { crowd } of clouds.slice(0, 200)) {
    const [short, long] = [1, 10].map((span) => passOf(crowd, SUN_MASS, span * MEGAYEAR));
    assert.ok(long.distance < short.distance);
    assert.ok(long.mass >= 0.08 * SUN_MASS && long.mass <= 100 * SUN_MASS);
  }
});

test("the metals of a star are the mass of what is heavier than helium, over the Sun's", () => {
  near(metalsOf(SUN_MIXTURE), 0, 1e-12, "the Sun");
  near(metalsOf({ ...SUN_MIXTURE, iron: 0.3 }), 0.3, 1e-9, "all metals doubled");
  const raised = metalsOf({ ...SUN_MIXTURE, iron: -1, alpha: 0.3 });
  assert.ok(raised > -0.85 && raised < -0.7, `${raised}`);
  const sun = elementsOf(SUN_MIXTURE);
  near(sun.iron / sun.silicon, 0.98, 0.01, "iron over silicon");
  near(sun.magnesium / sun.silicon, 1.23, 0.01, "magnesium over silicon");
  near(sun.carbon / sun.oxygen, 0.55, 0.005, "carbon over oxygen");
});

test("a seed gives one cloud, and other seeds others", () => {
  assert.deepEqual(cloudOf(919360), cloudOf(919360));
  assert.equal(new Set(clouds.map(({ iron }) => iron)).size > 39000, true);
});
