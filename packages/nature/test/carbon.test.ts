import assert from "node:assert/strict";
import { test } from "node:test";
import { audits } from "../src/books.ts";
import {
  adsorbingOf,
  aloftOf,
  balancedOf,
  CARBON_KEPT,
  CARBONATE_WEATHERING,
  carbonateWeatheredOf,
  carriedOf,
  drawnThrough,
  EARTH_DIOXIDE,
  EARTH_HEAT,
  EARTH_LAND,
  EARTH_OCEAN,
  EARTH_THAWED,
  earthlyWash,
  FALL_FAR,
  type Falling,
  fallingBy,
  freedOf,
  type Hoard,
  halfwayWash,
  laidOf,
  meltCarbon,
  NO_SALT,
  OXIDATIVE,
  organicHeated,
  type Partition,
  saltedOf,
  saturationOf,
  sinksOf,
  stuckOf,
  surfaceWithin,
  sweptCarbon,
  type Weathered,
  washedOf,
  weatheredOf,
} from "../src/carbon.ts";
import { BANDS } from "../src/grid.ts";
import {
  drawnBeside,
  fleeableOf,
  OPENING,
  partedOf,
  passingOf,
  type Shut,
  sharedOf,
  shutWithin,
  sunkenOf,
} from "../src/iced.ts";
import { classOf, sketchSystem } from "../src/index.ts";
import { ironInputOf, marineBuriedOf, oxideOf, phosphorusOf } from "../src/life.ts";
import { brewAt, dissolvedOf, EARTH_CHARGE, seaSaturation, settlingOf } from "../src/limestone.ts";
import { NITROGEN_PER_CARBON } from "../src/nitrogen.ts";
import { redoxHeld } from "../src/oxygen.ts";
import { mostCap } from "../src/phases.ts";
import {
  ADSORBED_POWER,
  EARTH_FACE,
  EARTH_MASS,
  EARTH_MELT,
  EARTH_RADIUS,
  EARTH_SEA,
  fledApart,
  GIGAYEAR,
  gravityOf,
  MELTING,
  partialOf,
  stocked,
  YEAR,
} from "../src/physics.ts";
import {
  agreedWithin,
  type Echo,
  headedFrom,
  metBy,
  type Pool,
  pooledOver,
  pooledWith,
  reopenedBy,
  type Sought,
  soakedUnder,
  soughtBy,
} from "../src/pool.ts";
import { probeOf } from "../src/probe.ts";
import type { Breath, Ledger } from "../src/redox.ts";
import { type Given, RUNS } from "../src/solar.ts";
import { MISSES, missesOf, ringOf, shutAlone } from "../src/solve.ts";
import { GASES, type Gas, type Physics, type Surface } from "../src/types.ts";
import { examplesOf } from "./examples.ts";

const between = (value: number, low: number, high: number) => value >= low && value <= high;
const near = (value: number, wanted: number) =>
  Math.abs(value - wanted) <= 1e-12 * Math.max(Math.abs(value), Math.abs(wanted));
const FACE = EARTH_FACE;
const PULL = gravityOf(EARTH_MASS, EARTH_RADIUS);
const TERA = 1e12 / YEAR;
const EARTHLY = 3.5;
const NO_FLOWS = {
  swept: 0,
  renewed: 0,
  buried: 0,
  sunk: 0,
  melted: 0,
  drawn: 0,
  vented: 0,
  crust: 0,
  metamorphosed: 0,
  serpentinized: 0,
};
const richer = (earths: number, times: number) => {
  const carbon = CARBON_KEPT * earths * EARTH_MASS;
  return { carbon: times * carbon, nitrogen: NITROGEN_PER_CARBON * carbon };
};
const both = (weathered: Weathered) => weathered.land + weathered.sea;
const earthly = (thawed = EARTH_THAWED) => earthlyWash(EARTH_LAND, thawed, BANDS);

test("the Earth weathers what its volcanoes give off and its sea floor a fourteenth of it", () => {
  const earth = sinksOf(earthly(), EARTH_SEA, EARTH_MELT, FACE, false);
  const weathered = weatheredOf(earth, EARTH_DIOXIDE, EARTH_HEAT);
  const whole = both(weathered) / TERA;
  assert.ok(between(whole, 6.5, 6.7), `${whole} Tmol a year`);
  const floor = weathered.sea / TERA;
  assert.ok(between(floor, 0.44, 0.46), `${floor} Tmol a year from the sea floor`);
  const warmer = both(weatheredOf(earth, EARTH_DIOXIDE, EARTH_HEAT + 34)) / TERA;
  assert.ok(warmer > 2.5 * whole, `34 K warmer ${warmer}`);
  const doubled = both(weatheredOf(earth, 2 * EARTH_DIOXIDE, EARTH_HEAT)) / TERA;
  assert.ok(between(doubled / whole, 1.2, 1.3), `doubled ${doubled}`);
  const frozen = sinksOf(earthly(0), EARTH_SEA, EARTH_MELT, FACE, false);
  assert.ok(
    both(weatheredOf(frozen, EARTH_DIOXIDE, 240)) / TERA < floor,
    "frozen land weathers nothing",
  );
});

test("weathering runs into the supply of fresh rock", () => {
  const lid = sinksOf(earthly(), EARTH_SEA, EARTH_MELT / 10, FACE, true);
  const hot = both(weatheredOf(lid, 1e4 * EARTH_DIOXIDE, 500));
  assert.ok(hot <= lid.supply && hot > 0.9 * lid.supply, `${hot / lid.supply}`);
  const plates = sinksOf(earthly(), EARTH_SEA, EARTH_MELT, FACE, false);
  assert.ok(between(plates.supply / TERA, 9000, 9300), `${plates.supply / TERA} Tmol a year`);
});

const WEIGHED = (0.04401 * PULL) / FACE;
const AIRLESS = { weight: 0, lean: 0 };
const partitionOf = (pool?: Pool): Partition => ({
  bound: 0,
  ...(pool === undefined ? {} : { pool }),
});
const EARTHLY_AIR = { weight: 1.01e5, lean: (1.01e5 * 44.01) / 28.97 };

test("limestone settles from a sea by its saturation, none of it at rest and all the rock sends where the sea stands at what that asks", () => {
  const pool = pooledOver(EARTH_OCEAN, WEIGHED, 288, seaSaturation(), AIRLESS);
  const kept = pool.kept;
  assert.ok(between(kept / EARTH_OCEAN, 4e-5, 6e-5), `${kept / EARTH_OCEAN} mol/kg`);
  assert.equal(settlingOf(0.99 * kept, kept, seaSaturation()), 0);
  const half = settlingOf((1 + (seaSaturation() - 1) / 2) * kept, kept, seaSaturation());
  assert.ok(Math.abs(half - 0.5 ** 1.75) < 1e-9, `${half}`);
  assert.equal(settlingOf(2.5e18, kept, seaSaturation()), 1, "the Earth's sea");
});

test("the sea of the Earth stands four times over its rest with limestone for what its rock sends, and more for more", () => {
  const { land, sea } = weatheredOf(
    sinksOf(earthly(), EARTH_SEA, EARTH_MELT, FACE, false),
    EARTH_DIOXIDE,
    EARTH_HEAT,
  );
  const now = saturationOf({ land, sea }, CARBONATE_WEATHERING, 1 - EARTH_SEA, FACE);
  assert.ok(between(now, 3.5, 4.5), `${now}`);
  assert.ok(Math.abs(now / seaSaturation() - 1) < 0.05, `${now} for ${seaSaturation()}`);
  const more = saturationOf({ land: 4 * land, sea }, CARBONATE_WEATHERING, 1 - EARTH_SEA, FACE);
  assert.ok(more > now, `${more}`);
  assert.equal(saturationOf({ land: 0, sea: 0 }, 0, 1 - EARTH_SEA, FACE), 1);
});

test("the sea holds about fifty parts of the carbon at the Earth's air for each the air holds", () => {
  const sea = partitionOf(pooledOver(EARTH_OCEAN, WEIGHED, 288, seaSaturation(), EARTHLY_AIR));
  const surface = 2.9e18;
  const air = aloftOf(surface, sea);
  assert.ok(between(air, 4.5e16, 5.5e16), `${air} mol aloft`);
  assert.ok(between((surface - air) / air, 40, 65), `${(surface - air) / air}`);
  assert.equal(aloftOf(1e19, partitionOf()), 1e19);
});

test("no sea holds less carbon than its gas alone would be, one under 400 K holds more the colder it is, and a kilogram holds the same in a sea of any size", () => {
  for (const heat of [273.15, 288, 308.15, 350, 450]) {
    for (const press of [1, 28, 1e4, 1e6, 1e7]) {
      const aloft = press / WEIGHED;
      const heldIn = (size: number, warm = heat) => {
        const pool = pooledOver(size * EARTH_OCEAN, WEIGHED, warm, 4, AIRLESS);
        return soakedUnder(aloft, pool) / (size * EARTH_OCEAN);
      };
      const said = `${heat} K, ${press} Pa: ${heldIn(1)} mol/kg`;
      assert.ok(heldIn(1) > press * brewAt(heat).gas, said);
      assert.ok(heat > 400 || heldIn(1, heat + 5) < heldIn(1), said);
      for (const size of [0.1, 10]) {
        assert.ok(Math.abs(heldIn(size) / heldIn(1) - 1) < 1e-9, `${said}, ${size} oceans`);
      }
      const bare = pooledOver(EARTH_OCEAN, WEIGHED, heat, 0, AIRLESS, 0);
      const { gas, first, water } = brewAt(heat);
      const soured = Math.sqrt(first * press * gas + water);
      const dissolved = press * gas * (1 + first / soured);
      const under = soakedUnder(press / WEIGHED, bare) / EARTH_OCEAN;
      assert.ok(Math.abs(under / dissolved - 1) < 0.02, `${said}, ${under} without a charge`);
    }
  }
});

test("air and sea keep every mole, share more to both as they hold more, and the sea reads back the saturation it was laid with", () => {
  for (const heat of [273.15, 288, 320, 500]) {
    for (const over of [1, 4, 60]) {
      for (const beside of [AIRLESS, EARTHLY_AIR, { weight: 1e7, lean: 1.5e7 }]) {
        for (const water of [1e18, EARTH_OCEAN, 1e23]) {
          const pool = pooledOver(water, WEIGHED, heat, over, beside);
          let before = { aloft: 0, under: 0 };
          for (let log = 10; log <= 24; log += 0.5) {
            const whole = 10 ** log;
            const said = `${heat} K, ${over}, ${beside.weight} Pa, ${water} kg, 1e${log} mol`;
            const { aloft, under } = pooledWith(whole, pool, 1);
            assert.ok(Math.abs((aloft + under) / whole - 1) < 1e-12, said);
            assert.ok(aloft > before.aloft && under > before.under, said);
            before = { aloft, under };
            if (under < 1.001 * over * pool.kept) {
              continue;
            }
            assert.ok(Math.abs(soakedUnder(aloft, pool) / under - 1) < 1e-10, said);
            const own = aloft * WEIGHED;
            const press = (own * (own + beside.weight)) / (own + beside.lean);
            const { saturation } = dissolvedOf(press, under / water, heat);
            if (over > 1 && press > 1e-6) {
              assert.ok(Math.abs(saturation / over - 1) < 1e-6, `${said}: ${saturation}`);
            }
          }
        }
      }
    }
  }
});

