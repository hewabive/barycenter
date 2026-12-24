import { type MessagePort, Worker } from "node:worker_threads";

export interface Task {
  seed: number;
  keys: string[];
}

export interface Part<Found> {
  key: string;
  found: Found;
  seconds: number;
}

export interface Told<Found> {
  seed: number;
  parts: Part<Found>[];
  lost: string | null;
}

type Said<Found> = { begun: string } | { part: Part<Found> };

export function answering<Found>(
  port: MessagePort,
  foundOf: (key: string, seed: number) => Found,
): void {
  const say = (said: Said<Found>) => port.postMessage(said);
  port.on("message", ({ seed, keys }: Task) => {
    for (const key of keys) {
      say({ begun: key });
      const start = performance.now();
      const found = foundOf(key, seed);
      say({ part: { key, found, seconds: (performance.now() - start) / 1000 } });
    }
  });
}

function answered<Found>(worker: Worker, task: Task, most: number): Promise<Told<Found>> {
  return new Promise((done, fail) => {
    const parts: Part<Found>[] = [];
    let clock: NodeJS.Timeout | undefined;
    const ended = () => {
      clearTimeout(clock);
      worker.off("message", heard).off("error", failed).off("exit", gone);
    };
    const told = (lost: string | null) => {
      ended();
      done({ seed: task.seed, parts, lost });
    };
    const failed = (error: unknown) => {
      ended();
      fail(error);
    };
    const gone = () => failed(new Error(`A thread ended while it laid seed ${task.seed}.`));
    const heard = (said: Said<Found>) => {
      clearTimeout(clock);
      if ("begun" in said) {
        clock = setTimeout(() => told(said.begun), most * 1000);
        return;
      }
      parts.push(said.part);
      if (parts.length === task.keys.length) {
        told(null);
      }
    };
    worker.on("message", heard).on("error", failed).on("exit", gone);
    worker.postMessage(task);
  });
}

export async function laidWithin<Found>(
  most: number,
  file: URL,
  threads: number,
  next: () => Task | null,
  heard: (told: Told<Found>) => void,
): Promise<void> {
  const workers = Array.from({ length: threads }, () => new Worker(file));
  const worked = async (at: number) => {
    for (let task = next(); task !== null; task = next()) {
      const { seed } = task;
      for (let { keys } = task; keys.length > 0; ) {
        const told: Told<Found> = await answered(workers[at], { seed, keys }, most);
        if (told.lost !== null) {
          await workers[at].terminate();
          workers[at] = new Worker(file);
        }
        keys = told.lost === null ? [] : keys.slice(told.parts.length + 1);
        heard(told);
      }
    }
  };
  try {
    await Promise.all(workers.map((_, at) => worked(at)));
  } finally {
    await Promise.all(workers.map((worker) => worker.terminate()));
  }
}
