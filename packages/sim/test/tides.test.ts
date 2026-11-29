import assert from "node:assert/strict";
import { test } from "node:test";
import { leftOf, spreadOf } from "../src/disks.ts";
import {
  EARTH_MASS,
  EARTH_RADIUS,
  GIGAYEAR,
  GRAVITY,
  HOUR,
  JUPITER_MASS,
  YEAR,
  yearOf,
} from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import {
  type Bearer,
  chainOf,
  chains,
  cycleOf,
  fateOf,
  GATHERED,
  orbitAt,
  orderOf,
  type Path,
  pathOf,
  pullOf,
  type Rider,
  spentOf,
  syncOf,
  type Turner,
  tornAt,
  yieldOf,
} from "../src/tides.ts";

const MYR = 1e6 * YEAR;
const NEVER = Number.POSITIVE_INFINITY;

const mars: Turner = {
  mass: 6.417e23,
  radius: 3.39e6,
  day: 88643,
  ice: 0,
  tide: null,
  turning: 0.364,
};
const earth: Turner = {
  mass: EARTH_MASS,
  radius: EARTH_RADIUS,
  day: 86164,
  ice: 0,
  tide: null,
  turning: 0.331,
};
const JUPITER_YIELD = 1.1e-5;
const jupiter: Turner = {
  mass: JUPITER_MASS,
  radius: 6.99e7,
  day: 9.93 * HOUR,
  ice: 0,
  tide: JUPITER_YIELD,
  turning: 0.25,
};

const bearerOf = (host: Turner, tied = NEVER, far = 300 * host.radius): Bearer => ({
  stages: [{ from: 0, mass: host.mass, radius: host.radius, ice: host.ice }],
  day: host.day,
  tide: host.tide,
  turning: host.turning,
  tied,
  hold: far,
  rest: 1,
  edge: 1.1,
});

const riderOf = (mass: number, orbit: number, grain: number, led = false, set = 0): Rider => ({
  mass,
  orbit,
  born: 0,
  stretch: 0,
  grain,
  far: NEVER,
  led,
  set,
  late: false,
});

const tornOf = (host: Turner, grain: number) =>
  tornAt(host.radius, host.mass / ((4 / 3) * Math.PI * host.radius ** 3), grain);

test("a moon that circles faster than its planet turns is drawn down and torn", () => {
  const phobos = riderOf(1.07e16, 9.376e6, 1860);
  const bearer = bearerOf(mars);
  const path = pathOf(bearer, phobos);
  const torn = tornOf(mars, 1860);
  assert.ok(phobos.orbit < syncOf(mars.mass, mars.day));
  assert.ok(torn > 1.5 * mars.radius && torn < 2 * mars.radius);
  const soon = fateOf(bearer, path, 10 * MYR);
  assert.ok(!soon.fell && soon.orbit < phobos.orbit && soon.orbit > 0.9 * phobos.orbit);
  assert.ok(!fateOf(bearer, path, 20 * MYR).fell);
  assert.ok(fateOf(bearer, path, 50 * MYR).fell);
  const steps = [0, 5, 10, 15, 20].map((age) => fateOf(bearer, path, age * MYR).orbit);
  assert.ok(steps.every((orbit, at) => at === 0 || orbit < steps[at - 1]));
  assert.ok(steps[3] - steps[4] > steps[0] - steps[1]);
});

test("a small moon beyond that orbit hardly moves", () => {
  const deimos = riderOf(1.5e15, 2.346e7, 1500);
  assert.ok(deimos.orbit > syncOf(mars.mass, mars.day));
  const bearer = bearerOf(mars);
  const late = fateOf(bearer, pathOf(bearer, deimos), 4.5 * GIGAYEAR);
  assert.ok(!late.fell && late.orbit >= deimos.orbit && late.orbit < 1.01 * deimos.orbit);
});

