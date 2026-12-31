import assert from "node:assert/strict";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { laidEach } from "../bin/parts.ts";
import { gatheredOf, type Shared } from "../bin/shares.ts";
import { boundText, nearOf, spareOf } from "../census/bounds.ts";
import { CLAIMS, type Claim, claimed, claimsUnheld, countsTold } from "../census/claimed.ts";
import { LAVA } from "../census/claims/drawn.ts";
import { clearedOnly, hittingOf, outlasted, type Pair } from "../census/claims/measures.ts";
import { MIXED } from "../census/claims/mixes.ts";
import { SHARED } from "../census/claims/shared.ts";
import { SPINS } from "../census/claims/spins.ts";
import { STARS } from "../census/claims/stars.ts";
import { ROUNDED } from "../census/claims/tides.ts";
import { judgedOf, SLOW_ROWS } from "../census/held.ts";
import type { Tally } from "../census/rows.ts";
import type { Blow } from "../src/history.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  GIGAYEAR,
  JUPITER_MASS,
  type Physics,
  SUN_MASS,
  starborn,
  surveySystem,
} from "../src/index.ts";
import { condensesAt, shareOf } from "../src/physics.ts";
import { madeOf } from "../src/probe.ts";
import { FREEZING } from "../src/solids.ts";
import { tracedSystem } from "../src/system.ts";
import type { Surface } from "../src/types.ts";
import {
  CHASING_AT_RIM,
  DRAWS_A_CHASING_PAIR,
  laidAs,
  planOf,
  type World,
  YOUNG_STAR,
} from "./worlds.ts";

const SEED = 6;
const PLAN = { star: null };

const steamedWith = (gas: number): World => ({
  label: `a planet of 5.5 Earths that took ${gas} of its mass as gas, under less light than steam needs`,
  age: 1.2 * GIGAYEAR,
  layout: {
    star: { mass: 0.456 * SUN_MASS },
    zones: [
      {
        planets: [
          {
            orbit: 0.162 * ASTRONOMICAL_UNIT,
            mass: 5.46 * EARTH_MASS,
            stretch: 0,
            told: { gas, damp: 0.004 },
            moons: [],
          },
        ],
      },
    ],
  },
});

const RARE_STARS: (World & { kind: string })[] = [
  { kind: "red giant", suns: 1, age: 11.52 },
  { kind: "white supergiant", suns: 15, age: 0.0142 },
  { kind: "Wolf-Rayet star", suns: 60, age: 0.00462 },
  { kind: "black hole", suns: 30, age: 0.01 },
].map(({ kind, suns, age }) => ({
  kind,
  label: `a ${kind}, born with ${suns} Suns`,
  age: age * GIGAYEAR,
  layout: { star: { mass: suns * SUN_MASS }, zones: [{ planets: [] }] },
}));

const NEARING_MOONS: World = {
  label: "two moons born as heavy as Io and Europa, a little inside their places of today",
  age: 4.5 * GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [
          {
            orbit: 5.2 * ASTRONOMICAL_UNIT,
            mass: JUPITER_MASS,
            moons: [
              { mass: 8.93e22, orbit: 0.9 * 4.217e8, stretch: 0 },
              { mass: 4.8e22, orbit: 0.96 * 6.709e8, stretch: 0 },
            ],
          },
        ],
      },
    ],
  },
};

const FROZEN_UNDER_STEAM = 2e-3 * GIGAYEAR;

const LEFT_BY_LIGHT: World = {
  label: "a planet a fifth of water, whose young star has just let its steam go",
  age: 0.0172 * GIGAYEAR,
  layout: {
    star: { mass: 0.533 * SUN_MASS },
    zones: [
      {
        planets: [
          {
            orbit: 0.36 * ASTRONOMICAL_UNIT,
            mass: 0.46 * EARTH_MASS,
            made: { gas: 0, water: 0.2 },
          },
        ],
      },
    ],
  },
};

const DRAWS_A_SHARER = 18;

