import assert from "node:assert/strict";
import { test } from "node:test";
import {
  aroundOf,
  type Grown,
  movedOf,
  type Planet,
  scoresOf,
  sideOf,
  waterLineOf,
} from "../forming/aims.ts";
import { ASTRONOMICAL_UNIT } from "../src/physics.ts";

const DISKS = 120;
const EARTH: Planet = {
  mass: 1,
  orbit: 1,
  stretch: 0,
  size: 1,
  light: 1,
  water: 3e-4,
  fluid: false,
};
const VENUS: Planet = { ...EARTH, mass: 0.815, orbit: 0.723, size: 0.95, light: 1.91 };
const HOT: Planet = { ...EARTH, mass: 3, orbit: 0.05, size: 1.4, light: 400 };
const COLD: Planet = { ...EARTH, mass: 2, orbit: 6, size: 1.5, light: 0.03, water: 0.5 };

function grownWith(planetsOf: (seed: number) => Planet[]): Grown[] {
  return aroundOf(DISKS).map((around) => ({
    ...around,
    iron: 0,
    heat: 5780,
    planets: planetsOf(around.seed),
    paired: around.mates.map(({ orbit }, at) =>
      orbit > 32 * ASTRONOMICAL_UNIT ? planetsOf(around.seed) : at === 0 ? null : [],
    ),
  }));
}

const oursIn = (planets: Planet[], id: string) => {
  const { rows } = sideOf(grownWith(() => planets));
  return rows.find((row) => row.id === id)?.ours;
};

test("the zone of the aim holds the Earth and Mars and not Venus, and its line on water looks where it says", () => {
  assert.equal(oursIn([EARTH], "zone"), 1);
  assert.equal(oursIn([VENUS], "zone"), 0);
  assert.equal(oursIn([{ ...EARTH, orbit: 1.52, size: 0.53, light: 0.43 }], "zone"), 1);
  assert.equal(oursIn([{ ...EARTH, size: 1.6 }], "zone"), 0);
  const toldOf = (planets: Planet[]) => waterLineOf(grownWith(() => planets)).match(/\d+(?= %)/g);
  assert.deepEqual(toldOf([EARTH, VENUS, COLD]), ["0", "0"]);
  assert.deepEqual(toldOf([EARTH, { ...COLD, water: 0.001 }, COLD]), ["50", "0"]);
  assert.deepEqual(toldOf([EARTH, { ...VENUS, water: 0.2 }, COLD]), ["0", "50"]);
  assert.deepEqual(toldOf([{ ...EARTH, water: 0.2, fluid: true }, EARTH, COLD]), ["0", "0"]);
});

test("planets beside a companion are told over those of the same stars alone, and not told where no disk was cut", () => {
  assert.equal(oursIn([HOT, COLD], "pairs-32-100"), 1);
  assert.equal(oursIn([HOT, COLD], "pairs-10-32"), 0);
  assert.ok(Number.isNaN(oursIn([HOT, COLD], "pairs-3-10")));
  const mates = aroundOf(DISKS).flatMap((around) => around.mates);
  assert.equal(mates.length, 3 * 19);
  assert.ok(mates.every(({ stretch }) => stretch < 0.6));
});

test("two sides are judged by the rows both tell, with a scatter also where a draw tells none", () => {
  const grown = grownWith((seed) => (seed % 9 === 0 ? [HOT] : [COLD]));
  const lone = grown.map((one) => ({ ...one, paired: one.paired.map(() => null) }));
  const [side, base] = [sideOf(grown), sideOf(lone)];
  assert.equal(scoresOf(side).counted, scoresOf(base).counted + 2);
  assert.equal(scoresOf(side, base).counted, scoresOf(base, side).counted);
  assert.deepEqual(scoresOf(side, base).score, scoresOf(base, side).score);
  assert.ok(scoresOf(side).draws.every(({ miss }) => Number.isFinite(miss)));
});

test("the sheet of the aim gives its rows in the order of the aim, rocky planets in the zone first", () => {
  const ids = sideOf(grownWith(() => [EARTH, HOT])).rows.map(({ id }) => id);
  const starts = ["zone", "zone-red", "hsu-1-0.5", "mulders-m-f", "valley", "dressing", "hot"];
  const last = ["giants-300", "pairs-32-100", "grether-brown"];
  const places = [...starts, ...last].map((id) => ids.indexOf(id));
  assert.ok(places.every((place, at) => place >= 0 && (at === 0 || place > places[at - 1])));
});

test("a side of the aim set beside itself moves nowhere, and one that gains rocky planets in the zone is told nearer than its scatter", () => {
  const toldOf = (now: Grown[], base: Grown[]) => {
    const [side, past] = [sideOf(now), sideOf(base)];
    const moved = movedOf(side, past);
    return new Map(side.rows.map(({ id }, at) => [id, moved[at]]));
  };
  const few = grownWith((seed) => (seed % 6 === 0 ? [EARTH, HOT] : [HOT]));
  const more = grownWith((seed) => (seed % 2 === 0 ? [EARTH, HOT] : [HOT]));
  const hair = grownWith((seed) => (seed % 6 === 0 || seed === 1 ? [EARTH, HOT] : [HOT]));
  assert.deepEqual(
    [...toldOf(few, few).values()].filter(({ told }) => told !== "same"),
    [],
  );
  const gained = toldOf(more, few);
  assert.equal(gained.get("zone")?.told, "nearer");
  assert.equal(toldOf(few, more).get("zone")?.told, "farther");
  assert.equal(gained.get("hsu-1-0.5")?.told, "same");
  const { change, sigma, told } = toldOf(hair, few).get("zone") ?? { change: 0, sigma: 0 };
  assert.ok(change > 0 && change < 2 * sigma, `${change} within twice ${sigma}`);
  assert.equal(told, "");
});
