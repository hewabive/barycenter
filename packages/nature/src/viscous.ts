import { type Cloud, type Mixture, metalsOf } from "./cloud.ts";
import { bornOf, opacityOf, VISCOSITY, windOf } from "./nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  DAY,
  GRAVITY,
  RADIATION,
  SUN_MASS,
  YEAR,
} from "./physics.ts";

export interface Shining {
  mass: number;
  glow: (time: number) => number;
  radius: (time: number) => number;
}

export type Profile = "similar" | "cut";

export interface ViscousSetup {
  gas: number;
  radius: number;
  wind: number;
  inner: number;
  metals: number;
  profile: Profile;
  inside?: number;
}

export interface ViscousDisk {
  end: number;
  ended: boolean;
  mass: number;
  fallen: number;
  blown: number;
  escaped: number;
  left: number;
  steps: number;
  massAt(time: number): number;
  feedAt(time: number): number;
}

const MEGAYEAR = 1e6 * YEAR;
const HYDROGEN = 1.008 * DALTON;
const REACH = 1000 * ASTRONOMICAL_UNIT;
const WEIGHT = 2.24;
const NEUTRAL = { heat: 1e3, weight: 1.35, share: 0.14 };
const IONIZED = { heat: 1e4, weight: 0.68, share: 0.14 };
export const INNER_WIND = 3.7e-10;
const INNER_POWER = 0.75;
const CLOUD_HEAT = 10;
const FLARE = 9 / 7 - 1;
const CUT = { at: 5.2 * ASTRONOMICAL_UNIT, power: 0.9 };
const GONE = { mass: 1e-6 * SUN_MASS, surface: 1e-2 };
const GRID = { cells: 160, stepMost: 2000 * YEAR, stepShare: 0.02, stepLeast: 10 * YEAR };
const HEAT_EVERY = 8;
const HEAT_ROUNDS = 4;
export const HORIZON = 30 * MEGAYEAR;
export const TURN = 10 ** 0.67617866 * DAY;

const soundOf = (heat: number, weight: number) => (BOLTZMANN * heat) / (weight * HYDROGEN);

export function corotationOf(mass: number, turn = TURN): number {
  return Math.cbrt((GRAVITY * mass * turn * turn) / (4 * Math.PI * Math.PI));
}

export function innerWindOf(mass: number): number {
  return ((INNER_WIND * SUN_MASS) / YEAR) * (mass / SUN_MASS) ** INNER_POWER;
}

