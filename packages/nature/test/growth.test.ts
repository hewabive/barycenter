import assert from "node:assert/strict";
import { test } from "node:test";
import {
  type Growth,
  gasWith,
  type Level,
  levelsBy,
  paceAt,
  shareAt,
  standingShare,
  timeOf,
} from "../src/growth.ts";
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
