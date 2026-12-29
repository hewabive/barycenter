import assert from "node:assert/strict";
import { test } from "node:test";
import { diskOf } from "../forming/disks.ts";
import { steadinessOf } from "../src/chains.ts";
import {
  besideOf,
  clearingOf,
  crossingOf,
  type Encounter,
  type Encounters,
  encountersOf,
  forcedOf,
  type Grown,
  joinOf,
  keptOf,
  massOf,
  mergedId,
  modesOf,
  nearedOf,
  type Planet,
  pulledOf,
  ratesOf,
  rayleighOf,
  reachedOf,
  roundedBy,
  rowOf,
  scaledTo,
  secularOf,
  settle,
  sizeOf,
  steadyFrom,
  totalsOf,
  unheldIn,
  waitingOf,
} from "../src/encounters.ts";
import type { Feeding } from "../src/feeding.ts";
import { historiesOf, seatAt } from "../src/history.ts";
import { sinkerOf, trackOf } from "../src/infall.ts";
import { radiusOf } from "../src/interior.ts";
import { lifeIn } from "../src/metals.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  GRAVITY,
  JUPITER_MASS,
  SUN_MASS,
  SUN_RADIUS,
  YEAR,
} from "../src/physics.ts";
import { createRandom, type Random } from "../src/random.ts";
import * as Real from "../src/real.ts";
import { laplaceOf, turningOf } from "../src/secular.ts";
import { RUNS } from "../src/solar.ts";

const AU = ASTRONOMICAL_UNIT;
const AGE = 5e9 * YEAR;
const GAS = 0.95;
const SATURN_MASS = 5.683e26;
const MADE = [4, 14, 19, 312, 624, 757, 812];
const within = (value: number, expected: number, factor: number, name: string) =>
  assert.ok(
    value >= expected / factor && value <= expected * factor,
    `${name}: ${value.toFixed(3)} against ${expected}`,
  );

const giant = (mass: number, orbit: number) => ({
  solids: (1 - GAS) * mass,
  gas: GAS * mass,
  gathered: [(1 - GAS) * mass],
  seeds: 1,
  orbit,
});
const rocky = (mass: number, orbit: number) => ({
  solids: mass,
  gas: 0,
  gathered: [mass],
  seeds: 1,
  orbit,
});
const planetOf = (mass: number, orbit: number): Planet => ({
  id: 0,
  ...rocky(mass, orbit),
  stretch: 0,
  tilt: 0,
});

const planetsNear = (random: Random): Grown["bodies"] => {
  const ratios = [7 / 6, 6 / 5, 5 / 4, 4 / 3, 3 / 2];
  let orbit = 0.1 * AU;
  return Array.from({ length: 8 }, () => {
    const body = rocky((1 + 7 * random.next()) * EARTH_MASS, orbit);
    orbit *= ratios[Math.floor(random.next() * ratios.length)] ** (2 / 3);
    return body;
  });
};

const runsOf = (
  count: number,
  make: (random: Random) => Grown["bodies"],
  steps?: number,
): Encounters[] => {
  const random = createRandom(31);
  return Array.from({ length: count }, (_, run) =>
    encountersOf(
      { bodies: make(random), end: 0 },
      {
        star: SUN_MASS,
        age: AGE,
        luck: run + 1,
        surfaceAt: () => SUN_RADIUS,
        ...(steps && { steps }),
      },
    ),
  );
};
const median = (values: number[]) => {
  const sorted = values.toSorted((one, two) => one - two);
  return (sorted[(sorted.length - 1) >> 1] + sorted[sorted.length >> 1]) / 2;
};
const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;

test("the time to cross follows Zhou and others 2007, scaled by the period at the mean orbit", () => {
  const share = 1e-7;
  const mass = share * SUN_MASS;
  const hill = Math.cbrt((2 * share) / 3);
  const apart = 8 * hill;
  const low = planetOf(mass, AU * (1 - apart / 2));
  const high = planetOf(mass, AU * (1 + apart / 2));
  within(crossingOf(low, high, SUN_MASS) / YEAR, 7e5, 2, "their figure 4: 7e5 years");
  const close = planetOf(mass, AU * (1 - apart / 2 + 3 * hill));
  assert.equal(crossingOf(low, close, SUN_MASS), 0);
});

test("a pair stretched by a quarter of its gap crosses in the 10,000 years Zhou and others 2007 give under their figure 4", () => {
  const share = 1e-7;
  const apart = 8 * Math.cbrt((2 * share) / 3);
  const [low, high] = [-1, 1].map((side) => ({
    ...planetOf(share * SUN_MASS, AU * (1 + (side * apart) / 2)),
    stretch: (0.5 * apart) / 2,
  }));
  within(crossingOf(low, high, SUN_MASS) / YEAR, 1e4, 2, "their case b without gas");
});

test("a third body farther off than the pair lets it wait as long as an even chain of their generalised spacing, as Petit and others 2020 find", () => {
  const mass = 1e-5 * SUN_MASS;
  const golden = (1 + Math.sqrt(5)) / 2;
  const [low, high] = [planetOf(mass, 0.8 * AU), planetOf(mass, AU)];
  const [even, uneven] = [0.2, 0.2 * golden].map((beside) =>
    crossingOf(low, high, SUN_MASS, beside),
  );
  assert.ok(Math.abs(even / crossingOf(low, high, SUN_MASS) - 1) < 1e-12);
  within(uneven / even, 10, 2, "their section 6.2: an order of magnitude");
});

const EVENLY = (count: number, mass: number, ratio: number) =>
  Array.from({ length: count }, (_, at) => planetOf(mass, AU * Real.pow(ratio, (2 * at) / 3)));
const spacedOf = (masses: number[], gaps: number[]): Planet[] => {
  let orbit = 0.1 * AU;
  return masses.map((mass, at) => {
    if (at > 0) {
      const half = (Math.cbrt((masses[at - 1] + mass) / (3 * SUN_MASS)) * gaps[at - 1]) / 2;
      orbit *= (1 + half) / (1 - half);
    }
    return planetOf(mass, orbit);
  });
};
const none = () => false;
const gaussOf = (random: Random) =>
  Math.sqrt(-2 * Math.log(1 - random.next())) * Math.cos(2 * Math.PI * random.next());
const firstOf = (bodies: Planet[], random: Random): number => {
  const turn = 2 * Math.PI * Math.sqrt(bodies[0].orbit ** 3 / (GRAVITY * SUN_MASS));
  const waits = bodies.slice(1).map((high, at) => {
    const own = crossingOf(bodies[at], high, SUN_MASS, besideOf(bodies, at, none));
    const row = rowOf(bodies, at, SUN_MASS, none, none);
    return waitingOf(row, SUN_MASS, own * 10 ** (0.43 * gaussOf(random)), random.next());
  });
  return Math.min(...waits) / turn;
};

test("three planets of a hundred thousandth of the Sun cross until their periods stand 1.195 apart, as Petit and others 2020 find in their figure 9", () => {
  const waitOf = (ratio: number) =>
    waitingOf(rowOf(EVENLY(3, 1e-5 * SUN_MASS, ratio), 0, SUN_MASS, none, none), SUN_MASS, 1, 0.5);
  assert.deepEqual([1.1, 1.15, 1.185].map(waitOf), [1, 1, 1]);
  assert.deepEqual([1.205, 1.3].map(waitOf), [Infinity, Infinity]);
});

test("of five Earths evenly 8.4 to 13 mutual Hill radii apart as many hold 10^8, 10^9 and 10^10 turns, to a seventh, as Obertas and others 2017 give in their table 2", () => {
  const random = createRandom(17);
  const drawn = [
    [8.4, 8.8, 814],
    [8.8, 9.6, 1591],
    [9.6, 10.6, 1099],
    [10.6, 11.8, 628],
    [11.8, 13, 558],
  ].flatMap(([least, most, count]) =>
    Array.from({ length: count }, () => {
      const gap = least + (most - least) * random.next();
      return firstOf(spacedOf(Array(5).fill(EARTH_MASS), Array(4).fill(gap)), random);
    }),
  );
  for (const [turns, share] of [
    [1e8, 0.79],
    [1e9, 0.47],
    [1e10, 0.28],
  ]) {
    const held = drawn.filter((wait) => wait > turns).length / drawn.length;
    assert.ok(Math.abs(held - share) < 1 / 7, `${held} hold ${turns} turns, theirs ${share}`);
  }
});

test("seven planets of 3 to 9 Earths at uneven distances hold as long as Pu and Wu 2015 find in their equation 11, to a fifth of the systems", () => {
  const random = createRandom(23);
  for (const spacing of [8, 9, 10, 11]) {
    const drawn = Array.from({ length: 600 }, () => {
      const offs = Array.from({ length: 6 }, () => gaussOf(random));
      const middle = mean(offs);
      const wide = Math.sqrt(mean(offs.map((off) => (off - middle) ** 2)));
      const spread = 3 * random.next();
      const gaps = offs.map((off) => spacing + spread / 2 + (spread * (off - middle)) / wide);
      const masses = Array.from({ length: 7 }, () => (3 + 6 * random.next()) * EARTH_MASS);
      return firstOf(spacedOf(masses, gaps), random);
    });
    for (const power of [6.5, 7.5, 8.5, 9.5]) {
      const share = 1 - Math.exp(-(Math.max(0, 0.5 * spacing - 0.6 - 0.35 * power) ** 2));
      const held = drawn.filter((wait) => wait > 10 ** power).length / drawn.length;
      assert.ok(Math.abs(held - share) < 0.2, `${spacing}: ${held} at 10^${power}, not ${share}`);
    }
  }
});

