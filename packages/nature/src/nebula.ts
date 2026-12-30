import { startOf } from "./braking.ts";
import { type Cloud, type Mixture, metalsOf, TURNING } from "./cloud.ts";
import { crossingShare } from "./disks.ts";
import { dustOf } from "./dust.ts";
import { lifeIn } from "./metals.ts";
import { midHeatOf, type Shone, warmthOf } from "./midplane.ts";
import { cumulativeOf, deviateOf } from "./normal.ts";
import {
  type Bed,
  FRESH,
  freshOf,
  keptOf,
  type Lying,
  lay,
  type Opaque,
  opaqueOf,
  sharesOf,
} from "./opacity.ts";
import { lobeOf } from "./pairs.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  fastestOf,
  GAS_WEIGHT,
  GRAVITY,
  SUN_MASS,
  SUN_RADIUS,
  YEAR,
} from "./physics.ts";
import * as Real from "./real.ts";
import { solidsOf } from "./solids.ts";
import { bracketedRoot } from "./solve.ts";
import { DRIVE } from "./torque.ts";
import {
  type Around,
  type Fineness,
  type Given,
  HORIZON,
  type Infall,
  type Level,
  type Local,
  levelOf,
  MEMORY,
  PLAIN,
  SHELTERED,
  type Tally,
} from "./viscous.ts";

export { cumulativeOf, deviateOf };

export interface Hearth {
  mass: number;
  glow: (time: number) => number;
  grazing: (time: number) => number;
  xray: (time: number) => number;
  ionizing: (time: number) => number;
  far: (time: number, feed: number) => number;
}

export interface Mate {
  mass: number;
  orbit: number;
  stretch: number;
}

export interface GasDisk {
  readonly mass: number;
  readonly inner: number;
  readonly rim: number;
  readonly outer: number;
  readonly end: number;
  readonly level: Level;
  opaqueAt: (orbit: number, time: number) => Opaque;
  opacityAt: (orbit: number, time: number, heat: number, surface: number) => number;
  afresh(): GasDisk;
  shoneAt(time: number): Shone;
  massAt(time: number): number;
  feedAt(time: number): number;
  fallenAt(time: number): number;
  readAt(orbit: number, time: number, place: Local): void;
  stirAt(orbit: number, time: number): number;
  aroundAt(orbit: number, time: number, stretch: number): Around;
  surfaceAt(orbit: number, time: number): number;
  surfaceFallAt(orbit: number, time: number): number;
  flowAt(orbit: number, time: number): number;
  heatAt(orbit: number, time: number): number;
  heatFallAt(orbit: number, time: number): number;
  heightAt(orbit: number, time: number): number;
}

const TURN = (2 * Math.PI) / startOf(0.5);
const LIT = 1e6 * YEAR;
const STREWN = { first: 100 * YEAR, share: 0.015, coarse: 0.5 };
export const FALLING = {
  whole: 1.36,
  lighter: 0.16,
  stars: [0.12 * SUN_MASS, 0.58 * SUN_MASS, 2.8 * SUN_MASS],
  halves: [0.07e6 * YEAR, 0.06e6 * YEAR, 0.05e6 * YEAR],
  within: 2500 * ASTRONOMICAL_UNIT,
  shining: 0.8,
  size: 3.2 * SUN_RADIUS,
  sized: 0.9 * SUN_MASS,
  swelling: 0.34,
  youngest: 1e4 * YEAR,
};
export const RISING = {
  turn: Real.pow(10, -3.6) * TURNING,
  from: 1000 * ASTRONOMICAL_UNIT,
  steep: 1.8,
};
export const sentOf = (mass: number) =>
  FALLING.whole * mass * Real.pow(mass / SUN_MASS, -FALLING.lighter);