export function viscousOf(star: Shining, setup: ViscousSetup): ViscousDisk {
  const { cells, stepMost, stepShare, stepLeast } = GRID;
  const { inner } = setup;
  const edges = Float64Array.from(
    { length: cells + 1 },
    (_, index) => inner * (REACH / inner) ** (index / cells),
  );
  const place = Float64Array.from({ length: cells }, (_, index) =>
    Math.sqrt(edges[index] * edges[index + 1]),
  );
  const area = place.map((_, index) => Math.PI * (edges[index + 1] ** 2 - edges[index] ** 2));
  const turn = place.map((orbit) => Math.sqrt((GRAVITY * star.mass) / orbit ** 3));
  const shapeOf = (orbit: number) =>
    setup.profile === "cut"
      ? (orbit / CUT.at) ** -CUT.power *
        Math.exp(-((orbit / setup.radius) ** (2 - CUT.power))) *
        Math.max(0, 1 - Math.sqrt(inner / orbit))
      : (setup.radius / orbit) * Math.exp(-orbit / setup.radius);
  const surface = place.map(shapeOf);
  const shaped = surface.reduce((sum, value, index) => sum + value * area[index], 0);
  for (let index = 0; index < cells; index++) {
    surface[index] *= setup.gas / shaped;
  }
  const hole = (NEUTRAL.share * GRAVITY * star.mass) / soundOf(NEUTRAL.heat, NEUTRAL.weight);
  const outerRate = setup.wind / (Math.PI * (REACH ** 2 - hole ** 2));
  const ionized = (IONIZED.share * GRAVITY * star.mass) / soundOf(IONIZED.heat, IONIZED.weight);
  const innerRate = (innerWindOf(star.mass) * (setup.inside ?? 1)) / (4 * Math.PI * ionized ** 2);
  const sink = place.map(
    (orbit) =>
      (orbit >= hole ? outerRate : 0) +
      (orbit >= ionized ? innerRate * (orbit / ionized) ** -2.5 : 0),
  );
  const across = Float64Array.from({ length: cells + 1 }, (_, index) => {
    const left = index === 0 ? inner : place[index - 1];
    const right = index === cells ? REACH : place[index];
    return (6 * Math.PI * Math.sqrt(edges[index])) / (right - left);
  });
  const heat = new Float64Array(cells).fill(100);
  const flow = new Float64Array(cells);
  const lower = new Float64Array(cells);
  const middle = new Float64Array(cells);
  const upper = new Float64Array(cells);
  const right = new Float64Array(cells);
  const warm = (time: number) => {
    const glow = star.glow(time);
    const flat = (2 / (3 * Math.PI)) * star.radius(time) * (glow / (4 * Math.PI * RADIATION));
    const lit = glow / (4 * Math.PI * RADIATION);
    for (let index = 0; index < cells; index++) {
      const orbit = place[index];
      const held = surface[index];
      let found = heat[index];
      for (let round = 0; round < HEAT_ROUNDS; round++) {
        const sound = soundOf(found, WEIGHT);
        const thick = Math.sqrt(sound) / turn[index];
        const depth = Math.max(opacityOf(found, setup.metals) * held, 1e-12);
        const freed = (9 / 4) * held * VISCOSITY * sound * turn[index];
        const shone =
          flat / orbit ** 3 + (0.5 * lit * (thick / orbit) * FLARE) / orbit ** 2 + CLOUD_HEAT ** 4;
        const sum = (0.5 * ((3 / 8) * depth + 1 / (2 * 2.4 * depth)) * freed) / RADIATION + shone;
        found = sum ** 0.25;
      }
      heat[index] = found;
    }
  };
  const ages: number[] = [0];
  const masses: number[] = [setup.gas];
  const feeds: number[] = [0];
  let [time, steps, fallen, blown, escaped, held] = [0, 0, 0, 0, 0, setup.gas];
  let ended = false;
  while (time < HORIZON) {
    if (steps % HEAT_EVERY === 0) {
      warm(time);
    }
    for (let index = 0; index < cells; index++) {
      flow[index] =
        ((VISCOSITY * soundOf(heat[index], WEIGHT)) / turn[index]) * Math.sqrt(place[index]);
    }
    const step = Math.min(stepMost, Math.max(stepLeast, stepShare * time));
    for (let index = 0; index < cells; index++) {
      middle[index] = area[index] / step + (across[index] + across[index + 1]) * flow[index];
      lower[index] = index > 0 ? -across[index] * flow[index - 1] : 0;
      upper[index] = index < cells - 1 ? -across[index + 1] * flow[index + 1] : 0;
      right[index] = (area[index] * surface[index]) / step;
    }
    for (let index = 1; index < cells; index++) {
      const factor = lower[index] / middle[index - 1];
      middle[index] -= factor * upper[index - 1];
      right[index] -= factor * right[index - 1];
    }
    surface[cells - 1] = right[cells - 1] / middle[cells - 1];
    for (let index = cells - 2; index >= 0; index--) {
      surface[index] = (right[index] - upper[index] * surface[index + 1]) / middle[index];
    }
    const feed = across[0] * flow[0] * surface[0];
    fallen += feed * step;
    escaped += across[cells] * flow[cells - 1] * surface[cells - 1] * step;
    held = 0;
    let most = 0;
    for (let index = 0; index < cells; index++) {
      const lost = Math.min(surface[index], sink[index] * step);
      blown += lost * area[index];
      surface[index] -= lost;
      held += surface[index] * area[index];
      most = Math.max(most, surface[index]);
    }
    time += step;
    steps += 1;
    ages.push(time);
    masses.push(held);
    feeds.push(feed);
    if (held < GONE.mass || most < GONE.surface) {
      ended = true;
      break;
    }
  }
  const end = time;
  const indexAt = (age: number) => {
    let [low, high] = [0, ages.length - 1];
    while (low < high) {
      const middleIndex = (low + high + 1) >> 1;
      if (ages[middleIndex] <= age) {
        low = middleIndex;
      } else {
        high = middleIndex - 1;
      }
    }
    return low;
  };
  return {
    end,
    ended,
    mass: setup.gas,
    fallen,
    blown,
    escaped,
    left: held,
    steps,
    massAt: (age) => (age >= end ? 0 : masses[indexAt(age)]),
    feedAt: (age) => (age >= end ? 0 : feeds[Math.min(ages.length - 1, indexAt(age) + 1)]),
  };
}

export function viscousDiskOf(
  star: Shining,
  cloud: Pick<Cloud, "reach" | "crowd"> & Mixture,
  luck: number,
): ViscousDisk {
  return viscousOf(star, {
    gas: bornOf(star.mass, luck),
    radius: cloud.reach,
    wind: windOf(star.mass, cloud.crowd.light),
    inner: corotationOf(star.mass),
    metals: metalsOf(cloud),
    profile: "similar",
  });
}