test("even planets of a ten millionth of the Sun 8 to 10 mutual Hill radii apart cross in the time Chambers and others 1996 fit in their table I for five and more, to a factor of four", () => {
  const random = createRandom(29);
  for (const gap of [8, 9, 10]) {
    const waits = Array.from({ length: 400 }, () =>
      firstOf(spacedOf(Array(5).fill(1e-7 * SUN_MASS), Array(4).fill(gap)), random),
    );
    within(median(waits), 10 ** (0.765 * gap - 0.03), 4, `${gap} mutual Hill radii apart`);
  }
});

test("the closest pair of a row waits least at one draw, and a giant or a gap of over 20 mutual Hill radii ends a row", () => {
  const bodies = spacedOf(Array(7).fill(EARTH_MASS), [12, 9, 12, 12, 25, 9]);
  const waitOf = (at: number) =>
    waitingOf(rowOf(bodies, at, SUN_MASS, none, none), SUN_MASS, 1, 0.5);
  assert.ok([0, 2, 3].every((at) => waitOf(at) > 3 * waitOf(1)));
  assert.deepEqual([4, 5].map(waitOf), [Infinity, Infinity]);
  assert.equal(rowOf(bodies, 1, SUN_MASS, none, none).bodies.length, 5);
  const third = (planet: Planet) => planet === bodies[3];
  assert.equal(rowOf(bodies, 1, SUN_MASS, third, none).bodies.length, 3);
});

test("as many chains stay whole at each steadiness as of the 84 systems Goldberg and others 2022 follow in their figure 4, within twice the scatter of their count", () => {
  const random = createRandom(37);
  const least = Array.from({ length: 20000 }, () => steadyFrom(random.next()));
  for (const [middle, whole, broken] of [
    [-0.89, 1, 10],
    [0.03, 1, 12],
    [0.48, 5, 19],
    [0.88, 13, 10],
    [1.24, 7, 2],
    [1.77, 3, 1],
  ]) {
    const share = least.filter((one) => one <= 10 ** middle).length / least.length;
    const count = whole + broken;
    const scatter = Math.sqrt(count * share * (1 - share));
    assert.ok(
      Math.abs(whole - share * count) <= 2 * Math.max(scatter, 0.5),
      `${share * count} of ${count} about 10^${middle}, theirs ${whole}`,
    );
  }
});

test("planets the gas leaves in resonance cross as often as the same planets free, but for the share their steadiness keeps", () => {
  const crossedOf = (count: number, mass: number, fast: number, linked: boolean) => {
    const step = { fast, slow: fast - 1 };
    const ratio = Math.cbrt(fast / step.slow) ** 2;
    const bodies = Array.from({ length: count }, (_, at) => ({
      ...rocky(mass * EARTH_MASS, 0.1 * AU * ratio ** at),
      outer: linked && at < count - 1 ? step : null,
    }));
    const members = bodies.map(({ solids, orbit }) => ({ mass: solids, orbit }));
    const steadiness = steadinessOf(
      members,
      Array.from({ length: count - 1 }, () => step),
      SUN_MASS,
    );
    const lucks = Array.from({ length: 200 }, (_, luck) => luck);
    const met = lucks.filter((luck) => {
      const setup = { star: SUN_MASS, age: 5e9 * YEAR, luck, surfaceAt: () => SUN_RADIUS };
      return encountersOf({ bodies, end: 0 }, setup).encounters.length > 0;
    });
    return { steadiness, share: met.length / lucks.length };
  };
  const random = createRandom(41);
  const least = Array.from({ length: 20000 }, () => steadyFrom(random.next()));
  for (const [count, mass, fast] of [
    [10, 8, 5],
    [8, 5, 4],
    [5, 5, 4],
    [5, 3, 4],
  ]) {
    const free = crossedOf(count, mass, fast, false).share;
    const { steadiness, share } = crossedOf(count, mass, fast, true);
    const loose = least.filter((one) => one > steadiness).length / least.length;
    assert.ok(free > 0.5, `${free} cross when free`);
    assert.ok(
      Math.abs(share - free * loose) < 0.1,
      `${share} at a steadiness of ${steadiness}, ${free} when free`,
    );
  }
  const pair = crossedOf(2, 8, 8, true);
  assert.equal(pair.share, 0);
});

test("planets near the star whose paths lie apart merge, their neighbours lending what the fall of the two does not, in all but one of a hundred crossings", () => {
  for (const [gap, orbit] of [
    [0.1, 0.015],
    [0.12, 0.02],
  ]) {
    const runs = Array.from({ length: 40 }, (_, luck) =>
      encountersOf(
        {
          bodies: Array.from({ length: 7 }, (_, at) =>
            rocky(EARTH_MASS, orbit * AU * (1 + gap) ** at),
          ),
          end: 0,
        },
        { star: SUN_MASS, age: 5e9 * YEAR, luck, surfaceAt: () => SUN_RADIUS },
      ),
    );
    const [met, stuck] = [
      runs.reduce((sum, { encounters }) => sum + encounters.length, 0),
      runs.reduce((sum, { uncrossed }) => sum + uncrossed, 0),
    ];
    assert.ok(met > 100 && stuck <= 0.01 * met, `${stuck} of ${met}`);
    assert.ok(balanced(runs) >= met);
  }
});

test("two beside a far third cross where their stretches make their resonances overlap by the equation 19 of Hadden and Lithwick 2018, and not under it", () => {
  const [low, high, far] = spacedOf(Array(3).fill(EARTH_MASS), [15, 19]);
  const apart = 1 - low.orbit / high.orbit;
  const most = apart * Math.exp(-2.2 * Math.cbrt((2 * EARTH_MASS) / SUN_MASS) * apart ** (-4 / 3));
  const waitAt = (share: number) => {
    const bodies = [low, high].map((body) => ({ ...body, stretch: (share * most) / 2 }));
    return waitingOf(rowOf([...bodies, far], 0, SUN_MASS, none, none), SUN_MASS, 1, 0.5);
  };
  assert.deepEqual([0.99, 1.01].map(waitAt), [Infinity, 1]);
});

const FOLLOWED = [
  { apart: 8, oval: 0, years: [5.14, 5.17, 5.19, 5.22] },
  { apart: 10, oval: 0.3, years: [5.48, 5.53, 5.59, 5.69] },
  { apart: 12, oval: 0.3, years: [] },
  { apart: 15, oval: 0.5, years: [4.95, 5.52, 5.73] },
  { apart: 15, oval: 0.7, years: [4.22, 4.56, 5.01, 5.13] },
  { apart: 20, oval: 0.5, years: [] },
  { apart: 20, oval: 0.7, years: [5.07, 5.2, 5.33, 5.96] },
  { apart: 28, oval: 0.7, years: [] },
  { apart: 28, oval: 0.9, years: [4.21, 5.06, 5.32, 5.76] },
];

test("light bodies followed by their orbits for a million years, round and stretched, four runs a case, cross at the time given within twice the spread drawn on it", () => {
  const share = 1.5e-7;
  for (const { apart, oval, years } of FOLLOWED) {
    const gap = apart * Math.cbrt((2 * share) / 3);
    const [low, high] = [-1, 1].map((side) => ({
      ...planetOf(share * SUN_MASS, AU * (1 + (side * gap) / 2)),
      stretch: (oval * gap) / 2,
    }));
    const time = Math.log10(crossingOf(low, high, SUN_MASS) / YEAR);
    const said = `${apart} radii, ${oval}: ${time}`;
    if (years.length === 0) {
      assert.ok(time > 6, said);
    } else {
      const middle = [...years, 6, 6, 6, 6].slice(0, 4).sort((one, two) => one - two);
      assert.ok(Math.abs(time - (middle[1] + middle[2]) / 2) < 2 * 0.43, said);
    }
  }
});

const balanced = (runs: Encounters[]) => {
  let events = 0;
  for (const { encounters, ejected, fallen } of runs) {
    assert.deepEqual(unheldIn(encounters), []);
    assert.equal(
      encounters.reduce((sum, { ejected: out }) => sum + out.length, 0),
      ejected.length,
    );
    assert.equal(
      encounters.reduce((sum, { fallen: down }) => sum + down.length, 0),
      fallen.length,
    );
    for (const { before, after, out, star, heat, joined } of encounters) {
      events++;
      const kept = (one: number, two: number) => Math.abs(one - two) <= 1e-9 * Math.abs(one);
      assert.ok(kept(before.mass, after.mass + out.mass + star.mass), "mass");
      assert.ok(kept(before.energy, after.energy + out.energy + star.energy + heat), "energy");
      assert.ok(kept(before.momentum, after.momentum + out.momentum + star.momentum), "momentum");
      assert.ok(out.energy >= 0, "energy thrown out");
      assert.ok(heat >= 0 || joined.length === 1);
    }
  }
  return events;
};

