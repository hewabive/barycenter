import assert from "node:assert/strict";
import { test } from "node:test";
import { type Body, GASES, type Gas, MIDDLES, type Physics, solarSketch } from "@barycenter/nature";
import { POINTS, vaporOf } from "../../nature/src/phases.ts";
import { examplesOf } from "../../nature/test/examples.ts";
import {
  type Cloud,
  calmEdgeOf,
  cloudsOver,
  EYE_ROOM,
  eyesOf,
  levelOf,
  meanOver,
  overcastOf,
  rainedOver,
  SKY_TEXELS,
  sentBackBy,
  sentOver,
  vaporOver,
  weatherOf,
  whiteOf,
} from "../src/clouds.ts";
import { cloudsNamed, cloudsSeen } from "../src/looks.ts";

const { bodies } = solarSketch("R0", {});
const named = (name: string) => bodies.find((body) => body.name === name) as Body;
const earth = named("Earth");
const meanOf = (cover: number[]) => cover.reduce((sum, share) => sum + share, 0) / cover.length;
const airOf = (parts: Partial<Record<Gas, number>>) => GASES.map((gas) => parts[gas] ?? 0);
const under = (body: Body, physics: Partial<Physics>, heatAt: (line: number) => number): Body => {
  const { rain, bands } = earth.physics;
  assert.ok(rain && bands);
  const heat = Array.from(MIDDLES, heatAt);
  return {
    ...body,
    physics: { ...body.physics, bands, ...physics, rain: { ...rain, heat } },
  };
};
const turned = (body: Body, days: number): Body => ({
  ...body,
  physics: { ...body.physics, day: days * 86400 },
});

const SEEN = [
  [75, 0.68],
  [65, 0.72],
  [55, 0.76],
  [45, 0.73],
  [35, 0.65],
  [25, 0.53],
  [15, 0.63],
  [5, 0.72],
  [-5, 0.65],
  [-15, 0.6],
  [-25, 0.59],
  [-35, 0.71],
  [-45, 0.83],
  [-55, 0.91],
  [-65, 0.83],
  [-75, 0.55],
];

test("a gas condenses in the client where the core has it condense", () => {
  const gases: Gas[] = ["water", "methane", "ammonia", "nitrogen", "oxygen", "carbon dioxide"];
  for (const gas of gases) {
    const points = POINTS[gas];
    assert.ok(points);
    const { triple, critical } = points;
    const cold = gas === "oxygen" ? 0.45 : 0.1;
    for (const [heat, most] of [
      [0.5 * triple[0], cold],
      [0.7 * triple[0], cold],
      [0.9 * triple[0], cold],
      [0.5 * (triple[0] + critical[0]), 0.2],
      [0.97 * critical[0], 0.2],
    ]) {
      const off = Math.log(vaporOver(gas, heat) / vaporOf(gas, heat));
      assert.ok(Math.abs(off) < most, `${gas} at ${heat} K is off by ${off}`);
    }
    assert.equal(vaporOver(gas, critical[0] + 1), Number.POSITIVE_INFINITY);
  }
  assert.equal(vaporOver("hydrogen", 20), Number.POSITIVE_INFINITY);
});

test("the Earth lies under cloud where satellites see it", () => {
  const texels = overcastOf(cloudsSeen(earth));
  const offs = SEEN.map(([latitude, seen]) => {
    const texel = Math.round((latitude / 180 + 0.5) * SKY_TEXELS - 0.5);
    return texels[4 * texel] - levelOf(seen);
  });
  const mean = meanOver(rainedOver(earth));
  assert.ok(mean > 0.63 && mean < 0.73, `${mean}`);
  assert.ok(Math.sqrt(meanOf(offs.map((off) => off ** 2))) < 0.27, `${offs}`);
  const [main, wisps] = cloudsSeen(earth);
  assert.equal(main.gas, "water");
  assert.ok(main.depth > 4 && main.depth < 10, `${main.depth}`);
  assert.ok(wisps.above < main.above && wisps.depth < main.depth);
  const white = whiteOf([main, wisps]);
  assert.ok(white > 0.2 && white < 0.3, `${white}`);
});

