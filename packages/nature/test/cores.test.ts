import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf } from "../src/cloud.ts";
import {
  type Beside,
  type Core,
  type CoreNode,
  type CoreTrack,
  captureOf,
  carriedBy,
  collisionOf,
  coolingOf,
  coreOf,
  coreRadiusOf,
  coreTrackOf,
  driftedBy,
  drinkingReachOf,
  effectiveOf,
  emptyPlace,
  entryOf,
  handedOf,
  isolationOf,
  type Medium,
  mediumOf,
  PLANETESIMALS,
  type Place,
  pebblesTakenOf,
  seedOf,
  stirringOf,
  strayingOf,
  swarmAfterOf,
  torqueOf,
  weakenedOf,
} from "../src/cores.ts";
import { dustOf, sharesOf } from "../src/dust.ts";
import { loneWindingOf } from "../src/kindling.ts";
import { gasSoundOf, stirredBy, wallOf } from "../src/midplane.ts";
import { gasDiskOf, heightOf } from "../src/nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  BOLTZMANN,
  DALTON,
  EARTH_MASS,
  EARTH_RADIUS,
  GAS_WEIGHT,
  GRAVITY,
  JUPITER_MASS,
  SUN_GLOW,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";
import { drawnTo } from "../src/sinks.ts";

const AU = ASTRONOMICAL_UNIT;
const MEGAYEAR = 1e6 * YEAR;
const turnOf = (orbit: number) => Math.sqrt((GRAVITY * SUN_MASS) / orbit ** 3);

const SEAGER = {
  iron: { mass: 5.8, radius: 2.52, bend: [-0.20949, 0.0804, 0.394] },
  rock: { mass: 10.55, radius: 3.9, bend: [-0.209594, 0.0799, 0.413] },
};

function seagerOf(mass: number, { mass: unit, radius, bend }: typeof SEAGER.iron): number {
  const [first, down, power] = bend;
  const scaled = mass / unit;
  return radius * 10 ** (first + Math.log10(scaled) / 3 - down * scaled ** power);
}

test("a rocky core is as wide as its iron and rock beside each other", () => {
  for (const mass of [1, 3, 5, 10]) {
    const volume = 0.3 * seagerOf(mass, SEAGER.iron) ** 3 + 0.7 * seagerOf(mass, SEAGER.rock) ** 3;
    const ratio = coreRadiusOf(mass * EARTH_MASS, false) / (EARTH_RADIUS * Math.cbrt(volume));
    assert.ok(Math.abs(ratio - 1) < 0.02, `${mass}: ${ratio}`);
  }
});

const JOHANSEN = { heat: 3 / 7, sound: 650, start: 1e-7, fall: 10, span: 3 * MEGAYEAR };
const johansenSurface = 1.5 - JOHANSEN.heat;
const johansenPower = -(2.5 - johansenSurface) / (2 - johansenSurface);
const johansenSpreading = JOHANSEN.span / (JOHANSEN.fall ** (-1 / johansenPower) - 1);
const johansenFeed = (time: number) =>
  ((JOHANSEN.start * SUN_MASS) / YEAR) * (time / johansenSpreading + 1) ** johansenPower;
const johansenFed = (from: number, to: number) =>
  (((JOHANSEN.start * SUN_MASS) / YEAR) *
    johansenSpreading *
    ((to / johansenSpreading + 1) ** (johansenPower + 1) -
      (from / johansenSpreading + 1) ** (johansenPower + 1))) /
  (johansenPower + 1);
const johansenHeight = (orbit: number) =>
  (JOHANSEN.sound * (orbit / AU) ** (-JOHANSEN.heat / 2)) / (orbit * turnOf(orbit));
const johansenTorque = -(1.36 + 0.62 * johansenSurface + 0.43 * JOHANSEN.heat);

function johansenDisk(stokes: number, share: number): Medium {
  const [viscosity, turbulence] = [0.01, 1e-4];
  return {
    star: SUN_MASS,
    end: JOHANSEN.span,
    viscosity,
    turbulence,
    fill: (place, orbit, time) => {
      const height = johansenHeight(orbit);
      place.height = height;
      place.surface =
        johansenFeed(time) / (3 * Math.PI * viscosity * height ** 2 * orbit ** 2 * turnOf(orbit));
      place.heat = 280 * (orbit / AU) ** -0.5;
      place.surfaceFall = johansenSurface;
      place.heatFall = JOHANSEN.heat;
      place.flux = share * johansenFeed(time);
      place.stokes = stokes;
      place.solids = 0;
    },
    torqueAt: () => ({ lindblad: johansenTorque, corotation: 0 }),
  };
}

const seedAt = (orbit: number, time: number) => ({
  mass: 0.01 * EARTH_MASS,
  orbit: orbit * AU,
  time: time * MEGAYEAR,
  edge: 0.1 * AU,
});

const lastOf = (track: CoreTrack) => {
  const last = track.nodes[track.nodes.length - 1];
  return { ...last, mass: (last.solids + last.gas) / EARTH_MASS, orbit: last.orbit / AU };
};

const passedAt = (nodes: CoreNode[], of: (node: CoreNode) => number, value: number) => {
  const next = nodes.findIndex((node) => of(node) >= value);
  if (next < 1) {
    return nodes[next];
  }
  const [before, after] = [nodes[next - 1], nodes[next]];
  const share = (value - of(before)) / (of(after) - of(before));
  const between = (read: (node: CoreNode) => number) =>
    read(before) + share * (read(after) - read(before));
  return {
    time: between(({ time }) => time),
    solids: between(({ solids }) => solids),
    capture: between(({ capture }) => capture),
    eccentricity: between(({ eccentricity }) => eccentricity),
  };
};
const nodeAt = (nodes: CoreNode[], time: number) => passedAt(nodes, (node) => node.time, time);
const nodeOf = (nodes: CoreNode[], solids: number) =>
  passedAt(nodes, (node) => node.solids, solids);

test("a core in the 2D Hill regime follows the closed track of Johansen and others", () => {
  const [stokes, share, start] = [0.1, 0.02, 25 * AU];
  const chi = johansenSurface + JOHANSEN.heat / 2 + 1.5;
  const fed =
    (((4 / 3) * share) / ((2 / 3) * (stokes / 0.01) * chi + 1)) *
    2 *
    (stokes / 0.1) ** (2 / 3) *
    SUN_MASS *
    (3 * SUN_MASS) ** (-2 / 3);
  const reach = fed / (-2 * johansenTorque * GRAVITY * JOHANSEN.sound ** -2 * AU ** -JOHANSEN.heat);
  const seed = seedAt(25, 0.3);
  const first = seed.mass ** (4 / 3);
  const most = first + (reach * start ** (1 - JOHANSEN.heat)) / (1 - JOHANSEN.heat);
  const track = coreTrackOf(seed, johansenDisk(stokes, share));
  let checked = 0;
  for (const { solids, orbit } of track.nodes) {
    if (solids > 0.3 * EARTH_MASS && solids < 3 * EARTH_MASS) {
      const expected =
        start * (1 - (solids ** (4 / 3) - first) / (most - first)) ** (1 / (1 - JOHANSEN.heat));
      assert.ok(Math.abs(orbit / expected - 1) < 0.03, `${orbit / AU} AU against ${expected / AU}`);
      checked++;
    }
  }
  assert.ok(checked >= 5);
});

test("a body under the change to the Hill regime takes the pebbles the headwind carries past it as Ida and others 2016 put it (their equations 36, 38 and 40), and one too small to hold them takes none", () => {
  const [stokes, orbit, time] = [0.01, 5 * AU, 0.3 * MEGAYEAR];
  const disk = johansenDisk(stokes, 0.01);
  const place = emptyPlace();
  disk.fill(place, orbit, time);
  const wind = 0.5 * place.height ** 2 * (1.5 + johansenSurface + JOHANSEN.heat / 2);
  const speed = wind * orbit * turnOf(orbit);
  const inward = 2 * stokes * speed + 1.5 * 0.01 * place.height ** 2 * orbit * turnOf(orbit);
  const layer = place.flux / (2 * Math.PI * orbit * inward);
  const thick = place.height * orbit * Math.sqrt(1e-4 / stokes);
  const change = (wind ** 3 * SUN_MASS) / (9 * stokes);
  const takenAt = (mass: number) =>
    coreOf({ mass, orbit, time, edge: 0.1 * AU }, disk).rates.pebbles;
  for (const share of [0.03, 0.1, 0.3]) {
    const hill = orbit * Math.cbrt((share * change) / (3 * SUN_MASS));
    const held = (4 * share * change) / SUN_MASS / wind ** 3;
    const reach = Math.sqrt((12 * stokes * hill ** 3) / (wind * orbit));
    const caught = Math.exp(-((stokes / held) ** 0.65)) * reach;
    const expected = (Math.PI * caught ** 2 * speed * layer) / (Math.sqrt(2 * Math.PI) * thick);
    const ratio = takenAt(share * change) / expected;
    assert.ok(ratio > 0.7 && ratio < 1.3, `${share} of the change: ${ratio}`);
  }
  const last = takenAt(1e-6 * change) / 1e-6 / takenAt(change);
  assert.ok(last < 1e-6, `a millionth of the change takes ${last} of its share`);
});

test("cores in the disk of Johansen and others end as their Fig. 6 sorts them", () => {
  const disk = johansenDisk(0.01, 0.02);
  const inner = lastOf(coreTrackOf(seedAt(3, 0.9), disk));
  assert.ok(inner.mass < 20, `inner ${inner.mass}`);
  assert.ok(inner.orbit < 1, `inner at ${inner.orbit}`);
  const giant = lastOf(coreTrackOf(seedAt(20, 0.9), disk));
  assert.ok(giant.mass > 100 && giant.mass < 2000, `giant ${giant.mass}`);
  assert.ok(giant.orbit > 2.5 && giant.orbit < 20, `giant at ${giant.orbit}`);
  const far = lastOf(coreTrackOf(seedAt(45, 0.9), disk));
  assert.ok(far.mass > 0.1 && far.mass < 2, `far ${far.mass}`);
  assert.ok(far.orbit > 0.8 * 45, `far at ${far.orbit}`);
  const giants = Array.from({ length: 50 }, (_, index) => index + 1).filter(
    (start) => lastOf(coreTrackOf(seedAt(start, 0.9), disk)).mass > 100,
  );
  const outermost = Math.max(...giants);
  assert.ok(outermost > 32 / 2 && outermost < 32 * 2, `giants start inside ${outermost} AU`);
});

const giantStartsOf = (share: number, start: number) => {
  const disk = johansenDisk(0.01, share);
  return Array.from({ length: 201 }, (_, index) => 1 + index / 4).filter(
    (orbit) => lastOf(coreTrackOf(seedAt(orbit, start), disk)).mass > 100,
  );
};

const isNear = (ours: number, theirs: number) => Math.abs(ours / theirs - 1) < 0.15;

