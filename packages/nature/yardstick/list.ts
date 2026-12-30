import { FALLING } from "./regions.ts";
import type { Whole } from "./verdict.ts";

export const FLOORS = [
  "star and cloud",
  "disk",
  "growth of cores",
  "planets in the gas",
  "collisions",
  "make-up",
  "inside and air",
  "climate",
  "life",
];

export type Grade = "A" | "B" | "C" | "D";
export type Asks = "population" | "law" | "possible";

export type Lit = { sheet: "birth" | "end"; row: string; theirs: Whole };
export type Given = {
  sheet: "given";
  row: string;
  measured: string;
  places: number;
  makes: 1 | 2;
  error: [number, number];
};

export type Ours =
  | { sheet: "forming" | "stars"; row: string; whole?: Whole; shown?: string; unlike?: string }
  | { sheet: "regions"; row: string; unlike?: true }
  | { sheet: "page"; row: string; theirs: Whole; ages: [number, number]; among?: number }
  | { sheet: "gas"; row: string; theirs: Whole }
  | Given
  | Lit
  | { sheet: "census"; hits: string; of: string; theirs: Whole }
  | { sheet: "pairs"; row: string }
  | { sheet: "like" }
  | { sheet: "gate" }
  | { sheet: "card"; status: "C" | "CS" }
  | { sheet: "none"; where: string; theirs?: string };

export interface Spent {
  constant: string;
  file: string;
  how: string;
  part?: true;
}

export interface Entry {
  id: string;
  floor: number;
  asks: Asks;
  grade: Grade;
  why: string;
  works: string[];
  ours: Ours;
  spent?: Spent[];
  looked?: string;
  held?: true;
}

const CENTRE =
  "stars toward the middle of the Galaxy, where ours stand in the neighborhood of the Sun";

const formed = (
  floor: number,
  grade: Grade,
  works: string[],
  why: string,
  rows: string[],
  sheet: "forming" | "stars" = "forming",
): Entry[] =>
  rows.map((row) => ({
    id: row,
    floor,
    asks: "population",
    grade,
    why,
    works,
    ours: { sheet, row },
  }));

const counted = (grade: Grade, works: string[], why: string, rows: string[]): Entry[] =>
  rows.map((row) => ({
    id: row,
    floor: 2,
    asks: "population",
    grade,
    why,
    works,
    ours: { sheet: "regions", row },
  }));

const lone = (
  id: string,
  floor: number,
  grade: Grade,
  works: string[],
  why: string,
  ours: Ours,
  more: Partial<Entry> = {},
): Entry => ({ id, floor, asks: "population", grade, why, works, ours, ...more });

const FULTON = ["Fulton and others 2021"];
const HAISCH = ["Haisch and others 2001"];
const RIBAS = ["Ribas and others 2015"];
const MOHANTY = ["Mohanty and others 2005"];
const FEDELE = ["Fedele and others 2010"];
const HSU = ["Hsu and others 2019"];
const FABRYCKY = ["Fabrycky and others 2014"];
const DRESSING = ["Dressing and Charbonneau 2015"];
const HARDEGREE = ["Hardegree-Ullman and others 2019"];
const ROSENTHAL = ["Rosenthal and others 2022"];
const TYCHONIEC = ["Tychoniec and others 2020"];
const TOBIN = ["Tobin and others 2020"];
const WILLIAMS = ["Williams and others 2019"];
const ROUND_LONE = "round stars they find no companion of, as ours are";
const TAKEN_DOWN =
  "the median of brighter disks taken down to that of all, with some light of hot gas in it";
const BOTH = "ours is read with two makes of grains and is out only when it is out by both";
const ALL_FOUR =
  "ours is read with two makes of grains by two clocks of the classes and is out only when it is out by all four";
const DUST = `their light counted as ours is, so light stands beside light; ours are the middles of 96 disks told on a page and not made by a command; ${BOTH}`;
const GIVEN =
  "ours are given the star, the age, the reach of the gas and the place of the ring, and draw the rest";
const DULLEMOND = ["Dullemond and others 2018"];
const SUNS = ["0.2", "0.5", "1"] as const;

