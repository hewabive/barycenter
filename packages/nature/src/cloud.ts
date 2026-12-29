import { GRAVITY, SUN_MASS, YEAR } from "./physics.ts";
import { createRandom, type Random } from "./random.ts";
import * as Real from "./real.ts";

export interface Elements {
  carbon: number;
  oxygen: number;
  magnesium: number;
  silicon: number;
  sulfur: number;
  iron: number;
  nitrogen: number;
}

export interface Crowd {
  mass: number;
  density: number;
  light: number;
  passing: number;
  passer: number;
}

export interface Pass {
  distance: number;
  mass: number;
}

export interface Cloud {
  iron: number;
  alpha: number;
  carbon: number;
  thorium: number;
  uranium: number | undefined;
  potassium: number | undefined;
  aluminium: number | undefined;
  turn: number;
  crowd: Crowd;
}

type Kin = "carbon" | "alpha" | "iron";

export type Mixture = Pick<Cloud, "iron" | "alpha" | "carbon">;

const CLOUD_SALT = 0x510e527f;
const MEGAYEAR = 1e6 * YEAR;
const PARSEC = 3.0857e16;
const KILOMETER = 1000;

const IRON_ENDS = [-2, 0.5];
const IRON_HUMPS = [
  { share: 0.75, middle: 1.2183, width: 0.347 },
  { share: 0.25, middle: 1.659, width: 0.9354 },
];
const ALPHA_MOST = 0.3;
const CARBON = [0.559, 0.287, 0.061];
const CARBON_SOFT = 0.06;
const THORIUM = [0.671, 0.081, 0.04];
export const TURNING = KILOMETER * PARSEC;
export const TURN = [4.7e-4 * TURNING, 0.26];

const SUN_ELEMENTS: Record<keyof Elements | "rest", [Kin, number, number][]> = {
  carbon: [["carbon", 8.43, 12.011]],
  oxygen: [["alpha", 8.69, 15.999]],
  magnesium: [["alpha", 7.6, 24.305]],
  silicon: [["alpha", 7.51, 28.085]],
  sulfur: [["alpha", 7.12, 32.06]],
  iron: [["iron", 7.5, 55.845]],
  nitrogen: [["iron", 7.83, 14.007]],
  rest: [
    ["alpha", 7.93, 20.18],
    ["iron", 6.24, 22.99],
    ["iron", 6.45, 26.982],
    ["alpha", 6.4, 39.95],
    ["alpha", 6.34, 40.078],
    ["alpha", 4.95, 47.867],
    ["iron", 5.64, 51.996],
    ["iron", 5.43, 54.938],
    ["iron", 6.22, 58.693],
  ],
};

const SUN_CARBON = Real.pow(10, SUN_ELEMENTS.carbon[0][1] - SUN_ELEMENTS.oxygen[0][1]);
export const SUN_MIXTURE: Mixture = { iron: 0, alpha: 0, carbon: SUN_CARBON };

const NEARBY = { surface: 12, stable: 1.5, turning: 0.026 };
const STELLAR_PULL = 3;
const COMPRESSED = 0.5;
const SWIFTNESS = 0.028;
const SWIFT_POWER = 1 / 8;
const CLOUD_PRESSURE = [10, 8];
const CLOUD_SHARE = [2.5, 10];
const STARS_FALL = 0.01;
const STARS_MOST = 0.5;
const FIRST_BLAST = 3;
const FORMING_MOST = 10;
const FEEDBACK = 3.2e25 / SUN_MASS;
const CLUSTERS = [0.13, 33];
const CLUSTER_MASS = 1000 * SUN_MASS;
const CROWDED_LIGHT = 1000;
const FIELD_LIGHT = 0.8;
const BRIGHTEST = [8, 2.55];
const BRIGHTEST_SPREAD = [8, 3];
const LIGHT_SPREAD = 0.5;
const LIGHT_SPAN = [0.59, 0.7, 0.71, 3.9, 0.36];
const LIGHT_TURN = 5000;
const MASSES = [0.08, 0.5, 100];
const MASS_POWERS = [1.3, 2.3];
const CROWD_SWIFT = 3 * KILOMETER;
const CUT = [0.28, 0.32];
const RANKS = 512;

const PULL = (GRAVITY * SUN_MASS * Real.pow(MEGAYEAR, 2)) / Real.pow(PARSEC, 3);
export const SUN_DENSITY = SUN_MASS / Real.pow(PARSEC, 3);

export function bell(random: Random): number {
  const size = Math.sqrt(-2 * Real.log(1 - random.next()));
  return size * Real.cos(2 * Math.PI * random.next());
}

