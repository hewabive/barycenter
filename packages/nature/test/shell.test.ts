import assert from "node:assert/strict";
import { test } from "node:test";
import { GIGAYEAR, GRAVITY, YEAR } from "../src/physics.ts";
import {
  advanced,
  type Column,
  columnOver,
  coverOf,
  depthUnder,
  meltingUnder,
  pressedUnder,
  type Shell,
  shellOver,
  storedIn,
  thawAt,
  walkedThrough,
} from "../src/shell.ts";
import {
  afloatOn,
  type Ball,
  easedIn,
  lockedOn,
  SHELL_LAYERS,
  type Strained,
} from "../src/strains.ts";
import { type Complex, tideIn, yieldingAt } from "./layered.ts";

const OVAL_TIDE = 21 / 2;
const ICE_STIFF = 4e9;
const ICE_VISCOUS = 1e14;
const ICE_STEEP = 24;
const ROCK_STIFF = 5e10;
const [ROCK, WATER, ICE] = [3500, 1000, 930];

const between = (value: number, least: number, most: number) => value >= least && value <= most;
const sum = (list: ArrayLike<number>) => Array.from(list).reduce((all, each) => all + each, 0);
const massOf = (outer: number, inner: number, dense: number) =>
  (4 / 3) * Math.PI * dense * (outer ** 3 - inner ** 3);
const evenly = (each: Complex) => new Array<Complex>(SHELL_LAYERS).fill(each);

interface Moon {
  radius: number;
  under: number;
  turn: number;
  ground: number;
}

const ENCELADUS = { radius: 2.5e5, under: 1.6e5, turn: 5.308e-5, ground: 60 };
const STRETCH = 0.0045;
const WARM = evenly(yieldingAt(ICE_STIFF, 3e13, ENCELADUS.turn));
const [LOCKED, LOOSE] = [0.5e9, 6.4e9];

function ballOf({ radius, under }: Moon, roof: number): Ball {
  const ice = massOf(radius - roof, under, WATER) + massOf(radius, radius - roof, ICE);
  return { radius, under, stone: massOf(under, 0, ROCK), ice };
}

const columnOf = ({ radius, under, stone, ice }: Ball) =>
  columnOver(radius - under, (GRAVITY * (stone + ice)) / radius ** 2);

function kneadedIn({ radius, turn }: Moon, strained: Strained, parts: Complex[]): number {
  const yielding = {
    stiffs: Float64Array.from(parts, ([stiff]) => stiff),
    losses: Float64Array.from(parts, ([, loss]) => loss),
  };
  const work = (OVAL_TIDE * radius ** 5 * turn ** 5) / GRAVITY;
  const lost = sum(strained.layers.map((share, at) => share * yielding.losses[at]));
  return work * easedIn(strained, yielding) * lost * STRETCH ** 2;
}

function kneadedOver(moon: Moon, roof: number, parts: Complex[]): number {
  const ball = ballOf(moon, roof);
  return kneadedIn(moon, afloatOn(ball, columnOf(ball))(roof), parts);
}

function layeredOver({ radius, under, turn }: Moon, roof: number, parts: Complex[]): number {
  const bed = radius - roof;
  const layers = [
    { outer: under, dense: ROCK, stiff: [ROCK_STIFF, 1] as Complex },
    { outer: bed, dense: WATER, stiff: [1, 0.01] as Complex },
    ...parts.map((stiff, at) => ({
      outer: bed + ((at + 1) * roof) / parts.length,
      dense: ICE,
      stiff,
    })),
  ];
  return sum(tideIn(layers, turn, STRETCH).slice(2));
}

function ledIn({ ground, turn }: Moon): Complex[] {
  return Array.from({ length: SHELL_LAYERS }, (_, at) => {
    const heat = 265 * (ground / 265) ** ((at + 0.5) / SHELL_LAYERS);
    return yieldingAt(ICE_STIFF, ICE_VISCOUS * Math.exp(ICE_STEEP * (265 / heat - 1)), turn);
  });
}

test("warm ice of a told Enceladus is kneaded as Roberts and Nimmo find, twelve times more over a sea than locked to its core", () => {
  const ball = ballOf(ENCELADUS, ENCELADUS.radius - ENCELADUS.under);
  const locked = kneadedIn(ENCELADUS, lockedOn(ball, columnOf(ball)), WARM);
  const loose = kneadedOver(ENCELADUS, ENCELADUS.radius - ENCELADUS.under - 500, WARM);
  assert.ok(between(locked / LOCKED, 0.9, 1.1), `locked ${locked}`);
  assert.ok(between(loose / LOOSE, 0.9, 1.1), `over a sea ${loose}`);
});

