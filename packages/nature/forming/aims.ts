import { createRandom } from "../src/random.ts";
import {
  DRAWS,
  deviationOf,
  drawnOf,
  type Row,
  rowsOf,
  type Score,
  scoreOf,
  type Target,
  targetsOf,
} from "./rows.ts";
import { type Disk, type Kept, unseen } from "./seen.ts";
import { READINGS, type StarRow, starDrawnOf, starJudgedOf } from "./stars.ts";

export interface Around {
  suns: number;
  count: number;
  seed: number;
}

export interface Planet extends Kept {
  light: number;
  water: number;
  fluid: boolean;
}

export interface Grown extends Around {
  iron: number;
  heat: number;
  planets: Planet[];
}

export interface Side {
  rows: Row[];
  drawn: number[][];
}

export interface Moved {
  change: number;
  sigma: number;
  told: "nearer" | "farther" | "same" | "";
}

type Own = Target & { oursOf: (grown: Grown[]) => number };

const ON = "on the shares of";
const SHARES: [number, number][] = [
  [0.2, 0.125],
  [0.4, 0.15],
  [0.6, 0.125],
  [0.8, 0.15],
  [1, 0.3],
  [1.2, 0.15],
];
const SUN_LIKE = [0.8, 1, 1.2];
const RED = [0.4, 0.6];
const SUN_ROWS = /^(hsu-|valley$|hot$|giants-)/;
const STAR_ROWS = /^(mulders|dressing|hardegree$|johnson-\d|mass-|grether)/;
const ORDER = [
  /^zone/,
  /^hsu-/,
  /^mulders/,
  /^valley$/,
  /^(dressing|hardegree)/,
  /^(hot$|johnson)/,
  /^mass-/,
  /^giants-/,
  /^water-/,
  /^grether/,
];
const HEAT = 5780;
const EDGES = {
  bryson: [
    [1.107, 1.332e-4, 1.58e-8, -8.308e-12, -1.931e-15],
    [0.356, 6.171e-5, 1.698e-9, -3.198e-12, -5.575e-16],
  ],
  dressing: [
    [1.014, 8.1774e-5, 1.7063e-9, -4.3241e-12, -6.6462e-16],
    [0.3438, 5.8942e-5, 1.6558e-9, -3.0045e-12, -5.2983e-16],
  ],
};
const BRYSON = { heats: [4800, 6300], sizes: [0.5, 1.5], rates: [0.37, 0.6], span: [0.16, 1.5] };
const DRESSING = { sizes: [1, 1.5], rate: 0.16, span: [0.09, 0.33] };
const COLD = { reach: [4, 8], least: 0.01 };
const WARM = { reach: [0.5, 1.5], masses: [0.1, 10], most: 0.1 };
const DRY = [0, 0.1] as [number, number];
const NOISE = 2;

const sum = (values: number[]) => values.reduce((whole, value) => whole + value, 0);
const mean = (values: number[]) => (values.length > 0 ? sum(values) / values.length : Number.NaN);
const within = (value: number, [least, most]: number[]) => value >= least && value < most;

const edgeOf = (terms: number[], heat: number) =>
  terms.reduceRight((whole, term) => whole * (heat - HEAT) + term, 0);

function countedIn(
  grown: Grown[],
  suns: number[],
  edges: number[][],
  sizes: number[],
  heats = [0, Number.POSITIVE_INFINITY],
): number {
  const stars = grown.filter((one) => suns.includes(one.suns) && within(one.heat, heats));
  return mean(
    stars.map(
      ({ planets, heat }) =>
        planets.filter(
          ({ light, size }) =>
            light <= edgeOf(edges[0], heat) &&
            light >= edgeOf(edges[1], heat) &&
            within(size, sizes),
        ).length,
    ),
  );
}

function sharedBy(
  grown: Grown[],
  among: (planet: Planet) => boolean,
  test: (planet: Planet) => boolean,
): number {
  const planets = grown
    .filter(({ suns }) => SUN_LIKE.includes(suns))
    .flatMap(({ planets: own }) => own.filter(among));
  return mean(planets.map((planet) => (test(planet) ? 1 : 0)));
}

