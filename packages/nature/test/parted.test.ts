import assert from "node:assert/strict";
import { test } from "node:test";
import { sunOf } from "../forming/seen.ts";
import type { GivenStar } from "../src/companions.ts";
import type { GivenSystem } from "../src/given.ts";
import { ROCK_START, warmthOf } from "../src/heat.ts";
import type { History } from "../src/history.ts";
import { interiorOf, quickestOf, solidOf, solidWidth } from "../src/interior.ts";
import { partingIn, partingOf } from "../src/parted.ts";
import { RUNNY } from "../src/parting.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, SUN_GLOW, SUN_MASS, YEAR } from "../src/physics.ts";
import { solarSurvey } from "../src/runs.ts";
import { sectionOf } from "../src/section.ts";
import { FREEZING } from "../src/solids.ts";
import { recordFor, tracedSystem } from "../src/system.ts";
import { type Bands, GASES, type Parting, type Physics } from "../src/types.ts";
import { WATER_TRIPLE } from "../src/vapor.ts";
import { iceAlbedo } from "../src/whiteness.ts";

const MEGAYEAR = 1e6 * YEAR;
const EARTH = 5.972e24;
const ICES = FREEZING.filter((heat) => heat < 200).length;
const ROCKY = FREEZING.findLastIndex((heat) => heat < 400);
const MIXED: Parting = { core: 0, metal: 0, rock: 0, ice: 0 };
const PARTED: Parting = { core: 1, metal: 0, rock: 1, ice: 1 };
const ICY = { iron: 0.2, rock: 0.4, ice: 0.4 };
const DRY = { iron: 0.32, rock: 0.68, ice: 0 };

const close = (one: number, two: number, room: number) => Math.abs(one / two - 1) < room;

test("a body told as parted has the layers of one that is not told at all, to the last digit of its mass: parting.md", () => {
  for (const [mass, shares] of [
    [1e-2 * EARTH, ICY],
    [EARTH, ICY],
    [EARTH, DRY],
  ] as const) {
    const plain = solidOf(mass, shares);
    const told = solidOf(mass, { ...shares, parting: PARTED });
    assert.deepEqual(
      told.layers.map(({ matter }) => matter),
      plain.layers.map(({ matter }) => matter),
    );
    for (const [at, layer] of told.layers.entries()) {
      assert.ok(close(layer.radius, plain.layers[at].radius, 1e-3), `${mass} ${at}`);
      assert.ok(close(layer.mass, plain.layers[at].mass, 1e-3), `${mass} ${at}`);
    }
  }
});

test("a film of clear ice, however thin, is the top layer of a parted body as it is of one that is whole: parting.md", () => {
  for (const ice of [1e-4, 1.5e-5, 1e-6]) {
    const shares = { iron: 0.3, rock: 0.7 - ice, ice };
    for (const parting of [undefined, { core: 0, metal: 1, rock: 1, ice: 1 }]) {
      const { layers } = solidOf(4e-3 * EARTH, { ...shares, ...(parting && { parting }) });
      assert.equal(layers.at(-1)?.matter, "ice", `${ice} ${parting === undefined}`);
    }
  }
});

test("a mix all through is one layer of even density at low pressure, and the more of it parts the more its mass draws to the middle: parting.md", () => {
  const mass = 4e-4 * EARTH;
  const mixed = solidOf(mass, { ...ICY, parting: MIXED });
  assert.deepEqual(
    mixed.layers.map(({ matter }) => matter),
    ["blend"],
  );
  assert.ok(close(mixed.turning, 0.4, 0.01), `${mixed.turning}`);
  let last = mixed.turning;
  for (const share of [0.1, 0.3, 0.6, 1]) {
    const parting = { core: share, metal: 0, rock: share, ice: share };
    const { turning, layers } = solidOf(mass, { ...ICY, parting });
    assert.ok(turning < last, `${share} ${turning} ${last}`);
    last = turning;
    const core = layers.find(({ matter }) => matter === "iron");
    assert.ok(close(core?.mass ?? 0, share * ICY.iron * mass, 1e-3), `${share} ${core?.mass}`);
  }
});

