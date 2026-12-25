import assert from "node:assert/strict";
import { test } from "node:test";
import { limitOf, lobeOf, loneOf, pairOf } from "../src/pairs.ts";
import {
  ASTRONOMICAL_UNIT,
  classOf,
  DAY,
  GIGAYEAR,
  GRAVITY,
  lifeOf,
  SUN_GLOW,
  SUN_MASS,
  SUN_RADIUS,
  starborn,
  starLife,
  starSpan,
} from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import { surveySystem } from "../src/system.ts";
import type { Body } from "../src/types.ts";
import { spread } from "./spread.ts";
import { planOf, TWINS } from "./worlds.ts";

const pair = (first: number, second: number, orbit: number, stretch = 0) =>
  pairOf(
    { born: first * SUN_MASS, dim: null },
    { born: second * SUN_MASS, dim: null },
    orbit * SUN_RADIUS,
    stretch,
    null,
    createRandom(1),
  );
const yearOf = (orbit: number, mass: number) =>
  2 * Math.PI * Math.sqrt(orbit ** 3 / (GRAVITY * mass));
const weigh = (twins: ReturnType<typeof pair>, age: number) =>
  twins.at(age).stars.reduce((sum, star) => sum + (star?.mass ?? 0), 0);

test("the lobe of a star beside an equal one is 0.38 of the way between them", () => {
  assert.ok(Math.abs(lobeOf(1) - 0.379) < 1e-3);
  assert.ok(lobeOf(0.1) < lobeOf(1) && lobeOf(1) < lobeOf(10));
  assert.ok(Math.abs(lobeOf(0.2) + lobeOf(5) - 0.78) < 0.02);
});

test("a giant may be heavier beside its companion the wider it is, and a hot star four times", () => {
  const sun = SUN_MASS;
  const span = starSpan(sun);
  const at = (age: number) => {
    const life = lifeOf(sun, age);
    return { ...life, seed: sun, metals: 0, clock: age, ending: null, burst: false, lobe: 0 };
  };
  const base = limitOf(at(1.08 * span));
  const tip = limitOf(at(starLife(sun) * (1 - 1e-6)));
  assert.ok(base >= 1 && base < 1.5, `${base} at the foot of the giant branch`);
  assert.ok(tip > 9 && tip <= 10, `${tip} at its widest`);
  const hot = 5 * SUN_MASS;
  const life = lifeOf(hot, 0.5 * starSpan(hot));
  const blue = {
    ...life,
    seed: hot,
    metals: 0,
    clock: 0.5 * starSpan(hot),
    ending: null,
    burst: false,
  };
  assert.equal(limitOf({ ...blue, lobe: 0 }), 4);
});

test("twins on a twelve-day orbit pass gas and end as a helium dwarf beside a heavier star", () => {
  const twins = pair(1.1, 1.055, 29.13, 0.011);
  const [pass] = twins.turns;
  assert.equal(pass.kind, "pass");
  assert.equal(pass.seat, 0);
  const before = twins.at(pass.from * (1 - 1e-9));
  assert.ok(Math.abs(before.stars[0].lobe - 1) < 1e-3 && before.stretch === 0);
  const during = twins.at((pass.from + pass.until) / 2);
  assert.ok(during.flow !== null && during.flow.from === 0 && during.flow.rate > 0);
  assert.ok(Math.abs(during.stars[0].lobe - 1) < 1e-6);
  const after = twins.at(pass.until * (1 + 1e-9));
  const [dwarf, grown] = after.stars;
  assert.ok(grown !== null);
  assert.equal(dwarf.ending, "dwarf");
  assert.ok(dwarf.mass > 0.28 * SUN_MASS && dwarf.mass < 0.36 * SUN_MASS);
  assert.ok(Math.abs(pass.kept / pass.mass - 0.5) < 1e-6);
  assert.ok(Math.abs(grown.mass - 1.055 * SUN_MASS - pass.kept) < 1e-6 * SUN_MASS);
  assert.ok(
    Math.abs(weigh(twins, pass.until * (1 + 1e-9)) - (2.155 * SUN_MASS - pass.kept)) <
      1e-3 * SUN_MASS,
  );
  const days = yearOf(after.orbit, dwarf.mass + grown.mass) / DAY;
  const fit = (days / 1.2e5) ** (1 / 4.5) + 0.12;
  assert.ok(days > 80 && days < 150, `${days} days`);
  assert.ok(
    Math.abs(dwarf.mass / SUN_MASS - fit) < 0.03,
    `${dwarf.mass / SUN_MASS} against ${fit}`,
  );
  assert.ok(
    grown.clock < starSpan(grown.seed),
    "the star that took the gas is on the main sequence",
  );
});

