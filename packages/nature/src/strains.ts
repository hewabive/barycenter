import { GRAVITY, ICE_DENSE } from "./physics.ts";
import * as Real from "./real.ts";
import type { Column, Yielding } from "./shell.ts";
import { ICE_STIFF, ROCK_STIFF } from "./tides.ts";

export const SHELL_LAYERS = 16;
export const WATER_DENSE = 1000;
const STRAIN_PARTS = 8;
const HEARTLESS = 0.01;
const EASED = 4;
const HELD_LEAST = 1e-6;
const AFLOAT_NODES = 16;
const THINNEST = 0.01;

export interface Ball {
  radius: number;
  under: number;
  stone: number;
  ice: number;
}

export interface Strained {
  deep: number;
  layers: number[];
  held: number;
}

export interface Locked extends Strained {
  core: number;
  whole: number;
}

interface Matter {
  dense: number;
  stiff: number;
}

function drawOf(radius: number, dense: number, stiff: number): number {
  return (4 * Math.PI * GRAVITY * Real.pow(dense * radius, 2)) / stiff;
}

function columnsAt(at: number, { dense, stiff }: Matter, weight: number, draw: number): number[][] {
  const [two, three, five] = [at * at, at * at * at, Real.pow(at, 5)];
  return [
    [three / 7, at, 0, 1 / (2 * two), 1 / (two * two), 0],
    [(5 * three) / 42, at / 2, 0, 0, -1 / (3 * two * two), 0],
    [
      ((weight - stiff) * two) / 7,
      weight + 2 * stiff,
      -dense * two,
      (weight - 6 * stiff) / (2 * three),
      (weight - 8 * stiff) / five,
      -dense / three,
    ],
    [(8 * stiff * two) / 21, stiff, 0, stiff / (2 * three), (8 * stiff) / (3 * five), 0],
    [0, 0, -two, 0, 0, -1 / three],
    [
      (draw * dense * three) / 7,
      draw * dense * at,
      -5 * at,
      (draw * dense) / (2 * two),
      (draw * dense) / (two * two),
      0,
    ],
  ];
}

function strainAt(at: number, columns: number[][], stiff: number, shares: number[]): number {
  const [out, along, , sheared] = columns.map((row) =>
    shares.reduce((sum, each, column) => sum + each * row[column], 0),
  );
  return (
    3 * Real.pow(2 * out - 6 * along, 2) +
    6 * Real.pow((at * sheared) / stiff, 2) +
    24 * Real.pow(along, 2)
  );
}

function solvedFor(rows: number[][]): number[] {
  const size = rows.length;
  for (const row of rows) {
    const most = row.slice(0, size).reduce((top, each) => Math.max(top, Math.abs(each)), 0);
    row.forEach((each, at) => {
      row[at] = each / most;
    });
  }
  for (let at = 0; at < size; at++) {
    let best = at;
    for (let row = at + 1; row < size; row++) {
      best = Math.abs(rows[row][at]) > Math.abs(rows[best][at]) ? row : best;
    }
    [rows[at], rows[best]] = [rows[best], rows[at]];
    for (let row = at + 1; row < size; row++) {
      const by = rows[row][at] / rows[at][at];
      for (let column = at; column <= size; column++) {
        rows[row][column] -= by * rows[at][column];
      }
    }
  }
  const found = new Array<number>(size).fill(0);
  for (let at = size - 1; at >= 0; at--) {
    let sum = rows[at][size];
    for (let column = at + 1; column < size; column++) {
      sum -= rows[at][column] * found[column];
    }
    found[at] = sum / rows[at][at];
  }
  return found;
}

function forcedOn(top: number[][], before: number): number[][] {
  const none = new Array<number>(before).fill(0);
  return [
    [...none, ...top[2], 0],
    [...none, ...top[3], 0],
    [...none, ...top[5], -5],
  ];
}

export function strainedBy(
  { radius, under, stone, ice }: Ball,
  icyStiff: number,
): {
  love: number;
  within: (from: number, to: number) => number;
} {
  const hearted = under > 0 && stone > 0;
  const seam = hearted ? under / radius : HEARTLESS;
  const inner = Real.pow(seam, 3);
  const volume = (4 / 3) * Math.PI * Real.pow(radius, 3);
  const icy = hearted ? ice / (volume * (1 - inner)) : ice / volume;
  const draw = drawOf(radius, icy, icyStiff);
  const shell = { dense: 1, stiff: 1 };
  const core = hearted
    ? { dense: stone / (volume * inner) / icy, stiff: ROCK_STIFF / icyStiff }
    : shell;
  const held = (at: number) =>
    at <= seam ? core.dense * at * at : (core.dense * inner + at * at * at - inner) / at;
  const columnsIn = (matter: Matter, at: number) =>
    columnsAt(at, matter, (matter.dense * draw * held(at)) / 3, draw);
  const [low, high, top] = [columnsIn(core, seam), columnsIn(shell, seam), columnsIn(shell, 1)];
  const joined = low.map((row, at) => [...row.slice(0, 3), ...high[at].map((each) => -each), 0]);
  const found = solvedFor([...joined, ...forcedOn(top, 3)]);
  const outside = top[4].reduce((sum, each, column) => sum + each * found[3 + column], 0);
  return {
    love: -outside - 1,
    within(from, to) {
      const step = (to - from) / radius / STRAIN_PARTS;
      let sum = 0;
      for (let part = 0; part < STRAIN_PARTS; part++) {
        const at = from / radius + (part + 0.5) * step;
        const [matter, shares] = at <= seam ? [core, found.slice(0, 3)] : [shell, found.slice(3)];
        sum += strainAt(at, columnsIn(matter, at), matter.stiff, shares) * step;
      }
      return (draw / (5 * icyStiff)) * sum;
    },
  };
}