test("the ground of a Mars holds about fifty millibar under its air, gives it back as it warms and keeps every mole", () => {
  const pull = gravityOf(0.107 * EARTH_MASS, 0.532 * EARTH_RADIUS);
  const heldAt = (heat: number, air: number, dry = 1) =>
    adsorbingOf(heat, pull, dry) * air ** ADSORBED_POWER;
  const mars = heldAt(212, 650) / 100;
  assert.ok(between(mars, 40, 60), `${mars} mbar under 6.5 mbar at 212 K`);
  assert.ok(heldAt(230, 650) < heldAt(212, 650) && heldAt(212, 650) < heldAt(190, 650));
  assert.equal(heldAt(212, 650, 0), 0);
  for (const [surface, charge] of [
    [5e3, 0],
    [1e2, 0],
    [3e4, 0.2],
    [1e-3, 0],
  ]) {
    const pool = pooledOver(1e5, 1, 273.15, 0, AIRLESS, charge);
    const partition = { pool, bound: adsorbingOf(212, pull, 1) };
    const air = aloftOf(surface, partition);
    const kept = air + soakedUnder(air, pool) + partition.bound * air ** ADSORBED_POWER;
    assert.ok(Math.abs(kept / surface - 1) < 1e-9, `${surface}: ${kept}`);
    assert.ok(air < aloftOf(surface, { ...partition, bound: 0 }), `${surface}`);
  }
});

const HELD_SEA = partitionOf(pooledOver(EARTH_OCEAN, WEIGHED, 273.15, 2, AIRLESS));
const shutOf = (brought: number, passing: number, sea: Partition = HELD_SEA): Shut => ({
  stood: brought,
  brought,
  passing,
  frost: Number.POSITIVE_INFINITY,
  sea,
});

test("a sea frozen over and its air keep every mole, and the air gains what the opening passes over the step", () => {
  for (const bound of [0, 1e14]) {
    const sea = { ...HELD_SEA, bound };
    for (const whole of [1e17, 6e18, 3e20, 1e22]) {
      for (const share of [0, 0.3, 1]) {
        for (const passing of [0, 1e-3, 1, 1e4]) {
          const shut = shutOf(share * whole, passing, sea);
          const { aloft, over, under } = partedOf(whole, 0, shut);
          const at = `${whole} mol, ${share} aloft, ${passing} passing, ${bound} bound`;
          const air = aloft + stuckOf(aloft, sea);
          assert.ok(Math.abs(air + under - whole) <= 1e-9 * whole, `${at}: ${air} and ${under}`);
          const passed = passing * (over - aloft);
          const off = Math.abs(air - share * whole - passed);
          assert.ok(
            off <= 1e-8 * (whole + Math.abs(passed)),
            `${at}: ${passed} passed, off ${off}`,
          );
          const back = aloftOf(under + over, HELD_SEA);
          assert.ok(Math.abs(back - over) <= 1e-9 * (under + over), `${at}: ${over} for ${back}`);
        }
      }
    }
  }
});

test("a sea frozen over shares its carbon with the air as an open one does where the opening is very wide, and not at all where there is none", () => {
  for (const bound of [0, 1e14]) {
    const sea = { ...HELD_SEA, bound };
    for (const whole of [1e17, 6e18, 3e20, 1e22]) {
      const shared = sharedOf(whole, sea);
      for (const share of [0, 1]) {
        const wide = partedOf(whole, 0, shutOf(share * whole, 1e12, sea));
        for (const part of ["aloft", "over", "under"] as const) {
          const said = `${part} of ${whole} mol, ${share} aloft: ${wide[part]} for ${shared[part]}`;
          assert.ok(Math.abs(wide[part] / shared[part] - 1) < 1e-5, said);
        }
      }
      const none = partedOf(whole, 0, shutOf(0.3 * whole, 0, sea));
      assert.ok(Math.abs(none.under / (0.7 * whole) - 1) < 1e-9, `${none.under} of ${whole}`);
    }
  }
});

test("a sea frozen over with a remnant of carbon too small for a part of it to be told apart parts it and misses nothing", () => {
  const whole = 5e-316;
  const shut = shutOf(whole, 2000);
  assert.ok(fleeableOf(whole, 0, shut) > 0 && fleeableOf(whole, 0, shut) < 1e-300);
  const { made, misses } = missesOf(() => partedOf(whole, 0, shut));
  assert.equal(misses.has("root"), false);
  assert.ok(made.under <= whole, `${made.under} of ${whole}`);
});

test("the opening passes 16 mol a year through each square meter at the difference of the Earth's air before industry, over 30,000 km² of the Earth", () => {
  const passed = passingOf(FACE, YEAR, WEIGHED) / WEIGHED;
  assert.ok(near(passed * 28.4, 16 * OPENING * FACE), `${passed}`);
  assert.ok(between((OPENING * FACE) / 1e6, 2.9e4, 3.2e4), `${(OPENING * FACE) / 1e6} km²`);
});

test("the frost of the coldest ground holds down the gas over the opening, so the sea sends up more", () => {
  const whole = 3e20;
  const free = partedOf(whole, 0, shutOf(0.1 * whole, 1));
  const frosted = partedOf(whole, 0, { ...shutOf(0.1 * whole, 1), frost: 1e17 });
  assert.ok(frosted.under < free.under, `${frosted.under} for ${free.under}`);
});

test("space takes from a sea frozen over no more than the air holds and the opening passes", () => {
  const carbon = GASES.indexOf("carbon dioxide");
  const whole = 6e18;
  for (const passing of [0, 1e-3, 1]) {
    const shut = shutOf(1e-3 * whole, passing);
    const most = fleeableOf(whole, 0, shut);
    const start = partedOf(whole, 0, shut).aloft;
    const run = (lost: number) => {
      const fleeing = {
        aloftOf: (now: number[]) => now,
        lostAt: () => lost * WEIGHED,
        dragged: stocked({}),
        recombined: stocked({}),
        pull: PULL,
      };
      const [stock, total] = [stocked({ "carbon dioxide": start * WEIGHED }), whole * WEIGHED];
      const shares = fledApart(stock, fleeing, {
        total,
        aloftOf: (left, gone) => partedOf(left / WEIGHED, gone / WEIGHED, shut).aloft * WEIGHED,
        fleeableOf: (left, gone) => fleeableOf(left / WEIGHED, gone / WEIGHED, shut) * WEIGHED,
      });
      return shares[carbon] * start;
    };
    const all = run(100 * whole);
    assert.ok(all <= (1 + 1e-9) * most && all > 0.99 * most, `${passing}: ${all} of ${most}`);
    assert.ok(all < 0.5 * whole, `${passing}: ${all} of ${whole}`);
    const some = run(0.1 * most);
    assert.ok(Math.abs(some / (0.1 * most) - 1) < 1e-2, `${passing}: ${some} of ${0.1 * most}`);
    const left = partedOf(whole - all, all, shut);
    assert.ok(left.aloft <= 0.01 * most, `${passing}: ${left.aloft} aloft of ${most}`);
  }
});

test("space takes the air over a frozen sea down to the edge of its night, however much of it the opening gives back, and never runs out of parts", () => {
  const carbon = GASES.indexOf("carbon dioxide");
  for (const whole of [6e18, 3e20, 1e22]) {
    for (const passing of [0, 1, 30, 1000, 3e4]) {
      const shut = shutOf(0.01 * whole, passing);
      const start = partedOf(whole, 0, shut);
      const airOf = (left: number, gone: number) =>
        left - partedOf(left / WEIGHED, gone / WEIGHED, shut).under * WEIGHED;
      const stock = stocked({ "carbon dioxide": start.aloft * WEIGHED });
      const air = airOf(whole * WEIGHED, 0);
      for (const share of [0.5, 0.05, 1e-3]) {
        const edge = share * air;
        const fleeing = {
          aloftOf: (now: number[], under = false) => (under ? stocked({}) : now),
          lostAt: () => 100 * whole * WEIGHED,
          dragged: stocked({}),
          recombined: stocked({}),
          pull: PULL,
        };
        const { made, misses } = missesOf(() =>
          fledApart(stock, fleeing, {
            total: whole * WEIGHED,
            aloftOf: (left, gone) => partedOf(left / WEIGHED, gone / WEIGHED, shut).aloft * WEIGHED,
            fleeableOf: (left, gone) => fleeableOf(left / WEIGHED, gone / WEIGHED, shut) * WEIGHED,
            airOf,
            edge,
          }),
        );
        const said = `${whole} mol, ${passing} passing, the edge at ${share} of the air`;
        assert.deepEqual([...misses], [], said);
        const gone = made[carbon] * start.aloft * WEIGHED;
        const left = airOf(whole * WEIGHED - gone, gone);
        assert.ok(Math.abs(left / edge - 1) < 1e-5, `${said}: ${left / edge} of it left`);
      }
    }
  }
});

test("a step in which all other gas flees while rock draws a great store of carbon to nothing never runs out of parts", () => {
  const [carbon, nitrogen] = [GASES.indexOf("carbon dioxide"), GASES.indexOf("nitrogen")];
  const [air, store, frost] = [100, 1e4, 1e-3];
  const fleeing = {
    aloftOf: (now: number[]) => now.map((amount, index) => (index === carbon ? 0 : amount)),
    lostAt: () => 100 * air,
    dragged: stocked({}),
    recombined: stocked({}),
    pull: PULL,
  };
  for (const pace of [10, 33, 35, 37, 39, 60, 63, 66, 100]) {
    const { made, misses } = missesOf(() =>
      fledApart(stocked({ nitrogen: air, "carbon dioxide": frost }), fleeing, {
        total: store,
        aloftOf: (left) => Math.min(left, frost),
        fleeableOf: (left) => Math.min(left, frost),
        leftAt: (passed) => surfaceWithin({ stood: store, end: 0, pace }, passed),
      }),
    );
    assert.deepEqual([...misses], [], `${pace}`);
    assert.ok(Math.abs(made[nitrogen] - 1) < 1e-9 && made[carbon] === 0, `${pace}: ${made}`);
  }
});