test("ice over a sea is kneaded as in a layered body, thin or half the radius thick", () => {
  const moons: (Moon & { name: string; roofs: number[] })[] = [
    { ...ENCELADUS, name: "Enceladus", roofs: [2e3, 20e3, 60e3, 89e3] },
    {
      name: "Europa",
      radius: 1.5608e6,
      under: 1.43e6,
      turn: 2.0478e-5,
      ground: 100,
      roofs: [5e3, 25e3, 100e3],
    },
    {
      name: "a dwarf of ice",
      radius: 5e5,
      under: 2.4e5,
      turn: 2e-5,
      ground: 40,
      roofs: [20e3, 100e3, 250e3],
    },
  ];
  for (const { name, roofs, ...moon } of moons) {
    for (const roof of roofs) {
      for (const [what, parts] of [
        ["conducting", ledIn(moon)],
        ["even", evenly(yieldingAt(ICE_STIFF, ICE_VISCOUS, moon.turn))],
      ] as const) {
        const share = kneadedOver(moon, roof, parts) / layeredOver(moon, roof, parts);
        assert.ok(between(share, 0.95, 1.05), `${name} under ${roof} m of ${what} ice: ${share}`);
      }
    }
  }
});

const MOLTEN = Number.POSITIVE_INFINITY;

interface Told {
  what: string;
  column: Column;
  kept: number;
  below: (time: number) => number;
  ground: (time: number) => number;
}

const MILLION = 1e6 * YEAR;
const LIFE = 4.6 * GIGAYEAR;
const fading = (now: number) => (time: number) => now * Math.exp((LIFE - time) / (2 * GIGAYEAR));
const TOLD: Told[] = [
  {
    what: "a moon that begins cold and melts as its rock warms",
    column: columnOver(350e3, 1.2),
    kept: 0,
    below: (time) => fading(5e-3)(time) * Math.min(1, time / (0.5 * GIGAYEAR)),
    ground: () => 117,
  },
  {
    what: "a dwarf that begins molten and keeps its sea",
    column: columnOver(310e3, 0.62),
    kept: MOLTEN,
    below: fading(3e-3),
    ground: () => 40,
  },
  {
    what: "a shallow sea that freezes through",
    column: columnOver(50e3, 0.3),
    kept: MOLTEN,
    below: fading(1e-3),
    ground: () => 60,
  },
  {
    what: "a small moon whose ice reaches half way down",
    column: columnOver(200e3, 0.3, 1 / 400e3, 0.5),
    kept: MOLTEN,
    below: fading(3e-3),
    ground: () => 70,
  },
  {
    what: "a ball of ice with hardly a heart",
    column: columnOver(499e3, 0.13, 1 / 500e3, 1),
    kept: 2e5,
    below: fading(1e-6),
    ground: () => 40,
  },
  {
    what: "ice whose ground thaws under a brighter star",
    column: columnOver(100e3, 1.3),
    kept: 0,
    below: () => 5e-3,
    ground: (time) => 120 + 160 * (time / LIFE) ** 3,
  },
];

function walked({ column, kept, below, ground }: Told, steps: number): Shell {
  const still = new Float64Array(SHELL_LAYERS);
  const shell = shellOver(column, ground(0), kept);
  for (let step = 0; step < steps; step++) {
    const [from, to] = [step, step + 1].map((at) => LIFE * (at / steps) ** 2);
    const given = { below: below((from + to) / 2), within: 0 };
    const above = { ground: ground((from + to) / 2), lit: null };
    for (let left = to - from; left > 0; ) {
      const tick = advanced(shell, () => given, still, above, left);
      left = tick >= left ? 0 : left - tick;
    }
  }
  return shell;
}

test("the heat put into ice is what it stores and gives off over its whole life, in short steps as in long", () => {
  for (const told of TOLD) {
    const begun = storedIn(shellOver(told.column, told.ground(0), told.kept));
    const [coarse, fine] = [40, 320].map((steps) => {
      const shell = walked(told, steps);
      const kept = storedIn(shell) - begun;
      const gap = shell.put + shell.taken - shell.lost - kept;
      assert.ok(
        Math.abs(gap) <= 1e-8 * (shell.put + Math.abs(kept)),
        `${told.what} in ${steps} steps: ${gap} of ${shell.put} J/m²`,
      );
      return shell;
    });
    assert.equal(coarse.wet, fine.wet, told.what);
    assert.ok(
      Math.abs(coarse.roof - fine.roof) <= 0.03 * told.column.lid,
      `${told.what}: ${coarse.roof} and ${fine.roof} m`,
    );
  }
});

