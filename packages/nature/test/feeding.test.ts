import assert from "node:assert/strict";
import { test } from "node:test";
import { SUN, sunOf } from "../forming/seen.ts";
import { cloudOf } from "../src/cloud.ts";
import { coreOf, type Medium, PLANETESIMALS, type Place, zoneOf } from "../src/cores.ts";
import type { Dust } from "../src/dust.ts";
import { encountersOf, type Planet, totalsOf } from "../src/encounters.ts";
import { type Feeding, feedingOf, seatAfter, type Table } from "../src/feeding.ts";
import { type Formed, type Forming, formingOf } from "../src/forming.ts";
import { trackOf } from "../src/infall.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, SUN_MASS, SUN_RADIUS, YEAR } from "../src/physics.ts";
import { FREEZING } from "../src/solids.ts";
import { noHours, type Swarm, swarmOf } from "../src/swarm.ts";

const AU = ASTRONOMICAL_UNIT;
const MEGAYEAR = 1e6 * YEAR;
const GIGAYEAR = 1e9 * YEAR;
const near = (value: number, expected: number, within: number) =>
  Math.abs(value - expected) <= within * Math.abs(expected);
const sumOf = (values: number[]) => values.reduce((sum, value) => sum + value, 0);

const madeOf = (suns: number, seed: number): Forming & { star: number } => {
  const host = { ...SUN, mass: suns * SUN_MASS };
  const { cloud, gas } = sunOf(seed, host);
  return { ...formingOf(gas, host.mass, cloud, { luck: seed + 1 }), star: host.mass };
};
const MADE = [
  [0.2, 2],
  [0.2, 3],
  [1, 2],
].map(([suns, seed]) => madeOf(suns, seed));

const planetsOf = (bodies: Formed[], oval = 0): Planet[] =>
  bodies.map(({ solids, gas, gathered, seeds, orbit }, id) => {
    const isOval = id % 5 === 0;
    const seat = { orbit, stretch: isOval ? oval : 0, tilt: isOval ? oval / 2 : 0 };
    return { id, solids, gas, gathered: [...gathered], seeds, ...seat };
  });
const eat = (feeding: Feeding, planets: Planet[], from: number, until: number) => {
  for (let time = from; time < until; ) {
    time = Math.min(until, feeding.next(time));
    planets.push(...feeding.feed(planets, time));
  }
  return planets;
};

interface Laying {
  star: number;
  near: number;
  far: number;
  surfaceAt: (orbit: number) => number;
  seeds: { mass: number; orbit: number }[];
  end: number;
  stretch: number;
}

function tableOf({ star, near, far, surfaceAt, seeds, end, stretch }: Laying): Table {
  const madeIn = (from: number, to: number) => {
    const [low, high] = [Math.max(from, near), Math.min(to, far)];
    const area = high > low ? Math.PI * (high * high - low * low) : 0;
    return { mass: area * surfaceAt((low + high) / 2), water: 0, cold: 0, heat: 1000 };
  };
  const dust = { far: 1.5 * far, time: 0, books: { turned: 1 }, madeIn } as unknown as Dust;
  const swarm = swarmOf(dust, near, cloudOf(3));
  swarm.takeIn();
  const bodies = seeds.map(({ mass, orbit }): Formed => {
    const gathered = FREEZING.map((_, band) => (band === 0 ? mass : 0));
    const pebbles = FREEZING.map(() => 0);
    const held = { boulders: gathered, pebbles, stirred: 0, fresh: mass, gas: 0 };
    return {
      solids: mass,
      gas: 0,
      pebbles: 0,
      orbit,
      born: orbit,
      gathered: [...gathered],
      hours: noHours(),
      seeds: 1,
      isolated: undefined,
      crossover: undefined,
      outer: null,
      stirred: [stretch * stretch, (stretch * stretch) / 4],
      growth: [{ time: end, orbit, stretch: 0, ...held }],
      joinings: [],
    };
  });
  const fill = (place: Place) => {
    const { size, rocky: bulk } = PLANETESIMALS;
    const gas = { height: 0.03, surface: 0, surfaceFall: 1, heatFall: 0.5, flux: 0, stokes: 0 };
    Object.assign(place, { ...gas, heat: 200, solids: 0, size, bulk });
  };
  return { star, end, swarm, fill, bodies, small: [] };
}