test("light that takes all the air over a frozen sea leaves none, however near the balance of the step was found", () => {
  const whole = 6e18;
  for (const passing of [0, 1e-3, 100]) {
    const shut = shutOf(1e-2 * whole, passing);
    for (const drawn of [0, 0.1 * whole, 0.9 * whole]) {
      const flown = fleeableOf(whole - drawn, 0, shut);
      const stays = whole - drawn - flown;
      for (const off of [-1e-3, 0, 1e-3]) {
        const balanced = stays + off * (flown + drawn);
        const settled = drawnBeside(whole - flown, balanced, drawn);
        const fled = fleeableOf(whole - settled, 0, shut);
        const kept = whole - settled - fled;
        const { aloft } = partedOf(kept, fled, shut);
        const at = `${passing} passing, ${drawn} drawn, ${off} off`;
        assert.ok(aloft <= 1e-9 * whole, `${at}: ${aloft} aloft of ${flown}`);
        assert.ok(Math.abs(settled - drawn) <= 1e-2 * drawn, `${at}: ${settled} settled`);
      }
    }
  }
});

test("space meets the gas that comes over a frozen sea through a step as in many short steps, whether rock gives it to the air or to the sea", () => {
  const carbon = GASES.indexOf("carbon dioxide");
  const steps = 200;
  const flow = passingOf(FACE, 3e7 * YEAR, WEIGHED);
  const run = (air: number, under: number, gifts: number[], power: number, share: number) => {
    const [aired, sunk] = gifts.map((gift) => share * gift);
    const whole = air + under + aired + sunk;
    const shut = { ...shutOf(air + aired, share * flow), stood: air };
    const start = partedOf(whole, 0, shut).aloft;
    const within = (left: number, gone: number, passed: number) =>
      [left / WEIGHED, gone / WEIGHED, shutWithin(shut, passed)] as const;
    const fleeing = {
      aloftOf: (now: number[]) => now,
      lostAt: (cooled: number) => share * power * WEIGHED * (1 - 0.8 * cooled),
      dragged: stocked({}),
      recombined: stocked({}),
      pull: PULL,
    };
    const shares = fledApart(stocked({ "carbon dioxide": start * WEIGHED }), fleeing, {
      total: whole * WEIGHED,
      aloftOf: (...told) => partedOf(...within(...told)).aloft * WEIGHED,
      fleeableOf: (...told) => fleeableOf(...within(...told)) * WEIGHED,
      leftAt: (passed) => (air + under + passed * (aired + sunk)) * WEIGHED,
    });
    const gone = shares[carbon] * start;
    const { under: left } = partedOf(whole - gone, gone, shut);
    return { air: whole - gone - left, under: left, gone };
  };
  for (const gifts of [
    [3e19, 0],
    [0, 3e19],
    [1e19, 1e19],
  ]) {
    for (const power of [1e18, 1e20, 1e22]) {
      const once = run(1e16, 6e18, gifts, power, 1).gone;
      let [air, under, all] = [1e16, 6e18, 0];
      for (let step = 0; step < steps; step++) {
        const next = run(air, under, gifts, power, 1 / steps);
        [air, under, all] = [next.air, next.under, all + next.gone];
      }
      assert.ok(Math.abs(once / all - 1) < 0.06, `${gifts} at ${power}: ${once} for ${all}`);
    }
  }
});

test("the Earth's sea takes the share of its rock's gas that ridges give, and a world without land all of it", () => {
  const books: Hoard[] = [];
  const audit = (hoard: Hoard) => {
    books.push(hoard);
  };
  audits.push(audit);
  const { kept, hoard } = RUNS.R0.bodies.Earth as Required<Given>;
  try {
    probeOf({
      suns: 1,
      age: 4.5 * GIGAYEAR,
      light: 1,
      earths: 1,
      kept,
      hoard,
      living: () => null,
    });
  } finally {
    audits.splice(audits.indexOf(audit), 1);
  }
  const [before, { time, gathered, flows }] = books.slice(-2);
  const face = FACE;
  const moment = { time, gathered, freed: 0, flows, redox: EARTHLY, closed: false, baked: false };
  const carried = carriedOf(before, { ...moment, face });
  const share = sunkenOf(carried, EARTH_SEA, false) / carried.given;
  assert.ok(between(share, 0.15, 0.3), `${share}`);
  assert.ok(near(sunkenOf(carried, 1, false), carried.given));
  assert.ok(near(sunkenOf(carried, 1, true), carried.given));
  assert.equal(sunkenOf(carried, 0, false), 0);
});

test("the surface keeps what it is given when nothing weathers and settles where it does", () => {
  assert.equal(
    balancedOf(1e18, 1e18, 1e6 * YEAR, () => 0),
    2e18,
  );
  const given = 6.6e12;
  const settled = balancedOf(
    0,
    given * 1e9,
    1e9 * YEAR,
    (surface) => (given * TERA * surface) / 3e18 / 1e12,
  );
  assert.ok(between(settled, 2.9e18, 3.1e18), `${settled}`);
});

test("the surface keeps a millionth of its carbon that a step gives", () => {
  const before = 1e18;
  const given = 1e-6 * before;
  const span = 1e6 * YEAR;
  assert.equal(
    balancedOf(before, given, span, () => 0),
    before + given,
  );
  const pace = (2 * given) / (span * before);
  const kept = balancedOf(before, given, span, (surface) => pace * surface);
  const taken = pace * kept * span;
  assert.ok(Math.abs(kept + taken - before - given) <= 1e-3 * (given + taken), `${kept}`);
  assert.ok(between(before - kept, 0.99 * given, 1.01 * given), `${before - kept}`);
});

const keptCarbonOf = (seeds: number[]) => {
  for (const detail of [1, 8]) {
    for (const seed of seeds) {
      let steps = 0;
      let lost = 0;
      const audit = (hoard: Hoard) => {
        const held =
          hoard.mantle +
          hoard.crust +
          hoard.store +
          hoard.surface +
          hoard.fled +
          hoard.organic +
          hoard.methane;
        steps++;
        lost += Math.abs(held - hoard.gathered) > 1e-9 * hoard.gathered ? 1 : 0;
      };
      audits.push(audit);
      try {
        sketchSystem(seed, { star: null, detail });
      } finally {
        audits.splice(audits.indexOf(audit), 1);
      }
      assert.ok(steps > 0, `seed ${seed} at detail ${detail}`);
      assert.equal(lost, 0, `seed ${seed} at detail ${detail}: ${lost} of ${steps} steps`);
    }
  }
};

test("the carbon of a body is kept through every step of its past, coarse and fine", () => {
  keptCarbonOf([105]);
});

test("the carbon of the bodies whose carbon is booked is kept through every step of their past, coarse and fine", () => {
  keptCarbonOf([...new Set(examplesOf("carbonBooked").map(({ seed }) => seed))]);
});

test("carbon leaves the mantle as it melts and comes back down with the plates", () => {
  const hoard: Hoard = {
    time: 0,
    gathered: 1e22,
    mantle: 1e22,
    crust: 1e21,
    store: 0,
    surface: 0,
    under: 0,
    fled: 0,
    organic: 0,
    methane: 0,
    flows: NO_FLOWS,
  };
  const moment = {
    time: 1e9 * YEAR,
    gathered: 1e22,
    freed: 0,
    flows: { ...NO_FLOWS, swept: 0.2, renewed: 5 },
    redox: EARTHLY,
    closed: false,
    baked: false,
    face: FACE,
  };
  const carried = carriedOf(hoard, moment);
  assert.ok(between(carried.given, 2e21, 2.1e21), `${carried.given}`);
  assert.ok(carried.crust < 1e19 && carried.back > 0 && carried.down > carried.back);
  const total = carried.mantle + carried.crust + carried.given;
  assert.ok(Math.abs(total - 1.1e22) < 1e15, `${total}`);
  const closed = carriedOf(hoard, { ...moment, closed: true });
  assert.equal(closed.given, 0);
  assert.equal(closed.crust, hoard.crust);
  const baked = carriedOf(hoard, { ...moment, flows: NO_FLOWS, baked: true });
  assert.equal(baked.crust, 0);
  assert.equal(baked.given, hoard.crust);
});

test("melt over graphite holds the carbon Li and others find, and no redox makes it jump", () => {
  for (const [redox, water, parts] of [
    [-1, 1e-3, 24],
    [0, 1e-3, 85],
    [1, 1e-3, 302],
    [-2, 1e-3, 9.2],
    [-2, 3e-3, 26],
    [-6, 1e-4, 10],
    [-6, 3e-3, 260],
  ]) {
    const found = 1e6 * meltCarbon(redox, water);
    assert.ok(
      between(found, 0.9 * parts, 1.1 * parts),
      `${found} parts of ${parts} at IW${redox} with ${water} of water`,
    );
  }
  assert.equal(meltCarbon(1.71, 1e-3), Number.POSITIVE_INFINITY);
  assert.equal(meltCarbon(-2, 0.1), meltCarbon(-2, 0.024));
  for (const water of [0, 1e-3, 1e-2, 0.1]) {
    for (let redox = -5.3; redox < 1.69; redox += 0.01) {
      const turned = meltCarbon(redox + 0.01, water) / meltCarbon(redox, water);
      assert.ok(between(turned, 0.98, 1.02), `${turned} at IW${redox} with ${water} of water`);
    }
  }
});

test("rock whose melt graphite holds back keeps the rest of its carbon, in one step as in two", () => {
  const melted = 1e22;
  const hoard: Hoard = {
    time: 0,
    gathered: 1e21,
    mantle: 1e21,
    crust: 0,
    store: 0,
    surface: 0,
    under: 0,
    fled: 0,
    organic: 0,
    methane: 0,
    flows: NO_FLOWS,
  };
  const givenBy = (redox: number, steps: number) => {
    let held = hoard;
    let given = 0;
    for (let step = 1; step <= steps; step++) {
      const part = step / steps;
      const flows = { ...NO_FLOWS, swept: 0.2 * part, melted: melted * part };
      const carried = carriedOf(held, {
        time: part * GIGAYEAR,
        gathered: 1e21,
        freed: 0,
        flows,
        redox,
        closed: false,
        baked: false,
        face: FACE,
      });
      given += carried.given;
      held = { ...held, time: part * GIGAYEAR, mantle: carried.mantle, flows };
    }
    assert.ok(Math.abs(given + held.mantle - 1e21) < 1e10, `${given + held.mantle}`);
    return given;
  };
  const free = givenBy(3.5, 1);
  assert.ok(between(free, 1.81e20, 1.82e20), `${free} mol`);
  for (const redox of [-1, 0]) {
    const allowed = (meltCarbon(redox, 0) * melted) / 0.012011;
    assert.ok(allowed < 0.5 * free, `${allowed} against ${free} mol`);
    for (const steps of [1, 2, 8]) {
      assert.ok(Math.abs(givenBy(redox, steps) / allowed - 1) < 1e-9);
    }
  }
});

