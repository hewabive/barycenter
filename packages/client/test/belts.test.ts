import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ASTRONOMICAL_UNIT,
  clearedBy,
  courseOf,
  type Disk,
  EARTH_MASS,
  planeOf,
  SUN_MASS,
  sketchSystem,
} from "@barycenter/nature";
import { Color, type ShaderMaterial, Vector3 } from "three";
import {
  AHEAD,
  BARE,
  clearest,
  createBelt,
  createHaze,
  createJet,
  createSwarm,
  diskFrameOf,
  HAZE_SHOWN,
  type Haze,
  type Lamp,
} from "../src/belts.ts";
import { balanced, lightOf } from "../src/looks.ts";
import { DUST_LOBES, STREAK_ROWS, STREAK_SCALES, STREAK_WIDE, sentToward } from "../src/shaders.ts";

const AU = ASTRONOMICAL_UNIT;
const lampAt = (girth: number): Lamp => ({
  girth,
  shine: new Color(1, 1, 1),
  level: () => 1,
  ember: () => 0,
  star: new Color(1, 1, 1),
  sent: (far) => (AU / far) ** 2,
  burning: new Color(1, 0, 0),
  burn: () => 0,
});
const belt = (given: Partial<Disk>): Disk => ({
  inner: 2.1 * AU,
  outer: 3.3 * AU,
  mass: 4e-4 * EARTH_MASS,
  depth: 1e-7,
  ice: 0.05,
  gas: 0,
  grain: 50,
  height: 0.137,
  flare: 0,
  fade: 0,
  since: 0,
  lasts: 0,
  wreck: null,
  ...given,
});
const lane = { inner: 40, outer: 52, year: 1 };
const reaches = (points: ReturnType<typeof createBelt>["points"]) => {
  const spots = points.geometry.getAttribute("position");
  return Array.from({ length: spots.count }, (_, index) => ({
    real: 2.1 * (spots.getX(index) / lane.inner) ** (Math.log(3.3 / 2.1) / Math.log(52 / 40)),
    lean: spots.getZ(index),
  }));
};

test("a belt keeps no bodies where they would keep time with a giant outside it", () => {
  const disk = belt({});
  const cleared = clearedBy(disk, [{ mass: 318 * EARTH_MASS, orbit: 5.2 * AU }], SUN_MASS);
  const plain = reaches(createBelt(lane, disk, 7, new Color(1, 1, 1), false).points);
  const swept = reaches(createBelt(lane, disk, 7, new Color(1, 1, 1), false, cleared).points);
  const inside = (list: typeof plain) =>
    list.filter(({ real }) =>
      cleared.some(({ at, wide }) => Math.abs((real * AU) / at - 1) < wide),
    );
  assert.equal(plain.length, swept.length);
  assert.ok(inside(plain).length > 20, `${inside(plain).length}`);
  assert.equal(inside(swept).length, 0);
  assert.ok(swept.every(({ real }) => real >= 2.1 - 1e-6 && real <= 3.3 + 1e-6));
});

test("the bodies of a belt lean as its disk is thick, and show once its dust is thin", () => {
  const leans = reaches(createBelt(lane, belt({}), 3, new Color(1, 1, 1), false).points);
  const mean = Math.sqrt(leans.reduce((sum, { lean }) => sum + lean ** 2, 0) / leans.length);
  assert.ok(Math.abs(mean / (Math.SQRT2 * 0.137) - 1) < 0.1, `${mean}`);
  const shown = (given: Partial<Disk>) =>
    createBelt(lane, belt(given), 3, new Color(1, 1, 1), false).points.visible;
  assert.equal(shown({ depth: 1e-7 }), true);
  assert.equal(shown({ depth: 3e-4 }), true);
  assert.equal(shown({ depth: 5e-3 }), false);
  assert.equal(shown({ depth: 1e-7, gas: 1e20 }), false);
});

test("each row of the streaks of a layer goes round in the year of its distance", () => {
  const disk = belt({ inner: AU, outer: 9 * AU, depth: 50, gas: EARTH_MASS, height: 0.03 });
  const haze = createHaze(
    [{ lane: { inner: 30, outer: 70, year: 400 }, disk, thinned: 0 }],
    [],
    lampAt(5),
    false,
  );
  assert.ok(haze !== null);
  const { spins, span } = (haze.mesh.material as ShaderMaterial).uniforms;
  const yearAt = (reach: number) => {
    const real = AU * 9 ** (Math.log(reach / 30) / Math.log(70 / 30));
    return 400 * (real / (5 * AU)) ** 1.5;
  };
  for (const [scale, [finer, off]] of STREAK_SCALES.entries()) {
    for (const reach of [34, 46, 62]) {
      const row = Math.round((finer * Math.log(reach / span.value.x)) / STREAK_WIDE + off);
      const year = yearAt(span.value.x * Math.exp((STREAK_WIDE * (row - off)) / finer));
      for (const gone of [0.25, 1.75, 1000.5]) {
        haze.turn(gone * year, 0.001);
        const turned = spins.value.image.data[STREAK_ROWS * scale + row];
        assert.ok(Math.abs(turned - (gone % 1)) < 1e-3, `${reach} ${gone} ${turned}`);
      }
    }
  }
});