test("the cloud of a slow world gathers under its star and leaves it as the world turns faster", () => {
  const found = examplesOf("eyed")[0].body;
  const { bands } = found.physics;
  assert.ok(bands);
  const slow = (days: number, facing = false): Cloud => {
    const year = (facing ? days : 300) * 86400;
    const physics = { ...found.physics, air: 1e5, year, day: days * 86400 };
    const whole = { ...bands, facing, open: 1, edges: [] };
    const [cloud] = cloudsOver({ ...found, physics: { ...physics, bands: whole } }, 1);
    return cloud;
  };
  const passing = [2, 7, 12, 22, 100].map((days) => slow(days).led);
  assert.equal(passing[0], 0);
  assert.equal(passing[4], 1);
  assert.ok(
    passing.every((led, at) => at === 0 || led >= passing[at - 1]),
    `${passing}`,
  );
  const leaning = [2, 12, 100].map((days) => {
    const { led, starlit } = slow(days, true);
    assert.equal(led, 1);
    return starlit[MIDDLES.length - 1] - starlit[0];
  });
  assert.ok(leaning[0] < leaning[1] && leaning[1] < leaning[2], `${leaning}`);
  const lasting = 12 * 86400;
  const moonlike = (year: number) => {
    const physics = { ...found.physics, air: 1e5, year, day: lasting };
    const whole = { ...bands, facing: false, open: 1, edges: [] };
    return cloudsOver({ ...found, physics: { ...physics, bands: whole } }, 1)[0].led;
  };
  assert.ok(Math.abs(moonlike(lasting) - moonlike(1e4 * lasting)) < 1e-3);
  const held = whiteOf([slow(100)]);
  assert.ok(held > 0.38 && held < 0.5, `${held}`);
  const { starlit } = slow(100);
  assert.ok(starlit[starlit.length - 1] > 0.95 && starlit[0] < 0.1);
});

test("the cloud over open water is as deep as that water is warm, however cold the rest", () => {
  const physics = { ...earth.physics, gases: airOf({ nitrogen: 1 }) };
  const [sea] = cloudsSeen({ ...earth, physics });
  const [round] = cloudsSeen({ ...earth, physics: { ...physics, heat: 250 } });
  assert.ok(round.depth > 0.8 * sea.depth, `${round.depth} against ${sea.depth}`);
});

test("clouds of steam that has run away stand on its night and thin out under strong light", () => {
  const { limb, ...rest } = earth.physics;
  assert.ok(limb);
  const under = (light: number) =>
    cloudsOver(
      { ...earth, physics: { ...rest, light, limb: { ...limb, boiled: true } } },
      1,
    ).filter(({ gas }) => gas === "water");
  const [cloud] = under(2000);
  assert.ok(cloud.starlit[0] > 0.5 && cloud.starlit[cloud.starlit.length - 1] === 0);
  assert.deepEqual(under(8000), []);
});

test("the cloud of a world with one face to its star lies by its star and not by its poles", () => {
  const { bands } = earth.physics;
  assert.ok(bands);
  const dark = under(
    named("Mars"),
    {
      air: 1e5,
      heat: 200,
      bands: { ...bands, facing: true, open: 0 },
      gases: airOf({ "carbon dioxide": 1 }),
    },
    (line) => 200 + 40 * line,
  );
  const cap = Array.from(MIDDLES, (line) => (line > Math.sin((70 * Math.PI) / 180) ? 1 : 0));
  assert.ok(Math.abs(meanOver(cap) - 0.5 * (1 - Math.sin((70 * Math.PI) / 180))) < 1e-9);
  const [cloud] = cloudsSeen(dark);
  assert.equal(cloud.gas, "carbon dioxide");
  assert.equal(cloud.led, 1);
  assert.ok(cloud.starlit[0] > cloud.starlit[MIDDLES.length - 1] + 0.1, `${cloud.starlit}`);
  const texels = overcastOf([cloud]);
  assert.ok(texels[2] < texels[4 * (SKY_TEXELS - 1) + 2]);
});