test("carbon graphite held back in one step rises in the next, when more rock melts", () => {
  const start: Hoard = {
    time: 0,
    gathered: 1e21,
    mantle: 1e21,
    crust: 0,
    store: 0,
    surface: 0,
    under: 0,
    fled: 0,
    organic: 0,
    methane: 0,
    flows: NO_FLOWS,
  };
  const moment = { gathered: 1e21, freed: 0, redox: -1, closed: false, baked: false, face: FACE };
  const little = { ...NO_FLOWS, swept: 0.2, melted: 1e21 };
  const first = carriedOf(start, { ...moment, time: GIGAYEAR, flows: little });
  const allowed = (meltCarbon(-1, 0) * 1e21) / 0.012011;
  assert.ok(near(first.given, allowed) && allowed < 0.02 * 1.81e20, `${first.given} mol`);
  const much = { ...NO_FLOWS, swept: 0.4, melted: 1e24 };
  const second = carriedOf(
    { ...start, time: GIGAYEAR, mantle: first.mantle, flows: little },
    { ...moment, time: 2 * GIGAYEAR, flows: much },
  );
  const rising = (1e21 - allowed) * -Math.expm1(-0.2);
  assert.ok(Math.abs(second.given / rising - 1) < 1e-9, `${second.given} of ${rising} mol`);
  assert.ok(Math.abs(first.given + second.given + second.mantle - 1e21) < 1e10);
});

test("a step reads the oxygen its mantle has midway through it, and the first starts from what the body was born with", () => {
  const redox = -2;
  const steps: { start: Ledger; breath: Breath }[] = [];
  const audit = (_: Hoard, breath: Breath | null, start: Ledger) => {
    if (breath !== null) {
      steps.push({ start, breath });
    }
  };
  audits.push(audit);
  try {
    probeOf({
      suns: 1,
      age: GIGAYEAR,
      light: 0.75,
      earths: 0.9,
      redox,
      living: () => null,
      detail: 1,
    });
  } finally {
    audits.splice(audits.indexOf(audit), 1);
  }
  const oxygenOf = ({ mantle, magma, rock }: Ledger) => redoxHeld(redox, mantle, magma + rock);
  assert.equal(steps[0].start.mantle, 0);
  assert.equal(oxygenOf(steps[0].start), redox);
  let widest = 0;
  for (const { start, breath } of steps) {
    const [begun, ended] = [oxygenOf(start), oxygenOf(breath.ledger)];
    const told = `${breath.redox} between ${begun} and ${ended}`;
    assert.ok(Math.abs(breath.redox - (begun + ended) / 2) <= 1e-3, told);
    widest = Math.max(widest, meltCarbon(breath.redox, 0) / meltCarbon(begun, 0) - 1);
  }
  assert.ok(widest > 0.05, `the start alone would give ${widest} too little at most`);
});

test("carbonate laid on land waits on continents and shelves and comes back at the pace of COPSE", () => {
  const hoard: Hoard = {
    time: 0,
    gathered: 1e22,
    mantle: 1e22,
    crust: 0,
    store: 5e21,
    surface: 0,
    under: 0,
    fled: 0,
    organic: 0,
    methane: 0,
    flows: NO_FLOWS,
  };
  const span = 1e6 * YEAR;
  const moment = {
    time: span,
    gathered: 1e22,
    freed: 0,
    flows: { ...NO_FLOWS, renewed: 0.01, melted: EARTH_MELT * span },
    redox: EARTHLY,
    closed: false,
    baked: false,
    face: FACE,
  };
  const carried = carriedOf(hoard, moment);
  const returned = (hoard.store - carried.store) / (span / YEAR) / 1e12;
  assert.ok(between(returned, 6.6, 6.7), `${returned} Tmol a year from a store of 5e21 mol`);
  const removed = 1e18;
  const laid = laidOf(removed, { land: 1, sea: 0 }, carried, false);
  assert.ok(
    laid.store > 0.5 * removed && laid.crust > 0.3 * removed,
    `${laid.store} ${laid.crust}`,
  );
  const kept = laid.mantle + laid.crust + laid.store;
  assert.ok(Math.abs(kept - removed) < 1e4 && laid.back > 0, `${kept} ${laid.back}`);
  const lidded = laidOf(removed, { land: 1, sea: 0 }, carried, true);
  assert.equal(lidded.store, 0);
  const baked = carriedOf(hoard, { ...moment, baked: true });
  assert.equal(baked.store, 0);
  assert.ok(
    Math.abs(baked.given - hoard.store - (carried.given - (hoard.store - carried.store))) < 1e9,
  );
  assert.equal(carriedOf(hoard, { ...moment, closed: true }).store, hoard.store);
});

test("carbonate weathers on land at the pace of COPSE, by its store and the runoff of the land", () => {
  const earth = carbonateWeatheredOf(5e21, earthly()) / TERA;
  assert.ok(between(earth, 7.99, 8.01), `${earth} Tmol a year`);
  assert.ok(near(carbonateWeatheredOf(2.5e21, earthly()), earth * TERA * 0.5));
  const wider = { ...earthly(), land: earthly().land.map(() => 2 * EARTH_LAND) };
  assert.ok(near(carbonateWeatheredOf(5e21, wider), earth * TERA * 2));
  const wetter = { ...earthly(), runoff: earthly().runoff.map((runoff) => 3 * runoff) };
  assert.ok(near(carbonateWeatheredOf(5e21, wetter), earth * TERA * 3));
  assert.equal(carbonateWeatheredOf(5e21, earthly(0)), 0);
  assert.equal(carbonateWeatheredOf(0, earthly()), 0);
});

test("rock that freezes as its water comes to lie as a sea, open or under ice, keeps the carbon its trapped melt holds and none of what the sea does, in given cold worlds of Mars's mass: carbon.md C2", () => {
  const books: Hoard[] = [];
  const audit = (hoard: Hoard) => books.push({ ...hoard });
  audits.push(audit);
  try {
    const earths = 0.107;
    const water = (0.3 * EARTH_OCEAN) / (earths * EARTH_MASS);
    for (const [gigayears, iced] of [
      [0.1, false],
      [4.5, true],
    ] as const) {
      books.length = 0;
      const age = gigayears * GIGAYEAR;
      const body = probeOf({ suns: 1, age, light: 0.431, earths, water });
      const froze = body.vent?.molten?.to ?? Number.NaN;
      const near = (time: number) => Math.abs(time / froze - 1) < 1e-4;
      const step = body.vent?.past.find(({ since }) => near(since));
      assert.ok(step !== undefined && step.flooded > 0, `${gigayears}: no sea as it froze`);
      assert.equal(step.open === 0, iced, `${gigayears}: ${step.open} open`);
      const book = books.find(({ time }) => near(time));
      assert.ok(book !== undefined, `${gigayears}: no book as it froze`);
      const face = 4 * Math.PI * body.radius ** 2;
      const holds = 1 - freedOf(body.rock * body.mass, face, gravityOf(body.mass, body.radius));
      const kept = book.mantle / book.gathered;
      assert.ok(Math.abs(kept / holds - 1) < 0.05, `${gigayears}: ${kept} kept, ${holds} held`);
    }
  } finally {
    audits.splice(audits.indexOf(audit), 1);
  }
});

test("a freezing magma ocean gives most of its carbon to the air and keeps what its trapped melt holds", () => {
  const share = freedOf(0.675 * EARTH_MASS, FACE, gravityOf(EARTH_MASS, EARTH_RADIUS));
  assert.ok(between(share, 0.88, 0.92), `${share} of an Earth's carbon to the air`);
  const mantle = 0.675 * EARTH_MASS;
  const pull = gravityOf(EARTH_MASS, EARTH_RADIUS);
  const whole = freedOf(mantle, FACE, pull, mantle);
  assert.ok(between(whole, 0.72, 0.76), `${whole} aloft over a mantle all molten`);
  assert.equal(freedOf(mantle, FACE, pull, 0.2 * mantle), share);
  const heavy = freedOf(
    5 * 0.675 * EARTH_MASS,
    2.4 * FACE,
    2.1 * gravityOf(EARTH_MASS, EARTH_RADIUS),
  );
  assert.ok(heavy < share, `${heavy} for a body of five Earths`);
  const hoard: Hoard = {
    time: 0,
    gathered: 0,
    mantle: 0,
    crust: 0,
    store: 0,
    surface: 0,
    under: 0,
    fled: 0,
    organic: 0,
    methane: 0,
    flows: NO_FLOWS,
  };
  const moment = {
    time: 1e7 * YEAR,
    gathered: 1e22,
    freed: share,
    flows: NO_FLOWS,
    redox: EARTHLY,
    closed: true,
    baked: false,
    face: FACE,
  };
  const carried = carriedOf(hoard, moment);
  assert.ok(
    Math.abs(carried.given - share * 1e22) < 1e9 &&
      Math.abs(carried.mantle + carried.given - 1e22) < 1e9,
  );
});

test("the fifth of the lava altered under a sea over a closed floor gives all its carbon and 0.155 of its sodium, and none where no sea lies on it", () => {
  const melted = 1e23;
  const flows = { ...NO_FLOWS, swept: 1e-3, melted };
  const hoard: Hoard = {
    time: 0,
    gathered: 1e22,
    mantle: 1e22,
    crust: 0,
    store: 0,
    surface: 0,
    under: 0,
    fled: 0,
    organic: 0,
    methane: 0,
    flows: NO_FLOWS,
  };
  const moment = {
    time: 1e7 * YEAR,
    gathered: 1e22,
    freed: 0,
    flows,
    redox: EARTHLY,
    closed: true,
    baked: false,
    face: FACE,
  };
  const whole = sweptCarbon(1e22, flows, EARTHLY);
  const bathed = carriedOf(hoard, { ...moment, bathed: true });
  const { spare } = saltedOf(NO_SALT, { closed: true, water: 1e21, melted });
  assert.ok(Math.abs(bathed.given / whole - 0.2) < 1e-9, `${bathed.given / whole} of its carbon`);
  assert.ok(Math.abs(spare / melted / (0.028 / 0.03099) - 0.2 * 0.155) < 1e-9);
  assert.ok(Math.abs((bathed.mantle + bathed.given) / 1e22 - 1) < 1e-12);
  assert.equal(carriedOf(hoard, moment).given, 0);
});

