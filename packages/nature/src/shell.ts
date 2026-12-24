import { ICE_CONDUCT, ICE_DENSE, RADIATION } from "./physics.ts";
import * as Real from "./real.ts";
import { SHELL_LAYERS } from "./strains.ts";
import { ICE_STIFF } from "./tides.ts";

export const THAW = [
  [0, 273.16],
  [208.566e6, 251.165],
  [350.1e6, 256.164],
  [632.4e6, 273.31],
  [2216e6, 355],
];
const ICE_LATENT = 3.34e5;
const ICE_HEAT = [185, 7.037];
const ICE_VISCOUS = 1e14;
const ICE_STEEP = 24;
const LAG_MOST = 30;
const MOVE_MOST = 0.25;
const LAGS_LEAST = 4;
const HALVED_MOST = 40;
const TICKS_MOST = 1000;
const SOLVE_TURNS = 24;
const SOLVE_CLOSE = 1e-10;
const FOLD_MOST = 0.5;
const FRONT_TURNS = 40;
const START_HALVINGS = 50;
const FRONT_CLOSE = 1e-9;

export interface Column {
  thick: number;
  lid: number;
  pull: number;
}

interface Bench {
  kept: Float64Array;
  logs: Float64Array;
  ratio: Float64Array;
  moved: Float64Array;
}

export interface Shell {
  bench: Bench;
  column: Column;
  roof: number;
  wet: boolean;
  heats: Float64Array;
  rising: number;
  foot: number;
  put: number;
  lost: number;
  taken: number;
}

export interface Heating {
  below: number;
  within: number;
}

export interface Above {
  ground: number;
  lit: number | null;
}

interface Tried {
  up: number;
  rising: number;
  spare: number;
}

export function thawAt(pressure: number, from: number): number {
  let above = THAW.length - 1;
  while (above >= 0 && !(pressure >= THAW[above][0])) {
    above -= 1;
  }
  const first = Math.max(from, Math.min(THAW.length - 2, above));
  const lower = THAW[first];
  const upper = THAW[first + 1];
  const low = lower[0];
  const cold = lower[1];
  return cold + ((upper[1] - cold) * (pressure - low)) / (upper[0] - low);
}

export function warmedBy(ground: number, risen: number): number {
  return Real.pow(Real.pow(ground, 4) + risen / RADIATION, 0.25);
}

function flooredAt(heat: number): number {
  let at = 1;
  while (at < THAW.length - 2 && heat > THAW[at + 1][1]) {
    at += 1;
  }
  const [low, cold] = THAW[at];
  const [high, warm] = THAW[at + 1];
  return low + ((high - low) * (heat - cold)) / (warm - cold);
}

function storedAt(heat: number): number {
  return (ICE_HEAT[0] + (ICE_HEAT[1] / 2) * heat) * heat;
}

function heatHolding(stored: number): number {
  const [first, slope] = ICE_HEAT;
  return (Math.sqrt(first * first + 2 * slope * Math.max(0, stored)) - first) / slope;
}

export function columnOver(thick: number, pull: number): Column {
  return { thick, lid: Math.min(thick, THAW[1][0] / (ICE_DENSE * pull)), pull };
}

export function meltingUnder({ pull }: Column, roof: number): number {
  return thawAt(ICE_DENSE * pull * roof, 0);
}

function deepOf({ thick, lid, pull }: Column, melting: number): number {
  return thick > lid
    ? Math.min(ICE_DENSE * (thick - lid), Math.max(0, flooredAt(melting) - THAW[1][0]) / pull)
    : 0;
}

function startedOn(column: Column, ground: number, kept: number): Pick<Shell, "roof" | "foot"> {
  const { lid } = column;
  const melting = meltingUnder(column, lid);
  const stored = storedAt(Math.min(ground, melting)) + kept;
  if (stored <= storedAt(melting)) {
    return { roof: lid, foot: heatHolding(stored) };
  }
  const heatAt = (roof: number) =>
    ICE_DENSE * roof * storedAt(meltingUnder(column, roof)) + meltedOver(column, roof);
  let [low, high] = [0, lid];
  if (heatAt(low) > ICE_DENSE * lid * stored) {
    for (let halving = 0; halving < START_HALVINGS; halving++) {
      const middle = (low + high) / 2;
      [low, high] = heatAt(middle) > ICE_DENSE * lid * stored ? [middle, high] : [low, middle];
    }
  }
  return { roof: low, foot: meltingUnder(column, low) };
}

