import { GATE } from "./keys.ts";
import { checkStanding, gateStanding, type Kept, keptOf } from "./records.ts";
import type { Group } from "./spawned.ts";
import { spentIn } from "./spent.ts";
import type { CheckUnit } from "./units.ts";

export interface Times {
  measured: Map<string, number>;
  spent: Map<string, number>;
}

interface Asked {
  left: ReadonlySet<string>;
  keys: ReadonlyMap<string, string>;
  units: CheckUnit[];
  lanes: Group[];
  counted: number[];
}

const RUN = /, run (\d+) of GitHub Actions$/;
const LANE_PASSED = /^passed in (\d+) s: ([\w -]+)$/gm;

export function timesReused({ left, keys, units, lanes, counted }: Asked, folder?: string): Times {
  const last = Math.max(0, ...counted);
  const uncounted = (kept: Kept | null): Kept[] =>
    kept !== null && Number(RUN.exec(kept.passed.command)?.[1] ?? 0) > last ? [kept] : [];
  const keyOf = (name: string) => keys.get(name) ?? "";
  const measured = new Map<string, number>();
  const spent = new Map<string, number>();
  for (const { name, passes, parts = [] } of units.filter((unit) => left.has(unit.name))) {
    const whole = checkStanding(name, keyOf(name), passes, folder);
    for (const { passed, log } of uncounted(whole.kept)) {
      measured.set(name, passed.seconds);
      for (const [file, seconds] of spentIn(log)) {
        spent.set(file, seconds);
      }
    }
    for (const part of whole.kept === null ? parts : []) {
      const own = checkStanding(part.name, keyOf(part.name), [part.file], folder);
      for (const { passed } of uncounted(own.kept)) {
        spent.set(part.file, passed.seconds);
      }
    }
  }
  if (left.has(GATE.name)) {
    for (const { passed } of uncounted(gateStanding(keyOf(GATE.name), folder).kept)) {
      measured.set(GATE.name, passed.seconds);
    }
  }
  if (left.has("sweeps")) {
    for (const { log } of uncounted(keptOf("sweeps", keyOf("sweeps"), folder))) {
      const took = new Map([...log.matchAll(LANE_PASSED)].map(([, time, files]) => [files, time]));
      for (const [at, { files }] of lanes.entries()) {
        const seconds = took.get(files.join(" "));
        if (seconds !== undefined) {
          measured.set(`sweeps-${at + 1}`, Number(seconds));
        }
      }
    }
  }
  return { measured, spent };
}
