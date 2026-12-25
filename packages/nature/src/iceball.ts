import { faceAt, MIDDLES, SIZES } from "./grid.ts";
import { givenOff, heldHeat, RADIATION, type Sent } from "./physics.ts";
import * as Real from "./real.ts";
import { bracketedRoot, fixedPoint } from "./solve.ts";
import {
  ICE_VAPOR,
  iceVaporOf,
  latentOf,
  STEAM_GAS,
  vaporLog,
  vaporRiseOf,
  WATER_CRITICAL,
  WATER_TRIPLE,
} from "./vapor.ts";

export interface Iceball {
  taken: ArrayLike<number>;
  sent: Sent;
  shining: ArrayLike<number>;
  radius: number;
  pull: number;
  turning: number;
  facing: boolean;
  mean?: number;
}

const VAPOR_SENT = [4704.16, -61.957, 0.26912, -3.7244e-4];
const SENT_SPAN = [200, 280];
const SENT_TURNS = 8;
const SENT_CLOSE = 1e-12;
const DRAG = 0.01;
const EDDY = 100;
const FLOW_CLOSE = 1e-12;
const FLOW_ROUNDS = 60;
const FLOW_GRAIN = 1 / 0x1000000000000;
const EVEN_CLOSE = 1e-6;
const FLOW_STRIDE = 0.06;
export const SLOPE_LEAST = 1e-6;
const VAPOR_LEAST = 1e-6;
const SENDING_ROUNDS = 60;
const SENDING_CLOSE = 1e-9;
const [TRIPLE_HEAT] = WATER_TRIPLE;
const [CRITICAL_HEAT] = WATER_CRITICAL;

const [, ICE_COLD, ICE_LOG, ICE_LINEAR] = ICE_VAPOR;

function fittedSent(heat: number): number {
  const [none, first, second, third] = VAPOR_SENT;
  return none + heat * (first + heat * (second + heat * third));
}

function fittedSlope(heat: number): number {
  const [, first, second, third] = VAPOR_SENT;
  return first + heat * (2 * second + heat * 3 * third);
}

export function vaporSent(heat: number): number {
  const [least, most] = SENT_SPAN;
  const bare = givenOff(heat);
  if (heat <= least) {
    return bare;
  }
  const at = Math.min(heat, most);
  return Math.min(bare, fittedSent(at) + fittedSlope(at) * (heat - at));
}

export function vaporSlope(heat: number): number {
  const [least, most] = SENT_SPAN;
  const bare = 4 * RADIATION * Real.pow(heat, 3);
  if (heat <= least) {
    return bare;
  }
  const at = Math.min(heat, most);
  return fittedSent(at) + fittedSlope(at) * (heat - at) < givenOff(heat) ? fittedSlope(at) : bare;
}

export function vaporHeat(sent: number): number {
  const [least, most] = SENT_SPAN;
  const heat = heldHeat(sent);
  if (heat <= least || vaporSent(heat) >= sent) {
    return heat;
  }
  return fixedPoint(
    heat,
    (now) => now + (sent - vaporSent(now)) / fittedSlope(Math.min(now, most)),
    (now, before) => before !== null && Math.abs(now - before) <= SENT_CLOSE * now,
    SENT_TURNS,
    "vapor-heat",
  ).value;
}

function sublimed(heat: number): number {
  return heat < TRIPLE_HEAT
    ? STEAM_GAS * (ICE_COLD + heat * (ICE_LOG - heat * ICE_LINEAR))
    : latentOf(heat);
}

function riseOver(heat: number): number {
  return heat < TRIPLE_HEAT ? sublimed(heat) / (STEAM_GAS * heat) : vaporRiseOf(heat);
}

function vaporOver(heat: number): number {
  return heat < TRIPLE_HEAT ? iceVaporOf(heat) : Real.exp(vaporLog(heat));
}

export function peakOf(sent: Sent, low: number, high: number): number {
  return bracketedRoot(
    (heat) => (sent.slope(heat) > 0 ? 1 : -1),
    low,
    high,
    SENDING_CLOSE * high,
    "peak",
    { most: SENDING_ROUNDS },
  ).under;
}

