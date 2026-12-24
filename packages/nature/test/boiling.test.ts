import assert from "node:assert/strict";
import { test } from "node:test";
import { hostOf, sunOf } from "../forming/seen.ts";
import { boiledOf, escapingOf, holdingOf } from "../src/boiling.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  EARTH_MASS,
  EARTH_RADIUS,
  GAS_WEIGHT,
  GRAVITY,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import {
  clearedOf,
  clearingOf,
  type Enveloped,
  fadingOf,
  partingOf,
  strippedOf,
} from "../src/shedding.ts";
import { outflowTrackOf } from "../src/unbound.ts";

const AU = ASTRONOMICAL_UNIT;
const ROGERS = {
  orbit: 0.1 * AU,
  surface: 3e5,
  fading: (1e5 / Math.LN10) * YEAR,
  ends: [7.2e5 * YEAR, 3e6 * YEAR],
  begun: -3e6 * YEAR,
  rows: [
    { core: 4, heat: 600, gas: 0.13, left: [0.019, 0.0155] },
    { core: 4, heat: 900, gas: 0.073, left: [0.0052, 0.0036] },
    { core: 6, heat: 900, gas: 0.178, left: [0.027, 0.0225] },
    { core: 8, heat: 1200, gas: 0.24, left: [0.033, 0.028] },
    { core: 8, heat: 1500, gas: 0.134, left: [0.0135, 0.0106] },
  ],
};

const fortneyOf = (mass: number, rock = 2 / 3) => {
  const size = Math.log10(mass);
  return (
    ((0.0592 * rock + 0.0975) * size ** 2 +
      (0.2337 * rock + 0.4938) * size +
      0.3102 * rock +
      0.7932) *
    EARTH_RADIUS
  );
};

const fallingOf = (heat: number) => {
  const turning = Math.sqrt((GRAVITY * SUN_MASS) / ROGERS.orbit ** 3);
  const height = Math.sqrt((BOLTZMANN * heat) / (GAS_WEIGHT * DALTON)) / turning;
  const first = ROGERS.surface / (Math.sqrt(2 * Math.PI) * height);
  return (time: number) => first * Math.exp(-time / ROGERS.fading);
};

test("the detailed outflow keeps the gas Rogers and others 2024 keep, within a factor of two", () => {
  for (const { core, heat, gas, left } of ROGERS.rows) {
    const mass = core * EARTH_MASS;
    const { nodes } = outflowTrackOf({
      core: mass,
      coreRadius: fortneyOf(core),
      envelope: gas * mass,
      start: 0,
      end: ROGERS.ends[1],
      heat: () => heat,
      density: fallingOf(heat),
      fading: ROGERS.fading,
      begun: ROGERS.begun,
    });
    for (const [at, end] of ROGERS.ends.entries()) {
      const after = nodes.findIndex(({ time }) => time >= end);
      const [one, two] = [nodes[after - 1], nodes[after]];
      const held =
        one.envelope + ((two.envelope - one.envelope) * (end - one.time)) / (two.time - one.time);
      const ratio = held / mass / left[at];
      assert.ok(ratio > 0.5 && ratio < 2, `${core} at ${heat} K: ${ratio}`);
    }
  }
});

test("the fast outflow keeps the gas the detailed one keeps, within a factor of two", () => {
  for (const { core, heat, gas } of ROGERS.rows) {
    const mass = core * EARTH_MASS;
    const density = fallingOf(heat);
    const shared = { start: 0, end: ROGERS.ends[1], fading: ROGERS.fading, begun: ROGERS.begun };
    const { nodes } = outflowTrackOf({
      ...shared,
      core: mass,
      coreRadius: fortneyOf(core),
      envelope: gas * mass,
      heat: () => heat,
      density,
    });
    const fast = boiledOf(
      { core: mass, radius: fortneyOf(core), gas: gas * mass },
      {
        from: shared.start,
        to: shared.end,
        fading: shared.fading,
        begun: shared.begun,
        around: (time) => ({ heat, density: density(time) }),
      },
    );
    const ratio = fast.gas / nodes[nodes.length - 1].envelope;
    assert.ok(ratio > 0.5 && ratio < 2, `${core} at ${heat} K: ${ratio}`);
  }
});

