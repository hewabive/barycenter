import assert from "node:assert/strict";
import { test } from "node:test";
import { spread } from "./spread.ts";
import { takenBy } from "./taken.ts";
import type { Mooned, Taken } from "./world.ts";

test("impacts leave rocky planets turning in hours, some with a large moon and none with a like one", async () => {
  const task = new URL("./world.ts", import.meta.url);
  const seeds = Array.from({ length: 100 }, (_, at) => at + 201);
  const more = await spread<Taken>(task, "takenOf", seeds, 3);
  const parts = [...(await takenBy()), ...more];
  const days = parts.flatMap((part) => part.days).sort((left, right) => left - right);
  const middle = days[Math.floor(days.length / 2)];
  const under = days.filter((day) => day < 8).length / days.length;
  assert.ok(days.length > 60 && middle > 2.5 && middle < 4, `${middle} of ${days.length}`);
  assert.ok(under > 0.75, `${under} turn in under 8 hours`);
  const heaviest = Math.max(...parts.map((part) => part.heaviest));
  assert.ok(heaviest > 0.01 && heaviest < 0.06, `${heaviest}`);
  const farther = Array.from({ length: 400 }, (_, at) => at + 301);
  const mooned = [...parts, ...(await spread<Mooned>(task, "moonedOf", farther, 3))];
  const all = (key: keyof Mooned) => mooned.reduce((total, part) => total + part[key], 0);
  const [earths, lunar] = [all("earths"), all("lunar")];
  assert.ok(earths > 80 && lunar > 0.02 * earths && lunar < 0.25 * earths, `${lunar} of ${earths}`);
  const [midway, theirs] = [all("midway"), all("midwayLunar")];
  assert.ok(theirs > midway / 45 && theirs < midway / 4, `${theirs} of ${midway} at 0.5 to 4 AU`);
});
