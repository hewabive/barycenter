import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf } from "../src/cloud.ts";
import {
  breakingOf,
  captureOf,
  emptyPlace,
  grindOf,
  type Medium,
  PLANETESIMALS,
  type Place,
  pebblesTakenOf,
  pieceOf,
  radiusOf,
  seedRingOf,
  stoppingOf,
  strengthOf,
  wearingOf,
} from "../src/cores.ts";
import type { Dust, Made } from "../src/dust.ts";
import { type Forming, formingOf, type Given } from "../src/forming.ts";
import { gatheredAt, solidsIn } from "../src/gathering.ts";
import { type GasDisk, heightOf } from "../src/nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  EARTH_MASS,
  GAS_WEIGHT,
  GRAVITY,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { FREEZING } from "../src/solids.ts";
import { type Eater, type Swarm, swarmOf } from "../src/swarm.ts";

const AU = ASTRONOMICAL_UNIT;
const MEGAYEAR = 1e6 * YEAR;
const LEAST = { solids: 4.2 * 71, gas: 240 * 71, heat: 280, fades: 10 * MEGAYEAR };
const RINGS = { near: 2 * AU, far: 32 * AU, apart: 10, mass: 0.1 * EARTH_MASS };
const ICY = { near: RINGS.near, far: RINGS.far, solids: LEAST.solids, bulk: PLANETESIMALS.icy };
const ROCKY = { near: 0.7 * AU, far: 2.7 * AU, solids: 71, bulk: PLANETESIMALS.rocky };
const GROWN = 100;

const leastAt = (orbit: number, time: number, times: number) => ({
  heat: LEAST.heat / Math.sqrt(orbit / AU),
  heatFall: 0.5,
  surface: LEAST.gas * times * (orbit / AU) ** -1.5 * Math.exp(-time / LEAST.fades),
  surfaceFall: 1.5,
});

const fillOf = (
  place: Place,
  orbit: number,
  time: number,
  times: number,
  bulk = PLANETESIMALS.icy,
) => {
  const gas = leastAt(orbit, time, times);
  const height = heightOf(gas.heat, orbit, SUN_MASS);
  Object.assign(place, gas, { height, opacity: 1e9, bulk });
  Object.assign(place, { size: 0, solids: 0, flux: 0, stokes: 0, layer: 0 });
  return place;
};

const bodyOf = (size: number) => (4 / 3) * Math.PI * size ** 3 * PLANETESIMALS.icy;

const ringOf = (near: number, far: number, times: number, ring = ICY) => {
  const [low, high] = [Math.max(near, ring.near), Math.min(far, ring.far)];
  const roots = high > low ? Math.sqrt(high) - Math.sqrt(low) : 0;
  return 4 * Math.PI * ring.solids * times * AU ** 1.5 * roots;
};

const dustOf = (
  madeIn: (near: number, far: number, time: number) => Pick<Made, "mass" | "body">,
  ring = ICY,
) => {
  const dust = {
    far: ring.far,
    time: 0,
    books: { landed: 0, turned: 0, fallen: 0, beyond: 0, blown: 0, taken: 0 },
    advance: (until: number, stops: unknown[] = []) => {
      dust.time = until;
      dust.books.turned = madeIn(ring.near, ring.far, until).mass;
      return stops.map(() => 0);
    },
    held: () => 0,
    solidAt: () => 0,
    madeIn: (near: number, far: number): Made => {
      const made = madeIn(near, far, dust.time);
      return ring === ICY
        ? { ...made, water: 0.99 * made.mass, cold: 0, heat: 100 }
        : { ...made, water: 0, cold: 0, heat: 1300 };
    },
  };
  return dust as unknown as Dust;
};

interface Laid {
  times: number;
  ring?: typeof ICY;
  calm?: number;
  dust: Dust;
  start: Given["start"];
  fall?: { from: number; until: number };
  until?: number | undefined;
}

