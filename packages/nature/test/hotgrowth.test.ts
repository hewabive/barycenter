import assert from "node:assert/strict";
import { test } from "node:test";
import { SUN, sunOf } from "../forming/seen.ts";
import { ALUMINIUM, aliveAt } from "../src/aluminium.ts";
import { envelopeTrackOf } from "../src/envelope.ts";
import { formingOf } from "../src/forming.ts";
import type { Gathering } from "../src/gathering.ts";
import { SULFUR_EARTH, SULFUR_MOST } from "../src/heat.ts";
import { blowsOf, type Growing, hotOf, hotThrough, type Past, widthsOf } from "../src/hotgrowth.ts";
import {
  contentAt,
  iceWarmth,
  type Make,
  massOf,
  mixedJoules,
  mixedState,
  plainOf,
  THAWED,
} from "../src/melts.ts";
import { joulesIn, laidOut, started, wholeOf } from "../src/parting.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, GRAVITY, SUN_MASS, YEAR } from "../src/physics.ts";
import * as Real from "../src/real.ts";
import { FREEZING, solidsOf } from "../src/solids.ts";
import { conducted, topOf } from "../src/warming.ts";

const MILLION = 1e6 * YEAR;
const DRY: Make = { iron: 0.32, rock: 0.68, ice: 0 };
const MARTIAN: Make = { iron: 0.24, rock: 0.76, ice: 0 };
const ICY: Make = { iron: 0, rock: 0.5, ice: 0.5 };
const WET: Make = { iron: 0.32, rock: 0.63, ice: 0.05 };

const entryOf = (time: number, solids: number, pebbles = 0): Gathering => ({
  time,
  orbit: ASTRONOMICAL_UNIT,
  stretch: 0,
  pebbles: [solids * pebbles],
  boulders: [solids * (1 - pebbles)],
  stirred: 0,
  fresh: 0,
  gas: 0,
});

const grownOver = (mass: number, from: number, to: number, pebbles = 0): Past => ({
  growth: [
    entryOf(from * MILLION, Math.min(1e-3 * mass, EARTH_MASS / 100), pebbles),
    entryOf(to * MILLION, mass, pebbles),
  ],
  joinings: [],
});

const growingOf = (line: Past, make: Make, cold: number, gas = 0): Growing => ({
  line,
  gas: gas * MILLION,
  makes: [make],
  coldAt: () => cold,
});

const blowBy = ([heavy, light]: [number, number], make: Make) => {
  const width = widthsOf(make);
  const speed = Math.sqrt((2 * GRAVITY * (heavy + light)) / (width(heavy) + width(light)));
  return { mass: light, whole: heavy + light, speed, heat: 0 };
};

const struckAt = (
  time: number,
  masses: [number, number],
  make: Make,
  line: Past,
  joined: Past,
): Past => {
  const blow = blowBy(masses, make);
  return {
    ...line,
    marks: [{ time: time * MILLION, to: { orbit: ASTRONOMICAL_UNIT }, blow, joined }],
  };
};

const sunkIn = (body: ReturnType<typeof hotOf>) => body.core.mass / body.iron;
const partedIn = (body: ReturnType<typeof hotOf>) => body.sea.mass / body.ice;
const grown = (line: Past, make: Make, cold: number, age: number, finer = 1) =>
  hotOf(growingOf(line, make, cold), age * MILLION, widthsOf(make), finer);

const LATE = struckAt(
  60,
  [0.8 * EARTH_MASS, 0.2 * EARTH_MASS],
  DRY,
  grownOver(0.8 * EARTH_MASS, 0.1, 3),
  grownOver(0.2 * EARTH_MASS, 0.1, 3),
);

const JOINED: Past = {
  ...grownOver(0.8 * EARTH_MASS, 0.1, 3),
  joinings: [
    {
      time: 1.5 * MILLION,
      blow: blowBy([0.4 * EARTH_MASS, 0.2 * EARTH_MASS], DRY),
      joined: grownOver(0.2 * EARTH_MASS, 0.1, 1.2),
    },
  ],
};

