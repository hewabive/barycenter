import assert from "node:assert/strict";
import { test } from "node:test";
import { zoneOf } from "../forming/laid.ts";
import { SUN, sunOf } from "../forming/seen.ts";
import { cloudOf, metalsOf } from "../src/cloud.ts";
import { mediumOf } from "../src/cores.ts";
import { encountersOf, massOf, unheldIn } from "../src/encounters.ts";
import {
  adiabaticOf,
  apartOf,
  beltsOf,
  boundaryOf,
  type Forming,
  formingOf,
  joinedOf,
  paceOf,
  seedsOf,
  throughOf,
} from "../src/forming.ts";
import { trackOf } from "../src/infall.ts";
import { loneWindingOf } from "../src/kindling.ts";
import {
  DRAWS,
  diceOf,
  layoutOf,
  ownOf,
  type Placed,
  raisedOf,
  ZONE_DRAWS,
  zonedOf,
} from "../src/layout.ts";
import { leftBy, lotOf, type Made } from "../src/lots.ts";
import { lifeIn } from "../src/metals.ts";
import {
  bornWithinOf,
  corotationOf,
  fragmentOf,
  fragmentsOf,
  gasDiskOf,
  windowOf,
} from "../src/nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  EARTH_MASS,
  GAS_WEIGHT,
  GRAVITY,
  JUPITER_MASS,
  SUN_GLOW,
  SUN_MASS,
} from "../src/physics.ts";
import { coefficientsOf } from "../src/resonance.ts";
import { agedOf, clearedOf } from "../src/shedding.ts";
import { FREEZING, solidsOf } from "../src/solids.ts";

const AU = ASTRONOMICAL_UNIT;
const near = (value: number, expected: number, share: number) =>
  Math.abs(value / expected - 1) <= share;

test("seeds lie as NGPPS lays its embryos, even in log a from the inner edge, 10 Hill radii apart", () => {
  const inner = corotationOf(SUN_MASS);
  const seeds = seedsOf(SUN_MASS, inner, 7);
  assert.equal(seeds.length, 100);
  const hill = Math.cbrt((0.01 * EARTH_MASS) / (3 * SUN_MASS));
  for (let index = 1; index < seeds.length; index++) {
    const [low, high] = [seeds[index - 1], seeds[index]];
    assert.ok(high - low >= ((10 * hill * (low + high)) / 2) * (1 - 1e-12), `${index}`);
  }
  assert.ok(seeds[0] >= inner && seeds[seeds.length - 1] <= 40 * AU);
  const middle = Math.sqrt(inner * 40 * AU);
  const below = seeds.filter((orbit) => orbit < middle).length / seeds.length;
  assert.ok(below > 0.35 && below < 0.65, `${below}`);
  const small = seedsOf(0.1 * SUN_MASS, corotationOf(0.1 * SUN_MASS), 7);
  assert.ok(small[small.length - 1] <= 40 * AU * Math.cbrt(0.1));
});

test("a disk whose gas begins past the reach of the seeds has none, and one that begins just inside it has them all past its edge", () => {
  const reach = 40 * AU * Math.cbrt(0.6);
  for (const past of [1, 1.01, 2, 30]) {
    assert.deepEqual(seedsOf(0.6 * SUN_MASS, past * reach, 7), [], `${past}`);
  }
  const inner = 0.8 * reach;
  const seeds = seedsOf(0.6 * SUN_MASS, inner, 7);
  assert.ok(seeds.length > 0 && seeds.every((orbit) => orbit >= inner && orbit <= reach));
});

test("outer cores take their share of the pebbles of inner ones, and one at isolation stops them (Lambrechts and others 2019)", () => {
  const reaching = throughOf([
    { share: 0.3, isolated: false },
    { share: 0.5, isolated: false },
    { share: 0, isolated: true },
    { share: 0.2, isolated: false },
  ]);
  const expected = [1, 0.7, 0.35, 0];
  for (const [index, value] of reaching.entries()) {
    assert.ok(Math.abs(value - expected[index]) < 1e-12, `${index} ${value}`);
  }
});

test("neighbours split their planetesimals where NGPPS splits feeding zones (Emsenhuber and others 2021a, their equation 78)", () => {
  const member = (mass: number, orbit: number) => ({ mass, orbit, drift: 0, frozen: false });
  assert.ok(near(boundaryOf(member(1, 1), member(1, 2)), 1.5, 1e-12));
  assert.ok(near(boundaryOf(member(4, 1), member(1, 2)), 5 / 3, 1e-12));
});

