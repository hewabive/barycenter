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
import { RUNS } from "../src/solar.ts";
import { createSystem } from "../src/stub.ts";

const earth = seenOf(createSystem(1).bodies[1].physics);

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

test("giants, Mercury, Mars and the Moon read by probes fall inside their rows", () => {
  const read = readerOf(RUNS.R0, 1);
  for (const id of ["J1", "J2", "J3", "J4", "H4", "A10", "A11", "M1"]) {
    for (const part of lineOf(id).parts) {
      inside(part, part.of(read), id);
    }
  }
});

test("held-out rows and the ages only they need are read only when sealed", () => {
  const sealed = chosenOf(CARD, true).map(({ id }) => id);
  assert.deepEqual(sealed, ["E19", "V6", "A5", "A6", "A8", "X1"]);
  const asked = (only: boolean) => {
    const seen = new Set<string>();
    const any: Reader = (body, ago = 0) => {
      seen.add(`${body} ${ago}`);
      return earth;
    };
    valuesOf(CARD, any, only);
    return seen;
  };
  const open = asked(false);
  const held = asked(true);
  for (const age of ["Earth 2700", "Mars 4000"]) {
    assert.ok(!open.has(age) && held.has(age), age);
  }
});