const UNSEEN: Record<(typeof SUNS)[number], [string, number, Whole]> = {
  "0.2": ["0.14 to 0.25", 16, { value: 0.31, low: 0.19, high: 0.47 }],
  "0.5": ["0.39 to 0.7", 13, { value: 0, low: 0, high: 0.27 }],
  "1": ["0.7 to 1.6", 15, { value: 0.067, low: 0.012, high: 0.27 }],
};
const unseen = SUNS.map((row): Entry => {
  const [suns, among, theirs] = UNSEEN[row];
  return lone(
    `unseen-chamaeleon-i-${row}`,
    2,
    "B",
    ["Pascucci and others 2016"],
    `disks under three times the error of their light, star by star round ${suns} Suns, lone or over 2 arcseconds from the next, few in number; the error holds the closer pairs and a disk their list misses, and ours shine enough in the infrared to stand on such a list; ours are the shares of 96 disks told on a page and not made by a command; ${BOTH}`,
    { sheet: "page", row, theirs, ages: [2, 3], among },
  );
});

const FADED: [string, string, Whole][] = [
  ["0.5", "round 0.5 Suns, times", { value: 2.8, low: 1.5, high: 7 }],
  ["1", "round 1 Sun, times", { value: 1.6, low: 0.95, high: 3.8 }],
];
const faded = FADED.map(([suns, row, theirs]) =>
  lone(
    `fade-upper-scorpius-${suns}`,
    2,
    "B",
    ["Pascucci and others 2016", "Hendler and others 2020"],
    `how many times less light the disks left in Upper Scorpius give than those of Chamaeleon I, both by one recipe; the errors of their two fits taken apart, and the later distance of Chamaeleon I inside them; ours are the middles of the disks left of 288, told on a page and not made by a command; ${BOTH}`,
    { sheet: "end", row, theirs },
  ),
);

const dusty = (
  region: string,
  ages: [number, number],
  works: string[],
  sample: string,
  counts: Record<(typeof SUNS)[number], [Grade, number, number, number]>,
): Entry[] =>
  SUNS.map((row) => {
    const [grade, value, low, high] = counts[row];
    return lone(`dust-${region}-${row}`, 2, grade, works, `${sample}; ${DUST}`, {
      sheet: "page",
      row,
      theirs: { value, low, high },
      ages,
    });
  });

const PARTED: Record<number, number> = { 0.2: 0.8, 0.4: 0.21, 0.7: 0.26 };
const falling = FALLING.flatMap(({ suns: [least, most], stars, light }) =>
  PARTED[least] === undefined
    ? []
    : [
        lone(
          `falling-${least}`,
          2,
          "B",
          ["Manara and others 2023"],
          `the light of the gas that falls onto ${stars} stars of Lupus and Chamaeleon I, limits taken as less; the two regions part by ${PARTED[least]} of a power of ten; ours are told on a page and not made by a command`,
          { sheet: "gas", row: `${least} to ${most}`, theirs: light },
          {
            looked:
              "the wind was let pull harder as the gas goes and judged by what falls onto these stars, and left as it was",
          },
        ),
      ],
);

const STIRRED: Spent = {
  constant: "HEAVY",
  file: "src/viscous.ts",
  how: "the stirring by weight and by falling gas was taken in with these disks in view, its numbers from works",
  part: true,
};
const TURNED: Spent = {
  constant: "TURN",
  file: "src/cloud.ts",
  how: "five readings of where gas lands were weighed beside the radii of these disks, its numbers from clouds",
};

const young = (
  id: string,
  grade: Grade,
  works: string[],
  sample: string,
  row: string,
  [value, low, high]: [number, number, number],
  spent: Spent[] = [],
): Entry =>
  lone(
    `light-${id}`,
    2,
    grade,
    works,
    `${sample}; ${ALL_FOUR}`,
    { sheet: "birth", row, theirs: { value, low, high } },
    { spent: [STIRRED, ...spent] },
  );