function heatSending(sent: Sent, glow: number, light: number): number {
  const lack = (heat: number) => light - glow * sent.light(heat);
  const held = heldHeat(light / glow);
  const low = fixedPoint(
    held,
    (heat) => heat / 2,
    (heat) => !(lack(heat) < 0),
    SENDING_ROUNDS,
    "ice-sending",
  ).value;
  const high = fixedPoint(
    held,
    (heat) => 2 * heat,
    (heat) => !(lack(heat) > 0) || !(sent.slope(heat) > 0),
    SENDING_ROUNDS,
    "ice-sending",
  ).value;
  if (lack(high) > 0 && !(sent.slope(high) > 0)) {
    return peakOf(sent, Math.min(low, high / 2), high);
  }
  return bracketedRoot(lack, low, high, SENDING_CLOSE * high, "ice-sending", {
    most: SENDING_ROUNDS,
    step: (heat, miss) => heat + miss / (glow * sent.slope(heat)),
  }).value;
}

interface Face {
  wide: number;
  rough: number;
  turned: number;
}

interface Lying {
  heats: Float64Array;
  pressures: Float64Array;
  rises: Float64Array;
}

function drivenAt({ rough, turned }: Face, high: number, low: number, lying: Lying): number {
  const { heats, pressures } = lying;
  const share = pressures[high] > 0 ? pressures[low] / pressures[high] : 1;
  const rubbed = rough / heats[high];
  const held = share * turned;
  const gap = (1 - share) * (1 + share);
  const whole = held + Math.sqrt(held * held + (turned * turned + rubbed * rubbed) * gap);
  return whole > 0 ? (pressures[high] * gap) / whole : 0;
}

function lossAt(face: Face, carried: number, step: number, lying: Lying) {
  const { wide, rough, turned } = face;
  const { heats, pressures, rises } = lying;
  const slowing = (mass: number, from: number, to: number) => {
    const rubbed = rough / heats[from];
    const turning = pressures[to] + turned * mass;
    const needed = Real.hypot(turning, rubbed * mass);
    const slope = needed > 0 ? (turned * turning + rubbed * rubbed * mass) / needed : 0;
    const heated = sublimed(heats[from]) * wide;
    return { rubbed, turning, needed, slope: slope / heated };
  };
  const [from, to] = carried < 0 ? [step + 1, step] : [step, step + 1];
  const mass = Math.abs(carried) / (sublimed(heats[from]) * wide);
  const { rubbed, turning, needed, slope } = slowing(mass, from, to);
  const lost = needed - pressures[to];
  const fromRise =
    rises[from] + (needed > 0 ? Real.pow(rubbed * mass, 2) / (needed * heats[from]) : 0);
  const toRise = rises[to] * (needed > 0 ? turning / needed : 1);
  const [high, low] = pressures[step] < pressures[step + 1] ? [step + 1, step] : [step, step + 1];
  const driven = slowing(drivenAt(face, high, low, lying), high, low);
  return {
    lack: pressures[step] - pressures[step + 1] - (carried < 0 ? -lost : lost),
    here: carried < 0 ? toRise : fromRise,
    there: carried < 0 ? fromRise : toRise,
    slowed: Math.max(slope, driven.slope),
  };
}

