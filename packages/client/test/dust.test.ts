import assert from "node:assert/strict";
import { test } from "node:test";
import type { Disk } from "@barycenter/nature";
import { layOf } from "../src/dust.ts";
import { profileOf, shadeOf } from "../src/haze.ts";

const disk = (depth: number): Disk => ({
  inner: 10,
  outer: 40,
  mass: 1,
  depth,
  ice: 0,
  gas: 1,
  grain: 1e-5,
  height: 0.03,
  flare: 0.25,
  fade: 0,
  since: 0,
  lasts: 0,
  wreck: null,
});

const laid = (depth: number) => {
  const profile = profileOf([
    { lane: { inner: 10, outer: 40, year: 1 }, disk: disk(depth), thinned: 0 },
  ]);
  const { steep, hull } = shadeOf(profile, 0.4);
  return { profile, steep, hull, ...layOf(profile, steep, depth > 1) };
};

test("the skin of a thick disk follows its face, and that of a thin one its middle", () => {
  const { profile, face } = laid(1e4);
  const column = Math.round((profile.tall.length - 1) / 2);
  const reach = profile.inner * (profile.outer / profile.inner) ** 0.5;
  const high = face.x * (reach / profile.inner) ** face.y;
  assert.ok(Math.abs(high / profile.tall[column] - 3) < 0.2, `${high / profile.tall[column]}`);
  assert.ok(face.y > 0.1 && face.y < 0.3, `${face.y}`);
  assert.equal(laid(1e-3).face.x, 0);
});

test("the table reaches past the lowest line that still meets the dust", () => {
  const { profile, steep, hull, face, bounds } = laid(1e4);
  const { inner, outer } = profile;
  assert.ok(bounds.z > steep);
  assert.ok(Math.abs(bounds.x - Math.sin(Math.atan(bounds.z))) < 1e-9);
  const top = face.x * (outer / inner) ** face.y * outer;
  const lowest = top - (bounds.y - outer) * bounds.z;
  assert.ok(lowest < -hull[hull.length - 1], `${lowest} ${hull[hull.length - 1]}`);
});