test("what bodies eat and throw out after the gas, and what lies on, hold the mass, energy and angular momentum the gas left, to every age", () => {
  for (const made of MADE) {
    const feeding = made.feeding();
    const planets = planetsOf(made.bodies, 0.1);
    const bookOf = () => {
      const { left, thrown, work } = feeding.told();
      const held = totalsOf(planets, made.star);
      return [
        held.mass + left.mass + thrown.mass,
        held.energy + left.energy - work,
        held.momentum + left.momentum + thrown.momentum,
      ];
    };
    const began = bookOf();
    let time = made.end;
    for (const until of [0.03, 0.3, 5]) {
      eat(feeding, planets, time, until * GIGAYEAR);
      time = until * GIGAYEAR;
      for (const [at, now] of bookOf().entries()) {
        assert.ok(near(now, began[at], 1e-12), `${made.star / SUN_MASS} Suns, ${until}: ${at}`);
      }
    }
    assert.ok(feeding.told().eaten > 0.1 * EARTH_MASS);
    assert.ok(planets.length > made.bodies.length, "a small one has grown past a hundredth");
  }
});

test("through the meetings too no solids are made or lost: those of the bodies, the thrown, the fallen and the planetesimals stay what the gas left", () => {
  for (const made of MADE) {
    const { star, bodies } = made;
    const began = sumOf(bodies.map(({ solids }) => solids));
    const setup = { star, luck: 7, surfaceAt: () => (SUN_RADIUS * star) / SUN_MASS };
    for (const age of [0.1, 1, 5]) {
      const feeding = made.feeding();
      const before = feeding.told().left.mass;
      const met = encountersOf(made, { ...setup, age: age * GIGAYEAR, feeding });
      const gone = [...met.ejected, ...met.fallen, ...met.drawn.map(({ planet }) => planet)];
      const solids = sumOf([...met.bodies, ...gone].map((body) => body.solids));
      assert.ok(met.fed !== undefined);
      const { eaten, left, thrown } = met.fed;
      assert.ok(near(solids, began + eaten, 1e-12), `${solids / EARTH_MASS} at ${age}`);
      assert.ok(near(eaten + left.mass + thrown.mass, before, 1e-12), `${eaten / EARTH_MASS}`);
    }
  }
});

test("what a body eats brings its own angular momentum and rounds and flattens its orbit; what it throws out to rest far away takes its energy from it", () => {
  const seat = { orbit: 1, stretch: 0.2, tilt: 0.1 };
  const none = { mass: 0, root: 0, inverse: 0 };
  const lump = (mass: number, orbit: number) => {
    return { mass, root: mass * Math.sqrt(orbit), inverse: mass / orbit };
  };
  const { seat: grown } = seatAfter(seat, 1, lump(1, 1), none);
  assert.ok(near(grown.stretch, 0.1, 1e-12) && near(grown.tilt, 0.05, 1e-12));
  const levelOf = ({ orbit, stretch, tilt }: typeof seat) =>
    Math.sqrt(orbit * (1 - stretch ** 2)) * Math.cos(tilt);
  assert.ok(near(2 * levelOf(grown), levelOf(seat) + 1, 1e-12));
  const { seat: robbed } = seatAfter(seat, 1, none, lump(0.5, 1));
  assert.ok(near(robbed.orbit, 1 / 1.5, 1e-12) && robbed.stretch === seat.stretch);
});

test("a body far out eats the same whether or not the tide of the star calms a planet close in", () => {
  const far = { mass: 0.1 * EARTH_MASS, orbit: 3 * AU };
  const close = { mass: 5 * EARTH_MASS, orbit: 0.06 * AU };
  const [alone, beside] = [[far], [far, close]].map((seeds) => {
    const table = tableOf({
      star: SUN_MASS,
      near: 2 * AU,
      far: 4 * AU,
      surfaceAt: () => 50,
      seeds,
      end: 5 * MEGAYEAR,
      stretch: 0.01,
    });
    const bodies = table.bodies.map((body, at) => ({ ...body, stretch: at === 0 ? 0 : 0.3 }));
    const met = encountersOf(
      { ...table, bodies },
      {
        star: SUN_MASS,
        age: 5 * GIGAYEAR,
        luck: 1,
        surfaceAt: () => SUN_RADIUS,
        track: trackOf(SUN_MASS, null, 0),
        feeding: feedingOf(table),
      },
    );
    assert.equal(met.encounters.length, 0);
    return met;
  });
  const calmed = beside.bodies.find(({ id }) => id === 1);
  assert.ok(calmed !== undefined && calmed.stretch < 0.1, `${calmed?.stretch}`);
  assert.ok(alone.bodies[0].solids > 2 * far.mass, `${alone.bodies[0].solids / far.mass}`);
  assert.deepEqual(beside.fed?.growths.get(0), alone.fed?.growths.get(0));
  assert.deepEqual(
    beside.fed?.meals.filter(({ id }) => id === 0),
    alone.fed?.meals,
  );
});

