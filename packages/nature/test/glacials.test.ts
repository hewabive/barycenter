import assert from "node:assert/strict";
import { test } from "node:test";
import { listeners, type Sounded } from "../src/books.ts";
import {
  type Branches,
  branchesFrom,
  cycleOf,
  type Edges,
  type Found,
  type Passed,
  PHASE_HELD,
  passedOver,
  phaseOf,
  type Reach,
  type Seat,
  type Shares,
  type Side,
  type Sounding,
  spentOf,
  stoodBeside,
  strayed,
} from "../src/glacials.ts";
import { CRITICAL, GIGAYEAR, YEAR } from "../src/physics.ts";
import { type Probe, probeOf } from "../src/probe.ts";
import type { Physics, Surface } from "../src/types.ts";
import { nodesTo } from "../src/water.ts";

interface Model {
  gas: number;
  power: number;
  period: number;
  warm: number;
  open: [number, number][];
}

const VOLCANOES = 7;
const MENOU: Model[] = [
  {
    gas: 1,
    power: 0.5,
    period: 70,
    warm: 0.046,
    open: [
      [0.0221, 273.1],
      [0.0476, 281.7],
      [0.1025, 293.4],
      [0.2208, 303.6],
      [0.4758, 303.7],
    ],
  },
  {
    gas: 1,
    power: 0.5,
    period: 477,
    warm: 0.008,
    open: [
      [4.7331, 273.2],
      [5.4002, 281.8],
      [6.1613, 291.9],
      [7.0296, 298.1],
      [8.0204, 300.4],
    ],
  },
  {
    gas: 3,
    power: 0.5,
    period: 76,
    warm: 0.075,
    open: [
      [0.4539, 273.2],
      [0.6446, 281.4],
      [0.9154, 290.6],
      [1.2999, 301.2],
      [1.8459, 308.4],
    ],
  },
  {
    gas: 3,
    power: 0.5,
    period: 139,
    warm: 0.039,
    open: [
      [2.535, 273.1],
      [3.0401, 280.8],
      [3.6457, 290.1],
      [4.3721, 299.4],
      [5.2431, 304.5],
    ],
  },
  {
    gas: 1,
    power: 0.25,
    period: 517,
    warm: 0.17,
    open: [
      [2.5395, 273.1],
      [3.0441, 281.1],
      [3.6489, 290],
      [4.3739, 299],
      [5.243, 307.8],
    ],
  },
];
const ON_THE_EDGE: Model = {
  gas: 1,
  power: 0.25,
  period: 312,
  warm: 0.28,
  open: [
    [0.455, 273.1],
    [0.6457, 281.4],
    [0.9162, 290.7],
    [1.3002, 300.9],
    [1.8451, 311.4],
  ],
};

const branchesOf = ({ gas, power, open }: Model): { branches: Branches; edges: Edges } => {
  const given = (VOLCANOES * gas) / 1000;
  const drawnAt = (bars: number, heat: number) =>
    (VOLCANOES / 1000) *
    (bars / 3.3e-4) ** power *
    Math.exp(0.09 * (heat - 288)) *
    (1 + 0.045 * (heat - 288)) ** 0.65;
  const [low, high] = [open[0][0], open[open.length - 1][0]];
  return {
    branches: {
      open: open.map(([carbon, heat]) => ({
        carbon,
        given,
        drawn: drawnAt(carbon, heat),
        back: 0,
      })),
      frozen: [low, high].map((carbon) => ({ carbon, given, drawn: 0, back: 0 })),
    },
    edges: { low, high },
  };
};

test("cycles of freeze and thaw between the edges Menou (2015, his figure 3) draws last as long as he says, and are warm for as little", () => {
  for (const model of MENOU) {
    const { branches, edges } = branchesOf(model);
    const { period, warm } = cycleOf(branches, edges);
    const told = `${period.toFixed(0)} for ${model.period} Myr, warm ${warm.toFixed(3)} for ${model.warm}`;
    assert.ok(Math.abs(period / model.period - 1) < 0.08, told);
    assert.ok(warm / model.warm < 2 && warm / model.warm > 0.5, told);
  }
});

test("Menou's cycle of the longest warm spell lies on the edge of a warm balance: read off his figure, its sea draws a quarter less than it is given where it freezes over", () => {
  const { branches } = branchesOf(ON_THE_EDGE);
  const [{ given, drawn }] = branches.open;
  assert.ok(drawn / given > 0.7 && drawn / given < 0.85, `${drawn / given}`);
  assert.ok(branches.frozen.every(({ given, drawn }) => drawn < given));
});

const flat = (carbon: number[], given: number, drawn: number): Reach[] =>
  carbon.map((amount) => ({ carbon: amount, given, drawn, back: 0 }));

test("the warm share of a cycle goes to the whole where its coldest sea draws all it is given, to nothing where its ice does, and stands between the two draws where its edges meet", () => {
  const edges = { low: 1, high: 4 };
  const frozen = flat([1, 4], 1, 0.1);
  let before = 0;
  for (const spare of [1, 1e-2, 1e-4, 1e-8, 1e-15]) {
    const open = [
      { carbon: 1, given: 1, drawn: 1 + spare, back: 0 },
      { carbon: 4, given: 1, drawn: 3, back: 0 },
    ];
    const { warm } = cycleOf({ open, frozen }, edges);
    assert.ok(warm > before && warm < 1, `${spare}: ${warm} after ${before}`);
    before = warm;
  }
  assert.ok(before > 0.92, `${before}`);
  const cold = cycleOf({ open: flat([1, 4], 1, 3), frozen: flat([1, 4], 1, 1 - 1e-6) }, edges);
  assert.ok(cold.warm < 1e-5, `${cold.warm}`);
  const met = { low: 1, high: 1 + 1e-9 };
  const ends = [met.low, met.high];
  const brief = cycleOf({ open: flat(ends, 1, 3), frozen: flat(ends, 1, 0.1) }, met);
  assert.ok(brief.period < 1e-8, `${brief.period}`);
  assert.ok(Math.abs(brief.warm - (1 - 0.1) / (3 - 0.1)) < 1e-6, `${brief.warm}`);
});

const sumOf = ({ open, frozen }: Shares, part: "time" | "change") =>
  [...open, ...frozen].reduce((sum, share) => sum + share[part], 0);

