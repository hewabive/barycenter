import assert from "node:assert/strict";
import { test } from "node:test";
import { gatheredAt, WITHIN } from "../src/gathering.ts";
import { grownBy, type Joined } from "../src/history.ts";
import { GRAVITY, JUPITER_MASS, YEAR } from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import {
  type Nursery,
  type Raised,
  raisedBy,
  type Satellite,
  type Stream,
} from "../src/satellites.ts";

const MILLION = 1e6 * YEAR;
const JUPITER = { mass: JUPITER_MASS, radius: 7.15e7 };
const SATURN = { mass: 5.683e26, radius: 6.03e7 };
const WEEK = 604800;
const FROST = 160;
const [ICY, DRY] = [0, 1];
const ICE_IN_ICY = 2 / 3;
const RUNS = Array.from({ length: 24 }, (_, run) => run + 1);

interface Planet {
  mass: number;
  radius: number;
}

interface Fed {
  gathering: number;
  steady: number;
  waning?: number;
  waned?: number;
}

interface Make {
  stirring: number;
  dust: number;
  ice: number;
  cavity?: number;
  open?: number;
}

const streamsOf = ({ mass, radius }: Planet, fed: Fed): Stream[] => {
  const { gathering, steady, waning = 1, waned = 0 } = fed;
  const gasAt = (time: number) =>
    (mass / gathering) *
    (Math.min(time, steady) + waning * (1 - Math.exp(-Math.max(0, time - steady) / waning)));
  return Array.from({ length: 201 }, (_, at) => {
    const time = ((steady + waned) * at) / 200;
    return { time: time * MILLION, mass, gas: gasAt(time), reach: 30 * radius };
  });
};

const nurseryOf = (
  planet: Planet,
  fed: Fed,
  { stirring, dust, ice, cavity, open = 0 }: Make,
): Nursery => {
  const streams = streamsOf(planet, fed);
  const rim = { orbit: (cavity ?? 1) * planet.radius, held: cavity !== undefined };
  return {
    streams,
    until: streams[streams.length - 1].time,
    width: planet.radius,
    rimAt: () => rim,
    lamps: { glow: 0, width: planet.radius, open: open ** 4 },
    stirring,
    bands: 2,
    fallingAt: (heat) => (heat <= FROST ? { band: ICY, dust: ice * dust } : { band: DRY, dust }),
  };
};

const meanOf = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;

const middleOf = (values: number[]) =>
  [...values].sort((one, two) => one - two)[Math.floor(values.length / 2)];

const publishedShareOf = (stirring: number, dust: number, gathering: number) => {
  const month = 2 * Math.PI * Math.sqrt((15 * JUPITER.radius) ** 3 / (GRAVITY * JUPITER.mass));
  const slow = ((WEEK / month) * (0.01 / dust) * (gathering / 10)) ** (1 / 9);
  return (2.5e-4 / slow) * ((stirring * dust) / 3e-5) ** (1 / 3);
};

const jovian = (run: number): Raised => {
  const random = createRandom(1000 + run);
  const stirring = 10 ** (random.next() - 3);
  const waning = 3 + 2 * random.next();
  const waned = (0.5 + 0.3 * random.next()) * waning;
  const fed = { gathering: 2, steady: 1, waning, waned };
  return raisedBy(
    nurseryOf(JUPITER, fed, { stirring, dust: 0.01, ice: 3, cavity: 2.25 }),
    createRandom(run),
    undefined,
    1,
  );
};

const saturnian = (run: number): Raised => {
  const random = createRandom(1000 + run);
  const stirring = 10 ** (random.next() - 3);
  const waning = 3 + 2 * random.next();
  const fed = { gathering: 5, steady: 1, waning, waned: 8 * waning };
  return raisedBy(
    nurseryOf(SATURN, fed, { stirring, dust: 0.01, ice: 3 }),
    createRandom(run),
    undefined,
    1,
  );
};

const gatheredIn = ({ growth, joinings }: Pick<Satellite, "growth" | "joinings">): number[] =>
  joinings.reduce(
    (held, { joined }) => {
      const met = gatheredIn(joined);
      return held.map((mass, band) => mass + met[band]);
    },
    growth[growth.length - 1].pebbles,
  );

const shareIn = ({ satellites }: Raised, planet: Planet) =>
  satellites.reduce((sum, { mass }) => sum + mass, 0) / planet.mass;