test("bodies of a ten-thousandth to a hundredth of an Earth have the radius their layers give, within 1 percent", () => {
  for (const earths of [1e-4, 1e-3, 5e-3, 0.01]) {
    const mass = earths * EARTH_MASS;
    const layers = radiusOf(mass, { iron: 0.32, rock: 0.68, ice: 0, gas: 0 });
    const ratio = sizeOf(mass, 0) / layers;
    assert.ok(Math.abs(ratio - 1) < 0.01, `${earths} Earths: ${ratio}`);
  }
});

test("mass, energy and angular momentum balance on every encounter, with what leaves counted", () => {
  const runs = runsOf(
    200,
    (random) => {
      const count = 3 + Math.floor(random.next() * 4);
      const bodies: Grown["bodies"] = [];
      let orbit = (1 + 3 * random.next()) * AU;
      for (let index = 0; index < count; index++) {
        const mass = (0.2 + 3 * random.next()) * JUPITER_MASS;
        bodies.push(giant(mass, orbit));
        orbit *= 1 + (3.5 + 2 * random.next()) * Math.cbrt((2 * mass) / (3 * SUN_MASS));
      }
      for (let index = 0; index < 12; index++) {
        bodies.push(
          rocky((0.1 + 10 * random.next()) * EARTH_MASS, AU * 0.05 * 400 ** random.next()),
        );
      }
      return bodies.sort((one, two) => one.orbit - two.orbit);
    },
    2e4,
  );
  assert.ok(balanced(runs) > 200);
});

test("bodies handed out of the order of their orbits merge as neighbours in orbit, and one far off is left as it was", () => {
  const mass = 0.1 * EARTH_MASS;
  const bodies = [rocky(mass, AU), rocky(mass, 3 * AU), rocky(mass, 1.01 * AU)];
  const { encounters } = encountersOf(
    { bodies, end: 0 },
    { star: SUN_MASS, age: AGE, luck: 1, surfaceAt: () => SUN_RADIUS },
  );
  const struck = encounters.find(({ joined }) => joined.length > 0);
  assert.deepEqual(
    struck?.joined[0]?.from.toSorted((one, two) => one - two),
    [0, 2],
  );
  assert.ok(encounters.every((met) => !met.bodies.includes(1)));
});

test("two round bodies merge on the angular momentum they had, the energy their orbits lack lent by their fall onto each other, and too far apart they do not", () => {
  const random = createRandom(8);
  let lent = 0;
  for (let draw = 0; draw < 200; draw++) {
    const [one, two] = [1, 1 + 0.6 * random.next()].map((orbit, id) => ({
      ...planetOf((0.05 + random.next()) * EARTH_MASS, orbit * AU),
      id,
    }));
    const held = totalsOf([one, two], SUN_MASS);
    const pair = (massOf(one) * massOf(two)) / held.mass;
    const fall =
      (GRAVITY * massOf(one) * massOf(two)) / (sizeOf(massOf(one), 0) + sizeOf(massOf(two), 0));
    const made = joinOf(one, two, SUN_MASS, random);
    if (made === undefined) {
      const span = (two.orbit - one.orbit) / two.orbit;
      assert.ok((0.375 * Real.pow(span, 2) * pair * GRAVITY * SUN_MASS) / one.orbit > 0.5 * fall);
      continue;
    }
    lent++;
    const { planet, joining } = made;
    const after = totalsOf([planet], SUN_MASS);
    assert.ok(Math.abs(after.momentum / held.momentum - 1) < 1e-12);
    assert.ok(Math.abs((after.energy + joining.heat) / held.energy - 1) < 1e-12);
    const struck = 0.5 * pair * Real.pow(joining.speed, 2);
    assert.ok(Math.abs((struck - fall - joining.heat) / fall) < 1e-9 && joining.heat <= 0);
  }
  assert.ok(lent > 50 && lent < 190, `${lent}`);
});

test("of giants that still cross when their steps end the one held loosest is thrown out, and what it takes is counted", () => {
  const bodies = [1, 1.15, 1.35].map((orbit) => giant(JUPITER_MASS, orbit * AU));
  const setup = { star: SUN_MASS, age: AGE, luck: 1, surfaceAt: () => SUN_RADIUS };
  const [still, short, long] = [0, 2000, 2e4].map((steps) =>
    encountersOf({ bodies, end: 0 }, { ...setup, steps }),
  );
  for (const run of [still, short, long]) {
    assert.ok(balanced([run]) >= 1 && run.uncrossed === 0 && run.ejected.length >= 1);
  }
  assert.ok(still.bodies.length === 1 && still.bodies[0].orbit < AU / 2);
});

test("a pass in which every body falls gives the star the energy and angular momentum they leave", () => {
  const emptied = [0.1 * AU, AU].flatMap((swollen) =>
    Array.from({ length: 100 }, (_, run) =>
      encountersOf(
        {
          bodies: [1.005, 1.015].map((out) => rocky(25 * EARTH_MASS, out * swollen)),
          end: 0,
        },
        { star: SUN_MASS, age: AGE, luck: run + 1, surfaceAt: () => swollen },
      ),
    ).filter(({ encounters }) =>
      encounters.some(({ after, fallen }) => after.mass === 0 && fallen.length > 1),
    ),
  );
  assert.ok(emptied.length > 20, `${emptied.length}`);
  assert.ok(balanced(emptied) >= emptied.length);
});

test("bodies one slips free of keep to the orbits they had where what is left them binds none", () => {
  const seats = (): Planet[] => [
    planetOf(0.2 * EARTH_MASS, 33 * AU),
    planetOf(16.6 * EARTH_MASS, 43 * AU),
  ];
  const { energy } = totalsOf(seats(), SUN_MASS);
  for (const [asked, scale] of [
    [energy / 2, 2],
    [2 * energy, 0.5],
    [-0.1 * energy, 1],
    [0, 1],
  ]) {
    const planets = seats();
    assert.equal(scaledTo(planets, asked, SUN_MASS), scale !== 1);
    for (const [index, { orbit }] of planets.entries()) {
      assert.equal(orbit, scale * seats()[index].orbit);
    }
  }
  assert.ok(scaledTo([], 0, SUN_MASS), "where none is left there is none to set");
});

test("bodies settle on the energy and angular momentum asked where the giant turns backward, near the paths they had, and on the mirrored ones if all are mirrored", () => {
  const laid = (isMirrored: boolean) => {
    const giant = { ...planetOf(7 * JUPITER_MASS, 0.3 * AU), stretch: 0.88, tilt: 2.6 };
    const small = { ...planetOf(0.05 * JUPITER_MASS, 0.36 * AU), id: 1, stretch: 0.24, tilt: 0.12 };
    return [giant, small].map((one) => ({
      ...one,
      tilt: isMirrored ? Math.PI - one.tilt : one.tilt,
    }));
  };
  const settledOn = (isMirrored: boolean, share: number) => {
    const bodies = laid(isMirrored);
    const { energy, momentum } = totalsOf(bodies, SUN_MASS);
    assert.ok(settle(bodies, 1.002 * energy, share * momentum, SUN_MASS), `${share}`);
    const held = totalsOf(bodies, SUN_MASS);
    assert.ok(Math.abs(held.energy / (1.002 * energy) - 1) < 1e-9);
    assert.ok(Math.abs(held.momentum / (share * momentum) - 1) < 1e-9);
    return bodies;
  };
  for (const share of [0.99, 1.003, 1.01]) {
    const [bodies, mirrored] = [settledOn(false, share), settledOn(true, share)];
    for (const [at, { orbit, stretch, tilt }] of bodies.entries()) {
      assert.ok(
        Math.abs(orbit / laid(false)[at].orbit - 1) < 0.05,
        `${orbit / AU} AU for ${share}`,
      );
      const other = mirrored[at];
      assert.ok(Math.abs(other.orbit / orbit - 1) < 1e-9);
      assert.ok(Math.abs(other.stretch - stretch) < 1e-9);
      assert.ok(Math.abs(Math.PI - other.tilt - tilt) < 1e-9, `${tilt}`);
    }
  }
});

test("two bodies that lean settle on the angular momentum asked however round they are, by more lean and no turn past a right angle", () => {
  const tilts = [0.17, 0.097];
  for (const stretch of [0, 1e-19, 1e-17, 1e-15, 1e-12, 1e-6]) {
    const bodies = [
      { ...planetOf(0.09 * EARTH_MASS, 10.6 * AU), tilt: tilts[0] },
      { ...planetOf(0.11 * EARTH_MASS, 11.2 * AU), id: 1, stretch, tilt: tilts[1] },
    ];
    const { energy, momentum } = totalsOf(bodies, SUN_MASS);
    const asked = (1 - 2e-4) * momentum;
    assert.ok(settle(bodies, energy, asked, SUN_MASS), `${stretch}`);
    const held = totalsOf(bodies, SUN_MASS);
    assert.ok(Math.abs(held.momentum / asked - 1) < 1e-9, `${stretch}: ${held.momentum / asked}`);
    assert.ok(Math.abs(held.energy / energy - 1) < 1e-9, `${stretch}`);
    for (const [at, { tilt }] of bodies.entries()) {
      assert.ok(tilt >= tilts[at] && tilt < 1.02 * tilts[at], `${stretch}: ${tilt}`);
    }
  }
});

