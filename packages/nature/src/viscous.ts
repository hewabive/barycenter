import type { Cloud, Mixture } from "./cloud.ts";
import { bornDiskOf, GONE_GAS, opacityOf, SHELTERED, VISCOSITY } from "./nebula.ts";
import { ASTRONOMICAL_UNIT, BOLTZMANN, DALTON, GRAVITY, RADIATION, YEAR } from "./physics.ts";
import * as Real from "./real.ts";
import {
  clusterWindAt,
  ionizingReachOf,
  ionizingWindOf,
  ownShareOf,
  ownWindOf,
  xrayShareOf,
  xrayWindOf,
} from "./winds.ts";

export interface Shining {
  mass: number;
  glow: (time: number) => number;
  radius: (time: number) => number;
  xray: (time: number) => number;
  ionizing: (time: number) => number;
  far: (time: number, feed: number) => number;
}

export type Profile = "similar" | "cut";

export interface ViscousSetup {
  gas: number;
  radius: number;
  light: number;
  hidden?: number;
  inner: number;
  metals: number;
  profile: Profile;
  viscosity?: number;
  thinnest?: number;
  gone?: number;
  told?: (time: number, place: Float64Array, surface: Float64Array) => void;
  sink?: (orbit: number) => number;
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
  reachAt(time: number): number;
}

const MEGAYEAR = 1e6 * YEAR;
const HYDROGEN = 1.008 * DALTON;
const REACH = 1000 * ASTRONOMICAL_UNIT;
const WEIGHT = 2.24;
const HELD_SHARE = 1 - Real.exp(-1);
const REACH_SHARE = 0.9;
const CLOUD_HEAT = 10;
const FLARE = 9 / 7 - 1;
const CUT = { at: 5.2 * ASTRONOMICAL_UNIT, power: 0.9 };
const GONE_SURFACE = 1e-2;
const GRID = { cells: 160, stepMost: 2000 * YEAR, stepShare: 0.02, stepLeast: 10 * YEAR };
const STRIPPED_MOST = 0.5;
const HEAT_EVERY = 8;
const HEAT_ROUNDS = 4;
export const HORIZON = 30 * MEGAYEAR;

const soundOf = (heat: number, weight: number) => (BOLTZMANN * heat) / (weight * HYDROGEN);

