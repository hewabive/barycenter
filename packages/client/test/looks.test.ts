import assert from "node:assert/strict";
import { test } from "node:test";
import {
  type Body,
  createRandom,
  EARTH_MASS,
  EARTH_RADIUS,
  elevationAt,
  GASES,
  type Gas,
  GIGAYEAR,
  JUPITER_MASS,
  kindled,
  MIDDLES,
  type Physics,
  profileAt,
  type RunName,
  SUN_MASS,
  seenGlow,
  solarSketch,
  solarSurvey,
  WEIGHTS,
} from "@barycenter/nature";
import { Color } from "three";
import { floodedOf } from "../../nature/src/physics.ts";
import { LEAST_COVER } from "../../nature/src/stores.ts";
import {
  BARE_GROUNDS,
  EYED,
  GATHERED,
  LAID_NITROGEN_SEAS,
  laidAs,
  planetOf,
  type World,
} from "../../nature/test/worlds.ts";
import {
  airlessOf,
  BARE_BRIM,
  type Brim,
  brimOf,
  cellsOf,
  depthsOf,
  flameOf,
  flatnessOf,
  fogOf,
  fringeOf,
  GLOW_STEEP,
  giantOf,
  holeOf,
  hoopOf,
  ICE_JITTER,
  layersOf,
  livelyOf,
  meanOf,
  mirrorOf,
  offWintersOf,
  type Rim,
  type Rime,
  recipeOf,
  reckonedOf,
  rimeOf,
  rimOf,
  seasonOf,
  skinOf,
  veilOf,
} from "../src/looks.ts";

const star = (suns: number, age: number) =>
  kindled(suns * SUN_MASS, age * GIGAYEAR, { next: () => 0.5 });

test("granules are as wide as the Sun's and narrower against the radius on a cooler star", () => {
  assert.ok(Math.abs(cellsOf(star(1, 4.57)) - 500) < 1);
  assert.ok(cellsOf(star(0.2, 4.57)) > 900 && cellsOf(star(0.2, 4.57)) < 1200);
  assert.ok(cellsOf(star(0.7, 4.57)) > cellsOf(star(1, 4.57)));
  assert.ok(cellsOf(star(1.2, 4.57)) < cellsOf(star(1, 4.57)));
});

test("a star is as lively as its age and its kind make it", () => {
  const sun = livelyOf(star(1, 4.57));
  assert.ok(sun > 0.1 && sun < 0.16, `the Sun at ${sun}`);
  assert.ok(livelyOf(star(1, 0.3)) > 0.4);
  assert.ok(livelyOf(star(0.2, 0.3)) > 0.95);
  assert.equal(livelyOf(star(1, 0.005)), 1);
  assert.ok(livelyOf(star(1, 9)) <= sun);
  assert.equal(livelyOf(star(2, 1)), 0);
  const drawn = kindled(SUN_MASS, 4.57 * GIGAYEAR, createRandom(7));
  assert.ok(livelyOf(drawn) >= 0 && livelyOf(drawn) < 0.25);
});

test("a star is drawn by what its life has made of it", () => {
  const flame = (suns: number, age: number) =>
    flameOf({ physics: star(suns, age) } as unknown as Body);
  const sun = flame(1, 4.57);
  assert.equal(sun.coarse, 0);
  assert.ok(sun.regions > 0 && sun.poles === 0);
  const giant = flame(1, 11.384);
  assert.ok(giant.cells < 20 && giant.coarse > 0.7, `a red giant has ${giant.cells} cells`);
  assert.ok(giant.grain > 2 * flame(0.3, 4.57).grain);
  assert.ok(giant.lively < sun.lively);
  const clump = flame(2, 1.2);
  assert.ok(clump.lively < 0.2, `a giant born hot has slowed to ${clump.lively}`);
  const hot = flame(20, 0.004);
  assert.ok(hot.kelvin > 30000 && hot.grain === 0 && hot.regions === 0 && hot.poles > 0);
  assert.ok(flame(5, 0.1).kelvin > flame(2, 1).kelvin);
  assert.equal(flame(15, 0.01406).poles, 0);
  for (const left of [flame(1, 12.5), flame(3, 10), flame(15, 0.01587)]) {
    assert.deepEqual(
      [left.grain, left.regions, left.poles, left.lively, left.coarse],
      [0, 0, 0, 0, 0],
    );
  }
  assert.ok(flame(3, 10).kelvin < 6000 && flame(1, 11.6).kelvin > 20000);
  assert.equal(holeOf(star(30, 0.01)), true);
  assert.equal(flatnessOf(star(30, 0.01)), 0);
  assert.equal(holeOf(star(15, 0.01587)) || holeOf(star(1, 12.5)) || holeOf(star(1, 4.57)), false);
});

