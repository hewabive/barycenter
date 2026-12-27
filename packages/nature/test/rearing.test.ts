import assert from "node:assert/strict";
import { test } from "node:test";
import { sunOf } from "../forming/seen.ts";
import { hardOf, ionizingOf, shiningGlare, windOf } from "../src/glare.ts";
import { grownBy, type History } from "../src/history.ts";
import { kindled } from "../src/kindling.ts";
import { type Lot, lotOf } from "../src/lots.ts";
import { glowingOf } from "../src/moons.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  EARTH_RADIUS,
  glowOf,
  hillOf,
  JUPITER_MASS,
  lifeOf,
  lightAt,
  SUN_GLOW,
  SUN_HEAT,
  SUN_MASS,
  starDawn,
  starHeat,
  YEAR,
  yearOf,
} from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import {
  lastFedOf,
  nurseryOf,
  type Raised,
  rearedBy,
  rearedTo,
  streamsOf,
} from "../src/rearing.ts";
import { recordOf, standing } from "../src/record.ts";
import { shaped } from "../src/shaped.ts";
import { FREEZING } from "../src/solids.ts";
import type { Physics } from "../src/types.ts";
import type { Course } from "../src/water.ts";

const MILLION = 1e6 * YEAR;
const AGE = 4.57e9 * YEAR;
const JUPITER_WIDTH = 7.15e7;
const [BEGUN, ENDED] = [2, 4];
const CORE = 20 * EARTH_MASS;
const NODES = 80;
const { cloud } = sunOf(25);
const sun = kindled(SUN_MASS, AGE, createRandom(7));

const historyOf = (mass: number, distance: number, core = CORE): History => {
  const falling = (part: number) => (1 - 1e-4 ** part) / (1 - 1e-4);
  const growth = Array.from({ length: NODES + 1 }, (_, node) => ({
    time: (BEGUN + ((ENDED - BEGUN) * node) / NODES) * MILLION,
    orbit: distance,
    stretch: 0,
    pebbles: FREEZING.map(() => 0),
    boulders: FREEZING.map((_, band) => (band === FREEZING.length - 2 ? core : 0)),
    stirred: 0,
    fresh: 0,
    gas: (mass - core) * falling(node / NODES),
  }));
  const gas = mass - core;
  const since = ENDED * MILLION;
  return { origin: 0, since, orbit: distance, solids: core, gas, growth, joinings: [], marks: [] };
};

const shine = (time: number) => {
  const { glow, radius } = lifeOf(SUN_MASS, Math.min(time, AGE));
  return {
    glow,
    mass: SUN_MASS,
    heat: starHeat(glow, radius),
    hue: SUN_HEAT,
    hard: hardOf(SUN_MASS, time, glow),
    ionizing: ionizingOf(SUN_MASS, time, glow),
    wind: windOf(SUN_MASS, time, glow),
    ultraviolet: () => shiningGlare(SUN_MASS, time, glow),
  };
};

interface Reared {
  lot: Lot;
  all: Raised[];
  endOf: (one: Raised) => Physics;
}

const COURSE: Course = { done: ENDED * MILLION, airborne: true, dawn: starDawn(SUN_MASS) };

const siteAt = (distance: number, course: Course) => ({
  star: sun,
  distance,
  around: sun,
  orbit: distance,
  lent: 0,
  stretch: 0,
  tied: false,
  detail: 1,
  past: null,
  course,
  record: recordOf(shine, [], standing(distance, yearOf(distance, SUN_MASS))),
});

const lotWith = (mass: number, gas: number, site: ReturnType<typeof siteAt>): Lot =>
  lotOf(mass, site, createRandom(3), false, false, undefined, undefined, {
    gas: gas / mass,
    water: 0.3,
  });

const raisedOf = (mass: number, distance: number, vigor: number): Reared => {
  const history = historyOf(mass, distance);
  const site = siteAt(distance, COURSE);
  const drawn = lotWith(mass, history.gas, site);
  const lot = { ...drawn, vigor };
  const host = shaped(lot, site);
  const glowing = { history, cloud, glowAt: () => SUN_GLOW };
  const shone = glowingOf(host, COURSE.done);
  const endOf = ({ mass, orbit, made, reared }: Raised): Physics => {
    const beacons = [{ glow: shone, far: () => orbit, slant: null }];
    const own = {
      ...site,
      around: host,
      orbit,
      lent: lightAt(glowOf(host.radius, host.heat), orbit),
      record: recordOf(shine, [], { ...standing(distance, yearOf(distance, SUN_MASS)), beacons }),
      course: reared.course,
    };
    const born = lotOf(mass, own, createRandom(5), false, false, undefined, undefined, made);
    return shaped(born, own);
  };
  return { lot, all: rearedBy(host, lot, site, glowing, shone), endOf };
};

