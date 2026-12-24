import { writeSync } from "node:fs";
import { BroadcastChannel, parentPort, workerData } from "node:worker_threads";
import { SYSTEM_SECONDS } from "./bounds.ts";
import type { Mark, Watched } from "./watch.ts";

const FILE_SECONDS = 1800;
const SECONDS: Record<Watched, number> = { system: SYSTEM_SECONDS, file: FILE_SECONDS };
const TICK = 1000;
const marks = new Map<string, Mark>();
const channel = new BroadcastChannel(String(workerData));

channel.onmessage = ({ data }) => {
  const mark = data as Mark;
  if (mark.label === null) {
    marks.delete(mark.key);
  } else {
    marks.set(mark.key, mark);
  }
};

setInterval(() => {
  const now = Date.now();
  for (const { what, label, since } of marks.values()) {
    if (now - since > SECONDS[what] * 1000) {
      const said = `${label}: not done within ${SECONDS[what]} s, so its process is stopped`;
      writeSync(2, `\n${said}\n`);
      process.kill(process.pid, "SIGKILL");
    }
  }
}, TICK);

parentPort?.postMessage("listening");
