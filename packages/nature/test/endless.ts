import { type MessagePort, parentPort } from "node:worker_threads";
import { answering } from "../bin/laying.ts";

export const ENDLESS = "endless";

if (parentPort !== null) {
  answering(parentPort as MessagePort, (key, seed) => {
    for (let turns = 0; key === ENDLESS && seed === 2; turns += 1) {
      Math.sqrt(turns);
    }
    return `${key} ${seed}`;
  });
}