const SIXTY_DEGREES_APART: World[] = [
  { suns: 0.6, units: 2, earths: 20, gas: 0.2 },
  { suns: 1, units: 5, earths: 100, gas: 0.8 },
].map(({ suns, units, earths, gas }) => ({
  label: `a planet of ${earths} Earths with a small one sixty degrees from it`,
  age: GIGAYEAR,
  seed: DRAWS_A_SHARER,
  layout: {
    star: { mass: suns * SUN_MASS },
    zones: [
      {
        planets: [{ orbit: units * ASTRONOMICAL_UNIT, mass: earths * EARTH_MASS, made: { gas } }],
      },
    ],
  },
}));

const LIGHT_ICE = 0.003 * EARTH_MASS;
const [STRUCK_BY, FROM_AFAR, AT_TOUCH] = [0.3, 220, 1100];
const GRAZED: Blow = {
  mass: STRUCK_BY * LIGHT_ICE,
  whole: LIGHT_ICE,
  speed: AT_TOUCH,
  heat: 0.5 * STRUCK_BY * (1 - STRUCK_BY) * LIGHT_ICE * FROM_AFAR ** 2,
};

const iceBeyond = (seed: number, blows: Blow[] = []): World => ({
  label: `an icy planet as heavy as 1.4 Plutos, seed ${seed}`,
  age: GIGAYEAR,
  seed,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [
          {
            orbit: 40 * ASTRONOMICAL_UNIT,
            mass: LIGHT_ICE,
            made: { gas: 0, water: 0.4, blows },
          },
        ],
      },
    ],
  },
});

const DRAWS_GRAZING_BLOWS = [1, 2, 5];
const DRAWS_CAUGHT_MOONS = [30, 52, 107];

test("each claim of the census has an id and words of its own, and no id begins another", () => {
  const ids = CLAIMS.map(({ id }) => id);
  assert.equal(new Set(CLAIMS.map(({ says }) => says)).size, CLAIMS.length);
  for (const id of ids) {
    assert.deepEqual(
      ids.filter((other) => `${other}-`.startsWith(`${id}-`)),
      [id],
    );
  }
});

test("a claim a system breaks is told by its words, its seed and its body, and the others are asked all the same", () => {
  const system = tracedSystem(SEED, PLAN);
  const asked = { seed: SEED, system, survey: surveySystem(SEED, PLAN) };
  assert.deepEqual(claimed(asked, "process", {}), { broken: [], known: [] });
  const planet = asked.survey.bodies.find(
    ({ parent, physics }) => parent !== null && !starborn(physics),
  );
  assert.ok(planet !== undefined);
  planet.physics.heat = Number.NaN;
  const tally: Tally = {};
  const { broken, known } = claimed(asked, "process", tally);
  assert.equal(broken[0], `${CLAIMS[0].says}: seed ${SEED}, ${planet.name}`);
  assert.deepEqual(known, []);
  assert.equal(tally["claim-centres-stars 1"], 1);
});

const toldOf = (claim: Claim, world: World): Tally => {
  const { label, seed = 1 } = world;
  const plan = planOf(world);
  const asked = { seed, system: tracedSystem(seed, plan), survey: surveySystem(seed, plan) };
  const tally: Tally = {};
  assert.deepEqual(claimed(asked, claim.layout, tally, [claim]), { broken: [], known: [] }, label);
  return tally;
};

test("given pairs trade places at the rim of a ring, and hold what the census asks of made ones", () => {
  for (const world of CHASING_AT_RIM) {
    const told = toldOf(SHARED, world);
    assert.equal(told["claim-shared-chases"], 1, world.label);
    assert.equal(told["claim-shared-rimmed"], 1, world.label);
  }
});

