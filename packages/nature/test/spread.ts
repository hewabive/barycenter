import { bounded, watchedWorker } from "../bin/watch.ts";

const THREADS = Number(process.env.SPREAD_THREADS ?? Number.POSITIVE_INFINITY);

export interface Share {
  task: string;
  name: string;
  seeds: number[];
  taken: Int32Array | null;
}

export interface Told<T> {
  at: number;
  what: T;
}

export function ranOn<T>(share: Share, run: (seeds: number[]) => T): Told<T>[] {
  const { task, name, seeds, taken } = share;
  if (taken === null) {
    return [{ at: 0, what: run(seeds) }];
  }
  const file = task.split("/").at(-1);
  const told: Told<T>[] = [];
  const next = () => Atomics.add(taken, 0, 1);
  try {
    for (let at = next(); at < seeds.length; at = next()) {
      const seed = seeds[at];
      const what = bounded(`seed ${seed} of ${name} in test/${file}`, () => run([seed]));
      told.push({ at, what });
    }
  } catch (error) {
    Atomics.store(taken, 0, seeds.length);
    throw error;
  }
  return told;
}

export function spread<T>(task: URL, name: string, seeds: number[], parts: number): Promise<T[]> {
  const threads = Math.max(1, Math.min(parts, THREADS, seeds.length));
  const taken = new Int32Array(new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT));
  const share = { task: task.href, name, seeds, taken };
  return shared(Array.from({ length: threads }, () => share));
}

export function apart<T>(task: URL, name: string, seeds: number[], parts: number): Promise<T[]> {
  return shared(
    Array.from({ length: parts }, (_, part) => ({
      task: task.href,
      name,
      seeds: seeds.filter((_, at) => at % parts === part),
      taken: null,
    })),
  );
}

async function shared<T>(shares: Share[]): Promise<T[]> {
  const [own, ...others] = shares;
  const run = (await import(own.task))[own.name] as (seeds: number[]) => T;
  const workers = others.map((share) =>
    watchedWorker(new URL("./worker.ts", import.meta.url), share),
  );
  const together = Promise.all(
    workers.map(
      (worker) =>
        new Promise<Told<T>[]>((done, fail) => {
          worker.once("message", done);
          worker.once("error", fail);
        }),
    ),
  );
  together.catch(() => undefined);
  try {
    const here = ranOn(own, run);
    return [here, ...(await together)]
      .flat()
      .sort((one, other) => one.at - other.at)
      .map(({ what }) => what);
  } catch (error) {
    await Promise.all(workers.map((worker) => worker.terminate()));
    throw error;
  }
}