test("cores in the disk of Johansen and others become giants of over 100 Earths from the starts their Fig. 6 shows, read by eye, within 15 percent at either end, but the nearer from 0.9 million years", () => {
  const early = giantStartsOf(0.02, 0.3);
  assert.ok(isNear(early[0], 8.5), `from ${early[0]} AU`);
  assert.ok(isNear(early[early.length - 1], 49.5), `to ${early.at(-1)} AU`);
  const late = giantStartsOf(0.02, 0.9);
  assert.ok(isNear(late[late.length - 1], 26.3), `to ${late.at(-1)} AU`);
  const poor = giantStartsOf(0.01, 0.3);
  assert.ok(isNear(poor[0], 12.9), `from ${poor[0]} AU`);
  assert.ok(isNear(poor[poor.length - 1], 25.6), `to ${poor.at(-1)} AU`);
  assert.deepEqual(giantStartsOf(0.01, 1.5), []);
});

test("cores in the disk of Johansen and others become giants from 0.9 million years as near the star as their Fig. 6 shows, read by eye, within 15 percent", {
  todo: "issue #102: from 8 AU for their 6.3, as a core fills from gas with the entropy of the disk",
}, () => {
  const [nearest] = giantStartsOf(0.02, 0.9);
  assert.ok(isNear(nearest, 6.3), `from ${nearest} AU`);
});

test("a core takes no more pebbles or gas than the disk carries past it", () => {
  const share = 0.02;
  const disk = johansenDisk(0.01, share);
  for (const start of [3, 10, 20, 30]) {
    const track = coreTrackOf(seedAt(start, 0.3), disk);
    const last = track.nodes[track.nodes.length - 1];
    const fed = johansenFed(0.3 * MEGAYEAR, last.time);
    assert.ok(last.pebbles <= share * fed, `pebbles from ${start} AU`);
    assert.ok(last.gas <= fed, `gas from ${start} AU`);
    assert.ok(
      track.nodes.every(
        (node, index) =>
          index === 0 ||
          (node.time > track.nodes[index - 1].time && node.solids >= track.nodes[index - 1].solids),
      ),
    );
    const halted = (0.1 * AU) / (1 - drinkingReachOf(last.solids + last.gas, SUN_MASS));
    assert.ok(
      track.ended === "edge"
        ? last.orbit >= 0.1 * AU && last.orbit <= halted
        : last.time === JOHANSEN.span,
      `ending from ${start} AU`,
    );
  }
});

test("a giant in its gap takes x/(1 + x) of the gas that reaches it, four fifths at a Jupiter, most below 5 and under half above 10 at 5 AU round a Sun at a height of 0.05, as Tanaka and others 2020 give it (their equations 27 and 30)", () => {
  const [height, viscosity, surface, orbit] = [0.05, 1e-3, 1000, 5 * AU];
  const flat: Medium = {
    star: SUN_MASS,
    end: 10 * MEGAYEAR,
    viscosity,
    turbulence: viscosity,
    fill: (place) => {
      place.height = height;
      place.surface = surface;
      place.heat = 100;
      place.surfaceFall = 1;
      place.heatFall = 0.5;
      place.flux = 0;
      place.stokes = 0;
      place.solids = 0;
    },
  };
  const turn = turnOf(orbit);
  const spread = viscosity * height ** 2 * orbit ** 2 * turn;
  const shareOf = (jupiters: number) => {
    const mass = jupiters * JUPITER_MASS;
    const ratio = mass / SUN_MASS;
    const depth = 1 + (0.04 * ratio ** 2) / (height ** 5 * viscosity);
    const entering = (0.29 * ratio ** (4 / 3) * orbit ** 2 * turn) / (height ** 2 * depth);
    const x = entering / (3 * Math.PI * spread);
    const reaching = 3 * Math.PI * spread * surface;
    const { rates } = coreOf({ mass, orbit, time: MEGAYEAR, edge: 0.1 * AU }, flat);
    assert.ok(Math.abs(rates.inflow / reaching - 1) < 1e-12, `${jupiters} Jupiters`);
    assert.ok(
      Math.abs(rates.held / ((x / (1 + x)) * reaching) - 1) < 1e-12,
      `${jupiters} Jupiters: ${rates.held} against ${(x / (1 + x)) * reaching}`,
    );
    return rates.held / reaching;
  };
  assert.ok(shareOf(5) > 0.5 && shareOf(10) < 0.5, `${shareOf(5)} ${shareOf(10)}`);
  assert.ok(shareOf(1) > 0.75 && shareOf(1) < 0.85, `${shareOf(1)}`);
});

test("a giant deep in its gap is driven by the gas beside it less what it takes, a fifth of the disk's at a Jupiter at 5 AU round a Sun at a height of 0.05, and a small core by the disk's, as Tanaka and others 2020 give it (their equations 8, 25 and 26)", () => {
  const [height, viscosity, surface, orbit] = [0.05, 1e-3, 1000, 5 * AU];
  const pushed: Medium = {
    star: SUN_MASS,
    end: 10 * MEGAYEAR,
    viscosity,
    turbulence: viscosity,
    torqueAt: () => ({ lindblad: -1, corotation: 0 }),
    fill: (place) => {
      place.height = height;
      place.surface = surface;
      place.heat = 100;
      place.surfaceFall = 1;
      place.heatFall = 0.5;
      place.flux = 0;
      place.stokes = 0;
      place.solids = 0;
    },
  };
  const turn = turnOf(orbit);
  const carried = 3 * Math.PI * viscosity * height ** 2 * orbit ** 2 * turn * surface;
  const seenOf = (mass: number) => {
    const ratio = mass / SUN_MASS;
    const opened = 1 + (0.04 * ratio ** 2) / (height ** 5 * viscosity);
    const { rates } = coreOf({ mass, orbit, time: MEGAYEAR, edge: 0.1 * AU }, pushed);
    const unthinned =
      (-2 * ratio * surface * orbit ** 3 * turn) / (SUN_MASS * height ** 2 * opened);
    const seen = rates.drift / unthinned;
    const told = 1 - (1 - 1 / opened) * (Math.max(0, rates.gas) / carried);
    assert.ok(Math.abs(seen / told - 1) < 1e-12, `${mass / EARTH_MASS} Earths: ${seen} ${told}`);
    return { seen, held: rates.held / carried };
  };
  const jupiter = seenOf(JUPITER_MASS);
  assert.ok(Math.abs(jupiter.seen / (1 - jupiter.held) - 1) < 0.05, `${jupiter.seen}`);
  assert.ok(jupiter.seen > 0.18 && jupiter.seen < 0.22, `${jupiter.seen}`);
  const small = seenOf(EARTH_MASS);
  assert.ok(Math.abs(small.seen - 1) < 2e-3, `${small.seen}`);
});

test("a planet in its gap moves as Ida and others 2018 have it in their disk at 3 AU, by type I slowed 1 + 0.04 K times, K of the stirring of the middle plane and the gas of the drive (their equations 4, 18 and 29), within 10 percent of their c of 1 to 3", () => {
  const [accretion, fed, orbit] = [3e-3, (1e-8 * SUN_MASS) / YEAR, 3 * AU];
  const height = 0.03 * (orbit / AU) ** 0.25;
  const turn = turnOf(orbit);
  const surface = fed / (3 * Math.PI * accretion * height ** 2 * orbit ** 2 * turn);
  const heat = ((height * orbit * turn) ** 2 * GAS_WEIGHT * DALTON) / BOLTZMANN;
  for (const turbulence of [1e-4, 3e-4, 3e-3]) {
    const disk: Medium = {
      star: SUN_MASS,
      end: 10 * MEGAYEAR,
      viscosity: accretion,
      turbulence,
      fill: (place) => {
        place.height = height;
        place.surface = surface;
        place.heat = heat;
        place.opacity = 0;
        place.surfaceFall = 1;
        place.heatFall = 0.5;
        place.flux = 0;
        place.stokes = 0;
        place.solids = 0;
      },
    };
    for (const earths of [30, 100, 300, 1000, 3000]) {
      const mass = earths * EARTH_MASS;
      const ratio = mass / SUN_MASS;
      const opened = 1 + (0.04 * ratio ** 2) / (height ** 5 * turbulence);
      const { rates } = coreOf({ mass, orbit, time: MEGAYEAR, edge: 0.1 * AU }, disk);
      const seen = 1 - (1 - 1 / opened) * (Math.max(0, rates.gas) / rates.inflow);
      const unslowed =
        ((opened / ratio) * (SUN_MASS / (surface * orbit ** 2)) * (height ** 2 / turn)) / 2;
      const c = unslowed / (orbit / (-rates.drift / seen));
      assert.ok(c > 0.9 && c < 3.3, `${earths} Earths at ${turbulence}: c ${c}`);
    }
  }
});

test("the winds outside a core take their gas from it once, in the surface of its disk", () => {
  const star = { mass: SUN_MASS, glow: () => SUN_GLOW, ...loneWindingOf(SUN_MASS) };
  const calm = { ...star, xray: () => 0, ionizing: () => 0, far: () => 0 };
  const drawn = cloudOf(5);
  const cloud = { ...drawn, crowd: { ...drawn.crowd, light: 0 } };
  const disk = gasDiskOf(star, cloud, 0.5);
  const windless = gasDiskOf(calm, cloud, 0.5);
  const time = 0.5 * disk.end;
  const [lost, lifted] = [disk, windless].map(
    (gas) => gas.mass - gas.massAt(time) - gas.fallenAt(time),
  );
  assert.ok(lifted > 0, "the magnetic wind of the disk itself");
  assert.ok(lost > lifted + 0.01 * SUN_MASS, `${lost / SUN_MASS} ${lifted / SUN_MASS}`);
  for (const orbit of [2 * AU, 5 * AU]) {
    const place = emptyPlace();
    const medium = mediumOf(disk, SUN_MASS);
    medium.fill(place, orbit, time);
    assert.ok(place.surface > 0 && place.surface === disk.surfaceAt(orbit, time));
    const thinned = disk.surfaceAt(orbit, time) / windless.surfaceAt(orbit, time);
    assert.ok(thinned < 1, `${orbit / AU} AU: ${thinned}`);
  }
});

test("a core where the pressure of the gas peaks takes no more pebbles than drift to it", () => {
  const disk = johansenDisk(1, 0.02);
  const peaked: Medium = {
    ...disk,
    fill: (place, orbit, time) => {
      disk.fill(place, orbit, time);
      place.surfaceFall = -1.5 - place.heatFall / 2 + 1e-6;
    },
  };
  for (const mass of [0.1, 1, 3]) {
    const seed = { mass: mass * EARTH_MASS, orbit: AU, time: 0.3 * MEGAYEAR, edge: 0.1 * AU };
    const { rates } = coreOf(seed, peaked);
    assert.ok(rates.flux > 0 && rates.pebbles === rates.flux, `${mass} Earths`);
  }
});

const FAR_RING = {
  orbit: 75 * AU,
  bump: 17 * AU,
  dust: 4.5 * AU,
  mass: 40 * EARTH_MASS,
  heat: 22,
  height: heightOf(22, 75 * AU, SUN_MASS),
  surface: 100,
  opacity: 0.003,
};
const NEAR_RING = {
  orbit: 5 * AU,
  bump: 0.067 * 17 * AU,
  dust: 0.067 * 4.5 * AU,
  mass: 10.2 * EARTH_MASS,
  heat: 120,
  height: 0.05,
  surface: 100 / 0.067 ** 1.5,
  opacity: 0.3,
};
const RINGED = { stokes: 3e-3, turbulence: 2.3e-4, seed: 0.1 * EARTH_MASS };

