import assert from "node:assert/strict";
import { test } from "node:test";
import { bulgeOf, flatOf } from "../src/interior.ts";
import { dwarfTurn, glowsOf, starAt, starOf } from "../src/kindling.ts";
import { lifeIn, settledIn, spanIn, wholeIn } from "../src/metals.ts";
import {
  ASTRONOMICAL_UNIT,
  DAY,
  endingOf,
  fastestOf,
  type Gain,
  GIGAYEAR,
  GRAVITY,
  JUPITER_MASS,
  lifeOf,
  SUN_MASS,
  SUN_RADIUS,
  starborn,
  starDawn,
  starHeat,
  starStages,
  starTurn,
  YEAR,
} from "../src/physics.ts";
import { createRandom } from "../src/random.ts";
import { withinOf } from "../src/stars.ts";
import { STAR_TRACKS } from "../src/tracks.ts";
import { sketchedNow } from "./systems.ts";

const near = (value: number, wanted: number, share: number) =>
  Math.abs(value / wanted - 1) <= share;
const between = (value: number, least: number, most: number) => value >= least && value <= most;

function aged(suns: number, age: number) {
  const within = withinOf({ ...lifeOf(suns * SUN_MASS, age), age });
  assert.ok(within !== null, `${suns} at ${age / GIGAYEAR}`);
  return within;
}

