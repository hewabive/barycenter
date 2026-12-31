import assert from "node:assert/strict";
import { test } from "node:test";
import { zoneOf } from "../forming/laid.ts";
import { hostOf, SUN, sunOf } from "../forming/seen.ts";
import { cloudOf, metalsOf } from "../src/cloud.ts";
import { apartOf, boundaryOf } from "../src/cores.ts";
import { drawnGapOf, dustOf, gapOf, sharesOf } from "../src/dust.ts";
import { encountersOf, massOf, unheldIn } from "../src/encounters.ts";
import {
  adiabaticOf,
  type Budget,
  closed,
  type Forming,
  formingOf,
  joinedOf,
  paceOf,
  seedsOf,
} from "../src/forming.ts";
import { sweptIn, WITHIN } from "../src/gathering.ts";
import { type History, settledOf } from "../src/history.ts";
import { blowsOf } from "../src/hotgrowth.ts";
import { trackOf } from "../src/infall.ts";
import { loneWindingOf } from "../src/kindling.ts";
import {
  DRAWS,
  diceOf,
  GAS_BEARING,
  gainedIn,
  gatheringOf,
  layoutOf,
  ownOf,
  type Placed,
  raisedOf,
  ZONE_DRAWS,
  zonedOf,
} from "../src/layout.ts";
import { leftBy, lotOf, type Made } from "../src/lots.ts";
import { lifeIn } from "../src/metals.ts";
import { corotationOf, gasDiskOf } from "../src/nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  GRAVITY,
  SUN_GLOW,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { coefficientsOf } from "../src/resonance.ts";
import { BOUNDS } from "../src/riding.ts";
import { agedOf, clearedOf } from "../src/shedding.ts";
import { FREEZING, solidsOf } from "../src/solids.ts";
import { bandOf, beltsOf, HOURS, noHours, swarmOf } from "../src/swarm.ts";
import { misreadLosses } from "./chained.ts";

const AU = ASTRONOMICAL_UNIT;
const sumOf = (values: number[]) => values.reduce((sum, value) => sum + value, 0);
const near = (value: number, expected: number, share: number) =>
  Math.abs(value / expected - 1) <= share;