test("where the gas goes nothing jumps: a body eats on at the rate its core has in the ground and the stirring the gas left", () => {
  const seeds = [0.01, 0.03, 0.1, 0.3, 1].map((earths, at) => ({
    mass: earths * EARTH_MASS,
    orbit: 1.35 ** at * AU,
  }));
  const [end, span] = [MEGAYEAR, 0.1 * YEAR];
  for (const stretch of [0.01, 0.1]) {
    const table = tableOf({
      star: SUN_MASS,
      near: 0.5 * AU,
      far: 5 * AU,
      surfaceAt: (orbit) => 100 * (AU / orbit),
      seeds,
      end,
      stretch,
    });
    const { star, swarm, fill } = table;
    const { solidsIn } = swarm;
    const medium: Medium = { star, end: 2 * end, fill, solidsIn, viscosity: 1, turbulence: 1 };
    const planets = planetsOf(table.bodies);
    feedingOf(table).feed(planets, end + span);
    for (const [at, { mass, orbit }] of seeds.entries()) {
      const { rates } = coreOf({ mass, orbit, time: end, edge: 0, stirred: stretch }, medium);
      const pace = (planets[at].solids - mass) / span;
      assert.ok(near(pace, rates.solids, 1e-3), `${mass / EARTH_MASS}: ${pace / rates.solids}`);
    }
  }
});

test("steps three times finer leave the same bodies after 5 billion years, their solids together within a tenth", () => {
  for (const made of MADE) {
    const [one, fine] = [1, 1 / 3].map((share) =>
      eat(made.feeding(share), planetsOf(made.bodies), made.end, 5 * GIGAYEAR),
    );
    const [whole, finer] = [one, fine].map((planets) => sumOf(planets.map(({ solids }) => solids)));
    assert.ok(near(whole, finer, 0.1), `${whole / EARTH_MASS} ${finer / EARTH_MASS}`);
    assert.ok(Math.abs(one.length - fine.length) <= 2, `${one.length} ${fine.length}`);
  }
});

test("an earlier age tells the past a later one does: the same meetings at the same moments, and what each body had eaten by then", () => {
  for (const made of MADE) {
    const setup = { star: made.star, luck: 7, surfaceAt: () => SUN_RADIUS };
    const readAt = (age: number) =>
      encountersOf(made, { ...setup, age: age * GIGAYEAR, feeding: made.feeding() });
    const late = readAt(5);
    for (const age of [0.05, 0.4, 2]) {
      const early = readAt(age);
      const [met, told] = [late.encounters, late.fed?.meals ?? []].map((marks) =>
        marks.filter(({ time }) => time <= age * GIGAYEAR),
      );
      assert.deepEqual(early.encounters, met);
      const grid = early.fed?.meals.filter(({ time }) => time < age * GIGAYEAR) ?? [];
      assert.deepEqual(grid, told.slice(0, grid.length));
      assert.ok(told.length - grid.length <= early.bodies.length);
    }
  }
});

test("a giant that has emptied its zone lets the hair of a full ring at its edge lie, and does not eat at it step by step for ever", () => {
  const mass = 300 * EARTH_MASS;
  const tableWith = (surfaceAt: (orbit: number) => number, orbit: number) =>
    tableOf({
      star: SUN_MASS,
      near: AU,
      far: 12 * AU,
      surfaceAt,
      seeds: [{ mass, orbit }],
      end: 1e5 * YEAR,
      stretch: 0.01,
    });
  const { swarm: whole } = tableWith(() => 30, 5 * AU);
  whole.drain(5 * AU, 6 * AU, Number.POSITIVE_INFINITY, [...FREEZING]);
  const edge = whole.belts()[1].inner;
  const orbit = (edge * (1 + 1e-12)) / (1 + zoneOf(1, mass, SUN_MASS));
  const table = tableWith((at) => (at > edge ? 30 : 0), orbit);
  let steps = 0;
  const copy = () => {
    const own = table.swarm.copy();
    const drain: Swarm["drain"] = (...dish) => {
      steps += 1;
      return own.drain(...dish);
    };
    return { ...own, drain };
  };
  const feeding = feedingOf({ ...table, swarm: { ...table.swarm, copy } });
  const lying = feeding.told().left.mass;
  eat(feeding, planetsOf(table.bodies), 1e5 * YEAR, 1e6 * YEAR);
  assert.ok(near(feeding.told().left.mass, lying, 1e-9));
  assert.ok(steps < 1000, `${steps}`);
});