test("a sea too deep to trade with its rock holds carbon by the charge its crust gave up", () => {
  const ocean = 1.3e8 * FACE;
  const crust = 50e3 * 3000 * FACE;
  const { spare, charge } = saltedOf(NO_SALT, { closed: true, water: ocean, melted: crust });
  assert.ok(
    between(charge, 0.031, 0.035),
    `${charge} mol/kg of 50 km of crust under 130 km of sea`,
  );
  const sea = partitionOf(pooledOver(ocean, WEIGHED, 305, 0, AIRLESS, charge));
  assert.ok(aloftOf(0.1 * spare, sea) < 0.01 * aloftOf(5 * spare, sea));
  assert.ok(
    aloftOf(5 * spare, sea) < 0.1 * 5 * spare,
    "the sea keeps most of what it cannot charge",
  );
});

test("a sea keeps its charge as its floor closes, gains what the crust made in each step gives, loses none with the crust that sinks, and is one with limestone again once its floor opens", () => {
  const water = 1e22;
  const met = 0.05 * water;
  const open = { met, spare: 0, closed: false };
  const closing = saltedOf(open, { closed: true, water, melted: 0 });
  assert.equal(closing.charge, 0.05);
  const crust = 1e20;
  const [once, sunk] = [crust, 0].map((melted, at) =>
    saltedOf({ met, spare: closing.spare + at, closed: true }, { closed: true, water, melted }),
  );
  const given = once.spare - closing.spare;
  assert.ok(between(given / crust, 0.0279, 0.0282), `${given / crust} mol of each kg of crust`);
  assert.ok(sunk.spare >= closing.spare);
  const deep = { met: once.spare, spare: once.spare, closed: true };
  const opened = { spare: 0, charge: EARTH_CHARGE };
  assert.deepEqual(saltedOf(deep, { closed: false, water, melted: crust }), opened);
  assert.deepEqual(saltedOf(open, { closed: false, water, melted: crust }), opened);
});

const LEAN_SEAS = [
  { suns: 0.3, orbit: 0.12, earths: 1 },
  { suns: 0.3, orbit: 0.12, earths: 2 },
  { suns: 0.5, orbit: 0.25, earths: 1 },
].flatMap((world) => [0.015, 0.02, 0.03].map((kept) => ({ ...world, kept, carbon: 0.015 })));

function chargedAsOpen(world: (typeof LEAN_SEAS)[number]) {
  const books: Hoard[] = [];
  const audit = (hoard: Hoard) => {
    books.push(hoard);
  };
  audits.push(audit);
  try {
    const past = probeOf({ ...world, age: 12 * GIGAYEAR }).vent?.past ?? [];
    const first = past.findIndex(({ sea }) => sea);
    const shut = past.findIndex(({ sea }, at) => at > first && !sea);
    const { since } = past[(shut < 0 ? past.length : shut) - 1];
    const { salt, surface } = books.reduce((near, book) =>
      Math.abs(book.time - since) <= Math.abs(near.time - since) ? book : near,
    );
    assert.ok(first > 0 && salt?.closed === true);
    return { frozen: shut > 0 && past[shut].heat < MELTING, met: salt.spare / surface };
  } finally {
    audits.splice(audits.indexOf(audit), 1);
  }
}

test("a sea over a closed floor with little carbon freezes only once the sodium of its lava has met more than half of that", () => {
  const seas = LEAN_SEAS.map((world) => ({ ...world, ...chargedAsOpen(world) }));
  const frozen = seas.filter((sea) => sea.frozen);
  assert.ok(frozen.length > 2 && frozen.length < seas.length - 2, `${frozen.length} freeze`);
  for (const { suns, earths, kept, met } of frozen) {
    assert.ok(met > 0.5, `${suns} Suns, ${earths} Earths, ${kept} of water: ${met}`);
  }
});

test("a sea without limestone meets its charge with its carbon, keeps every mole and shares more to both as it holds more", () => {
  for (const heat of [273.15, 305, 500]) {
    for (const charge of [-0.02, 0, 1e-4, 0.02, 0.3, 13]) {
      for (const beside of [AIRLESS, EARTHLY_AIR]) {
        for (const passing of [1e-3, 1, 50]) {
          const pool = pooledOver(EARTH_OCEAN, WEIGHED, heat, 0, beside, charge);
          let before = { aloft: 0, under: 0 };
          for (let log = 12; log <= 23; log += 0.5) {
            const whole = 10 ** log;
            const said = `${heat} K, ${charge} mol/kg, ${beside.weight} Pa, ${passing}, 1e${log} mol`;
            const { aloft, under } = pooledWith(whole, pool, passing);
            assert.ok(Math.abs((passing * aloft + under) / whole - 1) < 1e-12, said);
            assert.ok(aloft >= before.aloft && under >= before.under, said);
            before = { aloft, under };
            if (whole <= 1.001 * (passing * pool.least.aloft + pool.least.under)) {
              continue;
            }
            assert.ok(Math.abs(soakedUnder(aloft, pool) / under - 1) < 1e-10, said);
            const met = metBy({ aloft, under }, pool) / EARTH_OCEAN;
            assert.ok(Math.abs(met - charge) < 1e-6 + 1e-4 * Math.abs(charge), `${said}: ${met}`);
          }
        }
      }
    }
  }
});

test("a sea over no crust holds what dissolves in it, as over the last trace of crust, and no sea holds nothing", () => {
  const ocean = 1.3e8 * FACE;
  const seaWith = (charge: number, bound: number) => ({
    ...partitionOf(pooledOver(ocean, WEIGHED, 305, 0, AIRLESS, charge)),
    bound,
  });
  for (const surface of [1e18, 1e21, 1e24]) {
    for (const bound of [0, adsorbingOf(212, PULL, 1)]) {
      const [bare, trace] = [0, 1e-12].map((charge) => aloftOf(surface, seaWith(charge, bound)));
      assert.ok(Math.abs(bare / trace - 1) < 1e-4, `${surface}, ${bound}: ${bare} and ${trace}`);
      assert.ok(bare <= 0.2 * surface, `${surface}, ${bound}: ${bare / surface}`);
    }
    assert.equal(aloftOf(surface, partitionOf()), surface);
  }
});

function tradeOf(size: number): Record<string, number> {
  const face = size * FACE;
  const melt = size * EARTH_MELT;
  const span = 5e7 * YEAR;
  const store = size * 5e21;
  const organic = size * 1.25e21;
  const floorOf = (lidded: boolean) =>
    weatheredOf(sinksOf(earthly(), EARTH_SEA, melt, face, lidded), EARTH_DIOXIDE, EARTH_HEAT);
  const [open, lidded] = [false, true].map(floorOf);
  const carried = carriedOf(
    {
      time: 0,
      gathered: 0,
      mantle: 0,
      crust: 0,
      store,
      surface: 0,
      under: 0,
      fled: 0,
      organic,
      methane: 0,
      flows: NO_FLOWS,
    },
    {
      time: span,
      gathered: 0,
      freed: 0,
      flows: { ...NO_FLOWS, melted: melt * span },
      redox: EARTHLY,
      closed: false,
      baked: false,
      face,
    },
  );
  const weathering = {
    land: open.land,
    carbonate: carbonateWeatheredOf(store, earthly()),
    organic: size * OXIDATIVE,
    altered: open.sea,
    ridge: size,
    face,
  };
  return {
    land: open.land,
    floor: open.sea,
    "land under a lid": lidded.land,
    "floor under a lid": lidded.sea,
    "store given back": store - carried.store,
    "organic heated": organicHeated(organic, melt * span, face),
    carbonate: weathering.carbonate,
    phosphorus: phosphorusOf(weathering),
    iron: ironInputOf(weathering),
    "burial with oxygen": marineBuriedOf(weathering, 1),
    "burial without": marineBuriedOf(weathering, 1e-6),
    "oxide with oxygen": oxideOf(weathering, 1),
    "oxide without": oxideOf(weathering, 1e-6),
    "carbon in the air": aloftOf(
      size * 3e18,
      partitionOf(pooledOver(size * EARTH_OCEAN, WEIGHED / size, 288, 4, EARTHLY_AIR)),
    ),
  };
}

test("a body of half and of twice the Earth's surface, as warm, as wet and with as much melt on each square meter, weathers, sends, buries and keeps half and twice as much", () => {
  const earth = tradeOf(1);
  for (const size of [0.5, 2]) {
    for (const [flux, value] of Object.entries(tradeOf(size))) {
      assert.ok(near(value, size * earth[flux]), `${flux} at ${size}: ${value / earth[flux]}`);
    }
  }
});

test("a gas stands whole as its step begins and at its end as it ends, however fast it is drawn", () => {
  for (const pace of [0, 1e-7, 1, 1e3, 1e300, 1e4 / 1e-310]) {
    const course = { stood: 2, end: 1, pace };
    assert.equal(surfaceWithin(course, 0), 2, `${pace}`);
    assert.equal(surfaceWithin(course, 1), 1, `${pace}`);
    const within = surfaceWithin(course, 0.5);
    assert.ok(within >= 1 && within <= 2, `${pace}: ${within}`);
  }
});

test("the carbon escape reads through a step is that of many short steps, whatever rock gives and weathering takes", () => {
  const steps = 2000;
  for (const [stood, given, pace, most] of [
    [0.01, 1, 50, 1.25],
    [0.01, 1, 5, 1.25],
    [0.01, 1, 0.5, 1.25],
    [0.01, 1, 0, 1.01],
    [1, 0, 0.5, 1.25],
    [1, 0, 50, 2],
  ]) {
    const end = balancedOf(stood, given, 1, (amount) => pace * amount);
    let through = 0;
    let surface = stood;
    let mean = 0;
    for (let step = 0; step < steps; step++) {
      const passed = (step + 0.5) / steps;
      through += surfaceWithin({ stood, end, pace }, passed) / steps;
      surface = balancedOf(surface, given / steps, 1 / steps, (amount) => pace * amount);
      mean += surface / steps;
    }
    const said = `${through} against ${mean} with ${given} on ${stood} at pace ${pace}`;
    assert.ok(Math.max(through / mean, mean / through) <= most, said);
  }
});

test("rock that draws by a steep law of the carbon left takes in one step what it takes in many, and leaves it along the way as they do", () => {
  const steps = 20000;
  for (const steep of [0.5, 1, 2, 4]) {
    for (const [first, given] of [
      [0.3, 0],
      [30, 0],
      [1000, 0],
      [30, 1],
      [0.3, 3],
    ]) {
      const rateOf = (surface: number) => first * surface ** steep;
      const walkTo = (end: number) =>
        drawnThrough({ stood: 1, first, end, last: rateOf(end), span: 1 });
      let last = 0;
      const drawnTo = (surface: number) => {
        last = rateOf(surface);
        return walkTo(surface)?.mean ?? last;
      };
      const end = balancedOf(1, given, 1, drawnTo, () => last);
      let surface = 1;
      const halves = [0];
      for (let step = 0; step < steps; step++) {
        surface = balancedOf(surface, given / steps, 1 / steps, rateOf);
        halves[0] = step === steps / 2 - 1 ? surface : halves[0];
      }
      const half = surfaceWithin({ stood: 1, end, pace: 0, walk: walkTo(end) }, 0.5);
      const said = `${steep}, ${first}, ${given}: ${end} against ${surface}, half way ${half} against ${halves[0]}`;
      assert.ok(Math.abs(end - surface) < 0.05 * surface + 1e-6, said);
      assert.ok(Math.abs(half - halves[0]) < 0.1 * halves[0] + 1e-6, said);
    }
  }
});

