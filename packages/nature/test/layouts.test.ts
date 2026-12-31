import assert from "node:assert/strict";
import { test } from "node:test";
import { coinedOf } from "../census/claims/measures.ts";
import { zoneOf } from "../forming/laid.ts";
import { hostOf, SUN } from "../forming/seen.ts";
import { GIANT_ORBITS, giantsOf, innerEdgeOf, suppressionOf } from "../src/architecture.ts";
import { metalsOf } from "../src/cloud.ts";
import { pivotOf } from "../src/cold.ts";
import type { Zone } from "../src/drafts.ts";
import { encountersOf } from "../src/encounters.ts";
import { formingOf } from "../src/forming.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  EARTH_RADIUS,
  gatheringsOf,
  type Sketch,
  STAR_LEAST,
  SUN_GLOW,
  SUN_MASS,
  sketchSystem,
  starborn,
  surveySystem,
  zonesOf,
} from "../src/index.ts";
import { trackOf } from "../src/infall.ts";
import { loneWindingOf, shineOf, starAt } from "../src/kindling.ts";
import {
  brownOf,
  type Dice,
  diceOf,
  type GatheringRecord,
  gatheredIn,
  gatheringOf,
  HOLD_ROOM,
  hostingOf,
  type LaidFrom,
  layoutOf,
  leanedOf,
  type Placed,
  placeOf,
  ranFrom,
} from "../src/layout.ts";
import { lifeIn, wholeIn } from "../src/metals.ts";
import { gasDiskOf } from "../src/nebula.ts";
import { balanceHeat, GRAVITY, holdOf, JUPITER_MASS, YEAR } from "../src/physics.ts";
import { momentOf, clearingOf as orbitClearing, PLANET_MOST } from "../src/planets.ts";
import { createRandom } from "../src/random.ts";
import { clearingOf } from "../src/shedding.ts";
import { solidsOf } from "../src/solids.ts";
import { heldBy, lightAt, lightWithin, rockyMassOf } from "../src/temperate.ts";
import { gatheredThen } from "./gathered.ts";
import { sketched } from "./systems.ts";

const SEEDS = [1, 2, 3, 4, 5, 6];

const LADDER_MOST = 30 * EARTH_MASS;

function laidIn(zone: Zone, seed: number, from: LaidFrom) {
  const laying = layoutOf(zone, diceOf(seed, 0), SUN.age, 1, from);
  const placed: Placed[] = [];
  let step = laying.next();
  while (!step.done) {
    placed.push(step.value);
    step = laying.next(step.value.mass);
  }
  return { placed, belts: step.value.belts };
}

const placedIn = (zone: Zone, seed: number, from: LaidFrom): Placed[] =>
  laidIn(zone, seed, from).placed;

const starsOf = ({ bodies }: Sketch) =>
  bodies.filter(({ physics }) => starborn(physics)).map(({ physics }) => physics);

const middleOf = (suns: number, seed: number) => hostOf(suns, 2 * seed + 1);

const heavyOf = (suns: number, seed: number) => hostOf(suns, seed + 1);

const groupOf = (seed: number, suns: number[], drawn = middleOf): Zone => {
  const whole = suns.reduce((sum, one) => sum + one, 0);
  const zone = zoneOf(seed, drawn(whole, seed));
  return { ...zone, stars: suns.map((one) => one * SUN_MASS), pair: suns.length > 1 };
};

const lonelyOf = (zone: Zone, age: number, orbit = ASTRONOMICAL_UNIT) => {
  const earth = { solids: EARTH_MASS, gas: 0, gathered: [EARTH_MASS], seeds: 1, orbit };
  return encountersOf({ bodies: [earth], end: zone.gas.end }, { ...hostingOf(zone), age, luck: 1 });
};

test("a pair of 0.9 Suns each keeps an Earth at 1 AU that nothing meets as long as its stars last, and one star of their mass takes it", () => {
  const pair = groupOf(1, [0.9, 0.9]);
  const whole = wholeIn(0.9 * SUN_MASS, metalsOf(pair.cloud));
  for (const share of [0.01, 0.1, 0.5, 0.9, 0.99, 1]) {
    const { bodies, drawn, encounters } = lonelyOf(pair, share * whole);
    assert.deepEqual(
      bodies.map(({ orbit, stretch }) => [orbit, stretch]),
      [[ASTRONOMICAL_UNIT, 0]],
      `${share}`,
    );
    assert.deepEqual([drawn, encounters], [[], []]);
  }
  assert.equal(lonelyOf(groupOf(1, [1.8]), 0.5 * whole).drawn.length, 1);
});

test("a body round a group falls onto the widest of its stars, each as wide as its own mass makes it", () => {
  const group = groupOf(2, [1.1, 0.6, 0.2]);
  const metals = metalsOf(group.cloud);
  const { star, surfaceAt, track } = hostingOf(group);
  assert.ok(Math.abs(star / SUN_MASS - 1.9) < 1e-12 && track === undefined);
  const main = wholeIn(1.1 * SUN_MASS, metals);
  for (const share of [0.001, 0.1, 0.5, 0.95]) {
    const time = share * main;
    const wide = Math.max(...group.stars.map((one) => lifeIn(one, metals, time).radius));
    assert.equal(surfaceAt(time), wide);
  }
});