const CHASING_PAST_ITS_RING: World = {
  label: "two moons that chase past where the ring of a giant of 11 Jupiters has worn away",
  age: 1.8 * GIGAYEAR,
  seed: DRAWS_A_CHASING_PAIR,
  layout: {
    star: { mass: 1.3 * SUN_MASS },
    zones: [
      {
        planets: [
          {
            orbit: 5 * ASTRONOMICAL_UNIT,
            mass: 11 * JUPITER_MASS,
            made: { gas: 0.97 },
            told: {
              ring: [
                {
                  inner: 9.2e7,
                  outer: 2.5e8,
                  mass: 1e21,
                  depth: 1,
                  ice: 1,
                  gas: 0,
                  grain: 1,
                  height: 10,
                  flare: 0,
                  fade: 1,
                  since: 0,
                  lasts: 0.17 * GIGAYEAR,
                  wreck: null,
                },
              ],
              breaks: [0.5 * GIGAYEAR],
              wear: 0.17 * GIGAYEAR,
            },
          },
        ],
      },
    ],
  },
};

test("a given pair that outlives the ring of a heavy giant trades places within the tidal limit its ice had, and holds what the census asks of made ones", () => {
  const told = toldOf(SHARED, CHASING_PAST_ITS_RING);
  assert.equal(told["claim-shared-chases"], 1);
  assert.equal(told["claim-shared-rimmed"], 0);
});

test("a small planet stands ahead of or behind a given one, and holds what the census asks of made ones", () => {
  for (const world of SIXTY_DEGREES_APART) {
    assert.equal(toldOf(SHARED, world)["claim-shared-planets"], 1, world.label);
  }
});

test("a grazing impact leaves a given icy planet a whole moon, and it holds what the census asks of made ones", () => {
  for (const seed of DRAWS_GRAZING_BLOWS) {
    const told = toldOf(MIXED, iceBeyond(seed, [GRAZED]));
    assert.equal(told["claim-mixed-whole"], 1, `seed ${seed}`);
  }
});

test("a given icy planet catches a moon of another make than its own, and it holds what the census asks of made ones", () => {
  for (const seed of DRAWS_CAUGHT_MOONS) {
    assert.equal(toldOf(MIXED, iceBeyond(seed))["claim-mixed-caught"], 1, `seed ${seed}`);
  }
});

test("a given star in its first million years has a disk of gas, and holds what the census asks of made ones", () => {
  assert.equal(toldOf(STARS, YOUNG_STAR)["claim-stars-gassy"], 1);
});

test("a given moon long rounded is kept stretched by the resonance its tide brought it to, and holds what the census asks of made ones", () => {
  assert.equal(toldOf(ROUNDED, NEARING_MOONS)["claim-rounded-forced"], 1);
});

const lockedBy = (lockSeed: number): World => ({
  label: `a Mercury that draws its lock by the seed ${lockSeed}`,
  age: 4.5 * GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS, vigor: 0.5, luck: 0.5 },
    zones: [
      {
        planets: [
          {
            orbit: 0.387 * ASTRONOMICAL_UNIT,
            mass: 0.0553 * EARTH_MASS,
            stretch: 0.2056,
            tilt: 0,
            told: madeOf(0.0553 * EARTH_MASS, { kept: 1e-5, iron: 0.7, vigor: 0.7 }),
            lockSeed,
            moons: [],
          },
        ],
      },
    ],
  },
});

test("a given Mercury ends in 3:2 or 2:1 by the draw of its lock, and holds what the census asks of made ones", () => {
  const ended = (state: string) =>
    [1, 2, 3, 4, 5, 6, 7, 8].filter(
      (lockSeed) => toldOf(SPINS, lockedBy(lockSeed))[`claim-spins-${state}`] === 1,
    ).length;
  const [twice, half] = [ended("2"), ended("1.5")];
  assert.ok(twice > 0 && half > 0, `${twice} in 2:1, ${half} in 3:2`);
});

test("given stars near and past their end are of each rare kind, and hold what the census asks of made ones", () => {
  for (const world of RARE_STARS) {
    assert.equal(toldOf(STARS, world)[`claim-stars-holds ${world.kind}`], 1, world.label);
  }
});