function trapIn({ orbit, bump, heat, height, surface, opacity }: typeof FAR_RING, mass: number) {
  const pushAt = (apart: number) => {
    const at = orbit + (apart * bump * bump) / orbit;
    const place: Place = {
      ...emptyPlace(),
      surface: surface * (at / orbit) ** 2 * Math.exp(-(((at - orbit) / bump) ** 2) / 2),
      surfaceFall: (at * (at - orbit)) / bump ** 2 - 2,
      heat: (heat * orbit) / at,
      heatFall: 1,
      height,
      opacity,
    };
    const viscous = RINGED.turbulence * height * height;
    const { lindblad, corotation } = torqueOf(
      place,
      mass / SUN_MASS,
      viscous,
      coolingOf(place, at, SUN_MASS),
    );
    return lindblad + corotation;
  };
  let [near, far] = [-3, 5];
  for (let pass = 0; pass < 30; pass++) {
    const middle = (near + far) / 2;
    [near, far] = pushAt(middle) > 0 ? [middle, far] : [near, middle];
  }
  return near;
}

function grownIn(
  ring: typeof FAR_RING,
  apartAt: (mass: number) => number,
  hours: number[],
): number[] {
  const { orbit, bump, dust, height } = ring;
  const [step, told] = [1e3 * YEAR, [] as number[]];
  let mass = RINGED.seed;
  for (let time = 0; told.length < hours.length; time += step) {
    if (time >= hours[told.length] * MEGAYEAR) {
      told.push(mass / EARTH_MASS);
    }
    const apart = apartAt(mass);
    const off = (apart * bump * bump) / orbit / dust;
    const peak = (ring.mass + RINGED.seed - mass) / ((2 * Math.PI) ** 1.5 * orbit * dust);
    const lying = {
      ...RINGED,
      layer: peak * Math.exp(-(off * off) / 2),
      slower: 0.5 * height * height * apart,
      height,
    };
    mass += step * pebblesTakenOf(mass / SUN_MASS, orbit, turnOf(orbit), lying);
  }
  return told;
}

function growsAsHis(apart: number, told: [hour: number, his: number][]) {
  const grown = grownIn(
    FAR_RING,
    () => apart,
    told.map(([hour]) => hour),
  );
  for (const [at, [hour, his]] of told.entries()) {
    const label = `75 AU, ${apart}, ${hour} million years: ${grown[at]} for ${his}`;
    assert.ok(Math.abs(grown[at] / his - 1) < 1 / 3, label);
  }
}

test("a core of a tenth of an Earth in the rings of Morbidelli 2020 grows as his do, within a third: to 0.8 Earths in 3 million years half a unit inside the peak of one at 75 AU, and by all of one at 5 AU within half a million", () => {
  growsAsHis(-0.5, [
    [1.6, 0.27],
    [3, 0.8],
  ]);
  growsAsHis(3, [[3, 0.112]]);
  for (const apart of [-0.5, 0]) {
    const [grown] = grownIn(NEAR_RING, () => apart, [0.5]);
    assert.ok(grown > (0.9 * NEAR_RING.mass) / EARTH_MASS, `5 AU, ${apart}: ${grown}`);
  }
});

test("on the peak of his ring at 75 AU that core grows as his does, within a third", {
  todo: "issue #705: to 0.73 Earths in 3 million years for his 1.1, as pebbles are caught by the law of Ormel and Kobayashi 2012",
}, () => {
  growsAsHis(0, [[3, 1.1]]);
});

test("the torque holds a core in the rings of Morbidelli 2020 where his does, within 0.8 of his unit, and the core that follows its trap at 5 AU takes the whole ring before his does at 2.5 million years", () => {
  for (const [ring, mass, his] of [
    [FAR_RING, 0.1, 0.2],
    [FAR_RING, 1.1, 0.4],
    [NEAR_RING, 0.1, 0.6],
    [NEAR_RING, 3, 2.7],
  ] as const) {
    const ours = trapIn(ring, mass * EARTH_MASS);
    assert.ok(Math.abs(ours - his) < 0.8, `${mass} Earths: ${ours} for ${his}`);
  }
  const [early, late] = grownIn(NEAR_RING, (mass) => trapIn(NEAR_RING, mass), [0.5, 2.5]);
  assert.ok(early < (0.3 * NEAR_RING.mass) / EARTH_MASS, `${early}`);
  assert.ok(late > (0.95 * NEAR_RING.mass) / EARTH_MASS, `${late}`);
});

test("the envelope widens the capture radius as Ormel and Kobayashi 2012 show in their Fig. 12", () => {
  const [orbit, heat] = [5 * AU, 125];
  const sound = Math.sqrt((BOLTZMANN * heat) / (GAS_WEIGHT * DALTON));
  const gas = 1520 / (Math.sqrt(2 * Math.PI) * (sound / turnOf(orbit)));
  const sizes = [1, 10, 100, 1e3, 1e4, 3e4, 1e5, 1e6].map((centimetres) => centimetres / 100);
  for (const [mass, figure] of [
    [0.1, [12.3, 6.0, 3.3, 2.2, 1.5, 1.19, 1.0, 1.0]],
    [1, [57, 38, 18, 11.8, 8.4, 7.05, 5.6, 3.3]],
    [10, [264, 264, 101, 62, 44, 38, 32, 21]],
  ] as const) {
    const core = mass * EARTH_MASS;
    const radius = Math.cbrt((3 * core) / (4 * Math.PI * 1000));
    const hill = orbit * Math.cbrt(core / (3 * SUN_MASS));
    sizes.forEach((size, index) => {
      const widened =
        captureOf(core, radius, hill, gas, heat, EARTH_MASS / MEGAYEAR, size, 1000, 4) / radius;
      assert.ok(
        Math.abs(widened / figure[index] - 1) < 0.05,
        `${mass} Earths, ${size} m: ${widened}`,
      );
    });
  }
});

const FORTIER = { orbit: 6 * AU, solids: 100, gas: 2.4e-8, headwind: 3.3e-3 };

function fortierDisk(size: number): Medium {
  const height = Math.sqrt((2 * FORTIER.headwind) / 2.65);
  return {
    star: SUN_MASS,
    end: 2.5 * MEGAYEAR,
    viscosity: 1e-3,
    turbulence: 1e-3,
    bare: true,
    fill: (place, orbit) => {
      place.height = height;
      place.surface = FORTIER.gas * Math.sqrt(2 * Math.PI) * height * orbit;
      place.heat = 100;
      place.surfaceFall = 0.9;
      place.heatFall = 0.5;
      place.flux = 0;
      place.stokes = 0;
      place.solids = FORTIER.solids;
      place.size = size;
      place.bulk = 1000;
    },
    torqueAt: () => ({ lindblad: 0, corotation: 0 }),
  };
}

const fortierBalanceOf = (size: number, mass: number) =>
  (1.7 * ((4 / 3) * Math.PI * size ** 3 * 1000) ** (1 / 15) * Math.cbrt(mass) * 1000 ** (2 / 15)) /
  (10 ** 0.2 * FORTIER.gas ** 0.2 * Math.cbrt(SUN_MASS) * FORTIER.orbit ** 0.2);

function fortierBalancedTimes(size: number, masses: number[]): number[] {
  const turn = turnOf(FORTIER.orbit);
  const times: number[] = [];
  let [mass, time] = [0.01 * EARTH_MASS, 0];
  while (times.length < masses.length) {
    const hill = FORTIER.orbit * Math.cbrt(mass / (3 * SUN_MASS));
    const eccentricity = (FORTIER.orbit * fortierBalanceOf(size, mass)) / hill;
    const reach = (coreRadiusOf(mass, true) + size) / hill;
    const rate =
      turn * FORTIER.solids * hill * hill * collisionOf(eccentricity, eccentricity / 2, reach);
    const span = (0.002 * mass) / rate;
    mass += rate * span;
    time += span;
    if (mass >= masses[times.length] * EARTH_MASS) {
      times.push(time);
    }
  }
  return times;
}

const FORTIER_TIMES = [
  { size: 100, start: "balance", figure: [6.6e4, 2.1e5, 4.3e5, 7.7e5], most: 2 },
  { size: 100, start: "cold", figure: [1.3e3, 8.1e3, 8.0e4, 2.0e5], most: 2 },
  { size: 100, start: "hot", figure: [3.0e4, 7.8e4, 1.5e5, 2.8e5], most: 2 },
  { size: 1000, start: "balance", figure: [1.7e5, 5.3e5, 1.1e6, 1.9e6], most: 2 },
  { size: 1000, start: "cold", figure: [2.1e3, 2.7e5, 7.2e5, 1.4e6], most: 3 },
  { size: 1000, start: "hot", figure: [1.5e5, 4.5e5, 8.9e5, 1.6e6], most: 2 },
];
const TOO_FAST = ["100 m cold 0.3", "1000 m cold 0.1"];

const FORTIER_POINTS = FORTIER_TIMES.flatMap(({ size, start, figure, most }) => {
  const masses = [0.03, 0.1, 0.3, 0.9];
  const seed = {
    mass: 0.01 * EARTH_MASS,
    orbit: FORTIER.orbit,
    time: 0,
    edge: 0.1 * AU,
    ...(start === "hot" ? { stirred: fortierBalanceOf(size, 0.01 * EARTH_MASS) } : {}),
  };
  const track = start === "balance" ? undefined : coreTrackOf(seed, fortierDisk(size));
  const times = track
    ? masses.map((mass) => nodeOf(track.nodes, mass * EARTH_MASS)?.time ?? Number.NaN)
    : fortierBalancedTimes(size, masses);
  return times.map((time, index) => ({
    label: `${size} m ${start} ${masses[index]}`,
    ratio: time / YEAR / figure[index],
    allowed: index === 1 ? most : 2,
  }));
});

const GREENZWEIG_RUNS = [
  [0.0625, 0.03125, 0.7796, 4.0542, 2.0712],
  [0.0625, 0.015625, 0.7616, 3.7809, 1.7971],
  [0.03125, 0.03125, 0.8013, 4.2738, 2.2823],
  [0.125, 0.0625, 0.7166, 4.0176, 2.071],
  [0.125, 0.03125, 0.7716, 3.7865, 1.7919],
  [0.0625, 0.0625, 0.6886, 4.208, 2.276],
  [0.25, 0.125, 0.5719, 3.9196, 2.0657],
  [0.25, 0.0625, 0.7955, 3.7998, 1.8076],
  [0.125, 0.125, 0.6121, 4.1569, 2.2719],
  [0.5, 0.25, 0.353, 3.7101, 2.0439],
  [0.5, 0.125, 0.5857, 3.6668, 1.7881],
  [0.25, 0.25, 0.3279, 3.8858, 2.2603],
  [1, 0.5, 0.1879, 3.4362, 1.8913],
  [1, 0.25, 0.3699, 3.4672, 1.7137],
  [0.5, 0.5, 0.2021, 3.6757, 2.1386],
  [2, 1, 0.0631, 2.9624, 1.5603],
  [2, 0.5, 0.1253, 2.9972, 1.5265],
  [1, 1, 0.0927, 3.3371, 1.8837],
  [4, 2, 0.01573, 2.3592, 1.0483],
  [4, 1, 0.03627, 2.4586, 1.1161],
  [2, 2, 0.0306, 2.8557, 1.4542],
  [8, 4, 0.003235, 1.6722, 0.5056],
  [8, 2, 0.00849, 1.828, 0.5806],
  [4, 4, 0.0068, 2.2026, 0.8582],
  [2, 0.03125, 0.5919, 3.9346, 1.965],
  [2, 0.0625, 0.574, 3.9213, 1.9627],
  [2, 0.125, 0.4157, 3.7812, 1.9687],
  [2, 0.25, 0.2527, 3.5649, 1.9166],
  [1, 0.03125, 0.7866, 4.0581, 2.0275],
  [1, 0.0625, 0.7942, 4.0623, 2.0305],
  [1, 0.125, 0.5556, 3.9071, 2.0192],
];