test("two flat bodies as round as a number can tell settle on the angular momentum asked", () => {
  for (const stretch of [0, Number.MIN_VALUE, 1e-310]) {
    const bodies = [
      planetOf(0.09 * EARTH_MASS, 10.6 * AU),
      { ...planetOf(0.11 * EARTH_MASS, 11.2 * AU), id: 1, stretch },
    ];
    const { energy, momentum } = totalsOf(bodies, SUN_MASS);
    const asked = (1 - 2e-4) * momentum;
    assert.ok(settle(bodies, energy, asked, SUN_MASS), `${stretch}`);
    const held = totalsOf(bodies, SUN_MASS);
    assert.ok(Math.abs(held.momentum / asked - 1) < 1e-9, `${stretch}: ${held.momentum / asked}`);
    assert.ok(Math.abs(held.energy / energy - 1) < 1e-9, `${stretch}`);
  }
});

test("every encounter after the gas holds energy and angular momentum on made Sun disks", () => {
  for (const seed of MADE) {
    assert.equal(diskOf(seed).unsettled, 0, `disk ${seed}`);
  }
});

test("a heavy planet the tide draws onto its light neighbour crosses it before it passes it", () => {
  const laid = [
    [0.0354, 0.00863],
    [2, 0.0112],
    [2.04, 0.0117],
    [0.3, 0.0169],
  ];
  const after = encountersOf(
    { bodies: laid.map(([mass, orbit]) => rocky(mass * EARTH_MASS, orbit * AU)), end: 5e6 * YEAR },
    {
      star: SUN_MASS,
      age: AGE,
      luck: 493,
      surfaceAt: (time) => lifeIn(SUN_MASS, 0, time).radius,
      track: trackOf(SUN_MASS, null, 0),
    },
  );
  const [light, heavy] = [0, mergedId(1, 2)];
  const [met, crossed] = [
    [1, 2],
    [light, heavy],
  ].map((pair) => after.encounters.find(({ bodies }) => pair.every((id) => bodies.includes(id))));
  assert.ok(
    met !== undefined && crossed !== undefined,
    "the heavy one merges and crosses the light",
  );
  const orbitIn = (seats: { id: number; orbit: number }[], one: number) =>
    seats.find(({ id }) => id === one)?.orbit ?? Number.NaN;
  assert.ok(orbitIn(met.moved, heavy) > laid[0][1] * AU, "it begins outside");
  const gap = orbitIn(crossed.stood, heavy) / orbitIn(crossed.stood, light) - 1;
  assert.ok(gap > 0 && gap < 0.06, `it crosses ${gap} of the orbit outside`);
  assert.ok(balanced([after]) > 0);
});

test("chains of eight small planets break after the gas as Izidoro and others 2017 find, a pair at most merging in a crossing", () => {
  const laid: Grown["bodies"] = [];
  const runs = runsOf(200, (random) => {
    const bodies = planetsNear(random);
    laid.push(...bodies);
    return bodies;
  });
  assert.ok(balanced(runs) > 200);
  for (const { encounters } of runs) {
    for (const { giants, joined, ejected } of encounters) {
      assert.ok(!giants && joined.length + ejected.length <= 1);
    }
  }
  assert.ok(runs.filter(({ encounters }) => encounters.length === 0).length <= 0.1 * runs.length);
  const innerOf = (bodies: Grown["bodies"]) => bodies.filter(({ orbit }) => orbit < 0.5 * AU);
  const inner = runs.map(({ bodies }) => innerOf(bodies));
  const count = median(inner.map((left) => left.length));
  assert.ok(count >= 2 && count <= 5, `${count} planets inside 0.5 AU`);
  within(
    median(inner.flat().map(massOf)) / median(innerOf(laid).map(massOf)),
    3,
    2,
    "median mass grows threefold",
  );
});

const STRETCHED = [
  { time: 1e6, stretches: [0.042, 0.0436, 0.0406, 0.0431] },
  { time: 1e7, stretches: [0.077, 0.0815, 0.0864, 0.0665] },
  { time: 3.16e7, stretches: [0.098, 0.1027, 0.1112, 0.1199] },
];
const swarmOf = (random: Random): Grown["bodies"] => {
  const step = 5 * Math.cbrt((2 * 0.1 * EARTH_MASS) / (3 * SUN_MASS));
  return Array.from({ length: 30 }, (_, at) => ({
    ...rocky(0.1 * EARTH_MASS, 8 * AU * ((1 + step / 2) / (1 - step / 2)) ** at),
    stretch: 0.02 * rayleighOf(random),
    tilt: 0.01 * rayleighOf(random),
  }));
};
const seatsAt = (bodies: Grown["bodies"], encounters: Encounter[], time: number) => {
  const seats = new Map(
    bodies.map(({ orbit, stretch = 0, tilt = 0 }, id) => [id, { orbit, stretch, tilt }]),
  );
  for (const { bodies, moved } of encounters.filter((met) => met.time <= time)) {
    for (const id of bodies) {
      seats.delete(id);
    }
    for (const { id, orbit, stretch, tilt } of moved) {
      seats.set(id, { orbit, stretch, tilt });
    }
  }
  return seats;
};

test("thirty bodies of a tenth of an Earth from 8 to 19 AU stretch each other as four runs of them followed by their orbits do, within twice their scatter and ours, and none is thrown out", () => {
  const random = createRandom(31);
  const runs = Array.from({ length: 12 }, (_, run) => {
    const bodies = swarmOf(random);
    const setup = { star: SUN_MASS, age: 3.2e7 * YEAR, luck: run + 1 };
    return {
      ...encountersOf({ bodies, end: 0 }, { ...setup, surfaceAt: () => SUN_RADIUS }),
      laid: bodies,
    };
  });
  const spreadOf = (values: number[]) =>
    Math.sqrt(mean(values.map((value) => (value - mean(values)) ** 2)));
  for (const { time, stretches } of STRETCHED) {
    const ours = runs.map(({ laid, encounters }) => {
      const seats = [...seatsAt(laid, encounters, time * YEAR).values()];
      return Math.sqrt(mean(seats.map(({ stretch }) => stretch * stretch)));
    });
    const wide = 2 * (spreadOf(stretches) + spreadOf(ours));
    const said = `${mean(ours).toFixed(4)} against ${mean(stretches).toFixed(4)}, ${wide.toFixed(4)} wide`;
    assert.ok(Math.abs(mean(ours) - mean(stretches)) < wide, `after ${time} years ${said}`);
  }
  assert.ok(
    runs.every(({ encounters }) => encounters.every(({ ejected }) => ejected.length === 0)),
  );
  const hits = runs.map(({ encounters }) => encounters.flatMap(({ joined }) => joined).length);
  assert.ok(mean(hits) < 2, `${mean(hits)} mergers a run, one in the four followed`);
  assert.ok(balanced(runs) > 500);
});

test("a swarm read at six ages stands at each as the same swarm carried to the last does", () => {
  const ages = [1e4, 1e5, 1e6, 1e7, 1e8, 1e9].map((age) => age * YEAR);
  for (const [luck, bodies] of [swarmOf(createRandom(5)), planetsNear(createRandom(6))].entries()) {
    const carriedTo = (age: number) =>
      encountersOf(
        { bodies, end: 0 },
        { star: SUN_MASS, age, luck: luck + 1, surfaceAt: () => SUN_RADIUS },
      );
    const { encounters } = carriedTo(ages[ages.length - 1]);
    assert.ok(encounters.length > 50, `${encounters.length} encounters`);
    for (const age of ages) {
      const read = carriedTo(age);
      assert.deepEqual(
        read.encounters,
        encounters.filter(({ time }) => time <= age),
      );
      const stood = read.bodies.map(({ id, orbit, stretch, tilt }) => ({
        id,
        orbit,
        stretch,
        tilt,
      }));
      const seats = [...seatsAt(bodies, encounters, age)].map(([id, seat]) => ({ id, ...seat }));
      assert.deepEqual(
        stood,
        seats.toSorted((one, two) => one.orbit - two.orbit),
      );
    }
  }
});

test("a swarm the tide draws in has at each of six ages the encounters it has on the way to the last", () => {
  const track = trackOf(SUN_MASS, null, 0);
  for (let luck = 1; luck <= 4; luck++) {
    const random = createRandom(luck);
    const bodies = Array.from({ length: 8 }, (_, at) => ({
      ...rocky((1 + 7 * random.next()) * EARTH_MASS, 0.02 * AU * 1.25 ** at),
      stretch: 0.15 * random.next(),
      tilt: 0.05 * random.next(),
    }));
    const carriedTo = (years: number) =>
      encountersOf(
        { bodies, end: 1e6 * YEAR },
        { star: SUN_MASS, age: years * YEAR, luck, surfaceAt: () => SUN_RADIUS, track },
      ).encounters;
    const encounters = carriedTo(1e9);
    assert.ok(encounters.length > 5, `${encounters.length} encounters`);
    for (const years of [1.0001e6, 1.01e6, 1.1e6, 2e6, 1e7, 1e8]) {
      assert.deepEqual(
        carriedTo(years),
        encounters.filter(({ time }) => time <= years * YEAR),
      );
    }
  }
});