function grownIn({ times, ring = ICY, calm, dust, start, fall, until }: Laid): Forming {
  const end = fall?.until ?? until ?? LEAST.fades;
  const gasTime = (time: number) => (fall === undefined ? time : 0);
  let now = 0;
  const pullOf = ({ from }: { from: number }) => (now > from ? -3 : -3e-4);
  const mediumOf = (): Medium => ({
    star: SUN_MASS,
    end,
    viscosity: 1e-4,
    flow: 1,
    turbulence: fall === undefined ? 1e-9 : 1e-2,
    evenly: fall !== undefined,
    bare: true,
    coreBulk: ring.bulk,
    torqueAt: () => ({ lindblad: fall === undefined ? 0 : pullOf(fall), corotation: 0 }),
    fill: (place, orbit, time) => {
      now = time;
      return fillOf(place, orbit, gasTime(time), times, ring.bulk);
    },
  });
  const disk = {
    inner: ring.near / 2,
    rim: ring.far,
    outer: ring.far,
    end,
    level: { held: 1, taken: [], advance: () => {} },
    readAt: (orbit: number, time: number, place: object) =>
      Object.assign(place, leastAt(orbit, gasTime(time), times)),
    flowAt: () => 0,
    afresh: () => disk,
  } as unknown as GasDisk;
  const given = { start, dust, mediumOf, ...(calm === undefined ? {} : { calm }) };
  return formingOf(disk, SUN_MASS, cloudOf(1), { luck: 1, given });
}

const calmOf = (body: number) => Math.cbrt((2 * body) / SUN_MASS);

function embryosAmong(size: number, times: number, ring = ICY, until?: number): Forming {
  const body = bodyOf(size);
  const calm = calmOf(body);
  const half = (RINGS.apart * Math.cbrt((2 * RINGS.mass) / (3 * SUN_MASS))) / 2;
  const start = [];
  const stride = (1 + half) / (1 - half);
  for (let orbit = ring.near * (1 + half); orbit < ring.far / (1 + half); orbit *= stride) {
    start.push({ mass: GROWN * body, orbit, stirred: calm });
  }
  const dust = dustOf((near, far) => ({ mass: ringOf(near, far, times, ring), body }), ring);
  return grownIn({ times, ring, calm, dust, start, until });
}

const nearest = ({ bodies }: Forming, orbit: number) =>
  bodies.reduce((one, two) =>
    Math.abs(Math.log(one.orbit / orbit)) <= Math.abs(Math.log(two.orbit / orbit)) ? one : two,
  );

const sumOf = (masses: number[]) => masses.reduce((sum, mass) => sum + mass, 0);

test("bodies of one strength wear down along the 11/6 of a cascade, and icy ones by the 1.74 of Kobayashi and others 2011", () => {
  assert.ok(Math.abs(wearingOf(0.4).power - 5 / 6) < 1e-9);
  assert.ok(Math.abs(wearingOf(1.19).power - 0.736) < 1e-3);
});

test("bodies far slower than what breaks them do not grind, and those far faster grind as one cascade under the largest of them", () => {
  const tail = { first: bodyOf(5e4) / 50, left: 1 };
  const strength = strengthOf(5e4, PLANETESIMALS.icy);
  const paceOf = (hit: number, left = 1) =>
    grindOf(100, 1e-8, Math.sqrt(2 * hit * strength), 0.5, 5e4, PLANETESIMALS.icy, {
      ...tail,
      left,
    });
  assert.equal(paceOf(1e-4), 0);
  assert.ok(paceOf(0.1) < 0.03 * paceOf(10), `${paceOf(0.1) / paceOf(10)}`);
  const { power } = wearingOf(1.19);
  assert.ok(Math.abs(paceOf(1e4) / paceOf(1e3) / 10 ** power - 1) < 1e-6);
  assert.equal(paceOf(0.3, 0.5), 0);
  assert.ok(Math.abs(paceOf(1e3, 0.5) / paceOf(1e3) - 1) < 1e-6);
});

