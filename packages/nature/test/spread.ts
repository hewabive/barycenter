import { Worker } from "node:worker_threads";

const THREADS = Number(process.env.SPREAD_THREADS ?? Number.POSITIVE_INFINITY);

export function spread<T>(task: URL, name: string, seeds: number[], parts: number): Promise<T[]> {
  return apart(task, name, seeds, Math.max(1, Math.min(parts, THREADS)));
}

export async function apart<T>(
  task: URL,
  name: string,
  seeds: number[],
  parts: number,
): Promise<T[]> {
  const run = (await import(task.href))[name] as (seeds: number[]) => T;
  const shares = Array.from({ length: parts }, (_, part) =>
    seeds.filter((_, at) => at % parts === part),
  );
  const workers = shares.slice(1).map(
    (share) =>
      new Worker(new URL("./worker.ts", import.meta.url), {
        workerData: { task: task.href, name, seeds: share },
      }),
  );
  const together = Promise.all(
    workers.map(
      (worker) =>
        new Promise<T>((done, fail) => {
          worker.once("message", done);
          worker.once("error", fail);
        }),
    ),
  );
  together.catch(() => undefined);
  try {
    const here = run(shares[0]);
    return [here, ...(await together)];
  } catch (error) {
    await Promise.all(workers.map((worker) => worker.terminate()));
    throw error;
  }
}