test("planetesimals of stretches and tilts spread round 0.03 to 8 Hill radii run into a body of 0.005 and of 0.1 of its Hill radius as often as in the runs by orbits of Greenzweig and Lissauer 1992, their tables II and III, within a factor of 1.75 each and of 1.3 as a rule", () => {
  const apart = GREENZWEIG_RUNS.flatMap(([eccentricity, inclination, rate, small, large]) =>
    [
      { reach: 0.005, theirs: rate },
      { reach: 0.1, theirs: rate * (0.1 / 0.005) ** 2 * 10 ** (large - small) },
    ].map(({ reach, theirs }) => {
      const off = Math.log(collisionOf(eccentricity, inclination, reach) / theirs);
      assert.ok(
        Math.abs(off) < Math.log(1.75),
        `${eccentricity} ${inclination} ${reach}: ${Math.exp(off)}`,
      );
      return off;
    }),
  );
  const usual = Math.exp(Math.hypot(...apart) / Math.sqrt(apart.length));
  assert.ok(usual < 1.3, `${usual}`);
});

test("planetesimals stirred and damped build a core as Fortier and others 2013 in their Fig. 3, at 22 of the 24 points read", () => {
  const asked = FORTIER_POINTS.filter(({ label }) => !TOO_FAST.includes(label));
  assert.equal(asked.length, 22);
  for (const { label, ratio, allowed } of asked) {
    assert.ok(ratio > 1 / allowed && ratio < allowed, `${label}: ${ratio}`);
  }
});

test("at the other two points, both of planetesimals that start cold, the core is as heavy as theirs no sooner than that", {
  todo: "issue #107: 0.3 Earths of bodies of 100 m in 0.46 of their time and 0.1 of bodies of 1 km in 0.3",
}, () => {
  for (const { label, ratio, allowed } of FORTIER_POINTS) {
    if (TOO_FAST.includes(label)) {
      assert.ok(ratio > 1 / allowed && ratio < allowed, `${label}: ${ratio}`);
    }
  }
});

test("a tenth of an Earth takes four times the pebbles of a round orbit at a stretch of 0.03, the most of all, where Liu and Ormel 2018 find four times (their figure 3)", () => {
  const passed = { stokes: 0.01, slower: 1e-3, height: 0.03, turbulence: 1e-12 };
  const takenAt = (stretch: number) =>
    strayingOf((0.1 * EARTH_MASS) / SUN_MASS, passed, { stretch, lean: 0 });
  const [round, half, most, over] = [1e-3, 0.01, 0.03, 0.06].map(takenAt);
  assert.ok(Math.abs(round - 1) < 0.01, `${round}`);
  assert.ok(Math.abs(most / 4 - 1) < 0.1, `${most}`);
  assert.ok(half < most && over < most, `${half}, ${most}, ${over}`);
});

test("where the small bodies of Levison and others 2015 stop, leant by 0.01 to 0.05 at up to 0.005 Earths, a core takes under a hundredth of its pebbles, and where the heavy go on, leant by up to 0.005 from a tenth of an Earth, over half", () => {
  for (const orbit of [4, 8, 15]) {
    const height = 0.047 * orbit ** (2 / 7);
    const slower = 0.5 * height * height * (3 - 2 / 7);
    const passed = { stokes: 0.6, slower, height, turbulence: 4e-3 };
    const takenAt = (earths: number, lean: number) =>
      strayingOf((earths * EARTH_MASS) / SUN_MASS, passed, { stretch: 2 * lean, lean });
    for (const lean of [0.01, 0.02, 0.05]) {
      for (const earths of [1e-4, 1e-3, 5e-3]) {
        const small = takenAt(earths, lean);
        assert.ok(small >= 0 && small < 0.01, `${orbit} AU, ${earths} Earths, ${lean}: ${small}`);
      }
    }
    for (const [earths, lean] of [
      [0.1, 2e-4],
      [0.1, 5e-3],
      [0.3, 3e-3],
      [1, 1e-5],
    ]) {
      const heavy = takenAt(earths, lean);
      assert.ok(heavy > 0.5, `${orbit} AU, ${earths} Earths, ${lean}: ${heavy}`);
    }
  }
});

test("a core is born with the tilt its planetesimals leave it by the root of the ratio of their masses, loses more of it as the gas levels it and as it eats, and never holds less than theirs", () => {
  const disk = fortierDisk(1e5);
  const seed = { mass: 0.01 * EARTH_MASS, orbit: FORTIER.orbit, time: 0, edge: 0.1 * AU };
  const peer = (4 / 3) * Math.PI * 1e15 * 1000;
  const floorOf = ({ state }: Core) =>
    Math.sqrt((state.inclination * peer) / (state.solids + state.gas));
  const born = coreOf(seed, disk);
  const cold = born.rates.cold ** 2 / 4;
  assert.ok(Math.abs(born.state.lean / Math.sqrt((cold * peer) / seed.mass) - 1) < 1e-9);
  const leftAt = (stepShare: number) => {
    const core = coreOf(seed, disk, stepShare);
    core.state.lean = 0.01;
    core.refresh();
    let [levelled, steps] = [0, 0];
    while (core.state.time < 0.1 * MEGAYEAR) {
      const { time, solids, gas } = core.state;
      core.settle();
      core.step(Math.min(core.spanOf(), 0.1 * MEGAYEAR - time));
      levelled += (0.544 / 0.78) * (core.middle?.rounding ?? 0) * (core.state.time - time);
      levelled += Math.log((core.state.solids + core.state.gas) / (solids + gas));
      core.refresh();
      assert.ok(core.state.lean >= 0.99 * floorOf(core), `${core.state.lean}`);
      steps++;
    }
    return { lean: core.state.lean, told: 0.01 * Math.exp(-levelled), steps };
  };
  const [whole, fine] = [1, 1 / 8].map(leftAt);
  assert.ok(whole.steps < fine.steps && whole.lean < 0.01, `${whole.steps}, ${whole.lean}`);
  assert.ok(Math.abs(fine.lean / fine.told - 1) < 0.02, `${fine.lean} for ${fine.told}`);
  assert.ok(Math.abs(whole.lean / fine.lean - 1) < 0.05, `${whole.lean} for ${fine.lean}`);
});

test("stirring stays finite and tends to 73 along the plane as the tilt goes to nought", () => {
  for (const eccentricity of [1e-3, 1, 30]) {
    let previous = Number.POSITIVE_INFINITY;
    for (const inclination of [1e-2, 1e-6, 1e-50, 1e-150, 1e-155, 1e-160, 1e-200, 5e-324]) {
      const [near, tilted] = stirringOf(eccentricity, inclination);
      assert.ok(Number.isFinite(near) && Number.isFinite(tilted), `${eccentricity} ${inclination}`);
      const off = Math.abs(near - 73);
      assert.ok(off <= previous + 1e-12, `${eccentricity} ${inclination}: ${near}`);
      previous = off;
    }
    assert.ok(previous < 1e-9, `${eccentricity}: ${previous}`);
  }
});

test("a calm swarm is stirred and shares its stretch as the low limits of Ohtsuki and others 2002 say, their equations 22, as near as their orbits hold to them", () => {
  const [stirredNear, stirredTilted, shared] = [0.01, 0.07, 0.15];
  for (const eccentricity of [0.05, 0.1]) {
    for (const ratio of [0.1, 0.2, 0.5]) {
      const inclination = eccentricity * ratio;
      const told = [
        [73, stirredNear],
        [4 * inclination ** 2 + 0.2 * eccentricity ** 3 * inclination, stirredTilted],
        [10 * eccentricity ** 2, shared],
        [10 * inclination ** 2, shared],
      ];
      const made = [
        ...stirringOf(eccentricity, inclination),
        ...handedOf(eccentricity, inclination),
      ];
      for (const [at, [rate, within]] of told.entries()) {
        const label = `${eccentricity} ${ratio}, rate ${at}: ${made[at]} for ${rate}`;
        assert.ok(Math.abs(made[at] / rate - 1) < within, label);
      }
    }
  }
});

test("a core of a hundredth of an Earth and the drag of the gas hold planetesimals of 0.1 to 10 km across at the stretch and tilt of Chambers 2006 in his figure 2, read by eye, to a tenth", () => {
  const [mass, orbit, gas] = [0.01 * EARTH_MASS, AU, 2.1e-6];
  const hill = Math.cbrt(mass / (3 * SUN_MASS));
  const headwind = (Math.PI * (1 + 2 * 2.75)) / 12800;
  const kick = mass / (3 * 10 * SUN_MASS * ((2 * Math.PI) / turnOf(orbit)));
  for (const [diameter, stretched, tilted] of [
    [100, 0.72, 0.004],
    [200, 1, 0.018],
    [600, 1.5, 0.14],
    [1000, 1.75, 0.33],
    [2000, 2.2, 0.67],
    [10000, 3.2, 1.45],
  ]) {
    const life = (8 * 2000 * (diameter / 2)) / (3 * gas * turnOf(orbit) * orbit);
    let [e, i] = [4 * hill, 2 * hill];
    for (let step = 0; step < 4000; step++) {
      const drag = Math.sqrt(headwind ** 2 + (5 / 8) * e * e + (i * i) / 2) / life;
      const [near, across] = stirringOf(e / hill, i / hill);
      const [opens, tilts] = [(kick * near) / (e * e) - 2 * drag, (kick * across) / (i * i) - drag];
      const span = 0.02 / Math.max(Math.abs(opens), Math.abs(tilts), drag);
      e *= Math.exp((opens * span) / 2);
      i *= Math.exp((tilts * span) / 2);
    }
    const label = `${diameter} m: ${e / hill} for ${stretched}, ${i / hill} for ${tilted}`;
    assert.ok(Math.abs(e / hill / stretched - 1) < 0.1, label);
    assert.ok(Math.abs(i / hill / tilted - 1) < 0.1, label);
  }
});

test("a core whose planetesimals are stretched but lost all tilt over a long step grows on by numbers, where some are left and where none are", () => {
  for (const left of [1e21, 0]) {
    const core = coreOf(
      { mass: 10 * EARTH_MASS, orbit: 0.5 * AU, time: 0, edge: 0.1 * AU },
      { ...fortierDisk(100), grinds: true, solidsIn: () => left, bodyIn: () => 1e16 },
    );
    [core.state.eccentricity, core.state.inclination] = [0.026, 0];
    core.refresh();
    const { solids, removed, pull, bend, mill } = core.rates;
    const told = [solids, removed, ...pull, ...bend, mill.grind];
    assert.ok(told.every(Number.isFinite), `${told}, ${left} kg left`);
    const span = core.spanOf();
    assert.ok(span > 0, `${span}`);
    core.step(span);
    core.refresh();
    const { solids: grown, inclination } = core.state;
    assert.ok(grown >= 10 * EARTH_MASS && inclination >= 0, `${grown} ${inclination}`);
    assert.ok(left === 0 || inclination > 0, `${inclination}`);
  }
});

