import type { Encounter, Planet, Seat, Seated } from "./encounters.ts";
import * as Real from "./real.ts";

export interface Blow {
  mass: number;
  whole: number;
  speed: number;
  heat: number;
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

export interface History {
  origin: number;
  since: number;
  orbit: number;
  solids: number;
  gas: number;
  marks: Mark[];
}

export function strikeOf({ mass, whole, speed }: Omit<Blow, "heat">): number {
  return 0.5 * mass * (1 - mass / whole) * Real.pow(speed, 2);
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
  bodies: Pick<Planet, "solids" | "gas" | "orbit">[];
  end: number;
}

export function historiesOf({ bodies, end }: Risen, encounters: Encounter[]): Map<number, History> {
  const histories = new Map<number, History>(
    bodies.map(({ solids, gas, orbit }, origin) => [
      origin,
      { origin, since: end, orbit, solids, gas, marks: [] },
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
