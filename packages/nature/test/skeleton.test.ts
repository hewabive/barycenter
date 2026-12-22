import assert from "node:assert/strict";
import { test } from "node:test";
import { EARTH_OCEAN } from "../src/carbon.ts";
import {
  BANDS,
  CUTS,
  gatheredBy,
  linksOf,
  ROW_CUTS,
  ROW_DEGREES,
  ROW_LINKS,
  ROW_WEIGHTS,
  ROWS,
  WEIGHTS,
} from "../src/grid.ts";
import {
  CONTINENT_RATIO,
  CONTINENTS,
  type Continent,
  continentsOf,
  createRandom,
  EARTH_CONTINENTS,
  EARTH_MASS,
  EARTH_RADIUS,
  HEIGHT_SHARES,
  type Laid,
  LOW_DEGREES,
  lensOf,
  lowOf,
  skeletonOf,
  spreadOf,
  type Vector,
  YEAR,
} from "../src/index.ts";
import { pouredOf } from "../src/pour.ts";
import { EARTH_BED, EARTH_LAND_ROWS } from "../src/skeleton.ts";

const MEGAYEAR = 1e6 * YEAR;
const FASTEST = 10;
const CONTINENT_SPEED = 3.18;
const SPEED_WITHIN = 2;
const CYCLE = [400, 800];
const CYCLE_MOST_OFTEN = 600;
const CYCLE_WITHIN = 100;
const TENURE = [100, 300];
const GATHERED = 0.75;
const BRIEF = 50;
const SPAN = 4500;
const EARTH_LAND = 0.29;
const CHECK_BANDS = 18;
const CHECK_CUTS = Array.from(
  { length: CHECK_BANDS + 1 },
  (_, cut) => -1 + (2 * cut) / CHECK_BANDS,
);
const TROPICAL_BANDS = [6, 12];
const CHECK_LINKS = linksOf(ROW_CUTS, CHECK_CUTS);
const checkedOf = (rows: ArrayLike<number>) => gatheredBy(CHECK_LINKS, rows);
const EARTH_BANDS = checkedOf(EARTH_LAND_ROWS);
const LAND_WITHIN = 1e-3;
const BED_WITHIN = 4e-3;
const EARTH_CONTINENT_SHARES = [0.337, 0.198, 0.14, 0.12, 0.093, 0.051];
const RANK_WITHIN = [0.01, 0.99];
const PHANEROZOIC = { tropics: 0.155, wetBelts: 0.135, polar: 0.179, latitude: 36.4 };
const PHANEROZOIC_WINDOW = 500;
const WINDOW_STEP = 100;
const BELT = 10;
const MEANS_WITHIN = [0.05, 0.95];
const SIZE_WITHIN = 0.2;
const LOW_MEASURED = { Mercury: 0.481, Moon: 0.655, Venus: 0.342, Mars: 0.757 };

const laidAt = (given: Partial<Laid>): Laid => ({
  mass: EARTH_MASS,
  radius: EARTH_RADIUS,
  water: 0,
  flooded: 0,
  blended: false,
  plates: false,
  continents: EARTH_CONTINENTS,
  piped: 0,
  roof: null,
  ...given,
});

const PLATED = laidAt({ plates: true, flooded: 0.7, water: 1.4e21 });
const KINDS: [string, Laid][] = [
  ["plates", PLATED],
  [
    "plates, a narrow crust",
    laidAt({ plates: true, flooded: 0.9, water: 1.4e21, continents: 0.1 }),
  ],
  ["plates, a wide crust", laidAt({ plates: true, flooded: 0.3, water: 1.4e21, continents: 0.8 })],
  ["lid", laidAt({})],
  ["lid with melt", laidAt({ piped: 0.6 })],
  ["ice", laidAt({ water: 1e22, radius: 1.5e6, mass: 1.2e23 })],
  ["shell", laidAt({ water: 1e22, radius: 1.5e6, mass: 1.2e23, roof: 2e4 })],
  ["sea", laidAt({ water: 1e23, flooded: 1 })],
];
const POLES: Vector[] = [
  { x: 0, y: 0, z: 1 },
  { x: 1, y: 0, z: 0 },
  { x: 0.6, y: -0.48, z: 0.64 },
];