test("nothing leaves a planet whose disk is as dense as the gas at its sonic point", () => {
  const mass = 3 * EARTH_MASS;
  assert.equal(escapingOf(mass, 1e-6, 1e-6, 800), 0);
  assert.equal(escapingOf(mass, 1e-6, 2e-6, 800), 0);
  const around = () => ({ heat: 800, density: 1e-3 });
  const held = boiledOf(
    { core: mass, radius: fortneyOf(3), gas: 0.02 * mass },
    { from: 0, to: 1e7 * YEAR, fading: 1e5 * YEAR, around, begun: ROGERS.begun },
  );
  assert.ok(Math.abs(held.gas / (0.02 * mass) - 1) < 1e-6, `${held.gas / (0.02 * mass)}`);
});

test("the density that holds a loss is the one that gives it", () => {
  const mass = 5 * EARTH_MASS;
  for (const outside of [0, 1e-9, 1e-6]) {
    for (const held of [1.001, 1.5, 4, 1e3]) {
      const density = held * Math.max(outside, 1e-8);
      const loss = escapingOf(mass, density, outside, 900);
      assert.ok(Math.abs(holdingOf(mass, loss, outside, 900) / density - 1) < 1e-6);
    }
  }
});

test("half the step keeps the same gas", () => {
  const host = hostOf(1, 4);
  const { metals, gas: disk } = sunOf(3, host);
  const place = { star: host.mass, metals, disk, hardAt: () => 0 };
  for (const [solids, orbit, share] of [
    [4, 0.3, 0.1],
    [3, 1, 0.05],
    [8, 0.1, 0.2],
  ]) {
    const mass = solids * EARTH_MASS;
    const boiling = {
      from: disk.end,
      to: disk.end + 1e7 * YEAR,
      around: clearingOf(place, orbit * AU),
      fading: fadingOf(host.mass),
      begun: 0,
    };
    const body = { core: mass, radius: fortneyOf(solids), gas: share * mass };
    const [whole, half] = [1, 0.5].map((stepShare) => boiledOf(body, { ...boiling, stepShare }));
    const kept = half.gas / whole.gas;
    assert.ok(Math.abs(kept - 1) < 0.05, `${solids} at ${orbit} AU: ${kept}`);
  }
});

test("a heavy cold planet keeps its gas", () => {
  const mass = 10 * EARTH_MASS;
  const held = boiledOf(
    { core: mass, radius: fortneyOf(10), gas: 0.02 * mass },
    {
      from: 0,
      to: 1e7 * YEAR,
      fading: 1.6e5 * YEAR,
      around: (time) => ({ heat: 40, density: 1e-10 * Math.exp(-time / (1.6e5 * YEAR)) }),
      begun: ROGERS.begun,
    },
  );
  const kept = held.gas / (0.02 * mass);
  assert.ok(kept > 0.999 && kept <= 1, `${kept}`);
});

test("a giant and a bare core pass the clearing of the disk as they are", () => {
  const host = hostOf(1, 4);
  const { metals, gas: disk } = sunOf(3, host);
  const place = { star: host.mass, metals, disk, hardAt: () => 0 };
  const bodies = [
    { solids: 12 * EARTH_MASS, gas: 90 * EARTH_MASS, orbit: 3 * AU, gathered: [1] },
    { solids: 2 * EARTH_MASS, gas: 0, orbit: 0.2 * AU, gathered: [1] },
  ];
  assert.deepEqual(clearedOf(bodies, place), bodies);
});

test("a drawn planet loses as its disk clears what a made body of its solids and gas loses, goes on losing it to its age, and keeps its solids", () => {
  const host = hostOf(1, 4);
  const { metals, gas: disk } = sunOf(3, host);
  const place = { star: host.mass, metals, disk, hardAt: () => 0 };
  const planets = [
    [0.4, 0.1, 0.3],
    [2, 0.1, 0.5],
    [4, 0.1, 0.5],
    [3, 0, 0.2],
  ].map(([mass, share, orbit]) => ({
    mass: mass * EARTH_MASS,
    envelope: share * mass * EARTH_MASS,
    orbit: orbit * AU,
    seed: mass,
  }));
  const settled = disk.end + 1e7 * YEAR;
  const stripped = strippedOf(planets, place, settled);
  const lit = { ...place, hardAt: () => 0.5 * 4 * Math.PI * AU ** 2 };
  const [young, old] = [settled, 5e9 * YEAR].map((age) => strippedOf(planets, lit, age));
  for (const [at, { mass, envelope, orbit }] of planets.entries()) {
    const [made] = clearedOf(
      [{ solids: mass - envelope, gas: envelope, orbit, gathered: [] }],
      place,
    );
    const after = stripped[at];
    assert.equal(after.envelope, made.gas);
    assert.equal(after.mass, made.solids + made.gas);
    assert.deepEqual([after.orbit, after.seed], [orbit, planets[at].seed]);
    assert.ok(old[at].envelope <= young[at].envelope);
    assert.ok(Math.abs((old[at].mass - old[at].envelope) / made.solids - 1) < 1e-12);
  }
  assert.ok(old[1].envelope < 0.9 * young[1].envelope);
  assert.ok(stripped[0].envelope < 0.01 * planets[0].envelope);
  assert.ok(stripped[2].envelope > 0.1 * planets[2].envelope);
});