test("a pair is caught only when it closes on a commensurability as slowly as Batygin 2015 asks", () => {
  const step = { fast: 2, slow: 1 };
  const [k, s, h] = [2, 3.8, 0.05];
  const [inner, outer] = [3 * EARTH_MASS, 4.5 * EARTH_MASS];
  const far = 0.3 * AU;
  const close = far * (1 / 2) ** (2 / 3);
  const f = Math.abs(coefficientsOf(k)[0]);
  const bound =
    ((4 / s) * h * h * (k - 1) ** (11 / 9) * 3 ** (2 / 3) * (f * (inner + outer)) ** (4 / 3)) /
    (Math.abs(Math.cbrt((k - 1) ** 2 * k) * inner - (k - 1) * outer) * Math.cbrt(SUN_MASS));
  const surface = (bound * SUN_MASS) / (2 * Math.PI * far);
  const rateOf = (mass: number, orbit: number) =>
    (s * mass * surface * orbit * Math.sqrt((GRAVITY * SUN_MASS) / orbit ** 3)) /
    (SUN_MASS * SUN_MASS * h * h);
  const closing = Math.abs(rateOf(inner, close) - rateOf(outer, far));
  assert.ok(near(adiabaticOf(step, inner + outer, SUN_MASS, far, closing), 1, 1e-9));
  assert.ok(adiabaticOf(step, inner + outer, SUN_MASS, far, closing / 2) < 1);
});

test("a chain moves as one by the torques on its members outside the inner edge", () => {
  const lone = paceOf([{ mass: 2, orbit: 3, drift: -0.6, frozen: false }]);
  assert.ok(near(lone, -0.2, 1e-12));
  const members = [
    { mass: 1, orbit: 1, drift: 0.5, frozen: true },
    { mass: 3, orbit: 4, drift: -2, frozen: false },
  ];
  const pace = paceOf(members);
  const held = 1 * Math.sqrt(1) + 3 * Math.sqrt(4);
  const torque = (3 * Math.sqrt(4) * -2) / 4;
  assert.ok(near(pace * held, torque, 1e-12));
});

test("bodies closer than 2√3 mutual Hill radii merge, keeping their mass and momentum (Ida and others 2013)", () => {
  const inner = { mass: 3 * EARTH_MASS, orbit: AU, drift: 0, frozen: false };
  const outer = { mass: 1 * EARTH_MASS, orbit: 1.05 * AU, drift: 0, frozen: false };
  const hill = Math.cbrt((4 * EARTH_MASS) / (3 * SUN_MASS)) * 1.025 * AU;
  assert.ok(near(apartOf(inner, outer, SUN_MASS), (0.05 * AU) / hill, 1e-12));
  const orbit = joinedOf(inner, outer);
  const momentum = inner.mass * Math.sqrt(inner.orbit) + outer.mass * Math.sqrt(outer.orbit);
  assert.ok(near((inner.mass + outer.mass) * Math.sqrt(orbit), momentum, 1e-12));
});

test("the cores of one disk grow together on one planetesimal disk, each made of what it gathered", () => {
  const cloud = cloudOf(3);
  const disk = gasDiskOf(
    { mass: SUN_MASS, glow: () => SUN_GLOW, ...loneWindingOf(SUN_MASS) },
    cloud,
    0.6,
    0.5,
  );
  const made = formingOf(disk, SUN_MASS, cloud, { luck: 3, count: 16 });
  assert.equal(made.cut, false);
  assert.equal(made.bodies.length + made.merged + made.fallen, made.seeds);
  assert.ok(made.bodies.reduce((sum, body) => sum + body.seeds, 0) <= made.seeds);
  const laid = mediumOf(disk, SUN_MASS, cloud).solidsIn?.(0, 1e4 * AU) ?? 0;
  let taken = 0;
  for (const [index, body] of made.bodies.entries()) {
    const gathered = body.gathered.reduce((sum, mass) => sum + mass, 0);
    assert.ok(near(gathered, body.solids, 1e-9), `${index} ${gathered} ${body.solids}`);
    taken += body.solids - body.pebbles - body.seeds * 0.01 * EARTH_MASS;
    const next = made.bodies[index + 1];
    if (next !== undefined) {
      assert.ok(next.orbit > body.orbit);
      if (body.outer !== null) {
        const ratio = (next.orbit / body.orbit) ** 1.5;
        assert.ok(near(ratio, body.outer.fast / body.outer.slow, 1e-9), `${index} ${ratio}`);
      }
    }
  }
  assert.ok(taken <= laid * (1 + 1e-6), `${taken / EARTH_MASS} ${laid / EARTH_MASS}`);
  const left = made.belts.reduce((sum, belt) => sum + belt.mass, 0);
  assert.ok(left > 0 && taken + left <= laid * (1 + 1e-6), `${left / EARTH_MASS}`);
  const { began, held } = made.budget;
  const seeded = made.seeds * 0.01 * EARTH_MASS;
  assert.ok(held <= began * (1 + 1e-6), `${held / EARTH_MASS} ${began / EARTH_MASS}`);
  assert.ok(held >= (laid + seeded) * (1 - 1e-6), `${held / EARTH_MASS} ${laid / EARTH_MASS}`);
  for (const belt of made.belts) {
    const gathered = belt.gathered.reduce((sum, mass) => sum + mass, 0);
    assert.ok(near(gathered, belt.mass, 1e-9) && belt.outer > belt.inner);
  }
  assert.equal(made.fragments.length, 0);
});

