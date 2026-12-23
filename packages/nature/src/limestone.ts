import * as Real from "./real.ts";
import { bracketedRoot } from "./solve.ts";
import { FREEZING, henryIn } from "./vapor.ts";

const WATER_MOLES = 55.5;
const ATMOSPHERE = 101325;
const SEA_HOTTEST = 308.15;
const GAS_HOTTEST = 642.66;
const READ_AT = 295.15;
const SALINITY = 35;
const GAS_HELD = [93.4517, -60.2409, 23.3585];
const GAS_SALTED = [0.023517, -0.023656, 0.0047036];
const GAS_FRESH = [-8.55445, 4.01195, 9.52345];
const FIRST = [-3633.86, 61.2172, -9.6777, 0.011555, -0.0001152];
const SECOND = [-471.78, -25.929, 3.16967, 0.01781, -0.0001122];
const WATER = [-13847.26, 148.9652, -23.6521];
const WATER_SALTED = [118.67, -5.977, 1.0495, -0.01615];
export const SOLUBLE = 1.54e-10 * WATER_MOLES * WATER_MOLES;
export const EARTH_CHARGE = 0.468 + 0.0102 + 2 * 0.0532 - 2 * 0.0282 - 0.545;
const SEA_READ = { acidity: 8.17, dioxide: 28.4, heat: 288 };
const SETTLING_POWER = 1.75;
const OVER_LEAST = 1e-2;
const ACIDITY_MOST = 15;
const ACIDITY_EXACT = 1e-9;

export interface Dissolved {
  acidity: number;
  read: number;
  saturation: number;
}

export interface Brew {
  gas: number;
  first: number;
  second: number;
  water: number;
  charge: number;
}

interface Ions {
  carbon: number;
  alkali: number;
  saturation: number;
}

export function dioxideHenry(heat: number): number {
  return henryIn(Math.min(GAS_HOTTEST, heat), GAS_FRESH);
}

export function brewAt(heat: number, charge = EARTH_CHARGE): Brew {
  const at = Math.min(SEA_HOTTEST, heat);
  const log = Real.log(at);
  const partedOf = ([cold, base, turn, salt, twice]: number[]) =>
    Real.pow(10, cold / at + base + turn * log + salt * SALINITY + twice * SALINITY * SALINITY);
  const [thin, plain, bend] = GAS_HELD;
  const [still, linear, square] = GAS_SALTED;
  const [cold, base, turn] = WATER;
  const [coldSalted, baseSalted, turnSalted, salted] = WATER_SALTED;
  const hundreds = at / 100;
  const held = Real.exp(
    thin / hundreds +
      plain +
      bend * Real.log(hundreds) +
      SALINITY * (still + linear * hundreds + square * hundreds * hundreds),
  );
  const hotter = heat > SEA_HOTTEST ? dioxideHenry(SEA_HOTTEST) / dioxideHenry(heat) : 1;
  return {
    gas: (held / ATMOSPHERE) * hotter,
    first: partedOf(FIRST),
    second: partedOf(SECOND),
    water: Real.exp(
      cold / at +
        base +
        turn * log +
        (coldSalted / at + baseSalted + turnSalted * log) * Math.sqrt(SALINITY) +
        salted * SALINITY,
    ),
    charge,
  };
}

function ionsAt(acidity: number, gas: number, { first, second, water, charge }: Brew): Ions {
  const protons = Real.pow(10, -acidity);
  const bicarbonate = (first * gas) / protons;
  const carbonate = (second * bicarbonate) / protons;
  const alkali = bicarbonate + 2 * carbonate + water / protons - protons;
  const calcium = (alkali - charge) / 2;
  return {
    carbon: bicarbonate + carbonate,
    alkali,
    saturation: (calcium * carbonate) / SOLUBLE,
  };
}

function acidityWhere(lacking: (acidity: number) => number): number {
  return bracketedRoot(lacking, 0, ACIDITY_MOST, ACIDITY_EXACT, "root").value;
}

export function readOf(carbon: number, alkali: number, heat = READ_AT): number {
  const brew = brewAt(heat);
  return acidityWhere((acidity) => {
    const { carbon: ions, alkali: met } = ionsAt(acidity, 1, brew);
    const share = carbon / (1 + ions);
    const own = ionsAt(acidity, 0, brew).alkali;
    return alkali - (own + share * (met - own));
  });
}

export function dissolvedOf(
  dioxide: number,
  carbon: number,
  heat: number,
  charge = EARTH_CHARGE,
): Dissolved {
  if (!(dioxide > 0)) {
    return { acidity: ACIDITY_MOST, read: ACIDITY_MOST, saturation: 1 };
  }
  const brew = brewAt(Math.max(FREEZING, heat), charge);
  const gas = dioxide * brew.gas;
  const resting = acidityWhere((acidity) => 1 - ionsAt(acidity, gas, brew).saturation);
  const ions = carbon - gas;
  const over = ions > ionsAt(resting, gas, brew).carbon;
  const taken = brew.first * gas;
  const acidity = over
    ? -Real.log10((taken + Math.sqrt(taken * taken + 4 * ions * taken * brew.second)) / (2 * ions))
    : resting;
  const held = ionsAt(acidity, gas, brew);
  return {
    acidity,
    read: readOf(gas + held.carbon, held.alkali),
    saturation: over ? held.saturation : 1,
  };
}

export function seaSaturation(): number {
  const { acidity, dioxide, heat } = SEA_READ;
  const brew = brewAt(heat);
  return ionsAt(acidity, dioxide * brew.gas, brew).saturation;
}

export function saturationFor(flux: number): number {
  return 1 + (seaSaturation() - 1) * Real.pow(Math.max(0, flux), 1 / SETTLING_POWER);
}

export function settlingOf(carbon: number, kept: number, over: number): number {
  const stands = carbon / kept - 1;
  const asked = Math.max(OVER_LEAST, over - 1);
  return stands >= asked ? 1 : stands > 0 ? Real.pow(stands / asked, SETTLING_POWER) : 0;
}
