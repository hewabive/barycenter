import assert from "node:assert/strict";
import { test } from "node:test";
import { hostOf, sunOf } from "../forming/seen.ts";
import { boiledOf, escapingOf, holdingOf, STORED } from "../src/boiling.ts";
import { cloudOf, metalsOf } from "../src/cloud.ts";
import type { Encounters } from "../src/encounters.ts";
import { columns, isentropesOf, LABELS, labelOf, lines } from "../src/isentropes.ts";
import { loneWindingOf } from "../src/kindling.ts";
import { lifeIn } from "../src/metals.ts";
import { type GasDisk, gasDiskOf, tidalOf } from "../src/nebula.ts";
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
  agedOf,
  clearedOf,
  clearingOf,
  type Enveloped,
  partedOf,
  strippedOf,
} from "../src/shedding.ts";
import { missesOf } from "../src/solve.ts";
import { outflowTrackOf } from "../src/unbound.ts";
import { type Fineness, PLAIN } from "../src/viscous.ts";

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

test("from the cold side of a disk to its warm one the fast outflow keeps the gas the detailed one keeps, within a tenth", () => {
  const host = hostOf(1, 8);
  const { metals, gas: disk } = sunOf(1, host);
  const place = { star: host.mass, metals, disk, hardAt: () => 0 };
  for (const [solids, share, orbit] of [
    [2, 0.2, 3],
    [2, 0.15, 1.5],
    [2, 0.2, 0.8],
    [2, 0.2, 0.4],
    [4, 0.1, 0.15],
  ]) {
    const mass = solids * EARTH_MASS;
    const { last: start, fading } = partedOf(disk, orbit * AU);
    const end = disk.end + 1e7 * YEAR;
    const around = clearingOf(place, orbit * AU);
    const shared = { fading, begun: 0 };
    const { nodes } = outflowTrackOf({
      ...shared,
      core: mass,
      coreRadius: fortneyOf(solids),
      envelope: share * mass,
      start,
      end,
      heat: (time) => around(time).heat,
      density: (time) => around(time).density,
    });
    const fast = boiledOf(
      { core: mass, radius: fortneyOf(solids), gas: share * mass },
      { ...shared, from: start, to: end, around },
    );
    const ratio = fast.gas / nodes[nodes.length - 1].envelope;
    const label = `${solids} Earths with ${share} of gas at ${orbit} AU`;
    assert.ok(Math.abs(ratio - 1) < 0.1, `${label}: ${ratio}`);
  }
});

test("a planet of a third of the Earth or less keeps nothing of its gas in the light of 300 K and more, nor one of a hundredth at 45 K", () => {
  const fading = 4e4 * YEAR;
  const warm = [300, 500, 800, 1000].flatMap((heat) =>
    [0.05, 0.1, 0.2, 0.3].map((solids) => ({ solids, heat, share: 0.01, first: 1e-6 })),
  );
  const cold = [0.01, 0.02].map((solids) => ({ solids, heat: 45, share: 1e-5, first: 1e-8 }));
  for (const { solids, heat, share, first } of [...warm, ...cold]) {
    const mass = solids * EARTH_MASS;
    const { gas } = boiledOf(
      { core: mass, radius: fortneyOf(solids), gas: share * mass },
      {
        from: 0,
        to: 1e7 * YEAR,
        fading,
        begun: ROGERS.begun,
        around: (time) => ({ heat, density: first * Math.exp(-time / fading) }),
      },
    );
    assert.equal(gas, 0, `${solids} Earths at ${heat} K: ${gas / mass}`);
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
    const { last, fading } = partedOf(disk, orbit * AU);
    const boiling = {
      from: last,
      to: disk.end + 1e7 * YEAR,
      around: clearingOf(place, orbit * AU),
      fading,
      begun: 0,
    };
    const body = { core: mass, radius: fortneyOf(solids), gas: share * mass };
    const [whole, half] = [1, 0.5].map((stepShare) => boiledOf(body, { ...boiling, stepShare }));
    const kept = half.gas / whole.gas;
    assert.ok(Math.abs(kept - 1) < 0.05, `${solids} at ${orbit} AU: ${kept}`);
  }
});

const HOT = [
  { core: 0.1, gas: 1e-5, heat: 349, warm: 1e4 },
  { core: 2, gas: 3e-7, heat: 349, warm: 1e4 },
  { core: 3.27, gas: 2.4e-8, heat: 349, warm: 1e4 },
];

