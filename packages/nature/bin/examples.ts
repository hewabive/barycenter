import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { isMainThread, parentPort, type Worker } from "node:worker_threads";
import type { Plan } from "../src/index.ts";
import { GIGAYEAR, SUN_MASS } from "../src/physics.ts";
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
import { PICKS, type Pick, type Picked } from "../test/picks.ts";
import { type LaneSeen, weighedOf, weighingLines } from "./picked.ts";
import { reachOf } from "./reach.ts";
import { bounded, watchedWorker } from "./watch.ts";

interface Task {
  key: string;
  seed: number;
}

interface Told extends Task {
  found: Found;
  seconds: number;
}

interface Tally {
  read: number;
  bodies: number;
}

interface Lane {
  key: string;
  picks: Picked[];
  most: number;
  next: number;
  merged: number;
  waiting: Map<number, Found>;
  over: boolean;
  laid: number;
  seconds: number;
  tallies: Map<Picked, Tally>;
}

interface Laid {
  key: string;
  extent: number;
  seconds: number;
  found: [seed: number, found: Found][];
}

interface Scanned {
  lanes: Lane[];
  takers: Takers;
}

interface Share {
  head: string;
  share: number;
  shares: number;
  lanes: Laid[];
}

type Takers = Record<Picked, Taker>;

const LINE = 100;
const BEYOND = 1.1;
const SHARED = /^(\d+)\/(\d+)$/;
const ENDING = ".share";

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
      laid: 0,
      seconds: 0,
      tallies: new Map(),
    };
    lane.picks.push(picked);
    lane.tallies.set(picked, { read: 0, bodies: 0 });
    lane.most = Math.max(lane.most, most);
    lanes.set(key, lane);
  }
  return [...lanes.values()];
}

function takersOf(): Takers {
  return Object.fromEntries(PICKED.map((picked) => [picked, takerOf(PICKS[picked])])) as Takers;
}

function extentOf(lane: Lane, kept: Kept): number {
  const lists = lane.picks.map((picked) => {
    const { count, rungs = 1 }: Pick = PICKS[picked];
    const listed = kept.picks[picked];
    return listed !== undefined && listed.length === count * rungs ? listed : null;
  });
  if (lists.some((listed) => listed === null)) {
    return lane.most;
  }
  const last = Math.max(...lists.flatMap((listed) => (listed ?? []).map(([seed]) => seed)));
  return Math.min(lane.most, Math.ceil(BEYOND * last));
}

function offered(lane: Lane, takers: Takers, seed: number, found: Found): void {
  lane.waiting.set(seed, found);
  for (let ready = lane.waiting.get(lane.merged); ready; ready = lane.waiting.get(lane.merged)) {
    lane.waiting.delete(lane.merged);
    for (const picked of lane.picks) {
      const told = ready[picked];
      const tally = lane.tallies.get(picked) as Tally;
      tally.read += told === undefined ? 0 : 1;
      tally.bodies += told?.length ?? 0;
      takers[picked].offer(lane.merged, told ?? []);
    }
    lane.merged += 1;
  }
  lane.over ||= lane.merged > lane.most || lane.picks.every((picked) => takers[picked].full());
}

async function laid(
  threads: number,
  next: () => Task | null,
  heard: (told: Told) => void,
): Promise<void> {
  const workers: Worker[] = Array.from({ length: threads }, () =>
    watchedWorker(new URL(import.meta.url), null),
  );
  try {
    await new Promise<void>((done, fail) => {
      let busy = 0;
      const feed = (worker: Worker) => {
        const task = next();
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
          heard(told);
          feed(worker);
        });
        worker.once("error", fail);
        feed(worker);
      }
    });
  } finally {
    await Promise.all(workers.map((worker) => worker.terminate()));
  }
}

async function scanned(threads: number, lanes: Lane[], takers: Takers): Promise<void> {
  const next = (): Task | null => {
    const lane = lanes.find((one) => !one.over && one.next <= one.most);
    if (lane === undefined) {
      return null;
    }
    lane.next += 1;
    return { key: lane.key, seed: lane.next - 1 };
  };
  await laid(threads, next, ({ key, seed, found, seconds }) => {
    const lane = lanes.find((one) => one.key === key) as Lane;
    lane.laid += 1;
    lane.seconds += seconds;
    offered(lane, takers, seed, found);
  });
}