test("a step of a body that turns spends all its time and moves its carbon by what its spells gain and lose, however it is cut", () => {
  const edges = { low: 1, high: 4 };
  const branches = {
    open: [
      { carbon: 1, given: 1, drawn: 1.5, back: 0 },
      { carbon: 2, given: 1, drawn: 4, back: 0 },
      { carbon: 8, given: 1, drawn: 20, back: 0 },
    ],
    frozen: [...flat([0.2, 2], 1, 0.1), { carbon: 4, given: 1, drawn: 0.2, back: 0 }],
  };
  const cycle = cycleOf(branches, edges);
  const starts: Seat[] = [
    { open: true, carbon: 8, held: false },
    { open: true, carbon: 1, held: false },
    { open: false, carbon: 0.2, held: false },
    { open: false, carbon: 3.5, held: false },
    { open: true, carbon: 1.7, held: true },
  ];
  for (const start of starts) {
    for (const span of [0.01, 0.3, 1.9, 50]) {
      const { shares, seat } = spentOf(branches, edges, cycle, start, span);
      const told = `${JSON.stringify(start)} over ${span}`;
      assert.ok(Math.abs(sumOf(shares, "time") / span - 1) < 1e-9, told);
      assert.ok(Math.abs(sumOf(shares, "change") - (seat.carbon - start.carbon)) < 1e-9, told);
      let cut = start;
      for (let part = 0; part < 7; part++) {
        cut = spentOf(branches, edges, cycle, cut, span / 7).seat;
      }
      assert.equal(cut.held, seat.held, told);
      assert.equal(cut.open, seat.open, told);
      assert.ok(Math.abs(cut.carbon / seat.carbon - 1) < 2e-3, `${told}: ${cut.carbon}`);
    }
  }
});

const TURNING = {
  edges: { low: 1, high: 4 },
  branches: {
    open: [
      { carbon: 1, given: 1, drawn: 1.5, back: 0 },
      { carbon: 4, given: 1, drawn: 4, back: 0 },
    ],
    frozen: flat([1, 4], 1, 0.1),
  },
};

test("a step of a part of a turn, of one, three or thirty ends by one rule at the place on the turn its time brings the body to, whole turns warm for the share of the cycle", () => {
  const { branches, edges } = TURNING;
  const cycle = cycleOf(branches, edges);
  const warmOf = ({ open }: Shares) => open.reduce((sum, { time }) => sum + time, 0);
  for (const start of [
    { open: true, carbon: 4, held: true },
    { open: true, carbon: 1.7, held: true },
    { open: false, carbon: 2.2, held: true },
  ]) {
    for (const part of [0, 0.02, 0.3, 0.7, 0.999]) {
      const one = spentOf(branches, edges, cycle, start, part * cycle.span);
      for (const turns of [1, 3, 30]) {
        const { shares, seat } = spentOf(
          branches,
          edges,
          cycle,
          start,
          (turns + part) * cycle.span,
        );
        const told = `${JSON.stringify(start)} over ${turns + part}: ${JSON.stringify(seat)}`;
        assert.equal(seat.open, one.seat.open, told);
        assert.ok(Math.abs(seat.carbon / one.seat.carbon - 1) < 5e-3, told);
        const whole = (warmOf(shares) - warmOf(one.shares)) / (turns * cycle.span);
        assert.ok(Math.abs(whole - cycle.warm) < 1e-3, `${told}: ${whole} for ${cycle.warm}`);
      }
    }
  }
});

test("a body is in its cycle once it has thawed at its edge: freezing over, or left under ice by an edge that moved, it is not", () => {
  const { branches, edges } = TURNING;
  const cycle = cycleOf(branches, edges);
  const inCycle = (open: boolean, carbon: number, turns: number) =>
    spentOf(branches, edges, cycle, { open, carbon, held: false }, turns * cycle.span).seat;
  const fallen = inCycle(true, 9, 1.2);
  assert.ok(!fallen.open && !fallen.held, JSON.stringify(fallen));
  const left = inCycle(true, 0.5, 0.2);
  assert.ok(!left.open && !left.held && left.carbon > 0.5, JSON.stringify(left));
  const thawed = inCycle(false, 3.9, 0.1);
  assert.ok(thawed.open && thawed.held, JSON.stringify(thawed));
  assert.ok(inCycle(true, 1.2, 1.5).held);
});

test("the phase of an age says nothing of the end of a step within a turn, moves it by at most a fifth of the turns beyond the first and rules after many, and each branch closes its books by what it is given and draws", () => {
  const { branches, edges } = TURNING;
  const cycle = cycleOf(branches, edges);
  const start = { open: true, carbon: 4, held: true };
  const placeOf = ({ open, carbon }: Seat): number => {
    let [before, after] = open ? [0, cycle.warm] : [cycle.warm, 1];
    for (let round = 0; round < 30; round++) {
      const middle = (before + after) / 2;
      const there = spentOf(branches, edges, cycle, start, middle * cycle.span).seat.carbon;
      [before, after] = (open ? there > carbon : there < carbon)
        ? [middle, after]
        : [before, middle];
    }
    return before;
  };
  const apartOf = (one: number, other: number) => Math.abs(one - other - Math.round(one - other));
  for (const aimed of [0.02, 0.2, 0.5, 0.95]) {
    for (const turns of [0.01, 0.3, 0.9, 1.4, 2.6, 7.7, 30.2]) {
      const span = turns * cycle.span;
      const { shares, seat } = spentOf(branches, edges, cycle, start, span, aimed);
      const told = `${turns} turns toward ${aimed}: ${JSON.stringify(seat)}`;
      const place = placeOf(seat);
      const loose = Math.max(0, turns - 1) / 5;
      assert.ok(apartOf(place, turns) < loose + 1e-3, `${told}, ${place}`);
      const ruled = turns < 3.5 + cycle.warm || apartOf(place, aimed) < 1e-3;
      assert.ok(ruled, `${told}, ${place}`);
      assert.ok(Math.abs(sumOf(shares, "time") / span - 1) < 1e-9, told);
      assert.ok(Math.abs(sumOf(shares, "change") - (seat.carbon - 4)) < 1e-9, told);
      const under = shares.frozen.reduce((sum, { time }) => sum + time, 0);
      const gained = shares.frozen.reduce((sum, { change }) => sum + change, 0);
      assert.ok(Math.abs(gained - 0.9 * under) < 1e-9 * span, `${told}: ${gained} in ${under}`);
    }
  }
});