export function strainedOver(ball: Ball, foot: number, roof: number, icyStiff: number): number[] {
  const { radius } = ball;
  const seam = Math.max(HEARTLESS, foot / radius);
  const bed = Math.max(seam, 1 - roof / radius);
  const [solid, wet] = [Real.pow(seam, 3), Real.pow(bed, 3)];
  const mean = (ball.stone + ball.ice) / ((4 / 3) * Math.PI * Real.pow(radius, 3));
  const icy = Math.min(ICE_DENSE, mean);
  const sea = Math.min(WATER_DENSE, mean) / icy;
  const draw = drawOf(radius, icy, icyStiff);
  const shell = { dense: 1, stiff: 1 };
  const core = {
    dense: (mean / icy - sea * (wet - solid) - (1 - wet)) / solid,
    stiff: ROCK_STIFF / icyStiff,
  };
  const pulled = (at: number) => {
    const three = at * at * at;
    const above = at <= bed ? sea * (three - solid) : sea * (wet - solid) + three - wet;
    return (draw * (core.dense * solid + above)) / (3 * at);
  };
  const columnsIn = (matter: Matter, at: number) =>
    columnsAt(at, matter, matter.dense * pulled(at), draw);
  const wetted = (matter: Matter, at: number) => {
    const [out, , pressed, sheared, risen, passing] = columnsIn(matter, at);
    const heavy = (sea * pulled(at)) / at;
    const laid = (own: number[], first: number, second: number) =>
      matter === core
        ? [...own.slice(0, 3), first, second, 0, 0, 0, 0, 0, 0, 0]
        : [0, 0, 0, first, second, ...own, 0];
    return [
      laid(sheared, 0, 0),
      laid(risen, at * at, 1 / (at * at * at)),
      laid(
        pressed.map((each, column) => each - heavy * out[column] - sea * risen[column]),
        0,
        0,
      ),
      laid(
        passing.map((each, column) => each - draw * sea * out[column]),
        5 * at,
        0,
      ),
    ];
  };
  const found = solvedFor([
    ...wetted(core, seam),
    ...wetted(shell, bed),
    ...forcedOn(columnsIn(shell, 1), 5),
  ]).slice(5);
  const wide = (1 - bed) / SHELL_LAYERS;
  return Array.from({ length: SHELL_LAYERS }, (_, layer) => {
    const at = bed + (layer + 0.5) * wide;
    return (draw / (5 * icyStiff)) * strainAt(at, columnsIn(shell, at), 1, found) * wide;
  });
}

const summed = (list: number[]) => list.reduce((sum, each) => sum + each, 0);

function heldBy(stiff: number[], soft: number[]): number {
  const grown = Math.sqrt(summed(soft) / summed(stiff));
  return Math.max(0, grown - 1) / Math.max(HELD_LEAST, 1 - grown / EASED);
}

export function lockedOn(ball: Ball, { lid }: Column): Locked {
  const { radius, under } = ball;
  const foot = radius - lid;
  const wide = lid / SHELL_LAYERS;
  const [stiff, soft] = [ICE_STIFF, ICE_STIFF / EASED].map((icyStiff) => {
    const { within } = strainedBy(ball, icyStiff);
    return {
      core: under > 0 ? within(0, under) : 0,
      deep: foot > under ? within(under, foot) : 0,
      layers: Array.from({ length: SHELL_LAYERS }, (_, at) =>
        within(foot + at * wide, foot + (at + 1) * wide),
      ),
    };
  });
  return {
    ...stiff,
    held: heldBy([stiff.deep, ...stiff.layers], [soft.deep, ...soft.layers]),
    whole: ROCK_STIFF * stiff.core + ICE_STIFF * (stiff.deep + summed(stiff.layers)),
  };
}

export function afloatOn(ball: Ball, { thick, lid }: Column): (roof: number) => Strained {
  const foot = lid < thick ? ball.radius - lid : ball.under;
  const nodes: Strained[] = [];
  const nodeAt = (node: number) => {
    const roof = lid * Math.max(THINNEST, node / AFLOAT_NODES);
    const [stiff, soft] = [ICE_STIFF, ICE_STIFF / EASED].map((icyStiff) =>
      strainedOver(ball, foot, roof, icyStiff),
    );
    const held = heldBy(stiff, soft);
    const freed = Real.pow(1 + held, 2) / roof;
    return { deep: 0, layers: stiff.map((each) => freed * each), held: held / roof };
  };
  return (roof) => {
    const at = Math.min(AFLOAT_NODES, (roof / lid) * AFLOAT_NODES);
    const first = Math.min(AFLOAT_NODES - 1, Math.floor(at));
    nodes[first] ??= nodeAt(first);
    nodes[first + 1] ??= nodeAt(first + 1);
    const [low, high] = [nodes[first], nodes[first + 1]];
    const between = (one: number, other: number) => roof * (one + (at - first) * (other - one));
    const held = between(low.held, high.held);
    const bound = Real.pow(1 + held, 2);
    return {
      deep: 0,
      layers: low.layers.map((each, layer) => between(each, high.layers[layer]) / bound),
      held,
    };
  };
}

export function easedIn({ deep, layers, held }: Strained, { losses, stiffs }: Yielding): number {
  let [stiff, loss, span] = [ICE_STIFF * deep, 0, ICE_STIFF * deep];
  for (let at = 0; at < layers.length; at++) {
    stiff += stiffs[at] * layers[at];
    loss += losses[at] * layers[at];
    span += ICE_STIFF * layers[at];
  }
  return Real.pow((1 + held) / Real.hypot(1 + (held * stiff) / span, (held * loss) / span), 2);
}
