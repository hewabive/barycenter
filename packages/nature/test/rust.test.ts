import assert from "node:assert/strict";
import { test } from "node:test";
import { COUNTED } from "../solar/card.ts";
import { EARTH_OXYGEN, gravityOf } from "../src/physics.ts";
import { laidRun, SOLAR_NOW } from "../src/runs.ts";
import { COAT_OXYGEN, leftOxygen, rustedUnder, rustOf } from "../src/rust.ts";
import { type Named, RUNS, type RunName } from "../src/solar.ts";
import { GASES, type Gas, type Physics, type Surface } from "../src/types.ts";

const laid = new Map<string, ReturnType<typeof laidRun>>();

function bodyOf(name: Named, run: RunName = "R0", detail = 1): Physics {
  const key = `${run} ${detail}`;
  const made = laid.get(key) ?? laidRun(RUNS[run], SOLAR_NOW, detail);
  laid.set(key, made);
  const physics = made.bodies[name];
  assert.ok(physics !== undefined, `${name} of ${key}`);
  return physics;
}

const pastOf = (physics: Physics, change: (step: Surface) => Surface): Physics => {
  const { vent } = physics;
  assert.ok(vent !== undefined);
  return { ...physics, vent: { ...vent, past: vent.past.map(change) } };
};

const airOf = (shares: Partial<Record<Gas, number>>) => GASES.map((gas) => shares[gas] ?? 0);

test("a coat of dust that hides rock takes the oxygen of its iron, 17 to 20 percent of it oxide", () => {
  const ofOxide = (share: number) => (2e-6 * 2900 * share) / 0.1597 / 2;
  assert.ok(COAT_OXYGEN > ofOxide(0.17) && COAT_OXYGEN < ofOxide(0.2), `${COAT_OXYGEN}`);
});

const BARED = {
  met: (air: number) => air === 0,
  why: "light takes the gas its rock gives after that light has sunk under the start of the flow, in the same step, so this Mars ends bare: issue #548, air-escape.md",
};
const GRAY = new Map([
  ["R1 at detail 1", BARED],
  ["R1 at detail 2", BARED],
  ["R6 at detail 1", BARED],
]);

test("Mars is rusted in every run and at every detail", async (t) => {
  for (const run of COUNTED) {
    for (const detail of [1, 2, 4]) {
      const label = `${run} at detail ${detail}`;
      const mars = bodyOf("Mars", run, detail);
      const gray = GRAY.get(label);
      assert.ok(gray === undefined ? mars.air > 0 : gray.met(mars.air), `${label}: ${mars.air}`);
      await t.test(label, { todo: gray?.why ?? false }, () => {
        const rust = rustOf(mars);
        assert.ok(rust > 0.99, `${rust}`);
      });
    }
  }
});

test("the Moon, Mercury and Io hold no air and no rust", () => {
  for (const name of ["Moon", "Mercury", "Io"] as const) {
    assert.equal(rustOf(bodyOf(name)), 0, name);
  }
});

test("the air of Mars loses the hydrogen measured, and as much on both sides of 10 mbar", () => {
  const mars = bodyOf("Mars");
  const pull = gravityOf(mars.mass, mars.radius);
  const face = 4 * Math.PI * mars.radius ** 2;
  const last = mars.vent?.past.at(-1);
  assert.ok(last !== undefined);
  const measured = airOf({ "carbon dioxide": 0.95, nitrogen: 0.0497, water: 0.0003 });
  const hydrogen = (change: Partial<Surface>) =>
    4 *
    6.02214e23 *
    face *
    leftOxygen({ ...last, air: 636, heat: 210, gases: measured, ...change }, pull);
  const now = hydrogen({});
  assert.ok(now > 1e26 && now < 11e26, `${now}`);
  for (const air of [101, 999, 1001, 4999]) {
    assert.equal(hydrogen({ air, heat: 212 }), now, `${air} Pa`);
  }
  const outside: Partial<Surface>[] = [
    { air: 5001, heat: 212 },
    { air: 99 },
    { heat: 194 },
    { air: 1300, heat: 196 },
    { heat: 241 },
    { gases: airOf({ "carbon dioxide": 0.4, nitrogen: 0.5997, water: 0.0003 }) },
    { gases: airOf({ "carbon dioxide": 1 }) },
  ];
  for (const change of outside) {
    const left = hydrogen(change);
    assert.ok(left < 0.05 * now, `${JSON.stringify(change)}: ${left}`);
  }
});

test("a Mars rusts only while its air lets hydrogen go and outpaces its reducing gas", () => {
  const air = 600;
  const mars = pastOf({ ...bodyOf("Mars"), air }, (step) => ({ ...step, air }));
  const gases = (shares: Partial<Record<Gas, number>>) =>
    rustOf(pastOf(mars, (step) => ({ ...step, gases: airOf(shares) })));
  assert.ok(gases({ "carbon dioxide": 0.999, water: 0.001 }) > 0.99);
  assert.equal(gases({ "carbon dioxide": 1 }), 0);
  assert.equal(gases({ hydrogen: 0.999, water: 0.001 }), 0);
  assert.equal(gases({ water: 1 }), 0);
  assert.equal(rustOf(pastOf(mars, (step) => ({ ...step, reducing: 1e9 }))), 0);
  assert.equal(rustOf(pastOf(mars, (step) => ({ ...step, heat: 1500 }))), 0);
  assert.equal(rustOf({ ...mars, air: 0 }), 0);
});

test("free oxygen rusts the ground, straight in its logarithm, and the rust outlasts it", () => {
  assert.equal(rustedUnder(0), 0);
  assert.equal(rustedUnder(1e-6 * EARTH_OXYGEN), 0);
  assert.ok(Math.abs(rustedUnder(Math.sqrt(3e-9) * EARTH_OXYGEN) - 0.5) < 1e-9);
  assert.equal(rustedUnder(4e-3 * EARTH_OXYGEN), 1);
  assert.equal(rustedUnder(EARTH_OXYGEN), 1);
  const earth = pastOf(bodyOf("Earth"), (step) => ({
    ...step,
    air: 1e5,
    gases: airOf({ nitrogen: 1 }),
  }));
  assert.equal(rustOf(earth), 0);
  const { length } = earth.vent?.past ?? [];
  const aired = (at: number) => {
    let index = 0;
    return pastOf(earth, (step) =>
      index++ === at ? { ...step, gases: airOf({ nitrogen: 0.8, oxygen: 0.2 }) } : step,
    );
  };
  assert.equal(rustOf(aired(length - 1)), 1);
  assert.equal(rustOf(aired(length - 5)), 1);
});