test("the phase of a cycle is open for its warm share of all times, runs on with the time, and holds for a thousandth of the age however brief the cycle", () => {
  const [period, warm] = [15, 0.3];
  const times = Array.from({ length: 40_000 }, (_, at) => 100 + (at * 4400) / 40_000);
  const open = times.filter((time) => phaseOf(time, period, 0.37) < warm).length / times.length;
  assert.ok(Math.abs(open - warm) < 0.03, `${open} for ${warm}`);
  const runs = times.slice(1).filter((time, at) => {
    const step = phaseOf(time, period, 0.37) - phaseOf(times[at], period, 0.37);
    return Math.abs(step - Math.round(step) - 0.11 / period) > 1e-6;
  }).length;
  assert.ok(runs <= 4400 / (4 * period), `${runs} starts drawn`);
  const lives = Array.from({ length: 4000 }, (_, at) => (at + 0.5) / 4000);
  const drawn = lives.filter((vigor) => phaseOf(4500, 1e-9, vigor) < warm).length / lives.length;
  assert.ok(Math.abs(drawn - warm) < 0.03, `${drawn} for ${warm}`);
  const [now, soon] = [4500, 4500 + 1e-3].map((time) => phaseOf(time, 1e-9, 0.37));
  assert.ok(Math.abs(soon - now - 1e-3 / (PHASE_HELD * 4500)) < 1e-6, `${now} to ${soon}`);
});

test("carbon laid down that comes back within a step shortens the cycle told and leaves its warm share", () => {
  const edges = { low: 1, high: 4 };
  const branches = { open: flat([1, 4], 1, 3), frozen: flat([1, 4], 1, 0.1) };
  const alone = cycleOf(branches, edges);
  const halved = (branch: Reach[]) => branch.map((one) => ({ ...one, back: one.drawn }));
  const back = cycleOf({ open: halved(branches.open), frozen: halved(branches.frozen) }, edges);
  assert.ok(Math.abs(alone.period / back.period - 2) < 1e-9, `${back.period}`);
  assert.equal(back.warm, alone.warm);
});

const FOLDS = { low: 1, high: 4 };
const BOUNDS = { low: 1e-6, high: 1e6 };

const climateOf =
  (steep: number, asked: number[] = []) =>
  (carbon: number, beside: Sounding | Side) => {
    asked.push(carbon);
    const was = typeof beside === "string" ? beside === "open" : beside.open;
    const open = was ? carbon >= FOLDS.low : carbon > FOLDS.high;
    const drawn = open ? steep * carbon : 0.05;
    return { open, reach: { carbon, given: 1, drawn, back: 0 } };
  };

const seatOf = (open: boolean, carbon: number): Seat => ({ open, carbon, held: false });

test("the edges of both branches are found from any seat, closer where the coldest sea is near a balance", () => {
  const starts: [Seat, Edges | null][] = [
    [seatOf(true, 9), null],
    [seatOf(true, 2.5), null],
    [seatOf(false, 0.2), null],
    [seatOf(false, 3), FOLDS],
    [
      { ...seatOf(false, 2), held: true },
      { low: 0.9, high: 4.3 },
    ],
  ];
  for (const [steep, near] of [
    [2, 0.02],
    [1.02, 0.0025],
  ]) {
    for (const [seat, edges] of starts) {
      const found = branchesFrom(climateOf(steep), { seat, edges, cold: 0.3 }, BOUNDS);
      const told = `${steep} from ${JSON.stringify(seat)}`;
      assert.ok(found !== null && found.balance === null, told);
      assert.ok(found.edges.low >= 1 && found.edges.low < 1 + near, `${told}: ${found.edges.low}`);
      assert.ok(found.edges.high <= 4 && found.edges.high > 3.92, `${told}: ${found.edges.high}`);
    }
  }
});

test("a search for turns refuses a climate that gives or draws no finite carbon, and names the body it is asked of", () => {
  const start = { seat: seatOf(true, 9), edges: null, cold: 0.3, whose: "a body of 6e22 kg" };
  for (const rates of [
    { given: Number.POSITIVE_INFINITY, drawn: Number.NaN },
    { given: Number.NaN, drawn: 1 },
    { given: 1, drawn: Number.POSITIVE_INFINITY },
  ]) {
    const sound = (carbon: number) => ({ open: true, reach: { carbon, back: 0, ...rates } });
    assert.throws(() => branchesFrom(sound, start, BOUNDS), /a body of 6e22 kg is given/);
  }
});

test("a sea that finds a balance on its way down stays there and holds no cycle", () => {
  for (const seat of [seatOf(true, 9), { ...seatOf(false, 2), held: true }]) {
    const found = branchesFrom(climateOf(0.5), { seat, edges: null, cold: 0.3 }, BOUNDS);
    assert.equal(found?.balance, "open");
    const passed = passedOver(found as NonNullable<typeof found>, seat, 1000);
    assert.equal(passed.cycle, null);
    const from = seat.held ? seat.carbon : 9;
    const change = sumOf(passed.shares, "change");
    assert.ok(Math.abs(passed.seat.carbon - 2) < 0.03, `${passed.seat.carbon}`);
    assert.ok(Math.abs(change - (passed.seat.carbon - from)) < 1e-9, `${change}`);
  }
});

test("a body in its cycle leaves it for a balance from where it stands: frozen it thaws first, open it freezes first", () => {
  const [closed, thawed] = [
    { ...seatOf(false, 2), held: true },
    { ...seatOf(true, 3), held: true },
  ];
  const start = { edges: null, cold: 0.3 };
  const warm = branchesFrom(climateOf(0.5), { ...start, seat: closed }, BOUNDS);
  assert.ok(warm !== null && warm.balance === "open");
  const rising = passedOver(warm, closed, 1);
  assert.ok(
    !rising.seat.open && Math.abs(rising.seat.carbon - 2.95) < 1e-6,
    `${rising.seat.carbon}`,
  );
  const plain = { ...start, seat: seatOf(false, 2) };
  assert.equal(branchesFrom(climateOf(0.5), plain, BOUNDS), null);
  assert.equal(branchesFrom(climateOf(0.5), { ...plain, rises: true }, BOUNDS)?.balance, "open");
  const risen = passedOver(warm, closed, 1000);
  assert.ok(risen.seat.open && Math.abs(risen.seat.carbon - 2) < 0.03, `${risen.seat.carbon}`);
  const under = risen.shares.frozen.reduce((sum, { time }) => sum + time, 0);
  assert.ok(Math.abs(under - 2 / 0.95) < 0.05, `${under}`);
  const cold = branchesFrom(icedLand, { ...start, seat: thawed }, BOUNDS);
  assert.ok(cold !== null && cold.balance === "frozen");
  const falling = passedOver(cold, thawed, 0.1);
  assert.ok(falling.seat.open && falling.seat.carbon < 3, `${falling.seat.carbon}`);
  const rested = passedOver(cold, thawed, 1000);
  assert.ok(!rested.seat.open && Math.abs(rested.seat.carbon / 2 - 1) < 0.02);
  assert.ok(rested.shares.open.some(({ time }) => time > 0));
});