test("lava whose ocean has frozen lies under steam that still owes its heat, and under none that has had the time to give it back", () => {
  const { label, age } = LEFT_BY_LIGHT;
  const plan = planOf(LEFT_BY_LIGHT);
  const survey = surveySystem(1, plan);
  const saidAt = (times: number, cooled = 1) => {
    const system = tracedSystem(1, plan);
    const [planet] = system.bodies.filter(({ parent }) => parent !== null);
    const { impacts } = planet.physics;
    assert.ok(impacts !== undefined && impacts !== null);
    planet.physics.impacts = { ...impacts, since: FROZEN_UNDER_STEAM };
    planet.physics.age = times * age;
    const past = [{ since: FROZEN_UNDER_STEAM, heat: planet.physics.heat }] as Surface[];
    planet.physics.vent = { carbon: 0, held: 0, redox: 0, redoxNow: 0, ferric: 0, past };
    planet.physics.heat *= cooled;
    const tally: Tally = {};
    const { broken } = claimed({ seed: 1, system, survey }, LAVA.layout, tally, [LAVA]);
    return { broken, cooling: tally["claim-lava-cooling"] ?? 0 };
  };
  assert.deepEqual(saidAt(1), { broken: [], cooling: 1 }, label);
  assert.deepEqual(
    saidAt(2.5, 0.65),
    { broken: [], cooling: 1 },
    `${label}, its steam more than half cooled`,
  );
  const older = saidAt(10);
  assert.equal(older.cooling, 0);
  assert.equal(older.broken.length, 1);
  assert.match(older.broken[0], /^lava lies where /);
});

test("lava lies under the steam of planets a third of water in light that lets it rain by the pull of their ground and not by that of their water laid on it", () => {
  for (const units of [0.1033, 0.1036, 0.1039]) {
    const label = `2.8 Earths a third of water, at ${units} AU from 0.3 Suns`;
    const planet = {
      orbit: units * ASTRONOMICAL_UNIT,
      mass: 2.8 * EARTH_MASS,
      made: { gas: 0, water: 0.35 },
      moons: [],
    };
    const layout = { star: { mass: 0.3 * SUN_MASS }, zones: [{ planets: [planet] }] };
    const plan = planOf({ label, age: GIGAYEAR, layout });
    const system = tracedSystem(1, plan);
    const [star, watery] = system.bodies.map(({ physics }) => physics);
    const { mass, radius, light, air, gases, impacts } = watery;
    const steam = shareOf({ gases }, "water") * air;
    assert.ok(light < condensesAt(mass, radius, star.heat, steam), label);
    assert.ok(impacts !== undefined && impacts !== null, label);
    watery.impacts = { ...impacts, since: FROZEN_UNDER_STEAM };
    const tally: Tally = {};
    const asked = { seed: 1, system, survey: surveySystem(1, plan) };
    const { broken } = claimed(asked, LAVA.layout, tally, [LAVA]);
    assert.deepEqual([broken, tally["claim-lava-steam"]], [[], 1], label);
  }
});

const MEGAYEAR = GIGAYEAR / 1000;

interface Icy {
  earths: number;
  units: number;
  gas: number;
  ice: number;
  suns: number;
  after: number;
}

const NINE_UNITS: Icy = { earths: 0.26, units: 9, gas: 1.6e-4, ice: 0.4, suns: 1, after: 0.5 };
const UNDER_HYDROGEN: Icy = {
  ...{ earths: 0.17, units: 14.9, gas: 1.6e-3, ice: 0.42, suns: 0.3, after: 0.8 },
};

const gatheredBy = (whole: number, icy = NINE_UNITS): World => {
  const { earths, units, gas, ice, suns, after } = icy;
  const [mass, orbit] = [earths * EARTH_MASS, units * ASTRONOMICAL_UNIT];
  const ices = FREEZING.filter((heat) => heat < 200).length;
  const gathered = (time: number, share: number) => ({
    ...{ time: time * MEGAYEAR, orbit, stretch: 0, stirred: 0, fresh: 0, gas: share * gas * mass },
    pebbles: FREEZING.map(() => 0),
    boulders: FREEZING.map((heat) =>
      heat < 200 ? (ice * share * mass) / ices : heat === 350 ? (1 - ice) * share * mass : 0,
    ),
  });
  const since = whole * MEGAYEAR;
  const planet = {
    ...{ mass, orbit, stretch: 0, made: { gas, water: ice / 2 }, moons: [], done: since },
    levels: [{ time: since, mass: 1, gas: 1 }],
    history: {
      ...{ origin: 0, since, orbit, solids: mass, gas: gas * mass, joinings: [], marks: [] },
      growth: [gathered(whole - 0.9, 0.01), gathered(whole, 1)],
    },
  };
  return {
    label: `an icy planet of ${earths} Earths at ${units} AU, whole ${whole} million years after the first solids`,
    age: since + after * MEGAYEAR,
    layout: { star: { mass: suns * SUN_MASS }, zones: [{ planets: [planet] }] },
  };
};

