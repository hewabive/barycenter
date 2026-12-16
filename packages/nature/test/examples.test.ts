import assert from "node:assert/strict";
import { test } from "node:test";
import { staleOf } from "../bin/examples.ts";
import { keptNow } from "./examples.ts";

test("the examples are those the picks find in the code as it stands", () => {
  assert.deepEqual(staleOf(keptNow()), [], "run pnpm examples --write");
});
