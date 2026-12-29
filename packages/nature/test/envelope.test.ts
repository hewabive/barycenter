import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { columnOf, deepOf, givenIn, leastShareOf, madeAt, solverOf } from "../bin/filling.ts";
import { HYDROGEN_ADIABATS } from "../src/adiabats.ts";
import {
  type CoreAt,
  envelopeOf,
  envelopeTrackOf,
  footOf,
  gasOpacityOf,
  gasStateOf,
} from "../src/envelope.ts";
import { type Filling, filledAfterOf, filledRateOf, fillingOf } from "../src/filling.ts";
import { FILLINGS } from "../src/fillings.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  EARTH_MASS,
  GAS_WEIGHT,
  GRAVITY,
  RADIATION,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";

const AU = ASTRONOMICAL_UNIT;
const MEGAYEAR = 1e6 * YEAR;

const EXAMPLE_A_CORE = [
  [0.01, 0.08728],
  [0.0112, 0.08943],
  [0.0126, 0.09163],
  [0.0141, 0.09389],
  [0.0158, 0.0962],
  [0.0178, 0.09815],
  [0.02, 0.1001],
  [0.0224, 0.1022],
  [0.0251, 0.1042],
  [0.0282, 0.1063],
  [0.0316, 0.1085],
  [0.0355, 0.1107],
  [0.0398, 0.1129],
  [0.0447, 0.1152],
  [0.0501, 0.1175],
  [0.0562, 0.1199],
  [0.0631, 0.1223],
  [0.0708, 0.1258],
  [0.0794, 0.1306],
  [0.0891, 0.1356],
  [0.1, 0.1418],
  [0.1122, 0.1493],
  [0.1259, 0.158],
  [0.1413, 0.17],
  [0.1585, 0.183],
  [0.1778, 0.201],
  [0.1995, 0.2219],
  [0.2239, 0.2498],
  [0.2512, 0.2859],
  [0.2818, 0.3325],
  [0.3162, 0.3968],
  [0.3548, 0.4882],
  [0.3981, 0.6222],
  [0.4467, 0.8286],
  [0.5, 1.146],
  [0.51, 1.219],
  [0.52, 1.295],
  [0.53, 1.375],
  [0.54, 1.462],
  [0.55, 1.564],
  [0.56, 1.676],
  [0.57, 1.793],
  [0.58, 1.916],
  [0.59, 2.046],
  [0.6, 2.182],
  [0.61, 2.34],
  [0.62, 2.512],
  [0.63, 2.694],
  [0.64, 2.886],
  [0.65, 3.088],
  [0.66, 3.3],
  [0.67, 3.524],
  [0.68, 3.77],
  [0.69, 4.04],
  [0.7, 4.326],
  [0.71, 4.629],
  [0.72, 4.947],
  [0.73, 5.283],
  [0.74, 5.636],
  [0.75, 6.008],
  [0.76, 6.399],
  [0.77, 6.809],
  [0.78, 7.24],
  [0.79, 7.725],
  [0.8, 8.258],
  [0.81, 8.82],
  [0.82, 9.412],
  [0.83, 10.04],
  [0.84, 10.71],
  [0.85, 11.63],
  [0.86, 12.61],
  [0.87, 13.66],
  [0.88, 14.79],
  [0.89, 15.86],
  [0.9, 16.81],
  [0.91, 17.81],
  [0.92, 18.86],
  [0.93, 19.95],
  [0.94, 21.1],
  [0.95, 22.3],
  [0.96, 23.55],
  [0.97, 24.86],
  [0.98, 26.19],
  [0.99, 27.27],
  [1.0, 28.35],
  [1.01, 29.46],
  [1.02, 30.68],
  [1.03, 32.91],
  [1.04, 35.61],
  [1.05, 38.21],
  [1.06, 40.4],
  [1.07, 44.66],
];

const EXAMPLE_A_ENVELOPE = [
  0.0088, 0.0165, 0.0339, 0.0693, 0.099, 0.1262, 0.1707, 0.225, 0.2796, 0.3845, 0.4995, 0.6078,
];

