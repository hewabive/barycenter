import assert from "node:assert/strict";
import { writeSync } from "node:fs";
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
  laid: number;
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
  ended: number[];
}

interface Asked {
  seed: number;
  star: number | null;
  ladder: number[];
  parts: number[][];
  before: number[];
}

export interface Known {
  reads: Map<number, Read>;
  stood: Map<string, boolean>;
}

export const nothingKnown = (): Known => ({ reads: new Map(), stood: new Map() });

export const LADDER = [0.001, 0.003, 0.01, 0.1, 1, 4.5, 9, 10.5, 11.5, 13].map(
  (age) => age * GIGAYEAR,
);
const NEAR = 1e-6 * GIGAYEAR;
const KEPT = 1e-3;
const STRUCK = 1e-3;
const ICE_ALONE = 0.999;
export const SEEDS = Array.from({ length: 43 }, (_, at) => at + 1);

const readIn = (seed: number, star: number | null, cuts: number[]): Asked => {
  const edges = cuts.map((age) => age * GIGAYEAR);
  const ladder = [...new Set([...LADDER, ...edges])].sort((one, other) => one - other);
  const ends = [0, ...edges, Number.POSITIVE_INFINITY];
  const parts = ends
    .slice(1)
    .map((end, at) => ladder.filter((age) => age >= ends[at] && age <= end));
  return { seed, star, ladder, parts, before: [] };
};
const sun = (seed: number, cuts: number[] = []) => readIn(seed, SUN_MASS, cuts);
const own = (seed: number, cuts: number[] = []) => readIn(seed, null, cuts);
const halved = (asked: Asked, met: number): [Asked, Asked] => {
  const edge = met * GIGAYEAR;
  const half = (holds: (age: number) => boolean): Asked => ({
    ...asked,
    ladder: asked.ladder.filter(holds),
    parts: asked.parts.filter((part) => part.every(holds)),
  });
  const before = asked.ladder.filter((age) => age < edge);
  return [half((age) => age <= edge), { ...half((age) => age >= edge), before }];
};
const [YOUNG_39, OLD_39] = halved(
  sun(39, [0.05, 0.08, 0.1, 0.13, 0.15, 0.19, 0.22, 0.28, 0.6, 1.01, 1.9, 9, 11.2]),
  0.19,
);
export const LANES: Asked[][] = [
  [sun(34, [4.5, 9.17, 9.186, 9.3, 10.5]), own(24)],
  [sun(31, [4.5, 9, 10.126, 10.2, 10.5])],
  [
    sun(27, [0.1, 10.5, 11.64]),
    sun(43),
    sun(38),
    sun(23),
    own(16),
    own(41),
    own(19),
    own(40),
    sun(1),
  ],
  [sun(35, [9, 10.186, 10.22]), sun(5), sun(6), sun(16), sun(20), own(22), own(26), sun(28)],
  [own(34, [1, 3.242, 3.382]), sun(29), sun(3), own(7), own(8), own(20), sun(13), own(21), own(1)],
  [sun(11, [10.5, 10.6]), sun(12), sun(14), sun(7), own(32), own(38), own(33), own(36), own(18)],
  [
    sun(37, [9.3]),
    sun(32),
    own(35),
    sun(30),
    own(12),
    own(14),
    own(6),
    own(13),
    sun(4),
    own(31),
    sun(26),
    own(23),
    own(42),
    sun(21),
    own(28),
  ],
  [
    sun(33, [10.73]),
    sun(25),
    own(17),
    sun(41),
    own(37),
    sun(22),
    own(11),
    own(27),
    own(4),
    sun(18),
  ],
  [YOUNG_39, sun(10)],
  [
    sun(9, [9.364]),
    sun(17),
    own(30),
    sun(8),
    own(43),
    own(25),
    own(29),
    sun(36),
    own(9),
    sun(15),
    own(15),
  ],
  [sun(19, [12.33]), sun(40, [8.341]), own(5), own(2), sun(42), own(10), own(3), own(39), sun(24)],
  [sun(2), OLD_39],
];
const PIECES = LANES.flat().flatMap((asked) => [
  ...asked.parts.map((part) => ({ asked, part, searched: true })),
  ...(asked.before.length > 0 ? [{ asked, part: asked.before, searched: false }] : []),
]);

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
      laid: physics.mass + physics.lost,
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
  const shed = system.bodies.flatMap(({ passages }) =>
    passages.filter(({ kind }) => kind === "shed").map(({ from }) => from),
  );
  return { age, bodies, taken, lost, ended: [...new Set(shed)] };
}