const lattice = (count: number): Vector[] =>
  Array.from({ length: count }, (_, at) => {
    const z = 1 - (2 * at + 1) / count;
    const turn = at * Math.PI * (3 - Math.sqrt(5));
    const across = Math.sqrt(1 - z * z);
    return { x: across * Math.cos(turn), y: across * Math.sin(turn), z };
  });

const apart = (first: Vector, second: Vector) =>
  Math.acos(
    Math.max(-1, Math.min(1, first.x * second.x + first.y * second.y + first.z * second.z)),
  );

const speedOf = (from: Vector, to: Vector, megayears: number) =>
  (100 * apart(from, to) * EARTH_RADIUS) / (megayears * 1e6);

const gatheredShare = (continents: Continent[]): number => {
  const group = continents.map((_, at) => at);
  const root = (at: number): number => (group[at] === at ? at : root(group[at]));
  for (let first = 0; first < continents.length; first++) {
    for (let second = first + 1; second < continents.length; second++) {
      const touch = continents[first].reach + continents[second].reach + Math.PI / 180;
      if (apart(continents[first].at, continents[second].at) <= touch) {
        group[root(first)] = root(second);
      }
    }
  }
  const held = new Map<number, number>();
  continents.forEach((continent, at) => {
    held.set(root(at), (held.get(root(at)) ?? 0) + continent.share);
  });
  const whole = continents.reduce((sum, continent) => sum + continent.share, 0);
  return Math.max(...held.values()) / whole;
};

const meanOf = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;

const rankOf = (values: number[], value: number) =>
  values.filter((one) => one < value).length / values.length;

test("the curve of every band adds up by area to the curve of the whole body at every height", () => {
  for (const [name, laid] of KINDS) {
    for (const pole of POLES) {
      for (const age of [0, 137, 1234, 4567]) {
        const { heights, above } = skeletonOf(laid, 11, age * MEGAYEAR, pole);
        assert.equal(above.length, BANDS);
        HEIGHT_SHARES.forEach((share, at) => {
          const whole = above.reduce((sum, band, index) => sum + band[at] * WEIGHTS[index], 0);
          assert.ok(Math.abs(whole - share) < 1e-12, `${name} at ${share}: ${whole}`);
        });
        for (const band of above) {
          assert.equal(band.length, heights.length);
          assert.ok(band[0] >= 0 && band[band.length - 1] <= 1 + 1e-12, name);
          for (let at = 1; at < band.length; at++) {
            assert.ok(band[at] >= band[at - 1] - 1e-12, `${name} falls at ${at}`);
          }
        }
      }
    }
  }
});

test("ice, a shell and a sea keep every band on the curve of the whole body", () => {
  for (const [name, laid] of KINDS.filter(([kind]) => ["ice", "shell", "sea"].includes(kind))) {
    const { above, crust, continents } = skeletonOf(laid, 5, 3000 * MEGAYEAR);
    assert.ok(
      above.every((band) => band.every((share, at) => share === HEIGHT_SHARES[at])),
      name,
    );
    assert.equal(crust, null);
    assert.deepEqual(continents, []);
  }
});

test("the area two caps share is the area the points of both find", () => {
  const points = lattice(200000);
  const random = createRandom(17);
  const one: Vector = { x: 0, y: 0, z: 1 };
  for (let round = 0; round < 60; round++) {
    const [first, second, between] = [0, 0, 0].map(() => Math.PI * random.next());
    const other = { x: Math.sin(between), y: 0, z: Math.cos(between) };
    const found = points.filter(
      (point) => apart(point, one) <= first && apart(point, other) <= second,
    ).length;
    const counted = (4 * Math.PI * found) / points.length;
    assert.ok(
      Math.abs(lensOf(first, second, between) - counted) < 2e-3,
      `${first} ${second} ${between}: ${lensOf(first, second, between)} against ${counted}`,
    );
  }
});

