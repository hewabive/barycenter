import { createRandom } from "@barycenter/nature";
import { MathUtils, Vector4 } from "three";

export const TONGUE_ROOM = 7;
const BREAKS = [0.71, 0.67];
const BREAKS_AT = [5, 20].map(MathUtils.degToRad);
const WHOLLY = 0.59;
const ORDERED_WITHIN = 4.2;
const LEANS_MOST = [20, 30].map(MathUtils.degToRad);
const CROWD = 6;
const FEW = 2;
const LANDINGS = [30, 50].map(MathUtils.degToRad);
export const TONGUE_LONG = MathUtils.degToRad(12);
export const TONGUE_WIDE = MathUtils.degToRad(10);
export const TONGUE_HIGH = [0.1, 0.4];
export const TONGUE_CURVED = 2;
const LIVES_AT = 2.86;
const STRAYS = 0.2;
const SECOND_LEAST = 0.2;
const GROWN = [0.5, 1.5];
export const DENTED = 0.3;

export interface Tonguing {
  lag: number;
  ordered: boolean;
  count: number;
  life: number;
  pace: number;
  seed: number;
}

export interface Tongue {
  stray: number;
  weight: number;
  lands: number;
}

export function tonguingOf(lag: number, hole: number, seed: number): Tonguing | null {
  if (lag >= BREAKS[0]) {
    return null;
  }
  const ordered = lag < WHOLLY && hole < ORDERED_WITHIN;
  return {
    lag,
    ordered,
    count: ordered ? FEW : CROWD,
    life: ((LIVES_AT * lag) / hole) ** 1.5,
    pace: lag ** -1.5 - 1,
    seed,
  };
}

export function tonguedAt(lag: number, lean: number): number {
  const breaks = MathUtils.mapLinear(lean, BREAKS_AT[0], BREAKS_AT[1], BREAKS[0], BREAKS[1]);
  const most = Math.min(BREAKS[0], breaks);
  return (
    MathUtils.clamp((most - lag) / (most - WHOLLY), 0, 1) *
    (1 - MathUtils.smoothstep(lean, LEANS_MOST[0], LEANS_MOST[1]))
  );
}

export function tongueAt(tonguing: Tonguing, slot: number, turns: number, edge: number): Tongue {
  const { ordered, seed, life } = tonguing;
  if (ordered) {
    const random = createRandom(seed + 7919 * slot);
    return {
      stray: 0,
      weight: slot === 0 ? 1 : MathUtils.lerp(SECOND_LEAST, 1, random.next()),
      lands: MathUtils.lerp(LANDINGS[0], LANDINGS[1], random.next()),
    };
  }
  const lived = turns / life + slot * 0.618;
  const round = Math.floor(lived);
  const part = lived - round;
  const random = createRandom(seed + 7919 * slot + 104729 * round);
  const stray = STRAYS * (2 * random.next() - 1);
  const lands = MathUtils.lerp(LANDINGS[0], LANDINGS[1], random.next());
  return {
    stray,
    weight: Math.sin(Math.PI * part) ** 2,
    lands: MathUtils.lerp(edge, lands, MathUtils.smoothstep(part, 0, 0.5)),
  };
}

export const usualWeight = ({ ordered }: Tonguing): number => (ordered ? 0.8 : 0.5);

export function sizedFor(tonguing: Tonguing, spots: number): { grown: number; peak: number } {
  const lands = 0.5 * (LANDINGS[0] + LANDINGS[1]);
  const one = 0.5 * TONGUE_LONG * TONGUE_WIDE * Math.sin(lands);
  const cover = tonguing.count * usualWeight(tonguing) * one;
  const grown = MathUtils.clamp(Math.sqrt(spots / cover), GROWN[0], GROWN[1]);
  return { grown, peak: spots / (cover * grown ** 2) };
}

export function rootTurn({ pace, seed }: Tonguing, turns: number): number {
  const start = createRandom(seed).next();
  return 2 * Math.PI * MathUtils.euclideanModulo(start + pace * turns, 1);
}

export const tongueRoom = (): Vector4[] =>
  Array.from({ length: TONGUE_ROOM }, () => new Vector4(0, 0, 1, 0));
