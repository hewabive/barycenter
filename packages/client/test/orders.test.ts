import assert from "node:assert/strict";
import { test } from "node:test";
import { type Choice, choiceOf } from "../src/choice.ts";
import { createOrders, type Made, madeFrom } from "../src/orders.ts";

const MADE: Made = { scales: { drawn: { bodies: [] }, real: { bodies: [], unit: 1 } } };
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