test("a frozen body whose thaw has moved below its carbon stays with the balance beneath it, and thaws where there is none", () => {
  const warmLand = (steep: number) => (carbon: number, beside: Sounding | Side) => {
    const { open, reach } = climateOf(2)(carbon, beside);
    const drawn = open ? reach.drawn : steep * (carbon / FOLDS.high) ** 8;
    return { open, reach: { ...reach, drawn } };
  };
  const seat = seatOf(false, 4.4);
  const start = { seat, edges: null, cold: seat.carbon };
  const kept = branchesFrom(warmLand(3), start, BOUNDS);
  assert.equal(kept?.balance, "frozen");
  const passed = passedOver(kept as NonNullable<typeof kept>, seat, 1000);
  assert.ok(!passed.seat.open && Math.abs(passed.seat.carbon / (4 * 3 ** (-1 / 8)) - 1) < 0.02);
  assert.ok(Math.abs(sumOf(passed.shares, "change") - (passed.seat.carbon - 4.4)) < 1e-9);
  const thawed = branchesFrom(warmLand(0.5), start, BOUNDS);
  assert.equal(thawed?.balance, null);
});

const icedLand = (carbon: number, beside: Sounding | Side): Sounding => {
  const { open, reach } = climateOf(2)(carbon, beside);
  return { open, reach: { ...reach, drawn: open ? 2 * carbon : (carbon / 2) ** 3 } };
};

const swollenLand =
  (past: boolean, steep = 0.1) =>
  (carbon: number, beside: Sounding | Side): Sounding => {
    const { open, reach } = climateOf(steep)(carbon, beside);
    const swells =
      typeof beside === "string"
        ? past && beside === "open"
        : beside.swollen === true || (beside.open && carbon < 1.2 * FOLDS.high);
    return open && swells
      ? { open, swollen: true, reach: { ...reach, drawn: 0.01 * carbon } }
      : { open, reach };
  };

test("a frozen body long past its thaw goes to the sea that stands at its carbon, and not under the swollen air a sea at its thaw goes to", () => {
  const seat = { ...seatOf(false, 20), held: true };
  const found = branchesFrom(swollenLand(false), { seat, edges: null, cold: 0.3 }, BOUNDS);
  assert.ok(found !== null && found.balance === "open");
  assert.ok(found.open.every(({ swollen }) => swollen !== true));
  const { seat: rested } = passedOver(found, seat, 1e5);
  assert.ok(rested.open && Math.abs(rested.carbon / 10 - 1) < 0.02, `${rested.carbon}`);
});

test("a sea under swollen air goes to the balance of that air and one without to its own, though both could stand at the carbon they start from", () => {
  for (const carbon of [6, 9, 20]) {
    for (const [past, rest] of [
      [true, 100],
      [false, 10],
    ] as const) {
      const seat = seatOf(true, carbon);
      const found = branchesFrom(
        swollenLand(past),
        { edges: null, cold: 0.3, seat },
        { ...BOUNDS, high: 1e3 },
      );
      const told = `${past} from ${carbon}`;
      assert.ok(found !== null && found.balance === "open", told);
      assert.ok(
        found.open.every(({ swollen }) => (swollen === true) === past),
        told,
      );
      const { seat: rested } = passedOver(found, seat, 1e5);
      assert.ok(rested.open && Math.abs(rested.carbon / rest - 1) < 0.02, `${rested.carbon}`);
    }
  }
});

test("a sea that goes under swollen air on its way down finds no balance between the two seas", () => {
  for (const seat of [seatOf(true, 9), { ...seatOf(false, 20), held: true }]) {
    const start = { seat, edges: null, cold: 0.3 };
    assert.equal(branchesFrom(swollenLand(false, 2), start, BOUNDS), null, JSON.stringify(seat));
  }
});

test("an open sea with no balance over ice that finds one goes to its edge, freezes and rests there for good, however its step is cut", () => {
  const seat = seatOf(true, 9);
  const start = { seat, edges: null, cold: 0.3 };
  const found = branchesFrom(icedLand, start, BOUNDS);
  assert.ok(found !== null && found.balance === "frozen" && found.open.length > 0);
  const { seat: rested, shares, cycle } = passedOver(found, seat, 1000);
  assert.equal(cycle, null);
  assert.ok(!rested.open && Math.abs(rested.carbon / 2 - 1) < 0.02, `${rested.carbon}`);
  assert.ok(Math.abs(sumOf(shares, "time") / 1000 - 1) < 1e-9);
  assert.ok(Math.abs(sumOf(shares, "change") - (rested.carbon - 9)) < 1e-9);
  const falling = shares.open.reduce((sum, { time }) => sum + time, 0);
  const cut = passedOver(found, seat, falling / 2);
  assert.ok(cut.seat.open && cut.seat.carbon < 9 && cut.seat.carbon > found.open[0].reach.carbon);
  assert.ok(cut.shares.frozen.every(({ time }) => time === 0));
  const after = passedOver(found, cut.seat, 1000 - falling / 2).seat;
  assert.ok(!after.open && Math.abs(after.carbon / rested.carbon - 1) < 1e-6, `${after.carbon}`);
  assert.equal(branchesFrom(climateOf(2), { ...start, leaves: true }, BOUNDS)?.balance, null);
});

test("a sea that has just frozen over at the edge of its open branch stays on the frozen one, however little of the step is left", () => {
  const sound = (carbon: number, beside: Side | Sounding): Sounding => {
    const was = typeof beside === "string" ? beside === "open" : beside.open;
    const open = carbon >= (was ? 5 : 50);
    return { open, reach: { carbon, given: 1, drawn: open ? 10 : carbon / 2, back: 0 } };
  };
  const seat = seatOf(true, 9);
  const found = branchesFrom(sound, { seat, edges: null, cold: 0.3 }, BOUNDS);
  assert.ok(found !== null && found.balance === "frozen");
  const edge = found.open[0].reach.carbon;
  const falling = passedOver(found, seat, 1000).shares.open.reduce(
    (sum, { time }) => sum + time,
    0,
  );
  const { seat: closed } = passedOver(found, seat, falling * (1 + 1e-6));
  assert.ok(!closed.open && closed.carbon <= edge, `${closed.carbon}`);
  assert.ok(closed.carbon > found.edges.high, `${closed.carbon} over ${found.edges.high}`);
  assert.ok(!strayed(found, closed));
  assert.ok(strayed(found, { ...closed, carbon: 1.01 * edge }));
});