const ENVELOPE_CUTS = 64;
const SHARED = { held: 0.3, near: 1e-3, rounds: 300, least: 1e-12 };
const DROPPING = (Math.PI * Real.pow(FALLING.within, 1.5)) / (2 * Math.sqrt(2 * GRAVITY));
const ROOM = 2;
const TRUNCATION = {
  shares: [0.1, 0.2, 0.3, 0.4, 0.5],
  reynolds: [4, 5, 6],
  calm: 0.88,
  calmPower: 0.01,
  heavier: {
    scale: [
      [-0.66, -0.72, -0.76, -0.77, -0.78],
      [-0.75, -0.78, -0.8, -0.81, -0.81],
      [-0.78, -0.8, -0.81, -0.82, -0.82],
    ],
    power: [
      [0.84, 0.88, 0.92, 0.95, 0.94],
      [0.68, 0.72, 0.75, 0.78, 0.78],
      [0.56, 0.6, 0.63, 0.66, 0.66],
    ],
  },
  lighter: {
    scale: [
      [-0.81, -0.81, -0.79, -0.8, -0.79],
      [-0.81, -0.82, -0.82, -0.82, -0.81],
      [-0.83, -0.83, -0.83, -0.83, -0.82],
    ],
    power: [
      [0.98, 0.99, 0.97, 0.98, 0.95],
      [0.8, 0.82, 0.81, 0.8, 0.78],
      [0.69, 0.7, 0.69, 0.68, 0.66],
    ],
  },
};

export function corotationOf(mass: number, turn = TURN): number {
  return Real.cbrt((GRAVITY * mass * turn * turn) / (4 * Math.PI * Math.PI));
}

export function heightOf(heat: number, orbit: number, mass: number): number {
  return Math.sqrt((BOLTZMANN * heat * orbit) / (GAS_WEIGHT * DALTON * GRAVITY * mass));
}

interface Place {
  low: number;
  share: number;
}

function placeOf(nodes: number[], at: number): Place {
  const held = Math.min(Math.max(at, nodes[0]), nodes[nodes.length - 1]);
  const low = Math.min(
    nodes.length - 2,
    nodes.findLastIndex((node) => node <= held),
  );
  return { low, share: (held - nodes[low]) / (nodes[low + 1] - nodes[low]) };
}

function tabledOf(rows: number[][], reynolds: Place, share: Place): number {
  const along = (row: number[]) =>
    row[share.low] + share.share * (row[share.low + 1] - row[share.low]);
  const [low, high] = [along(rows[reynolds.low]), along(rows[reynolds.low + 1])];
  return low + reynolds.share * (high - low);
}

export function tidalOf(mass: number, mate: Mate, heatAt: (orbit: number) => number): number {
  const share = Math.min(mass, mate.mass) / (mass + mate.mass);
  const lobe = mate.orbit * lobeOf(mass / mate.mass);
  const calm = TRUNCATION.calm * Real.pow(share, TRUNCATION.calmPower);
  const still = lobe * calm;
  const height = heightOf(heatAt(still), still, mass);
  const reynolds = placeOf(TRUNCATION.reynolds, -Real.log10(DRIVE.stirring * height * height));
  const shares = placeOf(TRUNCATION.shares, share);
  const side = mass >= mate.mass ? TRUNCATION.heavier : TRUNCATION.lighter;
  const scale = tabledOf(side.scale, reynolds, shares);
  const power = tabledOf(side.power, reynolds, shares);
  return lobe * (scale * Real.pow(mate.stretch, power) + calm);
}

const shoneOf = (star: Pick<Hearth, "glow" | "grazing">, time: number): Shone => ({
  glow: star.glow(time),
  grazing: star.grazing(time),
});

export function halfLifeOf(mass: number): number {
  const { stars, halves } = FALLING;
  const next = Math.max(1, Math.min(stars.length - 1, stars.filter((star) => star < mass).length));
  const share = Real.log(mass / stars[next - 1]) / Real.log(stars[next] / stars[next - 1]);
  return halves[next - 1] * Real.pow(halves[next] / halves[next - 1], share);
}

