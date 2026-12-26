import assert from "node:assert/strict";
import { test } from "node:test";
import { DAY, HOUR, type Physics, solarSurvey, warmthOf, YEAR } from "@barycenter/nature";
import { SUN_HEAT } from "../../nature/src/physics.ts";
import { iceAlbedo } from "../../nature/src/whiteness.ts";
import {
  beatOf,
  besideOf,
  noonOf,
  SUN_WIDTH,
  seaDepthOf,
  sentBackOf,
  spreadOf,
} from "../src/skies.ts";

const sun = solarSurvey("R0", {});
const named = (name: string, laid = sun) => {
  const body = laid.bodies.find((other) => other.name === name);
  assert.ok(body, name);
  return body;
};
const near = (value: number | null | undefined, wanted: number, within: number) =>
  assert.ok(value != null && Math.abs(value / wanted - 1) < within, `${value} for ${wanted}`);
const back = (name: string, fluid = false, laid = sun) => {
  const { physics, parent } = named(name, laid);
  const flow = warmthOf(physics, parent === null ? null : laid.bodies[parent].physics)?.flow;
  return sentBackOf(physics, flow ?? 0, fluid);
};

test("the light a body sends back is what the model takes it to send", () => {
  near(back("Mars", false, solarSurvey("R3", {})), 0.25, 0.01);
  near(back("Titan"), iceAlbedo(SUN_HEAT)[0], 0.01);
  near(back("Jupiter", true), 0.5, 0.01);
  near(back("Uranus", true), 0.32, 0.01);
  assert.equal(back("Mercury"), null);
  assert.equal(back("Moon"), null);
});

test("the light the Mars of the first run sends back is what the model takes it to send", {
  todo: "it has lost all its air by now (#691)",
}, () => {
  near(back("Mars"), 0.25, 0.01);
});

test("the light sent back under runaway steam is not told", () => {
  const { physics } = named("Earth");
  assert.notEqual(sentBackOf(physics, 0, false), null);
  const pulls: Physics["pulls"] = [
    { since: 0, orbit: 1, around: 1, heat: 1, steamed: { light: 1, hue: 1 } },
  ];
  assert.equal(sentBackOf({ ...physics, pulls }, 0, false), null);
});

test("a sea is as deep as its water over the ground it floods", () => {
  const { physics } = named("Earth");
  const depth = seaDepthOf(physics);
  assert.ok(depth !== null && depth > 2000 && depth < 8000, `${depth}`);
  assert.equal(seaDepthOf(named("Mars").physics), null);
});

test("noon comes back after the turn and the year together", () => {
  const spun = (day: number, year: number, tilt: number, parent = 0) => {
    const earth = named("Earth");
    const body = { ...earth, id: 1, parent, tilt, slant: 0, node: 0, swing: 0 };
    const physics = { ...earth.physics, day, year };
    return { ...sun, bodies: [sun.bodies[0], { ...body, physics }] };
  };
  const noon = (day: number, tilt: number, year = YEAR) => {
    const system = spun(day, year, tilt);
    return noonOf(system, system.bodies[1]);
  };
  near(noon(86164, 0)?.every, DAY, 1e-3);
  assert.equal(noon(86164, 0)?.west, false);
  near(noon(243.02 * DAY, Math.PI, 224.7 * DAY)?.every, 116.75 * DAY, 1e-3);
  assert.equal(noon(243.02 * DAY, Math.PI, 224.7 * DAY)?.west, true);
  near(noon(58.646 * DAY, 0, 87.969 * DAY)?.every, 175.94 * DAY, 1e-3);
  assert.equal(noon(2 * YEAR, 0)?.west, true);
  assert.equal(noon(YEAR, 0), null);
  assert.equal(noonOf(sun, sun.bodies[0]), null);
});

test("the noon of a moon follows the year of its planet", () => {
  const { day } = named("Moon").physics;
  const { year } = named("Earth").physics;
  near(noonOf(sun, named("Moon"))?.every, 1 / (1 / day - 1 / year), 1e-9);
  assert.ok(day > 20 * 24 * HOUR);
});

test("a body is as wide in the sky as its radius over its distance", () => {
  near((SUN_WIDTH * 180) / Math.PI, 0.533, 0.002);
  assert.equal(spreadOf(2, 1), Math.PI);
});

test("two years are told by the small numbers they stand near", () => {
  assert.deepEqual(beatOf(2), { more: 2, less: 1, off: 0 });
  assert.equal(beatOf(1.505)?.more, 3);
  assert.deepEqual([beatOf(5 / 3)?.more, beatOf(5 / 3)?.less], [5, 3]);
  assert.equal(beatOf(2.03)?.more, 2);
  assert.equal(beatOf(2.05), null);
  assert.equal(beatOf(1.881), null);
  assert.equal(beatOf(6.3), null);
  assert.equal(beatOf(1.01), null);
});

test("the neighbors of a body circle what it circles", () => {
  const { inner, outer } = besideOf(sun, named("Earth"));
  assert.deepEqual([inner?.name, outer?.name], ["Venus", "Mars"]);
  assert.equal(besideOf(sun, named("Mercury")).inner, null);
  assert.deepEqual(besideOf(sun, named("Moon")), { inner: null, outer: null });
});
