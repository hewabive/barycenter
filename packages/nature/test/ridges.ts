import { YEAR } from "../src/physics.ts";

const RIDGES = 6.1e7;
const HALF_SPREADING = 0.023;

export const EARTH_OPENED = (2 * RIDGES * HALF_SPREADING) / YEAR;
