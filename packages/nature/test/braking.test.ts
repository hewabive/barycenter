import assert from "node:assert/strict";
import test from "node:test";
import { CORED, letGoOf, startOf, stirringOf, WALKED } from "../src/braking.ts";
import { lifeIn, settledIn } from "../src/metals.ts";
import {
  DAY,
  fastestOf,
  type Gain,
  GIGAYEAR,
  lifeOf,
  SUN_MASS,
  starHeat,
  starTurn,
  turnover,
  YEAR,
} from "../src/physics.ts";

const MEGAYEAR = 1e6 * YEAR;
const SLOW = 0.95;
const MIDDLE = 0.5;
const FAST = 0.05;

const dayOf = (suns: number, age: number, luck = MIDDLE, gains: Gain[] = [], freed?: number) => {
  const [born, time] = [suns * SUN_MASS, age * MEGAYEAR];
  return starTurn(born, time, lifeOf(born, time), luck, gains, undefined, 0, freed) / DAY;
};

const luckAt = (days: number) => {
  let [low, high] = [0, 1];
  for (let halving = 0; halving < 50; halving++) {
    const middle = (low + high) / 2;
    [low, high] = (2 * Math.PI) / startOf(middle) / DAY < days ? [middle, high] : [low, middle];
  }
  return low;
};

const COOL = [0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1];
const WARM = [1.05, 1.1, 1.15, 1.2, 1.25];

const SEQUENCES: [name: string, age: number, from: number, days: number[]][] = [
  ["Pleiades", 120, 0.8, [7.36, 6.4, 5.43, 4.81, 4.06, 3.27, 2.75, 2.35, 1.94, 1.48]],
  [
    "NGC 3532",
    300,
    0.4,
    [13.79, 13.54, 13.19, 12.79, 12.17, 11.21, 10.15, 9.43, 8.42, 7.57, 6.63, 5.86, 5.0],
  ],
  [
    "M37",
    500,
    0.4,
    [
      15.07, 14.71, 14.16, 13.6, 12.68, 11.48, 10.74, 9.76, 8.75, 7.84, 7.18, 6.58, 5.9, 5.27, 4.68,
      4.09, 3.5, 2.89,
    ],
  ],
  [
    "Praesepe",
    700,
    0.4,
    [
      17.46, 16.41, 15.45, 14.66, 13.6, 12.73, 12.17, 11.61, 10.51, 9.7, 9.07, 8.56, 7.79, 6.95,
      6.05, 5.09, 4.08, 3.0,
    ],
  ],
  [
    "NGC 6811",
    1000,
    0.45,
    [
      15.56, 14.96, 14.4, 13.71, 12.9, 12.15, 11.57, 11.23, 11.23, 11.26, 10.66, 9.62, 8.42, 7.08,
      5.6, 4.01, 2.29,
    ],
  ],
  ["NGC 6819", 2500, 0.8, [22.12, 21.57, 19.22, 17.17, 14.06, 9.78, 6.96, 5.0]],
  [
    "Ruprecht 147",
    2700,
    0.4,
    [
      21.52, 20.42, 19.36, 19.37, 19.46, 21.09, 22.71, 23.34, 23.49, 22.96, 21.68, 19.42, 16.56,
      13.55, 10.42, 7.29,
    ],
  ],
  [
    "M67",
    4000,
    0.4,
    [
      28.27, 26.39, 25.8, 26.01, 26.16, 27.24, 29.19, 30.34, 30.11, 29.02, 27.32, 25.72, 23.97,
      22.32,
    ],
  ],
];

