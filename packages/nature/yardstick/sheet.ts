import {
  BY_MASS,
  CHAMAELEON,
  DUSTY,
  DUSTY_SUNS,
  FEEDING,
  HOT,
  KIN,
  type Lit,
  MEGAYEAR,
  type Region,
  readIn,
  STARS,
  type Standing,
} from "./regions.ts";
import { type Found, factorOf, type Share, whereAt, whereOver } from "./verdict.ts";

interface Draw {
  light: Lit;
  age: number;
  suns: [number, number];
  count: number;
}

export interface Ask {
  id: string;
  group: string;
  region: Region;
  suns: [number, number];
  ages: [number, number];
  theirs: Share;
  count: number;
  of: (star: Standing) => boolean;
  hits: (star: Standing, age: number) => boolean;
}

export interface Answer {
  at: Found;
  span: Found[];
  until: number | null;
}

const SOUGHT = { steps: 200, each: 0.1 };

export const GROUPS: Record<string, string> = {
  feeds:
    "Stars that take in gas (Mohanty and others 2005, their section 5.4; sigma Orionis and 25 Orionis by Fedele and others 2010, their table 2; Trumpler 37 by Sicilia-Aguilar and others 2005, their section 3.4)",
  warm: "Stars with warm dust, seen under 10 µm (Ribas and others 2015, their table A.1)",
  cool: "Stars with dust seen at 24 µm (Ribas and others 2015, their table A.1)",
  mass: "Stars with a disk by their mass (Luhman and others 2008, their table 10)",
  close:
    "Pairs of 3 to 40 AU with a disk (Kraus and others 2012, their section 4, and section 5 for the 3)",
  lone: "Lone stars with a disk (Kraus and others 2012, their section 4)",
  cluster:
    "Stars with hot dust (Haisch and others 2001, their table 1), the Trapezium born and lit as Winter and others (2019) tell its cluster",
};

const every = () => true;
const kept = (star: Standing, age: number) => star.at(age).kept;
const cool = (star: Standing, age: number) => star.at(age).cool;

const named = (...parts: (string | number)[]) => parts.join("-").toLowerCase().replaceAll(" ", "-");

export const ASKS: Ask[] = [
  ...FEEDING.flatMap(({ region, counted }) =>
    counted.map(({ suns, ages, over, ...theirs }) => ({
      id: named("feeds", region.name, suns[0]),
      group: "feeds",
      region,
      suns,
      ages,
      theirs,
      count: STARS,
      of: every,
      hits: (star: Standing, age: number) =>
        star.at(age).fed > over(star.suns, (age - star.born) * MEGAYEAR),
    })),
  ),
  ...DUSTY.map(({ region, ages, warm }) => ({
    id: named("warm", region.name),
    group: "warm",
    region,
    suns: DUSTY_SUNS.warm,
    ages,
    theirs: warm,
    count: STARS,
    of: every,
    hits: kept,
  })),
  ...DUSTY.flatMap(({ region, ages, cool: theirs }) =>
    theirs === undefined
      ? []
      : [
          {
            id: named("cool", region.name),
            group: "cool",
            region,
            suns: DUSTY_SUNS.cool,
            ages,
            theirs,
            count: STARS,
            of: every,
            hits: cool,
          },
        ],
  ),
  ...BY_MASS.map(({ suns, ages, ...theirs }) => ({
    id: named("mass", CHAMAELEON.name, suns[0]),
    group: "mass",
    region: CHAMAELEON,
    suns,
    ages,
    theirs,
    count: STARS,
    of: every,
    hits: cool,
  })),
  ...(["close", "lone"] as const).map((group) => ({
    id: named(group, KIN.region.name),
    group,
    region: KIN.region,
    suns: KIN.suns,
    ages: KIN.ages,
    theirs: KIN[group],
    count: KIN.count,
    of: ({ apart }: Standing) =>
      group === "lone" ? apart === 0 : apart >= KIN.from && apart < KIN.within,
    hits: cool,
  })),
  ...HOT.map(({ region, counted: { suns, ages, ...theirs } }) => ({
    id: named("cluster", region.name),
    group: "cluster",
    region,
    suns,
    ages,
    theirs,
    count: STARS,
    of: every,
    hits: kept,
  })),
];

const drawOf = ({ region, suns, count }: Ask): Draw => ({
  light: region.light,
  age: region.age,
  suns,
  count,
});
const keyOf = (ask: Ask) => JSON.stringify(drawOf(ask));

export const DRAWS = [...new Set(ASKS.map(keyOf))];