test("the lone core of disk 3802 eats within 15 percent of what it eats at steps 8 times shorter, inside the 21 percent such steps move the times of tracks and the factor 2 of the cores' page", () => {
  const { cloud, gas } = sunOf(3802, SUN);
  for (let luck = 1; luck <= 6; luck++) {
    const [usual, short] = [1, 1 / 8].map((stepShare) => {
      const [body] = formingOf(gas, SUN.mass, cloud, { luck, count: 1, stepShare }).bodies;
      return body.solids - body.pebbles;
    });
    assert.ok(usual > 20 * EARTH_MASS, `luck ${luck}: ${usual / EARTH_MASS}`);
    assert.ok(
      near(usual, short, 0.15),
      `luck ${luck}: ${usual / EARTH_MASS} against ${short / EARTH_MASS}`,
    );
  }
});

test("one ulp of the star's mass changes no body, merger or capture of disks 3624, 3800, 1500, 650, 1841 and 2365, and moves masses and orbits by at most a millionth", () => {
  for (const disk of [3624, 3800, 1500, 650, 1841, 2365]) {
    const { cloud, gas } = sunOf(disk, SUN);
    const [one, two] = [SUN.mass, SUN.mass * (1 + Number.EPSILON)].map((star) =>
      formingOf(gas, star, cloud, { luck: disk + 1 }),
    );
    assert.equal(two.bodies.length, one.bodies.length, `disk ${disk}`);
    assert.equal(two.merged, one.merged, `disk ${disk}`);
    assert.equal(two.caught, one.caught, `disk ${disk}`);
    for (const [index, body] of one.bodies.entries()) {
      for (const key of ["solids", "gas", "orbit"] as const) {
        const [first, second] = [body[key], two.bodies[index][key]];
        assert.ok(
          first === second || near(second, first, 1e-6),
          `disk ${disk} body ${index} ${key}`,
        );
      }
    }
  }
});

test("a disk breaks into fragments only beyond the radius of Kratter and others 2010, at the mass of their equation 6", () => {
  const star = 1.5 * SUN_MASS;
  const heat = 40;
  const sound = Math.sqrt((BOLTZMANN * heat) / (GAS_WEIGHT * DALTON));
  const ringAt = (orbit: number) => {
    const turn = Math.sqrt((GRAVITY * star) / orbit ** 3);
    return { orbit, surface: (sound * turn) / (Math.PI * GRAVITY * 0.99), heat };
  };
  const rings = Array.from({ length: 200 }, (_, index) => ringAt(20 * AU * 1.01 ** index));
  const first = rings.find((ring) => fragmentOf(ring, star) !== undefined);
  assert.ok(first !== undefined && near(first.orbit, 70 * AU, 0.1), `${(first?.orbit ?? 0) / AU}`);
  const fragment = fragmentOf(ringAt(75 * AU), star);
  const height = sound / Math.sqrt((GRAVITY * star) / (75 * AU) ** 3);
  const expected = (4 * Math.PI * (height / (75 * AU)) ** 3 * star) / 0.99;
  assert.ok(fragment !== undefined && near(fragment.mass, expected, 1e-9));
  assert.ok(near(fragment.mass / JUPITER_MASS, 13, 0.15), `${fragment.mass / JUPITER_MASS}`);
  assert.equal(fragmentsOf(rings, star).length, 1);
  const warm = { ...ringAt(100 * AU), surface: ringAt(100 * AU).surface / 1.2 };
  assert.equal(fragmentOf(warm, star), undefined);
});