test("bodies added far away leave the encounters of the others as they were until they stretch the orbit of a giant", () => {
  const random = createRandom(31);
  let [near, far, later] = [0, 0, 0];
  for (let luck = 1; luck <= 40; luck++) {
    const inner = [
      ...[0.1, 0.12, 0.145, 0.17, 0.205, 0.25].map((orbit) =>
        rocky((1 + 7 * random.next()) * EARTH_MASS, orbit * AU),
      ),
      giant(JUPITER_MASS, 20 * AU),
    ];
    const outer = [100, 108, 117].map((orbit) => rocky(5 * EARTH_MASS, orbit * AU));
    const [alone, beside] = [inner, [...inner, ...outer]].map((bodies) =>
      encountersOf(
        { bodies, end: 0 },
        { star: SUN_MASS, age: AGE, luck, surfaceAt: () => SUN_RADIUS },
      ),
    );
    const added = new Set(outer.map((_, at) => inner.length + at));
    let reached = Number.POSITIVE_INFINITY;
    const own = beside.encounters.filter(({ time, giants, bodies, joined }) => {
      const strange = bodies.some((id) => added.has(id));
      for (const { into } of strange ? joined : []) {
        added.add(into);
      }
      reached = strange && giants ? Math.min(reached, time) : reached;
      return !strange;
    });
    const before = (encounters: Encounter[]) => encounters.filter(({ time }) => time < reached);
    assert.deepEqual(before(own), before(alone.encounters), `luck ${luck}`);
    later += own.length - before(own).length;
    near += own.length;
    far += beside.encounters.length - own.length;
  }
  assert.ok(near > 40 && far > 0 && later < 0.1 * near, `${near} ${far} ${later}`);
});

const mixedIn = (random: Random, first: number): Grown["bodies"] => {
  const bodies: Grown["bodies"] = [];
  let orbit = (1 + 3 * random.next()) * AU;
  for (let index = 0; index < 3; index++) {
    const mass = (0.2 + 3 * random.next()) * JUPITER_MASS;
    bodies.push(giant(mass, orbit));
    orbit *= 1 + (3.5 + 2 * random.next()) * Math.cbrt((2 * mass) / (3 * SUN_MASS));
  }
  for (let near = first * AU; near < 0.5 * AU; near *= 1.12 + 0.2 * random.next()) {
    bodies.push(rocky((1 + 9 * random.next()) * EARTH_MASS, near));
  }
  return bodies.sort((one, two) => one.orbit - two.orbit);
};
const seatIn = ({ orbit, stretch, tilt }: Planet) => ({ orbit, stretch, tilt });

test("the marks the encounters leave on a planet lead it from the orbit it had as the gas ended to the one it ends on, to the last digit where no tide draws it", () => {
  const random = createRandom(31);
  const seen = { met: 0, struck: 0, left: 0 };
  for (let luck = 1; luck <= 60; luck++) {
    const forming = { bodies: mixedIn(random, 0.1), end: 5e6 * YEAR };
    const after = encountersOf(forming, {
      star: SUN_MASS,
      age: AGE,
      luck,
      surfaceAt: () => SUN_RADIUS,
      steps: 2e4,
    });
    const histories = historiesOf(forming, after.encounters);
    for (const planet of after.bodies) {
      const history = histories.get(planet.id);
      assert.ok(history !== undefined);
      assert.deepEqual(seatAt(history, AGE), seatIn(planet));
      assert.equal(seatAt(history, forming.end - YEAR).orbit, forming.bodies[history.origin].orbit);
      let held = massOf(history);
      for (const { solids, gas, blow, joined } of history.marks) {
        const other = joined === undefined ? 0 : massOf(joined.marks.at(-1) ?? joined);
        assert.ok(Math.abs(other - (blow?.mass ?? 0)) <= 1e-12 * held);
        if (blow !== undefined) {
          const pair = (blow.mass * (blow.whole - blow.mass)) / blow.whole;
          assert.ok(blow.mass <= held && blow.heat < 0.5 * pair * Real.pow(blow.speed, 2));
        }
        assert.ok(Math.abs((held + (blow?.mass ?? 0)) / (solids + gas) - 1) < 1e-12);
        held = solids + gas;
        seen.struck += blow === undefined ? 0 : 1;
      }
      assert.ok(Math.abs(held / massOf(planet) - 1) < 1e-12);
      seen[history.marks.length > 0 ? "met" : "left"]++;
    }
  }
  assert.ok(seen.met > 60 && seen.struck > 60, JSON.stringify(seen));
});

test("a mark holds what an encounter does to an orbit and nothing of the tide: the tide carried between the marks ends a planet where the module does, and without it a planet none met keeps its first orbit", () => {
  const random = createRandom(31);
  const track = trackOf(SUN_MASS, null, 0);
  const end = 5e6 * YEAR;
  const seen = { met: 0, left: 0 };
  for (let luck = 1; luck <= 40; luck++) {
    const near = luck % 2 === 0 ? [] : [rocky(10 * EARTH_MASS, 0.02 * AU)];
    const others = luck % 10 === 1 ? [] : mixedIn(random, luck % 2 === 0 ? 0.015 : 0.1);
    const forming = { bodies: [...near, ...others], end };
    const after = encountersOf(forming, {
      star: SUN_MASS,
      age: AGE,
      luck,
      surfaceAt: () => SUN_RADIUS,
      track,
    });
    const histories = historiesOf(forming, after.encounters);
    for (const planet of after.bodies) {
      const history = histories.get(planet.id);
      assert.ok(history !== undefined);
      const { marks, orbit } = history;
      const carried = seatAt(history, AGE, (seat, since, until) => {
        const { solids, gas } = marks.findLast(({ time }) => time <= since) ?? history;
        const held = { ...planet, solids, gas, orbit: seat.orbit, stretch: seat.stretch };
        const own = roundedBy(held, SUN_MASS, since);
        const at = sinkerOf(track, pulledOf(held), held.orbit, held.stretch, since, own).at(until);
        return { ...seat, orbit: at.orbit, stretch: at.stretch };
      });
      assert.ok(Math.abs(carried.orbit / planet.orbit - 1) < 1e-4, `${carried.orbit / AU} AU`);
      assert.ok(Math.abs(carried.stretch - planet.stretch) < 1e-4);
      const drawn = seatAt(history, AGE).orbit > 1.001 * planet.orbit;
      if (marks.length === 0) {
        assert.equal(seatAt(history, AGE).orbit, orbit);
        seen.left += drawn ? 1 : 0;
      } else {
        seen.met += drawn ? 1 : 0;
      }
    }
  }
  assert.ok(seen.met > 0 && seen.left > 0, JSON.stringify(seen));
});

test("a pair the tide brings to the edge of close does not hold the time where the swarm rounds the orbit back off that edge", () => {
  const star = 0.2 * SUN_MASS;
  const end = 5e6 * YEAR;
  const [inner, mass] = [1.07 * AU, 0.53 * EARTH_MASS];
  const isApart = (orbit: number) =>
    crossingOf(planetOf(0.02 * EARTH_MASS, inner), planetOf(mass, orbit), star) > 0;
  let [close, apart] = [inner, 1.5 * inner];
  for (let halving = 0; halving < 60; halving++) {
    const middle = (close + apart) / 2;
    [close, apart] = isApart(middle) ? [close, middle] : [middle, apart];
  }
  const orbit = apart * (1 + 1e-13);
  const none = { mass: 0, energy: 0, momentum: 0, bands: [] };
  const eaten = { meals: [], sprung: [], growths: new Map(), belts: [], eaten: 0, work: 0 };
  const known = new Map([inner, orbit].map((before, id) => [id, before]));
  let [feeds, reached] = [0, 0];
  const feeding: Feeding = {
    next: (time) => 1.05 * time,
    feed: (planets, until) => {
      [feeds, reached] = [feeds + 1, until];
      assert.ok(feeds < 1000, `the time stands at ${until / YEAR} years`);
      for (const planet of planets) {
        const before = known.get(planet.id) ?? 0;
        planet.orbit = Math.abs(planet.orbit / before - 1) < 1e-12 ? before : planet.orbit;
        known.set(planet.id, planet.orbit);
      }
      return [];
    },
    tell: () => {},
    joined: () => {},
    moved: () => {},
    told: () => ({ ...eaten, left: none, thrown: none, ground: none }),
  };
  encountersOf(
    {
      bodies: [
        rocky(0.02 * EARTH_MASS, inner),
        { ...rocky(mass, orbit), stretch: 0.988, tilt: 0.45 },
      ],
      end,
    },
    {
      star,
      age: 2 * end,
      luck: 1,
      surfaceAt: () => 0.2 * SUN_RADIUS,
      track: trackOf(star, null, 0),
      feeding,
    },
  );
  assert.equal(reached, 2 * end);
});