function sharedOf(said: string): [at: number, shares: number] {
  const [, at, shares] = (SHARED.exec(said) ?? ["", "-1", "0"]).map(Number);
  if (!(Number.isInteger(at) && at >= 0 && at < shares)) {
    throw new Error(`Use --share k/n with 0 <= k < n: ${said}`);
  }
  return [at, shares];
}

async function shareLaid(said: string, into: string, threads: number, kept: Kept): Promise<void> {
  const [at, shares] = sharedOf(said);
  const start = performance.now();
  const lanes = lanesOf().map((lane) => ({ lane, extent: extentOf(lane, kept) }));
  const tasks = lanes.flatMap(({ lane, extent }) =>
    Array.from({ length: extent }, (_, place) => place + 1)
      .filter((seed) => (seed - 1) % shares === at)
      .map((seed): Task => ({ key: lane.key, seed })),
  );
  const heard: Told[] = [];
  await laid(
    threads,
    () => tasks.shift() ?? null,
    (told) => heard.push(told),
  );
  const share: Share = {
    head: headNow(),
    share: at,
    shares,
    lanes: lanes.map(({ lane, extent }) => {
      const own = heard.filter(({ key }) => key === lane.key);
      return {
        key: lane.key,
        extent,
        seconds: own.reduce((sum, { seconds }) => sum + seconds, 0),
        found: own.sort((one, two) => one.seed - two.seed).map(({ seed, found }) => [seed, found]),
      };
    }),
  };
  writeFileSync(into, `${JSON.stringify(share)}\n`);
  for (const { lane, extent } of lanes) {
    const own = heard.filter(({ key }) => key === lane.key).map(({ seconds }) => seconds);
    const spent = own.reduce((sum, seconds) => sum + seconds, 0);
    process.stdout.write(
      `${lane.key}: ${own.length} seeds of 1 to ${extent} in ${spent.toFixed(0)} s of threads, ` +
        `the slowest ${Math.max(0, ...own).toFixed(1)} s\n`,
    );
  }
  const seconds = (performance.now() - start) / 1000;
  process.stdout.write(
    `share ${at}/${shares} laid in ${seconds.toFixed(0)} s on ${threads} threads into ${into}\n`,
  );
}

function sharesIn(folder: string, head: string): Share[] {
  const read = readdirSync(folder)
    .filter((name) => name.endsWith(ENDING))
    .map((name) => JSON.parse(readFileSync(join(folder, name), "utf8")) as Share)
    .sort((one, two) => one.share - two.share);
  const shares = read[0]?.shares ?? 0;
  const ats = read.map(({ share }) => share);
  if (read.length === 0 || read.some((one) => one.shares !== shares)) {
    throw new Error(`${folder} holds no shares of one n.`);
  }
  if (ats.length !== shares || ats.some((share, place) => share !== place)) {
    throw new Error(`${folder} holds shares ${ats.join(", ")} of ${shares}.`);
  }
  const other = read.find((one) => one.head !== head);
  if (other !== undefined) {
    throw new Error(`Share ${other.share}/${shares} was found by head ${other.head}, not ${head}.`);
  }
  return read;
}

async function composed(folder: string, threads: number, kept: Kept): Promise<Scanned> {
  const read = sharesIn(folder, headNow());
  const lanes = lanesOf();
  const takers = takersOf();
  for (const lane of lanes) {
    const extent = extentOf(lane, kept);
    const bySeed = new Map<number, Found>();
    for (const { share, shares, lanes: parts } of read) {
      const part = parts.find(({ key }) => key === lane.key);
      if (part === undefined || part.extent !== extent) {
        throw new Error(`Share ${share}/${shares} did not lay ${lane.key} to seed ${extent}.`);
      }
      lane.laid += part.found.length;
      lane.seconds += part.seconds;
      for (const [seed, found] of part.found) {
        bySeed.set(seed, found);
      }
    }
    for (let seed = 1; seed <= extent && !lane.over; seed += 1) {
      const found = bySeed.get(seed);
      if (found === undefined) {
        throw new Error(`No share laid seed ${seed} of ${lane.key}.`);
      }
      offered(lane, takers, seed, found);
    }
    lane.next = lane.merged;
  }
  const beyond = lanes
    .filter(({ over }) => !over)
    .map(({ key, merged }) => ({ key, from: merged }));
  await scanned(threads, lanes, takers);
  for (const { key, from } of beyond) {
    const to = (lanes.find((lane) => lane.key === key) as Lane).merged - 1;
    process.stdout.write(`${key}: the shares end at seed ${from - 1}, laid on here to ${to}\n`);
  }
  process.stdout.write(`composed from ${read.length} shares in ${folder}\n`);
  return { lanes, takers };
}

