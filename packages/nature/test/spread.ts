import { bounded, watchedWorker } from "../bin/watch.ts";

const THREADS = Number(process.env.SPREAD_THREADS ?? Number.POSITIVE_INFINITY);

export interface Share {
  task: string;
  name: string;
  seeds: number[];
  each: boolean;
}

export function ranOn<T>({ task, name, seeds, each }: Share, run: (seeds: number[]) => T): T[] {
  if (!each) {
    return [run(seeds)];
  }
  const file = task.split("/").at(-1);
  return seeds.map((seed) => bounded(`seed ${seed} of ${name} in test/${file}`, () => run([seed])));
}

export function spread<T>(task: URL, name: string, seeds: number[], parts: number): Promise<T[]> {
  return shared(task, name, seeds, Math.max(1, Math.min(parts, THREADS)), true);
}

export function apart<T>(task: URL, name: string, seeds: number[], parts: number): Promise<T[]> {
  return shared(task, name, seeds, parts, false);
}

async function shared<T>(
  task: URL,
  name: string,
  seeds: number[],
  parts: number,
  each: boolean,
): Promise<T[]> {
  const run = (await import(task.href))[name] as (seeds: number[]) => T;
  const shares: Share[] = Array.from({ length: parts }, (_, part) => ({
    task: task.href,
    name,
    seeds: seeds.filter((_, at) => at % parts === part),
    each,
  }));
  const workers = shares
    .slice(1)
    .map((share) => watchedWorker(new URL("./worker.ts", import.meta.url), share));
  const together = Promise.all(
    workers.map(
      (worker) =>
        new Promise<T[]>((done, fail) => {
          worker.once("message", done);
          worker.once("error", fail);
        }),
    ),
  );
  together.catch(() => undefined);
  try {
    const here = ranOn(shares[0], run);
    return [...here, ...(await together).flat()];
  } catch (error) {
    await Promise.all(workers.map((worker) => worker.terminate()));
    throw error;
  }
}
