import assert from "node:assert/strict";
import { test } from "node:test";
import { audits } from "../src/books.ts";
import type { Hoard } from "../src/carbon.ts";
import { classOf } from "../src/index.ts";
import { GIGAYEAR } from "../src/physics.ts";
import {
  agreedWithin,
  type Echo,
  headedFrom,
  reopenedBy,
  type Sought,
  soughtBy,
} from "../src/pool.ts";
import { probeOf } from "../src/probe.ts";
import { MISSES } from "../src/solve.ts";
import { GASES, type Physics } from "../src/types.ts";

const warmSeas = new Map<string, { kind: string; living: boolean; oxygen: number }[]>();
const warmSeasAt = (water: number, age: number) => {
  const key = `${water} ${age}`;
  const seas =
    warmSeas.get(key) ??
    [1, 2, 4].map((detail) => {
      const body = probeOf({
        suns: 0.0898,
        age,
        light: 0.373,
        earths: 1.039,
        water,
        tied: true,
        seed: 11,
        detail,
      });
      const oxygen = body.air * body.gases[GASES.indexOf("oxygen")];
      return { kind: classOf(body), living: (body.biota?.since ?? null) !== null, oxygen };
    });
  warmSeas.set(key, seas);
  return seas;
};

const OXYGEN_PARTED =
  "its oxygen stands at 32.9, 35.6 and 37.3 bar at detail 1, 2 and 4: steps near 4 billion years find no balance over the snow of its night side, and one at detail 1 lets 5.8 percent of its oxygen flee: issue #798, carbon.md";

for (const [water, todo] of [
  [5.5e-3, undefined],
  [5.2e-3, OXYGEN_PARTED],
  [5e-3, undefined],
] as const) {
  test(`a warm sea under the oxygen of its lost steam is alike at detail 1, 2 and 4 with ${water} of water: its class, its life and, within 5 percent, its oxygen`, {
    todo,
  }, async (t) => {
    const told = warmSeasAt(water, 7.6 * GIGAYEAR);
    const said = told.map(({ kind, oxygen }) => `${kind} ${oxygen} Pa`).join(", ");
    const oxygens = told.map(({ oxygen }) => oxygen);
    for (const { living } of told) {
      assert.ok(living === told[0].living, said);
    }
    assert.ok(Math.max(...oxygens) < 1.05 * Math.min(...oxygens) + 100, said);
    await t.test("its class", () => {
      for (const { kind } of told) {
        assert.ok(kind === told[0].kind, said);
      }
    });
  });
}

test("a warm sea under the oxygen of its lost steam is alike at detail 1, 2 and 4: its life in each of eight near ones, its class in all but one and, within 5 percent, its oxygen in the middle of them", async (t) => {
  const family = [5.2e-3, 5e-3].flatMap((water) =>
    [2.3788e17, 7.6 * GIGAYEAR, 2.4092e17, 2.4168e17].map((age) => ({ water, age })),
  );
  const told = family.map(({ water, age }) => {
    const seas = warmSeasAt(water, age);
    const oxygens = seas.map(({ oxygen }) => oxygen);
    return {
      said: `${water} at ${age} s: ${seas.map(({ kind, oxygen }) => `${kind} ${oxygen} Pa`).join(", ")}`,
      over: (Math.max(...oxygens) - 100) / Math.min(...oxygens),
      living: new Set(seas.map(({ living }) => living)).size,
      kinds: new Set(seas.map(({ kind }) => kind)).size,
    };
  });
  const said = told.map((one) => one.said).join("; ");
  assert.ok(
    told.every(({ living }) => living === 1),
    said,
  );
  const overs = told.map(({ over }) => over).sort((one, other) => one - other);
  assert.ok((overs[3] + overs[4]) / 2 < 1.05, said);
  await t.test("their class in all but one", () =>
    assert.ok(told.filter(({ kinds }) => kinds > 1).length <= 1, said),
  );
});

