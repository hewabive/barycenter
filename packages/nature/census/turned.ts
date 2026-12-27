import type { Body, Surface } from "../src/index.ts";
import { countOf, type Tally } from "./rows.ts";
import { DETAILS, type Lens } from "./settled.ts";

export const SPIKE_FROM = 0.01;
export const SPIKE_HEAT = 10;
export const LIGHT_APART = 1.1;
export const SAME_TIME = 1e-9;

export const CAUSES = ["other", "star", "impact"] as const;

export type Cause = (typeof CAUSES)[number];

export interface Watch extends Lens {
  GIGAYEAR: number;
}

export interface Found {
  row: string;
  seed: number;
  name: string;
  line: string;
}

export const turnedKey = (detail: number) => `detail-turned-${detail}`;
export const spikedKey = (cause: Cause, detail: number) => `detail-spiked-${cause}-${detail}`;
export const watchedKey = (detail: number) => `turned-systems-${detail}`;

export const HELD_TURNS = DETAILS.flatMap((detail) => [
  turnedKey(detail),
  spikedKey("other", detail),
]);

const LISTED = new Set(HELD_TURNS);

const SAID: Record<Cause, string> = {
  other: "for another cause",
  star: "where the light of the step stands more than a tenth from a neighbour's",
  impact: "on the step where its record of impacts begins",
};

export function stateOf(surface: Surface): string {
  if (surface.turns !== undefined) {
    return "turning";
  }
  const parts = [
    surface.laid === true ? "laid" : null,
    surface.through === true ? "through" : null,
    surface.flooded > 0 ? "flooded" : null,
    surface.sea ? "open" : null,
  ].filter((part) => part !== null);
  return parts.length === 0 ? "bare" : parts.join("+");
}

export function turnsOf(past: readonly Surface[]): number[] {
  const states = past.map(stateOf);
  return states.flatMap((state, at) =>
    at >= 1 &&
    at + 2 < states.length &&
    state !== states[at - 1] &&
    state !== states[at + 1] &&
    states[at + 1] !== states[at + 2]
      ? [at]
      : [],
  );
}

function lightApart(one: Surface, two: Surface): boolean {
  const [low, high] = [one.light ?? 0, two.light ?? 0].sort((left, right) => left - right);
  return low > 0 && high > LIGHT_APART * low;
}

export function causeOf(
  [before, step, after]: readonly Surface[],
  struckSince: number | null,
): Cause {
  if (lightApart(step, before) || lightApart(step, after)) {
    return "star";
  }
  return struckSince !== null &&
    Number.isFinite(struckSince) &&
    Math.abs(step.since - struckSince) <= SAME_TIME * struckSince
    ? "impact"
    : "other";
}

export function spikesOf(
  past: readonly Surface[],
  from: number,
  struckSince: number | null,
): { at: number; cause: Cause }[] {
  return past.flatMap((step, at) => {
    const [before, after] = [past[at - 1], past[at + 1]];
    if (before === undefined || after === undefined || !(step.since > from)) {
      return [];
    }
    if ([before, step, after].some(({ turns }) => turns !== undefined)) {
      return [];
    }
    const rise = step.heat - before.heat;
    const fall = step.heat - after.heat;
    return Math.abs(rise) > SPIKE_HEAT && Math.abs(fall) > SPIKE_HEAT && rise * fall > 0
      ? [{ at, cause: causeOf([before, step, after], struckSince) }]
      : [];
  });
}

function timeOf(seconds: number, watch: Watch): string {
  const myr = seconds / (watch.GIGAYEAR / 1000);
  return `${myr.toFixed(myr >= 100 ? 0 : myr >= 10 ? 1 : 2)} Myr`;
}

