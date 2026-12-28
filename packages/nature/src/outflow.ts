import { BOLTZMANN, DALTON, gravityOf, liftable } from "./physics.ts";
import * as Real from "./real.ts";

export interface Mixed {
  oxygen: number;
  nitrogen: number;
  carbon: number;
}

export interface Upper {
  water: number;
  mixed: Mixed;
}

export interface Outflow {
  water: number;
  left: number;
  lifted: number;
  carried: Mixed;
}

export interface Thinned {
  passed: number;
  water: number;
}

export interface Drained {
  thinned: Thinned[];
  water: number;
  left: number;
  lifted: number;
  share: number;
  carried: Mixed;
}

export const UNMIXED: Mixed = { oxygen: 0, nitrogen: 0, carbon: 0 };

export function partOf({ oxygen, nitrogen, carbon }: Mixed, part: number): Mixed {
  return { oxygen: part * oxygen, nitrogen: part * nitrogen, carbon: part * carbon };
}

const CARRIED = ["oxygen", "nitrogen", "carbon"] as const;
const WEIGHTS = [16, 28, 44];
const MOLECULES = [32, 28, 44];
const STEAM = 18;
const WATER_PER_HYDROGEN = 9;
const OXYGEN_PER_HYDROGEN = 8;
const STEAM_HYDROGEN = 2 / 3;
const HANDOVER = 1;
const HANDOVER_POWER = 4;
const STEAM_STEP = 0.1;
const DRAGGED_STEP = 0.5;
const TRACE = 1e-12;
const REST_LEAST = 1e-9;
const STEPS_MOST = 2000;
const ALOFT = 400;
const AIR_NUMBER = 101325 / (BOLTZMANN * ALOFT);

const through = (gain: number, power: number, cold = 0) =>
  100 * gain * Real.pow(ALOFT, power) * Real.exp(-cold / ALOFT);
const measured = (spread: number) => 1e-4 * spread * AIR_NUMBER;

const THROUGH_HYDROGEN = [
  through(4.8e17, 0.75),
  measured(1.111 * Real.pow(ALOFT / 300, 1.801) * Real.exp(36.49 / ALOFT)),
  through(8.4e17, 0.6),
];
const OXYGEN_NITROGEN = measured(1.32e-5 * Real.pow(ALOFT, 1.774));
const OXYGEN_CARBON = through(7.86e16, 0.776);
const NITROGEN_CARBON = measured(3.15e-5 * Real.pow(ALOFT, 1.57) * Real.exp(-113.6 / ALOFT));
const BETWEEN = [
  [1, OXYGEN_NITROGEN, OXYGEN_CARBON],
  [OXYGEN_NITROGEN, 1, NITROGEN_CARBON],
  [OXYGEN_CARBON, NITROGEN_CARBON, 1],
];

function solved(rows: number[][], size: number): void {
  for (let pivot = 0; pivot < size; pivot++) {
    let best = pivot;
    for (let row = pivot + 1; row < size; row++) {
      best = Math.abs(rows[row][pivot]) > Math.abs(rows[best][pivot]) ? row : best;
    }
    [rows[pivot], rows[best]] = [rows[best], rows[pivot]];
    for (let row = 0; row < size; row++) {
      const part = row === pivot ? 0 : rows[row][pivot] / rows[pivot][pivot];
      for (let column = pivot; part !== 0 && column < size + 2; column++) {
        rows[row][column] -= part * rows[pivot][column];
      }
    }
  }
  for (let row = 0; row < size; row++) {
    rows[row][size] /= rows[row][row];
    rows[row][size + 1] /= rows[row][row];
  }
}

export interface Flow {
  flux: number;
  shares: number[];
}

export function flowOf(lifted: number, pull: number, parts: number[]): Flow {
  let moving = [0, 1, 2].filter((gas) => parts[gas] > 0);
  for (;;) {
    const rows = moving.map((gas) => {
      const own = 1 / THROUGH_HYDROGEN[gas];
      let held = own;
      let lent = own;
      const row = moving.map((other) => {
        const part = parts[other] / THROUGH_HYDROGEN[other];
        lent += part;
        if (other === gas) {
          held += part;
          return 0;
        }
        const across = parts[other] / BETWEEN[gas][other];
        held += across;
        return part - across;
      });
      row[moving.indexOf(gas)] = held;
      const weight = (pull * (WEIGHTS[gas] - 1) * DALTON) / (BOLTZMANN * ALOFT);
      return [...row, lent, weight];
    });
    solved(rows, moving.length);
    let carried = 1;
    let sunk = 0;
    moving.forEach((gas, at) => {
      carried += WEIGHTS[gas] * parts[gas] * rows[at][moving.length];
      sunk += WEIGHTS[gas] * parts[gas] * rows[at][moving.length + 1];
    });
    const flux = (lifted / DALTON + sunk) / carried;
    const shares = [0, 0, 0];
    let least = 0;
    let stuck = -1;
    moving.forEach((gas, at) => {
      shares[gas] = rows[at][moving.length] - rows[at][moving.length + 1] / flux;
      if (shares[gas] <= least) {
        least = shares[gas];
        stuck = gas;
      }
    });
    if (stuck < 0) {
      return { flux, shares };
    }
    moving = moving.filter((gas) => gas !== stuck);
  }
}

