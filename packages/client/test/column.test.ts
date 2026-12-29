import assert from "node:assert/strict";
import { test } from "node:test";
import { EARTH_MASS, type Physics } from "@barycenter/nature";
import { vaporOver } from "../src/clouds.ts";
import { columnOf, type Deck, type Given, sentOf } from "../src/column.ts";
import { onScreen, shone } from "../src/spectra.ts";

const BAR = 1e5;
const JUPITER = { mass: 1.898e27, radius: 6.99e7 };
const SATURN = { mass: 5.683e26, radius: 5.82e7 };
const URANUS = { mass: 8.681e25, radius: 2.54e7 };
const NEPTUNE = { mass: 1.024e26, radius: 2.46e7 };

const bodyOf = (heat: number, { mass, radius } = JUPITER) => ({ mass, radius, heat }) as Physics;

const warmed =
  (heat: number, skin: number, power = 2 / 7) =>
  (pressure: number) =>
    Math.max(0.84 * heat, skin * (pressure / BAR) ** power);

const sunny = (rich: number) => ({
  methane: 5e-4 * rich,
  ammonia: 1.4e-4 * rich,
  water: 1e-3 * rich,
});

function skinFor(water: number, base: number): number {
  let [low, high] = [40, 600];
  for (let turn = 0; turn < 50; turn++) {
    const heat = (low + high) / 2;
    [low, high] = vaporOver("water", heat) < water * base * BAR ? [heat, high] : [low, heat];
  }
  return low * base ** (-2 / 7);
}

test("the ammonia cloud of Jupiter weighs and falls as in the published model", () => {
  const heatAt = (pressure: number) => Math.max(110, 129 * (pressure / (0.42 * BAR)) ** 0.286);
  const { decks } = columnOf(bodyOf(124), { shares: { ammonia: 3e-5 }, heatAt });
  assert.equal(decks.length, 1);
  const [{ base, mass, drop, stalled }] = decks;
  assert.ok(Math.abs(base / BAR / 0.42 - 1) < 0.25, `${base}`);
  assert.ok(mass / 0.052 > 0.5 && mass / 0.052 < 2, `${mass}`);
  assert.ok(Math.abs(drop / 46e-6 - 1) < 0.3, `${drop}`);
  assert.equal(stalled, false);
});

test("a giant under clouds of water sends back what the published model sends", () => {
  const shares = sunny(3);
  const heatAt = warmed(190, skinFor(shares.water, 2.9));
  const [, green] = onScreen(sentOf(columnOf(bodyOf(190), { shares, heatAt, rain: 6 }), 1));
  assert.ok(Math.abs(green - 1.0) < 0.12, `${green}`);
});

test("a cloud of ammonia takes in none of the light that is seen", () => {
  const given: Given = { shares: { ammonia: 3.4e-4 }, heatAt: warmed(124, 165) };
  const { decks, ...clear } = columnOf(bodyOf(124), given);
  const depth = decks[0].parts.reduce((sum, part) => sum + part.depth, 0);
  assert.ok(depth > 50, `${depth}`);
  const turned = (Math.sqrt(3) / 2) * (1 - 0.85) * depth;
  const least = Math.min(...sentOf({ ...clear, decks }, 1));
  assert.ok(least >= turned / (1 + turned), `${least} of a cloud ${depth} deep`);
});

const ballOf = (white: number) => {
  const held = (1 - white) / (1 + white);
  const rings = Array.from({ length: 400 }, (_, at) => (at + 0.5) / 400);
  const sent = rings.map((up) => ((1 + 2 * up) / (1 + 2 * up * held)) ** 2 * up);
  return ((1 - held ** 2) / 4) * (sent.reduce((sum, share) => sum + share, 0) / rings.length);
};

const nearMeasured = (body: Physics, skin: number, measured: number[]) => {
  const sent = onScreen(sentOf(columnOf(body, { heatAt: warmed(body.heat, skin) }), 1));
  const over = sent.map((white, at) => ballOf(white) / measured[at]);
  assert.ok(Math.max(...over.map((share) => Math.abs(share - 1))) < 0.2, `${over}`);
};

