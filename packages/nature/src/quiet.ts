import { HYDROGEN_ADIABATS } from "./adiabats.ts";
import { GAS_OPACITIES } from "./opacities.ts";
import * as Real from "./real.ts";

export type Adiabats = typeof HYDROGEN_ADIABATS;

export interface Quiet {
  foot: number;
  footing: number;
  entries: number;
  heat: (pascals: number) => number;
  dense: (entry: number) => number;
}

interface March {
  pascals: Float64Array;
  laws: Float64Array;
  dense: Float64Array;
}

export const RATE = 24;
export const GAS_UNIT = 1e3;
const DEEPEST = 1e9;
const LEAP = 2;
const LAWS = 2;
const ROOTS = { from: Math.sqrt(20), step: 0.25, count: 260 };
const SLANT = Math.sqrt(3);
const TURNS = 2;
const ROWS = [
  {
    until: 200,
    laws: [
      [-5.51, 2.48],
      [-7.37, 2.53],
      [-3.03, -0.2],
      [0.84, 0],
    ],
  },
  {
    until: 300,
    laws: [
      [1.23, -0.45],
      [13.99, -6.75],
      [-13.87, 4.51],
      [0.84, 0],
    ],
  },
  {
    until: 600,
    laws: [
      [8.65, -3.45],
      [-15.18, 5.02],
      [-11.95, 3.74],
      [0.84, 0],
    ],
  },
  {
    until: 1400,
    laws: [
      [-12.96, 4.33],
      [-10.41, 3.31],
      [-6.97, 1.94],
      [0.84, 0],
    ],
  },
  {
    until: 2000,
    laws: [
      [-23.75, 7.76],
      [-19.95, 6.34],
      [-3.65, 0.89],
      [0.84, 0],
    ],
  },
  {
    until: 1e9,
    laws: [
      [12.65, -3.27],
      [13.56, -3.81],
      [-6.02, 1.61],
      [6.21, -1.63],
    ],
  },
];
const MEETS = 0.02;
const HOTTEST = 3000;
const PLANCK = [-2.36, 13.92, -19.38];
const GREYEST = 1.0001;

export interface Lit {
  own: (depth: number) => number;
  sun: (depth: number) => number;
}

function rowsAt(along: number): number[] {
  const at = ROWS.findIndex(({ until }) => along < Real.log10(until) + MEETS);
  const past = (along - Real.log10(ROWS[at].until)) / (2 * MEETS) + 0.5;
  const share = Math.max(0, past);
  return ROWS[at].laws.map(([base, slope], law) => {
    const here = base + slope * along;
    if (share === 0) {
      return here;
    }
    const [nextBase, nextSlope] = ROWS[at + 1].laws[law];
    return here + (nextBase + nextSlope * along - here) * share;
  });
}

export function litOf(whole: number): Lit {
  const along = Real.log10(Math.min(HOTTEST, whole));
  const [high, middle, low, share] = rowsAt(along);
  const planck = Math.max(
    GREYEST,
    Real.pow(10, PLANCK[0] * along * along + PLANCK[1] * along + PLANCK[2]),
  );
  const apart = (planck - 1) / (2 * share * (1 - share));
  const ratio = 1 + apart + Math.sqrt(apart * apart + 2 * apart);
  const strong = share + ratio - share * ratio;
  const weak = strong / ratio;
  const both = strong * weak;
  const limit = Math.sqrt(planck / 3) / both;
  const leak = (gamma: number) => gamma * gamma * Real.log1p(1 / (limit * gamma));
  const [leakStrong, leakWeak] = [leak(strong), leak(weak)];
  const sum = strong + weak;
  const a0 = 1 / strong + 1 / weak;
  const a1 =
    (-1 / (3 * limit * limit)) *
    ((planck / (1 - planck)) * ((sum - 2) / sum) +
      sum * limit -
      (leakStrong + leakWeak) * limit * limit);
  const b0 =
    1 /
    (((both / (strong - weak)) * (leakStrong - leakWeak)) / 3 -
      (both * both) / Math.sqrt(3 * planck) -
      (both * both * both) / ((1 - strong) * (1 - weak) * sum));
  const ownBase = (a0 + a1 * b0) / 3;
  const ownFade = (-both * both * b0) / (3 * planck);
  const visible = [high, middle, low].map((law) => {
    const gamma = SLANT * Real.pow(10, law);
    const square = gamma * gamma;
    const bare = 1 - square * limit * limit;
    const [strongly, weakly] = [3 * strong * strong - square, 3 * weak * weak - square];
    const seen = (one: number) => one * one * Real.log1p(gamma / one);
    const [seenStrong, seenWeak] = [seen(strong), seen(weak)];
    const a2 =
      ((limit * limit) / (planck * square)) *
      ((strongly * weakly * sum -
        3 * gamma * (6 * both * both - square * (strong * strong + weak * weak))) /
        bare);
    const a3 =
      (-limit * limit * strongly * weakly * (seenWeak + seenStrong)) /
      (planck * gamma * square * bare);
    const b1 = (-both * strongly * weakly * limit * limit) / (planck * square * bare);
    const b2 = (3 * sum * gamma * square) / (strongly * weakly);
    const b3 = (seenWeak - seenStrong) / (gamma * (strong - weak));
    const mixed = b0 * b1 * (1 + b2 + b3);
    return {
      gamma,
      base: -(mixed * a1 + a2 + a3) / 3,
      fade: (both * both * mixed) / (3 * planck),
      dim: ((3 - square / (strong * strong)) * (3 - square / (weak * weak))) / (9 * gamma * -bare),
    };
  });
  return {
    own: (depth) => depth + ownBase + ownFade * Real.exp(-depth / limit),
    sun: (depth) =>
      visible.reduce(
        (all, { gamma, base, fade, dim }) =>
          all + (base + fade * Real.exp(-depth / limit) + dim * Real.exp(-gamma * depth)) / 3,
        0,
      ),
  };
}