test("a ring breaks into narrower and fainter bands as it thins", () => {
  const ringed = laidAs(GATHERED).bodies.find(
    (body) => body.parent !== null && body.physics.disks.some((disk) => disk.lasts > 0),
  );
  assert.ok(ringed !== undefined);
  const [ring] = ringed.physics.disks;
  const thinned = (depth: number): Body => ({
    ...ringed,
    physics: { ...ringed.physics, disks: [{ ...ring, depth }] },
  });
  const looks = [2, 0.5, 0.05, 0.005].map((depth) => hoopOf(thinned(depth)));
  const [heavy, broad, thin, faint] = looks.map((hoop) => hoop?.parts ?? []);
  assert.ok(broad.length >= 3 && looks.every((hoop) => hoop?.parts.length === broad.length));
  const laden = (parts: typeof broad) =>
    parts.reduce((sum, [from, to, dense]) => sum + (to - from) * dense, 0);
  const wide = (parts: typeof broad) => parts.reduce((sum, [from, to]) => sum + to - from, 0);
  assert.ok(Math.abs(laden(heavy) / laden(broad) - 4) < 1e-9);
  assert.ok(Math.abs(laden(thin) / laden(broad) - 0.1) < 1e-9);
  assert.ok(Math.abs(laden(faint) / laden(broad) - 0.01) < 1e-9);
  assert.equal(wide(heavy), wide(broad));
  assert.ok(wide(thin) < 0.4 * wide(broad) && wide(faint) < 0.5 * wide(thin));
  broad.forEach(([from, to, dense], at) => {
    assert.ok(thin[at][0] >= from - 1e-12 && thin[at][1] <= to + 1e-12);
    assert.ok(thin[at][2] < dense && faint[at][2] < thin[at][2]);
  });
  const gassy = { ...ring, gas: 1, lasts: 0 };
  assert.equal(hoopOf({ ...ringed, physics: { ...ringed.physics, disks: [gassy] } }), null);
});

test("the fringe of a gas giant is as deep as its air is high, and hides its clouds at the limb", () => {
  const wrap = (mass: number, radius: number, heat: number) =>
    ({
      mass: mass * JUPITER_MASS,
      radius,
      heat,
      air: 0,
      gases: GASES.map((gas) => ({ hydrogen: 0.75, helium: 0.25 })[gas as string] ?? 0),
    }) as unknown as Physics;
  const cold = fringeOf(wrap(1, 6.9911e7, 125), 0.07);
  const hot = fringeOf(wrap(0.3, 8.4e7, 1500), 0.1);
  assert.ok(cold.top > 0.001 && cold.top < 0.004, `a Jupiter at ${cold.top}`);
  assert.ok(hot.top > 0.05 && hot.top < 0.12, `a hot light giant at ${hot.top}`);
  for (const fringe of [cold, hot, fringeOf(wrap(0.05, 2.5e7, 60), 0.4)]) {
    assert.ok(Math.exp(-fringe.depth) < 0.01);
    const faint = 1 - Math.exp(-fringe.depth * Math.exp(-fringe.top / fringe.thin));
    assert.ok(faint > 0.0005 && faint < 0.0011, `ends at ${faint}`);
  }
  assert.ok(fringeOf(wrap(1e-6, 8.4e7, 1500), 0.1).top < 0.95);
  const puffy = fringeOf(wrap(0.005, 1.74e7, 763), 0.2);
  assert.ok(puffy.thin > 0.05 && puffy.thin < 0.08, `a light body in hot gas at ${puffy.thin}`);
});

const airOf = (bars: number, pulls: number, shares: Partial<Record<Gas, number>>, heat = 288) =>
  veilOf({
    air: bars * 1e5,
    mass: pulls * EARTH_MASS,
    radius: EARTH_RADIUS,
    heat,
    gases: GASES.map((gas) => shares[gas] ?? 0),
  } as unknown as Physics);

