import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { parentPort, workerData } from "node:worker_threads";
import { type Read, readsOf } from "../census/settled.ts";
import { type Found, turnedOf, type Watch } from "../census/turned.ts";
import type { LaidFrom, Physics, Plan, Sketch } from "../src/index.ts";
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

interface Airs {
  partialOf: (physics: Physics, index: number) => number;
}

const root = String(workerData);
const sourceOf = (name: string) =>
  import(pathToFileURL(join(root, `packages/nature/src/${name}.ts`)).href);
const nature = (await sourceOf("index")) as Nature;
const { partialOf } = (await sourceOf("physics")) as Airs;
const { GASES } = (await sourceOf("types")) as { GASES: readonly string[] };
const OXYGEN = GASES.indexOf("oxygen");

parentPort?.on("message", ({ seed, layout, details }: Task) => {
  const laid = details.map((detail) =>
    bounded(
      `sketchSystem(${seed}, { star: null, detail: ${detail}, layout: "${layout}" }) of ${root}, laid by pnpm compare`,
      () => {
        const { bodies } = nature.sketchSystem(seed, { star: null, detail, layout });
        const oxygen = new Map(
          bodies.map(({ name, physics }) => [name, partialOf(physics, OXYGEN)]),
        );
        return {
          reads: readsOf(bodies, seed, nature).map((read) => ({
            ...read,
            oxygen: oxygen.get(read.name) ?? read.oxygen,
          })),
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