const SPREADS: [age: number, suns: number, slow: number, middle: number, fast: number][] = [
  [2, 1, 11.6, 4.51, 0.732],
  [12, 1, 8.65, 3.11, 0.314],
  [150, 1, 7.52, 4.49, 1.47],
  [551, 1, 8.18, 6.56, 3.78],
  [651, 1, 11.2, 9.36, 4.75],
  [1002, 1, 12.2, 10.8, 9.63],
  [2505, 1, 19.2, 18.3, 17.6],
  [2, 0.75, 13, 5.07, 0.903],
  [12, 0.75, 8.76, 3.62, 0.346],
  [40, 0.75, 7.76, 4.41, 0.312],
  [150, 0.75, 9.33, 5.77, 0.456],
  [551, 0.75, 11.7, 9.05, 5.65],
  [651, 0.75, 14.6, 12.1, 10.3],
  [1002, 0.75, 16.9, 12.4, 10.8],
  [2, 0.5, 15.9, 4.72, 0.852],
  [12, 0.5, 8.59, 2.12, 0.334],
  [40, 0.5, 8.18, 2.25, 0.293],
  [150, 0.5, 9.23, 1.74, 0.295],
  [551, 0.5, 17.6, 9.33, 1.19],
  [651, 0.5, 21.4, 16.2, 1.83],
  [1002, 0.5, 19.3, 15.9, 11.4],
];

type Reading = [sun: number | null, orange: number | null, red: number | null];

const TURNINGS: [name: string, age: number, slow: Reading, middle: Reading, fast: Reading][] = [
  ["h Per", 13, [4.75, 3.93, 4.5], [8.31, 6.33, 11.93], [73.37, 46.99, 58.4]],
  ["NGC 2547", 35, [null, 4.55, 4.77], [null, 5.28, 10.82], [null, 47.31, 45.24]],
  ["IC 2391", 50, [null, 4.38, null], [null, 9.76, null], [null, 98.13, null]],
  ["α Persei", 80, [null, 5.88, null], [null, 14.81, null], [null, 98.41, null]],
  ["Pleiades", 125, [4.92, 3.59, 7.98], [6.29, 4.27, 18.24], [37.99, 61.49, 76.74]],
  ["M 50", 130, [3.38, 3.21, 6.79], [5.17, 4.23, 17.19], [15.41, 43.12, 72.22]],
  ["M 35", 150, [4.39, 3.38, null], [5.05, 4.59, null], [24.3, 59.3, null]],
  ["NGC 2516", 150, [null, null, 5.11], [null, null, 11.52], [null, null, 70.12]],
  ["M 34", 220, [3.68, 2.67, null], [4.64, 3.07, null], [27.02, 21.31, null]],
  ["M 37", 550, [2.95, 2.38, 1.97], [3.26, 2.63, 11.23], [3.75, 3.7, 40.69]],
  ["Praesepe", 580, [2.73, 2.11, 1.39], [2.85, 2.52, 3.28], [2.92, 5.94, 22.03]],
  ["Hyades", 625, [2.44, 2.05, 1.41], [2.62, 2.18, 1.91], [2.91, 2.46, 2.3]],
  ["NGC 6811", 1000, [2.27, null, null], [2.36, null, null], [2.45, null, null]],
];

const EPOCHS = [
  [13, 13],
  [35, 50],
  [80, 80],
  [125, 150],
  [220, 220],
  [550, 625],
  [1000, 1000],
];

const BRAKED = [
  "fast 1 at 220",
  "fast 0.8 at 125",
  "fast 0.8 at 220",
  "fast 0.5 at 125",
  "fast 0.5 at 550",
  "middle 0.5 at 125",
  "slow 0.5 at 125",
];

const APART = [
  "fast 1 at 13",
  "fast 1 at 550",
  "fast 0.8 at 80",
  "middle 0.8 at 80",
  "middle 0.5 at 13",
  "middle 0.5 at 550",
  "slow 0.8 at 80",
];

const rootMean = (gaps: number[]) =>
  Math.sqrt(gaps.reduce((sum, gap) => sum + gap * gap, 0) / gaps.length);

const missesOf = (gaps: { label: string; gap: number }[], close: number) =>
  gaps.filter(({ gap }) => Math.abs(gap) > Math.log(close)).map(({ label }) => label);

const SEQUENCE_MISSES = ["NGC 6819 1", "Ruprecht 147 0.45", "Ruprecht 147 0.5", "M67 0.45"];

