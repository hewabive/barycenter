import assert from "node:assert/strict";
import { test } from "node:test";
import {
  drawnBack,
  leanOf,
  type Parts,
  partsAround,
  partsOf,
  pushOf,
  UPRIGHT,
} from "../src/leans.ts";
import { DAY, GIGAYEAR, GRAVITY, HOUR } from "../src/physics.ts";
import {
  aloneOf,
  type Bearer,
  cycleOf,
  fateOf,
  orbitAt,
  type Path,
  pathOf,
  type Rider,
  trainOf,
} from "../src/tides.ts";

const NEVER = Number.POSITIVE_INFINITY;
const DEGREE = Math.PI / 180;
const NEPTUNE = { mass: 1.0241e26, radius: 2.4622e7, day: 16.11 * HOUR };
const TRITON = { mass: 2.14e22, orbit: 3.5476e8, lean: 157.3 * DEGREE };
const MARS = { mass: 6.417e23, radius: 3.3895e6, day: 24.62 * HOUR };

const bearerOf = (
  host: { mass: number; radius: number; day: number },
  tide: number | null,
  tied = NEVER,
): Bearer => ({
  stages: [{ from: 0, mass: host.mass, radius: host.radius, ice: 0 }],
  born: 0,
  day: host.day,
  bid: NEVER,
  tide,
  turning: 0.3,
  tied,
  hold: 1e11,
  rest: 1,
  edge: 1.1,
});

const riderOf = (mass: number, orbit: number, lean = leanOf(0, 0, NEVER)): Rider => ({
  mass,
  orbit,
  born: 0,
  stretch: 0,
  grain: 2000,
  far: NEVER,
  led: false,
  seed: 0,
  regular: false,
  damping: null,
  lean,
});

const sumOf = (parts: Parts) => parts.reduce((sum, part) => sum + part, 0);

const monthOf = (host: { mass: number }, orbit: number) =>
  Math.sqrt((GRAVITY * host.mass) / orbit ** 3);

test("the parts of a leaning tide are those of the potential turned to the axis, read from the sky", () => {
  for (const degrees of [0, 23, 90, 157.3, 180]) {
    const lean = degrees * DEGREE;
    const parts = partsOf(lean);
    assert.ok(Math.abs(sumOf(parts) - 1) < 1e-12);
    const [across, along] = [Math.cos(lean), Math.sin(lean)];
    const steps = 720;
    const seen = [0, 1, 2].map((order) => {
      const wave = [0, 0, 0, 0];
      for (let step = 0; step < steps; step++) {
        const turn = (2 * Math.PI * step) / steps;
        const [x, y, z] = [Math.cos(turn), Math.sin(turn) * across, Math.sin(turn) * along];
        const [real, imaginary] =
          order === 2
            ? [Math.sqrt(3 / 4) * (x * x - y * y), Math.sqrt(3 / 4) * 2 * x * y]
            : order === 1
              ? [Math.sqrt(3) * x * z, Math.sqrt(3) * y * z]
              : [(3 * z * z - 1) / 2, 0];
        const [cos, sin] = [Math.cos(2 * turn), Math.sin(2 * turn)];
        wave[0] += (real * cos + imaginary * sin) / steps;
        wave[1] += (imaginary * cos - real * sin) / steps;
        wave[2] += (real * cos - imaginary * sin) / steps;
        wave[3] += (imaginary * cos + real * sin) / steps;
      }
      return [wave[0] ** 2 + wave[1] ** 2, wave[2] ** 2 + wave[3] ** 2];
    });
    const whole = 3 / 4;
    const read = [
      seen[2][0] / whole,
      seen[1][0] / whole,
      (seen[0][0] + seen[0][1]) / whole,
      seen[1][1] / whole,
      seen[2][1] / whole,
    ];
    read.forEach((part, at) => {
      assert.ok(Math.abs(part - parts[at]) < 1e-9, `${degrees} degrees, part ${at}: ${part}`);
    });
  }
});