function untilOf(foundAt: (when: number) => Found, { share }: Share): number | null {
  for (let step = SOUGHT.steps; step > 0; step--) {
    const { hits, count } = foundAt(step * SOUGHT.each);
    if (hits >= share * count) {
      return step * SOUGHT.each;
    }
  }
  return null;
}

export function answersOf(draw: string): [number, Answer][] {
  const { light, age, suns, count }: Draw = JSON.parse(draw);
  const spans = ASKS.filter((ask) => keyOf(ask) === draw).flatMap(({ ages }) => ages);
  const steps = Array.from({ length: SOUGHT.steps }, (_, step) => (step + 1) * SOUGHT.each);
  const stars = readIn(light, age, suns, count, [age, ...spans, ...steps]);
  return ASKS.flatMap((ask, index): [number, Answer][] => {
    if (keyOf(ask) !== draw) {
      return [];
    }
    const asked = stars.filter(ask.of);
    const foundAt = (when: number): Found => {
      const there = asked.filter(({ born }) => born <= when);
      const hits = there.filter((star) => ask.hits(star, when)).length;
      return { age: when, hits, count: there.length };
    };
    const [young, old] = ask.ages;
    const inner = age > young && age < old ? [foundAt(age)] : [];
    const span = [foundAt(young), ...inner, foundAt(old)];
    return [[index, { at: foundAt(age), span, until: untilOf(foundAt, ask.theirs) }]];
  });
}

const shareOf = ({ hits, count }: Found) => (hits / count).toFixed(2);
const errorOf = ({ error, up }: Share) =>
  up === undefined ? `± ${error.toFixed(2)}` : `(+${up.toFixed(2)}/−${error.toFixed(2)})`;
const theirsOf = (theirs: Share) =>
  [
    `${theirs.share.toFixed(2)} ${errorOf(theirs)}`,
    ...(theirs.second === undefined
      ? []
      : [`${theirs.second[0].toFixed(2)} ± ${theirs.second[1].toFixed(2)}`]),
  ].join(" or ");
const factorShown = (found: Found, theirs: Share) => factorOf(found, theirs).toFixed(2);

function lightShown(light: Lit): string {
  if (light === null) {
    return "as drawn";
  }
  if (typeof light === "number") {
    return `${light}`;
  }
  return "births" in light ? "by its history" : `${light.middle} (${light.low} to ${light.high})`;
}

function lineOf({ id, region, suns, ages, theirs }: Ask, { at, span, until }: Answer): string {
  const [young, old] = [span[0], span[span.length - 1]];
  return `| ${[
    `\`${id}\``,
    region.name,
    suns.join(" to "),
    lightShown(region.light),
    region.age,
    shareOf(at),
    ages.join(" to "),
    `${shareOf(young)} to ${shareOf(old)}`,
    theirsOf(theirs),
    factorShown(at, theirs),
    `${factorShown(young, theirs)} to ${factorShown(old, theirs)}`,
    until === null ? "never" : until.toFixed(1),
    whereAt(at, theirs),
    whereOver(span, theirs),
  ].join(" | ")} |`;
}

const HEADS = [
  "| Row | Region | Suns | Light, Habing | Age read | Ours there | Ages of the work | Ours over them | Counted | Ours over counted | Over the ages | As many until | At the age read | Over the ages |",
  "| --- | --- | --- | ---: | ---: | ---: | --- | --- | --- | ---: | --- | ---: | --- | --- |",
];

export function linesOf(answers: Map<number, Answer>): string[] {
  return Object.entries(GROUPS).flatMap(([group, title]) => [
    `## ${title}`,
    "",
    ...HEADS,
    ...ASKS.flatMap((ask, index) => {
      const answer = answers.get(index);
      if (ask.group !== group) {
        return [];
      }
      if (answer === undefined) {
        throw new Error(`Nothing was counted for ${ask.region.name}, ${group}.`);
      }
      return [lineOf(ask, answer)];
    }),
    "",
  ]);
}

export function sheetOf(head: string, answers: Map<number, Answer>): string {
  return [
    head,
    "",
    `Each row is ${STARS} stars with their companions, or those asked for among ${KIN.count} in Taurus, drawn and lit as \`docs/nature/disk-regions.md\` tells, laid once and read at every age. Ages are in million years. A share is within when it is between half and twice the count or inside its error, near when it is beyond by no more than twice the errors of both, and else out. Over the ages of the work the best verdict stands, and it is within where ours pass through the bound between two of them, so a wide span of ages says little: the column As many until gives the last age at which ours are as many as counted. A count of none is out only when three would be too few.`,
    "",
    ...linesOf(answers),
  ]
    .join("\n")
    .trimEnd()
    .concat("\n");
}