const GIANT_ONE_CORE = [
  [0.008, 0.08],
  [0.066, 0.2],
  [0.093, 0.32],
  [0.112, 0.48],
  [0.128, 0.66],
  [0.143, 0.91],
  [0.157, 1.21],
  [0.171, 1.58],
  [0.188, 2.06],
  [0.215, 2.98],
  [0.219, 3.23],
  [0.231, 4.04],
  [0.253, 5.72],
  [0.261, 6.33],
  [0.267, 6.84],
  [0.281, 7.85],
  [0.293, 8.47],
  [0.299, 8.77],
  [0.307, 9.06],
  [0.313, 9.24],
  [0.32, 9.35],
  [0.33, 9.47],
  [0.339, 9.55],
  [0.347, 9.81],
  [0.353, 9.97],
  [0.359, 10.08],
  [0.372, 10.22],
  [0.389, 10.31],
  [0.413, 10.35],
  [0.453, 10.37],
  [0.611, 10.42],
];

const pieceAt = (rows: number[][], time: number) => {
  const next = rows.findIndex(([when]) => when * MEGAYEAR > time);
  return next < 0 ? rows.length - 1 : Math.max(1, next);
};

const coreOf =
  (points: number[][]) =>
  (time: number): CoreAt => {
    const at = pieceAt(points, time);
    const [[before, low], [after, high]] = [points[at - 1], points[at]];
    const rate = ((high - low) * EARTH_MASS) / ((after - before) * MEGAYEAR);
    return { mass: low * EARTH_MASS + rate * (time - before * MEGAYEAR), rate };
  };

const nebulaAt = (orbit: number, heat: number, surface: number) => {
  const turn = Math.sqrt((GRAVITY * SUN_MASS) / orbit ** 3);
  const height = Math.sqrt((BOLTZMANN * heat) / (GAS_WEIGHT * DALTON)) / turn;
  return () => ({ heat, surface, height });
};

test("the gas opacity fit of Freedman and others 2014 gives their own test values", () => {
  for (const [pressure, heat, expected] of [
    [0.1, 100, 1.4289e-8],
    [1e5, 1000, 1.3942e-2],
    [1e8, 3000, 2.0059],
  ]) {
    const found = gasOpacityOf(pressure, heat) * 10;
    assert.ok(Math.abs(found / expected - 1) < 1e-3, `${heat} K: ${found}`);
  }
});

test("the envelope gas joins the adiabats of Chabrier and Debras 2021", () => {
  const { pressure, fine, density, heat } = HYDROGEN_ADIABATS;
  for (const row of [10, 15, 20]) {
    for (const level of [8, 9, 10]) {
      const column = Math.round((level - pressure.from) / pressure.step);
      const state = gasStateOf(10 ** level, 10 ** (fine * heat[row][column]));
      const ratio = state.density / 10 ** (fine * density[row][column]);
      assert.ok(Math.abs(ratio - 1) < 0.02, `row ${row} at 1e${level} Pa: ${ratio}`);
    }
  }
  const [molecules, atoms] = [(1 - 0.2703) / 2.01588, 0.2703 / 4.002602];
  const held = (2.5 * molecules + 1.5 * atoms) / (molecules + atoms);
  const molecular = gasStateOf(1e3, 500).adiabatic;
  assert.ok(Math.abs(molecular - 1 / (1 + held)) < 2e-3, `${molecular}`);
});

test("envelope gas pressed past the coldest adiabat of Chabrier and Debras grows no denser than its pressure, nor by its cold", () => {
  const { pressure, fine, density, heat } = HYDROGEN_ADIABATS;
  const heats = [100, 300, 1000, 1549, 2000, 3000];
  for (let level = 8; level < 13; level += 0.05) {
    for (const kelvin of heats) {
      const steep = gasStateOf(10 ** (level + 0.05), kelvin).density;
      const ratio = steep / gasStateOf(10 ** level, kelvin).density;
      assert.ok(ratio > 1 && ratio < 10 ** 0.05, `${kelvin} K at 1e${level} Pa: ${ratio}`);
    }
  }
  for (const level of [10, 11, 12]) {
    const column = Math.round((level - pressure.from) / pressure.step);
    const edge = 10 ** (fine * heat[0][column]);
    const cold = gasStateOf(10 ** level, edge / 4);
    const ratio = cold.density / 10 ** (fine * density[0][column]);
    assert.ok(Math.abs(ratio - 1) < 0.02, `1e${level} Pa: ${ratio}`);
    assert.ok(cold.energy < gasStateOf(10 ** level, edge).energy, `1e${level} Pa`);
  }
});