test(
  "the ball of Jupiter sends back each color of the light measured within a fifth",
  {
    todo: "it sends 1.21 of the red, 1.29 of the green and 1.52 of the blue, as nothing in its clouds takes light in: issue #576, view/giant-colors.md",
  },
  () => nearMeasured(bodyOf(124), 165, [0.557, 0.543, 0.464]),
);

test(
  "the ball of Saturn sends back each color of the light measured within a fifth",
  {
    todo: "it sends 0.89 of the red, 1.31 of the green and 1.93 of the blue, as no veil over its clouds takes light in: issue #578, view/giant-colors.md",
  },
  () => nearMeasured(bodyOf(93.5, SATURN), 126, [0.631, 0.505, 0.365]),
);

test(
  "the ball of Uranus sends back each color of the light measured within a fifth",
  {
    todo: "it sends 1.3 of the red and 1.2 of the green and the blue, as its cloud of hydrogen sulfide is deep and white and no haze takes light in: issue #577, view/giant-colors.md",
  },
  () => nearMeasured(bodyOf(58, URANUS), 78, [0.31, 0.491, 0.569]),
);

test(
  "the ball of Neptune sends back each color of the light measured within a fifth",
  {
    todo: "it sends 1.7 of the red, 1.4 of the green and 1.2 of the blue, as its cloud of hydrogen sulfide is deep and white and no haze takes light in: issue #577, view/giant-colors.md",
  },
  () => nearMeasured(bodyOf(60.7, NEPTUNE), 81.4, [0.265, 0.445, 0.563]),
);

test("methane takes the red out of clear gas", () => {
  const sent = (methane: number) => {
    const given: Given = { shares: { methane }, heatAt: warmed(120, 170) };
    return onScreen(sentOf(columnOf(bodyOf(120), given), 1));
  };
  const [bare, dressed] = [sent(0), sent(0.03)];
  assert.ok(bare[0] > 0.7, `${bare}`);
  assert.ok(dressed[0] < 0.3 && dressed[2] > 0.7, `${dressed}`);
  assert.ok(dressed[0] < dressed[1] && dressed[1] < dressed[2], `${dressed}`);
});

test("vapor too heavy to rise makes no deck but whitens where a storm lifts it", () => {
  const deck = (methane: number) =>
    columnOf(bodyOf(60, NEPTUNE), { shares: { methane }, heatAt: warmed(60, 75) });
  assert.equal(deck(0.008).decks[0].stalled, false);
  const heavy = deck(0.036);
  assert.equal(heavy.decks[0].stalled, true);
  assert.deepEqual(sentOf(heavy, 1), sentOf(heavy, 0));
  const [red] = onScreen(sentOf(heavy, 1, 0.5));
  assert.ok(red > 0.9 && red > 2 * onScreen(sentOf(heavy, 1))[0], `${red}`);
});

test("the clouds of sulfur stand near where they are put under the giants of the Sun", () => {
  const giants: [string, typeof JUPITER, number, number, number, Deck["gas"], number][] = [
    ["Jupiter", JUPITER, 124, 165, 0.31, "salt", 2.5],
    ["Jupiter", JUPITER, 124, 165, 0.31, "ammonia", 0.75],
    ["Uranus", URANUS, 59, 76, 0.34, "salt", 35],
    ["Neptune", NEPTUNE, 59, 72, 0.34, "salt", 50],
    ["Neptune", NEPTUNE, 59, 72, 0.34, "sulfide", 10],
  ];
  for (const [name, size, heat, skin, power, gas, bars] of giants) {
    const { decks } = columnOf(bodyOf(heat, size), { heatAt: warmed(heat, skin, power) });
    const base = (decks.find((deck) => deck.gas === gas)?.base ?? 0) / BAR;
    assert.ok(Math.abs(base / bars - 1) < 0.2, `${name}: ${gas} from ${base} bar`);
  }
});

const giantAt = (heat: number, earths: number) => {
  const radius = NEPTUNE.radius * (earths / 17.1) ** 0.523;
  const given = { heatAt: warmed(heat, 1.4 * heat) };
  const column = columnOf(bodyOf(heat, { mass: earths * EARTH_MASS, radius }), given);
  const held = column.decks.some(({ gas, stalled }) => gas === "methane" && stalled);
  return { earths, sent: onScreen(sentOf(column, 1)), held };
};

type Colored = ReturnType<typeof giantAt>;

