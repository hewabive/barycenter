import assert from "node:assert/strict";
import { test } from "node:test";
import type { Passing } from "../src/cores.ts";
import { sizeOf } from "../src/encounters.ts";
import { driftedOf, meetingOf, meetingsOf } from "../src/meetings.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, GRAVITY, SUN_MASS } from "../src/physics.ts";
import { createRandom, type Random } from "../src/random.ts";

const AU = ASTRONOMICAL_UNIT;
const PULL = GRAVITY * SUN_MASS;
const bodyOf = (earths: number, orbit: number, stretch: number): Passing => ({
  mass: earths * EARTH_MASS,
  radius: sizeOf(earths * EARTH_MASS, 0),
  orbit,
  stretch,
  tilt: stretch / 2,
});

const drawnOf = (body: Passing, random: Random): Passing => {
  const spread = () => Math.sqrt(-Math.log(1 - random.next()));
  return { ...body, stretch: body.stretch * spread(), tilt: body.tilt * spread() };
};

const speedsAt = ({ orbit, stretch, tilt }: Passing, where: number, height: number) => {
  const turning = Math.sqrt(PULL * orbit * (1 - stretch * stretch)) / where;
  const along = Math.min(1, Math.cos(tilt) / Math.sqrt(1 - height * height));
  const outward = Math.sqrt(Math.max(0, PULL * (2 / where - 1 / orbit) - turning * turning));
  return [outward, turning * along, turning * Math.sqrt(1 - along * along)];
};

const struckBetween = (one: Passing, two: Passing, random: Random): number => {
  if (one.stretch > 0.98 || two.stretch > 0.98) {
    return 0;
  }
  const mean = 2 * Math.PI * random.next();
  let turned = mean;
  for (let round = 0; round < 40; round++) {
    turned -=
      (turned - one.stretch * Math.sin(turned) - mean) / (1 - one.stretch * Math.cos(turned));
  }
  const where = one.orbit * (1 - one.stretch * Math.cos(turned));
  const height = Math.sin(one.tilt) * Math.sin(2 * Math.PI * random.next());
  const [out, up] = [
    two.stretch ** 2 - (where / two.orbit - 1) ** 2,
    Math.sin(two.tilt) ** 2 - height ** 2,
  ];
  if (out <= 0 || up <= 0) {
    return 0;
  }
  const lying = 1 / (2 * Math.PI ** 3 * where * two.orbit ** 2 * Math.sqrt(out * up));
  const [first, second] = [one, two].map((body) => speedsAt(body, where, height));
  const reach = one.radius + two.radius;
  let rate = 0;
  for (const [outward, upward] of [
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ]) {
    const speed = Math.hypot(
      first[0] - outward * second[0],
      first[1] - second[1],
      first[2] - upward * second[2],
    );
    const drawn = 1 + (2 * GRAVITY * (one.mass + two.mass)) / (reach * speed * speed);
    rate += (lying * speed * Math.PI * reach * reach * drawn) / 4;
  }
  return rate;
};

test("two bodies strike as often as the sum over the places their paths meet gives, as Wetherill 1967 lays it, within a third at stretches of 0.05 to 0.6", () => {
  const [wide, count] = [2, 150000];
  for (const [earths, orbit] of [
    [0.1, 10],
    [1, 1],
    [5, 10],
  ]) {
    for (const stretch of [0.05, 0.1, 0.2, 0.3, 0.45, 0.6]) {
      const random = createRandom(17);
      const one = bodyOf(earths, orbit * AU, stretch);
      let [law, paths] = [0, 0];
      for (let at = 0; at < count; at++) {
        const apart = wide * (2 * ((at * 0.6180339887498949) % 1) - 1);
        const two = bodyOf(earths, orbit * AU * Math.exp(apart), stretch);
        paths += struckBetween(drawnOf(one, random), drawnOf(two, random), random);
        law += at % 50 === 0 ? 50 * (meetingOf(one, two, SUN_MASS)?.hits ?? 0) : 0;
      }
      const ratio = law / paths;
      const said = `${earths} Earths at ${orbit} AU stretched by ${stretch}: ${ratio}`;
      assert.ok(ratio > 3 / 4 && ratio < 4 / 3, said);
    }
  }
});