export interface Envelope {
  first: number;
  leftAt: (time: number) => number;
}

export function envelopeOf(mass: number, half: number): Envelope {
  const pace = half / (Math.LN2 * DROPPING);
  const left = new Float64Array(ENVELOPE_CUTS + 1);
  const cut = 1 / ENVELOPE_CUTS;
  const steepAt = (first: number, share: number, still: number) =>
    pace * first * Math.sqrt(Math.max(0, first * share + mass - still));
  const missAt = (first: number) => {
    for (let at = 0; at < ENVELOPE_CUTS; at++) {
      const [share, still] = [at * cut, left[at]];
      const one = steepAt(first, share, still);
      const two = steepAt(first, share + cut / 2, still + (one * cut) / 2);
      const three = steepAt(first, share + cut / 2, still + (two * cut) / 2);
      const four = steepAt(first, share + cut, still + three * cut);
      left[at + 1] = still + (cut * (one + 2 * two + 2 * three + four)) / 6;
    }
    return mass - left[ENVELOPE_CUTS];
  };
  const most = 1.01 * Real.pow((1.5 * mass) / pace, 2 / 3);
  const { value: first } = bracketedRoot(missAt, 0, most, 1e-12 * mass, "envelope");
  missAt(first);
  const leftAt = (time: number) => {
    const spot = ENVELOPE_CUTS * Real.pow(2, -time / half);
    const at = Math.min(ENVELOPE_CUTS - 1, Math.floor(spot));
    const part = spot - at;
    const [near, far] = [left[at], left[at + 1]];
    const [low, high] = [near, far].map(
      (still, side) => cut * steepAt(first, (at + side) * cut, still),
    );
    const bend = far - near;
    return (
      near + part * (low + part * (3 * bend - 2 * low - high + part * (low + high - 2 * bend)))
    );
  };
  return { first, leftAt };
}

export function landingOf(mass: number, turn: number): (share: number) => number {
  const { first } = envelopeOf(mass, halfLifeOf(mass));
  return (share) => {
    const held = share * mass;
    const from = (FALLING.within * held) / first;
    const spun = Math.min(turn, RISING.turn * Real.pow(from / RISING.from, RISING.steep));
    return (spun * spun) / (GRAVITY * held);
  };
}

export interface Sent extends Given {
  tallies: Tally[];
  untouched: boolean;
}

const gatheredOf = (tallies: Tally[], passedBy: Tally, untouched: boolean): Sent => {
  const landedBy: Tally = (time) => tallies.reduce((sum, tally) => sum + tally(time), 0);
  const last = Number.POSITIVE_INFINITY;
  return { tallies, untouched, passedBy, landedBy, whole: landedBy(last) + passedBy(last) };
};

export function sentTo(masses: number[], lots?: number[]): Sent {
  const tallies = masses.map((mass, at): Tally => {
    const lot = lots?.[at] ?? 1;
    if (lot < SHARED.least) {
      return () => 0;
    }
    const sent = sentOf(mass) * lot;
    const { leftAt } = envelopeOf(sent, halfLifeOf(sent));
    const all = leftAt(0);
    return (time) => (sent * (all - leftAt(time))) / all;
  });
  return gatheredOf(tallies, () => 0, lots === undefined);
}

export function lotsOf(masses: number[], taken: number[][]): number[] {
  const over = masses.map((_, cloud) => taken.reduce((sum, parts) => sum + parts[cloud], 0));
  let lots = masses.map(() => 1);
  for (let round = 0; round < SHARED.rounds; round++) {
    const got = taken.map((parts) =>
      parts.reduce((sum, part, cloud) => sum + part * lots[cloud], 0),
    );
    const short = masses.map((mass, star) => (got[star] > 0 ? mass / got[star] : 1));
    if (short.every((times) => Math.abs(times - 1) < SHARED.near)) {
      break;
    }
    lots = lots.map((lot, cloud) =>
      over[cloud] > 0
        ? (lot * taken.reduce((sum, parts, star) => sum + parts[cloud] * short[star], 0)) /
          over[cloud]
        : lot,
    );
  }
  return lots;
}