test("ground whose lid its steam has melted away cools with that steam at detail 1, 2 and 4 as at 8, within a thirtieth of its heat", () => {
  const cooledAt = (detail: number) => {
    const { vent } = probeOf({
      suns: 0.0898,
      age: 0.25 * GIGAYEAR,
      light: 0.373,
      earths: 1.039,
      water: 5e-3,
      tied: true,
      living: () => null,
      detail,
    });
    const past = vent?.past ?? [];
    const melted = past.some(({ since, heat }) => since < 0.1 * GIGAYEAR && heat > 1800);
    assert.ok(melted, `no molten ground at detail ${detail}`);
    return past.filter(({ since }) => since > 0.13 * GIGAYEAR && since < 0.18 * GIGAYEAR);
  };
  const fine = cooledAt(8);
  for (const detail of [1, 2, 4]) {
    const read = cooledAt(detail);
    assert.ok(read.length > 1, `${read.length} steps at detail ${detail}`);
    for (const { since, heat } of read) {
      const same = fine.find((step) => Math.abs(step.since / since - 1) < 1e-6);
      const told = `${heat} K at detail ${detail} after ${since / GIGAYEAR} billion years, ${same?.heat} at 8`;
      assert.ok(same !== undefined && Math.abs(heat / same.heat - 1) < 1 / 30, told);
    }
  }
});

const strippedReads = new Map<number, Physics>();

function strippedAt(detail: number): Physics {
  const known =
    strippedReads.get(detail) ??
    probeOf({
      suns: 0.8,
      age: 0.05 * GIGAYEAR,
      light: 0.8,
      earths: 0.7,
      water: 1e-3,
      living: () => null,
      detail,
    });
  strippedReads.set(detail, known);
  return known;
}

function strippedAlike(detail: number) {
  const fine = strippedAt(8);
  assert.ok(fine.air > 1e4, `${fine.air} Pa`);
  const { air, heat } = strippedAt(detail);
  const told = `${air} Pa and ${heat} K at detail ${detail}, ${fine.air} Pa and ${fine.heat} K at 8`;
  assert.ok(Math.abs(air / fine.air - 1) < 0.2, told);
  assert.ok(Math.abs(heat / fine.heat - 1) < 0.01, told);
}

test("a young world whose land draws its carbon down as hard light strips its air holds the same air at detail 1, 2 and 4 as at 8, within a fifth, and its heat within 1 %", () => {
  for (const detail of [1, 2, 4]) {
    strippedAlike(detail);
  }
});

test("rounds that head for the heat a sea settles at end within a degree of the first on their way, pass on where there is none, take no jump for one, do not creep where one side stands and start again where the first answer no longer holds", () => {
  const settledBy = (gives: (read: number) => number, from: number) => {
    let now: Echo = { read: from, gave: gives(from) };
    let sought: Sought | null = null;
    for (let round = 1; round <= 12; round++) {
      if (agreedWithin(now, sought, 1)) {
        return { heat: now.read, round };
      }
      sought = reopenedBy(now, sought, 1);
      const read = headedFrom(now, sought);
      sought = soughtBy(now, sought);
      now = { read, gave: gives(read) };
    }
    return { heat: Number.NaN, round: 13 };
  };
  for (const back of [-3, -0.8, 0, 0.5, 0.8, 0.95]) {
    const { heat, round } = settledBy((read) => 290 + back * (read - 290), 305);
    assert.ok(Math.abs(heat - 290) <= 1 && round <= 6, `${back}: ${heat} K in ${round} rounds`);
  }
  const standing = (read: number) => read - ((read - 280) * (read - 300) * (read - 315)) / 5000;
  for (const [from, stands] of [
    [340, 315],
    [303, 315],
    [297, 280],
    [265, 280],
  ]) {
    const { heat, round } = settledBy(standing, from);
    assert.ok(Math.abs(heat - stands) <= 1, `from ${from}: ${heat} K in ${round} rounds`);
  }
  const sliding = (read: number) => (read > 275 ? read - 0.3 - ((read - 299) / 25) ** 2 : 273.15);
  const slid = settledBy(sliding, 310);
  assert.ok(slid.heat < 275, `${slid.heat} K in ${slid.round} rounds`);
  for (const over of [2, 21, 60]) {
    const { heat, round } = settledBy((read) => (read > 280 ? 280 : 280 + over), 280);
    assert.ok(heat <= 281 && round <= 9, `${over} K over: ${heat} K in ${round} rounds`);
  }
  const jumping = (read: number) => (read > 300 ? 290 : 310);
  const jumped = settledBy(jumping, 340);
  assert.ok(Number.isNaN(jumped.heat), `${jumped.heat} K in ${jumped.round} rounds`);
  for (const [first, back] of [
    [-0.7, 0.1],
    [-1.4, 0.8],
    [6, -0.5],
  ]) {
    const stands = first < 0 ? 376 : 355;
    let asked = 0;
    const { heat, round } = settledBy((read) => {
      asked += 1;
      return asked === 1 ? read + first : stands + back * (read - stands);
    }, 365.8);
    assert.ok(Math.abs(heat - stands) <= 1, `${first}: ${heat} K in ${round} rounds`);
  }
});