test("the heat brought into a body is what it holds and what it gave off, and its mass is what it gathered", () => {
  const cases: [Past, Make, number][] = [
    [grownOver(2.6e20, 0, 1), DRY, 170],
    [grownOver(6.4e23, 5, 9.4), MARTIAN, 215],
    [grownOver(EARTH_MASS, 1, 30), DRY, 255],
    [grownOver(9.4e20, 3, 6), ICY, 168],
    [grownOver(EARTH_MASS, 0.1, 3), ICY, 100],
    [LATE, DRY, 255],
    [JOINED, DRY, 255],
  ];
  for (const [line, make, cold] of cases) {
    for (const finer of [1, 3]) {
      const body = grown(line, make, cold, 200, finer);
      const mass =
        line.growth[1].boulders[0] + blowsOf(line).reduce((sum, { blow }) => sum + blow.mass, 0);
      const off = (joulesIn(body) + body.lost) / body.brought - 1;
      assert.ok(Math.abs(off) < 1e-12, `heat of ${mass} kg off by ${off}`);
      assert.ok(Math.abs(wholeOf(body) / mass - 1) < 1e-12, `mass of ${mass} kg`);
      assert.ok(body.ice === 0 || partedIn(body) <= 1 + 1e-12);
      assert.ok(body.iron === 0 || sunkIn(body) <= 1 + 1e-12);
    }
  }
});

test("a body that goes on gathering between its blows is walked with all that fell on it up to the age it is read at: parting.md", () => {
  const [first, second, last] = [0.4, 0.6, 1.4].map((earths) => earths * EARTH_MASS);
  const growth = [entryOf(MILLION, first), entryOf(5 * MILLION, second), entryOf(4e9 * YEAR, last)];
  const lesser = 0.2 * EARTH_MASS;
  const joined = grownOver(lesser, 1, 30);
  const line = struckAt(60, [second, lesser], DRY, { growth, joinings: [] }, joined);
  for (const age of [40, 59, 61, 1000]) {
    const body = grown(line, DRY, 255, age);
    const swept = second + ((last - second) * (age - 5)) / (4000 - 5);
    const mass = swept + (age > 60 ? lesser : 0);
    assert.ok(Math.abs(wholeOf(body) / mass - 1) < 1e-9, `${age}: ${wholeOf(body) / mass}`);
    assert.ok(Math.abs((joulesIn(body) + body.lost) / body.brought - 1) < 1e-12, `${age}`);
  }
});

test("a small rocky body melts and lets its metal sink when it gathers while aluminium 26 is alive, and stays whole when it gathers later", () => {
  assert.ok(sunkIn(grown(grownOver(2.6e20, 0, 1), DRY, 170, 5)) > 0.8);
  assert.equal(sunkIn(grown(grownOver(2.6e20, 4, 5), DRY, 170, 10)), 0);
});

test("aluminium 26 melts the planetesimals that it melts in Hevey and Sanders 2006: from about 20 km at the first solids and 80 km 1.3 million years after them, and none born 2.2 after", () => {
  const dust: Make = { iron: 0.356, rock: 0.644, ice: 0 };
  const meltedAt = (born: number, radius: number) => {
    const mass = (4 / 3) * Math.PI * 3300 * (radius * 1000) ** 3;
    const laid = ALUMINIUM.begins / MILLION + born;
    const line = grownOver(mass, laid, laid + 1e-4, 1);
    const body = grown(line, dust, 250, laid + 6);
    return Math.max(...body.stones.map(({ spent }) => spent));
  };
  assert.equal(meltedAt(1e-3, 5), 0);
  assert.ok(meltedAt(1e-3, 30) > 0.2);
  assert.equal(meltedAt(1.3, 20), 0);
  assert.ok(meltedAt(1.3, 100) > 0.2);
  assert.equal(meltedAt(2.2, 500), 0);
});

test("planetesimals come as warm as aluminium 26 made them before they were gathered: molten when made in the first million years, cold when made after three, and none hotter than rock runs or ice thaws", () => {
  const mass = 1e21;
  const cold = 150;
  const madeAt = (made: number, make: Make) => {
    const { growth, ...line } = grownOver(mass, 5, 5.2);
    const weight = aliveAt(ALUMINIUM.begins + made * MILLION);
    const fresh = growth.map((entry) => ({ ...entry, fresh: entry.boulders[0] * weight }));
    const body = grown({ ...line, growth: fresh }, make, cold, 5.2);
    assert.ok(Math.abs((joulesIn(body) + body.lost) / body.brought - 1) < 1e-12);
    return body;
  };
  assert.ok(sunkIn(madeAt(0.3, DRY)) > 0.9);
  assert.ok(sunkIn(madeAt(1, DRY)) > 0.3);
  assert.equal(sunkIn(madeAt(3, DRY)), 0);
  assert.ok(partedIn(madeAt(1, ICY)) > 0.9);
  assert.equal(partedIn(madeAt(4, ICY)), 0);
  const [early, first] = [0.1, 0].map((made) => joulesIn(madeAt(made, DRY)));
  assert.ok(Math.abs(early / first - 1) < 1e-3, `${early} ${first}`);
});