test("a body past the edge of its branch leaves it where its step is too short to bring it back", () => {
  const seat = seatOf(false, 20);
  const found = branchesFrom(icedLand, { seat, edges: null, cold: seat.carbon }, BOUNDS);
  assert.ok(found !== null && found.balance === "frozen");
  assert.ok(strayed(found, passedOver(found, seat, 0.1).seat));
  assert.ok(!strayed(found, passedOver(found, seat, 1000).seat));
});

test("where an open sea freezes at more carbon than a frozen one thaws at, both count from the edge of the open one, in short turns whose warm share draws what is given", () => {
  const sound = (carbon: number, beside: Side | Sounding): Sounding => {
    const was = typeof beside === "string" ? beside === "open" : beside.open;
    const open = was ? carbon >= 5 : carbon > 4;
    return { open, reach: { carbon, given: 1, drawn: open ? 1.25 : 0.05, back: 0 } };
  };
  const bounds = { low: 1e-6, high: 1e6 };
  for (const seat of [
    { open: true, carbon: 9, held: false },
    { open: false, carbon: 2, held: false },
    { open: false, carbon: 4.5, held: true },
  ]) {
    const found = branchesFrom(sound, { seat, edges: null, cold: 0.3 }, bounds);
    assert.ok(found !== null && found.balance === null, JSON.stringify(seat));
    assert.ok(Math.abs(found.edges.low / 5 - 1) < 0.021, `${found.edges.low}`);
    const { cycle } = passedOver(found, seat, 1000);
    assert.ok(cycle !== null && cycle.period < 1, `${cycle?.period}`);
    assert.ok(Math.abs(cycle.warm * 1.25 + (1 - cycle.warm) * 0.05 - 1) < 1e-6, `${cycle.warm}`);
  }
});

test("a balance is closed in on until the sea draws what it is given to a hundredth", () => {
  const sound = (carbon: number, beside: Side | Sounding): Sounding => {
    const was = typeof beside === "string" ? beside === "open" : beside.open;
    const open = was ? carbon >= 1 : carbon > 4;
    return { open, reach: { carbon, given: 1, drawn: open ? (carbon / 2.2) ** 5 : 0.05, back: 0 } };
  };
  const seat = { open: true, carbon: 9, held: false };
  const start = { seat, edges: null, cold: 0.3 };
  const found = branchesFrom(sound, start, { low: 1e-6, high: 1e6 });
  assert.ok(found?.balance === "open");
  const passed = passedOver(found, seat, 1000);
  const { reach } = sound(passed.seat.carbon, "open");
  assert.ok(Math.abs(reach.drawn - 1) < 0.02, `${passed.seat.carbon} draws ${reach.drawn}`);
});

test("a sea with a rim of ice that gains carbon rests with its rim, though the carbon the search goes past its balance to melts it", () => {
  type Rimmed = Sounding & { rim: boolean };
  const sound = (carbon: number, beside: Side | Rimmed): Rimmed => {
    const rim = carbon < 2.4 && (typeof beside === "string" || beside.rim);
    const drawn = (rim ? 1 : 1.5) * (carbon / 2.2) ** 5;
    return { open: true, rim, reach: { carbon, given: 1, drawn, back: 0 } };
  };
  const seat = { open: true, carbon: 1.2, held: false };
  const start = { seat, edges: null, cold: 0.3 };
  const found = branchesFrom(sound, start, { low: 1e-6, high: 1e6 });
  assert.ok(found?.balance === "open");
  const rests = passedOver(found, seat, 1000).seat.carbon;
  assert.ok(Math.abs(rests / 2.2 - 1) < 0.01, `it rests at ${rests}`);
});

test("a body at rest where its draw leaps past what it is given is told by the climate that draws nearer to it, and one between two draws without a leap by its own side", () => {
  const drawing = (carbon: number, drawn: number, open: boolean): Sounding => ({
    open,
    reach: { carbon, given: 1, drawn, back: 0 },
  });
  for (const open of [true, false]) {
    const seat = { open, carbon: 1, held: false };
    const [slow, fast] = [drawing(0.9999, 0.95, open), drawing(1.0001, 6, open)];
    assert.equal(stoodBeside([slow, fast], seat), slow);
    const [brisk, still] = [drawing(0.9999, 0.2, open), drawing(1.0001, 1.05, open)];
    assert.equal(stoodBeside([brisk, still], seat), still);
    const [under, over] = [drawing(0.6, 0.9, open), drawing(1.5, 1.3, open)];
    assert.equal(stoodBeside([under, over], seat), open ? over : under);
  }
});

test("a body whose carbon lies beyond the climates of its branch spends its whole step on them, no more and none for less than no time", () => {
  const spends = (open: boolean, carbons: number[], from: number) => {
    const branch = carbons.map((carbon) => ({
      open,
      reach: {
        carbon,
        given: 1,
        drawn: carbon > 2 && carbon < 2.1 ? 9 : (carbon / 2) ** 2,
        back: 0,
      },
    }));
    const none: Sounding[] = [];
    const [low, high] = [carbons[0], carbons[carbons.length - 1]];
    const balance: Side = open ? "open" : "frozen";
    const sides = open ? { open: branch, frozen: none } : { open: none, frozen: branch };
    const seat = { open, carbon: from, held: false };
    return passedOver({ ...sides, edges: { low, high }, balance }, seat, 3);
  };
  for (const open of [true, false]) {
    for (const [from, carbons] of [0.4, 1.1, 1.9, 2, 2.1, 4, 9].flatMap((from) =>
      [
        [1.5, 1.8, 2.3, 3],
        [1.5, 2, 2 * (1 + 1e-5)],
      ].map((carbons): [number, number[]] => [from, carbons]),
    )) {
      const { shares, seat } = spends(open, carbons, from);
      const times = [...shares.open, ...shares.frozen].map(({ time }) => time);
      const label = `${open} from ${from}: ${times}`;
      assert.ok(Math.abs(sumOf(shares, "time") - 3) < 1e-9, label);
      assert.ok(
        times.every((time) => time >= 0),
        label,
      );
      assert.ok(Math.abs(sumOf(shares, "change") - (seat.carbon - from)) < 1e-9, label);
      assert.ok(Math.abs(seat.carbon - 2) <= Math.abs(from - 2) + 1e-6, label);
    }
  }
});

