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

export const LANES: Group[] = [
  { threads: 4, kept: 20, files: ["lasting"] },
  { threads: 4, kept: 20, files: ["lasting-2"] },
  { threads: 4, kept: 20, files: ["lasting-3"] },
  { threads: 4, kept: 20, files: ["lasting-4"] },
  { threads: 4, kept: 20, files: ["lasting-5"] },
  { threads: 4, kept: 20, files: ["lasting-6"] },
  { threads: 4, kept: 20, files: ["lasting-7"] },
  { threads: 4, kept: 20, files: ["lasting-8"] },
  { threads: 4, kept: 20, files: ["lasting-9"] },
  { threads: 4, kept: 20, files: ["lasting-10"] },
  { threads: 4, kept: 20, files: ["lasting-11"] },
  { threads: 3, kept: 20, files: ["rings"] },
  { threads: 3, kept: 20, files: ["disks"] },
  { threads: 4, kept: 20, files: ["lasting-12"] },
  { threads: 1, kept: 20, files: ["centres"] },
  { threads: 3, kept: 20, files: ["rings-rest"] },
];
const ENDING = ".sweep.ts";

export function lanesFound(): Group[] {
  return groupsNamed(LANES, ENDING);
}

export function laneRan(lane: Group): Promise<Ran> {
  const keyed = { name: lane.files.join(" "), files: sweepsFilesNow() };
  return guarded(keyed, (guard) => groupRan(lane, ENDING, [], guard));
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
