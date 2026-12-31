import { foundOf, type Host, hostOf, type Looked, SUN } from "../forming/seen.ts";
import { FEW } from "../forming/sure.ts";
import { DAY, EARTH_RADIUS, GRAVITY, SUN_MASS, SUN_RADIUS, YEAR } from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import type { Standing } from "./regions.ts";
import { type Found, type Ours, type Where, type Whole, whereIs, whereOver } from "./verdict.ts";

export type Body = Pick<Looked, "orbit" | "stretch" | "tilt" | "node"> & { radius: number };

export interface Tallied {
  iron: number;
  risen: number[];
  sized: number[];
  large: number[];
  crossed: { over: number; under: number; wide: number };
}

export interface Task {
  suns: number;
  from: number;
  to: number;
}

export interface Answered {
  id: string;
  what: string;
  theirs: Whole;
  ours: Ours;
  where: Where;
}

interface Span {
  days: [number, number];
  sizes: [number, number];
}

interface Rise extends Span {
  what: string;
  power: [number, number];
}

export const OLD = {
  id: "old-disks",
  light: null,
  suns: [0.7, 1.3] as [number, number],
  age: 16,
  ages: [8, 18] as [number, number],
  count: 2000,
  theirs: { share: 0.044, error: 0.009, up: 0.016 },
};
const RISES: Rise[] = [
  {
    what: "of 1 to 1.7 Earth radii at 1 to 10 days",
    days: [1, 10],
    sizes: [1, 1.7],
    power: [0.6, 0.2],
  },
  {
    what: "of 1 to 1.7 Earth radii at 10 to 100 days",
    days: [10, 100],
    sizes: [1, 1.7],
    power: [-0.3, 0.2],
  },
  {
    what: "of 1.7 to 4 Earth radii at 1 to 10 days",
    days: [1, 10],
    sizes: [1.7, 4],
    power: [1.6, 0.3],
  },
  {
    what: "of 1.7 to 4 Earth radii at 10 to 100 days",
    days: [10, 100],
    sizes: [1.7, 4],
    power: [0.5, 0.2],
  },
];
const IRON_WITHIN = 0.4;
const POWERS = { most: 20, halvings: 60 };
const RED: { suns: number[]; spans: Span[]; theirs: Whole } = {
  suns: [0.4, 0.6],
  spans: [
    { days: [0.5, 50], sizes: [1.5, 2] },
    { days: [0.5, 50], sizes: [1, 1.5] },
  ],
  theirs: { value: 0.82, low: 0.68, high: 0.96 },
};
const LARGE: (Span & { theirs: Whole })[] = [
  { days: [8, 32], sizes: [4, 8], theirs: { value: 0.012, low: 0.0085, high: 0.0171 } },
  { days: [32, 128], sizes: [4, 8], theirs: { value: 0.0292, low: 0.0211, high: 0.0377 } },
];
const CROSSING = {
  looks: 500,
  salt: 0x3c6ef372,
  span: (16 / 12) * YEAR,
  near: 0.1,
  within: 0.3,
  uneven: { value: 0.187, low: 0.15, high: 0.224 },
  wide: { value: 0.264, low: 0.248, high: 0.28 },
};
const OWN = { from: 10_000, suns: 2000, red: 400, part: 50 };

export const TASKS: Task[] = [
  { suns: 1, count: OWN.suns },
  ...RED.suns.map((suns) => ({ suns, count: OWN.red })),
].flatMap(({ suns, count }) =>
  Array.from({ length: Math.ceil(count / OWN.part) }, (_, part) => ({
    suns,
    from: OWN.from + part * OWN.part,
    to: OWN.from + Math.min(count, (part + 1) * OWN.part),
  })),
);

const periodOf = (orbit: number, star: number) =>
  2 * Math.PI * Math.sqrt(orbit ** 3 / (GRAVITY * star));

const inside = (value: number, [least, most]: [number, number]) => value >= least && value < most;

