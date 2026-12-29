import assert from "node:assert/strict";
import { test } from "node:test";
import { audits } from "../src/books.ts";
import {
  CARBONATE_WEATHERING,
  EARTH_LAND,
  facesOf,
  type Hoard,
  LAND_WEATHERING,
  OXIDATIVE,
  organicBack,
  organicHeated,
  organicPaceOf,
  organicStaying,
} from "../src/carbon.ts";
import { SOLID_YEARS } from "../src/disks.ts";
import { hardOf, ionizingOf, shiningGlare, windOf } from "../src/glare.ts";
import { kindled } from "../src/kindling.ts";
import {
  anoxiaOf,
  breathingOf,
  CALCIUM_PHOSPHORUS,
  CARBON_PER_PHOSPHORUS,
  floorPhosphorusOf,
  IRON_PHOSPHORUS,
  ironInputOf,
  ironPhosphorusOf,
  livedOf,
  MAKING_NOW,
  MARINE_BURIAL,
  marineBuriedOf,
  OXIC_LEAST,
  OXIC_NOW,
  OXYGEN_NOW,
  omegaOf,
  PHOSPHORUS_NOW,
  phosphateOf,
  phosphorusOf,
  productionOf,
} from "../src/life.ts";
import { lotOf } from "../src/lots.ts";
import { BURIED, methaneEaten, methaneHeld } from "../src/methane.ts";
import {
  ASTRONOMICAL_UNIT,
  BAR,
  EARTH_AIR,
  EARTH_FACE,
  EARTH_LIGHT,
  EARTH_MASS,
  EARTH_MELT,
  EARTH_RADIUS,
  GIGAYEAR,
  gravityOf,
  lifeOf,
  SUN_HEAT,
  SUN_MASS,
  starDawn,
  starHeat,
  YEAR,
} from "../src/physics.ts";
import { EARTH_REDOX, probeOf } from "../src/probe.ts";
import { createRandom } from "../src/random.ts";
import { recordOf, widening } from "../src/record.ts";
import { type Breath, escapeOf, FERRIC_OXYGEN, PYRITE_OXYGEN, reducingOf } from "../src/redox.ts";
import { formed } from "../src/shaped.ts";
import type { Site } from "../src/sites.ts";
import { type Given, RUNS } from "../src/solar.ts";
import { type Biota, GASES, type Living, type Physics, type Surface } from "../src/types.ts";

const AGE = 4.5 * GIGAYEAR;
const FROM = GIGAYEAR;
const WEIGHTS = [2, 4, 16, 17, 18, 28, 32, 44];
const METHANE = GASES.indexOf("methane");
const OXYGEN = GASES.indexOf("oxygen");
const HYDROGEN = GASES.indexOf("hydrogen");
const DIOXIDE = GASES.indexOf("carbon dioxide");
const NITROGEN = GASES.indexOf("nitrogen");

const sun = kindled(SUN_MASS, AGE, createRandom(7));
const shine = (time: number) => {
  const life = lifeOf(SUN_MASS, time);
  const heat = starHeat(life.glow, life.radius);
  return {
    glow: life.glow,
    mass: life.mass,
    heat,
    hue: heat,
    hard: hardOf(SUN_MASS, time, life.glow),
    ionizing: ionizingOf(SUN_MASS, time, life.glow),
    wind: windOf(SUN_MASS, time, life.glow),
    ultraviolet: () => shiningGlare(SUN_MASS, time, life.glow),
  };
};
const site: Site = {
  star: { ...sun, glow: shine(AGE).glow },
  distance: ASTRONOMICAL_UNIT,
  around: sun,
  orbit: ASTRONOMICAL_UNIT,
  lent: 0,
  stretch: 0.0167,
  tied: false,
  detail: 1,
  past: null,
  record: recordOf(shine, [starDawn(SUN_MASS)], {
    distance: widening(ASTRONOMICAL_UNIT, shine, AGE),
    stretch: () => 0.0167,
    year: () => YEAR,
    month: null,
    spin: null,
    lean: () => 0.41,
    lock: null,
    kept: false,
    beacons: [],
    swing: null,
  }),
  course: {
    done: SOLID_YEARS * YEAR,
    airborne: false,
    dawn: starDawn(SUN_MASS),
    steam: 2e6 * YEAR,
    clear: 4e6 * YEAR,
  },
};

const made = (living: Living | null): Physics =>
  formed(EARTH_MASS, site, createRandom(1), false, living, EARTH_REDOX);
const late =
  (biota: Partial<Biota>, from = FROM): Living =>
  (time) =>
    time < from
      ? null
      : {
          methane: 0,
          eating: false,
          oxygenic: false,
          making: 0,
          oxygen: 0,
          weathering: 1,
          ground: null,
          ...biota,
        };
const shareOf = (gases: number[], gas: number) => {
  const moles = WEIGHTS.reduce((sum, weight, at) => sum + (gases[at] ?? 0) / weight, 0);
  return moles > 0 ? (gases[gas] ?? 0) / WEIGHTS[gas] / moles : 0;
};
const anoxic =
  (from: number): Living =>
  (time) =>
    time < from
      ? null
      : {
          methane: 0,
          eating: true,
          oxygenic: false,
          making: 0,
          oxygen: 0,
          weathering: 1,
          ground: null,
        };
const FACE = EARTH_FACE;
const { escaping: ESCAPE } = escapeOf(
  FACE,
  gravityOf(EARTH_MASS, EARTH_RADIUS),
  [EARTH_AIR],
  [28.96],
);
const TERA = 1e12 / YEAR;
const near = (value: number, wanted: number, within: number) =>
  Math.abs(value - wanted) <= within * Math.max(Math.abs(value), Math.abs(wanted));