test("a given bare planet that turns in twice the light that melts rock is molten, and the census tells one that lies solid there", () => {
  const plan = planOf({
    label: "a Mercury at 0.2 AU from two Suns",
    age: 0.5 * GIGAYEAR,
    layout: {
      star: { mass: 2 * SUN_MASS, vigor: 0.5, luck: 0.5 },
      zones: [
        {
          planets: [
            {
              orbit: 0.2 * ASTRONOMICAL_UNIT,
              mass: 0.0553 * EARTH_MASS,
              stretch: 0.2056,
              tilt: 0,
              told: madeOf(0.0553 * EARTH_MASS, { kept: 1e-5, iron: 0.7, vigor: 0.7 }),
              moons: [],
            },
          ],
        },
      ],
    },
  });
  const survey = surveySystem(1, plan);
  const saidAt = (cooler: number) => {
    const system = tracedSystem(1, plan);
    system.bodies[1].physics.heat *= cooler;
    const tally: Tally = {};
    const { broken } = claimed({ seed: 1, system, survey }, LAVA.layout, tally, [LAVA]);
    return { broken: broken.length, blazed: tally["claim-lava-blazed"] ?? 0 };
  };
  assert.deepEqual(saidAt(1), { broken: 0, blazed: 1 });
  assert.deepEqual(saidAt(0.7), { broken: 1, blazed: 0 });
});

test("lava lies far from a star under steam that aluminium 26 keeps aloft in a planet gathered early, and not in one gathered late", () => {
  const saidOf = (whole: number) => {
    const plan = planOf(gatheredBy(whole));
    const system = tracedSystem(1, plan);
    const tally: Tally = {};
    const asked = { seed: 1, system, survey: surveySystem(1, plan) };
    const { broken } = claimed(asked, LAVA.layout, tally, [LAVA]);
    return { broken, rock: tally["claim-lava-rock"] ?? 0 };
  };
  assert.deepEqual(saidOf(1.1), { broken: [], rock: 1 });
  assert.deepEqual(saidOf(4), { broken: [], rock: 0 });
});

test("lava lies under steam that would rain alone where hydrogen keeps the ground that hot, and not once the hydrogen is taken away", () => {
  const saidOf = (gas: number, isStripped: boolean) => {
    const plan = planOf(steamedWith(gas));
    const system = tracedSystem(1, plan);
    const { physics } = system.bodies[1];
    const { air, gases } = physics;
    const [hydrogen] = gases;
    if (isStripped) {
      physics.gases = gases.map((share, at) => (at === 0 ? 0 : share / (1 - hydrogen)));
      physics.air = air * (1 - hydrogen);
    }
    const tally: Tally = {};
    const asked = { seed: 1, system, survey: surveySystem(1, plan) };
    const { broken } = claimed(asked, LAVA.layout, tally, [LAVA]);
    return { broken: broken.length, held: tally["claim-lava-held"] ?? 0 };
  };
  assert.deepEqual(saidOf(8e-5, false), { broken: 0, held: 1 });
  assert.deepEqual(saidOf(8e-5, true), { broken: 1, held: 0 });
  assert.deepEqual(saidOf(0, false), { broken: 0, held: 0 });
});