test("what a body hands planetesimals of its own stretch and tilt follows the integrals of Ohtsuki and others, and with it none is calmed below nought", () => {
  const steps = 2000;
  const wholeOf = (square: number) => {
    let [mean, root, half, sum, weight] = [1, Math.sqrt(1 - square), 0, square / 2, 1];
    for (let turn = 0; turn < 8; turn++) {
      [mean, root, half] = [(mean + root) / 2, Math.sqrt(mean * root), (mean - root) / 2];
      sum += weight * half * half;
      weight *= 2;
    }
    return (Math.PI / (2 * mean)) * (1 - sum);
  };
  for (const ratio of [0.05, 0.2, 0.5, 0.8, 1]) {
    let [along, across] = [0, 0];
    for (let step = 0; step < steps; step++) {
      const square = ((step + 0.5) / steps) ** 2;
      const under = (ratio + (1 / ratio - ratio) * square) * (1 + 3 * square) * steps;
      const whole = wholeOf((3 * (1 - square)) / 4);
      along += ((1 - square) * whole) / under;
      across += (square * whole) / under;
    }
    const [eccentricity, inclination] = [300, 300 * ratio];
    const lambda = (inclination * (eccentricity ** 2 + inclination ** 2)) / 12;
    const share = (576 * Math.log1p(lambda ** 2)) / (Math.PI * eccentricity * inclination);
    const [near, tilted] = handedOf(eccentricity, inclination);
    assert.ok(Math.abs(near / (share * along) - 1) < 1e-3, `${ratio}: ${near / share} ${along}`);
    assert.ok(Math.abs(tilted / (share * across) - 1) < 1e-3, `${ratio}: ${tilted / share}`);
  }
  for (const eccentricity of [1e-3, 0.1, 1, 10, 100]) {
    for (const ratio of [1e-6, 1e-3, 0.1, 0.5, 0.8, 1, 10, 1e4]) {
      const inclination = eccentricity * ratio;
      const [stirred, given] = [stirringOf, handedOf].map((of) => of(eccentricity, inclination));
      for (const along of [0, 1]) {
        assert.ok(stirred[along] + given[along] > 0, `${eccentricity} ${ratio} ${along}`);
      }
    }
  }
});

test("stirring and sharing alone stretch one and two sizes of planetesimals as the runs by orbits of Ohtsuki and others 2002 in their figure 7", () => {
  const turn = Math.sqrt((GRAVITY * SUN_MASS) / AU ** 3);
  const small = 1e21;
  for (const { masses, theirs } of [
    { masses: [small], theirs: [[0.00376, 0.00176]] },
    {
      masses: [small, 4 * small],
      theirs: [
        [0.00545, 0.0025],
        [0.0041, 0.00183],
      ],
    },
  ]) {
    let parts = masses.map((mass) => ({
      mass,
      count: 100 / masses.length / mass,
      e: 1e-8,
      i: 2.5e-9,
    }));
    for (let time = 0; time < 1000; ) {
      const span = Math.min(0.02 + time / 300, 1000 - time);
      parts = parts.map((one) => {
        let { e, i } = one;
        for (const two of parts) {
          const whole = one.mass + two.mass;
          const hill = Math.cbrt(whole / (3 * SUN_MASS));
          const past = [Math.sqrt(one.e + two.e) / hill, Math.sqrt(one.i + two.i) / hill] as const;
          const [stirred, handed] = [stirringOf(...past), handedOf(...past)];
          const pace =
            (AU * AU * turn * two.count * hill ** 4 * two.mass * span * YEAR) / whole ** 2;
          const shared = [
            (two.mass * two.e - one.mass * one.e) / (one.e + two.e),
            (two.mass * two.i - one.mass * one.i) / (one.i + two.i),
          ];
          e += pace * (two.mass * stirred[0] + shared[0] * handed[0]);
          i += pace * (two.mass * stirred[1] + shared[1] * handed[1]);
        }
        return { ...one, e, i };
      });
      time += span;
    }
    for (const [at, { e, i }] of parts.entries()) {
      assert.ok(Math.abs(Math.sqrt(e) / theirs[at][0] - 1) < 0.06, `${at}: ${Math.sqrt(e)}`);
      assert.ok(Math.abs(Math.sqrt(i) / theirs[at][1] - 1) < 0.06, `${at}: ${Math.sqrt(i)}`);
    }
  }
});

test("a stretch steps along its pull in its logarithm and reaches its balance at any length of step", () => {
  const near = (value: number, expected: number, share: number) =>
    Math.abs(value / expected - 1) <= share;
  const [square, pull, bend] = [1e-4, 2 / YEAR, -4 / YEAR];
  const balance = square * Math.exp(-pull / bend);
  for (const span of [1, 10, 1e3, 1e6].map((years) => years * YEAR)) {
    const stepped = swarmAfterOf(square, square, pull, bend, span);
    const exact = balance * Math.exp(Math.log(square / balance) * Math.exp(bend * span));
    assert.ok(near(stepped, exact, 1e-9), `${span / YEAR} years: ${stepped} ${exact}`);
  }
  assert.ok(near(swarmAfterOf(square, square, pull, bend, 1e9 * YEAR), balance, 1e-12));
  assert.ok(near(swarmAfterOf(square, square, pull, 0, 3 * YEAR), square * Math.exp(6), 1e-12));
});

test("a body whose fall goes evenly to nought at a trap settles on it as the closed way does, in a step of any length, and leaps over none", () => {
  const [trap, from, rate] = [0.1, 0.11, 3];
  const driftAt = (orbit: number) => -rate * (orbit - trap);
  for (const span of [0.01, 0.3, 1, 5, 100]) {
    const first = driftAt(from);
    const reached = from + driftedBy(first, driftAt(from + (first * span) / 2), span);
    const closed = trap + (from - trap) * Math.exp(-rate * span);
    assert.ok(Math.abs(reached - closed) < 1e-12, `${span}: ${reached} for ${closed}`);
  }
  assert.equal(driftedBy(-1, -2, 0.25), -0.5);
  assert.equal(driftedBy(0, 2, 0.25), 0.5);
});

const [TRAP, TRAPPED] = [0.2 * AU, MEGAYEAR];
const creptTo = (hour: number) => TRAP * (1 - (0.3 * (hour - TRAPPED)) / MEGAYEAR);

function trappedAt(orbit: number, steep: number, trapAt: (hour: number) => number) {
  let pull = 0;
  const bare = fortierDisk(100);
  return coreOf(
    { mass: EARTH_MASS, orbit, time: TRAPPED, edge: 0.01 * AU },
    {
      ...bare,
      fill: (place, orbit, time) => {
        bare.fill(place, orbit, time);
        [place.solids, place.size] = [0, 0];
        pull = steep * Math.sign(trapAt(time) - orbit);
      },
      torqueAt: () => ({ lindblad: pull, corotation: 0 }),
    },
  );
}

const movedIn = (core: ReturnType<typeof trappedAt>) =>
  (core.spanOf() * Math.abs(core.rates.drift)) / core.state.orbit;

test("a body that stood at a trap and is carried off by a chain falls by cut steps once the chain lets it go, whatever step is asked, and one whose torque is no number is an error", () => {
  const core = trappedAt(1.0001 * TRAP, 100, () => TRAP);
  core.step(1e4 * YEAR);
  core.refresh();
  assert.ok(core.standing && Math.abs(core.state.orbit / TRAP - 1) < 1e-3, `${core.state.orbit}`);
  assert.ok(movedIn(core) > 0.1, `${movedIn(core)} of its orbit`);
  core.held = true;
  core.step(1e4 * YEAR);
  core.state.orbit = 1.5 * TRAP;
  core.refresh();
  core.held = false;
  const { orbit } = core.state;
  assert.ok(movedIn(core) <= 0.05 * (1 + 1e-12), `${movedIn(core)} of its orbit`);
  const asked = (3 * orbit) / Math.abs(core.rates.drift);
  assert.ok(core.step(asked) < 0.04 * asked);
  assert.ok(core.state.orbit > 0.89 * orbit && core.state.orbit < orbit, `${core.state.orbit}`);
  const lost = trappedAt(TRAP, Number.NaN, () => TRAP);
  assert.throws(
    () => lost.step(1e4 * YEAR),
    /^Error: at 1000000 years half a step of 10000 years takes a core of 1\.000 Earths from 0\.2000 to NaN AU$/,
  );
});

test("a body stands at a trap that moves in, though half a step of its drift would take it past the star, and falls by cut steps once the trap goes", () => {
  const span = 1e4 * YEAR;
  const gone = TRAPPED + 6.8 * span;
  const core = trappedAt(TRAP, 1e5, (hour) => (hour < gone ? creptTo(hour) : 0));
  core.step(1e-6 * span);
  core.refresh();
  for (let step = 1; step <= 6; step++) {
    core.step(span);
    core.refresh();
    const { time, orbit } = core.state;
    const off = orbit / creptTo(time) - 1;
    assert.ok(core.standing && off > 0 && off < 4e-3, `${off} off its trap at step ${step}`);
    assert.ok(core.spanOf() > span && core.rates.drift * span < -2 * orbit, "past the star");
  }
  core.step(span);
  core.refresh();
  assert.ok(core.state.orbit > 0.97 * TRAP, `${core.state.orbit / AU} AU`);
  assert.ok(!core.standing && movedIn(core) <= 0.05 * (1 + 1e-12), `${movedIn(core)}`);
});

test("a body whose torque ends in a bend is set down where it ends, from either side, and two that part by a hair end closer", () => {
  const [trap, close] = [0.1, 1e-5];
  const driftAt = (orbit: number) => {
    const out = (trap - orbit) / 2e-3;
    return out > 0 ? 3 * Math.tanh(out) : 0.4 * Math.expm1(out);
  };
  const reachedFrom = (from: number, half: number) => {
    const first = driftAt(from);
    const span = 2 * (half / Math.abs(first));
    const moved = (first * span) / 2;
    const driftBy = (by: number) => driftAt(from + by);
    return from + carriedBy(first, moved, driftBy(moved), span, close, driftBy);
  };
  for (const off of [-2e-3, -3e-4, 1e-4, 2e-3]) {
    for (const half of [2.1e-3, 5e-3, 0.025]) {
      const reached = reachedFrom(trap + off, half);
      const told = `${off} off, half a step of ${half}: ${reached}`;
      assert.ok(Math.abs(reached - trap) < 0.4 * Math.abs(off) + close, told);
      const parted = reachedFrom(trap + off + 1e-9, half) - reached;
      assert.ok(Math.abs(parted) < 1e-9, `${told}, parted by ${parted}`);
    }
  }
});

