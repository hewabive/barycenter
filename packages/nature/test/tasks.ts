import { threadId } from "node:worker_threads";

export interface Tasked {
  seeds: number[];
  thread: number;
}

const DEAR = 400;

export const dearFirstOf = (seeds: number[]): Tasked => {
  if (seeds.includes(0)) {
    Atomics.wait(new Int32Array(new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT)), 0, 0, DEAR);
  }
  return { seeds, thread: threadId };
};

export const thrownAt = (seeds: number[]): Tasked => {
  if (seeds.includes(0)) {
    throw new RangeError("seed 0 is refused");
  }
  return dearFirstOf(seeds);
};