test("the air is drawn by the depth it scatters to, not by its pressure alone", () => {
  const [red, green, blue] = airOf(1.013, 1, { nitrogen: 0.768, oxygen: 0.232 });
  assert.ok(Math.abs(2 * green - 0.097) < 0.004, `${2 * green}`);
  assert.ok(blue > 2 * green && green > 1.5 * red, `${red} ${green} ${blue}`);
  const thin = airOf(0.0143, 0.78, { nitrogen: 1 })[1];
  assert.ok(thin < green / 30, `${thin}`);
  const light = airOf(14.2, 0.43, { hydrogen: 1 })[1];
  assert.ok(1 - Math.exp(-light) > 0.95, `${light}`);
  assert.ok(airOf(14.2, 1, { helium: 1 })[1] < light / 20);
  assert.deepEqual(airOf(0, 1, { nitrogen: 1 }), [0, 0, 0]);
  const bare = { air: 0, mass: EARTH_MASS, radius: EARTH_RADIUS, heat: 288, gases: [] };
  assert.deepEqual(veilOf(bare as unknown as Physics), [0, 0, 0]);
});

test("the acid over hot dry carbon dioxide hides the ground by the share of its deck", () => {
  for (const share of [1, 0.5, 0.2]) {
    const shares = { "carbon dioxide": share, nitrogen: 1 - share };
    const cool = airOf(60, 1, shares, 400);
    airOf(60, 1, shares, 800).forEach((depth, at) => {
      const passed = Math.exp(cool[at] - depth);
      assert.ok(Math.abs(passed - (1 - share * (1 - Math.exp(-3)))) < 1e-9, `${share}: ${passed}`);
    });
  }
});

const rimmed = (
  bars: number,
  pulls: number,
  heats: number[],
  shares: Partial<Record<Gas, number>>,
) => {
  const physics = {
    air: bars * 1e5,
    mass: pulls * EARTH_MASS,
    radius: EARTH_RADIUS,
    heat: heats[0],
    radiant: heats[1],
    gases: GASES.map((gas) => shares[gas] ?? 0),
  } as unknown as Physics;
  return rimOf(physics, veilOf(physics));
};

const grazing = ({ thin, aloft }: Rim, height: number) => {
  let depth = 0;
  for (let along = 0.5e-3; along < 2; along += 1e-3) {
    depth += Math.exp(-(Math.hypot(1 + height, along) - 1) / thin) * (1e-3 / thin);
  }
  return Math.max(...aloft) * depth;
};

test("the air of a solid body is drawn as high as it can be seen, and lit as far past its night edge", () => {
  const earth = rimmed(1.013, 1, [288, 255], { nitrogen: 0.768, oxygen: 0.232 });
  const tall = rimmed(4, 0.4, [140, 60], { hydrogen: 0.75, helium: 0.25 });
  const mars = rimmed(0.0061, 0.38, [210, 210], { "carbon dioxide": 1 });
  const turned = (rim: Rim) => (rim.dip * 180) / Math.PI;
  assert.ok(earth.top > 0.006 && earth.top < 0.012, `${earth.top}`);
  assert.ok(turned(earth) > 2.5 && turned(earth) < 4, `${turned(earth)}`);
  assert.ok(tall.top > 5 * earth.top && turned(tall) > 10, `${tall.top} ${turned(tall)}`);
  assert.equal(mars.dip, 0);
  for (const rim of [earth, tall]) {
    const seen = 2 * grazing(rim, rim.top);
    assert.ok(seen > 0.0009 && seen < 0.0011, `${seen}`);
    const lit = grazing(rim, rim.dip ** 2 / 2);
    assert.ok(lit > 0.9 && lit < 1.1, `${lit}`);
  }
  assert.deepEqual(rimmed(0, 1, [250, 250], {}).top, 0);
});

test("the smog of methane hides the ground under air too thin to do it", () => {
  const smoggy = airOf(1, 1, { nitrogen: 0.9, methane: 0.1 })[1];
  const clear = airOf(1, 1, { nitrogen: 0.99, methane: 0.01 })[1];
  assert.ok(Math.exp(-smoggy) < 0.05 && Math.exp(-clear) > 0.9, `${smoggy} ${clear}`);
});

test("a cap of thin frost is drawn by the part of a coat the core counts its light by", () => {
  const coats = (phase: string, column: number) => {
    const spans = [-1, -0.99, 0.99, 1];
    const store = { gas: "carbon dioxide", phase, column, cover: 0.01, spans };
    const physics = { bands: { stores: [store] }, gases: GASES.map(() => 0) };
    return layersOf(physics as unknown as Physics, 4).map(({ coat }) => coat);
  };
  assert.deepEqual(coats("ice", 1), [1]);
  assert.deepEqual(coats("liquid", 1e-9), [1]);
  const [half] = coats("ice", 0.0075);
  assert.ok(Math.abs(half - 0.5) < 1e-12, `${half}`);
  const [film] = coats("ice", 6.2e-6);
  assert.ok(film > 0 && film < 1e-3, `${film}`);
});

