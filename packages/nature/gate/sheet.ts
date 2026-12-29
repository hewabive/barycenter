import {
  type Bound,
  type Cell,
  type Golden,
  MEASURES,
  type Measure,
  TOLERANCE,
  WARM_NEAR,
} from "./compare.ts";

export interface Grouped {
  group: string;
  rows: Golden;
  bounds: ReadonlyMap<string, Bound[]>;
}

export interface Checked {
  current: boolean;
  told: string[];
}

const PERCENT = 100;
const TOLD_MOST = 20;

const SAYS: Record<string, string> = {
  measured:
    "Rocky planets measured around red dwarfs, each laid alone by `probeOf` at the mass, star, age and light its papers give, held to its star, with the seed of the gate and the share of its mass in water after its name, read at that age. Its water is not known, so a planet measured bare is bare from at least one of these waters: each row that meets the bound carries it, and the others are guards held at the air they give. Nor is the luck of its star, that of its first day: the rows `LTT 1445Ab fast` lay the same planet round a star of luck 0.25, where the others have the middle star.",
  solar:
    "The Earth of the stub, and bodies laid alone by `probeOf` around a Sun at 4.567 billion years under the light of their own orbit: an Earth of 4.12 oceans and no life, Mars with the oceans after its name, a cold world of the mass and light of Mars with several times its water, whose heat no published work gives and no bound holds, Mercury and the Moon with the share of their mass in water after theirs, Ganymede under the light of the Earth and under its own, Europa and Titan.",
  venus:
    "A Venus of 0.815 Earths under 1.91 times the light of the Earth at 4.567 billion years, made with the oceans of the Earth after its name, of which its core keeps about half, as the bounds of the free rows say, turning once in a day (free). Venus as measured is reached from at least one water inside the range published runs reach it from: each free row that meets it carries it, or the one marked missed where none does, and the others are guards held at the oxygen they give.",
  twins:
    "Bodies of made systems at a threshold, laid alone by `probeOf` with all their system gave them, at their own age or at the age after the name in billions of years.",
  made: "The Solar System of the runs R0 and `tuned` (`docs/nature/solar-system.md`), told and laid as one given system, each body read at 4.567 billion years.",
  hash: "Digests: of the bodies of 400 systems sketched, of 60 systems surveyed at three ages and around three stars, and of `packages/nature/src/solar.ts`.",
};

const UNITS: Record<Measure, string> = {
  heat: "K",
  air: "bar",
  nitrogen: "bar",
  dioxide: "bar",
  oxygen: "bar",
  steam: "bar",
  open: "of the face",
  ice: "of the face",
  methane: "bar",
  period: "million years",
  warm: "of the time",
  froze: "bar",
  thawed: "bar",
};

export function headOf(golden: string, rows: string): string {
  const heat = TOLERANCE.heat * PERCENT;
  return (
    `Made by \`pnpm gate --sheet\` from \`packages/nature/gate/golden.json\` ${golden} and ` +
    `\`packages/nature/gate/rows.ts\` ${rows}, laying no body: each row as \`pnpm gate --accept\` ` +
    `last kept it, which a passing \`pnpm gate\` holds within ${heat} percent in heat and a factor ` +
    `of ${TOLERANCE.factor} in every other measure, and the bounds of \`rows.ts\` with their sources ` +
    "and issues, one the model does not meet marked missed. Heat in K; air in bar, and nitrogen, dioxide, oxygen, steam and methane as " +
    "partial pressures in bar; open sea and ice as shares of the face. A body that freezes and thaws " +
    "by turns is told by its turns and not by the state of its hour: their period in million years, held " +
    `within the same factor, the share of its last turns with open water, held within ${WARM_NEAR}, and ` +
    "the carbon dioxide in bar at which it froze and at which it thawed."
  );
}

function boundText({ of, least, most, source, issue, missed }: Bound): string {
  const unit = UNITS[of];
  const span =
    least === undefined
      ? `at most ${most} ${unit}`
      : most === undefined
        ? `${least} ${unit} or more`
        : `${least} to ${most} ${unit}`;
  const told = [
    source,
    ...(issue === undefined ? [] : [issue]),
    ...(missed === undefined ? [] : [`missed, ${missed}`]),
  ];
  return `${of} ${span} (${told.join(", ")})`;
}

function table({ group, rows, bounds }: Grouped): string[] {
  if (group === "hash") {
    return [
      "| Row | Digest |",
      "| --- | --- |",
      ...Object.entries(rows).map(([name, [digest]]) => `| ${name} | ${digest} |`),
    ];
  }
  const cells = ([kind, ...row]: Cell[]) =>
    [kind, ...MEASURES.map((_, at) => row[at] ?? "")].map(String).join(" | ");
  return [
    `| Row | kind | ${MEASURES.join(" | ")} | Bounds |`,
    `| --- | --- | ${MEASURES.map(() => "---:").join(" | ")} | --- |`,
    ...Object.entries(rows).map(([name, row]) => {
      const said = (bounds.get(name) ?? []).map(boundText).join("; ");
      return `| ${name} | ${cells(row)} | ${said} |`;
    }),
  ];
}

export function sheetOf(head: string, groups: Grouped[]): string {
  const parts = groups.flatMap((grouped) => [
    `## ${grouped.group}`,
    "",
    SAYS[grouped.group] ?? "",
    "",
    ...table(grouped),
    "",
  ]);
  return [head, "", ...parts].join("\n");
}

export function checkedOf(shown: string, has: string | null, want: string): Checked {
  if (has === want) {
    return {
      current: true,
      told: [`${shown} holds the rows of the present golden file and bounds.`],
    };
  }
  if (has === null) {
    return { current: false, told: [`${shown} is missing; pnpm gate --sheet writes it.`] };
  }
  const [was, now] = [has, want].map((text) => text.split("\n"));
  const lines = [
    ...was.filter((line) => !now.includes(line)).map((line) => `  has:  ${line}`),
    ...now.filter((line) => !was.includes(line)).map((line) => `  want: ${line}`),
  ];
  const more = lines.length - TOLD_MOST;
  return {
    current: false,
    told: [
      `${shown} is not what the present golden file and bounds make; pnpm gate --sheet writes it.`,
      ...lines.slice(0, TOLD_MOST),
      ...(more > 0 ? [`  and ${more} more lines`] : []),
    ],
  };
}