const VIGORS = Array.from({ length: 12 }, (_, at) => (at + 0.5) / 12);

test("the disk of a Jupiter reaches as far from it as Canup and Ward take for Jupiter, and that of one close to its star not beyond its own width: satellites.md", () => {
  const reachOf = (distance: number) =>
    streamsOf(historyOf(JUPITER_MASS, distance * ASTRONOMICAL_UNIT), SUN_MASS).at(-1)?.reach ?? 0;
  assert.ok(Math.abs(reachOf(5.2) / JUPITER_WIDTH - 30) < 1, `${reachOf(5.2) / JUPITER_WIDTH}`);
  for (const vigor of VIGORS) {
    assert.deepEqual(raisedOf(JUPITER_MASS, 0.05 * ASTRONOMICAL_UNIT, vigor).all, []);
  }
});

test("a planet that grows by blows once its gas has ended raises its moons in that gas alone, as wide as it was when the gas ended: satellites.md", () => {
  const distance = 1.6 * ASTRONOMICAL_UNIT;
  const [mass, core] = [4 * EARTH_MASS, 3.4 * EARTH_MASS];
  const history = historyOf(mass, distance, core);
  const levels = [
    { time: ENDED * MILLION, mass: 1 / 3, gas: 1 },
    { time: 60 * MILLION, mass: 1, gas: 1 },
  ];
  const nursed = (whole: number, course: Course, told: History | null = history) => {
    const site = siteAt(distance, course);
    const lot = lotWith(whole, history.gas, site);
    const raising = { history: told, cloud, glowAt: () => SUN_GLOW };
    return nurseryOf(shaped(lot, site), lot, site, raising, 3e-3);
  };
  const lone = nursed(mass, COURSE);
  const late = { ...COURSE, done: 60 * MILLION, levels };
  const struck = nursed(3 * mass, late);
  assert.ok(lone.width > 10 * EARTH_RADIUS, `${lone.width / EARTH_RADIUS}`);
  assert.ok(Math.abs(struck.width / lone.width - 1) < 0.03, `${struck.width / lone.width}`);
  for (const told of [history, null]) {
    const { until, streams } = nursed(3 * mass, late, told);
    assert.ok(until <= ENDED * MILLION, `fed until ${until / MILLION} million years`);
    assert.ok((streams.at(-1)?.time ?? 0) <= ENDED * MILLION * (1 + 1e-9));
  }
});

test("a moon of a Jupiter is born while gas still falls on it and is whole when the gas ends, holding what its record tells: satellites.md", () => {
  const raised = VIGORS.flatMap(
    (vigor) => raisedOf(JUPITER_MASS, 5.2 * ASTRONOMICAL_UNIT, vigor).all,
  );
  assert.ok(raised.length >= VIGORS.length, `${raised.length}`);
  for (const { mass, orbit, made, reared } of raised) {
    const { course, line } = reared;
    assert.ok((course.born ?? 0) > BEGUN * MILLION && (course.born ?? 0) < course.done);
    assert.ok(course.done <= ENDED * MILLION && course.done > (ENDED - 0.2) * MILLION);
    assert.ok(Math.abs(grownBy(line, course.done).solids / mass - 1) < 1e-9);
    assert.equal(rearedTo(reared, course.done), null);
    const before = rearedTo(reared, course.done - 1)?.orbit ?? 0;
    assert.ok(Math.abs(before / orbit - 1) < 1e-6, `${before} ${orbit}`);
    assert.ok((made.water ?? 0) < 0.8 && made.gas === undefined);
  }
});

test("no moon a giant raises ever stands past 0.4 of the hold of its planet, however near the star: satellites.md", () => {
  let raised = 0;
  for (const distance of [0.5, 1, 2, 5.2]) {
    const hold = hillOf(distance * ASTRONOMICAL_UNIT, JUPITER_MASS, SUN_MASS);
    for (const vigor of VIGORS) {
      for (const { reared } of raisedOf(JUPITER_MASS, distance * ASTRONOMICAL_UNIT, vigor).all) {
        const farthest = Math.max(...reared.line.growth.map(({ orbit }) => orbit));
        assert.ok(farthest < 0.4 * hold, `${distance} AU ${vigor}: ${farthest / hold}`);
        raised++;
      }
    }
  }
  assert.ok(raised > 2 * VIGORS.length, `${raised}`);
});