const STARS: Entry[] = [
  lone(
    "stars-iron",
    1,
    "A",
    ["Casagrande and others 2011"],
    "thousands of stars near the Sun",
    { sheet: "none", where: "on `docs/nature/birth-cloud.md`" },
    {
      spent: [
        {
          constant: "IRON_HUMPS",
          file: "src/cloud.ts",
          how: "the iron of clouds is drawn from it",
        },
      ],
    },
  ),
  lone(
    "companions",
    1,
    "A",
    ["Raghavan and others 2010", "Duchêne and Kraus 2013", "Tokovinin 2014"],
    "whole samples of near stars",
    { sheet: "none", where: "on `docs/nature/companions.md`" },
    {
      spent: [
        {
          constant: "KIN_SHARE",
          file: "src/companions.ts",
          how: "shares, masses and distances of companions are drawn from them",
        },
      ],
    },
  ),
  lone(
    "dwarfs",
    1,
    "B",
    ["Nielsen and others 2019"],
    "three brown dwarfs in 300 stars",
    {
      sheet: "census",
      hits: "dwarfs",
      of: "stars-surveyed-weighed",
      theirs: { value: 0.008, low: 0.003, high: 0.016 },
    },
    {
      spent: [
        {
          constant: "COMPANION_SHARE",
          file: "src/layout.ts",
          how: "the share of stars given a wide brown dwarf stands by Metchev and Hillenbrand 2009",
          part: true,
        },
      ],
    },
  ),
];

