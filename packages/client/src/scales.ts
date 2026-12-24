import type { Drawn } from "./records.ts";

export interface Scale {
  low: number;
  high: number;
  at(value: number): number;
  ticks: number[];
}

const ROOM = 0.06;
const WIDE = 1.5;
const TICKS_MOST = 5;

export function stepsOf(low: number, high: number, most = TICKS_MOST): number[] {
  const rough = (high - low) / most;
  const ten = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 5, 10].map((part) => part * ten).find((size) => size >= rough) ?? rough;
  const steps: number[] = [];
  for (let at = Math.ceil(low / step - 1e-9); at * step <= high * (1 + 1e-9); at++) {
    steps.push(at * step + 0);
  }
  return steps;
}

function tenfoldOf(least: number, most: number): Scale {
  const rungs: number[] = [];
  for (let power = Math.floor(Math.log10(least)); 10 ** power <= 10 * most; power++) {
    rungs.push(...[1, 2, 5].map((part) => Number((part * 10 ** power).toPrecision(1))));
  }
  const under = rungs.filter((rung) => rung <= least);
  const low = under[under.length - 1] ?? least;
  const high = rungs.find((rung) => rung >= most && rung > low) ?? most;
  const span = Math.log10(high / low);
  const inside = rungs.filter((rung) => rung >= low && rung <= high);
  const tens = inside.filter((rung) => Number.isInteger(Math.round(Math.log10(rung) * 1e6) / 1e6));
  const every = Math.ceil(tens.length / (TICKS_MOST + 1));
  return {
    low,
    high,
    at: (value) => Math.log10(value / low) / span,
    ticks: span > WIDE ? tens.filter((_, at) => at % every === 0) : inside,
  };
}

export function scaleOf(drawn: Extract<Drawn, { kind: "line" }>): Scale {
  const values = [...drawn.runs.map((run) => run.values), drawn.low ?? [], drawn.high ?? []]
    .flat()
    .filter((value) => Number.isFinite(value) && (drawn.scale === "even" || value > 0));
  const [least, most] = [Math.min(...values), Math.max(...values)];
  if (drawn.scale === "tenfold") {
    return tenfoldOf(least, most);
  }
  const room = ROOM * (most - least || Math.abs(most) || 1);
  const low = least >= 0 && least < 0.4 * most ? 0 : least - room;
  const high = most + room;
  return { low, high, at: (value) => (value - low) / (high - low), ticks: stepsOf(low, high) };
}
