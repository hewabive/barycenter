import type { Lamp, Shown } from "@barycenter/nature";
import type { Tinted } from "./palette.ts";

export interface Moment {
  heat: number;
  lamps: Lamp[];
  shown: Shown;
}

export interface Part {
  name: string;
  share: number;
  tint: Tinted;
  hint?: string;
}

export interface Fact {
  name: string;
  told: string[] | ((now: Moment) => string[]);
  parts?: Part[];
  mark?: string;
  even?: boolean;
}

export interface Topic {
  name: string;
  short: string;
  facts: Fact[];
}

export interface Tile {
  name: string;
  main: string;
  note: string;
}

export interface Dossier {
  name: string;
  kind: string;
  tiles: Tile[];
  topics: Topic[];
  foldable: boolean;
}

export const fact = (name: string, ...told: (string | null)[]): Fact => ({
  name,
  told: told.filter((line) => line !== null),
});

export const lacks = (name: string): Fact => fact(name);

export const evenly = (name: string, ...told: (string | null)[]): Fact => ({
  ...fact(name, ...told),
  even: true,
});

export const live = (name: string, told: (now: Moment) => string[]): Fact => ({ name, told });

export const marked = (one: Fact, mark: string | null): Fact =>
  mark === null ? one : { ...one, mark };

export const lacking = ({ told, parts }: Fact): boolean =>
  typeof told !== "function" && told.length === 0 && (parts ?? []).length === 0;

export const tile = (name: string, main: string, note = ""): Tile => ({ name, main, note });

export function topic(name: string, facts: Fact[], short: string | null = null): Topic[] {
  const first = facts.find((one) => !lacking(one) && typeof one.told !== "function");
  const lead = typeof first?.told === "function" ? undefined : first?.told[0];
  return facts.length === 0 ? [] : [{ name, short: short ?? lead ?? "", facts }];
}