test("a heavy moon was nearer once, and its planet turned faster", () => {
  const today = 3.844e8;
  const mass = 7.35e22;
  const now = 4.5 * GIGAYEAR;
  const born = (today ** 6.5 - pullOf(earth, mass) * now) ** (1 / 6.5);
  assert.ok(born > 10 * earth.radius, `${born / earth.radius}`);
  const bearer = bearerOf(earth);
  const path = pathOf(bearer, riderOf(mass, born, 3340, true, now));
  const then = fateOf(bearer, path, now);
  assert.ok(Math.abs(then.orbit / today - 1) < 1e-9, `${then.orbit}`);
  assert.ok(Math.abs(then.day / earth.day - 1) < 1e-9, `${then.day}`);
  const once = fateOf(bearer, path, 0.5 * GIGAYEAR);
  assert.ok(once.orbit < today && once.orbit > 40 * earth.radius, `${once.orbit}`);
  assert.ok(once.day < earth.day && once.day > 10 * HOUR, `${once.day / HOUR}`);
  const turning = (tide: { orbit: number; day: number }) =>
    (earth.turning * earth.mass * earth.radius ** 2 * 2 * Math.PI) / tide.day +
    ((mass * earth.mass) / (earth.mass + mass)) *
      Math.sqrt(GRAVITY * (earth.mass + mass) * tide.orbit);
  assert.ok(Math.abs(turning(once) / turning(then) - 1) < 1e-9);
  const later = fateOf(bearer, path, 9 * GIGAYEAR);
  assert.ok(later.orbit > today && later.day > earth.day);
});

test("a moon as heavy as its planet can carry comes to hold the planet's face", () => {
  const pluto: Turner = {
    mass: 1.303e22,
    radius: 1.188e6,
    day: 6 * HOUR,
    ice: 0.3,
    tide: null,
    turning: 0.3,
  };
  const charon = riderOf(1.586e21, 8 * pluto.radius, 1700, true);
  const bearer = bearerOf(pluto);
  const path = pathOf(bearer, charon);
  const late = fateOf(bearer, path, 4 * GIGAYEAR);
  assert.ok(late.held && !late.fell);
  assert.ok(late.orbit > charon.orbit && late.orbit < 30 * pluto.radius, `${late.orbit}`);
  const month = yearOf(late.orbit, pluto.mass + charon.mass);
  assert.ok(Math.abs(late.day / month - 1) < 1e-6, `${late.day / month}`);
  const early = fateOf(bearer, path, 1e3 * YEAR);
  assert.ok(!early.held && early.orbit < late.orbit && early.day < late.day);
});

test("a planet held by its star loses the moons that are heavy or near", () => {
  const heavy = riderOf(0.012 * EARTH_MASS, 30 * EARTH_RADIUS, 3000);
  const light = riderOf(1e-5 * EARTH_MASS, 60 * EARTH_RADIUS, 3000);
  const held = bearerOf(earth, 0);
  assert.ok(fateOf(held, pathOf(held, heavy), GIGAYEAR).fell);
  assert.ok(!fateOf(held, pathOf(held, light), 10 * GIGAYEAR).fell);
  const later = bearerOf(earth, GIGAYEAR);
  const path = pathOf(later, { ...heavy, led: true });
  const free = fateOf(later, path, GIGAYEAR);
  assert.ok(!free.fell && free.orbit > heavy.orbit);
  const bound = fateOf(later, path, 1.2 * GIGAYEAR);
  assert.ok(!bound.fell && bound.orbit < free.orbit);
  assert.ok(fateOf(later, path, 9 * GIGAYEAR).fell);
});

test("a giant keeps its small inner moons and in time drops a large one", () => {
  const bearer = bearerOf(jupiter);
  const metis = riderOf(3.6e16, 1.28e8, 1000);
  const kept = fateOf(bearer, pathOf(bearer, metis), 10 * GIGAYEAR);
  assert.ok(metis.orbit < syncOf(jupiter.mass, jupiter.day));
  assert.ok(!kept.fell && kept.orbit > 0.99 * metis.orbit);
  const large = pathOf(bearer, riderOf(1e20, 2 * jupiter.radius, 1000));
  assert.ok(!fateOf(bearer, large, 0.2 * GIGAYEAR).fell);
  assert.ok(fateOf(bearer, large, 0.5 * GIGAYEAR).fell);
});

test("a dense moon reaches a light planet whole", () => {
  assert.equal(tornAt(7e7, 700, 3000), 1.02 * 7e7);
  assert.ok(tornAt(7e7, 1300, 1000) > 1.5 * 7e7);
});