test("the gas round a planet thins no faster than its pace, before its disk ends and after", () => {
  for (const suns of [0.1, 0.3, 1, 2]) {
    const host = hostOf(suns, 6);
    const fading = fadingOf(host.mass);
    for (let seed = 0; seed < host.count; seed++) {
      const { metals, gas: disk } = sunOf(seed, host);
      const place = { star: host.mass, metals, disk, hardAt: () => 0 };
      for (const orbit of [0.1, 0.3, 1, 5]) {
        const label = `${suns} Suns, disk ${seed}, ${orbit} AU`;
        const parted = partingOf(disk, orbit * AU, fading) ?? Number.NaN;
        assert.ok(parted > 0 && parted < disk.end, `${label}: ${parted / disk.end}`);
        const around = clearingOf(place, orbit * AU);
        const [held, late] = [parted, disk.end].map((time) => around(time).density);
        assert.ok(held > 0 && late > 0, `${label}: ${held} ${late}`);
        const pace = (disk.end - parted) / Math.log(held / late) / fading;
        assert.ok(Math.abs(pace - 1) < 1e-6, `${label}: ${pace}`);
        const surface = disk.surfaceAt(orbit * AU, parted);
        const before = disk.surfaceAt(orbit * AU, parted - disk.end / 64);
        const slowed = (fading * Math.log(before / surface)) / (disk.end / 64);
        assert.ok(slowed < 1.01, `${label}: ${slowed}`);
      }
    }
  }
});

test("a planet of 5 Earths keeps its gas as a disk clears at 0.5 AU round a Sun and at 0.1 AU round 0.3 Suns", () => {
  for (const [suns, orbit] of [
    [1, 0.5],
    [0.3, 0.1],
  ]) {
    const host = hostOf(suns, 6);
    for (let seed = 0; seed < host.count; seed++) {
      const { metals, gas: disk } = sunOf(seed, host);
      const place = { star: host.mass, metals, disk, hardAt: () => 0 };
      const body = {
        solids: 5 * EARTH_MASS,
        gas: 0.25 * EARTH_MASS,
        orbit: orbit * AU,
        gathered: [1],
      };
      const [cleared] = clearedOf([body], place);
      const kept = cleared.gas / body.gas;
      assert.ok(kept > 0.5, `${suns} Suns, disk ${seed}: ${kept}`);
    }
  }
});

test("an envelope starts no older than its planet, and the gas it cannot hold so young leaves at once", () => {
  const host = hostOf(1, 8);
  const { metals, gas: disk } = sunOf(7, host);
  const place = { star: host.mass, metals, disk, hardAt: () => 0 };
  const mass = 1.2 * EARTH_MASS;
  const body = { core: mass, radius: fortneyOf(1.2), gas: 0.15 * mass };
  const around = clearingOf(place, 0.2 * AU);
  const shared = { fading: fadingOf(host.mass), begun: 0 };
  const fast = boiledOf(body, { ...shared, from: disk.end, to: disk.end + YEAR, around });
  const { burst } = outflowTrackOf({
    ...shared,
    core: mass,
    coreRadius: body.radius,
    envelope: body.gas,
    start: disk.end,
    end: disk.end + YEAR,
    heat: (time) => around(time).heat,
    density: (time) => around(time).density,
  });
  assert.ok(fast.burst > 0.5 * body.gas && burst > 0.5 * body.gas, `${fast.burst} ${burst}`);
  const ratio = (body.gas - fast.burst) / (body.gas - burst);
  assert.ok(ratio > 0.5 && ratio < 2, `${ratio}`);
  const old = boiledOf(body, {
    ...shared,
    begun: -1e12 * YEAR,
    from: disk.end,
    to: disk.end + YEAR,
    around,
  });
  assert.equal(old.burst, 0);
});

