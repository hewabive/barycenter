import assert from "node:assert/strict";
import { test } from "node:test";
import { warmthOf } from "../src/heat.ts";
import {
  ASTRONOMICAL_UNIT,
  DAY,
  EARTH_MASS,
  EARTH_RADIUS,
  GIGAYEAR,
  GRAVITY,
  HOUR,
  JUPITER_MASS,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import {
  type Braked,
  brakingOf,
  caughtOf,
  fluidLock,
  kaulaOf,
  keptOf,
  kneadingOf,
  kneadsOf,
  LOCK_DRAWS,
  triaxialOf,
  tugOf,
} from "../src/spin.ts";
import { roundingOf, yieldOf } from "../src/tides.ts";
import { trim } from "../src/trims.ts";
import { laidAs, planetOf, SWALLOWED_PAIR, type World } from "./worlds.ts";

const near = (value: number, wanted: number, share: number) =>
  Math.abs(value / wanted - 1) <= share;

const DIGITS = 5e-5;

const MERCURY = {
  mass: 3.3e23,
  radius: 2.44e6,
  around: SUN_MASS,
  orbit: 0.387 * ASTRONOMICAL_UNIT,
};

const chanceOf = (body: typeof MERCURY & { triaxial?: number }, order: number, stretch: number) =>
  caughtOf(tugOf(body, order, kaulaOf(stretch)));

const sureFrom = (triaxial: number, order: number) => {
  let low = 0;
  let high = 0.5;
  for (let step = 0; step < 20; step++) {
    const middle = (low + high) / 2;
    const { bias, swept } = tugOf({ ...MERCURY, triaxial }, order, kaulaOf(middle));
    if (2 / (1 - bias / swept()) < 1) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return high;
};

test("Mercury is caught in its resonances as Makarov finds", () => {
  const mercury = { ...MERCURY, triaxial: 1.2e-4 };
  assert.equal(chanceOf(mercury, 1, 0.2056), 1);
  const second = chanceOf(mercury, 2, 0.205);
  assert.ok(second > 0.23 && second < 0.32, `${second}`);
  for (const [triaxial, order, stretch] of [
    [1.2e-4, 1, 0.2],
    [1.2e-4, 2, 0.34],
    [1.2e-7, 1, 0.08],
    [1.2e-7, 2, 0.2],
    [1.2e-7, 3, 0.3],
  ]) {
    const sure = sureFrom(triaxial, order);
    assert.ok(Math.abs(sure - stretch) < 0.008, `${triaxial} ${order}: ${sure}`);
  }
});

test("GJ 581 d is caught with the chances Makarov, Berghea and Efroimsky give it", () => {
  const year = 67 * DAY;
  const around = 0.31 * SUN_MASS;
  const mass = 7.1 * EARTH_MASS;
  const orbit = Math.cbrt(GRAVITY * (around + mass) * (year / (2 * Math.PI)) ** 2);
  const planet = { mass, radius: 1.7 * EARTH_RADIUS, around, orbit, triaxial: 5e-5 };
  for (const [order, chance] of [
    [1, 1],
    [2, 0.568],
    [3, 0.188],
    [4, 0.054],
    [5, 0.014],
  ]) {
    const found = chanceOf(planet, order, 0.27);
    assert.ok(Math.abs(found - chance) < 0.006, `${order}: ${found}`);
  }
});

test("bodies are as triaxial as Zanazzi and Lai let them be", () => {
  for (const [mass, radius, published] of [
    [3.301e23, 2.4397e6, 1.6e-4],
    [4.867e24, 6.0518e6, 2.9e-5],
    [5.972e24, 6.371e6, 2.3e-5],
    [6.417e23, 3.3895e6, 1.6e-4],
    [7.342e22, 1.7374e6, 8.7e-4],
  ]) {
    assert.ok(near(triaxialOf(mass, radius), published, 0.05), `${triaxialOf(mass, radius)}`);
  }
});

test("a low tide kneads a body that keeps one face as before, and a faster one at any stretch", () => {
  for (const stretch of [0.01, 0.02, 0.04]) {
    assert.ok(near(kneadingOf(1, stretch), stretch ** 2, 0.02), `${stretch}`);
  }
  const still = (lock: number) => kneadingOf(lock, 1e-4) * (21 / 2);
  assert.ok(near(still(1.5), 0.75, 1e-3) && near(still(2), 1.5, 1e-3));
  assert.ok(near(fluidLock(0.02), 1 + 6 * 0.02 ** 2, 1e-5));
  assert.ok(near(fluidLock(0.2056), 1.256, 1e-3));
});

function summedOf(lock: number, stretch: number): number {
  const last = Math.ceil(Math.max(30, 12 * (1 - stretch) ** -1.5));
  const parts = 6 * last;
  const terms = Array.from({ length: last + 13 }, (_, at) => at - 12);
  const twice = terms.map(() => 0);
  const plain = terms.map(() => 0);
  for (let part = 0; part < parts / 2; part++) {
    const anomaly = (2 * Math.PI * (part + 0.5)) / parts;
    const far = 1 - stretch * Math.cos(anomaly);
    const mean = anomaly - stretch * Math.sin(anomaly);
    const doubled =
      4 *
      Math.atan2(
        Math.sqrt(1 + stretch) * Math.sin(anomaly / 2),
        Math.sqrt(1 - stretch) * Math.cos(anomaly / 2),
      );
    for (const [at, term] of terms.entries()) {
      twice[at] += (2 * Math.cos(doubled - (2 + term) * mean)) / (far * far * parts);
      plain[at] += (2 * Math.cos(term * mean)) / (far * far * parts);
    }
  }
  const heat = (term: number, at: number) =>
    0.75 * twice[at] ** 2 * Math.abs(2 + term - 2 * lock) +
    0.5 * plain[at] ** 2 * Math.max(0, term);
  return terms.reduce((sum, term, at) => sum + heat(term, at), 0) / (21 / 2);
}

test("the heat of the tide in a stretched body is the sum of all its terms, however many there are", () => {
  for (const lock of [1, 1.5, 3]) {
    for (const stretch of [0.05, 0.3, 0.6, 0.8, 0.9, 0.95]) {
      const [summed, read] = [summedOf(lock, stretch), kneadingOf(lock, stretch)];
      assert.ok(near(read, summed, 1e-3), `${read} for ${summed} at ${stretch} in ${lock}`);
    }
  }
});

const solid = (body: typeof MERCURY, stretch: number, draws: number[]): Braked => ({
  ...body,
  rock: 0.65 * body.mass,
  loss: yieldOf({ ...body, ice: 0, tide: null }),
  fluid: false,
  from: 1e-3 * GIGAYEAR,
  stretch,
  turns: 100,
  draws,
});

const drawn = (seed: number) => {
  const random = createRandom(seed);
  return Array.from({ length: LOCK_DRAWS }, () => random.next());
};

const AGE = 4.5 * GIGAYEAR;

test("Mercury ends in 3:2 or, less often, in 2:1, and keeps its stretch", () => {
  const ends = new Map<number, number>();
  for (let seed = 1; seed <= 400; seed++) {
    const mercury = { ...solid(MERCURY, 0.206, drawn(seed)), from: 2 * GIGAYEAR };
    const braking = brakingOf(mercury);
    const { lock, stretch, orbit } = braking.at(AGE);
    ends.set(lock, (ends.get(lock) ?? 0) + 1);
    assert.equal(braking.slips.length, 0);
    assert.ok(stretch <= 0.206 && stretch > 0.206 * (1 - 1e-4), `${stretch}`);
    assert.ok(orbit <= MERCURY.orbit * (1 + 1e-12));
    assert.equal(braking.at(GIGAYEAR).lock, 0);
  }
  const share = (lock: number) => (ends.get(lock) ?? 0) / 400;
  assert.equal(share(1), 0);
  assert.ok(share(1.5) > 0.6 && share(1.5) < 0.8, `3:2 ${share(1.5)}`);
  assert.ok(share(2) > 0.2 && share(2) < 0.35, `2:1 ${share(2)}`);
});

const earthAt = (orbit: number, around = SUN_MASS) => ({
  mass: EARTH_MASS,
  radius: EARTH_RADIUS,
  around,
  orbit: orbit * ASTRONOMICAL_UNIT,
});

test("an Earth near its star on an orbit nearly round turns one face to it", () => {
  const near = earthAt(0.05);
  assert.ok(!keptOf(tugOf(near, 1, kaulaOf(0.02))));
  for (let seed = 1; seed <= 50; seed++) {
    const braking = brakingOf(solid(near, 0.02, drawn(seed)));
    assert.equal(braking.at(AGE).lock, 1);
    const slow = { ...solid(near, 0.15, drawn(seed)), turns: 0 };
    assert.equal(brakingOf(slow).at(slow.from).lock, 1);
  }
});

test("the tide of a braked body takes its orbit in as fast as it heats it, and lets go of its resonance", () => {
  const close = earthAt(0.06, 0.3 * SUN_MASS);
  let left = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const body = solid(close, 0.12, drawn(seed));
    const { spells, slips, at } = brakingOf(body);
    assert.ok(spells.length > 10 && spells.length < 120, `${spells.length}`);
    let faster = Number.POSITIVE_INFINITY;
    for (const { from, lock } of slips) {
      assert.ok(lock < faster && from > body.from);
      faster = lock;
      const before = at(from * (1 - 1e-9));
      assert.ok(before.lock > lock, `${before.lock} ${lock}`);
      const order = Math.round(2 * before.lock - 2);
      assert.ok(
        !keptOf(tugOf({ ...close, orbit: before.orbit }, order, kaulaOf(before.stretch * 0.995))),
      );
      left += 1;
    }
    spells.forEach((spell, index) => {
      const girth = spell.orbit * (1 - spell.stretch ** 2);
      assert.ok(near(girth, close.orbit * (1 - 0.12 ** 2), 1e-9));
      const next = spells[index + 1];
      assert.ok(next === undefined || (next.time >= spell.time && next.stretch <= spell.stretch));
      if (next !== undefined && next.time > spell.time && next.stretch > 0) {
        const middle = at((spell.time + next.time) / 2);
        assert.ok(middle.stretch <= spell.stretch && middle.stretch >= next.stretch);
      }
    });
    assert.equal(at(AGE).lock, 1);
  }
  assert.ok(left > 10, `${left}`);
  const round = solid(close, 0.03, new Array<number>(LOCK_DRAWS).fill(1));
  const year = 2 * Math.PI * Math.sqrt(close.orbit ** 3 / (GRAVITY * (close.around + close.mass)));
  const span = roundingOf({ ...close, year }, close.around, round.loss);
  const braking = brakingOf({ ...round, rock: 1e30 });
  const then = braking.at(round.from + 0.5 * span);
  assert.equal(then.lock, 1);
  assert.ok(near(then.stretch, 0.03 * Math.exp(-0.5), 0.02), `${then.stretch}`);
});

test("the table of a braked planet gives what its orbit gives up, the same at whatever age it is read", () => {
  const close = earthAt(0.06, 0.3 * SUN_MASS);
  let slipped = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const body = solid(close, 0.12, drawn(seed));
    const braking = brakingOf(body);
    const lies = (time: number) => ({ ...braking.at(time), around: close.around });
    const tableAt = (age: number) => kneadsOf(braking, body.from, age, lies, false, trim);
    const whole = tableAt(10 * GIGAYEAR);
    const unit = (GRAVITY * close.around) / (2 * close.orbit * (1 - 0.12 ** 2));
    let given = 0;
    whole.forEach(({ since, stretch = 0, rounding = 0 }, at) => {
      const left = braking.at(Math.max(since, body.from)).stretch;
      const [before, after] = [1 - DIGITS, 1 + DIGITS].map(
        (part) => braking.at(Math.max(since * part, body.from)).stretch,
      );
      assert.ok(
        stretch >= after * (1 - DIGITS) && stretch <= before * (1 + DIGITS),
        `${seed}: ${stretch} ${left}`,
      );
      const wanted = unit * (0.12 ** 2 - left ** 2);
      assert.ok(Math.abs(given - wanted) <= 2e-4 * unit * 0.12 ** 2, `${seed}: ${given} ${wanted}`);
      given += rounding * ((whole[at + 1]?.since ?? since) - since);
    });
    for (const age of [0.002, 0.03, 0.4, 4.5].map((time) => time * GIGAYEAR)) {
      const table = tableAt(age);
      assert.ok(table.length > 1 && table[table.length - 1].since >= age);
      assert.deepEqual(table, whole.slice(0, table.length), `${seed} read at ${age / GIGAYEAR}`);
    }
    slipped += braking.slips.length > 0 ? 1 : 0;
  }
  assert.ok(slipped > 10, `${slipped}`);
});

