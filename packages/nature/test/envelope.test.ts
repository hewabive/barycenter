import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { HYDROGEN_ADIABATS } from "../src/adiabats.ts";
import { envelopeAfterOf, envelopeRateOf, envelopeTermsOf } from "../src/cores.ts";
import {
  type CoreAt,
  envelopeOf,
  envelopeTrackOf,
  gasOpacityOf,
  gasStateOf,
} from "../src/envelope.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  EARTH_MASS,
  GAS_WEIGHT,
  GRAVITY,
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

const coreOf =
  (points: number[][]) =>
  (time: number): CoreAt => {
    const at = Math.min(
      points.length - 1,
      Math.max(
        1,
        points.findIndex(([when]) => when * MEGAYEAR > time),
      ),
    );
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

test("one long step leaves an envelope that stalls where a thousand short ones leave it, however little gas it began with", () => {
  const orbit = 5 * AU;
  const span = 0.1 * MEGAYEAR;
  const order = 1 + 1.362;
  const least = order ** (-1 / order);
  for (const earths of [1, 2, 3, 4, 6, 8]) {
    const core = earths * EARTH_MASS;
    const terms = envelopeTermsOf(core, 0, 67, 1e-8, orbit, SUN_MASS, (100 * core) / span);
    for (const share of [1e-8, 1e-7, 1e-6, 1e-5, 1e-4, 1e-3, 1e-2]) {
      let envelope = share * core;
      for (let step = 0; step < 1000; step++) {
        envelope = envelopeAfterOf(terms, envelope, span / 1000, core);
      }
      const ratio = envelopeAfterOf(terms, share * core, span, core) / envelope;
      const told = `${earths} Earths from ${share}: ${ratio}, ${envelope / core}`;
      assert.ok(envelope < 0.4 * core, told);
      assert.ok(ratio > 0.99 * least && ratio < 1, told);
    }
  }
});

test("a step of the envelope ends at the first mass that closes it, also where it begins near the stall and heavier masses close it too", () => {
  for (const earths of [5, 10, 20, 40]) {
    const core = earths * EARTH_MASS;
    const terms = envelopeTermsOf(core, 0, 67, 1e-9, 5 * AU, SUN_MASS, (1e-2 * EARTH_MASS) / YEAR);
    for (const share of [1e-8, 1e-6, 1e-4, 1e-2, 0.1, 0.2, 0.25, 0.3]) {
      const from = share * core;
      for (let span = 100 * YEAR; span < MEGAYEAR; span *= 1.2) {
        const missOf = (mass: number) => mass - from - span * envelopeRateOf(terms, mass, core);
        const most = from + span * terms.held;
        let first = from;
        while (first < Math.min(most, 2 * core) && missOf(first) < 0) {
          first *= 1.002;
        }
        const closed = first < 2 * core ? Math.min(first, most) : most;
        const ratio = envelopeAfterOf(terms, from, span, core) / closed;
        const told = `${earths} Earths from ${share} in ${span / YEAR} years: ${ratio}`;
        assert.ok(ratio > 0.997 && ratio < 1.001, told);
      }
    }
  }
});

const fastCrossoverOf = (
  points: number[][],
  nebula: (time: number) => { heat: number; surface: number; height: number },
  orbit: number,
  star: number,
  start = 0,
) => {
  const core = coreOf(points);
  const [first, last] = [points[0][0] * MEGAYEAR, points[points.length - 1][0] * MEGAYEAR];
  const steps = 20000;
  let envelope = start * EARTH_MASS;
  for (let step = 1; step <= steps; step++) {
    const time = first + ((last - first) * step) / steps;
    const { mass, rate } = core(time);
    const { heat, surface, height } = nebula(time);
    const density = surface / (Math.sqrt(2 * Math.PI) * height);
    const terms = envelopeTermsOf(mass, rate, heat, density, orbit, star, Number.POSITIVE_INFINITY);
    envelope = envelopeAfterOf(terms, envelope, (last - first) / steps, mass);
    if (envelope >= mass) {
      return time / MEGAYEAR;
    }
  }
  return Number.POSITIVE_INFINITY;
};

const mediumOf = (rows: number[][], orbit: number) => (time: number) => {
  const at = Math.min(
    rows.length - 1,
    Math.max(
      1,
      rows.findIndex(([when]) => when * MEGAYEAR > time),
    ),
  );
  const [before, after] = [rows[at - 1], rows[at]];
  const share = Math.min(1, Math.max(0, (time / MEGAYEAR - before[0]) / (after[0] - before[0])));
  const [heat, surface, height] = [1, 2, 3].map((k) => before[k] * (after[k] / before[k]) ** share);
  return { heat, surface, height: height * orbit };
};

test("the fast envelope of a core runs away within 1.25 times of the detailed one in example A", () => {
  const late =
    fastCrossoverOf(EXAMPLE_A_CORE, nebulaAt(9.55 * AU, 48, 600), 9.55 * AU, SUN_MASS) / 0.9864;
  assert.ok(late > 1 / 1.25 && late < 1.25, `example A ${late}`);
});

test("the fast envelope of a core runs away within 1.25 times of the detailed one from the stall of giant 1", {
  todo: "it runs away 1.29 times as late from its stall: issue #399, envelopes.md",
}, () => {
  const crossover = fastCrossoverOf(
    GIANT_ONE_CORE,
    nebulaAt(3.8 * AU, 76, 1373),
    3.8 * AU,
    SUN_MASS,
  );
  const stalled = (crossover - 0.39) / (0.4751 - 0.39);
  assert.ok(stalled > 1 / 1.25 && stalled < 1.25, `giant 1 ${stalled}`);
});

interface InnerCore {
  star: number;
  orbit: number;
  envelope: number;
  core: number[][];
  medium: number[][];
}

const INNER_CORES: { held: InnerCore[]; missed: InnerCore[] } = JSON.parse(
  readFileSync(new URL("./inner-cores.json", import.meta.url), "utf8"),
);

const INNER_FAULTS: Record<number, string> = {
  0.09345:
    "its fast envelope runs away 0.43 times as late from its start: issue #399, envelopes.md",
  0.1612: "its fast envelope runs away 0.74 times as late from its start: issue #399, envelopes.md",
  0.7165: "its fast envelope runs away 1.34 times as late from its start: issue #399, envelopes.md",
  0.1061:
    "its fast envelope runs away at 2.71 million years and its detailed one not by 3.22: issue #399, envelopes.md",
  0.3116:
    "its fast envelope runs away at 5.85 million years and its detailed one not by 5.98: issue #399, envelopes.md",
  0.9051:
    "its fast envelope runs away at 7.22 million years, as its disk ends, and its detailed one not: issue #399, envelopes.md",
  0.1: "its fast envelope runs away 0.79 times as late from its start: issue #399, envelopes.md",
  0.1375: "its fast envelope runs away 0.77 times as late from its start: issue #399, envelopes.md",
  0.6456:
    "the track of its detailed envelope ends at its start without a verdict, its step shrunk to 3e-6 years as its core grows 7 Earths in a thousand years: issue #424, envelopes.md",
  0.5816:
    "the track of its detailed envelope stops 490 years from its start, where the growth of its core falls 45 times, and reads its last step of 4e-5 years as running away: issue #424, envelopes.md",
  0.02421:
    "its detailed envelope holds no structure with the 0.021 Earths of gas the module gives it at its start, and its track is empty: issue #423, cores.md",
  0.04215:
    "its detailed envelope holds no structure with the 1.66 Earths of gas the module gives it at its start, and its track is empty: issue #423, cores.md",
  0.07035:
    "its detailed envelope holds no structure with the 0.947 Earths of gas the module gives it at its start, as gas that lies still holds 0.874 at most there, and its track is empty: issue #423, cores.md",
};

const runsAwayAsDetailed = ({ star, orbit, core, medium, envelope }: InnerCore) => {
  const nebula = mediumOf(medium, orbit * AU);
  const first = core[0][0];
  const track = envelopeTrackOf({
    star: star * SUN_MASS,
    orbit: orbit * AU,
    icy: false,
    start: first * MEGAYEAR,
    end: core[core.length - 1][0] * MEGAYEAR,
    core: coreOf(core),
    nebula,
    envelope: envelope * EARTH_MASS,
  });
  const fast = fastCrossoverOf(core, nebula, orbit * AU, star * SUN_MASS, envelope);
  const detailed = track.crossover?.time ?? track.detached;
  const ended = (track.nodes.at(-1)?.time ?? 0) / MEGAYEAR;
  const end = core[core.length - 1][0];
  assert.ok(
    detailed !== undefined || ended >= end * (1 - 1e-6),
    `${orbit} AU: the detailed track ends at ${ended} Myr of ${end} without a verdict`,
  );
  if (detailed === undefined) {
    assert.equal(fast, Number.POSITIVE_INFINITY, `${orbit} AU: the fast one at ${fast} Myr`);
  } else {
    const late = (fast - first) / (detailed / MEGAYEAR - first);
    assert.ok(late > 1 / 1.25 && late < 1.25, `${orbit} AU: ${late}`);
  }
};

test("the fast envelope of a core inside 1 AU runs away within 1.25 times of the detailed one, or neither does by the end of its disk", () => {
  for (const core of INNER_CORES.held) {
    runsAwayAsDetailed(core);
  }
});

test("each core inside 1 AU whose fast envelope misses names its fault", () => {
  const orbits = (list: number[]) => [...list].sort((one, two) => one - two);
  assert.deepEqual(
    orbits(INNER_CORES.missed.map(({ orbit }) => orbit)),
    orbits(Object.keys(INNER_FAULTS).map(Number)),
  );
});

for (const core of INNER_CORES.missed) {
  const mass = core.core[core.core.length - 1][1];
  test(
    `the fast envelope of a core of ${mass} Earths at ${core.orbit} AU round ${core.star} Suns runs away within 1.25 times of the detailed one, or neither does by the end of its disk`,
    {
      todo: INNER_FAULTS[core.orbit],
    },
    () => runsAwayAsDetailed(core),
  );
}