test("the skeleton hangs on the seed and the age alone, read in any order and with any step", () => {
  const ages = Array.from({ length: 40 }, (_, at) => 120 * at + 7);
  const read = (order: number[]) =>
    new Map(order.map((age) => [age, skeletonOf(PLATED, 23, age * MEGAYEAR)]));
  const forward = read(ages);
  const backward = read([...ages].reverse());
  const random = createRandom(3);
  const shuffled = read([...ages].sort(() => random.next() - 0.5));
  const fine = read(
    Array.from({ length: 4800 }, (_, at) => at + 7).filter((age) => ages.includes(age)),
  );
  for (const age of ages) {
    for (const other of [backward, shuffled, fine]) {
      assert.deepEqual(other.get(age), forward.get(age), `${age}`);
    }
  }
  const stepped = (step: number) =>
    Array.from({ length: Math.floor(SPAN / step) + 1 }, (_, at) =>
      continentsOf(23, at * step * MEGAYEAR, EARTH_CONTINENTS),
    );
  const coarse = stepped(150);
  const dense = stepped(1);
  coarse.forEach((continents, at) => {
    assert.deepEqual(dense[at * 150], continents);
  });
  assert.throws(() => continentsOf(23, Number.POSITIVE_INFINITY, EARTH_CONTINENTS), RangeError);
  for (const land of [0.1, 0.3, 0.6]) {
    assert.deepEqual(
      continentsOf(23, 2345 * MEGAYEAR, land).map(({ at }) => at),
      continentsOf(23, 2345 * MEGAYEAR, EARTH_CONTINENTS).map(({ at }) => at),
    );
  }
  assert.notDeepEqual(
    continentsOf(24, 2000 * MEGAYEAR, EARTH_CONTINENTS),
    continentsOf(23, 2000 * MEGAYEAR, EARTH_CONTINENTS),
  );
});

test("a continent moves no faster than plates are known to and about as fast as continents go", () => {
  const speeds: number[] = [];
  for (const seed of [1, 2, 3, 4, 5, 6]) {
    let last = continentsOf(seed, 0, EARTH_CONTINENTS);
    for (let age = 1; age <= SPAN; age++) {
      const now = continentsOf(seed, age * MEGAYEAR, EARTH_CONTINENTS);
      now.forEach((continent, at) => {
        speeds.push(speedOf(last[at].at, continent.at, 1));
      });
      last = now;
    }
  }
  const fastest = speeds.reduce((most, speed) => Math.max(most, speed), 0);
  assert.ok(fastest <= FASTEST, `${fastest} cm/yr`);
  const moving = speeds.filter((speed) => speed > 0.05);
  const mean = meanOf(moving);
  assert.ok(
    mean <= CONTINENT_SPEED * SPEED_WITHIN && mean >= CONTINENT_SPEED / SPEED_WITHIN,
    `${mean} cm/yr`,
  );
  const random = createRandom(41);
  for (let round = 0; round < 400; round++) {
    const age = SPAN * random.next();
    const step = 10 ** (-3 - 3 * random.next());
    const [from, to] = [age, age + step].map((at) =>
      continentsOf(7, at * MEGAYEAR, EARTH_CONTINENTS),
    );
    from.forEach((continent, at) => {
      assert.ok(speedOf(continent.at, to[at].at, step) <= FASTEST, `${age} by ${step}`);
    });
  }
});

test("supercontinents gather every 400 to 800 million years and hold still 100 to 300", () => {
  const gaps: number[] = [];
  const holds: number[] = [];
  for (const seed of [1, 2, 3, 4, 5, 6, 7, 8]) {
    const spans: [number, number][] = [];
    const stills: number[] = [];
    let from: number | null = null;
    let still = 0;
    let last = continentsOf(seed, 0, EARTH_CONTINENTS);
    for (let age = 1; age <= SPAN; age++) {
      const now = continentsOf(seed, age * MEGAYEAR, EARTH_CONTINENTS);
      if (now.every((continent, at) => apart(continent.at, last[at].at) < 1e-12)) {
        still++;
      } else if (still > 0) {
        stills.push(still);
        still = 0;
      }
      last = now;
    }
    holds.push(...stills.slice(1));
    for (let age = 0; age <= SPAN; age += 2) {
      const gathered =
        gatheredShare(continentsOf(seed, age * MEGAYEAR, EARTH_CONTINENTS)) >= GATHERED;
      if (gathered && from === null) {
        from = age;
      }
      if (!gathered && from !== null) {
        const last = spans.at(-1);
        if (last !== undefined && from - last[1] < BRIEF) {
          last[1] = age;
        } else {
          spans.push([from, age]);
        }
        from = null;
      }
    }
    const lasting = spans.filter(([start, end]) => end - start >= BRIEF);
    gaps.push(...lasting.slice(1).map(([start], at) => start - lasting[at][0]));
  }
  const gap = meanOf(gaps);
  assert.ok(Math.abs(gap - CYCLE_MOST_OFTEN) <= CYCLE_WITHIN, `${gap} Myr`);
  const within = gaps.filter((one) => one >= CYCLE[0] - BRIEF && one <= CYCLE[1] + BRIEF);
  assert.ok(within.length >= 0.8 * gaps.length, `${gaps}`);
  const hold = meanOf(holds);
  assert.ok(hold >= TENURE[0] && hold <= TENURE[1], `${hold} Myr`);
});

