import { guarded } from "./outside.ts";
import { sweepsFilesNow, sweepsKeyNow } from "./reach.ts";
import { recorded, recordLine } from "./records.ts";
import {
  type Group,
  groupRan,
  groupsNamed,
  type Ran,
  ranLine,
  stopGroups,
  stopOnSignals,
} from "./spawned.ts";
import { composedEnv, sharedEnv } from "./swept.ts";

export interface Lane extends Group {
  cut?: boolean;
}

export const LANES: Lane[] = [
  { threads: 1, kept: 400, files: ["centres", "heat", "spin", "stability"] },
  { threads: 3, kept: 20, files: ["census"], cut: true },
  { threads: 2, kept: 20, files: ["lasting"] },
  { threads: 2, kept: 20, files: ["sharing"], cut: true },
  { threads: 2, kept: 20, files: ["empirical"] },
  { threads: 1, kept: 20, files: ["disks"] },
  { threads: 3, kept: 20, files: ["rings"] },
];
const ENDING = ".sweep.ts";

export function lanesFound(): Lane[] {
  return groupsNamed(LANES, ENDING).map(({ files }, at) => ({ ...LANES[at], files }));
}

export function laneRan(lane: Lane, env: NodeJS.ProcessEnv = {}): Promise<Ran> {
  const keyed = { name: lane.files.join(" "), files: sweepsFilesNow() };
  return guarded(keyed, (guard) => groupRan(lane, ENDING, [], { ...env, ...guard }));
}

function named(ended: Ran, said: string): Ran {
  return { ...ended, files: [...ended.files, said] };
}

export async function laneShareRan(lane: Lane, at: number, of: number, into: string): Promise<Ran> {
  return named(await laneRan(lane, sharedEnv(at, of, into)), `share ${at} of ${of}`);
}

export async function laneComposedRan(lane: Lane, from: string): Promise<Ran> {
  return named(await laneRan(lane, composedEnv(from)), "composed");
}

if (import.meta.main) {
  stopOnSignals("sweeps stopped", stopGroups);
  const start = performance.now();
  const key = sweepsKeyNow();
  const ended = await Promise.all(lanesFound().map((lane) => laneRan(lane)));
  const lines = ended.map(ranLine);
  process.stdout.write(`${lines.join("\n")}\n`);
  const code = ended.every((one) => one.code === 0) ? 0 : 1;
  const seconds = (performance.now() - start) / 1000;
  process.stdout.write(`\nsweeps ${code === 0 ? "passed" : "failed"} in ${seconds.toFixed(0)} s\n`);
  if (code === 0) {
    const unchanged = sweepsKeyNow() === key;
    if (unchanged) {
      const told = [...ended.map((one) => one.told.toString()), ...lines].join("\n");
      recorded("sweeps", key, "pnpm sweeps", seconds, told);
    }
    process.stdout.write(`${recordLine("sweeps", key, unchanged)}\n`);
  }
  process.exitCode = code;
}
