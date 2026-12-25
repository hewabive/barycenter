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
import { momentsOf } from "./recall.ts";
import { missedAt } from "./solve.ts";
import { EVAPORATION } from "./swell.ts";
import { iceVaporOf, WATER_TRIPLE, waterVapor } from "./vapor.ts";

const GRAIN = 1e-4;
const CRUST_DENSE = 1700;
const PACE_STEP = 0.5;
const PARTS_MOST = 512;
const PART_ROUNDED = 1.01;
const WALK_ROUNDS = 3 * PARTS_MOST;
const LOSS_CLOSE = 1e-4;
const LOSS_LEAST = 1e-6;
const SWIFT = 1;
const RUN_STEP = 0.5;
const RUN_CLOSE = 0.01;
const RUN_DRIFT = 0.125;
const RUN_EARLY = 0.05;
const RUN_TAIL = 1e-3;
const RUN_LEAST = 1e-6;
const RUN_ROUNDS = 256;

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
  leaving: (() => Leaving | null) | null;
}

export interface Leaving {
  wind: number;
  brim: number;
}

export type WidthOf = (mass: number) => number | null;

interface Pace {
  thinning: number;
  most: number;
  under: number;
}

interface WindPace extends Pace {
  dried: boolean;
  ground: number | null;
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

function paceOf({ mass, radius, heat, light, aloft, icy, leaving }: Blowing): WindPace {
  const pull = gravityOf(mass, radius);
  const well = Real.pow(escapeOf(mass, radius), 2) / 2;
  const face = 4 * Math.PI * radius * radius;
  const lit = (face * light) / 4 / (EVAPORATION + well);
  const gone = leaving?.() ?? null;
  const dried = gone === null;
  if (aloft && gone !== null) {
    return {
      thinning: (gone.wind * pull) / gone.brim,
      most: Math.min(lit, face * gone.wind),
      under: Number.POSITIVE_INFINITY,
      dried,
      ground: null,
    };
  }
  const sound = Math.sqrt((BOLTZMANN * heat) / (WEIGHTS.water * DALTON));
  const share = windShare(well / (sound * sound));
  const thinning = share * Math.max(pull / sound, sound / radius);
  if (aloft) {
    return { thinning, most: lit, under: Number.POSITIVE_INFINITY, dried, ground: null };
  }
  const vapor = heat < WATER_TRIPLE[0] ? iceVaporOf(heat) : waterVapor(heat);
  const most = Math.min(lit, face * Math.max(gone?.wind ?? 0, (share * vapor) / sound));
  const frozen = heat < MELTING && icy < 1;
  const sent = vapor / (sound * Math.sqrt(2 * Math.PI));
  const under = frozen ? sent : Number.POSITIVE_INFINITY;
  return { thinning, most, under, dried, ground: heat };
}

const between = (one: number, middle: number, other: number) =>
  one > 0 && middle > 0 && other > 0 && one + middle + other < Number.POSITIVE_INFINITY
    ? middle * Real.exp(Real.log((one / middle) * (other / middle)) / 6)
    : (one + 4 * middle + other) / 6;

const near = (one: number, other: number, close = PACE_STEP) =>
  one === other || Math.abs(Real.log(one / other)) <= close;

function widthBetween(one: Blowing, other: Blowing): WidthOf {
  const grown = Real.log(other.mass / one.mass);
  return (mass) => {
    const along = Real.log(mass / one.mass) / grown;
    return along >= 0 && along <= 1
      ? one.radius * Real.pow(other.radius / one.radius, along)
      : null;
  };
}

const lossOf = ({ thinning, most }: Pace, water: number) => Math.min(most, thinning * water);
const paceOn = (pace: Pace, water: number) => (water > 0 ? lossOf(pace, water) / water : 0);

interface Run {
  left: number;
  settled: boolean;
  spent: number;
}

function strideIn(gap: number, share: number): number {
  return share > 0 && share < 1 && gap > 2 * RUN_CLOSE
    ? Math.min(gap - RUN_CLOSE, Math.max(RUN_CLOSE, gap * share - RUN_CLOSE / 2))
    : gap / 2;
}

export function runOver(
  water: number,
  supply: number,
  span: number,
  floor: number,
  lossAt: (water: number) => number,
): Run {
  let at = Math.max(water, RUN_LEAST * supply * span);
  let rest = span;
  let gap = Number.POSITIVE_INFINITY;
  let beyond = 0;
  let halve = false;
  let gain = supply - lossAt(at);
  if (gain === 0) {
    return { left: at, settled: true, spent: 0 };
  }
  const way = gain > 0 ? 1 : -1;
  for (let round = 0; way > 0 || at > floor; round++) {
    if (round >= RUN_ROUNDS) {
      missedAt("wind");
      return { left: at, settled: true, spent: span - rest };
    }
    if (gap <= RUN_CLOSE) {
      const far = at * Real.exp(way * gap);
      const left = at + ((far - at) * gain) / (gain - supply + beyond);
      return { left, settled: true, spent: span - rest };
    }
    const loses = supply - gain;
    const share = halve ? 0.5 : Real.log(supply / loses) / Real.log(beyond / loses);
    const step = gap < Number.POSITIVE_INFINITY ? strideIn(gap, share) : RUN_STEP;
    const next = at * Real.exp(way * step);
    const loss = lossAt(next);
    const then = supply - loss;
    const before = gap;
    if (then * way > 0) {
      const waning = (gain - then) / (next - at);
      const flat = Math.abs(gain / then - 1) < 1e-8;
      const took = flat ? (next - at) / gain : Real.log(gain / then) / waning;
      if (took >= rest) {
        const run = flat ? rest : -Real.expm1(-waning * rest) / waning;
        return { left: at + gain * run, settled: false, spent: span };
      }
      rest -= took;
      at = next;
      gain = then;
      gap -= step;
    } else {
      gap = step;
      beyond = loss;
    }
    halve = gap > before / 2;
  }
  return { left: 0, settled: true, spent: span - rest };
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
  const least = (PART_ROUNDED * span) / PARTS_MOST;
  let rounds = 0;
  while (at < to) {
    const now = paceOf(state);
    const water = Math.max(0, outsideAt(at) - lost);
    for (;;) {
      const until = span >= to - at || !(at + span > at) ? to : at + span;
      const part = until - at;
      rounds += 1;
      if (rounds === WALK_ROUNDS) {
        missedAt("wind");
      }
      const smallest = rounds >= WALK_ROUNDS || part <= least;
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
      const trace = (TRACE_AIR * face) / gravityOf(state.mass, state.radius);
      const last = Math.min(trace, LOSS_LEAST * outsideAt(until));
      const quick = Math.max(paceOn(now, water), paceOn(then, water + gathered - first));
      const swift = now.under === then.under && quick * part > SWIFT;
      const ranBy = (): number | null => {
        const pacesAt = (time: number) => {
          const outside = outsideAt(time);
          const widthOf = widthBetween(stateAt(time, outside), stateAt(time, lost));
          return momentsOf((held) => paceOf(stateAt(time, Math.max(0, outside - held), widthOf)));
        };
        const runAt = (paceAt: (held: number) => Pace, supply: number) =>
          runOver(water, supply, part, last, (held) => lossOf(paceAt(held), held));
        const ending = pacesAt(until);
        const begun = Math.max(water, last);
        const [bare, laden] = [ending(begun).ground, ending(water + gathered).ground];
        if (!smallest && bare !== null && laden !== null && bare !== laden) {
          return null;
        }
        const tail = RUN_TAIL * part;
        const falling = (outsideAt(until) - outsideAt(until - tail)) / tail;
        const ended = runAt(ending, falling);
        const { left } = ended;
        const loses = lossOf(ending(begun), begun);
        const mean = gathered / part;
        const fed = ended.settled && loses < mean && falling < mean ? runAt(ending, mean) : ended;
        const settled = ended.settled && fed.settled;
        const drift = Math.max(
          Math.abs(Real.log(Math.max(left, last) / begun)),
          Math.abs(Real.log(loses / lossOf(now, begun))),
        );
        const spent = Math.max(ended.spent, fed.spent);
        if (settled && state.aloft === next.aloft && spent * (1 + drift) < RUN_EARLY * part) {
          return water + gathered - left;
        }
        const [early, late] = [pacesAt(at)(left), ending(left)];
        const steady =
          near(early.thinning, late.thinning, RUN_DRIFT) && near(early.most, late.most, RUN_DRIFT);
        if (steady && settled) {
          return water + gathered - left;
        }
        if (!steady && !smallest) {
          return null;
        }
        const middle = runAt(pacesAt(at + part / 2), gathered / part);
        return middle.settled && !smallest ? null : water + gathered - middle.left;
      };
      const dusty = now.under < Number.POSITIVE_INFINITY && then.under < Number.POSITIVE_INFINITY;
      const evenly = (): number | null => {
        if (!smallest && !alike(next.aloft, then)) {
          return null;
        }
        const middle = stateAt(at + part / 2, lost + first / 2, widthBetween(state, next));
        const mean = paceOf(middle);
        if (!smallest && !alike(middle.aloft, mean)) {
          return null;
        }
        return lostBy({
          thinning: between(now.thinning, mean.thinning, then.thinning),
          most: between(now.most, mean.most, then.most),
          under: dusty ? between(now.under, mean.under, then.under) : Number.POSITIVE_INFINITY,
        });
      };
      const gone = swift ? ((then.dried ? evenly() : null) ?? ranBy()) : evenly();
      if (gone === null) {
        span = part / 2;
        continue;
      }
      const left = water + gathered - gone;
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