test("a core at 9.55 AU that grinds nothing, as in their model, grows as the example planet of NGPPS I along their Fig. 8, read to some 5 percent, within a factor of two", () => {
  const [orbit, heat, solids] = [9.55 * AU, 48, 55];
  const height = Math.sqrt((BOLTZMANN * heat) / (GAS_WEIGHT * DALTON)) / turnOf(orbit) / orbit;
  const medium: Medium = {
    star: SUN_MASS,
    end: MEGAYEAR,
    viscosity: 2e-3,
    turbulence: 3e-4,
    fill: (place) => {
      place.height = height;
      place.surface = 600;
      place.heat = heat;
      place.surfaceFall = 0.9;
      place.heatFall = 0.5;
      place.flux = 0;
      place.stokes = 0;
      place.solids = solids;
      place.size = 300;
      place.bulk = 1000;
    },
    solidsIn: (near, far) => solids * Math.PI * (far * far - Math.max(0, near) ** 2),
    torqueAt: () => ({ lindblad: 0, corotation: 0 }),
  };
  const track = coreTrackOf(seedOf(orbit, 0.1 * AU), medium);
  const [early, later] = [1e4, 1e5].map(
    (years) => (nodeAt(track.nodes, years * YEAR)?.solids ?? 0) / EARTH_MASS,
  );
  const one = nodeOf(track.nodes, EARTH_MASS);
  assert.ok(one !== undefined);
  const hour = one.time / MEGAYEAR;
  const widened = one.capture / coreRadiusOf(one.solids, true);
  const told = `${early} and ${later} Earths at 10^4 and 10^5 years, theirs 0.086 and 0.14; 1 Earth at ${hour} million years, theirs 0.48, caught at ${widened} times the core, theirs 9`;
  assert.ok(early > 0.05 && early < 0.15, told);
  assert.ok(later > 0.07 && later < 0.28, told);
  assert.ok(hour > 0.24 && hour < 1, told);
  assert.ok(widened > 4.5 && widened < 18, told);
});

const VOELKEL = {
  bulk: 2000,
  radius: 5e4,
  embryo: 0.0123 * EARTH_MASS,
  near: 0.5,
  far: 5,
  made: [
    [0, 0],
    [0.05, 0.09],
    [0.1, 0.26],
    [0.15, 0.43],
    [0.2, 0.55],
    [0.3, 0.78],
    [0.4, 0.89],
    [0.6, 0.96],
    [1, 1],
  ],
};

const voelkelMadeBy = (time: number) => {
  const at = VOELKEL.made.findIndex(([hour]) => hour * MEGAYEAR > time);
  if (at < 0) {
    return 1;
  }
  const [[early, less], [late, more]] = [VOELKEL.made[at - 1], VOELKEL.made[at]];
  return less + ((more - less) * (time / MEGAYEAR - early)) / (late - early);
};

function voelkelHourOf(earths: number, au: number, grown: number): number {
  const { bulk, radius, near, far } = VOELKEL;
  const spread = 4 * Math.PI * AU ** 2 * (Math.sqrt(far) - Math.sqrt(near));
  const whole = ((earths * EARTH_MASS) / spread) * au ** -1.5;
  const heat = 280 / Math.sqrt(au);
  const orbit = au * AU;
  let solids = 0;
  const medium: Medium = {
    star: SUN_MASS,
    end: 3 * MEGAYEAR,
    viscosity: 1e-3,
    turbulence: 3e-4,
    bare: true,
    fill: (place, where, time) => {
      solids = whole * voelkelMadeBy(time);
      place.height = Math.sqrt((BOLTZMANN * heat) / (GAS_WEIGHT * DALTON)) / turnOf(where) / where;
      place.surface = 1.7e4 * au ** -1.5;
      place.heat = heat;
      place.surfaceFall = 1.5;
      place.heatFall = 0.5;
      place.flux = 0;
      place.stokes = 0;
      place.solids = solids;
      place.size = radius;
      place.bulk = bulk;
    },
    solidsIn: (low, high) => solids * Math.PI * (high * high - Math.max(0, low) ** 2),
    torqueAt: () => ({ lindblad: 0, corotation: 0 }),
  };
  const mass = grown * (4 / 3) * Math.PI * radius ** 3 * bulk;
  const seed = { mass, orbit, time: 0.01 * MEGAYEAR, edge: 0.1 * AU };
  const { nodes } = coreTrackOf(seed, medium);
  return (nodeOf(nodes, VOELKEL.embryo)?.time ?? Number.NaN) / MEGAYEAR;
}

test("bodies of 100 km that grow as their rings fill reach the mass of the Moon when they do in the runs without pebbles of Voelkel and others 2021, read by eye from their figures 2 to 4, within a factor of 2.5", () => {
  for (const [earths, au, theirs] of [
    [6, 0.6, 0.26],
    [6, 1, 0.55],
    [13, 1, 0.38],
    [13, 1.5, 0.65],
    [27, 2, 0.7],
  ]) {
    const hours = [10, 100, 1e4].map((grown) => voelkelHourOf(earths, au, grown));
    for (const hour of hours) {
      const ratio = hour / theirs;
      const told = `${earths} Earths, ${au} AU: ${hours} million years, theirs ${theirs}`;
      assert.ok(ratio > 1 / 2.5 && ratio < 2.5, told);
    }
  }
});

test("where the gas goes a core eats on, at first as fast as before, from planetesimals that nothing calms any more", () => {
  const gone = 0.5 * MEGAYEAR;
  const kept = fortierDisk(300);
  const holed: Medium = {
    ...kept,
    fill: (place, orbit, time) => {
      kept.fill(place, orbit, time);
      place.surface *= time < gone ? 1 : 0;
    },
  };
  const seed = { mass: 0.01 * EARTH_MASS, orbit: FORTIER.orbit, time: 0, edge: 0.1 * AU };
  const [under, bared] = [kept, holed].map((medium) => coreTrackOf(seed, medium).nodes);
  const [last, calm, wild] = [
    { nodes: under, until: gone },
    { nodes: under, until: 3 * gone },
    { nodes: bared, until: 3 * gone },
  ].map(({ nodes, until }) => nodeAt(nodes, until));
  assert.ok(last !== undefined && calm !== undefined && wild !== undefined);
  const stirred = { ...seed, mass: last.solids, stirred: last.eccentricity };
  const [before, after] = [0, 1].map(
    (share) => coreOf({ ...stirred, time: gone * (1 + (share - 0.5) * 1e-9) }, holed).rates.solids,
  );
  assert.ok(after > 0 && Math.abs(after / before - 1) < 1e-9, `${before} ${after}`);
  assert.ok(wild.solids > 1.1 * last.solids, `${wild.solids / last.solids}`);
  assert.ok(wild.solids < 0.5 * calm.solids && wild.eccentricity > 2 * calm.eccentricity);
});

test("pebble isolation matches the fit of Bitsch and others 2018", () => {
  const isolation = (height: number, turbulence: number, fall: number) =>
    isolationOf(height, turbulence, fall, SUN_MASS) / EARTH_MASS;
  for (const [height, turbulence, fall, expected] of [
    [0.05, 1e-3, 2.5, 25],
    [0.05, 1e-4, 2.5, 19.2],
    [0.05, 1e-2, 2.5, 59.5],
    [0.05, 1e-3, 3.5, 29.2],
    [0.05, 1e-3, 1.5, 20.8],
    [0.03, 1e-3, 2.5, 5.4],
    [0.07, 1e-3, 2.5, 68.6],
  ]) {
    assert.ok(Math.abs(isolation(height, turbulence, fall) / expected - 1) < 0.01);
  }
});

test("the torque of Paardekooper and others 2011 keeps their limits", () => {
  const place: Place = { ...emptyPlace(), height: 0.05, surfaceFall: 0.5, heatFall: 1 };
  assert.equal(effectiveOf(0, 0.05), 1.4);
  assert.equal(effectiveOf(Number.POSITIVE_INFINITY, 0.05), 1);
  assert.ok(Math.abs(effectiveOf(1e-14, 0.05) - 1.4) < 1e-9);
  assert.ok(Math.abs(effectiveOf(1e3, 0.05) - 1) < 1e-9);
  const lindblad = -2.5 - 1.7 * place.heatFall + 0.1 * place.surfaceFall;
  const linear = torqueOf(place, 1e-9, 1e3, Number.POSITIVE_INFINITY);
  assert.ok(Math.abs(linear.lindblad - lindblad) < 1e-12);
  const entropy = place.heatFall - 0.4 * place.surfaceFall;
  const expected = 0.7 * (1.5 - place.surfaceFall) + 0.8 * entropy;
  assert.ok(Math.abs(linear.corotation / expected - 1) < 1e-6);
  const still = torqueOf(place, 1e-5, 0, 0);
  assert.ok(Math.abs(still.lindblad - lindblad / 1.4) < 1e-12);
  assert.equal(still.corotation, 0);
});

test("the Lindblad torque keeps the steepest warming Paardekooper and others tested", () => {
  const edge: Place = { ...emptyPlace(), height: 0.017, surfaceFall: -49, heatFall: -4.7 };
  const steep = torqueOf(edge, 1e-9, 1e3, Number.POSITIVE_INFINITY);
  const tested = torqueOf({ ...edge, heatFall: -0.2 }, 1e-9, 1e3, Number.POSITIVE_INFINITY);
  assert.equal(steep.lindblad, tested.lindblad);
  assert.ok(Math.abs(steep.lindblad - (-2.5 + 1.7 * 0.2 - 0.1 * 49)) < 1e-12);
  const plain = torqueOf({ ...edge, heatFall: 1 }, 1e-9, 1e3, Number.POSITIVE_INFINITY);
  assert.ok(Math.abs(plain.lindblad - (-2.5 - 1.7 - 0.1 * 49)) < 1e-12);
});

test("with equal diffusion of heat and motion the corotation torque peaks as in their Fig. 5", () => {
  const place: Place = { ...emptyPlace(), height: 0.05, surfaceFall: 0.5, heatFall: 1 };
  const ratio = 1.26e-5;
  const curve = Array.from({ length: 41 }, (_, step) => {
    const diffusion = 10 ** (-8 + step / 8);
    const half = (1.1 / effectiveOf(diffusion, 0.05) ** 0.25) * Math.sqrt(ratio / 0.05);
    return {
      saturation: (2 / 3) * Math.sqrt(half ** 3 / (2 * Math.PI * diffusion)),
      torque: torqueOf(place, ratio, diffusion, diffusion).corotation,
    };
  });
  const peak = curve.reduce((best, point) => (point.torque > best.torque ? point : best));
  assert.ok(peak.torque > 3.55 * 0.95 && peak.torque < 3.55 * 1.05, `peak ${peak.torque}`);
  assert.ok(peak.saturation > 0.2 && peak.saturation < 0.45, `at ${peak.saturation}`);
  const after = curve.find((point) => point.saturation < 0.75);
  assert.ok(after !== undefined && Math.abs(after.torque / 2.0 - 1) < 0.15, `${after?.torque}`);
});

test("a stretched orbit weakens the torque as Emsenhuber and others 2021a print it, the part of the waves turning at 2.02 heights, with the first power as Izidoro and others 2017 print it (their equation 8)", () => {
  const near = (value: number, expected: number, share: number) =>
    Math.abs(value / expected - 1) <= share;
  const height = 0.04;
  const waves = { lindblad: -1, corotation: 0, height };
  const held = { lindblad: 0, corotation: 1, height };
  const still = weakenedOf({ lindblad: -3, corotation: 2, height }, 0);
  assert.ok(still.drift === -1 && still.slope === 0);
  assert.ok(Math.abs(weakenedOf(waves, 2.02 * height).drift) < 1e-12);
  assert.ok(weakenedOf(waves, 2 * height).drift < 0 && weakenedOf(waves, 2.1 * height).drift > 0);
  assert.ok(near(weakenedOf(held, 0.03).drift, Math.exp(-1), 1e-12));
  for (const stretch of [0.01, 0.05, 0.12]) {
    for (const round of [waves, held]) {
      const [low, high] = [1 - 1e-5, 1 + 1e-5].map((by) => weakenedOf(round, by * stretch).drift);
      assert.ok(near(weakenedOf(round, stretch).slope, (high - low) / 2e-5, 1e-6), `${stretch}`);
    }
  }
});

