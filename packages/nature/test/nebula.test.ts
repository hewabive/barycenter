import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf } from "../src/cloud.ts";
import { lifeIn } from "../src/metals.ts";
import {
  bornOf,
  corotationOf,
  deviateOf,
  type GasDisk,
  gasDiskOf,
  gasOpacityOf,
  heatFallOf,
  heatOf,
  heatsOf,
  heightOf,
  lightShareOf,
  opacityOf,
  SELF_LIFE,
  SPREAD_LIT,
  tidalOf,
  VISCOSITY,
  windOf,
} from "../src/nebula.ts";
import { lobeOf } from "../src/pairs.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  GAS_WEIGHT,
  GRAVITY,
  SUN_GLOW,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { createRandom } from "../src/random.ts";

const MEGAYEAR = 1e6 * YEAR;
const AU = ASTRONOMICAL_UNIT;
const sunny = { mass: SUN_MASS, glow: () => SUN_GLOW };

const medianOf = (values: number[]) =>
  [...values].sort((left, right) => left - right)[Math.floor(values.length / 2)];
const quantileOf = (values: number[], share: number) =>
  [...values].sort((left, right) => left - right)[Math.floor(share * values.length)];
const near = (value: number, wanted: number, off: number, what: string) =>
  assert.ok(Math.abs(value - wanted) <= off, `${what}: ${value}, not ${wanted} within ${off}`);

const random = createRandom(11);
const born = () => {
  const luck = 3.954 * random.next();
  return luck < 3.008
    ? (2.1335 - 0.3 * luck) ** (-1 / 0.3)
    : (2.4623 - 2.6 * (luck - 3.008)) ** (-1 / 1.3);
};
const disks: { suns: number; disk: GasDisk }[] = Array.from({ length: 6000 }, (_, seed) => {
  const suns = Math.max(0.1, Math.min(3, born()));
  const star = {
    mass: suns * SUN_MASS,
    glow: (time: number) => lifeIn(suns * SUN_MASS, 0, Math.max(time, 1e4 * YEAR)).glow,
  };
  return { suns, disk: gasDiskOf(star, cloudOf(seed + 1), random.next(), 0.5) };
});

test("the deviate of a share is that of a bell", () => {
  near(deviateOf(0.5), 0, 1e-12, "middle");
  near(deviateOf(0.841344746), 1, 1e-6, "one deviation");
  near(deviateOf(0.001349898), -3, 1e-6, "three below");
  near(deviateOf(0.99), 2.326348, 1e-6, "far above");
  near(deviateOf(0.3) + deviateOf(0.7), 0, 1e-12, "even");
});

test("disks are born with the gas of the Class I disks NGPPS takes, as heavy as their star", () => {
  const shares = Array.from({ length: 2001 }, (_, index) =>
    Math.log10(bornOf(SUN_MASS, (index + 0.5) / 2001) / SUN_MASS),
  );
  near(medianOf(shares), -1.49 + 0.35 * deviateOf(0.5 * (0.0047 + 0.9762)), 0.01, "median");
  assert.ok(Math.min(...shares) >= Math.log10(4e-3) - 1e-9);
  assert.ok(Math.max(...shares) <= Math.log10(0.16) + 1e-9);
  near(
    Math.log10(bornOf(0.2 * SUN_MASS, 0.3) / bornOf(SUN_MASS, 0.3)),
    Math.log10(0.2),
    1e-12,
    "as heavy as the star",
  );
});

test("at two million years they hold more than Andrews and others find from dust, up to the gap of issue #100", () => {
  const held = disks
    .map(({ suns, disk }) => disk.massAt(2 * MEGAYEAR) / (suns * SUN_MASS))
    .filter((share) => share > 0);
  const median = medianOf(held);
  assert.ok(median > 2 * 0.003 && median < 7.1 * 0.003, `${median}`);
});

test("what falls onto a Sun at a million years is near what Hartmann and others measure, within the gap of issue #100", () => {
  const rates = disks
    .filter(({ suns }) => suns >= 0.8 && suns < 1.25)
    .map(({ disk }) => Math.log10(disk.feedAt(MEGAYEAR) / (SUN_MASS / YEAR)))
    .filter((rate) => Number.isFinite(rate));
  const median = medianOf(rates);
  assert.ok(Math.abs(median + 8) < Math.log10(2.08), `${10 ** median}`);
  const wide = quantileOf(rates, 0.84) - quantileOf(rates, 0.16);
  assert.ok(wide > 0.4 && wide < 1.2, `${wide}`);
});

