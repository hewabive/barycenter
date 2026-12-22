import { GAS_COOLINGS } from "./coolings.ts";
import { EARTH_MASS, innerHeat, JUPITER_MASS, moodOf, RAINY_MASS, YEAR } from "./physics.ts";
import * as Real from "./real.ts";
import { smooth } from "./spans.ts";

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
}

export interface Axis {
  from: number;
  step: number;
  count: number;
}

const MOODY = 3e6 * YEAR;

function weighed({ from, step, count }: Axis, value: number): [at: number, weight: number][] {
  const place = Math.max(0, Math.min(count - 1, (value - from) / step));
  const low = Math.min(count - 2, Math.floor(place));
  const part = place - low;
  const passed = part * part * (3 - 2 * part);
  const weights = [0, 1 - passed, passed, 0];
  const lean = (at: number, by: number) => {
    const [before, after] = [Math.max(0, at - 1), Math.min(count - 1, at + 1)];
    weights[after - low + 1] += by / (after - before);
    weights[before - low + 1] -= by / (after - before);
  };
  lean(low, part * (1 - part) * (1 - part));
  lean(low + 1, -part * part * (1 - part));
  return weights.flatMap((weight, index) =>
    weight === 0 ? [] : [[low - 1 + index, weight] as [number, number]],
  );
}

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

export function ownHeat(body: Cooling, lit: number, { aged, since }: Clock): number {
  const { mass, vigor } = body;
  const [light, heavy] = RAINY_MASS.map(Real.log10);
  const share = smooth(light, heavy, Real.log10(mass / JUPITER_MASS));
  const law = share > 0 ? innerHeat(mass, aged, vigor) : 0;
  if (share === 1) {
    return law;
  }
  const own = trackHeat(body, lit, since) * Real.pow(moodOf(mass, vigor), since / (since + MOODY));
  return Real.pow(share * Real.pow(law, 4) + (1 - share) * Real.pow(own, 4), 0.25);
}