function swollen(suns: number, from: number, to: number, radius: number) {
  let [low, high] = [from, to];
  for (let halving = 0; halving < 60; halving++) {
    const middle = (low + high) / 2;
    if (lifeOf(suns * SUN_MASS, middle).radius < radius) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return aged(suns, high);
}

test("the Sun has its stirred shell, its centre and its moment of inertia", () => {
  const sun = aged(1, 4.57 * GIGAYEAR);
  assert.ok(near(sun.floor, 0.7133, 0.02), `floor ${sun.floor}`);
  assert.ok(near(sun.wrap, 0.02415, 0.15), `wrap ${sun.wrap}`);
  assert.ok(near(sun.heat, 1.5696e7, 0.03), `heat ${sun.heat}`);
  assert.ok(near(sun.dense, 1.527e5, 0.12), `dense ${sun.dense}`);
  assert.ok(between(sun.turning, 0.065, 0.074), `turning ${sun.turning}`);
  assert.ok(near(sun.love / 2, 0.0134, 0.25), `love ${sun.love}`);
  assert.equal(sun.spent, 0);
  assert.ok(sun.core < 0.01);
});

test("the turning Sun bulges and flattens as measured and as its Love number says", () => {
  const life = lifeOf(SUN_MASS, 4.57 * GIGAYEAR);
  const sun = {
    ...life,
    iron: 0,
    rock: 0,
    ice: 0,
    gas: 1,
    age: 4.57 * GIGAYEAR,
    day: 25.38 * DAY,
  };
  const turn = (((2 * Math.PI) / sun.day) ** 2 * sun.radius ** 3) / (GRAVITY * sun.mass);
  assert.ok(near(bulgeOf(sun) / sun.radius ** 2, 2.18e-7, 0.1), `J2 ${bulgeOf(sun)}`);
  const love = withinOf(sun)?.love ?? 0;
  assert.ok(near(flatOf(sun), ((1 + love) / 2) * turn, 1e-9), `flat ${flatOf(sun)}`);
  assert.ok(flatOf(sun) < 0.53 * turn);
});

test("a light star is stirred all the way down and a heavy one only at its heart", () => {
  const light = aged(0.2, 5 * GIGAYEAR);
  assert.deepEqual([light.wrap, light.floor, light.core], [1, 0, 0]);
  assert.ok(near(light.turning, 0.2046, 0.06), `turning ${light.turning}`);
  assert.ok(near(light.love / 2, 0.1433, 0.12), `love ${light.love}`);
  assert.ok(aged(0.3, 5 * GIGAYEAR).floor < 0.01);
  const half = aged(0.5, 5 * GIGAYEAR);
  assert.ok(between(half.floor, 0.5, 0.7) && between(half.wrap, 0.15, 0.35), `half ${half.floor}`);
  assert.ok(aged(0.4, 5 * GIGAYEAR).floor > 0.3, "a still core above 0.35 Suns");
  assert.ok(aged(1, 4.57 * GIGAYEAR).core < 0.01 && aged(1.5, GIGAYEAR).core > 0.05);
  let last = 0;
  for (const suns of [2, 5, 10, 20, 40]) {
    const star = aged(suns, 0.5 * starStages(suns * SUN_MASS)[0]);
    assert.ok(star.wrap < 1e-3 && star.floor > 0.99, `${suns} wrap ${star.wrap}`);
    assert.ok(star.core > last && star.core < 0.6, `${suns} core ${star.core}`);
    assert.ok(between(star.turning, 0.03, 0.065), `${suns} turning ${star.turning}`);
    last = star.core;
  }
});

test("a star not yet settled is stirred through and settles into its layers", () => {
  const dawn = starDawn(SUN_MASS);
  const young = aged(1, 1e-3 * GIGAYEAR);
  assert.ok(young.wrap > 0.95 && young.floor < 0.1, `wrap ${young.wrap}`);
  assert.ok(near(young.turning, 0.4469 ** 2, 0.03), `turning ${young.turning}`);
  assert.ok(near(young.love / 2, 10 ** -0.8631, 0.06), `love ${young.love}`);
  const older = aged(1, 1e-2 * GIGAYEAR);
  assert.ok(near(older.turning, 0.4227 ** 2, 0.05), `turning ${older.turning}`);
  assert.ok(older.heat > young.heat && older.dense > young.dense);
  const [before, after] = [aged(1, dawn * (1 - 1e-6)), aged(1, dawn * (1 + 1e-6))];
  assert.ok(near(before.turning, after.turning, 0.02), `${before.turning} ${after.turning}`);
  assert.ok(Math.abs(before.floor - after.floor) < 0.01);
});

test("a giant is a spent core under a deep stirred shell, as published models have it", () => {
  const [main, turned, climbed, relit, last] = starStages(SUN_MASS);
  const [before, after] = [aged(1, main * (1 - 1e-9)), aged(1, main * (1 + 1e-9))];
  assert.ok(near(before.turning, after.turning, 0.01) && near(before.wrap, after.wrap, 0.02));
  const ten = swollen(1, turned, climbed, 10 * SUN_RADIUS);
  assert.ok(near(ten.turning, 0.3362 ** 2, 0.1), `turning ${ten.turning}`);
  assert.ok(near(ten.love / 2, 10 ** -1.33, 0.2), `love ${ten.love}`);
  assert.ok(ten.wrap > 0.6 && ten.floor < 0.1 && between(ten.spent, 0.2, 0.3), `wrap ${ten.wrap}`);
  const tip = aged(1, climbed * (1 - 1e-6));
  assert.ok(near(tip.turning, 0.2498 ** 2, 0.1), `turning ${tip.turning}`);
  assert.ok(near(tip.wrap + tip.spent, 1, 0.02) && tip.floor < 0.01, `tip ${tip.wrap}`);
  const burning = aged(1, (climbed + relit) / 2);
  assert.ok(burning.heat > 1e8 && between(burning.spent, 0.45, 0.52), `heat ${burning.heat}`);
  assert.ok(burning.core > 0.02, "helium burns in a stirred core");
  const late = aged(1, relit + 0.9 * (last - relit));
  assert.ok(late.wrap > 0.4 && late.floor < 0.02 && late.spent > burning.spent);
  const heavy = aged(10, 0.5 * (starStages(10 * SUN_MASS)[3] + starStages(10 * SUN_MASS)[4]));
  assert.ok(heavy.wrap > 0.5 && heavy.floor < 0.05, `a red supergiant ${heavy.wrap}`);
});

test("what a star leaves is packed matter with its own moment of inertia", () => {
  const dwarf = aged(1, starStages(SUN_MASS)[4] + GIGAYEAR);
  assert.deepEqual([dwarf.wrap, dwarf.floor, dwarf.spent, dwarf.heat], [0, 1, 1, 0]);
  assert.ok(between(dwarf.turning, 0.4043 ** 2, 0.19), `turning ${dwarf.turning}`);
  assert.ok(between(dwarf.love / 2, 10 ** -1.075, 0.12), `love ${dwarf.love}`);
  const heavy = aged(6, starStages(6 * SUN_MASS)[4] + GIGAYEAR);
  assert.ok(heavy.turning < dwarf.turning && heavy.dense > dwarf.dense);
  const pulsar = aged(10, starStages(10 * SUN_MASS)[4] + GIGAYEAR);
  const tight = 1.3084 / 11.5;
  assert.ok(near(pulsar.turning, 0.237 * (1 + 4.2 * tight + 90 * tight ** 4), 0.01));
  assert.equal(pulsar.love, 2 * 0.0763);
  const hole = lifeOf(30 * SUN_MASS, starStages(30 * SUN_MASS)[4] + GIGAYEAR);
  assert.equal(withinOf({ ...hole, age: GIGAYEAR }), null);
});

const LUCKS = [0, 0.25, 0.5, 0.75, 1];
const GREAT = 3.2e47;

function paceAt(suns: number, metals: number, age: number, luck: number, gains: Gain[] = []) {
  const born = suns * SUN_MASS;
  const life = lifeIn(born, metals, age);
  const day = starTurn(born, age, life, luck, gains, endingOf(born), metals);
  return { life, day, share: (2 * Math.PI) / day / fastestOf(life.mass, life.radius) };
}

test("no star turns faster than holds it together, at any mass, metals, age, luck or gain", () => {
  for (const suns of [0.1, 0.3, 0.7, 1, 1.3, 1.7, 2, 3, 5, 8, 12, 20, 40, 60]) {
    for (const metals of [-2, -0.5, 0, 0.5]) {
      const whole = wholeIn(suns * SUN_MASS, metals);
      const main = spanIn(suns * SUN_MASS, metals);
      for (let step = 0; step < 40; step++) {
        const age =
          step < 25 ? main * 1.5 ** (step - 24) : main + ((step - 24) / 16) * (whole - main);
        for (const luck of LUCKS) {
          for (const at of [null, 0.5 * age, 0.999 * age]) {
            const gains = at === null ? [] : [{ at, spin: GREAT }];
            const { share } = paceAt(suns, metals, age, luck, gains);
            assert.ok(
              share <= 1 + 1e-9,
              `${suns} at ${age / GIGAYEAR}, ${metals}, ${luck}: ${share}`,
            );
          }
        }
      }
    }
  }
});

test("a merger leaves the same spin just before the end of the main sequence and just after it", () => {
  for (const suns of [3, 10, 40]) {
    const main = spanIn(suns * SUN_MASS, 0.21);
    const whole = wholeIn(suns * SUN_MASS, 0.21);
    for (const part of [0.01, 0.1, 0.3, 0.6, 0.9]) {
      const age = main + part * (whole - main);
      for (const luck of LUCKS) {
        const [early, late] = [main * (1 - 1e-4), main * (1 + 1e-4)].map(
          (at) => paceAt(suns, 0.21, age, luck, [{ at, spin: GREAT }]).day,
        );
        assert.ok(near(early, late, 0.03), `${suns} at ${part}: ${early / DAY} and ${late / DAY}`);
      }
    }
  }
});

const spinAt = (suns: number, metals: number, age: number, luck: number, gains: Gain[] = []) => {
  const { life, day } = paceAt(suns, metals, age, luck, gains);
  const star = { ...life, mass: suns * SUN_MASS, age, metals };
  const turning = withinOf(star)?.turning ?? 0;
  return (turning * life.mass * life.radius ** 2 * 2 * Math.PI) / day;
};

function shareOf(suns: number, metals: number, age: number) {
  const life = lifeIn(suns * SUN_MASS, metals, age);
  return withinOf({ ...life, mass: suns * SUN_MASS, age, metals })?.turning ?? 0;
}

test("a star nothing brakes keeps its angular momentum under its limit, and never has more by itself", () => {
  for (const suns of [3, 10, 20, 40]) {
    const { main, dawn } = settledIn(suns * SUN_MASS, 0);
    for (const luck of LUCKS) {
      const born = spinAt(suns, 0, dawn, luck);
      for (let step = 1; step <= 100; step++) {
        const age = dawn + (step / 100) * (main - dawn);
        const now = spinAt(suns, 0, age, luck);
        assert.ok(now <= born * (1 + 1e-9), `${suns} at ${step}, ${luck}: ${now / born}`);
        assert.ok(near(now, born, 1e-9) || paceAt(suns, 0, age, luck).share > 0.97);
      }
    }
  }
});

test("what a star sheds at its limit is gone at every later age, however many ages are read", () => {
  for (const suns of [5, 10, 20, 40]) {
    for (const metals of [-0.3, 0, 0.2]) {
      const { main, dawn } = settledIn(suns * SUN_MASS, metals);
      const whole = wholeIn(suns * SUN_MASS, metals);
      const ended = shareOf(suns, metals, main);
      for (const gains of [[], [{ at: (dawn + main) / 2, spin: GREAT }]]) {
        let least = Number.POSITIVE_INFINITY;
        for (let step = 1; step < 600; step++) {
          const part = step / 300;
          const age = part <= 1 ? dawn + part * (main - dawn) : main + (part - 1) * (whole - main);
          const { life, day } = paceAt(suns, metals, age, 0.25, gains);
          if (life.mass < suns * SUN_MASS || age <= (gains[0]?.at ?? 0)) {
            continue;
          }
          const own = shareOf(suns, metals, age);
          const now = ((age <= main ? own : Math.max(own, ended)) * life.radius ** 2) / day;
          assert.ok(now <= least * (1 + 1e-6), `${suns} ${metals} at ${part}: ${now / least}`);
          least = Math.min(least, now);
        }
      }
    }
  }
});

test("the day of a star at one moment hangs on nothing that comes after it", () => {
  for (const suns of [1, 2, 10, 40]) {
    const { main } = settledIn(suns * SUN_MASS, 0);
    const whole = wholeIn(suns * SUN_MASS, 0);
    const ages = [0.3 * main, 0.9 * main, main, main + 0.5 * (whole - main)];
    const gains = ages.map((at) => ({ at: at * (1 - 1e-6), spin: GREAT / 30 }));
    for (const [order, age] of ages.entries()) {
      const then = paceAt(suns, 0, age, 0.5, gains.slice(0, order + 1)).day;
      for (const later of ages.slice(order)) {
        paceAt(suns, 0, later, 0.5, gains);
        assert.equal(paceAt(suns, 0, age, 0.5, gains).day, then, `${suns} at ${order}`);
      }
    }
  }
});

test("the equator of a star of 3 to 9 Suns holds its speed or slows along the main sequence", () => {
  for (const suns of [3, 5, 7, 9]) {
    const { main, dawn } = settledIn(suns * SUN_MASS, 0);
    const speedAt = (part: number) => {
      const { life, day } = paceAt(suns, 0, dawn + part * (main - dawn), 0.75);
      return life.radius / day;
    };
    for (let part = 0.05; part <= 1; part += 0.05) {
      const share = speedAt(part) / speedAt(0);
      assert.ok(between(share, 0.75, 1.02), `${suns} at ${part}: ${share}`);
    }
  }
});

test("a giant cooler than 5000 K turns at under 10 km/s, as all but one in fifty measured do", () => {
  for (const suns of [1, 1.2, 1.5, 2, 2.5, 3]) {
    const main = spanIn(suns * SUN_MASS, 0);
    const whole = wholeIn(suns * SUN_MASS, 0);
    for (let part = 0.02; part < 1; part += 0.02) {
      const { life, day } = paceAt(suns, 0, main + part * (whole - main), 0.5);
      if (life.radius > 5 * SUN_RADIUS && starHeat(life.glow, life.radius) < 5000) {
        const speed = (2 * Math.PI * life.radius) / day;
        assert.ok(speed < 1e4, `${suns} at ${part}: ${speed}`);
      }
    }
  }
});

test("a brown dwarf shone at any age as one told at that age shines", () => {
  for (const jupiters of [40, 66, 75]) {
    for (const vigor of [0.1, 0.5, 0.9]) {
      const mass = jupiters * JUPITER_MASS;
      const past = glowsOf([{ ...starOf(mass, GIGAYEAR, createRandom(1)), vigor }]);
      for (let step = 0; step <= 160; step++) {
        const age = 1e6 * YEAR * 10 ** (step / 40);
        const share = past(age) / starAt(mass, age, vigor, 0.5).glow;
        const label = `${jupiters}, ${vigor} at ${age / YEAR}: ${share}`;
        assert.ok(Math.abs(share - 1) < 1e-3, label);
      }
    }
  }
});

test("no brown dwarf turns faster than holds it together, at any mass, age, luck or gain", () => {
  for (const jupiters of [13, 20, 40, 60, 78]) {
    for (let step = 0; step <= 40; step++) {
      const age = 1e5 * YEAR * 10 ** (step / 8);
      for (const luck of [0, 0.01, 0.1, 0.5, 0.9, 1]) {
        const { mass, radius, day } = starAt(jupiters * JUPITER_MASS, age, 0.5, luck);
        const gains = [{ at: 0.5 * age, spin: GREAT }];
        const swift = dwarfTurn(mass, age, luck, gains);
        const limit = (2 * Math.PI) / fastestOf(mass, radius);
        const label = `${jupiters} at ${age / YEAR}, ${luck}: ${day / DAY}`;
        assert.ok(day >= limit * (1 - 1e-9) && near(swift, limit, 1e-9), label);
      }
    }
  }
});

const dayAt = (jupiters: number, age: number, luck: number) =>
  starAt(jupiters * JUPITER_MASS, age, 0.5, luck).day / DAY;
const SLOWEST_FIELD = 0.42;

test("brown dwarfs turn as those of 4 and 8 million years and those of the field do", () => {
  const measured: [million: number, days: [number, number, number], apart: number][] = [
    [4, [0.24, 0.79, 2.8], 1.7],
    [8, [0.37, 1.1, 1.8], 3],
  ];
  for (const [million, days, apart] of measured) {
    const all = Array.from({ length: 560 }, (_, k) =>
      dayAt(21 + 2 * (k % 28), million * 1e6 * YEAR, (Math.floor(k / 28) + 0.5) / 20),
    ).sort((left, right) => left - right);
    for (const [index, own] of [all[56], all[280], all[504]].entries()) {
      const label = `${index} at ${million}: ${own} for ${days[index]}`;
      assert.ok(between(own / days[index], 1 / apart, apart), label);
    }
  }
  for (const jupiters of [13, 20, 40, 60]) {
    assert.ok(between(dayAt(jupiters, GIGAYEAR, 0.5), 0.1, 0.16), `${jupiters}`);
  }
  for (const jupiters of [20, 40, 60]) {
    assert.ok(dayAt(jupiters, GIGAYEAR, 0.9) < SLOWEST_FIELD, `${jupiters}`);
  }
});

test("the slowest tenth of the lightest brown dwarfs turn as fast as those of the field", {
  todo: "at 13 Jupiters it takes 0.425 days, as our gas is 2.5 percent wider at 586 K than Marley and others (2021) have it, with whose width it takes 0.404: issue #566, gas-bodies.md",
}, () => {
  const day = dayAt(13, GIGAYEAR, 0.9);
  assert.ok(day < SLOWEST_FIELD, `${day}`);
});

const equatorOf = (share: number) => 2 * Math.sin(Math.asin(Math.min(1, share)) / 3);

test("young stars of 2 to 15 Suns turn at the shares of their critical speed measured by mass", () => {
  const groups: [from: number, to: number, measured: number][] = [
    [2, 4, 0.37],
    [4, 8, 0.53],
    [8, 15, 0.84],
  ];
  const [masses, parts, lucks] = [8, 10, 20];
  for (const [from, to, measured] of groups) {
    let [slow, all] = [0, 0];
    for (let step = 0; step < masses * parts * lucks; step++) {
      const suns = from * (to / from) ** (((step % masses) + 0.5) / masses);
      const part = ((Math.floor(step / masses) % parts) + 0.5) / parts;
      const luck = (Math.floor(step / masses / parts) + 0.5) / lucks;
      const { main, dawn } = settledIn(suns * SUN_MASS, 0);
      const { life, share } = paceAt(suns, 0, Math.max(dawn, part * main), luck);
      if ((100 * GRAVITY * life.mass) / life.radius ** 2 > 10 ** 4.15) {
        const weight = suns ** -3.85;
        all += weight;
        slow += equatorOf(share) < 0.5 ? weight : 0;
      }
    }
    assert.ok(Math.abs(slow / all - measured) < 0.15, `${from} to ${to}: ${slow / all}`);
  }
});

test("stars of 2 to 3 Suns turn at the mean speeds measured along the main sequence", () => {
  const measured: [suns: number, rows: [part: number, speed: number][]][] = [
    [
      2,
      [
        [0.07, 147],
        [0.33, 179],
        [0.62, 188],
        [0.9, 176],
      ],
    ],
    [
      2.5,
      [
        [0.07, 182],
        [0.36, 231],
        [0.62, 195],
        [0.9, 167],
      ],
    ],
    [
      3,
      [
        [0.07, 249],
        [0.29, 290],
        [0.62, 229],
        [0.9, 192],
      ],
    ],
  ];
  for (const [suns, rows] of measured) {
    const { main } = settledIn(suns * SUN_MASS, 0);
    for (const [part, speed] of rows) {
      let own = 0;
      for (let luck = 0.0125; luck < 1; luck += 0.025) {
        const { life, day, share } = paceAt(suns, 0, part * main, luck);
        const wide = life.radius / (1 - equatorOf(share) ** 2 / 3);
        own += (0.025 * 2 * Math.PI * wide) / day / 1000;
      }
      assert.ok(near(own, speed, 0.25), `${suns} at ${part}: ${own} for ${speed}`);
    }
  }
});

test("past its main sequence no star has more angular momentum than it ended it with and took", () => {
  const spin = JUPITER_MASS * Math.sqrt(GRAVITY * SUN_MASS * 0.05 * ASTRONOMICAL_UNIT);
  for (const suns of [0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.7, 2, 3, 8]) {
    for (const metals of [-0.3, 0, 0.2]) {
      const { main } = settledIn(suns * SUN_MASS, metals);
      const whole = wholeIn(suns * SUN_MASS, metals);
      const ended = shareOf(suns, metals, main);
      for (const luck of LUCKS) {
        const born = spinAt(suns, metals, main, luck);
        for (let step = 1; step < 60; step++) {
          const age = main + (step / 60) * (whole - main);
          const at = main + 0.5 * (age - main);
          const share = Math.max(ended, shareOf(suns, metals, age));
          for (const gains of [[], [{ at, spin }]]) {
            const { life, day } = paceAt(suns, metals, age, luck, gains);
            const now = (2 * Math.PI * share * life.mass * life.radius ** 2) / day;
            const most = born + (gains.length > 0 ? spin : 0);
            const label = `${suns} ${metals} at ${step}, ${luck}: ${now / most}`;
            assert.ok(life.mass < suns * SUN_MASS || now <= most * (1 + 1e-6), label);
          }
        }
      }
    }
  }
});

const ENVELOPES: [suns: number, radii: number, nanohertz: number][] = [
  [1.21, 5.945, 86.4],
  [1.15, 5.431, 27.6],
  [1.37, 5.821, 50.2],
  [1.34, 5.122, 48.6],
  [1.71, 5.419, 74.3],
  [1.37, 6.307, 89.8],
  [1.15, 5.308, 117.8],
  [1.2, 5.759, 38.0],
  [1.44, 5.517, 103.8],
  [1.16, 5.558, 76.6],
  [1.2, 5.824, 17.3],
  [1.11, 5.246, 77.6],
  [1.33, 5.168, 61.5],
];

test("giants of 1.1 to 1.7 Suns turn slower than those measured, by less than four times in the middle", async (t) => {
  const ratios = ENVELOPES.map(([suns, radii, nanohertz]) => {
    const main = spanIn(suns * SUN_MASS, 0);
    let [low, high] = [main, starStages(suns * SUN_MASS)[2]];
    for (let halving = 0; halving < 50; halving++) {
      const middle = (low + high) / 2;
      const narrow = lifeOf(suns * SUN_MASS, middle).radius < radii * SUN_RADIUS;
      [low, high] = narrow ? [middle, high] : [low, middle];
    }
    const { life, day } = paceAt(suns, 0, high, 0.5);
    assert.ok(near(life.radius, radii * SUN_RADIUS, 1e-3), `${suns}: ${life.radius}`);
    return (day * nanohertz) / 1e9;
  });
  const middle = [...ratios].sort((left, right) => left - right)[6];
  assert.equal(ratios.length, 13);
  assert.ok(between(middle, 1, 4), `${middle}`);
  await t.test(
    "their day in the middle is within 1.5 times the measured one",
    { todo: "issue #550: stars of 1.1 to 1.4 Suns end their main sequence with too little spin" },
    () => assert.ok(between(middle, 1 / 1.5, 1.5), `${middle}`),
  );
});

test("the table of tracks is in order and every star of a made system can be read from it", () => {
  const { stars, embers } = STAR_TRACKS;
  const rising = (keys: number[]) =>
    keys.every((key, index) => index === 0 || key >= keys[index - 1]);
  assert.ok(rising(stars.map(({ suns }) => suns)) && rising(embers.map(([mass]) => mass)));
  for (const { suns, young, prime, late } of stars) {
    assert.ok(rising(young.map(([time]) => time)) && young[young.length - 1][0] === 0, `${suns}`);
    assert.ok(rising(prime.map(([time]) => time)) && prime[prime.length - 1][0] === 10000);
    assert.ok(late.length === 0 || late.length === 3, `${suns} late`);
    assert.ok(late.every((group) => group.length > 0 && rising(group.map(([time]) => time))));
  }
  let read = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const { bodies } = sketchedNow(seed, { star: null });
    for (const { name, physics } of bodies.filter((body) => starborn(body.physics))) {
      const within = withinOf(physics);
      if (within === null) {
        assert.ok(physics.radius < 1e5, `${seed} ${name} is no black hole`);
        continue;
      }
      read += 1;
      const { core, wrap, floor, spent, turning, love, heat, dense } = within;
      const label = `${seed} ${name} ${JSON.stringify(within)}`;
      assert.ok(
        [core, wrap, floor, spent].every((share) => between(share, 0, 1)),
        label,
      );
      assert.ok(between(turning, 1e-3, 0.45) && between(love, 1e-5, 0.4), label);
      assert.ok(heat >= 0 && dense >= 0 && Number.isFinite(heat + dense), label);
      assert.ok(flatOf(physics) >= 0 && bulgeOf(physics) >= 0, label);
    }
  }
  assert.ok(read > 80, `read ${read}`);
});