test("a braked planet asked early gives what it gives once its whole life is walked", () => {
  const close = earthAt(0.06, 0.3 * SUN_MASS);
  for (let seed = 1; seed <= 20; seed++) {
    const body = { ...solid(close, 0.12, drawn(seed)), fluid: seed % 4 === 0 };
    const whole = brakingOf(body);
    assert.ok(whole.spells.length > 10);
    for (const time of [0.5, 1.1, 3, 40, 1000].map((share) => share * body.from)) {
      const early = brakingOf(body);
      assert.deepEqual(early.at(time), whole.at(time));
      assert.equal(early.next(time), whole.next(time));
    }
    assert.equal(brakingOf(body).still(AGE), whole.still(AGE));
  }
});

test("a planet in gas rounds by what it yields turning as its star holds it, not as it was born", () => {
  const body = { mass: JUPITER_MASS, radius: 8e7, around: SUN_MASS, orbit: 7e9 };
  const held = {
    ...body,
    rock: 0,
    loss: 1.3e-5,
    fluid: true,
    from: 1e-3 * GIGAYEAR,
    stretch: 0.02,
    turns: 100,
    draws: [],
  };
  const year = 2 * Math.PI * Math.sqrt(body.orbit ** 3 / (GRAVITY * (body.around + body.mass)));
  const share = ((10 * HOUR) / (year / fluidLock(0.02))) ** 2;
  const asBorn = brakingOf(held);
  const asHeld = brakingOf({ ...held, yields: (day) => 1.3e-5 * ((10 * HOUR) / day) ** 2 });
  const rounded = (braking: typeof asBorn, time: number) =>
    Math.log(0.02 / braking.at(held.from + time).stretch) / time;
  const [quick, slow] = [rounded(asBorn, 1e6 * YEAR), rounded(asHeld, 1e8 * YEAR)];
  assert.ok(share < 0.02 && near(slow / quick, share, 0.05), `${slow / quick} ${share}`);
});

