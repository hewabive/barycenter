import type { Encounter, Grown, Seat, Seated } from "./encounters.ts";
import { type Gathering, gatheredAt, solidsIn } from "./gathering.ts";
import type { Held } from "./growth.ts";
import * as Real from "./real.ts";

export interface Blow {
  mass: number;
  whole: number;
  speed: number;
  heat: number;
}

export interface Line {
  since: number;
  orbit: number;
  solids: number;
  gas: number;
  growth: Gathering[];
  joinings: Joined[];
}

export interface Joined {
  time: number;
  blow: Blow;
  joined: Line;
}

export interface Mark {
  time: number;
  solids: number;
  gas: number;
  from: Seat;
  to: Seat;
  blow?: Blow;
  joined?: History;
}

export interface History extends Line {
  origin: number;
  marks: Mark[];
}

export function strikeOf({ mass, whole, speed }: Omit<Blow, "heat">): number {
  return 0.5 * mass * (1 - mass / whole) * Real.pow(speed, 2);
}

export function grownBy(
  { growth, joinings }: Pick<Line, "growth" | "joinings">,
  time: number,
): { solids: number; gas: number } {
  const own = gatheredAt(growth, time);
  const met = joinings.filter((joining) => joining.time <= time);
  return {
    solids: met.reduce((sum, { joined }) => sum + joined.solids, solidsIn(own)),
    gas: own.gas,
  };
}

export function heldBy({
  since,
  growth,
  joinings,
}: Pick<Line, "since" | "growth" | "joinings">): Held[] {
  const held: Held[] = [];
  const told = (own: Gathering, joined: number) =>
    held.push({ time: own.time, solids: solidsIn(own) + joined, gas: own.gas });
  let met = 0;
  let next = 0;
  const metBy = (time: number) => {
    for (; next < joinings.length && joinings[next].time <= time; next++) {
      const own = gatheredAt(growth, joinings[next].time);
      told(own, met);
      met += joinings[next].joined.solids;
      told(own, met);
    }
  };
  for (const entry of growth.filter(({ time }) => time <= since)) {
    metBy(entry.time);
    told(entry, met);
  }
  metBy(since);
  if (growth[growth.length - 1].time > since) {
    told(gatheredAt(growth, since), met);
  }
  return held;
}

const heldIn = ({ solids, gas, marks }: History) => marks.at(-1) ?? { solids, gas };

const seatOf = (seated: Seated[], id: number): Seat => {
  const found = seated.find((one) => one.id === id);
  if (found === undefined) {
    throw new Error(`no planet ${id} stood at the encounter`);
  }
  const { orbit, stretch, tilt } = found;
  return { orbit, stretch, tilt };
};

interface Risen {
  bodies: Pick<Grown["bodies"][number], "solids" | "gas" | "orbit" | "growth" | "joinings">[];
  end: number;
}

export function historiesOf({ bodies, end }: Risen, encounters: Encounter[]): Map<number, History> {
  const histories = new Map<number, History>(
    bodies.map(({ solids, gas, orbit, growth = [], joinings = [] }, origin) => [
      origin,
      { origin, since: end, orbit, solids, gas, growth, joinings, marks: [] },
    ]),
  );
  const known = (id: number): History => {
    const history = histories.get(id);
    if (history === undefined) {
      throw new Error(`planet ${id} has no history`);
    }
    return history;
  };
  for (const { time, stood, moved, joined } of encounters) {
    for (const { id } of moved) {
      const to = seatOf(moved, id);
      const joining = joined.find(({ into }) => into === id);
      if (joining === undefined) {
        const own = known(id);
        const { solids, gas } = heldIn(own);
        own.marks.push({ time, solids, gas, from: seatOf(stood, id), to });
        continue;
      }
      const { from, speed, heat } = joining;
      const [one, two] = from.map((part) => heldIn(known(part)));
      const [first, second] = [one, two].map(({ solids, gas }) => solids + gas);
      const [heavier, lighter] = first >= second ? from : [from[1], from[0]];
      const own = known(heavier);
      own.marks.push({
        time,
        solids: one.solids + two.solids,
        gas: one.gas + two.gas,
        from: seatOf(stood, heavier),
        to,
        blow: { mass: Math.min(first, second), whole: first + second, speed, heat },
        joined: known(lighter),
      });
      histories.set(id, own);
    }
  }
  return histories;
}