test("the torque opens the zone of outward migration of Liu and others 2019a, their Fig. 2a", () => {
  const turbulence = 1e-3;
  for (const [orbit, low, high] of [
    [0.1, 2.0, 12.0],
    [1, 1.44, 8.53],
  ]) {
    const height = 0.034 * 3 ** 0.25 * orbit ** (-1 / 16);
    const place: Place = { ...emptyPlace(), height, surfaceFall: 3 / 8, heatFall: 9 / 8 };
    const diffusion = turbulence * height * height;
    const outward = Array.from({ length: 401 }, (_, step) => 10 ** (-1 + step / 160)).filter(
      (mass) => {
        const { lindblad, corotation } = torqueOf(
          place,
          (mass * EARTH_MASS) / SUN_MASS,
          diffusion,
          2.25 * diffusion,
        );
        return lindblad + corotation > 0;
      },
    );
    const [least, most] = [outward[0], outward[outward.length - 1]];
    assert.ok(Math.abs(least / low - 1) < 0.1, `${orbit} AU from ${least}`);
    assert.ok(Math.abs(most / high - 1) < 0.1, `${orbit} AU to ${most}`);
  }
});

const FLOCK = { glow: 1.92 * SUN_GLOW, fed: (3.6e-9 * SUN_MASS) / YEAR, calm: 1e-3 };

const flockHeatAt = (orbit: number) =>
  (wallOf(FLOCK.glow)(Math.log(orbit)) + (201.28 * (orbit / AU) ** -0.5) ** 4) ** 0.25;
const flockStirAt = (orbit: number) => stirredBy(FLOCK.calm, flockHeatAt(orbit));
const flockSurfaceAt = (orbit: number) =>
  (FLOCK.fed * turnOf(orbit)) / (3 * Math.PI * flockStirAt(orbit) * gasSoundOf(flockHeatAt(orbit)));

test("the gas of the disk of Flock and others 2019 is a sixth to a tenth as deep inside its hot edge, as read by eye from their figure 3, where their hot gas is stirred by 0.019", () => {
  for (const [orbit, theirs] of [
    [0.1471, 3283],
    [0.2, 3252],
    [0.3041, 2175],
    [1.006, 675],
    [5.102, 134],
  ]) {
    const ours = flockSurfaceAt(orbit * AU) / 10;
    assert.ok(Math.abs(ours / theirs - 1) < 0.05, `${orbit} AU: ${ours} for ${theirs}`);
  }
  for (const [orbit, theirs] of [
    [0.0711, 262],
    [0.0881, 272],
    [0.1001, 257],
  ]) {
    const ours = flockSurfaceAt(orbit * AU) / 10;
    const drawn = (ours * flockStirAt(orbit * AU)) / 0.019;
    assert.ok(Math.abs(drawn / theirs - 1) < 0.1, `${orbit} AU: ${drawn} for ${theirs}`);
  }
});

test("bodies of 0.1 to 10 Earths that sink in that disk are held at the edge of its hot gas, at 0.12 to 0.18 AU, theirs at some 0.13, by the torque a core in a made disk feels", () => {
  const flock: Medium = {
    star: SUN_MASS,
    end: 10 * MEGAYEAR,
    viscosity: FLOCK.calm,
    turbulence: FLOCK.calm,
    viscosityAt: flockStirAt,
    fill: (place, orbit) => {
      const heat = flockHeatAt(orbit);
      const height = heightOf(heat, orbit, SUN_MASS);
      const [near, far] = [orbit * (1 - height), orbit * (1 + height)];
      const [within, beyond] = [near, far].map((at) => at * flockSurfaceAt(at));
      Object.assign(place, emptyPlace(), {
        surface: flockSurfaceAt(orbit),
        heat,
        height,
        surfaceFall: 1 - (beyond - within) / (height * (within + beyond)),
        heatFall: -Math.log(flockHeatAt(far) / flockHeatAt(near)) / Math.log(far / near),
        opacity: 0.07,
      });
    },
  };
  const heldAt = (earths: number, medium: Medium) => {
    for (let orbit = AU; orbit > 0.08 * AU; orbit /= 1.002) {
      const seed = { mass: earths * EARTH_MASS, orbit, time: MEGAYEAR, edge: 0.01 * AU };
      if (coreOf(seed, medium).rates.drift > 0) {
        return orbit / AU;
      }
    }
    return 0;
  };
  for (const earths of [0.1, 1, 3, 10]) {
    const held = heldAt(earths, flock);
    assert.ok(held > 0.12 && held < 0.18, `${earths} Earths are held at ${held} AU`);
  }
});

test("a stretched core is pushed and rounded by the gas its own neighbours leave it, whichever core was asked last: two at the edge of a made disk are told together what each is told alone, to the last digit", () => {
  const cloud = cloudOf(1);
  const star = { mass: SUN_MASS, glow: () => SUN_GLOW, ...loneWindingOf(SUN_MASS) };
  const disk = gasDiskOf(star, cloud, 0.5);
  const both = [
    { orbit: 1.02 * disk.inner, own: { thinned: 0.03, cooled: 0.9, flow: 0 } },
    { orbit: 1.05 * disk.inner, own: { thinned: 1, cooled: 1, flow: Number.POSITIVE_INFINITY } },
  ];
  const entering = () => {
    const beside: Beside = { ...both[1].own };
    const medium = mediumOf(disk, SUN_MASS, undefined, beside);
    return both.map(({ orbit, own }) => {
      const enter = () => Object.assign(beside, own);
      enter();
      const seed = { mass: 5 * EARTH_MASS, orbit, time: MEGAYEAR, edge: disk.inner };
      return { enter, core: coreOf(seed, medium) };
    });
  };
  const told = ({ round }: Core["rates"]) =>
    [0.05, 0.1].map((stretch) => [weakenedOf(round, stretch), round.sweptAt?.(stretch)]);
  const alone = [0, 1].map((index) => {
    const { enter, core } = entering()[index];
    enter();
    return told(core.rates);
  });
  const together = entering();
  for (const [index, { core }] of together.entries()) {
    together[1 - index].enter();
    assert.deepEqual(told(core.rates), alone[index]);
  }
  const [thin, full] = alone.map(([[, swept]]) => swept?.drift ?? 0);
  assert.ok(thin > 0 && full > 0, `${thin} ${full}`);
});

test("the medium of a made disk carries the pebbles that lie in it, and a seed grows on them", () => {
  const cloud = cloudOf(1);
  const disk = gasDiskOf(
    { mass: SUN_MASS, glow: () => SUN_GLOW, ...loneWindingOf(SUN_MASS) },
    cloud,
    0.5,
  );
  const dust = dustOf(disk.level, SUN_MASS, sharesOf(cloud));
  const medium = mediumOf(disk, SUN_MASS, dust);
  const place = emptyPlace();
  dust.advance(0.6 * MEGAYEAR);
  medium.fill(place, 10 * AU, dust.time);
  const flux = (place.flux / EARTH_MASS) * YEAR;
  assert.ok(flux > 1e-6 && flux < 1e-3, `flux ${flux}`);
  assert.ok(place.stokes > 1e-4 && place.stokes < 0.1, `stokes ${place.stokes}`);
  const made = medium.solidsIn?.(0, 1e4 * AU) ?? 0;
  assert.ok(Math.abs(made / dust.books.turned - 1) < 1e-9, `${made / EARTH_MASS}`);
  const track = coreTrackOf(seedAt(1, 0.3), medium);
  const last = track.nodes[track.nodes.length - 1];
  assert.ok(last.solids > 0.01 * EARTH_MASS);
  assert.ok(track.ended === "edge" || last.time === disk.end);
});

test("a core at the gap of a disk takes the pebbles that lie there, is pushed out by the wall of the gap and in beyond it, and the gas it meets is thin in the gap", () => {
  const cloud = cloudOf(3);
  const star = { mass: SUN_MASS, glow: () => SUN_GLOW, ...loneWindingOf(SUN_MASS) };
  const disk = gasDiskOf(star, cloud, 0.5);
  const gap = { hour: 0.25 * MEGAYEAR, ring: 25 * AU, mass: 600 * EARTH_MASS };
  const [smooth, ringed] = [{}, { gap }].map((setup) => {
    const dust = dustOf(disk.level, SUN_MASS, sharesOf(cloud), setup);
    dust.advance(MEGAYEAR);
    return { dust, medium: mediumOf(disk, SUN_MASS, dust) };
  });
  let [most, ring] = [0, 0];
  for (let orbit = 5 * AU; orbit < 200 * AU; orbit *= 1.02) {
    if (ringed.dust.solidAt(orbit) > most) {
      [most, ring] = [ringed.dust.solidAt(orbit), orbit];
    }
  }
  const ratesAt = (medium: Medium, orbit: number) => {
    const seed = { mass: EARTH_MASS, orbit, time: MEGAYEAR, edge: disk.inner };
    return coreOf(seed, medium).rates;
  };
  const pushAt = (orbit: number) => {
    const { lindblad, corotation } = ratesAt(ringed.medium, orbit).round;
    return lindblad + corotation;
  };
  assert.ok(pushAt(0.9 * ring) > 0, `${pushAt(0.9 * ring)}`);
  assert.ok(pushAt(1.3 * ring) < 0, `${pushAt(1.3 * ring)}`);
  const [plain, held] = [smooth, ringed].map(({ medium }) => ratesAt(medium, ring).pebbles);
  assert.ok(held > 10 * plain, `${held / plain}`);
  const [bare, thin] = [emptyPlace(), emptyPlace()];
  smooth.medium.fill(bare, 0.7 * ring, MEGAYEAR);
  ringed.medium.fill(thin, 0.7 * ring, MEGAYEAR);
  assert.ok(thin.surface < 0.5 * bare.surface, `${thin.surface / bare.surface}`);
});

