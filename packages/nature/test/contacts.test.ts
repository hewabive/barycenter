import assert from "node:assert/strict";
import { test } from "node:test";
import { balanced, type Contact, type Swung } from "../src/contacts.ts";
import { createRandom } from "../src/random.ts";

const FREE = { least: -Infinity, most: Infinity };
const ROUNDING = 1e-9;

const drawnMoons = (seed: number): { moons: Swung[]; contacts: Contact[] } => {
  const random = createRandom(seed);
  const count = 2 + Math.floor(5 * random.next());
  const moons = Array.from({ length: count }, () => ({
    swing: 10 ** (3 * random.next()),
    pace: 2 * random.next() - 1,
    ...FREE,
  }));
  const contacts: Contact[] = [];
  for (let inner = 0; inner < count; inner++) {
    for (let outer = inner + 1; outer < count; outer++) {
      if (random.next() < 0.6) {
        contacts.push({ inner, outer, rank: (outer - inner) * count + inner });
      }
    }
  }
  return { moons, contacts };
};

const swingOf = (moons: Swung[]) => moons.reduce((sum, { swing }) => sum + swing, 0);

const drawn = Array.from({ length: 400 }, (_, seed) => drawnMoons(seed + 1));

test("moons in contact keep the angular momentum of their group, and each moves by its own pull and the pushes on it", () => {
  for (const [at, { moons, contacts }] of drawn.entries()) {
    const { paces, pushes } = balanced(moons, contacts);
    const bar = ROUNDING * swingOf(moons);
    const gained = moons.reduce(
      (sum, { swing, pace }, moon) => sum + swing * (paces[moon] - pace),
      0,
    );
    assert.ok(Math.abs(gained) < bar, `group ${at}: ${gained}`);
    for (const [moon, { swing, pace }] of moons.entries()) {
      const pushed = contacts.reduce(
        (sum, { inner, outer }, contact) =>
          sum + (outer === moon ? pushes[contact] : inner === moon ? -pushes[contact] : 0),
        0,
      );
      assert.ok(Math.abs(swing * (paces[moon] - pace) - pushed) < bar, `group ${at}, ${moon}`);
    }
  }
});

test("a contact pushes and never pulls, no moon runs into the one beyond it, and moons that draw apart do not push", () => {
  for (const [at, { moons, contacts }] of drawn.entries()) {
    const { paces, pushes } = balanced(moons, contacts);
    for (const [contact, { inner, outer }] of contacts.entries()) {
      const apart = paces[outer] - paces[inner];
      assert.ok(pushes[contact] >= 0 && apart > -ROUNDING, `group ${at}: ${apart}`);
      assert.ok(pushes[contact] === 0 || apart < ROUNDING, `group ${at}: ${pushes[contact]}`);
    }
  }
});

test("the order in which contacts are told changes neither the paces nor the pushes", () => {
  for (const [at, { moons, contacts }] of drawn.entries()) {
    const told = balanced(moons, contacts);
    const turned = balanced(moons, [...contacts].reverse());
    const bar = ROUNDING * swingOf(moons);
    for (const [moon, pace] of told.paces.entries()) {
      assert.ok(Math.abs(turned.paces[moon] - pace) < ROUNDING, `group ${at}, ${moon}`);
    }
    for (const [contact, push] of told.pushes.entries()) {
      const other = turned.pushes[contacts.length - 1 - contact];
      assert.ok(Math.abs(other - push) < bar, `group ${at}: ${push} and ${other}`);
    }
  }
});

test("a push goes through the moon between two others and not past it, and a caught pair carries before a pressed one", () => {
  const moons = [3, 2, -6].map((pace) => ({ swing: 1, pace, ...FREE }));
  const near = { inner: 0, outer: 1, rank: 0 };
  const next = { inner: 1, outer: 2, rank: 1 };
  const past = { inner: 0, outer: 2, rank: 2 };
  const through = balanced(moons, [past, near, next]);
  assert.deepEqual(
    through.pushes.map((push) => Math.round(push * 1e9) / 1e9),
    [0, 10 / 3, 17 / 3].map((push) => Math.round(push * 1e9) / 1e9),
  );
  const caught = balanced(moons, [{ ...past, rank: -1 }, near, next]);
  assert.ok(Math.abs(caught.pushes[0] - 10 / 3) < ROUNDING, `${caught.pushes}`);
  assert.equal(caught.pushes[1], 0);
});

test("a moon at rest at the edge takes the push from inside, and gives way to one from outside stronger than its own", () => {
  const edge = { swing: 1, pace: 1, least: -Infinity, most: 0 };
  const contacts = [
    { inner: 0, outer: 1, rank: 0 },
    { inner: 1, outer: 2, rank: 1 },
  ];
  const held = balanced([{ swing: 5, pace: 2, ...FREE }, edge], contacts.slice(0, 1));
  assert.deepEqual(held.paces, [0, 0]);
  const weak = balanced([edge, { swing: 1, pace: -0.5, ...FREE }], contacts.slice(0, 1));
  assert.deepEqual(weak.paces, [0, 0]);
  const strong = balanced([edge, { swing: 1, pace: -3, ...FREE }], contacts.slice(0, 1));
  assert.deepEqual(strong.paces, [-1, -1]);
});

test("a moon whose path is given keeps it, and those in contact with it follow", () => {
  const given = { swing: 1, pace: 0.25, least: 0.25, most: 0.25 };
  const { paces } = balanced(
    [{ swing: 9, pace: 2, ...FREE }, given, { swing: 9, pace: -2, ...FREE }],
    [
      { inner: 0, outer: 1, rank: 0 },
      { inner: 1, outer: 2, rank: 1 },
    ],
  );
  assert.deepEqual(paces, [0.25, 0.25, 0.25]);
});
