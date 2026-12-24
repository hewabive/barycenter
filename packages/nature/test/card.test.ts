import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CARD,
  columnOf,
  type Line,
  outsideOf,
  type Part,
  type Reader,
  readerOf,
  seenOf,
} from "../solar/card.ts";
import { chosenOf, valuesOf } from "../solar/score.ts";
import { EARTH_RADIUS, HOUR, heldHeat, YEAR } from "../src/physics.ts";
import { LIFE_AGO, laidRun, MEGAYEAR, SOLAR_NOW } from "../src/runs.ts";
import { RUNS } from "../src/solar.ts";
import { createSystem } from "../src/stub.ts";
import { GASES, type Surface } from "../src/types.ts";

const stubbed = createSystem(1).bodies[1].physics;
const earth = seenOf(stubbed);
const paired = seenOf(stubbed, () => ({
  orbit: 3.8e8,
  month: 2.4e6,
  day: 8.6e4,
  caught: [],
  orbitAgo: () => 3.8e8,
}));

const stub: Reader = (body, ago = 0) => {
  if (body !== "Earth" || ago !== 0) {
    throw new Error(`Only the Earth of now is a stub, not ${body} ${ago} million years ago.`);
  }
  return earth;
};

function lineOf(id: string): Line {
  const line = CARD.find((row) => row.id === id);
  assert.ok(line, `no row ${id}`);
  return line;
}

function inside(part: Part, value: number, label: string): void {
  const { least, most } = part;
  assert.ok(
    value >= (least ?? Number.NEGATIVE_INFINITY) && value <= (most ?? Number.POSITIVE_INFINITY),
    `${label} ${part.measure} ${value}`,
  );
}

test("the readers of the card give the stub Earth its known values within the card's bounds", () => {
  for (const id of ["E4", "E5", "E6", "E7", "E8", "E9", "E25", "E26"]) {
    for (const part of lineOf(id).parts.filter(({ body }) => body === "Earth")) {
      inside(part, part.of(stub), id);
    }
  }
  const [ocean, land, power, mantle, core] = ["E4", "E5", "E6", "E7", "E8"].map((id) =>
    lineOf(id).parts[0].of(stub),
  );
  assert.ok(Math.abs(ocean - 1) < 0.01 && Math.abs(land - 0.29) < 0.01, `${ocean} ${land}`);
  assert.ok(Math.abs(power - 37) < 2 && Math.abs(mantle - 1622) < 10, `${power} ${mantle}`);
  assert.ok(Math.abs(core / 1221 - 1) < 0.05, `inner core ${core}`);
  const column = columnOf(earth.physics, outsideOf(earth.physics));
  assert.ok(Math.abs(column / 2745 - 1) < 0.01, `ocean column ${column}`);
});

test("giants, Mercury, Mars and the Moon of a run fall inside their rows", () => {
  const read = readerOf(RUNS.R0, 1);
  for (const id of ["J1", "J2", "J3", "J4", "H4", "A10", "A11", "M1"]) {
    for (const part of lineOf(id).parts) {
      inside(part, part.of(read), id);
    }
  }
});

test("the first oxygen of a living Earth is read from the start of its life, not from the magma ocean before it", () => {
  const breathed = GASES.map((gas) => (gas === "oxygen" ? 1 : 0));
  const choked = GASES.map((gas) => (gas === "nitrogen" ? 1 : 0));
  const stepAt = (ago: number, gases: number[]) =>
    ({ since: SOLAR_NOW - ago * MEGAYEAR, gases }) as Surface;
  const [first] = lineOf("E33").parts;
  const readFrom = (past: Surface[]) => {
    const vent = { carbon: 0, held: 0, redox: 0, redoxNow: 0, ferric: 0, past };
    return first.of(() => seenOf({ ...stubbed, vent }));
  };
  const ocean = stepAt(LIFE_AGO + 700, breathed);
  const before = stepAt(LIFE_AGO - 700, choked);
  assert.ok(Math.abs(readFrom([ocean, before, stepAt(2400, breathed)]) - 2.4) < 1e-9);
  assert.ok(Number.isNaN(readFrom([ocean, before])));
});

test("the share of the Sun's light a body sends back is what it does not give off as heat", () => {
  const [albedo] = lineOf("V11").parts;
  const radiant = heldHeat((1361 * (1 - 0.3)) / 4);
  const seen = seenOf({ ...stubbed, light: 1361, radiant });
  assert.ok(Math.abs(albedo.of(() => seen) - 0.3) < 1e-9);
});

test("the day of the Earth and the Moon on its path read what the run laid whole gives", () => {
  const read = readerOf(RUNS.R0, 1);
  const [day, reach, moving, held] = ["E10", "E11", "E12", "M6"].map((id) => {
    const [only] = lineOf(id).parts;
    return only.of(read);
  });
  const { bodies, orbitThen } = laidRun(RUNS.R0, SOLAR_NOW, 1);
  const { Earth: planet, Moon: moon } = bodies;
  assert.ok(planet !== undefined && moon !== undefined);
  const orbitAgo = (years: number) => orbitThen("Moon", SOLAR_NOW - years * YEAR) ?? Number.NaN;
  const near = (value: number, wanted: number, within: number, label: string) =>
    assert.ok(Math.abs(value / wanted - 1) < within, label);
  near(day, planet.day / HOUR, 1e-12, "the day of the Earth");
  near(reach, orbitAgo(0) / EARTH_RADIUS, 1e-12, "the distance of the path");
  near(reach, moon.orbit / EARTH_RADIUS, 1e-4, "the distance of the body");
  near(moving, orbitAgo(0) - orbitAgo(1000), 1e-9, "the moving out of the path");
  near(held, moon.day / moon.year, 1e-12, "the day of the Moon over its month");
  assert.ok(moving > 0 && Math.abs(held - 1) < 1e-3, "outward and held");
});

test("held-out rows and the ages only they need are read only when sealed", () => {
  const sealed = chosenOf(CARD, true).map(({ id }) => id);
  const moons = ["E13", "E14", "E15", "E16", "E17", "E18"];
  assert.deepEqual(sealed, [...moons, "E19", "V6", "A5", "A6", "A8", "J7", "S6", "X1"]);
  const asked = (only: boolean) => {
    const seen = new Set<string>();
    const any: Reader = (body, ago = 0) => {
      seen.add(`${body} ${ago}`);
      return paired;
    };
    valuesOf(CARD, any, only);
    return seen;
  };
  const open = asked(false);
  const held = asked(true);
  const ages = ["Earth 1400", "Moon 1400", "Earth 2460", "Moon 2460", "Moon 3200", "Moon 4350"];
  for (const age of [...ages, "Earth 2700", "Mars 4000"]) {
    assert.ok(!open.has(age) && held.has(age), age);
  }
});
