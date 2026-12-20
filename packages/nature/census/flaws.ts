import { flawsOf, GIGAYEAR, groundedOf, type Sketch, sketchSystem } from "../src/index.ts";
import { countOf, type Tally } from "./rows.ts";

export const YOUNG_SYSTEMS = 1000;
export const YOUNG_AGE = 0.03;

export const READS = ["own", "young"] as const;

export type Read = (typeof READS)[number];

const SAID: Record<Read, string> = {
  own: "its own age",
  young: `${YOUNG_AGE} billion years`,
};

export const systemsKey = (read: Read) => `flaws-${read}-systems`;
export const solidKey = (read: Read) => `flaws-${read}-solid`;
export const flawedKey = (read: Read) => `flaws-${read}-flawed`;

export function flawsEmpty(): Tally {
  return Object.fromEntries(
    READS.flatMap((read) =>
      [systemsKey(read), solidKey(read), flawedKey(read)].map((key) => [key, 0]),
    ),
  );
}

export function youngOf(seed: number): Sketch {
  return sketchSystem(seed, { star: null, age: YOUNG_AGE * GIGAYEAR });
}

export function flawsCount(
  system: Sketch,
  seed: number,
  read: Read,
  tally: Tally,
  found: string[],
): void {
  const flaws = flawsOf(system);
  tally[systemsKey(read)] += 1;
  tally[solidKey(read)] += system.bodies.filter(({ physics }) => groundedOf(physics)).length;
  tally[flawedKey(read)] += new Set(flaws.map(({ body }) => body)).size;
  const at = read === "own" ? "" : ` at ${SAID[read]}`;
  found.push(
    ...flaws.map(({ body, flaw }) => `seed ${seed}${at}, ${system.bodies[body].name}: ${flaw}`),
  );
}

export function flawedOf(tally: Tally): number {
  return READS.reduce((sum, read) => sum + (tally[flawedKey(read)] ?? 0), 0);
}

export function flawsSheet(tally: Tally): string[] {
  return [
    "Flaws: solid bodies whose parts disagree with each other by `flawsOf`, the flaws `pnpm consistency` finds, in each system above at its own age and in the first " +
      `${countOf(systemsKey("young"), tally)} made again at ${SAID.young}. ` +
      "A flaw fails the census, naming its seed, body and flaw, and no sheet is written, so each count of flawed bodies here is 0.",
    "",
    "| Read at | Systems | Solid bodies | Flawed |",
    "| --- | ---: | ---: | ---: |",
    ...READS.map(
      (read) =>
        `| ${SAID[read]} | ${countOf(systemsKey(read), tally)} | ${countOf(solidKey(read), tally)} | ${countOf(flawedKey(read), tally)} |`,
    ),
    "",
  ];
}