test("a body losing its gas round a group is lit by the light of its stars, each on its own track, and not by one star of their mass", () => {
  const suns = [1.1, 0.6, 0.2];
  const laid = groupOf(2, suns);
  const metals = metalsOf(laid.cloud);
  const stars = suns.map((one) => ({
    physics: starAt(one * SUN_MASS, 0, 0.5, 0.5),
    kin: [],
    slant: 0,
    tilt: null,
    weight: one * SUN_MASS,
    glow: 0,
    vigor: 0.5,
    luck: 0.5,
  }));
  const group = { ...laid, shine: shineOf(stars, undefined, metals) };
  const place = placeOf(group, group.gas);
  const around = clearingOf(place, ASTRONOMICAL_UNIT);
  const main = wholeIn(1.1 * SUN_MASS, metals);
  const glowOf = (time: number) =>
    suns.reduce((sum, one) => sum + lifeIn(one * SUN_MASS, metals, time).glow, 0);
  for (const share of [0.01, 0.1, 0.5, 0.95]) {
    const time = share * main;
    assert.equal(place.glowAt?.(time), glowOf(time), `${share}`);
    const lit = balanceHeat(glowOf(time), ASTRONOMICAL_UNIT, 0);
    assert.ok(
      Math.abs(around(time).heat / lit - 1) < 1e-3,
      `${share}: ${around(time).heat} K for ${lit}`,
    );
  }
  const late = 0.95 * main;
  const whole = lifeIn(1.9 * SUN_MASS, metals, late).glow;
  assert.ok(whole < 0.1 * glowOf(late), `${whole} ${glowOf(late)}`);
});

test("the encounters round a lone star are those on its own track", () => {
  const zone = zoneOf(3, SUN);
  const { mass } = zone.centre;
  const metals = metalsOf(zone.cloud);
  const bodies = Array.from({ length: 9 }, (_, at) => ({
    solids: (1 + (at % 3)) * EARTH_MASS,
    gas: 0,
    gathered: [(1 + (at % 3)) * EARTH_MASS],
    seeds: 1,
    orbit: 0.02 * 1.12 ** at * ASTRONOMICAL_UNIT,
  }));
  const grown = { bodies, end: zone.gas.end };
  const own = encountersOf(grown, {
    star: mass,
    surfaceAt: (time) => lifeIn(mass, metals, time).radius,
    track: trackOf(mass, null, metals),
    age: SUN.age,
    luck: 5,
  });
  assert.ok(own.encounters.length > 0);
  assert.deepEqual(encountersOf(grown, { ...hostingOf(zone), age: SUN.age, luck: 5 }), own);
});

test("a group is laid by its own stars and not by one star of their mass, which takes the planets within 1 AU as it ages", () => {
  const within = (suns: number[]) =>
    [1, 2, 3].flatMap((seed) =>
      placedIn(groupOf(seed, suns, heavyOf), seed, "process")
        .filter(({ kind, orbit }) => kind === "module" && orbit < ASTRONOMICAL_UNIT)
        .map(({ orbit }) => orbit / ASTRONOMICAL_UNIT),
    );
  const [lone, pair] = [within([1.8]), within([0.9, 0.9])];
  assert.ok(pair.length > lone.length, `${pair} AU round pairs, ${lone} round one star`);
});

type Oval = Pick<Placed, "orbit" | "stretch">;

const farOf = ({ orbit, stretch }: Oval) => orbit * (1 + stretch);

const nearOf = ({ orbit, stretch }: Oval) => orbit * (1 - stretch);

const waitedOn = ({ history }: Placed): Oval[] => {
  assert.ok(history !== null);
  const left = new Map(history.marks.map(({ time, to }) => [time, to]));
  return [{ orbit: history.orbit, stretch: 0 }, ...left.values()];
};

test("a hole round a pair takes the bodies whose paths have come inside it and leaves the others a mass, and the ledger counts what it took", () => {
  const pair = groupOf(2, [0.9, 0.9]);
  const { mass } = pair.centre;
  const gas = gasDiskOf(
    { mass, glow: (time) => pair.shine(time).glow, ...loneWindingOf(mass) },
    { ...pair.cloud, turn: Math.sqrt(5 * ASTRONOMICAL_UNIT * GRAVITY * mass) },
    0.5,
  );
  const laidPast = (inner: number) => {
    const laying = layoutOf({ ...pair, gas, inner, floor: inner }, diceOf(1, 0), SUN.age, 1);
    const nearest: number[] = [];
    let step = laying.next();
    while (!step.done) {
      assert.ok(step.value.mass > 0 && step.value.orbit > inner);
      nearest.push(Math.min(...[...waitedOn(step.value), step.value].map(nearOf)));
      step = laying.next(step.value.mass);
    }
    const { by, ledger } = step.value;
    assert.ok(by === "module" && ledger !== null);
    const { formed, kept, cut, freed, lost } = ledger;
    assert.ok(formed > 0.1 * EARTH_MASS, `${formed}`);
    assert.ok(Math.abs((kept + cut + freed + lost) / formed - 1) < 1e-9, `${kept} ${cut} ${lost}`);
    return { nearest: nearest.sort((left, right) => left - right), cut };
  };
  const { nearest } = laidPast(gas.inner);
  assert.ok(nearest.length > 2, `${nearest.length} without a hole`);
  const middle = Math.ceil(nearest.length / 2);
  const some = laidPast(0.9 * nearest[middle]);
  assert.ok(
    some.nearest.length >= nearest.length - middle && some.nearest.length < nearest.length,
    `${some.nearest.length} of ${nearest.length}`,
  );
  const none = laidPast(500 * ASTRONOMICAL_UNIT);
  assert.equal(none.nearest.length, 0);
  assert.ok(some.cut > 0 && none.cut > some.cut, `${some.cut} ${none.cut}`);
});