test("critical cores of Ikoma and others 2000 lie between grains held to 170 K and to 1600 K", () => {
  const rate = (1e-6 * EARTH_MASS) / YEAR;
  for (const [opacity, critical] of [
    [1e-3, 2.15 * 10 ** 0.276],
    [1e-2, 3.74 * 10 ** 0.291],
  ]) {
    const core = critical * EARTH_MASS;
    const coreRadius = Math.cbrt((3 * core) / (4 * Math.PI * 5500));
    const heldTo = (below: number) =>
      envelopeOf({
        star: SUN_MASS,
        orbit: 5.2 * AU,
        core,
        coreRadius,
        luminosity: (GRAVITY * core * rate) / coreRadius,
        heat: 123,
        density: 1.5e-8,
        grains: { opacity, below },
        hill: false,
      });
    assert.equal(heldTo(170), undefined, `${opacity}: an envelope below 170 K`);
    assert.ok(heldTo(1600) !== undefined, `${opacity}: no envelope below 1600 K`);
  }
});

test("example A of NGPPS I: its envelope from 4 to 15 Earths and when it runs away; its core then is short of theirs (#117)", () => {
  const track = envelopeTrackOf({
    star: SUN_MASS,
    orbit: 9.55 * AU,
    icy: true,
    start: 0.01 * MEGAYEAR,
    end: 1.07 * MEGAYEAR,
    core: coreOf(EXAMPLE_A_CORE),
    nebula: nebulaAt(9.55 * AU, 48, 600),
  });
  const envelopeAt = (core: number) => {
    const after = track.nodes.findIndex((node) => node.core >= core * EARTH_MASS);
    const [before, node] = [track.nodes[after - 1], track.nodes[after]];
    const share = (core * EARTH_MASS - before.core) / (node.core - before.core);
    return (before.envelope + share * (node.envelope - before.envelope)) / EARTH_MASS;
  };
  EXAMPLE_A_ENVELOPE.forEach((theirs, index) => {
    const ratio = envelopeAt(index + 4) / theirs;
    assert.ok(ratio > 0.8 && ratio < 1.25, `${index + 4} Earths: ${ratio}`);
  });
  const last = track.nodes.at(-1);
  assert.ok(last !== undefined && track.detached !== undefined);
  const end = track.crossover ?? { time: track.detached, core: last.core };
  const late = (1.059 * MEGAYEAR) / end.time;
  assert.ok(late > 1 / 1.25 && late < 1.25, `runs away at ${end.time / MEGAYEAR} Myr`);
  const short = (40 * EARTH_MASS) / end.core;
  assert.ok(short > 1 / 1.49 && short < 1.49, `core ${end.core / EARTH_MASS} Earths`);
});

test("giant 1 of NGPPS II, their Fig. 14: from its stall to crossover, faster than theirs (#117)", () => {
  const track = envelopeTrackOf({
    star: SUN_MASS,
    orbit: 3.8 * AU,
    icy: true,
    start: 0.03 * MEGAYEAR,
    end: 0.6 * MEGAYEAR,
    core: coreOf(GIANT_ONE_CORE),
    nebula: nebulaAt(3.8 * AU, 76, 1373),
  });
  assert.ok(track.crossover !== undefined);
  const span = track.crossover.time / MEGAYEAR - 0.39;
  const ratio = (0.5485 - 0.39) / span;
  assert.ok(ratio > 1 / 1.87 && ratio < 1.87, `${span} Myr from the stall`);
  const stalled = track.crossover.core / EARTH_MASS;
  assert.ok(Math.abs(stalled - 10.38) < 0.05, `${stalled} Earths`);
});

interface Seen {
  core: number;
  heat: number;
  density: number;
  hill: number;
}

const SEEN: Seen[] = [
  { core: 2.1, heat: 25, density: 5.1e-10, hill: 3.2 },
  { core: 3.49, heat: 275, density: 2.1e-5, hill: 0.57 },
  { core: 4.19, heat: 306, density: 3.6e-5, hill: 0.63 },
  { core: 6.3, heat: 318, density: 3.6e-5, hill: 0.59 },
  { core: 7.66, heat: 352, density: 5.3e-5, hill: 0.51 },
  { core: 10.3, heat: 140, density: 5.8e-7, hill: 0.25 },
];

const settingOf = ({ core, density, hill }: Seen) => ({
  core: core * EARTH_MASS,
  density,
  hill,
});

