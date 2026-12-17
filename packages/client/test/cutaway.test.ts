import assert from "node:assert/strict";
import { test } from "node:test";
import type { Form, Section, Stuff, Zone } from "@barycenter/nature";
import { Color } from "three";
import { notesOf } from "../src/cutaway.ts";

const RADIUS = 1.73e7;

const wrappedSection = (rock: [form: Form, outer: number][]): Section => {
  const laid: [Stuff, Form | null, number, boolean][] = [
    ["iron", "alloy", 0.402, false],
    ...rock.map(([form, outer]): [Stuff, Form, number, boolean] => ["rock", form, outer, false]),
    ["water", "water", rock[rock.length - 1][1] + 0.001, true],
    ["gas", "stirred", 0.9, true],
    ["gas", "still", 1, true],
  ];
  const zones = laid.map(([stuff, form, outer, fluid], at): Zone => {
    const inner = at === 0 ? 0 : laid[at - 1][2];
    return {
      stuff,
      form,
      inner: inner * RADIUS,
      outer: outer * RADIUS,
      solid: !fluid,
      stirred: fluid && form !== "still",
      pressure: 5e11 * (1 - outer) ** 2,
      heat: 9000 - 8000 * inner,
      top: 9000 - 8000 * outer,
    };
  });
  return { radius: RADIUS, zones, fires: [] };
};

const rockNotes = (section: Section) =>
  notesOf(section, true, new Color(0.6, 0.5, 0.4), false).filter(({ detail }) =>
    detail[0].startsWith("rock"),
  );

test("under gas each form of rock is a band with a note of its own, and rock of one form is a rock core", () => {
  const three = wrappedSection([
    ["lower", 0.728],
    ["transition", 0.74],
    ["upper", 0.757],
  ]);
  const notes = notesOf(three, true, new Color(0.6, 0.5, 0.4), false);
  assert.equal(notes.length, three.zones.length);
  const rock = rockNotes(three);
  assert.deepEqual(
    rock.map(({ title }) => title),
    ["Upper mantle", "Transition zone", "Lower mantle"],
  );
  const bands = three.zones.filter(({ stuff }) => stuff === "rock").reverse();
  rock.forEach(({ reach, title }, at) => {
    const { inner, outer } = bands[at];
    assert.ok(reach > inner / RADIUS && reach < outer / RADIUS, `${title} at ${reach}`);
  });
  assert.equal(new Set(rock.map(({ tint }) => tint)).size, 3);
  const one = wrappedSection([["lower", 0.757]]);
  assert.equal(notesOf(one, true, new Color(0.6, 0.5, 0.4), false).length, one.zones.length);
  assert.deepEqual(
    rockNotes(one).map(({ title }) => title),
    ["Rock core"],
  );
});