test("a step of any span from any seat, on an edge, within rounding of it or past it, spends all of its time on the branches and tells numbers, and a body whose carbon neither comes nor goes stands", () => {
  const nodesOf = (carbons: number[], given: number, drawn: (carbon: number) => number) =>
    carbons.map((carbon) => ({ carbon, given, drawn: drawn(carbon), back: 0 }));
  const [low, high] = [1, 1.5];
  const wide = [low, 1.2, high];
  const branches = [
    { open: nodesOf([low, high], 1, () => 30), frozen: nodesOf([low, high], 1, () => 0) },
    { open: nodesOf(wide, 1, (carbon) => 1.5 * carbon), frozen: nodesOf(wide, 1, () => 0.9) },
    { open: nodesOf([low, high], 1e-9, () => 1), frozen: nodesOf([low, high], 1e-9, () => 0) },
  ];
  const carbons = [0.3, 0.999, 1.1, 1.499, 1.7, 9].concat(
    [low, high].flatMap((edge) =>
      Array.from({ length: 41 }, (_, at) => edge * (1 + (at - 20) * Number.EPSILON)),
    ),
  );
  const said = ({ shares, seat }: Passed, span: number, told: string) => {
    const all = [...shares.open, ...shares.frozen];
    assert.ok(Number.isFinite(seat.carbon) && seat.carbon > 0, told);
    assert.ok(
      all.every(({ time, change }) => time >= 0 && Number.isFinite(change)),
      told,
    );
    assert.ok(Math.abs(sumOf(shares, "time") / span - 1) < 1e-6, told);
  };
  for (const [at, both] of branches.entries()) {
    const named = {
      open: both.open.map((reach) => ({ open: true, reach })),
      frozen: both.frozen.map((reach) => ({ open: false, reach })),
      edges: { low, high },
    };
    const { span: whole } = cycleOf(both, named.edges);
    for (const balance of [null, "open", "frozen"] as const) {
      for (const open of [true, false]) {
        for (const carbon of carbons) {
          const off = Math.abs(carbon - (open ? low : high));
          for (const span of [1e-9, off, off / 29, 0.3 * whole, whole, 7.7 * whole]) {
            if (span > 0) {
              const passed = passedOver({ ...named, balance }, seatOf(open, carbon), span);
              said(passed, span, `branches ${at}, ${balance}, ${open} at ${carbon} over ${span}`);
            }
          }
        }
      }
    }
  }
  const still = [
    { open: false, reach: { carbon: 0.7, given: 1, drawn: 0, back: 0 } },
    { open: false, reach: { carbon: 1.1, given: 0, drawn: 0, back: 0 } },
    { open: false, reach: { carbon: 1.2, given: 0, drawn: 0, back: 0 } },
  ];
  const found = { open: [], frozen: still, edges: { low: 0.7, high: 1.2 }, balance: "frozen" };
  for (const span of [1e-9, 1, 1e12]) {
    const passed = passedOver(found as Found<Sounding>, seatOf(false, 1.6), span);
    said(passed, span, `still over ${span}`);
    assert.deepEqual(passed.seat, seatOf(false, 1.6), `${span}`);
  }
});

test("a balance a body cannot come to within its step is refused before the edge is sought closely, and only one its walk would have strayed from", () => {
  const start = { edges: null, cold: 0.3 };
  const askedBy = (seat: Seat, more: { span?: number; rises?: boolean }) => {
    const asked: number[] = [];
    const found = branchesFrom(climateOf(0.1, asked), { ...start, seat, ...more }, BOUNDS);
    return { found, asked: asked.length };
  };
  let refused = 0;
  for (const held of [false, true]) {
    for (const carbon of [0.5, 2, 3.5]) {
      const seat = { open: held || carbon < FOLDS.low, carbon, held };
      const whole = askedBy(seat, {});
      if (whole.found === null) {
        assert.ok(!seat.open);
        assert.ok(whole.asked < 0.7 * askedBy(seat, { rises: true }).asked, `${whole.asked}`);
        continue;
      }
      assert.equal(whole.found.balance, "open");
      for (const span of [0.1, 0.5, 1, 2, 4, 8]) {
        const told = `${JSON.stringify(seat)} over ${span}`;
        const { found, asked } = askedBy(seat, { span });
        if (found === null) {
          refused += 1;
          assert.ok(strayed(whole.found, passedOver(whole.found, seat, span).seat), told);
          assert.ok(asked < 0.7 * whole.asked, `${told}: ${asked} of ${whole.asked}`);
        } else {
          assert.deepEqual(found, whole.found, told);
        }
      }
    }
  }
  assert.ok(refused > 3, `${refused}`);
});

const smallAt = (age: number) =>
  probeOf({ suns: 0.7, orbit: 0.52, earths: 0.3, water: 0.002, age: age * GIGAYEAR }).vent?.past ??
  [];

test("a small body that turns has one past whatever age it is read at, and only the step that ends at that age is its own", () => {
  const whole = smallAt(2);
  assert.ok(whole.filter(({ turns }) => turns !== undefined).length > 5);
  for (const age of [1.21, 1.6]) {
    const before = smallAt(age).slice(0, -1);
    assert.ok(before.some(({ turns }) => turns !== undefined));
    assert.deepEqual(before, whole.slice(0, before.length), `${age}`);
  }
});

const CLOSE = 0.003;
const STRIDE = 0.1;
const WIDEST = 40;

const coldestOpen = ({ carbon, sound }: Sounded): Sounding | null => {
  let last = sound(carbon, "open");
  for (let up = 1; up <= WIDEST && last !== null && !last.open; up++) {
    last = sound(carbon * Math.exp(STRIDE * up), "open");
  }
  if (last === null || !last.open) {
    return null;
  }
  let at = Math.log(last.reach.carbon);
  let shut: number | null = null;
  while (shut === null || at - shut > CLOSE) {
    const next: number = shut === null ? at - STRIDE : (at + shut) / 2;
    const one = sound(Math.exp(next), last);
    if (one?.open) {
      [last, at] = [one, next];
    } else {
      shut = next;
    }
  }
  return last;
};