test("a claim whose counts are out of their bounds is told by its words", () => {
  for (const layout of ["process", "empirical"] as const) {
    const told = claimsUnheld({}, layout).broken;
    const [words] = CLAIMS.filter((claim) => claim.layout === layout).map(({ says }) => says);
    assert.ok(told.length > 0 && told.some((line) => line.startsWith(`${words}: `)), `${told}`);
  }
});

test("each count of a claim is told once with its bounds and what is to spare, and apart when near them", () => {
  const spares = [
    [{ over: 5 }, 6, 0],
    [{ over: 12.4 }, 14, 1],
    [{ least: 2.08 }, 2, -1],
    [{ least: 3 }, 3, 0],
    [{ under: 60 }, 59, 0],
    [{ over: 20, under: 45 }, 40, 4],
    [{ most: 0 }, 0, 0],
    [{ most: 7.5 }, 9, -2],
  ] as const;
  for (const [asked, count, spare] of spares) {
    assert.equal(spareOf({ what: "bodies", count, ...asked }), spare, JSON.stringify(asked));
  }
  const asked = { what: "bodies", over: 5 };
  assert.deepEqual(
    [6, 9, 12, 400].map((count) => nearOf({ ...asked, count })),
    [true, true, false, false],
  );
  assert.equal(nearOf({ what: "bodies", most: 0, count: 0 }), false);
  assert.equal(boundText({ ...asked, count: 6 }), "bodies 6, asked over 5, 0 to spare");
  assert.equal(boundText({ ...asked, count: 4 }), "bodies 4, asked over 5, 2 past it");
  assert.equal(boundText({ what: "holes", count: 4 }), "holes 4, asked of given worlds alone");
  const claim = (id: string, todo?: string): Claim => ({
    id,
    says: `claim ${id}`,
    layout: "process",
    ...(todo === undefined ? {} : { todo }),
    asks: () => {},
    bounds: (told) => [{ ...asked, count: told("bodies") }],
  });
  const claims = [claim("few"), claim("some"), claim("many"), claim("held", "it lacks bodies")];
  const tally = {
    "claim-few-bodies": 4,
    "claim-some-bodies": 6,
    "claim-many-bodies": 400,
    "claim-held-bodies": 1,
  };
  assert.deepEqual(claimsUnheld(tally, "process", claims), {
    told: [
      "claim many: bodies 400, asked over 5, 394 to spare",
      "claim held: bodies 1, asked over 5, 5 past it",
    ],
    near: ["claim some: bodies 6, asked over 5, 0 to spare"],
    broken: ["claim few: bodies 4, asked over 5, 2 past it"],
    slack: [],
  });
  assert.deepEqual(
    countsTold({}, "process", claims),
    claims.map(({ says }) => `${says}: bodies 0, asked over 5, 6 past it`),
  );
});

test("the shares of a census are counted together though one is red or missing, and tell why no sheet is made of them", () => {
  const head = "one code";
  const shareOf = (at: number, red: string[] = []): Shared => ({
    head,
    at,
    of: 3,
    tally: { systems: at + 1 },
    found: [],
    lives: [],
    detailed: [],
    ended: [],
    red,
  });
  const whole = gatheredOf([shareOf(2), shareOf(0), shareOf(1)], head);
  assert.deepEqual([whole.tally, whole.red, whole.whole], [{ systems: 6 }, [], true]);
  const red = gatheredOf([shareOf(0), shareOf(1, ["it is flawed."]), shareOf(2)], head);
  assert.deepEqual(
    [red.tally, red.red, red.whole],
    [{ systems: 6 }, ["Share 1 of 3 is red: it is flawed."], true],
  );
  const missing = gatheredOf([shareOf(0), shareOf(2)], head);
  assert.deepEqual(
    [missing.tally, missing.red, missing.whole],
    [{ systems: 4 }, ["Of 3 shares 1 are missing."], false],
  );
  assert.throws(() => gatheredOf([shareOf(0), shareOf(0), shareOf(1)], head), /each once/);
  assert.throws(() => gatheredOf([shareOf(0)], "other code"), /other code/);
  assert.throws(() => gatheredOf([], head), /each once/);
});