test("of several balances the surface keeps the first it comes to on its way, down from much carbon and up from little", () => {
  const balances = [5e-4, 5e-3, 5e-2];
  const drawnTo = (surface: number) =>
    Math.max(0, 1 - surface + balances.reduce((bend, one) => bend * Math.log(surface / one), 0.3));
  for (const [stood, wanted] of [
    [1, 5e-2],
    [0.6, 5e-2],
    [0.02, 5e-2],
    [2e-3, 5e-4],
    [1e-5, 5e-4],
    [1e-9, 5e-4],
  ]) {
    const kept = balancedOf(stood, 1 - stood, 1, drawnTo);
    assert.ok(between(kept, 0.95 * wanted, 1.05 * wanted), `${kept} from ${stood}`);
  }
});

test("a step given the last 10^-313 mol of a store and drawn on far faster ends its search in fewer than a hundred trials and keeps no more than it was given", () => {
  const given = 2.5343377368e-313;
  for (const atEnd of [null, () => 200]) {
    let trials = 0;
    const drawnTo = () => {
      trials += 1;
      assert.ok(trials < 100, `${trials} trials`);
      return 200;
    };
    const kept = balancedOf(0, given, 3.86e15, drawnTo, atEnd);
    assert.ok(kept >= 0 && kept <= given, `${kept} mol`);
  }
});

test("a step cut where its carbon should fall is cut there, and at least twice as far on where less than half the fall was met at the cut before, so that a step whose end alone draws takes few cuts", () => {
  const cut = (from: number, soon: number, stood: number): Falling => ({ from, soon, stood });
  const first = fallingBy(null, cut(0, 0.1, 1));
  assert.deepEqual(first, cut(0, 0.1, 1));
  const half = 1 / Math.sqrt(FALL_FAR);
  assert.equal(fallingBy(first, cut(0.1, 0.11, 0.99 * half)).soon, 0.11);
  assert.ok(Math.abs(fallingBy(first, cut(0.1, 0.11, 1.01 * half)).soon - 0.3) < 1e-12);
  assert.equal(fallingBy(first, cut(0.1, 0.5, 1)).soon, 0.5);
  assert.equal(fallingBy(first, cut(0.2, 0.21, 1)).soon, 0.21);
  const share = 1.8e-4;
  let [from, cuts]: [number, number] = [0, 0];
  let last: Falling | null = null;
  for (; from < 1 && cuts < 100; cuts++) {
    last = fallingBy(last, cut(from, from + share * (1 - from), 1));
    from = last.soon;
  }
  assert.ok(cuts <= 1 + Math.ceil(Math.log2(1 / share)), `${cuts} cuts`);
});

test("rock draws at the rate of its end from a step that starts with no carbon, and no way through a step holds what is not a number", () => {
  const amounts = [0, 5e-324, 1e-310, 1e-290, 1e-30, 1, 1e18];
  for (const stood of amounts) {
    for (const end of amounts) {
      for (const [first, last] of [
        [0, 0],
        [0, 1],
        [1, 0],
        [1, 1],
      ]) {
        const said = `${stood} at ${first} to ${end} at ${last}`;
        const walk = drawnThrough({ stood, first, end, last, span: 1 });
        assert.ok(stood > 0 || walk === null, said);
        const told = [0, 1, Number.POSITIVE_INFINITY].flatMap((pace) =>
          [0, 0.5, 1].map((passed) => surfaceWithin({ stood, end, pace, walk }, passed)),
        );
        for (const value of walk === null ? told : [walk.mean, ...walk.reached, ...told]) {
          assert.ok(Number.isFinite(value) && value >= 0, `${said}: ${value}`);
        }
      }
    }
  }
});

const warmSeas = new Map<string, { kind: string; living: boolean; oxygen: number }[]>();
const warmSeasAt = (water: number, age: number) => {
  const key = `${water} ${age}`;
  const seas =
    warmSeas.get(key) ??
    [1, 2, 4].map((detail) => {
      const body = probeOf({
        suns: 0.0898,
        age,
        light: 0.373,
        earths: 1.039,
        water,
        tied: true,
        seed: 11,
        detail,
      });
      const oxygen = body.air * body.gases[GASES.indexOf("oxygen")];
      return { kind: classOf(body), living: (body.biota?.since ?? null) !== null, oxygen };
    });
  warmSeas.set(key, seas);
  return seas;
};

const OXYGEN_PARTED =
  "its oxygen stands at 34.4, 37.0 and 38.2 bar at detail 1, 2 and 4, by what is not traced: issue #714, water-loss.md";

for (const [water, todo] of [
  [5.5e-3, OXYGEN_PARTED],
  [5.2e-3, undefined],
  [5e-3, undefined],
] as const) {
  test(`a warm sea under the oxygen of its lost steam is alike at detail 1, 2 and 4 with ${water} of water: its class, its life and, within 5 percent, its oxygen`, {
    todo,
  }, async (t) => {
    const told = warmSeasAt(water, 7.6 * GIGAYEAR);
    const said = told.map(({ kind, oxygen }) => `${kind} ${oxygen} Pa`).join(", ");
    const oxygens = told.map(({ oxygen }) => oxygen);
    for (const { living } of told) {
      assert.ok(living === told[0].living, said);
    }
    assert.ok(Math.max(...oxygens) < 1.05 * Math.min(...oxygens) + 100, said);
    await t.test("its class", () => {
      for (const { kind } of told) {
        assert.ok(kind === told[0].kind, said);
      }
    });
  });
}

test("a warm sea under the oxygen of its lost steam is alike at detail 1, 2 and 4: its life in each of eight near ones, its class in all but one and, within 5 percent, its oxygen in the middle of them", async (t) => {
  const family = [5.2e-3, 5e-3].flatMap((water) =>
    [2.3788e17, 7.6 * GIGAYEAR, 2.4092e17, 2.4168e17].map((age) => ({ water, age })),
  );
  const told = family.map(({ water, age }) => {
    const seas = warmSeasAt(water, age);
    const oxygens = seas.map(({ oxygen }) => oxygen);
    return {
      said: `${water} at ${age} s: ${seas.map(({ kind, oxygen }) => `${kind} ${oxygen} Pa`).join(", ")}`,
      over: (Math.max(...oxygens) - 100) / Math.min(...oxygens),
      living: new Set(seas.map(({ living }) => living)).size,
      kinds: new Set(seas.map(({ kind }) => kind)).size,
    };
  });
  const said = told.map((one) => one.said).join("; ");
  assert.ok(
    told.every(({ living }) => living === 1),
    said,
  );
  const overs = told.map(({ over }) => over).sort((one, other) => one - other);
  assert.ok((overs[3] + overs[4]) / 2 < 1.05, said);
  await t.test("their class in all but one", () =>
    assert.ok(told.filter(({ kinds }) => kinds > 1).length <= 1, said),
  );
});

test("ground whose lid its steam has melted away cools with that steam at detail 1, 2 and 4 as at 8, within a thirtieth of its heat", () => {
  const cooledAt = (detail: number) => {
    const { vent } = probeOf({
      suns: 0.0898,
      age: 0.25 * GIGAYEAR,
      light: 0.373,
      earths: 1.039,
      water: 5e-3,
      tied: true,
      living: () => null,
      detail,
    });
    const past = vent?.past ?? [];
    const melted = past.some(({ since, heat }) => since < 0.1 * GIGAYEAR && heat > 1800);
    assert.ok(melted, `no molten ground at detail ${detail}`);
    return past.filter(({ since }) => since > 0.13 * GIGAYEAR && since < 0.18 * GIGAYEAR);
  };
  const fine = cooledAt(8);
  for (const detail of [1, 2, 4]) {
    const read = cooledAt(detail);
    assert.ok(read.length > 1, `${read.length} steps at detail ${detail}`);
    for (const { since, heat } of read) {
      const same = fine.find((step) => Math.abs(step.since / since - 1) < 1e-6);
      const told = `${heat} K at detail ${detail} after ${since / GIGAYEAR} billion years, ${same?.heat} at 8`;
      assert.ok(same !== undefined && Math.abs(heat / same.heat - 1) < 1 / 30, told);
    }
  }
});

const strippedReads = new Map<number, Physics>();

function strippedAt(detail: number): Physics {
  const known =
    strippedReads.get(detail) ??
    probeOf({
      suns: 0.8,
      age: 0.05 * GIGAYEAR,
      light: 0.8,
      earths: 0.7,
      water: 1e-3,
      living: () => null,
      detail,
    });
  strippedReads.set(detail, known);
  return known;
}

function strippedAlike(detail: number) {
  const fine = strippedAt(8);
  assert.ok(fine.air > 1e4, `${fine.air} Pa`);
  const { air, heat } = strippedAt(detail);
  const told = `${air} Pa and ${heat} K at detail ${detail}, ${fine.air} Pa and ${fine.heat} K at 8`;
  assert.ok(Math.abs(air / fine.air - 1) < 0.2, told);
  assert.ok(Math.abs(heat / fine.heat - 1) < 0.01, told);
}

test("a young world whose land draws its carbon down as hard light strips its air holds the same air at detail 1, 2 and 4 as at 8, within a fifth, and its heat within 1 %", () => {
  for (const detail of [1, 2, 4]) {
    strippedAlike(detail);
  }
});

