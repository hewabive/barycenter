import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { parentPort, workerData } from "node:worker_threads";
import { type Lens, type Read, readsOf } from "../census/settled.ts";
import type { LaidFrom, Plan, Sketch } from "../src/index.ts";
import { bounded } from "./watch.ts";

export interface Task {
  seed: number;
  layout: LaidFrom;
  details: number[];
}

export interface Done extends Task {
  reads: Read[][];
}

interface Nature extends Lens {
  sketchSystem: (world: number, plan: Plan) => Sketch;
}

const root = String(workerData);
const nature = (await import(
  pathToFileURL(join(root, "packages/nature/src/index.ts")).href
)) as Nature;

parentPort?.on("message", ({ seed, layout, details }: Task) => {
  const reads = details.map((detail) =>
    bounded(
      `sketchSystem(${seed}, { star: null, detail: ${detail}, layout: "${layout}" }) of ${root}, laid by pnpm compare`,
      () => readsOf(nature.sketchSystem(seed, { star: null, detail, layout }).bodies, seed, nature),
    ),
  );
  const done: Done = { seed, layout, details, reads };
  parentPort?.postMessage(done);
});