test("metal left among the rock makes the rock denser and the core smaller, and keeps the width of the whole within two percent: parting.md", () => {
  const mass = 0.1 * EARTH;
  const plain = solidWidth(mass, DRY);
  const whole = solidOf(mass, DRY);
  for (const core of [0, 0.4, 0.8]) {
    const inside = solidOf(mass, {
      ...DRY,
      parting: { core, metal: 1 - core, rock: 1, ice: 1 },
    });
    assert.ok(close(inside.radius, plain, 0.02), `${core} ${inside.radius} ${plain}`);
    assert.ok(inside.turning > whole.turning, `${core}`);
    const rock = inside.layers.find(({ matter }) => matter === "rock");
    const heavy = DRY.rock + DRY.iron * (1 - core);
    assert.ok(close(rock?.mass ?? 0, heavy * mass, 1e-3), `${core} ${rock?.mass}`);
  }
});

test("the water a body holds in its air or drinks into its rock is taken from its sea and never from the mix below it: parting.md", () => {
  const mass = 0.05 * EARTH;
  const parting = { core: 0.5, metal: 0.1, rock: 0.6, ice: 0.6 };
  const mixUnder = (heat: number, air: number) => {
    const gases = GASES.map((gas) => (gas === "water" ? air : 0));
    const body = { mass, radius: solidWidth(mass, ICY), heat, glow: 0, gas: 0, air, gases };
    const { layers } = interiorOf({ ...body, ...ICY, parting }) ?? { layers: [] };
    return layers.find(({ matter }) => matter === "blend")?.mass ?? 0;
  };
  const cold = mixUnder(100, 0);
  assert.ok(close(cold, (0.2 * 0.4 + 0.4 * 0.4 + 0.4 * 0.4) * mass, 1e-3), `${cold / mass}`);
  for (const air of [1e6, 1e8]) {
    assert.ok(close(mixUnder(900, air), cold, 1e-3), `${air} ${mixUnder(900, air) / cold}`);
  }
});

test("water the walk lays as a sea, open or frozen, lies apart however little of it the record let rise, and a body it never gave a sea keeps its mix: parting.md", () => {
  const mass = 0.05 * EARTH;
  const parting = { core: 0.9, metal: 0.05, rock: 0.99, ice: 0.07 };
  const body = { mass, radius: solidWidth(mass, ICY), heat: 270, glow: 0, gas: 0, ...ICY, parting };
  const covered = (flooded: number, open: number): Bands => ({
    ...{ open, wet: flooded, flooded, ice: flooded - open, cold: 250, warm: 280, low: 0, high: 0 },
    ...{ edges: [], snow: [], bare: [], salt: 0, facing: false, stores: [] },
  });
  const apart = (bands?: Bands) => {
    const { layers } = interiorOf({ ...body, ...(bands === undefined ? {} : { bands }) }) ?? {
      layers: [],
    };
    const clear = layers.filter(({ matter }) => matter === "ice");
    return clear.reduce((sum, layer) => sum + layer.mass, 0) / (ICY.ice * mass);
  };
  assert.ok(close(apart(), parting.ice, 1e-3), `${apart()}`);
  assert.ok(close(apart(covered(0, 0)), parting.ice, 1e-3), `${apart(covered(0, 0))}`);
  for (const bands of [covered(1, 0.9), covered(0.4, 0)]) {
    assert.ok(close(apart(bands), 1, 1e-6), `${bands.flooded}: ${apart(bands)}`);
  }
});

test("what a walked body tells of its layers adds up to all its metal, rock and ice, and a body that parted whole tells nothing: parting.md", () => {
  const shell = (iron: number, rock: number, ice: number) => ({
    iron,
    rock,
    ice,
    joules: 0,
    spent: 0,
  });
  const [core, sea] = [3, 2].map((mass) => ({ mass, joules: 0 }));
  const mixed = { core, sea, stones: [shell(1, 5, 0)], mixes: [shell(1, 5, 6)] };
  assert.deepEqual(partingIn(mixed), { core: 0.6, metal: 0.2, rock: 0.5, ice: 0.25 });
  assert.equal(partingIn({ core, sea, stones: [shell(0, 10, 0)], mixes: [] }), null);
});

const gathering = (time: number, mass: number, band = ROCKY) => ({
  time: time * MEGAYEAR,
  orbit: 2 * ASTRONOMICAL_UNIT,
  stretch: 0,
  pebbles: FREEZING.map(() => 0),
  boulders: FREEZING.map((_, at) => (at === band ? mass : 0)),
  stirred: 0,
  fresh: 0,
  gas: 0,
});

