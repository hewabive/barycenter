import { BOLTZMANN, DALTON, GRAVITY, RADIATION } from "./physics.ts";
import * as Real from "./real.ts";

export const RECYCLING = {
  gamma: 1.43,
  weight: 2.34,
  water: 18,
  vaporHeat: 5996,
  vaporPressure: 1.14e12,
  latent: 2.75e6,
  atmosphere: 0.25,
  width: 0.25,
  halvings: 60,
  hottest: 100,
  turns: 16,
};

export interface Embedded {
  mass: number;
  orbit: number;
  star: number;
  heat: number;
  density: number;
  ice: number;
  heated?: Heated;
}

export interface Heated {
  radius: number;
  power: number;
  opacity: number;
}

export interface Recycled {
  bondi: number;
  height: number;
  sublimation: number;
  atmosphere: number;
  kept: number;
}

const scalesOf = ({ mass, orbit, star, heat }: Embedded) => {
  const sound = (BOLTZMANN * heat) / (RECYCLING.weight * DALTON);
  const height = Math.sqrt(sound) / Math.sqrt((GRAVITY * star) / Real.pow(orbit, 3));
  return { bondi: (GRAVITY * mass) / sound, height };
};

const steep = RECYCLING.gamma / (RECYCLING.gamma - 1);

const lifted = (embedded: Embedded, foldsAt: (lift: number) => number): number => {
  const { gamma, weight, water, vaporHeat, vaporPressure, latent, halvings, hottest } = RECYCLING;
  const pressure = (embedded.density * BOLTZMANN * embedded.heat) / (weight * DALTON);
  const cooled = (latent * embedded.ice * (gamma - 1) * weight * DALTON) / BOLTZMANN;
  const [most, needed] = [vaporPressure, (embedded.ice * pressure * weight) / water].map(Real.log);
  const sublimates = (lift: number) => {
    const heat = lift * embedded.heat - cooled;
    return heat > 0 && most - vaporHeat / heat >= needed + foldsAt(lift);
  };
  if (sublimates(1)) {
    return 1;
  }
  let low = 1;
  let high = hottest;
  for (let round = 0; round < halvings; round++) {
    const middle = Math.sqrt(low * high);
    if (middle === low || middle === high) {
      break;
    }
    if (sublimates(middle)) {
      high = middle;
    } else {
      low = middle;
    }
  }
  return high;
};

const alongAdiabat = (lift: number) => steep * Real.log(lift);

export function sublimationOf(embedded: Embedded): number {
  const { bondi, height } = scalesOf(embedded);
  const lift = lifted(embedded, alongAdiabat);
  return lift === 1 ? height : 1 / (((lift - 1) * steep) / bondi + 1 / height);
}

export function reachesColdOf(embedded: Embedded, { radius, power, opacity }: Heated): boolean {
  const { bondi, height } = scalesOf(embedded);
  const { mass, heat, density } = embedded;
  const pressure = (density * BOLTZMANN * heat) / (RECYCLING.weight * DALTON);
  const gradient =
    (3 * opacity * power * pressure) /
    (64 * Math.PI * RADIATION * GRAVITY * mass * Real.pow(heat, 4));
  if (!(gradient > 0)) {
    return true;
  }
  const foldsAt = (lift: number) =>
    Math.max(alongAdiabat(lift), Real.log1p((Real.pow(lift, 4) - 1) / (4 * gradient)));
  const lift = lifted(embedded, foldsAt);
  if (lift === 1) {
    return false;
  }
  const folds = foldsAt(lift);
  let depth = (1 + lift) / 2;
  for (let turn = 1; turn < RECYCLING.turns; turn++) {
    const share = (folds * turn) / RECYCLING.turns;
    depth += Math.min(
      lift,
      Real.exp(share / steep),
      Math.sqrt(Math.sqrt(1 + 4 * gradient * Real.expm1(share))),
    );
  }
  return 1 / ((depth * folds) / RECYCLING.turns / bondi + 1 / height) < radius;
}

export function recycledOf(embedded: Embedded): Recycled {
  const { bondi, height } = scalesOf(embedded);
  const atmosphere = Math.min(bondi, (RECYCLING.atmosphere * bondi) / Math.sqrt(bondi / height));
  const sublimation = sublimationOf(embedded);
  const cold = embedded.heated !== undefined && reachesColdOf(embedded, embedded.heated);
  const kept = cold ? 1 : 1 / (1 + Real.pow(sublimation / atmosphere, 1 / RECYCLING.width));
  return { bondi, height, sublimation, atmosphere, kept };
}