test("seeds of a hundredth of an Earth round a star of 0.2 Suns without gas end near what they began with and do not meet, as those Ciesla and others 2015 follow", () => {
  const [inner, outer, seeds] = [0.03 * AU, 0.8 * AU, 11];
  const star = 0.2 * SUN_MASS;
  const table = tableOf({
    star,
    near: inner,
    far: outer,
    surfaceAt: (orbit) => (0.5 * 60 * 0.2 * AU) / orbit,
    seeds: Array.from({ length: seeds }, (_, at) => ({
      mass: 0.01 * EARTH_MASS,
      orbit: inner + ((at + 0.5) / seeds) * (outer - inner),
    })),
    end: 1e5 * YEAR,
    stretch: 0.01,
  });
  const met = encountersOf(table, {
    star,
    age: 200 * MEGAYEAR,
    luck: 1,
    surfaceAt: () => 0.2 * SUN_RADIUS,
    feeding: feedingOf(table),
  });
  assert.equal(met.encounters.length, 0);
  assert.equal(met.bodies.length, seeds);
  const [first] = met.bodies;
  assert.ok(first.orbit > 0.05 * AU && first.orbit < 0.1 * AU);
  const grown = first.solids / (0.01 * EARTH_MASS);
  assert.ok(grown > 1.02 && grown < 1.2, `${grown}`);
});

test("bodies that hold a third of a swarm of 100 kg/m² at 1 AU stand 5 to 10 Hill radii apart in the middle, as those Kokubo and Ida 1998 follow", () => {
  const [inner, outer, mass, star] = [0.8 * AU, 1.2 * AU, 0.001 * EARTH_MASS, SUN_MASS];
  const hillOf = (pair: number) => Math.cbrt(pair / (3 * star));
  const width = 10 * hillOf(2 * mass) * AU;
  const count = Math.round((outer - inner) / width);
  const table = tableOf({
    star,
    near: inner,
    far: outer,
    surfaceAt: () => 100,
    seeds: Array.from({ length: count }, (_, at) => ({ mass, orbit: inner + (at + 0.5) * width })),
    end: 1000 * YEAR,
    stretch: 0.0015,
  });
  const whole = table.swarm.left() + count * mass;
  const setup = { star, age: 3.4 * MEGAYEAR, surfaceAt: () => SUN_RADIUS };
  const grown = [1, 2, 3, 4, 5, 6, 7, 8].map((luck) =>
    encountersOf(table, { ...setup, luck, feeding: feedingOf(table) }).bodies.toSorted(
      (one, two) => one.orbit - two.orbit,
    ),
  );
  const shares = grown.map((bodies) => sumOf(bodies.map(({ solids }) => solids)) / whole);
  const held = sumOf(shares) / shares.length;
  assert.ok(near(held, 0.34, 0.15), `${held}`);
  const gaps = grown
    .flatMap((bodies) => {
      const most = Math.max(...bodies.map(({ solids }) => solids));
      const large = bodies.filter(({ solids }) => solids > most / 5);
      return large.slice(1).map((outside, at) => {
        const { orbit, solids } = large[at];
        const middle = (outside.orbit + orbit) / 2;
        return (outside.orbit - orbit) / (hillOf(outside.solids + solids) * middle);
      });
    })
    .toSorted((one, two) => one - two);
  const gap = gaps[Math.floor(gaps.length / 2)];
  assert.ok(gap > 5 && gap < 10, `${gap}`);
});

test("46 seeds of a hundredth of an Earth in 3.67 Earths of planetesimals to 2 AU eat a third by 4.4 million years, ever slower after, and four fifths once they meet, where those of Emsenhuber and others 2021a take a half and nearly all with a gas that calms their first years", () => {
  const [inner, outer, count] = [0.1 * AU, 2 * AU, 46];
  const width = Math.log(outer / inner) / count;
  const orbits = Array.from({ length: count }, (_, at) => inner * Math.exp((at + 0.5) * width));
  const table = tableOf({
    star: SUN_MASS,
    near: inner,
    far: outer,
    surfaceAt: (orbit) => 71 * (orbit / AU) ** -1.5,
    seeds: orbits.map((orbit) => ({ orbit, mass: 0.01 * EARTH_MASS })),
    end: 1e4 * YEAR,
    stretch: 0.01,
  });
  const lying = table.swarm.left();
  assert.ok(near(lying, 3.67 * EARTH_MASS, 0.01), `${lying / EARTH_MASS}`);
  const alone = feedingOf(table);
  const planets = planetsOf(table.bodies);
  const [early, middle, late] = [
    [0.01, 4.4],
    [4.4, 40],
    [40, 400],
  ].map(([from, until]) => {
    eat(alone, planets, from * MEGAYEAR, until * MEGAYEAR);
    return alone.told().eaten / lying;
  });
  assert.ok(early > 0.25 && early < 0.6, `${early}`);
  assert.ok(middle - early < early && late - middle < early, `${early} ${middle} ${late}`);
  for (const luck of [1, 2, 3]) {
    const setup = { star: SUN_MASS, age: 400 * MEGAYEAR, luck, surfaceAt: () => SUN_RADIUS };
    const met = encountersOf(table, { ...setup, feeding: feedingOf(table) });
    const eaten = (met.fed?.eaten ?? 0) / lying;
    assert.ok(eaten > 1.1 * late && eaten > 0.75, `${eaten} and alone ${late}`);
  }
});