const before = (physics: Physics): Surface[] =>
  (physics.vent?.past ?? []).filter(({ since }) => since < FROM);

const bare = made(() => null);
const BARE_FACE = 4 * Math.PI * bare.radius ** 2;

test("a body with no life, or with life that gives nothing, is made the same", () => {
  const seen: (Surface | null)[] = [];
  const idle = made((_, past) => {
    seen.push(past.at(-1) ?? null);
    return null;
  });
  assert.deepEqual(idle, bare);
  const past = bare.vent?.past ?? [];
  assert.ok((bare.bands?.open ?? 0) > 0 && past.length > 30, "a body with a sea and a past");
  const steps = past.length - 1;
  assert.equal(seen[0], null);
  assert.ok(seen.length > steps, `${seen.length} readings`);
  let reached = -1;
  for (const last of seen.slice(1)) {
    const at = past.findIndex((step) => step.since === last?.since);
    assert.ok(at >= reached && at <= reached + 1 && at < steps, `${at} after ${reached}`);
    assert.deepEqual(last, past[at]);
    reached = at;
  }
  assert.equal(reached, steps - 1);
});

test("life reads every step before it, and at the age the whole past", () => {
  const read: Surface[][] = [];
  made((_, past) => {
    read.push([...past]);
    return null;
  });
  const past = (bare.vent?.past ?? []).slice(0, -1);
  read.forEach((seen, at) => {
    assert.deepEqual(seen, past.slice(0, seen.length));
    assert.ok(at === 0 || seen.length - read[at - 1].length <= 1, `${at}`);
  });
  assert.equal(read.at(-1)?.length, past.length);
});

test("each body draws its life from a stream of its own", () => {
  const lots = [1, 2, 3].map((seed) => lotOf(EARTH_MASS, site, createRandom(seed), false));
  const origins = new Set(lots.map(({ origin }) => origin));
  assert.equal(origins.size, lots.length);
  for (const { origin } of lots) {
    assert.ok(Number.isInteger(origin) && origin >= 0 && origin < 2 ** 32, `${origin}`);
  }
  assert.deepEqual(lotOf(EARTH_MASS, site, createRandom(1), false), lots[0]);
});

test("each step keeps the gases, light, weathering, reducing gas, heat and melt life will read", () => {
  const past = (bare.vent?.past ?? []).filter(({ since }) => since > FROM);
  assert.ok(past.length > 3);
  for (const step of past) {
    assert.ok((step.gases?.[DIOXIDE] ?? 0) > 0, "carbon dioxide");
    assert.ok((step.light ?? 0) > 900 && (step.light ?? 0) < 1500, `light ${step.light}`);
    assert.ok((step.hue ?? 0) > 5500 && (step.hue ?? 0) < 6000, `hue ${step.hue}`);
    assert.ok((step.weathered ?? 0) > 0 && (step.altered ?? 0) > 0, "weathering");
    assert.ok((step.reducing ?? 0) > 0, "reducing gas");
    assert.ok((step.flow ?? 0) > 0.02 && (step.flow ?? 0) < 0.5, `flow ${step.flow}`);
    assert.ok((step.melt ?? 0) > 0, "melt");
    assert.equal(typeof step.cycling, "boolean");
  }
});

test("methane life warms the air at the rate of life now, and weathering then draws down carbon dioxide", () => {
  const warmed = made(late({ methane: 30e12 / YEAR }));
  assert.deepEqual(before(warmed), before(bare));
  assert.ok(warmed.heat > bare.heat, `${warmed.heat} ${bare.heat}`);
  const methane = shareOf(warmed.gases, METHANE);
  assert.ok(methane > 1e-3 && methane < 1e-2, `${methane}`);
  assert.ok(shareOf(warmed.gases, HYDROGEN) > shareOf(bare.gases, HYDROGEN));
  assert.ok(shareOf(warmed.gases, DIOXIDE) < shareOf(bare.gases, DIOXIDE));
  const rock = shareOf(bare.gases, METHANE);
  const trace = shareOf(made(late({ methane: 0.18e12 / YEAR })).gases, METHANE) - rock;
  assert.ok(trace > 1e-6 && trace < 2e-5, `${trace} over ${rock} of rock`);
});

test("life that quickens the weathering of land draws down carbon dioxide", () => {
  const quick = made(late({ weathering: 10 }));
  assert.deepEqual(before(quick), before(bare));
  assert.ok(shareOf(quick.gases, DIOXIDE) < 0.1 * shareOf(bare.gases, DIOXIDE));
  assert.ok(quick.heat < bare.heat);
});

test("oxygen life frees stays in the air only past the gas that reduces", () => {
  const meagre = made((time, past) =>
    time < FROM
      ? null
      : {
          methane: 0,
          eating: false,
          oxygenic: false,
          making: 0,
          oxygen: 0.25 * (past.at(-1)?.reducing ?? 0),
          weathering: 1,
          ground: null,
        },
  );
  assert.equal(shareOf(meagre.gases, OXYGEN), 0);
  assert.ok(shareOf(meagre.gases, HYDROGEN) < shareOf(bare.gases, HYDROGEN));
  const rich = made(late({ oxygen: 3e5 }));
  assert.deepEqual(before(rich), before(bare));
  assert.ok(shareOf(rich.gases, OXYGEN) > 1e-3);
  assert.equal(shareOf(rich.gases, HYDROGEN), 0);
});