test("a planet of the module is laid where every orbit it has waited on lies inside the edges a companion sets, and its last beyond the floor of a lone star", () => {
  const asked = { far: 0, near: 0, floor: 0 };
  const isAsked = () => Math.min(asked.far, asked.near, asked.floor) > 3;
  for (let seed = 1; seed <= SEEDS.length || (seed <= 24 && !isAsked()); seed++) {
    for (const zone of [zoneOf(seed, middleOf(1, seed)), groupOf(seed, [0.5, 0.5])]) {
      const modules = (floor: number, outer = zone.outer) =>
        placedIn({ ...zone, floor, outer }, seed, "process").filter(
          ({ kind }) => kind === "module",
        );
      const open = modules(0);
      for (const planet of open) {
        const [first, last] = [waitedOn(planet), planet];
        const far = 0.999 * Math.max(...[...first, last].map(farOf));
        const near = 1.001 * Math.min(...[...first, last].map(nearOf));
        const seedsOf = (laid: Placed[]) => laid.map((one) => one.seed);
        const inside = open.filter((one) =>
          [...waitedOn(one), one].every((at) => farOf(at) <= far),
        );
        const beyond = open.filter((one) =>
          (zone.pair ? [...waitedOn(one), one] : [one]).every((at) => nearOf(at) >= near),
        );
        assert.deepEqual(seedsOf(modules(0, far)), seedsOf(inside), `seed ${seed}`);
        assert.deepEqual(seedsOf(modules(near)), seedsOf(beyond), `seed ${seed}`);
        asked.far += far > 1.01 * farOf(last) ? 1 : 0;
        asked.near += zone.pair && near < 0.99 * nearOf(last) ? 1 : 0;
        asked.floor += beyond.includes(planet) ? 1 : 0;
      }
    }
  }
  assert.ok(isAsked(), JSON.stringify(asked));
});

const crossedIn = (zone: Zone, dice: Dice, orbits: number[]) => {
  const formed = formingOf(zone.gas, zone.centre.mass, zone.cloud, { luck: 1 });
  const [solids, gas] = [0.05, 0.95].map((share) => share * JUPITER_MASS);
  const giants = orbits.map((orbit, at) => ({
    ...formed.bodies[at],
    solids,
    gas,
    gathered: [solids],
    orbit: orbit * ASTRONOMICAL_UNIT,
  }));
  const run = ranFrom(zone, { ...formed, bodies: giants }, 1, SUN.age);
  return gatheredIn(zone, dice, run, { prime: SUN.age, age: SUN.age }, unnamed);
};
const unnamed = (seed: number) => ({ seed, name: "" });

test("the record of a zone the module gathers ends each body once, lists the planets laid, and follows each from its seed, which stands where it was laid and holds no gas: gathering.md", () => {
  const ended = new Map<string, number>();
  const count = ({ bodies, end }: GatheringRecord) => {
    for (const { fate } of bodies) {
      const kind = fate.kind === "joined" && fate.time < end ? "merged in the gas" : fate.kind;
      ended.set(kind, (ended.get(kind) ?? 0) + 1);
    }
  };
  count(crossedIn(zoneOf(1, SUN), diceOf(1, 0), [5, 5.75, 6.75]));
  assert.ok((ended.get("thrown") ?? 0) > 0, JSON.stringify([...ended]));
  for (const seed of SEEDS) {
    const whole = zoneOf(seed, middleOf(1, seed));
    for (const zone of [whole, { ...whole, outer: 3 * ASTRONOMICAL_UNIT }]) {
      const record = gatheringOf(zone, diceOf(seed, 0), SUN.age, SUN.age, unnamed);
      assert.ok(record !== null);
      count(record);
      const { bodies } = record;
      const listed = bodies.flatMap(({ fate }) => (fate.kind === "listed" ? [fate.seed] : []));
      const laid = placedIn(zone, seed, "process").flatMap((body) =>
        body.kind === "module" ? [body.seed] : [],
      );
      const order = (one: number, two: number) => one - two;
      assert.deepEqual(listed.sort(order), laid.sort(order), `seed ${seed}`);
      for (const { id, born, points, fate } of bodies) {
        const [{ orbit, solids, gas }] = points;
        assert.deepEqual([bodies[id].id, orbit, gas], [id, born, 0], `seed ${seed}`);
        assert.ok(
          points.every((point) => point.solids >= solids * (1 - 1e-9)),
          `seed ${seed}`,
        );
        assert.ok(points.every(({ time }, at) => at === 0 || time >= points[at - 1].time));
        if (fate.kind === "joined") {
          assert.ok(fate.into !== id && bodies[fate.into] !== undefined);
        }
      }
    }
  }
  const kinds = ["listed", "joined", "thrown", "cut", "merged in the gas"];
  assert.ok(
    kinds.every((kind) => (ended.get(kind) ?? 0) > 0),
    JSON.stringify([...ended]),
  );
});

