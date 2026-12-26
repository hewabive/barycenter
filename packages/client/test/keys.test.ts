import assert from "node:assert/strict";
import { test } from "node:test";
import { deedOf } from "../src/keys.ts";

const press = (code: string, more = {}) => ({
  code,
  ctrlKey: false,
  altKey: false,
  metaKey: false,
  ...more,
});
const held = (tag: string, type = "") => ({ tag, type });

test("a key does its deed by its place, whatever the keyboard writes with it", () => {
  assert.equal(deedOf(press("Space"), null), "pace");
  assert.equal(deedOf(press("KeyH"), null), "bare");
  assert.equal(deedOf(press("KeyF"), null), "frames");
  assert.equal(deedOf(press("Comma"), null), "slower");
  assert.equal(deedOf(press("Period"), null), "faster");
  assert.equal(deedOf(press("Digit0"), null), "zero");
  assert.equal(deedOf(press("Digit0"), held("INPUT", "number")), null);
  assert.equal(deedOf(press("Escape"), null), "out");
  assert.equal(deedOf(press("Enter"), null), "settle");
  assert.equal(deedOf(press("ArrowUp"), null), "before");
  assert.equal(deedOf(press("ArrowLeft"), null), "fold");
  assert.equal(deedOf(press("KeyQ"), null), null);
});

test("a key pressed with another is left to the browser", () => {
  for (const more of [{ ctrlKey: true }, { altKey: true }, { metaKey: true }]) {
    assert.equal(deedOf(press("KeyH", more), null), null);
  }
});

test("a field that takes the key keeps it", () => {
  assert.equal(deedOf(press("Space"), held("INPUT", "number")), null);
  assert.equal(deedOf(press("ArrowDown"), held("SELECT")), null);
  assert.equal(deedOf(press("Space"), held("BUTTON")), null);
  assert.equal(deedOf(press("Enter"), held("BUTTON")), null);
  assert.equal(deedOf(press("Enter"), held("INPUT", "number")), null);
  assert.equal(deedOf(press("ArrowLeft"), held("INPUT", "range")), null);
  assert.equal(deedOf(press("Space"), held("INPUT", "range")), "pace");
  assert.equal(deedOf(press("ArrowLeft"), held("BUTTON")), "fold");
  assert.equal(deedOf(press("Escape"), held("INPUT", "number")), "out");
});