const grownBy = (hour: number, grow: (planet: Planet) => void): Feeding => {
  const none = { mass: 0, energy: 0, momentum: 0, bands: [] };
  const eaten = { meals: [], sprung: [], growths: new Map(), belts: [], eaten: 0, work: 0 };
  let isFed = false;
  return {
    next: (time) => (time < hour ? hour : Number.POSITIVE_INFINITY),
    feed: (planets, until) => {
      if (until >= hour && !isFed) {
        isFed = true;
        planets.forEach(grow);
      }
      return [];
    },
    tell: () => {},
    joined: () => {},
    moved: () => {},
    told: () => ({ ...eaten, left: none, thrown: none, ground: none }),
  };
};

test("a pair that waits and grows until it is close meets at that hour, and the others beside it meet in their own time", () => {
  const hour = 1000 * YEAR;
  for (const ratio of [1.08, 1.1]) {
    const [apart, along] = [(2 * (ratio - 1)) / (ratio + 1), Real.log(ratio)];
    const metAt = (place: number, luck: number) => {
      const reach = apart + place * (along - apart);
      const grown = 1.5 * SUN_MASS * Real.pow(reach / (2 * Math.sqrt(3)), 3);
      const near = [0, 1, 2, 3].map((at) => rocky(EARTH_MASS, ratio ** at * AU));
      const far = [5, 5.05].map((orbit) => ({
        ...rocky(EARTH_MASS, orbit * AU),
        stretch: 0.05,
        tilt: 0.025,
      }));
      const { encounters } = encountersOf(
        { bodies: [...near, ...far], end: 0 },
        {
          star: SUN_MASS,
          age: 1e8 * YEAR,
          luck,
          surfaceAt: () => SUN_RADIUS,
          feeding: grownBy(hour, (planet) => {
            planet.solids = planet.id < 2 ? grown : planet.solids;
          }),
        },
      );
      return [
        [0, 1, 2, 3],
        [4, 5],
      ].map(
        (ids) =>
          (encounters.find(({ bodies }) => bodies.some((id) => ids.includes(id)))?.time ??
            Number.NaN) / YEAR,
      );
    };
    for (const luck of [1, 2]) {
      const [beyond, others] = metAt(1.02, luck);
      for (const place of [0, 0.5]) {
        const [met, away] = metAt(place, luck);
        assert.ok(met >= 1000 && met < 1300, `${ratio} ${luck}: ${met} years`);
        assert.ok(beyond >= 1000 && beyond < 1300, `${ratio} ${luck}: ${beyond} years past it`);
        within(away, others, 1.001, `${ratio} ${luck}: the pair far off`);
      }
    }
  }
});

test("an Earth stretched to a half round a tenth of a Sun is round within a million years at 0.01 AU and a hundred at 0.02, and at 0.05 still stretched after a billion, as Driscoll and Barnes find", () => {
  const star = 0.1 * SUN_MASS;
  const leftAt = (orbit: number, years: number) => {
    const planet = { ...rocky(EARTH_MASS, orbit * AU), stretch: 0.5, id: 0, tilt: 0 };
    const own = roundedBy(planet, star, 0);
    assert.ok(own !== null);
    const { orbit: wide, stretch } = own.at(years * YEAR);
    assert.ok(Math.abs((wide * (1 - stretch ** 2)) / (orbit * AU * 0.75) - 1) < 1e-9);
    return stretch;
  };
  assert.ok(leftAt(0.01, 1e6) < 1e-2, `${leftAt(0.01, 1e6)}`);
  assert.ok(leftAt(0.02, 1e8) < 1e-2, `${leftAt(0.02, 1e8)}`);
  assert.ok(leftAt(0.02, 1e5) > 0.4, `${leftAt(0.02, 1e5)}`);
  assert.ok(leftAt(0.05, 1e9) > 1e-2, `${leftAt(0.05, 1e9)}`);
});

test("three whose paths meet strike each other at once near the star, where they pass at more than their escape speed, and pass first at 1 AU", () => {
  const gap = 0.14;
  const firstsAt = (orbit: number) => {
    const bodies = [1, 1 + gap, (1 + gap) * 1.37].map((far) => ({
      ...rocky(EARTH_MASS, far * orbit * AU),
      stretch: 0.6 * gap,
      tilt: 0.3 * gap,
    }));
    const firsts = runsOf(100, () => bodies).map(({ encounters }) => encounters[0]);
    return mean(firsts.map(({ joined }) => joined.length));
  };
  const [near, far] = [firstsAt(0.015), firstsAt(1)];
  assert.ok(near > 0.6 && far < 0.2, `${near} near the star and ${far} at 1 AU`);
});

test("planets their own tides round before their paths cross do not cross but in one draw of five at most, and do where no tide acts", () => {
  const bodies = [0.012, 0.01464, 0.01786, 0.02179].map((orbit) => ({
    ...rocky(EARTH_MASS, orbit * AU),
    stretch: 0.04,
  }));
  const forming = { bodies, end: 5e6 * YEAR };
  const setup = { star: SUN_MASS, age: AGE, surfaceAt: () => SUN_RADIUS };
  const track = trackOf(SUN_MASS, null, 0);
  let calmed = 0;
  for (let luck = 1; luck <= 10; luck++) {
    assert.ok(encountersOf(forming, { ...setup, luck }).encounters.length > 0);
    const calm = encountersOf(forming, { ...setup, luck, track });
    calmed += calm.encounters.length === 0 ? 1 : 0;
    assert.ok(calm.bodies.every(({ stretch }) => stretch < 1e-3));
  }
  assert.ok(calmed >= 8, `${calmed} of 10`);
});

const CLEARED = [
  { mass: 9.55e-4, seats: "inner between", periods: 1e5, gone: 222 },
  { mass: 9.55e-4, seats: "inner between", periods: 1e6, gone: 258 },
  { mass: 2.86e-4, seats: "inner between", periods: 1e5, gone: 108 },
  { mass: 2.86e-4, seats: "between", periods: 1e6, gone: 152 },
  { mass: 2.86e-3, seats: "inner", periods: 1e5, gone: 99 },
  { mass: 2.86e-3, seats: "inner", periods: 1e6, gone: 106 },
  { mass: 9.55e-4, seats: "outer far", periods: 1e6, gone: 328 },
  { mass: 2.86e-4, seats: "outer far", periods: 1e6, gone: 309 },
  { mass: 2.86e-3, seats: "outer further", periods: 1e6, gone: 322 },
  { mass: 9.55e-4, seats: "near", periods: 1e6, gone: 77, oval: 0.1 },
  { mass: 9.55e-4, seats: "off", periods: 1e6, gone: 94, oval: 0.1 },
];
const DEPTHS = [3, 2.5, 2.25, 2, 1.75, 1.5, 1.25, 1, 0.5, 0, -1, -2];
const SEATS: Record<string, { orbits: number[]; short: number[] }> = {
  inner: { orbits: [0.45, 0.55, 0.65, 0.75], short: DEPTHS },
  between: { orbits: [0.6, 0.7, 0.8, 0.85], short: [2.25, 2, 1.5, 1, 0.5, 0, -1] },
  outer: { orbits: [1.35, 1.7, 2.1], short: DEPTHS },
  far: { orbits: [1.35, 1.5, 1.7, 2.1, 3], short: [3.5, 4, 5, 6, 7, 8] },
  further: { orbits: [1.5, 1.7, 2.1, 3], short: [3.5, 4, 5, 6, 7, 8] },
  near: { orbits: [0.55, 0.65, 0.75], short: [2.5, 2, 1.5, 1, 0, -1] },
  off: { orbits: [1.7, 2.1], short: [2.5, 2, 1.5, 1, 0, -1] },
};

test("bodies beside one giant, round or stretched by a tenth, eight a seat followed for a million of its periods, leave as often as the reach and the wait of a giant give, within half as much again", () => {
  const random = createRandom(17);
  const turn = 2 * Math.PI * Math.sqrt(AU ** 3 / (GRAVITY * SUN_MASS));
  for (const { mass, seats, periods, gone, oval = 0 } of CLEARED) {
    const hill = Math.cbrt(mass / 3);
    const one = { ...planetOf(mass * SUN_MASS, AU), stretch: oval };
    let given = 0;
    for (const { orbits, short } of seats.split(" ").map((name) => SEATS[name])) {
      for (const orbit of orbits) {
        for (const depth of short) {
          const stretch =
            orbit < 1
              ? (1 - oval - depth * hill) / orbit - 1
              : 1 - (1 + oval + depth * hill) / orbit;
          const body = { ...planetOf(0, orbit * AU), stretch };
          if (stretch < 0 || stretch >= 0.95 || !reachedOf(one, body, SUN_MASS)) {
            continue;
          }
          const waits = Array.from({ length: 80 }, () => clearingOf(one, body, SUN_MASS, random));
          given += waits.filter((wait) => wait < periods * turn).length / 10;
        }
      }
    }
    within(given, gone, 1.5, `${mass} ${seats} by ${periods}`);
  }
});