const NEAR_BORDERS: Seen[] = [
  { core: 3.38, heat: 811, density: 8.36e-5, hill: 1.06 },
  { core: 3.55, heat: 679, density: 5.44e-5, hill: 0.742 },
  { core: 4.8, heat: 703, density: 7.64e-5, hill: 0.525 },
  { core: 5.1, heat: 872, density: 2.25e-5, hill: 0.676 },
  { core: 4.19, heat: 306, density: 3.64e-5, hill: 0.629 },
  { core: 13.1, heat: 360, density: 6.51e-5, hill: 0.317 },
];

function filledIn({ core, density, hill }: Seen, heat: number, solids = 0, held = 1e30): Filling {
  const mass = core * EARTH_MASS;
  const bondi = (GRAVITY * mass * GAS_WEIGHT * DALTON) / (BOLTZMANN * heat);
  return fillingOf(mass, heat, density, hill * bondi, deepOf(mass), solids, held);
}

test("a core fills and stops by the table of envelopes, or runs away, on each side of the heat at which the envelope solved for it does", () => {
  for (const seen of NEAR_BORDERS) {
    let [low, high] = [100, 1e4];
    for (let round = 0; round < 40; round++) {
      const middle = Math.sqrt(low * high);
      [low, high] = filledIn(seen, middle).kind === "runs" ? [middle, high] : [low, middle];
    }
    for (const heat of [high / 1.15, high * 1.15]) {
      const solved = leastShareOf(settingOf(seen), heat, 0) === null ? "runs" : "fills";
      const told = `${seen.core} Earths at ${heat} K, border ${high}`;
      assert.equal(filledIn(seen, heat).kind, solved, told);
    }
  }
});

const LIGHT: Seen[] = [
  { core: 0.089, heat: 10, density: 1.2e-11, hill: 21 },
  { core: 0.089, heat: 21.7, density: 3.5e-10, hill: 54 },
  { core: 0.3, heat: 11, density: 1e-10, hill: 14 },
  { core: 0.3, heat: 140, density: 1e-6, hill: 2.5 },
  { core: 1, heat: 10, density: 1e-10, hill: 6 },
  { core: 1.5, heat: 35, density: 1.5e-10, hill: 5 },
];

test("light cores gather no more gas in a million years by the table than by the envelope solved where they stand, within a factor of two, also in gas colder than any of the table", () => {
  for (const seen of LIGHT) {
    const mass = seen.core * EARTH_MASS;
    const column = columnOf(settingOf(seen), seen.heat, false, 6);
    assert.ok(column !== null, `${seen.core} Earths`);
    const { low, high, glows, weights } = column;
    const read = filledIn(seen, seen.heat);
    const solved: Filling = {
      ...read,
      low,
      step: (high - low) / 5,
      glows: Float64Array.from(glows, (glow) => glow - Math.log(deepOf(mass))),
      weights: Float64Array.from(weights),
    };
    const [held, asked] = [read, solved].map((filling) =>
      Math.min(1, filledAfterOf(filling, 1e-9 * mass, MEGAYEAR, mass) / mass),
    );
    const told = `${seen.core} Earths at ${seen.heat} K: ${held} for ${asked}`;
    assert.ok(held / asked > 0.5 && held / asked < 2, told);
  }
});

const givenOff = (seen: Seen) => {
  const mass = seen.core * EARTH_MASS;
  const filling = filledIn(seen, seen.heat);
  const { low, step, glows } = filling;
  const given = { ...givenIn(settingOf(seen), seen.heat), skin: 0 };
  let [gas, shone, dark] = [1e-3 * mass, 0, 0];
  for (let round = 0; round < 400 && gas < mass; round++) {
    const span = (0.03 * gas) / filledRateOf(filling, gas);
    const place = Math.min(5, Math.max(0, (Math.log(gas / mass) - low) / step));
    const at = Math.min(4, Math.floor(place));
    const glow = glows[at] + (place - at) * (glows[at + 1] - glows[at]);
    const { reach = 0, heat } = footOf(mass + gas, given);
    shone += Math.exp(glow) * deepOf(mass) * span;
    dark += 4 * Math.PI * reach ** 2 * RADIATION * heat ** 4 * span;
    gas = filledAfterOf(filling, gas, span, mass);
  }
  assert.ok(gas >= mass, `${seen.core} Earths at ${seen.heat} K`);
  return shone / dark;
};

test("no core gives off more while it gathers its own mass in gas than a black body at its foot would by then", () => {
  const running = [...SEEN, ...LIGHT].filter((seen) => filledIn(seen, seen.heat).kind === "runs");
  assert.ok(running.length > 10);
  for (const seen of running) {
    const share = givenOff(seen);
    assert.ok(share < 1, `${seen.core} Earths at ${seen.heat} K: ${share}`);
  }
});