test("the continents take the sizes of the six of the Earth", () => {
  const shares = continentsOf(1, 0, EARTH_CONTINENTS).map(({ share }) => share / EARTH_CONTINENTS);
  assert.equal(shares.length, CONTINENTS);
  const measured = EARTH_CONTINENT_SHARES.map(
    (share) => share / EARTH_CONTINENT_SHARES.reduce((sum, one) => sum + one, 0),
  );
  shares.forEach((share, at) => {
    assert.ok(
      Math.abs(share / measured[at] - 1) < SIZE_WITHIN,
      `${at}: ${share} against ${measured[at]}`,
    );
  });
  assert.ok(Math.abs(shares[1] / shares[0] - CONTINENT_RATIO) < 1e-12);
});

test("the land of the Earth by band lies within the spread the plated skeleton makes", () => {
  const spreads: number[] = [];
  const polar: number[] = [];
  const tropical: number[] = [];
  for (const seed of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
    for (let age = 0; age <= SPAN; age += 25) {
      const { crust } = skeletonOf(PLATED, seed, age * MEGAYEAR);
      assert.ok(crust !== null && crust.length === ROWS);
      const land = checkedOf(crust).map((share) => (share * EARTH_LAND) / EARTH_CONTINENTS);
      const mean = meanOf(land);
      spreads.push(Math.sqrt(meanOf(land.map((share) => (share - mean) * (share - mean)))));
      polar.push((land[0] + land[CHECK_BANDS - 1]) / 2);
      tropical.push(meanOf(land.slice(...TROPICAL_BANDS)));
    }
  }
  const earthLand = EARTH_LAND_ROWS.reduce((sum, share, row) => sum + share * ROW_WEIGHTS[row], 0);
  assert.ok(Math.abs(earthLand - EARTH_LAND) < LAND_WITHIN, `${earthLand}`);
  const earthMean = meanOf(EARTH_BANDS);
  const earthSpread = Math.sqrt(
    meanOf(EARTH_BANDS.map((share) => (share - earthMean) * (share - earthMean))),
  );
  for (const [name, model, earth] of [
    ["spread", spreads, earthSpread],
    ["polar", polar, (EARTH_BANDS[0] + EARTH_BANDS[CHECK_BANDS - 1]) / 2],
    ["tropical", tropical, meanOf(EARTH_BANDS.slice(...TROPICAL_BANDS))],
  ] as const) {
    const rank = rankOf(model, earth);
    assert.ok(rank >= RANK_WITHIN[0] && rank <= RANK_WITHIN[1], `${name} ranks ${rank}`);
  }
});

test("the Earth given as data holds the land of its rows in each band under its ocean", {
  todo: "the two bands from 80 to 90 degrees south, all land in the data, keep 0.968 of it above the sea, as the bed is laid to the height whose share is 0.2997 for land of 0.290: issue #524, skeleton.md",
}, () => {
  const { lands } = pouredOf(EARTH_OCEAN, EARTH_MASS, EARTH_RADIUS, EARTH_BED);
  assert.ok(lands !== null && lands.length === BANDS);
  const measured = gatheredBy(ROW_LINKS, EARTH_LAND_ROWS);
  lands.forEach((land, band) => {
    assert.ok(
      Math.abs(land - measured[band]) < BED_WITHIN,
      `${band}: ${land} against ${measured[band]}`,
    );
  });
});

test("the bed of the Earth given as data adds up by area to the share of the body above each height", () => {
  const whole = HEIGHT_SHARES.map((_, at) =>
    (EARTH_BED.above ?? []).reduce((sum, band, index) => sum + band[at] * WEIGHTS[index], 0),
  );
  whole.forEach((share, at) => {
    assert.ok(Math.abs(share - HEIGHT_SHARES[at]) < 1e-12, `${HEIGHT_SHARES[at]}: ${share}`);
  });
});

