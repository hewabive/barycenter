import { parentPort, workerData } from "node:worker_threads";

const { task, name, seeds } = workerData as { task: string; name: string; seeds: number[] };
const run = (await import(task))[name] as (seeds: number[]) => unknown;
parentPort?.postMessage(run(seeds));
