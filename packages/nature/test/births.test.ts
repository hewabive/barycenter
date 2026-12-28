import { test } from "node:test";
import { FIRST, heldBirths } from "./births.ts";

test("what a body was born with is the same at every age: the first of the seeds", () =>
  heldBirths(FIRST));
