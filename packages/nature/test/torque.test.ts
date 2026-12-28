import assert from "node:assert/strict";
import { test } from "node:test";
import { gammaOf } from "../src/gamma.ts";
import { gasSoundOf } from "../src/midplane.ts";
import { ASTRONOMICAL_UNIT, GRAVITY, SUN_MASS, YEAR } from "../src/physics.ts";
import { DRIVE, type Drive, torqueOf } from "../src/torque.ts";
import { HORIZON, levelOf } from "../src/viscous.ts";
import { similarAt } from "./disks.ts";

const AU = ASTRONOMICAL_UNIT;
const MEGAYEAR = 1e6 * YEAR;
const GAS = 0.03 * SUN_MASS;
const INNER = 0.05 * AU;
const DRAINED_WITHIN = 0.025;
const SPREAD_WITHIN = 0.1;
const FLOW_WITHIN = 0.03;

const near = (value: number, wanted: number, room: number, label: string) =>
  assert.ok(Math.abs(value - wanted) <= room, `${label}: ${value}, not ${wanted}`);

const still = {
  mass: SUN_MASS,
  glow: () => 1,
  grazing: () => 0,
  xray: () => 0,
  ionizing: () => 0,
  far: () => 0,
};
const heatAt = (orbit: number) => 280 / Math.sqrt(orbit / AU);
const turnAt = (orbit: number) => Math.sqrt((GRAVITY * SUN_MASS) / orbit ** 3);

const solvedOf = ({ stirring, draining, lever }: Drive, radius: number, time: number) => {
  const ratio = draining / stirring;
  const rise =
    ((ratio + 1) / 4) * (Math.sqrt(1 + (4 * ratio) / ((lever - 1) * (ratio + 1) ** 2)) - 1);
  const pace =
    (radius ** 2 * turnAt(radius)) / (3 * (stirring + draining) * gasSoundOf(heatAt(radius)));
  const grown = 1 + time / ((1 + ratio) * pace);
  const printed =
    (((ratio + 1 + 2 * rise) / (ratio + 1)) * (GAS / (2 * pace)) * (INNER / radius) ** rise) /
    grown ** ((ratio + 4 * rise + 3) / 2);
  const whole = 1 / gammaOf(1 + rise);
  const edge = (2 * (2 * rise + (ratio + 1) / 2)) / (1 + ratio + 2 * rise);
  return {
    held: GAS / grown ** ((ratio + 2 * rise + 1) / 2),
    fed: printed * whole * edge,
  };
};

const DRIVES: [string, Drive, number][] = [
  [
    "stirred and drained at 10^-3 with a lever arm of 3",
    { stirring: 1e-3, draining: 1e-3, lever: 3 },
    DRAINED_WITHIN,
  ],
  [
    "stirred and drained at 10^-3 with a lever arm of 1.7",
    { stirring: 1e-3, draining: 1e-3, lever: 1.7 },
    DRAINED_WITHIN,
  ],
  ["stirred at 10^-3 alone", { stirring: 1e-3, draining: 0, lever: 3 }, SPREAD_WITHIN],
];
const walked = (drive: Drive, radius: number) => {
  const level = levelOf(still, {
    laid: similarAt(GAS, radius, drive),
    light: 0,
    inner: INNER,
    metals: 0,
    drive,
    thinnest: 0,
    sink: () => 0,
    heat: heatAt,
    kept: true,
  });
  level.advance(HORIZON);
  return level;
};

test("a disk that a magnetic wind drains is held and passed on as the exact solution of Tabone and others 2022 has it, once it has forgotten its birth", async (t) => {
  for (const [name, drive, room] of DRIVES) {
    for (const reach of [10, 30, 100]) {
      await t.test(`${name}, from ${reach} AU`, () => {
        const radius = reach * AU;
        const level = walked(drive, radius);
        for (const age of [0.3, 1, 3]) {
          const time = age * MEGAYEAR;
          const { held, fed } = solvedOf(drive, radius, time);
          near(level.massAt(time) / held, 1, room, `gas at ${age}`);
          near(level.feedAt(time) / fed, 1, room, `inflow at ${age}`);
        }
      });
    }
  }
});

test("inside a hundredth of its radius the gas of a disk passes inward at the pace of its viscosity and its wind, each told apart", () => {
  for (const [name, drive] of DRIVES) {
    const { flow, order, stirring } = torqueOf(drive);
    const level = walked(drive, 100 * AU);
    const place = { heat: 0, heatFall: 0, surface: 0, surfaceFall: 0 };
    for (const orbit of [0.4 * AU, AU]) {
      level.readAt(orbit, 0.3 * MEGAYEAR, place);
      const viscosity = (stirring * gasSoundOf(place.heat)) / turnAt(orbit);
      const tapered = 1 - (INNER / orbit) ** order;
      const steady = (3 * Math.PI * viscosity * place.surface * flow) / tapered;
      const parts = { driven: 0, stirred: 0, swollen: 0 };
      const passed = level.flowAt(orbit, 0.3 * MEGAYEAR, parts);
      const told = `${name}, at ${orbit / AU} AU`;
      near(passed / steady, 1, FLOW_WITHIN, told);
      const { driven, stirred, swollen } = parts;
      near((driven + stirred + swollen) / passed, 1, 1e-12, told);
      assert.equal(swollen, 0, told);
      const drawn =
        (3 * Math.PI * drive.draining * gasSoundOf(place.heat) * place.surface) / turnAt(orbit);
      near(driven, drawn, FLOW_WITHIN * passed, `${told}, by the wind`);
    }
  }
  assert.equal(torqueOf({ stirring: 1e-3, draining: 0, lever: 3 }).flow, 1, "alone");
  near(torqueOf(DRIVE).rise, (Math.sqrt(1.5) - 1) / 2, 1e-12, "the share a lever arm of 3 lifts");
});