test("a Jupiter at the place of Jupiter gets moons with a share of its mass within four times that of the four of Jupiter: satellites.md", () => {
  const shares = VIGORS.map(
    (vigor) =>
      raisedOf(JUPITER_MASS, 5.2 * ASTRONOMICAL_UNIT, vigor).all.reduce(
        (sum, { mass }) => sum + mass,
        0,
      ) / JUPITER_MASS,
  ).sort((one, two) => one - two);
  const middle = shares[Math.floor(shares.length / 2)];
  assert.ok(middle > 2.1e-4 / 4 && middle < 2.1e-4 * 4, `${shares}`);
});

test("a giant and a gas dwarf, with a record of their growth or without, raise the same moons at every detail of their walk and whatever it took of them: satellites.md", () => {
  const shapes = [
    { mass: JUPITER_MASS, gas: JUPITER_MASS - CORE, distance: 5.2 },
    { mass: 4 * EARTH_MASS, gas: 0.6 * EARTH_MASS, distance: 2.5 },
  ];
  const walks = [
    { detail: 2, worn: 0 },
    { detail: 4, worn: 0 },
    { detail: 1, worn: 1e-9 },
  ];
  for (const { mass, gas, distance } of shapes) {
    let raised = 0;
    const records = [null, historyOf(mass, distance * ASTRONOMICAL_UNIT, mass - gas)];
    for (const vigor of VIGORS) {
      for (const history of records) {
        const madeBy = ({ detail, worn }: (typeof walks)[number]) => {
          const site = { ...siteAt(distance * ASTRONOMICAL_UNIT, COURSE), detail };
          const lot = { ...lotWith(mass, gas, site), vigor };
          const walked = shaped(lot, site);
          const host = { ...walked, mass: walked.mass * (1 - worn) };
          const raising = { history, cloud, glowAt: () => SUN_GLOW };
          return rearedBy(host, lot, site, raising, glowingOf(host, COURSE.done)).map(
            ({ mass, orbit, made, reared }) => ({ mass, orbit, made, line: reared.line }),
          );
        };
        const first = madeBy({ detail: 1, worn: 0 });
        raised += first.length;
        for (const walk of walks) {
          const told = `${mass / EARTH_MASS} Earths, ${vigor}, ${history !== null}, ${walk.detail}, ${walk.worn}`;
          assert.deepEqual(madeBy(walk), first, told);
        }
      }
    }
    assert.ok(raised > 0, `${mass / EARTH_MASS} Earths`);
  }
});

test("the moons of a Jupiter hold next to no ice where Io goes and hold it from where Callisto goes: satellites.md", () => {
  const raised = VIGORS.flatMap((vigor) => {
    const { all, endOf } = raisedOf(JUPITER_MASS, 5.2 * ASTRONOMICAL_UNIT, vigor);
    return all.map((one) => ({ orbit: one.orbit, ice: endOf(one).ice }));
  });
  const iceOf = (from: number, to: number) => {
    const ices = raised
      .filter(({ orbit }) => orbit > from * JUPITER_WIDTH && orbit < to * JUPITER_WIDTH)
      .map(({ ice }) => ice)
      .sort((one, two) => one - two);
    return ices[Math.floor(ices.length / 2)];
  };
  assert.ok(iceOf(1, 6) < 0.05, `${iceOf(1, 6)}`);
  assert.ok(iceOf(26, 200) > 0.3, `${iceOf(26, 200)}`);
});

test("the last inflow of a planet is the pace at which it took the last hundredth of its mass, whatever the steps of its record: planet-disks.md", () => {
  const mass = 1.9e27;
  const pace = 5e-15;
  const entry = (time: number, gas: number) => ({ time, mass: 0.05 * mass + gas, gas });
  const slowing = (steps: number) =>
    Array.from({ length: steps + 1 }, (_, step) => {
      const time = (2e14 * step) / steps;
      return entry(time, 0.95 * mass * (1 - Math.exp(-pace * 10 * time)) * 1.2);
    });
  const even = [entry(0, 0), entry(1e14, 0.3 * mass), entry(3e14, 0.95 * mass)];
  assert.ok(Math.abs(lastFedOf(even) / (0.65 / 2e14) - 1) < 1e-9, `${lastFedOf(even)}`);
  const [coarse, fine] = [40, 4000].map((steps) => lastFedOf(slowing(steps)));
  assert.ok(Math.abs(coarse / fine - 1) < 0.02, `${coarse} against ${fine}`);
  assert.equal(lastFedOf([entry(0, 0), entry(1, 0)]), 0);
});
