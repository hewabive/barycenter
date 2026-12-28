import { once } from "node:events";
import { writeSync } from "node:fs";
import { BroadcastChannel, isMainThread, threadId, Worker } from "node:worker_threads";
import { slowLine } from "./bounds.ts";

export type Watched = "system" | "file";

export interface Mark {
  key: string;
  what: Watched;
  label: string | null;
  since: number;
}

const WATCHED: Watched[] = ["system", "file"];
const CHANNEL = "watched";

const channel = new BroadcastChannel(CHANNEL);
channel.unref();

if (isMainThread) {
  const dog = new Worker(new URL("./watchdog.ts", import.meta.url), { workerData: CHANNEL });
  await once(dog, "message");
  dog.unref();
}

function post(thread: number, what: Watched, label: string | null, since: number): void {
  const mark: Mark = { key: `${thread} ${what}`, what, label, since };
  channel.postMessage(mark);
}

export function watch(what: Watched, label: string, since = Date.now()): void {
  post(threadId, what, label, since);
}

export function unwatch(what: Watched): void {
  post(threadId, what, null, Date.now());
}

export function watchedWorker(url: URL, workerData: unknown): Worker {
  const worker = new Worker(url, { workerData });
  const thread = worker.threadId;
  worker.once("exit", () => {
    for (const what of WATCHED) {
      post(thread, what, null, Date.now());
    }
  });
  return worker;
}

export function slowTold(label: string, seconds: number): void {
  const line = slowLine(label, seconds);
  if (line !== null) {
    writeSync(2, `\n${line}\n`);
  }
}

export function bounded<T>(label: string, run: () => T): T {
  const since = Date.now();
  watch("system", label, since);
  try {
    return run();
  } catch (error) {
    throw new Error(`${label}: ${error instanceof Error ? error.message : error}`, {
      cause: error,
    });
  } finally {
    unwatch("system");
    slowTold(label, (Date.now() - since) / 1000);
  }
}
