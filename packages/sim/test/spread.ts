import { Worker } from "node:worker_threads";

export async function spread<T>(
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
