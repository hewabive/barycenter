import assert from "node:assert/strict";
import { test } from "node:test";
import { COUNTED } from "../solar/card.ts";
import { EARTH_OXYGEN, THICK_AIR } from "../src/physics.ts";
import { remadeBody, SOLAR_NOW } from "../src/remade.ts";
import { COAT_OXYGEN, rustedUnder, rustOf } from "../src/rust.ts";
import { type Named, RUNS } from "../src/solar.ts";
import { GASES, type Gas, type Physics, type Surface } from "../src/types.ts";

const bodyOf = (name: Named, detail = 1) => remadeBody(RUNS.R0, name, SOLAR_NOW, detail);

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

const GRAY = new Map([
  [
    "R6 at detail 1",
    {
      met: (air: number) => air === 0,
      why: "light takes the gas its rock gives after that light has sunk under the start of the flow, in the same step, so this Mars ends bare: issue #548, air-escape.md",
    },
  ],
  [
    "R2 at detail 4",
    {
      met: (air: number) => air >= THICK_AIR,
      why: "no hydrogen leaks from its air of over 10 mbar, so the dust of this Mars stays gray: issue #545, moist-leak.md",
    },
  ],
]);

test("Mars is rusted in every run and at every detail", async (t) => {
  for (const run of COUNTED) {
    for (const detail of [1, 2, 4]) {
      const label = `${run} at detail ${detail}`;
      const mars = remadeBody(RUNS[run], "Mars", SOLAR_NOW, detail);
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