test("the solids round a planet fed by a steady stream, moons and dust, are the share of it that Canup and Ward give, whatever stirs the disk and however much dust comes: satellites.md", () => {
  for (const [stirring, dust] of [
    [1e-4, 0.01],
    [5e-3, 0.01],
    [5e-2, 0.01],
    [5e-3, 0.002],
  ]) {
    const shares = RUNS.map((run) => {
      const fed = { gathering: 5, steady: 2 + 0.1 * run };
      const nursery = nurseryOf(JUPITER, fed, { stirring, dust, ice: 1 });
      const { brought, lost } = raisedBy(nursery, createRandom(run), undefined, 1);
      return (brought - lost) / JUPITER.mass;
    });
    const ratio = meanOf(shares) / publishedShareOf(stirring, dust, 5);
    assert.ok(ratio > 0.5 && ratio < 2, `${stirring} ${dust}: ${ratio}`);
  }
});

test("every kilogram of dust that comes to a giant's disk is in a moon, in the disk or in the giant: satellites.md", () => {
  for (const run of RUNS) {
    const { brought, lost, adrift, lying, satellites } = jovian(run);
    const kept = satellites.reduce((sum, { mass }) => sum + mass, 0);
    const left = brought - lost - adrift - lying - kept;
    assert.ok(Math.abs(left) < 1e-6 * brought, `${run}: ${left / brought}`);
  }
});

test("a giant whose stream is cut short keeps several large moons, and one whose stream wanes keeps fewer: satellites.md", () => {
  const cut = RUNS.map(jovian);
  const waned = RUNS.map(saturnian);
  const countOf = (raised: Raised[]) => meanOf(raised.map(({ satellites }) => satellites.length));
  assert.ok(countOf(cut) > countOf(waned), `${countOf(cut)} ${countOf(waned)}`);
  for (const [raised, planet] of [
    [cut, JUPITER],
    [waned, SATURN],
  ] as const) {
    const share = middleOf(raised.map((one) => shareIn(one, planet)));
    assert.ok(share > 5e-5 && share < 6e-4, `${share}`);
  }
});

test("moons of a waning stream number, stand apart and weigh as in the runs of Canup and Ward where the disk keeps its heat as theirs does: satellites.md", () => {
  const [counts, spaces, outermost, shares]: number[][] = [[], [], [], []];
  for (const run of RUNS) {
    const random = createRandom(5000 + run);
    const between = (least: number, most: number) => least * (most / least) ** random.next();
    const stirring = 100 * between(1e-6, 5e-4);
    const waning = between(0.2, 1.5);
    const fed = { gathering: 0, steady: 0, waning, waned: 3 + 7 * random.next() };
    const published = 2.5e-4 * ((stirring * 0.01) / 3e-5) ** (1 / 3);
    fed.gathering = (waning * 0.01) / (between(1.7, 10) * published);
    const nursery = nurseryOf(JUPITER, fed, { stirring, dust: 0.01, ice: 1, open: 335 });
    const raised = raisedBy(nursery, createRandom(run), undefined, 1);
    const { satellites } = raised;
    counts.push(satellites.length);
    shares.push(shareIn(raised, JUPITER) / published);
    outermost.push((satellites.at(-1)?.orbit ?? 0) / JUPITER.radius);
    for (const [at, two] of satellites.slice(1).entries()) {
      const one = satellites[at];
      const hill = Math.cbrt((one.mass + two.mass) / (3 * JUPITER.mass));
      spaces.push((2 * (two.orbit - one.orbit)) / (hill * (one.orbit + two.orbit)));
    }
  }
  const [many, apart, far, share] = [counts, spaces, outermost, shares].map(middleOf);
  assert.ok(many >= 2 && many <= 8, `${many} large moons where they have 4`);
  assert.ok(apart > 8.5 && apart < 34, `${apart} Hill radii apart where they have 17`);
  assert.ok(far > 20 && far < 60, `the outermost at ${far} radii`);
  assert.ok(share > 0.5 && share < 2, `${share} of equation 3`);
});