export function viscousOf(star: Shining, setup: ViscousSetup): ViscousDisk {
  const { cells, stepMost, stepShare, stepLeast } = GRID;
  const { inner } = setup;
  const viscosity = setup.viscosity ?? VISCOSITY;
  const thinnest = setup.thinnest ?? GONE_SURFACE;
  const gone = setup.gone ?? GONE_GAS;
  const hidden = setup.hidden ?? 0;
  const edges = Float64Array.from(
    { length: cells + 1 },
    (_, index) => inner * Real.pow(REACH / inner, index / cells),
  );
  const place = Float64Array.from({ length: cells }, (_, index) =>
    Math.sqrt(edges[index] * edges[index + 1]),
  );
  const area = place.map(
    (_, index) => Math.PI * (Real.pow(edges[index + 1], 2) - Real.pow(edges[index], 2)),
  );
  const turn = place.map((orbit) => Math.sqrt((GRAVITY * star.mass) / Real.pow(orbit, 3)));
  const shapeOf = (orbit: number) =>
    setup.profile === "cut"
      ? Real.pow(orbit / CUT.at, -CUT.power) *
        Real.exp(-Real.pow(orbit / setup.radius, 2 - CUT.power)) *
        Math.max(0, 1 - Math.sqrt(inner / orbit))
      : (setup.radius / orbit) * Real.exp(-orbit / setup.radius);
  const surface = place.map(shapeOf);
  const shaped = surface.reduce((sum, value, index) => sum + value * area[index], 0);
  for (let index = 0; index < cells; index++) {
    surface[index] *= setup.gas / shaped;
  }
  const windAt = Array.from(place, (orbit) => clusterWindAt(star.mass, setup.light, orbit));
  const rates = new Float64Array(cells);
  const shares = edges.map((edge) => xrayShareOf(star.mass, edge));
  const ionized = ionizingReachOf(star.mass);
  const ionizedShares = edges.map((edge) => (edge > ionized ? 1 - Math.sqrt(ionized / edge) : 0));
  const ownShares = edges.map((edge) => ownShareOf(star.mass, edge));
  const given = setup.sink === undefined ? null : place.map(setup.sink);
  const sink = new Float64Array(cells);
  const winds = { xray: 0, ionizing: 0, own: 0 };
  const reachOf = (share: number, held: number) => {
    let [kept, index] = [0, 0];
    while (index < cells - 1) {
      kept += surface[index] * area[index];
      if (kept >= share * held) {
        break;
      }
      index++;
    }
    return edges[index + 1];
  };
  const sinkAt = () => {
    if (given !== null) {
      sink.set(given);
      return;
    }
    let held = 0;
    for (let index = 0; index < cells; index++) {
      held += surface[index] * area[index];
    }
    const cut = reachOf(HELD_SHARE, held);
    const cutShare = xrayShareOf(star.mass, cut);
    for (let index = 0; index < cells; index++) {
      const lower = edges[index] < cut ? shares[index] : cutShare;
      const upper = edges[index + 1] < cut ? shares[index + 1] : cutShare;
      const hard =
        winds.xray * Math.max(0, upper - lower) +
        winds.ionizing * (ionizedShares[index + 1] - ionizedShares[index]);
      const own = winds.own * (ownShares[index + 1] - ownShares[index]);
      sink[index] = Math.max(hard, own) / area[index];
    }
  };
  const strippedIn = (span: number) => {
    let [left, gone, base] = [span, 0, 0];
    while (left > 0) {
      for (let index = base; index < cells; index++) {
        rates[index] = windAt[index](surface[index]);
      }
      base = rates.reduce((most, rate, index) => (rate > rates[most] ? index : most), 0);
      let [beyond, taken] = [0, 0];
      for (let index = base; index < cells; index++) {
        beyond += surface[index] * area[index];
        taken += rates[index] * surface[index] * area[index];
      }
      if (!(taken > 0)) {
        break;
      }
      const rate = taken / beyond;
      const lost = Math.min(rate * left, STRIPPED_MOST * beyond);
      for (let index = base; index < cells; index++) {
        surface[index] *= 1 - lost / beyond;
      }
      gone += lost;
      left -= lost / rate;
    }
    return gone;
  };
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
        const freed = (9 / 4) * held * viscosity * sound * turn[index];
        const shone =
          flat / Real.pow(orbit, 3) +
          (0.5 * lit * (thick / orbit) * FLARE) / Real.pow(orbit, 2) +
          Real.pow(CLOUD_HEAT, 4);
        const sum = (0.5 * ((3 / 8) * depth + 1 / (2 * 2.4 * depth)) * freed) / RADIATION + shone;
        found = Real.pow(sum, 0.25);
      }
      heat[index] = found;
    }
  };
  const ages: number[] = [0];
  const masses: number[] = [setup.gas];
  const feeds: number[] = [0];
  const reaches: number[] = [reachOf(REACH_SHARE, setup.gas)];
  let [time, steps, fallen, blown, escaped, held] = [0, 0, 0, 0, 0, setup.gas];
  let ended = false;
  while (time < HORIZON) {
    if (steps % HEAT_EVERY === 0) {
      warm(time);
      winds.xray = xrayWindOf(star.mass, star.xray(time));
      winds.ionizing = ionizingWindOf(star.mass, star.ionizing(time));
      winds.own = ownWindOf(star.mass, star.far(time, feeds[steps]));
    }
    sinkAt();
    for (let index = 0; index < cells; index++) {
      flow[index] =
        ((viscosity * soundOf(heat[index], WEIGHT)) / turn[index]) * Math.sqrt(place[index]);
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
    blown += time < hidden ? 0 : strippedIn(step);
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
    reaches.push(reachOf(REACH_SHARE, held));
    setup.told?.(time, place, surface);
    if (held < gone || most < thinnest) {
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
    reachAt: (age) => (age >= end ? 0 : reaches[indexAt(age)]),
  };
}

export function viscousDiskOf(
  star: Shining,
  cloud: Pick<Cloud, "reach" | "crowd"> & Mixture,
  luck: number,
  spin: number,
  followed: Pick<ViscousSetup, "gone" | "thinnest" | "told"> = {},
): ViscousDisk {
  const born = bornDiskOf(star, cloud, luck, spin);
  return viscousOf(star, {
    gas: born.mass,
    radius: born.radius,
    light: cloud.crowd.light,
    hidden: SHELTERED,
    inner: born.inner,
    metals: born.metals,
    profile: "similar",
    ...followed,
  });
}