function keptOf(taken: Taken, age: number): number {
  const digit = taken.since > 0 ? 10 ** (Math.floor(Math.log10(taken.since)) - TRIM_DIGITS + 1) : 0;
  return digit / 2 + 2 * Number.EPSILON * age;
}

function lastBefore(taken: Taken, age: number): number {
  return taken.fell - keptOf(taken, age);
}

function massesMoved(before: Read, after: Read): boolean {
  return [...before.bodies.values()].some(
    (body) => body.star && after.bodies.get(body.name)?.mass !== body.mass,
  );
}

function anewIn(read: Read, body: Seen, was: Read): boolean {
  const [early, late] = [was, read].map(({ bodies }) => bodies.get(body.host ?? "")?.laid);
  return body.moon && early !== undefined && late !== undefined && late > (1 + STRUCK) * early;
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

const askedOf = (age: number, name: string, time: number) => `${name} read at ${age} at ${time}`;

function moonsGone(read: Read, reads: Iterable<Read>): Set<string> {
  const moons = [...reads]
    .filter(({ age }) => age < read.age)
    .flatMap(({ bodies }) => [...bodies.values()].filter(({ moon }) => moon));
  return new Set(moons.map(({ name }) => name).filter((name) => !read.bodies.has(name)));
}

const laidAs = (what: string, seed: number, plan: Plan, age: number): Sketch =>
  bounded(`${what} at ${age / GIGAYEAR} billion years in test/lasting.ts`, () =>
    tracedSystem(seed, { ...plan, age }),
  );

export function lastedOf(
  what: string,
  seed: number,
  plan: Plan,
  ladder = LADDER,
  { reads, stood } = nothingKnown(),
): Lasting {
  const laidAt = (age: number) => laidAs(what, seed, plan, age);
  const readAt = (age: number): Read => {
    const known = reads.get(age);
    if (known !== undefined) {
      return known;
    }
    const system = laidAt(age);
    const read = seenIn(system, age);
    const falls = [...read.taken.values()].flatMap((taken) => [
      (taken.fell - NEAR + taken.fell) / 2,
      lastBefore(taken, age),
    ]);
    for (const name of moonsGone(read, reads.values())) {
      for (const time of [age, ...falls]) {
        stood.set(askedOf(age, name, time), orbitThen(system, name, time) !== null);
      }
    }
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
  const stoodAt = (age: number, name: string, time: number): boolean => {
    const asked = askedOf(age, name, time);
    const stands = stood.get(asked) ?? orbitThen(systemAt(age), name, time) !== null;
    stood.set(asked, stands);
    return stands;
  };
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
      const narrowed = (age: number) => {
        if (age <= low || age >= high) {
          return;
        }
        if (readAt(age).bodies.has(body.name)) {
          low = age;
        } else {
          high = age;
        }
      };
      for (const at of last.ended) {
        narrowed(at - NEAR / 2);
        narrowed(at + NEAR / 2);
      }
      while (high - low > 2 * NEAR) {
        narrowed((low + high) / 2);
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
      const back = last !== undefined && last !== before?.age && !body.gathered;
      if (back && !anewIn(read, body, readAt(last))) {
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
      const hostTaken = host === undefined ? undefined : read.taken.get(host.name);
      if (hostTaken !== undefined) {
        const asked = body.shared ? lastBefore(hostTaken, age) : (before.age + hostTaken.fell) / 2;
        if (!body.moon || stoodAt(age, body.name, asked)) {
          failures.push(`${label(body.name)}: round ${body.host} as it fell, not swallowed`);
        }
        continue;
      }
      if (host !== undefined && !read.bodies.has(host.name)) {
        continue;
      }
      const lost = () => !stoodAt(age, body.name, age);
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

export function lastedInParts(parts: Known[], ask: (known: Known) => Lasting): Lasting {
  return ask({
    reads: new Map(parts.flatMap(({ reads }) => [...reads])),
    stood: new Map(parts.flatMap(({ stood }) => [...stood])),
  });
}

const nameOf = ({ seed, star }: Asked) => (star === null ? ownStar(seed) : `seed ${seed} Sun`);

const lastedAs = (asked: Asked, ladder: number[], known: Known): Lasting =>
  lastedOf(nameOf(asked), asked.seed, { star: asked.star }, ladder, known);

export function backIn(asked: Asked, { reads }: Known, earlier: Known[]): string[] {
  const met = reads.get(asked.ladder[0]);
  if (asked.before.length === 0 || met === undefined) {
    return [];
  }
  const namesIn = (read: Read) => [...read.bodies.values()].filter(({ gathered }) => !gathered);
  const seen = earlier
    .flatMap(({ reads }) => [...reads.values()])
    .sort((one, other) => one.age - other.age)
    .flatMap((read) => namesIn(read).map(({ name }) => [name, read] as const));
  const gone = new Map(seen.filter(([name]) => !met.bodies.has(name)));
  const back = [...reads.values()].flatMap((read) =>
    namesIn(read).filter((body) => {
      const was = gone.get(body.name);
      return was !== undefined && !anewIn(read, body, was);
    }),
  );
  const label = (name: string) => `${nameOf(asked)}, ${name}`;
  return [
    ...new Set(back.map(({ name }) => `${label(name)}: comes back after its lanes meet`)),
    ...[...met.taken.keys()].map((name) => `${label(name)}: fell before its lanes meet`),
  ];
}

export function pieceRead([place]: number[]): Known {
  const { asked, part, searched } = PIECES[place];
  const known = nothingKnown();
  const begun = performance.now();
  if (searched) {
    lastedAs(asked, part, known);
  } else {
    for (const age of part) {
      const system = laidAs(nameOf(asked), asked.seed, { star: asked.star }, age);
      known.reads.set(age, seenIn(system, age));
    }
  }
  const seconds = Math.round((performance.now() - begun) / 1000);
  const [from, to] = [part[0], part[part.length - 1]].map((age) => age / GIGAYEAR);
  writeSync(
    1,
    `pieces read: ${nameOf(asked)} ${from} to ${to}: ${known.reads.size} in ${seconds} s\n`,
  );
  return known;
}

export async function lastingThrough(lane: Asked[]): Promise<Lasting[]> {
  const places = PIECES.flatMap(({ asked }, place) => (lane.includes(asked) ? [place] : []));
  const read = await spread<Known>(new URL(import.meta.url), "pieceRead", places, 4);
  const readFor = (asked: Asked, searched: boolean) =>
    read.filter((_, at) => {
      const piece = PIECES[places[at]];
      return piece.asked === asked && piece.searched === searched;
    });
  return lane.map((asked) =>
    lastedInParts(readFor(asked, true), (known) => {
      const lasted = lastedAs(asked, asked.ladder, known);
      const back = backIn(asked, known, readFor(asked, false));
      return { ...lasted, failures: [...lasted.failures, ...back] };
    }),
  );
}

export function heldThrough(lasted: Lasting[], lane: Asked[]): void {
  assert.equal(new Set(lasted.map(({ what }) => what)).size, lane.length);
  assert.deepEqual(
    lasted.flatMap(({ failures }) => failures),
    [],
  );
}
