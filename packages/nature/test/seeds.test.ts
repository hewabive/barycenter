import assert from "node:assert/strict";
import { test } from "node:test";
import { cloudOf } from "../src/cloud.ts";
import { bornStretchOf, emptyPlace, type Medium, type Place } from "../src/cores.ts";
import type { Dust } from "../src/dust.ts";
import { type Forming, formingOf, type Sown } from "../src/forming.ts";
import { solidsIn } from "../src/gathering.ts";
import { heaviestOf, holdingOf } from "../src/heaviest.ts";
import { type GasDisk, heightOf } from "../src/nebula.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, SUN_MASS, YEAR } from "../src/physics.ts";
import { FREEZING } from "../src/solids.ts";
import { HOURS, noHours, swarmOf } from "../src/swarm.ts";

const AU = ASTRONOMICAL_UNIT;
const LOREK = { heat: 150, cooling: 3 / 7, thinning: 15 / 14, bulk: 2000 };
const SHEET = 0.06;

interface Sheet {
  orbit: number;
  gas: number;
  solids(time: number): number;
  body: number;
  start: { mass: number; orbit: number; stirred?: number }[];
  sown?: Sown[];
  flux?: number;
  end: number;
  step?: number;
  wide?: number;
}

function fillOf(place: Place, orbit: number, { orbit: middle, gas, flux = 0 }: Sheet): Place {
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
    flux,
    stokes: flux > 0 ? 0.01 : 0,
    layer: 0,
  });
}