test("a system told by its seed and plan tells how each zone the module laid gathered before it ages, under the names and seeds of its list", () => {
  let [read, listed] = [0, 0];
  for (const seed of [1, 2, 3, 4, 5]) {
    const plan = { star: null };
    const told = gatheringsOf(seed, plan);
    const listOf = (asked: typeof plan & { age?: number }) =>
      new Map(surveySystem(seed, asked).bodies.map(({ seed, name }) => [seed, name]));
    const list = listOf(plan);
    const zones = zonesOf(sketched(seed, plan));
    assert.deepEqual(gatheringsOf(seed, plan), told, `seed ${seed}`);
    assert.deepEqual(
      told.map(({ star, stars }) => ({ star, stars })),
      zones.map(({ star, stars }) => ({ star, stars })),
    );
    for (const [at, { record }] of told.entries()) {
      assert.ok(record === null || zones[at].by === "module", `seed ${seed}`);
      read += record === null ? 0 : 1;
      if (record === null) {
        continue;
      }
      for (const { fate } of record.bodies) {
        if (fate.kind === "listed") {
          listed += 1;
          const found: string | undefined =
            list.get(fate.seed) ?? listOf({ ...plan, age: record.prime }).get(fate.seed);
          assert.equal(found, fate.name, `seed ${seed}, ${fate.name}`);
        }
      }
    }
  }
  assert.ok(read > 0 && listed > 0);
});

const LAST_HOUR = 1 - 1e-12;
test("the record of a zone tells a merger as a step: just before it both hold their own solids and ice, just after it one holds those of both: gathering.md", () => {
  const read = { gas: 0, later: 0 };
  for (const seed of [1, 2, 3, 4, 5]) {
    for (const { record } of gatheringsOf(seed, { star: null })) {
      if (record === null) {
        continue;
      }
      const { end, bodies } = record;
      const brought = new Map<
        string,
        { into: number; time: number; solids: number; ice: number }
      >();
      for (const { fate, points } of bodies) {
        if (fate.kind !== "joined") {
          continue;
        }
        const { into, time } = fate;
        const then = points[points.length - 1];
        assert.ok(then.time <= time, `seed ${seed}, at ${time / YEAR} years`);
        const { solids, ice } = brought.get(`${into} at ${time}`) ?? { solids: 0, ice: 0 };
        const whole = { solids: solids + then.solids, ice: ice + then.solids * then.water };
        brought.set(`${into} at ${time}`, { into, time, ...whole });
      }
      for (const { into, time, solids, ice } of brought.values()) {
        const { points } = bodies[into];
        const [before, after] = [LAST_HOUR, 2 - LAST_HOUR].map((part) =>
          gatheredThen(points, time * part),
        );
        const label = `seed ${seed}, into ${into} at ${time / YEAR} years`;
        assert.ok(before && after, label);
        const gained = (after.solids - before.solids - solids) / after.solids;
        const wetter =
          (after.solids * after.water - before.solids * before.water - ice) / after.solids;
        assert.ok(Math.abs(gained) < SAME_WATER, `${label}: ${gained} of its solids`);
        assert.ok(Math.abs(wetter) < SAME_WATER, `${label}: ${wetter} of its solids is ice`);
        read[time <= end ? "gas" : "later"] += 1;
      }
    }
  }
  assert.ok(read.gas > 20 && read.later > 5, JSON.stringify(read));
});

const SMALL_GAIN = 0.03;

test("a body that stands as the gas ends weighs at a tenth and at half of its growth what the record of its zone holds, and stands on the orbit it holds then: climb.md", () => {
  let read = 0;
  for (const seed of [3, 4]) {
    const plan = { star: null };
    for (const { record } of gatheringsOf(seed, plan)) {
      if (record === null) {
        continue;
      }
      const standing = surveySystem(seed, { ...plan, age: record.end }).bodies;
      for (const { fate, points } of record.bodies) {
        if (fate.kind !== "listed") {
          continue;
        }
        const seated = standing.find((body) => body.seed === fate.seed);
        if (seated === undefined || seated.parent === null) {
          continue;
        }
        const held = points
          .filter(({ time }) => time <= record.end)
          .map(({ time, solids, gas }) => ({ time, mass: solids + gas }));
        for (const part of [0.1, 0.5]) {
          const reached = held.find(({ mass }) => mass >= part * held[held.length - 1].mass);
          const label = `seed ${seed}, ${fate.name} at ${part} of its growth`;
          const then = reached === undefined ? null : gatheredThen(points, reached.time);
          assert.ok(then !== null, label);
          const { bodies } = surveySystem(seed, { ...plan, age: then.time });
          const grown = bodies.find((body) => body.seed === fate.seed)?.physics;
          const weighs =
            grown === undefined ? 0 : (grown.mass + grown.lost) / (then.solids + then.gas);
          assert.ok(Math.abs(weighs - 1) < SMALL_GAIN, `${label}: ${weighs} of its record`);
          const moved = (grown?.orbit ?? 0) / then.orbit - 1;
          assert.ok(Math.abs(moved) < 1e-3, `${label}: ${moved} from the orbit of its record`);
          read += 1;
        }
      }
    }
  }
  assert.ok(read > 10, `${read} read`);
});