const TOO_HOT: Seen[] = [
  { core: 4.87, heat: 1050, density: 2.1e-5, hill: 0.62 },
  { core: 6.49, heat: 1604, density: 1.59e-5, hill: 0.377 },
  { core: 7.02, heat: 1033, density: 1.67e-7, hill: 0.166 },
  { core: 8.39, heat: 1582, density: 2.6e-8, hill: 0.181 },
  { core: 9.02, heat: 1512, density: 1.95e-6, hill: 0.179 },
];

const solvedPaces = (seen: Seen, from: number, to: number, count: number) => {
  const solvedAt = solverOf(settingOf(seen), seen.heat);
  const mass = seen.core * EARTH_MASS;
  let near: number | null = null;
  let [span, last] = [0, 0];
  return Array.from({ length: count }, (_, index) => {
    const share = from * (to / from) ** (index / (count - 1));
    const solved = solvedAt(share, near);
    assert.ok(solved !== null, `${seen.core} Earths at a share of ${share}`);
    near = solved.glow;
    const pace = (share * mass * solved.weight * deepOf(mass)) / Math.exp(solved.glow);
    span += index > 0 ? (0.5 * (pace + last) * Math.log(to / from)) / (count - 1) : 0;
    last = pace;
    return { share, span };
  });
};

test("a core of a made disk takes as long to gather its own mass in gas by the table as by the envelope solved at each share, within a factor of two", () => {
  for (const seen of SEEN) {
    const mass = seen.core * EARTH_MASS;
    const { span } = solvedPaces(seen, 0.02, 1, 15)[14];
    const filling = filledIn(seen, seen.heat);
    const gathers = (by: number) => filledAfterOf(filling, 0.02 * mass, by * span, mass) >= mass;
    const told = `${seen.core} Earths in ${span / MEGAYEAR} million years`;
    assert.ok(!gathers(0.5) && gathers(2), told);
  }
});

test("a core in gas too hot for it to run away holds as much gas after a million years by the table as by the envelope solved at each share, within a factor of two", () => {
  for (const seen of TOO_HOT) {
    const mass = seen.core * EARTH_MASS;
    const least = leastShareOf(settingOf(seen), seen.heat, 1e45);
    const most = leastShareOf(settingOf(seen), seen.heat, 0);
    assert.ok(least !== null && most !== null, `${seen.core} Earths`);
    const track = solvedPaces(seen, 1.03 * least, most / 1.012, 24);
    const held = track.findLast(({ span }) => span <= MEGAYEAR)?.share ?? 0;
    const filling = filledIn(seen, seen.heat);
    const ratio = filledAfterOf(filling, 1e-9 * mass, MEGAYEAR, mass) / mass / held;
    const told = `${seen.core} Earths at ${seen.heat} K: ${ratio} of ${held}`;
    assert.ok(filling.kind === "fills" && held > 5e-4 && ratio > 0.5 && ratio < 2, told);
  }
});

interface MadeCore {
  star: number;
  orbit: number;
  core: number[][];
  medium: number[][];
}

const MADE_CORES: MadeCore[] = JSON.parse(
  readFileSync(new URL("./inner-cores.json", import.meta.url), "utf8"),
);

const mediumOf = (rows: number[][], orbit: number) => (time: number) => {
  const at = pieceAt(rows, time);
  const [before, next] = [rows[at - 1], rows[at]];
  const share = Math.min(1, Math.max(0, (time / MEGAYEAR - before[0]) / (next[0] - before[0])));
  const [heat, surface, height] = [1, 2, 3].map((k) => before[k] * (next[k] / before[k]) ** share);
  return { heat, surface, height: height * orbit };
};