export function shellOver(column: Column, ground: number, kept: number): Shell {
  const { roof, foot } = startedOn(column, ground, kept);
  const heats = new Float64Array(SHELL_LAYERS);
  heats.fill(foot);
  return {
    bench: {
      kept: new Float64Array(SHELL_LAYERS),
      logs: new Float64Array(SHELL_LAYERS),
      ratio: new Float64Array(SHELL_LAYERS),
      moved: new Float64Array(SHELL_LAYERS),
    },
    column,
    roof,
    wet: roof < column.lid,
    heats,
    rising: 0,
    foot,
    put: 0,
    lost: 0,
    taken: 0,
  };
}

export function copiedShell(shell: Shell): Shell {
  return { ...shell, heats: shell.heats.slice() };
}

export interface Cover {
  at: (time: number, column: Column | null, ground: number) => Shell | null;
  since: () => number;
  now: () => Shell | null;
  mark: () => () => void;
}

export function coverOf(begun: (ground: number) => number): Cover {
  let shell: Shell | null = null;
  let since = 0;
  let fallen = false;
  return {
    at(time, column, ground) {
      since = time;
      if (column === null) {
        shell = null;
        fallen = true;
      } else if (shell === null) {
        shell = shellOver(column, ground, fallen ? Number.POSITIVE_INFINITY : begun(ground));
      } else if (column.thick !== shell.column.thick || column.pull !== shell.column.pull) {
        reshaped(shell, column);
      }
      return shell;
    },
    since: () => since,
    now: () => shell,
    mark: () => {
      const kept = { shell: shell === null ? null : copiedShell(shell), since, fallen };
      return () => {
        shell = kept.shell === null ? null : copiedShell(kept.shell);
        ({ since, fallen } = kept);
      };
    },
  };
}

function meltedOver(column: Column, roof: number): number {
  const melting = meltingUnder(column, roof);
  return (
    ICE_DENSE * (column.lid - roof) * (ICE_LATENT + storedAt(melting)) +
    ICE_LATENT * deepOf(column, melting)
  );
}

function icyIn({ roof, heats }: Shell): number {
  const share = (ICE_DENSE * roof) / SHELL_LAYERS;
  return heats.reduce((sum, heat) => sum + share * storedAt(heat), 0);
}

export function storedIn(shell: Shell): number {
  return icyIn(shell) + (shell.wet ? meltedOver(shell.column, shell.roof) : 0);
}

export function reshaped(shell: Shell, column: Column): void {
  const before = storedIn(shell);
  if (!shell.wet || shell.roof >= column.lid) {
    shell.roof = column.lid;
    shell.wet = false;
  }
  shell.column = column;
  shell.taken += storedIn(shell) - before;
}

function relaidOver({ roof, heats, bench }: Shell, to: number, added: number): number {
  const { kept, logs } = bench;
  const [wide, into] = [roof / SHELL_LAYERS, to / SHELL_LAYERS];
  const shift = to - roof;
  let whole = 0;
  for (let at = 0; at < SHELL_LAYERS; at++) {
    const low = at * into - shift;
    const high = low + into;
    let sum = low < 0 ? (Math.min(high, 0) - low) * storedAt(added) : 0;
    const first = high > 0 ? Math.max(0, Math.floor(low / wide)) : SHELL_LAYERS;
    for (let old = first; old < SHELL_LAYERS && old * wide < high; old++) {
      const across = Math.min(high, (old + 1) * wide) - Math.max(low, old * wide);
      sum += across > 0 ? across * storedAt(heats[old]) : 0;
    }
    whole += sum;
    kept[at] = sum / into;
    logs[at] = Real.log(heatHolding(kept[at]));
  }
  return ICE_DENSE * whole;
}