const gatheredTo = (mass: number, seed: number): History => ({
  ...{ origin: 0, since: 3 * MEGAYEAR, orbit: 2 * ASTRONOMICAL_UNIT, solids: mass, gas: 0 },
  growth: [gathering(0.01, seed * mass), gathering(1, 0.6 * mass), gathering(3, mass)],
  joinings: [],
  marks: [],
});

const laidWith = (
  mass: number,
  kin: GivenStar[],
  age: number,
  seed = 0.1,
  history = gatheredTo(mass, seed),
  water = 0,
) => {
  const planet = {
    ...{ mass, made: { gas: 0, water, beyond: water > 0 }, moons: [], done: history.since },
    ...{ orbit: 2 * ASTRONOMICAL_UNIT, stretch: 0 },
    levels: [{ time: history.since, mass: 1, gas: 1 }],
    history,
  };
  const star = { mass: SUN_MASS, kin };
  const layout: GivenSystem = { star, zones: [{ planets: [planet] }] };
  return tracedSystem(1, { star: null, age: age * MEGAYEAR, layout });
};

const readAt = (age: number): Physics => laidWith(0.05 * EARTH_MASS, [], age).bodies[1].physics;

const lateTo = (mass: number, from: number, band = ROCKY): History => ({
  ...gatheredTo(mass, 0.01),
  since: (from + 3) * MEGAYEAR,
  growth: [
    gathering(from, 0.01 * mass, band),
    gathering(from + 1, 0.6 * mass, band),
    gathering(from + 3, mass, band),
  ],
});

test("a planet is told as it gathers: its mass by its record, the core that grows in it and the heats inside, until it is whole: parting.md", () => {
  const ages = [0.05, 0.3, 1, 2.9];
  const read = ages.map(readAt);
  const sunk = read.map(({ parting }) => parting?.core ?? 1);
  assert.ok(sunk[0] < 0.01 && sunk[1] > 0.05, `${sunk}`);
  for (const [at, physics] of read.entries()) {
    const age = ages[at];
    const share = age < 1 ? 0.1 + (0.5 * (age - 0.01)) / 0.99 : 0.6 + 0.2 * (age - 1);
    assert.ok(
      close(physics.mass, share * 0.05 * EARTH_MASS, 1e-3),
      `${age} ${physics.mass / share / EARTH_MASS}`,
    );
    const { heats } = physics;
    assert.ok(heats !== undefined && heats.rock.length > 0, `${age}`);
    assert.equal(heats.core !== null, sunk[at] > 0);
    const { zones } = sectionOf(physics, null) ?? { zones: [] };
    assert.equal(zones[0].stuff === "iron", sunk[at] > 1e-4, `${age} ${zones[0].stuff}`);
    const [foot] = heats.rock;
    const rock = zones.find(({ stuff }) => stuff === "rock");
    assert.ok(rock !== undefined && (rock.heat ?? 0) > 0.99 * foot.foot, `${age}`);
    assert.equal(rock.solid, foot.melt <= RUNNY, `${age}`);
    assert.equal(zones[zones.length - 1].top, physics.heat);
  }
  assert.equal(readAt(3.1).heats, undefined);
});

test("the rock of a body goes on from the heat its growth left it, whether it gathered cool or melted: heat.md", () => {
  const lately = (mass: number, from: number, age: number) =>
    laidWith(mass, [], from + age, 0.01, lateTo(mass, from)).bodies[1].physics;
  const small = 2e-3 * EARTH_MASS;
  const [last] = lately(small, 6, 2.999).heats?.rock ?? [];
  const young = lately(small, 6, 3.01);
  const { warmed } = young.vent?.molten ?? {};
  assert.ok(last !== undefined && warmed !== undefined);
  assert.ok(warmed.rock > 200 && warmed.rock < 700, `${warmed.rock}`);
  assert.ok(warmed.rock < 1.02 * Math.max(last.foot, last.top), `${warmed.rock} ${last.foot}`);
  assert.ok(close(warmthOf(young, null)?.mantle ?? 0, warmed.rock, 0.02));
  const older = warmthOf(lately(small, 6, 500), null)?.mantle ?? 0;
  assert.ok(older > warmed.rock + 100, `${older} after ${warmed.rock}`);
  const hot = readAt(6);
  const { fresh, ...spent } = hot.vent?.molten ?? { from: 0, to: 0 };
  const grown = warmthOf(readAt(2.999), null)?.mantle ?? 0;
  assert.ok(fresh === true && grown > ROCK_START, `${grown}`);
  assert.ok(close(spent.warmed?.rock ?? 0, grown, 0.01), `${spent.warmed?.rock} after ${grown}`);
  const [with26, without] = [undefined, spent].map(
    (molten) =>
      warmthOf(hot, null, undefined, undefined, undefined, undefined, undefined, molten)?.mantle ??
      0,
  );
  assert.ok(with26 > without + 20, `${with26} after ${without}`);
});