const coverOf = (spans: number[]) =>
  spans.reduce((sum, edge, at) => sum + (at % 2 === 0 ? -edge : edge), 0) / 2;

test("the least of an ice the core lays stands for none, and a zone of no width has no soft edge", () => {
  const drawn = (phase: string, spans: number[], cover = coverOf(spans)) => {
    const store = { gas: "nitrogen", phase, column: 1, cover, spans };
    const physics = { bands: { stores: [store] }, gases: GASES.map(() => 0) };
    return layersOf(physics as unknown as Physics, 4).length;
  };
  const coldest = WEIGHTS.length / 2;
  const belt = LEAST_COVER * (WEIGHTS[coldest - 1] + WEIGHTS[coldest]);
  assert.equal(drawn("ice", [-belt, belt]), 0);
  assert.equal(drawn("ice", [-1.1 * belt, 1.1 * belt]), 1);
  assert.equal(drawn("liquid", [-belt, belt]), 1);
  assert.equal(drawn("ice", [-1, -1, 1, 1], 3.8e-6), 0);
  assert.equal(drawn("ice", [-1, -0.99999, 0.99999, 1]), 1);
  assert.equal(drawn("ice", [-1, 1]), 1);
  assert.deepEqual(brimOf(groundOf(86), [-1, -1, 1, 1], { x: 0, y: 1, z: 0 }), BARE_BRIM);
});

test("deep air takes its color from what its gases take in, and the acid over hot dry carbon dioxide", () => {
  const shade = (shares: Partial<Record<Gas, number>>, more: Partial<Physics> = {}) =>
    fogOf({
      air: 1e7,
      mass: EARTH_MASS,
      radius: EARTH_RADIUS,
      heat: 300,
      gases: GASES.map((gas) => shares[gas] ?? 0),
      ...more,
    } as unknown as Physics).toArray();
  const near = (one: number[], other: number[], most: number) =>
    assert.ok(
      one.every((part, at) => Math.abs(part - other[at]) < most),
      `${one} against ${other}`,
    );
  const white = [0.9, 0.9, 0.9];
  near(shade({ nitrogen: 1 }), white, 1e-9);
  near(shade({ "carbon dioxide": 1 }), white, 1e-9);
  near(shade({ hydrogen: 0.75, helium: 0.25 }), white, 1e-9);
  const pure = shade({ oxygen: 1 });
  near(pure, [0.177, 0.443, 0.696], 1e-9);
  near(shade({ oxygen: 0.95, "carbon dioxide": 0.038, water: 0.012 }), pure, 0.03);
  near(shade({ water: 1 }), white, 1e-9);
  const steam = { limb: { radius: 1.01 * EARTH_RADIUS, heat: 400, boiled: true } };
  near(shade({ water: 1 }, steam), [0.038, 0.107, 0.498], 1e-9);
  near(shade({ water: 1 }, { limb: { ...steam.limb, boiled: false } }), white, 1e-9);
  const [red, green, blue] = shade({ nitrogen: 0.9, methane: 0.1 }, { air: 1.5e5 });
  assert.ok(red > 1.4 * green && green > 1.4 * blue, `${red} ${green} ${blue}`);
  near(shade({ "carbon dioxide": 1 }, { heat: 735 }), [0.9, 0.87, 0.81], 0.01);
  near(shade({ "carbon dioxide": 0.965, nitrogen: 0.035 }, { heat: 400 }), white, 1e-9);
});

const seasonal = (winter: Rime["winter"]) => winter.flat().some((share) => share > 0 && share < 1);