test("a turn that grows in the frame of a disk goes round its pole as the planets of its plane do", () => {
  const planets = [1, 2, 3, 4].flatMap((seed) =>
    sketchSystem(seed, { star: null }).bodies.filter((body) => body.parent !== null),
  );
  const tilted = planets.flatMap((body) =>
    [0.4, 1.9, 3].map((slant, at) => ({ ...body, slant, node: body.node + at })),
  );
  assert.ok(planets.length > 3);
  for (const body of [...planets, ...tilted]) {
    const frame = diskFrameOf(planeOf(body));
    const turned = (angle: number) =>
      new Vector3(Math.cos(angle), 0, Math.sin(angle)).applyQuaternion(frame);
    const course = (anomaly: number) => {
      const { x, y, z } = courseOf(body, anomaly, true);
      return new Vector3(x, y, z);
    };
    const drawn = turned(1).cross(turned(1.01)).normalize();
    const gone = course(1).cross(course(1.01)).normalize();
    assert.ok(drawn.dot(gone) > 0.999, `${body.name} at ${body.slant}: ${drawn.dot(gone)}`);
  }
});

test("a planet in a lane of a disk has a swarm, and a heavy one holds two camps on its orbit", () => {
  const lane = { inner: 80, outer: 130, year: 900 };
  const light = createSwarm(lane, 100, 0, 0.01, 0.1, 5, new Color(1, 1, 1), false);
  const heavy = createSwarm(lane, 100, 1, 0.01, 0.1, 5, new Color(1, 1, 1), false);
  const read = (swarm: typeof light) => {
    const spots = swarm.points.geometry.getAttribute("position");
    const camps = swarm.points.geometry.getAttribute("camp");
    return Array.from({ length: spots.count }, (_, index) => ({
      reach: spots.getX(index),
      aside: spots.getY(index),
      lean: spots.getZ(index),
      camp: camps.getX(index),
    }));
  };
  const free = read(light);
  assert.ok(free.length > 100 && free.every(({ camp }) => camp === 0));
  assert.ok(free.every(({ reach }) => reach >= 80 && reach <= 130));
  assert.ok(free.every(({ lean }) => Math.abs(lean) <= 0.03));
  const held = read(heavy).filter(({ camp }) => camp !== 0);
  assert.equal(held.length, 200);
  assert.equal(held.filter(({ camp }) => camp > 0).length, 100);
  assert.ok(held.every(({ reach }) => Math.abs(reach / 100 - 1) <= 0.02));
  assert.ok(held.every(({ aside }) => aside > -0.46 && aside < 0.91));
  assert.equal(read(heavy).length - held.length, free.length);
  const sparse = createSwarm(lane, 100, 1, 0.01, 0.1, 5, new Color(1, 1, 1), true);
  const count = sparse.points.geometry.getAttribute("camp").count;
  assert.ok(Math.abs(count - 0.5 * read(heavy).length) <= 1, `${count}`);
});

test("a belt too thin for the plain view has a layer in the realistic one, as faint as it is thin", () => {
  const hazed = (depth: number, least?: number) =>
    createHaze(
      [{ lane: { inner: 30, outer: 47, year: 400 }, disk: belt({ depth }), thinned: 0 }],
      [],
      lampAt(1),
      false,
      least,
    );
  assert.equal(hazed(1e-7), null);
  const thin = hazed(1e-7, 0);
  const denser = hazed(1e-6, 0);
  assert.ok(thin !== null && denser !== null);
  const least = ({ show }: Haze) => {
    let [low, high] = [0, 1e9];
    for (let turn = 0; turn < 80; turn++) {
      const middle = (low + high) / 2;
      [low, high] = show(middle, BARE) ? [low, middle] : [middle, high];
    }
    return high;
  };
  assert.ok(Math.abs(least(thin) / least(denser) - 10) < 1e-3);
  assert.ok(HAZE_SHOWN / least(thin) < (1e-7 / 0.137) * 2.1 ** -2);
});

test("a layer is drawn out to the farthest place where the exposure shows it", () => {
  const near = belt({ inner: 0.1 * AU, outer: 0.2 * AU, depth: 1e-6 });
  const far = belt({ inner: 20 * AU, outer: 40 * AU, depth: 1e-6 });
  const haze = createHaze(
    [
      { lane: { inner: 1, outer: 2, year: 1 }, disk: near, thinned: 0 },
      { lane: { inner: 200, outer: 400, year: 3000 }, disk: far, thinned: 0 },
    ],
    [],
    lampAt(0.01),
    false,
    0,
  );
  assert.ok(haze !== null);
  const { brim, hull } = (haze.mesh.material as ShaderMaterial).uniforms;
  assert.equal(haze.show(1e-3, BARE), false);
  assert.equal(haze.show(100, BARE), true);
  assert.ok(brim.value.x > 1.8 && brim.value.x < 3, `${brim.value.x}`);
  assert.ok(brim.value.y < 0.02 * hull.value.y, `${brim.value.y} of ${hull.value.y}`);
  assert.equal(haze.show(1e7, BARE), true);
  assert.ok(brim.value.x > 390 && brim.value.y > 0.9 * hull.value.y);
});