const WARM_MISSES = [
  "Pleiades 1.15",
  "Pleiades 1.2",
  "Pleiades 1.25",
  "NGC 6811 1.25",
  "NGC 6819 1.05",
  "NGC 6819 1.1",
  "NGC 6819 1.15",
  "Ruprecht 147 1.15",
];

const SPREAD_MISSES = [
  "middle 0.5 at 12",
  "middle 0.5 at 150",
  "fast 0.75 at 150",
  "fast 0.75 at 651",
  "fast 0.5 at 551",
  "fast 0.5 at 1002",
];

test("the slow sequence of 0.4 to 1.25 Suns brakes as in eight clusters, but for the misses named", () => {
  const luck = luckAt(7.18);
  const gapsOf = (masses: number[]) =>
    SEQUENCES.flatMap(([name, age, from, days]) =>
      days.flatMap((seen, index) => {
        const suns = Number((from + 0.05 * index).toFixed(2));
        return masses.includes(suns)
          ? [
              {
                label: `${name} ${suns}`,
                gap: Math.log(dayOf(suns, age, luck, [], 6.93 * MEGAYEAR) / seen),
              },
            ]
          : [];
      }),
    );
  const [cool, warm] = [gapsOf(COOL), gapsOf(WARM)];
  assert.deepEqual([cool.length, warm.length], [87, 27]);
  const [near, wide] = [cool, warm].map((gaps) => rootMean(gaps.map(({ gap }) => gap)));
  assert.ok(near < 0.1, `0.4 to 1 Suns: ${near}`);
  assert.ok(wide < Math.log(1.5), `over a Sun: ${wide}`);
  assert.deepEqual(missesOf(cool, 1.2), SEQUENCE_MISSES);
  assert.deepEqual(missesOf(warm, 1.5), WARM_MISSES);
});

test("slow, middle and fast starters turn as the 5, 50 and 95 percent of clusters do, but for the misses named", () => {
  const arms = [SLOW, MIDDLE, FAST].map((luck, arm) =>
    SPREADS.map(([age, suns, ...days]) => ({
      label: `${["slow", "middle", "fast"][arm]} ${suns} at ${age}`,
      gap: Math.log(dayOf(suns, age, luck) / days[arm]),
    })),
  );
  const [slow, middle, fast] = arms.map((gaps) => rootMean(gaps.map(({ gap }) => gap)));
  assert.ok(slow < 0.21 && middle < 0.42 && fast < 0.38, `${slow}, ${middle}, ${fast}`);
  assert.deepEqual(missesOf(arms.flat(), 1.5), SPREAD_MISSES);
});

const LIGHT_DISKS = [
  [0.1, 0.89],
  [0.15, 1.23],
  [0.2, 1.85],
  [0.25, 2.26],
  [0.3, 2.69],
];

const LIGHT_SPREADS: [age: number, slow: number, middle: number, fast: number][] = [
  [2, 16.8, 7, 0.78],
  [40, 2.2, 0.88, 0.28],
  [150, 2.2, 0.65, 0.28],
  [551, 15.4, 3.8, 0.55],
  [651, 22.7, 1.6, 0.3],
];

const LIGHT_MISSES = [
  "slow at 40",
  "slow at 150",
  "slow at 551",
  "slow at 651",
  "middle at 40",
  "middle at 150",
  "middle at 651",
  "fast at 150",
  "fast at 551",
];

test("red dwarfs of a quarter of a Sun turn as the 5, 50 and 95 percent of clusters do, but for the misses named", () => {
  const freed = 2.26 * MEGAYEAR;
  const gaps = [SLOW, MIDDLE, FAST].flatMap((luck, arm) =>
    LIGHT_SPREADS.map(([age, ...days]) => ({
      label: `${["slow", "middle", "fast"][arm]} at ${age}`,
      gap: Math.log(dayOf(0.25, age, luck, [], freed) / days[arm]),
    })),
  );
  const wide = rootMean(gaps.map(({ gap }) => gap));
  assert.ok(wide < Math.log(2), `${Math.exp(wide)} times`);
  assert.deepEqual(missesOf(gaps, 1.5), LIGHT_MISSES);
});

