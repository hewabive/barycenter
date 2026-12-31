import type { Encounter, Grown, Planet, Seat, Seated } from "./encounters.ts";
import type { Fed } from "./feeding.ts";
import type { Forming } from "./forming.ts";
import { type Gathering, gatheredAt, solidsIn, sweptIn } from "./gathering.ts";
import type { Held } from "./growth.ts";
import * as Real from "./real.ts";

export interface Blow {
  mass: number;
  whole: number;
  speed: number;
  heat: number;
}

export interface Line<Growth = Gathering[]> {
  since: number;
  orbit: number;
  solids: number;
  gas: number;
  growth: Growth;
  joinings: Joined<Growth>[];
}

export interface Joined<Growth = Gathering[]> {
  time: number;
  blow: Blow;
  joined: Line<Growth>;
}

export interface Mark<Growth = Gathering[]> {
  time: number;
  solids: number;
  gas: number;
  from: Seat;
  to: Seat;
  blow?: Blow;
  joined?: History<Growth>;
}

export interface History<Growth = Gathering[]> extends Line<Growth> {
  origin: number;
  marks: Mark<Growth>[];
}

function lineAs<From, To>(line: Line<From>, turned: (growth: From) => To): Line<To> {
  return {
    ...line,
    growth: turned(line.growth),
    joinings: line.joinings.map((joining) => ({
      ...joining,
      joined: lineAs(joining.joined, turned),
    })),
  };
}

export function historyAs<From, To>(
  history: History<From>,
  turned: (growth: From) => To,
): History<To> {
  const { origin, marks } = history;
  return {
    ...lineAs(history, turned),
    origin,
    marks: marks.map(({ joined, ...mark }) =>
      joined === undefined ? mark : { ...mark, joined: historyAs(joined, turned) },
    ),
  };
}

export type Moves = Pick<History, "since" | "orbit" | "marks">;

export function strikeOf({ mass, whole, speed }: Omit<Blow, "heat">): number {
  return 0.5 * mass * (1 - mass / whole) * Real.pow(speed, 2);
}