test("metal left among the rock is no core until rock melts, then sinks as hot as that rock: core-field.md", () => {
  const lately = (mass: number, from: number, age: number) =>
    laidWith(mass, [], from + age, 0.01, lateTo(mass, from)).bodies[1].physics;
  const cold = lately(2e-3 * EARTH_MASS, 6, 500);
  assert.equal(cold.vent?.molten?.warmed?.loose, 1);
  assert.equal(warmthOf(cold, null)?.core, null);
  const [early, late] = [3.01, 500].map((age) => lately(0.048 * EARTH_MASS, 5, age));
  for (const { vent } of [early, late]) {
    assert.ok((vent?.molten?.warmed?.loose ?? 0) > 0.3, `${vent?.molten?.warmed?.loose}`);
  }
  const { core, mantle } = warmthOf(late, null) ?? { core: null, mantle: 0 };
  assert.ok(core !== null && mantle !== null);
  assert.ok(core.frozen < 1 && close(core.heat, mantle, 0.1), `${core.heat} under ${mantle}`);
});

test("a core the walk of heat does not know is shown as hot as the rock on it, and frozen where that is cold: section.md", () => {
  const { physics } = laidWith(2e-3 * EARTH_MASS, [], 506, 0.01, lateTo(2e-3 * EARTH_MASS, 6))
    .bodies[1];
  assert.equal(warmthOf(physics, null)?.core, null);
  const { parting: _, ...sunk } = physics;
  const [core] = sectionOf(sunk, null)?.zones ?? [];
  const mantle = warmthOf(physics, null)?.mantle ?? 0;
  assert.ok(
    core.stuff === "iron" && core.solid && close(core.top ?? 0, mantle, 0.05),
    `${core.top}`,
  );
});

test("the ice of a body that gathered cool goes on from the warmth its growth left it: ice-shells.md", () => {
  const mass = 1e-3 * EARTH_MASS;
  const cool = laidWith(mass, [], 9.01, 0.01, lateTo(mass, 6, 0), 0.4);
  const { physics } = cool.bodies[1];
  const { warmed } = physics.molten ?? {};
  assert.ok(warmed !== undefined && physics.vent === undefined);
  assert.ok(warmed.ice < 3.3e5, `${warmed.ice}`);
  assert.equal(warmthOf(physics, null)?.sea, null);
  const flowing = { ...warmed, ice: 5e6 };
  const thawed = { ...physics, molten: { from: 0, to: 0, ...physics.molten, warmed: flowing } };
  assert.ok(warmthOf(thawed, null)?.sea);
});

test("a body with its metal among its rock turns no faster than its own figure lets it, slower than one with a core: parting.md", () => {
  const { parting: _, ...plain } = readAt(0.05);
  const cradle = { cloud: sunOf(25).cloud, gas: 3 * MEGAYEAR, glowAt: () => SUN_GLOW };
  const history = gatheredTo(0.05 * EARTH_MASS, 0.1);
  const told = partingOf(history, cradle, { ...plain, day: 1 }, 0.05 * MEGAYEAR);
  assert.ok((told.parting?.metal ?? 0) + (told.parting?.core ?? 1) < 1.01);
  assert.equal(told.day, quickestOf({ ...plain, ...told }));
  assert.ok((told.day ?? 0) > 1.01 * quickestOf(plain), `${told.day} ${quickestOf(plain)}`);
  const slow = partingOf(history, cradle, { ...plain, day: 1e6 }, 0.05 * MEGAYEAR);
  assert.equal(slow.day, 1e6);
});

test("a planet of the module is there from its seed on, however small a part of it that is: gathering.md", () => {
  for (const seed of [0.02, 1e-3]) {
    const [early, born, later] = [0.009, 0.010001, 0.1].map((age) =>
      laidWith(EARTH_MASS, [], age, seed).bodies.slice(1),
    );
    assert.equal(early.length, 0);
    assert.ok(close(born[0].physics.mass, seed * EARTH_MASS, 1e-3), `${born[0].physics.mass}`);
    assert.ok(later[0].physics.mass > born[0].physics.mass);
  }
});