const DISKS: Entry[] = [
  ...counted(
    "A",
    HAISCH,
    "663 stars counted in the light of hot dust, the ages by tracks of others",
    ["ngc-2024", "ic-348", "ngc-2264"].map((name) => `cluster-${name}`),
  ),
  lone(
    "cluster-trapezium",
    2,
    "A",
    [...HAISCH, "Winter and others 2019"],
    "stars counted in the light of hot dust; ours are born and lit as the stars of that cluster by the model of Winter and others, half of each birth within a distance read by eye, over the ages where all three births stay within those told; too little gas is left in ours when the light comes",
    { sheet: "regions", row: "cluster-trapezium" },
  ),
  ...counted("A", RIBAS, "warm dust, 70 stars or more", [
    "warm-lupus",
    "warm-taurus",
    "warm-chamaeleon-i",
    "warm-serpens",
    "warm-sigma-orionis",
    "warm-upper-scorpius",
  ]),
  ...counted("B", RIBAS, "warm dust, 19 to 43 stars", [
    "warm-chamaeleon-ii",
    "warm-corona-australis",
    "warm-lambda-orionis",
    "warm-25-orionis",
  ]),
  ...counted("B", RIBAS, "dust seen at 24 µm, 20 to 58 stars in most", [
    "cool-lupus",
    "cool-taurus",
    "cool-chamaeleon-i",
    "cool-chamaeleon-ii",
    "cool-serpens",
    "cool-upper-scorpius",
  ]),
  ...counted("B", MOHANTY, "tens of stars, and two tests of the same line that part", [
    "feeds-taurus-0.25",
    "feeds-taurus-0.08",
    "feeds-chamaeleon-i-0.25",
    "feeds-chamaeleon-i-0.08",
    "feeds-upper-scorpius-0.25",
    "feeds-upper-scorpius-0.08",
  ]),
  ...counted("B", FEDELE, "10 members in sigma Orionis, a few that feed in 25 Orionis", [
    "feeds-sigma-orionis-0.25",
    "feeds-25-orionis-0.25",
  ]),
  ...counted(
    "B",
    ["Sicilia-Aguilar and others 2005"],
    "106 members of its two middle fields, their light reckoned from its one bright star",
    ["feeds-trumpler-37-0.4"],
  ),
  ...counted(
    "B",
    ["Luhman and others 2008"],
    "some 200 members in three bins",
    ["0.1", "0.3", "1"].map((least) => `mass-chamaeleon-i-${least}`),
  ),
  ...counted("B", ["Kraus and others 2012"], "tens of pairs", ["close-taurus", "lone-taurus"]),
  ...dusty(
    "chamaeleon-i",
    [2, 3],
    ["Pascucci and others 2016"],
    "their own survey of 93 disks, 66 of them seen, down to a fifth of an Earth round light stars and one round heavier ones",
    { "0.2": ["A", 0.59, 0.4, 0.88], "0.5": ["A", 3.4, 2.6, 4.4], "1": ["A", 13, 10, 16] },
  ),
  ...unseen,
  ...faded,
  ...dusty(
    "taurus",
    [1, 2],
    ["Pascucci and others 2016", "Andrews and others 2013"],
    "all Class II disks, 179 systems, down to 1.7 Earths, more than their middle round 0.2 Suns",
    { "0.2": ["B", 1.2, 0.81, 1.8], "0.5": ["A", 5.2, 4, 6.8], "1": ["A", 16, 13, 20] },
  ),
  ...dusty(
    "lupus",
    [1, 3],
    ["Pascucci and others 2016", "Ansdell and others 2016"],
    "69 disks round stars of known mass, few of them near a Sun; with the 20 round hidden stars the level falls by half, held in the error",
    { "0.2": ["B", 2.2, 0.56, 4.3], "0.5": ["B", 11, 3.5, 19], "1": ["B", 40, 13, 63] },
  ),
  young(
    "perseus-0-1.3",
    "B",
    TYCHONIEC,
    "42 disks of Class 0",
    "0 of Perseus at 1.3 mm, mJy",
    [34.7, 24.9, 48.3],
  ),
  young(
    "perseus-0-9",
    "B",
    TYCHONIEC,
    "56 disks of Class 0, 9 of them limits, freed of the light of hot gas",
    "0 of Perseus at 9 mm, µJy",
    [315, 252, 393],
  ),
  young(
    "orion-0-0.87",
    "A",
    TOBIN,
    `71 disks of Class 0, 8 of them limits, ${ROUND_LONE}`,
    "0 of Orion at 0.87 mm, mJy",
    [57.4, 44, 75],
    [{ ...TURNED, part: true }],
  ),
  young(
    "orion-0-9",
    "B",
    TOBIN,
    `73 disks of Class 0, 10 of them limits, ${ROUND_LONE}, ${TAKEN_DOWN}`,
    "0 of Orion at 9 mm, µJy",
    [195, 127, 300],
  ),
  young(
    "perseus-1.3",
    "B",
    TYCHONIEC,
    "34 disks of Class I, one of them a limit",
    "I of Perseus at 1.3 mm, mJy",
    [7.46, 5.2, 10.7],
  ),
  young(
    "perseus-9",
    "B",
    TYCHONIEC,
    "43 disks of Class I, 13 of them limits, freed of the light of hot gas",
    "I of Perseus at 9 mm, µJy",
    [104, 80, 135],
  ),
  young(
    "orion-0.87",
    "A",
    TOBIN,
    `110 disks of Class I, 19 of them limits, ${ROUND_LONE}`,
    "I of Orion at 0.87 mm, mJy",
    [12.2, 9.7, 15.3],
    [{ ...TURNED, part: true }],
  ),
  young(
    "orion-9",
    "B",
    TOBIN,
    `36 disks of Class I, 10 of them limits, ${ROUND_LONE}, ${TAKEN_DOWN}`,
    "I of Orion at 9 mm, µJy",
    [72, 43, 120],
  ),
  young(
    "orion-flat-0.87",
    "A",
    TOBIN,
    `79 disks with a flat spectrum, 12 of them limits, ${ROUND_LONE}`,
    "Flat of Orion at 0.87 mm, mJy",
    [14.6, 11, 19],
    [{ ...TURNED, part: true }],
  ),
  young(
    "orion-flat-9",
    "B",
    TOBIN,
    `17 disks with a flat spectrum, 6 of them limits, ${ROUND_LONE}, ${TAKEN_DOWN}`,
    "Flat of Orion at 9 mm, µJy",
    [99, 48, 200],
  ),
  lone(
    "radii-orion",
    2,
    "B",
    TOBIN,
    "radii of Class I round lone stars",
    { sheet: "none", where: "on `docs/nature/disk-landing.md`" },
    { spent: [TURNED] },
  ),
  young(
    "ophiuchus",
    "B",
    WILLIAMS,
    "28 disks of Class I, some of them Class II behind dust, by their recipe",
    "I of Ophiuchus at 1.33 mm, Earths",
    [3.83, 2.52, 5.45],
  ),
  young(
    "ophiuchus-flat",
    "B",
    WILLIAMS,
    "50 disks with a flat spectrum, by their recipe",
    "Flat of Ophiuchus at 1.33 mm, Earths",
    [2.49, 1.67, 3.31],
  ),
  young(
    "ophiuchus-2",
    "A",
    WILLIAMS,
    "172 disks of Class II, by their recipe",
    "II of Ophiuchus at 1.33 mm, Earths",
    [0.78, 0.67, 0.9],
  ),
  young(
    "ophiuchus-half",
    "B",
    ["Trapman and others 2025b"],
    "ten disks of Class I and flat, by the same recipe",
    "Ophiuchus at half a Sun, Earths",
    [14.4, 7.7, 26.8],
  ),
  lone(
    "dust-sizes",
    2,
    "B",
    ["Delussu and others 2024"],
    "sizes and slopes of dust disks, taken at second hand from samples that lean to the bright and the large",
    { sheet: "none", where: "on `docs/nature/dust.md`" },
    {
      spent: [
        { constant: "GAPS", file: "src/dust.ts", how: "the hours of the gaps are chosen by them" },
      ],
    },
  ),
  lone(
    "structured",
    2,
    "B",
    ["van der Marel and Mulders 2021", "Guerra-Alvarado and others 2025"],
    "disks with a ring past 25 AU by the mass of the star, and with one past 4 AU in Lupus, pairs among theirs and holes that companions dig",
    {
      sheet: "none",
      where: "on `docs/nature/disk-gap.md`",
      theirs: "0.13 M^1.46 + 0.20 M^0.57; 23 of 62",
    },
    {
      spent: [
        {
          constant: "GAPS",
          file: "src/dust.ts",
          how: "the share of disks with a gap and the places of their rings are fit to them",
        },
      ],
    },
  ),
  lone(
    "rings-light",
    2,
    "B",
    DULLEMOND,
    `seven rings of four bright and large disks, light beside light; ${GIVEN}; ${BOTH}`,
    {
      sheet: "given",
      row: "light of rings",
      measured: "9.2 to 58.7 Earths a ring by their recipe",
      places: 7,
      makes: 2,
      error: [0.9, 1.1],
    },
    { asks: "law" },
  ),
  lone(
    "rings-width",
    2,
    "B",
    DULLEMOND,
    `the same seven rings; ${GIVEN}; ${BOTH}`,
    {
      sheet: "given",
      row: "width of rings",
      measured: "3.4 to 7.3 AU, the sigma of a fitted bell",
      places: 7,
      makes: 2,
      error: [0.8, 1.3],
    },
    { asks: "law" },
  ),
  lone(
    "dust-columns",
    2,
    "C",
    ["Jiang and others 2024"],
    `four disks at 10, 25 and 40 AU, light at several waves turned to dust by an opacity, where most of it is too deep to see through; ${GIVEN}`,
    {
      sheet: "given",
      row: "dust columns",
      measured: "0.13 to 25 g/cm² at a place",
      places: 12,
      makes: 1,
      error: [0.75, 2],
    },
    { asks: "law" },
  ),
  ...falling,
  lone(
    "dust-masses",
    2,
    "C",
    ["Andrews and others 2013"],
    "whole disks reckoned from their light by an opacity and a hundred parts of gas; the light itself is held by the other rows of dust",
    { sheet: "none", where: "on `docs/nature/disk-gas.md`" },
  ),
  lone(
    "gas-masses",
    2,
    "C",
    ["Trapman and others 2025b"],
    "two molecules and the light of the dust turned to mass, its ratio to the gas drawn between 10 and 1000, ten disks a region; compare the light of the molecules",
    { sheet: "none", where: "on `docs/nature/disk-gas.md`" },
    { spent: [{ ...TURNED, part: true }] },
  ),
  lone(
    "old-disks",
    2,
    "A",
    ["Pecaut and Mamajek 2016"],
    "275 K stars of Upper Centaurus-Lupus and Lower Centaurus-Crux, older than every region above",
    { sheet: "none", where: "sealed/yardstick.md" },
    { held: true },
  ),
];