test("a large rocky body gives way to a tide more than a small one or a giant", () => {
  const moon: Turner = {
    mass: 7.35e22,
    radius: 1.737e6,
    day: 2.36e6,
    ice: 0,
    tide: null,
    turning: 0.393,
  };
  const icy: Turner = { ...moon, ice: 1 };
  assert.ok(yieldOf(mars) > 1e-3 && yieldOf(mars) < 2.5e-3, `${yieldOf(mars)}`);
  assert.ok(yieldOf(moon) > 2e-4 && yieldOf(moon) < 8e-4, `${yieldOf(moon)}`);
  assert.ok(yieldOf(earth) > yieldOf(mars) && yieldOf(earth) <= 4e-3);
  assert.ok(yieldOf(icy) > 3 * yieldOf(moon));
  assert.ok(yieldOf(jupiter) < 0.1 * yieldOf(moon) && yieldOf(jupiter) > 1e-5);
});

const around = (mass: number, far = 100): Bearer => ({
  stages: [{ from: 0, mass, radius: 1, ice: 0 }],
  day: 1,
  tide: null,
  turning: 0.3,
  tied: NEVER,
  hold: far,
  rest: 1,
  edge: 1.1,
});

const grainFor = (bearer: Bearer) => {
  const { mass, radius } = bearer.stages[0];
  return mass / ((4 / 3) * Math.PI * radius ** 3) / (1.5 / 1.44) ** 3;
};

const still = (bearer: Bearer, mass: number, born: number, orbit: number, end = NEVER): Path => ({
  rider: { ...riderOf(mass, born, grainFor(bearer)), far: NEVER },
  pieces: [{ from: 0, value: orbit ** 6.5, slope: 0 }],
  end,
  ending: end < NEVER ? "fell" : null,
  day: () => 1,
  held: () => false,
});

test("a moon driven outward drives the lighter ones beyond it and keeps their order", () => {
  const spaced = (bearer: Bearer) => [
    still(bearer, 8, 4, 7),
    still(bearer, 1, 6, 6.1),
    still(bearer, 3, 11, 11),
    still(bearer, 1, 30, 30),
  ];
  const wide = around(1e6);
  const fates = orderOf(wide, spaced(wide)).map((path) => fateOf(wide, path, 1));
  const [first, second, third, fourth] = fates;
  assert.ok(Math.abs(first.orbit / 7 - 1) < 1e-9);
  assert.ok(Math.abs(second.orbit / 7 - 1.5) < 1e-9, `${second.orbit}`);
  assert.ok(Math.abs(third.orbit / second.orbit - 2 ** (2 / 3)) < 1e-9, `${third.orbit}`);
  assert.ok(Math.abs(fourth.orbit / 30 - 1) < 1e-9);
  assert.ok(fates.every((fate) => !fate.fell && !fate.lost));
  const tight = around(1e6, 15);
  const crowded = orderOf(tight, spaced(tight)).map((path) => fateOf(tight, path, 1));
  assert.ok(crowded[2].lost && !crowded[1].lost && !crowded[0].lost);
  const small = around(300);
  const heavy = orderOf(small, spaced(small)).map((path) => fateOf(small, path, 1));
  assert.ok(heavy[1].orbit / heavy[0].orbit > 1.5 - 1e-9 && heavy[2].orbit / heavy[1].orbit > 1.7);
});

test("a heavy moon drawn down sends the lighter ones inside it down first", () => {
  const bearer = around(1e6);
  const inner = still(bearer, 1, 3, 2.9);
  const outer = still(bearer, 5, 4, 2.5);
  const fallen = still(bearer, 5, 4, 2.5, 7);
  const [first, second] = orderOf(bearer, [inner, outer]).map((path) => fateOf(bearer, path, 1));
  assert.ok(Math.abs(second.orbit / 2.5 - 1) < 1e-9);
  assert.ok(Math.abs(first.orbit / (2.5 / (4 / 3)) - 1) < 1e-9 && !first.fell);
  const later = orderOf(bearer, [inner, fallen]).map((path) => fateOf(bearer, path, 8));
  assert.ok(later[0].fell && later[1].fell);
  assert.equal(later[0].fall, 7);
  assert.equal(later[1].fall, 7);
  const light = orderOf(bearer, [still(bearer, 9, 3, 2.9), fallen]).map((path) =>
    fateOf(bearer, path, 8),
  );
  assert.ok(!light[0].fell && Math.abs(light[0].orbit / 2.9 - 1) < 1e-9 && !light[1].fell);
  assert.ok(Math.abs(light[1].orbit / (2.9 * (4 / 3)) - 1) < 1e-9);
});