test("oxygen of life burns its methane and stays only where life gives more than twice it", () => {
  const rich = made(late({ oxygen: 3e5 }));
  const burning = made(late({ oxygen: 3e5, methane: 0.5e5 }));
  const methane = shareOf(burning.gases, METHANE);
  assert.ok(methane > 0 && methane < 1e-6, `${methane}`);
  assert.ok(shareOf(burning.gases, OXYGEN) < shareOf(rich.gases, OXYGEN));
  const choked = made(late({ oxygen: 3e5, methane: 3e5 }));
  const trace = shareOf(choked.gases, OXYGEN);
  assert.ok(trace < 1e-5 * 0.2095, `${trace}`);
  assert.ok(shareOf(choked.gases, METHANE) > 1e-4, `${shareOf(choked.gases, METHANE)}`);
});

test("a lone body is given life as a made one is", () => {
  const { kept, hoard } = RUNS.R0.bodies.Earth as Required<Given>;
  const probe = { suns: 1, age: AGE, light: 1, earths: 1, kept, hoard };
  const lifeless = probeOf({ ...probe, living: () => null });
  const drawn = probeOf(probe);
  assert.ok(drawn.biota?.since !== null && drawn.gases[HYDROGEN] === 0, "the drawn life lives");
  assert.ok((drawn.gases[METHANE] ?? 0) > (lifeless.gases[METHANE] ?? 0));
  const quick = probeOf({ ...probe, living: late({ weathering: 10 }) });
  assert.ok(shareOf(quick.gases, DIOXIDE) < shareOf(lifeless.gases, DIOXIDE));
});

const TURNED_FROM = 3.17 * GIGAYEAR;
const TURNED_TO = 3.23 * GIGAYEAR;
const SOON = 1e-3 * GIGAYEAR;

const stateOf = ({ open, turns }: Surface) =>
  turns !== undefined ? "turning" : open > 0 ? "open" : "frozen";

test("a sea that freezes over again soon after it opened is seen to, however late in the life of its body, in steps of their own or as the turns of one", () => {
  const { vent } = probeOf({
    suns: 1,
    age: TURNED_TO,
    light: 0.9,
    earths: 1,
    living: late({ weathering: 30 }, TURNED_FROM),
  });
  const past = vent?.past ?? [];
  const changes = past.filter(
    (step, at) => step.since > TURNED_FROM && stateOf(step) !== stateOf(past[at - 1]),
  );
  const walked = changes.flatMap((step, at) =>
    stateOf(step) === "open" ? [(changes[at + 1]?.since ?? TURNED_TO) - step.since] : [],
  );
  const turned = past.flatMap(({ since, turns }, at) => {
    const span = since - Math.max(TURNED_FROM, past[at - 1]?.since ?? 0);
    return turns === undefined || span <= 0
      ? []
      : Array.from({ length: Math.floor(span / turns.period) }, () => turns.warm * turns.period);
  });
  const spells = [...walked, ...turned];
  assert.ok(
    spells.length >= 2 && spells.every((spell) => spell > 0 && spell < SOON),
    `open for ${spells.map((spell) => spell / GIGAYEAR)} billion years`,
  );
});

test("darker land warms a body and brighter land cools it", () => {
  const dark = made(late({ ground: 0.15 }));
  const bright = made(late({ ground: 0.6 }));
  assert.ok(dark.heat > bare.heat && bare.heat > bright.heat, `${dark.heat} ${bright.heat}`);
  assert.ok(shareOf(dark.gases, DIOXIDE) < shareOf(bright.gases, DIOXIDE));
});

test("from a step that holds a sea a body is followed at most a quarter of a billion years apart", () => {
  const past = (bare.vent?.past ?? []).slice(0, -1);
  past.slice(1).forEach((step, at) => {
    if (past[at].flooded > 0) {
      const gap = (step.since - past[at].since) / GIGAYEAR;
      assert.ok(gap <= 0.25 * (1 + 1e-4), `${past[at].since / GIGAYEAR}: ${gap}`);
    }
  });
  assert.ok(past.filter(({ since }) => since >= FROM).length >= 15);
  const dry = formed(EARTH_MASS, site, createRandom(2)).vent?.past.slice(0, -1) ?? [];
  const late = dry.filter(({ since }) => since >= 0.99 * FROM);
  assert.ok(dry.every(({ flooded }) => flooded === 0) && late.length > 3);
  late.slice(1).forEach((step, at) => {
    const ratio = Math.log10(step.since / late[at].since);
    assert.ok(Math.abs(ratio - 1 / 8) < 1e-3, `${step.since / GIGAYEAR}`);
  });
});

test("each methane life makes takes four hydrogen, and what reduces leaves by escape, oxygen and burial", () => {
  for (const oxygen of [0, 1e-12, 1e-6, 1e-3]) {
    for (const [spare, rock] of [
      [1, 0],
      [10, 0],
      [20, 0.375],
      [100, 2],
    ]) {
      const held = methaneEaten(rock * TERA, spare * TERA, FACE, ESCAPE, oxygen);
      assert.equal(held.eaten, spare * TERA + held.freed);
      assert.ok(near(held.eaten, 4 * held.made + held.buried, 1e-12), `${spare}`);
      assert.ok(near(held.buried, BURIED * held.eaten, 1e-12));
      const sinks = held.escaping + held.burnt + held.fired;
      assert.ok(near(rock * TERA + held.made, sinks, 1e-9), `${spare}: ${held.made} ${sinks}`);
      const leaving = held.fled / 2 + held.buried + 2 * held.taking;
      assert.ok(near((spare + 4 * rock) * TERA, leaving, 1e-9), `${oxygen} ${spare}: ${leaving}`);
    }
  }
});

test("1 to 10 Tmol a year of hydrogen raise the methane life makes about 4 times, as Ozaki and others find", () => {
  const [one, ten] = [1, 10].map((spare) => methaneEaten(0, spare * TERA, FACE, ESCAPE).made);
  assert.ok(ten / one > 2 && ten / one < 8, `${ten / one}`);
});

