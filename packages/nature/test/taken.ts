import { spread } from "./spread.ts";
import { GIVEN, type Taken } from "./world.ts";

let taken: Promise<Taken[]> | null = null;

export const takenBy = (): Promise<Taken[]> => {
  const seeds = Array.from({ length: GIVEN.to }, (_, at) => at + 1);
  taken ??= spread<Taken>(new URL("./world.ts", import.meta.url), "takenOf", seeds, 3);
  return taken;
};
