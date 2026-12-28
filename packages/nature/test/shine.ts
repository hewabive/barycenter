import { readFileSync } from "node:fs";
import type { Grown } from "../src/dust.ts";
import { BOLTZMANN } from "../src/physics.ts";

interface Opacity {
  taken: number;
  turned: number;
}

export type Band = "850 µm" | "338 GHz" | "225.4 GHz";
export const MAKES = ["organic", "carbon"] as const;
export type Make = (typeof MAKES)[number];

interface Table {
  first: number;
  tenths: number;
  makes: Record<Make, Record<Band, Record<"2.5" | "3.5", Record<keyof Opacity, number[]>>>>;
}

const TABLE: Table = JSON.parse(
  readFileSync(new URL("./grain-light.json", import.meta.url), "utf8"),
);
const PLANCK = 6.62607015e-34;
const LIGHT = 2.99792458e8;

export function planckOf(frequency: number, heat: number): number {
  const spread = Math.expm1((PLANCK * frequency) / (BOLTZMANN * heat));
  return (2 * PLANCK * frequency ** 3) / LIGHT ** 2 / spread;
}

export function opacityOf(
  make: Make,
  band: Band,
  { largest, steep }: Omit<Grown, "solid">,
): Opacity {
  const { 2.5: gentle, 3.5: sharp } = TABLE.makes[make][band];
  const toward = Math.max(0, Math.min(1, steep - 2.5));
  const place = Math.log10(largest / TABLE.first) * TABLE.tenths;
  const at = Math.max(0, Math.min(gentle.taken.length - 1.000001, place));
  const [near, part] = [Math.floor(at), at % 1];
  const read = (row: number[]) => row[near] * (row[near + 1] / row[near]) ** part;
  const told = (kind: keyof Opacity) =>
    read(gentle[kind]) * (read(sharp[kind]) / read(gentle[kind])) ** toward;
  return { taken: told("taken"), turned: told("turned") };
}

export function slabOf(solid: number, { taken, turned }: Opacity): number {
  const depth = solid * (taken + turned);
  const kept = taken / (taken + turned);
  const [root, fade] = [Math.sqrt(kept), Math.sqrt(3 * kept)];
  const [above, below] = [Math.min(depth, 2 / 3), Math.max(0, depth - 2 / 3)];
  const edges = Math.exp(-fade * above) + Math.exp(-fade * below);
  const mean = 1 - edges / ((1 - root) * Math.exp(-fade * depth) + 1 + root);
  return -Math.expm1(-depth) * (kept + (1 - kept) * mean);
}