test("a red dwarf stirred all through turns slower from four billion years on than one with a core, as Lu and others (2024) find", () => {
  for (const [suns, freed] of LIGHT_DISKS.filter(([suns]) => suns >= 0.2)) {
    for (const [age, days] of [
      [4000, 85],
      [6000, 100],
      [10000, 120],
    ]) {
      const own = dayOf(suns, age, MIDDLE, [], freed * MEGAYEAR);
      assert.ok(Math.abs(Math.log(own / days)) < Math.log(1.35), `${suns} at ${age}: ${own} days`);
      assert.ok(own > 1.5 * dayOf(0.4, age, MIDDLE, [], 3.43 * MEGAYEAR), `${suns} at ${age}`);
    }
  }
});

test("slow, middle and fast stars turn as the clusters of each age do, but for the misses named", async (t) => {
  const sun = (2 * Math.PI) / 2.87e-6 / DAY;
  const arms: [name: string, luck: number, column: 2 | 3 | 4][] = [
    ["fast", 0.1, 4],
    ["middle", 0.5, 3],
    ["slow", 0.75, 2],
  ];
  const gaps = arms.flatMap(([name, luck, column]) =>
    [1, 0.8, 0.5].flatMap((suns, index) =>
      EPOCHS.flatMap(([from, to]) => {
        const apart = TURNINGS.flatMap((row) => {
          const [, age] = row;
          const rate = row[column][index];
          return age >= from && age <= to && rate !== null
            ? [Math.log((dayOf(suns, age, luck) * rate) / sun)]
            : [];
        });
        const mean = apart.reduce((sum, gap) => sum + gap, 0) / apart.length;
        return apart.length > 0 ? [{ label: `${name} ${suns} at ${from}`, gap: mean }] : [];
      }),
    ),
  );
  const missed = missesOf(gaps, 1.5);
  assert.equal(gaps.length, 45);
  assert.deepEqual([...missed].sort(), [...BRAKED, ...APART].sort());
  await t.test(
    "the wind takes no more from a young star than the clusters show",
    { todo: "issue #534: the wind brakes fast young stars too hard" },
    () =>
      assert.deepEqual(
        missed.filter((label) => BRAKED.includes(label)),
        [],
      ),
  );
});

type Seismic = [suns: number, billions: number];

const FIELD_STARS: [
  name: string,
  amp: Seismic,
  basta: Seismic | null,
  metals: number,
  days: number,
][] = [
  ["16 Cyg A", [1.1, 7.07], [1.04, 6.95], 0.09, 23.8],
  ["16 Cyg B", [1.06, 6.82], [0.998, 7.02], 0.05, 23.2],
  ["KIC 3427720", [1.13, 2.23], [1.12, 2.22], -0.03, 13.9],
  ["KIC 3656476", [1.17, 8.13], [1.07, 7.68], 0.25, 31.7],
  ["KIC 5184732", [1.27, 4.17], [1.18, 4.05], 0.38, 19.8],
  ["KIC 6116048", [1.01, 6.23], [1.06, 5.54], -0.24, 17.3],
  ["KIC 6196457", [1.23, 5.51], [1.21, 5.52], 0.17, 16.4],
  ["KIC 6521045", [1.04, 6.24], [1.11, 6.5], 0.02, 25.3],
  ["KIC 7680114", [1.13, 7.19], null, 0.11, 26.3],
  ["KIC 7871531", [0.84, 9.15], [0.84, 10.1], -0.24, 33.7],
  ["KIC 8006161", [1.04, 5.04], [0.948, 5.08], 0.34, 29.8],
  ["KIC 8349582", [1.19, 7.93], [1.07, 8.03], 0.3, 51],
  ["KIC 9098294", [1, 7.28], [1.01, 6.93], -0.13, 19.8],
  ["KIC 9139151", [1.14, 1.71], [1.16, 1.79], 0.11, 11],
  ["KIC 9955598", [0.96, 6.43], [0.89, 6.98], 0.08, 34.7],
  ["KIC 10454113", [1.19, 2.03], [1.15, 2.86], -0.06, 14.6],
  ["KIC 10586004", [1.16, 6.35], [1.18, 6.43], 0.29, 29.8],
  ["KIC 10644253", [1.13, 1.07], [1.16, 1.2], 0.12, 10.91],
  ["KIC 10963065", [1.07, 4.36], [1.09, 4.18], -0.2, 12.4],
  ["KIC 11244118", [1.1, 6.43], [1.13, 6.9], 0.35, 23.2],
  ["KIC 11401755", [1.03, 5.85], [1.06, 7.1], -0.2, 17.2],
];

