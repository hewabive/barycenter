import assert from "node:assert/strict";
import { test } from "node:test";
import { type Body, lobeShape } from "@barycenter/nature";
import { IcosahedronGeometry, Vector3 } from "three";
import { ballSeen, clears, sentBy } from "../src/faces.ts";
import { molded } from "../src/flows.ts";
import { dimmedBy, pullIn } from "../src/passing.ts";

test("a ball lights a plate as the sum over its face does, even half set", () => {
  const steps = 400;
  for (const far of [1.3, 2, 6]) {
    const wide = Math.asin(1 / far);
    for (const tilt of [0, 0.6, 1.3, Math.PI / 2, 1.8]) {
      let sum = 0;
      for (let ring = 0; ring < steps; ring++) {
        const off = (wide * (ring + 0.5)) / steps;
        for (let spoke = 0; spoke < steps; spoke++) {
          const bend = (2 * Math.PI * (spoke + 0.5)) / steps;
          const high =
            Math.cos(off) * Math.cos(tilt) + Math.sin(off) * Math.sin(tilt) * Math.cos(bend);
          sum += (Math.max(0, high) * Math.sin(off) * wide * 2) / (steps * steps);
        }
      }
      const told = ballSeen(Math.cos(tilt), far);
      assert.ok(Math.abs(told - sum) < 2e-4, `${told} for ${sum} at ${far}, ${tilt}`);
    }
  }
});

test("a star that fills its lobe is darkest at its tip and brightest at its poles", () => {
  const share = 0.8;
  const lobe = lobeShape(share, 1);
  const pullAt = (x: number, y: number, z: number) =>
    pullIn(share, new Vector3(x, y, z).multiplyScalar(lobe.at(x, -z, y)));
  const [tip, side, pole, back] = [
    pullAt(1, 0, 0),
    pullAt(0, 0, 1),
    pullAt(0, 1, 0),
    pullAt(-1, 0, 0),
  ];
  assert.ok(tip < 0.01 * pole && back < side && side < pole, `${tip} ${back} ${side} ${pole}`);
});

test("a star that boils darkens less than one that carries its heat as light", () => {
  const [cool, hot] = [4000, 13000].map((heat) => 0.5 ** dimmedBy(heat));
  assert.ok(Math.abs(cool - 0.8) < 0.01 && hot === 0.5, `${cool} ${hot}`);
});

test("a disk keeps the light of its star off all that lies behind its rim", () => {
  const rings = [0.05, 0.1, 0.2, 0.4].map((at) => ({ at, high: 0.3 * at, heat: 5000, depth: 1e4 }));
  const star = new Vector3(1, 0.01, 0);
  assert.ok(!clears(rings, star, new Vector3(0.4, 0.05, 0)));
  assert.ok(!clears(rings, star, new Vector3(0.4, -0.4, 0)));
  assert.ok(clears(rings, star, new Vector3(0.4, 0.4, 0)));
});

test("an uneven face sends as much light as an even one", () => {
  const body = { lobe: 1 } as Body;
  const mold = molded(body, { body, share: 0.8, apart: 1 }, new IcosahedronGeometry(1, 8));
  assert.ok(mold);
  const face = { power: 1, sent: 0, pull: (at: Vector3) => pullIn(0.8, at), lit: () => 0 };
  const shares = sentBy(mold.geometry, mold.mean, face);
  const places = mold.geometry.getAttribute("position");
  const corner = (index: number) => new Vector3().fromBufferAttribute(places, index);
  let [wide, sent] = [0, 0];
  for (let first = 0; first < shares.length; first += 3) {
    const from = corner(first);
    const area = corner(first + 1)
      .sub(from)
      .cross(corner(first + 2).sub(from))
      .length();
    wide += area;
    sent += (area * (shares[first] + shares[first + 1] + shares[first + 2])) / 3;
  }
  assert.ok(Math.abs(sent / wide - 1) < 1e-6, `${sent / wide} of it`);
  const [least, most] = [Math.min(...shares), Math.max(...shares)];
  assert.ok(least < 0.2 && most > 1.1 && most < 1.4, `from ${least} to ${most}`);
});