test("Jupiter stirs an embryo 2.4 Hill radii from it in its own time, throwing most out, and never one 3.2 from it", () => {
  const hill = Math.cbrt(JUPITER_MASS / (3 * SUN_MASS));
  const turn = 2 * Math.PI * Math.sqrt((5 * AU) ** 3 / (GRAVITY * SUN_MASS));
  for (const reach of [-3.2, -2.4, 2.4, 3.2]) {
    const runs = runsOf(100, () =>
      [giant(JUPITER_MASS, 5 * AU), rocky(0.05 * EARTH_MASS, 5 * AU * (1 + reach * hill))].sort(
        (one, two) => one.orbit - two.orbit,
      ),
    );
    const stirs = runs.flatMap(({ encounters }) => encounters.slice(0, 1));
    if (Math.abs(reach) > 3) {
      assert.equal(stirs.length, 0, `${reach}`);
      continue;
    }
    balanced(runs);
    assert.equal(stirs.length, runs.length, `${reach}`);
    const middle = median(stirs.map(({ time }) => time / turn));
    assert.ok(middle > 1e2 && middle < 1e6, `${reach}: ${middle} periods`);
    assert.ok(runs.filter(({ ejected }) => ejected.length === 1).length > 0.5 * runs.length);
  }
});

test("the planets of the Sun and the middle of its belt stand out of reach of Jupiter and Saturn", () => {
  const places = [
    [0.387, 0.206],
    [0.723, 0.007],
    [1, 0.017],
    [1.524, 0.093],
    [2.77, 0.079],
    [3.14, 0.117],
    [19.19, 0.047],
    [30.07, 0.009],
  ];
  const giants = [
    { ...planetOf(JUPITER_MASS, 5.203 * AU), stretch: 0.048 },
    { ...planetOf(SATURN_MASS, 9.537 * AU), stretch: 0.054 },
  ];
  for (const [orbit, stretch] of places) {
    const body = { ...planetOf(EARTH_MASS, orbit * AU), stretch };
    assert.ok(!giants.some((one) => reachedOf(one, body, SUN_MASS)), `${orbit} AU`);
  }
});

test("a body thrown out leaves Jupiter and Saturn the stretch Morbidelli and others 2009 find at 1 to 15 Earths, within twice", () => {
  const table = [
    { thrown: 1, jupiter: [4.41, 1.34, 0.475, 8.97], saturn: [5.92, 3.17, 8.91, 8.56] },
    { thrown: 5, jupiter: [5.23, 15, 7.78, 7.49], saturn: [85.3, 57.3, 12, 20.2] },
    { thrown: 10, jupiter: [38, 22.5, 11, 66], saturn: [88.5, 15.1, 32.8, 28.7] },
    { thrown: 15, jupiter: [32.3, 20.3, 20.4, 14.8], saturn: [41, 28.9, 80.9, 152.1] },
  ];
  const seats = [6.4, 6.5, 7.9, 9.9];
  const found = table.map(({ thrown }) => {
    let at = 0;
    const runs = runsOf(100, () =>
      [
        giant(JUPITER_MASS, 5.4 * AU),
        giant(SATURN_MASS, 8.9 * AU),
        rocky(thrown * EARTH_MASS, seats[at++ % seats.length] * AU),
      ].sort((one, two) => one.orbit - two.orbit),
    ).filter(
      ({ bodies, ejected }) =>
        ejected.length === 1 && bodies.filter(({ gas }) => gas > 0).length === 2,
    );
    assert.ok(runs.length > 50, `${runs.length} runs throw ${thrown} Earths out`);
    balanced(runs);
    const modes = runs.map(({ bodies }) => {
      const { frequencies, modes } = secularOf(
        bodies.filter(({ gas }) => gas > 0),
        SUN_MASS,
        [0, 0],
      );
      const [slow, fast] = frequencies[0] < frequencies[1] ? modes : modes.toReversed();
      return [Math.hypot(...slow[0]), Math.hypot(...fast[1])];
    });
    return [0, 1].map((which) => mean(modes.map((mode) => mode[which])));
  });
  for (const [which, name] of (["jupiter", "saturn"] as const).entries()) {
    within(
      mean(found.map((mode) => mode[which])) * 1000,
      mean(table.map((row) => mean(row[name]))),
      2,
      `the mode of ${name}, thousandths`,
    );
  }
});

test("two giants inside Gladman's limit end as Ford and Rasio 2008 find, within twice", () => {
  const table = [
    { light: 0.2, stretch: 0.202, orbit: 0.933 },
    { light: 0.3, stretch: 0.333, orbit: 0.828 },
    { light: 0.5, stretch: 0.624, orbit: 0.573 },
  ];
  for (const { light, stretch, orbit } of table) {
    const total = 0.006 * SUN_MASS;
    const runs = runsOf(
      24,
      (random) => [
        giant((1 - light) * total, AU),
        giant(light * total, AU * (1 + 2.4 * Math.cbrt(0.006) * (0.9 + 0.1 * random.next()))),
      ],
      2e5,
    );
    const thrown = runs.filter(({ ejected }) => ejected.length === 1);
    assert.ok(thrown.length > 0.9 * runs.length, "one of two is thrown out");
    const left = thrown.map(({ bodies }) => bodies[0]);
    within(mean(left.map((planet) => planet.stretch)), stretch, 2, `stretch at ${light}`);
    within(mean(left.map((planet) => planet.orbit / AU)), orbit, 2, `orbit at ${light}`);
  }
});

test("of two giants alone on paths that cross one goes within a thousand turns in each of a hundred lucks, and Jupiter and Saturn, or two caught in resonance within 2√3 Hill radii, keep their orbits: pair-test.md", () => {
  const turn = 2.576 ** 1.5 * YEAR;
  const inner = { ...giant(477 * EARTH_MASS, 1.46 * AU), stretch: 0.852, tilt: 0.395 };
  const crossing = runsOf(100, () => [inner, giant(642 * EARTH_MASS, 2.576 * AU)], 1e4);
  for (const { bodies, encounters } of crossing) {
    assert.ok(bodies.length === 1 && encounters[0].time < 1000 * turn);
  }
  const heavy = giant(12 * JUPITER_MASS, 12 * AU);
  const beside = giant(2.4 * JUPITER_MASS, 18.1 * AU);
  const caught = { ...heavy, outer: { fast: 2, slow: 1 } };
  const sun = [
    { ...giant(JUPITER_MASS, 5.203 * AU), stretch: 0.048 },
    { ...giant(SATURN_MASS, 9.537 * AU), stretch: 0.054 },
  ];
  for (const stays of [sun, [caught, beside]]) {
    for (const { bodies, encounters } of runsOf(100, () => stays)) {
      assert.equal(encounters.length, 0);
      assert.deepEqual(
        bodies.map(({ orbit }) => orbit),
        stays.map(({ orbit }) => orbit),
      );
    }
  }
  assert.ok(runsOf(1, () => [heavy, beside], 1e4)[0].encounters.length > 0);
});

test("three giants end as Chatterjee and others 2008 and Petrovich and others 2014 find, within twice, and merge within three times as often", () => {
  const chatterjee = runsOf(
    24,
    (random) => {
      const masses = [0, 1, 2].map(() => (0.4 + 0.8 * random.next()) * JUPITER_MASS);
      const orbits = [3 * AU];
      for (const mass of masses.slice(0, 2)) {
        orbits.push(orbits[orbits.length - 1] * (1 + 4.4 * Math.cbrt(mass / (3 * SUN_MASS))));
      }
      return masses.map((mass, index) => giant(mass, orbits[index]));
    },
    2e5,
  );
  const crossed = chatterjee.filter(({ encounters }) => encounters.length > 0);
  assert.equal(crossed.length, chatterjee.length);
  within(
    median(crossed.flatMap(({ bodies }) => bodies.map(({ stretch }) => stretch))),
    0.38,
    2,
    "median stretch of survivors",
  );
  within(
    crossed.filter(({ ejected }) => ejected.some((planet) => massOf(planet) > 0.1 * JUPITER_MASS))
      .length / crossed.length,
    1,
    2,
    "systems that throw a giant out",
  );
  const petrovich = runsOf(
    96,
    (random) => {
      const orbits = [0, 1, 2]
        .map(() => 2.5 * AU * 3 ** random.next())
        .sort((one, two) => one - two);
      return orbits.map((orbit) => giant(JUPITER_MASS, orbit));
    },
    1e5,
  );
  const active = petrovich.filter(({ encounters }) => encounters.length > 0);
  within(
    active.filter(({ encounters }) => encounters.some(({ joined }) => joined.length > 0)).length /
      active.length,
    0.2,
    3,
    "active systems with a merger, their set 3pl-a2",
  );
  within(
    median(active.flatMap(({ bodies }) => bodies.map(({ stretch }) => stretch))),
    0.44,
    2,
    "median stretch of active survivors, their table 3",
  );
});

const arcseconds = (rate: number) => (rate * YEAR * 180 * 3600) / Math.PI;

const turnsOf = (rates: number[][], bodies: Planet[]) =>
  modesOf(
    rates,
    bodies.map((body) => massOf(body) * Math.sqrt(body.orbit)),
  ).values;