const seaAtEdge = (orbit: number, share: number, detail: number) => {
  const drew = new Map<number, number>();
  const iced = new Set<number>();
  const listener = (sounded: Sounded) => {
    if (sounded.time > GIGAYEAR) {
      const coldest = coldestOpen(sounded);
      assert.ok(coldest !== null, `no open sea at ${orbit} AU after ${sounded.time / GIGAYEAR}`);
      drew.set(sounded.time, coldest.reach.drawn / coldest.reach.given);
      if (sounded.sound(sounded.carbon, "frozen")?.open === false) {
        iced.add(sounded.time);
      }
    }
  };
  listeners.push(listener);
  try {
    const { vent } = probeOf({
      suns: 0.7,
      age: 3 * GIGAYEAR,
      orbit,
      stretch: 0.14,
      turn: 42600,
      earths: 0.65,
      kept: 0.00096 * share,
      iron: 0.2975,
      carbon: 1.98,
      nitrogen: 0.834,
      redox: 3.86,
      sulfur: 0.0765,
      vigor: 0.657,
      detail,
    });
    let [turned, before] = [false, false];
    return (vent?.past ?? []).flatMap(({ since, open, turns }) => {
      const draws = drew.get(since);
      const opened = (open ?? 0) > 0;
      turned ||= turns !== undefined;
      const lies = !opened && !before && iced.has(since);
      before = opened;
      const state = { open: opened, turns: turns !== undefined, turned, lies };
      const told = `${orbit} AU, ${share} of the water, detail ${detail}, ${since / GIGAYEAR} billion years: draws ${draws}, ${JSON.stringify(state)}`;
      return draws === undefined ? [] : [{ ...state, draws, told }];
    });
  } finally {
    listeners.splice(listeners.indexOf(listener), 1);
  }
};

const OPEN_FOR_A_STEP =
  "it opens at 2.05 billion years and turns in the next step, as the coldest open sea it could be draws 9.3, 0.91 and 0.83 times what it is given at the ends of three steps: issue #45, glacials.md";

test("a given sea stands open from 1 to 3 billion years, once its ice has thawed, while the coldest open sea it could be draws 5 percent less than it is given or under, and turns or lies frozen while that draws as much more, at detail 1, 2 and 4, and few of its steps lie between", async (t) => {
  const near = [0.602, 0.603, 0.604, 0.605, 0.606, 0.607];
  const steps = [
    ...[1, 2].flatMap((detail) =>
      [0.594, 0.598, 0.602, 0.606].flatMap((orbit) => seaAtEdge(orbit, 1, detail)),
    ),
    ...near.flatMap((orbit) => [0.99, 1, 1.01].flatMap((share) => seaAtEdge(orbit, share, 4))),
    ...[1, 2].flatMap((detail) => [0.63, 0.64].flatMap((orbit) => seaAtEdge(orbit, 1, detail))),
    ...seaAtEdge(0.64, 1, 4),
  ];
  const opened = seaAtEdge(0.63, 1, 4);
  const told = (some: typeof steps) => some.map((step) => step.told);
  const less = (some: typeof steps) => some.filter(({ draws }) => draws <= 0.95);
  const more = (some: typeof steps) => some.filter(({ draws }) => draws >= 1.05);
  const asked = (some: typeof steps) => {
    const stray = less(some).filter(({ open, turns, lies }) => turns || !(open || lies));
    assert.deepEqual(told(stray), []);
    assert.deepEqual(told(more(some).filter(({ open, turns }) => open && !turns)), []);
    assert.deepEqual(
      told(
        some.filter(
          ({ draws, open, turns, turned, lies }) => turned && draws < 1 && !open && !turns && !lies,
        ),
      ),
      [],
    );
  };
  asked(steps);
  const all = [...steps, ...opened];
  const between = all.length - less(all).length - more(all).length;
  assert.ok(between <= 80, `${between} of ${all.length} between`);
  assert.ok(opened.some(({ open }) => open));
  await t.test("so does one at 0.63 AU, at detail 4", { todo: OPEN_FOR_A_STEP }, () => {
    asked(opened);
  });
});

interface Searched {
  own: Sounding;
  found: Found<Sounding> | null;
  seat: Seat;
  starward: number;
}

const STARWARD = 4;
const starwardOf = (land: readonly number[]) =>
  land.slice(-STARWARD).reduce((sum, share) => sum + share, 0) / STARWARD;

const searchedOn = (
  planet: Pick<Probe, "earths" | "water" | "tied" | "light" | "dimmed" | "age">,
  frozen: boolean,
): Searched[] => {
  const told: Searched[] = [];
  let before: readonly number[] = [];
  const listener = ({ time, carbon, land, sound }: Sounded) => {
    const starward = starwardOf(land) / starwardOf(before) - 1;
    before = land;
    if (time < 0.53 * GIGAYEAR) {
      return;
    }
    const own = sound(carbon, "open");
    const ice = [1, 3, 10, 30, 100, 300]
      .map((down) => (frozen ? sound(carbon / down, "frozen") : null))
      .find((one) => one?.open === false);
    assert.ok(own?.open, `no sea under ${planet.light} of the light`);
    assert.ok(!frozen || ice !== undefined, `no ice under ${planet.light} of the light`);
    const seat = { open: !frozen, carbon, held: frozen };
    const found = branchesFrom(
      (at, beside: Sounding | Side) => {
        const face = beside === "open" ? own : beside === "frozen" ? ice : beside;
        return sound(at, face ?? beside);
      },
      { seat, edges: null, cold: ice?.reach.carbon ?? 0.05 * carbon },
      { low: 1e-6 * carbon, high: 1e4 * carbon },
    );
    told.push({ own, found, seat, starward });
  };
  listeners.push(listener);
  try {
    probeOf({ suns: 1, nitrogen: 3, ...planet });
  } finally {
    listeners.splice(listeners.indexOf(listener), 1);
  }
  assert.ok(told.length > 0, `no step under ${planet.light} of the light`);
  return told;
};

test("a given planet frozen past its thaw is led to the carbon its open sea rests at within a tenth, though the sea at its thaw leads elsewhere, while the land under its star stays as it was", () => {
  const dimmed = { from: 0.3 * GIGAYEAR, to: 0.5 * GIGAYEAR, share: 0.5 };
  for (const light of [0.96, 1]) {
    const age = 0.58 * GIGAYEAR;
    const planet = { earths: 0.544, water: 6e-4, tied: true, light, dimmed, age };
    for (const { found, seat, starward } of searchedOn(planet, true)) {
      const said = `${light} of the light, ${seat.carbon} mol`;
      assert.ok(Math.abs(starward) < 0.1, `${said}: ${starward} more land under its star`);
      assert.ok(found !== null && found.balance === "open", said);
      assert.ok((found.frozen.at(-1)?.reach.carbon ?? Infinity) < seat.carbon / 3, said);
      const rested = passedOver(found, seat, 10 * GIGAYEAR).seat;
      const apart = rested.carbon / seat.carbon - 1;
      assert.ok(rested.open && Math.abs(apart) < 0.1, `${said}: ${rested.carbon}`);
    }
  }
});