const STEPS = 4000;
const besideTheTable = ({ star, orbit, core, medium }: MadeCore) => {
  const [sun, place] = [star * SUN_MASS, orbit * AU];
  const [massAt, nebula] = [coreOf(core), mediumOf(medium, place)];
  const [start, end] = [core[0][0], core[core.length - 1][0]].map((time) => time * MEGAYEAR);
  const settingAt = (time: number) => {
    const { mass, rate } = massAt(time);
    const { heat, surface, height } = nebula(time);
    const density = surface / (Math.sqrt(2 * Math.PI) * height);
    return { mass, rate, heat, density, hill: place * Math.cbrt(mass / (3 * sun)) };
  };
  const { mass, heat, density, hill } = settingAt(start);
  const bondi = (GRAVITY * mass * GAS_WEIGHT * DALTON) / (BOLTZMANN * heat);
  const setting = { core: mass, density, hill: hill / bondi };
  const least = leastShareOf(setting, heat, 1e45) ?? 0;
  const most = leastShareOf(setting, heat, 0) ?? 1;
  for (const part of [1, 2, 4, 8]) {
    const share = Math.min(part * Math.max(0.005, 1.5 * least), 0.9 * most);
    if (share > 0.5) {
      break;
    }
    const envelope = share * mass;
    const given = { star: sun, orbit: place, icy: false, isStirred: true };
    const track = envelopeTrackOf({ ...given, start, end, core: massAt, nebula, envelope });
    const last = track.nodes.at(-1);
    if (last === undefined || (track.crossover === undefined && last.time < end * (1 - 1e-6))) {
      continue;
    }
    let gas = envelope;
    for (let step = 1; step <= STEPS; step++) {
      const time = start + ((end - start) * step) / STEPS;
      const now = settingAt(time);
      const deep = deepOf(now.mass);
      const filling = fillingOf(now.mass, now.heat, now.density, now.hill, deep, now.rate, 1e30);
      gas = filledAfterOf(filling, gas, (end - start) / STEPS, now.mass);
      if (gas >= now.mass) {
        return { solved: track.crossover?.time ?? end, read: time, start };
      }
    }
    return track.crossover === undefined
      ? { solved: last.envelope, read: gas, start: 0 }
      : { solved: track.crossover.time, read: Number.POSITIVE_INFINITY, start };
  }
  return undefined;
};

const BESIDE = MADE_CORES.map((core) => ({
  told: `${core.star} Suns, ${core.orbit} AU`,
  beside: besideTheTable(core),
}));

test("a core of a made disk inside 1 AU holds as much gas at the end of its disk, or runs away as late, by the table as by the envelope followed in time, within 1.6 times", () => {
  const followed = BESIDE.filter(({ beside }) => beside !== undefined);
  assert.ok(followed.length > BESIDE.length / 2, `${followed.length} of ${BESIDE.length}`);
  for (const { told, beside } of followed) {
    if (beside !== undefined) {
      const ratio = (beside.read - beside.start) / (beside.solved - beside.start);
      assert.ok(ratio > 1 / 1.6 && ratio < 1.6, `${told}: ${ratio}`);
    }
  }
});

test("the envelope of every core of a made disk inside 1 AU can be followed to the end of its disk", {
  todo: "two of 32 break off: issue #424, envelopes.md",
}, () => {
  const broken = BESIDE.filter(({ beside }) => beside === undefined).map(({ told }) => told);
  assert.deepEqual(broken, []);
});

test("one long step leaves an envelope where a thousand short ones leave it, also where falling solids heat it", () => {
  for (const seen of SEEN) {
    const mass = seen.core * EARTH_MASS;
    for (const solids of [0, 1e-8, 1e-7, 1e-6]) {
      const filling = filledIn(
        seen,
        seen.heat,
        (solids * EARTH_MASS) / YEAR,
        (1e-3 * EARTH_MASS) / YEAR,
      );
      for (const share of [1e-6, 1e-3, 0.03, 0.2]) {
        const span = 0.1 * MEGAYEAR;
        let gas = share * mass;
        for (let step = 0; step < 1000; step++) {
          gas = filledAfterOf(filling, gas, span / 1000, mass);
        }
        const ratio = filledAfterOf(filling, share * mass, span, mass) / gas;
        const bound = solids > 0 ? 1.3 : 1.001;
        const told = `${seen.core} Earths from ${share} with ${solids}: ${ratio}, ${gas / mass}`;
        assert.ok(ratio > 1 / bound && ratio < bound, told);
      }
    }
  }
});

test("one setting in 97 of the table of envelopes is as its reference makes it now, and a change of the others alone goes unseen", () => {
  for (let at = 60; at < FILLINGS.borders.length; at += 97) {
    const made = madeAt(at);
    assert.deepEqual(FILLINGS.borders[at], made.borders, `${at}: node bin/fillings.ts`);
    const columns = FILLINGS.columns.slice(
      at * made.columns.length,
      (at + 1) * made.columns.length,
    );
    assert.deepEqual(columns, made.columns, `${at}: node bin/fillings.ts makes the table again`);
  }
});
