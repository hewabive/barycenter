import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { parentPort, workerData } from "node:worker_threads";
import { type Read, readsOf } from "../census/settled.ts";
import { type Found, turnedOf, type Watch } from "../census/turned.ts";
import type { LaidFrom, Plan, Sketch } from "../src/index.ts";
import { bounded } from "./watch.ts";

export interface Task {
  seed: number;
  layout: LaidFrom;
  details: number[];
}

export interface Done extends Task {
  reads: Read[][];
  found: Found[][];
}

interface Nature extends Watch {
  sketchSystem: (world: number, plan: Plan) => Sketch;
}

const root = String(workerData);
const nature = (await import(
  pathToFileURL(join(root, "packages/nature/src/index.ts")).href
)) as Nature;

parentPort?.on("message", ({ seed, layout, details }: Task) => {
  const laid = details.map((detail) =>
    bounded(
      `sketchSystem(${seed}, { star: null, detail: ${detail}, layout: "${layout}" }) of ${root}, laid by pnpm compare`,
      () => {
        const { bodies } = nature.sketchSystem(seed, { star: null, detail, layout });
        return {
          reads: readsOf(bodies, seed, nature),
          found: turnedOf(bodies, seed, detail, nature),
        };
      },
    ),
  );
  const done: Done = {
    seed,
    layout,
    details,
    reads: laid.map(({ reads }) => reads),
    found: laid.map(({ found }) => found),
  };
  parentPort?.postMessage(done);
});
