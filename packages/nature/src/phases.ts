import * as Real from "./real.ts";
import { GASES, type Gas } from "./types.ts";
import { iceVaporOf, WATER_CRITICAL, WATER_TRIPLE, waterBoiling, waterVapor } from "./vapor.ts";

export type Phase = "gas" | "liquid" | "ice";

export interface Coat {
  bright: number;
  shine: number;
}

interface Melt {
  dense: number;
  conduct: number;
  rise: number;
}

export interface Points {
  triple: [heat: number, pressure: number];
  critical: [heat: number, pressure: number];
}

interface Curve extends Points {
  ice: [fall: number, bend: number];
  liquid: [first: number, half: number, third: number, sixth: number];
}

const CURVES: Partial<Record<Gas, Curve>> = {
  methane: {
    triple: [90.6941, 11696],
    critical: [190.564, 4.5992e6],
    ice: [13.4132, -0.56775],
    liquid: [-6.01309, 1.20206, -0.846371, -1.26818],
  },
  ammonia: {
    triple: [195.492, 6054.38],
    critical: [405.56, 1.13634e7],
    ice: [20.044, -0.951289],
    liquid: [-7.21548, 1.25996, -2.41161, -1.57367],
  },
  nitrogen: {
    triple: [63.151, 12519.8],
    critical: [126.192, 3.3958e6],
    ice: [14.3942, -1.48145],
    liquid: [-6.10732, 1.16611, -1.11041, -1.6881],
  },
  oxygen: {
    triple: [54.3611, 146.28],
    critical: [154.581, 5.043e6],
    ice: [26.8659, -9.25192],
    liquid: [-6.0572, 1.21186, -1.05107, -1.25674],
  },
  "carbon dioxide": {
    triple: [216.592, 517950],
    critical: [304.1282, 7.3773e6],
    ice: [15.5048, -1.24293],
    liquid: [-6.9853, 1.27377, -3.34266, 3.2785],
  },
};
const COLDEST = 1;
const CONDENSING_TURNS = 40;
const CONDENSING_CLOSE = 1e-9;

export const POINTS: Record<Gas, Points | null> = {
  hydrogen: null,
  helium: null,
  methane: null,
  ammonia: null,
  water: { triple: WATER_TRIPLE, critical: WATER_CRITICAL },
  nitrogen: null,
  oxygen: null,
  "carbon dioxide": null,
  ...CURVES,
};

const COATS: Partial<Record<Gas, Coat>> = {
  methane: { bright: 0.6, shine: 0.8 },
  nitrogen: { bright: 0.7, shine: 0.8 },
  "carbon dioxide": { bright: 0.6, shine: 0.9 },
};
const MELTS: Partial<Record<Gas, Melt>> = {
  methane: { dense: 500, conduct: 0.4, rise: 2.568e-7 },
  nitrogen: { dense: 995, conduct: 0.21, rise: 2.135e-7 },
  oxygen: { dense: 1300, conduct: 0.42, rise: 1.15e-7 },
  "carbon dioxide": { dense: 1500, conduct: 0.5, rise: 2.138e-7 },
};
const LIQUID_DENSE: Partial<Record<Gas, number>> = {
  methane: 451.5,
  ammonia: 733.9,
  nitrogen: 867.2,
  oxygen: 1306,
  "carbon dioxide": 1178.5,
};
const CAP_TAPER = 0.85;
const COATED = 1e-3;
const HYDRATE_AT = 283;
const HYDRATE_WATER = [15.2893, -39.1802, 112.127];
const HYDRATE_ICE = [14.2291, -9.07014];
const HYDRATE_THAWS = 271.8;
const HYDRATE_CAGE = 5.75;
export const HYDRATE_HELD = 44.01 / (HYDRATE_CAGE * 18.015);

const WATER = GASES.indexOf("water");
const LISTED = GASES.map((gas) => CURVES[gas] ?? null);

function liquidLog({ critical: [most, pressure], liquid }: Curve, heat: number): number {
  const below = 1 - heat / most;
  const cubed = below * below * below;
  return (
    Real.log(pressure) +
    ((liquid[0] + liquid[1] * Math.sqrt(below)) * below + (liquid[2] + liquid[3] * cubed) * cubed) /
      (1 - below)
  );
}

