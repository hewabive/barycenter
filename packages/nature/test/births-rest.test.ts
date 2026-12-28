import { test } from "node:test";
import { heldBirths, REST } from "./births.ts";

test("what a body was born with is the same at every age: the rest of the seeds", () =>
  heldBirths(REST));