test("a moon follows its planet as it loses mass and leaves where its hold no longer keeps it", () => {
  const host = { mass: 0.02 * EARTH_MASS, radius: 1.6e6, ice: 0.6 };
  const lighter = { from: GIGAYEAR, mass: 0.4 * host.mass, radius: 1.2e6, ice: 0 };
  const bearer: Bearer = {
    stages: [{ from: 0, ...host }, lighter],
    day: 10 * HOUR,
    tide: null,
    turning: 0.33,
    tied: NEVER,
    hold: 1e8,
    rest: 0.36,
    edge: 0.4,
  };
  const near = pathOf(bearer, { ...riderOf(1e15, 0.1 * bearer.hold, 1500), born: 0 });
  const far = pathOf(bearer, { ...riderOf(1e15, 0.3 * bearer.hold, 1500), born: 0 });
  const before = fateOf(bearer, near, GIGAYEAR * (1 - 1e-9));
  const after = fateOf(bearer, near, GIGAYEAR);
  const widened = (host.mass + 1e15) / (lighter.mass + 1e15);
  assert.ok(Math.abs(after.orbit / before.orbit / widened - 1) < 1e-6, `${after.orbit}`);
  assert.ok(!after.lost && near.ending === null);
  assert.ok(!fateOf(bearer, far, 0.99 * GIGAYEAR).lost);
  const [kept, freed] = orderOf(bearer, [near, far]);
  assert.ok(kept.ending === null && freed.ending === "freed" && freed.end === GIGAYEAR);
  assert.ok(fateOf(bearer, freed, 2 * GIGAYEAR).lost);
  assert.ok(
    Math.abs(orbitAt(bearer, kept, 2 * GIGAYEAR) / fateOf(bearer, near, 2 * GIGAYEAR).orbit - 1) <
      1e-9,
  );
});

test("a heavy ring gathers a moon that comes back as a lighter ring, time after time", () => {
  const edge = 3.06 * mars.radius;
  const rim = { edge, grain: () => 2000, turn: yearOf(edge, mars.mass), wear: 3e8 * YEAR };
  const red = bearerOf(mars, NEVER, 100 * mars.radius);
  const first = { at: 0, mass: 1e-5 * mars.mass, wreck: "tide" as const };
  const early = cycleOf(red, first, rim, 1e4 * YEAR);
  assert.deepEqual(early.feeds, [first]);
  assert.equal(early.moon, null);
  const soon = cycleOf(red, first, rim, 2 * MYR);
  assert.ok(soon.moon !== null && soon.feeds.length === 1);
  assert.ok(Math.abs(soon.moon.mass / first.mass - 0.2) < 1e-9);
  assert.ok(soon.moon.orbit > edge && soon.moon.orbit < 1.59 * edge, `${soon.moon.orbit / edge}`);
  assert.ok(soon.moon.turn === 1 && soon.moon.born > 0 && soon.moon.born < 2 * MYR);
  const later = cycleOf(red, first, rim, 10 * MYR);
  assert.ok(later.moon !== null && later.moon.orbit < soon.moon.orbit);
  const late = cycleOf(red, first, rim, 4 * GIGAYEAR);
  assert.ok(late.feeds.length >= 3 && late.feeds.length <= 6, `${late.feeds.length} rings`);
  late.feeds.forEach((feed, at) => {
    assert.ok(at === 0 || feed.at > late.feeds[at - 1].at);
    assert.ok(Math.abs(feed.mass / first.mass - 0.2 ** at) < 1e-9);
    assert.equal(feed.wreck, at === 0 ? "tide" : "return");
  });
  const second = cycleOf(red, first, rim, 30 * MYR);
  assert.ok(second.moon !== null && second.moon.turn === 2 && second.feeds.length === 2);
  assert.ok(second.moon.born > second.feeds[1].at && second.moon.born < 30 * MYR);
  const quick: Turner = { ...mars, day: 5 * HOUR };
  assert.ok(syncOf(quick.mass, quick.day) < edge);
  const kept = cycleOf(bearerOf(quick, NEVER, 100 * mars.radius), first, rim, 4 * GIGAYEAR);
  assert.ok(kept.feeds.length === 1 && kept.moon !== null && kept.moon.orbit >= edge);
  const light = cycleOf(red, { ...first, mass: 1e-9 * mars.mass }, rim, 4 * GIGAYEAR);
  assert.ok(light.feeds.length === 1 && light.moon === null);
  const tight = cycleOf(bearerOf(mars, NEVER, 1.2 * edge), first, rim, 4 * GIGAYEAR);
  assert.ok(tight.feeds.length === 1 && tight.moon === null);
});