function ranked(from: number, to: number, weight: (at: number) => number) {
  const step = (to - from) / RANKS;
  const sums = [0];
  for (let rank = 0; rank < RANKS; rank++) {
    sums.push(sums[rank] + weight(from + (rank + 0.5) * step));
  }
  return (luck: number) => {
    const wanted = luck * sums[RANKS];
    let [low, high] = [0, RANKS];
    while (high - low > 1) {
      const middle = (low + high) >> 1;
      if (sums[middle] <= wanted) {
        low = middle;
      } else {
        high = middle;
      }
    }
    return from + step * (low + (wanted - sums[low]) / (sums[high] - sums[low]));
  };
}

const { surface, stable, turning } = NEARBY;
const meanDensity = (STELLAR_PULL * Real.pow(turning, 2)) / (Math.PI * PULL * Real.pow(stable, 2));
const cloudy = 1 / (1 + CLOUD_SHARE[0] / Real.pow(surface / CLOUD_SHARE[1], 2));
const pressed = CLOUD_PRESSURE[0] - CLOUD_PRESSURE[1] * cloudy;
const swiftness = (SWIFTNESS * Real.pow(pressed, SWIFT_POWER) * stable * surface) / turning;
const spread = Real.log(1 + 3 * Real.pow(COMPRESSED, 2) * Real.pow(swiftness, 2));

function starShare(denser: number): number {
  const fall = Math.sqrt((3 * Math.PI) / (32 * PULL * meanDensity * denser));
  const blasted = (FEEDBACK * Real.pow(MEGAYEAR, 3)) / Real.pow(PARSEC, 2);
  const weighed =
    (2 *
      Real.pow(Math.PI, 2) *
      Real.pow(PULL, 2) *
      fall *
      Real.pow(stable, 2) *
      Real.pow(surface, 2)) /
    (blasted * STARS_FALL * Real.pow(FIRST_BLAST, 2) * Real.pow(turning, 2) * denser);
  const cleared = (FIRST_BLAST / 2) * (1 + Math.sqrt(1 + weighed));
  const formed = STARS_FALL / fall;
  return 1 / (1 / (formed * cleared) + 1 / (formed * FORMING_MOST) + 1 / STARS_MOST);
}

const clusterAt = ranked(Real.log(CLUSTERS[0] / 40), Real.log(CLUSTERS[1] * 40), (log) => {
  const mass = Real.exp(log);
  return Real.exp(-CLUSTERS[0] / mass - mass / CLUSTERS[1]);
});

const denserAt = ranked(
  spread / 2 - 8 * Math.sqrt(spread),
  spread / 2 + 8 * Math.sqrt(spread),
  (log) => Real.exp(-Real.pow(log - spread / 2, 2) / (2 * spread)) * starShare(Real.exp(log)),
);

function errorOf(value: number): number {
  const part = 1 / (1 + 0.3275911 * value);
  const series = [0.254829592, -0.284496736, 1.421413741, -1.453152027, 1.061405429];
  const sum = series.reduce(
    (total, factor, power) => total + factor * Real.pow(part, power + 1),
    0,
  );
  return 1 - sum * Real.exp(-Real.pow(value, 2));
}

function crowdOf(random: Random): Crowd {
  const mass = Real.exp(clusterAt(random.next()));
  const denser = Real.exp(denserAt(random.next()));
  const density = meanDensity * denser * starShare(denser);
  const full = CROWDED_LIGHT * Math.sqrt(density);
  const field = FIELD_LIGHT / full;
  const [sharp, power] = BRIGHTEST;
  const brightest = (1 - Real.exp(-Real.pow(sharp * mass, power))) * Real.log(1 + mass);
  const [loose, sure] = BRIGHTEST_SPREAD;
  const uneven = loose / Real.pow(sure + Real.log10(mass), 2);
  const above = Real.log((brightest + field) / field) / (Math.SQRT2 * LIGHT_SPREAD);
  const scatter = LIGHT_SPREAD + uneven * errorOf(above);
  const place = bell(random);
  return {
    mass: mass * CLUSTER_MASS,
    density: density * SUN_DENSITY,
    light: full * (brightest * Real.exp(scatter * place) + field * Real.exp(LIGHT_SPREAD * place)),
    passing: random.next(),
    passer: random.next(),
  };
}

function ironOf(random: Random): number {
  const [core, rest] = IRON_HUMPS;
  const hump = random.next() < core.share ? core : rest;
  const [least, most] = IRON_ENDS;
  return least + (most - least) / (1 + Real.exp(-hump.middle - hump.width * bell(random)));
}

export function alphaOf(iron: number): number {
  return ALPHA_MOST * Math.max(0, Math.min(1, -iron));
}

function carbonOf(iron: number, random: Random): number {
  const [plain, slope, scatter] = CARBON;
  const line = plain + slope * iron;
  const held = CARBON_SOFT * Real.log(1 + Real.exp(line / CARBON_SOFT));
  return held * Real.exp((scatter / plain) * bell(random));
}

