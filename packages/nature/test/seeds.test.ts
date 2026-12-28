import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf } from "../src/cloud.ts";
import { bornStretchOf, emptyPlace, type Medium, type Place } from "../src/cores.ts";
import type { Dust } from "../src/dust.ts";
import { type Forming, formingOf } from "../src/forming.ts";
import { solidsIn } from "../src/gathering.ts";
import { type GasDisk, heightOf } from "../src/nebula.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, SUN_MASS, YEAR } from "../src/physics.ts";

const AU = ASTRONOMICAL_UNIT;
const LOREK = { heat: 150, cooling: 3 / 7, thinning: 15 / 14, bulk: 2000 };
const SHEET = 0.06;

interface Sheet {
  orbit: number;
  gas: number;
  solids(time: number): number;
  body: number;
  start: { mass: number; orbit: number; stirred?: number }[];
  end: number;
  step?: number;
}

function fillOf(place: Place, orbit: number, { orbit: middle, gas }: Sheet): Place {
  const heat = LOREK.heat * (orbit / AU) ** -LOREK.cooling;
  return Object.assign(place, {
    heat,
    heatFall: LOREK.cooling,
    surface: gas * (orbit / middle) ** -LOREK.thinning,
    surfaceFall: LOREK.thinning,
    height: heightOf(heat, orbit, SUN_MASS),
    opacity: 1e9,
    bulk: LOREK.bulk,
    size: 0,
    solids: 0,
    flux: 0,
    stokes: 0,
    layer: 0,
  });
}

function grownIn(sheet: Sheet): Forming {
  const { orbit, solids, body, start, end, step } = sheet;
  const [near, far] = [orbit * (1 - SHEET), orbit * (1 + SHEET)];
  const areaOf = (low: number, high: number) =>
    Math.PI * Math.max(0, Math.min(high, far) ** 2 - Math.max(low, near) ** 2);
  const dust = {
    far,
    time: 0,
    books: { landed: 0, turned: 0, fallen: 0, beyond: 0, blown: 0, taken: 0 },
    advance: (until: number, stops: unknown[] = []) => {
      dust.time = until;
      dust.books.turned = solids(until) * areaOf(near, far);
      return stops.map(() => 0);
    },
    held: () => 0,
    solidAt: () => 0,
    madeIn: (low: number, high: number) => {
      const mass = solids(dust.time) * areaOf(low, high);
      return { mass, body: body * EARTH_MASS, water: 0, cold: 0, heat: 150 };
    },
  };
  const mediumOf = (): Medium => ({
    star: SUN_MASS,
    end,
    viscosity: 1e-4,
    flow: 1,
    turbulence: 1e-9,
    bare: true,
    torqueAt: () => ({ lindblad: 0, corotation: 0 }),
    fill: (place, at) => fillOf(place, at, sheet),
  });
  const disk = {
    inner: near,
    rim: far,
    end,
    level: { held: 1, taken: [], advance: () => {} },
    readAt: (at: number, _: number, place: Place) => fillOf(place, at, sheet),
    flowAt: () => 0,
    afresh: () => disk,
  } as unknown as GasDisk;
  return formingOf(disk, SUN_MASS, cloudOf(1), {
    luck: 1,
    given: { start, dust: dust as unknown as Dust, mediumOf },
    ...(step === undefined ? {} : { stepShare: step }),
  });
}

const PRINTED = [
  { orbit: 5, gas: 1506, solids: 153, body: 3.73e-6, first: 1.26e-3, after: 1.97e-3 },
  { orbit: 10, gas: 677, solids: 67.8, body: 1.21e-5, first: 3.86e-3, after: 4.51e-3 },
  { orbit: 25, gas: 217, solids: 20.3, body: 5.09e-5, first: 1.42e-2, after: 1.47e-2 },
];

test("the heaviest of planetesimals born calm gains in ten thousand years what figure 4 of Lorek and Johansen 2022 shows from 5 to 25 AU, within a factor of 2", () => {
  for (const { orbit, gas, solids, body, first, after } of PRINTED) {
    const sheet = {
      orbit: orbit * AU,
      gas,
      solids: () => solids,
      body,
      start: [],
      end: 1e4 * YEAR,
    };
    const stirred = bornStretchOf(fillOf(emptyPlace(), orbit * AU, sheet));
    const start = [{ mass: first * EARTH_MASS, orbit: orbit * AU, stirred }];
    const { bodies, small } = grownIn({ ...sheet, start });
    const [{ growth }] = [...bodies, ...small];
    const last = growth.at(-1) ?? assert.fail();
    const gained = solidsIn(last) / EARTH_MASS - first;
    const ratio = gained / (after - first);
    assert.ok(ratio > 0.5 && ratio < 2, `${orbit} AU: ${ratio}`);
  }
});

test("planetesimals made beside a seed are born calm and calm those it has stirred by their share of the mass", () => {
  const sheet = { orbit: 10 * AU, gas: 677, body: 1.21e-5, end: 2e4 * YEAR };
  const start = [{ mass: 0.01 * EARTH_MASS, orbit: 10 * AU }];
  const born = bornStretchOf(fillOf(emptyPlace(), 10 * AU, { ...sheet, start, solids: () => 10 }));
  const squareOf = (solids: Sheet["solids"], step: number) => {
    const { bodies, small } = grownIn({ ...sheet, solids, start, step });
    return [...bodies, ...small][0].stirred[0];
  };
  for (const step of [1, 0.5]) {
    const alone = squareOf(() => 10, step);
    assert.ok(alone > 4 * born ** 2);
    const joined = squareOf((time) => (time < sheet.end ? 10 : 40), step);
    const mixed = alone / 4 + (3 / 4) * born ** 2;
    assert.ok(Math.abs(joined / mixed - 1) < 0.01, `${joined / mixed}`);
  }
});