test("rounds that head for the heat a sea settles at end within a degree of the first on their way, pass on where there is none, take no jump for one, do not creep where one side stands and start again where the first answer no longer holds", () => {
  const settledBy = (gives: (read: number) => number, from: number) => {
    let now: Echo = { read: from, gave: gives(from) };
    let sought: Sought | null = null;
    for (let round = 1; round <= 12; round++) {
      if (agreedWithin(now, sought, 1)) {
        return { heat: now.read, round };
      }
      sought = reopenedBy(now, sought, 1);
      const read = headedFrom(now, sought);
      sought = soughtBy(now, sought);
      now = { read, gave: gives(read) };
    }
    return { heat: Number.NaN, round: 13 };
  };
  for (const back of [-3, -0.8, 0, 0.5, 0.8, 0.95]) {
    const { heat, round } = settledBy((read) => 290 + back * (read - 290), 305);
    assert.ok(Math.abs(heat - 290) <= 1 && round <= 6, `${back}: ${heat} K in ${round} rounds`);
  }
  const standing = (read: number) => read - ((read - 280) * (read - 300) * (read - 315)) / 5000;
  for (const [from, stands] of [
    [340, 315],
    [303, 315],
    [297, 280],
    [265, 280],
  ]) {
    const { heat, round } = settledBy(standing, from);
    assert.ok(Math.abs(heat - stands) <= 1, `from ${from}: ${heat} K in ${round} rounds`);
  }
  const sliding = (read: number) => (read > 275 ? read - 0.3 - ((read - 299) / 25) ** 2 : 273.15);
  const slid = settledBy(sliding, 310);
  assert.ok(slid.heat < 275, `${slid.heat} K in ${slid.round} rounds`);
  for (const over of [2, 21, 60]) {
    const { heat, round } = settledBy((read) => (read > 280 ? 280 : 280 + over), 280);
    assert.ok(heat <= 281 && round <= 9, `${over} K over: ${heat} K in ${round} rounds`);
  }
  const jumping = (read: number) => (read > 300 ? 290 : 310);
  const jumped = settledBy(jumping, 340);
  assert.ok(Number.isNaN(jumped.heat), `${jumped.heat} K in ${jumped.round} rounds`);
  for (const [first, back] of [
    [-0.7, 0.1],
    [-1.4, 0.8],
    [6, -0.5],
  ]) {
    const stands = first < 0 ? 376 : 355;
    let asked = 0;
    const { heat, round } = settledBy((read) => {
      asked += 1;
      return asked === 1 ? read + first : stands + back * (read - stands);
    }, 365.8);
    assert.ok(Math.abs(heat - stands) <= 1, `${first}: ${heat} K in ${round} rounds`);
  }
});

test("nine small cold worlds whose frozen sea shares its carbon between rock and hard light keep as much in their rock at detail 2 and 4 as at 8, within an eighth", async (t) => {
  const rockAt = (light: number, carbon: number, detail: number) => {
    const hoards: Hoard[] = [];
    const audit = (hoard: Hoard) => hoards.push(hoard);
    audits.push(audit);
    try {
      probeOf({
        suns: 0.8,
        age: 1.5 * GIGAYEAR,
        light,
        earths: 0.24,
        water: 8e-4,
        carbon,
        seed: 17,
        dimmed: { from: 0.09 * GIGAYEAR, to: 0.162 * GIGAYEAR, share: 0.45 },
        living: () => null,
        detail,
      });
    } finally {
      audits.splice(audits.indexOf(audit), 1);
    }
    const { mantle, crust, store } = hoards[hoards.length - 1];
    return mantle + crust + store;
  };
  const sharesUnder = (lights: number[]) => {
    const worlds = lights.flatMap((light) =>
      [0.034, 0.039, 0.045].map((carbon) => ({ light, carbon, fine: rockAt(light, carbon, 8) })),
    );
    return [2, 4].map((detail) =>
      worlds.map(({ light, carbon, fine }) => rockAt(light, carbon, detail) / fine),
    );
  };
  const shares = sharesUnder([0.48, 0.49, 0.5]);
  const within = (share: number) => Math.abs(share - 1) < 1 / 8;
  await t.test("in the middle of the nine", () => {
    const middles = shares.map((nine) => nine.toSorted((low, high) => low - high)[4]);
    assert.ok(middles.every(within), `${middles} at detail 2 and 4`);
  });
  await t.test("in each of them", () => assert.ok(shares.flat().every(within), `${shares}`));
  await t.test("in each of three under a hundredth more light", () => {
    const warmer = sharesUnder([0.505]);
    assert.ok(warmer.flat().every(within), `${warmer}`);
  });
});

test("a young Venus whose sea boils away again loses it in a step of under a fiftieth of its time, and no step takes its nitrogen below a hundredth: carbon.md", () => {
  const nitrogen = GASES.indexOf("nitrogen");
  for (const oceans of [0.97, 1]) {
    for (const detail of [1, 2]) {
      const { vent } = probeOf({
        suns: 1,
        age: 0.024 * GIGAYEAR,
        orbit: 0.7236,
        earths: 0.815,
        water: (oceans * EARTH_OCEAN) / (0.815 * EARTH_MASS),
        detail,
      });
      const past = vent?.past ?? [];
      const held = past.map(({ air, gases }) => air * (gases?.[nitrogen] ?? 0));
      const opened = past.findIndex(({ open }) => open > 0);
      assert.ok(opened > 0 && past.at(-1)?.open === 0, `${oceans} oceans at detail ${detail}`);
      const last = past.findLastIndex(({ open }) => open > 0);
      const [from, by] = [past[last].since, past[last + 1].since];
      assert.ok(by < 1.02 * from, `${oceans} oceans at detail ${detail}: ${from} to ${by} s`);
      held.slice(opened + 1).forEach((now, at) => {
        const told = `${oceans} oceans at detail ${detail}: ${now} Pa after ${held[opened + at]}`;
        assert.ok(now > held[opened + at] / 100, told);
      });
    }
  }
});

test("a young sea whose nitrogen light takes in one long step holds the carbon dioxide at detail 1 and 2 that it holds at 8, within a fifth", () => {
  const seaAt = (detail: number) => {
    const { vent } = probeOf({
      suns: 0.886,
      age: 0.05 * GIGAYEAR,
      light: 0.85,
      earths: 0.6,
      water: 8e-4,
      whole: 0.03 * GIGAYEAR,
      living: () => null,
      detail,
    });
    const past = vent?.past ?? [];
    const held = (gas: Gas) => (step: Surface) =>
      step.air * (step.gases?.[GASES.indexOf(gas)] ?? 0);
    const at = past.findIndex(({ since }) => Math.abs(since / (0.0474 * GIGAYEAR) - 1) < 1e-2);
    assert.ok(at > 0 && past[at].open > 0, `no open sea at detail ${detail}`);
    return {
      dioxide: held("carbon dioxide")(past[at]),
      nitrogen: past.slice(0, at + 1).map(held("nitrogen")),
    };
  };
  const fine = seaAt(8);
  assert.ok(Math.max(...fine.nitrogen) > 30 * (fine.nitrogen.at(-1) ?? 0), `${fine.nitrogen}`);
  for (const detail of [1, 2]) {
    const { dioxide } = seaAt(detail);
    const told = `${dioxide} Pa at detail ${detail}, ${fine.dioxide} Pa at 8`;
    assert.ok(Math.abs(dioxide / fine.dioxide - 1) < 0.2, told);
  }
});

for (const [suns, light, earths, water] of [
  [0.3, 0.4, 0.3, 3e-3],
  [0.246, 0.367, 0.19, 5.7e-3],
]) {
  test(`a hot young sea of ${earths} Earths, whose land draws tens of bars down in a million years, freezes over at detail 1, 2 and 4 when it does at 8, within a thirtieth of its age`, () => {
    const frozenBy = (detail: number) => {
      const { vent } = probeOf({
        suns,
        age: 0.2 * GIGAYEAR,
        light,
        earths,
        water,
        tied: true,
        living: () => null,
        detail,
      });
      const past = vent?.past ?? [];
      const opens = past.findIndex(({ open }) => (open ?? 0) > 0);
      assert.ok(opens >= 0 && past[opens].air > 3e6, `${past[opens]?.air} Pa at detail ${detail}`);
      return past.slice(opens).find(({ open }) => !((open ?? 0) > 0))?.since ?? Number.NaN;
    };
    const fine = frozenBy(8);
    for (const detail of [1, 2, 4]) {
      const time = frozenBy(detail);
      const told = `${time / GIGAYEAR} billion years at detail ${detail}, ${fine / GIGAYEAR} at 8`;
      assert.ok(Math.abs(time / fine - 1) < 1 / 30, told);
    }
  });
}

test("three hot young seas stay open at detail 1, 2 and 8 while their land draws the carbon dioxide of their air down", () => {
  for (const [suns, light, earths, water] of [
    [0.678, 0.804, 1.09, 5.6e-4],
    [0.795, 0.713, 1.14, 9.2e-4],
    [0.895, 0.846, 0.7, 8.5e-4],
  ]) {
    for (const detail of [1, 2, 8]) {
      const whole = 0.03 * GIGAYEAR;
      const { vent } = probeOf({
        suns,
        age: 0.08 * GIGAYEAR,
        light,
        earths,
        water,
        whole,
        living: () => null,
        detail,
      });
      const past = (vent?.past ?? []).filter(({ since }) => since > whole);
      const open = past.slice(past.findIndex((step) => (step.open ?? 0) > 0));
      const carbon = open.map(
        (step) => step.air * (step.gases?.[GASES.indexOf("carbon dioxide")] ?? 0),
      );
      const at = `${earths} Earths at detail ${detail}`;
      assert.ok(Math.max(...carbon) > 10 * Math.min(...carbon), `no fall of ${at}`);
      const shut = open.find((step) => !((step.open ?? 0) > 0));
      assert.equal(shut, undefined, `${at} frozen at ${(shut?.since ?? 0) / GIGAYEAR}`);
    }
  }
});

test("a hot young sea that could stand open or frozen on the carbon it has left freezes over at detail 1 and 2 when it does at 8, within a twentieth of its age, and its rounds agree", () => {
  const frozenBy = (detail: number) => {
    const made = probeOf({
      suns: 0.3,
      age: 0.2 * GIGAYEAR,
      light: 0.53,
      earths: 0.25,
      water: 0.0098,
      living: () => null,
      detail,
    });
    const past = made.vent?.past ?? [];
    const opens = past.findIndex(({ open }) => (open ?? 0) > 0);
    const shuts = past.slice(opens).find(({ open }) => !((open ?? 0) > 0))?.since ?? Number.NaN;
    assert.ok(opens >= 0, `no sea at detail ${detail}`);
    return { shuts, missed: made[MISSES]?.has("rounds") };
  };
  const fine = frozenBy(8).shuts;
  for (const detail of [1, 2]) {
    const { shuts, missed } = frozenBy(detail);
    const told = `${shuts / GIGAYEAR} billion years at detail ${detail}, ${fine / GIGAYEAR} at 8`;
    assert.ok(Math.abs(shuts / fine - 1) < 0.05, told);
    assert.equal(missed, false, `rounds that do not agree at detail ${detail}`);
  }
});

