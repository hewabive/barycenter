import assert from "node:assert/strict";
import { test } from "node:test";
import { GIGAYEAR, solarSurvey, surveySystem } from "@barycenter/nature";
import { fatesOf } from "../src/fate.ts";
import {
  type Chronicle,
  chroniclesOf,
  historyOf,
  latitudesOf,
  type Unkept,
} from "../src/records.ts";
import { scaleOf, stepsOf } from "../src/scales.ts";

const sun = solarSurvey("R0", {});
const earth = sun.bodies.find((body) => body.name === "Earth");
const wet = surveySystem(65, { star: null, age: null, layout: "empirical" });
const living = wet.bodies.find((body) => body.physics.biota?.since);

const whole = (chronicle: Chronicle) => {
  const { places, edges, plots, told, events, ticks, rest } = chronicle;
  assert.equal(edges.length, places.length + 1);
  assert.ok(rest < places.length);
  assert.equal(told.length, places.length);
  for (const [at, place] of places.entries()) {
    assert.ok(place >= -1e-9 && place <= 1 + 1e-9);
    assert.ok(at === 0 || place >= places[at - 1]);
    assert.ok(place >= edges[at] - 1e-9 && place <= edges[at + 1] + 1e-9);
  }
  for (const { at } of [...events, ...ticks]) {
    assert.ok(at >= -1e-9 && at <= 1 + 1e-9);
  }
  for (const { name, told: lines, drawn } of plots) {
    assert.equal(lines.length, places.length, name);
    assert.doesNotMatch(lines.join(), /NaN|undefined|Infinity/, name);
    if (drawn.kind === "stack") {
      for (const at of places.keys()) {
        const sum = drawn.runs.reduce((all, { values }) => all + values[at], 0);
        assert.ok(sum < 1.001, `${name} ${sum}`);
        assert.ok(!name.startsWith("Ground") || sum > 0.98, `${name} ${sum}`);
      }
    }
  }
};

test("the history of a world and its bands by latitude are whole records", () => {
  assert.ok(living);
  const history = historyOf(living.physics, null);
  const latitudes = latitudesOf(living.physics);
  assert.ok(history && latitudes);
  whole(history);
  whole(latitudes);
  assert.ok(history.held && !latitudes.held);
  assert.match(history.told[history.rest], /^now, at /);
  assert.ok(history.events.some(({ name }) => name.startsWith("life began")));
  assert.equal(latitudes.told[0], "85 to 90° south");
});

const kept = (record: Chronicle | Unkept): record is Chronicle => !("why" in record);

test("time runs evenly from birth, or by tens", () => {
  assert.ok(living);
  const even = historyOf(living.physics, null, { line: "even", later: null });
  const tens = historyOf(living.physics, null);
  assert.ok(even?.clock && tens?.clock);
  whole(even);
  assert.deepEqual([even.ticks[0].at, even.ticks[0].name], [0, "birth"]);
  const middle = even.clock.timeAt(0.5);
  assert.ok(Math.abs(middle / living.physics.age - 0.5) < 1e-3);
  assert.ok(tens.clock.placeOf(middle) > 0.9);
  for (const clock of [even.clock, tens.clock]) {
    assert.ok(Math.abs(clock.timeAt(clock.placeOf(middle)) / middle - 1) < 1e-9);
  }
});

test("a history told on past the age read is that of the greater age", () => {
  const read = (age: number) => {
    const { bodies } = surveySystem(65, { star: null, age, layout: "empirical" });
    return bodies.find(({ name }) => name === living?.name)?.physics;
  };
  const [young, old] = [read(3 * GIGAYEAR), read(8 * GIGAYEAR)];
  assert.ok(young && old);
  const told = historyOf(young, null, {
    line: "tenfold",
    later: { physics: old, host: null, gone: true },
  });
  const direct = historyOf(old, null);
  assert.ok(told?.clock && direct);
  whole(told);
  assert.equal(told.places.length, direct.places.length + 1);
  assert.equal(told.clock.now, young.age);
  assert.match(told.told[told.rest], /^now, at 3 billion years$/);
  assert.equal(told.events.at(-1)?.name, "it is gone soon after");
  const own = historyOf(young, null)?.events.map(({ name }) => name) ?? [];
  assert.ok(own.length > 0);
  for (const name of own) {
    assert.ok(told.events.some((event) => event.name === name));
  }
});

test("dry and frozen worlds have whole records too, and what lacks one tells why", () => {
  const mars = sun.bodies.filter(({ name }) => name === "Mars" || name === "Jupiter");
  const records = [...wet.bodies.slice(1), ...mars].flatMap(({ physics }) =>
    chroniclesOf(physics, null, null),
  );
  assert.ok(records.filter(kept).length > 5);
  records.filter(kept).forEach(whole);
  for (const record of records) {
    assert.ok(kept(record) || record.why.length > 20);
  }
});

test("a world from beyond the frost line has the history of its heat alone", () => {
  const icy = wet.bodies.filter(({ physics }) => physics.vent === undefined && physics.rock > 0);
  const histories = icy.flatMap(({ physics }) => historyOf(physics, null) ?? []);
  assert.ok(histories.length > 0);
  for (const history of histories) {
    whole(history);
    assert.equal(history.plots[0].name, "Heat from within");
    assert.match(history.note ?? "", /beyond the frost line/);
  }
});

test("the past of the Solar System is held out and its latitudes are shown", () => {
  assert.ok(earth);
  const [history, latitudes] = chroniclesOf(earth.physics, null, "R0");
  assert.ok(!kept(history) && kept(latitudes));
  assert.match(history.why, /held out/);
});

test("a scale takes round steps, and one of tens stays close about its values", () => {
  assert.deepEqual(stepsOf(0, 310), [0, 100, 200, 300]);
  assert.deepEqual(stepsOf(202, 286), [220, 240, 260, 280]);
  const runs = [{ name: "", tint: "D" as const, values: [1300, 300, 299, 298, 297, 296] }];
  const even = scaleOf({ kind: "line", scale: "even", runs });
  assert.ok(even.low === 0 && even.high > 1300);
  const tenfold = scaleOf({ kind: "line", scale: "tenfold", runs });
  assert.deepEqual([tenfold.low, tenfold.high, tenfold.ticks], [200, 2000, [200, 500, 1000, 2000]]);
  const wide = [{ name: "", tint: "D" as const, values: [3e-3, 40, 0, Number.NaN, 7e5] }];
  assert.deepEqual(
    scaleOf({ kind: "line", scale: "tenfold", runs: wide }).ticks,
    [1e-2, 1, 1e2, 1e4, 1e6],
  );
});

test("the later life of a body is read once, or closed in on where it ends", () => {
  const asked: number[] = [];
  const until = (end: number) => (age: number) => {
    asked.push(age);
    return age <= end ? age : null;
  };
  assert.deepEqual([...fatesOf(until(20), 2, 13)], [{ found: 13, gone: false, sure: true }]);
  assert.equal(asked.length, 1);
  const fates = [...fatesOf(until(5), 2, 13)];
  const last = fates[fates.length - 1];
  assert.ok(last.sure && last.gone && last.found !== null);
  assert.ok(last.found <= 5 && last.found > 5 / 1.011);
  assert.ok(fates.slice(0, -1).every(({ sure }) => !sure));
  assert.deepEqual([...fatesOf(until(2), 2, 2.01)], [{ found: null, gone: true, sure: true }]);
});