test("passes under the escape speed stretch two bodies before they strike and passes over it do not", () => {
  for (const [earths, orbit] of [
    [1, 0.05],
    [1, 1],
    [0.1, 10],
  ]) {
    const { mass, radius } = bodyOf(earths, orbit * AU, 0);
    const free = Math.sqrt((2 * mass * orbit * AU) / (radius * SUN_MASS));
    const [slow, swift] = [0.3, 1.5].map((share) => {
      const [one, two] = [1, 1.001].map((far) => bodyOf(earths, far * orbit * AU, share * free));
      const met = meetingOf(one, two, SUN_MASS);
      return (met?.one.stretching ?? 0) / one.stretch ** 2 / (met?.hits ?? 1);
    });
    assert.ok(slow > 1 && swift < 1, `${earths} at ${orbit} AU: ${slow} and ${swift}`);
  }
});

test("a pair shares the stretch it gains by the square of the other's mass and what friction moves by the other's mass", () => {
  const [one, two] = [bodyOf(1, AU, 0.05), bodyOf(3, 1.05 * AU, 0.05)];
  const met = meetingOf(one, two, SUN_MASS);
  assert.ok(met !== null);
  assert.ok(Math.abs(met.one.stretching / met.two.stretching - 9) < 1e-9);
  assert.ok(Math.abs(met.one.easing / met.two.easing + 3) < 1e-9);
  assert.ok(met.one.easing > 0 && met.two.easing < 0, "the lighter gains");
  assert.equal(meetingOf(one, bodyOf(3, 2 * AU, 0.05), SUN_MASS), null);
  assert.ok((meetingOf(one, bodyOf(3, 2 * AU, 0.05), SUN_MASS, true)?.hits ?? 0) > 0);
});

test("a rate that drifts between two reads counts by its logarithmic mean", () => {
  assert.equal(driftedOf(3, 3), 3);
  assert.equal(driftedOf(3, 0), 0);
  const steps = 100000;
  let summed = 0;
  for (let at = 0; at < steps; at++) {
    summed += (8 * (1 / 1000) ** ((at + 0.5) / steps)) / steps;
  }
  assert.ok(Math.abs(driftedOf(8, 0.008) / summed - 1) < 1e-6);
});

test("a pair opened late takes nothing from the time before, though one of the two met a third body all along", () => {
  const laid = (id: number, earths: number, orbit: number, stretch: number) => ({
    ...{ id, gas: 0, solids: earths * EARTH_MASS, orbit: orbit * AU, stretch, tilt: stretch / 2 },
  });
  const bodies = [laid(0, 2, 0.81, 0), laid(1, 3, 0.99, 0), laid(2, 0.1, 4, 0.7)];
  const meetings = meetingsOf<(typeof bodies)[number]>(
    SUN_MASS,
    ({ solids }) => sizeOf(solids, 0),
    () => Number.POSITIVE_INFINITY,
  );
  const [late, one, two] = [1e16, bodies[0], bodies[1]];
  meetings.seat(bodies, 0);
  assert.ok(meetings.meets(one, bodies[2]) && !meetings.meets(one, two));
  const before = meetings.lumpOf(one, late)[0].gathered;
  meetings.open(one, two);
  meetings.seat(bodies, late);
  assert.ok(meetings.meets(one, two));
  assert.ok(before.stretch > 0);
  assert.deepEqual(meetings.lumpOf(one, late)[0].gathered, before);
});

test("a body whose stretch is all but nought, its square the least a number can hold, gathers what a round one does", () => {
  const gatheredOf = (stretch: number) => {
    const laid = [
      { mass: 0.044, orbit: 0.1, stretch, tilt: 0 },
      { mass: 7.2, orbit: 0.15, stretch: 0, tilt: 0 },
    ].map(({ mass, orbit, ...lying }, id) => ({
      ...lying,
      id,
      gas: 0,
      solids: mass * EARTH_MASS,
      orbit: orbit * AU,
    }));
    const meetings = meetingsOf<(typeof laid)[number]>(
      SUN_MASS,
      ({ solids }) => sizeOf(solids, 0),
      () => Number.POSITIVE_INFINITY,
    );
    meetings.seat(laid, 0);
    meetings.open(laid[0], laid[1]);
    meetings.seat(laid, 1e10);
    assert.ok(meetings.meets(laid[0], laid[1]));
    return [1e10, 2e10].map((time) =>
      meetings.lumpOf(laid[0], time).map(({ gathered }) => gathered),
    );
  };
  const least = 2.3e-162;
  assert.ok(least * least === Number.MIN_VALUE);
  assert.deepEqual(gatheredOf(least), gatheredOf(0));
});