const FIELD_TODO: Record<string, string> = {
  "KIC 5184732 by AMP": "it turns 1.52 times too slowly: issue #550",
  "KIC 5184732 by BASTA": "it turns a hair over 1.5 times too slowly: issue #550",
  "KIC 6196457 by AMP": "it turns 2.3 times too slowly: issue #550",
  "KIC 6196457 by BASTA": "it turns 2.0 times too slowly: issue #550",
  "KIC 7680114 by AMP": "it turns 1.53 times too slowly: issue #550",
  "KIC 10454113 by AMP":
    "it turns 2.4 times too fast at 2.0 billion years, and 1.4 by the mass and age of BASTA: issue #550",
  "KIC 11244118 by AMP": "it turns 1.52 times too slowly: issue #550",
  "KIC 11244118 by BASTA": "it turns 1.6 times too slowly: issue #550",
};

test("the 21 old field stars of van Saders and others (2016) turn as measured, but for the misses named", async (t) => {
  const gaps = FIELD_STARS.flatMap(([name, amp, basta, metals, days]) =>
    [amp, basta].flatMap((read, index) => {
      if (read === null) {
        return [];
      }
      const born = read[0] * SUN_MASS;
      const age = Math.min(read[1] * GIGAYEAR, settledIn(born, metals).main);
      const life = lifeIn(born, metals, age);
      const own = starTurn(born, age, life, MIDDLE, [], undefined, metals) / DAY;
      return [{ label: `${name} by ${["AMP", "BASTA"][index]}`, gap: Math.log(own / days) }];
    }),
  );
  assert.equal(gaps.length, 41);
  const wide = rootMean(gaps.map(({ gap }) => gap));
  assert.ok(wide < Math.log(1.5), `${Math.exp(wide)} times`);
  assert.deepEqual(missesOf(gaps, 1.5), Object.keys(FIELD_TODO));
  for (const [label, todo] of Object.entries(FIELD_TODO)) {
    await t.test(label, { todo }, () => {
      const { gap } = gaps.find((one) => one.label === label) ?? { gap: Number.NaN };
      assert.ok(Math.abs(gap) <= Math.log(1.5), `${Math.exp(gap)} of its day`);
    });
  }
});

test("a Sun of any start turns as the Sun does at its age", () => {
  for (const luck of [SLOW, MIDDLE, FAST]) {
    const days = dayOf(1, 4570, luck);
    assert.ok(Math.abs(days / 25.4 - 1) < 0.05, `${luck}: ${days} days`);
  }
});