test("an upright moon is pushed out below the turn of its planet and drawn in above it, and one on a backward orbit is drawn in at every distance", () => {
  for (const month of [0.01, 0.4, 0.99]) {
    assert.equal(pushOf(UPRIGHT, month, 1, false), 1);
    assert.equal(pushOf(UPRIGHT, month, 1, true), 1);
  }
  assert.equal(pushOf(UPRIGHT, 1.5, 1, false), -1);
  assert.equal(pushOf(UPRIGHT, 1.5, 1, true), -1);
  assert.equal(pushOf(UPRIGHT, 2.5, 1, false), -1);
  assert.equal(pushOf(UPRIGHT, 2.5, 1, true), 0);
  const backward = partsOf(Math.PI);
  for (const month of [0.01, 0.4, 1.5, 9]) {
    assert.ok(Math.abs(pushOf(backward, month, 1, false) + 1) < 1e-12);
    assert.ok(Math.abs(pushOf(backward, month, 1, true)) < 1e-12);
  }
});

test("the mean over the node of a leaning orbit does not hang on where the turn begins", () => {
  const [tilt, lean] = [1.1, 0.4];
  const parts = partsAround(tilt, lean);
  const steps = 64;
  const mean = [0, 0, 0, 0, 0];
  for (let step = 0; step < steps; step++) {
    const across =
      Math.cos(tilt) * Math.cos(lean) +
      Math.sin(tilt) * Math.sin(lean) * Math.cos((2 * Math.PI * (step + 0.3)) / steps);
    partsOf(Math.acos(across)).forEach((part, at) => {
      mean[at] += part / steps;
    });
  }
  mean.forEach((part, at) => {
    assert.ok(Math.abs(part - parts[at]) < 1e-12);
  });
});

test("Triton comes nearer to a Neptune that yields as its small moons bound it, by under 3 percent in 4.5 billion years, and stays", () => {
  const lean = leanOf(28.32 * DEGREE, TRITON.lean, NEVER);
  const turn = (2 * Math.PI) / NEPTUNE.day;
  const push = pushOf(lean.near, monthOf(NEPTUNE, TRITON.orbit), turn, true);
  assert.ok(push < -0.2 && push > -0.27, `${push} of the full tide`);
  for (const tide of [1.1e-5, 4.6e-5]) {
    const bearer = bearerOf(NEPTUNE, tide);
    const path = pathOf(bearer, riderOf(TRITON.mass, TRITON.orbit, lean));
    const { orbit, fell } = fateOf(bearer, path, 4.5 * GIGAYEAR);
    assert.ok(!fell);
    assert.ok(orbit < TRITON.orbit && orbit > 0.97 * TRITON.orbit, `${orbit / TRITON.orbit}`);
  }
});

test("a backward moon of a solid planet falls as fast as the forward law would carry it", () => {
  const bearer = bearerOf(MARS, null);
  const start = 9 * MARS.radius;
  const [out, back] = [0, Math.PI].map((lean) =>
    pathOf(bearer, riderOf(1e18, start, leanOf(0, lean, NEVER))),
  );
  const [gained, lost] = [out, back].map(
    (path) => orbitAt(bearer, path, GIGAYEAR) ** 6.5 - start ** 6.5,
  );
  assert.ok(gained > 0 && Math.abs(lost / gained + 1) < 1e-6, `${lost / gained}`);
});

test("a moon pushed out inside the Laplace radius of a planet that leans far over and drawn in beyond it comes to rest on that radius from both sides, and is still", () => {
  const level = 12 * MARS.radius;
  const lean = leanOf(120 * DEGREE, 0, level);
  assert.ok(drawnBack(lean.beyond, false) && !drawnBack(lean.near, false));
  const bearer = bearerOf(MARS, null);
  for (const start of [0.95, 1.05]) {
    const path = pathOf(bearer, riderOf(1e20, start * level, lean));
    const times = [2, 4, 8, 13].map((age) => fateOf(bearer, path, age * GIGAYEAR));
    for (const { orbit, fell } of times) {
      assert.ok(!fell && Math.abs(orbit / level - 1) < 1e-9, `${orbit / level}`);
    }
    assert.ok(path.pieces.length < 8, `${path.pieces.length} pieces`);
  }
});

test("a moon the ring of a planet in gas gathers comes down to the edge of the waves and stays, where round a solid one it is torn into the next ring", () => {
  const host = { mass: 6e25, radius: 2e7, day: 20 * HOUR };
  const edge = 2.3 * host.radius;
  const turn = (2 * Math.PI) / monthOf(host, edge);
  const rim = { edge, grain: () => 2000, turn, wear: 0.3 * GIGAYEAR };
  const first = { at: 0, mass: 1e-5 * host.mass, wreck: "tide" as const };
  const [gas, solid] = [1e-4, null].map((tide) => cycleOf(bearerOf(host, tide), first, rim));
  assert.ok(solid.feeds.length > 1 && solid.moons[0].path.ending === "fell");
  assert.ok(gas.feeds.length === 1 && gas.moons.length === 1 && gas.moons[0].path.ending === null);
  const { orbit } = fateOf(bearerOf(host, 1e-4), gas.moons[0].path, 10 * GIGAYEAR);
  const share = (monthOf(host, orbit) * host.day) / (2 * Math.PI);
  assert.ok(Math.abs(share - 2) < 1e-3, `${share} of the turning`);
});