function led(
  shell: Shell,
  roof: number,
  { below, within }: Heating,
  sources: ArrayLike<number>,
  { ground, lit }: Above,
  tick: number,
): { up: number; rising: number } {
  const layers = SHELL_LAYERS;
  const { kept, logs, ratio, moved } = shell.bench;
  const wide = roof / layers;
  const lead = ICE_CONDUCT / wide;
  const share = (ICE_DENSE * wide) / tick;
  const fixed = Real.log(lit ?? ground);
  let away = fixed;
  let passing = 2 * lead;
  const melted = Real.log(meltingUnder(shell.column, roof));
  const most = shell.wet ? melted : Number.POSITIVE_INFINITY;
  let dripping = 0;
  for (let turn = 0; turn < SOLVE_TURNS; turn++) {
    dripping = 0;
    if (lit !== null) {
      away = shoneAt(logs[layers - 1], fixed, 2 * lead);
      passing = 1 / (1 / (2 * lead) + 1 / (4 * RADIATION * Real.exp(4 * away)));
    }
    for (let at = 0; at < layers; at++) {
      const heat = Real.exp(logs[at]);
      const first = at === 0;
      const last = at === layers - 1;
      const under = first ? (shell.wet ? 2 * lead : 0) : lead;
      const over = last ? passing : lead;
      const coming = first
        ? shell.wet
          ? under * (melted - logs[0])
          : below
        : lead * (logs[at - 1] - logs[at]);
      const going = (last ? 2 * lead : lead) * (logs[at] - (last ? away : logs[at + 1]));
      const made = within > 0 ? within * sources[at] : 0;
      const miss = coming - going + made - share * (storedAt(heat) - kept[at]);
      if (logs[at] >= most && miss > 0) {
        dripping += miss;
        ratio[at] = 0;
        moved[at] = 0;
        continue;
      }
      const own = share * (ICE_HEAT[0] + ICE_HEAT[1] * heat) * heat + under + over;
      const eased = own - (first ? 0 : lead * ratio[at - 1]);
      ratio[at] = last ? 0 : lead / eased;
      moved[at] = (miss + (first ? 0 : lead * moved[at - 1])) / eased;
    }
    let widest = 0;
    for (let at = layers - 1; at >= 0; at--) {
      moved[at] += at === layers - 1 ? 0 : ratio[at] * moved[at + 1];
      widest = Math.max(widest, Math.abs(moved[at]));
    }
    const eased = Math.min(1, FOLD_MOST / widest);
    let far = 0;
    for (let at = 0; at < layers; at++) {
      const next = Math.min(most, logs[at] + eased * moved[at]);
      far = Math.max(far, Math.abs(next - logs[at]));
      logs[at] = next;
    }
    if (far < SOLVE_CLOSE) {
      break;
    }
  }
  return {
    up: shell.wet ? 2 * lead * (melted - logs[0]) - dripping : below,
    rising:
      2 *
      lead *
      (logs[layers - 1] - (lit === null ? fixed : shoneAt(logs[layers - 1], fixed, 2 * lead))),
  };
}

function shoneAt(under: number, sky: number, lead: number): number {
  const lit = RADIATION * Real.exp(4 * sky);
  let top = Math.max(under, sky);
  for (let turn = 0; turn < SOLVE_TURNS; turn++) {
    const shone = RADIATION * Real.exp(4 * top);
    const moved = (shone - lit + lead * (top - under)) / (4 * shone + lead);
    top -= moved;
    if (Math.abs(moved) < SOLVE_CLOSE) {
      break;
    }
  }
  return top;
}

function settled(
  shell: Shell,
  roof: number,
  { below, within }: Heating,
  sources: ArrayLike<number>,
  rising: number,
  tick: number,
): void {
  const { heats, bench, column } = shell;
  let made = 0;
  for (let at = 0; at < SHELL_LAYERS; at++) {
    heats[at] = Real.exp(bench.logs[at]);
    made += within > 0 ? within * sources[at] : 0;
  }
  shell.roof = roof;
  shell.rising = rising;
  shell.foot = meltingUnder(column, roof);
  shell.put += (below + made) * tick;
  shell.lost += rising * tick;
}

