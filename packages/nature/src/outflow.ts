import { BOLTZMANN, DALTON, gravityOf, liftable } from "./physics.ts";

export interface Mixed {
  oxygen: number;
  nitrogen: number;
  carbon: number;
}

export interface Outflow {
  water: number;
  left: number;
  lifted: number;
  carried: Mixed | null;
}

export const UNMIXED: Mixed = { oxygen: 0, nitrogen: 0, carbon: 0 };

const CARRIED = ["oxygen", "nitrogen", "carbon"] as const;
const WEIGHTS = [16, 28, 44];
const MOLECULES = [32, 28, 44];
const STEAM = 18;
const WATER_PER_HYDROGEN = 9;
const OXYGEN_PER_HYDROGEN = 8;
const OXYGEN_IN_WATER = 8 / 9;
const ALOFT = 400;
const AIR_NUMBER = 101325 / (BOLTZMANN * ALOFT);

const through = (gain: number, power: number, cold = 0) =>
  100 * gain * ALOFT ** power * Math.exp(-cold / ALOFT);
const measured = (spread: number) => 1e-4 * spread * AIR_NUMBER;

const THROUGH_HYDROGEN = [
  through(4.8e17, 0.75),
  measured(1.111 * (ALOFT / 300) ** 1.801 * Math.exp(36.49 / ALOFT)),
  through(8.4e17, 0.6),
];
const OXYGEN_NITROGEN = measured(1.32e-5 * ALOFT ** 1.774);
const OXYGEN_CARBON = through(7.86e16, 0.776);
const NITROGEN_CARBON = measured(3.15e-5 * ALOFT ** 1.57 * Math.exp(-113.6 / ALOFT));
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

export function outflowOf(
  mass: number,
  radius: number,
  dose: number,
  span: number,
  water: number,
  mixed: Mixed,
): Outflow {
  const pull = gravityOf(mass, radius);
  const face = 4 * Math.PI * radius ** 2 * span;
  const most = liftable(mass, radius, dose);
  const moles = Math.max(0, water) / STEAM;
  const [oxygen, nitrogen, carbon] = CARRIED.map((gas, at) => mixed[gas] / MOLECULES[at]);
  const parts =
    moles > 0 ? [0.5 + oxygen / moles, nitrogen / (2 * moles), carbon / (2 * moles)] : [0.5, 0, 0];
  if (nitrogen + carbon > moles + oxygen) {
    const flux = Math.min(most / (face * DALTON), diffusing(pull, parts));
    const hydrogen = flux * DALTON * face;
    const lost = hydrogen * WATER_PER_HYDROGEN;
    return { water: lost, left: OXYGEN_IN_WATER, lifted: hydrogen, carried: null };
  }
  const { flux, shares } = flowOf(most / face, pull, parts);
  const hydrogen = flux * DALTON * face;
  const up = (at: number) => hydrogen * WEIGHTS[at] * parts[at] * shares[at];
  const steamed = hydrogen * OXYGEN_PER_HYDROGEN;
  const lost = hydrogen * WATER_PER_HYDROGEN;
  return {
    water: lost,
    left: lost > 0 ? Math.max(0, steamed - up(0)) / lost : 0,
    lifted: most,
    carried: { oxygen: Math.max(0, up(0) - steamed), nitrogen: up(1), carbon: up(2) },
  };
}