test("over 500 million years the plated skeleton spreads its crust by latitude as the Earth did through the Phanerozoic", () => {
  const belts = 180 / BELT;
  const beltRows = BELT / ROW_DEGREES;
  const middles = Array.from({ length: belts }, (_, belt) => 90 - BELT * belt - BELT / 2);
  const tropics = [8, 9];
  const wetBelts = [4, 13];
  const polar = [0, 1, 2, 15, 16, 17];
  const windows: Record<keyof typeof PHANEROZOIC, number[]> = {
    tropics: [],
    wetBelts: [],
    polar: [],
    latitude: [],
  };
  const per = PHANEROZOIC_WINDOW / BELT;
  for (const seed of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
    const states = Array.from({ length: SPAN / BELT + 1 }, (_, at) => {
      const { crust } = skeletonOf(PLATED, seed, at * BELT * MEGAYEAR);
      assert.ok(crust !== null);
      const areas = Array.from({ length: belts }, (_, belt) => {
        let area = 0;
        for (let row = ROWS - (belt + 1) * beltRows; row < ROWS - belt * beltRows; row++) {
          area += crust[row] * ROW_WEIGHTS[row];
        }
        return area;
      });
      const whole = areas.reduce((sum, area) => sum + area, 0);
      const shareOf = (chosen: number[]) =>
        chosen.reduce((sum, belt) => sum + areas[belt], 0) / whole;
      return {
        tropics: shareOf(tropics),
        wetBelts: shareOf(wetBelts),
        polar: shareOf(polar),
        latitude:
          areas.reduce((sum, area, belt) => sum + area * Math.abs(middles[belt]), 0) / whole,
      };
    });
    for (let start = 0; start + per <= states.length; start += WINDOW_STEP / BELT) {
      const window = states.slice(start, start + per);
      for (const name of Object.keys(PHANEROZOIC) as (keyof typeof PHANEROZOIC)[]) {
        windows[name].push(meanOf(window.map((state) => state[name])));
      }
    }
  }
  for (const [name, earth] of Object.entries(PHANEROZOIC) as [keyof typeof PHANEROZOIC, number][]) {
    const rank = rankOf(windows[name], earth);
    assert.ok(rank >= MEANS_WITHIN[0] && rank <= MEANS_WITHIN[1], `${name} ranks ${rank}`);
  }
});

test("a still lid holds the share of its variance in degrees 1 to 4 that Mercury, the Moon, Venus and Mars show", () => {
  const measured = Object.values(LOW_MEASURED);
  const share = LOW_DEGREES.reduce((sum, one) => sum + one, 0);
  assert.ok(Math.abs(share - meanOf(measured)) < 1e-3);
  assert.ok(share >= Math.min(...measured) && share <= Math.max(...measured));
  const points = lattice(40000);
  for (const seed of [3, 8, 13]) {
    const low = lowOf(seed);
    const values = points.map(low);
    const mean = meanOf(values);
    const variance = meanOf(values.map((value) => (value - mean) * (value - mean)));
    assert.ok(Math.abs(mean) < 0.01, `${mean}`);
    assert.ok(Math.abs(variance / share - 1) < 0.01, `${variance}`);
  }
});

test("the bands of a still lid show its low degrees and stay as they are through time", () => {
  const laid = laidAt({});
  const young = skeletonOf(laid, 9, 10 * MEGAYEAR);
  assert.deepEqual(skeletonOf(laid, 9, 4000 * MEGAYEAR), young);
  assert.notDeepEqual(skeletonOf(laid, 10, 10 * MEGAYEAR).above, young.above);
  const deviation = spreadOf(young.heights).deviation;
  const low = lowOf(9);
  const points = lattice(36000);
  young.above.forEach((band, at) => {
    const inside = points.filter((point) => point.z >= CUTS[at] && point.z < CUTS[at + 1]);
    const fieldMean = meanOf(inside.map(low)) * deviation;
    const bandMean = band
      .slice(1)
      .reduce(
        (sum, share, step) =>
          sum + ((share - band[step]) * (young.heights[step] + young.heights[step + 1])) / 2,
        0,
      );
    assert.ok(Math.abs(bandMean - fieldMean) < 0.1 * deviation, `${at}: ${bandMean} ${fieldMean}`);
  });
});