test("no mass appears: the two only pass it or lose it", () => {
  for (const [first, second, orbit] of [
    [1.1, 1.055, 29],
    [1.1, 0.3, 30],
    [1.5, 0.3, 150],
    [1.5, 0.3, 400],
    [3, 2.8, 300],
    [12, 9, 600],
  ]) {
    const twins = pair(first, second, orbit, 0.1);
    let before = (first + second) * SUN_MASS;
    for (let step = 1; step <= 400; step++) {
      const mass = weigh(
        twins,
        (step / 400) * Math.min(14 * GIGAYEAR, 1.3 * starLife(second * SUN_MASS)),
      );
      assert.ok(mass <= before * (1 + 1e-9), `${first} and ${second} at ${orbit}: step ${step}`);
      before = mass;
    }
  }
});

const quiet = [
  [1.233, 0.478, 9.326, 0.549],
  [1.5, 1.45, 14, 0.6],
  [1.2, 1.2, 9, 0.5],
  [3, 2.9, 20, 0.7],
  [2, 0.1, 12, 0.6],
  [30, 25, 60, 0.4],
].map(([first, second, apart, stretch]) => ({
  first,
  second,
  orbit: (apart * ASTRONOMICAL_UNIT) / SUN_RADIUS,
  stretch,
}));

test("an orbit a swelling star rounded stays as round when the star sheds its envelope, and widens by the mass lost", () => {
  let rounded = 0;
  for (const { first, second, orbit, stretch } of quiet) {
    const twins = pair(first, second, orbit, stretch);
    const name = `${first} and ${second}`;
    assert.equal(twins.turns.length, 0, name);
    for (const suns of [first, second].filter((each) => each > 0.6)) {
      const end = starLife(suns * SUN_MASS);
      const before = twins.at(end * (1 - 1e-9));
      const after = twins.at(end * (1 + 1e-9));
      const lost = weigh(twins, end * (1 - 1e-9)) / weigh(twins, end * (1 + 1e-9));
      assert.ok(lost > 1, name);
      assert.ok(Math.abs(after.stretch - before.stretch) < 1e-4 * stretch, `${name}: ${suns}`);
      assert.ok(Math.abs(after.orbit / before.orbit / lost - 1) < 1e-4, `${name}: ${suns}`);
      rounded += before.stretch < 0.97 * stretch ? 1 : 0;
    }
  }
  assert.ok(rounded >= 5, `${rounded} ends of stars that had rounded their orbit`);
});

test("the orbit of two stars that never touch only rounds, and its girth goes by their mass alone", () => {
  for (const { first, second, orbit, stretch } of quiet) {
    const twins = pair(first, second, orbit, stretch);
    const last = 1.2 * Math.max(...[first, second].map((suns) => starLife(suns * SUN_MASS)));
    const girthAt = (age: number) => {
      const bond = twins.at(age);
      return bond.orbit * (1 - bond.stretch ** 2) * weigh(twins, age);
    };
    const born = girthAt(0);
    let before = stretch;
    for (let step = 1; step <= 3000; step++) {
      const age = (step / 3000) * Math.min(last, 19 * GIGAYEAR);
      const bond = twins.at(age);
      assert.ok(bond.stretch <= before * (1 + 1e-9), `${first} and ${second}: step ${step}`);
      assert.ok(Math.abs(girthAt(age) / born - 1) < 1e-9, `${first} and ${second}: step ${step}`);
      before = bond.stretch;
    }
  }
});

test("the orbit after a star has ended is the same whichever ages were read before", () => {
  for (const { first, second, orbit, stretch } of quiet) {
    const ends = [first, second].map((suns) => starLife(suns * SUN_MASS));
    const ages = [1.001, 1.01, 1.3].flatMap((part) => ends.map((end) => part * end));
    const walked = pair(first, second, orbit, stretch);
    for (let step = 1; step <= 200; step++) {
      walked.at((step / 200) * Math.max(...ages));
    }
    for (const age of ages) {
      assert.deepEqual(pair(first, second, orbit, stretch).at(age), walked.at(age));
    }
  }
});