test("the metal of a planet of rock follows its melt with no switch: a body on the edge is partly sunk, and a percent more mass moves it little", () => {
  const sunk = [1, 1.01].map((more) =>
    sunkIn(grown(grownOver(6.4e23 * more, 5, 9.4), MARTIAN, 215, 20)),
  );
  assert.ok(sunk[0] > 0.2 && sunk[0] < 0.9, `${sunk[0]}`);
  assert.ok(Math.abs(sunk[1] - sunk[0]) < 0.03, `${sunk}`);
  const [plain, fine] = [1, 8].map((finer) =>
    sunkIn(grown(grownOver(6.4e23, 5, 9.4), MARTIAN, 215, 20, finer)),
  );
  assert.ok(Math.abs(plain - fine) < 0.05, `${plain} ${fine}`);
});

test("metal with the sulfur of the cold sinks out of rock that is not molten yet, and metal without it stays: parting.md", () => {
  const make: Make = { iron: 0.2, rock: 0.8, ice: 0 };
  const line = grownOver(6e22, 2.4, 3.4, 1);
  const [rich, poor] = [SULFUR_MOST, SULFUR_EARTH].map((sulfur) =>
    hotOf({ ...growingOf(line, make, 200), sulfur }, 1500 * MILLION, widthsOf(make)),
  );
  assert.equal(sunkIn(poor), 0);
  assert.ok(sunkIn(rich) > 0.2, `${sunkIn(rich)}`);
});

test("small pieces leave Callisto mixed where they take 0.6 million years and end late, and part it where they come faster or sooner, or when Ganymede gathers so: parting.md", () => {
  const callisto: [number, Make, number] = [1.0757e23, { iron: 0, rock: 0.44, ice: 0.56 }, 100];
  const ganymede: [number, Make, number] = [1.4815e23, { iron: 0.06, rock: 0.49, ice: 0.45 }, 160];
  const left = ([mass, make, cold]: typeof callisto, span: number, end: number) =>
    partedIn(grown(grownOver(mass, end - span, end, 1), make, cold, end + 5));
  for (const span of [0.6, 1, 2]) {
    assert.ok(left(callisto, span, 6) < 0.1, `${span}: ${left(callisto, span, 6)}`);
  }
  assert.ok(left(callisto, 0.3, 8) > 0.9, `${left(callisto, 0.3, 8)}`);
  assert.ok(left(callisto, 1, 3.9) > 0.9, `${left(callisto, 1, 3.9)}`);
  assert.ok(left(ganymede, 0.6, 6) > 0.9, `${left(ganymede, 0.6, 6)}`);
});

test("a body half of ice and as small as Rhea stays mixed when no aluminium 26 is left, and one of an Earth parts whole", () => {
  assert.equal(partedIn(grown(grownOver(2.3e21, 5, 5.1), ICY, 90, 20)), 0);
  assert.ok(partedIn(grown(grownOver(EARTH_MASS, 0.1, 3), ICY, 100, 20)) > 0.999);
});

test("a body of rock and ice parts by half at one mass, whether its steps are plain or eight times finer", () => {
  const halfAt = (finer: number) => {
    let [low, high] = [1e22, 1e23];
    for (let turn = 0; turn < 8; turn++) {
      const middle = Math.sqrt(low * high);
      if (partedIn(grown(grownOver(middle, 5, 6), ICY, 120, 16, finer)) < 0.5) {
        low = middle;
      } else {
        high = middle;
      }
    }
    return low;
  };
  const [plain, fine] = [1, 8].map(halfAt);
  assert.ok(Math.abs(plain / fine - 1) < 0.1, `${plain} ${fine}`);
  assert.ok(plain > 1.5e22 && plain < 4e22, `${plain}`);
});