test("what no core took stays as belts where at least half the planetesimals are left", () => {
  const bounds = [1, 2, 3, 4, 5, 6];
  const belts = beltsOf(bounds, [1, 1, 1, 1, 1], [1, 0.2, 0.9, 0.6, 0], (orbit) =>
    orbit < 3.5 ? 0 : 1,
  );
  assert.equal(belts.length, 2);
  assert.deepEqual(
    belts.map(({ inner, outer, mass }) => [inner, outer, mass]),
    [
      [1, 2, 1],
      [3, 5, 1.5],
    ],
  );
  assert.equal(belts[1].gathered[0] + belts[1].gathered[1], 1.5);
});

const keepsItsSolids = ({ budget, cut }: Forming, label: string) => {
  const kept = (budget.held + budget.vapour) / budget.began;
  assert.equal(cut, false, label);
  assert.ok(near(kept, 1, 1e-6), `${label}: ${kept} of its solids`);
};

test("a disk cut by the tides of its companion keeps its solids, and its bodies settle", () => {
  const star = { mass: SUN_MASS, glow: () => SUN_GLOW, ...loneWindingOf(SUN_MASS) };
  for (const [seed, orbit] of [
    [3, 20],
    [5, 50],
    [9, 100],
  ]) {
    const label = `seed ${seed}, a companion at ${orbit} AU`;
    const cloud = cloudOf(seed);
    const mate = { mass: 0.5 * SUN_MASS, orbit: orbit * AU, stretch: 0.2 };
    const disk = gasDiskOf(star, cloud, 0.5, 0.5, mate);
    assert.ok(disk.rim < 0.5 * mate.orbit, `${label}: cut at ${disk.rim / AU} AU`);
    const made = formingOf(disk, SUN_MASS, cloud, { luck: seed + 1 });
    assert.ok(made.bodies.length > 0, label);
    keepsItsSolids(made, label);
    const metals = metalsOf(cloud);
    const after = encountersOf(made, {
      star: SUN_MASS,
      age: SUN.age,
      luck: seed + 1,
      surfaceAt: (time) => lifeIn(SUN_MASS, metals, time).radius,
      track: trackOf(SUN_MASS, null, metals),
    });
    assert.deepEqual(unheldIn(after.encounters), [], label);
  }
});

test("a companion cuts the module's disk at the zone's edges: no gas, planetesimals or seeds outside, its gas ending with the zone's", () => {
  const cloud = cloudOf(3);
  const disk = gasDiskOf(
    { mass: SUN_MASS, glow: () => SUN_GLOW, ...loneWindingOf(SUN_MASS) },
    cloud,
    0.6,
    0.5,
  );
  assert.equal(windowOf(disk, 0, Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY), disk);
  const rim = 5 * AU;
  const end = 0.5 * disk.end;
  const cut = windowOf(disk, 0, rim, end);
  assert.equal(cut.surfaceAt(1.01 * rim, 0), 0);
  assert.equal(cut.surfaceAt(AU, 0), disk.surfaceAt(AU, 0));
  assert.equal(cut.surfaceAt(AU, end), 0);
  const whole = mediumOf(disk, SUN_MASS, cloud).solidsIn ?? (() => 0);
  const within = mediumOf(cut, SUN_MASS, cloud).solidsIn ?? (() => 0);
  assert.equal(within(1.05 * rim, 1e4 * AU), 0);
  const rescaled = (orbit: number) => within(0, orbit) / whole(0, orbit);
  assert.ok(near(rescaled(0.95 * rim), rescaled(0.5 * rim), 1e-9));
  const share = solidsOf(cloud, FREEZING[0]).dust;
  assert.ok(within(0, 1e4 * AU) <= share * bornWithinOf(cut, rim));
  const made = formingOf(cut, SUN_MASS, cloud, { luck: 3, count: 16 });
  assert.equal(made.end, end);
  assert.ok(made.seeds < 16 && made.bodies.every(({ born }) => born <= rim), `${made.seeds}`);
  keepsItsSolids(made, "cut at 5 AU");
  const near1 = AU;
  const ring = windowOf(disk, near1, Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY);
  assert.equal(ring.inner, near1);
  assert.equal(ring.surfaceAt(0.99 * near1, 0), 0);
  for (const time of [0, 0.3 * disk.end]) {
    const massOfDisk = (gas: typeof disk) => {
      let sum = 0;
      for (let orbit = 0.01 * AU; orbit < 3e3 * AU; orbit *= 1.001) {
        sum += 2 * Math.PI * orbit * orbit * 0.001 * gas.surfaceAt(orbit, time);
      }
      return sum;
    };
    assert.ok(near(massOfDisk(ring), massOfDisk(disk), 2e-3), `${time}`);
    for (const orbit of [1.5 * AU, 4 * AU]) {
      const step = 1e-5;
      const fall =
        -(
          Math.log(ring.surfaceAt(orbit * (1 + step), time)) -
          Math.log(ring.surfaceAt(orbit * (1 - step), time))
        ) /
        (2 * step);
      assert.ok(near(fall, ring.surfaceFallAt(orbit, time), 1e-6), `${orbit / AU} ${fall}`);
    }
  }
});

