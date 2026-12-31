import { test } from "node:test";
import { CRADLES, heldCradles } from "./rings.ts";

test("a giant has a disk of its own while it takes gas, and a moon in it keeps its lane clear: the even seeds", () =>
  heldCradles(CRADLES.filter((seed) => seed % 2 === 0)));