test("ice of a part of the year lies over each band for that part, in its own winter", () => {
  const { bodies } = solarSurvey("R0", { detail: 1 });
  const { physics } = bodies.find((one) => one.name === "Earth") as Body;
  const { winter, spells } = rimeOf(physics);
  assert.ok(spells !== null);
  const steps = 400;
  const under = { sea: MIDDLES.map(() => 0), land: MIDDLES.map(() => 0) };
  for (let step = 0; step < steps; step++) {
    for (const [ground, at] of [
      ["sea", 0],
      ["land", 1],
    ] as const) {
      offWintersOf(spells[ground], step / steps).forEach((off, band) => {
        under[ground][band] += off < winter[band][at] ? 1 / steps : 0;
      });
    }
  }
  winter.forEach(([sea, land], band) => {
    assert.ok(Math.abs(under.sea[band] - sea) < 0.01, `sea ${band}: ${under.sea[band]} of ${sea}`);
    assert.ok(
      Math.abs(under.land[band] - land) < 0.01,
      `land ${band}: ${under.land[band]} of ${land}`,
    );
  });
  const [summer, later] = [0.1, 0.6].map((phase) => offWintersOf(spells.land, phase));
  const north = winter.findLastIndex(([, land]) => land > 0.2 && land < 0.8);
  const south = MIDDLES.length - 1 - north;
  assert.ok(summer[north] > 0.8 && later[north] < 0.2, `${summer[north]} ${later[north]}`);
  assert.ok(summer[south] < 0.2 && later[south] > 0.8, `${summer[south]} ${later[south]}`);
});

test("ice is drawn over the spans of its bands, around a pole, in a belt or away from its star", () => {
  const { bodies } = solarSurvey("R0", { detail: 1 });
  const physicsOf = (name: string) => (bodies.find((one) => one.name === name) as Body).physics;
  const [earth, mars] = [physicsOf("Earth"), physicsOf("Mars")];
  const { bands, winter } = earth;
  assert.ok(bands !== undefined && bands.edges.length === 4 && bands.ice < 0.1);
  const { ice } = bands;
  const capped = rimeOf(earth);
  assert.equal(capped.facing, false);
  assert.ok(capped.sea[0] === -1 && capped.sea[3] === 1);
  assert.ok(winter !== undefined && winter.lands.length === WEIGHTS.length);
  const year = WEIGHTS.reduce((sum, weight, band) => {
    const land = winter.lands[band];
    return sum + weight * ((1 - land) * winter.sea[band] + land * winter.land[band]);
  }, 0);
  const share = `${capped.share} of a year of ${year}`;
  assert.ok(capped.share >= ice - 1e-4, share);
  assert.ok(Math.abs(capped.share - year) < 0.01, share);
  const lasting = rimeOf({ ...earth, winter: { ...winter, sea: [], land: [] } }).share;
  assert.ok(Math.abs(lasting - ice) < 1e-4, `${lasting} against ${ice}`);
  const [south, north] = capped.thaw;
  const come = MIDDLES.filter((_, band) => seasonal([capped.winter[band]]));
  assert.ok(
    south < north && come.every((middle) => middle < south || middle > north),
    `${capped.thaw} with ice that comes and goes at ${come}`,
  );
  assert.ok(come.length > 0);
  const dry = rimeOf(mars);
  assert.equal(dry.facing, false);
  assert.ok(dry.sea.length === 0 && dry.land[0] === -1 && dry.land[3] === 1);
  assert.ok(Math.abs(dry.share - (mars.bands?.ice ?? 1)) < 1e-4, `${dry.share}`);
  for (const world of BARE_GROUNDS) {
    const { label } = world;
    const { physics } = planetOf(laidAs(world));
    assert.ok(physics.bands !== undefined && physics.ice === 0, label);
    const bare = rimeOf(physics);
    assert.equal(bare.share, 0, label);
    assert.deepEqual(bare.thaw, [-2, 2], label);
  }
});

const REACHES = Array.from({ length: 65 }, (_, step) => 1e-6 * 2e6 ** (step / 64));
const TURNS = 48;

function eased(wide: number, inward: number): number {
  const part = Math.max(0, Math.min(1, (inward + wide) / (2 * wide)));
  return part * part * (3 - 2 * part);
}

function tonedAt({ spans, softs, steeps }: Brim, line: number, other: number, fuzz: number) {
  const past = spans.map((edge, at) => {
    const stray = (at % 2 === 0 ? 1 : -1) * softs[at] * ICE_JITTER * other;
    return eased(Math.max(softs[at], fuzz * (steeps[at] + fuzz / 2)), line - edge + stray);
  });
  return Math.max(0, Math.min(1, past[0] - past[1] + past[2] - past[3]));
}

