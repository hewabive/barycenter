import { test } from "node:test";
import { spread } from "./spread.ts";

test("a moon holds the moon it has, and none keeps one for longer than its tide allows from the farthest it could rest, wherever a hundred systems have one: Barnes and O'Brien 2002, moon-tides.md", async () => {
  const seeds = Array.from({ length: 100 }, (_, at) => at + 1);
  await spread<void>(new URL("./rings.ts", import.meta.url), "heldNested", seeds, 3);
});