export function blowBy(mass: number, whole: number, speed: number, heat: number): Blow {
  const struck = strikeOf({ mass, whole, speed });
  const short = Math.max(0, (struck - heat) / 2 - struck);
  const least = Math.sqrt((struck + short) / strikeOf({ mass, whole, speed: 1 }));
  return { mass, whole, speed: Math.max(speed, least), heat: heat + short };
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

const standingOf = (seated: Seated[], id: number): Seated => {
  const found = seated.find((one) => one.id === id);
  if (found === undefined) {
    throw new Error(`no planet ${id} stood at the encounter`);
  }
  return found;
};

const seatOf = ({ orbit, stretch, tilt }: Seat): Seat => ({ orbit, stretch, tilt });

export const TOLD = { solids: 2, orbit: 0.03, stretch: 0.03 };

const girthOf = ({ orbit, stretch }: Pick<Seat, "orbit" | "stretch">) =>
  orbit * (1 - stretch * stretch);

const isTold = ({ solids, from, to }: Mark, level: number) =>
  solids >= TOLD.solids * level ||
  Math.abs(to.orbit / from.orbit - 1) > TOLD.orbit ||
  Math.abs(to.stretch - from.stretch) > TOLD.stretch;

function joinedMarks(first: Mark, next: Mark): Mark {
  const drift = girthOf(next.from) / girthOf(first.to);
  return { ...next, from: { ...first.from, orbit: first.from.orbit * drift } };
}

interface Risen {
  bodies: Pick<Grown["bodies"][number], "solids" | "gas" | "orbit" | "growth" | "joinings">[];
  end: number;
}

export function historiesOf(
  { bodies, end }: Risen,
  encounters: Encounter[],
  fed?: Fed,
): Map<number, History> {
  const histories = new Map<number, History>(
    bodies.map(({ solids, gas, orbit, growth = [], joinings = [] }, origin) => [
      origin,
      { origin, since: end, orbit, solids, gas, growth, joinings, marks: [] },
    ]),
  );
  for (const { id, time, solids, orbit, joinings } of fed?.sprung ?? []) {
    const born = { origin: id, since: time, orbit, solids, gas: 0, growth: [], joinings };
    histories.set(id, { ...born, marks: [] });
  }
  const known = (id: number): History => {
    const history = histories.get(id);
    if (history === undefined) {
      throw new Error(`planet ${id} has no history`);
    }
    return history;
  };
  const slight = new Map<History, Mark>();
  const levels = new Map<History, number>();
  const tell = (history: History, mark: Mark, isSlight = false) => {
    const before = slight.get(history);
    const whole = before === undefined ? mark : joinedMarks(before, mark);
    slight.delete(history);
    const level = levels.get(history) ?? history.solids;
    if (isSlight && !isTold(whole, level)) {
      slight.set(history, whole);
    } else {
      history.marks.push(whole);
      levels.set(history, whole.solids >= TOLD.solids * level ? whole.solids : level);
    }
  };
  const tellRest = (history: History) => {
    history.marks.push(...[slight.get(history)].flatMap((mark) => mark ?? []));
    slight.delete(history);
  };
  const meals = [...(fed?.meals ?? [])];
  const eatenBy = (time: number, passing: number[] = []) => {
    while (meals.length > 0 && meals[0].time <= time) {
      const [{ id, ...mark }] = meals.splice(0, 1);
      tell(known(id), mark, mark.time === time && passing.includes(id));
    }
  };
  for (const { time, bodies: touched, stood, moved, joined, giants } of encounters) {
    const isPass = joined.length === 0 && !giants;
    eatenBy(time, isPass ? touched : []);
    for (const seat of moved) {
      const { id, solids, gas } = seat;
      const to = seatOf(seat);
      const joining = joined.find(({ into }) => into === id);
      if (joining === undefined) {
        const from = seatOf(standingOf(stood, id));
        tell(known(id), { time, solids, gas, from, to }, isPass);
        continue;
      }
      const { from, speed, heat } = joining;
      const [one, two] = from.map((part) => standingOf(stood, part));
      const [first, second] = [one, two].map(({ solids, gas }) => solids + gas);
      const [heavier, lighter] = first >= second ? from : [from[1], from[0]];
      const own = known(heavier);
      tellRest(own);
      tellRest(known(lighter));
      own.marks.push({
        time,
        solids: one.solids + two.solids,
        gas: one.gas + two.gas,
        from: seatOf(first >= second ? one : two),
        to,
        blow: blowBy(Math.min(first, second), first + second, speed, heat),
        joined: known(lighter),
      });
      levels.set(own, one.solids + two.solids);
      histories.set(id, own);
    }
  }
  eatenBy(Number.POSITIVE_INFINITY);
  for (const history of [...slight.keys()]) {
    tellRest(history);
  }
  for (const [id, growth] of fed?.growths ?? []) {
    known(id).growth = growth;
  }
  return histories;
}

export interface Settled {
  planet: Planet;
  born: number;
  history: History;
  begun?: number;
}

export function settledOf(
  made: Pick<Forming, "bodies" | "small">,
  { bodies, histories }: { bodies: Planet[]; histories: Map<number, History> },
): Settled[] {
  return bodies.map((planet) => {
    const history = histories.get(planet.id);
    if (history === undefined) {
      throw new Error(`planet ${planet.id} has no history`);
    }
    const first = made.bodies[history.origin];
    const { born } = first ?? made.small[history.origin - made.bodies.length];
    const begun = first === undefined ? { begun: history.since } : {};
    return { planet, born, history, ...begun };
  });
}

export function waitsOf({ orbit, marks }: History): Pick<Seat, "orbit" | "stretch">[] {
  const left = marks.filter(({ time }, at) => time !== marks[at + 1]?.time);
  return [{ orbit, stretch: 0 }, ...left.map(({ to }) => to)];
}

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
    wetOf(history, time, wet),
  );
}

const shareOf = (part: number, whole: number) => (whole > 0 ? Math.min(1, part / whole) : 0);

const waterIn = (swept: number[], wet: number[]) =>
  swept.reduce((sum, mass, band) => sum + mass * wet[band], 0);

export function pointsOf(history: History, wet: number[]): GatheredPoint[] {
  const { growth, joinings, since, orbit, solids, gas, marks } = history;
  const grown = growth
    .filter(({ time }) => time <= since)
    .map((entry, at) => {
      const isBefore = growth[at + 1]?.time === entry.time;
      const met = joinings.filter(({ time }) =>
        isBefore ? time < entry.time : time <= entry.time,
      );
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
  let last = since;
  for (const [at, mark] of marks.entries()) {
    let held = at === 0 ? solids : marks[at - 1].solids;
    if (growth.length > 0) {
      const swept = sweptIn(growth, last, mark.time);
      water += waterIn(swept, wet);
      held += swept.reduce((sum, mass) => sum + mass, 0);
      last = mark.time;
    }
    if (mark.joined !== undefined) {
      const { time, from } = mark;
      after.push({
        time,
        orbit: from.orbit,
        stretch: from.stretch,
        solids: held,
        gas: at === 0 ? gas : marks[at - 1].gas,
        water: shareOf(water, held),
      });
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
  const whole = growth.at(-1);
  if (whole !== undefined && whole.time > last) {
    const swept = sweptIn(growth, last, whole.time);
    const held = (marks.at(-1)?.solids ?? solids) + swept.reduce((sum, mass) => sum + mass, 0);
    const { time, orbit, stretch, gas } = whole;
    after.push({
      time,
      orbit,
      stretch,
      solids: held,
      gas,
      water: shareOf(water + waterIn(swept, wet), held),
    });
  }
  return [...grown, ...after];
}
