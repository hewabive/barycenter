import { createHash } from "node:crypto";
import { SUN_MASS, sketchSystem, surveySystem } from "../src/index.ts";

export const PLANS = [1, 34].flatMap((seed) =>
  [0.2, 1.8, null].map((suns) => ({
    label: `seed ${seed}, ${suns ?? "its own"}`,
    seed,
    plan: { star: suns === null ? null : suns * SUN_MASS },
  })),
);

const digestOf = (made: unknown) => createHash("sha256").update(JSON.stringify(made)).digest("hex");

export function digestsOf(places: number[]): [label: string, digest: string][] {
  return places.map((place) => {
    const { label, seed, plan } = PLANS[place];
    return [label, digestOf([surveySystem(seed, plan), sketchSystem(seed, plan)])];
  });
}