const OWN: Own[] = [
  {
    id: "zone",
    theirs: mean(BRYSON.rates),
    shown: BRYSON.rates.join(" to "),
    bound: BRYSON.rates as [number, number],
    error: {
      down: Math.log(BRYSON.rates[0] / BRYSON.span[0]),
      up: Math.log(BRYSON.span[1] / BRYSON.rates[1]),
      from: "Bryson and others 2021, table 3",
    },
    issues: { module: { low: 389 } },
    says: `planets of 0.5 to 1.5 Earth radii a star of 4800 to 6300 K in the zone of an Earth of Kopparapu and others 2014, ${ON} 0.8, 1 and 1.2 Suns, as Bryson and others 2021 count them between their two bounds`,
    oursOf: (grown) => countedIn(grown, SUN_LIKE, EDGES.bryson, BRYSON.sizes, BRYSON.heats),
  },
  {
    id: "zone-red",
    theirs: DRESSING.rate,
    shown: String(DRESSING.rate),
    bound: [DRESSING.rate / 2, DRESSING.rate * 2],
    error: {
      down: Math.log(DRESSING.rate / DRESSING.span[0]),
      up: Math.log(DRESSING.span[1] / DRESSING.rate),
      from: "Dressing and Charbonneau 2015, table 8",
    },
    issues: { module: { low: 389 } },
    says: `planets of 1 to 1.5 Earth radii an M dwarf between the moist and the maximum greenhouse of Kopparapu and others 2013, ${ON} 0.4 and 0.6 Suns, as Dressing and Charbonneau 2015 count them`,
    oursOf: (grown) => countedIn(grown, RED, EDGES.dressing, DRESSING.sizes),
  },
  {
    id: "water-none-4-8",
    theirs: 0,
    shown: "0",
    bound: DRY,
    error: null,
    issues: { module: { high: 210 } },
    says: `planets at 4 to 8 AU with under a hundredth of water in their solids, ${ON} 0.8, 1 and 1.2 Suns; no survey counts them, the large moons of Jupiter past Europa are half ice; the bound is chosen`,
    oursOf: (grown) =>
      sharedBy(
        grown,
        ({ orbit }) => within(orbit, COLD.reach),
        ({ water }) => water < COLD.least,
      ),
  },
  {
    id: "water-much-0.5-1.5",
    theirs: 0,
    shown: "0",
    bound: DRY,
    error: null,
    issues: { module: { high: 210 } },
    says: `planets of 0.1 to 10 Earths without an envelope at 0.5 to 1.5 AU with over a tenth of water, ${ON} 0.8, 1 and 1.2 Suns; no survey counts them, Venus, the Earth and Mars hold under a hundredth; the bound is chosen`,
    oursOf: (grown) =>
      sharedBy(
        grown,
        ({ orbit, mass, fluid }) =>
          !fluid && within(orbit, WARM.reach) && within(mass, WARM.masses),
        ({ water }) => water > WARM.most,
      ),
  },
];

export function aroundOf(disks: number): Around[] {
  return SHARES.flatMap(([suns, share]) => {
    const count = Math.max(1, Math.round(share * disks));
    return Array.from({ length: count }, (_, seed) => ({ suns, count, seed }));
  });
}

function diskOf({ iron, planets }: Grown): Disk {
  return {
    iron,
    cost: 0,
    formed: [],
    fell: 0,
    bodies: planets,
    ejected: [],
    fallen: [],
    drawn: [],
    joined: 0,
    events: 0,
    unsettled: 0,
    excess: 0,
    cut: false,
    crossed: undefined,
    chain: undefined,
    broken: undefined,
    seen: { ...unseen(), leans: planets.map(() => 1) },
  };
}

function ownDrawnOf(grown: Grown[]): number[][] {
  const stars = SHARES.map(([suns]) => grown.filter((one) => one.suns === suns));
  const random = createRandom(1);
  return Array.from({ length: DRAWS }, () => {
    const picked = stars.flatMap((some) =>
      some.map(() => some[Math.floor(random.next() * some.length)]),
    );
    return OWN.map(({ oursOf }) => oursOf(picked));
  });
}

