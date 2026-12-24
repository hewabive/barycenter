import { ASTRONOMICAL_UNIT, SUN_GLOW, SUN_MASS, SUN_RADIUS } from "@barycenter/nature";
import { counted, figure, lengthOf, lived } from "./figures.ts";
import { type Doing, type Glimpse, HOLE, type StarLife } from "./glimpse.ts";
import { flameTint } from "./looks.ts";
import { type Chronicle, type Line, type Mark, type Plot, timedOf } from "./records.ts";

const TURNS: Record<string, string> = {
  young: "shrinks, no hydrogen burning yet",
  prime: "burns hydrogen in its core",
  climb: "hydrogen spent in its core",
  helium: "burns helium in its core",
  last: "helium spent in its core",
  ember: "a white dwarf is left",
  pulsar: "a neutron star is left",
  [HOLE]: "a black hole is left",
};
const HOLE_TINT = 0x2a3142;
const WIDE = 0.1 * ASTRONOMICAL_UNIT;
const SMALL = 0.03 * SUN_RADIUS;
const MASS_MOVED = 1.01;
const NAMED_MOST = 2;
const DIGITS = 5;

const suns = (value: number) => counted(value, "sun");
const sizeTold = (radius: number) =>
  radius < SMALL
    ? lengthOf(radius)
    : `${suns(radius / SUN_RADIUS)}${radius > WIDE ? `, ${lengthOf(radius)}` : ""}`;

const listed = (names: string[]) =>
  names.length > NAMED_MOST ? `${names[0]} and ${names.length - 1} more` : names.join(" and ");

const passedOf = ({ kind, who }: Doing) =>
  kind === "gave"
    ? `gives gas to ${who}`
    : kind === "took"
      ? `takes gas from ${who}`
      : `throws off its envelope, ${who} inside it`;

function doneOf(doings: Doing[], turns: Mark[]): Mark[] {
  const stageAt = (time: number) => turns.findLastIndex(({ at }) => at <= time);
  return doings
    .filter(({ who }) => who !== null)
    .map((doing) => {
      if (doing.kind !== "swallowed") {
        return { at: doing.at, name: passedOf(doing) };
      }
      const together = doings.filter(
        ({ kind, at }) => kind === "swallowed" && stageAt(at) === stageAt(doing.at),
      );
      return {
        at: doing.at,
        name:
          together[0] === doing ? `swallows ${listed(together.map(({ who }) => `${who}`))}` : "",
      };
    });
}

export function starHistoryOf(
  { glimpses, doings, gone }: StarLife,
  own: Glimpse,
  line: Line,
  whole: boolean,
): Chronicle {
  const past = [
    ...glimpses.filter(({ age }) => age < own.age),
    own,
    ...(whole ? glimpses.filter(({ age }) => age > own.age) : []),
  ];
  const turns: Mark[] = past
    .filter(({ stage }, at) => stage !== past[at - 1]?.stage)
    .map(({ age, stage }) => ({ at: age, name: TURNS[stage] ?? `a ${stage}` }));
  const ages = past.map(({ age }) => age);
  const timed = timedOf(
    { line, gone: whole && gone },
    ages,
    own.age,
    [...turns, ...doneOf(doings, turns)],
    [...turns.map(({ at }) => at), ages[ages.length - 1]],
  );
  const places = ages.map(timed.clock.placeOf);
  const dark = past.map(({ stage, glow }) => stage === HOLE || glow <= 0);
  const drawn = (
    name: string,
    values: number[],
    tint: Extract<Plot["drawn"], { kind: "line" }>["runs"][0]["tint"],
    told: (value: number) => string,
    unit = told,
  ): Plot => ({
    name,
    drawn: {
      kind: "line",
      scale: "tenfold",
      runs: [{ name, tint, values: values.map((value, at) => (dark[at] ? Number.NaN : value)) }],
    },
    told: values.map((value) => (value > 0 ? told(value) : "none")),
    unit,
  });
  const masses = past.map(({ mass }) => mass / SUN_MASS);
  const moved = Math.max(...masses) > MASS_MOVED * Math.min(...masses);
  return {
    ...timed,
    places,
    edges: [
      places[0],
      ...places.slice(1).map((place, at) => (places[at] + place) / 2),
      places[places.length - 1],
    ],
    held: false,
    told: past.map(({ age, kind }) =>
      age === own.age
        ? `now, at ${lived(age, DIGITS)}: ${kind}`
        : `at ${lived(age, DIGITS)}: ${kind}`,
    ),
    plots: [
      {
        name: "Kind",
        drawn: {
          kind: "blocks",
          tints: past.map(({ heat, stage }) => (stage === HOLE ? HOLE_TINT : flameTint(heat))),
          names: [],
        },
        told: past.map(({ kind }) => kind),
        unit: figure,
      },
      drawn(
        "Temperature",
        past.map(({ heat }) => heat),
        "D",
        (value) => `${figure(value)} K`,
      ),
      drawn(
        "Light",
        past.map(({ glow }) => glow / SUN_GLOW),
        "BSh",
        suns,
      ),
      drawn(
        "Radius",
        past.map(({ radius }) => radius / SUN_RADIUS),
        "nitrogen",
        (value) => sizeTold(value * SUN_RADIUS),
        suns,
      ),
      ...(moved ? [drawn("Mass", masses, "rock", suns)] : []),
    ],
  };
}
