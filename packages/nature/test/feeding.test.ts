import assert from "node:assert/strict";
import { test } from "node:test";
import { zoneOf as laidZoneOf } from "../forming/laid.ts";
import { SUN, sunOf } from "../forming/seen.ts";
import { cloudOf } from "../src/cloud.ts";
import {
  coreOf,
  type Medium,
  PLANETESIMALS,
  type Place,
  passingOf,
  reachOf,
  zoneOf,
} from "../src/cores.ts";
import type { Dust } from "../src/dust.ts";
import { encountersOf, type Planet, sizeOf, totalsOf } from "../src/encounters.ts";
import { type Feeding, feedingOf, seatAfter, type Table } from "../src/feeding.ts";
import { type Formed, type Forming, formingOf } from "../src/forming.ts";
import { gatheredAt, solidsIn, sweptIn } from "../src/gathering.ts";
import { sulfurOf } from "../src/heat.ts";
import { historiesOf, settledOf } from "../src/history.ts";
import {
  type Body,
  describedOf,
  type GivenSystem,
  type Sketch,
  sketchSystem,
} from "../src/index.ts";
import { trackOf } from "../src/infall.ts";
import { wrapped } from "../src/interior.ts";
import { GAS_BEARING, raisedBodyOf, raisedOf, UNTOLD } from "../src/layout.ts";
import { makeUpOf } from "../src/makeup.ts";
import { sulfuredOf } from "../src/parted.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  EARTH_RADIUS,
  GRAVITY,
  SUN_MASS,
  SUN_RADIUS,
  YEAR,
} from "../src/physics.ts";
import { FREEZING } from "../src/solids.ts";
import { bandOf, noHours, type Swarm, swarmOf } from "../src/swarm.ts";
import { sweptOf } from "../src/sweep.ts";
import type { Physics } from "../src/types.ts";
import { BORN_SHARE } from "../src/water.ts";
import { GROW_WITH_GAS, laidAs } from "./worlds.ts";

const AU = ASTRONOMICAL_UNIT;
const MEGAYEAR = 1e6 * YEAR;
const GIGAYEAR = 1e9 * YEAR;
const near = (value: number, expected: number, within: number) =>
  Math.abs(value - expected) <= within * Math.abs(expected);
const sumOf = (values: number[]) => values.reduce((sum, value) => sum + value, 0);

const bandsOf = (each: number[][]) =>
  FREEZING.map((_, band) => sumOf(each.map((gathered) => gathered[band])));
const isSame = (bands: number[], expected: number[], within: number) =>
  bands.every((mass, band) => Math.abs(mass - expected[band]) <= within * sumOf(expected));

const madeOf = (suns: number, seed: number): Forming & { star: number } => {
  const host = { ...SUN, mass: suns * SUN_MASS };
  const { cloud, gas } = sunOf(seed, host);
  return { ...formingOf(gas, host.mass, cloud, { luck: seed + 1 }), star: host.mass };
};
const MADE = [
  [0.2, 2],
  [0.2, 0],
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
  body?: number;
  heatAt?: (orbit: number) => number;
}

const GROUND = 1000;
const BODY = (4 / 3) * Math.PI * 300 ** 3 * PLANETESIMALS.rocky;

function tableOf(laying: Laying): Table {
  const { star, near, far, surfaceAt, seeds, end, stretch, body = BODY } = laying;
  const { heatAt = () => GROUND } = laying;
  const madeIn = (from: number, to: number) => {
    const [low, high] = [Math.max(from, near), Math.min(to, far)];
    const area = high > low ? Math.PI * (high * high - low * low) : 0;
    const middle = (low + high) / 2;
    const mass = area * surfaceAt(middle);
    return { mass, water: 0, cold: 0, heat: heatAt(middle), body };
  };
  const dust = { far: 1.5 * far, time: 0, books: { turned: 1 }, madeIn } as unknown as Dust;
  const swarm = swarmOf(dust, near, star, cloudOf(3));
  swarm.takeIn();
  const bodies = seeds.map(({ mass, orbit }): Formed => {
    const own = bandOf(heatAt(orbit));
    const gathered = FREEZING.map((_, band) => (band === own ? mass : 0));
    const pebbles = FREEZING.map(() => 0);
    const held = { boulders: gathered, pebbles, stirred: 0, fresh: mass, gas: 0 };
    return {
      solids: mass,
      gas: 0,
      pebbles: 0,
      pieces: 0,
      orbit,
      born: orbit,
      gathered: [...gathered],
      hours: noHours(),
      seeds: 1,
      isolated: undefined,
      crossover: undefined,
      outer: null,
      stirred: [stretch * stretch, (stretch * stretch) / 4],
      stretch: 0,
      growth: [{ time: end, orbit, stretch: 0, ...held }],
      joinings: [],
    };
  });
  const fill = (place: Place) => {
    const gas = { height: 0.03, surface: 0, surfaceFall: 1, heatFall: 0.5, flux: 0, stokes: 0 };
    Object.assign(place, { ...gas, heat: 200, solids: 0, size: 0, bulk: PLANETESIMALS.rocky });
  };
  return { star, luck: 1, end, swarm, fill, bodies, small: [], grinds: false };
}