const partOf = (never: number, seeds: number[]) => {
  const ended: number[] = [];
  const file = fileURLToPath(new URL("./part.ts", import.meta.url));
  const laid = laidEach<{ seed: number }>(
    seeds,
    (done) => [file, ...[never, done, ...seeds].map(String)],
    (seed) => ended.push(seed),
  );
  return { laid, ended };
};

test("a share goes on past a seed that never ends, and past no worker that fails otherwise", async () => {
  for (const never of [1, 3, 5]) {
    const { laid, ended } = partOf(never, [1, 2, 3, 4, 5]);
    const left = [1, 2, 3, 4, 5].filter((seed) => seed !== never);
    assert.deepEqual(
      (await laid).map(({ seed }) => seed),
      left,
    );
    assert.deepEqual(ended, [never]);
  }
  await assert.rejects(partOf(3, [1, -2, 4]).laid, /stopped with code 1 at seed -2/);
});

test("a census without a seed that was ended asks its claims of the others, but for one that names it, and its count rises", () => {
  const shares = [[1159], []].map(
    (ended, at): Shared => ({
      head: "one code",
      at,
      of: 2,
      tally: { systems: 750 - ended.length },
      found: [],
      lives: [],
      detailed: [],
      ended,
      red: [],
    }),
  );
  const { tally, ended, red, whole } = gatheredOf(shares, "one code");
  assert.deepEqual([tally, ended, red, whole], [{ systems: 1499 }, [1159], [], true]);
  const claim = (id: string, names: number[] = []): Claim => ({
    id,
    says: `claim ${id}`,
    layout: "process",
    names,
    asks: () => {},
    bounds: (_, systems) => [{ what: "systems", count: tally.systems, least: systems }],
  });
  const claims = [claim("all"), claim("other", [7]), claim("named", [7, 1159])];
  const unheld = claimsUnheld(tally, "process", claims, ended);
  assert.deepEqual(unheld.broken, [
    "claim named: it names seed 1159, which was ended as over its time",
  ]);
  const row = SLOW_ROWS.process;
  assert.deepEqual(
    judgedOf({ [row]: ended.length }, { [row]: { most: 0, cause: "none" } }, [row]).rose,
    ["rose: slow 1 over 0 held"],
  );
});

test("a claim broken beyond the seeds it is held for is told apart, and only more such systems than are held fail it", () => {
  const most = 3;
  const claim: Claim = {
    id: "made",
    says: "a claim no system holds",
    layout: "process",
    known: { beyond: (seed) => seed > SEED, most, cause: "it is made for this test" },
    asks: ({ seed }) => assert.fail(`seed ${seed}`),
    bounds: () => [],
  };
  const system = tracedSystem(SEED, PLAN);
  const survey = surveySystem(SEED, PLAN);
  const tally: Tally = {};
  const [within, beyond] = [SEED, SEED + 1].map((seed) =>
    claimed({ seed, system, survey }, claim.layout, tally, [claim]),
  );
  assert.deepEqual(within, { broken: [`${claim.says}: seed ${SEED}`], known: [] });
  assert.deepEqual(beyond, { broken: [], known: [`${claim.says}: seed ${SEED + 1}`] });
  assert.deepEqual(tally, { "claim-made-known": 1 });
  const linesAt = (count: number) => {
    const { broken, slack } = claimsUnheld({ "claim-made-known": count }, claim.layout, [claim]);
    const words = `${claim.says}: ${count} systems beyond its seeds break it, ${most} held`;
    return [broken.includes(words), slack.includes(words)];
  };
  assert.deepEqual([most - 1, most, most + 1].map(linesAt), [
    [false, true],
    [false, false],
    [true, false],
  ]);
});