test("no dust shines through the glare of its star brighter than the bound on what shows", () => {
  const sent = AHEAD.map((angle) => sentToward(Math.cos(angle), 0));
  for (const reach of [0.01, 0.28, 0.9, 1.1, 4]) {
    for (const glare of [0, 1e-5, 3e-3, 0.1]) {
      const bound = clearest(1, 0.01, sent, reach, (off) => Math.exp(-glare / off ** 2));
      let most = 0;
      for (let step = 1; step < 4000; step++) {
        const turned = (Math.PI * step) / 4000;
        const sine = reach * Math.sin(turned);
        if (reach < 1 || turned > Math.PI / 2) {
          const seen = sentToward(Math.cos(turned), 0) + 0.01;
          const ahead = reach < 1 || sine < 1 ? Math.asin(Math.min(1, sine)) : Math.PI / 2;
          most = Math.max(most, seen * Math.exp(-(reach < 1 ? glare : 0) / ahead ** 2));
        }
      }
      assert.ok(bound >= most * (1 - 1e-9), `${reach} ${glare}: ${bound} under ${most}`);
      assert.ok(
        reach > 1 || glare > 0.01 || bound < 2 * most,
        `${reach} ${glare}: ${bound} over ${most}`,
      );
    }
  }
});

test("dust near a star is left out in its glare, behind what hides the star and past the frame", () => {
  const disk = belt({ inner: 0.1 * AU, outer: 0.2 * AU, depth: 1e-6 });
  const haze = createHaze(
    [{ lane: { inner: 1, outer: 2, year: 1 }, disk, thinned: 0 }],
    [],
    lampAt(0.01),
    false,
    0,
  );
  assert.ok(haze !== null);
  const glared = { ...BARE, kept: (off: number) => Math.exp(-1e-3 / off ** 2) };
  haze.eye.set(300, 0, 0);
  assert.equal(haze.show(10, BARE), true);
  assert.equal(haze.show(10, glared), false);
  assert.equal(haze.show(10, { ...BARE, least: () => 0.02 }), false);
  assert.equal(haze.show(10, { ...BARE, least: (far) => (far > 299 ? 0.02 : 0) }), true);
  haze.eye.set(3, 0, 0);
  assert.equal(haze.show(10, glared), true);
});

test("dust sends all it scatters somewhere", () => {
  for (const lobes of DUST_LOBES) {
    assert.ok(Math.abs(lobes.reduce((sum, [share]) => sum + share, 0) - 1) < 1e-9);
    assert.ok(lobes.every(([, lean]) => Math.abs(lean) < 1));
  }
});

test("a jet shows its foot from near, grows whole outside its disk, and its knots come round", () => {
  const disk = belt({ inner: AU, outer: 9 * AU, depth: 50, gas: EARTH_MASS, height: 0.03 });
  const haze = createHaze(
    [{ lane: { inner: 30, outer: 70, year: 400 }, disk, thinned: 0 }],
    [],
    lampAt(5),
    false,
  );
  assert.ok(haze !== null);
  const jet = createJet(210, 1.2, 400, 0.6, haze.shroud);
  const uniforms = (jet.mesh.material as ShaderMaterial).uniforms;
  assert.ok(uniforms.lanes.value === haze.shroud.lanes && uniforms.veiled.value === 1);
  const span = haze.shroud.span.y;
  jet.turn(0, 0.2 * span);
  assert.ok(jet.mesh.visible && Math.abs(uniforms.top.value - (0.1 * span) / 210) < 1e-9);
  jet.turn(0, span);
  assert.ok(Math.abs(uniforms.top.value - (0.5 * span) / 210) < 1e-9);
  jet.turn(0, 1.85 * span);
  const foot = (0.925 * span) / 210;
  assert.ok(Math.abs(uniforms.top.value - (foot + 0.5 * (1 - foot))) < 1e-9);
  jet.turn(36 * 400 * 2.25, 3 * span);
  assert.ok(uniforms.top.value === 1 && Math.abs(uniforms.flow.value - 0.25) < 1e-9);
  assert.equal(jet.mesh.geometry.getAttribute("position").count, 2 * 2 * 49);
});

test("the glow of dust has a color at any cold", () => {
  for (const heat of [3, 17.6, 32, 100, 1000, 6504]) {
    const { r, g, b } = balanced(lightOf(heat));
    assert.ok(
      [r, g, b].every((part) => part > 0 && part < 2),
      `${heat} K: ${[r, g, b]}`,
    );
    assert.ok(r >= g && g >= b - 1e-12, `${heat} K: ${[r, g, b]}`);
  }
});