test("a light companion goes through the envelope of a wide giant and comes out near", () => {
  const twins = pair(1.5, 0.3, 150);
  const [shed] = twins.turns;
  assert.equal(shed.kind, "shed");
  const after = twins.at(shed.from * (1 + 1e-9));
  const [dwarf, small] = after.stars;
  assert.ok(small !== null);
  assert.equal(dwarf.ending, "dwarf");
  assert.ok(Math.abs(dwarf.mass + shed.mass - 1.5 * SUN_MASS) < 1e-6 * SUN_MASS);
  assert.equal(small.mass, 0.3 * SUN_MASS);
  const days = yearOf(after.orbit, dwarf.mass + small.mass) / DAY;
  assert.ok(days > 0.1 && days < 3, `${days} days`);
  assert.ok(small.lobe < 1);
});

test("a light companion close to a small giant merges with it, and the giant turns fast", () => {
  const twins = pair(1.1, 0.3, 30);
  const [merge] = twins.turns;
  assert.equal(merge.kind, "merge");
  assert.ok(merge.spin > 0);
  const after = twins.at(merge.from * (1 + 1e-9));
  assert.equal(after.stars[1], null);
  assert.ok(Math.abs(after.stars[0].mass / (1.4 * SUN_MASS) - 0.97) < 1e-6);
  assert.equal(after.stars[0].ending, null);
  const end = twins.at(1.5 * starLife(1.1 * SUN_MASS));
  assert.equal(end.stars[0].ending, "dwarf");
});

test("two helium dwarfs an hour apart spiral together and burn helium before they cool", () => {
  const twins = pair(1.1, 1.055, 29.13, 0.011);
  const merge = twins.turns.find((turn) => turn.kind === "merge");
  const shed = twins.turns.find((turn) => turn.kind === "shed");
  assert.ok(merge !== undefined && shed !== undefined && merge.from > shed.from);
  const close = twins.at(shed.from * (1 + 1e-9));
  const later = twins.at((shed.from + merge.from) / 2);
  assert.ok(later.orbit < close.orbit && later.orbit > 0.5 * close.orbit);
  const one = twins.at(merge.from * (1 + 1e-9)).stars;
  assert.equal(one[1], null);
  assert.equal(one[0].ending, "core");
  assert.ok(Math.abs(one[0].mass - weigh(twins, merge.from * (1 - 1e-9))) < 1e-6 * SUN_MASS);
  assert.ok(one[0].glow > 10 * SUN_GLOW && one[0].radius < 0.5 * SUN_RADIUS);
  const cooled = twins.at(merge.from + 0.3 * GIGAYEAR).stars[0];
  assert.equal(cooled.ending, "dwarf");
  assert.ok(Math.abs(cooled.mass - one[0].mass) < 1e-6 * SUN_MASS);
});

test("a neutron star that draws in a white dwarf keeps its own mass and age", () => {
  const twins = pairOf(
    { born: 12 * SUN_MASS, dim: null },
    { born: 3 * SUN_MASS, dim: null },
    3 * ASTRONOMICAL_UNIT,
    0.1,
    null,
    createRandom(7),
  );
  const merge = twins.turns.find((turn) => turn.kind === "merge");
  assert.ok(merge !== undefined);
  const [pulsar, dwarf] = twins.at(merge.from * (1 - 1e-9)).stars;
  assert.equal(pulsar.ending, "pulsar");
  assert.equal(dwarf?.ending, "dwarf");
  const [left, none] = twins.at(merge.from * (1 + 1e-9)).stars;
  assert.equal(none, null);
  assert.equal(left.ending, "pulsar");
  assert.equal(left.mass, pulsar.mass);
  assert.ok(Math.abs(left.glow / pulsar.glow - 1) < 1e-3);
});