function drawnOver(body: Body, edges: number[], facing: boolean, fuzz: number): number {
  const brim = brimOf(body, edges, facing ? { x: 1, y: 0, z: 0 } : { x: 0, y: 1, z: 0 });
  const lines = [-1, ...edges, 1]
    .flatMap((edge) => [edge, ...REACHES.flatMap((reach) => [edge - reach, edge + reach])])
    .filter((line) => Math.abs(line) <= 1)
    .sort((one, other) => one - other);
  let drawn = 0;
  for (let ring = 1; ring < lines.length; ring++) {
    const line = (lines[ring - 1] + lines[ring]) / 2;
    const weight = (lines[ring] - lines[ring - 1]) / (2 * TURNS);
    for (let turn = 0; weight > 0 && turn < TURNS; turn++) {
      const angle = (2 * Math.PI * (turn + 0.5)) / TURNS;
      const along = Math.sqrt(1 - line ** 2) * Math.cos(angle);
      const z = Math.sqrt(1 - line ** 2) * Math.sin(angle);
      const [x, y] = facing ? [line, along] : [along, line];
      const other = elevationAt(body.seed, body.relief, { x: z, y: x, z: y });
      drawn += weight * tonedAt(brim, line, other, fuzz);
    }
  }
  return drawn;
}

const CAP = 0.0899;
const GROUNDS: [label: string, seed: number, climbs: [from: number, to: number] | null][] = [
  ["ground that climbs just beyond the rim of the cap", 642, [0.9, 1.6]],
  ["ground that climbs just within the rim of the cap", 154, [0.3, 1]],
  ["ground that falls from the pole to the rim of the cap", 580, [0.9, 0.1]],
  ["ground as high within the cap as around it", 86, null],
];

function groundOf(seed: number, frequency = 1.8): Body {
  const shape = { frequency, warp: 0.55, ridge: 0.7 };
  return { seed, relief: { ...shape, sea: null, peak: 0.5, height: 0, craters: 0 } } as Body;
}

function heightAround({ seed, relief }: Body, share: number): number {
  const line = share * CAP - 1;
  const level = Math.sqrt(1 - line ** 2);
  const heights = Array.from({ length: TURNS }, (_, turn) => {
    const angle = (2 * Math.PI * turn) / TURNS;
    const [x, z] = [level * Math.sin(angle), level * Math.cos(angle)];
    return elevationAt(seed, relief, { x, y: line, z });
  });
  return heights.reduce((sum, height) => sum + height, 0) / TURNS;
}

const drawnToShare = (grounds: Body[]) => {
  for (const body of grounds) {
    const label = `ground ${body.seed}`;
    for (const width of [1e-4, 1e-3, 0.01, CAP, 0.0901, 0.3]) {
      const [from, to] = [width - 1, 1 - width];
      const shapes: [edges: number[], facing: boolean, fuzz: number][] = [
        [[-1, from], true, 0],
        [[-1, from], true, 0.02],
        [[-0.06, width - 0.06], true, 0],
        [[-0.06, width - 0.06], true, 0.003],
        [[-1, to], true, 0],
        [[-1, from, to, 1], false, 0],
        [[-1, from, to, 1], false, 0.003],
        [[-0.5, width - 0.5, 0.5 - width, 0.5], false, 0],
      ];
      for (const [edges, facing, fuzz] of shapes) {
        const cover = edges.reduce((sum, edge, at) => sum + (at % 2 === 0 ? -edge : edge), 0) / 2;
        const drawn = drawnOver(body, edges, facing, fuzz);
        const told = `${label}: ${drawn} for ${cover} over ${edges} at ${fuzz}`;
        assert.ok(Math.abs(drawn / cover - 1) < 0.04, told);
      }
    }
  }
};

test("a cap is drawn over the share of its body the core gives it, however narrow and steep its ground", () => {
  for (const [label, seed, climbs] of GROUNDS) {
    const body = groundOf(seed);
    const [from, to] = climbs ?? [0.5, 1.5];
    const climb = heightAround(body, to) - heightAround(body, from);
    assert.ok(climbs === null ? Math.abs(climb) < 0.1 : climb > 0.4, `${label}: ${climb}`);
  }
  drawnToShare(GROUNDS.map(([, seed]) => groundOf(seed)));
  drawnToShare([1, 2, 3, 4].map((seed) => groundOf(seed, 1.5 + 0.1 * seed)));
  drawnToShare([groundOf(1275011996, 1.7618678693659604)]);
});