const CORES: Entry[] = [
  ...formed(3, "A", HSU, "Kepler, with planets injected", ["hsu-1-0.5", "hsu-1-8", "hsu-1-32"]),
  ...formed(3, "A", DRESSING, "2543 stars, 156 candidates", ["dressing"], "stars"),
  ...formed(3, "B", DRESSING, "few planets of that size", ["dressing-3-4"], "stars"),
  ...formed(
    3,
    "B",
    HARDEGREE,
    "13 planets of seven stars in all",
    ["hardegree", "hardegree-m3", "hardegree-m4", "hardegree-m5"],
    "stars",
  ),
  ...formed(
    3,
    "B",
    ["Mulders and others 2015a"],
    "no error printed: a factor laid to bring two curves together",
    ["mulders-m-f"],
    "stars",
  ),
  ...formed(3, "B", ROSENTHAL, "28 hosts", ["rv-inner"]),
  lone(
    "lenses-cold",
    3,
    "B",
    ["Suzuki and others 2016"],
    `23 planets in 1474 events, ${CENTRE}; three snow lines stand in for the ring of the lens; no error printed at this cut, some +34/−26 percent by their level`,
    {
      sheet: "census",
      hits: "lenses-cold",
      of: "lenses",
      theirs: { value: 0.79, low: 0.58, high: 1.06 },
    },
  ),
  lone(
    "hab-zone",
    3,
    "B",
    ["Bryson and others 2021"],
    "carried from hotter and larger planets: the middle of 0.37 and 0.60, and the span of both with their errors",
    { sheet: "census", hits: "hab-zone", of: "hab", theirs: { value: 0.47, low: 0.16, high: 1.5 } },
  ),
  lone("zone-red", 3, "B", DRESSING, "a few planets", {
    sheet: "none",
    where: "by `pnpm aim`",
    theirs: "0.16 (0.09 to 0.33)",
  }),
  lone(
    "iron-small",
    3,
    "A",
    ["Petigura and others 2018"],
    "how small planets at 1 to 10 and 10 to 100 days rise with the iron of 1305 stars",
    { sheet: "none", where: "sealed/yardstick.md" },
    { held: true },
  ),
  lone(
    "red-sizes",
    3,
    "A",
    DRESSING,
    "planets of 1.5 to 2 Earth radii over those of 1 to 1.5 inside 50 days round red dwarfs",
    { sheet: "none", where: "sealed/yardstick.md" },
    { held: true },
  ),
];