export function upperOf(water: number, oxygen: number, nitrogen: number, carbon: number): Upper {
  return {
    water: STEAM * water,
    mixed: {
      oxygen: MOLECULES[0] * oxygen,
      nitrogen: MOLECULES[1] * nitrogen,
      carbon: MOLECULES[2] * carbon,
    },
  };
}

function partsOf({ water, mixed }: Upper): number[] {
  const moles = water / STEAM;
  const [oxygen, nitrogen, carbon] = CARRIED.map((gas, at) => mixed[gas] / MOLECULES[at]);
  return [0.5 + oxygen / moles, nitrogen / (2 * moles), carbon / (2 * moles)];
}

export function diffusedWater(pull: number, upper: Upper): number {
  return upper.water > 0 ? diffusing(pull, partsOf(upper)) * DALTON * WATER_PER_HYDROGEN : 0;
}

function diffusing(pull: number, parts: number[]): number {
  let weight = 0;
  let held = 0;
  let sum = 0;
  for (let gas = 0; gas < parts.length; gas++) {
    weight += parts[gas] * (WEIGHTS[gas] - 1) * DALTON;
    held += parts[gas] / THROUGH_HYDROGEN[gas];
    sum += parts[gas];
  }
  return (pull * weight) / (BOLTZMANN * ALOFT * held * (1 + sum));
}

export function flowingOf(moles: number, oxygen: number, nitrogen: number, carbon: number): number {
  const hydrogen = (2 * moles) / (3 * moles + 2 * oxygen + nitrogen + carbon);
  const flowing = Real.pow(hydrogen, HANDOVER_POWER);
  return flowing / (flowing + HANDOVER * Real.pow(STEAM_HYDROGEN - hydrogen, HANDOVER_POWER));
}

export function outflowOf(
  mass: number,
  radius: number,
  dose: number,
  span: number,
  water: number,
  mixed: Mixed,
): Outflow {
  const moles = Math.max(0, water) / STEAM;
  if (!(moles > 0)) {
    return { water: 0, left: 0, lifted: 0, carried: UNMIXED };
  }
  const pull = gravityOf(mass, radius);
  const face = 4 * Math.PI * Real.pow(radius, 2) * span;
  const most = liftable(mass, radius, dose);
  const [oxygen, nitrogen, carbon] = CARRIED.map((gas, at) => mixed[gas] / MOLECULES[at]);
  const parts = partsOf({ water, mixed });
  const flowing = flowingOf(moles, oxygen, nitrogen, carbon);
  const { flux, shares } = flowOf(most / face, pull, parts);
  const diffused = Math.min(flux, diffusing(pull, parts)) * DALTON * face;
  const flown = flux * DALTON * face;
  const hydrogen = flowing * flown + (1 - flowing) * diffused;
  const up = (at: number) => flowing * flown * WEIGHTS[at] * parts[at] * shares[at];
  const steamed = hydrogen * OXYGEN_PER_HYDROGEN;
  const lost = hydrogen * WATER_PER_HYDROGEN;
  return {
    water: lost,
    left: lost > 0 ? Math.max(0, steamed - up(0)) / lost : 0,
    lifted: flowing * most + (1 - flowing) * diffused,
    carried: { oxygen: Math.max(0, up(0) - steamed), nitrogen: up(1), carbon: up(2) },
  };
}

export function drainedOf(
  mass: number,
  radius: number,
  dose: number,
  span: number,
  water: number,
  mixed: Mixed,
  followed: boolean,
  molten = false,
): Drained {
  const air = { ...mixed };
  const carried = { ...UNMIXED };
  const trace = TRACE * (water + mixed.oxygen + mixed.nitrogen + mixed.carbon);
  const stepped = followed ? STEAM_STEP : 1;
  let steam = water;
  let rest = 1;
  let left = 0;
  let lifted = 0;
  const thinned = [{ passed: 0, water }];
  for (let step = 0; step < STEPS_MOST && rest > REST_LEAST && steam > trace; step++) {
    const flow = outflowOf(mass, radius, rest * dose, rest * span, steam, air);
    if (!(flow.water > 0)) {
      break;
    }
    let part = Math.min(1, (stepped * steam) / flow.water);
    for (const gas of CARRIED) {
      if (flow.carried[gas] > 0 && air[gas] > trace) {
        part = Math.min(part, (DRAGGED_STEP * air[gas]) / flow.carried[gas]);
      }
    }
    const took = part * flow.water;
    steam -= took;
    left += flow.left * took;
    lifted += part * flow.lifted;
    air.oxygen += followed && !molten ? flow.left * took : 0;
    for (const gas of CARRIED) {
      const taken = Math.min(air[gas], part * flow.carried[gas]);
      carried[gas] += taken;
      air[gas] -= taken;
    }
    rest *= 1 - part;
    thinned.push({ passed: 1 - rest, water: steam });
  }
  const most = liftable(mass, radius, dose);
  const share = most > 0 ? lifted / most : 0;
  return { water: water - steam, left, lifted, share, carried, thinned };
}

export function thinnedAt(thinned: Thinned[], passed: number): number {
  const after = thinned.findIndex((one) => one.passed >= passed);
  if (after <= 0) {
    return thinned.at(after)?.water ?? 0;
  }
  const [from, to] = [thinned[after - 1], thinned[after]];
  return (
    from.water + ((to.water - from.water) * (passed - from.passed)) / (to.passed - from.passed)
  );
}
