import {
  type Body,
  classOf,
  type GivenSystem,
  type Physics,
  type Sketch,
  starborn,
  withinOf,
} from "@barycenter/nature";

export interface Glimpse {
  age: number;
  mass: number;
  radius: number;
  glow: number;
  heat: number;
  kind: string;
  stage: string;
}

export interface Doing {
  kind: "swallowed" | "gave" | "took" | "shed";
  at: number;
  who: string | null;
}

export interface StarLife {
  name: string;
  glimpses: Glimpse[];
  doings: Doing[];
  gone: boolean;
}

export const HOLE = "black hole";
const LEFT: string[] = ["ember", "pulsar", HOLE];
const HEAT_STEP = 0.02;
const RADIUS_STEP = 0.05;
const GLOW_STEP = 0.1;
const MASS_STEP = 0.01;
const TURN = 100;

export function glimpseOf(physics: Physics): Glimpse {
  const { age, mass, radius, glow, heat } = physics;
  const kind = classOf(physics);
  return {
    age,
    mass,
    radius,
    glow,
    heat,
    kind,
    stage: kind.startsWith("brown dwarf") ? kind : (withinOf(physics)?.stage ?? HOLE),
  };
}

const leap = (from: number, to: number, step: number) =>
  from > 0 && to > 0 ? Math.abs(Math.log10(to / from)) / step : from === to ? 0 : TURN;

export function apartOf(left: Glimpse | undefined, right: Glimpse | undefined): number {
  if (left === undefined || right === undefined) {
    return left === right ? 0 : TURN;
  }
  return Math.max(
    left.stage === right.stage ? 0 : TURN,
    leap(left.heat, right.heat, HEAT_STEP),
    leap(left.radius, right.radius, RADIUS_STEP),
    leap(left.glow, right.glow, GLOW_STEP),
    leap(left.mass, right.mass, MASS_STEP),
  );
}

export const leftAt = (glimpses: Glimpse[]): number | undefined =>
  glimpses.find(({ stage }) => LEFT.includes(stage))?.age;

const doingsIn = ({ swallowed, passages, physics }: Body): Doing[] => [
  ...swallowed
    .filter(({ of }) => of === null)
    .map(
      ({ name, since }): Doing => ({
        kind: "swallowed",
        at: physics.age - since,
        who: name,
      }),
    ),
  ...passages.map(({ kind, from, with: who }): Doing => ({ kind, at: from, who })),
];

export function doingsOf(readings: Body[]): Doing[] {
  const known = new Map<string, Doing>();
  for (const doing of readings.flatMap(doingsIn)) {
    const key = doing.kind === "swallowed" ? `${doing.who}` : `${doing.kind} ${doing.at}`;
    known.set(key, known.get(key) ?? doing);
  }
  return [...known.values()].sort((left, right) => left.at - right.at);
}

export const starsOf = ({ bodies }: Sketch): Body[] =>
  bodies.filter(({ physics }) => starborn(physics));

export const emptied = (told: GivenSystem): GivenSystem => ({
  ...told,
  zones: told.zones.map((zone) => ({ ...zone, planets: [], belts: [], belted: [] })),
});
