import assert from "node:assert/strict";
import { bounded } from "../bin/watch.ts";
import { GIGAYEAR, type Plan, type Sketch, SUN_MASS, starborn } from "../src/index.ts";
import { lossesOf, orbitThen, tracedSystem } from "../src/system.ts";
import { TRIM_DIGITS } from "../src/trims.ts";
import { spread } from "./spread.ts";

export interface Lasting {
  what: string;
  failures: string[];
  reads: number;
  falls: number;
  losses: number;
  swung: number;
}

interface Seen {
  name: string;
  host: string | null;
  star: boolean;
  moon: boolean;
  freed: string | null;
  gathered: boolean;
  shared: boolean;
  mass: number;
  ice: number;
  drawn: boolean;
  orbit: number;
  stretch: number;
  disked: boolean;
}

interface Taken {
  name: string;
  of: string | null;
  by: string;
  fell: number;
  since: number;
}

interface Read {
  age: number;
  bodies: Map<string, Seen>;
  taken: Map<string, Taken>;
  lost: Map<string, number>;
}

const LADDER = [0.001, 0.003, 0.01, 0.1, 1, 4.5, 9, 10.5, 11.5, 13].map((age) => age * GIGAYEAR);
const NEAR = 1e-6 * GIGAYEAR;
const KEPT = 1e-3;
const ICE_ALONE = 0.999;
const WINDOW = Array.from({ length: 43 }, (_, at) => at + 1);
export const FIRST = [21, 1, 34, 24, 14, 17, 29];
export const NEXT = [41, 25, 26, 30, 4, 37, 32, 20, 8, 5, 2, 43];
export const REST = [23, 12, 11, 16, 35, 3, 7, 13, 36];
export const LAST = [42, 18, 9, 31, 19, 28, 39];
const NAMED = [...FIRST, ...NEXT, ...REST, ...LAST];
export const MORE = WINDOW.filter((seed) => !NAMED.includes(seed));

function seenIn(system: Sketch, age: number): Read {
  const bodies = new Map<string, Seen>();
  const taken = new Map<string, Taken>();
  for (const body of system.bodies) {
    const host = body.parent === null ? null : system.bodies[body.parent];
    const { physics } = body;
    bodies.set(body.name, {
      name: body.name,
      host: host?.name ?? null,
      star: starborn(physics),
      moon: host !== null && !starborn(host.physics),
      freed: body.freed?.from ?? null,
      gathered: body.gathered !== null,
      shared: body.shared !== null,
      mass: physics.mass,
      ice: physics.ice,
      drawn: body.drawn !== null,
      orbit: physics.orbit,
      stretch: physics.stretch,
      disked: body.slanted?.by === "disk",
    });
    for (const { name, of, since } of body.swallowed) {
      taken.set(name, { name, of, by: body.name, fell: age - since, since });
    }
  }
  const lost = new Map(lossesOf(system).map(({ name, at }) => [name, at]));
  return { age, bodies, taken, lost };
}

function keptOf(taken: Taken, age: number): number {
  const digit = taken.since > 0 ? 10 ** (Math.floor(Math.log10(taken.since)) - TRIM_DIGITS + 1) : 0;
  return digit / 2 + 2 * Number.EPSILON * age;
}

function massesMoved(before: Read, after: Read): boolean {
  return [...before.bodies.values()].some(
    (body) => body.star && after.bodies.get(body.name)?.mass !== body.mass,
  );
}

function lostByRule(body: Seen, before: Read, after: Read, ended: () => boolean): boolean {
  if (body.star) {
    return massesMoved(before, after);
  }
  if (body.moon) {
    return (
      body.shared ||
      after.lost.has(body.name) ||
      body.ice > ICE_ALONE ||
      massesMoved(before, after) ||
      ended()
    );
  }
  const siblings = [...after.bodies.values()].filter(({ host }) => host === body.host);
  return (
    after.lost.has(body.name) ||
    siblings.some(({ drawn }) => drawn) ||
    massesMoved(before, after) ||
    crossedAsGasWent(body, before, after)
  );
}

function crossedAsGasWent(body: Seen, before: Read, after: Read): boolean {
  const others = [...before.bodies.values()].filter((other) => other.name !== body.name);
  const kin = others.filter(({ host }) => host === body.host);
  const gasWent =
    body.disked &&
    ![...after.bodies.values()].some(({ host, disked }) => host === body.host && disked);
  const [near, far] = [body.orbit * (1 - body.stretch), body.orbit * (1 + body.stretch)];
  const crossed = kin.some(
    ({ orbit, stretch }) => orbit * (1 - stretch) < far && orbit * (1 + stretch) > near,
  );
  const above = body.host === null ? null : (before.bodies.get(body.host)?.host ?? null);
  const companion = others.some(
    (other) =>
      other.star &&
      other.name !== body.host &&
      ((other.host === body.host && other.orbit * (1 - other.stretch) > far) ||
        other.name === above ||
        (above !== null && other.host === above)),
  );
  return gasWent && crossed && companion && !after.taken.has(body.name);
}