const COLDEST_BAND = 25;
const READ_AGES = Array.from({ length: 48 }, (_, at) => 5e3 * 1.2 ** at * YEAR);
test("a belt of the module holds the ice its planetesimals gathered: never more than solids hold at the coldest its place was while the gas lasted, to its last hour, but for the ice of seeds laid back there: feeding.md, baking.md", () => {
  const seen = { dry: 0, icy: 0 };
  for (const seed of SEEDS) {
    const { gas, cloud, ...zone } = zoneOf(seed, SUN);
    const laying = layoutOf({ ...zone, gas, cloud }, diceOf(seed, 0), SUN.age, 1);
    let step = laying.next();
    while (!step.done) {
      step = laying.next(step.value.mass);
    }
    const heldAt = (heat: number) => {
      const { water, ice } = solidsOf(cloud, heat);
      return water + ice;
    };
    const ages = [...READ_AGES.filter((age) => age < gas.end), LAST_HOUR * gas.end];
    const coldestAt = (orbit: number) => Math.min(...ages.map((age) => gas.heatAt(orbit, age)));
    for (const { inner, outer, ice, iceLaidBack } of step.value.belts) {
      const most = heldAt(Math.max(COLDEST_BAND, coldestAt(outer)));
      const label = `seed ${seed}: ${ice} of ${most}, ${iceLaidBack} laid back, from ${inner / ASTRONOMICAL_UNIT} AU`;
      assert.ok(iceLaidBack >= 0 && iceLaidBack <= ice * (1 + 1e-9), label);
      assert.ok(ice <= (most + iceLaidBack) * (1 + 1e-9), label);
      seen.dry += most === 0 ? 1 : 0;
      seen.icy += most > 0 && ice > 0.5 * most ? 1 : 0;
    }
  }
  assert.ok(seen.dry > 3 && seen.icy > 2, JSON.stringify(seen));
});

const SAME_WATER = 1e-6;
const CAME_FAR = 2;

test("a planet holds as the gas of its disk ends the water it held just before, however far it came in: climb.md", () => {
  const seen = { read: 0, came: 0, near: 0 };
  const isAsked = () => seen.read > 40 && seen.came > 20 && seen.near > 10;
  const parted: string[] = [];
  const plan = { star: SUN_MASS };
  for (let seed = 1; seed <= SEEDS.length || (seed <= 24 && !isAsked()); seed++) {
    for (const { record } of gatheringsOf(seed, plan)) {
      if (record === null) {
        continue;
      }
      const [before, after] = [LAST_HOUR, 1].map(
        (part) =>
          new Map(
            surveySystem(seed, { ...plan, age: part * record.end }).bodies.map(
              ({ seed, physics }) => [seed, physics],
            ),
          ),
      );
      for (const { fate, points } of record.bodies) {
        const early = fate.kind === "listed" ? before.get(fate.seed) : undefined;
        const late = fate.kind === "listed" ? after.get(fate.seed) : undefined;
        if (fate.kind !== "listed" || early === undefined || late === undefined) {
          continue;
        }
        if (!(Math.abs(late.ice - early.ice) <= SAME_WATER)) {
          parted.push(`seed ${seed}, ${fate.name}: ${early.ice} and ${late.ice}`);
        }
        const came = early.ice > 0 && points[0].orbit > CAME_FAR * late.orbit;
        seen.read += 1;
        seen.came += came ? 1 : 0;
        seen.near += came && late.orbit < 0.3 * ASTRONOMICAL_UNIT ? 1 : 0;
      }
    }
  }
  assert.deepEqual(parted, []);
  assert.ok(isAsked(), JSON.stringify(seen));
});

test("a body of the module too light to clear its orbit lies in a belt it leaves there, nine times in ten or more, and one that clears it less than half the time: forming.md", () => {
  const counts = { light: 0, lightInBelt: 0, clearing: 0, clearingInBelt: 0 };
  for (const seed of SEEDS) {
    const zone = zoneOf(seed, SUN);
    const { placed, belts } = laidIn(zone, seed, "process");
    for (const { kind, orbit, mass } of placed) {
      if (kind !== "module") {
        continue;
      }
      const isIn = belts.some(({ inner, outer }) => inner < orbit && outer > orbit);
      const isLight = mass < orbitClearing(orbit, zone.centre.mass);
      counts[isLight ? "light" : "clearing"] += 1;
      counts[isLight ? "lightInBelt" : "clearingInBelt"] += isIn ? 1 : 0;
    }
  }
  const { light, lightInBelt, clearing, clearingInBelt } = counts;
  const told = JSON.stringify(counts);
  assert.ok(light > 5 && clearing > 5, told);
  assert.ok(lightInBelt >= 0.9 * light && clearingInBelt < 0.5 * clearing, told);
});