test("Titan has a little cloud of methane and none of nitrogen until its methane is gone", () => {
  const { bands } = earth.physics;
  assert.ok(bands);
  const drawn = (methane: number, ground: number, sent: number) =>
    cloudsSeen(
      under(
        named("Titan"),
        {
          air: 146700,
          heat: ground,
          radiant: sent,
          gases: airOf({ nitrogen: 1 - methane, methane }),
          bands: { ...bands, facing: false, open: 0 },
        },
        () => ground,
      ),
    );
  const now = drawn(0.05, 93.7, 82);
  assert.deepEqual(
    now.map(({ gas }) => gas),
    ["methane"],
  );
  assert.ok(meanOver(now[0].polar) < 0.1);
  const [cold] = drawn(0, 81, 79);
  assert.equal(cold.gas, "nitrogen");
  assert.ok(meanOver(cold.polar) > 0.3);
});

test("a sea keeps its veil of ice beside a trace of another cloud, and the card names each gas", () => {
  const gases = airOf({ nitrogen: 0.88, "carbon dioxide": 0.1, water: 0.02 });
  const mixed = { ...earth, physics: { ...earth.physics, air: 1e6, radiant: 200, gases } };
  assert.ok(cloudsOver(mixed, 1).some(({ gas }) => gas === "carbon dioxide"));
  const [first, second] = cloudsSeen(mixed);
  assert.equal(first.gas, "water");
  assert.equal(second.gas, "water");
  assert.equal(cloudsNamed(earth), "water");
  assert.equal(cloudsNamed(named("Moon")), "none");
  assert.equal(cloudsNamed(named("Jupiter")), "ammonia");
});

test("no cloud is drawn without air, in a wrap of gas or where no light comes back from it", () => {
  for (const name of ["Moon", "Io", "Jupiter", "Venus"]) {
    assert.deepEqual(cloudsSeen(named(name)), [], name);
  }
  const buried = { ...earth, physics: { ...earth.physics, air: 1e8 } };
  assert.ok(cloudsSeen(buried).length < cloudsOver(buried, 0).length);
});

test("storms turn against each other across the equator, as wide as the day and the air allow", () => {
  const daily = turned(earth, 1);
  const eyes = eyesOf(daily);
  assert.ok(eyes.length >= 6 && eyes.length <= EYE_ROOM, `${eyes.length}`);
  for (const { at, size, spin } of eyes) {
    assert.equal(Math.sign(at[1]), Math.sign(spin));
    assert.ok(Math.abs(Math.hypot(...at) - 1) < 1e-9);
    assert.ok(Math.abs(at[1]) > calmEdgeOf(daily.physics));
    assert.ok(size > 0.1 && size < 0.35, `${size}`);
  }
  assert.deepEqual(eyesOf(turned(earth, 30)), []);
  const fast = eyesOf(turned(earth, 0.5));
  assert.ok(meanOf(fast.map(({ size }) => size)) < 0.7 * meanOf(eyes.map(({ size }) => size)));
  assert.equal(weatherOf(earth, true).eyes.length, 0);
  assert.deepEqual(eyesOf(daily), eyes);
});

test("the level cut from the map of clouds leaves the share of the sky it is asked for", () => {
  const above = (level: number) => {
    let whole = 0;
    for (let at = level; at < 8; at += 1e-3) {
      whole += (Math.exp(-0.5 * at ** 2) / Math.sqrt(2 * Math.PI)) * 1e-3;
    }
    return whole;
  };
  for (const cover of [0.02, 0.2, 0.5, 0.67, 0.95]) {
    const left = above(levelOf(cover));
    assert.ok(Math.abs(left - cover) < 2e-3, `${cover} leaves ${left}`);
  }
  const texels = overcastOf(cloudsSeen(earth));
  assert.equal(texels.length, 4 * SKY_TEXELS);
  assert.ok(texels.every(Number.isFinite));
});

test("a cloud is as deep as it is asked to be whatever part of the sky it covers", () => {
  for (const cover of [0.4, 0.69, 0.9, 0.98]) {
    const thin = sentOver(cover, 0.01) / (cover * sentBackBy(0.01));
    assert.ok(thin > 0.8 && thin < 1.2, `${cover} is ${thin} of its depth`);
  }
  assert.ok(sentOver(0.05, 5) < 0.05 * sentBackBy(5));
});
