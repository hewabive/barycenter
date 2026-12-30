import assert from "node:assert/strict";
import { test } from "node:test";
import { listeners, type Sounded } from "../src/books.ts";
import type { Sounding } from "../src/glacials.ts";
import { GIGAYEAR } from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";

const CLOSE = 0.003;
const STRIDE = 0.1;
const WIDEST = 40;

const coldestOpen = ({ carbon, sound }: Sounded): Sounding | null => {
  let last = sound(carbon, "open");
  for (let up = 1; up <= WIDEST && last !== null && !last.open; up++) {
    last = sound(carbon * Math.exp(STRIDE * up), "open");
  }
  if (last === null || !last.open) {
    return null;
  }
  let at = Math.log(last.reach.carbon);
  let shut: number | null = null;
  while (shut === null || at - shut > CLOSE) {
    const next: number = shut === null ? at - STRIDE : (at + shut) / 2;
    const one = sound(Math.exp(next), last);
    if (one?.open) {
      [last, at] = [one, next];
    } else {
      shut = next;
    }
  }
  return last;
};

const seaAtEdge = (orbit: number, share: number, detail: number) => {
  const drew = new Map<number, number>();
  const iced = new Set<number>();
  const listener = (sounded: Sounded) => {
    if (sounded.time > GIGAYEAR) {
      const coldest = coldestOpen(sounded);
      assert.ok(coldest !== null, `no open sea at ${orbit} AU after ${sounded.time / GIGAYEAR}`);
      drew.set(sounded.time, coldest.reach.drawn / coldest.reach.given);
      if (sounded.sound(sounded.carbon, "frozen")?.open === false) {
        iced.add(sounded.time);
      }
    }
  };
  listeners.push(listener);
  try {
    const { vent } = probeOf({
      suns: 0.7,
      age: 3 * GIGAYEAR,
      orbit,
      stretch: 0.14,
      turn: 42600,
      earths: 0.65,
      kept: 0.00096 * share,
      iron: 0.2975,
      carbon: 1.98,
      nitrogen: 0.834,
      redox: 3.86,
      sulfur: 0.0765,
      vigor: 0.657,
      detail,
    });
    let [turned, before] = [false, false];
    return (vent?.past ?? []).flatMap(({ since, open, turns }) => {
      const draws = drew.get(since);
      const opened = (open ?? 0) > 0;
      turned ||= turns !== undefined;
      const lies = !opened && !before && iced.has(since);
      before = opened;
      const state = { open: opened, turns: turns !== undefined, turned, lies };
      const told = `${orbit} AU, ${share} of the water, detail ${detail}, ${since / GIGAYEAR} billion years: draws ${draws}, ${JSON.stringify(state)}`;
      return draws === undefined ? [] : [{ ...state, draws, told }];
    });
  } finally {
    listeners.splice(listeners.indexOf(listener), 1);
  }
};

test("a given sea stands open from 1 to 3 billion years, once its ice has thawed, while the coldest open sea it could be draws 5 percent less than it is given or under, and turns or lies frozen while that draws as much more, at detail 1, 2 and 4, and few of its steps lie between", () => {
  const near = [0.602, 0.603, 0.604, 0.605, 0.606, 0.607];
  const steps = [
    ...[1, 2].flatMap((detail) =>
      [0.594, 0.598, 0.602, 0.606].flatMap((orbit) => seaAtEdge(orbit, 1, detail)),
    ),
    ...near.flatMap((orbit) => [0.99, 1, 1.01].flatMap((share) => seaAtEdge(orbit, share, 4))),
    ...[1, 2].flatMap((detail) => [0.63, 0.64].flatMap((orbit) => seaAtEdge(orbit, 1, detail))),
    ...seaAtEdge(0.64, 1, 4),
  ];
  const opened = seaAtEdge(0.63, 1, 4);
  const told = (some: typeof steps) => some.map((step) => step.told);
  const less = (some: typeof steps) => some.filter(({ draws }) => draws <= 0.95);
  const more = (some: typeof steps) => some.filter(({ draws }) => draws >= 1.05);
  const asked = (some: typeof steps) => {
    const stray = less(some).filter(({ open, turns, lies }) => turns || !(open || lies));
    assert.deepEqual(told(stray), []);
    assert.deepEqual(told(more(some).filter(({ open, turns }) => open && !turns)), []);
    assert.deepEqual(
      told(
        some.filter(
          ({ draws, open, turns, turned, lies }) => turned && draws < 1 && !open && !turns && !lies,
        ),
      ),
      [],
    );
  };
  const all = [...steps, ...opened];
  asked(all);
  const between = all.length - less(all).length - more(all).length;
  assert.ok(between <= 80, `${between} of ${all.length} between`);
  assert.ok(opened.some(({ open }) => open));
});