const GIANTS: Entry[] = [
  ...formed(4, "A", FULTON, "719 stars and 177 planets, with planets injected", [
    "giants-300",
    "giants-30",
    ...Array.from({ length: 8 }, (_, bin) => `orbit-${bin}`),
  ]),
  ...formed(4, "B", FULTON, "orbits longer than the watch", ["orbit-8-10"]),
  ...formed(4, "A", FULTON, "the same stars by their iron", [
    "iron-0-2",
    "iron-3",
    "iron-4",
    "iron-5",
  ]),
  ...formed(
    4,
    "A",
    ["Johnson and others 2010", "Fischer and Valenti 2005"],
    "850 and 1266 stars, the span between the two works",
    ["iron-slope"],
  ),
  ...formed(
    4,
    "A",
    FULTON,
    "the same stars by their mass",
    ["mass-0.7-0.9", "mass-0.9-1.1", "mass-1.1-1.3"],
    "stars",
  ),
  ...formed(4, "B", FULTON, "few stars of that mass", ["mass-0.3-0.7", "mass-1.3-1.5"], "stars"),
  lone(
    "johnson-1",
    4,
    "A",
    ["Johnson and others 2010"],
    "a fit summed; their own count with another cut is 4.2 ± 0.7 percent, so the span of both",
    { sheet: "stars", row: "johnson-1", whole: { value: 0.065, low: 0.035, high: 0.072 } },
  ),
  ...formed(
    4,
    "B",
    ["Johnson and others 2010"],
    "few hosts, and the masses of subgiants are disputed",
    ["johnson-0.4", "johnson-1.6", "johnson-slope"],
    "stars",
  ),
  ...formed(
    4,
    "B",
    ["Ghezzi and others 2018"],
    "245 subgiants",
    ["ghezzi-1.6", "ghezzi-2"],
    "stars",
  ),
  ...formed(
    4,
    "B",
    ["Wolthoff and others 2022"],
    "37 planets of 482 giants, whose masses come by tracks",
    ["wolthoff-1.6", "wolthoff-2", "wolthoff-2.5", "wolthoff-3"],
    "stars",
  ),
  lone(
    "wolthoff-80-285",
    4,
    "B",
    ["Wolthoff and others 2022"],
    "37 planets of 482 giants of all masses, few of them so close",
    { sheet: "stars", row: "wolthoff-80-285" },
    { looked: "ours were counted by period to find what fills the row of 3 Suns" },
  ),
  ...formed(
    4,
    "B",
    ["Reffert and others 2015"],
    "none round 119 stars",
    ["reffert-2.7-5"],
    "stars",
  ),
  ...formed(
    4,
    "B",
    ["Montet and others 2014"],
    "111 stars, most by slow drifts",
    ["montet"],
    "stars",
  ),
  ...formed(4, "B", ["Bryant and others 2023"], "15 candidates", ["bryant"], "stars"),
  lone(
    "hot",
    4,
    "A",
    ["Wright and others 2012", "Zhu and Dong 2021"],
    "836 stars near the Sun; the field of Kepler gives half as many, so the span of both",
    { sheet: "forming", row: "hot", whole: { value: 0.012, low: 0.0053, high: 0.0158 } },
  ),
  lone("imaged", 4, "B", ["Nielsen and others 2019"], "six planets", {
    sheet: "census",
    hits: "imaged",
    of: "stars-imaging",
    theirs: { value: 0.089, low: 0.053, high: 0.139 },
  }),
  ...formed(
    4,
    "A",
    ["Grether and Lineweaver 2006"],
    "every star like the Sun within 50 parsecs",
    ["grether-brown"],
    "stars",
  ),
  ...formed(
    4,
    "B",
    ["Kiefer and others 2019"],
    "masses by the wobble on the sky, a lower bound they call likely too high",
    ["kiefer-brown"],
    "stars",
  ),
  ...formed(4, "A", HSU, "Kepler, with planets injected", ["hsu-2-0.5", "hsu-2-8", "hsu-2-32"]),
  ...formed(4, "B", ROSENTHAL, "28 to 54 systems", ["cold-inner", "inner-cold"]),
  ...formed(4, "B", ["Bonomo and others 2023"], "38 systems", ["cold-small-2023"]),
  ...formed(4, "B", ["Bonomo and others 2025"], "217 systems, some 20 with a giant", [
    "cold-small-2025",
    "small-cold-2025",
  ]),
  ...formed(4, "B", ["Zhu and Wu 2018"], "54 systems", ["cold-super", "super-cold"]),
  ...["1 to 3.2", "3.2 to 10", "10 to 32", "32 to 100", "100 to 320"].map((row) =>
    lone(
      `pairs-${row.replaceAll(" ", "-")}`,
      4,
      "B",
      ["Moe and Kratter 2021"],
      "few hosts at each distance of the companion, in AU",
      { sheet: "pairs", row },
    ),
  ),
  lone(
    "hsu-4",
    4,
    "A",
    HSU,
    "planets of 4 to 8 Earth radii on orbits of 8 to 128 days",
    { sheet: "none", where: "sealed/yardstick.md" },
    { held: true },
  ),
];