test("a light ring around a quick planet gathers a chain of moons, the far and heavy ones first", () => {
  const saturn: Turner = {
    mass: 5.683e26,
    radius: 5.82e7,
    day: 10.7 * HOUR,
    ice: 0,
    tide: 1.59e-4,
    turning: 0.22,
  };
  const outer = 1.4e8;
  const rim = {
    edge: 1.05 * outer,
    torn: () => tornAt(saturn.radius, 687, 1000),
    far: 1e10,
    turn: yearOf(outer, saturn.mass),
    wear: 2.92e8 * YEAR,
  };
  const first = { at: 3 * MYR, mass: 1e-5 * saturn.mass, wreck: "gas" as const };
  assert.ok(chains(saturn, first, rim));
  assert.ok(!chains(saturn, { ...first, mass: 4e-3 * saturn.mass }, rim));
  assert.ok(!chains({ ...saturn, day: 40 * HOUR }, first, rim));
  const edge = 3.06 * mars.radius;
  const red = { edge, turn: yearOf(edge, mars.mass), wear: 3e8 * YEAR };
  assert.ok(!chains(mars, { at: 0, mass: 1e-5 * mars.mass, wreck: "tide" }, red));
  const spread = spreadOf(first.mass, saturn.mass, rim.turn);
  const worn = rim.wear / spread;
  for (const after of [0.1, 1, 10, 100].map((million) => million * MYR)) {
    const steps = 20000;
    let sum = 0;
    for (let step = 0; step < steps; step++) {
      const left = leftOf(
        first.mass,
        saturn.mass,
        rim.turn,
        rim.wear,
        ((step + 0.5) / steps) * after,
      );
      sum += ((left / first.mass) ** 3 / spread) * (after / steps);
    }
    const left = leftOf(first.mass, saturn.mass, rim.turn, rim.wear, after) / first.mass;
    assert.ok(Math.abs(spentOf(left, worn) / sum - 1) < 1e-3, `${after / MYR} million years`);
  }
  const gathered = GATHERED * first.mass * spentOf(1 / Math.sqrt(worn), worn);
  const end = first.at + (rim.wear / 2) * Math.log((2 * worn) / (1 + worn));
  const twoOne = 2 ** (2 / 3) - 1;
  const near = (orbit: number) => orbit / outer - 1;
  const far = (orbit: number) => orbit / outer;
  for (let seed = 1; seed <= 20; seed++) {
    const links = chainOf(saturn, first, rim, outer, NEVER, createRandom(seed));
    const total = links.reduce((sum, link) => sum + link.mass, 0);
    assert.ok(links.length >= 4 && links.length <= 14, `${links.length} moons`);
    assert.ok(total <= gathered * (1 + 1e-9) && total > 0.999 * gathered, `${total}`);
    assert.ok(Math.abs((links.at(-1)?.born ?? 0) / end - 1) < 1e-6);
    links.forEach((link, at) => {
      assert.ok(link.orbit > 1.0499 * outer && link.orbit <= 4 * outer, `${link.orbit / outer}`);
      if (at === 0) {
        return;
      }
      const before = links[at - 1];
      assert.ok(link.orbit < before.orbit && link.mass < before.mass && link.born > before.born);
      const inside = near(before.orbit) < twoOne;
      const beyond = near(link.orbit) > twoOne;
      const by = inside ? near : far;
      const power = Math.log(before.mass / link.mass) / Math.log(by(before.orbit) / by(link.orbit));
      assert.ok(!(inside || beyond) || Math.abs(power - (inside ? 1.8 : 3.9)) < 1e-6, `${power}`);
    });
  }
  const slow = { ...saturn, day: 20 * HOUR };
  const even = syncOf(slow.mass, slow.day);
  assert.ok(even > rim.edge && chains(slow, first, rim));
  const beyond = chainOf(slow, first, rim, outer, NEVER, createRandom(1));
  assert.ok(beyond.length > 0 && beyond.every((link) => link.orbit > even));
  const held = chainOf(saturn, first, rim, outer, 50 * MYR, createRandom(1));
  assert.ok(held.every((link) => link.born < 50 * MYR));
});
