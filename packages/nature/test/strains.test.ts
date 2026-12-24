import assert from "node:assert/strict";
import { test } from "node:test";
import { GRAVITY, ICE_DENSE } from "../src/physics.ts";
import { columnOver } from "../src/shell.ts";
import { afloatOn, lockedOn, WATER_DENSE } from "../src/strains.ts";
import { type Complex, tideIn, yieldingAt } from "./layered.ts";

const OVAL_TIDE = 21 / 2;
const ICE_STIFF = 4e9;
const ROCK: { dense: number; stiff: Complex } = { dense: 3500, stiff: [5e10, 1] };
const STRETCH = 0.0045;
const [LOCKED, LOOSE] = [0.5e9, 6.4e9];

const between = (value: number, least: number, most: number) => value >= least && value <= most;
const sum = (list: ArrayLike<number>) => Array.from(list).reduce((all, each) => all + each, 0);
const massOf = (outer: number, inner: number, dense: number) =>
  (4 / 3) * Math.PI * dense * (outer ** 3 - inner ** 3);

interface Moon {
  radius: number;
  under: number;
  turn: number;
}

const ENCELADUS = { radius: 2.5e5, under: 1.6e5, turn: 5.308e-5 };
const MOONS: (Moon & { name: string; roofs: number[] })[] = [
  { ...ENCELADUS, name: "Enceladus", roofs: [2e3, 20e3, 60e3, 89e3] },
  { name: "Europa", radius: 1.5608e6, under: 1.43e6, turn: 2.0478e-5, roofs: [5e3, 25e3, 100e3] },
  { name: "a dwarf of ice", radius: 5e5, under: 2.4e5, turn: 2e-5, roofs: [20e3, 100e3, 250e3] },
];

const ballOf = ({ radius, under }: Moon, roof: number) => ({
  radius,
  under,
  stone: massOf(under, 0, ROCK.dense),
  ice: massOf(radius - roof, under, WATER_DENSE) + massOf(radius, radius - roof, ICE_DENSE),
});

const workOn = ({ radius, turn }: Moon) =>
  ((OVAL_TIDE * radius ** 5 * turn ** 5) / GRAVITY) * STRETCH ** 2;

function layeredOver({ radius, under, turn }: Moon, roof: number, parts: Complex[]): number {
  const bed = radius - roof;
  const layers = [
    { outer: under, ...ROCK },
    { outer: bed, dense: WATER_DENSE, stiff: [1, 0.01] as Complex },
    ...parts.map((stiff, at) => ({
      outer: bed + ((at + 1) * roof) / parts.length,
      dense: ICE_DENSE,
      stiff,
    })),
  ];
  return sum(tideIn(layers, turn, STRETCH).slice(2));
}

test("a layered Enceladus gives the heat that Roberts and Nimmo find locked to its core and over a sea", () => {
  const { radius, under, turn } = ENCELADUS;
  const core = { outer: under, dense: 3500, stiff: yieldingAt(67e9, 1e17, turn) };
  const ice = { outer: radius, dense: 950, stiff: yieldingAt(ICE_STIFF, 3e13, turn) };
  const sea = { outer: under + 500, dense: 1000, stiff: yieldingAt(0.4e9, 1e4, turn) };
  const locked = tideIn([core, ice], turn, STRETCH)[1];
  const loose = tideIn([core, sea, ice], turn, STRETCH)[2];
  assert.ok(between(locked / LOCKED, 0.95, 1.05), `locked ${locked}`);
  assert.ok(between(loose / LOOSE, 0.95, 1.05), `over a sea ${loose}`);
});

test("a ball of ice alone is strained as a solid one where all but its heart is frozen", () => {
  const radius = 5.5e5;
  const ice = massOf(radius, 0, ICE_DENSE);
  const ball = { radius, under: 0, stone: 0, ice };
  const column = columnOver(radius, (GRAVITY * ice) / radius ** 2);
  const { deep, layers } = lockedOn(ball, column);
  const share = sum(afloatOn(ball, column)(column.lid).layers) / (deep + sum(layers));
  assert.ok(between(share, 0.98, 1.02), `${share}`);
});

test("stiff ice over a sea is strained as in a layered body, thin or half the radius thick", () => {
  const stiff: Complex = [ICE_STIFF, ICE_STIFF / 1e3];
  for (const { name, roofs, ...moon } of MOONS) {
    for (const roof of roofs) {
      const { radius, under } = moon;
      const thick = radius - under;
      const column = { thick, lid: thick, pull: 0, bend: 1 / radius, icy: 0 };
      const strained = afloatOn(ballOf(moon, roof), column)(roof).layers;
      const share = (workOn(moon) * stiff[1] * sum(strained)) / layeredOver(moon, roof, [stiff]);
      assert.ok(between(share, 0.98, 1.02), `${name} under ${roof} m of ice: ${share}`);
    }
  }
});
