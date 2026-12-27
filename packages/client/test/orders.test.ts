import assert from "node:assert/strict";
import { test } from "node:test";
import { type Choice, choiceOf } from "../src/choice.ts";
import { createOrders, gatheredBy, type Made, madeFrom, type Word } from "../src/orders.ts";

const MADE: Made = {
  scales: { drawn: { bodies: [] }, real: { bodies: [], unit: 1 } },
};
const FAILED: Made = { scales: null };

function shop() {
  const hands: { made: string[]; stopped: boolean; finish: () => void; fail: () => void }[] = [];
  const done: string[] = [];
  const orders = createOrders(
    (heard) => {
      const hand = {
        made: [] as string[],
        stopped: false,
        finish: () => heard(MADE),
        fail: () => heard(FAILED),
      };
      hands.push(hand);
      return {
        make: (choice) => hand.made.push(madeFrom(choice)),
        stop: () => {
          hand.stopped = true;
        },
      };
    },
    (choice, { scales }) =>
      done.push(
        `${madeFrom(choice)}${choice.real ? " real" : ""}${scales === null ? " failed" : ""}`,
      ),
  );
  return { hands, done, orders };
}

const of = (search: string): Choice => choiceOf(search);

test("a system is made once and handed over at the scale asked for last", () => {
  const { hands, done, orders } = shop();
  orders.ask(of("?seed=1"));
  orders.ask(of("?seed=1&scale=real"));
  hands[0].finish();
  assert.deepEqual(hands[0].made, ["?seed=1"]);
  assert.deepEqual(done, ["?seed=1 real"]);
});

test("another system stops the one being made, and a late word of it is not heard", () => {
  const { hands, done, orders } = shop();
  orders.ask(of("?seed=1"));
  orders.ask(of("?seed=2"));
  assert.equal(hands[0].stopped, true);
  hands[0].finish();
  assert.deepEqual(done, []);
  hands[1].finish();
  assert.deepEqual(done, ["?seed=2"]);
});

test("another age of one system waits for the age being made, and only the last is handed over", () => {
  const { hands, done, orders } = shop();
  orders.ask(of("?seed=1&age=1"));
  orders.ask(of("?seed=1&age=2"));
  orders.ask(of("?seed=1&age=3"));
  hands[0].finish();
  hands[0].finish();
  assert.equal(hands.length, 1);
  assert.deepEqual(hands[0].made, ["?seed=1&age=1", "?seed=1&age=3"]);
  assert.deepEqual(done, ["?seed=1&age=3"]);
});

test("a system no longer wanted is not handed over, and the next is made after it", () => {
  const { hands, done, orders } = shop();
  orders.ask(of("?seed=1&age=1"));
  orders.drop();
  hands[0].finish();
  assert.deepEqual(done, []);
  orders.ask(of("?seed=2"));
  hands[0].finish();
  assert.equal(hands.length, 1);
  assert.deepEqual(done, ["?seed=2"]);
});

test("a hand that failed is told of and let go, and the next system is made by another", () => {
  const { hands, done, orders } = shop();
  orders.ask(of("?seed=1"));
  hands[0].fail();
  assert.equal(hands[0].stopped, true);
  orders.ask(of("?seed=1"));
  hands[1].finish();
  assert.deepEqual(done, ["?seed=1 failed", "?seed=1"]);
});

test("the record of forming is told as it comes, again to one who asks anew, and handed over with the system", () => {
  const told: string[] = [];
  let hear: (word: Word) => void = () => {};
  const orders = createOrders(
    (heard) => {
      hear = heard;
      return { make: () => {}, stop: () => {} };
    },
    (choice, _, { unformed }) => told.push(`done ${madeFrom(choice)} ${unformed}`),
    (choice, { unformed }) =>
      told.push(`${madeFrom(choice)}${choice.real ? " real" : ""} ${unformed}`),
  );
  orders.ask(of("?seed=1"));
  hear({ zones: [], unformed: [5] });
  orders.ask(of("?seed=1&scale=real"));
  hear(MADE);
  orders.ask(of("?seed=1&age=2"));
  hear(MADE);
  assert.deepEqual(told, ["?seed=1 5", "?seed=1 real 5", "done ?seed=1 5", "done ?seed=1&age=2 "]);
});

test("the stars of a system stand for a reason only where the core followed none of its zones", () => {
  const record = { end: 1, prime: 2, age: 2, stars: [3], inner: 1, rim: 2, belts: [], bodies: [] };
  const born = {
    ...record,
    bodies: [{ id: 0, born: 1, points: [], fate: { kind: "freed" as const } }],
  };
  const zone = (stars: number[], kept: typeof born | typeof record | null) => ({
    star: "Ara",
    stars,
    record: kept,
  });
  assert.deepEqual(gatheredBy([zone([5, 6], null), zone([7], null)]), {
    zones: [],
    unformed: [5, 6],
  });
  assert.deepEqual(gatheredBy([zone([5], null), zone([3], record)]), { zones: [], unformed: [] });
  assert.deepEqual(gatheredBy([zone([5], null), zone([3], born)]), {
    zones: [born],
    unformed: [],
  });
  assert.deepEqual(gatheredBy([]), { zones: [], unformed: [] });
});
