const AVOGADRO = 6.02214e23;
const BOLTZMANN = 1.380649e-16;
const CHARGES = 2.307078e-19;
const HYDROGEN = 0.73;
const PER_HYDROGEN = 2e-5;
const WEIGHT = 2.0141;
const GIVEN = 5.494 * 1.602177e-13;
const RATE = 5.365e28;
const WALL = 37.21;
const BENDS = [0.0143, -9.05e-5, 3.95e-7];
const SCREENED = 1.357;

const SHARE = (PER_HYDROGEN * HYDROGEN * WEIGHT) / 1.0078;

export const DEUTERIUM_HEAT = ((SHARE * AVOGADRO) / WEIGHT) * 1e3 * GIVEN;

export function burntAt(dense: number, kelvin: number): number {
  const million = kelvin / 1e6;
  const cubic = dense / 1e3;
  const electrons = (cubic * AVOGADRO * (1 + HYDROGEN)) / 2;
  const apart = Math.cbrt(3 / (4 * Math.PI * electrons));
  const bound = CHARGES / (apart * BOLTZMANN * kelvin);
  const [one, two, three] = BENDS;
  const bent = 1 + million * (one + million * (two + million * three));
  const met = RATE * cubic * HYDROGEN * SHARE * million ** (-2 / 3) * bent;
  return met * Math.exp(SCREENED * bound - WALL / Math.cbrt(million)) * 1e3 * GIVEN;
}
