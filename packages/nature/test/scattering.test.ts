import assert from "node:assert/strict";
import { test } from "node:test";
import { ASTRONOMICAL_UNIT, GRAVITY, JUPITER_MASS, SUN_MASS, SUN_RADIUS } from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import { type Passer, scatter } from "../src/scattering.ts";

const AU = ASTRONOMICAL_UNIT;
const STEPS = 8e4;
const HEAVY = 4 * JUPITER_MASS;
const JUPITER_RADIUS = 7.1492e7;

const passer = (id: number, mass: number, orbit: number, rest: Partial<Passer> = {}): Passer => ({
  id,
  mass,
  radius: JUPITER_RADIUS,
  orbit: orbit * AU,
  stretch: 0,
  tilt: 0,
  ...rest,
});

const passedBy = (passers: Passer[], steps: number, luck: number, surface = SUN_RADIUS) => {
  const masses = new Map(passers.map(({ id, mass }) => [id, mass]));
  const found = scatter(passers, {
    star: SUN_MASS,
    surface,
    steps,
    random: createRandom(luck),
    join: (one, two) => {
      const mass = (masses.get(one) ?? 0) + (masses.get(two) ?? 0);
      const id = 10 * one + two + 100;
      masses.set(id, mass);
      return { id, mass, radius: JUPITER_RADIUS };
    },
  });
  return found;
};

const heldBy = (bodies: Passer[]) =>
  bodies.reduce(
    ({ energy, momentum }, { mass, orbit, stretch, tilt }) => ({
      energy: energy - (GRAVITY * SUN_MASS * mass) / (2 * orbit),
      momentum:
        momentum +
        mass * Math.sqrt(GRAVITY * SUN_MASS * orbit * (1 - stretch * stretch)) * Math.cos(tilt),
    }),
    { energy: 0, momentum: 0 },
  );

test("bodies too light to pull each other keep their paths over ten thousand steps", () => {
  const laid = [
    passer(0, 1, 1, { stretch: 0.3, tilt: 0.1, radius: 0 }),
    passer(1, 1, 1.2, { stretch: 0.6, tilt: 0.3, radius: 0 }),
    passer(2, 1, 5, { stretch: 0.8, tilt: 0.05, radius: 0 }),
  ];
  const { passings, steps } = passedBy(laid, 1e4, 1);
  assert.equal(passings.length, 1);
  assert.equal(steps, 1e4);
  for (const [at, { orbit, stretch, tilt }] of passings[0].kept.entries()) {
    assert.ok(Math.abs(orbit / laid[at].orbit - 1) < 1e-5, `${at}: ${orbit / laid[at].orbit}`);
    assert.ok(Math.abs(stretch - laid[at].stretch) < 1e-5 && Math.abs(tilt - laid[at].tilt) < 1e-5);
  }
});

test("two round light bodies are let go past the limit of Gladman 1993, 2.4 times the cube root of their masses in the star's, and followed on inside it or where one is stretched", () => {
  const mass = 1e-7 * SUN_MASS;
  const gap = 2.4 * Math.cbrt((2 * mass) / SUN_MASS);
  const stepsAt = (times: number, stretch = 0) => {
    const laid = [passer(0, mass, 1), passer(1, mass, 1 + times * gap, { stretch })];
    return passedBy(laid, 400, 1).steps;
  };
  assert.ok(stepsAt(1.03) < 40, `${stepsAt(1.03)}`);
  assert.deepEqual([stepsAt(0.98), stepsAt(1.03, gap)], [400, 400]);
});

test("giants that cross end apart, one with one left, or at the last turn, and what leaves, falls or merges takes its share of what they held", () => {
  let [ended, lost] = [0, 0];
  for (let luck = 1; luck <= 12; luck++) {
    const laid = [5, 5.5, 6.2].map((orbit, id) =>
      passer(id, HEAVY, orbit, { stretch: 0.1, tilt: 0.05 }),
    );
    const { passings, steps, apart } = passedBy(laid, STEPS, luck);
    const before = heldBy(laid);
    const gone = passings.flatMap(({ out, down }) => [...out, ...down]);
    const last = passings[passings.length - 1].kept;
    const after = heldBy(last);
    const heat = passings.flatMap(({ met }) => met).reduce((sum, met) => sum + met.heat, 0);
    const energy = gone.reduce((sum, one) => sum + one.energy, after.energy + heat);
    const momentum = gone.reduce((sum, one) => sum + one.momentum, after.momentum);
    assert.ok(Math.abs(energy / before.energy - 1) < 0.02, `${energy / before.energy}`);
    assert.ok(Math.abs(momentum / before.momentum - 1) < 0.02, `${momentum / before.momentum}`);
    const bodies = [...last, ...gone].reduce((sum, { mass }) => sum + mass, 0);
    assert.ok(Math.abs(bodies / (3 * HEAVY) - 1) < 1e-12);
    assert.ok(apart || steps === STEPS, `${steps} steps`);
    ended += apart ? 1 : 0;
    lost += 3 - last.length;
  }
  assert.ok(lost > 1 && ended > 0 && ended < 12, `${lost} lost, ${ended} at rest`);
});

test("a giant that falls into the star takes along only what it held, and the others keep their angular momentum", () => {
  let falls = 0;
  for (let luck = 1; luck <= 60; luck++) {
    let before = [1.5, 2.2, 3.2].map((orbit, id) =>
      passer(id, 2 * HEAVY, orbit, { stretch: 0.6, tilt: 0.1 }),
    );
    for (const { down, out, met, kept } of passedBy(before, 2e4, luck, 10 * SUN_RADIUS).passings) {
      if (down.length === 1 && out.length === 0 && kept.length > 0) {
        const left = heldBy(kept).momentum + down[0].momentum;
        const share = left / heldBy(before).momentum;
        assert.ok(Math.abs(share - 1) < 0.01, `${share} left by the fall of luck ${luck}`);
        falls += 1;
      }
      before = down.length + out.length + met.length > 0 ? kept : before;
    }
  }
  assert.ok(falls > 5, `${falls} falls`);
});

test("two that meet are one body on the path of both, no slower than they fall onto each other", () => {
  const laid = [passer(1, JUPITER_MASS, 1), passer(2, JUPITER_MASS, 1.1)].map((one) => ({
    ...one,
    radius: 40 * JUPITER_RADIUS,
  }));
  const { passings } = passedBy(laid, 1e3, 3);
  const [{ met, kept }] = passings;
  assert.deepEqual(met[0].from, [1, 2]);
  assert.ok(
    kept.length === 1 && Math.abs(kept[0].orbit / AU - 1.05) < 0.05 && kept[0].stretch < 0.1,
  );
  const fall = Math.sqrt((4 * GRAVITY * JUPITER_MASS) / (80 * JUPITER_RADIUS));
  assert.ok(met[0].speed > 0.5 * fall && met[0].speed < 2 * fall, `${met[0].speed / fall}`);
});

test("the same luck gives the same passage, and another luck another", () => {
  const laid = [passer(0, JUPITER_MASS, 5), passer(1, JUPITER_MASS, 5.6)];
  const [one, same, other] = [1, 1, 2].map((luck) => passedBy(laid, 4000, luck));
  assert.deepEqual(one, same);
  assert.notDeepEqual(one, other);
});