test("a given planet that stands under swollen air since it ran away is led along that sea alone, to its balance", () => {
  const dimmed = { from: 0.3 * GIGAYEAR, to: 0.32 * GIGAYEAR, share: 1.8 };
  const planet = { earths: 0.1, water: 0.05, light: 0.975, dimmed, age: 0.6 * GIGAYEAR };
  const swollen = searchedOn(planet, false).filter(({ own }) => own.swollen);
  assert.ok(swollen.length > 0, "no sea under swollen air");
  for (const { found, seat } of swollen) {
    assert.ok(found !== null && found.balance === "open", `${seat.carbon} mol`);
    assert.ok(found.open.every((one) => one.open && one.swollen));
  }
});

test("a given planet that stands under swollen air is answered with ice, and with no sea under swollen air, where it is asked for its frozen side", () => {
  const dimmed = { from: 0.3 * GIGAYEAR, to: 0.32 * GIGAYEAR, share: 1.8 };
  const planet = { earths: 0.1, water: 0.05, light: 0.975, dimmed, age: 0.6 * GIGAYEAR };
  const asked: { swollen: boolean | undefined; cold: Sounding | null }[] = [];
  const listener = ({ time, carbon, sound }: Sounded) => {
    if (time > 0.53 * GIGAYEAR) {
      asked.push({ swollen: sound(carbon, "open")?.swollen, cold: sound(carbon, "frozen") });
    }
  };
  listeners.push(listener);
  try {
    probeOf({ suns: 1, nitrogen: 3, ...planet });
  } finally {
    listeners.splice(listeners.indexOf(listener), 1);
  }
  const swollen = asked.filter((each) => each.swollen);
  assert.ok(swollen.length > 0, "no sea under swollen air");
  for (const { cold } of swollen) {
    assert.ok(cold !== null && !cold.open && cold.swollen !== true, `${cold?.reach.carbon} mol`);
  }
});

const THROWN_AGES = [0.565, 0.57, 0.6, 0.7];
const PARTED = 5;

test("a given planet that ran away and has its sea again is told at one ground read at 0.565, 0.57, 0.6 and 0.7 billion years", {
  todo: "it is told at 297, 305, 304 and 224 K, as a step from 0.562 billion years can freeze it: issue #764",
}, () => {
  const dimmed = { from: 0.3 * GIGAYEAR, to: 0.32 * GIGAYEAR, share: 1.5 };
  const planet = { suns: 1, nitrogen: 3, earths: 0.1, water: 0.1, light: 0.98, dimmed };
  const heats = THROWN_AGES.map((age) => probeOf({ ...planet, age: age * GIGAYEAR }).heat);
  assert.ok(Math.max(...heats) - Math.min(...heats) < PARTED, `${heats} K`);
});

test("a given sea of a planet that turns one face to its star is there at 1.02 of the light 0.1 billion years after birth", () => {
  const planet = { suns: 1, nitrogen: 3, earths: 0.544, water: 6e-4, tied: true, light: 1.02 };
  const { vent } = probeOf({ ...planet, age: 0.1 * GIGAYEAR });
  const late = (vent?.past ?? []).filter(({ since }) => since > 0.05 * GIGAYEAR);
  assert.ok(
    late.length > 0 && late.every(({ open }) => open > 0),
    `${late.map(({ heat }) => heat)} K`,
  );
});

test("a sea that turns one face to its star and lies open beside bare land rains on it and weathers it at every step, also where the search for its edge finds no balance: weathering.md", () => {
  for (const water of [5e-3, 5.4e-3]) {
    const { vent } = probeOf({
      suns: 0.0898,
      age: 3.8 * GIGAYEAR,
      light: 0.373,
      earths: 1.039,
      water,
      tied: true,
      living: () => null,
      seed: 11,
      detail: 4,
    });
    const open = (vent?.past ?? []).filter(
      (step) => step.open > 0 && step.flooded < 1 && step.ice === 0 && step.heat < CRITICAL,
    );
    assert.ok(open.length > 0, `no open sea with ${water} of water`);
    const dry = open.filter(({ weathered = 0 }) => !(weathered > 0));
    const told = dry.map(({ since, heat }) => `${since / GIGAYEAR} billion years: ${heat} K`);
    assert.deepEqual(told, [], `${water} of water`);
  }
});

test("a given sea that rests cold and open under its star rests on from there at each step, and none is cut by rounds that lose it: glacials.md", () => {
  const told = probeOf({
    ...{ suns: 0.615, age: 6.5 * GIGAYEAR, light: 0.67, earths: 0.2047, tied: true, stretch: 0 },
    ...{ kept: 1.3e-3, hoard: { carbon: 1.2e20, nitrogen: 3.88e18 }, redox: -1.03, vigor: 0.0361 },
    ...{ iron: 0.351, sulfur: 0.164, silicon: 0.0031, thorium: 0.903 },
  });
  const rests = (told.vent?.past ?? []).filter(({ since }) => since > 5.8 * GIGAYEAR);
  assert.ok(rests.length > 2, `${rests.length} steps`);
  rests.forEach(({ since, heat, open = 0 }, at) => {
    const read = `${since / GIGAYEAR} billion years: ${heat} K, ${open} open`;
    assert.ok(open > 0 && heat > 225 && heat < 240, read);
    assert.ok(at === 0 || since - rests[at - 1].since > 0.1 * GIGAYEAR, read);
  });
});

test("a given small sea whose only step ends at the age it is read at, on a mark of the grid, is told as it is just before that mark, a step of no length that turns nothing: glacials.md", () => {
  const mark = nodesTo(5e6 * YEAR, 1).find((time) => time > 3e6 * YEAR);
  assert.ok(mark !== undefined);
  for (const orbit of [1.57, 1.6, 1.63]) {
    const readAt = (age: number): Physics =>
      probeOf({
        suns: 1,
        age,
        orbit,
        earths: 0.01,
        water: 0.03,
        born: 0.96 * mark,
        clear: 0.6 * mark,
        living: () => null,
      });
    const near: Physics = readAt((1 - 1e-6) * mark);
    const on: Physics = readAt(mark);
    const past: Surface[] = on.vent?.past ?? [];
    assert.deepEqual([past.length, past.at(-1)?.since], [1, mark]);
    assert.ok((past.at(-1)?.open ?? 0) > 0 && past.at(-1)?.turns === undefined, `${orbit} AU`);
    assert.ok(Math.abs(on.heat - near.heat) < 0.01, `${orbit} AU: ${near.heat} and ${on.heat} K`);
    assert.ok(Math.abs(on.air / near.air - 1) < 1e-4, `${orbit} AU: ${near.air}, ${on.air} Pa`);
  }
});