export function lastedOf(what: string, seed: number, plan: Plan, ladder = LADDER): Lasting {
  const laidAt = (age: number) =>
    bounded(`${what} at ${age / GIGAYEAR} billion years in test/lasting.ts`, () =>
      tracedSystem(seed, { ...plan, age }),
    );
  const reads = new Map<number, Read>();
  const readAt = (age: number): Read => {
    const known = reads.get(age);
    if (known !== undefined) {
      return known;
    }
    const read = seenIn(laidAt(age), age);
    reads.set(age, read);
    return read;
  };
  let laid: { age: number; system: Sketch } | null = null;
  const systemAt = (age: number) => {
    if (laid?.age !== age) {
      laid = { age, system: laidAt(age) };
    }
    return laid.system;
  };
  const traceAt = (age: number, name: string, time: number) => orbitThen(systemAt(age), name, time);
  const sorted = () => [...reads.keys()].sort((left, right) => left - right);
  for (const age of ladder) {
    readAt(age);
  }
  const falls = new Set<number>();
  for (let at = 1; at < ladder.length; at++) {
    const [first, last] = [readAt(ladder[at - 1]), readAt(ladder[at])];
    const met = new Set<string>();
    let known = first;
    for (;;) {
      const next = [...last.taken.values()]
        .filter(({ name, fell }) => !met.has(name) && !known.taken.has(name) && fell > first.age)
        .sort((left, right) => left.fell - right.fell)[0];
      if (next === undefined) {
        break;
      }
      met.add(next.name);
      const after = readAt(next.fell + KEPT * (last.age - next.fell) + NEAR);
      for (const taken of after.taken.values()) {
        if (!known.taken.has(taken.name) && taken.fell > first.age) {
          falls.add(taken.fell);
          readAt(Math.max(first.age, taken.fell - NEAR));
        }
      }
      known = after;
    }
  }
  const failures: string[] = [];
  let losses = 0;
  let swung = 0;
  const settled = sorted();
  for (let at = 0; at + 1 < settled.length; at++) {
    const [first, last] = [readAt(settled[at]), readAt(settled[at + 1])];
    for (const body of first.bodies.values()) {
      if (body.moon || body.gathered || last.bodies.has(body.name) || last.taken.has(body.name)) {
        continue;
      }
      losses++;
      const told = last.lost.get(body.name);
      if (told !== undefined) {
        swung++;
        const around = [Math.max(first.age, told - NEAR), Math.min(last.age, told + NEAR)];
        const [stands, stays] = around.map((age) => readAt(age).bodies.has(body.name));
        if (told <= first.age || !stands || stays) {
          failures.push(`${what}, ${body.name}: listed as lost at ${told / GIGAYEAR}, and is not`);
        }
        continue;
      }
      let [low, high] = [first.age, last.age];
      while (high - low > 2 * NEAR) {
        const middle = (low + high) / 2;
        if (readAt(middle).bodies.has(body.name)) {
          low = middle;
        } else {
          high = middle;
        }
      }
    }
  }
  const seen = new Map<string, number>();
  const fallen = new Map<string, { taken: Taken; age: number }>();
  const strayed = new Set<string>();
  const ages = sorted();
  const billions = (time: number) => (time / GIGAYEAR).toFixed(10);
  for (const [at, age] of ages.entries()) {
    const read = readAt(age);
    const before = at === 0 ? null : readAt(ages[at - 1]);
    const label = (name: string) =>
      `${what}, ${name} from ${((before?.age ?? 0) / GIGAYEAR).toFixed(7)} to ${(age / GIGAYEAR).toFixed(7)} billion years`;
    for (const body of read.bodies.values()) {
      const last = seen.get(body.name);
      if (last !== undefined && last !== before?.age && !body.gathered) {
        failures.push(`${label(body.name)}: comes back after ${(last / GIGAYEAR).toFixed(7)}`);
      }
      seen.set(body.name, age);
    }
    for (const taken of read.taken.values()) {
      if (read.bodies.has(taken.name)) {
        failures.push(`${label(taken.name)}: swallowed and a body`);
      }
      const first = fallen.get(taken.name);
      const bodyAt = seen.get(taken.name);
      if (first === undefined) {
        fallen.set(taken.name, { taken, age });
      } else if (
        !strayed.has(taken.name) &&
        Math.abs(taken.fell - first.taken.fell) >
          keptOf(taken, age) + keptOf(first.taken, first.age)
      ) {
        strayed.add(taken.name);
        failures.push(
          `${label(taken.name)}: fell at ${billions(taken.fell)}, at ${billions(first.taken.fell)} read at ${billions(first.age)}`,
        );
      }
      if (
        !strayed.has(taken.name) &&
        bodyAt !== undefined &&
        bodyAt >= taken.fell + keptOf(taken, age)
      ) {
        strayed.add(taken.name);
        failures.push(
          `${label(taken.name)}: fell at ${billions(taken.fell)}, a body read at ${billions(bodyAt)}`,
        );
      }
      const was = before?.taken.get(taken.name);
      if (was !== undefined) {
        if (was.of !== taken.of || was.by !== taken.by) {
          failures.push(
            `${label(taken.name)}: swallowed as ${taken.of} by ${taken.by}, was ${was.of} by ${was.by}`,
          );
        }
        continue;
      }
      const body = before?.bodies.get(taken.name);
      if (body === undefined) {
        failures.push(
          `${label(taken.name)}: swallowed of ${taken.of} by ${taken.by}, not a body just before`,
        );
        continue;
      }
      const from = body.freed ?? body.host;
      const of = from === taken.by ? null : from;
      if (taken.of !== of) {
        failures.push(`${label(taken.name)}: swallowed of ${taken.of}, round ${of} just before`);
      }
    }
    for (const name of read.lost.keys()) {
      if (read.bodies.has(name)) {
        failures.push(`${label(name)}: lost and a body`);
      }
    }
    if (before === null) {
      continue;
    }
    for (const [name, at] of before.lost) {
      if (read.lost.get(name) !== at) {
        failures.push(`${label(name)}: lost at ${billions(at)}, then at ${read.lost.get(name)}`);
      }
    }
    for (const was of before.taken.values()) {
      if (!read.taken.has(was.name) && read.bodies.has(was.by)) {
        failures.push(`${label(was.name)}: left the list of ${was.by}`);
      }
    }
    for (const body of before.bodies.values()) {
      const now = read.bodies.get(body.name);
      if (now !== undefined) {
        if (body.moon && now.host !== body.host && now.freed !== body.host) {
          failures.push(`${label(body.name)}: round ${now.host}, was round ${body.host}`);
        }
        continue;
      }
      if (read.taken.has(body.name) || body.gathered) {
        continue;
      }
      const host = body.host === null ? undefined : before.bodies.get(body.host);
      const hostFell = host === undefined ? undefined : read.taken.get(host.name)?.fell;
      if (hostFell !== undefined) {
        const between = (before.age + hostFell) / 2;
        if (!body.moon || traceAt(age, body.name, between) !== null) {
          failures.push(`${label(body.name)}: round ${body.host} as it fell, not swallowed`);
        }
        continue;
      }
      if (host !== undefined && !read.bodies.has(host.name)) {
        continue;
      }
      const lost = () => traceAt(age, body.name, age) === null;
      if (!lostByRule(body, before, read, lost)) {
        failures.push(`${label(body.name)}: round ${body.host}, lost by no rule`);
      }
    }
  }
  return { what, failures, reads: reads.size, falls: falls.size, losses, swung };
}