export function iceballHeats(given: Iceball, out: Float64Array): void {
  const { taken, sent, shining, radius, pull, turning, facing, mean } = given;
  const bands = taken.length;
  const count = facing ? bands : bands / 2;
  const indexOf = (step: number) => (facing ? bands - 1 - step : bands / 2 + step);
  const takenAt = (step: number) => {
    const at = indexOf(step);
    return facing ? taken[at] : (taken[at] + taken[bands - 1 - at]) / 2;
  };
  const glowAt = (step: number) => {
    const at = indexOf(step);
    return facing ? shining[at] : (shining[at] + shining[bands - 1 - at]) / 2;
  };
  const sentAt = (step: number, heat: number) => glowAt(step) * sent.light(heat);
  const lone = (step: number) => heatSending(sent, glowAt(step), takenAt(step));
  const keep = (step: number, heat: number) => {
    out[indexOf(step)] = heat;
    if (!facing) {
      out[bands - 1 - indexOf(step)] = heat;
    }
  };
  let sum = 0;
  let glow = 0;
  let warmest = 0;
  let coldest = Number.POSITIVE_INFINITY;
  for (let step = 0; step < count; step++) {
    const size = SIZES[indexOf(step)];
    sum += (takenAt(step) * size) / count;
    glow += (glowAt(step) * size) / count;
    const heat = lone(step);
    warmest = Math.max(warmest, heat);
    coldest = Math.min(coldest, heat);
  }
  if (vaporOver(warmest) < VAPOR_LEAST) {
    for (let step = 0; step < count; step++) {
      keep(step, lone(step));
    }
    return;
  }
  const stands = mean !== undefined && Math.abs(sum - glow * sent.light(mean)) <= EVEN_CLOSE * sum;
  const even = stands ? mean : heatSending(sent, glow, sum);
  if (even >= CRITICAL_HEAT || sum > (1 + EVEN_CLOSE) * glow * sent.light(even)) {
    for (let step = 0; step < count; step++) {
      keep(step, even);
    }
    return;
  }
  const sphere = 4 * Math.PI * Real.pow(radius, 2);
  const ekman = facing ? 0 : 4 * turning * Math.sqrt(turning / EDDY);
  const faces = Array.from({ length: count - 1 }, (_, step): Face => {
    const here = MIDDLES[indexOf(step)];
    const there = MIDDLES[indexOf(step + 1)];
    const face = faceAt(MIDDLES, facing ? indexOf(step) : indexOf(step + 1));
    const apart = radius * Math.abs(Real.asin(there) - Real.asin(here));
    return {
      wide: 2 * Math.PI * radius * Math.sqrt(1 - face * face),
      rough: Math.sqrt(2 * DRAG * Real.pow(pull, 3) * apart) / STEAM_GAS,
      turned: ekman * Real.pow(Math.abs(face), 1.5) * apart,
    };
  });
  const own = Float64Array.from({ length: count }, (_, step) => {
    return (sphere * SIZES[indexOf(step)]) / bands;
  });
  const lying: Lying = {
    heats: new Float64Array(count).fill(even),
    pressures: new Float64Array(count),
    rises: new Float64Array(count),
  };
  const { heats, pressures, rises } = lying;
  const carried = new Float64Array(count - 1);
  const more = new Float64Array(count - 1);
  const onward = new Float64Array(count - 1);
  const warmed = new Float64Array(count);
  const freed = new Float64Array(count);
  const grains = new Float64Array(count);
  const settle = (): number => {
    for (let step = 0; step < count; step++) {
      const heat = heats[step];
      pressures[step] = vaporOver(heat);
      rises[step] = (pressures[step] * riseOver(heat)) / heat;
      const light = sentAt(step, heat);
      const kept = own[step] * (takenAt(step) - light);
      const net = kept + (carried[step - 1] ?? 0) - (carried[step] ?? 0);
      freed[step] =
        own[step] * Math.max(glowAt(step) * sent.slope(heat), (SLOPE_LEAST * light) / heat);
      warmed[step] = net / freed[step];
      grains[step] = (FLOW_GRAIN * own[step] * light) / freed[step];
    }
    for (let step = 0; step < count - 1; step++) {
      const { lack, here, there, slowed } = lossAt(faces[step], carried[step], step, lying);
      const from = here / freed[step];
      const to = there / freed[step + 1];
      const before = step > 0 ? onward[step - 1] : 0;
      const whole = from * (1 - before) + to + slowed;
      const due = lack + here * warmed[step] - there * warmed[step + 1];
      onward[step] = whole > 0 ? to / whole : 0;
      more[step] = whole > 0 ? (due + from * (step > 0 ? more[step - 1] : 0)) / whole : 0;
    }
    for (let step = count - 3; step >= 0; step--) {
      more[step] += onward[step] * more[step + 1];
    }
    let rise = 0;
    for (let step = 0; step < count; step++) {
      warmed[step] += ((more[step - 1] ?? 0) - (more[step] ?? 0)) / freed[step];
      rise = Math.max(rise, warmed[step] / heats[step]);
    }
    const stride = Math.min(1, FLOW_STRIDE / rise);
    let most = 0;
    for (let step = 0; step < count; step++) {
      const heat = Math.max(coldest, heats[step] / 2, heats[step] + stride * warmed[step]);
      const moved = Math.abs(heat - heats[step]);
      if (moved > grains[step]) {
        most = Math.max(most, moved / heats[step]);
      }
      heats[step] = heat;
    }
    for (let step = 0; step < count - 1; step++) {
      carried[step] += stride * more[step];
      most = Math.max(most, Math.abs(more[step]) / (sphere * sum));
    }
    return most;
  };
  fixedPoint(settle(), settle, (most) => most <= FLOW_CLOSE, FLOW_ROUNDS, "vapor-flow");
  for (let step = 0; step < count; step++) {
    keep(step, heats[step]);
  }
}
