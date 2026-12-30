import type { Planet } from "./encounters.ts";
import { type Gathering, gatheredAt, sweptIn } from "./gathering.ts";
import { grownBy, type History, type Line, seatAt } from "./history.ts";
import type { Pulled } from "./infall.ts";
import { EARTH_MASS } from "./physics.ts";
import type { Body, Doom } from "./types.ts";

export const DOOMED_LEAST = 0.01 * EARTH_MASS;

export type Fated = Omit<Doom, "into"> & {
  into: number | null;
  pulledIn: (share: number) => Pulled;
};

const sumOf = (masses: number[]) => masses.reduce((whole, mass) => whole + mass, 0);

const addedTo = (bands: number[], more: number[]) =>
  more.map((mass, band) => (bands[band] ?? 0) + mass);

const heldIn = ({ pebbles, boulders }: Gathering) => addedTo(pebbles, boulders);

function bandsIn({ growth, joinings }: Pick<Line, "growth" | "joinings">, until: number): number[] {
  return joinings
    .filter(({ time }) => time <= until)
    .reduce(
      (bands, { time, joined }) => addedTo(bands, bandsIn(joined, time)),
      [...(growth.length === 0 ? [] : heldIn(gatheredAt(growth, until)))],
    );
}

function bandsOf(history: History, until: number): number[] {
  return history.marks.reduce(
    (bands, { time, joined }) =>
      joined === undefined ? bands : addedTo(bands, bandsOf(joined, time)),
    bandsIn(history, until),
  );
}

export function solidsAt(history: History, time: number): number {
  const { since, solids, growth, marks } = history;
  if (time < (growth[0]?.time ?? since)) {
    return 0;
  }
  if (time <= since) {
    return grownBy(history, time).solids;
  }
  const last = marks.findLast((mark) => mark.time <= time) ?? { time: since, solids };
  const swept = growth.length === 0 ? [] : sweptIn(growth, last.time, time);
  return last.solids + sumOf(swept);
}

export function lastlyOf(history: History, id: number, until: number): Planet {
  const { since, growth, marks } = history;
  const seat =
    until <= since && growth.length > 0
      ? { ...gatheredAt(growth, until), tilt: 0 }
      : seatAt(history, until);
  return {
    id,
    solids: solidsAt(history, until),
    gas: (marks.at(-1) ?? history).gas,
    gathered: bandsOf(history, until),
    seeds: 1,
    orbit: seat.orbit,
    stretch: seat.stretch,
    tilt: seat.tilt,
  };
}

export const doomedOf = ({ bodies }: { bodies: Body[] }): Body[] =>
  bodies.filter(({ doomed }) => doomed !== undefined);

export function doomedLast(bodies: Body[]): Body[] {
  const order = [...bodies].sort(
    (one, two) => Number(one.doomed !== undefined) - Number(two.doomed !== undefined),
  );
  const seats = new Map(order.map(({ id }, seat) => [id, seat]));
  const seated = (id: number) => seats.get(id) ?? 0;
  return order.map((body, id) => ({
    ...body,
    id,
    parent: body.parent === null ? null : seated(body.parent),
    shared: body.shared === null ? null : { ...body.shared, with: seated(body.shared.with) },
  }));
}
