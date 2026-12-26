import type { Frost, Place } from "./bands.ts";
import type { Hoard, Wash } from "./carbon.ts";
import type { Mantle } from "./oxygen.ts";
import type { Volatiles } from "./physics.ts";
import type { Breath, Ledger } from "./redox.ts";
import type { Surface } from "./types.ts";

export interface Trap {
  frost: Frost | null;
  cold: number | undefined;
  wet: number | null | undefined;
  shift: number;
  sunk: number;
  coldAt: number;
  washing: Wash | null;
  sinking: Wash | null;
  laid: boolean | undefined;
  through: boolean;
  left: number;
  bare: number | null;
}

interface Standing {
  mass: number;
  radius: number;
  press: number;
}

interface Lit {
  given: Volatiles;
  place: Place;
  light: number;
}

export interface Books {
  hoard: Hoard;
  ledger: Ledger;
  fled: number[];
  escaped: number;
  surfaces: Surface[];
  laidAt: number;
  laidHeat: number;
  laidSteam: number;
  laidDeep: number;
  decked: number;
  stood: Standing;
  reading: Lit | null;
  degassing: number;
  sinkAhead: () => number;
  mantle: Mantle | null | undefined;
  trap: Trap;
}

export const audits: ((hoard: Hoard, breath: Breath | null, ledger: Ledger) => void)[] = [];
