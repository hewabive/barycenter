import { readFileSync } from "node:fs";
import type { Grown } from "../src/dust.ts";
import { BOLTZMANN } from "../src/physics.ts";

interface Opacity {
  taken: number;
  turned: number;
}

export type Band = "850 µm" | "338 GHz" | "225.4 GHz";

interface Table {
  first: number;
  tenths: number;
  bands: Record<Band, Record<string, Record<keyof Opacity, number[]>>>;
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

export function opacityOf(band: Band, { largest, steep }: Omit<Grown, "solid">): Opacity {
  const { taken, turned } = TABLE.bands[band][steep];
  const place = Math.log10(largest / TABLE.first) * TABLE.tenths;
  const at = Math.max(0, Math.min(taken.length - 1.000001, place));
  const [near, part] = [Math.floor(at), at % 1];
  const read = (row: number[]) => row[near] * (row[near + 1] / row[near]) ** part;
  return { taken: read(taken), turned: read(turned) };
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