function grownIn(sheet: Sheet): Forming {
  const { orbit, solids, body, start, sown = [], end, step } = sheet;
  const spread = sheet.wide === undefined ? SHEET : 0.3;
  const [near, far] = [orbit * (1 - spread), orbit * (1 + spread)];
  const areaOf = (low: number, high: number) =>
    Math.PI * Math.max(0, Math.min(high, far) ** 2 - Math.max(low, near) ** 2);
  const dust = {
    far: sheet.wide ?? far,
    time: 0,
    books: { landed: 0, turned: 0, fallen: 0, beyond: 0, blown: 0, taken: 0 },
    advance: (until: number, stops: { share: number }[] = []) => {
      const passing = (sheet.flux ?? 0) * (until - dust.time);
      dust.time = until;
      dust.books.turned = solids(until) * areaOf(near, far);
      return stops.map(({ share }) => share * passing);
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
    outer: far,
    end,
    level: { held: 1, taken: [], advance: () => {} },
    readAt: (at: number, _: number, place: Place) => fillOf(place, at, sheet),
    flowAt: () => 0,
    afresh: () => disk,
  } as unknown as GasDisk;
  return formingOf(disk, SUN_MASS, cloudOf(1), {
    luck: 1,
    grinds: false,
    given: { start, sown, dust: dust as unknown as Dust, mediumOf },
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

test("the heaviest body follows the tapered law that Li and others 2019 read from their first run, for all the mass of its ring, and half of that mass lies under the body that stands for it", () => {
  const above = (mass: number) => mass ** -0.036 * Math.exp(-(mass ** 0.298));
  const stride = 1e-3;
  const under = (most: number) => {
    let sum = 0;
    for (let at = -30; at < Math.log(most); at += stride) {
      sum += stride * Math.exp(at) * above(Math.exp(at));
    }
    return sum - most * above(most);
  };
  const whole = under(1e9);
  for (const made of [1e2, 1e3, 1e4, 1e6]) {
    const most = Math.max(1, heaviestOf(7 * made, 7, 1) / 7);
    const half = under(holdingOf(7 * made, 7) / 7) / under(most);
    assert.ok(Math.abs(half - 0.5) < 0.005, `${made}: ${half}`);
  }
  assert.equal(holdingOf(0, 1), 0);
  assert.ok(holdingOf(1, 1) > 0.1 && holdingOf(1, 1) < 1);
  for (const made of [1000, 1e4, 1e6]) {
    for (const rarity of [0.1, Math.LN2, 2]) {
      const heaviest = heaviestOf(7 * made, 7, rarity) / 7;
      assert.ok(heaviest < made);
      const number = (made * above(heaviest)) / whole;
      assert.ok(Math.abs(number / rarity - 1) < 1e-4, `${made}, ${rarity}: ${number}`);
    }
  }
  assert.equal(heaviestOf(1, 1, 1e-6), 1);
  assert.equal(heaviestOf(0, 1, 1), 0);
});

test("a seed is as heavy as the law makes the heaviest of its ring, however its planetesimals came and however often it is asked", () => {
  const [orbit, body, end, rarity] = [20 * AU, 3.55e-5, 1e5 * YEAR, 0.4];
  const half = 5 * orbit * Math.cbrt((0.01 * EARTH_MASS) / (3 * SUN_MASS));
  const ring = Math.PI * ((orbit + half) ** 2 - (orbit - half) ** 2);
  const sheet = { orbit, gas: 1e-6, body, start: [], sown: [{ orbit, rarity }], end };
  const most = 0.1;
  const heaviest = heaviestOf(most * ring, body * EARTH_MASS, rarity);
  for (const step of [1, 0.5]) {
    for (const come of [(share: number) => share, (share: number) => (share < 0.6 ? 0.3 : 1)]) {
      const solids = (time: number) => most * come(Math.min(1, time / end));
      const { bodies, small } = grownIn({ ...sheet, solids, step });
      const [{ solids: mass, seeds, pieces, hours }] = [...bodies, ...small];
      assert.equal(seeds, 1);
      const taken = hours.flat().reduce((sum, hour) => sum + hour, 0);
      assert.ok(Math.abs(taken / (mass - pieces) - 1) < 1e-6, `${taken / (mass - pieces)}`);
      assert.ok(Math.abs(mass / heaviest - 1) < 1e-3, `${mass / heaviest}`);
    }
  }
});

test("where a ring makes a heavier body than its seed has grown to, the old seed lies down with its ice: solids and ice of every band close, and the record starts with the new one", () => {
  const [orbit, body, end] = [20 * AU, 3e-5, 1e6 * YEAR];
  const lots = [0.1, 0.35, 0.6, 0.85];
  const solids = (time: number) => 5 * lots.filter((lot) => time >= lot * end).length;
  const sheet = { orbit, gas: 20, body, start: [], end, solids, flux: (1e-6 * EARTH_MASS) / YEAR };
  const bandAt = (heat: number) => FREEZING.findIndex((freezing) => heat <= freezing);
  const [icy, dry] = [bandAt(LOREK.heat * 20 ** -LOREK.cooling), bandAt(200)];
  for (const step of [1, 0.5]) {
    const { bodies, small, belts, budget } = grownIn({
      ...sheet,
      sown: [{ orbit, rarity: 0.4 }],
      step,
    });
    assert.deepEqual([bodies.length, small.length], [1, 0]);
    const [{ gathered, growth }] = bodies;
    const inBand = (band: number) =>
      belts.reduce((sum, belt) => sum + belt.gathered[band], gathered[band]);
    const all = FREEZING.reduce((sum, _, band) => sum + inBand(band), 0);
    assert.ok(budget.pebbles > 1e-3 * EARTH_MASS, `${budget.pebbles / EARTH_MASS}`);
    const whole = budget.laid + budget.pebbles;
    assert.ok(Math.abs((all + budget.thrown) / whole - 1) < 1e-9, `${all / whole}`);
    assert.ok(budget.thrown < 0.01 * budget.pebbles, `${budget.thrown / budget.pebbles}`);
    for (const [band, came] of [
      [icy, budget.pebbles],
      [dry, budget.laid],
    ]) {
      const lost = came - inBand(band);
      assert.ok(lost > -1e-9 * came && lost <= budget.thrown * (1 + 1e-6), `${band}: ${lost}`);
    }
    assert.ok(gathered[icy] < 0.9 * budget.pebbles, "the old ones left ice in the ring");
    assert.ok(growth[0].time >= lots[3] * end, `${growth[0].time / end}`);
  }
});

test("a ring bears only the heaviest of what still lies in it: beside a core that eats it empty none is born, however much it has made, and one born before is not born again, and solids close", () => {
  const [orbit, body, end] = [0.3 * AU, 6.6e-6, 1e6 * YEAR];
  const solids = (time: number) => 10 * (1 + time / end);
  const eater = { mass: 10 * EARTH_MASS, orbit: 1.055 * orbit };
  for (const step of [1, 0.5]) {
    const [late, early, kept] = [
      { rarity: 4, start: [] },
      { rarity: 4, start: [eater] },
      { rarity: 0.4, start: [eater] },
    ].map(({ rarity, start }) => {
      const sown = [{ orbit: 0.95 * orbit, rarity }];
      const formed = grownIn({ orbit, gas: 1e-6, body, solids, start, sown, end, step });
      const { bodies, small, budget } = formed;
      assert.equal(bodies.length, start.length);
      const came = budget.laid + start.reduce((sum, { mass }) => sum + mass, 0);
      assert.ok(Math.abs(budget.held / came - 1) < 1e-13, `${budget.held / came}`);
      return small.map(({ growth: [first] }) => ({
        time: first.time / end,
        clumps: solidsIn(first) / (body * EARTH_MASS),
      }));
    });
    assert.ok(late.length === 1 && late[0].time > 0.3 && late[0].clumps >= 1, `${late[0]?.time}`);
    assert.deepEqual(early, []);
    assert.ok(kept.length === 1 && kept[0].time < 0.01, `${kept[0]?.time}`);
  }
});

test("a seed laid back is drawn anew once, as heavy as the law makes the heaviest of all its ring has made though cells of the ring are cut, and never lighter than it had grown: with pebbles it keeps what it ate, and solids close", () => {
  const [orbit, body, end, top] = [20 * AU, 1e-4, 3e5 * YEAR, 5];
  const half = 5 * orbit * Math.cbrt((0.01 * EARTH_MASS) / (3 * SUN_MASS));
  const ring = Math.PI * ((orbit + half) ** 2 - (orbit - half) ** 2);
  const solids = (time: number) => top * (0.8 + 0.2 * Math.min(1, time / end));
  const sheet = { orbit, gas: 20, body, solids, start: [], wide: 1e6 * AU };
  for (const rarity of [0.02, 0.4]) {
    for (const flux of [0, (1e-5 * EARTH_MASS) / YEAR]) {
      let last = 0;
      for (const until of [0.25, 0.5, 0.75, 1].map((share) => share * end)) {
        const formed = grownIn({ ...sheet, sown: [{ orbit, rarity }], flux, end: until });
        const { bodies, small, budget } = formed;
        const [{ solids: mass }] = [...bodies, ...small];
        const law = heaviestOf(solids(until) * ring, body * EARTH_MASS, rarity);
        const told = `${rarity} ${flux} ${until / end}: ${mass / law}`;
        assert.ok(flux > 0 ? mass > 1.05 * law : Math.abs(mass / law - 1) < 1e-3, told);
        assert.ok(mass > last, told);
        const came = budget.laid + budget.pebbles;
        assert.ok(Math.abs(budget.held / came - 1) < 1e-13, `${budget.held / came}`);
        last = mass;
      }
    }
  }
});

test("a body laid back among planetesimals gives them its mass, its bands and its hours, in a copy too, and is laid nowhere where none were made", () => {
  const [cloud, near, far] = [cloudOf(1), 4 * AU, 8 * AU];
  const areaOf = (low: number, high: number) =>
    Math.max(0, Math.min(high, far) ** 2 - Math.max(low, near) ** 2);
  const dust = {
    far: 20 * AU,
    time: 3 * HOURS.each,
    books: { turned: 1 },
    madeIn: (low: number, high: number) => {
      const mass = 100 * areaOf(low, high);
      return { mass, body: 1e20, water: 0, cold: 0, heat: 200 };
    },
  } as unknown as Dust;
  const swarm = swarmOf(dust, AU, SUN_MASS, cloud);
  swarm.takeIn();
  const { mass: whole, bands } = swarm.lying();
  const gathered = FREEZING.map((_, band) => (band + 1) * 1e-3 * whole);
  const hours = noHours();
  hours[2][1] = 0.5 * gathered[2];
  const laidBack = gathered.reduce((sum, mass) => sum + mass, 0);
  assert.equal(swarm.layBack(10 * AU, 12 * AU, gathered, hours), false);
  assert.equal(swarm.lying().mass, whole);
  assert.equal(swarm.layBack(5 * AU, 6 * AU, gathered, hours), true);
  for (const each of [swarm, swarm.copy()]) {
    const [given, rows] = [FREEZING.map(() => 0), noHours()];
    const taken = each.drain(4.5 * AU, 5.5 * AU, 0.7, given, { rows, share: 1 });
    const left = each.lying();
    assert.ok(Math.abs((left.mass + taken) / (whole + laidBack) - 1) < 1e-12);
    for (const [band, mass] of given.entries()) {
      const came = bands[band] + gathered[band];
      assert.ok(Math.abs((left.bands[band] + mass) / came - 1) < 1e-9, `${band}`);
    }
    const early = rows.reduce((sum, row) => sum + row[1], 0);
    assert.ok(early > 0 && early < 0.5 * gathered[2]);
    const all = rows.flat().reduce((sum, mass) => sum + mass, 0);
    assert.ok(Math.abs(all / taken - 1) < 1e-9);
    if (each === swarm) {
      const again = swarm.copy();
      again.drain(4 * AU, 8 * AU, 3, given);
      assert.deepEqual(swarm.lying(), left);
    }
  }
});
