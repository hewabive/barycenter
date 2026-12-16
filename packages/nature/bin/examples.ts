import { existsSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { parseArgs } from "node:util";
import { isMainThread, parentPort, type Worker } from "node:worker_threads";
import {
  EXAMPLES,
  type Found,
  foundIn,
  type Kept,
  keptNow,
  keyOf,
  type Listed,
  PICKED,
  type Taker,
  takerOf,
} from "../test/examples.ts";
import { PICKS, type Picked } from "../test/picks.ts";
import { reachOf } from "./reach.ts";
import { bounded, watchedWorker } from "./watch.ts";

interface Task {
  key: string;
  seed: number;
}

interface Told extends Task {
  found: Found;
}

interface Lane {
  key: string;
  picks: Picked[];
  most: number;
  next: number;
  merged: number;
  waiting: Map<number, Found>;
  over: boolean;
}

const LINE = 100;

export function headNow(): string {
  return reachOf([new URL("../test/examples.ts", import.meta.url)]).head;
}

export function staleOf(kept: Kept, head = headNow()): string[] {
  const told: string[] = [];
  if (kept.head !== head) {
    told.push(`the examples were found by the code of head ${kept.head}, and the head is ${head}`);
  }
  for (const picked of PICKED) {
    if (kept.picks[picked] === undefined) {
      told.push(`${picked} has no examples in the file`);
    }
  }
  for (const listed of Object.keys(kept.picks)) {
    if (!(PICKED as string[]).includes(listed)) {
      told.push(`${listed} is in the file and is no pick`);
    }
  }
  return told;
}

function lanesOf(): Lane[] {
  const lanes = new Map<string, Lane>();
  for (const picked of PICKED) {
    const { plan, most } = PICKS[picked];
    const key = keyOf(plan);
    const lane: Lane = lanes.get(key) ?? {
      key,
      picks: [],
      most: 0,
      next: 1,
      merged: 1,
      waiting: new Map(),
      over: false,
    };
    lane.picks.push(picked);
    lane.most = Math.max(lane.most, most);
    lanes.set(key, lane);
  }
  return [...lanes.values()];
}

async function scanned(threads: number): Promise<Record<Picked, Taker>> {
  const takers = Object.fromEntries(
    PICKED.map((picked) => [picked, takerOf(PICKS[picked])]),
  ) as Record<Picked, Taker>;
  const lanes = lanesOf();
  const taskOf = (): Task | null => {
    const lane = lanes.find((one) => !one.over && one.next <= one.most);
    if (lane === undefined) {
      return null;
    }
    lane.next += 1;
    return { key: lane.key, seed: lane.next - 1 };
  };
  const merge = ({ key, seed, found }: Told) => {
    const lane = lanes.find((one) => one.key === key) as Lane;
    lane.waiting.set(seed, found);
    for (let ready = lane.waiting.get(lane.merged); ready; ready = lane.waiting.get(lane.merged)) {
      lane.waiting.delete(lane.merged);
      for (const picked of lane.picks) {
        takers[picked].offer(lane.merged, ready[picked] ?? []);
      }
      lane.merged += 1;
    }
    lane.over ||= lane.merged > lane.most || lane.picks.every((picked) => takers[picked].full());
  };
  const workers: Worker[] = Array.from({ length: threads }, () =>
    watchedWorker(new URL(import.meta.url), null),
  );
  try {
    await new Promise<void>((done, fail) => {
      let busy = 0;
      const feed = (worker: Worker) => {
        const task = taskOf();
        if (task !== null) {
          busy += 1;
          worker.postMessage(task);
        } else if (busy === 0) {
          done();
        }
      };
      for (const worker of workers) {
        worker.on("message", (told: Told) => {
          busy -= 1;
          merge(told);
          feed(worker);
        });
        worker.once("error", fail);
        feed(worker);
      }
    });
  } finally {
    await Promise.all(workers.map((worker) => worker.terminate()));
  }
  return takers;
}

function written(head: string, picks: Record<string, Listed>): string {
  const lines = Object.entries(picks).map(([picked, listed], at, all) => {
    const end = at === all.length - 1 ? "" : ",";
    const each = listed.map(([seed, name]) => `[${seed}, ${JSON.stringify(name)}]`);
    const one = `    ${JSON.stringify(picked)}: [${each.join(", ")}]${end}`;
    if (one.length <= LINE) {
      return one;
    }
    return [
      `    ${JSON.stringify(picked)}: [`,
      each.map((item, place) => `      ${item}${place === each.length - 1 ? "" : ","}`).join("\n"),
      `    ]${end}`,
    ].join("\n");
  });
  return `{\n  "head": ${JSON.stringify(head)},\n  "picks": {\n${lines.join("\n")}\n  }\n}\n`;
}

async function main(): Promise<void> {
  const { values } = parseArgs({
    options: {
      write: { type: "boolean", default: false },
      check: { type: "boolean", default: false },
      threads: { type: "string", default: String(availableParallelism()) },
    },
  });
  const head = headNow();
  const before = existsSync(EXAMPLES) ? keptNow() : { head: "", picks: {} };
  if (values.check) {
    const stale = staleOf(before, head);
    for (const line of stale) {
      process.stdout.write(`${line}\n`);
    }
    process.stdout.write(
      stale.length === 0
        ? `examples current: ${PICKED.length} picks, head ${head}\n`
        : "examples stale: run pnpm examples --write\n",
    );
    process.exitCode = stale.length === 0 ? 0 : 1;
    return;
  }
  const start = performance.now();
  const takers = await scanned(Math.max(1, Number(values.threads)));
  const seconds = (performance.now() - start) / 1000;
  let lacking = 0;
  for (const picked of PICKED) {
    const { listed } = takers[picked];
    const then = JSON.stringify(before.picks[picked] ?? null);
    const moved = then === JSON.stringify(listed) ? "same" : "moved";
    const short = takers[picked].lacking().filter((count) => count > 0).length;
    lacking += short;
    const shown = listed.map(([seed, name]) => `${name} ${seed}`).join(", ");
    const lacked = short > 0 ? `, lacks ${takers[picked].lacking().join(" ")}` : "";
    process.stdout.write(`${picked} (${moved}${lacked}): ${shown}\n`);
  }
  process.stdout.write(`found in ${seconds.toFixed(0)} s on ${values.threads} threads\n`);
  if (lacking > 0) {
    process.stdout.write("a pick lacks examples within its seeds: no file written\n");
    process.exitCode = 1;
    return;
  }
  if (values.write) {
    const picks = Object.fromEntries(PICKED.map((picked) => [picked, takers[picked].listed]));
    writeFileSync(EXAMPLES, written(head, picks));
    process.stdout.write(`wrote ${EXAMPLES.pathname}\n`);
  }
}

if (!isMainThread) {
  parentPort?.on("message", ({ key, seed }: Task) => {
    const found = bounded(`seed ${seed} of the examples laid as ${key}`, () => foundIn(key, seed));
    parentPort?.postMessage({ key, seed, found } satisfies Told);
  });
} else if (import.meta.main) {
  await main();
}
