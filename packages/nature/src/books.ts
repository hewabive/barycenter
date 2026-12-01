import type { Frost } from "./bands.ts";
import type { Wash } from "./carbon.ts";

export interface Trap {
  frost: Frost | null;
  cold: number | undefined;
  wet: number | null | undefined;
  sunk: number;
  coldAt: number;
  washing: Wash | null;
}