test("thin ice over a sea that hot rock warms gives off all that comes up, by the light of its own top", () => {
  const [below, sky] = [127, 160];
  const still = new Float64Array(SHELL_LAYERS);
  const top = (sky ** 4 + below / 5.670374e-8) ** 0.25;
  for (const kept of [MOLTEN, 0]) {
    const shell = shellOver(columnOver(24e3, 9), sky, kept);
    for (let left = 3 * MILLION; left > 0; ) {
      const above = { ground: sky, lit: sky };
      const tick = advanced(shell, () => ({ below, within: 0 }), still, above, left);
      left = tick >= left ? 0 : left - tick;
    }
    const steady = (651 * Math.log(273.16 / top)) / below;
    assert.ok(between(shell.roof / steady, 0.98, 1.02), `${shell.roof} m of ${steady}`);
  }
});

test("ice starts with the heat it is told to keep, warmed first and then melted from below", () => {
  for (const column of [columnOver(100e3, 1.3), columnOver(900e3, 1.3)]) {
    const cold = storedIn(shellOver(column, 100, 0));
    const wet = [1e4, 1e5, 2e5, 3e5, 4e5, 5e5].map((kept) => {
      const shell = shellOver(column, 100, kept);
      const put = 930 * column.lid * kept;
      const gap = Math.abs(storedIn(shell) - cold - put) / put;
      assert.ok(gap < 1e-9, `${kept} J/kg over ${column.thick} m: ${gap}`);
      assert.ok(shell.heats[0] > 100 && shell.roof > 0, `${kept} J/kg: ${shell.roof} m`);
      return shell.wet;
    });
    assert.deepEqual(wet, [false, false, false, true, true, true]);
    assert.equal(shellOver(column, 100, MOLTEN).roof, 0);
  }
});

test("ice starts frozen through, and as a sea where its water fell from the air", () => {
  const column = columnOver(100e3, 1.3);
  const cold = coverOf(() => 0);
  assert.equal(cold.at(0, column, 100)?.wet, false);
  const aloft = coverOf(() => 0);
  assert.equal(aloft.at(0, null, 700), null);
  assert.equal(aloft.at(MILLION, column, 100)?.wet, true);
});

test("ice over a sea that nothing warms grows as the root of time", () => {
  const roofs = [1, 4, 16].map((share) => {
    const shell = shellOver(columnOver(1e6, 1e-3), 100, MOLTEN);
    for (let left = share * 10 * MILLION; left > 0; ) {
      const above = { ground: 100, lit: null };
      const still = new Float64Array(SHELL_LAYERS);
      const tick = advanced(shell, () => ({ below: 0, within: 0 }), still, above, left);
      left = tick >= left ? 0 : left - tick;
    }
    return shell.roof;
  });
  assert.ok(between(roofs[1] / roofs[0], 1.99, 2.01), `${roofs[0]} and ${roofs[1]} m`);
  assert.ok(between(roofs[2] / roofs[1], 1.99, 2.01), `${roofs[1]} and ${roofs[2]} m`);
});

test("ice that a tide heats faster than it can lead the heat away melts where it lies and is never warmer than that", () => {
  const column = columnOver(430e3, 0.43);
  const sources = Float64Array.from({ length: SHELL_LAYERS }, (_, at) => Math.max(0, 4 - at) / 10);
  const [grown, kneaded] = [100 * MILLION, 5 * MILLION];
  const above = { ground: 60, lit: null };
  const roofs = [10, 160].map((steps) => {
    const shell = shellOver(column, 60, MOLTEN);
    const begun = storedIn(shell);
    let ticks = 0;
    const over = (span: number, within: number) => {
      for (let left = span; left > 0; ticks++) {
        assert.ok(ticks < 100 * steps, `${ticks} ticks in ${steps} steps, under ${shell.roof} m`);
        const tick = advanced(shell, () => ({ below: 2e-3, within }), sources, above, left);
        left = tick >= left ? 0 : left - tick;
        const most = thawAt(930 * column.pull * shell.roof, 0) * (1 + 1e-9);
        assert.ok(Math.max(...shell.heats) <= most, `${shell.heats} K of ${most}`);
      }
    };
    for (let step = 0; step < steps; step++) {
      over(grown / steps, 0);
    }
    const cold = shell.roof;
    for (let step = 0; step < steps; step++) {
      over(kneaded / steps, 1);
    }
    const kept = storedIn(shell) - begun;
    const gap = shell.put + shell.taken - shell.lost - kept;
    assert.ok(Math.abs(gap) <= 1e-8 * (shell.put + Math.abs(kept)), `${gap} of ${shell.put} J/m²`);
    assert.ok(shell.wet && shell.roof < cold / 4, `${cold} to ${shell.roof} m`);
    return shell.roof;
  });
  assert.ok(between(roofs[0] / roofs[1], 0.97, 1.03), `${roofs} m`);
});