test("seeds lie even in log a from the inner edge as the embryos of NGPPS, none closer than 10 Hill radii of an embryo and about 15 apart, as those of Voelkel and others 2021 are born", () => {
  const inner = corotationOf(SUN_MASS);
  const seeds = seedsOf(SUN_MASS, inner, 7);
  const hill = Math.cbrt((0.01 * EARTH_MASS) / (3 * SUN_MASS));
  const span = Math.log((40 * AU) / inner);
  const apart = span / seeds.length / hill;
  assert.ok(apart > 13 && apart < 17, `${apart} Hill radii apart on the mean`);
  const free = seeds
    .slice(1)
    .map((orbit, index) => Math.log(orbit / seeds[index]) - 20 * hill)
    .reduce((sum, room) => sum + Math.max(0, room), 0);
  assert.ok(free < 0.05 * span, `${free / span} of the disk could take one more`);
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

test("a body holds the hours its planetesimals were made in, as much as it ate of them, all bodies never more by an hour than the disk alone had made by it, and on the mean within 0.14 million years of those the disk had made when the body stopped eating", () => {
  const { cloud, gas } = sunOf(1, SUN);
  const alone = dustOf(sunOf(1, SUN).gas.level, SUN.mass, sharesOf(cloud));
  const made = Array.from({ length: HOURS.count - 1 }, (_, hour) => {
    alone.advance((hour + 1) * HOURS.each);
    return alone.books.turned;
  });
  const { bodies } = formingOf(gas, SUN.mass, cloud, { luck: 2 });
  const ate = made.map(() => 0);
  for (const [index, { solids, pebbles, pieces, gathered, hours }] of bodies.entries()) {
    const eaten = hours.map((row) => row.reduce((sum, mass) => sum + mass, 0));
    const all = eaten.reduce((sum, mass) => sum + mass, 0);
    const big = solids - pebbles - pieces;
    const rounded = 32 * Number.EPSILON * solids;
    assert.ok(Math.abs(all - big) < 1e-9 * big + rounded, `body ${index}: ${all} of ${big}`);
    assert.ok(
      eaten.every((mass, band) => mass <= gathered[band] * (1 + 1e-9)),
      `body ${index}`,
    );
    for (const hour of ate.keys()) {
      ate[hour] += hours.reduce((sum, row) => {
        return sum + row.slice(0, hour + 1).reduce((most, mass) => most + mass, 0);
      }, 0);
    }
  }
  for (const [hour, mass] of ate.entries()) {
    assert.ok(mass <= made[hour], `by hour ${hour}: ${mass} of ${made[hour]}`);
  }
  const sumOf = (masses: number[]) => masses.reduce((sum, mass) => sum + mass, 0);
  const meanBy = (hour: number) =>
    sumOf(made.slice(0, hour + 1).map((sum) => 1 - sum / made[Math.min(hour, made.length - 1)]));
  const whole = ate[ate.length - 1];
  const eaten = sumOf(ate.map((sum) => 1 - sum / whole));
  const laid = bodies.reduce((mean, { hours, growth }) => {
    const all = sumOf(growth[growth.length - 1].boulders);
    const next = growth.findIndex(({ boulders }) => sumOf(boulders) >= 0.99 * all);
    const [before, after] = [growth[Math.max(0, next - 1)], growth[next]];
    const [had, has] = [before, after].map(({ boulders }) => sumOf(boulders));
    const share = has > had ? (0.99 * all - had) / (has - had) : 1;
    const hour = Math.floor((before.time + share * (after.time - before.time)) / HOURS.each);
    return mean + (sumOf(hours.map(sumOf)) / whole) * meanBy(hour);
  }, 0);
  assert.ok(Math.abs(eaten - laid) < 2, `${eaten} against ${laid} hours`);
});

test("planetesimals eaten all but bare again and again keep the hours they were made in", () => {
  const { cloud, gas } = sunOf(1, SUN);
  const dust = dustOf(gas.level, SUN.mass, sharesOf(cloud));
  const swarm = swarmOf(dust, gas.inner, SUN.mass, cloud);
  const [given, rows] = [FREEZING.map(() => 0), noHours()];
  let [bites, eaten] = [0, 0];
  for (let step = 1; step <= 600; step++) {
    dust.advance(step * 1e3 * YEAR);
    swarm.takeIn();
    const bite = swarm.drain(gas.inner, dust.far, 20, given, { rows, share: 1 });
    bites += bite > 0 ? 1 : 0;
    eaten += bite;
  }
  const kept = rows.flat().reduce((sum, mass) => sum + mass, 0);
  assert.ok(bites > 100 && near(kept, eaten, 1e-9), `${kept} of ${eaten} in ${bites} bites`);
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
  const lone = paceOf([{ mass: 2, orbit: 3, drift: -0.6 }]);
  assert.ok(near(lone, -0.2, 1e-12));
  const members = [
    { mass: 1, orbit: 1, drift: 0 },
    { mass: 3, orbit: 4, drift: -2 },
  ];
  const pace = paceOf(members);
  const held = 1 * Math.sqrt(1) + 3 * Math.sqrt(4);
  const torque = (3 * Math.sqrt(4) * -2) / 4;
  assert.ok(near(pace * held, torque, 1e-12));
});

test("bodies closer than 2√3 mutual Hill radii merge, keeping their mass and momentum (Ida and others 2013)", () => {
  const inner = { mass: 3 * EARTH_MASS, orbit: AU, drift: 0 };
  const outer = { mass: 1 * EARTH_MASS, orbit: 1.05 * AU, drift: 0 };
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
    0.5,
  );
  const made = formingOf(disk, SUN_MASS, cloud, { luck: 3, count: 16 });
  assert.equal(made.cut, false);
  assert.equal(made.bodies.length + made.merged + made.fallen + made.unborn, made.seeds);
  assert.ok(made.bodies.reduce((sum, body) => sum + body.seeds, 0) <= made.seeds);
  const { began, held, laid, pebbles, steamed } = made.budget;
  assert.ok(steamed > 0 && steamed < pebbles, `${steamed / EARTH_MASS} ${pebbles / EARTH_MASS}`);
  let taken = 0;
  for (const [index, body] of made.bodies.entries()) {
    const gathered = body.gathered.reduce((sum, mass) => sum + mass, 0);
    assert.ok(near(gathered, body.solids, 1e-9), `${index} ${gathered} ${body.solids}`);
    taken += body.solids - body.pebbles - body.pieces;
    assert.ok(body.solids >= 0.01 * EARTH_MASS, `${index} ${body.solids / EARTH_MASS}`);
    const next = made.bodies[index + 1];
    if (next !== undefined) {
      assert.ok(next.orbit > body.orbit);
      if (body.outer !== null) {
        const { fast, slow } = body.outer;
        const wide = ((next.orbit / body.orbit) ** 1.5 * slow) / fast - 1;
        const isNear = wide > -1e-9 && wide < BOUNDS.loose;
        assert.ok(isNear, `${index} ${wide} wide of ${fast}:${slow}`);
      }
    }
  }
  assert.ok(taken <= laid * (1 + 1e-6), `${taken / EARTH_MASS} ${laid / EARTH_MASS}`);
  const left = made.belts.reduce((sum, belt) => sum + belt.mass, 0);
  assert.ok(left > 0 && taken + left <= laid * (1 + 1e-6), `${left / EARTH_MASS}`);
  assert.ok(near(held, began, 1e-9), `${held / EARTH_MASS} ${began / EARTH_MASS}`);
  for (const belt of made.belts) {
    const gathered = belt.gathered.reduce((sum, mass) => sum + mass, 0);
    assert.ok(near(gathered, belt.mass, 1e-9) && belt.outer > belt.inner);
  }
});

test("the lone cores of disk 3802, and of six disks where one eats 0.8 to 2 Earths of planetesimals, eat within 15 percent of what they eat at steps 8 times shorter, inside the factor 2 of the cores' page", async (t) => {
  const eaten: number[] = [];
  const lone = [1, 2, 3, 4, 5, 6].map((luck) => [3802, luck]);
  for (const [seed, luck] of [...lone, ...[9, 13, 15, 41, 45, 55].map((heavy) => [heavy, 4])]) {
    await t.test(`disk ${seed}, luck ${luck}`, () => {
      const { cloud: drawn, gas } = sunOf(seed, SUN);
      const cloud = { ...drawn, iron: drawn.iron + Math.log10(6) };
      const [usual, short] = [1, 1 / 8].map((stepShare) => {
        const [body] = formingOf(gas, SUN.mass, cloud, { luck, count: 1, stepShare }).bodies;
        return body.solids - body.pebbles;
      });
      eaten.push(usual / EARTH_MASS);
      assert.ok(near(usual, short, 0.15), `${usual / EARTH_MASS} against ${short / EARTH_MASS}`);
    });
  }
  assert.ok(eaten.filter((mass) => mass > 0.95).length >= 3, `${eaten}`);
});

test("what the gas has lost is read where a body stands within a step, not where the step found it, and inside the edge, where it had none, none is lost", () => {
  const { asked, most } = misreadLosses();
  assert.ok(asked > 100 && most < 1e-12, `${asked} readings, off by up to ${most}`);
});

const formedRound = (star: number, disk: number) => {
  const { cloud, gas } = sunOf(disk, SUN);
  const { bodies, merged, catches } = formingOf(gas, star, cloud, { luck: disk + 1 });
  return { bodies, merged, catches: catches.length };
};
const LAID = Array.from({ length: 24 }, (_, index) => 100 + index);
const known = new Map<number, ReturnType<typeof formedRound>>();
const laidIn = (disk: number) => {
  const laid = known.get(disk) ?? formedRound(SUN.mass, disk);
  known.set(disk, laid);
  return laid;
};

const WALKED = [...LAID, 29];
test("no step carries a chain off: in 25 smooth disks round a Sun, most of which end with a chain, no body ends past 40 AU, where the outermost seeds are laid", () => {
  const disks = WALKED.map((disk) => laidIn(disk).bodies);
  const chained = disks.filter((bodies) => bodies.some(({ outer }) => outer !== null));
  assert.ok(chained.length > WALKED.length / 2, `${chained.length} with a chain`);
  for (const [at, bodies] of disks.entries()) {
    const farthest = Math.max(...bodies.map(({ orbit }) => orbit)) / AU;
    assert.ok(farthest < 40, `disk ${WALKED[at]}: a body at ${farthest} AU`);
  }
});

const heldCatches = (disk: number) => {
  const { bodies, merged, catches } = laidIn(disk);
  const met = bodies.length + merged;
  assert.ok(catches < 2 * met, `disk ${disk}: ${catches} catches, ${met} bodies`);
};
const SLIPPING = 103;
test("no pair is caught over and over at a ratio its chain cannot hold: in each of 23 smooth disks round a Sun fewer than two catches come on each body that ends or merges", () => {
  for (const disk of LAID.filter((one) => one !== SLIPPING)) {
    heldCatches(disk);
  }
});

test(
  "nor does a chain of nine at the edge of the gas catch its innermost pair over and over",
  {
    todo: "issue #830: 3.2 catches on each body of the disk, two thirds of them of two pairs",
  },
  () => heldCatches(SLIPPING),
);

test("one ulp of the star's mass moves a body by over a hundred-thousandth in at most two of 24 disks round a Sun, and by over a ten-thousandth in none", {
  todo: "issue #787: by over a hundred-thousandth in 12, a ten-thousandth in 11 and a hundredth in 6",
}, () => {
  const moved = LAID.map((disk) => {
    const [one, two] = [laidIn(disk), formedRound(SUN.mass * (1 + Number.EPSILON), disk)].map(
      ({ bodies }) => bodies.flatMap((body) => [body.solids, massOf(body), body.orbit]),
    );
    const parted = one.map((value, at) => Math.abs(two[at] / value - 1));
    return one.length === two.length ? Math.max(0, ...parted) : Number.POSITIVE_INFINITY;
  });
  const over = (share: number) => moved.filter((most) => most > share).length;
  assert.ok(over(1e-5) <= 2 && over(1e-4) === 0, `${moved}`);
});

test("no chain is stretched past where two of its neighbours' orbits touch, at most 0.59 for the inner of a pair at 2:1", () => {
  const widest = LAID.map((disk) =>
    Math.max(
      0,
      ...laidIn(disk).bodies.flatMap(({ growth }) => growth.map(({ stretch }) => stretch)),
    ),
  );
  assert.ok(Math.max(...widest) <= 2 ** (2 / 3) - 1, `${widest}`);
  assert.ok(widest.filter((most) => most > 0).length >= 16, `${widest}`);
});

test("a chain pushed inside the edge of its disk keeps its planets apart, as those followed body by body do: none bare of gas reaches 30 Earths, and most disks leave three of half an Earth or more there", () => {
  const host = hostOf(0.5, 48);
  let chains = 0;
  for (const seed of [4, 6, 7, 13, 15]) {
    const { cloud, gas } = sunOf(seed, host);
    const { bodies } = formingOf(gas, host.mass, cloud, { luck: seed + 1 });
    const near = bodies.filter(({ orbit }) => orbit < 0.2 * AU);
    const heaviest = Math.max(
      ...near.map(({ solids, gas: held }) => (held < 0.1 * solids ? solids : 0)),
    );
    assert.ok(heaviest < 30 * EARTH_MASS, `disk ${seed}: ${heaviest / EARTH_MASS} Earths`);
    chains += Number(near.filter(({ solids }) => solids > 0.5 * EARTH_MASS).length >= 3);
  }
  assert.ok(chains >= 3, `${chains} of 5`);
});

test("what is gathered in gas hotter than the last rock freezes at counts as that rock and brings no water", () => {
  const cloud = cloudOf(3);
  const last = Math.max(...FREEZING);
  for (const heat of [0.999 * last, 1.001 * last, 1400, 2000]) {
    const { water, ice, rock } = solidsOf(cloud, FREEZING[bandOf(heat)]);
    assert.ok(water === 0 && ice === 0 && rock > 0, `${heat} K: ${water} ${ice} ${rock}`);
  }
  for (const heat of FREEZING) {
    assert.equal(FREEZING[bandOf(heat)], heat);
  }
  assert.equal(bandOf(0), 0);
});

test("what no core took stays as belts where at least half the planetesimals are left", () => {
  const bounds = [1, 2, 3, 4, 5, 6];
  const belts = beltsOf(
    bounds,
    [1, 1, 1, 1, 1],
    [1, 0.2, 0.9, 0.6, 0],
    (cell) =>
      cell < 3
        ? [[0, 1]]
        : [
            [0, 0.5],
            [1, 0.5],
          ],
    (cell) => [[], [0, 0.1], [0.25], [0.125, 0.375], []][cell],
  );
  assert.equal(belts.length, 2);
  assert.deepEqual(
    belts.map(({ inner, outer, mass, laidBack }) => [inner, outer, mass, ...laidBack.slice(0, 2)]),
    [
      [1, 2, 1, 0, 0],
      [3, 5, 1.5, 0.375, 0.375],
    ],
  );
  assert.deepEqual(belts[1].gathered.slice(0, 2), [1.2, 0.3]);
});

const keepsItsSolids = ({ budget, cut }: Forming, label: string) => {
  const kept = budget.held / budget.began;
  assert.equal(cut, false, label);
  assert.ok(near(kept, 1, 1e-9), `${label}: ${kept} of its solids`);
};

test("a disk whose solids do not close within a part in a million ends with an error, and not one that closes", () => {
  const came = 100 * EARTH_MASS;
  const budget: Budget = {
    began: came,
    held: came,
    dust: came,
    laid: 0,
    pebbles: 0,
    drained: 0,
    milled: 0,
    strayed: 0,
    boiled: 0,
    adrift: 0,
    thrown: 0,
    steamed: 0,
    small: 0,
  };
  for (const share of [1, 1 - 9e-7, 1 + 9e-7]) {
    const kept = { ...budget, held: share * came };
    assert.equal(closed(kept), kept, `${share}`);
  }
  assert.equal(closed({ ...budget, began: 0, held: 0 }).held, 0);
  for (const share of [1 - 1.1e-6, 1 + 1.1e-6, Number.NaN]) {
    assert.throws(() => closed({ ...budget, held: share * came }), /Earths of solids where 100\.0/);
  }
});

const CUTS = [
  { seed: 3, orbit: 20 },
  { seed: 5, orbit: 50 },
  { seed: 9, orbit: 100 },
];

function cutBeside(seed: number, orbit: number) {
  const star = { mass: SUN_MASS, glow: () => SUN_GLOW, ...loneWindingOf(SUN_MASS) };
  const cloud = cloudOf(seed);
  const mate = { mass: 0.5 * SUN_MASS, orbit: orbit * AU, stretch: 0.2 };
  const disk = gasDiskOf(star, cloud, 0.5, mate);
  assert.ok(disk.rim < 0.5 * mate.orbit, `${seed}: cut at ${disk.rim / AU} of ${orbit} AU`);
  return { cloud, made: formingOf(disk, SUN_MASS, cloud, { luck: seed + 1 }) };
}

test("a disk cut by the tides of its companion makes bodies and keeps its solids, and its bodies settle", () => {
  for (const { seed, orbit } of CUTS) {
    const label = `seed ${seed}, a companion at ${orbit} AU`;
    const { cloud, made } = cutBeside(seed, orbit);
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

const BARREN =
  "issue #788: a disk cut this near is left too few planetesimals, and no body near the star reaches an Earth";

test("some Suns with a companion at 20 AU bear a planet over an Earth within 300 days", {
  todo: BARREN,
}, () => {
  const farthest = (300 / 365.25) ** (2 / 3) * AU;
  const clouds = Array.from({ length: 16 }, (_, index) => index + 1);
  const bearing = clouds.filter((seed) =>
    cutBeside(seed, 20).made.bodies.some(
      ({ solids, gas, orbit }) => solids + gas >= EARTH_MASS && orbit < farthest,
    ),
  );
  assert.ok(bearing.length > 0, `none of ${clouds.length} disks`);
});

test("a companion cuts the module's disk at the zone's edges: no gas, planetesimals or seeds outside, its gas ending within a hundredth of the disk's without bodies", () => {
  const cloud = cloudOf(3);
  const star = { mass: SUN_MASS, glow: () => SUN_GLOW, ...loneWindingOf(SUN_MASS) };
  const mate = { mass: SUN_MASS, orbit: 15 * AU, stretch: 0 };
  const disk = gasDiskOf(star, cloud, 0.5, mate);
  const { rim, end } = disk;
  assert.ok(rim > 4 * AU && rim < 6 * AU, `${rim / AU}`);
  assert.equal(disk.surfaceAt(1.01 * rim, 0.1 * end), 0);
  assert.ok(disk.surfaceAt(0.9 * rim, 0.1 * end) > 0);
  assert.equal(disk.surfaceAt(AU, end), 0);
  const dust = dustOf(disk.level, SUN_MASS, sharesOf(cloud));
  dust.advance(end);
  assert.equal(dust.madeIn(1.05 * rim, 1e4 * AU).mass, 0);
  assert.ok(dust.madeIn(0.5 * rim, rim).mass > 0);
  assert.ok(dust.books.landed <= solidsOf(cloud, FREEZING[0]).dust * disk.mass);
  const made = formingOf(disk, SUN_MASS, cloud, { luck: 3, count: 16 });
  assert.ok(near(made.end, end, 0.01), `${made.end} s for ${end}`);
  assert.ok(made.seeds < 16 && made.bodies.every(({ born }) => born <= rim), `${made.seeds}`);
  keepsItsSolids(made, "cut by its companion");
});

test("growth in disks with a ring far enough out for its grains to clump keeps its solids, and has more planetesimals to grow from than without the ring", () => {
  for (const disk of [0, 1]) {
    const host = hostOf(1, 2);
    const { cloud, gas } = sunOf(disk, host);
    const gap = { ...gapOf(host.mass, disk + 1), ring: 30 * AU };
    const [smooth, ringed] = [{}, { gap }].map((setup) =>
      formingOf(gas, host.mass, cloud, { luck: disk + 1, ...setup }),
    );
    keepsItsSolids(ringed, `disk ${disk} with a gap`);
    const more = ringed.budget.laid / smooth.budget.laid;
    assert.ok(more > 1, `disk ${disk}: ${more}`);
  }
});

test("the disk round both stars of a pair begins at the hole they keep, and is read there as it lies", () => {
  const star = { mass: SUN_MASS, glow: () => SUN_GLOW, ...loneWindingOf(SUN_MASS) };
  const hole = AU;
  const ring = gasDiskOf(star, cloudOf(3), 0.5, null, hole);
  assert.equal(ring.inner, hole);
  assert.equal(ring.surfaceAt(0.99 * hole, 0.1 * ring.end), 0);
  const dust = dustOf(ring.level, SUN_MASS, sharesOf(cloudOf(3)));
  dust.advance(ring.end);
  const [inside, outside] = [dust.madeIn(0, hole).mass, dust.madeIn(hole, 1e4 * AU).mass];
  assert.ok(outside > 0 && inside < 1e-5 * outside, `${inside / outside}`);
  for (const time of [0.1 * ring.end, 0.3 * ring.end]) {
    for (const orbit of [1.5 * AU, 4 * AU, 20 * AU]) {
      const step = 0.05;
      const fall =
        Math.log(
          ring.surfaceAt(orbit * (1 - step), time) / ring.surfaceAt(orbit * (1 + step), time),
        ) / Math.log((1 + step) / (1 - step));
      const told = ring.surfaceFallAt(orbit, time);
      assert.ok(Math.abs(fall - told) < 0.1, `${orbit / AU} AU: ${fall} ${told}`);
    }
  }
});

test("the gas the planets hold and what they lost in falls is what their disk gave them, and the disk loses the rest by its own flow and winds and ends", () => {
  let most = 0;
  for (const seed of [3, 5, 6]) {
    const { gas, centre, cloud } = zoneOf(seed, SUN);
    const made = formingOf(gas, centre.mass, cloud, { luck: seed });
    const held = made.bodies.reduce((sum, body) => sum + body.gas, 0);
    assert.ok(held > 0, `zone ${seed}: ${held / EARTH_MASS}`);
    most = Math.max(most, held);
    assert.ok(near(held + made.shed, made.drunk, 1e-12), `zone ${seed}: ${made.drunk}`);
    const { mass, fallen, blown, escaped, lifted, held: left } = made.disk.level;
    const spent = left + fallen + blown + escaped + lifted + made.drunk;
    assert.ok(near(spent, mass, 1e-12), `zone ${seed}: ${spent / mass - 1}`);
    assert.ok(Number.isFinite(made.end) && made.end === made.disk.end, `zone ${seed}`);
  }
  assert.ok(most > EARTH_MASS / 10, `${most / EARTH_MASS} Earths of gas at most`);
});

test("a body the encounters merge takes the water its parts gathered and the birth orbit of the heavier, and its lot holds that water; each level of its growth weighs what its record holds then and comes in the step in which it holds twice the one before or sooner, and one that eats on after the last is whole once it has half the rest", () => {
  const wet = { left: 0, struck: 0 };
  const airy = { struck: 0, left: 0 };
  let grown = 0;
  for (let seed = 5; seed <= 10; seed++) {
    const zone = zoneOf(seed, SUN);
    const mass = zone.centre.mass;
    const metals = metalsOf(zone.cloud);
    const laying = layoutOf(zone, diceOf(seed, 0), SUN.age, 1);
    const placed: Placed[] = [];
    for (let step = laying.next(); !step.done; step = laying.next(step.value.mass)) {
      placed.push(step.value);
    }
    const luck = zonedOf(seed, 0, ZONE_DRAWS.module);
    const formed = formingOf(zone.gas, mass, zone.cloud, { luck, gap: drawnGapOf(mass, luck) });
    const { disk } = formed;
    const place = { star: mass, metals, disk, hardAt: (time: number) => zone.shine(time).hard };
    const made = { ...formed, bodies: clearedOf(formed.bodies, place, SUN.age) };
    const met = encountersOf(made, {
      star: mass,
      age: SUN.age,
      luck,
      surfaceAt: (time) => lifeIn(mass, metals, time).radius,
      track: trackOf(mass, null, metals),
      feeding: formed.feeding(),
    });
    const after = agedOf(formed.bodies, made.bodies, met, place, SUN.age);
    const icy = FREEZING.map((heat) => {
      const { water, ice } = solidsOf(zone.cloud, heat);
      return water + ice;
    });
    const gatheredBy = ({ origin, since, growth, marks }: History, until: number): number[] => {
      const swept = sweptIn(growth, since, until);
      const parts = marks.flatMap(({ time, joined }) =>
        joined && time <= until ? [gatheredBy(joined, time)] : [],
      );
      const { gathered: own } =
        made.bodies[origin] ?? met.fed?.sprung.find(({ id }) => id === origin) ?? assert.fail();
      return parts.reduce(
        (sum, part) => sum.map((taken, band) => taken + part[band]),
        own.map((taken, band) => taken + swept[band]),
      );
    };
    const record = gatheringOf(zone, diceOf(seed, 0), SUN.age, SUN.age, (laid) => ({
      seed: laid,
      name: "",
    }));
    const told = new Map(
      (record?.bodies ?? []).flatMap(({ fate, points }) =>
        fate.kind === "listed" ? [[fate.seed, points.at(-1)?.water]] : [],
      ),
    );
    for (const { planet, born, water, make, history, levels } of raisedOf(
      zone,
      settledOf(made, after),
    )) {
      const { origin, since, marks } = history;
      const [seed] =
        formed.bodies[origin] === undefined
          ? formed.small.slice(origin - formed.bodies.length)
          : [formed.bodies[origin]];
      assert.equal(born, seed.born);
      const struckAt = marks.findLast(({ blow }) => blow !== undefined)?.time;
      const gathered = gatheredBy(history, SUN.age);
      const solids = gathered.reduce((sum, taken) => sum + taken, 0);
      assert.ok(near(solids, planet.solids, 0.02), `${solids / planet.solids}`);
      const tells = levels.map(({ time, mass: share, gas: kept }) => {
        const told = share * massOf(planet) - kept * planet.gas;
        return told / sumOf(gatheredBy(history, time));
      });
      const [last] = tells.slice(-1);
      const ended = levels.at(-1)?.time;
      const laidByMarks = gainedIn(history, { ...planet, solids: 0 });
      const untold = gainedIn(history, planet).length > laidByMarks.length ? 1 : last;
      assert.ok(
        tells.slice(0, -1).every((told) => near(told, untold, 0.02)),
        `${tells}`,
      );
      assert.ok(last > 0.97 && last < 4 / 3 + 0.03, `${tells}`);
      const steps = levels.map(({ time }) => sumOf(gatheredBy(history, time)));
      for (const [at, { time }] of levels.slice(1).entries()) {
        const share = sumOf(gatheredBy(history, time / 1.1)) / steps[at];
        assert.ok(share < 2 * (1 + WITHIN), `${share} of level ${at} a step before the next`);
      }
      if (last > 1.03) {
        grown++;
        const [before, half] = levels.slice(-2).map(({ time }) => sumOf(gatheredBy(history, time)));
        const middle = (solids + before) / 2;
        const short = sumOf(gatheredBy(history, (ended ?? 0) * (1 - 1e-9)));
        const margin = (WITHIN * solids) / 2;
        assert.ok(
          short < middle + margin && half > middle - margin,
          `${before} ${short} ${half} ${solids}`,
        );
      }
      const iced = gathered.reduce((sum, taken, band) => sum + taken * icy[band], 0);
      const laid = placed.find(({ kind, orbit }) => kind === "module" && orbit === planet.orbit);
      if (laid !== undefined) {
        const said = told.get(laid.seed);
        assert.ok(said !== undefined && Math.abs(said - water) < WITHIN, `${said} and ${water}`);
        airy[struckAt === undefined ? "left" : "struck"]++;
        assert.equal(laid.done, struckAt ?? since);
        assert.equal(laid.levels?.[0].time, since);
        const { time, struck: _, ...last } = laid.levels?.at(-1) ?? { time: 0, mass: 0, gas: 0 };
        assert.ok(time >= laid.done);
        assert.deepEqual(last, { mass: 1, gas: 1 });
        const blown = laid.levels?.findLast(({ struck }) => (struck ?? 0) > 0)?.time;
        assert.equal(blown, struckAt);
      }
      assert.ok(Math.abs(water - iced / solids) <= 0.02 * (iced / solids), `${water}`);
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
      const airborne = gas >= GAS_BEARING;
      const blows = airborne
        ? history.marks.flatMap(({ blow }) => blow ?? [])
        : blowsOf(history).map(({ blow }) => blow);
      const struck = struckAt !== undefined;
      const merged = struck || (!airborne && history.joinings.length > 0);
      assert.equal(blows.length > 0, merged, "a merged body holds the blows that merged it");
      assert.deepEqual(laid.lot, lotWith({ gas, shed, water, ...make, blows }));
      assert.equal(laid.lot.sulfur, make.sulfur);
      if (water > 0.01) {
        wet[struck ? "struck" : "left"]++;
        assert.notEqual(laid.lot.damp, lotWith({ gas, shed, ...make, blows }).damp);
      }
    }
  }
  assert.ok(wet.struck > 0 && wet.left > 0, `${wet.struck} ${wet.left}`);
  assert.ok(airy.struck > 0 && airy.left > 0, `${airy.struck} ${airy.left}`);
  assert.ok(grown > 5, `${grown}`);
});