test("the five moons of Uranus turn as slowly as Malhotra and others 1989 find with and without their near-resonances", () => {
  const uranus = 5.784184e15 / GRAVITY;
  const [wide, second, fourth] = [2.62e7, 3.345e-3, -3.21e-5];
  const moons = [
    [0.1, 129775],
    [1.8, 190822],
    [1.1, 265832],
    [3.2, 436035],
    [3.4, 583117],
  ].map(([mass, orbit]) => planetOf(mass * 1e-5 * uranus, orbit * 1000));
  const [orbits, masses] = [moons.map(({ orbit }) => orbit), moons.map(massOf)];
  const degreesOf = (rates: number[][]) => {
    for (const [index, orbit] of orbits.entries()) {
      const near = wide / orbit;
      rates[index][index] +=
        Math.sqrt((GRAVITY * uranus) / orbit ** 3) *
        (1.5 * second * near ** 2 + ((63 / 8) * second ** 2 - (15 / 4) * fourth) * near ** 4);
    }
    return turnsOf(rates, moons).map((rate) => (rate * YEAR * 180) / Math.PI);
  };
  const classical = degreesOf(ratesOf(orbits, masses, uranus));
  const nearing = degreesOf(nearedOf(orbits, masses, uranus));
  [20.589, 5.965, 2.856, 1.608, 0.352].forEach((rate, at) => {
    within(classical[at], rate, 1.002, `their table 3, classical, mode ${at + 1}`);
  });
  [20.299, 6, 2.909, 1.924, 0.367].forEach((rate, at) => {
    within(nearing[at], rate, 1.03, `their table 3, integrated, mode ${at + 1}`);
  });
});

test("two light giants on either side of 2:1 turn as their integrated paths do, and at 2:1 itself as if it were not there", () => {
  const mass = 1e-4 * SUN_MASS;
  const pairOf = (ratio: number) => [planetOf(mass, AU), planetOf(mass, ratio ** (2 / 3) * AU)];
  const turning = (ratio: number, ratesAt: typeof ratesOf) => {
    const pair = pairOf(ratio);
    const orbits = pair.map(({ orbit }) => orbit);
    return turnsOf(ratesAt(orbits, [mass, mass], SUN_MASS), pair)
      .map(arcseconds)
      .sort((one, two) => two - one);
  };
  for (const [ratio, fast, slow] of [
    [2.061, 113.6, 16.87],
    [2.121, 84.75, 13.78],
    [1.9311, 147.9, 19.15],
    [1.7509, 184.7, 19.85],
  ]) {
    const [quick, late] = turning(ratio, nearedOf);
    within(quick, fast, 1.05, `the fast mode at ${ratio}, integrated here`);
    within(late, slow, 1.05, `the slow mode at ${ratio}, integrated here`);
  }
  const [near, far] = [turning(2 + 1e-9, nearedOf), turning(2 + 1e-9, ratesOf)];
  within(near[0], far[0], 1.1, "the fast mode at 2:1");
  within(near[1], far[1], 1.1, "the slow mode at 2:1");
});

test("the four giants of the Sun precess at the lowest-order secular rates Minton and Malhotra 2011 give, within 1 percent", () => {
  const giants = (["Jupiter", "Saturn", "Uranus", "Neptune"] as const).map((name) => {
    const { earths, path } = RUNS.R0.bodies[name];
    assert.ok(path.around === "Sun");
    return { ...planetOf(earths * EARTH_MASS, path.reach * AU), stretch: 0.05 };
  });
  const slowOf = (planets: Planet[]) =>
    turnsOf(
      ratesOf(
        planets.map(({ orbit }) => orbit),
        planets.map(massOf),
        SUN_MASS,
      ),
      planets,
    );
  const four = slowOf(giants).map(arcseconds);
  within(four[0], 3.7, 1.01, "g5");
  within(four[1], 22.3, 1.01, "g6");
  const two = giants.slice(0, 2);
  const [slow, fast] = slowOf(two);
  const motions = two.map(({ orbit }) => Math.sqrt((GRAVITY * SUN_MASS) / orbit ** 3));
  const ratio = two[0].orbit / two[1].orbit;
  const [first, second] = laplaceOf(ratio);
  const [inner, outer] = two.map(massOf);
  const matrix = [
    [
      (motions[0] / 4) * (outer / SUN_MASS) * ratio ** 2 * first,
      -(motions[0] / 4) * (outer / SUN_MASS) * ratio ** 2 * second,
    ],
    [
      -(motions[1] / 4) * (inner / SUN_MASS) * ratio * second,
      (motions[1] / 4) * (inner / SUN_MASS) * ratio * first,
    ],
  ];
  const half = (matrix[0][0] + matrix[1][1]) / 2;
  const root = Math.sqrt(half ** 2 - (matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0]));
  within(slow, half - root, 1.01, "two-planet g5 against the closed form");
  within(fast, half + root, 1.01, "two-planet g6 against the closed form");
  const lone = secularOf([{ ...giants[0], stretch: 0.3 }], SUN_MASS, [0]);
  const orbit = 0.5 * AU;
  const [one, three] = laplaceOf(orbit / giants[0].orbit);
  within(
    forcedOf(lone, orbit, SUN_MASS),
    (three / one) * 0.3,
    1.0001,
    "one giant forces b2/b1 of its stretch",
  );
});

test("Jupiter and Saturn as they are take a small body from the lanes at 0.64 and 1.87 AU into the Sun, round ones from nowhere, and a body its neighbours turn faster than the giants stays", () => {
  const degree = Math.PI / 180;
  const stretched = [
    { ...giant(JUPITER_MASS, 5.203 * AU), stretch: 0.0489, apse: 14.75 * degree },
    { ...giant(SATURN_MASS, 9.537 * AU), stretch: 0.0565, apse: 92.4 * degree },
  ];
  const round = stretched.map(({ apse, ...body }) => ({ ...body, stretch: 0 }));
  const fallenAt = (orbit: number, giants: Grown["bodies"], neighbours: Grown["bodies"] = []) =>
    encountersOf(
      { bodies: [rocky(1e-6 * EARTH_MASS, orbit * AU), ...neighbours, ...giants], end: 0 },
      { star: SUN_MASS, age: 1e4 * YEAR, luck: 1, surfaceAt: () => SUN_RADIUS },
    ).fallen.length;
  const orbits = [0.4, 0.64, 1, 1.4, 1.7, 1.87, 2, 2.5];
  assert.deepEqual(
    orbits.map((orbit) => fallenAt(orbit, stretched)),
    [0, 1, 0, 0, 0, 1, 0, 0],
  );
  assert.ok(orbits.every((orbit) => fallenAt(orbit, round) === 0));
  const beside = [0.45, 0.85].map((orbit) => rocky(EARTH_MASS, orbit * AU));
  assert.equal(fallenAt(0.64, stretched, beside), 0);
  const slow = [1.3, 2.6].map((orbit) => rocky(0.1 * EARTH_MASS, orbit * AU));
  assert.equal(fallenAt(1.87, stretched, slow), 1);
});

test("the rate a neighbour turns an orbit at is the sum over its ring, for any distance", () => {
  for (const ratio of [0.001, 0.03, 0.2, 0.5, 0.8, 0.9]) {
    within(turningOf(ratio), laplaceOf(ratio)[0], 1 + 1e-12, `at ${ratio}`);
  }
});

test("small bodies inside three crossing Jupiters stay at least as often as Matsumura and others 2013 find, the path not read", (context) => {
  const runs = runsOf(
    24,
    () =>
      [
        ...[3.8, 5, 6.5].map((orbit) => giant(JUPITER_MASS, orbit * AU)),
        ...Array.from({ length: 11 }, (_, index) =>
          rocky(1e-4 * EARTH_MASS, 0.1 * AU * 30 ** (index / 10)),
        ),
      ].sort((one, two) => one.orbit - two.orbit),
    2e5,
  );
  balanced(runs);
  const small = (planet: Planet) => massOf(planet) < EARTH_MASS;
  const all = 11 * runs.length;
  const share = (pick: (run: Encounters) => Planet[]) =>
    runs.reduce((sum, run) => sum + pick(run).filter(small).length, 0) / all;
  const [stay, thrown, star] = [
    share(({ bodies }) => bodies),
    share(({ ejected }) => ejected),
    share(({ fallen }) => fallen),
  ];
  context.diagnostic(
    `stay ${stay.toFixed(3)}, thrown out ${thrown.toFixed(3)}, into the star ${star.toFixed(3)}, merged ${(1 - stay - thrown - star).toFixed(3)}`,
  );
  assert.ok(stay >= 0.325 && stay < 1, `stay ${stay}`);
});

test("moons stay with a scattered planet as Hong and others 2018 find by their distance", () => {
  const reaches = [0.01, 0.02, 0.04, 0.08, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35];
  within(mean(reaches.map(keptOf)), 0.17, 1.1, "their table 1: 17 percent kept");
  assert.ok(keptOf(0.005) >= keptOf(0.04) && keptOf(0.04) > keptOf(0.2));
});
