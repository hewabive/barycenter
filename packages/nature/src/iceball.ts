import { faceAt, MIDDLES, SIZES } from "./grid.ts";
import { givenOff, heldHeat, RADIATION, type Sent } from "./physics.ts";
import * as Real from "./real.ts";
import { ICE_VAPOR, iceVaporOf, latentOf, vaporLog, WATER_TRIPLE } from "./vapor.ts";

export interface Iceball {
  taken: ArrayLike<number>;
  sent: Sent;
  shining: ArrayLike<number>;
  radius: number;
  pull: number;
  turning: number;
  facing: boolean;
}

const VAPOR_SENT = [4704.16, -61.957, 0.26912, -3.7244e-4];
const SENT_SPAN = [200, 280];
const SENT_TURNS = 8;
const STEAM_GAS = 461.5;
const DRAG = 0.01;
const EDDY = 100;
const HALVINGS = 40;
const FROST_TURNS = 6;
const FROST_CLOSE = 1e-7;
const VAPOR_LEAST = 1e-6;
const SENDING_ROUNDS = 60;
const SENDING_CLOSE = 1e-9;
const [TRIPLE_HEAT, TRIPLE_VAPOR] = WATER_TRIPLE;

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
  let heat = heldHeat(sent);
  if (heat <= least || vaporSent(heat) >= sent) {
    return heat;
  }
  for (let turn = 0; turn < SENT_TURNS; turn++) {
    heat += (sent - vaporSent(heat)) / fittedSlope(Math.min(heat, most));
  }
  return heat;
}

function sublimed(heat: number): number {
  return heat < TRIPLE_HEAT
    ? STEAM_GAS * (ICE_COLD + heat * (ICE_LOG - heat * ICE_LINEAR))
    : latentOf(heat);
}

function vaporOver(heat: number): number {
  return heat < TRIPLE_HEAT ? iceVaporOf(heat) : Real.exp(vaporLog(heat));
}

function frostAt(pressure: number, near: number): number {
  const goal = Real.log(pressure);
  let heat = pressure < TRIPLE_VAPOR ? Math.min(near, TRIPLE_HEAT) : Math.max(near, TRIPLE_HEAT);
  for (let turn = 0; turn < FROST_TURNS; turn++) {
    const off = Real.log(vaporOver(heat)) - goal;
    const next = heat - (off * STEAM_GAS * heat * heat) / sublimed(heat);
    if (Math.abs(next - heat) <= FROST_CLOSE * heat) {
      return next;
    }
    heat = Math.max(1, next);
  }
  return heat;
}

export function peakOf(sent: Sent, low: number, high: number): number {
  for (let turn = 0; turn < SENDING_ROUNDS && high - low > SENDING_CLOSE * high; turn++) {
    const middle = (low + high) / 2;
    if (sent.slope(middle) > 0) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return low;
}

function heatSending(sent: Sent, glow: number, light: number): number {
  let low = heldHeat(light / glow);
  let high = low;
  for (let turn = 0; turn < SENDING_ROUNDS && glow * sent.light(low) > light; turn++) {
    low /= 2;
  }
  for (let turn = 0; turn < SENDING_ROUNDS && glow * sent.light(high) < light; turn++) {
    if (!(sent.slope(high) > 0)) {
      return peakOf(sent, Math.min(low, high / 2), high);
    }
    high *= 2;
  }
  let heat = (low + high) / 2;
  for (let turn = 0; turn < SENDING_ROUNDS && high - low > SENDING_CLOSE * high; turn++) {
    const miss = glow * sent.light(heat) - light;
    if (miss > 0) {
      high = heat;
    } else {
      low = heat;
    }
    const step = heat - miss / (glow * sent.slope(heat));
    heat = step > low && step < high ? step : (low + high) / 2;
  }
  return heat;
}

export function iceballHeats(given: Iceball, out: Float64Array): void {
  const { taken, sent, shining, radius, pull, turning, facing } = given;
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
  for (let step = 0; step < count; step++) {
    const size = SIZES[indexOf(step)];
    sum += (takenAt(step) * size) / count;
    glow += (glowAt(step) * size) / count;
    warmest = Math.max(warmest, lone(step));
  }
  if (vaporOver(warmest) < VAPOR_LEAST) {
    for (let step = 0; step < count; step++) {
      keep(step, lone(step));
    }
    return;
  }
  const sphere = 4 * Math.PI * Real.pow(radius, 2);
  const ekman = 4 * turning * Math.sqrt(turning / EDDY);
  const marched = (first: number, kept: boolean): number => {
    let heat = first;
    let pressure = vaporOver(heat);
    let carried = 0;
    for (let step = 0; step < count; step++) {
      if (kept) {
        keep(step, heat);
      }
      carried += ((sphere * SIZES[indexOf(step)]) / bands) * (takenAt(step) - sentAt(step, heat));
      if (step === count - 1) {
        break;
      }
      const here = MIDDLES[indexOf(step)];
      const there = MIDDLES[indexOf(step + 1)];
      const face = faceAt(MIDDLES, facing ? indexOf(step) : indexOf(step + 1));
      const apart = radius * Math.abs(Real.asin(there) - Real.asin(here));
      const mass = carried / (sublimed(heat) * 2 * Math.PI * radius * Math.sqrt(1 - face * face));
      const drag = (DRAG * Real.pow(pull, 3)) / Real.pow(STEAM_GAS * heat, 2);
      const rest = pressure * pressure - 2 * drag * mass * Math.abs(mass) * apart;
      const turned = facing ? 0 : ekman * Real.pow(Math.abs(face), 1.5) * mass * apart;
      const next = Math.sqrt(Math.max(0, rest)) - turned;
      const astray = carried < 0 && lone(step + 1) < heat;
      if (!(next > VAPOR_LEAST) || (kept && astray)) {
        for (let left = step + 1; kept && left < count; left++) {
          keep(left, Math.min(heat, lone(left)));
        }
        return carried < 0 ? carried : Number.POSITIVE_INFINITY;
      }
      pressure = next;
      heat = frostAt(pressure, heat);
    }
    return carried;
  };
  const even = heatSending(sent, glow, sum);
  let low = Math.min(even, lone(0));
  let high = Math.max(even, lone(0));
  for (let halving = 0; halving < HALVINGS; halving++) {
    const middle = (low + high) / 2;
    if (marched(middle, false) > 0) {
      low = middle;
    } else {
      high = middle;
    }
  }
  marched(high, true);
}