test("a walk of ice that never comes to its end is an error and does not go on", () => {
  const shell = shellOver(columnOver(1e5, 1), 100, 5e5);
  assert.ok(shell.wet && shell.roof > 0, `${shell.roof} m`);
  assert.throws(() => walkedThrough(shell, YEAR, (left) => left / 10), /after 1000 ticks/);
  const frozen = (930 * 3.34e5 * shell.roof) / 2;
  const heating = (tick: number) => ({ below: -frozen / tick, within: 0 });
  const above = { ground: 100, lit: null };
  const still = new Float64Array(SHELL_LAYERS);
  assert.throws(() => advanced(shell, heating, still, above, YEAR), /over a quarter within/);
});

test("ice under a ball's own pull bears what lies over it", () => {
  for (const [radius, under, stone, dense] of [
    [2.5e5, 1.6e5, 6e19, 930],
    [1.2e6, 6e5, 4e21, 1000],
    [4e5, 0, 0, 930],
  ]) {
    const ice = massOf(radius, under, dense);
    const whole = stone + ice;
    const thick = radius - under;
    const icy = ice / whole / (1 - (under / radius) ** 3);
    const column = columnOver(thick, (GRAVITY * whole) / radius ** 2, 1 / radius, icy);
    const parts = 4000;
    let pressure = 0;
    for (let part = 0; part < parts; part++) {
      const at = radius - ((part + 0.5) * thick) / parts;
      const within = stone + massOf(at, under, dense);
      pressure += (930 * GRAVITY * within * thick) / parts / at ** 2;
      const depth = ((part + 1) * thick) / parts;
      const share = pressedUnder(column, depth) / pressure;
      assert.ok(between(share, 0.9999, 1.0001), `${share} under ${depth} m of ${thick}`);
      const found = depthUnder(column, pressure) / depth;
      assert.ok(between(found, 0.999, 1.001), `${found} of ${depth} m`);
    }
  }
});

test("a ball of ice whose ground grows warmer warms as a ball does", () => {
  const [radius, was, now] = [3e5, 100, 101];
  const column = columnOver(radius, 1e-3, 1 / radius, 1);
  const lead = 651 / 100.5 / (930 * (185 + 7.037 * 100.5));
  const still = new Float64Array(SHELL_LAYERS);
  for (const share of [0.03, 0.1, 0.2]) {
    const shell = shellOver(column, was, 0);
    const begun = storedIn(shell);
    const steps = 200;
    for (let step = 0; step < steps; step++) {
      const above = { ground: now, lit: null };
      const span = (share * radius ** 2) / lead / steps;
      advanced(shell, () => ({ below: 0, within: 0 }), still, above, span);
    }
    const left = Array.from({ length: 200 }, (_, at) => at + 1).reduce(
      (all, at) => all + (6 / (Math.PI * at) ** 2) * Math.exp(-((Math.PI * at) ** 2) * share),
      0,
    );
    const taken = (storedIn(shell) - begun) / (storedIn(shellOver(column, now, 0)) - begun);
    assert.ok(Math.abs(taken - (1 - left)) < 0.01, `${taken} of its heat, ${1 - left}`);
  }
});

test("ice at rest over a sea in a small body is thinner than a flat plate that leads the same heat", () => {
  const [radius, pull] = [2.5e5, 0.12];
  const column = columnOver(1.5e5, pull, 1 / radius, 0.5);
  for (const below of [2e-2, 1e-2, 7e-3]) {
    const shell = walked(
      { what: "rest", column, kept: MOLTEN, below: () => below, ground: () => 70 },
      200,
    );
    const flat = (651 * Math.log(meltingUnder(column, shell.roof) / 70)) / below;
    const share = shell.roof / (flat / (1 + flat / radius));
    assert.ok(between(share, 0.99, 1.001), `${shell.roof} m where a plate has ${flat}`);
  }
});