const placeOf = ({ id }: Row) => ORDER.findIndex((name) => name.test(id));

export function sideOf(grown: Grown[]): Side {
  const disksOf = (suns: number) => grown.filter((one) => one.suns === suns).map(diskOf);
  const sunny = disksOf(1);
  const made = READINGS.map(({ suns, stage }) => (stage === undefined ? disksOf(suns) : []));
  const read = ({ covers }: StarRow) =>
    covers.every((reading) => made[READINGS.indexOf(reading)].length > 0);
  const starred = starDrawnOf(made, 0, DRAWS);
  const parts: { rows: Row[]; drawn: number[][]; kept: (row: Row) => boolean }[] = [
    {
      rows: OWN.map((target) => ({ ...target, ours: target.oursOf(grown) })),
      drawn: ownDrawnOf(grown),
      kept: () => true,
    },
    {
      rows: rowsOf(sunny, targetsOf(sunny.map(({ iron }) => iron))),
      drawn: drawnOf(sunny, 0, DRAWS),
      kept: ({ id }) => SUN_ROWS.test(id),
    },
    {
      rows: starJudgedOf(made, "module", starred).rows,
      drawn: starred,
      kept: (row) => STAR_ROWS.test(row.id) && read(row as StarRow),
    },
  ];
  const all = parts.flatMap(({ rows, drawn, kept }) =>
    rows.flatMap((row, at) => (kept(row) ? [{ row, drawn: drawn.map((ours) => ours[at]) }] : [])),
  );
  const sorted = all.sort((one, two) => placeOf(one.row) - placeOf(two.row));
  return { rows: sorted.map(({ row }) => row), drawn: sorted.map(({ drawn }) => drawn) };
}

const awayOf = (row: Row, ours: number) =>
  row.theirs > 0 ? scoreOf([{ ...row, ours }]).miss : ours;

export function movedOf(now: Side, base: Side): Moved[] {
  return now.rows.map((row, at) => {
    const past = base.rows[at];
    if (Object.is(row.ours, past.ours)) {
      return { change: 0, sigma: 0, told: "same" };
    }
    const away = awayOf(row, row.ours) - awayOf(past, past.ours);
    const noise = deviationOf(
      now.drawn[at].map((ours, draw) => awayOf(row, ours) - awayOf(past, base.drawn[at][draw])),
    );
    return {
      change: row.ours - past.ours,
      sigma: deviationOf(now.drawn[at].map((ours, draw) => ours - base.drawn[at][draw])),
      told: Math.abs(away) > NOISE * noise ? (away < 0 ? "nearer" : "farther") : "",
    };
  });
}

export function scoresOf({ rows, drawn }: Side): { score: Score; draws: Score[] } {
  const judged = rows.flatMap((row, at) =>
    row.theirs > 0 && Number.isFinite(row.ours) ? [{ row, drawn: drawn[at] }] : [],
  );
  return {
    score: scoreOf(judged.map(({ row }) => row)),
    draws: Array.from({ length: DRAWS }, (_, draw) =>
      scoreOf(judged.map(({ row, drawn: ours }) => ({ ...row, ours: ours[draw] }))),
    ),
  };
}

export function starLinesOf(grown: Grown[]): string[] {
  return SHARES.map(([suns]) => {
    const stars = grown.filter((one) => one.suns === suns);
    const planets = stars.flatMap((one) => one.planets);
    const zoned = (sizes: number[]) => countedIn(stars, [suns], EDGES.bryson, sizes);
    const share = (test: (planet: Planet) => boolean) =>
      `${Math.round(100 * mean(planets.map((planet) => (test(planet) ? 1 : 0))))} %`;
    return (
      `${suns} Suns, ${stars.length} disks: ${(planets.length / stars.length).toFixed(1)} planets, ` +
      `${share(({ fluid }) => fluid)} of them in gas, ${share(({ water }) => water > WARM.most)} over a tenth water; ` +
      `in the zone ${zoned(BRYSON.sizes).toFixed(2)} of 0.5 to 1.5 Earth radii, ${zoned([0, Number.POSITIVE_INFINITY]).toFixed(2)} of any size`
    );
  });
}