test("a sea of nitrogen is drawn over the bands it floods, in their lowest ground", () => {
  for (const world of LAID_NITROGEN_SEAS) {
    const { label } = world;
    const body = planetOf(laidAs(world));
    const sea = layersOf(body.physics, 4).find((layer) => layer.liquid && layer.gas === "nitrogen");
    const store = body.physics.bands?.stores.find(
      ({ gas, phase }) => gas === "nitrogen" && phase === "liquid",
    );
    assert.ok(sea !== undefined && store !== undefined, label);
    assert.equal(body.physics.bands?.stores[sea.store], store, label);
    const mean = WEIGHTS.reduce(
      (sum, weight, band) =>
        sum + weight * profileAt(body.physics, MIDDLES[band]).stores[sea.store],
      0,
    );
    assert.ok(Math.abs(mean - store.cover) < 1e-4, `${label}: ${mean} against ${store.cover}`);
    const depths = depthsOf(body, 17);
    assert.ok(
      depths.every((depth, at) => at === 0 || depth >= depths[at - 1]),
      label,
    );
  }
});

function eyeOf(world: World): Body {
  const body = planetOf(laidAs(world));
  const { bands } = body.physics;
  assert.ok(
    bands?.facing === true && bands.open > 0 && bands.ice > 0.5 && floodedOf(body.physics) > 0,
    `${world.label} has no eye`,
  );
  return body;
}

test("open water facing its star is drawn as an eye", () => {
  for (const world of EYED) {
    const { label } = world;
    const { physics } = eyeOf(world);
    const eye = rimeOf(physics);
    assert.equal(eye.facing, true, label);
    assert.ok(eye.sea[0] === -1 && eye.sea[1] > 0, `${label}: ${eye.sea}`);
    assert.equal(eye.sea.length, 2, `${label}: ${eye.sea}`);
  }
});

test("the sea of an eye is water, and ice that lies all the year is left to the spans", () => {
  let calm = 0;
  for (const world of EYED) {
    const { label } = world;
    const body = eyeOf(world);
    const eye = rimeOf(body.physics);
    const water = skinOf(body, [0]).palette.slice(0, 2);
    assert.ok(
      water.every((shade) => shade > 0),
      `${label}: ${water}`,
    );
    if (!seasonal(eye.winter)) {
      assert.deepEqual(eye.thaw, [-2, 2], label);
      const ice = body.physics.bands?.ice ?? 0;
      assert.ok(Math.abs(eye.share - ice) < 1e-4, `${label}: ${eye.share} against ${ice}`);
      calm += 1;
    }
  }
  assert.ok(calm > 0, "every eye has seasons");
});

const solarBody = (run: RunName, name: string) => {
  const body = solarSketch(run, {}).bodies.find((one) => one.name === name);
  assert.ok(body !== undefined, name);
  return body;
};
const rusted = (body: Body) => recipeOf(body).find(([name]) => name === "rusted")?.[1];

test("dry ground is red by its rust and not by its air, and a living land keeps its colors", () => {
  const named = (name: string) => solarBody("R0", name);
  const without = (body: Body): Body => {
    const { vent: _, ...physics } = body.physics;
    return { ...body, physics };
  };
  const redness = (body: Body, shade: number) => {
    const { r, b } = new Color(skinOf(body, [0]).palette[shade]);
    return r / b;
  };
  const mars = solarBody("R3", "Mars");
  assert.ok(rusted(mars) === 1 && rusted(without(mars)) === 0, `${rusted(mars)}`);
  for (const shade of [3, 4]) {
    const [red, gray] = [redness(mars, shade), redness(without(mars), shade)];
    assert.ok(red > 3 && gray < 2, `${shade}: ${red} and ${gray}`);
  }
  const shape = ({ palette: _, ...rest }: ReturnType<typeof skinOf>) => rest;
  assert.deepEqual(shape(skinOf(mars, [0])), shape(skinOf(without(mars), [0])));
  assert.equal(rusted(named("Moon")), 0);
  const thick = without({ ...mars, physics: { ...mars.physics, air: 2e4 } });
  assert.ok(redness(thick, 4) < 2, `${redness(thick, 4)}`);
  const earth = named("Earth");
  assert.deepEqual(skinOf(earth, [0]).palette, skinOf(without(earth), [0]).palette);
});

test("the ground of the Mars of the first run is red by its rust", {
  todo: "it has lost all its air by now (#691)",
}, () => {
  assert.equal(rusted(solarBody("R0", "Mars")), 1);
});

test("the glint of a star is as wide as its waves and its disc together", () => {
  const half = (wide: number) => (Math.acos(0.5 ** (1 / mirrorOf(wide))) * 180) / Math.PI;
  assert.ok(Math.abs(half(0.00465) - 10.6) < 0.1, `${half(0.00465)} from the Earth`);
  assert.ok(Math.abs(half(0.35) - 22.5) < 1, `${half(0.35)} under a star 40 degrees wide`);
});

