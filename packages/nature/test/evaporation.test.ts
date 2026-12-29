import assert from "node:assert/strict";
import { test } from "node:test";
import { airTakes, coolingOf, evaporationOf, groundLit, type Lower } from "../src/evaporation.ts";
import { DAY, RADIATION, SUN_HEAT } from "../src/physics.ts";
import { latentOf } from "../src/vapor.ts";

const under = (more: Partial<Lower> = {}): Lower => ({
  air: 1e5,
  weight: 0.029,
  warmth: 1005,
  pull: 10,
  hue: SUN_HEAT,
  carbon: 100,
  oxygen: 2.1e4,
  ...more,
});

const vaporHeat = (heat: number, lit: number, lower = under(), wind?: number) =>
  evaporationOf(heat, lit, lower, wind) * latentOf(heat);

test("the ground gives off as vapor what the balance of Pierrehumbert has it give under air of 240 and of 300 K", () => {
  const book = (heat: number, light: number) => {
    const lower = under({ carbon: 30 });
    const cloud = coolingOf(heat, lower) * RADIATION * heat ** 4 * (1 - 56 / 84);
    return vaporHeat(heat, light - cloud, lower, (5 * 0.0015) / 0.0014);
  };
  assert.ok(Math.abs(book(300, 200) / 125 - 1) < 0.02, `${book(300, 200)} W/m²`);
  assert.ok(Math.abs(book(240, 130) - 1.81) < 0.4, `${book(240, 130)} W/m²`);
});

test("a stronger pull or less carbon dioxide opens the air to the light of the ground, and more air closes it, as in the figure of Pierrehumbert", () => {
  for (const [more, share] of [
    [{}, 0.303],
    [{ pull: 100 }, 0.507],
    [{ pull: 1 }, 0.102],
    [{ air: 1e6 }, 0.094],
    [{ air: 1e4 }, 0.299],
  ] as const) {
    const read = coolingOf(280, under(more));
    assert.ok(Math.abs(read / share - 1) < 0.08, `${JSON.stringify(more)}: ${read} for ${share}`);
  }
  let before = 1;
  for (let heat = 200; heat <= 400; heat += 5) {
    const share = coolingOf(heat, under());
    assert.ok(share > 0 && share <= before, `${heat} K: ${share} after ${before}`);
    before = share;
  }
});

test("warmer air takes more of the light, more of that of a red star, and never all it is given twice", () => {
  let before = [0, 0];
  for (let heat = 200; heat <= 640; heat += 10) {
    const red = airTakes(heat, under({ hue: 3400 }));
    assert.ok(red[0] >= before[0] && red[1] >= before[1] && red[0] <= 1, `${heat} K: ${red}`);
    assert.ok(heat < 230 || red[0] > red[1], `${heat} K: ${red}`);
    const ground = groundLit(heat, 200, 300, under({ hue: 3400 }));
    assert.ok(ground >= 0 && ground < 200, `${heat} K: ${ground} W/m²`);
    before = red;
  }
});

test("open water gives more the more light, wind and warmth it has, and none without air or past the critical point", () => {
  const rate = (heat: number, lit: number, wind = 7.4) =>
    evaporationOf(heat, lit, under(), wind) * DAY;
  assert.ok(rate(288, 160) > 2 && rate(288, 160) < 4, `${rate(288, 160)} mm a day`);
  assert.ok(rate(288, 200) > rate(288, 160));
  assert.ok(rate(288, 160, 14.8) > rate(288, 160) && rate(288, 160) > rate(288, 160, 3.7));
  assert.ok(rate(298, 160) > rate(288, 160));
  assert.equal(evaporationOf(288, 160, under({ air: 0 })), 0);
  assert.equal(evaporationOf(650, 160, under()), 0);
  for (let heat = 150; heat < 647; heat += 7) {
    const given = rate(heat, 160);
    assert.ok(Number.isFinite(given) && given >= 0, `${heat} K: ${given}`);
  }
});