test("the detailed track bursts the whole envelope of a planet whose disk has left no gas round it", async (t) => {
  const host = hostOf(1, 8);
  const { metals, gas: disk } = sunOf(0, host);
  const place = { star: host.mass, metals, disk, hardAt: () => 0 };
  const mass = 1.2 * EARTH_MASS;
  const body = { core: mass, radius: fortneyOf(1.2), gas: 0.04 * mass };
  const lit = clearingOf(place, 0.1 * AU);
  const around = (time: number) => ({ ...lit(time), density: 0 });
  await t.test("round disk 0 of a Sun at 0.1 AU", () => {
    const shared = { fading: fadingOf(host.mass), begun: 0 };
    const fast = boiledOf(body, { ...shared, from: disk.end, to: disk.end + YEAR, around });
    const { burst, ended } = outflowTrackOf({
      ...shared,
      core: mass,
      coreRadius: body.radius,
      envelope: body.gas,
      start: disk.end,
      end: disk.end + YEAR,
      heat: (time) => around(time).heat,
      density: (time) => around(time).density,
    });
    assert.equal(fast.burst, body.gas);
    assert.equal(burst, body.gas);
    assert.equal(ended, "bare");
  });
});

test("the gas a body loses is booked as what leaves at the start and what flows after", () => {
  const host = hostOf(1, 4);
  const { metals, gas: disk } = sunOf(3, host);
  const place = { star: host.mass, metals, disk, hardAt: () => 0 };
  const bodies: Enveloped[] = [
    [1.2, 0.08, 0.2],
    [4, 0.1, 0.5],
    [3, 0.05, 1],
  ].map(([solids, share, orbit]) => ({
    solids: solids * EARTH_MASS,
    gas: share * solids * EARTH_MASS,
    orbit: orbit * AU,
    gathered: [1],
  }));
  const cleared = clearedOf(bodies, place);
  for (const [at, { solids, gas, lost }] of cleared.entries()) {
    const before = bodies[at];
    assert.equal(solids, before.solids);
    const booked = gas + (lost?.burst ?? Number.NaN) + (lost?.flowed ?? Number.NaN);
    assert.ok(Math.abs(booked / before.gas - 1) < 1e-9, `${at}: ${booked / before.gas}`);
    assert.ok((lost?.flowed ?? -1) >= 0, `${at}: ${lost?.flowed}`);
  }
  assert.ok((cleared[0].lost?.burst ?? 0) > 0);
});

test("a body given more gas than its disk can hold starts with the most it holds, and one that holds none is bare", () => {
  const body = { core: 5.1736e24, radius: 5.9194e6, gas: 1.5169e22 };
  const around = () => ({ heat: 1145, density: 1.6463e-5 });
  const [from, fading] = [3.9122e13, 1.969e12];
  const fast = boiledOf(body, { from, to: from + YEAR, around, fading, begun: 0 });
  const { burst } = outflowTrackOf({
    core: body.core,
    coreRadius: body.radius,
    envelope: body.gas,
    start: from,
    end: from + YEAR,
    heat: () => around().heat,
    density: () => around().density,
    fading,
    begun: 0,
  });
  assert.ok(fast.burst > 0.9 * body.gas, `${fast.burst / body.gas}`);
  const kept = (body.gas - fast.burst) / (body.gas - burst);
  assert.ok(kept > 0.5 && kept < 2, `${kept}`);
  const small = { core: 5.972e22, radius: 1.766e6, gas: 4.813e18 };
  const bare = boiledOf(small, {
    from: 1.5929e13,
    to: 1.5929e13 + YEAR,
    around: () => ({ heat: 306.3, density: 6.2212e-7 }),
    fading: 2.2352e12,
    begun: 0,
  });
  assert.deepEqual([bare.gas, bare.burst], [0, small.gas]);
});

test("an envelope that can keep only what still meets its disk starts with it", () => {
  const body = { core: 1.9606709328302087e23, radius: 2113294.021447795, gas: 870649613162046200 };
  const around = () => ({ heat: 103.11866040779977, density: 1.0235950203698575e-10 });
  const from = 208652338425927.44;
  const boiled = boiledOf(body, {
    from,
    to: from + YEAR,
    around,
    fading: 9422886788128.525,
    begun: 0,
  });
  assert.ok(boiled.burst > 0 && boiled.burst < body.gas, `${boiled.burst / body.gas}`);
});
