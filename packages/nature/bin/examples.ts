import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { isMainThread, type MessagePort, parentPort } from "node:worker_threads";
import type { Plan } from "../src/index.ts";
import { GIGAYEAR, SUN_MASS } from "../src/physics.ts";
import {
  EXAMPLES,
  type Found,
  foundIn,
  type Kept,
  keptNow,
  type Listed,
  PICKED,
  type Taker,
  takerOf,
} from "../test/examples.ts";
import { PICKS, type Pick, type Picked } from "../test/picks.ts";
import { keyOf } from "../test/systems.ts";
import { SYSTEM_SECONDS } from "./bounds.ts";
import { answering, laidWithin, type Part, type Task, type Told } from "./laying.ts";
import { givenUpLine, type LaneSeen, type Spent, weighedOf, weighingLines } from "./picked.ts";
import { reachOf } from "./reach.ts";
import { slowTold } from "./watch.ts";

interface Tally {
  read: number;
  bodies: number;
}

interface Lane {
  key: string;
  star: string;
  picks: Picked[];
  most: number;
  next: number;
  merged: number;
  waiting: Map<number, Found>;
  over: boolean;
  first: Spent;
  after: Spent;
  found: [seed: number, found: Found][];
  lost: number[];
  slowest: number;
  tallies: Map<Picked, Tally>;
}

interface Laid {
  key: string;
  extent: number;
  first: Spent;
  after: Spent;
  found: [seed: number, found: Found][];
  lost: number[];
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

export function headWithout(head: string, lost: number[]): string {
  const seeds = [...new Set(lost)].sort((one, two) => one - two);
  return seeds.length === 0 ? head : `${head} without ${seeds.join(", ")}`;
}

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
      star: String(plan.star),
      picks: [],
      most: 0,
      next: 1,
      merged: 1,
      waiting: new Map(),
      over: false,
      first: { laid: 0, seconds: 0 },
      after: { laid: 0, seconds: 0 },
      found: [],
      lost: [],
      slowest: 0,
      tallies: new Map(),
    };
    lane.picks.push(picked);
    lane.tallies.set(picked, { read: 0, bodies: 0 });
    lane.most = Math.max(lane.most, most);
    lanes.set(key, lane);
  }
  return [...lanes.values()];
}

function taskOf(seed: number, laying: Lane[]): Task {
  const stars = [...new Set(laying.map(({ star }) => star))];
  const keys = stars.flatMap((star) => {
    const own = laying.filter((lane) => lane.star === star);
    const from = seed % own.length;
    return [...own.slice(from), ...own.slice(0, from)].map(({ key }) => key);
  });
  return { seed, keys };
}

function spentWith(spent: Spent, more: Spent): void {
  spent.laid += more.laid;
  spent.seconds += more.seconds;
}

function spentOn(lanes: Lane[], { seed, parts, lost }: Told<Found>): [lane: Lane, found: Found][] {
  const laneOf = (key: string) => lanes.find((lane) => lane.key === key) as Lane;
  if (lost !== null) {
    laneOf(lost).lost.push(seed);
  }
  return parts.map((part: Part<Found>, place) => {
    const lane = laneOf(part.key);
    const after = parts.slice(0, place).some(({ key }) => laneOf(key).star === lane.star);
    spentWith(after ? lane.after : lane.first, { laid: 1, seconds: part.seconds });
    lane.slowest = Math.max(lane.slowest, part.seconds);
    slowTold(`seed ${seed} of the examples laid as ${part.key}`, part.seconds);
    return [lane, part.found];
  });
}