test("life without oxygen from 3.8 billion years ago holds the methane of the Archean and takes its hydrogen", () => {
  const from = AGE - 3.8 * GIGAYEAR;
  const living = made(anoxic(from));
  const stepAt = (body: Physics, ago: number) =>
    (body.vent?.past ?? []).findLast(({ since }) => since <= AGE - ago * GIGAYEAR) as Surface;
  for (const ago of [3.0, 2.7]) {
    const gases = stepAt(living, ago).gases ?? [];
    const methane = shareOf(gases, METHANE);
    assert.ok(methane > 1e-4 && methane < 1e-2, `${ago}: ${methane}`);
  }
  const hydrogen = shareOf(stepAt(living, 2.7).gases ?? [], HYDROGEN);
  assert.ok(hydrogen < 1e-4, `${hydrogen}`);
});

const hoardsOf = (living: Living): Hoard[] => {
  const hoards: Hoard[] = [];
  const audit = (hoard: Hoard) => {
    hoards.push({ ...hoard });
  };
  audits.push(audit);
  try {
    made(living);
  } finally {
    audits.splice(audits.indexOf(audit), 1);
  }
  return hoards;
};
const heldOf = (hoard: Hoard) =>
  hoard.mantle +
  hoard.crust +
  hoard.store +
  hoard.surface +
  hoard.fled +
  hoard.organic +
  hoard.methane;

test("carbon is kept across air, sea, crust, the organic store and methane of a living Archean Earth", () => {
  const hoards = hoardsOf(anoxic(AGE - 3.8 * GIGAYEAR));
  assert.ok(hoards.length > 20, `${hoards.length}`);
  for (const hoard of hoards) {
    assert.ok(near(heldOf(hoard), hoard.gathered, 1e-9), `${hoard.time / GIGAYEAR}`);
  }
  const archean = hoards.findLast(({ time }) => time <= AGE - 3.0 * GIGAYEAR) as Hoard;
  assert.ok(archean.organic > 1e19 && archean.methane > 1e16, `${archean.organic}`);
  assert.deepEqual(hoardsOf(anoxic(AGE - 3.8 * GIGAYEAR)), hoards);
});

test("the organic store grows under burial, weathers with oxygen and land and is heated back with the melt, as COPSE has it", () => {
  const now = organicBack(1.25e21, YEAR, organicPaceOf(0.2095, EARTH_LAND)) / 1e12;
  assert.ok(now > 2.33 && now < 7.78, `${now} Tmol a year`);
  assert.equal(organicPaceOf(0, EARTH_LAND), 0);
  assert.equal(organicPaceOf(0.2095, 0), 0);
  const heatedNow = organicHeated(1.25e21, EARTH_MELT * YEAR, FACE) / 1e12;
  assert.ok(heatedNow > 0.67 && heatedNow < 2.22, `${heatedNow} Tmol a year`);
  const from = AGE - 3.8 * GIGAYEAR;
  const to = AGE - 2.5 * GIGAYEAR;
  const living: Living = (time) =>
    time < from || time >= to
      ? null
      : {
          methane: 0,
          eating: true,
          oxygenic: false,
          making: 0,
          oxygen: 0,
          weathering: 1,
          ground: null,
        };
  const hoards = hoardsOf(living);
  const alive = hoards.filter(({ time }) => time > from && time < to);
  assert.ok(alive[0].organic > 0 && alive.every(({ organic }) => organic > 0));
  for (let index = 1; index < alive.length; index++) {
    assert.ok(alive[index].organic > alive[index - 1].organic, `${alive[index].time / GIGAYEAR}`);
  }
  const after = hoards.filter(({ time }) => time > to);
  assert.ok(after.length > 5, `${after.length}`);
  for (let index = 1; index < after.length; index++) {
    const melted = after[index].flows.melted - after[index - 1].flows.melted;
    const kept = after[index].organic / after[index - 1].organic;
    const heated = Math.exp(
      -(1.25e12 / 1.25e21) * (melted / (facesOf(BARE_FACE) * EARTH_MELT * YEAR)),
    );
    assert.ok(near(kept, heated, 1e-6), `${after[index].time / GIGAYEAR}: ${kept} ${heated}`);
    assert.equal(after[index].methane, 0);
  }
});

const oxygenic =
  (from: number, lit: number): Living =>
  (time, past) =>
    time < from
      ? null
      : time < lit || past.length === 0
        ? {
            methane: 0,
            eating: true,
            oxygenic: false,
            making: 0,
            oxygen: 0,
            weathering: 1,
            ground: null,
          }
        : breathingOf(past[past.length - 1]);
const PAL = 0.2095;

test("oxygenic life makes nothing at 10 µbar of carbon dioxide or less, 0.076 of now at 20 µbar and as now from 320 µbar up", () => {
  const breathing = (microbar: number) => {
    const dioxide = microbar * 1e-6 * BAR;
    const nitrogen = (EARTH_AIR - dioxide) * WEIGHTS[NITROGEN];
    const carbon = dioxide * WEIGHTS[DIOXIDE];
    const gases = GASES.map((_, at) =>
      at === NITROGEN ? nitrogen : at === DIOXIDE ? carbon : 0,
    ).map((mass) => mass / (nitrogen + carbon));
    return breathingOf({ wet: 0.71, light: EARTH_LIGHT, hue: SUN_HEAT, air: EARTH_AIR, gases });
  };
  const now = breathing(320).making;
  assert.ok(near(now, MAKING_NOW / (4 * Math.PI * EARTH_RADIUS ** 2), 1e-9), `${now}`);
  for (const microbar of [3, 5, 10]) {
    assert.equal(breathing(microbar).making, 0);
    assert.equal(breathing(microbar).oxygenic, true);
  }
  const twenty = breathing(20).making / now;
  assert.ok(near(twenty, 0.076, 0.002), `${twenty}`);
  for (const microbar of [420, 3200]) {
    assert.equal(breathing(microbar).making, now);
  }
});

