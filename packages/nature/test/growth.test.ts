import assert from "node:assert/strict";
import { test } from "node:test";
import {
  climbBy,
  climbOf,
  fedUntil,
  type Growth,
  gasWith,
  type Level,
  levelsBy,
  paceAt,
  shareAt,
  standingShare,
  timeOf,
} from "../src/growth.ts";
import { gainedIn } from "../src/layout.ts";
import { YEAR } from "../src/physics.ts";

const MILLION = 1e6 * YEAR;
const DISK = 2 * MILLION;

const held = [
  { time: DISK, solids: 1.7, gas: 0.012 },
  { time: 9 * MILLION, solids: 2.9, gas: 0.013 },
  { time: 40 * MILLION, solids: 5, gas: 0.031 },
];

const growthOf = (levels: Level[]): Growth => ({
  done: levels[levels.length - 1].time,
  cubed: true,
  levels,
});

const close = (one: number, other: number, room = 1e-12) => Math.abs(one / other - 1) < room;

test("a merged planet holds at each merger what its parts brought, and no gas comes to it after its disk but with a part: gathering.md", () => {
  const planet = { solids: 5, gas: 0.031 };
  const whole = planet.solids + planet.gas;
  const growth = growthOf(levelsBy(held, planet));
  assert.equal(growth.done, 40 * MILLION);
  for (const { time, solids, gas } of held) {
    for (const later of [time, 1.5 * time]) {
      const share = shareAt(growth, later);
      const holds = whole * share * gasWith(planet.gas / whole, growth, share);
      assert.ok(close(whole * share, solids + gas), `${later} ${whole * share}`);
      assert.ok(close(holds, gas), `${later} ${holds}`);
      assert.equal(paceAt(growth, later), 0);
    }
  }
  assert.equal(shareAt(growth, growth.done), 1);
  assert.equal(gasWith(planet.gas / whole, growth, 1), planet.gas / whole);
});

test("the gas a planet lost since is taken alike from all its parts, and its solids stand: gathering.md", () => {
  const planet = { solids: 5, gas: 0.004 };
  const whole = planet.solids + planet.gas;
  const growth = growthOf(levelsBy(held, planet));
  for (const { time, solids, gas } of held) {
    const share = shareAt(growth, time);
    const holds = whole * share * gasWith(planet.gas / whole, growth, share);
    assert.ok(close(holds, (gas * planet.gas) / 0.031), `${time} ${holds}`);
    assert.ok(close(whole * share - holds, solids), `${time} ${whole * share - holds}`);
  }
});

test("a planet takes its gas as its envelope cools, by the power 0.4 of the time and 1.7 of the mass of its core, and past half its solids once these are gathered: gathering.md", () => {
  const growth: Growth = { done: DISK, cubed: true };
  const ratioOf = (gas: number) => gas / (1 - gas);
  for (const gas of [1e-5, 0.002, 0.05, 0.3]) {
    for (const part of [0.1, 0.4, 0.8]) {
      const now = gasWith(gas, growth, shareAt(growth, part * DISK));
      const core = Math.min(1, (part ** 3 * (1 - now)) / (1 - gas));
      const cooled = part ** 0.4 * core ** 1.7 * ratioOf(gas);
      assert.ok(close(ratioOf(now), cooled, 1e-9), `${gas} ${part} ${ratioOf(now)}`);
    }
  }
  const giant = 0.95;
  for (const final of [0.002, 0.2, 0.34, 0.6, giant]) {
    let [solids, ratio, last] = [0, 0, 0];
    for (let part = 0.01; part < 1; part += 0.01) {
      const share = shareAt(growth, part * DISK);
      const gas = gasWith(final, growth, share);
      const dry = share * (1 - gas);
      const full = 1 - final;
      assert.ok(
        dry >= solids * (1 - 1e-12) && dry <= full * (1 + 1e-12),
        `${final} ${part} ${dry}`,
      );
      assert.ok(ratioOf(gas) >= ratio && share * gas >= last, `${final} ${part} ${gas}`);
      const least = Math.min(0.5, ratioOf(final)) * part ** 0.4 * (dry / full) ** 1.7;
      assert.ok(ratioOf(gas) >= least * (1 - 1e-9), `${final} ${part} ${gas}`);
      [solids, ratio, last] = [dry, ratioOf(gas), share * gas];
    }
  }
  assert.equal(gasWith(giant, growth, 0), 0);
  assert.equal(gasWith(1, growth, 0.3), 1);
  assert.equal(gasWith(0, growth, 0.3), 0);
});

test("the time a share is reached and the share at that time answer each other: gathering.md", () => {
  const growth = growthOf(levelsBy(held, { solids: 5, gas: 0.031 }));
  const [first, second] = growth.levels ?? [];
  for (const share of [0.05, 0.2, first.mass]) {
    assert.ok(close(shareAt(growth, timeOf(growth, share)), share), `${share}`);
    assert.equal(standingShare(growth, share), share);
  }
  const between = (first.mass + second.mass) / 2;
  assert.equal(timeOf(growth, between), second.time);
  assert.equal(standingShare(growth, between), first.mass);
  assert.equal(timeOf(growth, 1), growth.done);
  let gathered = 0;
  const parts = 2000;
  for (let step = 0; step < parts; step++) {
    gathered += (paceAt(growth, ((step + 0.5) / parts) * DISK) * DISK) / parts;
  }
  assert.ok(close(gathered, first.mass, 1e-6), `${gathered} of ${first.mass}`);
});