export function ownStar(seed: number): string {
  return `seed ${seed} own star`;
}

export function lastingOf(seeds: number[]): Lasting[] {
  return seeds.map((seed) => lastedOf(ownStar(seed), seed, { star: null }));
}

export function lastingAtSunOf(seeds: number[]): Lasting[] {
  return seeds.map((seed) => lastedOf(`seed ${seed} Sun`, seed, { star: SUN_MASS }));
}

export async function lastingThrough(seeds: number[]): Promise<Lasting[]> {
  const readAs = (name: string) =>
    spread<Lasting[]>(new URL(import.meta.url), name, seeds, 3).then((parts) => parts.flat());
  return [...(await readAs("lastingAtSunOf")), ...(await readAs("lastingOf"))];
}

export function heldThrough(parts: Lasting[], seeds: number[]): void {
  const sumOf = (key: "reads" | "falls" | "losses" | "swung") =>
    parts.reduce((total, part) => total + part[key], 0);
  assert.equal(new Set(parts.map(({ what }) => what)).size, 2 * seeds.length);
  assert.deepEqual(
    parts.flatMap(({ failures }) => failures),
    [],
  );
  const told = `${sumOf("falls")} falls and ${sumOf("losses")} losses, ${sumOf("swung")} by cycles, in ${sumOf("reads")} reads`;
  assert.ok(sumOf("falls") > 0, told);
}