export function cloudOf(seed: number): Cloud {
  const random = createRandom(seed ^ CLOUD_SALT);
  const iron = ironOf(random);
  const carbon = carbonOf(iron, random);
  const thorium = THORIUM[0] * iron + THORIUM[1] + THORIUM[2] * bell(random);
  const turn = TURN[0] * Real.pow(10, TURN[1] * bell(random));
  const crowd = crowdOf(random);
  return {
    iron,
    alpha: alphaOf(iron),
    carbon,
    thorium,
    uranium: undefined,
    potassium: undefined,
    aluminium: undefined,
    turn,
    crowd,
  };
}

function raisedOf({ iron, alpha, carbon }: Mixture): Record<Kin, number> {
  return { iron, alpha: iron + alpha, carbon: iron + alpha + Real.log10(carbon / SUN_CARBON) };
}

export function elementsOf(mixture: Mixture): Elements {
  const raised = raisedOf(mixture);
  const amount = (name: keyof Elements) => {
    const [[kin, sun]] = SUN_ELEMENTS[name];
    return Real.pow(10, sun - 12 + raised[kin]);
  };
  return {
    carbon: amount("carbon"),
    oxygen: amount("oxygen"),
    magnesium: amount("magnesium"),
    silicon: amount("silicon"),
    sulfur: amount("sulfur"),
    iron: amount("iron"),
    nitrogen: amount("nitrogen"),
  };
}

function heavyOf(mixture: Mixture): number {
  const raised = raisedOf(mixture);
  return Object.values(SUN_ELEMENTS)
    .flat()
    .reduce((sum, [kin, sun, weight]) => sum + weight * Real.pow(10, sun - 12 + raised[kin]), 0);
}

const SUN_HEAVY = heavyOf(SUN_MIXTURE);

export function thoriumOf({
  thorium,
  iron,
  alpha,
}: Pick<Cloud, "thorium" | "iron" | "alpha">): number {
  return Real.pow(10, thorium - iron - alpha);
}

export function metalsOf(mixture: Mixture): number {
  return Real.log10(heavyOf(mixture) / SUN_HEAVY);
}

function sumOf(from: number, to: number, power: number): number {
  return (Real.pow(to, 1 - power) - Real.pow(from, 1 - power)) / (1 - power);
}

function starsOf(lean: number): [number, number] {
  const [least, knee, most] = MASSES;
  const [gentle, steep] = MASS_POWERS;
  return [sumOf(least, knee, gentle - lean), knee * sumOf(knee, most, steep - lean)];
}

const STARS = starsOf(0);
const STARS_WEIGHED = starsOf(1);
const MEAN_STAR = (STARS_WEIGHED[0] + STARS_WEIGHED[1]) / (STARS[0] + STARS[1]);

function starAt(luck: number, lean: number): number {
  const [light, heavy] = lean === 0 ? STARS : STARS_WEIGHED;
  const [least, knee] = MASSES;
  const reached = luck * (light + heavy);
  const solved = (from: number, power: number, amount: number) =>
    Real.pow(Real.pow(from, 1 - power) + (1 - power) * amount, 1 / (1 - power));
  return reached < light
    ? solved(least, MASS_POWERS[0] - lean, reached)
    : solved(knee, MASS_POWERS[1] - lean, (reached - light) / knee);
}

export function passOf(crowd: Crowd, mass: number, span: number): Pass {
  const suns = mass / SUN_MASS;
  const swift = (CROWD_SWIFT * MEGAYEAR) / PARSEC;
  const pace =
    (2 * Math.sqrt(Math.PI) * PULL * (crowd.density / SUN_DENSITY)) / (MEAN_STAR * swift);
  const met = -Real.log(1 - crowd.passing) / (pace * (span / MEGAYEAR));
  const [drawn, straight] = [suns + MEAN_STAR, (2 * Real.pow(swift, 2)) / PULL];
  const distance = (2 * met) / (drawn + Math.sqrt(Real.pow(drawn, 2) + 4 * straight * met));
  const plain = suns + 2 * straight * distance;
  const part = plain / (plain + MEAN_STAR);
  const passer =
    crowd.passer < part
      ? starAt(crowd.passer / part, 0)
      : starAt((crowd.passer - part) / (1 - part), 1);
  return { distance: distance * PARSEC, mass: passer * SUN_MASS };
}

export function cutBy(pass: Pass, mass: number): number {
  return CUT[0] * Real.pow(pass.mass / mass, -CUT[1]) * pass.distance;
}

export function lightSpan(spreading: number, mass: number, light: number): number {
  const [scale, slow, heavy, sharp, gentle] = LIGHT_SPAN;
  const bright = light / LIGHT_TURN;
  const suns = mass / SUN_MASS;
  const steady = scale * Real.pow(spreading / MEGAYEAR, slow) * Real.pow(suns, heavy);
  return (
    MEGAYEAR * steady * (Real.exp(-Real.pow(bright, sharp)) + 1) * (Real.pow(bright, -gentle) + 1)
  );
}
