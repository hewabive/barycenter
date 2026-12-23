import assert from "node:assert/strict";
import { test } from "node:test";
import { createGrader, GRADES, qualityNamed } from "../src/grade.ts";

const run = (grader: ReturnType<typeof createGrader>, gap: number, frames: number) => {
  for (let frame = 0; frame < frames; frame++) {
    grader.note(gap);
  }
  return grader.grade(false).name;
};

test("late frames bring the grade down step by step, and no lower than the lowest", () => {
  const grader = createGrader();
  assert.equal(run(grader, 13, 600), "high");
  assert.equal(run(grader, 40, 12), "medium");
  assert.equal(run(grader, 40, 12), "low");
  assert.equal(run(grader, 40, 120), "low");
});

test("a card that takes long over each frame is helped within a few of them", () => {
  assert.equal(run(createGrader(), 500, 6), "medium");
  assert.equal(run(createGrader(), 500, 12), "low");
});

test("a calm spell brings it back up", () => {
  const grader = createGrader();
  run(grader, 40, 12);
  assert.equal(run(grader, 13, 228), "medium");
  assert.equal(run(grader, 13, 12), "high");
  assert.equal(run(grader, 13, 600), "high");
});

test("a grade the card cannot keep is tried ever more seldom", () => {
  const grader = createGrader();
  let tried = 0;
  let seen = "high";
  for (let frame = 0; frame < 12000; frame++) {
    const { name } = grader.grade(false);
    tried += name === "high" && seen !== "high" ? 1 : 0;
    seen = name;
    grader.note(name === "high" ? 30 : 13);
  }
  assert.ok(tried >= 3 && tried <= 6, `${tried}`);
});

test("halts and hitches do not count as late frames", () => {
  const grader = createGrader();
  for (let turn = 0; turn < 40; turn++) {
    run(grader, 14, 10);
    grader.note(2000);
    run(grader, 14, 10);
    run(grader, 200, 2);
  }
  assert.equal(grader.grade(false).name, "high");
});

test("a still picture is drawn at the highest grade, and a chosen grade is kept", () => {
  const grader = createGrader();
  run(grader, 40, 24);
  assert.equal(grader.grade(true).name, "high");
  for (const { name } of GRADES) {
    grader.quality = name;
    assert.equal(run(grader, 40, 120), name);
    assert.equal(grader.grade(true).name, name);
  }
});

test("a name the page does not know is taken as auto", () => {
  assert.equal(qualityNamed("low"), "low");
  assert.equal(qualityNamed("ultra"), "auto");
  assert.equal(qualityNamed(null), "auto");
});
