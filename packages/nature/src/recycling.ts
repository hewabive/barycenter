import { BOLTZMANN, DALTON, GRAVITY } from "./physics.ts";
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
};

export interface Embedded {
  mass: number;
  orbit: number;
  star: number;
  heat: number;
  density: number;
  ice: number;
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

export function sublimationOf(embedded: Embedded): number {
  const { gamma, weight, water, vaporHeat, vaporPressure, latent, halvings, hottest } = RECYCLING;
  const { bondi, height } = scalesOf(embedded);
  const pressure = (embedded.density * BOLTZMANN * embedded.heat) / (weight * DALTON);
  const cooled = (latent * embedded.ice * (gamma - 1) * weight * DALTON) / BOLTZMANN;
  const steep = gamma / (gamma - 1);
  const sublimates = (lift: number) => {
    const heat = lift * embedded.heat - cooled;
    return (
      heat > 0 &&
      Real.log(vaporPressure) - vaporHeat / heat >=
        Real.log((embedded.ice * pressure * weight) / water) + steep * Real.log(lift)
    );
  };
  if (sublimates(1)) {
    return height;
  }
  let [low, high] = [1, hottest];
  for (let round = 0; round < halvings; round++) {
    const middle = Math.sqrt(low * high);
    [low, high] = sublimates(middle) ? [low, middle] : [middle, high];
  }
  return 1 / (((high - 1) * steep) / bondi + 1 / height);
}

export function recycledOf(embedded: Embedded): Recycled {
  const { bondi, height } = scalesOf(embedded);
  const atmosphere = Math.min(bondi, (RECYCLING.atmosphere * bondi) / Math.sqrt(bondi / height));
  const sublimation = sublimationOf(embedded);
  const kept = 1 / (1 + Real.pow(sublimation / atmosphere, 1 / RECYCLING.width));
  return { bondi, height, sublimation, atmosphere, kept };
}
