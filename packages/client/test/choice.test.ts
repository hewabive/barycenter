import assert from "node:assert/strict";
import { test } from "node:test";
import { address, type Choice, choiceOf } from "../src/choice.ts";
import { type Shot, shotOf, shotQuery } from "../src/shot.ts";

const CHOICE: Choice = {
  seed: 1234,
  star: 0.8,
  age: 2.5,
  real: true,
  detail: 8,
  layout: "empirical",
  run: null,
};

test("a link read back gives the choice it was made of, its layout among it", () => {
  const shot: Shot = { focus: "Kemis b", camera: [1, 2, 3], tick: 10, weather: 4, cut: false };
  const link = `${address(CHOICE)}&${shotQuery(shot)}`;
  assert.match(link, /[?&]layout=empirical(&|$)/);
  assert.deepEqual(choiceOf(link), CHOICE);
  assert.deepEqual(shotOf(link), shot);
});

test("a link leaves out the process layout, and an address without one or with another is laid by processes", () => {
  const made: Choice = { ...CHOICE, layout: "process" };
  assert.doesNotMatch(address(made), /layout/);
  assert.deepEqual(choiceOf(address(made)), made);
  assert.equal(choiceOf("?seed=4").layout, "process");
  assert.equal(choiceOf("?seed=4&layout=drawn").layout, "process");
});

test("the Solar System takes no layout", () => {
  const solar: Choice = { ...CHOICE, star: null, age: null, run: "R2" };
  assert.doesNotMatch(address(solar), /layout/);
  assert.equal(choiceOf("?system=sun&run=R2&layout=empirical").layout, "process");
});