const lit = made(oxygenic(AGE - 3.8 * GIGAYEAR, AGE - 3.0 * GIGAYEAR));
const litAt = (ago: number) =>
  (lit.vent?.past ?? []).findLast(({ since }) => since <= AGE - ago * GIGAYEAR) as Surface;
const litOxygen = (step: Surface) => shareOf(step.gases ?? [], OXYGEN);

test("oxygenic life from 3.0 billion years ago leaves the Archean air without oxygen and with methane", () => {
  for (const ago of [3.0, 2.6]) {
    const oxygen = litOxygen(litAt(ago));
    assert.ok(oxygen < 1e-5 * PAL, `${ago}: ${oxygen / PAL} of today's`);
  }
  const methane = shareOf(litAt(2.7).gases ?? [], METHANE);
  assert.ok(methane > 1e-4 && methane < 1e-2, `${methane}`);
});

test("oxygenic life from 3.0 billion years ago oxidizes the air between 2.7 and 1.8 billion years ago", {
  todo: "its low state ends only where the gas that reduces with a quarter oxygen for each iron its sea lays as oxide, half its sulfur and its store weathered fall to what it buries, 1.75 the pyrite it lays and the methane that escapes, 0.44 to 0.58·10^12 mol of oxygen a year; gas and oxide are 4.7 to 12.0 times that from the onset to now, the oxide alone 0.97 to 2.0 times, as iron oxide takes 0.98 to 0.99 of the phosphorus its anoxic sea is sent and its life buries 0.04 to 0.05·10^12 mol of carbon a year: issue #71. low-oxygen.md and oxygenic.md",
}, () => {
  const first = (lit.vent?.past ?? []).find((step) => litOxygen(step) > 1e-5 * PAL);
  assert.ok(first !== undefined, "never over 10^-5 of today's");
  const ago = (AGE - first.since) / GIGAYEAR;
  assert.ok(ago <= 2.7 && ago >= 1.8, `${ago}`);
  for (const at of [2.0, 1.0]) {
    const oxygen = litOxygen(litAt(at));
    assert.ok(oxygen > 1e-4 && oxygen < 0.03, `${at}: ${oxygen}`);
  }
});

test("the oxygen of an Earth oxygenic from 3.0 billion years ago is in the same state at detail 1, 2, 4 and 8", async (t) => {
  const states = [1, 2, 4, 8].map((detail) => {
    const earth = formed(
      EARTH_MASS,
      { ...site, detail },
      createRandom(1),
      false,
      oxygenic(AGE - 3.8 * GIGAYEAR, AGE - 3.0 * GIGAYEAR),
      EARTH_REDOX,
    );
    const past = earth.vent?.past ?? [];
    const first = past.find(
      ({ since, gases }) =>
        since > AGE - 3.5 * GIGAYEAR && shareOf(gases ?? [], OXYGEN) > 1e-5 * PAL,
    );
    const risen = (ago: number) => {
      const step = past.findLast(({ since }) => since <= AGE - ago * GIGAYEAR) as Surface;
      return shareOf(step.gases ?? [], OXYGEN) > 1e-5 * PAL;
    };
    return {
      first: first === undefined ? null : (AGE - first.since) / GIGAYEAR,
      risen: [2.6, 2.0].map(risen),
    };
  });
  for (const { first, risen } of states) {
    assert.equal(first === null, states[0].first === null, `${first}`);
    assert.deepEqual(risen, states[0].risen);
  }
  await t.test(
    "and it rises at each of them",
    { todo: "its low state ends at none of them: issue #71, low-oxygen.md" },
    () => {
      assert.ok(states.every(({ first }) => first !== null));
    },
  );
});

const walkedAt = (detail: number) => {
  const steps: { organic: number; from: number; breath: Breath }[] = [];
  let last = { organic: 0, from: 0 };
  const audit = (hoard: Hoard, breath: Breath | null) => {
    if (breath !== null) {
      steps.push({ ...last, breath });
    }
    last = { organic: hoard.organic, from: hoard.time };
  };
  audits.push(audit);
  try {
    formed(
      EARTH_MASS,
      { ...site, detail },
      createRandom(1),
      false,
      oxygenic(AGE - 3.8 * GIGAYEAR, AGE - 3.0 * GIGAYEAR),
      EARTH_REDOX,
    );
  } finally {
    audits.splice(audits.indexOf(audit), 1);
  }
  return steps;
};
const breathsAt = (detail: number): Breath[] => walkedAt(detail).map(({ breath }) => breath);

