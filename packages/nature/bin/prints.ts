import { GIGAYEAR, type Plan, SUN_MASS, sketchSystem, surveySystem } from "../src/index.ts";

export interface Made {
  label: string;
  seed: number;
  plan: Plan;
}

const SEEDS = 20;
const AGED: [seed: number, suns: number, gigayears: number][] = [
  [1, 0.5, 2],
  [2, 1.2, 1],
  [3, 0.3, 8],
  [34, 1.8, 0.4],
];
const OTHERS_FROM = 1001;

export const MADE: Made[] = [
  ...Array.from({ length: SEEDS }, (_, at) => at + 1).flatMap((seed) => [
    { label: `seed ${seed}, its own star`, seed, plan: { star: null } },
    { label: `seed ${seed}, the Sun`, seed, plan: { star: SUN_MASS } },
  ]),
  ...AGED.map(([seed, suns, gigayears]) => ({
    label: `seed ${seed}, ${suns} Suns at ${gigayears} billion years`,
    seed,
    plan: { star: suns * SUN_MASS, age: gigayears * GIGAYEAR },
  })),
];

function hashOf(text: string): string {
  let first = 0x811c9dc5;
  let second = 0x9747b28c;
  for (let at = 0; at < text.length; at++) {
    const code = text.charCodeAt(at);
    first = Math.imul(first ^ code, 0x01000193);
    second = Math.imul(second ^ code, 0x5bd1e995);
    second ^= second >>> 15;
  }
  return [first, second].map((half) => (half >>> 0).toString(16).padStart(8, "0")).join("");
}

export function othersMade(count: number): void {
  for (let seed = OTHERS_FROM; seed < OTHERS_FROM + count; seed++) {
    surveySystem(seed, { star: null });
  }
}

export function printsOf(): [label: string, print: string][] {
  return MADE.map(({ label, seed, plan }) => [
    label,
    hashOf(JSON.stringify([surveySystem(seed, plan), sketchSystem(seed, plan)])),
  ]);
}