test("the rounds of a step meet on frozen worlds whose land sheds next to nothing, whatever part of it each round sheds", () => {
  for (const light of [0.2, 0.26]) {
    const body = probeOf({
      suns: 0.74,
      age: 4.567 * GIGAYEAR,
      light,
      earths: 0.25,
      water: 1.4e-4,
      carbon: 10,
      vigor: 0.5,
      stretch: 0.06,
      lean: 0.96,
    });
    assert.ok(body.heat < 200, `${light}: ${body.heat} K`);
    assert.ok(!body[MISSES]?.has("rounds"), `${light}: ${[...(body[MISSES] ?? [])]}`);
  }
});

test("the rounds of a step meet on small worlds held to a red star that cool from steam to an open sea within it", () => {
  for (const [light, water, carbon] of [
    [0.3, 5e-4, 1],
    [0.28, 7e-4, 0.5],
  ]) {
    const body = probeOf({
      suns: 0.46,
      age: 0.4 * GIGAYEAR,
      light,
      earths: 0.1334,
      water,
      carbon,
      vigor: 0.6,
      iron: 0.377,
      stretch: 0.02,
      lean: 0.15,
      tied: true,
    });
    assert.ok(!body[MISSES]?.has("rounds"), `${light}: ${[...(body[MISSES] ?? [])]}`);
  }
});

test("nine small cold worlds whose frozen sea shares its carbon between rock and hard light keep as much in their rock at detail 2 and 4 as at 8, within an eighth", async (t) => {
  const rockAt = (light: number, carbon: number, detail: number) => {
    const hoards: Hoard[] = [];
    const audit = (hoard: Hoard) => hoards.push(hoard);
    audits.push(audit);
    try {
      probeOf({
        suns: 0.8,
        age: 1.5 * GIGAYEAR,
        light,
        earths: 0.24,
        water: 8e-4,
        carbon,
        seed: 17,
        dimmed: { from: 0.09 * GIGAYEAR, to: 0.162 * GIGAYEAR, share: 0.45 },
        living: () => null,
        detail,
      });
    } finally {
      audits.splice(audits.indexOf(audit), 1);
    }
    const { mantle, crust, store } = hoards[hoards.length - 1];
    return mantle + crust + store;
  };
  const sharesUnder = (lights: number[]) => {
    const worlds = lights.flatMap((light) =>
      [0.034, 0.039, 0.045].map((carbon) => ({ light, carbon, fine: rockAt(light, carbon, 8) })),
    );
    return [2, 4].map((detail) =>
      worlds.map(({ light, carbon, fine }) => rockAt(light, carbon, detail) / fine),
    );
  };
  const shares = sharesUnder([0.48, 0.49, 0.5]);
  const within = (share: number) => Math.abs(share - 1) < 1 / 8;
  await t.test("in the middle of the nine", () => {
    const middles = shares.map((nine) => nine.toSorted((low, high) => low - high)[4]);
    assert.ok(middles.every(within), `${middles} at detail 2 and 4`);
  });
  await t.test("in each of them", () => assert.ok(shares.flat().every(within), `${shares}`));
  await t.test("in each of three under a hundredth more light", () => {
    const warmer = sharesUnder([0.505]);
    assert.ok(warmer.flat().every(within), `${warmer}`);
  });
});