test("the outflow is followed to its end where a core hot from a blow heats the last thin gas", () => {
  for (const { core, gas, heat, warm } of HOT) {
    const mass = core * EARTH_MASS;
    let asked = 0;
    const { misses } = missesOf(() =>
      boiledOf(
        { core: mass, radius: EARTH_RADIUS * core ** 0.27, gas: gas * mass },
        {
          from: 0,
          to: 1e8 * YEAR,
          around: () => {
            asked++;
            return { heat, density: 0, hard: 1e-6 };
          },
          fading: 1e5 * YEAR,
          begun: 0,
          warm: { label: 6.5, heat: warm },
        },
      ),
    );
    const said = `${gas} of a core of ${core} Earths`;
    assert.deepEqual([...misses], [], said);
    assert.ok(asked < 3000, `${said}: ${asked} steps`);
  }
});

test("the last thin gas of a small hot planet leaves with its disk at every length of the step", () => {
  const mass = 0.045 * EARTH_MASS;
  const fading = 6e4 * YEAR;
  const { made: kept, misses } = missesOf(() =>
    [1, 0.5, 0.25, 0.125].map(
      (stepShare) =>
        boiledOf(
          { core: mass, radius: 0.37 * EARTH_RADIUS, gas: 1.7e-8 * mass },
          {
            from: 0,
            to: 1e7 * YEAR,
            around: (time) => ({
              heat: 590,
              density: 7e-5 * Math.exp(-time / fading),
              hard: time > 5e5 * YEAR ? 100 : 0,
            }),
            fading,
            begun: -6e5 * YEAR,
            stepShare,
          },
        ).gas / mass,
    ),
  );
  assert.deepEqual([...misses], []);
  assert.deepEqual(kept, [0, 0, 0, 0]);
});

test("under the failing hard light of its star a planet keeps as much gas at the step as at an eighth of it", () => {
  const mass = 3.71 * EARTH_MASS;
  const keptOf = (gas: number, stepShare: number) =>
    boiledOf(
      { core: mass, radius: 1.75 * EARTH_RADIUS, gas: gas * mass },
      {
        from: 1.4e7 * YEAR,
        to: 5e9 * YEAR,
        around: (time) => ({
          heat: 700,
          density: 0,
          hard: Math.min(35, 2 * (time / (5e8 * YEAR)) ** -1.2),
        }),
        fading: 2.8e5 * YEAR,
        begun: 0,
        warm: { label: 15, heat: 3200 },
        stepShare,
      },
    ).gas / mass;
  assert.deepEqual([keptOf(0.0058, 1), keptOf(0.0058, 0.125)], [0, 0]);
  const kept = keptOf(0.0066, 1) / keptOf(0.0066, 0.125);
  assert.ok(Math.abs(kept - 1) < 0.05, `${kept}`);
});

test("no adiabat of the gas crosses another, and each is known by its pressure at every heat", () => {
  const { heats, pressure } = isentropesOf();
  for (let line = 0; line < lines; line++) {
    const label = LABELS.from + line * LABELS.step;
    for (const [at, heat] of heats.entries()) {
      const own = pressure[line * columns + at];
      const said = `${label.toFixed(1)} at ${heat.toFixed(0)} K`;
      assert.ok(line === 0 || own > pressure[(line - 1) * columns + at], said);
      assert.ok(Math.abs(labelOf(own, heat) - label) < 1e-4, said);
    }
  }
});