test("the size a speed just breaks is the one whose own speed, slower for lighter bodies by the drag, makes half its square the strength", () => {
  for (const bulk of [PLANETESIMALS.icy, PLANETESIMALS.rocky]) {
    for (const hit of [0.1, 1, 30]) {
      const speed = Math.sqrt(2 * hit * strengthOf(1e5, bulk));
      const size = breakingOf(speed, 1e5, bulk);
      const own = speed * (size / 1e5) ** 0.2;
      assert.ok(Math.abs(own ** 2 / 2 / strengthOf(size, bulk) - 1) < 1e-6, `${hit}: ${size}`);
    }
  }
  assert.equal(breakingOf(1, 1e5, PLANETESIMALS.icy), 0);
});

test("the pieces drag leaves whole shrink with the core as in equations 28 and 29 of Kobayashi and others 2011, from some 12 m by 0.03 Earths to under a metre by 20", () => {
  const place = fillOf(emptyPlace(), 6.4 * AU, 0, 10);
  for (const [mass, theirs] of [
    [0.03, 12],
    [0.3, 4.5],
    [3, 1.8],
    [20, 0.82],
  ]) {
    const size = pieceOf(place, 6.4 * AU, SUN_MASS, mass * EARTH_MASS, PLANETESIMALS.icy);
    assert.ok(size > theirs / 1.5 && size < theirs * 1.5, `${mass} Earths: ${size} m`);
  }
});

test("the runs set beside those of Kobayashi and others begin as theirs do: the zone of each core and the planetesimals laid in it are stretched by the cube root of two bodies over the star, and no more", () => {
  for (const ring of [ICY, ROCKY]) {
    const { bodies, small } = embryosAmong(1e4, 1, ring, YEAR);
    const stretches = [...bodies, ...small].map(({ stirred }) => Math.sqrt(stirred[0]));
    assert.ok(stretches.length > 10);
    for (const stretch of stretches) {
      assert.ok(Math.abs(stretch / calmOf(bodyOf(1e4)) - 1) < 0.01, `${stretch}`);
    }
  }
});

const besideTheirThird = (times: number, places: [orbit: number, theirs: number][]) => {
  const made = embryosAmong(1e4, times);
  const ratios = places.map(
    ([orbit, theirs]) => nearest(made, orbit * AU).solids / EARTH_MASS / theirs,
  );
  assert.ok(
    ratios.every((ratio) => ratio > 1 / 2.2 && ratio < 2.2),
    `${times} times: ${ratios.map((ratio) => ratio.toPrecision(2)).join(", ")}`,
  );
  return { ...made.budget, pieces: sumOf(made.bodies.map(({ pieces }) => pieces)) };
};

test("cores without air among grinding bodies of 10 km end within a factor of 2.2 of figure 3 of Kobayashi and others 2011 from 3 to 13 AU, read by eye, in disks of 10 and 3 times the least, and what is ground is caught or drifts away", () => {
  const rich: [number, number][] = [
    [3.2, 1.5],
    [4.5, 1.4],
    [6.4, 1.2],
    [9, 1.1],
    [13, 0.75],
  ];
  const poor: [number, number][] = [
    [3.2, 0.35],
    [4.5, 0.3],
    [6.4, 0.28],
    [9, 0.19],
    [13, 0.075],
  ];
  for (const { milled, strayed, boiled, adrift, pieces } of [
    besideTheirThird(10, rich),
    besideTheirThird(3, poor),
  ]) {
    assert.ok(milled > 10 * EARTH_MASS && pieces > 0.1 * EARTH_MASS);
    assert.ok(Math.abs((strayed + boiled + adrift + pieces) / milled - 1) < 0.02);
  }
});

test("cores without air among grinding rocky bodies as heavy as 10 km of ice end within a factor of 1.5 of figure 8 of Kobayashi and others 2010 at 1, 1.4 and 2 AU, read by eye, in the least disk", () => {
  const made = embryosAmong(1e4, 1, ROCKY);
  for (const [orbit, theirs] of [
    [1, 0.039],
    [1.4, 0.033],
    [2, 0.0175],
  ]) {
    const ratio = nearest(made, orbit * AU).solids / EARTH_MASS / theirs;
    assert.ok(ratio > 1 / 1.5 && ratio < 1.5, `${orbit} AU: ${ratio}`);
  }
});