test("TRAPPIST-1 f with half a percent of water keeps its open sea and its rim of ice, one heat within 2 K and its nitrogen within a factor of 2 over five close waters at detail 1 and 2", () => {
  const nitrogens: number[] = [];
  const heats = [1, 2].flatMap((detail) =>
    [0.99, 0.995, 1, 1.005, 1.01].map((share) => {
      const { heat, bands, air, gases } = probeOf({
        suns: 0.0898,
        age: 7.6 * GIGAYEAR,
        light: 0.373,
        earths: 1.039,
        water: 0.005 * share,
        tied: true,
        detail,
      });
      const at = `${share} of the water, detail ${detail}`;
      assert.ok((bands?.ice ?? 0) > 0.2, `no rim of ice at ${at}`);
      assert.ok((bands?.open ?? 0) > 0, `no open sea at ${at}`);
      nitrogens.push(air * gases[GASES.indexOf("nitrogen")]);
      return heat;
    }),
  );
  assert.ok(Math.max(...heats) - Math.min(...heats) < 2, `${heats}`);
  assert.ok(Math.max(...nitrogens) < 2 * Math.min(...nitrogens), `${nitrogens} Pa`);
});

test("land under a climate too cold for rain drains again once a round finds it warm and wet", () => {
  const wet = { ...earthlyWash(0.3, 1, BANDS), heat: 299 };
  const whole = washedOf(wet, wet.heat);
  let used = { ...wet, runoff: new Array<number>(BANDS).fill(0), heat: 225 };
  assert.equal(washedOf(used, wet.heat), 0);
  const drained = Array.from({ length: 6 }, () => {
    used = halfwayWash(used, wet);
    return washedOf(used, wet.heat) / whole;
  });
  assert.ok(drained[0] > 0.4 && drained[0] < 1, `${drained}`);
  assert.ok(
    drained.every((share, round) => round === 0 || share > drained[round - 1]),
    `${drained}`,
  );
  assert.ok(drained[5] > 0.98, `${drained}`);
});

test("rounds that come back to one they had after others apart from it are a ring, and those that creep or close in on one value are not", () => {
  const alike = (one: number, other: number) => Math.abs(one - other) <= 1e-3;
  assert.deepEqual(ringOf([5, 1, 2, 1.0005], alike), [1, 2, 1.0005]);
  assert.deepEqual(ringOf([5, 1, 2, 3, 0.9995], alike), [1, 2, 3, 0.9995]);
  const creeping = Array.from({ length: 12 }, (_, at) => 1 + 4e-4 * at);
  const closing = Array.from({ length: 12 }, (_, at) => 1 + (-0.5) ** at);
  for (let end = 1; end <= 12; end++) {
    assert.equal(ringOf(creeping.slice(0, end), alike), null, `creeping, ${end} rounds`);
    assert.equal(ringOf(closing.slice(0, end), alike), null, `closing, ${end} rounds`);
  }
});

test("a body frozen over whose rounds take turns between ice and open sea ends as its ice alone would, on the runoff of ice and not on that of the sea", () => {
  const readAt = (runoff: number, thaws: number) => {
    const held = 1 / (1 + runoff);
    return { runoff, held, open: held > thaws, gives: held > thaws ? 1 : 0 };
  };
  const sea = readAt(0, 0.8);
  const ice = readAt(sea.gives / 2, 0.8);
  assert.deepEqual([sea.open, ice.open], [true, false]);
  const endOf = (ring: (typeof sea)[], thaws: number) =>
    shutAlone(
      ring,
      ({ open }) => open,
      ({ gives }) => gives,
      (runoff) => readAt(runoff, thaws),
    );
  assert.deepEqual(endOf([sea, ice, sea], 0.8), { runoff: 0, held: 1, open: true, gives: 1 });
  assert.deepEqual(endOf([sea, ice, sea], 1.2), { runoff: 0, held: 1, open: false, gives: 0 });
  assert.equal(endOf([ice, ice], 0.8), null);
  assert.equal(endOf([sea, sea], 0.8), null);
});

const lateFreezes = [0.216, 0.22, 0.224, 0.228, 0.232, 0.236, 0.24].map((light) => {
  const frozenBy = (detail: number) => {
    const { vent } = probeOf({
      suns: 0.0974,
      age: 1.1 * GIGAYEAR,
      light,
      earths: 0.55,
      water: 0.018,
      tied: true,
      detail,
    });
    const past = vent?.past ?? [];
    const opens = past.findIndex(({ open }) => (open ?? 0) > 0);
    assert.ok(opens >= 0, `no sea at detail ${detail}`);
    return past.slice(opens).find(({ open }) => !((open ?? 0) > 0))?.since ?? Number.NaN;
  };
  let times: number[] | null = null;
  return {
    light,
    timesOf: () => {
      times ??= [1, 2, 4, 8].map(frozenBy);
      return times;
    },
  };
});

test("a sea whose warm state ends while only ice is left freezes over at detail 1, 2, 4 and 8 alike under each of seven lights", () => {
  for (const { light, timesOf } of lateFreezes) {
    for (const [at, time] of timesOf().entries()) {
      assert.ok(time > 0, `still open under ${light} of the light at detail ${2 ** at}`);
    }
  }
});

test("a sea whose warm state ends while only ice is left freezes over at detail 1, 2 and 4 within a fifteenth of its age at 8 under each of seven lights", async (t) => {
  const near = (time: number, fine: number, light: number) => {
    const told = `${time / GIGAYEAR} billion years for ${fine / GIGAYEAR} under ${light}`;
    assert.ok(Math.abs(time / fine - 1) < 1 / 15, told);
  };
  const late = (light: number, detail: number) =>
    (detail === 1 && light > 0.226) || (detail === 2 && light > 0.226 && light < 0.238);
  const nearAt = (asked: boolean) => {
    for (const { light, timesOf } of lateFreezes) {
      const times = timesOf();
      for (const [at, time] of times.slice(0, 3).entries()) {
        if (late(light, 2 ** at) === asked) {
          near(time, times[3], light);
        }
      }
    }
  };
  nearAt(false);
  await t.test(
    "at detail 1 under the four brightest, and at 2 under the three of them that lie coldest",
    {
      todo: "they freeze 7.3 to 10.3 % later there than at detail 8: issue #606",
    },
    () => nearAt(true),
  );
});

test("a held world frozen over lays what its rock gives on its night in caps as thick as the heat from below lets them be, sinks the rest under its ice as clathrate and loses none of it, at detail 1, 2 and 4", async (t) => {
  const readAt = (detail: number) => {
    const hoards: Hoard[] = [];
    const audit = (hoard: Hoard) => hoards.push(hoard);
    audits.push(audit);
    try {
      const { heat, air, mass, radius, vent } = probeOf({
        suns: 0.4,
        age: 0.6 * GIGAYEAR,
        light: 0.55,
        earths: 0.3,
        water: 0.01,
        hoard: richer(0.3, 1.09),
        tied: true,
        living: () => null,
        detail,
      });
      const nights = (vent?.past ?? []).filter(({ since }) => since > 0.22 * GIGAYEAR);
      return { detail, heat, air, pull: gravityOf(mass, radius), nights, hoards };
    } finally {
      audits.splice(audits.indexOf(audit), 1);
    }
  };
  const reads = [1, 2, 4].map(readAt);
  const lain = ({ stores }: Surface, form: "ice" | "clathrate") =>
    stores?.find(({ gas, phase }) => gas === "carbon dioxide" && phase === form);
  const cagedAt = ({ nights }: (typeof reads)[number]) =>
    lain(nights[nights.length - 1], "clathrate")?.column ?? 0;
  const fine = reads[2];
  for (const read of reads) {
    const { detail, heat, air, pull, nights, hoards } = read;
    const told = `detail ${detail}: ${heat} K, ${air} Pa against ${fine.heat} K, ${fine.air} Pa`;
    assert.ok(Math.abs(heat - fine.heat) < 1 && Math.abs(air / fine.air - 1) < 0.05, told);
    assert.ok(nights.length > 3, `detail ${detail}: ${nights.length} steps`);
    for (const night of nights) {
      const [cap, caged] = [lain(night, "ice"), lain(night, "clathrate")];
      assert.ok(night.low < 50 && cap !== undefined && caged !== undefined, `${night.low} K`);
      const most = mostCap("carbon dioxide", night.low, night.air, pull, night.flow ?? 0);
      const full = cap.column / cap.cover / most;
      assert.ok(Math.abs(full - 1) < 0.02, `detail ${detail}: ${full} of the thickest cap`);
      assert.ok(caged.column > cap.column, `${caged.column} caged, ${cap.column} in caps`);
    }
    const held = hoards.filter(({ time }) => time > 0.22 * GIGAYEAR);
    for (const [at, now] of held.entries()) {
      if (at === 0) {
        continue;
      }
      const before = held[at - 1];
      const rock = ({ mantle, crust, store, organic, methane }: Hoard) =>
        mantle + crust + store + organic + methane;
      const given = rock(before) - rock(now) + now.gathered - before.gathered;
      const fled = now.fled - before.fled;
      const change = now.surface - before.surface;
      const step = `detail ${detail}, ${now.time / GIGAYEAR}: ${given} given, ${fled} fled, ${change}`;
      assert.ok(given > 0 && Math.abs(given - fled - change) < 1e-6 * given, step);
      assert.ok(fled < 1e-6 * given, step);
    }
  }
  await t.test("as much of it at each detail", () => {
    for (const read of reads) {
      const sunk = `detail ${read.detail}: ${cagedAt(read)} against ${cagedAt(fine)} kg/m²`;
      assert.ok(Math.abs(cagedAt(read) / cagedAt(fine) - 1) < 0.05, sunk);
    }
  });
});

const lifelessAt = (detail: number) =>
  probeOf({
    suns: 1,
    age: 4.567 * GIGAYEAR,
    light: 1,
    earths: 1,
    water: (4.12 * EARTH_OCEAN) / EARTH_MASS,
    vigor: 0.7,
    living: () => null,
    detail,
  });
const [lifelessCoarse, lifelessFine] = [1, 8].map(lifelessAt);
const apart = (coarse: number, fine: number) => Math.abs(coarse / fine - 1);

test("the lifeless Earth of the gate is given the same carbon at its age at detail 1 and 8, within 1 %, as a step's own carbonate comes back within it", () => {
  const given = apart(lifelessCoarse.vent?.carbon ?? 0, lifelessFine.vent?.carbon ?? 0);
  assert.ok(given <= 0.01, `${given}`);
});

test("the lifeless Earth of the gate has the same heat at its age at detail 1 and 8, within 0.2 %", () => {
  const heat = apart(lifelessCoarse.heat, lifelessFine.heat);
  assert.ok(heat <= 0.002, `heat ${heat}`);
});

test("the lifeless Earth of the gate holds the same carbon dioxide at its age at detail 1 and 8, within 3 %, three times the 1 % of its carbon as land weathers by its cube root", () => {
  const dioxide = GASES.indexOf("carbon dioxide");
  const held = apart(partialOf(lifelessCoarse, dioxide), partialOf(lifelessFine, dioxide));
  assert.ok(held <= 0.03, `carbon dioxide ${held}`);
});
