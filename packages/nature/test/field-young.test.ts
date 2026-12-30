import assert from "node:assert/strict";
import { test } from "node:test";
import { rimOf } from "../src/disks.ts";
import { edgeOf, fallOf } from "../src/field.ts";
import { DAY, fastestOf, GIGAYEAR, SUN_MASS, starborn, yearOf } from "../src/physics.ts";
import { sketchSystem } from "../src/system.ts";
import { aloneIn, starsAlone } from "./pairs.ts";

const between = (value: number, least: number, most: number) => value >= least && value <= most;
const near = (value: number, wanted: number, share: number) =>
  Math.abs(value / wanted - 1) <= share;

interface Turning {
  suns: number;
  days: number;
  edge: number;
  share: number;
  pace: number;
  dust: number;
  wall: number;
}

let turning: Turning[] | null = null;

function youngStars(seed: number) {
  const plan = { star: null, age: 2e-3 * GIGAYEAR };
  const made = sketchSystem(seed, { ...plan, layout: "empirical" });
  const feeds = made.bodies.some(
    (body) => starborn(body.physics) && fallOf(body, made.bodies) !== null,
  );
  return feeds ? sketchSystem(seed, { ...plan, layout: aloneIn(made) }).bodies : [];
}

function turningStars(): Turning[] {
  return Array.from({ length: 160 }, (_, seed) => youngStars(seed + 1)).flatMap((bodies) =>
    bodies.flatMap((body) => {
      const { mass, radius, day, glow, disks } = body.physics;
      const fed = starborn(body.physics) ? fallOf(body, bodies) : null;
      const share = (2 * Math.PI) / day / fastestOf(mass, radius);
      return fed !== null
        ? [
            {
              suns: mass / SUN_MASS,
              days: day / DAY,
              edge: fed.edge / radius,
              share,
              pace: yearOf(fed.edge, mass) / day,
              dust: (disks[0]?.inner ?? Number.POSITIVE_INFINITY) / fed.edge,
              wall: rimOf(glow) / fed.edge,
            },
          ]
        : [];
    }),
  );
}

function turningOf(least: number, most: number): { count: number; middle: number } {
  turning ??= turningStars();
  const days = turning
    .filter(({ suns }) => suns > least && suns <= most)
    .map((star) => star.days)
    .sort((left, right) => left - right);
  return { count: days.length, middle: days[days.length >> 1] };
}

test("the middle young star of up to a Sun that takes in gas turns in 3 to 10 days", () => {
  const { count, middle } = turningOf(0, 1);
  assert.ok(count > 20 && between(middle, 3, 10), `${count} stars, ${middle} days`);
});

test("no star that takes in gas turns faster than it holds together, nor holds its disk off beyond the orbit of its day", () => {
  turning ??= turningStars();
  assert.ok(
    turning.some(({ pace }) => pace > 1 - 1e-4),
    "the day of a star ends one disk",
  );
  assert.ok(
    turning.some(({ pace }) => pace < 1 - 1e-3),
    "the field of a star ends another",
  );
  for (const { suns, edge, share, pace } of turning) {
    assert.ok(share < 1 + 1e-4, `${suns} Suns: ${share}`);
    assert.ok(
      pace < 1 + 1e-4,
      `${suns} Suns: its edge at ${edge} goes round in ${pace} of its day`,
    );
  }
});

test("the disk of a star that takes in gas begins at the farther of its wall of dust and the edge its field holds", () => {
  turning ??= turningStars();
  const own = turning.filter(({ dust }) => Number.isFinite(dust));
  const held = own.filter(({ wall }) => wall < 1 - 1e-3);
  assert.ok(held.length > 5 && own.length > held.length + 20, `${held.length} of ${own.length}`);
  for (const { suns, dust, wall } of own) {
    const least = (1 - 1e-4) * Math.max(1, wall);
    assert.ok(dust > least, `${suns} Suns: ${dust} of its edge, wall ${wall}`);
  }
  assert.ok(held.some(({ dust }) => dust < 1 + 1e-4));
});

test("rubble left without gas begins where its star lets it, within the orbit that would hold gas off", () => {
  const age = 0.01 * GIGAYEAR;
  const inside = [1, 2, 3, 4, 5, 6, 7, 8].flatMap((seed) => {
    const layout = starsAlone(seed, age);
    const { bodies } = sketchSystem(seed, { star: null, age, layout });
    const { disks, glow, radius } = bodies[0].physics;
    const held = edgeOf(bodies[0].physics, { rate: 0, room: Number.POSITIVE_INFINITY });
    if (bodies.length > 1 || disks.length === 0 || disks[0].gas > 0) {
      return [];
    }
    const wall = Math.max(rimOf(glow), 4 * radius);
    assert.ok(near(disks[0].inner, wall, 1e-4), `${seed}: ${disks[0].inner / wall}`);
    return held > 1.1 * wall ? [seed] : [];
  });
  assert.ok(inside.length > 0, "a star whose field would hold gas off farther out");
});

test("the middle young star over a Sun with a disk turns in over 2.5 days, as Venuti and others find in NGC 2264", () => {
  for (const [least, most] of [
    [1, 1.4],
    [1.4, 4],
  ]) {
    const { count, middle } = turningOf(least, most);
    assert.ok(count > 10 && middle > 2.5, `${least} to ${most} Suns: ${count}, ${middle} days`);
  }
});
