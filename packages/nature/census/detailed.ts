import { countOf, type Tally } from "./rows.ts";
import {
  APART_AIR,
  APART_HEAT,
  DETAILS,
  OXYGEN_LEAST,
  SETTLING,
  type Sets,
  UNSETTLED_HEAT,
} from "./settled.ts";

const [FIRST, SECOND, THIRD] = DETAILS;
const BAR = 1e5;

const SAID = {
  bodies: [
    null,
    `Solid bodies found by their name in their system at detail ${FIRST} and at ${SECOND}.`,
  ],
  lone: [null, `Solid bodies found at detail ${FIRST} or at ${SECOND} but not at both.`],
  heat: [
    "bodies",
    `Those whose heat differs by more than ${APART_HEAT} K between detail ${FIRST} and ${SECOND}.`,
  ],
  class: ["bodies", `Those of another class at detail ${SECOND} than at ${FIRST}.`],
  life: ["bodies", `Those that hold life at detail ${FIRST} or at ${SECOND} but not at both.`],
  oxygen: [
    "bodies",
    `Those whose oxygen differs by more than a factor of ${APART_AIR} between detail ${FIRST} and ${SECOND}, less than ${OXYGEN_LEAST / BAR} bar counting as that.`,
  ],
  unsettled: [
    "bodies",
    `Those whose heat at detail ${THIRD} is more than ${UNSETTLED_HEAT} K from that at ${SECOND} and further from it than ${SETTLING} of the gap between ${FIRST} and ${SECOND}, or whose class at ${THIRD} is not that at ${SECOND}, or that are not found at ${THIRD}.`,
  ],
} as const;

type Counted = keyof typeof SAID;

export const detailKey = (counted: Counted | "systems") => `detail-${counted}`;

export function settledEmpty(): Tally {
  return Object.fromEntries(
    ["systems", ...Object.keys(SAID)].map((counted) => [detailKey(counted as Counted), 0]),
  );
}

export function settledCount(sets: Sets, tally: Tally): void {
  tally[detailKey("systems")] += 1;
  for (const counted of Object.keys(SAID) as Counted[]) {
    tally[detailKey(counted)] += sets[counted]?.size ?? 0;
  }
}

export function settledSheet(tally: Tally): string[] {
  return [
    `Detail: the solid bodies of the first ${countOf(detailKey("systems"), tally)} systems, each made again at details ${SECOND} and ${THIRD} right after detail ${FIRST}, its answer at each read by the name of the body (issue #45). An answer that hangs on the length of a step is a fault of the model.`,
    "",
    "| Row | Number | Of | What is counted |",
    "| --- | ---: | ---: | --- |",
    ...(Object.keys(SAID) as Counted[]).map((counted) => {
      const [of, says] = SAID[counted];
      const base = of === null ? "" : `${countOf(detailKey(of), tally)} \`${detailKey(of)}\``;
      return `| \`${detailKey(counted)}\` | ${countOf(detailKey(counted), tally)} | ${base} | ${says} |`;
    }),
    "",
  ];
}