let marched: March | undefined;

export function warmAt(traced: Adiabats, place: number, pascals: number): number {
  const { pressure, heat, fine } = traced;
  const along = (Real.log10(pascals) - pressure.from) / pressure.step;
  const index = Math.max(0, Math.min(heat[0].length - 2, Math.floor(along)));
  const at = (row: number) =>
    heat[row][index] + (heat[row][index + 1] - heat[row][index]) * (along - index);
  const row = Math.min(heat.length - 2, Math.floor(place));
  return Real.pow(10, fine * (at(row) + (at(row + 1) - at(row)) * (place - row)));
}

export function rowAt(traced: Adiabats, pascals: number, kelvin: number): number {
  const { pressure, heat, fine } = traced;
  const along = (Real.log10(pascals) - pressure.from) / pressure.step;
  const index = Math.max(0, Math.min(heat[0].length - 2, Math.floor(along)));
  const at = (row: number) =>
    heat[row][index] + (heat[row][index + 1] - heat[row][index]) * (along - index);
  const wanted = Real.log10(kelvin) / fine;
  let row = 0;
  while (row < heat.length - 2 && at(row + 1) < wanted) {
    row += 1;
  }
  return row + Math.max(0, Math.min(1, (wanted - at(row)) / (at(row + 1) - at(row))));
}

export function gasDense(pascals: number, kelvin: number): number {
  const { pressure, density, fine } = HYDROGEN_ADIABATS;
  const at = Math.max(pascals, Real.pow(10, pressure.from));
  const place = rowAt(HYDROGEN_ADIABATS, at, kelvin);
  const along = (Real.log10(at) - pressure.from) / pressure.step;
  const index = Math.max(0, Math.min(density[0].length - 2, Math.floor(along)));
  const row = Math.min(density.length - 2, Math.floor(place));
  const of = (line: number) =>
    density[line][index] + (density[line][index + 1] - density[line][index]) * (along - index);
  return Real.pow(10, fine * (of(row) + (of(row + 1) - of(row)) * (place - row))) * (pascals / at);
}

function shareOf(nodes: number[], value: number, last = nodes.length - 1): [number, number] {
  const held = Math.max(nodes[0], value);
  let index = 0;
  while (index < last - 1 && nodes[index + 1] < held) {
    index += 1;
  }
  const [low, high] = [Real.log(nodes[index]), Real.log(nodes[index + 1])];
  return [index, (Real.log(held) - low) / (high - low)];
}

export function opacityOf(pascals: number, kelvin: number): number {
  const { heat, pressure, fine, own } = GAS_OPACITIES;
  const [row, warm] = shareOf(heat, Math.min(kelvin, heat[heat.length - 1]));
  const of = (line: number[]) => {
    const [index, part] = shareOf(pressure, pascals, line.length - 1);
    return line[index] + (line[index + 1] - line[index]) * part;
  };
  const cold = of(own[row]);
  return Real.pow(10, fine * (cold + (of(own[row + 1]) - cold) * warm));
}

function riseOf(from: number, to: number, kelvin: number): number {
  const place = rowAt(HYDROGEN_ADIABATS, from, kelvin);
  const [cool, warm] = [from, to].map((at) => warmAt(HYDROGEN_ADIABATS, place, at));
  return Real.pow(warm / cool, 4);
}

