import { readFileSync } from "node:fs";

export interface Moment {
  jiffies: number[];
  processors: number;
  load: number;
}

export interface Share {
  steal: number;
  busy: number;
  processors: number;
  loads: [number, number];
  threads: number;
}

export interface Measured<T> {
  value: T;
  seconds: number;
  share: Share | null;
}

export const STEAL_VOID = 0.02;
export const GROWN = 0.05;
export const GROWN_SECONDS = 2;
const COUNTED = 8;
const IDLE = 3;
const IOWAIT = 4;
const STEAL = 7;
const PROCESSOR = /^cpu\d+ /gm;

function readOr(path: string): string {
  try {
    return readFileSync(path, "utf8");
  } catch {
    return "";
  }
}

export function momentNow(): Moment {
  const stat = readOr("/proc/stat");
  const jiffies = (stat.split("\n")[0] ?? "")
    .trim()
    .split(/\s+/)
    .slice(1, 1 + COUNTED)
    .map(Number);
  const load = Number(readOr("/proc/loadavg").split(" ")[0]);
  return { jiffies, processors: stat.match(PROCESSOR)?.length ?? 0, load };
}

export function shareOf(start: Moment, end: Moment, threads: number): Share | null {
  const spent = end.jiffies.map((value, at) => value - (start.jiffies[at] ?? Number.NaN));
  const all = spent.reduce((sum, one) => sum + one, 0);
  if (spent.length < COUNTED || !(all > 0) || !Number.isFinite(start.load + end.load)) {
    return null;
  }
  const working = all - spent[IDLE] - spent[IOWAIT] - spent[STEAL];
  return {
    steal: spent[STEAL] / all,
    busy: (end.processors * working) / all,
    processors: end.processors,
    loads: [start.load, end.load],
    threads,
  };
}

export async function measured<T>(threads: number, run: () => Promise<T>): Promise<Measured<T>> {
  const start = momentNow();
  const began = performance.now();
  const value = await run();
  const seconds = (performance.now() - began) / 1000;
  return { value, seconds, share: shareOf(start, momentNow(), threads) };
}

export function voided(share: Share | null): boolean {
  return share !== null && share.steal > STEAL_VOID;
}

export function percentOf(share: number): string {
  return `${(100 * share).toFixed(1)} %`;
}

export function shareLine(share: Share | null): string {
  if (share === null) {
    return "share of the machine unknown";
  }
  const { steal, busy, processors, loads, threads } = share;
  return (
    `steal ${percentOf(steal)}, ${busy.toFixed(1)} of ${processors} processors busy, ` +
    `load ${loads[0].toFixed(1)} to ${loads[1].toFixed(1)} on ${threads} ` +
    `${threads === 1 ? "thread" : "threads"}${voided(share) ? `, void: steal over ${percentOf(STEAL_VOID)}` : ""}`
  );
}