export function waitsOf({ orbit, marks }: History): Pick<Seat, "orbit" | "stretch">[] {
  const left = marks.filter(({ time }, at) => time !== marks[at + 1]?.time);
  return [{ orbit, stretch: 0 }, ...left.map(({ to }) => to)];
}

const girthOf = ({ orbit, stretch }: Pick<Seat, "orbit" | "stretch">) =>
  orbit * (1 - stretch * stretch);

export function movedBy({ from, to }: Mark, stood: Pick<Seat, "orbit" | "stretch">): Seat {
  return { ...to, orbit: to.orbit * (girthOf(stood) / girthOf(from)) };
}

export function seatAt(
  { since, orbit, marks }: History,
  time: number,
  carried: (seat: Seat, since: number, until: number) => Seat = (seat) => seat,
): Seat {
  let seat: Seat = { orbit, stretch: 0, tilt: 0 };
  let last = since;
  for (const mark of marks) {
    if (mark.time > time) {
      break;
    }
    seat = movedBy(mark, carried(seat, last, mark.time));
    last = mark.time;
  }
  return carried(seat, last, time);
}

export interface GatheredPoint {
  time: number;
  orbit: number;
  stretch: number;
  solids: number;
  gas: number;
  water: number;
}

const wetIn = ({ pebbles, boulders }: Gathering, wet: number[]) =>
  pebbles.reduce((sum, mass, band) => sum + (mass + boulders[band]) * wet[band], 0);

function wetOf(line: Line, time: number, wet: number[]): number {
  const own = line.growth.length === 0 ? 0 : wetIn(gatheredAt(line.growth, time), wet);
  return line.joinings
    .filter((joining) => joining.time <= time)
    .reduce((sum, { joined }) => sum + wetOf(joined, Number.POSITIVE_INFINITY, wet), own);
}

function heldWetOf(history: History, time: number, wet: number[]): number {
  return history.marks.reduce(
    (sum, mark) =>
      mark.joined === undefined || mark.time > time
        ? sum
        : sum + heldWetOf(mark.joined, mark.time, wet),
    wetOf(history, history.since, wet),
  );
}

const shareOf = (part: number, whole: number) => (whole > 0 ? Math.min(1, part / whole) : 0);

export function pointsOf(history: History, wet: number[]): GatheredPoint[] {
  const { growth, joinings, since, orbit, solids, gas, marks } = history;
  const grown = growth.map((entry) => {
    const met = joinings.filter((joining) => joining.time <= entry.time);
    const held = met.reduce((sum, { joined }) => sum + joined.solids, solidsIn(entry));
    const water = met.reduce(
      (sum, { joined }) => sum + wetOf(joined, Number.POSITIVE_INFINITY, wet),
      wetIn(entry, wet),
    );
    const { time, orbit, stretch, gas } = entry;
    return { time, orbit, stretch, solids: held, gas, water: shareOf(water, held) };
  });
  let water = wetOf(history, since, wet);
  const after = [{ time: since, orbit, stretch: 0, solids, gas, water: shareOf(water, solids) }];
  for (const [at, mark] of marks.entries()) {
    if (mark.joined !== undefined) {
      water += heldWetOf(mark.joined, mark.time, wet);
    }
    if (mark.time !== marks[at + 1]?.time) {
      const { time, to, solids, gas } = mark;
      after.push({
        time,
        orbit: to.orbit,
        stretch: to.stretch,
        solids,
        gas,
        water: shareOf(water, solids),
      });
    }
  }
  return [...grown, ...after];
}