test("a moon at the edge of the waves of a planet in gas that its star turns faster follows that edge in", () => {
  const bearer = { ...bearerOf({ ...NEPTUNE, day: 8 * DAY }, 5e-4, 8 * GIGAYEAR), bid: 2 * DAY };
  const spin = aloneOf(bearer);
  const edge = Math.cbrt((GRAVITY * NEPTUNE.mass) / (2 * spin.rate(0)) ** 2);
  const moon = riderOf(1e23, 1.02 * edge);
  const path = pathOf(bearer, moon, spin);
  assert.ok(path.pieces.length < 1000, `${path.pieces.length} pieces`);
  for (const age of [1, 2, 4, 7]) {
    const { orbit, fell } = fateOf(bearer, path, age * GIGAYEAR);
    const share = monthOf({ mass: NEPTUNE.mass + moon.mass }, orbit) / spin.rate(age * GIGAYEAR);
    assert.ok(!fell && share > 1.97 && share < 2.001, `${age}: ${share} of the turning`);
  }
  const now = (age: number) => fateOf(bearer, path, age * GIGAYEAR).orbit;
  assert.ok(now(7) < 0.7 * now(1), `${now(1)} ${now(7)}`);
});

test("a moon that circles over twice as fast as its planet in gas turns meets no waves and is not drawn in", () => {
  const slow = { ...NEPTUNE, day: 20 * DAY };
  const moon = riderOf(1e21, 5 * NEPTUNE.radius);
  assert.ok(monthOf(slow, moon.orbit) > (4 * Math.PI) / slow.day);
  const gas = bearerOf(slow, 1e-4);
  assert.ok(Math.abs(orbitAt(gas, pathOf(gas, moon), 10 * GIGAYEAR) / moon.orbit - 1) < 1e-12);
  const solid = bearerOf({ ...MARS, day: 60 * DAY }, null);
  const small = riderOf(1e18, 5 * MARS.radius);
  assert.ok(fateOf(solid, pathOf(solid, small), GIGAYEAR).fell);
});

test("moons that come down to the edge of the waves one after another keep their room and stop as the outer comes to it, round a planet that turns evenly and one its star turns faster: leaning-tides.md", () => {
  const giant = { mass: 3.1e27, radius: 7.7e7, day: 19.6 * HOUR };
  const even = bearerOf(giant, 1e-6);
  const hurried = { ...bearerOf(giant, 1e-6, 12 * GIGAYEAR), bid: 19.5 * HOUR };
  const edge = Math.cbrt((GRAVITY * giant.mass) / ((4 * Math.PI) / giant.day) ** 2);
  for (const bearer of [even, hurried]) {
    for (const [inner, outer] of [
      [4.5e22, 8.5e22],
      [8.5e22, 4.5e22],
    ]) {
      const moons = [riderOf(inner, 1.05 * edge), riderOf(outer, 1.45 * edge)];
      const { paths, spin } = trainOf(bearer, moons);
      const at = (path: Path, age: number) => fateOf(bearer, path, age * GIGAYEAR).orbit;
      const share = (path: Path, age: number) =>
        monthOf(giant, at(path, age)) / spin.rate(age * GIGAYEAR);
      const told = `${inner} and ${outer} kg, day bid ${bearer.bid / HOUR} h`;
      const first = share(paths[0], 0.19);
      assert.ok(Math.abs(first - 2) < 0.02, `${told}: ${first} of the turning at rest`);
      const hill = Math.cbrt((inner + outer) / (3 * giant.mass));
      for (const age of [0.3, 1, 3, 10]) {
        const [near, far] = paths.map((path) => at(path, age));
        const room = (2 * (far - near)) / ((far + near) * hill);
        assert.ok(room > 5.24, `${told} at ${age}: ${room} Hill radii`);
      }
      const last = share(paths[1], 10);
      assert.ok(Math.abs(last - 2) < 0.02, `${told}: ${last} of the turning at the end`);
    }
  }
});