test("the thin gas a molten planet keeps in its disk hangs evenly on the gas it had", () => {
  const mass = 3.65 * EARTH_MASS;
  const kept = Array.from({ length: 13 }, (_, step) => {
    const gas = (2.4e-5 + step * 5e-7) * mass;
    return boiledOf(
      { core: mass, radius: 1.41 * EARTH_RADIUS, gas },
      {
        from: 0,
        to: 750 * YEAR,
        around: () => ({ heat: 919, density: 1.7e-8 }),
        fading: 1e5 * YEAR,
        begun: 0,
        warm: { label: 11.25, heat: 33550 },
        molten: true,
      },
    ).gas;
  });
  const apart = Math.max(...kept) / Math.min(...kept);
  assert.ok(apart > 1 && apart < 1.02, `${apart}`);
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

const SWUNG = 0.15;
const JUMPING = [
  { suns: 2, seed: 6, orbit: 0.1 },
  { suns: 0.1, seed: 1, orbit: 5 },
];
const JUMPING_TODO =
  "the gas beside an opening hole falls by jumps from step to step of the disk, over its last hundredth 1.26 times as fast as where the rule parts it 0.1 AU from 2 Suns and 1.24 times 5 AU from 0.1 Suns: issue #728, envelope-loss.md";
const jumpsAt = (suns: number, seed: number, orbit: number) =>
  JUMPING.some((one) => one.suns === suns && one.seed === seed && one.orbit === orbit);
const paceTo = (disk: GasDisk, touched: number, last: number) =>
  10 * Math.log(disk.surfaceAt(touched, 0.99 * last) / disk.surfaceAt(touched, last));

test("the gas round a planet falls with the gas of its disk from when that falls by e within a tenth of its age", () => {
  for (const suns of [0.1, 0.3, 1, 2]) {
    const host = hostOf(suns, 6);
    for (let seed = 0; seed < host.count; seed++) {
      const { metals, gas: disk } = sunOf(seed, host);
      const place = { star: host.mass, metals, disk, hardAt: () => 0 };
      for (const orbit of [0.1, 0.3, 1, 5]) {
        const label = `${suns} Suns, disk ${seed}, ${orbit} AU`;
        const { touched, last, fading } = partedOf(disk, orbit * AU);
        assert.ok(last > 0 && last < disk.end, `${label}: ${last / disk.end}`);
        assert.ok(fading > 0 && fading < 0.1001 * last, `${label}: ${fading / last}`);
        const surfaceAt = (time: number) => disk.surfaceAt(touched, time);
        const slowed = paceTo(disk, touched, last);
        assert.ok(slowed < 1 + SWUNG || jumpsAt(suns, seed, orbit), `${label}: ${slowed}`);
        const around = clearingOf(place, orbit * AU);
        for (const part of [0, 0.5, 1]) {
          const time = last + part * fading;
          const fallen = around(time).density / around(last).density;
          const theirs = time < disk.end ? surfaceAt(time) / surfaceAt(last) : fallen;
          assert.ok(Math.abs(fallen / theirs - 1) < 1e-9, `${label}: ${fallen} ${theirs}`);
        }
        const once = around(last + fading).density / around(last).density;
        assert.ok(Math.abs(once * Math.E - 1) < 1e-3, `${label}: ${once}`);
      }
    }
  }
});

test("the gas beside an opening hole falls no faster just before it parts than where the rule parts it", {
  todo: JUMPING_TODO,
}, () => {
  for (const { suns, seed, orbit } of JUMPING) {
    const { gas: disk } = sunOf(seed, hostOf(suns, 6));
    const { touched, last } = partedOf(disk, orbit * AU);
    const slowed = paceTo(disk, touched, last);
    assert.ok(slowed < 1 + SWUNG, `${suns} Suns, disk ${seed}, ${orbit} AU: ${slowed}`);
  }
});

test("what a planet keeps does not hang on how long the last thin gas of its disk lingers", () => {
  for (const suns of [0.3, 1]) {
    const host = hostOf(suns, 4);
    for (let seed = 0; seed < host.count; seed++) {
      const { metals, gas: disk } = sunOf(seed, host);
      for (const orbit of [0.1, 0.3]) {
        const { last: parted, fading } = partedOf(disk, orbit * AU);
        const age = parted + 24 * fading + 1e7 * YEAR;
        const [short, long] = [8, 24].map((folds) => {
          const ending: GasDisk = {
            ...disk,
            end: parted + folds * fading,
            surfaceAt: (at, time) =>
              disk.surfaceAt(at, Math.min(time, parted)) *
              Math.exp((-3 * Math.max(0, time - parted)) / fading),
          };
          const place = { star: host.mass, metals, disk: ending, hardAt: () => 0 };
          return [2, 5].map((solids) => {
            const gas = 0.1 * solids * EARTH_MASS;
            const body = { mass: solids * EARTH_MASS + gas, envelope: gas, orbit: orbit * AU };
            return strippedOf([body], place, age)[0].envelope / gas;
          });
        });
        assert.ok(short[1] > 0, `${suns} Suns, disk ${seed}, ${orbit} AU: ${short[1]}`);
        for (const [at, kept] of short.entries()) {
          const label = `${suns} Suns, disk ${seed}, ${orbit} AU, body ${at}`;
          assert.ok(Math.abs(long[at] - kept) <= 0.1 * kept, `${label}: ${kept} ${long[at]}`);
        }
      }
    }
  }
});

const shiningOf = (mass: number, metals: number) => ({
  mass,
  glow: (time: number) => lifeIn(mass, metals, Math.max(time, 1e4 * YEAR)).glow,
  ...loneWindingOf(mass, metals),
});

test("what a planet keeps as its disk clears hangs little on the cells and the steps of the disk", () => {
  const finest: Fineness = { cells: 2, steps: 2 };
  for (const [suns, orbit, solids, share] of [
    [0.1, 0.1, 2, 0.02],
    [0.3, 0.1, 5, 0.05],
    [0.3, 0.1, 5, 0.2],
    [0.3, 0.3, 3, 0.1],
    [0.5, 0.1, 5, 0.05],
    [1, 0.1, 5, 0.05],
  ]) {
    const kept: [number[], number[]] = [[], []];
    for (let seed = 1; seed <= 6; seed++) {
      const mass = suns * SUN_MASS;
      const cloud = cloudOf(seed);
      const metals = metalsOf(cloud);
      const star = shiningOf(mass, metals);
      for (const [at, finer] of [PLAIN, finest].entries()) {
        const disk = gasDiskOf(star, cloud, 0.5, null, 0, finer);
        const place = { star: mass, metals, disk, hardAt: () => 0 };
        const gas = share * solids * EARTH_MASS;
        const body = { solids: solids * EARTH_MASS, gas, orbit: orbit * AU, gathered: [1] };
        kept[at].push(clearedOf([body], place)[0].gas / gas);
      }
    }
    const [plain, finer] = kept;
    const label = `${suns} Suns, ${solids} Earths at ${orbit} AU: ${kept.map((all) => all.map((one) => one.toFixed(3)).join(" ")).join(" | ")}`;
    assert.ok(Math.max(...finer) > 0.01, label);
    const [ours, theirs] = [plain, finer].map((all) => all.reduce((sum, one) => sum + one, 0));
    assert.ok(Math.abs(ours / theirs - 1) < 0.05, label);
  }
});

test("a planet of 5 Earths keeps its gas as a disk clears at 0.5 AU round a Sun and at 0.2 AU round 0.3 Suns", () => {
  for (const [suns, orbit] of [
    [1, 0.5],
    [0.3, 0.2],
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

test("a planet at the inner edge of a disk its companions keep narrow is touched by the gas at the rim, and keeps as much whether that rim lies just within the place it is touched at or beyond", () => {
  const host = hostOf(1, 8);
  const cloud = cloudOf(8);
  const metals = metalsOf(cloud);
  const star = shiningOf(host.mass, metals);
  const orbit = AU;
  const body = { solids: 8 * EARTH_MASS, gas: 1.6 * EARTH_MASS, orbit, gathered: [1] };
  const kept = [1.2, 2.07, 2.2499, 2.2501, 4].map((wide) => {
    const mate = { mass: host.mass, orbit: 1, stretch: 0 };
    const apart = (wide * orbit) / tidalOf(host.mass, mate, () => 0);
    const disk = gasDiskOf(star, cloud, 0.5, { ...mate, orbit: apart }, orbit);
    assert.ok(Math.abs(disk.rim / (wide * orbit) - 1) < 1e-9);
    const place = { star: host.mass, metals, disk, hardAt: () => 0 };
    const { touched } = partedOf(disk, orbit);
    assert.ok(disk.surfaceAt(touched, 0.5 * disk.end) > 0, `no gas at ${touched / orbit} edges`);
    return clearedOf([body], place)[0].gas / body.gas;
  });
  assert.ok(
    kept.every((share) => share > 0 && share <= 1),
    kept.join(" "),
  );
  assert.ok(Math.abs(kept[2] / kept[3] - 1) < 0.02, kept.join(" "));
});

test("an envelope starts no older than its planet, and the gas it cannot hold so young leaves at once", () => {
  const host = hostOf(1, 8);
  const { metals, gas: disk } = sunOf(7, host);
  const place = { star: host.mass, metals, disk, hardAt: () => 0 };
  const mass = 1.2 * EARTH_MASS;
  const body = { core: mass, radius: fortneyOf(1.2), gas: 0.15 * mass };
  const around = clearingOf(place, 0.1 * AU);
  const { last: from, fading } = partedOf(disk, 0.1 * AU);
  const shared = { fading, begun: 0 };
  const fast = boiledOf(body, { ...shared, from, to: from + YEAR, around });
  const { burst } = outflowTrackOf({
    ...shared,
    core: mass,
    coreRadius: body.radius,
    envelope: body.gas,
    start: from,
    end: from + YEAR,
    heat: (time) => around(time).heat,
    density: (time) => around(time).density,
  });
  assert.ok(fast.burst > 0.5 * body.gas && burst > 0.5 * body.gas, `${fast.burst} ${burst}`);
  const ratio = (body.gas - fast.burst) / (body.gas - burst);
  assert.ok(ratio > 0.5 && ratio < 2, `${ratio}`);
  const old = boiledOf(body, {
    ...shared,
    begun: -1e12 * YEAR,
    from,
    to: from + YEAR,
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
    const shared = { fading: partedOf(disk, 0.1 * AU).fading, begun: 0 };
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
    [1.2, 0.08, 0.1],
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

test("an envelope that starts with the most gas that still meets its disk starts with what the search found, not with what the same question tells once more: the gas left goes evenly with the density of the disk", () => {
  const body = { core: 2.165282590013303e24, radius: 4537326.292876575, gas: 1.365028649885878e20 };
  const from = 23713872881008.902;
  const kept = Array.from({ length: 41 }, (_, at) => {
    const density = 1.8005267946233565e-6 * (1 + 1e-5 * (at - 20));
    const around = () => ({ heat: 583.6355714272884, density, hard: 0 });
    const { burst } = boiledOf(body, {
      from,
      to: from + 1e-6 * YEAR,
      around,
      fading: 2265897585908.7725,
      begun: 0,
    });
    return (body.gas - burst) / body.gas;
  });
  for (const [at, share] of kept.entries()) {
    const even = kept[0] + ((kept[40] - kept[0]) * at) / 40;
    assert.ok(share > 0.5 && share < 1, `${share}`);
    assert.ok(Math.abs(share / even - 1) < 1e-4, `${at}: ${share} beside ${even}`);
  }
});

test("an envelope whose still gas would be pressed past every known adiabat starts with what cools within its age", () => {
  const body = { core: 7.084458235434157e25, radius: 12167209.676566882, gas: 2.45819815610817e25 };
  const around = () => ({ heat: 1611.9521125218014, density: 3.8687458976237865e-8 });
  const from = 68931883530100.664;
  const keptOf = (begun: number, gas = body.gas) => {
    const { burst } = boiledOf(
      { ...body, gas },
      { from, to: from + YEAR, around, fading: 0.1 * from, begun },
    );
    return (gas - burst) / body.core;
  };
  const { burst } = outflowTrackOf({
    core: body.core,
    coreRadius: body.radius,
    envelope: body.gas,
    start: from,
    end: from + YEAR,
    heat: () => around().heat,
    density: () => around().density,
    fading: 0.1 * from,
    begun: 0,
  });
  const kept = keptOf(0);
  const ratio = (kept * body.core) / (body.gas - burst);
  assert.ok(ratio > 0.5 && ratio < 2, `${kept} ${ratio}`);
  for (const share of [0.2, 0.5, 0.9]) {
    assert.ok(
      Math.abs(keptOf(0, share * kept * body.core) / (share * kept) - 1) < 1e-9,
      `${share}`,
    );
  }
  assert.ok(Math.abs(keptOf(0, 0.7 * body.gas) / kept - 1) < 1e-3, `${keptOf(0, 0.7 * body.gas)}`);
  assert.ok(keptOf(-20 * from) > 2 * kept, `${keptOf(-20 * from)}`);
});

test("an envelope that could meet its disk on several adiabats starts on the warmest, where its cooling brings it first", () => {
  const body = {
    core: 1.0346079578807321e25,
    radius: 8966931.259549407,
    gas: 8.744665196874535e23,
  };
  const around = () => ({ heat: 546.2473230498555, density: 9.669412889264697e-7 });
  const from = 166183631648583;
  const shared = { fading: 0.1 * from, begun: 0 };
  const fast = boiledOf(body, { ...shared, from, to: from + YEAR, around });
  const { burst } = outflowTrackOf({
    ...shared,
    core: body.core,
    coreRadius: body.radius,
    envelope: body.gas,
    start: from,
    end: from + YEAR,
    heat: () => around().heat,
    density: () => around().density,
  });
  const ratio = (body.gas - fast.burst) / (body.gas - burst);
  assert.ok(ratio > 0.5 && ratio < 2, `${ratio}`);
});

const BIERSTEKER = [
  { core: 3, radius: 1.32, orbit: 0.5, gas: 0.005, half: 0.044 },
  { core: 3, radius: 1.32, orbit: 0.5, gas: 0.02, half: 0.052 },
  { core: 3, radius: 1.32, orbit: 0.5, gas: 0.05, half: 0.072 },
  { core: 3, radius: 1.32, orbit: 0.5, gas: 0.12, half: 0.118 },
  { core: 3, radius: 1.32, orbit: 1, gas: 0.02, half: 0.056 },
  { core: 3, radius: 1.32, orbit: 1, gas: 0.12, half: 0.128 },
  { core: 3, radius: 1.32, orbit: 2, gas: 0.12, half: 0.13 },
  { core: 5, radius: 1.5, orbit: 0.5, gas: 0.05, half: 0.084 },
];

test("a planet at 0.5 to 2 AU struck at its speed of escape loses half its envelope to a body within a factor of two of the mass Biersteker and Schlichting (2019, their figures 7 to 9) find", () => {
  for (const { core, radius: wide, orbit, gas: share, half } of BIERSTEKER) {
    const [mass, radius] = [core * EARTH_MASS, wide * EARTH_RADIUS];
    const from = 5e7 * YEAR;
    const base = 2000;
    const walkedOf = (label: number, heat: number, years: number) =>
      boiledOf(
        { core: mass, radius, gas: share * mass },
        {
          from,
          to: from + years * YEAR,
          around: () => ({ heat: 279 / Math.sqrt(orbit), density: 0 }),
          fading: 1e5 * YEAR,
          begun: 0,
          molten: true,
          warm: { label, heat },
        },
      );
    let [low, high] = [0, 25];
    for (let round = 0; round < 40; round++) {
      const middle = 0.5 * (low + high);
      const hotter = (walkedOf(middle, base, 1).warm?.heat ?? 0) > base;
      [low, high] = hotter ? [middle, high] : [low, middle];
    }
    const lostBy = (part: number) => {
      const heat = base + (part * GRAVITY * mass) / radius / STORED;
      return 1 - walkedOf(low, heat, 1e8).gas / (share * mass);
    };
    const [light, heavy] = [lostBy(half / 2), lostBy(2 * half)];
    const said = `${core} Earths at ${orbit} AU, ${share} of gas: ${light} at half their mass, ${heavy} at twice`;
    assert.ok(light < 0.5 && heavy > 0.5, said);
  }
});

test("two planets that merge hand on the gas, the solids and the heat of both, and the blow takes gas that the same pair laid together softly keeps", () => {
  const host = hostOf(1, 4);
  const { metals, gas: disk } = sunOf(3, host);
  const place = { star: host.mass, metals, disk, hardAt: () => 0 };
  const made: Enveloped[] = [2.5, 1.5].map((solids, at) => ({
    solids: solids * EARTH_MASS,
    gas: 0.05 * solids * EARTH_MASS,
    orbit: (1.5 + 0.2 * at) * AU,
    gathered: [solids],
  }));
  const cleared = clearedOf(made, place);
  const time = disk.end + 5e7 * YEAR;
  const solids = made[0].solids + made[1].solids;
  const mergedAt = (speed: number) => {
    const seat = { orbit: 1.6 * AU, stretch: 0.1, tilt: 0 };
    const planet = { id: 2, solids, gas: 0, gathered: [4], seeds: 2, ...seat };
    const encounter = {
      time,
      stood: made.map(({ solids, orbit }, id) => ({
        id,
        solids,
        gas: 0,
        orbit,
        stretch: 0.1,
        tilt: 0,
      })),
      moved: [{ id: 2, solids, gas: 0, ...seat }],
      joined: [{ from: [0, 1], into: 2, speed, heat: 0 }],
    };
    const met = { bodies: [planet], encounters: [encounter] } as unknown as Encounters;
    return agedOf(made, cleared, met, place, time + 1e9 * YEAR);
  };
  const [soft, struck] = [0, 15e3].map(mergedAt);
  const heldIn = ({ bodies }: Encounters) => bodies[0].gas / solids;
  const brought = cleared.reduce((sum, { gas }) => sum + gas, 0) / solids;
  assert.ok(brought > 0.01, `${brought} brought`);
  assert.ok(heldIn(soft) > 0.5 * brought, `${heldIn(soft)} of ${brought}`);
  assert.ok(heldIn(struck) < 0.2 * heldIn(soft), `${heldIn(struck)} of ${heldIn(soft)}`);
  for (const { bodies, histories } of [soft, struck]) {
    const history = histories.get(2);
    const [mark] = history?.marks ?? [];
    assert.equal(mark.solids, solids);
    assert.equal(mark.gas, bodies[0].gas);
    assert.equal(mark.joined?.origin, 1);
    assert.ok((history?.gas ?? 0) > 0 && (mark.joined?.gas ?? 0) > 0);
  }
});
