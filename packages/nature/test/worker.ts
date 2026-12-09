import { parentPort, workerData } from "node:worker_threads";
import { ranOn, type Share } from "./spread.ts";

const share = workerData as Share;
const run = (await import(share.task))[share.name] as (seeds: number[]) => unknown;
parentPort?.postMessage(ranOn(share, run));