function marchOf(): March {
  const steps = Math.ceil((RATE * Real.log1p(DEEPEST / GAS_UNIT)) / LEAP) + 1;
  const entries = (steps - 1) * LEAP + 1;
  const pascals = Float64Array.from(
    { length: entries },
    (_, entry) => GAS_UNIT * Real.expm1(entry / RATE),
  );
  const laws = new Float64Array(steps * ROOTS.count * LAWS);
  const dense = new Float64Array(entries * ROOTS.count);
  for (let root = 0; root < ROOTS.count; root++) {
    const kelvin = (ROOTS.from + root * ROOTS.step) * (ROOTS.from + root * ROOTS.step);
    for (let step = 0; step < steps; step++) {
      const at = (step * ROOTS.count + root) * LAWS;
      const here = Math.max(1, pascals[step * LEAP]);
      laws[at] = opacityOf(here, kelvin);
      laws[at + 1] =
        step < 2 ? 0 : riseOf(pascals[(step - 1) * LEAP], pascals[step * LEAP], kelvin);
    }
    for (let entry = 1; entry < entries; entry++) {
      dense[entry * ROOTS.count + root] = gasDense(pascals[entry], kelvin);
    }
  }
  return { pascals, laws, dense };
}

const alongOf = (kelvin: number) =>
  Math.max(0, Math.min(ROOTS.count - 1.001, (Math.sqrt(kelvin) - ROOTS.from) / ROOTS.step));

const footOf = (place: number) => GAS_UNIT * Real.expm1((place * LEAP) / RATE);

export function quietOf(inner: number, lit: number, gravity: number): Quiet {
  marched ??= marchOf();
  const { pascals, laws, dense } = marched;
  const steps = (pascals.length - 1) / LEAP + 1;
  const own = 0.75 * inner * inner * inner * inner;
  const sun = 0.75 * lit * lit * lit * lit;
  const heats = new Float64Array(steps);
  const lights = litOf(Math.sqrt(Math.sqrt((own + sun) / 0.75)));
  const shineOf = (depth: number) => own * lights.own(depth) + sun * lights.sun(depth);
  const lawAt = (step: number, warm: number, which: number) => {
    const along = alongOf(warm);
    const root = Math.floor(along);
    const at = (step * ROOTS.count + root) * LAWS + which;
    return laws[at] + (laws[at + LAWS] - laws[at]) * (along - root);
  };
  const top = shineOf(0);
  let kelvin = Math.sqrt(Math.sqrt(top));
  let [fourth, dim, deep, shine] = [top, 0, 0, top];
  let [place, footing, over] = [steps - 1, 0, 1];
  for (let step = 0; step < steps; step++) {
    const pressure = pascals[step * LEAP];
    const column = step === 0 ? 0 : (pressure - pascals[(step - 1) * LEAP]) / gravity;
    const was = { kelvin, fourth, dim, deep, shine };
    const rise = step < 2 ? Number.POSITIVE_INFINITY : lawAt(step, kelvin, 1);
    const opens = over > 0;
    let excess = 0;
    for (let turn = 0; turn < TURNS; turn++) {
      dim = lawAt(step, kelvin, 0);
      if (step > 0) {
        deep = was.deep + 0.5 * (was.dim + dim) * column;
        shine = shineOf(deep);
        const shone = was.fourth + shine - was.shine;
        const stirred = was.fourth * rise;
        excess = shone / stirred - 1;
        if (excess < 0) {
          fourth = opens ? stirred * (1 + excess * (1 - over / (2 * (over - excess)))) : shone;
        } else {
          fourth = opens ? stirred : stirred * (1 + (excess * over) / (2 * (over - excess)));
        }
      }
      kelvin = Math.sqrt(Math.sqrt(fourth));
    }
    heats[step] = kelvin;
    if (excess > 0 && over <= 0) {
      const share = over / (over - excess);
      place = step - 1.5 + share;
      const [from, to] = [pascals[(step - 1) * LEAP], footOf(place)];
      const back = Real.log(to / pressure) / Real.log(pressure / from);
      footing = kelvin * Math.sqrt(Math.sqrt(Real.pow(rise, back)));
    }
    if (excess <= 0) {
      [place, footing] = [steps - 1, kelvin];
    }
    over = Math.max(-1, excess);
  }
  const last = Math.max(0, Math.min(steps - 2, Math.ceil(place) - 1));
  const heatAt = (at: number) => {
    if (at >= place) {
      return footing;
    }
    const low = Math.min(last, Math.floor(at));
    const [to, span] = low === last ? [footing, place - low] : [heats[low + 1], 1];
    return heats[low] + ((to - heats[low]) * (at - low)) / span;
  };
  return {
    foot: footOf(place),
    footing,
    entries: pascals.length,
    heat: (at) => heatAt((Real.log1p(at / GAS_UNIT) * RATE) / LEAP),
    dense: (entry) => {
      const along = alongOf(heatAt(entry / LEAP));
      const root = Math.floor(along);
      const at = entry * ROOTS.count + root;
      return dense[at] + (dense[at + 1] - dense[at]) * (along - root);
    },
  };
}