test("water freshly melted out of ice and rock freezes over them, and lets out as much heat in one long step as in sixteen: parting.md", () => {
  const mass = 6e22;
  const radius = widthsOf(ICY)(mass);
  const wet = mass / 100;
  const top = topOf({ mass, radius, wet, flow: 0, lit: 29, wrapped: false });
  const heats = [285, 285, 285, 285, 285, 285, 285, 280, 275, 260, 200, 100];
  const lostIn = (steps: number) => {
    const body = started(0);
    body.mixes = heats.map((heat) => {
      const make = { iron: 0, rock: mass / 24, ice: mass / 24 };
      return { ...make, joules: plainOf(make) * heat + make.ice * iceWarmth(heat), spent: 0 };
    });
    body.sea = { mass: wet, joules: wet * iceWarmth(265) };
    for (let step = 0; step < steps; step++) {
      conducted(body, laidOut(body, radius), radius, (77 * MILLION) / steps, top);
    }
    return body.lost;
  };
  const [plain, fine] = [1, 16].map(lostIn);
  assert.ok(Math.abs(plain / fine - 1) < 0.2, `${plain} ${fine}`);
});

test("a layer of rock and ice under a hot sea, from 10^-16 to a hundredth of a planet, ends a step between the coldest and the hottest about it, and all heat is found again: parting.md", () => {
  const mass = 3 * EARTH_MASS;
  const radius = widthsOf(DRY)(mass);
  const [rock, wet, hot] = [(0.6 * mass) / 6, 0.05 * mass, 7000];
  const top = topOf({ mass, radius, wet, flow: 0, lit: 870, wrapped: true });
  for (let level = -48; level <= -6; level++) {
    const share = Real.pow(10, level / 3);
    const body = started(0);
    const iron = 0.35 * mass;
    body.core = { mass: iron, joules: contentAt({ iron, rock: 0, ice: 0 }, 3000) };
    const shell = { iron: 0, rock, ice: 0, joules: plainOf({ iron: 0, rock, ice: 0 }) * 2700 };
    body.stones = Array.from({ length: 6 }, () => ({ ...shell, spent: 1 }));
    const make = { iron: 0.3 * share * mass, rock: 0.65 * share * mass, ice: 0.05 * share * mass };
    body.mixes = [{ ...make, joules: contentAt(make, hot + 300), spent: 0 }];
    body.sea = { mass: wet, joules: contentAt({ iron: 0, rock: 0, ice: wet }, hot) };
    const held = joulesIn(body);
    const layout = laidOut(body, radius);
    conducted(body, layout, radius, 0.02 * MILLION, top);
    const [{ shell: layer, melts }] = layout.mixes;
    const { heat } = mixedState(layer, melts, layer.joules);
    assert.ok(heat > 2700 && heat < hot + 300, `${share} of the planet: ${heat} K`);
    assert.ok(Math.abs((joulesIn(body) + body.lost) / held - 1) < 1e-12, `${share}`);
  }
});

test("layers of rock and ice that reach their thaw together under a sea end a step of 3 to 300,000 years between the coldest and the hottest about them, and all heat is found again: parting.md", () => {
  const mass = 7e22;
  const radius = widthsOf(ICY)(mass);
  const [wet, cold, warm] = [1.5e22, 270, 310];
  const top = topOf({ mass, radius, wet, flow: 450, lit: 98, wrapped: true });
  const mix = (ice: number) => ({ iron: 0.4 * ice, rock: 0.88 * ice, ice, joules: 0, spent: 0 });
  for (let level = -8; level <= 0; level++) {
    const ice = 2.5e22 * Real.pow(10, level / 4);
    for (const years of [3, 30, 300, 3e3, 3e4, 3e5]) {
      const body = started(0);
      const bare = { iron: 1e21, rock: 2.2e21, ice: 0 };
      body.stones = Array.from({ length: 8 }, () => ({
        ...bare,
        joules: plainOf(bare) * cold,
        spent: 0,
      }));
      body.mixes = [...Array.from({ length: 10 }, () => mix(ice / 40)), mix(ice), mix(2.5e21)];
      body.sea = { mass: wet, joules: contentAt({ iron: 0, rock: 0, ice: wet }, THAWED + 0.01) };
      const layout = laidOut(body, radius);
      for (const [at, { shell, melts }] of layout.mixes.entries()) {
        shell.joules = mixedJoules(shell, melts, at < 11 ? cold : warm);
      }
      const held = joulesIn(body);
      conducted(body, layout, radius, years * YEAR, top);
      const label = `${ice} kg of ice in ${years} years`;
      for (const { shell, melts } of layout.mixes) {
        const { heat } = mixedState(shell, melts, shell.joules);
        assert.ok(heat > cold - 0.01 && heat < warm, `${label}: ${heat} K`);
      }
      assert.ok(Math.abs((joulesIn(body) + body.lost) / held - 1) < 1e-12, label);
    }
  }
});