test("the planets laid in a zone lean about its plane so that they turn about it as a whole", () => {
  const random = createRandom(17);
  const block = { slant: 0.2, node: 1 };
  for (let draw = 0; draw < 60; draw++) {
    const heavy = draw % 3 === 0;
    const laid = Array.from({ length: 2 + (draw % 6) }, (_, at) => ({
      physics: {
        mass: (heavy && at === 2 ? 300 : 1 + 9 * random.next()) * EARTH_MASS,
        orbit: 0.1 * 1.7 ** at * ASTRONOMICAL_UNIT,
        stretch: 0.1 * random.next(),
      },
      pitch: random.next(),
      leaning: { turn: 2 * Math.PI * random.next(), scatter: random.next(), close: random.next() },
    }));
    const { leaned } = leanedOf(laid, 1, heavy ? block : undefined, draw % 5 === 0, null);
    const sway = { x: 0, z: 0, whole: 0 };
    for (const [at, { lean, turn }] of leaned.entries()) {
      const moment = momentOf(laid[at].physics);
      sway.x += moment * Math.sin(lean) * Math.cos(turn);
      sway.z -= moment * Math.sin(lean) * Math.sin(turn);
      sway.whole += moment;
    }
    assert.ok(leaned.some(({ lean }) => lean > 1e-4));
    assert.ok(Math.hypot(sway.x, sway.z) < 1e-7 * sway.whole, `draw ${draw}`);
  }
});

test("an empirical system lays every zone by the layer and none by the module", () => {
  for (const seed of SEEDS) {
    const system = sketchSystem(seed, { star: null, layout: "empirical" });
    const zones = zonesOf(system);
    assert.ok(zones.length > 0, `seed ${seed}`);
    for (const { star, by, ledger, free } of zones) {
      assert.equal(by, "layer", `seed ${seed}, ${star}`);
      assert.equal(ledger, null, `seed ${seed}, ${star}`);
      assert.deepEqual(free.thrown, [], `seed ${seed}, ${star}`);
    }
  }
  const sun = sketchSystem(SEEDS[0], { star: SUN_MASS, layout: "empirical" });
  assert.ok(zonesOf(sun).every(({ by }) => by === "layer"));
  assert.ok(sun.bodies.some(({ physics }) => !starborn(physics)));
});

test("the small planets the layer draws round a faint centre lose gas as their disk clears in the process layout, and take what the radius of the fit needs in the empirical one", () => {
  const zones = SEEDS.map((seed) => ({ seed, zone: zoneOf(seed, middleOf(0.08, seed)) }));
  const smallIn = (from: LaidFrom) =>
    zones.flatMap(({ seed, zone }) =>
      placedIn(zone, seed, from).filter(
        ({ kind, mass, lot }) => kind === "inner" && mass < 0.5 * EARTH_MASS && lot.gas > 0,
      ),
    );
  const heldIn = (planets: Placed[]) => planets.reduce((sum, { lot }) => sum + lot.gas, 0);
  const [fitted, left] = [smallIn("empirical"), smallIn("process")];
  assert.ok(fitted.length > 0);
  assert.ok(heldIn(left) < heldIn(fitted), `${heldIn(left)} against ${heldIn(fitted)}`);
  for (const { mass, lot } of left) {
    assert.ok(lot.gas < 0.01, `${mass / EARTH_MASS} Earths: ${lot.gas}`);
  }
});

test("a system is laid by processes unless told", () => {
  for (const seed of SEEDS.slice(0, 2)) {
    const told = sketchSystem(seed, { star: null, layout: "process" });
    assert.deepEqual(sketchSystem(seed, { star: null }).bodies, told.bodies);
    assert.ok(
      zonesOf(told).some(({ by }) => by === "module"),
      `seed ${seed}`,
    );
  }
});

const isPeopled = ({ bodies }: Sketch) => bodies.some(({ physics }) => !starborn(physics));

const MODULE_REACH = { least: 0.1, most: 5 };

const BEYOND_MODULE = [
  [5.5, 3],
  [7.3, 3],
  [7.9, 6],
  [19, 1],
  [0.04, 2],
  [0.07, 9],
] as const;

test("the same seed in the two layouts keeps its stars and zones and lays its planets anew", () => {
  let peopled = 0;
  for (const seed of SEEDS.slice(0, 4)) {
    const [made, drawn] = (["process", "empirical"] as const).map((layout) =>
      sketchSystem(seed, { star: null, layout }),
    );
    assert.equal(drawn.bodies[0].name, made.bodies[0].name, `seed ${seed}`);
    assert.deepEqual(
      starsOf(drawn).map(({ mass, age }) => [mass, age]),
      starsOf(made).map(({ mass, age }) => [mass, age]),
      `seed ${seed}`,
    );
    assert.deepEqual(
      zonesOf(drawn).map(({ pair }) => pair),
      zonesOf(made).map(({ pair }) => pair),
      `seed ${seed}`,
    );
    if (isPeopled(made) || isPeopled(drawn)) {
      peopled++;
      assert.notDeepEqual(drawn.bodies, made.bodies, `seed ${seed}`);
    }
  }
  assert.ok(peopled > 1, `${peopled} seeds have planets`);
  for (const [suns, seed] of BEYOND_MODULE) {
    const label = `a star of ${suns} Suns, seed ${seed}`;
    const [made, drawn] = (["process", "empirical"] as const).map((layout) =>
      sketchSystem(seed, { star: suns * SUN_MASS, layout }),
    );
    assert.ok(isPeopled(made), `${label}: no planets`);
    for (const system of [made, drawn]) {
      for (const { by, centre, stars } of zonesOf(system)) {
        const heaviest = Math.max(...stars) / SUN_MASS;
        const isWithin =
          centre.mass >= MODULE_REACH.least * SUN_MASS && heaviest <= MODULE_REACH.most;
        assert.ok(!isWithin, `${label}: a zone round ${heaviest} Suns`);
        assert.equal(by, "layer", label);
      }
    }
    assert.deepEqual(
      starsOf(drawn).map(({ mass, age }) => [mass, age]),
      starsOf(made).map(({ mass, age }) => [mass, age]),
      label,
    );
    assert.notDeepEqual(drawn.bodies, made.bodies, label);
  }
});