export function sentFor(masses: number[], takenBy: (sent: Sent) => number[]): Sent {
  if (masses.length < 2) {
    return sentTo(masses);
  }
  const whole = takenBy(sentTo(masses));
  const without = masses.slice(1).map((_, at) => {
    const less = masses.map((_, cloud) => (cloud === at + 1 ? 1 - SHARED.held : 1));
    return takenBy(sentTo(masses, less));
  });
  const taken = whole.map((all, star) => {
    const others = without.map((left) => Math.max(0, all - left[star]) / SHARED.held);
    return [Math.max(0, all - others.reduce((sum, part) => sum + part, 0)), ...others];
  });
  return sentTo(masses, lotsOf(masses, taken));
}

export function passedOn(level: Level, sent: Sent, sides: number[][]): Sent[] {
  const [one, other] = sides.map((masses) => masses.reduce((sum, mass) => sum + mass, 0));
  const shares = [crossingShare(one, other), crossingShare(other, one)];
  return sides.map((masses, side) => {
    const from = side === 0 ? 0 : sides[0].length;
    const tallies = sent.tallies.slice(from, from + masses.length);
    return level.caught > 0
      ? gatheredOf(tallies.map(level.sieved), (time) => shares[side] * level.crossedAt(time), false)
      : gatheredOf(tallies, () => 0, sent.untouched);
  });
}

export function infallOf(
  star: Pick<Hearth, "mass" | "glow">,
  cloud: Pick<Cloud, "turn"> & Mixture,
  sent?: Sent,
): Infall {
  const whole = sentOf(star.mass);
  const { leftAt } = envelopeOf(whole, halfLifeOf(whole));
  const all = leftAt(0);
  const metals = metalsOf(cloud);
  const isOwn = sent === undefined || (sent.untouched && sent.tallies.length === 1);
  const [half, full] = [0.5, 1].map((share) => lifeIn(share * star.mass, metals, LIT).glow);
  const steep = Real.log(half / full) / Real.log(0.5);
  return {
    whole,
    fallenBy: (time) => (all - leftAt(time)) / all,
    landing: landingOf(whole, cloud.turn),
    ...(isOwn ? {} : { given: sent }),
    glow: (mass, feed, time) =>
      star.glow(Math.max(time, FALLING.youngest)) * Real.pow(mass / star.mass, steep) +
      (FALLING.shining * GRAVITY * mass * feed) /
        (FALLING.size * Real.pow(mass / FALLING.sized, FALLING.swelling)),
  };
}

interface Seat {
  inner: number;
  rim: number;
  hidden: number;
}

function bedsIn(beds: Bed[]): (time: number) => Bed | undefined {
  let at = 0;
  return (time) => {
    while (at > 0 && beds[at].time > time) {
      at--;
    }
    while (at < beds.length - 1 && beds[at + 1].time <= time) {
      at++;
    }
    return beds[at] !== undefined && beds[at].time <= time ? beds[at] : undefined;
  };
}

function strew(level: Level, star: number, shares: number[], steps: number, beds: Bed[]) {
  let time = STREWN.first;
  level.advance(time);
  const finer = { cells: STREWN.coarse, steps: STREWN.coarse * steps };
  const dust = dustOf(level, star, shares, { finer });
  while (time < level.end && time < HORIZON) {
    dust.advance(time);
    beds.push(keptOf(beds.at(-1), dust.bed(), MEMORY));
    time = Math.min(HORIZON, time * (1 + STREWN.share / steps));
    level.advance(time);
  }
}

