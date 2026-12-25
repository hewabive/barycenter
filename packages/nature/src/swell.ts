import {
  BOLTZMANN,
  CRITICAL,
  DALTON,
  EARTH_GRAVITY,
  EARTH_RADIUS,
  RADIATION,
  WEIGHTS,
  windShare,
} from "./physics.ts";
import * as Real from "./real.ts";
import { bracketedRoot } from "./solve.ts";
import { LEVEL_SENT } from "./steam.ts";
import { steamDense, vaporLog, WATER_CRITICAL, waterVapor } from "./vapor.ts";

const RUNAWAY_PULL = 0.0894;
const TAKEN_BELOW: [depth: number, soft: number] = [7.1e5, 2.6e5];
export const EVAPORATION = 2.5e6;
const CLIMB_FROM = 180;
const CLIMB_NODES = 1024;
const CLIMB_STEP = (WATER_CRITICAL[0] - CLIMB_FROM) / CLIMB_NODES;
const SEA_CLOSE = 1e-6;
const SEA_SHORT = 1;
const WIND_NONE = 60;
const TAKEN_WHOLE = 40;

interface Climbs {
  byHeat: Float64Array;
  byPress: Float64Array;
  from: number;
  step: number;
}

let climbs: Climbs | null = null;

function between(nodes: Float64Array, place: number): number {
  const at = Math.max(0, Math.min(nodes.length - 2, Math.floor(place)));
  return nodes[at] + (nodes[at + 1] - nodes[at]) * Math.max(0, Math.min(1, place - at));
}

function climbsHeld(): Climbs {
  if (climbs !== null) {
    return climbs;
  }
  const byHeat = new Float64Array(CLIMB_NODES + 1);
  const logs = new Float64Array(CLIMB_NODES + 1);
  logs[0] = vaporLog(CLIMB_FROM);
  for (let node = 1; node <= CLIMB_NODES; node++) {
    const heat = CLIMB_FROM + node * CLIMB_STEP;
    logs[node] = vaporLog(heat);
    const rise = Real.exp(logs[node]) - Real.exp(logs[node - 1]);
    byHeat[node] = byHeat[node - 1] + rise / steamDense(heat - CLIMB_STEP / 2);
  }
  const from = logs[0];
  const step = (logs[CLIMB_NODES] - from) / CLIMB_NODES;
  let seat = 0;
  const byPress = Float64Array.from({ length: CLIMB_NODES + 1 }, (_, node) => {
    const log = from + node * step;
    while (seat < CLIMB_NODES - 1 && logs[seat + 1] < log) {
      seat += 1;
    }
    return between(byHeat, seat + (log - logs[seat]) / (logs[seat + 1] - logs[seat]));
  });
  climbs = { byHeat, byPress, from, step };
  return climbs;
}

function climbTo(heat: number): number {
  return between(climbsHeld().byHeat, (heat - CLIMB_FROM) / CLIMB_STEP);
}

interface WetLevel {
  pull: number;
  rise: number;
  sent: number;
  heat: number;
  vapor: number;
  climb: number;
}

const blackHeat = (sent: number) => Math.sqrt(Math.sqrt(sent / RADIATION));

let level: WetLevel | null = null;
let earthLevel: WetLevel | null = null;

function levelUnder(pull: number): WetLevel {
  const rise = Real.pow(pull / EARTH_GRAVITY, RUNAWAY_PULL);
  const sent = LEVEL_SENT * rise;
  const heat = blackHeat(sent);
  return { pull, rise, sent, heat, vapor: waterVapor(heat), climb: climbTo(heat) };
}

export function wetLevel(pull: number): WetLevel {
  if (pull === EARTH_GRAVITY) {
    earthLevel ??= levelUnder(pull);
    return earthLevel;
  }
  if (level === null || level.pull !== pull) {
    level = levelUnder(pull);
  }
  return level;
}

export function wetClimb(ground: number, pull: number): number {
  return Math.max(0, climbTo(ground) - wetLevel(pull).climb);
}

export function dryClimb(press: number, pull: number): number {
  const { byPress, from, step } = climbsHeld();
  const under = press > 0 ? between(byPress, (Real.log(press) - from) / step) : 0;
  return Math.max(0, under - wetLevel(pull).climb);
}

export function widening(climb: number, well: number): number {
  if (!(well > climb)) {
    return Number.POSITIVE_INFINITY;
  }
  const [depth, soft] = TAKEN_BELOW;
  const over = (climb - depth) / soft;
  const taken = over > TAKEN_WHOLE ? climb - depth : soft * Real.log1p(Real.exp(over));
  const wide = (1 - Math.min(climb, taken) / well) / (1 - climb / well);
  return wide * wide;
}

function earthWidening(climb: number): number {
  return widening(climb, EARTH_GRAVITY * EARTH_RADIUS);
}

let earthAloft = 0;

export function swellOf(press: number, pull: number, well: number): number {
  earthAloft ||= earthWidening(dryClimb(Number.POSITIVE_INFINITY, EARTH_GRAVITY));
  const holds = well > dryClimb(Number.POSITIVE_INFINITY, pull);
  return holds ? widening(dryClimb(press, pull), well) / earthAloft : Number.POSITIVE_INFINITY;
}

function levelPace(climb: number, sent: number, pull: number, well: number): number {
  const gas = (BOLTZMANN * blackHeat(sent)) / (WEIGHTS.water * DALTON);
  const bound = (well - climb) / gas;
  return bound > WIND_NONE ? 0 : (wetLevel(pull).vapor * windShare(bound)) / Math.sqrt(gas);
}

export interface Level {
  sent: number;
  climb: number;
  pull: number;
  well: number;
}

export function takenAt({ sent, climb, pull, well }: Level): number {
  const wide = widening(climb, well);
  return wide < Number.POSITIVE_INFINITY
    ? wide * (sent + levelPace(climb, sent, pull, well) * (EVAPORATION + well))
    : wide;
}

export function windFrom({ sent, climb, pull, well }: Level, lit: number): number {
  const most = lit / (EVAPORATION + well);
  const left = Math.max(0, 1 - climb / well);
  return left > 0 ? Math.min(most, levelPace(climb, sent, pull, well) / (left * left)) : most;
}

export function bySlope(first = Number.NaN): (at: number, value: number) => number {
  let last = { at: Number.NaN, value: Number.NaN };
  return (at, value) => {
    const slope = (value - last.value) / (at - last.at);
    last = { at, value };
    return at - value / (slope < 0 ? slope : first);
  };
}

export interface Sea extends Level {
  heat: number;
}

export function seaAt(heat: number, pull: number, well: number): Sea {
  const sent = Math.min(wetLevel(pull).sent, RADIATION * heat * heat * heat * heat);
  return { heat, climb: wetClimb(heat, pull), sent, pull, well };
}

export function seaTakes(sea: Sea): number {
  return takenAt(sea) / earthWidening(wetClimb(sea.heat, EARTH_GRAVITY));
}

export function swollenSea(part: number, pull: number, well: number, press: number): Sea | null {
  const { sent, heat } = wetLevel(pull);
  const wanted = part * swellOf(press, pull, well) * sent;
  if (!(wanted > sent)) {
    return null;
  }
  const hottest = seaAt(CRITICAL - SEA_SHORT, pull, well);
  if (seaTakes(hottest) <= wanted) {
    return hottest;
  }
  const { value } = bracketedRoot(
    (at) => Real.log(wanted / seaTakes(seaAt(at, pull, well))),
    heat,
    hottest.heat,
    SEA_CLOSE,
    null,
    { step: bySlope() },
  );
  return seaAt(value, pull, well);
}