test("a system kept for the next call is of the layout asked", () => {
  const seed = SEEDS.find((one) => isPeopled(sketchSystem(one, { star: null })));
  assert.ok(seed !== undefined);
  const made = surveySystem(seed, { star: null });
  const drawn = surveySystem(seed, { star: null, layout: "empirical" });
  assert.notDeepEqual(drawn.bodies, made.bodies);
  sketchSystem(seed, { star: null });
  assert.deepEqual(surveySystem(seed, { star: null, layout: "empirical" }).bodies, drawn.bodies);
  sketchSystem(seed, { star: null, layout: "empirical" });
  assert.deepEqual(surveySystem(seed, { star: null }).bodies, made.bodies);
});

test("round a star of 3900 to 6300 K the empirical layout draws the window of Bryson and others, with no ladder body under 30 Earths in it", () => {
  let drawn = 0;
  for (let seed = 1; seed <= 8; seed++) {
    const zone = zoneOf(seed, SUN);
    assert.ok(heldBy(zone.centre.heat));
    const lit = ({ orbit }: Placed) => lightWithin(lightAt(zone.centre.glow, orbit));
    assert.ok(placedIn(zone, seed, "process").every(({ kind }) => kind !== "temperate"));
    const laid = placedIn(zone, seed, "empirical").sort((one, two) => one.orbit - two.orbit);
    for (const body of laid) {
      if (body.kind === "ladder" && !body.dwarf && body.mass < LADDER_MOST) {
        assert.ok(!lit(body), `seed ${seed}`);
      }
      if (body.kind === "temperate") {
        drawn++;
        assert.ok(lit(body) && body.born === body.orbit && body.lot.gas === 0, `seed ${seed}`);
      }
    }
    for (const [at, outer] of laid.slice(1).entries()) {
      const inner = laid[at];
      if ([inner.kind, outer.kind].some((kind) => kind === "temperate" || kind === "cold")) {
        assert.ok(
          inner.orbit * (1 + inner.stretch) < outer.orbit * (1 - outer.stretch),
          `seed ${seed}, ${inner.kind} and ${outer.kind} cross`,
        );
      }
    }
  }
  assert.ok(drawn > 0);
});

test("the empirical layout keeps of the ladder only its brown dwarf and lays each fit in its own span", () => {
  const zones = [
    ...[1, 2, 3, 4, 5, 6, 7, 8].map((seed) => ({ seed, zone: zoneOf(seed, SUN) })),
    ...[0.08, 0.3, 2.5, 3].map((suns) => ({ seed: 1, zone: zoneOf(1, middleOf(suns, 1)) })),
  ];
  const windowMasses = [0.5, 2.5].map((radius) => rockyMassOf(radius * EARTH_RADIUS));
  let cold = 0;
  for (const { seed, zone } of zones) {
    const { mass: star, glow, heat } = zone.centre;
    const edge = innerEdgeOf(star);
    const inWindow = ({ mass, orbit }: Placed) =>
      heldBy(heat) &&
      mass >= windowMasses[0] &&
      mass <= windowMasses[1] &&
      lightWithin(lightAt(glow, orbit));
    const made = placedIn(zone, seed, "process");
    assert.ok(made.every(({ kind }) => kind !== "cold" && kind !== "temperate"));
    for (const body of placedIn(zone, seed, "empirical")) {
      const where = `seed ${seed}, ${star / SUN_MASS} Suns, ${body.kind}`;
      if (body.kind === "ladder") {
        assert.ok(body.dwarf, where);
      } else if (body.kind === "inner") {
        assert.ok(body.orbit <= edge * (1 + 1e-12) && body.mass < LADDER_MOST, where);
      } else if (body.kind === "giant") {
        assert.ok(body.mass >= LADDER_MOST, where);
      } else if (body.kind === "temperate") {
        assert.ok(inWindow(body), where);
      } else {
        assert.equal(body.kind, "cold");
        cold++;
        assert.ok(body.orbit > edge && body.orbit <= 5 * pivotOf(star), where);
        assert.ok(body.mass < LADDER_MOST && !inWindow(body), where);
        assert.ok(body.born === body.orbit, where);
      }
    }
  }
  assert.ok(cold > 0);
});

