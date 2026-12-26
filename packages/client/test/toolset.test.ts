import assert from "node:assert/strict";
import { test } from "node:test";
import { type Layout, pressed, type Tool, toolsKept, toolsTold } from "../src/toolset.ts";

const after = (layout: Layout, start: Tool[], ...presses: Tool[]): Tool[] =>
  [
    ...presses.reduce<ReadonlySet<Tool>>(
      (open, tool) => pressed(open, tool, layout),
      new Set(start),
    ),
  ].sort();

test("on a wide screen each tool is shown and hidden by itself", () => {
  assert.deepEqual(after("wide", ["bodies", "facts", "time"], "bodies"), ["facts", "time"]);
  assert.deepEqual(after("wide", ["facts"], "time", "camera"), ["camera", "facts", "time"]);
});

test("on a phone one sheet and one card are open at a time", () => {
  assert.deepEqual(after("tall", [], "bodies", "time"), ["bodies", "time"]);
  assert.deepEqual(after("tall", ["bodies", "time"], "system"), ["system", "time"]);
  assert.deepEqual(after("tall", ["bodies", "time"], "camera"), ["bodies", "camera"]);
  assert.deepEqual(after("tall", ["bodies", "time"], "bodies", "time"), []);
});

test("the facts lie over the sheet and give it back when they close", () => {
  assert.deepEqual(after("tall", ["bodies"], "facts"), ["bodies", "facts"]);
  assert.deepEqual(after("tall", ["bodies"], "facts", "facts"), ["bodies"]);
  assert.deepEqual(after("tall", ["bodies"], "facts", "bodies"), ["bodies"]);
  assert.deepEqual(after("side", ["bodies"], "facts", "system"), ["system"]);
});

test("a card is called over the facts only where they cover the scene", () => {
  assert.deepEqual(after("tall", [], "facts", "time"), ["time"]);
  assert.deepEqual(after("tall", ["time"], "facts", "time"), ["time"]);
  assert.deepEqual(after("side", [], "facts", "time"), ["facts", "time"]);
});

test("the browser keeps what is open, on a phone without what hides the scene or changes it", () => {
  const open = new Set<Tool>(["system", "bodies", "facts", "time"]);
  assert.equal(toolsTold(open, "tall"), "bodies time");
  assert.deepEqual([...toolsKept(toolsTold(open, "wide"), "wide")], [...open]);
  assert.deepEqual([...toolsKept(null, "tall")], []);
  assert.deepEqual([...toolsKept("", "wide")], []);
  assert.deepEqual([...toolsKept("time nonsense", "tall")], ["time"]);
});
