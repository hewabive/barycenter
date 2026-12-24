import { GAS_COOLINGS } from "./coolings.ts";
import {
  EARTH_MASS,
  giantHeat,
  innerHeat,
  JUPITER_MASS,
  moodOf,
  passedHeat,
  RAINY_MASS,
  trackedShare,
  YEAR,
} from "./physics.ts";
import * as Real from "./real.ts";
import { smooth, weighed } from "./spans.ts";

export interface Cooling {
  mass: number;
  vigor: number;
  iron: number;
  rock: number;
  ice: number;
  gas: number;
}

export interface Clock {
  aged: number;
  since: number;
  age: number;
}

const MOODY = 3e6 * YEAR;

export function trackHeat(
  { mass, gas, ice }: Pick<Cooling, "mass" | "gas" | "ice">,
  lit: number,
  since: number,
): number {
  const { axes, fine, heats } = GAS_COOLINGS;
  const masses = weighed(axes.mass, Real.log(mass / EARTH_MASS));
  const shares = weighed(axes.gas, Real.log(gas / (1 - gas)));
  const lights = weighed(axes.lit, Real.log(lit));
  const ices = weighed(axes.ice, gas < 1 ? ice / (1 - gas) : 0);
  const ages = weighed(axes.since, Real.log(1 + since / (1e6 * YEAR)));
  let sum = 0;
  for (const [one, heavy] of masses) {
    for (const [two, gassy] of shares) {
      for (const [three, lighted] of lights) {
        for (const [four, icy] of ices) {
          const row =
            heats[((one * axes.gas.count + two) * axes.lit.count + three) * axes.ice.count + four];
          const weight = heavy * gassy * lighted * icy;
          for (const [five, aged] of ages) {
            sum += weight * aged * row[five];
          }
        }
      }
    }
  }
  return Real.exp(sum * fine);
}

export function giantShare(mass: number): number {
  const [light, heavy] = RAINY_MASS.map(Real.log10);
  return smooth(light, heavy, Real.log10(mass / JUPITER_MASS));
}

export function lawful(mass: number): boolean {
  return giantShare(mass) > 0 && trackedShare(mass) < 1;
}

export function ownHeat(body: Cooling, lit: number, { aged, since, age }: Clock): number {
  const { mass, vigor, gas } = body;
  const law = () => innerHeat(mass, aged, vigor);
  const tracked = trackedShare(mass);
  if (tracked > 0) {
    return passedHeat(tracked, law, () => giantHeat(mass, (1 - gas) * mass, since, age));
  }
  const mood = () => Real.pow(moodOf(mass, vigor), since / (since + MOODY));
  return passedHeat(giantShare(mass), () => trackHeat(body, lit, since) * mood(), law);
}