test("a body the encounters merge takes the water its parts gathered and the birth orbit of the heavier, and its lot holds that water; it is whole at its last merger or as the disk ends", () => {
  let merged = 0;
  let wet = 0;
  const airy = { struck: 0, left: 0 };
  for (let seed = 1; seed <= 6; seed++) {
    const zone = zoneOf(seed, SUN);
    const mass = zone.centre.mass;
    const metals = metalsOf(zone.cloud);
    const laying = layoutOf(zone, diceOf(seed, 0), SUN.age, 1);
    const placed: Placed[] = [];
    for (let step = laying.next(); !step.done; step = laying.next(step.value.mass)) {
      placed.push(step.value);
    }
    const luck = zonedOf(seed, 0, ZONE_DRAWS.module);
    const disk = windowOf(zone.gas, zone.inner, Number.POSITIVE_INFINITY, zone.airy);
    const formed = formingOf(disk, mass, zone.cloud, { luck });
    const place = { star: mass, metals, disk, hardAt: (time: number) => zone.shine(time).hard };
    const made = { ...formed, bodies: clearedOf(formed.bodies, place, SUN.age) };
    const met = encountersOf(made, {
      star: mass,
      age: SUN.age,
      luck,
      surfaceAt: (time) => lifeIn(mass, metals, time).radius,
      track: trackOf(mass, null, metals),
    });
    const after = agedOf(formed.bodies, made.bodies, met, place, SUN.age);
    const icy = FREEZING.map((heat) => solidsOf(zone.cloud, heat).water);
    const parts = new Map(
      made.bodies.map((body, id) => [
        id,
        {
          born: body.born,
          mass: body.solids + body.gas,
          solids: body.solids,
          water: body.gathered.reduce((sum, taken, band) => sum + taken * icy[band], 0),
          whole: disk.end,
        },
      ]),
    );
    for (const { time, joined } of after.encounters) {
      for (const { from, into } of joined) {
        const [one, two] = from.map((id) => parts.get(id));
        assert.ok(one !== undefined && two !== undefined);
        parts.set(into, {
          born: (one.mass >= two.mass ? one : two).born,
          mass: one.mass + two.mass,
          solids: one.solids + two.solids,
          water: one.water + two.water,
          whole: time,
        });
      }
    }
    for (const { planet, born, water, history } of raisedOf(zone, made, after)) {
      const part = parts.get(planet.id);
      assert.ok(part !== undefined);
      assert.equal(born, part.born);
      assert.equal((history.marks.at(-1) ?? history).solids, planet.solids);
      const laid = placed.find(({ kind, orbit }) => kind === "module" && orbit === planet.orbit);
      if (laid !== undefined) {
        airy[planet.id < made.bodies.length ? "left" : "struck"]++;
        assert.equal(laid.done, part.whole);
        assert.equal(laid.levels?.[0].time, disk.end);
        const { struck = 0, ...last } = laid.levels?.at(-1) ?? { time: 0, mass: 0, gas: 0 };
        assert.deepEqual(last, { time: part.whole, mass: 1, gas: 1 });
        assert.equal(struck > 0, part.whole > disk.end);
      }
      if (planet.id < made.bodies.length || part.water === 0) {
        assert.equal(water, undefined);
        continue;
      }
      merged++;
      assert.ok(water !== undefined && near(water, part.water / part.solids, 1e-9), `${water}`);
      if (laid === undefined) {
        continue;
      }
      const lotWith = (given: Made) =>
        leftBy(
          lotOf(
            massOf(planet),
            laid.site,
            ownOf(laid.seed, DRAWS.lot),
            false,
            false,
            born,
            undefined,
            given,
          ),
        );
      const gas = planet.gas / massOf(planet);
      const shed = planet.gas < planet.solids;
      const blows = history.marks.flatMap(({ blow }) => blow ?? []);
      assert.ok(blows.length > 0, "a merged body holds the blows that merged it");
      assert.deepEqual(laid.lot, lotWith({ gas, shed, water, blows }));
      if (water > 0.01) {
        wet++;
        assert.notEqual(laid.lot.damp, lotWith({ gas, shed, blows }).damp);
      }
    }
  }
  assert.ok(merged > 5 && wet > 2, `${merged} ${wet}`);
  assert.ok(airy.struck > 0 && airy.left > 0, `${airy.struck} ${airy.left}`);
});