test("a star keeps its first day while its disk lasts and lets go of it without a jump", () => {
  const freed = 5 * MEGAYEAR;
  for (const luck of [SLOW, MIDDLE, FAST]) {
    const first = (2 * Math.PI) / startOf(luck) / DAY;
    for (const suns of [0.1, 0.3, 0.5, 1, 1.3, 1.6]) {
      for (const age of [1, 2.5, 5]) {
        const { radius } = lifeOf(suns * SUN_MASS, age * MEGAYEAR);
        const least = (2 * Math.PI) / fastestOf(suns * SUN_MASS, radius) / DAY;
        const held = dayOf(suns, age, luck, [], freed);
        assert.equal(held, Math.max(first, least), `${suns} Suns, ${luck} at ${age}`);
      }
    }
    for (const suns of [0.1, 0.3, 0.4, 0.7, 1, 1.25]) {
      const [before, after] = [5, 5.001].map((age) => dayOf(suns, age, luck, [], freed));
      assert.ok(Math.abs(after / before - 1) < 2e-3, `${suns} Suns, ${luck}: ${after / before}`);
    }
  }
  assert.ok(letGoOf(SLOW) > letGoOf(MIDDLE) && letGoOf(MIDDLE) > letGoOf(FAST));
});

test("a young star with less than 2 percent of its mass in its stirred shell keeps its own day under its disk", () => {
  const held = dayOf(3, 1.5, MIDDLE, [], 5 * MEGAYEAR);
  assert.equal(held, dayOf(3, 1.5, MIDDLE, [], 0));
  assert.ok(held < 3, `${held} days`);
});

test("a day read is the same whatever ages were read before it", () => {
  const ages = [3, 8, 40, 300, 900, 2000, 6000, 9500];
  const gains = [{ at: 700 * MEGAYEAR, spin: 1e42 }];
  const read = (order: number[]) =>
    new Map(order.map((age) => [age, dayOf(0.87, age, 0.31, gains)] as const));
  const forth = read(ages);
  for (let other = 0; other < 300; other++) {
    dayOf(0.87, 1, 0.4 + other * 1e-4, [], 0);
  }
  const back = read([...ages].reverse());
  for (const age of ages) {
    assert.equal(back.get(age), forth.get(age), `at ${age}`);
  }
});

test("no star walks past the turning at which it holds together, and one that takes spin brakes back", () => {
  for (const suns of [0.1, 0.4, 0.8, 1.2]) {
    for (const luck of [0.999, MIDDLE, 0.001]) {
      for (const age of [1, 10, 30, 100, 1000]) {
        const { mass, radius } = lifeOf(suns * SUN_MASS, age * MEGAYEAR);
        const share = (2 * Math.PI) / (dayOf(suns, age, luck) * DAY) / fastestOf(mass, radius);
        assert.ok(share <= 1 + 1e-12, `${suns} Suns, ${luck} at ${age}: ${share}`);
      }
    }
  }
  const gains = [{ at: 1000 * MEGAYEAR, spin: 1e42 }];
  const [before, just, late] = [999, 1001, 4570].map(
    (age) => dayOf(1, age, MIDDLE, gains) / dayOf(1, age),
  );
  assert.equal(before, 1);
  assert.ok(just < 0.1 && late > 0.95 && late < 1, `${just}, ${late}`);
});

test("a star not yet settled takes longer to stir than its temperature tells, and a settled one as long", () => {
  const at = (suns: number, age: number) => {
    const { mass, radius, glow } = lifeOf(suns * SUN_MASS, age * MEGAYEAR);
    const heat = starHeat(glow, radius);
    return stirringOf({ mass, heat, age: age * MEGAYEAR }) / turnover(heat);
  };
  assert.ok(at(1, 3) > 2 && at(1, 12) > 1.2, `${at(1, 3)}, ${at(1, 12)}`);
  assert.equal(at(1, 100), 1);
  assert.ok(at(2, 1) > 2);
  assert.equal(at(3, 2), 1);
  assert.equal(at(20, 0.05), 1);
});

test("the walk gives way to the fits over a Sun, and to the wind of a star stirred all through under one, without a jump", () => {
  for (const edge of [...CORED, ...WALKED]) {
    for (const age of [50, 600, 3000]) {
      const [under, over] = [edge - 1e-5, edge + 1e-5].map((suns) => dayOf(suns, age));
      assert.ok(Math.abs(over / under - 1) < 0.01, `${edge} Suns at ${age}: ${over / under}`);
    }
  }
});
