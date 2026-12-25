import assert from "node:assert/strict";
import { test } from "node:test";
import { SUN_MASS, SUN_RADIUS, streamOf, YEAR } from "@barycenter/nature";
import { Vector3 } from "three";
import { brookMap, brookOf, clearThrough, plainOf, thicknessAt } from "../src/brooks.ts";
import {
  blownAt,
  blownWhole,
  type Passing,
  raisedBy,
  rimStruck,
  starStruck,
  whirlOf,
} from "../src/passing.ts";
import { RADIATION } from "../src/spectra.ts";
import { raisedOver } from "../src/whirls.ts";

const [LEVEL, TALL] = [0.03, 0.028];

const passingOn = (depth: number): Passing => {
  const stations = streamOf(1, 0.05).map(({ x, y }) => ({ x, y, heat: 5000, kept: 4000, depth }));
  const [{ x }] = stations;
  const roots = [0.2, 0.1].map((back) => ({ x: x - back, wide: 0.2, heat: 5000 }));
  const landing = { heat: 1, light: 1, wide: 1, front: 1, long: 1, raise: 1, still: 1 };
  const apart = 1e10;
  return {
    apart,
    stations,
    level: LEVEL,
    tall: TALL,
    roots,
    ledges: [],
    landing,
    hits: true,
  };
};

test("a stream is as thick through its middle as its gas makes it", () => {
  const passing = passingOn(300);
  const brook = brookOf(passing);
  const { x, y } = passing.stations[Math.round(passing.stations.length / 2)];
  const [middle] = thicknessAt(brook, LEVEL, x, y);
  const through = Math.exp(middle) * Math.sqrt(2 * Math.PI);
  assert.ok(Math.abs(through / 300 - 1) < 0.05, `${through} of 300`);
  assert.ok(Math.abs(brook.brim - middle) < 0.05, "and joins the neck of its star there");
});

test("a stream thins out sideways as a bell and its slope points back into it", () => {
  const brook = brookOf(passingOn(300));
  const x = 0.6;
  const [middle] = thicknessAt(brook, LEVEL, x, 0);
  const [aside, , north] = thicknessAt(brook, LEVEL, x, 0.12);
  assert.ok(aside < middle - 4 && north < 0, `${middle} ${aside} ${north}`);
});

const struck = (rate: number, depth: number) => {
  const star = { mass: 12 * SUN_MASS, radius: 5 * SUN_RADIUS, heat: 28000 };
  const fed = (rate * SUN_MASS) / YEAR;
  const ledges = whirlOf(star, fed, 56 * SUN_RADIUS, 0);
  const rim = ledges[ledges.length - 1];
  const light = 1e29;
  const blow = { light, rate: fed, fed, wide: 4.6 * SUN_RADIUS, depth };
  return { rim, light, landing: rimStruck(star.mass, rim, blow) };
};

test("a blow that cannot shine through its stream drags a bulge along the rim", () => {
  const [shut, clear] = [700, 0.01].map((depth) => struck(1e-4, depth).landing);
  assert.ok(shut.raise > 1.2 && clear.raise < 1.05, `${shut.raise} ${clear.raise}`);
  assert.ok(blownAt(shut, 1) > 0.4 && blownAt(clear, 1) < 0.01);
  assert.ok(blownAt(shut, -1) < 0.1, "and none of it ahead of the stream but what comes round");
  assert.ok(raisedBy(shut, 1) === shut.raise && raisedBy(shut, 0) === 1);
});

test("the rim shines away all that the blow gives it", () => {
  const { rim, light, landing } = struck(1e-4, 700);
  const face = 2 * rim.high * landing.raise + Math.sqrt(2 * Math.PI) * landing.wide;
  const sent = RADIATION * landing.heat ** 4 * blownWhole(landing) * rim.at * face;
  assert.ok(Math.abs(sent / light - 1) < 1e-6);
});

test("a stream that strikes a star aslant leaves more of its light to its trail", () => {
  const gas = { light: 1e29, level: 1, tall: 1 };
  const onto = (north: number) =>
    starStruck(
      [
        { x: 0.9 - 0.01, y: north },
        { x: 0.9, y: 0 },
      ],
      5,
      gas,
    );
  const [straight, aslant] = [0, 0.01].map(onto);
  assert.ok(Math.abs(straight.still - 1) < 1e-9 && Math.abs(aslant.still - 0.5) < 1e-9);
  assert.ok(aslant.front > 1.4 * straight.front, "and a longer spot");
});

test("a deep stream hides the star behind it and leaves the sky beside it clear", () => {
  const passing = passingOn(1000);
  const brook = brookOf(passing);
  const { thick } = brookMap(brook, LEVEL);
  const [{ x: tip }] = passing.stations;
  const past = (y: number) =>
    clearThrough(
      brook,
      thick,
      { tall: TALL, tip, core: 0.05 },
      new Vector3(0.65, -1, -y),
      new Vector3(0.65, 1, -y),
    );
  assert.ok(Math.abs(Math.log(past(-0.05)) / (1000 * TALL) + 1) < 0.05, "as deep as its gas");
  assert.ok(past(0.15) > 0.99, "beside it");
});

test("the plain view fills out a stream too thin to be seen and leaves a deep one as it is", () => {
  const deep = passingOn(300);
  assert.equal(plainOf(deep), deep);
  const thin = plainOf(passingOn(1e-3));
  assert.ok(thin.stations.every(({ depth }) => Math.abs(depth * TALL - 1) < 1e-9));
  assert.equal(thin.landing.heat, 1);
});

test("a seat in the gas of a disk is raised over it and one above it stays", () => {
  const pole = new Vector3(0.3, 1, 0).normalize();
  const low = raisedOver(new Vector3(0, 0.1, 1), pole, 0.5);
  assert.ok(Math.abs(Math.asin(low.dot(pole)) - 0.5) < 1e-9 && Math.abs(low.length() - 1) < 1e-9);
  const high = new Vector3(0, 1, 0.5).normalize();
  assert.ok(raisedOver(high.clone(), pole, 0.5).distanceTo(high) < 1e-12);
});