test("the glow of ground falls with its heat as the light of a black body does", () => {
  const top = 1700;
  for (const heat of [1000, 1200, 1400, 2000, 2600]) {
    const drawn = Math.exp(GLOW_STEEP * (1 / top - 1 / heat));
    const seen = seenGlow(heat) / seenGlow(top);
    assert.ok(Math.abs(drawn / seen - 1) < 0.2, `${heat} K: ${drawn} for ${seen}`);
  }
});

test("ground glows from under its melting point on, and is lava only over it", () => {
  const mercury = solarSketch("R0", {}).bodies.find((one) => one.name === "Mercury");
  assert.ok(mercury !== undefined);
  const at = (noon: number) => seasonOf(mercury, [0], noon / Math.SQRT2);
  const [cool, warm, molten] = [at(640), at(1300), at(1600)];
  assert.equal(cool.ember[3], 0);
  assert.ok(warm.ember[3] > 0 && warm.ember[3] < molten.ember[3]);
  assert.deepEqual(warm.melt, [0, 0]);
  assert.ok(molten.melt[1] > 0 && molten.melt[0] < 0);
  for (let noon = 640; noon < 2700; noon += 10) {
    const step = at(noon + 10).ember[3] - at(noon).ember[3];
    assert.ok(step >= 0 && step < 0.12, `a jump of ${step} at ${noon} K`);
  }
  const paler = (noon: number) => at(noon).ember[2];
  assert.ok(paler(1400) < paler(1800) && paler(1800) < paler(2200) && paler(2200) < paler(2600));
  assert.ok(Math.abs(molten.warm[1] - 1600) < 1e-6 && molten.warm[0] < 600);
});

test("only air that holds a deck of cloud has markings", () => {
  const venus = solarSketch("R0", {}).bodies.find(({ name }) => name === "Venus") as Body;
  const under = (gas: Gas, boiled = false) => {
    const { limb } = venus.physics;
    const gases = GASES.map((each) => (each === gas ? 1 : 0));
    assert.ok(limb);
    const physics = { ...venus.physics, gases, limb: { ...limb, boiled } };
    return skinOf({ ...venus, physics }, []).streaks;
  };
  assert.equal(under("nitrogen"), 0);
  assert.equal(under("oxygen"), 0);
  assert.equal(under("water", true), 0);
  assert.ok(under("water") > 0.9);
  assert.ok(under("carbon dioxide") > 0.9);
});

test("a cold giant takes in the realistic view the color its gas and clouds send", () => {
  const { bodies } = solarSurvey("R0", { detail: 1 });
  const dress = (name: string, change: Partial<Physics> = {}) => {
    const body = bodies.find((one) => one.name === name);
    assert.ok(body, name);
    const drawn = giantOf(body, [0, 0]);
    return { drawn, told: reckonedOf(drawn, { ...body.physics, ...change }) };
  };
  const blue = dress("Uranus").told;
  const [red, green, most] = meanOf(blue).toArray();
  assert.ok(red < green && green < most, `${[red, green, most]}`);
  assert.ok(blue.marked < 0.05 && blue.streak < 0.05, `${blue.marked}`);
  assert.ok(Math.abs(new Color(blue.pole).r / red - 1) < 0.05, `${blue.pole}`);
  assert.ok(Math.max(...blue.brews.map(({ tint }) => new Color(tint).r)) > 0.9);
  const { drawn, told } = dress("Jupiter");
  assert.equal(told.zones.length, drawn.zones.length);
  assert.equal(told.brews.length, drawn.brews.length);
  assert.ok(told.marked > 0 && told.marked <= 1);
  const [low, , high] = meanOf(told).toArray();
  assert.ok(Math.abs(low / high - 1) < 0.2, `${low / high}`);
  const [ember, , violet] = meanOf(dress("Jupiter", { heat: 1000 }).told).toArray();
  assert.ok(ember < 0.05 && violet > 3 * ember && violet < 0.4, `${ember} ${violet}`);
  assert.deepEqual(dress("Jupiter", { heat: 2600 }).told, drawn);
});

test("ground sends light as soil where there is no air to speak of", () => {
  const under = (air: number) => airlessOf({ air } as Physics);
  assert.equal(under(0), 1);
  assert.equal(under(5), 1);
  assert.equal(under(600), 0);
  assert.ok(under(60) > 0 && under(60) < 1);
});