const COLLISIONS: Entry[] = [
  ...formed(5, "A", FABRYCKY, "899 planets, ours seen through the eye of Kepler", [
    "seen-2",
    "seen-3",
    "periods-1.5",
    "periods-2",
    "periods-2.1",
  ]),
  ...formed(
    5,
    "C",
    ["Weiss and others 2018"],
    "spacing in Hill radii needs masses, theirs from radii; compare the ratios of periods",
    ["apart", "apart-10"],
  ),
  lone("heavier", 5, "A", ["Weiss and others 2018"], "the outer of two neighbours is the larger", {
    sheet: "forming",
    row: "heavier",
    unlike: "the outer heavier",
  }),
  ...formed(
    5,
    "B",
    ["Kipping 2013"],
    "396 planets of many surveys, how they were chosen not known",
    ["stretch", "round"],
  ),
  ...formed(
    5,
    "B",
    ["Xie and others 2016"],
    "698 planets, the stretch by a law laid on how long they cross",
    ["seen-alone", "seen-together"],
  ),
  ...formed(
    5,
    "B",
    ["Sumi and others 2023"],
    `six short events, ${CENTRE}; the masses by a model of the Galaxy`,
    ["free", "free-slope"],
  ),
  ...formed(5, "B", ["Mróz and others 2017"], `a bound, ${CENTRE}`, ["free-jupiters"]),
  ...formed(
    5,
    "D",
    ["Izidoro and others 2017"],
    "what the runs of others need to agree with Kepler, never counted on the sky",
    ["chains"],
  ),
  lone(
    "like-sun",
    5,
    "A",
    [],
    "one system, so it asks only whether we make its like and how seldom",
    { sheet: "like" },
    { asks: "possible" },
  ),
  lone(
    "leans",
    5,
    "A",
    FABRYCKY,
    "how long neighbours take to cross, one over the other, and so how they lean",
    { sheet: "none", where: "sealed/yardstick.md" },
    { held: true },
  ),
];

