import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf } from "../src/cloud.ts";
import {
  type CoreTrack,
  contractionOf,
  coreTrackOf,
  criticalOf,
  effectiveOf,
  emptyPlace,
  isolationOf,
  type Medium,
  mediumOf,
  type Place,
  torqueOf,
} from "../src/cores.ts";
import { gasDiskOf } from "../src/nebula.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  GRAVITY,
  SUN_GLOW,
  SUN_MASS,
  YEAR,
} from "../src/physics.ts";

const AU = ASTRONOMICAL_UNIT;
const MEGAYEAR = 1e6 * YEAR;
const turnOf = (orbit: number) => Math.sqrt((GRAVITY * SUN_MASS) / orbit ** 3);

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
  const viscosity = 0.01;
  return {
    star: SUN_MASS,
    end: JOHANSEN.span,
    viscosity,
    turbulence: 1e-4,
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
    assert.ok(
      track.ended === "edge" ? last.orbit === 0.1 * AU : last.time === JOHANSEN.span,
      `ending from ${start} AU`,
    );
  }
});

function planetesimalDisk(ice: number): Medium {
  return {
    star: SUN_MASS,
    end: 3e7 * YEAR,
    viscosity: 1e-3,
    turbulence: 1e-3,
    fill: (place, orbit) => {
      const near = (orbit / AU) ** -1.5;
      place.height = 0.05;
      place.surface = 2.4e4 * near;
      place.solids = 100 * ice * near;
      place.heat = 150;
      place.surfaceFall = 1.5;
      place.heatFall = 0.5;
      place.flux = 0;
      place.stokes = 0;
    },
    torqueAt: () => ({ lindblad: 0, corotation: 0 }),
  };
}

test("planetesimals build a core as Ida and Lin 2004 eq. 17 and stop at eq. 20", () => {
  for (const { orbit, ice, isolation, time } of [
    { orbit: 1, ice: 1, isolation: 0.16, time: 1e5 },
    { orbit: 5, ice: 4.2, isolation: 4.6, time: 5e6 },
  ]) {
    const track = coreTrackOf(
      { mass: 1e-7 * EARTH_MASS, orbit: orbit * AU, time: YEAR, edge: 0.1 * AU },
      planetesimalDisk(ice),
    );
    const grown = (time / 3.5e5) ** 3 * ice ** 3 * orbit ** (-81 / 10);
    const near = track.nodes.find((node) => node.time >= time * YEAR);
    assert.ok(near !== undefined);
    const ratio = near.solids / EARTH_MASS / (grown * (near.time / (time * YEAR)) ** 3);
    assert.ok(ratio > 0.8 && ratio < 1.25, `${orbit} AU grown ${ratio}`);
    const last = track.nodes[track.nodes.length - 1].solids / EARTH_MASS;
    assert.ok(Math.abs(last / isolation - 1) < 0.1, `${orbit} AU isolated at ${last}`);
  }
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

test("the torque opens the zone of outward migration of Liu and others 2019, their Fig. 2a", () => {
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

test("the envelope of Ikoma and others 2000 sets when and how fast a core takes gas", () => {
  const normal = (1e-7 * EARTH_MASS) / YEAR;
  const critical = criticalOf(normal) / EARTH_MASS;
  assert.ok(critical > 2.15 && critical < 3.74);
  const power = Math.log10(criticalOf(10 * normal) / criticalOf(normal));
  assert.ok(power > 0.276 && power < 0.291);
  assert.equal(criticalOf(0), criticalOf((1e-10 * EARTH_MASS) / YEAR));
  const contraction = contractionOf(10 * EARTH_MASS) / YEAR;
  assert.ok(Math.abs(contraction / (1e8 * 10 ** -2.5 * 0.05) - 1) < 1e-9);
});

test("the medium of a made disk carries pebbles inward of their growth front", () => {
  const cloud = cloudOf(1);
  const disk = gasDiskOf({ mass: SUN_MASS, glow: () => SUN_GLOW }, cloud, 0.5);
  const medium = mediumOf(disk, SUN_MASS, cloud);
  const place = emptyPlace();
  medium.fill(place, 10 * AU, MEGAYEAR);
  const flux = (place.flux / EARTH_MASS) * YEAR;
  assert.ok(flux > 1e-6 && flux < 1e-3, `flux ${flux}`);
  assert.ok(place.stokes > 1e-4 && place.stokes < 0.1, `stokes ${place.stokes}`);
  assert.ok(place.solids > 0 && place.surface > 0);
  medium.fill(place, 3000 * AU, MEGAYEAR);
  assert.equal(place.flux, 0);
  const track = coreTrackOf(seedAt(1, 0.3), medium);
  const last = track.nodes[track.nodes.length - 1];
  assert.ok(last.solids > 0.01 * EARTH_MASS);
  assert.ok(track.ended === "edge" || last.time === disk.end);
});