const gathered = [
  { time: 0, solids: 0.02, gas: 0 },
  { time: 0.2 * MILLION, solids: 0.6, gas: 1e-4 },
  { time: 0.5 * MILLION, solids: 0.9, gas: 2e-3 },
  { time: 0.5 * MILLION, solids: 1.3, gas: 2e-3 },
  { time: DISK, solids: 1.7, gas: 0.012 },
];

const climbing = (planet: { solids: number; gas: number }): Growth => {
  const levels = levelsBy(held, planet);
  const climb = climbOf(gathered, levels[0], planet.gas / (planet.solids + planet.gas));
  return { ...growthOf(levels), climb };
};

test("while its disk lasts a planet weighs what its record says it had gathered, and holds the gas of that hour: gathering.md", () => {
  for (const planet of [
    { solids: 5, gas: 0.031 },
    { solids: 5, gas: 0.004 },
  ]) {
    const whole = planet.solids + planet.gas;
    const growth = climbing(planet);
    for (const { time, solids, gas } of [...gathered.slice(0, 2), ...gathered.slice(3)]) {
      const share = shareAt(growth, time);
      const kept = (gas * planet.gas) / 0.031;
      const holds = whole * share * gasWith(planet.gas / whole, growth, share);
      assert.ok(close(whole * share, solids + kept), `${time} ${whole * share}`);
      assert.ok(Math.abs(holds - kept) < 1e-12, `${time} ${holds} ${kept}`);
      assert.ok(close(timeOf(growth, share), Math.max(time, 1e-300)) || time === 0, `${time}`);
    }
  }
});

test("a merger in the gas stands in the climb of a planet as a leap, and what comes evenly comes at the pace of the record: gathering.md", () => {
  const growth = climbing({ solids: 5, gas: 0.031 });
  const leap = 0.5 * MILLION;
  const [before, after] = [leap * (1 - 1e-9), leap].map((time) => shareAt(growth, time));
  assert.ok(close((after - before) * 5.031, 0.4, 1e-6), `${after - before}`);
  assert.equal(timeOf(growth, (before + after) / 2), leap);
  let evenly = shareAt(growth, 0);
  const parts = 4000;
  for (let step = 0; step < parts; step++) {
    evenly += (paceAt(growth, ((step + 0.5) / parts) * DISK) * DISK) / parts;
  }
  assert.ok(close(evenly + after - before, shareAt(growth, DISK), 1e-6), `${evenly}`);
  assert.equal(paceAt(growth, DISK), 0);
});

test("a planet is fed until its record has all but a ten-thousandth of its gas, and one with no record until it is whole: planet-disks.md", () => {
  const fed = climbing({ solids: 5, gas: 0.031 });
  const [last] = (fed.climb ?? []).slice(-1);
  const early = {
    ...last,
    time: 0.9 * DISK,
    mass: last.mass * (1 - 1e-9),
    gas: last.gas * (1 - 1e-9),
  };
  const climb = [...(fed.climb ?? []).filter(({ time }) => time < early.time), early, last];
  assert.ok(close(fedUntil(fed), last.time, 1e-3) && fedUntil(fed) < last.time);
  assert.ok(close(fedUntil({ ...fed, climb }), early.time, 1e-3));
  assert.equal(fedUntil({ done: DISK }), DISK);
});

test("a planet read before its later mergers climbs as the whole one does: gathering.md", () => {
  const growth = climbing({ solids: 5, gas: 0.031 });
  const [first] = growth.levels ?? [];
  const alone: Growth = { done: first.time, climb: climbBy(growth.climb ?? [], first) };
  const gas = 0.031 / 5.031;
  for (const time of [0.1, 0.3, 0.7, 1.9].map((part) => part * MILLION)) {
    const [whole, own] = [shareAt(growth, time), shareAt(alone, time)];
    assert.ok(close(own * first.mass, whole), `${time}`);
    const held = gasWith((gas * first.gas) / first.mass, alone, own);
    assert.ok(close(held, gasWith(gas, growth, whole)), `${time} ${held}`);
  }
});

test("a body that eats most of the rest at one stroke is whole from that stroke, and one that eats evenly from halfway through the rest", () => {
  const entry = (time: number, eaten: number) => ({
    time,
    orbit: 1,
    stretch: 0,
    pebbles: [0],
    boulders: [eaten],
    stirred: 0,
    fresh: 0,
    gas: 0,
  });
  const lastOf = (growth: ReturnType<typeof entry>[]) =>
    gainedIn({ since: DISK, solids: 1, gas: 0, marks: [], growth }, { solids: 1.4, gas: 0 }).at(-1)
      ?.time;
  const [stroke, end] = [6 * MILLION, 10 * MILLION];
  const leapt = [entry(DISK, 0), entry(stroke, 0.1), entry(stroke, 0.35), entry(end, 0.4)];
  for (const growth of [leapt, [entry(DISK, 0), entry(end, 0.4)]]) {
    assert.ok(Math.abs((lastOf(growth) ?? 0) / stroke - 1) < 1e-12);
  }
});