const MAKEUP: Entry[] = [
  ...(
    [
      ["rocky-poor", { value: 4 / 22, low: 0.1, high: 0.26 }],
      ["rocky-rich", { value: 9 / 22, low: 0.3, high: 0.51 }],
      ["rocky-below", { value: 4 / 22, low: 0.1, high: 0.26 }],
      ["rocky-own", { value: 9 / 22, low: 0.3, high: 0.51 }],
      ["rocky-above", { value: 9 / 22, low: 0.3, high: 0.51 }],
    ] as [string, Whole][]
  ).map(([hits, theirs]) =>
    lone(
      hits,
      6,
      "C",
      ["Adibekyan and others 2021"],
      "22 planets, their iron by a model of the inside, the errors of the counts computed here; compare density",
      { sheet: "census", hits, of: "rocky", theirs },
    ),
  ),
  ...formed(
    6,
    "B",
    ["Chen and Kipping 2017"],
    "316 bodies picked for good masses, moons among them",
    ["scatter-terran", "scatter-neptunian", "scatter-jovian"],
  ),
  lone(
    "red-densities",
    6,
    "C",
    ["Luque and Pallé 2022", "Rogers and others 2023"],
    "34 planets chosen by the light of their stars, as dense as rock, as half ice and less, 7 of them round one star; a little hydrogen over rock passes for half ice, and few are as cool as the habitable zone",
    {
      sheet: "none",
      where: "on `docs/nature/small-targets.md`",
      theirs: "0.62, 0.18 and 0.21, none between the first two",
    },
  ),
  lone(
    "trappist-1",
    6,
    "B",
    ["Agol and others 2021"],
    "seven planets of one star, weighed by their pulls on each other: does a water and an iron of ours give their sizes",
    { sheet: "none", where: "needs a row of the gate" },
    { asks: "possible" },
  ),
];

const INSIDE: Entry[] = [
  ...formed(7, "A", ["Fulton and others 2017"], "Kepler, radii to 10 percent", [
    "valley-1.29",
    "valley-1.59",
    "valley-2.19",
    "valley",
  ]),
  lone("valley-fall", 7, "B", ["Zhu and Dong 2021"], "one fit of a review", {
    sheet: "forming",
    row: "valley-fall",
    shown: "0.09 (0.07 to 0.13)",
  }),
  ...formed(7, "A", ["Zhu and Dong 2021"], "Kepler", ["desert"]),
  lone(
    "gate-air",
    7,
    "B",
    [
      "Kreidberg and others 2019",
      "Weiner Mansfield and others 2024",
      "Meier Valdés and others 2025",
      "Xue and others 2024",
      "Xue and others 2025",
      "Ih and others 2026",
      "Fortune and others 2025",
      "Ih and others 2023",
      "Zieba and others 2023",
    ],
    "few planets, and one meets its bound when any of the waters tried does",
    { sheet: "gate" },
    { asks: "law" },
  ),
];

const SURFACES: Entry[] = [
  lone(
    "card",
    8,
    "B",
    [],
    "the bodies of the Solar System, each given its mass, orbit and age; most bounds are chosen for play",
    { sheet: "card", status: "C" },
    { asks: "law" },
  ),
  lone(
    "card-set",
    8,
    "B",
    [],
    "the same bodies",
    { sheet: "card", status: "CS" },
    {
      asks: "law",
      spent: [
        {
          constant: "CS",
          file: "solar/card.ts",
          how: "a number of ours was set by each, named in `docs/nature/evidence/solar-system.md`",
        },
      ],
    },
  ),
];

export const LIST: Entry[] = [
  ...STARS,
  ...DISKS,
  ...CORES,
  ...GIANTS,
  ...COLLISIONS,
  ...MAKEUP,
  ...INSIDE,
  ...SURFACES,
];