test("one companion in seven stays beside a new neutron star, on a wider stretched orbit", () => {
  const tries = 140;
  let kept = 0;
  for (let seed = 1; seed <= tries; seed++) {
    const twins = pairOf(
      { born: 12 * SUN_MASS, dim: null },
      { born: 5 * SUN_MASS, dim: null },
      300 * ASTRONOMICAL_UNIT,
      0.2,
      null,
      createRandom(seed),
    );
    const end = starLife(12 * SUN_MASS);
    const before = twins.at(end * (1 - 1e-9));
    const after = twins.at(end * (1 + 1e-6));
    assert.equal(after.stars[0].ending, "pulsar");
    assert.ok(!before.apart && before.stars[1] !== null);
    if (after.apart) {
      continue;
    }
    kept += 1;
    assert.ok(after.stars[1] !== null && after.stars[1].ending === null);
    assert.ok(after.orbit >= 0.5 * before.orbit && after.stretch > 0 && after.stretch < 1);
  }
  assert.ok(kept > 10 && kept < 30, `${kept} of ${tries} kept`);
});

test("a star that swells beside a group is bared where its lobe ends", () => {
  const free = loneOf(SUN_MASS, null);
  assert.equal(free.turns.length, 0);
  const held = loneOf(SUN_MASS, 50 * SUN_RADIUS);
  const [shed] = held.turns;
  assert.equal(shed.kind, "shed");
  assert.ok(shed.from < starLife(SUN_MASS));
  const before = held.at(shed.from * (1 - 1e-9));
  const after = held.at(shed.from * (1 + 1e-9));
  assert.ok(Math.abs(before.radius / (50 * SUN_RADIUS) - 1) < 1e-3);
  assert.equal(after.ending, "dwarf");
  assert.ok(after.mass < 0.47 * SUN_MASS && after.mass > 0.3 * SUN_MASS);
  assert.ok(Math.abs(after.mass + shed.mass - SUN_MASS) < 1e-9 * SUN_MASS);
});

test("the stars of a system never gain mass together and none comes back", async () => {
  const seeds = Array.from({ length: 80 }, (_, at) => at + 1);
  const parts = await spread<number>(
    new URL("./pairs.ts", import.meta.url),
    "passagesOf",
    seeds,
    3,
  );
  const passed = parts.reduce((sum, part) => sum + part, 0);
  assert.ok(passed > 20, `${passed} passages met`);
});

test("given twins are both still there when the first has swollen, and the giver writes down the gas that leaves them", () => {
  const at = (age: number) =>
    surveySystem(1, planOf(TWINS, age * GIGAYEAR)).bodies.filter((body) => starborn(body.physics));
  const young = at(1);
  assert.equal(young.length, 2);
  assert.ok(young.every((body) => body.physics.day === young[1].physics.year));
  const whole = young.reduce((sum, body) => sum + body.physics.mass, 0);
  const keptIn = (stars: Body[]) =>
    stars.reduce(
      (sum, { physics, passages }) =>
        passages.reduce((held, { lost }) => held + (lost ?? 0), sum + physics.mass),
      0,
    );
  const passing = at(TWINS.age / GIGAYEAR);
  const giver = passing.find((body) => body.passages.some(({ kind }) => kind === "gave"));
  const taker = passing.find((body) => body.passages.some(({ kind }) => kind === "took"));
  assert.ok(giver !== undefined && taker !== undefined);
  assert.equal(giver.lobe, 1);
  assert.ok(classOf(giver.physics).endsWith("giant"));
  assert.ok(giver.passages[0].until === null && giver.passages[0].rate > 0);
  assert.equal(giver.physics.day, giver.physics.year);
  assert.ok(taker.physics.mass > giver.physics.mass);
  const going = keptIn(passing);
  assert.ok(Math.abs(going / whole - 1) < 1e-3, `${going} held and gone of ${whole} while passing`);
  const done = at(8);
  assert.deepEqual(done.map((body) => body.name).sort(), young.map((body) => body.name).sort());
  const left = done.reduce((sum, body) => sum + body.physics.mass, 0);
  const lost = whole - left;
  const gave = done.flatMap((body) => body.passages).find(({ kind }) => kind === "gave");
  assert.ok(gave !== undefined && Math.abs(lost / (0.5 * gave.mass) - 1) < 1e-3, `lost ${lost}`);
  assert.ok(gave.lost !== undefined && Math.abs(gave.lost / lost - 1) < 1e-3, `gone ${gave.lost}`);
  const ended = keptIn(done);
  assert.ok(Math.abs(ended / whole - 1) < 1e-3, `${ended} held and gone of ${whole}`);
  assert.ok(done.some((body) => classOf(body.physics) === "white dwarf"));
});
