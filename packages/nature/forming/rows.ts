import {
  ASTRONOMICAL_UNIT,
  DAY,
  EARTH_MASS,
  GRAVITY,
  JUPITER_MASS,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { type Disk, FABRYCKY, type Kept } from "./disks.ts";

export interface Held {
  id: string;
  ours: number;
  theirs: string;
  held: number;
  bound: [number, number];
  issue: number | null;
  says: string;
}

export interface Beside {
  id: string;
  made: number;
  target: number;
  bound: [number, number];
  issue: number | null;
  says: string;
}

const AU_FROM = 0.03;
const FULTON = {
  orbits: [2.15, 1.6, 1.54, 2.7, 2.71, 8.83, 6.54, 9.39, 8.39, 4.6, 4.73],
  metals: [0.87, 9.12, 2.92, 7.47, 18.2, 24.9],
  giants: 16.6,
  all: 33.5,
};
const ORBIT_BINS = { from: AU_FROM, width: 0.63 };
const METAL_BINS = { from: -0.5, width: 0.15 };
const SURVEYED = { reach: 2.5, pull: 20 };
const FACTOR: [number, number] = [0.5, 2];
const ORBITS_HELD = new Map<number, [number, number]>([
  [0, [0.22, 2]],
  [4, [0.5, 2.1]],
  [8, [0.22, 2]],
]);
const METALS_HELD = new Map<number, [number, number]>([
  [0, [0, 2]],
  [1, [0, 2]],
  [2, [0.5, 2.6]],
]);
const COUNTED = { reach: 4 ** (2 / 3), pull: 30 };
const SLOPE_HELD: [number, number] = [1, 2.5];
const SETTLED_HELD: [number, number] = [0, 0];
const KEPT_HELD: [number, number] = [0, 0];
const CUT_HELD: [number, number] = [0, 0];
const KEPT_WITHIN = 1e-6;
const FAR_ISSUE = 119;
const CLOSE_ISSUE = 118;
const MIDDLE_ISSUE = 149;
const ORBIT_ISSUES = new Map<number, number>([
  [0, CLOSE_ISSUE],
  [4, MIDDLE_ISSUE],
  [8, FAR_ISSUE],
]);
const IRON_ISSUE = 120;
const ROUND_ISSUE = 124;
const FULL_ISSUE = 128;
const COLD_ISSUE = 129;
const TIGHT_ISSUE = 130;
const HSU = {
  periods: [0.5, 8, 32, 128],
  sizes: [1, 2, 4],
  rates: [
    [0.093, 0.187, 0.271],
    [0.029, 0.178, 0.274],
  ],
};
const CLOSE_IN_ISSUE = 135;
const INNERMOST = [0.03, 0.01];
const SMALL = { most: 100, within: 1, share: 0.99 };
const LEAST = 30;
const GIANT = 30;
const JUPITERS = [0.3, 3];
const FREE = { least: 0.33, most: 6660, wide: 10 };

export const BOUNDS = new Map<string, [number, number]>([
  ["giants-300", FACTOR],
  ["giants-30", FACTOR],
  ...FULTON.orbits.map((_, index): [string, [number, number]] => [
    `orbit-${index}`,
    ORBITS_HELD.get(index) ?? FACTOR,
  ]),
  ...FULTON.metals.map((_, index): [string, [number, number]] => [
    `iron-${index}`,
    METALS_HELD.get(index) ?? FACTOR,
  ]),
  ["iron-slope", SLOPE_HELD],
  ["unsettled", SETTLED_HELD],
  ["created", KEPT_HELD],
  ["cut", CUT_HELD],
]);

const giantsOf = (disk: Disk) => disk.bodies.filter(({ mass }) => mass >= LEAST);

const perHundredOf = (disks: Disk[], least: number, inner: number, outer: number) =>
  (100 *
    disks.reduce(
      (sum, disk) =>
        sum +
        giantsOf(disk).filter(
          ({ orbit, mass }) => mass >= least && mass < 6000 && orbit >= inner && orbit < outer,
        ).length,
      0,
    )) /
  disks.length;

const binOf = (bins: { from: number; width: number }, index: number) => [
  bins.from * Math.exp(bins.width * index),
  bins.from * Math.exp(bins.width * (index + 1)),
];

function hostsOf(disks: Disk[], { reach, pull }: { reach: number; pull: number }): boolean[] {
  const pullOf = (orbit: number, mass: number) =>
    ((mass * EARTH_MASS) / SUN_MASS) *
    Math.sqrt((GRAVITY * SUN_MASS) / (orbit * ASTRONOMICAL_UNIT));
  return disks.map((disk) =>
    giantsOf(disk).some(({ orbit, mass }) => orbit < reach && pullOf(orbit, mass) > pull),
  );
}

function slopeOfIron(disks: Disk[], hosts: boolean[]): number {
  const likelihoodOf = (slope: number, level: number) =>
    disks.reduce((sum, { iron }, index) => {
      const chance = Math.min(1 - 1e-6, Math.exp(level) * 10 ** (slope * iron));
      return sum + Math.log(hosts[index] ? chance : 1 - chance);
    }, 0);
  const golden = (Math.sqrt(5) - 1) / 2;
  let best = { likelihood: Number.NEGATIVE_INFINITY, slope: 0 };
  for (let step = 0; step <= 500; step += 2) {
    const slope = step / 100;
    let [low, high] = [Math.log(1e-4), 0];
    for (let round = 0; round < 40; round++) {
      const [left, right] = [high - golden * (high - low), low + golden * (high - low)];
      if (likelihoodOf(slope, left) < likelihoodOf(slope, right)) {
        low = left;
      } else {
        high = right;
      }
    }
    const likelihood = likelihoodOf(slope, (low + high) / 2);
    if (likelihood > best.likelihood) {
      best = { likelihood, slope };
    }
  }
  return best.slope;
}

export function heldOf(disks: Disk[]): Held[] {
  const far = binOf(ORBIT_BINS, FULTON.orbits.length - 1)[1];
  const giants = perHundredOf(disks, 300, ORBIT_BINS.from, far);
  const all = perHundredOf(disks, 30, ORBIT_BINS.from, far);
  const rows: Held[] = [
    {
      id: "giants-300",
      ours: giants,
      theirs: String(FULTON.giants),
      held: giants / FULTON.giants,
      bound: FACTOR,
      issue: null,
      says: `giants of 300 to 6000 Earths a hundred stars from 0.03 to ${far.toFixed(1)} AU, ours over Fulton and others 2021, their figures 5 and 2 summed`,
    },
    {
      id: "giants-30",
      ours: all,
      theirs: String(FULTON.all),
      held: all / FULTON.all,
      bound: FACTOR,
      issue: null,
      says: "giants of 30 to 6000 Earths there, ours over theirs",
    },
  ];
  FULTON.orbits.forEach((theirs, index) => {
    const [inner, outer] = binOf(ORBIT_BINS, index);
    const ours = perHundredOf(disks, 30, inner, outer) / ORBIT_BINS.width;
    rows.push({
      id: `orbit-${index}`,
      ours,
      theirs: String(theirs),
      held: ours / theirs,
      bound: ORBITS_HELD.get(index) ?? FACTOR,
      issue: ORBIT_ISSUES.get(index) ?? null,
      says: `giants of 30 to 6000 Earths a hundred stars and unit of ln a from ${inner.toFixed(3)} to ${outer.toFixed(3)} AU, ours over Fulton and others 2021, their figure 2`,
    });
  });
  FULTON.metals.forEach((theirs, index) => {
    const least = METAL_BINS.from + METAL_BINS.width * index;
    const within = disks.filter(({ iron }) => iron >= least && iron < least + METAL_BINS.width);
    const ours = perHundredOf(within, 100, 1, 5);
    rows.push({
      id: `iron-${index}`,
      ours,
      theirs: String(theirs),
      held: ours / theirs,
      bound: METALS_HELD.get(index) ?? FACTOR,
      issue: METALS_HELD.has(index) ? IRON_ISSUE : null,
      says: `giants of 100 to 6000 Earths at 1 to 5 AU a hundred stars of [Fe/H] ${least.toFixed(2)} to ${(least + METAL_BINS.width).toFixed(2)}, ours over Fulton and others 2021, their figure 8`,
    });
  });
  const slope = slopeOfIron(disks, hostsOf(disks, SURVEYED));
  rows.push({
    id: "iron-slope",
    ours: slope,
    theirs: "1.2 (1.0 to 1.4); 2.0",
    held: slope,
    bound: SLOPE_HELD,
    issue: IRON_ISSUE,
    says: `stars with a giant inside ${SURVEYED.reach} AU pulling them over ${SURVEYED.pull} m/s, as Johnson and others 2010 count, rising as 10 to this power of the iron; theirs, then Fischer and Valenti 2005`,
  });
  const unsettled = disks.filter((disk) => disk.unsettled > 0).length;
  rows.push({
    id: "unsettled",
    ours: unsettled,
    theirs: "0",
    held: unsettled,
    bound: SETTLED_HELD,
    issue: null,
    says: "disks with an encounter after the gas whose kept orbits do not hold its energy and angular momentum",
  });
  const created = disks.filter((disk) => disk.excess > KEPT_WITHIN).length;
  rows.push({
    id: "created",
    ours: created,
    theirs: "0",
    held: created,
    bound: KEPT_HELD,
    issue: null,
    says: "disks whose bodies as the gas ends, with what fell into the star, what their cores threw out and the planetesimals left, hold more solids than their seeds, planetesimals and dust at birth, by over a part in a million",
  });
  const cut = disks.filter((disk) => disk.cut).length;
  rows.push({
    id: "cut",
    ours: cut,
    theirs: "0",
    held: cut,
    bound: CUT_HELD,
    issue: null,
    says: "disks that reach their limit of steps before their gas ends",
  });
  return rows;
}

const daysOf = (orbit: number) =>
  (2 * Math.PI * Math.sqrt((orbit * ASTRONOMICAL_UNIT) ** 3 / (GRAVITY * SUN_MASS))) / DAY;

const mean = (values: number[]) =>
  values.length > 0 ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;

function slopeOfMasses(masses: number[], least: number, most: number): number {
  const span = Math.log(most / least);
  const meanLog = mean(masses.map((mass) => Math.log(mass / least)));
  let [low, high] = [-3, 3];
  for (let halving = 0; halving < 60; halving++) {
    const slope = (low + high) / 2;
    const expected =
      Math.abs(slope) < 1e-9
        ? span / 2
        : (span * Math.exp(slope * span)) / (Math.exp(slope * span) - 1) - 1 / slope;
    if (expected > meanLog) {
      high = slope;
    } else {
      low = slope;
    }
  }
  return -(low + high) / 2;
}

export function besideOf(found: Disk[]): Beside[] {
  const count = found.length;
  const giants = found.flatMap(({ bodies }) =>
    bodies.filter(({ mass, orbit }) => mass >= GIANT && orbit <= 5),
  );
  const free = found.flatMap(({ ejected, bodies }) => [
    ...ejected,
    ...bodies.filter(({ orbit }) => orbit > FREE.wide),
  ]);
  const freeIn = free.filter(({ mass }) => mass >= FREE.least && mass <= FREE.most);
  const jupiter = JUPITER_MASS / EARTH_MASS;
  const jupiters = free.filter(
    ({ mass }) => mass >= JUPITERS[0] * jupiter && mass <= JUPITERS[1] * jupiter,
  );
  const round = giants.filter(({ stretch }) => stretch < 0.1).length / Math.max(1, giants.length);
  const roundBound: [number, number] = [62 / 396, 248 / 396];
  const rows: Beside[] = [
    {
      id: "stretch",
      made: mean(giants.map(({ stretch }) => stretch)),
      target: 0.222,
      bound: [0.111, 0.444],
      issue: null,
      says: "giants of 30 Earths or more inside 5 AU, mean stretch (Kipping 2013)",
    },
    {
      id: "round",
      made: round,
      target: 124 / 396,
      bound: roundBound,
      issue: round >= roundBound[0] && round <= roundBound[1] ? null : ROUND_ISSUE,
      says: "those with stretch under 0.1 (Kipping 2013, fig. 3: 124 of 396)",
    },
    {
      id: "free-jupiters",
      made: jupiters.length / count,
      target: 0.05,
      bound: [0, 0.25],
      issue: null,
      says: "free or beyond 10 AU, 0.3 to 3 Jupiters, a star (Mroz 2017: under 0.25)",
    },
    {
      id: "free",
      made: freeIn.length / count,
      target: 21,
      bound: [8, 44],
      issue: 125,
      says: "free or beyond 10 AU, 0.33 to 6660 Earths, a star (Sumi 2023: 8 to 44)",
    },
    {
      id: "free-slope",
      made: slopeOfMasses(
        freeIn.map(({ mass }) => mass),
        FREE.least,
        FREE.most,
      ),
      target: 0.96,
      bound: [0.69, 1.43],
      issue: 125,
      says: "their slope in dN/dlog M (Sumi 2023: 0.69 to 1.43)",
    },
  ];
  const chains = found.filter(({ chain }) => chain !== undefined);
  rows.push({
    id: "chains",
    made: chains.filter(({ broken }) => broken === undefined).length / Math.max(1, chains.length),
    target: 0.05,
    bound: [0, 0.1],
    issue: CLOSE_IN_ISSUE,
    says: "chains of three or more caught bodies inside 1 AU kept whole (Izidoro 2017, 2021: at most 10 %)",
  });
  const counts = FABRYCKY.map((_, index) =>
    found.reduce((sum, { seen }) => sum + seen.counts[index], 0),
  );
  for (const index of [1, 2]) {
    const target = FABRYCKY[index] / FABRYCKY[index - 1];
    rows.push({
      id: `seen-${index + 1}`,
      made: counts[index] / counts[index - 1],
      target: Number(target.toFixed(3)),
      bound: [Number((target / 2).toFixed(3)), Number((target * 2).toFixed(3))],
      issue: index === 1 ? FULL_ISSUE : null,
      says: `seen with ${index + 1} over seen with ${index} (Fabrycky 2014: ${FABRYCKY[index]} over ${FABRYCKY[index - 1]})`,
    });
  }
  const tallied = (key: "singles" | "multis") => {
    const [sum, weight] = found.reduce(
      ([one, two], { seen }) => [one + seen[key][0], two + seen[key][1]],
      [0, 0],
    );
    return sum / Math.max(weight, 1e-12);
  };
  rows.push(
    {
      id: "seen-alone",
      made: tallied("singles"),
      target: 0.32,
      bound: [0.16, 0.64],
      issue: COLD_ISSUE,
      says: "mean stretch of planets seen alone (Xie 2016)",
    },
    {
      id: "seen-together",
      made: tallied("multis"),
      target: 0.04,
      bound: [0, 0.07],
      issue: null,
      says: "mean stretch of planets seen with others (Xie 2016: under 0.07)",
    },
  );
  const ratios = found.flatMap(({ seen }) => seen.ratios);
  const shareOf = (pairs: [number, number][], test: (value: number) => boolean) =>
    pairs.filter(([value]) => test(value)).reduce((sum, [, weight]) => sum + weight, 0) /
    Math.max(
      pairs.reduce((sum, [, weight]) => sum + weight, 0),
      1e-12,
    );
  const upto = ratios.filter(([ratio]) => ratio <= 4);
  rows.push(
    {
      id: "periods-1.5",
      made: shareOf(upto, (ratio) => ratio < 1.5),
      target: 0.097,
      bound: [0.048, 0.194],
      issue: TIGHT_ISSUE,
      says: "seen neighbours closer than 1.5 in period (Fabrycky 2014, fig. 4)",
    },
    {
      id: "periods-2",
      made: shareOf(upto, (ratio) => ratio < 2),
      target: 0.4,
      bound: [0.2, 0.8],
      issue: TIGHT_ISSUE,
      says: "seen neighbours closer than 2 in period (Fabrycky 2014, fig. 4)",
    },
    {
      id: "periods-2.1",
      made:
        shareOf(upto, (ratio) => ratio >= 2 && ratio < 2.1) /
        Math.max(
          shareOf(upto, (ratio) => ratio >= 1.9 && ratio < 2),
          1e-12,
        ),
      target: 2,
      bound: [1, 4],
      issue: TIGHT_ISSUE,
      says: "seen at 2.0 to 2.1 over 1.9 to 2.0 in period (Fabrycky 2014, fig. 4: 44 over 22)",
    },
  );
  const apart = found.flatMap(({ seen }) => seen.apart).sort((one, two) => one[0] - two[0]);
  const whole = apart.reduce((sum, [, weight]) => sum + weight, 0);
  let middle = 0;
  for (let index = 0, sum = 0; index < apart.length; index++) {
    sum += apart[index][1];
    if (sum >= whole / 2) {
      middle = apart[index][0];
      break;
    }
  }
  const heavier = found.reduce(
    ([one, two], { seen }) => [one + seen.heavier[0], two + seen.heavier[1]],
    [0, 0],
  );
  rows.push(
    {
      id: "apart",
      made: middle,
      target: 21.9,
      bound: [10.95, 43.8],
      issue: null,
      says: "seen neighbours, median spacing in mutual Hill radii (Weiss 2018, fig. 14)",
    },
    {
      id: "apart-10",
      made: shareOf(apart, (value) => value >= 10),
      target: 0.93,
      bound: [0.465, 1],
      issue: null,
      says: "seen neighbours 10 mutual Hill radii or more apart (Weiss 2018)",
    },
    {
      id: "heavier",
      made: heavier[0] / Math.max(heavier[1], 1e-12),
      target: 0.654,
      bound: [0.327, 1],
      issue: null,
      says: "seen neighbours with the outer heavier (Weiss 2018: 0.654 larger)",
    },
  );
  HSU.rates.forEach((rates, band) => {
    const [small, large] = [HSU.sizes[band], HSU.sizes[band + 1]];
    rates.forEach((target, bin) => {
      const [short, long] = [HSU.periods[bin], HSU.periods[bin + 1]];
      const made =
        found
          .flatMap(({ bodies }) => bodies)
          .filter(
            ({ orbit, size }) =>
              size >= small && size < large && daysOf(orbit) >= short && daysOf(orbit) < long,
          ).length / count;
      const bound: [number, number] = [target / 2, target * 2];
      rows.push({
        id: `hsu-${small}-${short}`,
        made,
        target,
        bound,
        issue: made >= bound[0] && made <= bound[1] ? null : CLOSE_IN_ISSUE,
        says: `planets of ${small} to ${large} Earth radii a star on orbits of ${short} to ${long} days (Hsu 2019, table 2, summed)`,
      });
    });
  });
  return rows;
}

export function linesOf(found: Disk[]): string[] {
  const count = found.length;
  const crossed = found
    .map(({ crossed: time }) => time)
    .filter((time) => time !== undefined)
    .sort((one, two) => one - two);
  const perHost = (key: "formed" | "bodies") => {
    const held = found
      .map((disk) => disk[key].filter(({ mass }) => mass >= 300).length)
      .filter((count) => count > 0);
    return mean(held).toFixed(2);
  };
  const withGiant = (key: "formed" | "bodies") =>
    (
      (100 * found.filter((disk) => disk[key].some(({ mass }) => mass >= 300)).length) /
      count
    ).toFixed(1);
  const beyond =
    (100 *
      found.flatMap(({ bodies }) => bodies).filter(({ mass, orbit }) => mass >= 30 && orbit > 30.7)
        .length) /
    count;
  const chains = found.filter(({ chain }) => chain !== undefined);
  const broken = chains
    .map(({ broken: time }) => time)
    .filter((time) => time !== undefined)
    .sort((one, two) => one - two);
  const small = (bodies: Kept[]) =>
    bodies.filter(({ mass, orbit }) => mass >= 2 && mass <= 10 && orbit < 1).length;
  const summed = (pick: (disk: Disk) => number) =>
    found.reduce((sum, disk) => sum + pick(disk), 0) / count;
  const share = (test: (disk: Disk) => boolean) =>
    ((100 * found.filter(test).length) / count).toFixed(1);
  const between = (inner: number, outer: number) =>
    perHundredOf(found, 30, inner, outer).toFixed(1);
  const percentOf = (span: 1 | 2) =>
    (
      (100 * summed(({ seen }) => seen.found[span])) /
      Math.max(
        summed(({ seen }) => seen.found[0]),
        1e-12,
      )
    ).toFixed(1);
  const hosts = hostsOf(found, SURVEYED);
  const inside = (orbit: number) =>
    found.reduce(
      (sum, { formed }) =>
        sum + formed.filter((body) => body.mass >= 1 && body.orbit < orbit).length,
      0,
    );
  const heaviest = (key: "formed" | "bodies") => {
    const masses = found
      .map((disk) =>
        Math.max(
          0,
          ...disk[key]
            .filter(({ mass, orbit }) => mass < SMALL.most && orbit < SMALL.within)
            .map(({ mass }) => mass),
        ),
      )
      .sort((one, two) => one - two);
    return (masses[Math.floor(SMALL.share * (masses.length - 1))] ?? 0).toFixed(1);
  };
  const drawnTimes = found
    .flatMap(({ drawn }) => drawn.map(({ time }) => time))
    .sort((one, two) => one - two);
  const [closest, close] = binOf(ORBIT_BINS, 0);
  const first = found
    .flatMap(giantsOf)
    .filter(({ mass, orbit }) => mass < 6000 && orbit >= closest && orbit < close).length;
  return [
    `Giants of 30 to 6000 Earths a hundred stars: ${between(2, 8)} from 2 to 8 AU, ${between(8, 32)} from 8 to 32 AU; disks with one inside 20 AU ${share((disk) => giantsOf(disk).some(({ orbit }) => orbit < 20))} %.`,
    `Giants of 30 to 6000 Earths from ${closest.toFixed(3)} to ${close.toFixed(3)} AU, the first bin of Fulton and others 2021: ${first} in all.`,
    `Stars with a giant inside ${SURVEYED.reach} AU pulling over ${SURVEYED.pull} m/s: ${((100 * hosts.filter((host) => host).length) / count).toFixed(1)} %; counted as Fischer and Valenti 2005, inside ${COUNTED.reach.toFixed(2)} AU over ${COUNTED.pull} m/s, rising as 10 to ${slopeOfIron(found, hostsOf(found, COUNTED)).toFixed(2)} times the iron.`,
    `Disks with a body of 2 to 10 Earths inside 1 AU at the gas's end: ${share(({ formed }) => small(formed) > 0)} %; bodies of an Earth or more then ${summed(({ formed }) => formed.filter(({ mass }) => mass >= 1).length).toFixed(1)} a disk.`,
    `Giants cross in ${((100 * crossed.length) / count).toFixed(1)} % of disks, median ${(crossed[crossed.length >> 1] / YEAR / 1e6).toFixed(1)} Myr, from ${(crossed[0] / YEAR / 1e6).toFixed(1)} to ${(crossed[crossed.length - 1] / YEAR / 1e6).toFixed(0)}.`,
    `Disks with a giant of 300 Earths: ${withGiant("formed")} % at the gas's end, ${withGiant("bodies")} % after; ${perHost("formed")} such giants a disk that has one at the gas's end, ${perHost("bodies")} after.`,
    `Giants of 30 Earths or more beyond 30.7 AU: ${beyond.toFixed(1)} a hundred stars.`,
    `Chains: ${chains.length} disks, ${broken.length} broken, median ${(broken[broken.length >> 1] / 1e6).toFixed(2)} Myr after start.`,
    `Bodies of 2 to 10 Earths inside 1 AU: ${mean(found.map(({ bodies }) => small(bodies))).toFixed(2)} a star, ${mean(found.map(({ formed }) => small(formed))).toFixed(2)} at the gas's end.`,
    `Planets crossing the Sun: ${summed(({ seen }) => seen.found[0]).toFixed(3)} a disk and look, found by Kepler ${percentOf(1)} % in 16 months and ${percentOf(2)} % in 47.`,
    `Seen by number: ${FABRYCKY.map((_, index) => found.reduce((sum, { seen }) => sum + seen.counts[index], 0).toFixed(1)).join(", ")}.`,
    `Encounters: ${mean(found.map(({ events }) => events)).toFixed(1)} a disk, most ${Math.max(...found.map(({ events }) => events))}.`,
    `Thrown out ${summed(({ ejected }) => ejected.length).toFixed(2)}, fallen ${summed(({ fallen }) => fallen.length).toFixed(2)}, merged ${summed(({ joined }) => joined).toFixed(2)} a disk.`,
    `Drawn into the star by its tide: ${summed(({ drawn }) => drawn.length).toFixed(2)} a disk, ${summed(({ drawn }) => drawn.filter(({ mass }) => mass >= 1).length).toFixed(2)} of an Earth or more, ${(drawnTimes[drawnTimes.length >> 1] / 1e9).toFixed(2)} billion years after the start on the median.`,
    `Fallen into the star in the gas: ${summed(({ fell }) => fell).toFixed(2)} a disk.`,
    `Bodies of an Earth or more at the gas's end inside ${INNERMOST[0]} AU: ${inside(INNERMOST[0])} in all, ${inside(INNERMOST[1])} inside ${INNERMOST[1]} AU; after, planets of ${HSU.sizes[0]} Earth radius or more under ${HSU.periods[0]} days: ${summed(({ bodies }) => bodies.filter(({ orbit, size }) => size >= HSU.sizes[0] && daysOf(orbit) < HSU.periods[0]).length).toFixed(3)} a star.`,
    `The heaviest body under ${SMALL.most} Earths inside ${SMALL.within} AU of a disk, at the ${100 * SMALL.share}th percentile of disks: ${heaviest("formed")} Earths at the gas's end, ${heaviest("bodies")} after.`,
  ];
}