test("a braked planet is kneaded until its star is swallowed, and its system is read at any age after", () => {
  const heldAt = (age: number) => {
    const { bodies } = laidAs(SWALLOWED_PAIR, age * GIGAYEAR);
    const [{ swallowed }] = bodies;
    assert.equal(swallowed.length, age > 1 / 3 ? 2 : 0, `${age}: ${swallowed.length} swallowed`);
    for (const { name, physics } of bodies) {
      assert.ok(
        Object.values(physics).every((value) => !Number.isNaN(value)),
        `${age} ${name}`,
      );
    }
    return bodies.flatMap((body) =>
      body.parent !== null &&
      (body.physics.pulls ?? []).some(({ rounding }) => rounding !== undefined)
        ? [{ body, host: bodies[body.parent].physics }]
        : [],
    );
  };
  const held = heldAt(SWALLOWED_PAIR.age / GIGAYEAR);
  assert.equal(held.length, 1);
  for (const { body, host } of held) {
    const pulls = body.physics.pulls ?? [];
    assert.ok(
      pulls.every(({ orbit, around }) => Number.isFinite(orbit) && around > 0),
      body.name,
    );
    const core = warmthOf(body.physics, host)?.core ?? null;
    assert.ok(core !== null && core.heat > 0 && core.heat < 1e4, `${body.name} ${core?.heat}`);
    assert.ok(core.frozen >= 0 && core.frozen <= 1, `${body.name} ${core.frozen}`);
  }
  for (const age of [1, 4.5, 10]) {
    heldAt(age);
  }
});