test("the wind takes the share of its draw that the far ultraviolet light of the cloud has", () => {
  const lights = Array.from({ length: 2000 }, (_, seed) => cloudOf(seed + 5000).crowd.light);
  const shares = lights.map(lightShareOf);
  near(medianOf(shares), 0.5, 0.03, "median");
  const winds = lights.map((light) => Math.log10(windOf(SUN_MASS, light) / (SUN_MASS / YEAR)));
  near(medianOf(winds), -6, 0.05, "median wind");
  near(quantileOf(winds, 0.84) - medianOf(winds), 0.5, 0.06, "spread");
  near(
    windOf(0.3 * SUN_MASS, lights[0]) / windOf(SUN_MASS, lights[0]),
    0.3,
    1e-12,
    "with the mass",
  );
});

test("the gas a disk loses falls onto its star, and its surface holds its mass", () => {
  const disk = gasDiskOf(sunny, cloudOf(5), 0.5, 0.5);
  assert.ok(disk.end > 0.5 * MEGAYEAR);
  const step = disk.end / 20000;
  let fallen = 0;
  for (let time = step / 2; time < disk.end * 0.9; time += step) {
    fallen += disk.feedAt(time) * step;
  }
  const at = disk.end * 0.9 - ((disk.end * 0.9) % step);
  near((fallen + disk.massAt(at)) / disk.mass, 1, 1e-4, "kept and fallen");
  for (const time of [0, 0.3 * MEGAYEAR, 2 * MEGAYEAR]) {
    let held = 0;
    const steps = 20000;
    const edge = disk.inner;
    const far = 400 * disk.radius;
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
  near(old / young, (stretched(0.8) / stretched(0.2)) ** -1.5, 1e-12, "the fall of the rate");
  assert.equal(disk.massAt(disk.end), 0);
  assert.equal(disk.feedAt(disk.end), 0);
  assert.equal(disk.surfaceAt(AU, disk.end), 0);
});

test("a disk spreads in the viscous time of its viscosity and its heat", () => {
  const disk = gasDiskOf(sunny, cloudOf(9), 0.5, 0.5);
  near(disk.radius, cloudOf(9).reach, 0, "radius of the cloud");
  const height = heightOf(150 * (disk.radius / AU) ** (-3 / 7), disk.radius, SUN_MASS);
  const turn = Math.sqrt((GRAVITY * SUN_MASS) / disk.radius ** 3);
  near(disk.spreading * 3 * VISCOSITY * height ** 2 * turn, 1, 1e-12, "r^2 / 3 nu");
});

test("disks end as Haisch and others and Mamajek count them, to three million years", () => {
  assert.ok(disks.every(({ disk }) => disk.end <= SELF_LIFE));
  const kept = (list: typeof disks, age: number) =>
    list.filter(({ disk }) => disk.end > age * MEGAYEAR).length / list.length;
  for (const [age, share, least] of [
    [0.3, 0.85, 0.13],
    [1.5, 0.8, 0.16],
    [2.3, 0.65, 0.19],
    [3.2, 0.52, 0.85],
  ]) {
    const found = kept(
      disks.filter(({ suns }) => suns >= least),
      age,
    );
    assert.ok(found > share / 2 && found < Math.min(1, 2 * share), `${age}: ${found}`);
  }
  for (const age of [0.5, 1, 2, 3]) {
    const found = kept(disks, age);
    const share = Math.exp(-age / 2.5);
    assert.ok(found > share / 2 && found < Math.min(1, 2 * share), `${age}: ${found}`);
  }
  const ended = (from: number, to: number) =>
    medianOf(disks.filter(({ suns }) => suns >= from && suns < to).map(({ disk }) => disk.end));
  near(
    Math.log10(ended(1, 3) / ended(0.1, 0.5)),
    0,
    0.3,
    "lives hardly follow the mass, up to the rise of issue #99",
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
  const cut = gasDiskOf(sunny, cloud, 0.5, 0.5, { ...round, orbit: 20 * AU });
  near(cut.rim / AU, 0.33 * 20, 0.1, "its rim");
  near(cut.radius, cut.rim, 0, "its radius");
  near(cut.mass / whole.mass, cut.radius / whole.radius, 1e-12, "the mass inside its cut");
  for (const au of [0.1, 0.3, 0.6]) {
    near(cut.surfaceAt(au * AU, 0) / whole.surfaceAt(au * AU, 0), 1, 0.1, `surface at ${au} AU`);
  }
  assert.ok(cut.end < whole.end && cut.spreading < whole.spreading, "it ends sooner");
  assert.equal(cut.surfaceAt(cut.rim * 1.01, 0), 0);
  const far = gasDiskOf(sunny, cloud, 0.5, 0.5, { ...round, orbit: 1000 * AU });
  assert.equal(far.mass, whole.mass);
  assert.equal(far.end, whole.end);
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