test("what bodies eat and throw out after the gas, and what lies on, hold the mass, energy and angular momentum the gas left, and the solids of each band of heat, to every age", () => {
  const table = tableOf({
    star: SUN_MASS,
    near: 0.5 * AU,
    far: 1.5 * AU,
    surfaceAt: () => 100,
    seeds: [0.7, 0.8, 0.9, 1.1, 1.3].map((orbit, at) => ({
      orbit: orbit * AU,
      mass: (at === 2 ? 0.1 : 1e-3) * EARTH_MASS,
    })),
    end: MEGAYEAR,
    stretch: 0.01,
  });
  const [bodies, small] = [true, false].map((isBody) =>
    table.bodies.filter(({ solids }) => solids > 0.01 * EARTH_MASS === isBody),
  );
  const given = { ...table, bodies, small };
  const late = { ...given, feeding: () => feedingOf(given) };
  let worn = 0;
  for (const made of [...MADE, late]) {
    const feeding = made.feeding();
    const planets = planetsOf(made.bodies, 0.1);
    const bookOf = () => {
      const { left, thrown, ground, work } = feeding.told();
      const held = totalsOf(planets, made.star);
      const bands = bandsOf([
        ...planets.map(({ gathered }) => gathered),
        ...[left, thrown, ground].map((book) => book.bands),
      ]);
      return {
        whole: [
          held.mass + left.mass + thrown.mass + ground.mass,
          held.energy + left.energy + ground.energy - work,
          held.momentum + left.momentum + thrown.momentum + ground.momentum,
        ],
        bands,
      };
    };
    const began = bookOf();
    let time = made.end;
    for (const until of [0.03, 0.3, 5]) {
      eat(feeding, planets, time, until * GIGAYEAR);
      time = until * GIGAYEAR;
      const { whole, bands } = bookOf();
      for (const [at, now] of whole.entries()) {
        const label = `${made.star / SUN_MASS} Suns, ${until}: ${at}`;
        assert.ok(near(now, began.whole[at], 1e-12), label);
      }
      assert.ok(isSame(bands, began.bands, 1e-12), `${bands} of ${began.bands}`);
    }
    const { eaten, ground } = feeding.told();
    worn += ground.mass;
    if (made === late) {
      assert.ok(eaten > 0.1 * EARTH_MASS);
      assert.ok(planets.length > made.bodies.length, "a small one has grown past a hundredth");
    }
  }
  assert.ok(worn > 0.1 * EARTH_MASS, `${worn / EARTH_MASS} ground`);
});

test("through the meetings too no solids are made or lost: those of the bodies, the thrown, the fallen and the planetesimals stay what the gas left", () => {
  for (const made of MADE) {
    const { star, bodies } = made;
    const began = sumOf(bodies.map(({ solids }) => solids));
    const gathered = bodies.map((body) => body.gathered);
    const setup = { star, luck: 7, surfaceAt: () => (SUN_RADIUS * star) / SUN_MASS };
    for (const age of [0.1, 1, 5]) {
      const feeding = made.feeding();
      const { left: first } = feeding.told();
      const before = first.mass;
      const met = encountersOf(made, { ...setup, age: age * GIGAYEAR, feeding });
      const gone = [...met.ejected, ...met.fallen, ...met.drawn.map(({ planet }) => planet)];
      const solids = sumOf([...met.bodies, ...gone].map((body) => body.solids));
      assert.ok(met.fed !== undefined);
      const { eaten, left, thrown, ground } = met.fed;
      const off = left.mass + thrown.mass + ground.mass;
      assert.ok(near(solids, began + eaten, 1e-12), `${solids / EARTH_MASS} at ${age}`);
      assert.ok(near(eaten + off, before, 1e-12), `${eaten / EARTH_MASS}`);
      const held = [...met.bodies, ...gone].map((body) => body.gathered);
      const bands = [held, [left.bands, thrown.bands, ground.bands]].map(bandsOf);
      assert.ok(isSame(bandsOf(bands), bandsOf([...gathered, first.bands]), 1e-12), `${bands}`);
    }
  }
});