test("such a core at 6.4 AU in ten times the least has the masses of their figure 6 at 0.2, 0.4, 1 and 2 million years, read by eye, within a factor of 2.2", () => {
  const { growth } = nearest(embryosAmong(1e4, 10), 6.4 * AU);
  for (const [time, theirs] of [
    [0.2, 0.2],
    [0.4, 0.35],
    [1, 0.55],
    [2, 0.7],
  ]) {
    const ratio = solidsIn(gatheredAt(growth, time * MEGAYEAR)) / EARTH_MASS / theirs;
    assert.ok(ratio > 1 / 2.2 && ratio < 2.2, `${time} million years: ${ratio}`);
  }
});

test("a core that falls through a narrow ring of planetesimals catches as much of what it grinds there in steps 64 times as long, within 15 percent", () => {
  const ring = { near: 4 * AU, far: 4.4 * AU, mass: 3 * EARTH_MASS };
  const madeIn = (near: number, far: number) => {
    const within = Math.min(far, ring.far) - Math.max(near, ring.near);
    const mass = (ring.mass * Math.max(0, within)) / (ring.far - ring.near);
    return { mass, body: bodyOf(1e4) };
  };
  for (const earths of [2, 5]) {
    const [short, long] = [1e4 * YEAR, 64e4 * YEAR].map((from) => {
      const start = [{ mass: earths * EARTH_MASS, orbit: 6 * AU }];
      const fall = { from, until: from + 1.5e5 * YEAR };
      const [core] = grownIn({ times: 1, dust: dustOf(madeIn), start, fall }).bodies;
      assert.ok(core.orbit < 0.9 * ring.near, `${earths} Earths: at ${core.orbit / AU} AU`);
      return core.pieces / EARTH_MASS;
    });
    assert.ok(short > 0.001 && Math.abs(long / short - 1) < 0.15, `${earths}: ${short}, ${long}`);
  }
});

function sharePassing(orbit: number, mass: number, size: number): number {
  const turn = Math.sqrt((GRAVITY * SUN_MASS) / orbit ** 3);
  const height = (0.05 / Math.SQRT2) * (orbit / AU) ** 0.25;
  const heat = ((height * orbit * turn) ** 2 * GAS_WEIGHT * DALTON) / BOLTZMANN;
  const gas = 3.4e-6 * (orbit / AU) ** -2.25;
  const place = Object.assign(emptyPlace(), {
    heat,
    heatFall: 0.5,
    height,
    surface: gas * Math.sqrt(2 * Math.PI) * height * orbit,
    surfaceFall: 1,
  });
  const { stokes, slower } = stoppingOf(place, orbit, SUN_MASS, PLANETESIMALS.icy, size);
  const lying = { stokes, slower, layer: 1, height, turbulence: 1e-9 };
  const drift = (2 * slower * orbit * turn) / (stokes + 1 / stokes);
  const [core, hill] = [
    radiusOf(mass, PLANETESIMALS.icy),
    orbit * Math.cbrt(mass / (3 * SUN_MASS)),
  ];
  const passing = (2e-4 * EARTH_MASS) / YEAR;
  let [reach, share] = [core, 0];
  for (let pass = 0; pass < 20; pass++) {
    const rate = pebblesTakenOf(
      mass / SUN_MASS,
      orbit,
      turn,
      lying,
      { stretch: 0, lean: 0 },
      reach,
    );
    share = 1 - Math.exp(-rate / (2 * Math.PI * orbit * drift));
    const fed = Math.max(1e-7, share) * passing;
    reach = captureOf(mass, core, hill, gas, heat, fed, size, PLANETESIMALS.icy, 0) + size;
  }
  return share;
}