test("a body half parted stays so where a star across its orbit swings it: parting.md", () => {
  const across = { mass: 0.5 * SUN_MASS, orbit: 40 * ASTRONOMICAL_UNIT, slant: 1.2 };
  const read = [[], [across]].map((kin) => {
    const system = laidWith(0.006 * EARTH_MASS, kin, 300);
    const planet = system.bodies.find(({ physics }) => physics.mass < EARTH_MASS);
    assert.ok(planet);
    const legs = recordFor(system, planet.name)?.legs ?? [];
    return { ...planet.physics, swings: legs.some(({ what }) => what === "swings") };
  });
  assert.deepEqual(
    read.map(({ swings }) => swings),
    [false, true],
  );
  const [alone, swung] = read.map(({ parting }) => parting?.core ?? 1);
  assert.ok(alone > 0.1 && alone < 0.9, `${alone}`);
  assert.ok(close(swung, alone, 0.026), `${swung} against ${alone}`);
});

test("in section a gathering body has its molten rock apart from its firm, its mix as warm as it was walked, and water under the ice that has not melted: section.md", () => {
  const mass = 2e-3 * EARTH_MASS;
  const heat = 120;
  const parting = { core: 0.5, metal: 0.1, rock: 0.6, ice: 0.6 };
  const heats = {
    core: 1900,
    rock: [
      { share: 0.7, foot: 1800, top: 1750, melt: 0.6 },
      { share: 1, foot: 1300, top: 700, melt: 0 },
    ],
    mix: [{ share: 1, foot: 270, top: 260, melt: 0 }],
    sea: { heat: 273.66, melt: 0.5 },
    flow: 0.1,
  };
  const body = { mass, radius: solidWidth(mass, ICY), heat, glow: 0, gas: 0, air: 0 };
  const physics = { ...readAt(2.9), ...body, ...ICY, gases: GASES.map(() => 0), parting, heats };
  const radius = interiorOf(physics)?.radius ?? 0;
  const { zones } = sectionOf({ ...physics, radius }, null) ?? { zones: [] };
  assert.deepEqual(
    zones.map(({ stuff, solid }) => `${solid ? "firm" : "runny"} ${stuff}`),
    ["runny iron", "runny rock", "firm rock", "firm blend", "runny sea", "firm ice"],
  );
  for (const [at, { outer }] of zones.entries()) {
    assert.ok(at === zones.length - 1 || outer === zones[at + 1].inner);
  }
  const [, molten, firm, mix, sea, roof] = zones;
  const cubed = ({ inner, outer }: { inner: number; outer: number }) => outer ** 3 - inner ** 3;
  assert.ok(close(cubed(molten) / (cubed(molten) + cubed(firm)), 0.7, 1e-6));
  assert.ok(close(molten.heat ?? 0, 1800, 0.02) && close(firm.top ?? 0, 700, 0.02), `${firm.top}`);
  assert.deepEqual([mix.heat, mix.top], [270, 260]);
  assert.ok(close(roof.outer - roof.inner, sea.outer - sea.inner, 1e-6));
  assert.deepEqual([sea.top, roof.heat, roof.top], [273.66, WATER_TRIPLE[0], heat]);
  const thawed = { ...heats, sea: { heat: 300, melt: 1 }, flow: 10 };
  const top = sectionOf({ ...physics, radius, heats: thawed }, null)?.zones.slice(-2) ?? [];
  assert.deepEqual(
    top.map(({ stuff }) => stuff),
    ["sea", "ice"],
  );
  const skin = top[1].outer - top[1].inner;
  assert.ok(skin > 40 && skin < 60 && (top[1].heat ?? 0) < 274, `${skin} m, ${top[1].heat} K`);
});