test("each layer of a hot planet that gathers most of itself late holds mass and a heat over zero at every step, though the last to fall be metal, rock or ice alone and 10^-16 to a hundredth of it: parting.md", () => {
  const ALONE: Make[] = [
    { iron: 1, rock: 0, ice: 0 },
    { iron: 0, rock: 1, ice: 0 },
    { iron: 0, rock: 0, ice: 1 },
  ];
  const mass = 3 * EARTH_MASS;
  const falling = (time: number, whole: number, last: number): Gathering => ({
    ...entryOf(time * MILLION, 0),
    pebbles: [whole, last],
    boulders: [0, 0],
  });
  let read = 0;
  for (const [first, last] of [WET, DRY].flatMap((one) => ALONE.map((two) => [one, two]))) {
    for (let level = -16; level <= -2; level++) {
      const lot = Real.pow(10, level) * mass;
      const growth = [
        falling(0.2, 0.01 * mass, 0),
        falling(1, 0.4 * mass, 0),
        falling(1.01, mass, 0),
        falling(1.5, mass, lot),
        falling(2, mass, lot),
      ];
      const line = { growth, joinings: [] };
      const growing = { ...growingOf(line, first, 900, 3), makes: [first, last] };
      const body = hotOf(growing, 5 * MILLION, widthsOf(DRY), 1, ({ core, sea, stones, mixes }) => {
        const pools = [core, sea].filter(({ mass, joules }) => mass !== 0 || joules !== 0);
        const layers = [...stones, ...mixes].map((shell) => ({ mass: massOf(shell), ...shell }));
        for (const { mass: held, joules } of [...layers, ...pools]) {
          const said = `${JSON.stringify([first, last])}, 10^${level}: ${held} kg, ${joules} J`;
          assert.ok(held > 0 && joules > 0 && joules < Number.POSITIVE_INFINITY, said);
          read++;
        }
      });
      assert.ok(Math.abs((joulesIn(body) + body.lost) / body.brought - 1) < 1e-12, `${level}`);
    }
  }
  assert.ok(read > 1000, `${read}`);
});

test("a planet that stood cooled and parted before its last blow is molten again by it, takes the core of the lesser whole, and cools once more", () => {
  const told: { time: number; heat: number; sunk: number }[] = [];
  const last = hotOf(growingOf(LATE, DRY, 255, 3), 300 * MILLION, widthsOf(DRY), 1, (body) => {
    told.push({
      time: body.time / MILLION,
      heat: joulesIn(body) / wholeOf(body),
      sunk: sunkIn(body),
    });
  });
  const before = told.findLast(({ time }) => time < 60);
  const after = told.find(({ time }) => time >= 60);
  assert.ok(before !== undefined && after !== undefined);
  assert.ok(before.sunk > 0.99 && after.sunk > 0.98, `${before.sunk} ${after.sunk}`);
  assert.ok(after.heat > 1.4 * before.heat, `${before.heat} ${after.heat}`);
  const end = joulesIn(last) / wholeOf(last);
  assert.ok(Math.abs(end / before.heat - 1) < 0.1, `${before.heat} ${end}`);
});

test("a body stands to the last bit where its walk ends there, though the walk goes on: parting.md", () => {
  const until = 4000 * MILLION;
  for (const [line, make] of [
    [LATE, DRY],
    [JOINED, DRY],
    [grownOver(9.4e20, 3, 6), ICY],
  ] as const) {
    const growing = growingOf(line, make, 200, 2);
    const whole: number[] = [];
    const last = hotOf(growing, until, widthsOf(make), 1, ({ time }) => whole.push(time));
    for (const age of [0, 0.05, 1.5, 2.9, 3, 59, 60, 60.0001, 700, 4000]) {
      const told: number[] = [];
      const { reach, stood } = hotThrough(
        growing,
        age * MILLION,
        until,
        widthsOf(make),
        ({ time }) => told.push(time),
      );
      reach(10 * MILLION);
      const ended = hotOf(growing, age * MILLION, widthsOf(make));
      assert.deepEqual(stood(), ended, `${age} million years`);
      reach(until);
      assert.deepEqual(told, whole);
    }
    assert.ok(last.time === until && whole.length > 40, `${whole.length} steps`);
  }
});