function bared(shell: Shell, below: number, tick: number): void {
  const before = storedIn(shell);
  shell.roof = 0;
  shell.wet = true;
  shell.foot = THAW[0][1];
  shell.rising = below;
  shell.taken += storedIn(shell) - before;
  shell.put += below * tick;
  shell.lost += below * tick;
}

function restless({ roof, column }: Shell, why: string): Error {
  const { thick, pull } = column;
  return new Error(
    `Ice of ${thick} m under a pull of ${pull} m/s², ${roof} m of it over a sea, ${why}.`,
  );
}

export function walkedThrough(shell: Shell, span: number, stepped: (left: number) => number): void {
  let left = span;
  for (let ticks = 0; left > 0; ticks++) {
    if (ticks === TICKS_MOST) {
      throw restless(shell, `has ${left} of ${span} s left after ${TICKS_MOST} ticks`);
    }
    const tick = stepped(left);
    left = tick >= left ? 0 : left - tick;
  }
}

export function advanced(
  shell: Shell,
  heating: (tick: number) => Heating,
  sources: ArrayLike<number>,
  above: Above,
  left: number,
): number {
  const { column, bench } = shell;
  const { lid } = column;
  const { below: risen } = heating(left);
  const top = above.lit === null ? above.ground : warmedBy(above.lit, risen);
  if (top >= THAW[0][1]) {
    bared(shell, risen, left);
    return left;
  }
  const dried = (melts: boolean): boolean => {
    shell.wet = false;
    const given = heating(left);
    relaidOver(shell, lid, 0);
    const { rising } = led(shell, lid, given, sources, above, left);
    const foot = Real.exp(bench.logs[0] + (given.below * lid) / (2 * SHELL_LAYERS * ICE_CONDUCT));
    const most = meltingUnder(column, lid);
    if (melts && foot > most) {
      return false;
    }
    settled(shell, lid, given, sources, rising, left);
    shell.foot = Math.min(foot, most);
    return true;
  };
  const dry = !shell.wet;
  if (dry) {
    if (dried(true)) {
      return left;
    }
    shell.wet = true;
  }
  const { roof } = shell;
  const begun = icyIn(shell) + meltedOver(column, roof);
  const triedAt = (next: number, tick: number): Tried => {
    const given = heating(tick);
    const icy = relaidOver(shell, next, meltingUnder(column, next));
    const { up, rising } = led(shell, next, given, sources, above, tick);
    return {
      up,
      rising,
      spare: meltedOver(column, next) + icy - begun - (given.below - up) * tick,
    };
  };
  let tick = left;
  for (let halved = 0; ; halved++) {
    if (halved > HALVED_MOST) {
      throw restless(shell, `changes by over a quarter within ${tick} s`);
    }
    const { next, tried } = frontOf(shell, triedAt, heating(tick).below, top, tick);
    const lags = (ICE_CONDUCT * tick) / (ICE_DENSE * ICE_LATENT * next * next);
    if (Math.abs(next - roof) > MOVE_MOST * Math.max(roof, next) && lags < LAGS_LEAST && roof > 0) {
      tick /= 2;
      continue;
    }
    if (next < lid || tried.spare <= 0) {
      settled(shell, next, heating(tick), sources, tried.rising, tick);
      return tick;
    }
    if (dry) {
      dried(false);
      return left;
    }
    return closed(shell, triedAt, heating, sources, tick);
  }
}