function givenUpLines(lanes: Lane[], takers: Takers): string[] {
  return lanes.flatMap((lane) =>
    lane.lost.map((seed) => {
      const touched = lane.picks.filter((picked) => {
        const { listed, full } = takers[picked];
        const last = full() ? (listed.at(-1)?.[0] ?? 0) : PICKS[picked].most;
        return seed <= last;
      });
      return givenUpLine(seed, laneName(PICKS[lane.picks[0]].plan), SYSTEM_SECONDS, touched);
    }),
  );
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

function laid(
  threads: number,
  next: () => Task | null,
  heard: (told: Told<Found>) => void,
): Promise<void> {
  return laidWithin(SYSTEM_SECONDS, new URL(import.meta.url), threads, next, heard);
}

async function scanned(threads: number, lanes: Lane[], takers: Takers): Promise<void> {
  const next = (): Task | null => {
    const open = lanes.filter((lane) => !lane.over && lane.next <= lane.most);
    if (open.length === 0) {
      return null;
    }
    const seed = Math.min(...open.map((lane) => lane.next));
    const laying = open.filter((lane) => lane.next === seed);
    for (const lane of laying) {
      lane.next += 1;
    }
    return taskOf(seed, laying);
  };
  await laid(threads, next, (told) => {
    for (const [lane, found] of spentOn(lanes, told)) {
      offered(lane, takers, told.seed, found);
    }
    for (const lane of lanes.filter(({ key }) => key === told.lost)) {
      offered(lane, takers, told.seed, {});
    }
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
  const lanes = lanesOf();
  const extents = lanes.map((lane) => extentOf(lane, kept));
  const reaching = (seed: number) => lanes.filter((_, place) => extents[place] >= seed);
  const tasks = Array.from({ length: Math.max(0, ...extents) }, (_, place) => place + 1)
    .filter((seed) => (seed - 1) % shares === at)
    .map((seed) => taskOf(seed, reaching(seed)));
  await laid(
    threads,
    () => tasks.shift() ?? null,
    (told) => {
      for (const [lane, found] of spentOn(lanes, told)) {
        lane.found.push([told.seed, found]);
      }
    },
  );
  const share: Share = {
    head: headNow(),
    share: at,
    shares,
    lanes: lanes.map(({ key, first, after, found, lost }, place) => ({
      key,
      extent: extents[place],
      first,
      after,
      found: found.sort(([one], [two]) => one - two),
      lost,
    })),
  };
  writeFileSync(into, `${JSON.stringify(share)}\n`);
  for (const [place, { key, first, after, found, lost, slowest }] of lanes.entries()) {
    for (const seed of lost) {
      process.stdout.write(`seed ${seed} of ${key}: given up after ${SYSTEM_SECONDS} s\n`);
      process.exitCode = 1;
    }
    process.stdout.write(
      `${key}: ${found.length} seeds of 1 to ${extents[place]} in ` +
        `${(first.seconds + after.seconds).toFixed(0)} s of threads, ` +
        `${after.laid} after another plan of its star, the slowest ${slowest.toFixed(1)} s\n`,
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
      spentWith(lane.first, part.first);
      spentWith(lane.after, part.after);
      for (const [seed, found] of part.found) {
        bySeed.set(seed, found);
      }
      for (const seed of part.lost) {
        bySeed.set(seed, {});
        lane.lost.push(seed);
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

export function written(head: string, picks: Record<string, Listed>): string {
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
    star: lane.star,
    first: lane.first,
    after: lane.after,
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
  const { lanes, takers } = scan;
  const lost = lanes.flatMap((lane) => lane.lost);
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
  for (const line of givenUpLines(lanes, takers)) {
    process.stdout.write(`${line}\n`);
  }
  process.stdout.write(`found in ${seconds.toFixed(0)} s on ${values.threads} threads\n`);
  if (lacking > 0 || lost.length > 0) {
    process.exitCode = 1;
  }
  if (lacking > 0 && lost.length === 0) {
    process.stdout.write("a pick lacks examples within its seeds: no file written\n");
    return;
  }
  if (values.write) {
    const picks = Object.fromEntries(PICKED.map((picked) => [picked, takers[picked].listed]));
    const kept = headWithout(head, lost);
    writeFileSync(EXAMPLES, written(kept, picks));
    process.stdout.write(`wrote ${EXAMPLES.pathname}, head ${kept}\n`);
  }
}

if (!isMainThread) {
  answering(parentPort as MessagePort, foundIn);
} else if (import.meta.main) {
  await main();
}