test("a core with air catches of the pieces that drift past it what Levison and others 2010 show in their figure 8: of 3 m within a factor of 1.6, of 10 m up to 2.2 times as much", () => {
  for (const [size, mass, theirs, most] of [
    [3, 1, 0.027, 1.6],
    [10, 1, 0.13, 2.2],
    [10, 10, 0.6, 1.7],
    [10, 18, 0.9, 1.2],
  ]) {
    for (const orbit of [5, 7]) {
      const ratio = sharePassing(orbit * AU, mass * EARTH_MASS, size) / theirs;
      assert.ok(
        ratio > 1 / 1.6 && ratio < most,
        `${size} m, ${mass} Earths, ${orbit} AU: ${ratio}`,
      );
    }
  }
});

const groundIn = (): Swarm => {
  const dust = dustOf((near, far) => ({ mass: ringOf(near, far, 1), body: bodyOf(1e4) }));
  dust.advance(MEGAYEAR);
  const swarm = swarmOf(dust, RINGS.near / 2, SUN_MASS, cloudOf(1));
  swarm.takeIn();
  swarm.drain(20 * AU, 25 * AU, 1, [...FREEZING], undefined, undefined, { share: 1 });
  return swarm;
};
const eaterAt = (orbit: number, pace: number, stops = false): Eater => {
  const given = FREEZING.map(() => 0);
  return { near: 0.97 * orbit, far: 1.03 * orbit, mass: EARTH_MASS, pace, stops, given };
};
const drifted = (swarm: Swarm, eaters: Eater[]) => {
  for (let step = 0; step < 300; step++) {
    swarm.stream(1e4 * YEAR, eaters, (place, orbit) => fillOf(place, orbit, 0, 1));
  }
  const { milled, strayed, boiled, adrift } = swarm.pieces();
  const caught = eaters.map(({ given }) => sumOf(given));
  assert.ok(milled > EARTH_MASS);
  assert.ok(Math.abs((strayed + boiled + adrift + sumOf(caught)) / milled - 1) < 1e-9);
  return { caught, strayed, adrift, milled };
};

test("the planetesimals of a place are as heavy as the one body that stands for what the ring of a seed has made there", () => {
  const first = bodyOf(1e4);
  const dust = {
    ...dustOf((near, far) => ({ mass: ringOf(near, far, 1), body: first })),
    holdingOf: (made: number, lightest: number) => Math.sqrt(made * lightest),
  };
  dust.advance(MEGAYEAR);
  const swarm = swarmOf(dust, RINGS.near / 2, SUN_MASS, cloudOf(1));
  swarm.takeIn();
  for (const orbit of [4, 10, 20]) {
    const [near, far] = [0.99 * orbit * AU, 1.01 * orbit * AU];
    const standing = Math.sqrt(ringOf(...seedRingOf(orbit * AU, SUN_MASS), 1) * first);
    const ratio = swarm.bodyIn(near, far) / standing;
    assert.ok(Math.abs(ratio - 1) < 0.02, `${orbit} AU: ${ratio}`);
  }
});

test("what is ground drifts inward past one core after another, each takes its share of what the outer ones leave, and the rest falls into the star", () => {
  const { strayed, milled } = drifted(groundIn(), [eaterAt(5 * AU, 0)]);
  assert.ok(strayed > 0.99 * milled, `${strayed / milled}`);
  const pace = 0.1 / YEAR;
  const both = drifted(
    groundIn(),
    [5, 10].map((orbit) => eaterAt(orbit * AU, pace)),
  );
  const alone = drifted(groundIn(), [eaterAt(5 * AU, pace)]);
  const [inner, outer] = both.caught;
  assert.ok(outer > 0 && inner > 0 && both.strayed > 0);
  const left = 1 - outer / milled;
  assert.ok(Math.abs(inner / alone.caught[0] / left - 1) < 0.02, `${inner} ${alone.caught[0]}`);
});

test("pieces gather outside a core that turns pebbles back, and none pass it", () => {
  const { caught, strayed, adrift, milled } = drifted(groundIn(), [eaterAt(5 * AU, 0, true)]);
  assert.equal(caught[0], 0);
  assert.ok(strayed === 0 && adrift > 0.99 * milled, `${strayed} ${adrift / milled}`);
});