const OVAL_BY_DWARF: World = {
  label: "a dry Earth at 0.12 AU from 0.7 Suns on an orbit stretched by 0.3",
  age: 13 * GIGAYEAR,
  layout: {
    star: { mass: 0.7 * SUN_MASS },
    zones: [
      {
        planets: [
          {
            orbit: 0.12 * ASTRONOMICAL_UNIT,
            mass: EARTH_MASS,
            stretch: 0.3,
            made: { gas: 0, water: 0.001 },
            moons: [],
          },
        ],
      },
    ],
  },
};

test("a planet its star's tide warms on an oval orbit is warmed past 13 billion years as before, and goes on rounding", () => {
  const read = (age: number) => planetOf(laidAs(OVAL_BY_DWARF, age * GIGAYEAR)).physics;
  const [before, after, late] = [12.99, 13.2, 14].map(read);
  assert.ok(Math.abs(after.heat - before.heat) < 3, `${before.heat} K and ${after.heat} K`);
  assert.ok(Math.abs(late.heat - after.heat) < 3, `${after.heat} K and ${late.heat} K`);
  assert.ok(before.stretch > after.stretch && after.stretch > late.stretch);
});

test("a braked planet stands at one place past 13 billion years, whichever age is asked first", () => {
  const body = {
    ...{ mass: EARTH_MASS, radius: EARTH_RADIUS, around: 0.7 * SUN_MASS, fluid: false },
    ...{ orbit: 0.12 * ASTRONOMICAL_UNIT, stretch: 0.3, from: 0.01 * GIGAYEAR, turns: 1 },
    ...{ rock: 0.7 * EARTH_MASS, loss: 0.004, draws: [] },
  };
  const [first, second] = [brakingOf(body), brakingOf(body)];
  const far = first.at(60 * GIGAYEAR);
  const near = [13, 14, 27, 60].map((age) => second.at(age * GIGAYEAR));
  assert.deepEqual(near.at(-1), far);
  assert.deepEqual(first.at(14 * GIGAYEAR), near[1]);
  for (let at = 1; at < near.length; at++) {
    assert.ok(near[at].stretch < near[at - 1].stretch, `${near[at].stretch}`);
  }
});
