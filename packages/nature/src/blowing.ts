import {
  BOLTZMANN,
  DALTON,
  escapeOf,
  gravityOf,
  MELTING,
  TRACE_AIR,
  WEIGHTS,
  windShare,
} from "./physics.ts";
import * as Real from "./real.ts";
import { iceVaporOf, WATER_TRIPLE, waterVapor } from "./vapor.ts";

const EVAPORATION = 2.5e6;
const GRAIN = 1e-4;
const CRUST_DENSE = 1700;
const PACE_STEP = 0.5;
const PARTS_MOST = 512;
const LOSS_CLOSE = 1e-4;
const LOSS_LEAST = 1e-6;

export interface Blown {
  lost: number;
  crust: number;
}

export interface Blowing {
  mass: number;
  radius: number;
  heat: number;
  light: number;
  aloft: boolean;
  icy: number;
}

export type WidthOf = (mass: number) => number;

interface Pace {
  thinning: number;
  most: number;
  under: number;
}

export function crustedOver(sent: number, span: number, icy: number, crust: number): number {
  if (!(icy < 1)) {
    return sent * span;
  }
  const hold = (GRAIN * CRUST_DENSE * icy) / (1 - icy);
  if (!(hold > 0)) {
    return 0;
  }
  const grown = 1 + crust / hold;
  return (2 * sent * span) / (grown + Math.sqrt(grown * grown + (2 * sent * span) / hold));
}

export function leftOver(
  water: number,
  supply: number,
  thinning: number,
  most: number,
  span: number,
): number {
  const turn = thinning > 0 ? most / thinning : Number.POSITIVE_INFINITY;
  const thinned = (from: number, over: number) => {
    const run = thinning * over;
    const gathered = run > 1e-8 ? (supply * -Real.expm1(-run)) / thinning : supply * over;
    return from * Real.exp(-run) + gathered;
  };
  if (water >= turn) {
    const reached = most > supply ? (water - turn) / (most - supply) : Number.POSITIVE_INFINITY;
    return reached >= span ? water + (supply - most) * span : thinned(turn, span - reached);
  }
  if (!(supply > most && turn < Number.POSITIVE_INFINITY)) {
    return thinned(water, span);
  }
  const away = (thinning * (turn - water)) / (supply - thinning * water);
  const reached =
    away > 1e-8 ? -Real.log1p(-away) / thinning : (turn - water) / (supply - thinning * water);
  return reached >= span ? thinned(water, span) : turn + (supply - most) * (span - reached);
}

function paceOf({ mass, radius, heat, light, aloft, icy }: Blowing): Pace {
  const sound = Math.sqrt((BOLTZMANN * heat) / (WEIGHTS.water * DALTON));
  const well = Real.pow(escapeOf(mass, radius), 2) / 2;
  const share = windShare(well / (sound * sound));
  const face = 4 * Math.PI * radius * radius;
  const lit = (face * light) / 4 / (EVAPORATION + well);
  const thinning = share * Math.max(gravityOf(mass, radius) / sound, sound / radius);
  if (aloft) {
    return { thinning, most: lit, under: Number.POSITIVE_INFINITY };
  }
  const vapor = heat < WATER_TRIPLE[0] ? iceVaporOf(heat) : waterVapor(heat);
  const most = Math.min(lit, (face * share * vapor) / sound);
  const frozen = heat < MELTING && icy < 1;
  const sent = vapor / (sound * Math.sqrt(2 * Math.PI));
  return { thinning, most, under: frozen ? sent : Number.POSITIVE_INFINITY };
}

const between = (one: number, other: number) => (one === other ? one : Math.sqrt(one * other));

const near = (one: number, other: number) =>
  one === other || Math.abs(Real.log(one / other)) <= PACE_STEP;

function widthBetween(one: Blowing, other: Blowing): WidthOf {
  const grown = Real.log(other.mass / one.mass);
  return (mass) => {
    const along = grown === 0 ? 0.5 : Real.log(mass / one.mass) / grown;
    return one.radius * Real.pow(other.radius / one.radius, Math.max(0, Math.min(1, along)));
  };
}

export function blownOver(
  from: number,
  to: number,
  start: Blown,
  stateAt: (time: number, lost: number, widthOf?: WidthOf) => Blowing,
  outsideAt: (time: number) => number,
): Blown {
  if (!(outsideAt(to) > start.lost)) {
    return start;
  }
  let { lost, crust } = start;
  let at = from;
  let span = to - from;
  let state = stateAt(from, lost);
  const least = span / PARTS_MOST;
  while (at < to) {
    const now = paceOf(state);
    const water = Math.max(0, outsideAt(at) - lost);
    for (;;) {
      const until = span >= to - at || !(at + span > at) ? to : at + span;
      const part = until - at;
      const gathered = Math.max(0, outsideAt(until) - outsideAt(at));
      const face = 4 * Math.PI * state.radius * state.radius;
      const lostBy = ({ thinning, most, under }: Pace) => {
        const crusted =
          under < Number.POSITIVE_INFINITY
            ? (face * crustedOver(under, part, state.icy, crust)) / part
            : Number.POSITIVE_INFINITY;
        const left = leftOver(water, gathered / part, thinning, Math.min(most, crusted), part);
        return Math.max(0, Math.min(water + gathered, water + gathered - left));
      };
      const first = lostBy(now);
      const next = stateAt(until, lost + first);
      const then = paceOf(next);
      const alike = (aloft: boolean, pace: Pace) =>
        Math.abs(lostBy(pace) - first) <= LOSS_CLOSE * (water + gathered) ||
        (state.aloft === aloft &&
          near(now.thinning, pace.thinning) &&
          near(now.most, pace.most) &&
          now.under < Number.POSITIVE_INFINITY === pace.under < Number.POSITIVE_INFINITY);
      const midway = () => {
        const middle = stateAt(at + part / 2, lost + first / 2, widthBetween(state, next));
        return alike(middle.aloft, paceOf(middle));
      };
      if (part > least && !(alike(next.aloft, then) && midway())) {
        span = part / 2;
        continue;
      }
      const dusty = now.under < Number.POSITIVE_INFINITY && then.under < Number.POSITIVE_INFINITY;
      const gone = lostBy({
        thinning: between(now.thinning, then.thinning),
        most: between(now.most, then.most),
        under: dusty ? between(now.under, then.under) : Number.POSITIVE_INFINITY,
      });
      const left = water + gathered - gone;
      const trace = (TRACE_AIR * face) / gravityOf(state.mass, state.radius);
      const last = Math.min(trace, LOSS_LEAST * outsideAt(until));
      lost += gone > 0 && left < last ? water + gathered : gone;
      crust = dusty ? crust + gone / face : 0;
      at = until;
      span = 2 * part;
      state = at < to ? stateAt(at, lost) : state;
      break;
    }
  }
  return { lost, crust };
}