export function turnedOf(
  bodies: Pick<Body, "name" | "physics">[],
  seed: number,
  detail: number,
  watch: Watch,
): Found[] {
  return bodies
    .filter(({ physics }) => !watch.starborn(physics) && !watch.wrapped(physics))
    .flatMap(({ name, physics }) => {
      const past = physics.vent?.past ?? [];
      const kind = watch.classOf(physics);
      const said = `seed ${seed} ${name}, ${kind}`;
      const turns = turnsOf(past);
      const turned: Found[] =
        turns.length === 0
          ? []
          : [
              {
                row: turnedKey(detail),
                seed,
                name,
                line: `${said}: ${turns.length} from ${timeOf(past[turns[0]].since, watch)}, ${past
                  .slice(turns[0] - 1, turns[0] + 3)
                  .map(stateOf)
                  .join(" / ")}`,
              },
            ];
      const spikes = spikesOf(past, SPIKE_FROM * watch.GIGAYEAR, physics.impacts?.since ?? null);
      const spiked = CAUSES.flatMap((cause): Found[] => {
        const each = spikes.filter((spike) => spike.cause === cause);
        if (each.length === 0) {
          return [];
        }
        const { at } = each[0];
        const heats = past
          .slice(at - 1, at + 2)
          .map(({ heat }) => heat.toFixed(0))
          .join(" / ");
        return [
          {
            row: spikedKey(cause, detail),
            seed,
            name,
            line: `${said}: ${each.length} from ${timeOf(past[at].since, watch)}, ${heats} K`,
          },
        ];
      });
      return [...turned, ...spiked];
    });
}

export function turnedEmpty(): Tally {
  return Object.fromEntries(
    DETAILS.flatMap((detail) => [
      [watchedKey(detail), 0],
      [turnedKey(detail), 0],
      ...CAUSES.map((cause) => [spikedKey(cause, detail), 0]),
    ]),
  );
}

export function turnedCount(found: Found[], detail: number, tally: Tally): void {
  tally[watchedKey(detail)] += 1;
  for (const { row } of found) {
    tally[row] += 1;
  }
}

const ROW_ORDER = DETAILS.flatMap((detail) => [
  turnedKey(detail),
  ...CAUSES.map((cause) => spikedKey(cause, detail)),
]);

export function foundOrder(one: Found, two: Found): number {
  return (
    ROW_ORDER.indexOf(one.row) - ROW_ORDER.indexOf(two.row) ||
    one.seed - two.seed ||
    (one.name < two.name ? -1 : one.name > two.name ? 1 : 0)
  );
}

export function turnedSheet(tally: Tally, found: Found[]): string[] {
  const systems = countOf(watchedKey(DETAILS[0]), tally);
  const rows = DETAILS.flatMap((detail) => [
    {
      id: turnedKey(detail),
      says: `Bodies whose state of a step, laid, frozen through, flooded or open, differs from both its neighbours at two steps in a row, at detail ${detail}.`,
    },
    ...CAUSES.map((cause) => ({
      id: spikedKey(cause, detail),
      says: `Bodies with a step after ${SPIKE_FROM * 1000} million years more than ${SPIKE_HEAT} K from both its neighbours the same way, ${SAID[cause]}, at detail ${detail}.`,
    })),
  ]);
  const listed = found.filter(({ row }) => LISTED.has(row)).sort(foundOrder);
  return [
    `Turns: the past each solid body of the first ${systems} systems keeps (\`vent.past\`), at each detail above, read step by step (issue #530). A body counts once in a row. Those of the turned rows and of the spikes for another cause are named below with the steps that put them there, the first shown with its neighbours. \`docs/held.json\` in \`packages/nature\` holds the counts of turns, of spikes for another cause and of issue #45 above; a count over the one held fails the census.`,
    "",
    "| Row | Number | What is counted |",
    "| --- | ---: | --- |",
    ...rows.map(({ id, says }) => `| \`${id}\` | ${countOf(id, tally)} | ${says} |`),
    "",
    ...(listed.length === 0 ? [] : [...listed.map(({ row, line }) => `- \`${row}\`: ${line}`), ""]),
  ];
}