test("a claim with a todo is told once it holds, and never while it does not", () => {
  const faults: Record<string, { shown: Tally; gone: Tally }> = {
    stirred: { shown: {}, gone: { "claim-stirred-stirred": 6 } },
    cleared: { shown: { "claim-cleared-overdue": 1 }, gone: {} },
    "large-moons": {
      shown: { "claim-large-moons-midway": 45, "claim-large-moons-lunar": 1 },
      gone: { "claim-large-moons-midway": 45, "claim-large-moons-lunar": 2 },
    },
  };
  const open = CLAIMS.filter(({ todo }) => todo !== undefined);
  assert.deepEqual(open.map(({ id }) => id).sort(), Object.keys(faults).sort());
  for (const { id, layout, says } of open) {
    const toldWith = (tally: Tally) =>
      claimsUnheld(tally, layout).broken.filter((line) => line.startsWith(`${says}: `));
    assert.deepEqual(toldWith(faults[id].shown), [], id);
    assert.equal(toldWith(faults[id].gone).length, 1, id);
  }
});

const beside = (inner: [earths: number, stretch: number], outer: typeof inner): World => ({
  label: `${inner[0]} Earths at 0.1 AU stretched ${inner[1]}, ${outer[0]} at 0.33 AU stretched ${outer[1]}`,
  age: GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [inner, outer].map(([earths, stretch], index) => ({
          orbit: [0.1, 0.33][index] * ASTRONOMICAL_UNIT,
          mass: earths * EARTH_MASS,
          stretch,
          moons: [],
        })),
      },
    ],
  },
});

test("two planets crossed now and twelve hit times ago outlast their hit, and two crossed only of late do not; one a giant crosses is told apart: encounters-clock.md", () => {
  const crossing = beside([1, 0.3], [1, 0.7]);
  const [star, ...planets] = laidAs(crossing).bodies;
  const pair = planets.slice(0, 2) as Pair;
  const hitting = hittingOf(...pair, star.physics.mass);
  assert.ok(hitting < 0.1 * GIGAYEAR, `${hitting / GIGAYEAR} Gyr`);
  const asked: number[] = [];
  const readOf = (world: World) => (age: number) => {
    asked.push(age);
    return laidAs(world, age).bodies;
  };
  assert.equal(
    outlasted(pair, star.physics, () => 0, readOf(crossing)),
    true,
  );
  const late = 0.99 * GIGAYEAR;
  assert.equal(
    outlasted(pair, star.physics, () => late, readOf(crossing)),
    true,
  );
  assert.deepEqual(asked, [star.physics.age - hitting, late]);
  assert.equal(
    outlasted(pair, star.physics, () => 0, readOf(beside([1, 0], [1, 0]))),
    false,
  );
  const { mass } = star.physics;
  assert.equal(
    outlasted(pair, { mass, age: 0.9 * hitting }, () => 0, readOf(crossing)),
    false,
  );
  assert.equal(asked.length, 3);

  assert.equal(clearedOnly(pair, mass), false);
  const swept = laidAs(beside([70, 0.3], [230, 0.7])).bodies.slice(1, 3) as Pair;
  assert.equal(clearedOnly(swept, mass), true);
});

test("lava lies far from a star where hydrogen holds back the heat of aluminium 26, and not once either is gone", () => {
  const plan = planOf(gatheredBy(1.16, UNDER_HYDROGEN));
  const saidOf = (change: (physics: Physics) => void) => {
    const system = tracedSystem(1, plan);
    change(system.bodies[1].physics);
    const tally: Tally = {};
    const asked = { seed: 1, system, survey: surveySystem(1, plan) };
    const { broken } = claimed(asked, LAVA.layout, tally, [LAVA]);
    return { broken: broken.length, aluminium: tally["claim-lava-aluminium"] ?? 0 };
  };
  assert.deepEqual(
    saidOf(() => {}),
    { broken: 0, aluminium: 1 },
  );
  assert.deepEqual(
    saidOf((physics) => {
      physics.age = 10 * MEGAYEAR;
    }),
    { broken: 1, aluminium: 0 },
  );
  assert.deepEqual(
    saidOf((physics) => {
      const [hydrogen] = physics.gases;
      physics.gases = physics.gases.map((share, at) => (at === 0 ? 0 : share / (1 - hydrogen)));
      physics.air *= 1 - hydrogen;
    }),
    { broken: 1, aluminium: 0 },
  );
});
