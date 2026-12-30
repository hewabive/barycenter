import { spread } from "./spread.ts";

const HUNDRED = Array.from({ length: 100 }, (_, at) => at + 1);
export const FIRST = [
  92, 62, 95, 81, 83, 78, 58, 53, 52, 5, 10, 4, 76, 65, 79, 12, 16, 8, 18, 66, 45, 7, 91, 82, 71, 6,
  50, 55, 36, 59, 64, 26, 1, 33, 74, 98, 17, 23, 73, 49, 75, 86, 89, 24, 94, 39, 77, 15, 9,
];
export const REST = HUNDRED.filter((seed) => !FIRST.includes(seed));

export async function nestedThrough(seeds: number[]): Promise<void> {
  await spread<void>(new URL("./rings.ts", import.meta.url), "heldNested", seeds, 3);
}