function frontOf(
  { roof, column }: Shell,
  triedAt: (next: number, tick: number) => Tried,
  below: number,
  top: number,
  tick: number,
): { next: number; tried: Tried } {
  const { lid } = column;
  const latent = ICE_DENSE * ICE_LATENT;
  let low = 0;
  let high = lid;
  let near = roof;
  let nearSpare = Number.NaN;
  let passing = ICE_CONDUCT * Real.log(meltingUnder(column, roof) / top);
  if (roof > 0) {
    const tried = triedAt(roof, tick);
    if (tried.spare === 0) {
      return { next: roof, tried };
    }
    [low, high] = tried.spare > 0 ? [roof, high] : [low, roof];
    nearSpare = tried.spare;
    passing = Math.max(0, tried.up * roof);
    if (low === lid) {
      return { next: lid, tried };
    }
  }
  const lean = tick * below - latent * roof;
  const root = Math.sqrt(lean * lean + 4 * latent * tick * passing);
  let next = Math.min(
    lid,
    lean > 0 ? (2 * tick * passing) / (lean + root) : (root - lean) / (2 * latent),
  );
  next = next > low ? next : (low + high) / 2;
  for (let turn = 0; ; turn++) {
    const tried = triedAt(next, tick);
    [low, high] = tried.spare > 0 ? [next, high] : [low, next];
    if (turn === FRONT_TURNS || low === lid || high - low <= FRONT_CLOSE * high) {
      return { next, tried };
    }
    const leaning = (tried.spare - nearSpare) / (next - near);
    const guess = next - tried.spare / leaning;
    if (Math.abs(guess - next) <= FRONT_CLOSE * next) {
      return { next, tried };
    }
    [near, nearSpare] = [next, tried.spare];
    next =
      guess > low && guess < high ? guess : guess >= high && high === lid ? lid : (low + high) / 2;
  }
}

function closed(
  shell: Shell,
  triedAt: (next: number, tick: number) => Tried,
  heating: (tick: number) => Heating,
  sources: ArrayLike<number>,
  whole: number,
): number {
  const { column } = shell;
  const { lid } = column;
  let [short, long] = [0, whole];
  let tick = whole;
  let tried = triedAt(lid, tick);
  for (let turn = 0; turn < FRONT_TURNS; turn++) {
    const gap = heating(tick).below - tried.up;
    const guess = gap < 0 ? tick + tried.spare / gap : tick / 2;
    [short, long] = tried.spare > 0 ? [short, tick] : [tick, long];
    const next = guess > short && guess < long ? guess : (short + long) / 2;
    if (Math.abs(next - tick) <= FRONT_CLOSE * tick) {
      break;
    }
    tick = next;
    tried = triedAt(lid, tick);
  }
  settled(shell, lid, heating(tick), sources, tried.rising, tick);
  shell.wet = false;
  return tick;
}

export interface Yielding {
  losses: Float64Array;
  stiffs: Float64Array;
}

export function yieldingIn(
  { column, roof, wet, heats, foot }: Shell,
  turn: number,
  top: number,
): Yielding {
  const losses = new Float64Array(SHELL_LAYERS);
  const stiffs = new Float64Array(SHELL_LAYERS).fill(ICE_STIFF);
  const melting = meltingUnder(column, roof);
  const offset = Real.log((ICE_VISCOUS * turn) / ICE_STIFF);
  const lagAt = (heat: number) => offset + ICE_STEEP * (melting / heat - 1);
  let low = lagAt(wet ? melting : Math.min(foot, melting));
  for (let at = 0; at < SHELL_LAYERS && low < LAG_MOST; at++) {
    const next = at === SHELL_LAYERS - 1 ? top : (heats[at] + heats[at + 1]) / 2;
    const high = Math.max(low, lagAt(next));
    const steep = high - low;
    const middle = (low + high) / 2;
    losses[at] =
      steep < 1e-3
        ? ICE_STIFF / (2 * Real.cosh(middle))
        : (ICE_STIFF * (turnedAt(high) - turnedAt(low))) / steep;
    stiffs[at] =
      steep < 1e-3
        ? ICE_STIFF / (1 + Real.exp(-2 * middle))
        : (ICE_STIFF * (heldAt(high) - heldAt(low))) / steep;
    low = high;
  }
  return { losses, stiffs };
}

function turnedAt(lag: number): number {
  return Real.atan(Real.exp(Math.min(LAG_MOST, lag)));
}

function heldAt(lag: number): number {
  return lag + Real.log1p(Real.exp(-2 * Math.min(LAG_MOST, lag))) / 2;
}