const EVEN_LEAD = 3.3;
const ledTo = (foot: number, ground: number) => 651 * Math.log(foot / ground);

function restedIn(
  { radius, mass, water, ground }: { radius: number; mass: number; water: number; ground: number },
  kept: number,
  powerOver: (column: Column) => number,
): { column: Column; shell: Shell } {
  const ice = massOf(radius, radius - water, WATER);
  const icy = ice / mass / (1 - (1 - water / radius) ** 3);
  const column = columnOver(water, (GRAVITY * mass) / radius ** 2, 1 / radius, icy);
  const below = powerOver(column) / (4 * Math.PI * radius ** 2);
  const told = { what: "rest", column, kept, below: () => below, ground: () => ground };
  return { column, shell: walked(told, 200) };
}

test("given the heat, the width and the ground of Hussmann and others, ice frozen through is as warm at its foot in twelve moons as they find", () => {
  for (const [name, radius, mass, water, power, ground, foot] of [
    ["Mimas", 198.8e3, 3.79e19, 120.7e3, 3.14e7, 80, 86],
    ["Enceladus", 252.3e3, 1.08e20, 95e3, 2.56e8, 80, 95],
    ["Tethys", 536.3e3, 6.18e20, 501e3, 1.61e6, 80, 81],
    ["Dione", 562.5e3, 1.096e21, 240.2e3, 2.2e9, 80, 151],
    ["Rhea", 764.5e3, 2.31e21, 417.3e3, 2.76e9, 80, 185],
    ["Iapetus", 734.5e3, 1.81e21, 491.6e3, 9.46e8, 80, 143],
    ["Miranda", 235.8e3, 6.59e19, 134.2e3, 6.92e7, 70, 79],
    ["Ariel", 578.9e3, 1.353e21, 206.6e3, 3.4e9, 70, 149],
    ["Umbriel", 584.7e3, 1.172e21, 267.4e3, 2.11e9, 70, 143],
    ["Titania", 788.9e3, 3.527e21, 269.1e3, 9.26e9, 70, 217],
    ["Oberon", 761.4e3, 3.014e21, 280.5e3, 7.36e9, 70, 205],
    ["Charon", 603.6e3, 1.62e21, 198e3, 4.4e9, 40, 126],
  ] as const) {
    const { shell } = restedIn({ radius, mass, water, ground }, 0, () => power);
    assert.ok(!shell.wet, `${name} has a sea`);
    const theirs = ground + ledTo(shell.foot, ground) / EVEN_LEAD;
    assert.ok(Math.abs(theirs - foot) < 1.2, `${name}: ${theirs} K for ${foot}`);
  }
});

test("led the same heat, ice over a sea is as thick as Hussmann and others find in the six bodies where ammonia keeps one", () => {
  for (const [name, radius, mass, water, power, ground, roof, foot] of [
    ["Europa", 1565e3, 4.8e22, 160e3, 1.976e11, 100, 79.5e3, 263],
    ["Rhea", 764.5e3, 2.31e21, 417.3e3, 2.76e9, 80, 400.9e3, 176],
    ["Titania", 788.9e3, 3.527e21, 269.1e3, 9.26e9, 70, 253.1e3, 204],
    ["Oberon", 761.4e3, 3.014e21, 280.4e3, 7.34e9, 70, 264.4e3, 194],
    ["Triton", 1353.4e3, 2.14e22, 336.4e3, 6.94e10, 40, 200.5e3, 255],
    ["Pluto", 1195e3, 1.314e22, 364.8e3, 3.775e10, 40, 260.6e3, 252],
  ] as const) {
    const { shell } = restedIn({ radius, mass, water, ground }, MOLTEN, (column) => {
      const led = ledTo(meltingUnder(column, roof), ground);
      return (power * led) / (EVEN_LEAD * (foot - ground));
    });
    assert.ok(shell.wet, `${name} has no sea`);
    const share = shell.roof / roof;
    assert.ok(between(share, 0.995, 1.005), `${name}: ${shell.roof} m for ${roof}`);
  }
});

test("ice at rest over a sea is as thick as it leads the heat that comes from below", () => {
  const column = columnOver(300e3, 1.2);
  const shell = walked(
    { what: "rest", column, kept: MOLTEN, below: () => 5e-3, ground: () => 110 },
    200,
  );
  const melting = thawAt(930 * 1.2 * shell.roof, 0);
  const still = (651 * Math.log(melting / 110)) / 5e-3;
  assert.ok(between(shell.roof / still, 0.97, 1), `${shell.roof} m of ${still}`);
});