export function crossedOf(bodies: Body[], seed: number): Tallied["crossed"] {
  const random = createRandom((seed + 1) ^ CROSSING.salt);
  const placed = bodies.map(({ orbit, stretch, tilt, node, radius }) => {
    const turn = node ?? 2 * Math.PI * random.next();
    const swung = 1 + stretch * Math.sin(2 * Math.PI * random.next());
    return {
      orbit,
      radius,
      period: periodOf(orbit, SUN_MASS),
      normal: [Math.sin(tilt) * Math.sin(turn), -Math.sin(tilt) * Math.cos(turn), Math.cos(tilt)],
      nearing: (1 - stretch ** 2) / swung,
      pace: Math.sqrt(1 - stretch ** 2) / swung,
    };
  });
  const tally = { over: 0, under: 0, wide: 0 };
  for (let look = 0; look < CROSSING.looks; look++) {
    const z = 2 * random.next() - 1;
    const turn = 2 * Math.PI * random.next();
    const side = Math.sqrt(1 - z * z);
    const view = [side * Math.cos(turn), side * Math.sin(turn), z];
    const seen = placed
      .flatMap(({ orbit, radius, period, normal, nearing, pace }) => {
        const along = Math.abs(normal.reduce((sum, part, at) => sum + part * view[at], 0));
        const offset = (orbit * along * nearing) / SUN_RADIUS;
        if (offset >= 1) {
          return [];
        }
        const size = radius / SUN_RADIUS;
        const chord = Math.sqrt((1 + size) ** 2 - offset ** 2);
        const chance = foundOf(size ** 2 * Math.sqrt(chord), period, orbit, CROSSING.span);
        return [{ period, chance, lasting: pace * chord }];
      })
      .sort((one, two) => one.period - two.period);
    for (const [at, inner] of seen.entries()) {
      for (const outer of seen.slice(at + 1)) {
        const ratio = Math.log10(inner.lasting / outer.lasting);
        const share = (inner.chance * outer.chance) / CROSSING.looks;
        if (Math.abs(ratio) < CROSSING.within) {
          tally[ratio > 0 ? "over" : "under"] += share;
          tally.wide += Math.abs(ratio) > CROSSING.near ? share : 0;
        }
      }
    }
  }
  return tally;
}

export function talliedOf(iron: number, bodies: Body[], seed: number, host: Host): Tallied {
  const count = ({ days, sizes }: Span) =>
    bodies.filter(
      ({ orbit, radius }) =>
        inside(periodOf(orbit, host.mass) / DAY, days) && inside(radius / EARTH_RADIUS, sizes),
    ).length;
  return {
    iron,
    risen: RISES.map(count),
    sized: RED.spans.map(count),
    large: LARGE.map(count),
    crossed: host === SUN ? crossedOf(bodies, seed) : { over: 0, under: 0, wide: 0 },
  };
}

export const hostNamed = (suns: number): Host => (suns === 1 ? SUN : hostOf(suns, OWN.red));

export function powerOf(irons: number[], counts: number[]): { power: number; error: number } {
  const kept = irons.flatMap((iron, at) =>
    Math.abs(iron) <= IRON_WITHIN ? [{ iron, count: counts[at] }] : [],
  );
  const planets = kept.reduce((sum, { count }) => sum + count, 0);
  const wanted = kept.reduce((sum, { iron, count }) => sum + iron * count, 0) / planets;
  const spreadAt = (power: number) => {
    const weights = kept.map(({ iron }) => 10 ** (power * iron));
    const whole = weights.reduce((sum, weight) => sum + weight, 0);
    const middle = kept.reduce((sum, { iron }, at) => sum + iron * weights[at], 0) / whole;
    const width =
      kept.reduce((sum, { iron }, at) => sum + (iron - middle) ** 2 * weights[at], 0) / whole;
    return { middle, width };
  };
  let [low, high] = [-POWERS.most, POWERS.most];
  for (let halving = 0; halving < POWERS.halvings; halving++) {
    const middle = (low + high) / 2;
    if (spreadAt(middle).middle < wanted) {
      low = middle;
    } else {
      high = middle;
    }
  }
  const power = (low + high) / 2;
  return { power, error: 1 / (Math.LN10 * Math.sqrt(planets * spreadAt(power).width)) };
}

const answered = (id: string, what: string, theirs: Whole, ours: Ours): Answered => ({
  id,
  what,
  theirs,
  ours,
  where: whereIs(ours, theirs),
});

const NONE: Ours = { value: 0, scatter: 0 };

const summed = (counts: number[]) => counts.reduce((sum, count) => sum + count, 0);