test("a body that ate only after the gas is of the iron, rock and sulfur of the ground it ate, through its mergers too, and one of any past of those of all its bands", () => {
  const star = SUN_MASS;
  const cloud = cloudOf(3);
  const setup = { star, luck: 5, age: GIGAYEAR, surfaceAt: () => SUN_RADIUS };
  const table = tableOf({
    star,
    near: 0.5 * AU,
    far: 1.5 * AU,
    surfaceAt: () => 100,
    seeds: [0.6, 0.62, 0.64, 0.66, 0.68, 0.9, 0.95, 1.2, 1.3].map((orbit) => ({
      orbit: orbit * AU,
      mass: 1e-4 * EARTH_MASS,
    })),
    end: 1e6 * YEAR,
    stretch: 0.01,
  });
  const madeBy = (gathered: number[], sulfur: number) => {
    const makes = sulfuredOf(cloud, sulfur);
    const [iron, rock] = (["iron", "rock"] as const).map((kind) =>
      sumOf(gathered.map((mass, band) => mass * makes[band][kind])),
    );
    return iron / (iron + rock);
  };
  const heatAt = () => GROUND;
  const met = encountersOf(table, { ...setup, feeding: feedingOf(table) });
  const histories = historiesOf(table, met.encounters, met.fed);
  assert.ok(met.encounters.length > 0);
  for (const { id, solids, gathered } of met.bodies) {
    const history = histories.get(id) ?? assert.fail();
    const { metal, sulfur } = makeUpOf(history, cloud, heatAt);
    assert.ok(solids > 100 * 1e-4 * EARTH_MASS, `${solids / EARTH_MASS}`);
    assert.ok(near(sulfur, sulfurOf(GROUND), 1e-12), `${sulfur}`);
    const ground = FREEZING.map((_, band) => (band === bandOf(GROUND) ? 1 : 0));
    assert.ok(near(metal, madeBy(ground, sulfur), 1e-12), `${metal}`);
    assert.ok(near(gathered[bandOf(GROUND)], solids, 1e-12));
  }
  const mergedOfSeveral = (made: Pick<Table, "star" | "bodies" | "end">, feeding: Feeding) => {
    const own = { ...setup, star: made.star, age: 5 * GIGAYEAR, feeding };
    const after = encountersOf(made, own);
    const told = historiesOf(made, after.encounters, after.fed);
    return after.bodies.filter(({ id, gathered }) => {
      const history = told.get(id) ?? assert.fail();
      const { metal, sulfur } = makeUpOf(history, cloud, heatAt);
      assert.ok(near(metal, madeBy(gathered, sulfur), 1e-9), `${metal} of ${made.star}`);
      const isMerged = history.marks.some(({ joined }) => joined !== undefined);
      return isMerged && gathered.filter((mass) => mass > 0).length > 1;
    });
  };
  for (const made of MADE) {
    mergedOfSeveral(made, made.feeding());
  }
  const heats = [
    { to: 0.8 * AU, heat: 1340 },
    { to: 1.05 * AU, heat: 1330 },
  ];
  const ringed = tableOf({
    star,
    near: 0.5 * AU,
    far: 1.5 * AU,
    surfaceAt: () => 100,
    seeds: Array.from({ length: 14 }, (_, at) => ({
      orbit: (0.7 + 0.04 * at) * AU,
      mass: 0.05 * EARTH_MASS,
    })),
    end: 1e6 * YEAR,
    stretch: 0.01,
    heatAt: (orbit) => heats.find(({ to }) => orbit < to)?.heat ?? GROUND,
  });
  const several = mergedOfSeveral(ringed, feedingOf(ringed));
  assert.ok(several.length > 1, `${several.length} merged of several bands`);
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

test("a body moved between two meals stands in its record as it stood until that hour, and what it eats next it eats after it", () => {
  const table = tableOf({
    star: SUN_MASS,
    near: 0.5 * AU,
    far: 2 * AU,
    surfaceAt: () => 100,
    seeds: [{ mass: 0.1 * EARTH_MASS, orbit: AU }],
    end: MEGAYEAR,
    stretch: 0.01,
  });
  const feeding = feedingOf(table);
  const [body] = planetsOf(table.bodies);
  const passes = [1.009 * MEGAYEAR, 1.5 * 1.009 * MEGAYEAR];
  for (const [at, time] of passes.entries()) {
    feeding.feed([body], time / 1.009);
    const { solids, orbit } = body;
    Object.assign(body, { orbit: 1.05 * orbit, stretch: 0.05 });
    feeding.moved(body, time);
    feeding.feed([body], 1.1 * time);
    assert.ok(body.solids > 1.02 * solids, `${body.solids / solids} of meal ${at}`);
    const growth = feeding.told().growths.get(0) ?? [];
    const [before, after] = [1 - 1e-9, 1].map((share) => gatheredAt(growth, share * time));
    assert.ok(near(solidsIn(before), solids, 1e-12) && near(solidsIn(after), solids, 1e-12));
    assert.ok(near(before.orbit, orbit, 1e-6) && near(after.orbit, 1.05 * orbit, 1e-12));
    const held = solids + sumOf(sweptIn(growth, time, 1.1 * time));
    assert.ok(near(held, body.solids, 1e-12), `${held / body.solids} at the end`);
  }
});

test("bodies that merge again and again before their first meal eat on as one, whose record begins with what the heaviest of them ate", () => {
  const table = tableOf({
    star: SUN_MASS,
    near: 0.5 * AU,
    far: 2 * AU,
    surfaceAt: () => 100,
    seeds: [0.02, 0.1, 0.03].map((earths, at) => ({
      mass: earths * EARTH_MASS,
      orbit: (0.9 + 0.1 * at) * AU,
    })),
    end: MEGAYEAR,
    stretch: 0.01,
  });
  const feeding = feedingOf(table);
  const [low, heavy, high] = planetsOf(table.bodies);
  const time = 1.01 * MEGAYEAR;
  const mergedOf = (one: Planet, two: Planet, heavier: number, id: number): Planet => {
    feeding.tell(one, time);
    feeding.tell(two, time);
    feeding.joined({ from: [one.id, two.id], into: id, speed: 0, heat: 0 }, heavier);
    const gathered = one.gathered.map((mass, band) => mass + two.gathered[band]);
    return { ...heavy, id, solids: one.solids + two.solids, gathered };
  };
  const pair = mergedOf(low, heavy, 1, 3);
  const whole = mergedOf(pair, high, 0, 4);
  feeding.moved(whole, time);
  const { solids } = whole;
  feeding.feed([whole], 1.1 * time);
  assert.ok(whole.solids > 1.02 * solids, `${whole.solids / solids}`);
  const growth = feeding.told().growths.get(whole.id) ?? [];
  assert.deepEqual(growth[0], table.bodies[heavy.id].growth[0]);
  const own = heavy.solids + whole.solids - solids;
  assert.ok(near(solidsIn(gatheredAt(growth, 1.1 * time)), own, 1e-12));
});

test("a body moved at the very hour a step ends holds in its record from that hour what the step fed it, whether the record ends there, or the body eats on where it stands, or moves again", () => {
  const time = 1.1 * MEGAYEAR;
  for (const goes of ["ends", "stays", "moves"]) {
    const table = tableOf({
      star: SUN_MASS,
      near: 0.5 * AU,
      far: 2 * AU,
      surfaceAt: () => 100,
      seeds: [{ mass: 0.1 * EARTH_MASS, orbit: AU }],
      end: MEGAYEAR,
      stretch: 0.01,
    });
    const feeding = feedingOf(table);
    const [body] = planetsOf(table.bodies);
    const { solids, orbit } = body;
    Object.assign(body, { orbit: 1.05 * orbit, stretch: 0.05 });
    feeding.moved(body, time);
    feeding.feed([body], time);
    const { solids: fed, orbit: seat } = body;
    assert.ok(fed > 1.02 * solids, `${fed / solids}`);
    if (goes === "moves") {
      feeding.moved(body, 1.05 * time);
    }
    if (goes !== "ends") {
      feeding.feed([body], 1.1 * time);
    }
    const growth = feeding.told().growths.get(0) ?? [];
    const [before, after] = [1 - 1e-9, 1].map((share) => gatheredAt(growth, share * time));
    assert.ok(
      near(solidsIn(before), solids, 1e-12),
      `${goes}: ${solidsIn(before) / solids} before`,
    );
    assert.ok(near(solidsIn(after), fed, 1e-12), `${goes}: ${solidsIn(after) / fed} at the hour`);
    assert.ok(near(before.orbit, orbit, 1e-6) && near(after.orbit, seat, 1e-12), goes);
    const held = solidsIn(growth[growth.length - 1]);
    assert.ok(near(held, body.solids, 1e-12), `${goes}: ${held / body.solids} at the end`);
  }
});

test("ground that holds less than one planetesimal is bare: a body in it stands as it stood, however little it is", () => {
  const [near, far] = [0.95 * AU, 1.05 * AU];
  const area = Math.PI * (far ** 2 - near ** 2);
  for (const part of [0.9, 1e-9, 1e-150, 1e-300]) {
    const table = tableOf({
      star: SUN_MASS,
      near,
      far,
      surfaceAt: () => (part * BODY) / area,
      seeds: [{ mass: EARTH_MASS, orbit: AU }],
      end: MEGAYEAR,
      stretch: 0.01,
    });
    const planets = planetsOf(table.bodies, 0.3);
    const stood = structuredClone(planets);
    eat(feedingOf(table), planets, MEGAYEAR, 5 * GIGAYEAR);
    assert.deepEqual(planets, stood, `${part} of a planetesimal`);
  }
});

test("a body on a stretched orbit meets the seeds on its way one by one, as fast as one that runs through a box as wide and high as its path, and a round one takes those of its zone alone", () => {
  const [mass, seed, stretch, count] = [0.2 * EARTH_MASS, 5e-4 * EARTH_MASS, 0.3, 40];
  const ring = Array.from({ length: count }, (_, at) => (0.75 + (0.5 * (at + 0.5)) / count) * AU);
  const reach = (Math.cbrt(0.2) + Math.cbrt(5e-4)) * EARTH_RADIUS;
  const speed = stretch * Math.sqrt((GRAVITY * SUN_MASS) / AU);
  const drawn = 1 + (2 * GRAVITY * (mass + seed)) / (reach * speed ** 2);
  const box = Math.PI * ((1 + stretch) ** 2 - (1 - stretch) ** 2) * AU ** 2 * stretch * AU;
  const wait = box / (Math.PI * reach ** 2 * drawn * speed);
  const takenBy = (oval: number, span: number) => {
    const lucks = Array.from({ length: 10 }, (_, luck) => {
      const table = tableOf({
        star: SUN_MASS,
        near: 0.5 * AU,
        far: 1.5 * AU,
        surfaceAt: () => 0,
        seeds: [{ mass, orbit: AU }, ...ring.map((orbit) => ({ mass: seed, orbit }))],
        end: MEGAYEAR,
        stretch: 0.01,
      });
      const [body, ...small] = table.bodies;
      const planets = planetsOf([body], oval);
      eat(feedingOf({ ...table, luck, bodies: [body], small }), planets, MEGAYEAR, span);
      return (planets[0].solids - mass) / (count * seed);
    });
    return sumOf(lucks) / lucks.length;
  };
  const zone = 2 * Math.sqrt(3) * Math.cbrt((mass + seed) / (3 * SUN_MASS)) * AU;
  const within = ring.filter((orbit) => Math.abs(orbit - AU) < zone).length / count;
  assert.ok(near(takenBy(0, wait), within, 1e-3), `${takenBy(0, wait)} for ${within}`);
  const [early, late] = [0.03, 1].map((share) => takenBy(stretch, MEGAYEAR + share * wait));
  assert.ok(early < 0.06, `${early} of the seeds at once`);
  assert.ok(late > 1 - Math.exp(-0.5) && late < 1 - Math.exp(-2), `${late} in one wait`);
});

test("how fast a body meets a seed falls evenly from a round path to a stretched one, over the edge of its zone too", () => {
  for (const [mass, orbit] of [0.1, 1].flatMap((mass) => [1, 5, 30].map((far) => [mass, far]))) {
    const hill = Math.cbrt((mass * EARTH_MASS) / (3 * SUN_MASS));
    const seed = { mass: 5e-3 * EARTH_MASS, radius: 0.2 * EARTH_RADIUS };
    const paces = Array.from({ length: 121 }, (_, at) => {
      const stretch = at === 0 ? 0 : hill * 1e-2 * 1.06 ** at;
      const seat = { orbit: orbit * AU, stretch, tilt: stretch / 2 };
      const body = { mass: mass * EARTH_MASS, radius: Math.cbrt(mass) * EARTH_RADIUS, ...seat };
      return passingOf(body, seed, SUN_MASS).pace;
    });
    for (const [at, pace] of paces.slice(1).entries()) {
      const fall = pace / paces[at];
      assert.ok(fall > 0.8 && fall < 1.001, `${mass} Earths at ${orbit} AU, step ${at}: ${fall}`);
    }
    assert.ok(paces[0] > 100 * paces[120], `${paces[0] / paces[120]}`);
  }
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

test("a body on a stretched orbit meets the planetesimals at its own speed through them, and eats hardly more than it runs into", () => {
  const [mass, end, span, surface] = [0.1 * EARTH_MASS, MEGAYEAR, 1000 * YEAR, 100];
  const eatenAt = (stretch: number) => {
    const table = tableOf({
      star: SUN_MASS,
      near: 0.3 * AU,
      far: 3 * AU,
      surfaceAt: () => surface,
      seeds: [{ mass, orbit: AU }],
      end,
      stretch: 1e-3,
    });
    const planets = planetsOf(table.bodies, stretch);
    feedingOf(table).feed(planets, end + span);
    return planets[0].solids - mass;
  };
  const radius = Math.cbrt((3 * mass) / (4 * Math.PI * PLANETESIMALS.rocky));
  const [across, turns] = [surface * Math.PI * radius ** 2, (2 * Math.PI * span) / YEAR];
  const [round, oval] = [0, 0.3].map((stretch) => eatenAt(stretch) / (across * turns));
  assert.ok(oval > 0.5 && oval < 2, `${oval}`);
  assert.ok(round > 30 * oval, `${round} ${oval}`);
});

test("a body only tilted, or only stretched, hands planetesimals what it has, and calms neither of theirs below its start", () => {
  const [end, start] = [MEGAYEAR, 1e-3];
  for (const [stretch, tilt] of [
    [0, 0.08],
    [0.3, 0],
  ]) {
    const table = tableOf({
      star: SUN_MASS,
      near: 0.3 * AU,
      far: 3 * AU,
      surfaceAt: () => 10,
      seeds: [{ mass: 0.1 * EARTH_MASS, orbit: AU }],
      end,
      stretch: start,
    });
    const { swarm } = table;
    const feeding = feedingOf({ ...table, swarm: { ...swarm, copy: () => swarm } });
    const planets = planetsOf(table.bodies).map((planet) => ({ ...planet, stretch, tilt }));
    eat(feeding, planets, end, 100 * end);
    const [eccentricity, inclination] = swarm.stirredIn(0.99 * AU, 1.01 * AU).map(Math.sqrt);
    assert.ok(eccentricity > 10 * start, `${stretch} ${tilt}: ${eccentricity}`);
    assert.ok(inclination > 10 * start, `${stretch} ${tilt}: ${inclination}`);
  }
});

test("planetesimals gain by sharing what the body loses, at any stretch, and hardly more in all from one that crosses ground many times as wide as its 10 Hill radii", () => {
  const [mass, orbit, end] = [0.07 * EARTH_MASS, 40 * AU, MEGAYEAR];
  for (const stretch of [0.01, 0.05, 0.15, 0.3, 0.6]) {
    const { width } = reachOf(orbit, zoneOf(orbit, mass, SUN_MASS), stretch);
    const lying = 0.5 * width;
    const ground = { lying, body: BODY, width, squares: [1e-3, 2.5e-4] as [number, number] };
    const rider = { mass, orbit, stretch, tilt: stretch / 2 };
    const swept = sweptOf(rider, ground, SUN_MASS, GIGAYEAR);
    for (const [along, lost] of [
      stretch ** 2 - swept.stretch ** 2,
      rider.tilt ** 2 - swept.tilt ** 2,
    ].entries()) {
      assert.ok(lost > 0 && near(lying * swept.handed[along], mass * lost, 1e-9), `${stretch}`);
    }
  }
  for (const stretch of [0.15, 0.3]) {
    const [inner, outer] = [15 * AU, 80 * AU];
    const laying = { star: SUN_MASS, near: inner, far: outer, surfaceAt: () => 0.05 };
    const table = tableOf({ ...laying, seeds: [{ mass, orbit }], end, stretch: 0.03 });
    const { swarm } = table;
    const feeding = feedingOf({ ...table, swarm: { ...swarm, copy: () => swarm } });
    const planets = planetsOf(table.bodies, stretch);
    const heldOf = () => swarm.stirredIn(inner, outer)[0] * swarm.solidsIn(inner, outer);
    const before = heldOf();
    eat(feeding, planets, end, 50 * end);
    const lost = mass * (stretch ** 2 - planets[0].stretch ** 2);
    const ratio = (heldOf() - before) / lost;
    assert.ok(ratio > 1 && ratio < 1.25, `${stretch}: ${ratio} times what the body lost`);
  }
});

test("the bodies of Kenyon and Bromley 2008 at 30 to 37 AU stir planetesimals of 100 km and more to the stretch of their figure 1 after 1 and 10 billion years", () => {
  const [inner, outer, count, end] = [30 * AU, 37 * AU, 111, MEGAYEAR];
  const table = tableOf({
    star: SUN_MASS,
    near: inner,
    far: outer,
    surfaceAt: () => 0.01,
    seeds: Array.from({ length: count }, (_, at) => ({
      mass: 0.0026 * EARTH_MASS,
      orbit: inner * (outer / inner) ** ((at + 0.5) / count),
    })),
    end,
    stretch: 1e-3,
  });
  const { swarm } = table;
  const feeding = feedingOf({ ...table, swarm: { ...swarm, copy: () => swarm } });
  let [planets, from] = [planetsOf(table.bodies), end];
  for (const [until, theirs] of [
    [GIGAYEAR, 0.062],
    [10 * GIGAYEAR, 0.134],
  ]) {
    planets = eat(feeding, planets, from, until);
    const stretch = Math.sqrt(swarm.stirredIn(inner, outer)[0]);
    assert.ok(stretch > theirs / 1.25 && stretch < theirs * 1.25, `${stretch} against ${theirs}`);
    from = until;
  }
});

test("planetesimals round a stretched body and lay it flat, some ten times as fast in ten times as many", () => {
  const [end, stretch] = [MEGAYEAR, 0.3];
  const [thin, thick] = [10, 100].map((surface) => {
    const table = tableOf({
      star: SUN_MASS,
      near: 0.3 * AU,
      far: 3 * AU,
      surfaceAt: () => surface,
      seeds: [{ mass: 0.1 * EARTH_MASS, orbit: AU }],
      end,
      stretch: 1e-3,
    });
    const feeding = feedingOf(table);
    const planets = planetsOf(table.bodies).map((one) => ({ ...one, stretch, tilt: stretch / 2 }));
    return [6, 1000].map((until, at) => {
      eat(feeding, planets, (at === 0 ? 1 : 6) * end, until * end);
      return { ...planets[0] };
    });
  });
  for (const [key, began] of [
    ["stretch", stretch],
    ["tilt", stretch / 2],
  ] as const) {
    const ratio = (began - thick[0][key]) / (began - thin[0][key]);
    assert.ok(ratio > 5 && ratio < 20, `${key}: ${ratio} times as fast in ten times as much`);
    assert.ok(thick[1][key] < 0.02 && thick[1][key] > 0, `${key}: ${thick[1][key]}`);
  }
  assert.ok(thin[1].stretch < stretch / 2, `${thin[1].stretch}`);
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
    const { solidsIn, bodyIn } = swarm;
    const ground = { fill, solidsIn, bodyIn };
    const medium: Medium = { star, end: 2 * end, ...ground, viscosity: 1, turbulence: 1 };
    const planets = planetsOf(table.bodies);
    feedingOf(table).feed(planets, end + span);
    for (const [at, { mass, orbit }] of seeds.entries()) {
      const { rates } = coreOf({ mass, orbit, time: end, edge: 0, stirred: stretch }, medium);
      const pace = (planets[at].solids - mass) / span;
      assert.ok(near(pace, rates.solids, 1e-3), `${mass / EARTH_MASS}: ${pace / rates.solids}`);
    }
  }
});

test("steps three times finer leave the same bodies after 5 billion years, their solids together within a tenth", async (t) => {
  for (const [at, made] of [...MADE, madeOf(0.2, 12)].entries()) {
    await t.test(`disk ${at}, round ${made.star / SUN_MASS} Suns`, () => {
      const [one, fine] = [1, 1 / 3].map((share) =>
        eat(made.feeding(share), planetsOf(made.bodies), made.end, 5 * GIGAYEAR),
      );
      const [whole, finer] = [one, fine].map((planets) =>
        sumOf(planets.map(({ solids }) => solids)),
      );
      assert.ok(near(whole, finer, 0.1), `${whole / EARTH_MASS} ${finer / EARTH_MASS}`);
      assert.ok(Math.abs(one.length - fine.length) <= 2, `${one.length} ${fine.length}`);
    });
  }
});

const heldIn = (laid: number, orbit: number, mass: number, stretch: number, grinds: boolean) => {
  const [star, inner, outer] = [0.2 * SUN_MASS, 0.5 * AU, 15 * AU];
  const table = tableOf({
    star,
    near: inner,
    far: outer,
    surfaceAt: (at) => (laid * EARTH_MASS) / (2 * Math.PI * (outer - inner) * at),
    seeds: [{ mass: mass * EARTH_MASS, orbit: orbit * AU }],
    end: 5 * MEGAYEAR,
    stretch,
  });
  return [1, 1 / 3].map((share) => {
    const feeding = feedingOf({ ...table, grinds }, share);
    const [{ solids }] = eat(feeding, planetsOf(table.bodies), table.end, 5 * GIGAYEAR);
    return solids / EARTH_MASS;
  });
};

test("a body holds the same to a hundredth after 5 billion years at steps three times finer, in eight given grounds that lie calm till it stirs them: feeding.md", () => {
  for (const [laid, orbit, mass] of [15, 40].flatMap((laid) =>
    [6, 9].flatMap((orbit) => [0.1, 0.4].map((mass) => [laid, orbit, mass])),
  )) {
    const [one, fine] = heldIn(laid, orbit, mass, 0.01, true);
    assert.ok(near(one, fine, 0.01), `${mass} at ${orbit} in ${laid}: ${one} and ${fine}`);
  }
});

test("so does one that eats and throws its way in through four given grounds, to a twentieth: feeding.md", () => {
  for (const [laid, mass, stretch] of [
    [40, 0.1, 0.01],
    [40, 0.1, 0.1],
    [15, 0.1, 0.1],
    [15, 0.4, 0.1],
  ]) {
    const [one, fine] = heldIn(laid, 9, mass, stretch, false);
    assert.ok(one > 3 * mass, `${mass} in ${laid} grows to ${one}`);
    assert.ok(near(one, fine, 0.05), `${mass} in ${laid} at ${stretch}: ${one} and ${fine}`);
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

test("a disk walked after the gas to 0.05, 0.4, 2 and 5 billion years tells the same in either order, though what lies there was asked on the way", () => {
  for (const made of MADE) {
    const readAt = (age: number, isAsked: boolean) => {
      const walk = made.feeding();
      const feed: Feeding["feed"] = (planets, until) => {
        if (isAsked) {
          walk.told();
        }
        return walk.feed(planets, until);
      };
      const feeding = { ...walk, feed };
      const setup = { star: made.star, luck: 7, surfaceAt: () => SUN_RADIUS };
      return JSON.stringify(encountersOf(made, { ...setup, age: age * GIGAYEAR, feeding }));
    };
    const ages = [0.05, 0.4, 2, 5];
    const up = ages.map((age) => readAt(age, false));
    const down = ages.toReversed().map((age) => readAt(age, true));
    for (const [at, age] of ages.entries()) {
      assert.ok(
        up[at] === down[ages.length - 1 - at],
        `to ${age} round ${made.star / SUN_MASS} Suns`,
      );
    }
  }
});

test("a copy of the ground that is given bodies, eaten from and laid back on leaves the ground it was taken from as it was, in all it tells", () => {
  const { swarm } = tableOf({
    star: SUN_MASS,
    near: 0.5 * AU,
    far: 5 * AU,
    surfaceAt: (orbit) => 100 * (AU / orbit),
    seeds: [],
    end: MEGAYEAR,
    stretch: 0.01,
  });
  swarm.stirTo(0, Number.POSITIVE_INFINITY, [1e-4, 2.5e-5]);
  const zones = [0.3, 0.6, 1, 2, 4.9].map((orbit) => [0.95 * orbit * AU, 1.05 * orbit * AU]);
  const eatFrom = (from: Swarm, lost: boolean) => {
    const [given, rows] = [FREEZING.map(() => 0), noHours()];
    const lump = { mass: 0, root: 0, inverse: 0 };
    const milling = lost ? { share: 0.5 } : undefined;
    for (const [low, high] of zones) {
      from.drain(low, high, 0.3, given, { rows, share: 1 }, lump, milling);
    }
    return { given, rows, lump };
  };
  const tellOf = (from: Swarm) => ({
    zones: zones.map(([low, high]) => ({
      solids: from.solidsIn(low, high),
      touched: from.touchedIn(low, high),
      staying: from.stayingIn(low, high),
      body: from.bodyIn(low, high),
      tail: from.tailIn(low, high),
      stirred: from.stirredIn(low, high),
      share: from.shareWithin(low, high),
    })),
    left: from.left(),
    lying: from.lying(),
    vented: from.vented(),
    pieces: from.pieces(),
    belts: from.belts(),
    eaten: eatFrom(from.copy(), false),
  });
  const before = tellOf(swarm);
  const copy = swarm.copy();
  for (const orbit of [0.3, 0.6, 1, 4.9, 7]) {
    copy.giveBack(orbit * AU, 0.1 * EARTH_MASS);
  }
  const hours = noHours();
  hours[0][3] = 0.1 * EARTH_MASS;
  copy.layBack(
    0.9 * AU,
    1.1 * AU,
    FREEZING.map((_, band) => (band === 0 ? 0.2 * EARTH_MASS : 0)),
    hours,
  );
  copy.stirBy(0, 5 * AU, [0.1, 0.1]);
  eatFrom(copy, true);
  const { surface, height, ...calm } = {
    surface: 100,
    height: 0.03,
    surfaceFall: 1,
    heatFall: 0.5,
  };
  copy.stream(YEAR, [], (at) => Object.assign(at, { ...calm, surface, height, heat: 200 }));
  assert.deepEqual(tellOf(swarm), before);
  assert.notDeepEqual(tellOf(copy), before);
});

const readsBy = (laid: (age: number) => Sketch) =>
  [0.1, 1, 5].map((age) => laid(age * GIGAYEAR).bodies);
const levelsOf = ({ before, mass, lost }: Physics) => [
  ...(before ?? []).map((level) => ({ done: level.done, mass: level.mass })),
  { done: null, mass: mass + lost },
];
const recordsOf = (reads: Body[][], whose: string, isAsked: (gas: number) => boolean) => {
  let [read, grew, late] = [0, 0, 0];
  for (const [at, early] of reads.entries()) {
    for (const { name, parent, freed, physics } of reads.slice(at + 1).flat()) {
      const first = early.find((body) => body.name === name)?.physics;
      if (parent !== 0 || freed !== null || wrapped(physics)) {
        continue;
      }
      if (first === undefined) {
        late += 1;
        continue;
      }
      if (!isAsked(Math.max(first.gas, physics.gas))) {
        continue;
      }
      const [told, whole] = [first, physics].map(levelsOf);
      const label = `${whose}, ${name}`;
      const shown = told.length - 1;
      assert.deepEqual(told.slice(0, shown), whole.slice(0, shown), label);
      assert.ok(near(told[shown].mass, whole[shown].mass, UNTOLD), label);
      read += 1;
      grew += whole.length > told.length ? 1 : 0;
    }
  }
  return { read, grew, late };
};

test("a planet with a ground has one record of its growth at whatever age its system is read, if under a hundredth of it is gas: an earlier read tells the first levels of a later one and shows the next", () => {
  const found = [2, 3, 4, 5, 6, 7, 8].map((seed) => {
    const reads = readsBy((age) => sketchSystem(seed, { star: 0.2 * SUN_MASS, age }));
    return recordsOf(reads, `seed ${seed}`, (gas) => gas < GAS_BEARING);
  });
  const [read, grew, late] = (["read", "grew", "late"] as const).map((key) =>
    sumOf(found.map((one) => one[key])),
  );
  assert.ok(
    read > 20 && grew > 10,
    `${read} bodies read twice, ${grew} grown between, ${late} new`,
  );
});

test("a planet with a ground and a hundredth of gas or more has one record of its growth too", () => {
  for (const world of GROW_WITH_GAS) {
    const reads = readsBy((age) => laidAs(world, age));
    const { read, grew } = recordsOf(reads, world.label, (gas) => gas >= GAS_BEARING);
    assert.ok(read > 1 && grew > 1, `${world.label}: read twice ${read} times, grown in ${grew}`);
  }
});

const sprungAfterGas = () => {
  const table = tableOf({
    star: SUN_MASS,
    near: 0.5 * AU,
    far: 1.5 * AU,
    surfaceAt: () => 100,
    seeds: [0.7, 0.9, 1.3].map((orbit, at) => ({
      orbit: orbit * AU,
      mass: (at === 1 ? 0.1 : 1e-3) * EARTH_MASS,
    })),
    end: MEGAYEAR,
    stretch: 0.01,
  });
  const [bodies, small] = [true, false].map((isBody) =>
    table.bodies.filter(({ solids }) => solids > 0.01 * EARTH_MASS === isBody),
  );
  const made = { ...table, bodies, small };
  const setup = { star: SUN_MASS, luck: 5, age: 5 * GIGAYEAR, surfaceAt: () => SUN_RADIUS };
  const met = encountersOf(made, { ...setup, feeding: feedingOf(made) });
  const histories = historiesOf({ bodies, end: MEGAYEAR }, met.encounters, met.fed);
  const raised = raisedOf(laidZoneOf(1, SUN), settledOf(made, { bodies: met.bodies, histories }));
  return { raised, sprung: met.fed?.sprung ?? [] };
};

test("a seed that becomes a body after the gas begins at the hour it holds a hundredth of an Earth, and one that was a body as the gas ended has no such hour: feeding.md", () => {
  const { raised, sprung } = sprungAfterGas();
  const begun = raised.filter((one) => one.begun !== undefined);
  assert.ok(begun.length > 0 && begun.length < raised.length, `${begun.length} begun`);
  for (const one of begun) {
    const { history, levels, planet } = one;
    const own = sprung.find(({ id }) => id === history.origin);
    assert.ok(own !== undefined && own.time > MEGAYEAR, "a seed that sprang after the gas");
    assert.equal(one.begun, own.time);
    const first = levels[0].mass * planet.solids;
    const [before, then] = [own.time / 1.1, own.time].map(
      (time) => solidsIn(gatheredAt(history.growth, time)) / EARTH_MASS,
    );
    assert.ok(before < 0.01 && then >= 0.01, `${before} Earths a step before and ${then} then`);
    assert.ok(near(first, own.solids, UNTOLD), `${first / own.solids} of it at its first level`);
    assert.equal(raisedBodyOf(one, { world: 1, zone: 0 }).begun, own.time);
  }
});

test("a planet that begins after the gas is listed whole from that hour and not before, if it then holds a twentieth of its last mass, and its system written down and given back is the same: feeding.md", () => {
  const begun = 40 * MEGAYEAR;
  for (const first of [1.1 * BORN_SHARE, 0.4]) {
    const mass = 0.05 * EARTH_MASS;
    const levels = [
      { time: begun, mass: first, gas: 1 },
      { time: 90 * MEGAYEAR, mass: 0.5, gas: 1 },
      { time: 300 * MEGAYEAR, mass: 1, gas: 1 },
    ];
    const late = { orbit: AU, mass, made: { gas: 0 }, moons: [], begun, done: begun, levels };
    const layout: GivenSystem = {
      star: { mass: SUN_MASS },
      prime: 5 * GIGAYEAR,
      zones: [{ planets: [late] }],
    };
    const at = (age: number, given = layout) => sketchSystem(1, { star: null, age, layout: given });
    const planetsAt = (age: number) => at(age).bodies.filter(({ parent }) => parent === 0);
    assert.equal(planetsAt((1 - 1e-4) * begun).length, 0, `${first} of it before its hour`);
    const [fresh] = planetsAt((1 + 1e-4) * begun);
    assert.ok(fresh !== undefined, `${first} of it from its hour`);
    const share = (fresh.physics.mass + fresh.physics.lost) / (first * mass);
    assert.ok(near(share, 1, 0.01), `${share} of its first level`);
    const made = at(5 * GIGAYEAR);
    const given: GivenSystem = JSON.parse(JSON.stringify(describedOf(made)));
    assert.equal(given.zones[0].planets[0].begun, begun);
    assert.deepEqual(at(5 * GIGAYEAR, given).bodies, made.bodies);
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

test("a seed that grew in bare ground tells no stretch of planetesimals: those beside it keep that of the bodies round them, and none eats at them for ever", () => {
  const table = tableOf({
    star: SUN_MASS,
    near: 0.05 * AU,
    far: 0.2 * AU,
    surfaceAt: () => 1e-9,
    seeds: [0.099, 0.115].map((orbit) => ({ mass: EARTH_MASS, orbit: orbit * AU })),
    end: 6.87e6 * YEAR,
    stretch: 1e-8,
    body: 1e6,
  });
  const small = [0.0935, 0.1043].map((orbit) => ({
    ...table.bodies[0],
    solids: 1e-15 * EARTH_MASS,
    orbit: orbit * AU,
    stirred: [0, 0] as [number, number],
  }));
  let steps = 0;
  const least: number[] = [];
  const copy = () => {
    const own = table.swarm.copy();
    const stirredIn: Swarm["stirredIn"] = (...zone) => {
      const squares = own.stirredIn(...zone);
      least.push(...squares);
      steps += 1;
      assert.ok(steps < 1000);
      return squares;
    };
    return { ...own, stirredIn };
  };
  const feeding = feedingOf({ ...table, small, grinds: true, swarm: { ...table.swarm, copy } });
  eat(feeding, planetsOf(table.bodies), table.end, 1.1 * table.end);
  assert.ok(least.length > 0 && least.every((square) => square > 1e-17), `${Math.min(...least)}`);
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

test("bodies of six times their radius in a swarm of 100 kg/m² at 1 AU hold a third of it after 20,000 years and stand 5 to 10 Hill radii apart in the middle, as those Kokubo and Ida 1998 follow, asked where true radii are as large beside Hill's", () => {
  const [star, mass] = [SUN_MASS, 0.001 * EARTH_MASS];
  const density = mass / ((4 / 3) * Math.PI * sizeOf(mass, 0) ** 3);
  const nearer = 6 * Math.cbrt(density / 2000);
  const [inner, outer, year] = [(0.8 * AU) / nearer, (1.2 * AU) / nearer, YEAR / nearer ** 1.5];
  const hillOf = (body: number) => Math.cbrt(body / (3 * star));
  const width = (10 * hillOf(2 * mass) * AU) / nearer;
  const count = Math.round((outer - inner) / width);
  const table = tableOf({
    star,
    near: inner,
    far: outer,
    surfaceAt: () => 100 * nearer ** 2,
    seeds: Array.from({ length: count }, (_, at) => ({ mass, orbit: inner + (at + 0.5) * width })),
    end: 100 * year,
    stretch: 0.0015,
    body: 3e20,
  });
  const whole = table.swarm.left() + count * mass;
  const setup = { star, age: 20_000 * year, surfaceAt: () => SUN_RADIUS };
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
        return (outside.orbit - orbit) / (hillOf((outside.solids + solids) / 2) * middle);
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
    const setup = { star: SUN_MASS, age: 4000 * MEGAYEAR, luck, surfaceAt: () => SUN_RADIUS };
    const met = encountersOf(table, { ...setup, feeding: feedingOf(table) });
    const eaten = (met.fed?.eaten ?? 0) / lying;
    assert.ok(eaten > 1.1 * late && eaten > 0.75, `${eaten} and alone ${late}`);
  }
});