test("an Earth oxygenic from 3.0 billion years ago buries and keeps K at detail 1 within 5 % of their mean at detail 8 over each step, 2.94 and 1.93 billion years ago and now, as a step lays halfway between the weathering it starts and ends with, its sea floor at its own melt", () => {
  const stepsOf = (breaths: Breath[]) =>
    breaths.slice(1).flatMap((breath, at) =>
      breath.lived === null
        ? []
        : [
            {
              from: breaths[at].ledger.time,
              to: breath.ledger.time,
              buried: breath.lived.buried,
              pyrite: breath.lived.pyrite,
              reducing: reducingOf(breath.given) + 2 * FERRIC_OXYGEN * breath.lived.oxide,
            },
          ],
    );
  const [coarse, fine] = [1, 8].map((detail) => stepsOf(breathsAt(detail)));
  type Step = (typeof coarse)[number];
  const kOf = ({ buried, pyrite, reducing }: Omit<Step, "from" | "to">) =>
    (2 * buried + 2.5 * pyrite) / reducing;
  for (const ago of [2.94, 1.93, 0]) {
    const time = AGE - ago * GIGAYEAR;
    const step = coarse.reduce((best, each) =>
      Math.abs(each.to - time) < Math.abs(best.to - time) ? each : best,
    );
    const meanOf = (key: "buried" | "pyrite" | "reducing") => {
      let sum = 0;
      let length = 0;
      for (const each of fine) {
        const overlap = Math.min(each.to, step.to) - Math.max(each.from, step.from);
        if (overlap > 0) {
          sum += each[key] * overlap;
          length += overlap;
        }
      }
      return sum / length;
    };
    const mean = {
      buried: meanOf("buried"),
      pyrite: meanOf("pyrite"),
      reducing: meanOf("reducing"),
    };
    const buried = step.buried / mean.buried;
    const kept = kOf(step) / kOf(mean);
    assert.ok(near(buried, 1, 0.05), `${ago}: B ${buried}`);
    assert.ok(near(kept, 1, 0.05), `${ago}: K ${kept}`);
  }
});

test("a step with oxygenic life lays halfway between the weathering of land it starts and ends with, and one without at what it starts with", () => {
  const past = lit.vent?.past ?? [];
  const nearest = (time: number) => {
    let at = -1;
    for (const [index, { since }] of past.entries()) {
      if (
        near(since, time, 1e-4) &&
        (at < 0 || Math.abs(since - time) < Math.abs(past[at].since - time))
      ) {
        at = index;
      }
    }
    return at;
  };
  const steps = breathsAt(1).flatMap((breath) => {
    const at = nearest(breath.ledger.time);
    const [before, after] = [past[at - 1]?.weathered, past[at]?.weathered];
    return before === undefined || after === undefined || before === after
      ? []
      : [{ breath, before, after }];
  });
  const lived = steps.filter(({ breath }) => breath.lived !== null);
  assert.ok(lived.length > 10 && lived.length < steps.length, `${lived.length}`);
  for (const { breath, before, after } of steps) {
    const laid = breath.lived === null ? before : (before + after) / 2;
    assert.ok(near(breath.silicate, laid, 1e-3), `${breath.silicate / laid}`);
  }
});

const leavingAt = (ago: number) => {
  const steps = walkedAt(1);
  const time = AGE - ago * GIGAYEAR;
  const { organic, from, breath } = steps.reduce((best, each) =>
    Math.abs(each.breath.ledger.time - time) < Math.abs(best.breath.ledger.time - time)
      ? each
      : best,
  );
  const { lived } = breath;
  assert.ok(lived !== null, `${ago}: oxygenic`);
  const span = breath.ledger.time - from;
  const store = organic - breath.heated * span;
  const laid = FERRIC_OXYGEN * lived.oxide;
  const making = lived.fed - reducingOf(breath.given) / 2 - laid;
  const livingAt = (reducing: number, share: number) => {
    const pace = organicPaceOf(share, 1 - breath.sea);
    const organic = organicBack(store, span, pace) / span;
    return livedOf(
      making,
      reducing - laid,
      organic,
      marineBuriedOf(
        {
          land: breath.silicate,
          carbonate: breath.dissolving,
          organic,
          altered: breath.altered,
          ridge: breath.ridge,
          face: BARE_FACE,
        },
        share / OXYGEN_NOW,
      ),
      organicStaying(span, pace),
      omegaOf(share),
      (flux, again) => methaneHeld(flux, FACE, ESCAPE, share, again),
      breath.sulfur,
      lived.oxide,
    );
  };
  const rateAt = (reducing: number, share: number) => livingAt(reducing, share).rate;
  const kept = lived.buried + PYRITE_OXYGEN * lived.pyrite;
  let [low, high] = [0, 4 * kept];
  assert.ok(rateAt(low, OXIC_LEAST) > 0 && rateAt(high, OXIC_LEAST) < 0, `${ago}`);
  for (let halving = 0; halving < 60; halving++) {
    const middle = (low + high) / 2;
    if (rateAt(middle, OXIC_LEAST) < 0) {
      high = middle;
    } else {
      low = middle;
    }
  }
  assert.ok(rateAt(high, 1e-7 * OXIC_LEAST) > 0, `${ago}: a balance under 10^-5 of today's`);
  const turning = livingAt(high, OXIC_LEAST);
  const { escaping } = methaneHeld(turning.flux, FACE, ESCAPE, OXIC_LEAST, turning.again);
  const weathered = organicBack(store, span, organicPaceOf(OXIC_LEAST, 1 - breath.sea)) / span;
  const balance = kept + escaping - 0.5 * breath.sulfur - weathered;
  assert.ok(near(high / balance, 1, 0.05), `${ago}: ${high / balance}`);
};

test("an Earth oxygenic from 3.0 billion years ago leaves its low state of oxygen where the gas that reduces with a quarter oxygen for each iron its sea lays as oxide, half its sulfur and its store weathered at 10^-5 of today's oxygen fall to what it buries, 1.75 the pyrite it lays and the methane that escapes, within the 5 % its step holds B and K to, 1.93 billion years ago", () => {
  leavingAt(1.93);
});

test("an Earth oxygenic from 3.0 billion years ago leaves its low state of oxygen where the gas that reduces with a quarter oxygen for each iron its sea lays as oxide, half its sulfur and its store weathered at 10^-5 of today's oxygen fall to what it buries, 1.75 the pyrite it lays and the methane that escapes, within the 5 % its step holds B and K to, 2.94 billion years ago", () => {
  leavingAt(2.94);
});

const SEA_ALTERED = 0.45e12 / YEAR;