test("a giant is given what it draws from the gas its torque reads, in the gap of a disk as outside it", () => {
  const cloud = cloudOf(3);
  const star = { mass: SUN_MASS, glow: () => SUN_GLOW, ...loneWindingOf(SUN_MASS) };
  const disk = gasDiskOf(star, cloud, 0.5);
  const gap = { hour: 0.25 * MEGAYEAR, ring: 25 * AU, mass: 600 * EARTH_MASS };
  const mass = 300 * EARTH_MASS;
  const span = 100 * YEAR;
  for (const setup of [{}, { gap }]) {
    const dust = dustOf(disk.level, SUN_MASS, sharesOf(cloud), setup);
    dust.advance(MEGAYEAR);
    const medium = mediumOf(disk, SUN_MASS, dust);
    const lefts = [14, 17, 20, 23, 30].map((far) => {
      const orbit = far * AU;
      const { rates } = coreOf({ mass, orbit, time: MEGAYEAR, edge: disk.inner }, medium);
      const place = emptyPlace();
      medium.fill(place, orbit, MEGAYEAR);
      const asked = entryOf(mass, SUN_MASS, orbit, rates.height, rates.viscosity) * place.surface;
      const { level } = disk.afresh();
      level.advance(MEGAYEAR);
      const whole = level.held + level.taken.reduce((sum, value) => sum + value, 0);
      const path = [
        {
          time: MEGAYEAR,
          orbit,
          solids: mass,
          gas: 0,
          rates: { ...rates, filling: null, gas: 1, held: 1 },
        },
        { time: 2 * MEGAYEAR, orbit, solids: mass, gas: 1e9 * mass, rates },
      ];
      const taker = { gas: 0, pace: 0, path };
      const [{ gas }] = drawnTo(level, MEGAYEAR + span, [taker], SUN_MASS, dust.leftAt);
      const given = gas[gas.length - 1];
      assert.ok(Math.abs(given / (asked * span) - 1) < 0.05, `${far} AU: ${given / asked / span}`);
      const taken = level.taken.reduce((sum, value) => sum + value, 0);
      assert.ok(Math.abs(taken / given - 1) < 1e-9, `${far} AU: ${taken / given}`);
      assert.ok(whole > given);
      return dust.leftAt(orbit);
    });
    assert.ok(Math.min(...lefts) < 0.1 === (setup.gap !== undefined), `${lefts}`);
  }
});

test("planetesimals are the denser the less ice they are made of, between the ice and the rock of NGPPS", () => {
  const cloud = cloudOf(1);
  const disk = gasDiskOf(
    { mass: SUN_MASS, glow: () => SUN_GLOW, ...loneWindingOf(SUN_MASS) },
    cloud,
    0.5,
  );
  const dust = dustOf(disk.level, SUN_MASS, sharesOf(cloud));
  dust.advance(disk.end);
  const medium = mediumOf(disk, SUN_MASS, dust);
  const place = emptyPlace();
  const orbits = [0.5, 1, 2, 3, 5, 10, 30].map((orbit) => orbit * AU);
  const seen = orbits
    .map((orbit) => {
      medium.fill(place, orbit, 0);
      return { ice: dust.iceAt(orbit), bulk: place.bulk };
    })
    .sort((one, two) => one.ice - two.ice);
  assert.ok(seen[0].ice < 0.01 && seen[seen.length - 1].ice > 0.4);
  for (const [index, { ice, bulk }] of seen.entries()) {
    assert.ok(bulk > PLANETESIMALS.icy && bulk <= PLANETESIMALS.rocky, `${ice}: ${bulk}`);
    assert.ok(index === 0 || bulk <= seen[index - 1].bulk, `${ice}: ${bulk}`);
  }
});

const loneIn = (drawn: number) => {
  const cloud = cloudOf(drawn);
  const star = { mass: SUN_MASS, glow: () => SUN_GLOW, ...loneWindingOf(SUN_MASS) };
  const disk = gasDiskOf(star, cloud, 0.5);
  const dust = dustOf(disk.level, SUN_MASS, sharesOf(cloud));
  const medium = mediumOf(disk, SUN_MASS, dust);
  dust.advance(0.6 * MEGAYEAR);
  medium.solidsIn?.(0, 1e4 * AU);
  const seed = { mass: 1e-3 * EARTH_MASS, orbit: AU, time: 0.3 * MEGAYEAR, edge: disk.inner };
  return { disk, medium, seed };
};

const loneWalk = (drawn: number, share: number) => {
  const { disk, medium, seed } = loneIn(drawn);
  const core = coreOf(seed, medium, share);
  let [farthest, most, past] = [0, 0, 0];
  while (core.state.time < disk.end * (1 - 1e-12) && core.ended !== "edge") {
    core.settle();
    const { solids, orbit } = core.state;
    const { isolation } = core.rates;
    core.step(core.spanOf());
    core.refresh();
    farthest = Math.max(farthest, Math.abs(core.state.orbit / orbit - 1));
    most = Math.max(most, core.state.solids / solids - 1);
    past = solids < isolation ? Math.max(past, core.state.solids / isolation - 1) : past;
  }
  const { ended, standing, state } = core;
  return { ended, standing, state, farthest, most, past };
};

const askBeside = (core: Core, medium: Medium) => {
  const { orbit, time } = core.state;
  const place = emptyPlace();
  for (const beside of [0.9 * orbit, 1.1 * orbit]) {
    core.roundAt(beside).sweptAt?.(0.1);
    medium.fill(place, beside, time);
    medium.viscosityAt?.(beside, time);
    medium.aroundAt?.(beside, time, 0.1, 1);
    medium.solidsIn?.(0.9 * beside, beside);
    medium.bodyIn?.(0.9 * beside, beside);
  }
  core.spanOf();
};

test("a question changes no answer: a core that is asked before each step for its torque at a tenth of its orbit to either side and for its next span, and its disk for the gas and the solids there, ends as one never asked, to the last digit, among planetesimals of a kilometer and in a made disk", () => {
  const made = loneIn(1);
  const seed = { mass: 0.01 * EARTH_MASS, orbit: FORTIER.orbit, time: 0, edge: 0.1 * AU };
  const wrapped = { ...fortierDisk(1000), bare: false };
  for (const { seed: from, medium } of [{ seed, medium: wrapped }, made]) {
    const [plain, asked] = [false, true].map((isAsked) => {
      const core = coreOf(from, medium);
      const last = medium.end * (1 - 1e-12);
      while (core.state.time < last && core.state.solids < 10 * EARTH_MASS) {
        core.settle();
        if (isAsked) {
          askBeside(core, medium);
        }
        core.step(core.spanOf());
        core.refresh();
      }
      return core.state;
    });
    assert.ok(plain.solids > 10 * from.mass, `${plain.solids / from.mass}`);
    assert.deepEqual(asked, plain);
  }
});

const loneWalks = new Map<string, ReturnType<typeof loneWalk>>();
const loneSteps = (drawn: number, share: number) => {
  const key = `${drawn} at ${share}`;
  const walked = loneWalks.get(key) ?? loneWalk(drawn, share);
  loneWalks.set(key, walked);
  return walked;
};

test("a seed of a thousandth of an Earth at 1 AU that falls to where its torque ends and stands there ends with one mass within 3 percent at steps up to 8 times as long, none of which carries it over 0.06 of its orbit, adds over a quarter to it or takes it a hundredth past the mass that turns its pebbles back", async (t) => {
  for (const drawn of [1, 2]) {
    const fine = loneSteps(drawn, 1 / 8);
    for (const share of [1, 1 / 2, 1 / 4]) {
      const { ended, state, farthest, most, past } = loneSteps(drawn, share);
      const told = `cloud ${drawn}, ${share}: ${ended}, ${state.solids / fine.state.solids} of ${fine.state.solids / EARTH_MASS} Earths, ${farthest}, ${most}, ${past}`;
      assert.ok(ended === "gas" && farthest < 0.06 && most < 0.25, told);
      await t.test(`its mass in cloud ${drawn} at ${share} of a step`, () => {
        assert.ok(Math.abs(state.solids / fine.state.solids - 1) < 0.03 && past < 0.01, told);
      });
    }
  }
});

test("such a seed ends in six disks, root mean square, within 5 percent of its mass at steps an eighth as long and at a quarter of a step within 2, and in each no step carries it over 0.06 of its orbit, adds over a quarter to it or takes it a hundredth past the mass that turns its pebbles back", () => {
  const clouds = [1, 2, 3, 4, 5, 6];
  const fine = clouds.map((drawn) => loneSteps(drawn, 1 / 8).state.solids);
  for (const [share, bound] of [
    [1, 0.05],
    [1 / 4, 0.02],
  ]) {
    const off = clouds.map((drawn, index) => {
      const { ended, state, farthest, most, past } = loneSteps(drawn, share);
      const told = `cloud ${drawn}, ${share}: ${ended}, ${farthest}, ${most}, ${past}`;
      assert.ok(ended === "gas" && farthest < 0.06 && most < 0.25 && past < 0.01, told);
      return state.solids / fine[index] - 1;
    });
    const spread = Math.sqrt(off.reduce((sum, each) => sum + each * each, 0) / off.length);
    assert.ok(spread < bound, `${share} of a step: ${spread} of ${off}`);
  }
});

test("a core that meets a bound on its pebbles sixteen times lower the moment it steps goes on: a light one eats a hundredth of its mass or more in that step, and one past the new bound next to nothing, and is held there, also where the pressure now rises outward so steeply that no pebble passes", () => {
  const disk = johansenDisk(0.01, 0.01);
  const began = 0.5 * MEGAYEAR;
  const changed = (change: (place: Place) => void): Medium => ({
    ...disk,
    fill: (place, orbit, time) => {
      disk.fill(place, orbit, time);
      if (time > began) {
        change(place);
      }
    },
  });
  const thinner = changed((place) => {
    place.height *= 0.4;
  });
  const rising = changed((place) => {
    [place.surfaceFall, place.layer, place.flux] = [-30, 0.01 * place.surface, 0];
  });
  const seed = { orbit: 10 * AU, time: began, edge: 0.1 * AU };
  const { isolation } = coreOf({ ...seed, mass: 1e-3 * EARTH_MASS }, disk).rates;
  for (const [medium, mass, isHeld] of [
    [thinner, 1e-3 * EARTH_MASS, false],
    [thinner, isolation / 2, true],
    [rising, isolation / 2, true],
  ] as const) {
    const core = coreOf({ ...seed, mass }, medium);
    const asked = core.spanOf();
    const span = core.step(asked);
    core.refresh();
    core.settle();
    const { orbit, solids } = core.state;
    const eaten = solids / mass - 1;
    const label = `${mass / EARTH_MASS} Earths: eats ${eaten} in ${span / asked} of the step, to ${orbit / AU} AU`;
    assert.ok(span > 0 && orbit > 0.9 * seed.orbit, label);
    assert.equal(core.isolated !== undefined, isHeld, label);
    assert.ok(eaten > 0 && (isHeld ? eaten < 1e-3 : eaten > 0.01), label);
  }
});

test("a core that comes on planetesimals within a step stretches and tilts them by no more than a factor of e in one, and comes to that hour in under 100 steps", () => {
  const come = 0.5 * MEGAYEAR;
  const still = fortierDisk(1000);
  const medium: Medium = {
    ...still,
    fill: (place, orbit, time) => {
      still.fill(place, orbit, time);
      place.solids *= time < come ? 0 : 1;
    },
  };
  for (const mass of [0.01, 1, 100]) {
    const seed = { mass: mass * EARTH_MASS, orbit: FORTIER.orbit, time: 0, edge: 0.1 * AU };
    const core = coreOf(seed, medium);
    let [most, steps] = [0, 0];
    while (core.state.time < medium.end && steps < 1e4) {
      steps += core.state.time < come ? 1 : 0;
      core.settle();
      const { eccentricity, inclination } = core.state;
      core.step(core.spanOf());
      core.refresh();
      for (const [from, to] of [
        [eccentricity || (core.middle?.cold ?? 0) ** 2, core.state.eccentricity],
        [inclination || (core.middle?.cold ?? 0) ** 2 / 4, core.state.inclination],
      ]) {
        most = from > 0 ? Math.max(most, Math.abs(Math.log(to / from))) : most;
      }
    }
    assert.ok(
      core.state.eccentricity > 0 && most < 1.001 && steps < 100,
      `${mass} Earths: ${most}, ${steps} steps`,
    );
  }
});