test("in section the ground of a gathering body has melted from above where its air keeps it hotter than melting rock, down to where the heat falls to the melt: section.md", () => {
  const mass = 0.2 * EARTH_MASS;
  const rocky = { iron: 0.3, rock: 0.7, ice: 0 };
  const parting = { core: 1, metal: 0, rock: 1, ice: 1 };
  const rock = [{ share: 1, foot: 1300, top: 1250, melt: 0 }];
  const heats = { core: 1900, rock, mix: [], sea: null, flow: 100 };
  const gases = GASES.map((gas) => (gas === "nitrogen" ? 1 : 0));
  const groundedAt = (heat: number) => {
    const body = { mass, radius: solidWidth(mass, rocky), heat, glow: 0, gas: 0, air: 1e7, gases };
    const physics = { ...readAt(2.9), ...body, ...rocky, parting, heats };
    const zones = sectionOf(physics, null)?.zones.filter(({ stuff }) => stuff !== "air") ?? [];
    return zones.slice(-2);
  };
  const [below, above] = groundedAt(1800);
  assert.deepEqual([below.solid, above.solid, above.top], [true, false, 1800]);
  assert.ok(close(below.top ?? 0, above.heat ?? 0, 1e-9) && (above.heat ?? 0) < 1800);
  assert.ok(above.outer - above.inner > 0.1 * (above.outer - below.inner));
  assert.ok(groundedAt(1200).every(({ solid, stuff }) => solid || stuff === "iron"));
});

const icyAt = (earths: number, from: number, age: number): Physics[] => {
  const mass = earths * EARTH_MASS;
  const gathered = (time: number, share: number) => ({
    ...gathering(time, 0),
    boulders: FREEZING.map((heat) => (heat < 200 ? (share * mass) / ICES : 0)),
  });
  const planet = {
    ...{ mass, made: { gas: 0, water: 0.45 }, moons: [], done: (from + 3) * MEGAYEAR },
    ...{ orbit: 10 * ASTRONOMICAL_UNIT, stretch: 0 },
    levels: [{ time: (from + 3) * MEGAYEAR, mass: 1, gas: 1 }],
    history: {
      ...{ origin: 0, since: (from + 3) * MEGAYEAR, orbit: 10 * ASTRONOMICAL_UNIT },
      ...{ solids: mass, gas: 0, joinings: [], marks: [] },
      growth: [gathered(from, 0.01), gathered(from + 3, 1)],
    },
  };
  const layout: GivenSystem = { star: { mass: SUN_MASS }, zones: [{ planets: [planet] }] };
  const { bodies } = tracedSystem(1, { star: null, age: age * MEGAYEAR, layout });
  return bodies.slice(0, 2).map(({ physics }) => physics);
};

test("ground that is still one mix is as dark as Callisto, ice that has risen clear as bright as clear ice in the light of its star, and a body in between lies between by its share: parting.md", () => {
  const callisto = 0.11;
  const cases = [
    { earths: 0.002, age: 4570, risen: 0 },
    { earths: 0.004, age: 4570, risen: 1 },
    { earths: 0.004, age: 20, risen: 0.72 },
  ];
  const mixed = [4570, 20].map((age) => icyAt(0.001, 6, age)[1]);
  for (const { earths, age, risen } of cases) {
    const [star, { heat, air, parting }] = icyAt(earths, 6, age);
    const [clear] = iceAlbedo(star.heat);
    const dark = mixed[age === 4570 ? 0 : 1];
    const share = parting?.ice ?? 1;
    assert.ok(Math.abs(share - risen) < 0.05, `${earths} at ${age}: ${share} risen`);
    const kept = (1 - callisto - (clear - callisto) * share) / (1 - callisto);
    assert.equal(air + dark.air, 0);
    assert.ok(close(heat / dark.heat, kept ** 0.25, 0.01), `${earths} at ${age}: ${heat}`);
  }
});

test("Callisto, told how far it has parted, has the moment of inertia its pull tells, a core of rock, a mix over it and a sea between that and its ice: parting.md", () => {
  const { bodies } = solarSurvey("R0", {});
  const callisto = bodies.find(({ name }) => name === "Callisto")?.physics;
  assert.ok(callisto !== undefined);
  const { turning } = solidOf(callisto.mass, callisto);
  assert.ok(Math.abs(turning - 0.3549) < 0.0042, `${turning}`);
  const zones = sectionOf(callisto, null)?.zones ?? [];
  const kinds = zones.map(({ stuff }) => stuff);
  assert.deepEqual(
    kinds.filter((stuff, at) => stuff !== kinds[at - 1]),
    ["rock", "blend", "sea", "ice"],
  );
  const core = zones.findLast(({ stuff }) => stuff === "rock")?.outer ?? 0;
  assert.ok(core > 750e3 && core < 950e3, `${core}`);
});