const settledOf = (share: number) => {
  let organic = 0;
  for (let turn = 0; turn < 50; turn++) {
    organic = marineBuriedOf(
      {
        land: LAND_WEATHERING,
        carbonate: CARBONATE_WEATHERING,
        organic,
        altered: SEA_ALTERED,
        ridge: 1,
        face: FACE,
      },
      share / OXYGEN_NOW,
    );
  }
  return organic;
};

const steadyOf = (reducing: number) => {
  const { escaping } = escapeOf(FACE, gravityOf(EARTH_MASS, EARTH_RADIUS), [EARTH_AIR], [28.96]);
  const rateAt = (share: number) => {
    const settled = settledOf(share);
    return livedOf(MAKING_NOW, reducing, settled, settled, 1, omegaOf(share), (flux, again) =>
      methaneHeld(flux, FACE, escaping, share, again),
    ).rate;
  };
  const steady: number[] = [];
  for (let at = -14; at <= 1; at += 0.05) {
    const [low, high] = [at, at + 0.05].map((decade) => PAL * 10 ** decade);
    if (rateAt(low) > 0 && rateAt(high) <= 0) {
      steady.push(high / PAL);
    }
  }
  return steady;
};

test("an Earth whose organic store is settled keeps oxygen under 10^-5 of now or over 5·10^-3, by the gas that reduces", () => {
  const [poor, both, rich] = [1, 0.5, 0.2].map((reducing) => steadyOf(reducing * TERA));
  assert.ok(poor.length === 1 && poor[0] < 1e-5, `${poor}`);
  assert.ok(both.length === 2 && both[0] < 1e-5 && both[1] > 5e-3, `${both}`);
  assert.ok(rich.length === 1 && rich[0] > 5e-3, `${rich}`);
});

test("what oxygenic life makes and buries keeps the gas that reduces, the sulfur it lays and a quarter oxygen for each iron its sea lays as oxide", () => {
  const { escaping } = escapeOf(FACE, gravityOf(EARTH_MASS, EARTH_RADIUS), [EARTH_AIR], [28.96]);
  for (const share of [0, 1e-12, 1e-8, 1e-5, 0.02, 0.2]) {
    for (const [reducing, organic, burial, sulfur, oxide] of [
      [10, 0, 1.4, 0, 0],
      [3, 8, 9.6, 0.2, 0],
      [0.1, 0, 2e5, 0, 0],
      [0.1, 0, 0.2, 1e6, 0],
      [3, 0, 0.15, 0.2, 3],
      [0.1, 0, 0.2, 0, 40],
      [0.1, 0, 2e5, 1e6, 3],
    ]) {
      let held = methaneHeld(0, FACE, escaping);
      const lived = livedOf(
        MAKING_NOW,
        reducing * TERA,
        organic * TERA,
        burial * TERA,
        0.5,
        omegaOf(share),
        (flux, again) => {
          held = methaneHeld(flux, FACE, escaping, share, again);
          return held;
        },
        sulfur * TERA,
        oxide * TERA,
      );
      assert.ok(lived.pyrite >= 0 && lived.pyrite <= sulfur * TERA, `${lived.pyrite / TERA}`);
      assert.equal(lived.oxide, oxide * TERA);
      const leaving = lived.buried + held.fled / 4 + PYRITE_OXYGEN * lived.pyrite - lived.rate;
      const asked = (reducing + organic + 0.5 * sulfur + FERRIC_OXYGEN * oxide) * TERA;
      assert.ok(near(leaving, asked, 1e-9), `${share}: ${leaving / TERA}`);
    }
  }
});

const SEA_PHOSPHORUS_NOW = 40e9 / YEAR;

test("today's weathering gives all of COPSE's phosphorus to the sea, and its 40·10^9 mol a year there at today's oxygen give new production 1 and its marine burial where no iron oxide forms in the anoxic share", () => {
  const today = { land: LAND_WEATHERING, carbonate: CARBONATE_WEATHERING, organic: OXIDATIVE };
  assert.ok(near(phosphorusOf(today), PHOSPHORUS_NOW, 1e-12), `${phosphorusOf(today)}`);
  assert.ok(near(anoxiaOf(1, 1), 1 - OXIC_NOW, 1e-3), `${anoxiaOf(1, 1)}`);
  const production = productionOf(SEA_PHOSPHORUS_NOW, 1, {
    land: 0,
    altered: 0,
    ridge: 0,
    face: FACE,
  });
  assert.ok(near(production, 1, 1e-6), `${production}`);
  assert.ok(near(MARINE_BURIAL * production ** 2, MARINE_BURIAL, 2e-6));
});

test("iron oxide takes Bjerrum and Canfield's 0.07 per µM of the phosphate, 2.3 µM times new production, on half of Canfield's 4.9·10^12 mol of iron a year times the land weathered over today's and his 0.17·10^12 of vents times the melt under the sea over the Earth's, their equation 2", () => {
  assert.equal(phosphateOf(1), 2.3);
  for (const times of [0, 0.5, 1, 4]) {
    for (const ridge of [0, 1, 3]) {
      for (const production of [0.1, 0.25, 1]) {
        const adsorbed = ironPhosphorusOf(
          production,
          ironInputOf({ land: times * LAND_WEATHERING, altered: 0, ridge }),
        );
        const iron = (times * 4.9e12 + ridge * 0.17e12) / YEAR;
        const published = 0.07 * (2.3 * production) * 0.5 * iron;
        assert.ok(
          near(adsorbed, published, 1e-12) || adsorbed === published,
          `${times} ${ridge} ${production}`,
        );
      }
    }
  }
});