function written(head: string, picks: Record<string, Listed>): string {
  const lines = Object.entries(picks).map(([picked, listed], at, all) => {
    const end = at === all.length - 1 ? "" : ",";
    const each = listed.map(([seed, name, moments]) =>
      moments === undefined
        ? `[${seed}, ${JSON.stringify(name)}]`
        : `[${seed}, ${JSON.stringify(name)}, ${JSON.stringify(moments).replaceAll(",", ", ")}]`,
    );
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

async function scannedAll(threads: number): Promise<Scanned> {
  const lanes = lanesOf();
  const takers = takersOf();
  await scanned(threads, lanes, takers);
  return { lanes, takers };
}

function laneName({ star, age, detail = 1, layout }: Plan): string {
  const mass = star === null ? null : Number((star / SUN_MASS).toFixed(2));
  const suns = mass === null ? "wild" : `${mass} ${mass === 1 ? "Sun" : "Suns"}`;
  const at = age == null ? "its own age" : `${Number((age / GIGAYEAR).toFixed(3))} Gyr`;
  return `${suns} at ${at}${detail === 1 ? "" : `, detail ${detail}`}${layout === undefined ? "" : `, ${layout}`}`;
}

function seenOf({ lanes, takers }: Scanned): LaneSeen[] {
  return lanes.map((lane) => ({
    name: laneName(PICKS[lane.picks[0]].plan),
    laid: lane.laid,
    seconds: lane.seconds,
    picks: lane.picks.map((picked) => {
      const { read, bodies } = lane.tallies.get(picked) as Tally;
      return {
        name: picked,
        most: PICKS[picked].most,
        read,
        bodies,
        last: takers[picked].full() ? (takers[picked].listed.at(-1)?.[0] ?? null) : null,
      };
    }),
  }));
}

async function main(): Promise<void> {
  const { values } = parseArgs({
    options: {
      write: { type: "boolean", default: false },
      check: { type: "boolean", default: false },
      threads: { type: "string", default: String(availableParallelism()) },
      share: { type: "string" },
      into: { type: "string" },
      from: { type: "string" },
    },
  });
  const head = headNow();
  const before = existsSync(EXAMPLES) ? keptNow() : { head: "", picks: {} };
  const threads = Math.max(1, Number(values.threads));
  const here = (path: string) => resolve(process.env.INIT_CWD ?? process.cwd(), path);
  const sharing = values.share !== undefined || values.into !== undefined;
  const others = [values.write, values.check, values.from !== undefined];
  if ((sharing || values.from !== undefined) && values.check) {
    throw new Error("Use --check alone.");
  }
  if (sharing) {
    if (values.share === undefined || values.into === undefined || others.some(Boolean)) {
      throw new Error("Use --share k/n with --into <file>, and neither --write nor --from.");
    }
    await shareLaid(values.share, here(values.into), threads, before);
    return;
  }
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
  const scan =
    values.from === undefined
      ? await scannedAll(threads)
      : await composed(here(values.from), threads, before);
  const { takers } = scan;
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
  for (const line of weighingLines(weighedOf(seenOf(scan)))) {
    process.stdout.write(`${line}\n`);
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
    const start = performance.now();
    const found = bounded(`seed ${seed} of the examples laid as ${key}`, () => foundIn(key, seed));
    const seconds = (performance.now() - start) / 1000;
    parentPort?.postMessage({ key, seed, found, seconds } satisfies Told);
  });
} else if (import.meta.main) {
  await main();
}
