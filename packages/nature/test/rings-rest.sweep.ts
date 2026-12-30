import { test } from "node:test";
import { nestedThrough, REST } from "./nested.ts";

test("a moon holds the moon it has, and none keeps one for longer than its tide allows from the farthest it could rest, wherever a hundred systems have one: Barnes and O'Brien 2002, moon-tides.md: the rest of the seeds", () =>
  nestedThrough(REST));