const apart = (one: Colored, other: Colored) =>
  Math.max(...one.sent.map((share, at) => Math.abs(share - other.sent[at])));

test("no step stands in the color of cold giants from 14 to 95 Earths but where methane is held", () => {
  for (const heat of [60, 80, 95, 125, 150]) {
    const walk = Array.from({ length: 97 }, (_, at) => giantAt(heat, 14 * (95 / 14) ** (at / 96)));
    for (const [at, next] of walk.slice(1).entries()) {
      let [low, high] = [walk[at], next];
      for (let turn = 0; turn < 7 && apart(low, high) > 0.01; turn++) {
        const middle = giantAt(heat, Math.sqrt(low.earths * high.earths));
        [low, high] = apart(low, middle) > apart(middle, high) ? [low, middle] : [middle, high];
      }
      const label = `${heat} K, ${low.earths} to ${high.earths} Earths: ${apart(low, high)}`;
      assert.ok(apart(low, high) <= 0.01 || low.held !== high.held, label);
    }
  }
});

const over = (sent: number[], from: number, to: number) => {
  const seen = sent.filter((_, at) => 380 + 5 * at >= from && 380 + 5 * at < to);
  return seen.reduce((sum, share) => sum + share, 0) / seen.length;
};

test("a hot giant is deep blue, as the one that was measured", () => {
  const hot = bodyOf(1200, { mass: 1.14 * JUPITER.mass, radius: 1.14 * JUPITER.radius });
  for (const rich of [1, 3]) {
    const sent = sentOf(columnOf(hot, { shares: sunny(rich), heatAt: warmed(1200, 1500) }), 1);
    const [violet, green, red] = [over(sent, 380, 450), over(sent, 450, 570), over(sent, 600, 725)];
    assert.ok(violet > 0.12 && violet < 0.52, `${violet}`);
    assert.ok(green < 0.12 && red < 0.03, `${green} ${red}`);
  }
});

test("a clear giant is as dark as in the published models, and darker the hotter it is", () => {
  const seen = [400, 600, 800, 1000].map((heat) => {
    const given = { shares: sunny(1), heatAt: warmed(heat, 1.33 * heat) };
    const sent = sentOf(columnOf(bodyOf(heat), given), 1);
    const light = sent.map((_, at) => shone(1e-3 * (380 + 5 * at), 5772));
    const whole = light.reduce((sum, share) => sum + share, 0);
    return sent.reduce((sum, share, at) => sum + share * light[at], 0) / whole;
  });
  assert.ok(seen[1] > 0.08 && seen[1] < 0.25, `${seen}`);
  assert.ok(
    seen.every((share, at) => at === 0 || share < seen[at - 1] + 0.02),
    `${seen}`,
  );
});

test("sodium that has left as salt no longer darkens the gas above", () => {
  const sent = (heat: number, skin: number) =>
    sentOf(
      columnOf(bodyOf(heat), {
        shares: { water: 1e-3 },
        heatAt: (pressure) => Math.max(heat, skin * (pressure / (30 * BAR)) ** (2 / 7)),
      }),
      1,
    )[42];
  assert.ok(sent(400, 700) > 5 * sent(1200, 1200), `${sent(400, 700)} ${sent(1200, 1200)}`);
});

test("clouds of salt whiten a warm body rich in metals and leave a giant like the Sun clear", () => {
  const depthOf = (rich: number, gravity: number) => {
    const small = bodyOf(600, { mass: (gravity * 4.9e7 ** 2) / 6.674e-11, radius: 4.9e7 });
    const { decks } = columnOf(small, { shares: sunny(rich), heatAt: warmed(600, 900) });
    const salts = decks.filter(({ gas }) => gas === "potassium" || gas === "sodium");
    return salts.flatMap(({ parts }) => parts).reduce((sum, { depth }) => sum + depth, 0);
  };
  assert.ok(depthOf(100, 5) > 10, `${depthOf(100, 5)}`);
  assert.ok(depthOf(1, 25) < 1, `${depthOf(1, 25)}`);
});

test("a card that sends all light of the Sun is white", () => {
  onScreen(Array.from({ length: 69 }, () => 1)).forEach((share) => {
    assert.ok(Math.abs(share - 1) < 1e-9);
  });
});