test("the empirical layout lays the giants of stars of every mass in AU, the process layer where the star gives the Sun's light, and builds their systems", () => {
  const span = (reach: number) => [
    GIANT_ORBITS.from * reach * (1 - 1e-12),
    GIANT_ORBITS.reach * reach,
  ];
  let giants = 0;
  let planets = 0;
  for (const suns of [0.1, 0.3, 0.6, 1.6, 2.5]) {
    for (const seed of [4, 5, 6]) {
      const zone = zoneOf(seed, middleOf(suns, seed));
      const where = `seed ${seed}, ${suns} Suns`;
      const [least, most] = span(ASTRONOMICAL_UNIT);
      for (const { kind, orbit } of placedIn(zone, seed, "empirical")) {
        if (kind === "giant") {
          giants++;
          assert.ok(orbit >= least && orbit < most, where);
        }
      }
      if (suns > 2) {
        const group = groupOf(seed, [3 * suns, 1]);
        const [low, high] = span(Math.sqrt(group.centre.glow / SUN_GLOW) * ASTRONOMICAL_UNIT);
        for (const { kind, orbit } of placedIn(group, seed, "process")) {
          assert.ok(kind !== "module", where);
          assert.ok(kind !== "giant" || (orbit >= low && orbit < high), where);
        }
      }
      const system = sketchSystem(seed, { star: suns * SUN_MASS, layout: "empirical" });
      assert.ok(system.bodies.length > 0, where);
      planets += system.bodies.filter(({ physics }) => !starborn(physics)).length;
    }
  }
  assert.ok(giants >= 5 && planets > 0, `${giants} giants`);
});

const LIGHT_DICE = 1000;

test("the process layer keeps the giants of a star under a tenth of a Sun where they are drawn, by the light it gives beside the Sun's", () => {
  let kept = 0;
  for (const suns of [0.09, 0.095, 0.099]) {
    const zone = zoneOf(1, middleOf(suns, 1));
    const { mass, heat, glow } = zone.centre;
    const star = { mass, heat, glow, iron: zone.cloud.iron };
    const heaviest = PLANET_MOST * Math.sqrt(mass / SUN_MASS) * mass;
    const reach = Math.sqrt(glow / SUN_GLOW) * ASTRONOMICAL_UNIT;
    const holding = Array.from({ length: LIGHT_DICE }, (_, at) => at + 1).filter((dice) =>
      giantsOf(star, dice, 0).giants.some((giant) => giant.mass < heaviest),
    );
    for (const dice of holding) {
      const giants = placedIn(zone, dice, "process").filter(({ kind }) => kind === "giant");
      for (const { orbit } of giants) {
        const where = `${suns} Suns, dice ${dice}: ${orbit / reach} of its reach`;
        assert.ok(orbit >= GIANT_ORBITS.from * reach * (1 - 1e-12), where);
        assert.ok(orbit < GIANT_ORBITS.reach * reach, where);
      }
      kept += giants.length;
    }
  }
  assert.ok(kept >= 5, `${kept} giants`);
});

test("the brown dwarf over the bodies that grew stands where it is drawn or as far out as leaves the farthest point of each its room: companions.md", () => {
  const zone = zoneOf(1, SUN);
  const orbit = 300 * ASTRONOMICAL_UNIT;
  for (const stretch of [0, 0.1, 0.4]) {
    const bodies = [
      { orbit, stretch: 0 },
      { orbit: 0.9 * orbit, stretch },
    ];
    const farthest = Math.max(...bodies.map((body) => body.orbit * (1 + body.stretch)));
    let [stands, moved] = [0, 0];
    for (let world = 1; world <= 2000; world++) {
      for (const dwarf of brownOf(zone, { world, zone: 0 }, bodies)) {
        const { orbit: out, mass, stretch: oval } = dwarf;
        const room = HOLD_ROOM * holdOf(mass / (zone.centre.mass + mass), oval) * out;
        const label = `${out / ASTRONOMICAL_UNIT} AU in world ${world}`;
        assert.ok(farthest <= room * (1 + 1e-12), `${farthest / room} of the room, ${label}`);
        const isTight = farthest > room * (1 - 1e-12);
        assert.ok(isTight || (out >= 2.5 * orbit && out <= 4 * orbit), label);
        moved += isTight ? 1 : 0;
        stands += isTight ? 0 : 1;
      }
    }
    assert.ok(stands > 10 && moved > 10, `${stands} stand and ${moved} moved at ${stretch}`);
  }
});

test("the S_bin coin of a zone reads its nearest stellar companion at every level, never a brown dwarf, in the seeds of issue #239 (Moe and Kratter 2021)", () => {
  const coined = (seed: number) => {
    const zones = zonesOf(sketchSystem(seed, { star: null, layout: "empirical" }));
    const all = coinedOf(zones);
    for (const { zone, level, stellar } of all) {
      assert.equal(zone.companion, stellar, `seed ${seed}, ${zone.star} at level ${level}`);
    }
    return { first: zones[0].star, all };
  };
  const lone = coined(267);
  const round = lone.all.filter(({ zone }) => zone.star === lone.first);
  assert.ok(round.every(({ zone }) => suppressionOf(zone.companion ?? undefined) === 1));
  assert.ok(round.some(({ nearest }) => nearest !== null && nearest.mass < STAR_LEAST));
  for (const seed of [657, 703]) {
    const groups = coined(seed).all.filter(({ under }) => under);
    assert.ok(groups.length > 0, `seed ${seed}`);
    for (const { zone } of groups) {
      assert.equal(zone.companion, zone.centre.orbit, `seed ${seed}, ${zone.star}`);
      assert.ok(suppressionOf(zone.companion ?? undefined) < 1, `seed ${seed}, ${zone.star}`);
    }
  }
});