function rateOf(count: number, disks: number): Ours {
  return {
    value: count / disks,
    scatter: count > 0 ? 1 / Math.sqrt(count) : 0,
    few: FEW / disks,
  };
}

export function oldOf(stars: Standing[]): Answered {
  const { id, age, ages, theirs } = OLD;
  const foundAt = (when: number): Found => ({
    age: when,
    hits: stars.filter((star) => star.at(when).kept).length,
    count: stars.length,
  });
  const { hits, count } = foundAt(age);
  const [young, old] = ages;
  return {
    id,
    what: `stars of ${OLD.suns.join(" to ")} Suns with warm dust at ${age} million years, judged over ${ages.join(" to ")}`,
    theirs: {
      value: theirs.share,
      low: theirs.share - theirs.error,
      high: theirs.share + theirs.up,
    },
    ours: rateOf(hits, count),
    where: whereOver([young, age, old].map(foundAt), theirs),
  };
}

export function answersIn(told: Map<number, Tallied[]>): Answered[] {
  const suns = told.get(1) ?? [];
  const irons = suns.map(({ iron }) => iron);
  const red = RED.spans.map((_, span) =>
    RED.suns.map((mass) => (told.get(mass) ?? []).map(({ sized }) => sized[span])),
  );
  const [large, small] = red.map((groups) => ({
    count: summed(groups.map(summed)),
    rate: summed(groups.map((counts) => summed(counts) / counts.length)),
  }));
  const [over, under, wide] = (["over", "under", "wide"] as const).map((side) =>
    summed(suns.map(({ crossed }) => crossed[side])),
  );
  const pairs = over + under;
  const spread = 1 / Math.sqrt(pairs);
  return [
    ...RISES.map(({ what, power: [middle, error] }, at) => {
      const counts = suns.map(({ risen }) => risen[at]);
      const { power, error: ours } = powerOf(irons, counts);
      return answered(
        "iron-small",
        `planets ${what}, times as many for ten times the iron`,
        { value: 10 ** middle, low: 10 ** (middle - error), high: 10 ** (middle + error) },
        summed(counts) > 0 ? { value: 10 ** power, scatter: Math.LN10 * ours } : NONE,
      );
    }),
    answered(
      "red-sizes",
      `planets of ${RED.spans[0].sizes.join(" to ")} Earth radii over those of ${RED.spans[1].sizes.join(" to ")} inside 50 days, round stars of ${RED.suns.join(" and ")} Suns`,
      RED.theirs,
      large.count > 0
        ? {
            value: large.rate / small.rate,
            scatter: Math.hypot(1 / Math.sqrt(large.count), 1 / Math.sqrt(small.count)),
          }
        : { ...NONE, few: FEW / small.count },
    ),
    ...LARGE.map(({ days, sizes, theirs }, at) =>
      answered(
        "hsu-4",
        `planets of ${sizes.join(" to ")} Earth radii a star at ${days.join(" to ")} days`,
        theirs,
        rateOf(summed(suns.map((one) => one.large[at])), suns.length),
      ),
    ),
    answered(
      "leans",
      "pairs whose inner planet takes longer to cross for its orbit, less those whose outer does, over both",
      CROSSING.uneven,
      { value: (over - under) / pairs, scatter: spread / Math.abs((over - under) / pairs) },
    ),
    answered(
      "leans",
      `pairs whose two times part by over ${CROSSING.near} of a power of ten`,
      CROSSING.wide,
      { value: wide / pairs, scatter: 1 / Math.sqrt(wide) },
    ),
  ];
}

const figure = (value: number) => String(Number(value.toPrecision(3)));

export function sealedSheet(head: string, answers: Answered[]): string {
  return [
    head,
    "",
    "| Row | What is counted | Theirs | Ours | Ours over theirs | Verdict |",
    "| --- | --- | --- | --- | ---: | --- |",
    ...answers.map(
      ({ id, what, theirs: { value, low, high }, ours, where }) =>
        `| \`${id}\` | ${what} | ${figure(value)} (${figure(low)} to ${figure(high)}) | ${figure(ours.value)} ± ${figure(ours.scatter * Math.abs(ours.value))} | ${figure(ours.value / value)} | ${where} |`,
    ),
    "",
  ].join("\n");
}

export const sealedLine = (shown: string, answers: Answered[]): string =>
  `${shown}: ${answers.length} held-out rows`;