test("a body that joined another is, to the last bit, what it is walked anew, when its walk is kept for other ages, and none is taken for one in another light or of another make: parting.md", () => {
  const line = structuredClone(JOINED);
  for (const age of [70, 700, 4000]) {
    for (const [make, cold] of [
      [DRY, 200],
      [DRY, 900],
      [MARTIAN, 200],
    ] as const) {
      const anew = growingOf(line, make, cold, 2);
      const known = `${make.iron} ${make.rock} ${make.ice}`;
      for (const time of ["first", "again"]) {
        const kept = hotOf({ ...anew, known }, age * MILLION, widthsOf(make));
        const walked = hotOf(anew, age * MILLION, widthsOf(make));
        assert.deepEqual(kept, walked, `${age} million years at ${cold} K, asked ${time}`);
      }
    }
  }
  assert.ok(blowsOf(line).length > 0);
});

test("pebbles bring none of their fall inside and leave a body colder than planetesimals do, but under the gas of a disk they are laid on a hot ground", () => {
  const heatOf = (pebbles: number, gas: number) => {
    const line = grownOver(0.3 * EARTH_MASS, 5, 6, pebbles);
    return joulesIn(hotOf(growingOf(line, DRY, 250, gas), 6 * MILLION, widthsOf(DRY)));
  };
  assert.ok(heatOf(0, 0) > 2 * heatOf(1, 0), `${heatOf(0, 0)} ${heatOf(1, 0)}`);
  assert.ok(heatOf(1, 6) > 1.5 * heatOf(1, 0), `${heatOf(1, 6)} ${heatOf(1, 0)}`);
});

test("the ground under the gas of a disk is as hot as that of a solved envelope to a seventh, from 0.3 to 8 Earths", () => {
  const heat = 120;
  const orbit = 5 * ASTRONOMICAL_UNIT;
  const span = 0.5 * MILLION;
  for (const mass of [0.3, 1, 8].map((earths) => earths * EARTH_MASS)) {
    const coreAt = (time: number) => ({
      mass: (mass * time) / (2 * span),
      rate: mass / (2 * span),
    });
    const { nodes } = envelopeTrackOf({
      star: SUN_MASS,
      orbit,
      icy: true,
      start: span,
      end: 2 * span,
      core: coreAt,
      nebula: () => ({ heat, surface: 1500, height: 0.05 * orbit }),
    });
    const { core, heat: solved } = nodes[nodes.length - 1];
    const radius = widthsOf({ iron: 0.15, rock: 0.35, ice: 0.5 })(core);
    const flow = (GRAVITY * core * coreAt(span).rate) / (4 * Math.PI * Real.pow(radius, 3));
    const { ground } = topOf({ mass: core, radius, wet: 0, flow, lit: heat, wrapped: true });
    assert.ok(Math.abs(ground / solved - 1) < 1 / 7, `${core / EARTH_MASS} ${ground} ${solved}`);
  }
});

test("a moon of ice and rock gathered in a hundred thousand years, whose steam cannot shine away what falls, holds no more heat than fell", () => {
  const mass = 1.35e23;
  const body = grown(grownOver(mass, 5, 5.1), ICY, 90, 5.1);
  const fell = (0.6 * GRAVITY * mass) / widthsOf(ICY)(mass);
  assert.ok(body.ground > 1000, `${body.ground}`);
  assert.ok(joulesIn(body) / mass < fell + 2e5, `${joulesIn(body) / mass} ${fell}`);
});

test("each core of a disk is walked with the solids of its record, whole and by its parts", () => {
  const { cloud, gas } = sunOf(3802, SUN);
  const made = formingOf(gas, SUN.mass, cloud, { luck: 1 });
  const makes = FREEZING.map((heat) => {
    const { iron, rock, water, ice } = solidsOf(cloud, heat);
    return { iron, rock, ice: water + ice };
  });
  const coldAt = (orbit: number) => 280 / Math.sqrt(orbit / ASTRONOMICAL_UNIT);
  for (const { growth, joinings, solids } of made.bodies) {
    const growing = { line: { growth, joinings }, gas: made.end, makes, coldAt };
    const body = hotOf(growing, made.end, widthsOf(DRY));
    assert.ok(Math.abs(wholeOf(body) / solids - 1) < 1e-9, `${wholeOf(body)} ${solids}`);
    assert.ok(Math.abs((joulesIn(body) + body.lost) / body.brought - 1) < 1e-12);
  }
});