test("the moons of a Jupiter hold more ice the farther out they stand: satellites.md", () => {
  const wetOf = (one: Satellite) => (ICE_IN_ICY * gatheredIn(one)[ICY]) / one.mass;
  const several = RUNS.map(jovian).filter(({ satellites }) => satellites.length > 1);
  const rising = several.filter(
    ({ satellites }) => wetOf(satellites[satellites.length - 1]) >= wetOf(satellites[0]),
  );
  assert.ok(rising.length >= 0.8 * several.length, `${rising.length} of ${several.length}`);
});

test("the moons a giant is left do not hang on the length of the step or the width of a cell: satellites.md", () => {
  const sharesWith = (fineness: { steps: number; cells: number }) =>
    RUNS.map((run) => {
      const fed = { gathering: 5, steady: 1, waning: 1, waned: 5 };
      const nursery = nurseryOf(JUPITER, fed, { stirring: 3e-3, dust: 0.01, ice: 3 });
      return shareIn(raisedBy(nursery, createRandom(run), fineness, 1), JUPITER);
    });
  const usual = meanOf(sharesWith({ steps: 1, cells: 1 }));
  for (const fineness of [
    { steps: 3, cells: 1 },
    { steps: 1, cells: 2 },
  ]) {
    const ratio = meanOf(sharesWith(fineness)) / usual;
    assert.ok(ratio > 0.6 && ratio < 1.6, `${ratio}`);
  }
});

test("the moons a giant is left do not hang on the hour the first seeds are laid: satellites.md", () => {
  const shareFrom = (left: number) =>
    meanOf(
      RUNS.map((run) => {
        const fed = { gathering: 2, steady: 0, waning: 0.25, waned: 2 };
        const make = { stirring: 3e-3, dust: 0.01, ice: 2 };
        return shareIn(
          raisedBy(nurseryOf(JUPITER, fed, make), createRandom(run), undefined, left),
          JUPITER,
        );
      }),
    );
  const ratio = shareFrom(1) / shareFrom(0.3);
  assert.ok(ratio > 0.7 && ratio < 1.4, `${ratio}`);
});

test("a moon is told from its first ten-millionth of its giant to its last kilogram: satellites.md", () => {
  for (const one of RUNS.flatMap((run) => jovian(run).satellites)) {
    const { mass, orbit, growth } = one;
    const last = growth[growth.length - 1];
    const held = gatheredIn(one).reduce((sum, band) => sum + band, 0);
    assert.ok(Math.abs(held / mass - 1) < 1e-9);
    assert.ok(Math.abs(grownBy(one, last.time).solids / mass - 1) < 1e-9);
    assert.equal(last.orbit, orbit);
    for (const [at, entry] of growth.slice(1).entries()) {
      assert.ok(entry.time > growth[at].time);
    }
  }
});

test("once the gas is all but gone a moon keeps its place, and two that join keep the angular momentum they had: satellites.md", () => {
  const ENDED = 2 * MILLION;
  const TRACE = 1e-10;
  const quiet = (run: number): Satellite[] => {
    const fed = { gathering: 2, steady: 0, waning: 0.5, waned: 2 };
    const nursery = nurseryOf(JUPITER, fed, { stirring: 3e-3, dust: 0.01, ice: 3 });
    const last = nursery.streams[nursery.streams.length - 1];
    const still = [1, 3].map((after) => ({
      ...last,
      time: last.time + after * MILLION,
      gas: last.gas + after * TRACE * JUPITER.mass,
    }));
    const streams = [...nursery.streams, ...still];
    const until = still[1].time;
    return raisedBy({ ...nursery, streams, until }, createRandom(run), undefined, 1).satellites;
  };
  const after = (joinings: Joined[]) => joinings.filter(({ time }) => time > ENDED);
  let joined = 0;
  for (const { growth, joinings } of RUNS.flatMap(quiet)) {
    let place = gatheredAt(growth, ENDED).orbit;
    let mass = grownBy({ growth, joinings }, ENDED).solids;
    for (const { blow, joined: other } of after(joinings)) {
      const own = blow.whole - other.solids;
      place = ((own * Math.sqrt(place) + other.solids * Math.sqrt(other.orbit)) / blow.whole) ** 2;
      mass += other.solids;
      joined++;
    }
    const last = growth[growth.length - 1];
    assert.ok(Math.abs(last.orbit / place - 1) < 2 * WITHIN, `${last.orbit} ${place}`);
    assert.ok(grownBy({ growth, joinings }, last.time).solids >= mass * (1 - 1e-9));
  }
  assert.ok(joined > 0, `${joined}`);
});
