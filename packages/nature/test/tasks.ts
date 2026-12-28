import { getEnvironmentData, setEnvironmentData, threadId } from "node:worker_threads";

export interface Tasked {
  seeds: number[];
  thread: number;
}

const LEFT = "seeds left beside the dear one";
const HELD_MOST = 60_000;

export const holdDearFor = (others: number): void => {
  const left = new Int32Array(new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT));
  left[0] = others;
  setEnvironmentData(LEFT, left);
};

const heldTill = (left: Int32Array) => {
  for (let more = Atomics.load(left, 0); more > 0; more = Atomics.load(left, 0)) {
    if (Atomics.wait(left, 0, more, HELD_MOST) === "timed-out") {
      throw new Error(`${more} seeds were handed to no other thread in ${HELD_MOST / 1000} s`);
    }
  }
};

export const dearFirstOf = (seeds: number[]): Tasked => {
  const left = getEnvironmentData(LEFT);
  if (left instanceof Int32Array) {
    if (seeds.includes(0)) {
      heldTill(left);
    } else {
      Atomics.sub(left, 0, 1);
      Atomics.notify(left, 0);
    }
  }
  return { seeds, thread: threadId };
};

export const thrownAt = (seeds: number[]): Tasked => {
  if (seeds.includes(0)) {
    throw new RangeError("seed 0 is refused");
  }
  return dearFirstOf(seeds);
};