const STARTS = LISTED.map((curve) => (curve === null ? 0 : liquidLog(curve, curve.triple[0])));

function logAt(index: number, curve: Curve, heat: number): number {
  const melts = curve.triple[0];
  if (heat >= melts) {
    return liquidLog(curve, heat);
  }
  const part = melts / Math.max(heat, COLDEST);
  return STARTS[index] + curve.ice[0] * (1 - part) - curve.ice[1] * Real.log(part);
}

export function vaporAt(index: number, heat: number): number {
  const curve = LISTED[index];
  if (curve !== null) {
    return heat < curve.critical[0]
      ? Real.exp(logAt(index, curve, heat))
      : Number.POSITIVE_INFINITY;
  }
  if (index !== WATER || heat >= WATER_CRITICAL[0]) {
    return Number.POSITIVE_INFINITY;
  }
  return heat < WATER_TRIPLE[0] ? iceVaporOf(heat) : waterVapor(heat);
}

export function vaporOf(gas: Gas, heat: number): number {
  return vaporAt(GASES.indexOf(gas), heat);
}

export function condensingAt(gas: Gas, pressure: number): number {
  const index = GASES.indexOf(gas);
  const points = POINTS[gas];
  if (points === null || !(pressure > 0)) {
    return 0;
  }
  const [most, highest] = points.critical;
  if (pressure >= highest) {
    return most;
  }
  if (index === WATER && pressure >= points.triple[1]) {
    return waterBoiling(pressure);
  }
  let low = COLDEST;
  let high = most;
  for (let turn = 0; turn < CONDENSING_TURNS && high - low > CONDENSING_CLOSE * high; turn++) {
    const middle = 2 / (1 / low + 1 / high);
    if (vaporAt(index, middle) < pressure) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return (low + high) / 2;
}

export function phaseAt(gas: Gas, heat: number, pressure: number): Phase {
  const points = POINTS[gas];
  if (points === null || pressure < vaporOf(gas, heat)) {
    return "gas";
  }
  return heat < points.triple[0] ? "ice" : "liquid";
}

function hydrateOf(heat: number): number {
  const fit = heat < HYDRATE_THAWS ? HYDRATE_ICE : HYDRATE_WATER;
  const part = HYDRATE_AT / heat - 1;
  return Real.exp(fit.reduceRight((sum, factor) => sum * part + factor, 0));
}

const HYDRATE_MOST = (() => {
  const carbon = GASES.indexOf("carbon dioxide");
  let low = HYDRATE_THAWS;
  let high = 290;
  for (let turn = 0; turn < CONDENSING_TURNS; turn++) {
    const middle = (low + high) / 2;
    if (hydrateOf(middle) < vaporAt(carbon, middle)) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return low;
})();

export function hydrateVapor(heat: number): number {
  return heat < HYDRATE_MOST ? hydrateOf(heat) : Number.POSITIVE_INFINITY;
}

export function coatOf(gas: Gas): Coat | null {
  return COATS[gas] ?? null;
}

export function iceDense(gas: Gas): number {
  return MELTS[gas]?.dense ?? 1000;
}

export function coatedShare(gas: Gas, laid: number): number {
  return Math.min(1, laid / coatWeight(gas));
}

export function coatWeight(gas: Gas): number {
  return COATED * iceDense(gas);
}

export function liquidDense(gas: Gas): number {
  return LIQUID_DENSE[gas] ?? 1000;
}

export function thickestCap(
  gas: Gas,
  top: number,
  pressure: number,
  pull: number,
  flow: number,
): number {
  const melt = MELTS[gas];
  const points = POINTS[gas];
  if (melt === undefined || points === null) {
    return Number.POSITIVE_INFINITY;
  }
  const [heat, least] = points.triple;
  const below = heat + melt.rise * (pressure - least) - top;
  const outward = flow - melt.conduct * melt.rise * melt.dense * pull;
  return outward > 0 ? Math.max(0, (melt.conduct * below) / outward) : Number.POSITIVE_INFINITY;
}

export function mostCap(
  gas: Gas,
  top: number,
  pressure: number,
  pull: number,
  flow: number,
): number {
  return CAP_TAPER * iceDense(gas) * thickestCap(gas, top, pressure, pull, flow);
}