test("altered sea floor gives Syverson and others' 3.99 µmol of phosphorus for each mmol of carbon dioxide it takes, and 25 iron for each phosphorus, read from the basalt line of their figure 2c", () => {
  for (const floor of [0, 0.1, 1, 10]) {
    const altered = floor * SEA_ALTERED;
    const phosphorus = floorPhosphorusOf(altered);
    assert.ok(near(phosphorus, 3.99e-3 * altered, 1e-12) || phosphorus === 0, `${floor}`);
    for (const times of [0, 1, 4]) {
      const iron = ironInputOf({ land: times * LAND_WEATHERING, altered, ridge: 0 });
      const published = (times * 4.9e12) / YEAR + 25 * 3.99e-3 * altered;
      assert.ok(near(iron, published, 1e-12) || iron === published, `${floor} ${times}`);
    }
  }
  assert.equal(floorPhosphorusOf(-SEA_ALTERED), 0);
});

test("a sea floor with no land beside it holds less phosphate than 1/(0.07·0.5·25) µM, where the iron it gives adsorbs all the phosphorus it gives, and nears it as it gives more", () => {
  const limit = 1 / (0.07 * 0.5 * 25);
  let last = 0;
  for (const floor of [0.1, 1, 10, 100, 1000]) {
    const phosphate = phosphateOf(
      productionOf(0, 0, { land: 0, altered: floor * SEA_ALTERED, ridge: 0, face: FACE }),
    );
    assert.ok(phosphate > last && phosphate < limit, `${floor}: ${phosphate}`);
    last = phosphate;
  }
  assert.ok(near(last, limit, 0.01), `${last}`);
});

test("without oxygen the phosphorus sent to the sea and given by the anoxic share of its altered floor is buried as organic and calcium phosphorus, by iron in the oxic share and by iron oxide in the anoxic share", () => {
  for (const times of [0, 1, 2, 4]) {
    for (const floor of [0, 1, 10]) {
      const weathering = {
        land: times * LAND_WEATHERING,
        carbonate: times * CARBONATE_WEATHERING,
        organic: times * OXIDATIVE,
        altered: floor * SEA_ALTERED,
        ridge: floor,
        face: FACE,
      };
      const sent = phosphorusOf(weathering);
      const production = productionOf(sent, 0, weathering);
      if (times === 0 && floor === 0) {
        assert.equal(production, 0);
        continue;
      }
      const anoxia = anoxiaOf(production, 0);
      const buried = marineBuriedOf(weathering, 0);
      assert.ok(near(buried, MARINE_BURIAL * production ** 2, 1e-12), `${times}: ${buried}`);
      const kept =
        buried / CARBON_PER_PHOSPHORUS +
        CALCIUM_PHOSPHORUS * production ** 2 +
        (IRON_PHOSPHORUS / OXIC_NOW) * (1 - anoxia) * production +
        anoxia * ironPhosphorusOf(production, ironInputOf(weathering));
      const given = sent + anoxia * floorPhosphorusOf(weathering.altered);
      assert.ok(near(kept, given, 1e-9), `${times} ${floor}: ${kept / given}`);
    }
  }
});

test("the sea of an Earth oxygenic from 3.0 billion years ago holds 0.15 to 0.6 µM of phosphate until 1.9 billion years ago, as Bjerrum and Canfield read banded iron formations of 3.2 to 1.9", () => {
  const steps = breathsAt(1).filter(
    ({ lived, ledger }) =>
      lived !== null && ledger.time > AGE - 3.0 * GIGAYEAR && ledger.time <= AGE - 1.9 * GIGAYEAR,
  );
  assert.ok(steps.length > 2, `${steps.length}`);
  for (const breath of steps) {
    const step = (lit.vent?.past ?? []).findLast(
      ({ since }) => since <= breath.ledger.time,
    ) as Surface;
    const weathering = {
      land: breath.silicate,
      carbonate: breath.dissolving,
      organic: breath.weathered,
      altered: breath.altered,
      ridge: breath.ridge,
      face: BARE_FACE,
    };
    const phosphate = phosphateOf(
      productionOf(phosphorusOf(weathering), litOxygen(step) / OXYGEN_NOW, weathering),
    );
    const ago = (AGE - breath.ledger.time) / GIGAYEAR;
    assert.ok(phosphate >= 0.15 && phosphate <= 0.6, `${ago}: ${phosphate}`);
  }
});

test("each step of an Earth oxygenic from 3.0 billion years ago keeps what it buries and the carbon coming in", () => {
  const steps = (lit.vent?.past ?? []).filter(({ since }) => since > AGE - 2.9 * GIGAYEAR);
  assert.ok(steps.length > 3);
  for (const step of steps) {
    assert.ok((step.buried ?? 0) > 0 && (step.coming ?? 0) > 0, `${step.since / GIGAYEAR}`);
  }
});

test("carbon is kept across air, sea, crust, the organic store and methane of an oxygenic Earth", () => {
  const hoards = hoardsOf(oxygenic(AGE - 3.8 * GIGAYEAR, AGE - 3.0 * GIGAYEAR));
  for (const hoard of hoards) {
    assert.ok(near(heldOf(hoard), hoard.gathered, 1e-9), `${hoard.time / GIGAYEAR}`);
  }
});

test("the organic store of an Earth oxygenic from 3.0 billion years ago holds over 10^21 mol now", {
  todo: "its life buries 0.04 to 0.05·10^12 mol of carbon a year from the onset to now, as iron oxide takes 0.98 to 0.99 of the phosphorus its anoxic sea is sent, and its store, weathered by no oxygen, holds 3.83·10^19 mol now: no Great Oxidation, issue #71. oxygenic.md",
}, () => {
  const hoards = hoardsOf(oxygenic(AGE - 3.8 * GIGAYEAR, AGE - 3.0 * GIGAYEAR));
  const now = hoards[hoards.length - 1];
  assert.ok(now.organic > 1e21, `${now.organic}`);
});
