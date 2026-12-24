import { createHash } from "node:crypto";
import { GIGAYEAR, SUN_MASS, sketchSystem, surveySystem } from "../src/index.ts";

export const PLANS = [
  ...[1, 34].flatMap((seed) =>
    [0.2, 1.8, null].map((suns) => ({
      label: `seed ${seed}, ${suns ?? "its own"}`,
      seed,
      plan: { star: suns === null ? null : suns * SUN_MASS },
    })),
  ),
  ...[null, 0.03].map((age) => ({
    label: `seed 425, its own star, ${age === null ? "its own age" : `${age} billion years`}`,
    seed: 425,
    plan: { star: null, ...(age === null ? {} : { age: age * GIGAYEAR }) },
  })),
];

const digestOf = (made: unknown) => createHash("sha256").update(JSON.stringify(made)).digest("hex");

export function digestsOf(places: number[]): [label: string, digest: string][] {
  return places.map((place) => {
    const { label, seed, plan } = PLANS[place];
    return [label, digestOf([surveySystem(seed, plan), sketchSystem(seed, plan)])];
  });
}