function diskOf(
  star: Hearth,
  { inner, rim, hidden }: Seat,
  cloud: Pick<Cloud, "crowd" | "turn"> & Mixture,
  finer: Fineness,
  sent?: Sent,
  beds: Bed[] = [],
): GasDisk {
  const infall = infallOf(star, cloud, sent);
  const shares = sharesOf(cloud);
  const bedAt = bedsIn(beds);
  const level = levelOf(star, {
    laid: (cells) => new Float64Array(cells.places.length),
    ...(rim > inner ? { infall } : {}),
    light: cloud.crowd.light,
    hidden,
    inner,
    rim: Math.max(rim, ROOM * inner),
    reach: infall.landing(1),
    metals: metalsOf(cloud),
    shares,
    bedAt,
    dustAt: (heat) => solidsOf(cloud, heat).dust,
    kept: true,
    finer,
  });
  const place: Local = { heat: 0, heatFall: 0, surface: 0, surfaceFall: 0 };
  const read = (key: keyof Local) => (orbit: number, time: number) => {
    level.readAt(orbit, time, place);
    return place[key];
  };
  const heatAt = read("heat");
  const lieAt = (orbit: number, time: number, into: Lying) => {
    const { inner: edge, stride, places } = level.cells;
    into.turn = Math.sqrt((GRAVITY * star.mass) / (orbit * orbit * orbit));
    const bed = bedAt(time);
    if (bed === undefined) {
      into.kinds.set(shares);
      into.large = Real.log(FRESH);
      return into;
    }
    const cell = Math.floor(Real.log(orbit / edge) / stride);
    return lay(bed, Math.max(0, Math.min(places.length - 1, cell)), into);
  };
  const lying = freshOf(shares, 0);
  const opaque = opaqueOf(lying);
  return {
    get mass() {
      return level.mass;
    },
    inner,
    rim,
    outer: level.cells.outer,
    get end() {
      return level.end;
    },
    level,
    opaqueAt: (orbit, time) => opaqueOf(lieAt(orbit, time, freshOf(shares, 0))),
    opacityAt: (orbit, time, heat, surface) => {
      lieAt(orbit, time, lying);
      return opaque(heat, surface).opacity;
    },
    afresh: () => diskOf(star, { inner, rim, hidden }, cloud, finer, sent, beds),
    shoneAt: (time) => shoneOf(star, time),
    massAt: level.massAt,
    feedAt: level.feedAt,
    fallenAt: level.fallenAt,
    readAt: level.readAt,
    stirAt: level.stirAt,
    aroundAt: level.aroundAt,
    surfaceAt: read("surface"),
    surfaceFallAt: read("surfaceFall"),
    flowAt: level.flowAt,
    heatAt,
    heatFallAt: read("heatFall"),
    heightAt: (orbit, time) => heightOf(heatAt(orbit, time), orbit, star.mass),
  };
}

export function gasDiskOf(
  star: Hearth,
  cloud: Pick<Cloud, "turn" | "crowd"> & Mixture,
  luck: number,
  mate: Mate | null = null,
  hole = 0,
  finer = PLAIN,
  sent?: Sent,
  hidden = SHELTERED,
): GasDisk {
  const shares = sharesOf(cloud);
  const shone = shoneOf(star, LIT);
  const plain = opaqueOf(freshOf(shares, 0));
  const lit = (orbit: number) =>
    midHeatOf(warmthOf(star.mass, DRIVE.warming, orbit), shone, 0, plain);
  const rim = mate === null ? Number.POSITIVE_INFINITY : tidalOf(star.mass, mate, lit);
  const radius = shone.grazing / shone.glow;
  const held = Math.min(startOf(luck), fastestOf(star.mass, radius));
  const inner = Math.max(hole, corotationOf(star.mass, (2 * Math.PI) / held));
  const beds: Bed[] = [];
  const disk = diskOf(star, { inner, rim, hidden }, cloud, finer, sent, beds);
  strew(disk.level, star.mass, shares, finer.steps, beds);
  return disk;
}
