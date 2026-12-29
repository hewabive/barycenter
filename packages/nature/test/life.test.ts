import assert from "node:assert/strict";
import { test } from "node:test";
import { audits } from "../src/books.ts";
import {
  CARBONATE_WEATHERING,
  EARTH_LAND,
  EARTH_OCEAN,
  type Hoard,
  LAND_WEATHERING,
} from "../src/carbon.ts";
import { spellsOf } from "../src/glacials.ts";
import { shiningGlare } from "../src/glare.ts";
import { givenOf, platesOf, warmthOf } from "../src/heat.ts";
import {
  approachOf,
  boilOf,
  fluxOf,
  SUN_BELT,
  SUN_KUIPER,
  SUN_RUBBLE,
  scorchOf,
  sterileOf,
  struckOf,
  type Target,
} from "../src/impacts.ts";
import {
  COLD_PLACE,
  chanceOf,
  endOf,
  FEEDING_LEAST,
  FEEDING_YEARS,
  HOTTEST_LIFE,
  LIGHT_LEAST,
  LIGHT_WINDOW,
  lightOf,
  lineageOf,
  litOf,
  livingOf,
  originOf,
  plantedOf,
  RATE_LEAST,
  RATE_MOST,
  type Speeds,
  surfaceNeed,
  VENT_ACIDITY,
  ventsNeed,
  windowOf,
} from "../src/life.ts";
import { brewAt, dioxideHenry, dissolvedOf, readOf, seaSaturation } from "../src/limestone.ts";
import { redoxHeld } from "../src/oxygen.ts";
import {
  ASTRONOMICAL_UNIT,
  BAR,
  CRITICAL,
  EARTH_LIGHT,
  EARTH_MASS,
  GIGAYEAR,
  gravityOf,
  HEAVY,
  JUPITER_MASS,
  lifeOf,
  meltingAt,
  partialOf,
  partialWith,
  SUN_MASS,
  WEIGHT_LIST,
  YEAR,
} from "../src/physics.ts";
import { EARTH_REDOX, type Probe, probeOf } from "../src/probe.ts";
import { createRandom, type Random } from "../src/random.ts";
import {
  type Breath,
  CRUST_IRON,
  EMPTY_LEDGER,
  type Ledger,
  metamorphicOf,
  PYRITE_OXYGEN,
  reductantsOf,
  SETTLE_HALVINGS,
  SULFATE_HYDROGEN,
} from "../src/redox.ts";
import { type Given, RUNS } from "../src/solar.ts";
import { trim, trimDown } from "../src/trims.ts";
import { GASES, type Physics, type Surface } from "../src/types.ts";
import { FREEZING } from "../src/vapor.ts";

const MYR = GIGAYEAR / 1000;
const EARTH = { suns: 1, age: 4.5 * GIGAYEAR, light: 1, earths: 1 };
const WAITS = 3;
const HYDROGEN = GASES.indexOf("hydrogen");
const METHANE = GASES.indexOf("methane");
const DIOXIDE = GASES.indexOf("carbon dioxide");
const WATER = GASES.indexOf("water");

const pastOf = (body: Physics): Surface[] => body.vent?.past ?? [];
const lastOf = (past: Surface[]) => past[past.length - 1].since;
const drawn = (rate: number) => ({ rate: rate / GIGAYEAR, waits: createRandom(WAITS) });
const stepAt = (past: Surface[], time: number) =>
  past.findLast((step) => step.since <= time) ?? past[0];
const spanAt = (past: Surface[], time: number) => {
  const at = past.indexOf(stepAt(past, time));
  return (past[at + 1]?.since ?? lastOf(past)) - past[at].since;
};

const SETTLED = 8;
const once = <Laid>(lay: () => Laid) => {
  let laid: { it: Laid } | null = null;
  return () => {
    laid ??= { it: lay() };
    return laid.it;
  };
};
const breathed = (probe: Probe) => {
  const books: { hoard: Hoard; breath: Breath | null }[] = [];
  const breaths: Breath[] = [];
  const starts: Ledger[] = [];
  const audit = (hoard: Hoard, breath: Breath | null, start: Ledger) => {
    books.push({ hoard: { ...hoard }, breath });
    if (breath !== null) {
      breaths.push(breath);
      starts.push(start);
    }
  };
  audits.push(audit);
  try {
    return { body: probeOf(probe), books, breaths, starts };
  } finally {
    audits.splice(audits.indexOf(audit), 1);
  }
};
const YOUNG_EARTH = {
  ...EARTH,
  age: 60 * MYR,
  light: lifeOf(SUN_MASS, 60 * MYR).glow / lifeOf(SUN_MASS, EARTH.age).glow,
  living: () => null,
};
const { kept, hoard } = RUNS.R0.bodies.Earth as Required<Given>;
const LONE = { ...EARTH, kept, hoard };
const loneCoarse = once(() => breathed({ ...LONE, living: () => null }));
const lone = once(() => breathed({ ...LONE, detail: SETTLED, living: () => null }));
const lifeless = () => lone().body;
const loneLiving = once(() => breathed({ ...LONE, detail: SETTLED }));
const fine = () => loneLiving().body;
const finest = once(() => probeOf({ ...LONE, detail: 2 * SETTLED }));
const turning = once(() => breathed({ ...EARTH, detail: SETTLED, living: () => null }));
const turned = () => turning().body;
const [youngCoarse, youngSettled, youngFinest] = [1, SETTLED, 2 * SETTLED].map((detail) =>
  once(() => breathed({ ...YOUNG_EARTH, detail })),
);
const WET_EARTH = { ...EARTH, water: (4.12 * EARTH_OCEAN) / EARTH_MASS };
const [wetLifeless, wetLifelessFinest] = [SETTLED, 2 * SETTLED].map((detail) =>
  once(() => probeOf({ ...WET_EARTH, detail, living: () => null })),
);
const wetLiving = once(() => breathed({ ...WET_EARTH, detail: SETTLED }));
const wetFine = () => wetLiving().body;
const wetFinest = once(() => probeOf({ ...WET_EARTH, detail: 2 * SETTLED }));
const poorLifeless = once(() =>
  probeOf({
    ...EARTH,
    age: 1.05 * GIGAYEAR,
    light: 0.77,
    carbon: 0.8,
    detail: SETTLED,
    living: () => null,
  }),
);
const DRY_MARS = {
  suns: 1,
  age: 4.567 * GIGAYEAR,
  light: 0.431,
  earths: 0.107,
  water: (0.07 * EARTH_OCEAN) / (0.107 * EARTH_MASS),
  vigor: 0.7,
};

test("ice lying on the dry ground of a Mars under thin air is read as no sea by its breath in any step after the last that laid one", () => {
  const { body, breaths, starts } = breathed(DRY_MARS);
  const past = body.vent?.past ?? [];
  const lastWet = Math.max(...past.filter(({ flooded }) => flooded > 0).map(({ since }) => since));
  const after = breaths.filter((_, at) => starts[at].time > lastWet);
  assert.ok(after.length >= 10, `${after.length} breaths`);
  assert.ok(
    after.every(({ sea }) => sea === 0),
    after.map(({ sea }) => sea).join(", "),
  );
});

const FREE_VENUS = {
  suns: 1,
  age: 4.567 * GIGAYEAR,
  light: 1.91,
  earths: 0.815,
  water: (3.36 * EARTH_OCEAN) / (0.815 * EARTH_MASS),
  tied: false,
  seed: 11,
};
const freeVenus = once(() => breathed(FREE_VENUS));
const spelled = (past: Surface[]) =>
  past.flatMap((step) => spellsOf(step).map(({ step: { turns, ...spell } }) => spell as Surface));
const wantingFeed = spelled(pastOf(youngCoarse().body)).find(
  (step) => windowOf(step) && litOf(step) && surfaceNeed(step) === "feed",
) as Surface;
const steps = (states: Partial<Surface>[], each = 0.1 * GIGAYEAR): Surface[] =>
  states.map((state, at) => ({ ...wantingFeed, ...state, since: at * each }));
const dry = { open: 0, wet: 0, flooded: 0 };
const hot = { cold: HOTTEST_LIFE + 5 };
const frozen = { open: 0, wet: 0, flooded: 0.7, cold: 230, serpentine: 0 };
const RADIUS = 6.371e6;
const EARTH_GAP = [0.5 * GIGAYEAR, 1.3 * GIGAYEAR];
const SLICES = 100_000;

const priorWithin = (span: number) => {
  let kept = 0;
  for (let slice = 0; slice < SLICES; slice++) {
    kept += Math.cos((Math.PI * (slice + 0.5)) / SLICES / 2) ** ((2 * span) / LIGHT_WINDOW);
  }
  return 1 - kept / SLICES;
};
const OCEAN = 1.4e21;
const STURTIAN = 59 * MYR;

const frozenOver = (step: Surface) => step.flooded > 0 && step.open <= 0;
const dioxideOf = (step: Surface) => (step.gases?.[DIOXIDE] ?? 0) * step.air;
const iced = (step: Surface) => step.turns === undefined && frozenOver(step);
const thawedAt = (step: Surface) => step.turns?.dioxide.thawed ?? dioxideOf(step);
const freezesOf = (past: Surface[]) =>
  past.flatMap((step, at) => {
    if (at === 0 || !iced(step) || iced(past[at - 1])) {
      return [];
    }
    const end = past.findIndex((later, after) => after > at && !iced(later));
    return [
      { first: step, under: past.slice(at + 1, end < 0 ? undefined : end), after: past[end] },
    ];
  });

const turningOf = (past: Surface[]) =>
  past.flatMap((step, at) => {
    const { since, turns } = step;
    const span = since - (past[at - 1]?.since ?? since);
    return turns === undefined
      ? []
      : [{ since, turns, count: span / turns.period, iced: (1 - turns.warm) * turns.period }];
  });

test("a step is open to life while water lies open on its surface and is not too hot", () => {
  assert.ok(windowOf(wantingFeed) && endOf(wantingFeed) === null);
  assert.equal(windowOf({ ...wantingFeed, ...dry }), false);
  assert.equal(endOf({ ...wantingFeed, ...dry }), "dry");
  assert.equal(windowOf({ ...wantingFeed, ...hot }), false);
  assert.equal(endOf({ ...wantingFeed, ...hot }), "hot");
  assert.equal(windowOf({ ...wantingFeed, ...frozen }), false);
  assert.equal(endOf({ ...wantingFeed, ...frozen }), null);
});

test("the rate of origin is drawn evenly in its logarithm between its bounds", () => {
  const rates = Array.from({ length: 400 }, (_, seed) => chanceOf(seed).rate * GIGAYEAR);
  assert.ok(rates.every((rate) => rate >= RATE_LEAST && rate <= RATE_MOST));
  const slow = rates.filter((rate) => rate < 1).length;
  assert.ok(slow > 160 && slow < 240, `${slow} of 400 under one in a billion years`);
  assert.deepEqual(chanceOf(17).rate, chanceOf(17).rate);
});

test("the rate of oxygenic life is drawn apart from the origin, by the prior of Kipping 2020", () => {
  const draws = 4_000_000;
  const within = [MYR, 100 * MYR, 4 * GIGAYEAR, EARTH_GAP[0], EARTH_GAP[1]].map((span) => ({
    span,
    count: 0,
  }));
  for (let seed = 0; seed < draws; seed++) {
    const { rate, waits } = lightOf(seed);
    const gap = -Math.log(1 - waits.next()) / rate;
    for (const bin of within) {
      bin.count += gap < bin.span ? 1 : 0;
    }
  }
  for (const { span, count } of within.slice(0, 3)) {
    const expected = draws * priorWithin(span);
    const spread = 4 * Math.sqrt(expected * (1 - expected / draws));
    assert.ok(Math.abs(count - expected) < spread, `${span / MYR} Myr: ${count} for ${expected}`);
  }
  const [early, late] = within.slice(3).map(({ count }) => count / draws);
  assert.ok(early > 0.1 && late < 0.9, `the Earth's gap at ${early} to ${late} of the drawn`);
  for (const past of [loneCoarse().body, turned()].map(pastOf)) {
    for (let seed = 0; seed < 40; seed++) {
      const alone = originOf(past, lastOf(past), chanceOf(seed));
      const lit = originOf(past, lastOf(past), chanceOf(seed), lightOf(seed));
      assert.deepEqual({ ...lit, oxygenic: null }, alone);
      assert.ok(lit.oxygenic === null || (lit.since !== null && lit.oxygenic >= lit.since));
    }
  }
});

const oxygenicOf = (body: Physics, light: number) => {
  const past = pastOf(body);
  return originOf(past, lastOf(past), drawn(10), drawn(light)).oxygenic;
};

const partedOf = (coarser: () => Physics, finer: () => Physics, lights: number[]) =>
  lights.flatMap((light) => {
    const [coarse, fine] = [coarser, finer].map((body) => oxygenicOf(body(), light));
    assert.ok(coarse !== null && fine !== null, `${light}`);
    const near = Math.abs(coarse - fine) <= spanAt(pastOf(coarser()), coarse);
    return near ? [] : [`${light}: ${coarse} and ${fine}`];
  });

test("oxygenic life begins at the same time on an Earth of 4.12 oceans however finely the past is followed, from the settled detail", () => {
  assert.deepEqual(partedOf(wetLifeless, wetLifelessFinest, [30, 2, 0.5]), []);
});

test("oxygenic life begins at the same time on a living Earth of 4.12 oceans however finely its past is followed, from the settled detail", () => {
  assert.deepEqual(partedOf(wetFine, wetFinest, [0.5]), []);
});

test("oxygenic life begins at the same time on the lone Earth however finely the past is followed, lifeless at detail 1 and 8 and living from the settled detail", () => {
  assert.deepEqual(
    [
      ...partedOf(() => loneCoarse().body, lifeless, [30, 2, 0.5]),
      ...partedOf(fine, finest, [0.5]),
    ],
    [],
  );
});

test("life begins at the same time however finely the past is followed, within a step at the settled detail", () => {
  for (const rate of [1e3, 10, 1, 0.3]) {
    const [settled, ...others] = [lifeless(), loneCoarse().body, fine(), finest()].map((body) => {
      const past = pastOf(body);
      return originOf(past, lastOf(past), drawn(rate)).since;
    });
    assert.ok(settled !== null, `${rate}`);
    const step = spanAt(pastOf(lifeless()), settled);
    for (const other of others) {
      assert.ok(
        other !== null && Math.abs(settled - other) <= step,
        `${rate}: ${settled} and ${other}`,
      );
    }
  }
  const [one, eight] = [fine(), finest()].map(({ biota }) => biota?.since ?? null);
  assert.ok(one !== null && eight !== null);
  assert.ok(Math.abs(one - eight) <= spanAt(pastOf(fine()), one), `${one} and ${eight}`);
});

test("a quick rate starts life soon after water opens, a slow one not in four billion years, at the settled detail", () => {
  const past = pastOf(turned());
  const opened = past.find(windowOf) as Surface;
  const quick = originOf(past, lastOf(past), drawn(RATE_MOST));
  const since = quick.since as number;
  assert.ok(since > opened.since && windowOf(stepAt(past, since)));
  const opening = past
    .slice(0, past.indexOf(stepAt(past, since)) + 1)
    .findLast((step, at) => windowOf(step) && !(at > 0 && windowOf(past[at - 1]))) as Surface;
  const waited = since - opening.since;
  assert.ok(waited < 10 * MYR, `${waited / MYR} Myr of open water before life`);
  const slow = originOf(past, opened.since + 4 * GIGAYEAR, drawn(RATE_LEAST));
  assert.equal(slow.origins, 0);
  assert.ok(slow.window > 3 * GIGAYEAR);
});

test("a step that turns between ice and open sea opens the window for its warm share, whichever of its states is shown, and life in it ends as neither state ends it", () => {
  const span = 0.1 * GIGAYEAR;
  const warm = 0.2;
  const told = {
    warm,
    period: 0.02 * GIGAYEAR,
    dioxide: { froze: 100, thawed: 1e4 },
    drawn: { land: 0, sea: 0 },
  };
  const spellOf = (state: Partial<Surface>) => {
    const { cold, low, air, open, wet, flooded, heat } = { ...wantingFeed, ...state };
    return { ...wantingFeed, ...state, cold, low, air, open, wet, flooded, heat };
  };
  const seen = [
    { ...spellOf({}), turns: { ...told, other: spellOf(frozen) } },
    { ...spellOf(frozen), turns: { ...told, other: spellOf({}) } },
  ].map((step) => {
    const past = [
      { ...step, since: 0 },
      { ...wantingFeed, ...dry, since: span },
    ];
    return originOf(past, span * (1 - 1e-9), drawn(RATE_MOST));
  });
  const alone = originOf(steps([{}, dry]), span * (1 - 1e-9), drawn(RATE_MOST));
  assert.ok(alone.window > 0.9 * span, `${alone.window / span}`);
  for (const lineage of seen) {
    assert.ok(Math.abs(lineage.window / alone.window - warm) < 1e-6, `${lineage.window / span}`);
    assert.equal(lineage.ended, null);
  }
  assert.ok(Math.abs((seen[0].since as number) / (seen[1].since as number) - 1) < 1e-12);
});

test("life ends when its water dries or runs away, lives on under ice and comes back", () => {
  const states = [{}, {}, frozen, frozen, {}, dry, dry, {}, {}, hot, {}, {}, {}];
  const past = steps(states);
  const at = (index: number) => originOf(past, past[index].since, drawn(RATE_MOST));
  const first = at(1);
  assert.equal(first.origins, 1);
  assert.ok((first.since as number) < 0.01 * GIGAYEAR);
  assert.equal(at(4).since, first.since);
  assert.deepEqual(
    { ...at(5), window: 0, surface: 0, vents: 0 },
    {
      since: null,
      ended: past[5].since,
      cause: "dry",
      origins: 1,
      window: 0,
      surface: 0,
      vents: 0,
      oxygenic: null,
    },
  );
  const back = at(8);
  assert.equal(back.origins, 2);
  assert.ok((back.since as number) >= past[7].since && (back.since as number) < past[8].since);
  const ran = at(9);
  assert.deepEqual([ran.since, ran.ended, ran.cause], [null, past[9].since, "hot"]);
  const again = at(12);
  assert.equal(again.origins, 3);
  assert.ok(Math.abs(again.window - 0.7 * GIGAYEAR) < 1e-9 * GIGAYEAR, `${again.window}`);
});

test("life is drawn the same way each time and turns the hydrogen of the air into methane, at the settled detail", () => {
  const past = pastOf(fine());
  const lot = { origin: 0x5eed };
  assert.deepEqual(lineageOf(lot, past, lastOf(past)), lineageOf(lot, past, lastOf(past)));
  assert.deepEqual(probeOf({ ...WET_EARTH, detail: SETTLED }), wetFine());
  const living = livingOf(lot);
  const alive = lineageOf(lot, past, lastOf(past)).since !== null;
  assert.equal(living(lastOf(past), past) !== null, alive);
  const { biota, gases, life } = fine();
  const twin = lifeless();
  assert.ok(biota !== undefined && biota.since !== null, "the drawn life lives");
  assert.ok((twin.gases[HYDROGEN] ?? 0) > 0 && gases[HYDROGEN] === 0);
  assert.ok((gases[METHANE] ?? 0) > (twin.gases[METHANE] ?? 0));
  assert.equal(life, 0);
});

test("life planted at a set time begins then, turns oxygenic at its set time and ends without coming back", () => {
  const past = steps([{}, {}, frozen, {}, {}, dry, {}, {}]);
  const planted = { since: 0.15 * GIGAYEAR, oxygenic: 0.35 * GIGAYEAR };
  const at = (index: number) => plantedOf(past, past[index].since, planted);
  assert.deepEqual([at(0).since, at(0).origins], [null, 0]);
  assert.deepEqual(
    [at(1).since, at(2).since, at(2).origins, at(2).oxygenic],
    [null, planted.since, 1, null],
  );
  assert.deepEqual(
    [at(4).since, at(4).oxygenic, at(4).ended],
    [planted.since, planted.oxygenic, null],
  );
  assert.deepEqual(
    { ...at(7), window: 0, surface: 0, vents: 0 },
    {
      since: null,
      ended: past[5].since,
      cause: "dry",
      origins: 1,
      window: 0,
      surface: 0,
      vents: 0,
      oxygenic: null,
    },
  );
  const lot = { origin: 7, planted };
  assert.deepEqual(lineageOf(lot, past, past[4].since), at(4));
  assert.equal(livingOf(lot)(past[1].since, past.slice(0, 2)), null);
  assert.equal(livingOf(lot)(past[2].since, past.slice(0, 3))?.making, 0);
  assert.ok((livingOf(lot)(past[4].since, past.slice(0, 5))?.making ?? 0) > 0);
});

test("life may begin on a growing body, ends at the impact that finishes it and begins again once its magma ocean has frozen", () => {
  const past = steps([{}, {}, {}, {}, {}]);
  const blows = { finished: 0.25 * GIGAYEAR, frozen: 0.27 * GIGAYEAR, radius: null, speed: null };
  const at = (index: number) => originOf(past, past[index].since, drawn(RATE_MOST), null, blows);
  const young = at(2);
  assert.equal(young.origins, 1);
  assert.ok((young.since as number) < 0.01 * GIGAYEAR);
  const after = at(3);
  assert.deepEqual([after.ended, after.cause, after.origins], [blows.finished, "struck", 2]);
  const since = after.since as number;
  assert.ok(since >= blows.frozen && since < past[3].since, `${since / MYR} Myr`);
  const shut = blows.frozen - blows.finished;
  assert.ok(Math.abs(at(4).window - (0.4 * GIGAYEAR - shut)) < 1e-9 * GIGAYEAR);
});

test("each impact that melts a body whole ends the life it finds, and life begins again after each", () => {
  const past = steps([{}, {}, {}, {}, {}, {}]);
  const melts = [
    { finished: 0.12 * GIGAYEAR, frozen: 0.14 * GIGAYEAR },
    { finished: 0.15 * GIGAYEAR, frozen: 0.23 * GIGAYEAR },
  ];
  const last = { finished: 0.35 * GIGAYEAR, frozen: 0.36 * GIGAYEAR };
  const blows = { ...last, before: melts, radius: null, speed: null };
  const at = (index: number) => originOf(past, past[index].since, drawn(RATE_MOST), null, blows);
  assert.deepEqual(
    [1, 2, 3, 4].map((index) => at(index).origins),
    [1, 2, 3, 4],
  );
  assert.deepEqual([at(3).ended, at(5).ended], [melts[1].finished, last.finished]);
  const shut = [...melts, last].reduce((sum, { finished, frozen }) => sum + frozen - finished, 0);
  assert.ok(Math.abs(at(5).window - (0.5 * GIGAYEAR - shut)) < 1e-9 * GIGAYEAR);
});

test("an impact that melts the crust ends life at its moment, and a fresh wait follows from there", () => {
  const struckAt = 0.15 * GIGAYEAR;
  const past = steps([{}, {}, { struck: sterileOf(RADIUS), struckAt }, {}]);
  const blows = { finished: null, frozen: 0, radius: RADIUS, speed: null };
  const at = (index: number) => originOf(past, past[index].since, drawn(RATE_MOST), null, blows);
  assert.equal(at(1).origins, 1);
  const struck = at(2);
  assert.deepEqual([struck.ended, struck.cause, struck.origins], [struckAt, "struck", 2]);
  const since = struck.since as number;
  assert.ok(since > struckAt && since < past[2].since, `${since / MYR} Myr`);
  assert.deepEqual([at(3).since, at(3).origins], [since, 2]);
});

const SUN_FLUX = fluxOf(
  { rubble: SUN_RUBBLE, inner: SUN_BELT, outer: SUN_KUIPER, giant: JUPITER_MASS },
  null,
);
const STRUCK_EARTH: Target = {
  mass: EARTH_MASS,
  radius: RADIUS,
  icy: false,
  approach: approachOf(SUN_MASS, ASTRONOMICAL_UNIT),
  crowd: 1,
  from: 0,
};
const scripted = (draws: number[]): Random => {
  let at = 0;
  return { next: () => draws[at++] ?? 1 };
};
const gapOf = (count: number) => 1 - Math.exp(-count);
const [SMALLER, LARGER] = [0.998, 0.999];

test("a step keeps the moment of its largest blow, so of two that melt the crust in one step life ends at the larger and outlives the other", () => {
  const past = steps([{}, {}, {}, {}], 10 * MYR);
  const blows = { finished: null, frozen: 0, radius: RADIUS, speed: null };
  const laid = (draws: number[]) => {
    const { impacts, struck, struckAt } = struckOf(
      SUN_FLUX,
      STRUCK_EARTH,
      past,
      lastOf(past),
      scripted(draws),
    );
    const kept = past.map((step, at) =>
      struck[at] > 0 ? { ...step, struck: struck[at], struckAt: struckAt[at] } : step,
    );
    const lineage = originOf(kept, lastOf(kept), drawn(RATE_MOST), null, blows);
    return { sterile: impacts.sterile, kept, lineage };
  };
  const lone = laid([gapOf(20), 0, SMALLER]);
  const later = laid([gapOf(20), 0, SMALLER, gapOf(7), 0, LARGER]);
  const sooner = laid([gapOf(20), 0, LARGER, gapOf(7), 0, SMALLER]);
  const [first, second] = [lone.sterile ?? 0, later.sterile ?? 0];
  assert.ok(
    past[1].since < first && first < second && second <= past[2].since,
    `${first} ${second}`,
  );
  assert.equal(sooner.sterile, second);
  assert.equal(lone.lineage.ended, first);
  assert.deepEqual([later.kept[2].struckAt, later.lineage.ended], [second, second]);
  assert.deepEqual([sooner.kept[2].struckAt, sooner.lineage.ended], [first, first]);
  const since = sooner.lineage.since as number;
  assert.ok(since > first && since < second, `${since / MYR} Myr`);
});

test("life passes an impact that boils its sea, whose life by light ends, and one too small to boil its top", () => {
  const blows = { finished: null, frozen: 0, radius: RADIUS, speed: null };
  const lineageWith = (struck: number) => {
    const past = steps([{}, {}, {}, { water: OCEAN, struck }, {}]);
    return originOf(past, lastOf(past), drawn(RATE_MOST), drawn(RATE_MOST), blows);
  };
  const calm = lineageWith(0);
  const boiled = lineageWith(boilOf(OCEAN));
  assert.ok(boilOf(OCEAN) < sterileOf(RADIUS));
  assert.deepEqual([boiled.since, boiled.origins, boiled.ended], [calm.since, 1, null]);
  assert.ok((calm.oxygenic as number) < 0.3 * GIGAYEAR, `${calm.oxygenic}`);
  assert.ok((boiled.oxygenic as number) >= 0.3 * GIGAYEAR, `${boiled.oxygenic}`);
  assert.deepEqual(lineageWith(0.9 * scorchOf(RADIUS, OCEAN)), calm);
  assert.ok(lineageWith(scorchOf(RADIUS, OCEAN)).oxygenic !== calm.oxygenic);
});

const airOf = (methane: number, dioxide: number, oxygen = 0) =>
  GASES.map((_, index) =>
    index === METHANE ? methane : index === DIOXIDE ? dioxide : index === OXYGEN ? oxygen : 0,
  );
const OXYGEN = GASES.indexOf("oxygen");
const SERPENTINE = 3e5;
const BEFORE_INDUSTRY = 278e-6;
const land = {
  flooded: 0.7,
  low: COLD_PLACE - 30,
  serpentine: 0,
  gases: airOf(0, 0.01),
  ultraviolet: {
    ...(wantingFeed.ultraviolet as Surface["ultraviolet"] & object),
    c: 10 * LIGHT_LEAST,
  },
};

test("a flooded world opens only by vents, and only with plates", () => {
  const flooded = { ...wantingFeed, ...land, flooded: 1, gases: airOf(0.01, 0.01) };
  assert.equal(surfaceNeed(flooded), "land");
  assert.equal(ventsNeed(flooded), "plates");
  assert.equal(windowOf(flooded), false);
  const plated = { ...flooded, serpentine: SERPENTINE };
  assert.ok(windowOf(plated) && ventsNeed(plated) === null);
  assert.equal(ventsNeed({ ...plated, gases: airOf(0.01, 0.01, 1e-3) }), "oxygen");
  const lineage = originOf(steps([plated, plated, flooded]), 0.3 * GIGAYEAR, drawn(RATE_MOST));
  assert.deepEqual(
    [lineage.surface, lineage.vents, lineage.window],
    [0, 0.2 * GIGAYEAR, 0.2 * GIGAYEAR],
  );
  assert.ok((lineage.since as number) < 0.01 * GIGAYEAR);
});

const seaOf = (probe: Probe) => {
  const books: Hoard[] = [];
  const worn = new Map<Hoard, number>();
  const audit = (hoard: Hoard, breath: Breath | null) => {
    books.push(hoard);
    worn.set(hoard, breath?.dissolving ?? 0);
  };
  audits.push(audit);
  try {
    const past = pastOf(probeOf(probe));
    const bookAt = ({ since }: Surface): Hoard | null =>
      books.findLast(({ time }) => time === since) ?? null;
    const wornAt = (step: Surface) => worn.get(bookAt(step) as Hoard) ?? Number.NaN;
    return { past, bookAt, wornAt };
  } finally {
    audits.splice(audits.indexOf(audit), 1);
  }
};

test("vents open only to a sea less alkaline than their own water, and the air tells where the carbon of the sea is not followed", () => {
  const given = { flooded: 1, serpentine: SERPENTINE, air: 0 };
  const needAt = (acidity: number, air = 0) =>
    ventsNeed({ ...wantingFeed, ...land, ...given, gases: airOf(0, 1), air, acidity });
  assert.deepEqual(
    [15, VENT_ACIDITY, VENT_ACIDITY - 0.01, 6].map((acidity) => needAt(acidity)),
    ["alkaline", "alkaline", null, null],
  );
  assert.equal(needAt(VENT_ACIDITY, BAR), "alkaline");
  const { acidity: _, ...untold } = { ...wantingFeed, ...land, ...given, gases: airOf(0, 1) };
  assert.equal(ventsNeed({ ...untold, air: 0 }), "alkaline");
  assert.equal(ventsNeed({ ...untold, air: BAR }), null);
});

test("the constants of sea water stand at the values printed for checking them", () => {
  const { gas, first, second, water } = brewAt(298.15);
  const near = (found: number, printed: number, digits: number) =>
    assert.ok(Math.abs(found - printed) < 0.5001 * 10 ** -digits, `${found} for ${printed}`);
  near(Math.log(gas * 101325), -3.5617, 4);
  near(Math.log10(first), -5.8472, 4);
  near(Math.log10(second), -8.966, 4);
  near(Math.log(water), -30.434, 3);
  for (const [heat, printed] of [
    [300, -1.7508],
    [400, -0.545],
    [500, -0.6524],
    [600, -1.3489],
  ]) {
    near(Math.log(dioxideHenry(heat) / 1e9), printed, 4);
  }
  assert.ok(Math.abs(brewAt(308.16).gas / brewAt(308.14).gas - 1) < 1e-3);
  const pressAt = (heat: number) => {
    const brew = brewAt(heat);
    const protons = 10 ** -readOf(2e-3, 2.3e-3, heat);
    const ions = brew.first / protons;
    return 2e-3 / (1 + ions + (ions * brew.second) / protons) / brew.gas;
  };
  const steep = Math.log(pressAt(293.15) / pressAt(283.15)) / 10;
  assert.ok(Math.abs(steep - 0.0423) < 0.004, `${steep} a kelvin, 0.0423 measured`);
});

test("the carbon of a sea, its heat and the pressure over it fix its acidity and how far limestone stands over its rest", () => {
  const soluble = 1.54e-10 * 55.5 ** 2;
  for (const heat of [273.15, 298.15, 350]) {
    const { gas: held, first, second, water } = brewAt(heat);
    for (const dioxide of [0.1, 1, 28, 1e3, 1e5]) {
      const gas = dioxide * held;
      const rest = 10 ** -dissolvedOf(dioxide, 0, heat).acidity;
      const atRest = ((first * gas) / rest) * (1 + second / rest);
      let resting = 0;
      for (const share of [0, 0.5, 0.9, 1.5, 3, 10]) {
        const { acidity, read, saturation } = dissolvedOf(dioxide, gas + share * atRest, heat);
        const said = `${heat} K, ${dioxide} Pa, ${share} of the ions at rest: pH ${acidity}`;
        const free = 10 ** -acidity;
        const bicarbonate = (first * gas) / free;
        const carbonate = (second * bicarbonate) / free;
        const alkali = bicarbonate + 2 * carbonate + water / free - free;
        const calcium = (alkali + 0.0168) / 2;
        assert.ok(Math.abs((calcium * carbonate) / soluble / saturation - 1) < 1e-6, said);
        const wanted = Math.max(1, share) * atRest;
        assert.ok(Math.abs((bicarbonate + carbonate) / wanted - 1) < 1e-6, said);
        assert.ok(share > 1 ? saturation > 1 && acidity > resting : saturation === 1, said);
        assert.ok(Math.abs(readOf(gas + wanted, alkali, heat) - acidity) < 1e-6, said);
        assert.ok(Math.abs(readOf(gas + wanted, alkali) - read) < 1e-6, said);
        resting = acidity;
      }
    }
  }
  assert.ok(dissolvedOf(0, 0.01, 288).read > VENT_ACIDITY);
});

test("a cold sea more alkaline than the bound at its own heat is under it at the heat the water of vents was read at", () => {
  const { acidity, read } = dissolvedOf(1, 2e-3, 273.15);
  assert.ok(acidity > VENT_ACIDITY + 0.2 && read < VENT_ACIDITY, `pH ${acidity}, read ${read}`);
});

const SETTLING_POWERS = [1, 2.5];
const SHELF_TAKES = (LAND_WEATHERING + CARBONATE_WEATHERING) / EARTH_LAND;
const FLOOR_TAKES = 0.45e12 / YEAR / (1 - EARTH_LAND);

test("the sea of an Earth has the acidity of ours now and of its early sea, with limestone over its rest as what settles asks by the published powers", () => {
  const age = 4.567 * GIGAYEAR;
  const { past, bookAt, wornAt } = seaOf({ ...WET_EARTH, age, living: () => null });
  const askedAt = (step: Surface) => {
    const sent = (step.weathered ?? 0) + (step.altered ?? 0) + wornAt(step);
    const taken = SHELF_TAKES * (1 - step.flooded) + FLOOR_TAKES * step.flooded;
    return SETTLING_POWERS.map(
      (power) => 1 + (seaSaturation() - 1) * (sent / taken) ** (1 / power),
    );
  };
  const early = askedAt(stepAt(past, age - 4 * GIGAYEAR));
  for (const [ago, least, most, low, high] of [
    [4, 6.2, 7.2, Math.min(...early), Math.max(...early)],
    [2.5, 6.5, 7.7, 6.5, 15.5],
    [0.1, 8.17 - 0.3, 8.17 + 0.3, 3.5, 5],
  ]) {
    const step = stepAt(past, age - ago * GIGAYEAR);
    const soaked = (bookAt(step)?.under ?? Number.NaN) / step.water;
    const sea = dissolvedOf(partialOf(step, DIOXIDE), soaked, step.heat);
    const { acidity, read, saturation } = sea;
    const said = `${ago} billion years ago: pH ${acidity}, read ${read}, limestone ${saturation}`;
    assert.ok(Math.abs((step.acidity ?? Number.NaN) - read) < 0.01, said);
    assert.ok(acidity > least && acidity < most, said);
    assert.ok(saturation > low && saturation < high, said);
    assert.notEqual(ventsNeed(step), "alkaline", said);
  }
});

function carbonMeeting(charge: number, dioxide: number, heat: number): number {
  const { gas: held, first, second, water } = brewAt(heat);
  const gas = held * dioxide;
  let [low, high] = [0, 14];
  let ions = 0;
  for (let round = 0; round < 60; round++) {
    const middle = (low + high) / 2;
    const free = 10 ** -middle;
    const bicarbonate = (first * gas) / free;
    const carbonate = (second * bicarbonate) / free;
    ions = bicarbonate + carbonate;
    if (bicarbonate + 2 * carbonate + water / free - free < charge) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return gas + ions;
}

test("the sea over a closed floor holds its gas by Henry's law at the heat and the partial pressure each step ends with, and beside it the ions its salts meet, in every step it is open from the one that lays it on ground that was molten", () => {
  const water = (150 * OCEAN) / EARTH_MASS;
  const { past, bookAt } = seaOf({ ...EARTH, water, living: () => null });
  const molten = past.findLastIndex(({ heat }) => heat > 2000);
  const first = past.findIndex(({ sea }, at) => at > molten && sea);
  assert.ok(molten >= 0 && first > molten, `${molten} molten, ${first} the next sea`);
  let most = 0;
  const open = past.slice(first, -1).filter(({ sea }) => sea);
  assert.ok(open.length > 20, `${open.length} steps with an open sea`);
  for (const step of open) {
    const book = bookAt(step);
    const soaked = (book?.under ?? Number.NaN) / step.water;
    const charge = (book?.salt?.met ?? Number.NaN) / step.water;
    const heat = Math.max(FREEZING, step.heat);
    const asked = carbonMeeting(charge, partialOf(step, DIOXIDE), heat);
    const said = `${step.since / MYR} Myr, ${heat} K, charge ${charge}: ${soaked / asked}`;
    assert.ok(Math.abs(soaked / asked - 1) < 0.05, said);
    most = Math.max(most, asked / (partialOf(step, DIOXIDE) * brewAt(heat).gas));
  }
  assert.ok(most > 1.1, `${most} times its gas`);
});

test("the sea of an Earth under half its light has the acidity its air gives it while it is open, a lower one while frost takes the air's gas, and its own once frozen over", () => {
  const { past, bookAt } = seaOf({ ...EARTH, light: 0.5 });
  const apart: Record<"open" | "shut", number[]> = { open: [], shut: [] };
  for (const [at, step] of past.entries()) {
    const lies = step.laid === true && step.through !== true;
    assert.equal(step.acidity !== undefined, lies, `${step.since / MYR} Myr`);
    const book = bookAt(step);
    if (step.acidity !== undefined && book !== null) {
      const byAir = dissolvedOf(partialOf(step, DIOXIDE), book.under / step.water, step.heat).read;
      const state = at > 0 && frozenOver(past[at - 1]) ? "shut" : "open";
      apart[state].push(byAir - step.acidity);
    }
  }
  assert.ok(Math.min(...apart.open) > -0.01, `${Math.min(...apart.open)}`);
  assert.ok(Math.max(...apart.open) > 0.5, `${Math.max(...apart.open)}`);
  assert.ok(Math.min(...apart.shut) < -0.03, `${Math.min(...apart.shut)}`);
});

test("a frozen sea under no air at all has the acidity of its own carbon, as under the thinnest air, so vents may open to it", () => {
  const thin = { gases: GASES.map((gas) => (gas === "nitrogen" ? 1 : 0)), air: 1e-9 };
  assert.equal(partialWith({ gases: [], air: 0 }, DIOXIDE, 300), 300);
  assert.ok(Math.abs(partialWith(thin, DIOXIDE, 300) - 300) < 1e-6);
  const { past, bookAt } = seaOf({
    suns: 0.5,
    age: 2 * GIGAYEAR,
    light: 0.2,
    earths: 0.1,
    water: (4 * OCEAN) / (0.1 * EARTH_MASS),
    living: () => null,
  });
  const airless = past.filter(({ air, laid, through }) => air === 0 && laid && through !== true);
  assert.ok(airless.length >= 10, `${airless.length} steps with no air over a sea`);
  for (const step of airless.slice(0, -1)) {
    const under = bookAt(step)?.under ?? 0;
    const said = `${step.since / MYR} Myr: ${under} mol, pH ${step.acidity}`;
    assert.ok(under > 1e18, said);
    assert.ok((step.acidity ?? Number.NaN) < VENT_ACIDITY, said);
    assert.notEqual(ventsNeed(step), "alkaline", said);
  }
});

test("a world of a quiet red dwarf with land opens only by vents, its flares too few", () => {
  const mass = 0.3 * SUN_MASS;
  const age = 4.5 * GIGAYEAR;
  const { glow } = lifeOf(mass, age);
  const glare = shiningGlare(mass, age, glow);
  const c = (glare.c / glow) * EARTH_LIGHT;
  assert.ok(c < LIGHT_LEAST, `${c} W/m²`);
  const flaring = glare.flares[1] * 1e34;
  assert.ok(flaring < 8e27 / 10, `${flaring} erg/s in flares over 10^34 erg`);
  const lit = {
    ...wantingFeed,
    ...land,
    gases: airOf(0.01, 0.01),
    ultraviolet: { ...land.ultraviolet, c },
  };
  assert.equal(surfaceNeed(lit), "light");
  assert.equal(windowOf(lit), false);
  assert.equal(surfaceNeed({ ...lit, ultraviolet: land.ultraviolet }), null);
  const vented = { ...lit, serpentine: SERPENTINE };
  assert.ok(windowOf(vented) && surfaceNeed(vented) === "light");
});

test("a sea under ice with plates opens, by vents alone, and none frozen through", () => {
  const under = { ...wantingFeed, ...land, ...frozen, serpentine: SERPENTINE };
  assert.equal(surfaceNeed(under), "open");
  assert.ok(windowOf(under));
  assert.equal(windowOf({ ...under, serpentine: 0 }), false);
  assert.equal(ventsNeed({ ...under, through: true }), "sea");
  const lineage = originOf(steps([under, under]), 0.2 * GIGAYEAR, drawn(RATE_MOST));
  assert.equal(lineage.origins, 1);
  assert.deepEqual([lineage.surface, lineage.vents], [0, 0.2 * GIGAYEAR]);
});

test("oxygenic life does not begin in a sea frozen over from the start of life to its end", () => {
  const dim = probeOf({ ...EARTH, age: 3 * GIGAYEAR, light: 0.36, earths: 0.5, water: 3e-3 });
  const past = pastOf(dim);
  const quickest = originOf(past, lastOf(past), drawn(RATE_MOST), drawn(RATE_MOST));
  for (const lineage of [dim.biota ?? null, quickest]) {
    assert.ok(lineage !== null && lineage.origins >= 1);
    const since = lineage.since ?? Number.NaN;
    const ended = lineage.ended ?? 0;
    const end = ended > since ? ended : lastOf(past);
    const begun = past.findLastIndex((step) => step.since <= since);
    const lived = past.slice(begun).filter((step) => step.since <= end);
    assert.ok(begun >= 0 && lived.length > 4, `${lived.length} steps lived from ${since}`);
    assert.ok(
      lived.every((step) => step.laid === true && !litOf(step)),
      `lit between ${since} and ${end}`,
    );
    assert.equal(lineage.oxygenic, null);
  }
  for (const light of [0.3, 0.36, 0.44]) {
    for (const earths of light > 0.4 ? [0.5] : [0.5, 1, 2]) {
      const body = probeOf({ ...EARTH, age: 3 * GIGAYEAR, light, earths, water: 3e-3 });
      const label = `${earths} Earths at ${light} of the light of the Earth`;
      const life = body.biota ?? null;
      assert.ok(life !== null && life.since !== null, `${label}: no life`);
      const since = life.since;
      const begun = pastOf(body).findLastIndex((step) => step.since <= since);
      const lived = pastOf(body).slice(Math.max(0, begun));
      assert.ok(lived.length > 4, `${label}: ${lived.length} steps lived`);
      assert.ok(
        lived.every((step) => !litOf(step)),
        `${label}: lit`,
      );
      assert.equal(life.oxygenic, null, `${label}: ${life.oxygenic}`);
    }
  }
});

test("oxygenic life begins only in lit time: after a sea frozen over opens, later by the time a freeze held it dark, and in a step that turns by the share of it that one of its two states is lit, never where neither is", () => {
  const under = { ...wantingFeed, ...land, ...frozen, serpentine: SERPENTINE };
  const opened = { ...wantingFeed, ...land, serpentine: SERPENTINE };
  assert.ok(litOf(opened) && !litOf(under) && windowOf(under));
  const walked = (states: Partial<Surface>[]) => {
    const past = steps(states);
    return originOf(past, lastOf(past), drawn(RATE_MOST), drawn(10));
  };
  const bright = walked([opened, opened, opened, opened, opened, opened]);
  const thawed = walked([under, under, under, opened, opened, opened]);
  const broken = walked([opened, under, under, opened, opened, opened]);
  const never = walked([under, under, under, under, under, under]);
  const [since, onset] = [bright.since as number, bright.oxygenic as number];
  assert.ok(onset > 0.1 * GIGAYEAR && onset < 0.3 * GIGAYEAR, `${onset / GIGAYEAR}`);
  assert.deepEqual([thawed.since, broken.since, never.since], [since, since, since]);
  const near = (found: number | null, wanted: number) =>
    found !== null && Math.abs(found - wanted) < 1e-9 * GIGAYEAR;
  assert.ok(near(thawed.oxygenic, 0.3 * GIGAYEAR + onset - since), `${thawed.oxygenic}`);
  assert.ok(near(broken.oxygenic, onset + 0.2 * GIGAYEAR), `${broken.oxygenic}`);
  assert.equal(never.oxygenic, null);
  const turnsTo = (state: Partial<Surface>) => {
    const { cold, low, air, open, wet, flooded, heat } = { ...wantingFeed, ...state };
    return {
      ...under,
      turns: {
        warm: 0.5,
        period: 0.01 * GIGAYEAR,
        dioxide: { froze: 100, thawed: 1e4 },
        drawn: { land: 0, sea: 0 },
        other: { cold, low, air, open, wet, flooded, heat, serpentine: SERPENTINE },
      },
    };
  };
  const [shone, unlit] = [turnsTo(opened), turnsTo(under)];
  const litWithin = (step: Surface) => spelled([step]).some(litOf);
  assert.ok(litWithin({ ...wantingFeed, ...shone }) && !litWithin({ ...wantingFeed, ...unlit }));
  const [half, dark] = [shone, unlit].map((state) =>
    walked([state, state, state, state, state, state]),
  );
  assert.ok(half.since !== null && dark.since !== null);
  assert.ok(near(half.oxygenic, half.since + 2 * (onset - since)), `${half.oxygenic}`);
  assert.equal(dark.oxygenic, null);
  for (const past of [loneCoarse().body, turned()].map(pastOf)) {
    for (let seed = 0; seed < 40; seed++) {
      const { oxygenic } = originOf(past, lastOf(past), chanceOf(seed), lightOf(seed));
      const lit = oxygenic === null || litWithin(stepAt(past, oxygenic));
      assert.ok(lit, `${seed}: ${oxygenic}`);
    }
  }
});

test("a world with land, light and a neutral air opens by the surface only within the time a large impact rains its cyanide, from the impact on", () => {
  const speed = 17.7e3;
  const struckAt = 0.15 * GIGAYEAR;
  const blowOf = (mass: number) => (mass * speed ** 2) / 2;
  const plain = { ...wantingFeed, ...land, water: OCEAN };
  assert.equal(surfaceNeed(plain), "feed");
  const lineageWith = (mass: number, speeds: Speeds = { speed }) => {
    const past = steps([plain, plain, { ...plain, struck: blowOf(mass), struckAt }, plain, plain]);
    const blows = { finished: null, frozen: 0, radius: RADIUS, speed: speeds };
    return { past, lineage: originOf(past, lastOf(past), drawn(1e5), null, blows) };
  };
  const small = lineageWith(0.9 * FEEDING_LEAST).lineage;
  assert.deepEqual([small.window, small.origins], [0, 0]);
  const { lineage } = lineageWith(FEEDING_LEAST);
  assert.ok(Math.abs(lineage.window - FEEDING_YEARS) < 1e-9 * FEEDING_YEARS, `${lineage.window}`);
  assert.deepEqual([lineage.surface, lineage.vents], [lineage.window, 0]);
  const since = lineage.since as number;
  assert.ok(since >= struckAt && since < struckAt + FEEDING_YEARS, `${since}`);
  const torn = (until: number) =>
    lineageWith(FEEDING_LEAST, { speed, before: { until, speed: 1.1 * speed } }).lineage;
  assert.equal(torn(struckAt).window, 0);
  assert.equal(torn(0.9 * struckAt).window, lineage.window);
  const steady = originOf(steps([plain, plain]), 0.2 * GIGAYEAR, drawn(RATE_MOST));
  assert.equal(steady.window, 0);
});

test("the lone Earth stays open, by vents from its first sea and by its surface late", () => {
  const past = pastOf(turned());
  const first = past.find(windowOf) as Surface;
  const lineage = originOf(past, lastOf(past), drawn(RATE_LEAST));
  const span = lastOf(past) - first.since;
  assert.ok(first.since < 4 * MYR, `${first.since / MYR} Myr`);
  assert.ok(lineage.window > 0.99 * span, `${lineage.window / span}`);
  assert.ok(
    lineage.vents > 0.99 * span && lineage.surface < 0.2 * span,
    `${lineage.surface / span}`,
  );
  const since = fine().biota?.since as number;
  assert.ok(since > 0.5 * GIGAYEAR && since < 0.7 * GIGAYEAR, `${since / MYR} Myr`);
});

const stepsOf = ({ body, breaths }: { body: Physics; breaths: Breath[] }) => {
  const past = pastOf(body);
  assert.equal(breaths.length, past.length - 1);
  return breaths.map((breath, at) => {
    assert.ok(Math.abs(past[at].since / breath.ledger.time - 1) < 1e-4, `${at}`);
    return { breath, at, past };
  });
};
const moltenSteps = (breathing: { body: Physics; breaths: Breath[] }) =>
  stepsOf(breathing).filter(({ breath }) => breath.ledger.pool > 0);

test("no step of the lone Earth or the free Venus of 3.36 oceans holds a magma ocean in its books under a sea or plates in its walk, nor gives off gas of heated crust", () => {
  for (const breathing of [lone(), turning(), freeVenus()]) {
    const molten = moltenSteps(breathing);
    assert.ok(molten.length > 0);
    for (const { breath, at, past } of molten) {
      const step = past[at];
      const time = `${step.since / MYR} Myr`;
      assert.equal(step.flooded, 0, time);
      assert.ok(!platesOf(step), time);
      assert.equal(breath.given.metamorphic, 0, time);
    }
  }
});

test("lava, serpentine and sulfur of the lone Earth and the free Venus of 3.36 oceans read no sea where steam stands over ground above the critical point", () => {
  for (const breathing of [lone(), turning(), freeVenus()]) {
    const steamed = stepsOf(breathing).filter(
      ({ at, past }) => past[at].heat >= CRITICAL && (past[at].gases?.[WATER] ?? 0) > 0,
    );
    assert.ok(steamed.length > 0);
    for (const { breath, at, past } of steamed) {
      assert.equal(breath.sea, 0, `${past[at].since / MYR} Myr`);
    }
  }
});

test("where the climate of the lone Earth or the free Venus of 3.36 oceans floods a sea, its lava, serpentine and sulfur read that share, more by no more than the water its air holds", () => {
  for (const breathing of [lone(), turning(), freeVenus()]) {
    const wet = stepsOf(breathing).filter(({ at, past }) => past[at].flooded > 0);
    assert.ok(wet.length > 0);
    const { mass, radius } = breathing.body;
    const spread = (4 * Math.PI * radius ** 2) / gravityOf(mass, radius);
    for (const { breath, at, past } of wet) {
      const { since, flooded, water, gases = [], air } = past[at];
      const lying = Math.max(0, water - gases[WATER] * air * spread);
      assert.ok(
        trim(breath.sea) >= flooded && trimDown((breath.sea * lying) / water) <= flooded,
        `${since / MYR} Myr: ${breath.sea} over ${flooded}`,
      );
    }
  }
});

test("the lone Earth's magma ocean ends in its books at the step its walk rains out, at detail 8 and 16 alike", () => {
  const [coarse, finer] = [youngSettled, youngFinest].map((breathing) => {
    const molten = moltenSteps(breathing());
    const { at, past } = molten[molten.length - 1];
    assert.ok(past[at + 1].flooded > 0, `${past[at + 1].since / MYR} Myr`);
    return { end: past[at].since, step: past[at].since - past[at - 1].since };
  });
  assert.ok(Math.abs(coarse.end - finer.end) <= coarse.step, `${coarse.end / MYR} Myr`);
});

const WINDOWED = [
  { ...YOUNG_EARTH, whole: 30 * MYR },
  { ...FREE_VENUS, whole: 20 * MYR },
];
const windowed = once(() => WINDOWED.map((probe) => ({ probe, ...breathed(probe) })));
const solidusUnder = (step: Surface) => meltingAt(step.air, partialOf(step, WATER));

test("through the last magma ocean of the lone Earth and the free Venus of 3.36 oceans their books hold the ground at or above the solidus their walk reads, and not above it once its heat is spent", () => {
  for (const { probe, body } of windowed()) {
    const frozen = body.whole?.frozen ?? 0;
    const past = pastOf(body);
    const inside = past.filter(({ since }) => since > probe.whole && since <= frozen);
    assert.ok(frozen > probe.whole && inside.length > 0, `${frozen / MYR} Myr`);
    for (const step of inside) {
      const melts = solidusUnder(step);
      assert.ok(step.heat >= trim(melts), `${step.since / MYR} Myr: ${step.heat} K`);
    }
    const after = past.find(({ since }) => since > frozen);
    const over = after === undefined ? Number.NaN : after.heat - trim(solidusUnder(after));
    assert.ok(over <= 0, `${after?.since} s: ${over} K`);
  }
});

test("over the last magma ocean of the free Venus of 3.36 oceans its books hold its whole rock molten while the heat of the impact covers it, and less as it is spent", () => {
  const { probe, body, breaths } = windowed()[1];
  const frozen = body.whole?.frozen ?? 0;
  const whole = body.rock * body.mass;
  const pools = stepsOf({ body, breaths })
    .filter(({ at, past }) => past[at].since > probe.whole && past[at].since <= frozen)
    .map(({ breath }) => breath.ledger.pool);
  assert.ok(pools.length > 2, `${pools.length}`);
  assert.ok(Math.abs(pools[0] / whole - 1) < 1e-6, `${pools[0] / whole}`);
  for (const [at, pool] of pools.slice(1).entries()) {
    assert.ok(pool <= pools[at] * (1 + 1e-9), `${at}: ${pool / whole}`);
  }
  assert.ok(pools[pools.length - 1] < 0.5 * whole, `${pools[pools.length - 1] / whole}`);
});

const STEAM_TWIN = {
  suns: 1,
  age: 6.6 * GIGAYEAR,
  light: 15,
  earths: 2.29,
  water: (1000 * EARTH_OCEAN) / (2.29 * EARTH_MASS),
  tied: false,
  seed: 11,
};
const steamTwin = once(() => breathed(STEAM_TWIN));
const steamTwinSettled = once(() => breathed({ ...STEAM_TWIN, detail: SETTLED }));
const meltsOf = (step: Surface) => step.heat >= trimDown(solidusUnder(step));
const crossesSolidus = (past: Surface[], at: number) =>
  at > 0 && meltsOf(past[at - 1]) !== meltsOf(past[at]);

test("where the walk of Elral's steam twin, the lone Earth or the free Venus of 3.36 oceans holds its ground molten, its books hold melt, and where it holds it solid none but in the last magma ocean, a step within which it crosses its solidus aside", () => {
  const rock = (body: Physics) => body.rock * body.mass;
  for (const breathing of [steamTwin(), steamTwinSettled(), lone(), turning(), freeVenus()]) {
    const whole = rock(breathing.body);
    let solid = 0;
    for (const { breath, at, past } of stepsOf(breathing)) {
      const { pool } = breath.ledger;
      const time = `${past[at].since / MYR} Myr: ${pool}`;
      if (crossesSolidus(past, at)) {
        continue;
      }
      if (meltsOf(past[at])) {
        assert.ok(pool > 0, time);
      } else {
        solid += 1;
        assert.ok(pool === 0 || Math.abs(pool / whole - 1) < 1e-9, time);
      }
    }
    assert.ok(solid > 0);
  }
  for (const breathing of [steamTwin(), steamTwinSettled()]) {
    const molten = stepsOf(breathing).filter(({ at, past }) => meltsOf(past[at]));
    assert.ok(molten.length > 0.75 * stepsOf(breathing).length);
  }
});

test("the melt of Elral's steam twin at each time its walks at detail 1 and 8 share moves by no more than over its coarse step, or 2·10^-3", () => {
  const coarse = stepsOf(steamTwin());
  const finer = stepsOf(steamTwinSettled());
  let shared = 0;
  for (let at = 1; at < coarse.length; at++) {
    const { time, pool } = coarse[at].breath.ledger;
    const twin = finer.find(({ breath }) => Math.abs(breath.ledger.time / time - 1) < 1e-4);
    if (twin === undefined || !(pool > 0)) {
      continue;
    }
    shared += 1;
    const moved = Math.abs(pool - coarse[at - 1].breath.ledger.pool);
    const off = Math.abs(twin.breath.ledger.pool - pool);
    assert.ok(off <= moved + 2e-3 * pool, `${time / MYR} Myr: ${off / pool} over ${moved / pool}`);
  }
  assert.ok(shared > 20, `${shared}`);
});

test("the crust the lone Earth carries down now gives off the 1.2·10^12 mol a year of the Earth's at a ratio of 0.25", () => {
  for (const { breaths } of [lone(), turning()]) {
    const [before, last] = breaths.slice(-2).map(({ ledger }) => ledger);
    const carried =
      (last.flows.metamorphosed - before.flows.metamorphosed) / (last.time - before.time);
    const given = (reductantsOf(0, 0, carried, 0, 0, 0.2).metamorphic * YEAR) / 1e12;
    assert.ok(Math.abs(given / 1.2 - 1) < 0.04, `${given}`);
  }
});

test("the gas a mantle is shown to give reads the redox the oxygen its magma and crust took left it", () => {
  const wetter = breathed({ ...FREE_VENUS, water: (5 / 3.36) * FREE_VENUS.water });
  const raised = [freeVenus(), wetter].map(({ body, breaths }) => {
    const { magma, rock } = breaths[breaths.length - 1].ledger;
    const held = redoxHeld(EARTH_REDOX, body.rock * body.mass, magma + rock);
    const { vent } = body;
    assert.ok(vent !== undefined && vent.redox === EARTH_REDOX);
    assert.ok(Math.abs(vent.redoxNow - held) < 1e-2, `${vent.redoxNow} ${held}`);
    const warmth = warmthOf(body, null);
    assert.ok(warmth !== null && warmth.given !== null);
    assert.deepEqual(
      warmth.given,
      givenOf({ carbon: vent.carbon, redox: vent.redoxNow }, warmth.venting),
    );
    return held - EARTH_REDOX;
  });
  assert.ok(raised[0] > 0 && raised[1] > 0.1, `${raised}`);
});

const freeVenusSettled = once(() => breathed({ ...FREE_VENUS, detail: SETTLED }));

test("the last magma ocean of the lone Earth and the free Venus of 3.36 oceans freezes at a time that moves between details by no more than the coarse step there", () => {
  const frozenOf = (body: Physics) => body.whole?.frozen ?? 0;
  for (const [coarse, finer, detail] of [
    [youngCoarse().body, youngSettled().body, 1],
    [youngSettled().body, youngFinest().body, SETTLED],
    [freeVenus().body, freeVenusSettled().body, 1],
  ] as const) {
    const end = frozenOf(coarse);
    const step = end * (10 ** (1 / (8 * detail)) - 1);
    const moved = Math.abs(frozenOf(finer) - end);
    assert.ok(moved <= step, `${end / MYR} Myr moved ${moved / MYR} over ${step / MYR}`);
  }
});
const crustBooksOf = (breaths: Breath[]) => {
  let before = EMPTY_LEDGER;
  return breaths.map((breath) => {
    const { time, flows } = breath.ledger;
    const book = {
      time,
      held: before.flows.crust,
      made: flows.melted - before.flows.melted,
      buried: flows.buried - before.flows.buried,
      sunk: breath.sinking * (time - before.time),
      crust: flows.crust,
    };
    before = breath.ledger;
    return book;
  });
};

test("crust sinks to the mantle only as it leaves the crust, never more than was held and made over any span, and stays in the books of the lone Earth and the free Venus of 3.36 oceans at detail 1 and 8", () => {
  for (const breathing of [loneCoarse(), lone(), turning(), freeVenus(), freeVenusSettled()]) {
    const books = crustBooksOf(breathing.breaths);
    assert.ok(books.some(({ sunk }) => sunk > 0));
    for (const { time, held, made, sunk, crust } of books) {
      const at = `${time / MYR} Myr`;
      assert.ok(sunk >= 0, at);
      assert.ok(Math.abs(held + made - sunk - crust) <= 1e-9 * (held + made), at);
    }
    for (let from = 0; from < books.length; from++) {
      let [sunk, made] = [0, 0];
      for (const book of books.slice(from)) {
        sunk += book.sunk;
        made += book.made;
        const span = `${books[from].time / MYR} to ${book.time / MYR} Myr`;
        assert.ok(sunk <= (made + books[from].held) * (1 + 1e-9), span);
      }
    }
  }
  for (const breathing of [freeVenus(), freeVenusSettled()]) {
    const growing = crustBooksOf(breathing.breaths).filter(
      ({ held, made, crust, buried }) => buried > 0 && crust >= (held + made) * (1 - 1e-9),
    );
    assert.ok(growing.length > 0);
    for (const { time, made, sunk, held } of growing) {
      const rounding = 4 * Number.EPSILON * (held + made);
      assert.ok(sunk <= 1e-9 * made + rounding, `${time / MYR} Myr: ${sunk / made} of made sunk`);
    }
  }
});

test("the crust the lone Earth and the free Venus of 3.36 oceans sink over a life does not hang on the detail of their past, beyond what their walks make and hold apart", () => {
  const lifeOf = (breaths: Breath[]) => {
    const books = crustBooksOf(breaths);
    return {
      sunk: books.reduce((sum, { sunk }) => sum + sunk, 0),
      made: books.reduce((sum, { made }) => sum + made, 0),
      held: books[books.length - 1].crust,
    };
  };
  for (const [coarse, settled] of [
    [loneCoarse(), lone()],
    [freeVenus(), freeVenusSettled()],
  ]) {
    const [one, eight] = [coarse, settled].map(({ breaths }) => lifeOf(breaths));
    const apart = Math.abs(one.made - eight.made) + Math.abs(one.held - eight.held);
    assert.ok(
      Math.abs(one.sunk - eight.sunk) <= apart * (1 + 1e-9),
      `${one.sunk} at detail 1, ${eight.sunk} at 8, ${apart} apart in the walks`,
    );
  }
});

const IRON_WEIGHT = 0.055845;
const heatingOf = (breaths: Breath[]) => {
  let before = EMPTY_LEDGER;
  return breaths.map((breath) => {
    const { time, flows, ferric } = breath.ledger;
    const standing = Math.max(0, before.flows.crust);
    const passed = Math.max(
      standing + Math.max(0, flows.melted - before.flows.melted),
      flows.crust,
    );
    const mixed =
      passed > 0
        ? (before.ferric * standing + breath.fresh * (passed - standing)) / passed
        : before.ferric;
    const span = time - before.time;
    const iron = (passed * CRUST_IRON) / IRON_WEIGHT;
    const heated =
      breath.given.metamorphic > 0 ? flows.metamorphosed - before.flows.metamorphosed : 0;
    const width = (1 - mixed) / 2 ** SETTLE_HALVINGS;
    const rate = span > 0 ? heated / span : 0;
    const book = {
      time,
      gas: breath.given.metamorphic * span,
      oxidized: (ferric - mixed) * iron - 4 * breath.taking * span,
      width:
        iron * width +
        2 * span * (metamorphicOf(rate, ferric - width) - metamorphicOf(rate, ferric + width)),
      taken: breath.taking * span,
      heated,
    };
    before = breath.ledger;
    return book;
  });
};

test("the gas the crust of the free Venus of 3.36 oceans gives off in each step is what makes its iron ferric in its books, to the settle's width, with what lava takes, at detail 1 and 8", () => {
  for (const breathing of [freeVenus(), freeVenusSettled()]) {
    const books = heatingOf(breathing.breaths);
    assert.ok(books.filter(({ gas, taken }) => gas > 0 && taken > 0).length > 10);
    for (const { time, gas, oxidized, width } of books) {
      const off = Math.abs(oxidized - 2 * gas);
      assert.ok(off <= width, `${time / MYR} Myr: ${off} over ${width}`);
    }
  }
});

test("the redox of oxygen, iron and hydrogen stays in the books of the lone Earth and the free Venus of 3.36 oceans in each step at detail 1 and 8: what air, sea, melt, mantle and crust hold moves by what lost water frees and the gas that reduces leaves unpaid, less what sulfur, the organic store, burning and weathering take, to the settle's width", () => {
  const crustOxygenOf = (crust: number, ferric: number) =>
    (Math.max(0, crust) * CRUST_IRON * ferric) / IRON_WEIGHT / 4;
  const heldOf = ({ oxygen, dissolved, magma, rock, flows, ferric }: Ledger) =>
    oxygen + dissolved + magma + rock + crustOxygenOf(flows.crust, ferric);
  for (const breathing of [loneCoarse(), lone(), turning(), freeVenus(), freeVenusSettled()]) {
    let source = 0;
    for (const [at, breath] of breathing.breaths.entries()) {
      const start = breathing.starts[at];
      const { ledger, given } = breath;
      const span = ledger.time - start.time;
      assert.equal(breath.lived, null);
      const passed = Math.max(
        Math.max(0, start.flows.crust) + Math.max(0, ledger.flows.melted - start.flows.melted),
        Math.max(0, ledger.flows.crust),
      );
      const width = (1 - Math.min(start.ferric, breath.fresh)) / 2 ** SETTLE_HALVINGS;
      const rate =
        span > 0 && given.metamorphic > 0
          ? (ledger.flows.metamorphosed - start.flows.metamorphosed) / span
          : 0;
      const settling =
        (passed * CRUST_IRON * width) / IRON_WEIGHT / 4 +
        0.5 *
          span *
          (metamorphicOf(rate, ledger.ferric - width) - metamorphicOf(rate, ledger.ferric + width));
      const freed = (ledger.freed - start.freed) / (2 * 0.016);
      const unpaid =
        PYRITE_OXYGEN * breath.pyrite * span +
        2 * breath.methane * span +
        0.5 * breath.spare * span;
      const taken =
        0.5 * (given.sulfur + given.organic) * span +
        0.5 * SULFATE_HYDROGEN * breath.sulfur * span +
        (breath.burning + breath.weathered) * span;
      const moved = heldOf(ledger) - heldOf(start);
      const off = Math.abs(moved - (freed + unpaid - taken));
      const scale = heldOf(ledger) + heldOf(start) + freed + unpaid + taken;
      const allowed = settling + 1e-9 * scale;
      assert.ok(off <= allowed, `${ledger.time / MYR} Myr: ${off} over ${allowed}`);
      const gas = 0.5 * (given.volcanic + given.serpentine) * span;
      source = gas > 0 ? Math.max(source, gas / allowed) : source;
    }
    assert.ok(source > 1e3, `${source}`);
  }
});

test("the gas the crust of the free Venus of 3.36 oceans gives off does not hang on the detail of its past: up to the last moment the walks at detail 1, 2 and 8 all book, the first two give within 5 percent of what the last does", () => {
  const middle = breathed({ ...FREE_VENUS, detail: 2 });
  const walks = [freeVenus(), middle, freeVenusSettled()].map(({ breaths }) => heatingOf(breaths));
  const until = walks[0][walks[0].length - 1].time;
  const [one, two, eight] = walks.map((books) => {
    const booked = books.filter(({ time }) => time <= until * (1 + 1e-9));
    assert.ok(Math.abs(booked[booked.length - 1].time / until - 1) < 1e-6, `${until / MYR} Myr`);
    return booked.reduce((sum, { gas }) => sum + gas, 0);
  });
  for (const gas of [one, two]) {
    assert.ok(Math.abs(gas / eight - 1) <= 0.05, `${gas} by ${until / MYR} Myr, ${eight} at 8`);
  }
});

const dimmedLate = (span: number, share = 0.6) => ({
  from: 3.9 * GIGAYEAR,
  to: 3.9 * GIGAYEAR + span,
  share,
});

const opensAgain = (body: Physics): number => {
  const past = pastOf(body);
  const onset = body.biota?.oxygenic ?? null;
  assert.ok(onset !== null, "the drawn life turns oxygenic");
  const freezes = freezesOf(past).filter(({ first }) => first.since > onset);
  for (const { first, after } of freezes) {
    const at = `${first.since / MYR} Myr`;
    assert.ok(after !== undefined, `${at}: frozen to its age`);
    assert.ok(
      after.since - first.since <= STURTIAN,
      `${at}: ${(after.since - first.since) / MYR} Myr`,
    );
    assert.ok(
      thawedAt(after) > dioxideOf(first),
      `${at}: ${dioxideOf(first)} to ${thawedAt(after)} Pa`,
    );
  }
  for (const { since, turns, iced } of turningOf(past).filter(({ since }) => since > onset)) {
    assert.ok(iced <= STURTIAN, `${since / MYR} Myr: ${iced / MYR} Myr`);
    assert.ok(turns.dioxide.thawed > turns.dioxide.froze, `${since / MYR} Myr`);
  }
  assert.ok(past[past.length - 1].open > 0);
  return freezes.length;
};

test("an Earth whose life turns oxygenic opens within the Sturtian of each freeze, with more carbon dioxide, and is open at its age, at the settled detail", () => {
  opensAgain(fine());
});

test("an Earth whose life has turned oxygenic, frozen over late as its star is dimmed for two million years, opens within the Sturtian, with more carbon dioxide, and is open and alive at its age", async (t) => {
  for (const share of [0.58, 0.62]) {
    await t.test(`dimmed to ${share}`, () => {
      const dimmed = dimmedLate(2 * MYR, share);
      const body = probeOf({ ...LONE, detail: 16 * SETTLED, dimmed });
      assert.equal(opensAgain(body), 1);
      assert.equal(body.biota?.ended, null);
    });
  }
});

test("the freezes of an Earth that turns between ice and open sea end as carbon dioxide builds up, at the settled detail", () => {
  const past = pastOf(turned());
  const turning = turningOf(past);
  assert.ok(turning.length > 0, "the lifeless Earth turns");
  for (const { since, turns } of turning) {
    const { froze, thawed } = turns.dioxide;
    assert.ok(thawed > froze, `${since / MYR} Myr: ${froze} to ${thawed} Pa`);
  }
  const freezes = freezesOf(past);
  for (const { first, under, after } of freezes) {
    const at = `${first.since / MYR} Myr`;
    const held = [first, ...under.slice(-1)].map(dioxideOf);
    assert.ok(after !== undefined, `${at}: frozen to its age`);
    assert.ok(
      under.length === 0 || held[1] > held[0],
      `${at}: ${held.join(" to ")} Pa under the ice`,
    );
    assert.ok(thawedAt(after) > held[0], `${at}: ${held[0]} to ${thawedAt(after)} Pa`);
  }
});

test("a freeze of an Earth that turns between ice and open sea weathers no land under its ice, at the settled detail", () => {
  for (const { first, under } of freezesOf(pastOf(turned()))) {
    assert.ok(
      under.every(({ weathered }) => weathered === 0),
      `${first.since / MYR} Myr`,
    );
  }
  const iced = pastOf(turned()).filter((step) => step.turns !== undefined && frozenOver(step));
  assert.ok(iced.length > 0, "none of its turns is seen under ice");
  for (const { since, weathered } of iced) {
    assert.equal(weathered, 0, `${since / MYR} Myr`);
  }
});

const VOLCANOES_NOW = 7.5e12 / YEAR;

test("an Earth whose young rock gives less gas than ours now freezes over and thaws in turns, and one that gives more stays open, as Haqq-Misra and others (2016, their figure 2) find under 0.7 of the light", () => {
  const youth = (body: Physics) => {
    const past = pastOf(body);
    const [from, to] = [0.1 * GIGAYEAR, GIGAYEAR];
    const within = past.filter(({ since }) => since > from && since < to);
    const drawnIn = within.map(({ since, weathered: land = 0, altered: sea = 0, turns }) => {
      const drawn = turns?.drawn ?? { land, sea };
      return (drawn.land + drawn.sea) * spanAt(past, since);
    });
    return {
      turns: turningOf(past)
        .filter(({ since }) => since > from && since < to)
        .reduce((sum, { count }) => sum + count, 0),
      frozen: freezesOf(past).filter(({ first }) => first.since > from && first.since < to),
      drawn: drawnIn.reduce((sum, drawn) => sum + drawn, 0) / (to - from),
    };
  };
  const [poor, rich] = [youth(poorLifeless()), youth(wetLifeless())];
  const told = `${poor.turns} turns at ${poor.drawn / VOLCANOES_NOW} of today's gas, ${rich.turns} at ${rich.drawn / VOLCANOES_NOW}`;
  assert.ok(poor.drawn < VOLCANOES_NOW && rich.drawn > VOLCANOES_NOW, told);
  assert.ok(poor.turns >= 3 && rich.turns === 0 && rich.frozen.length === 0, told);
  assert.ok(
    poor.frozen.every(({ after }) => after !== undefined),
    told,
  );
});

const GLACIATIONS = [3 * MYR, 58 * MYR];

const EARTH_WATER = (4.12 * OCEAN) / EARTH_MASS;

const frozenLate = (span: number, detail: number) => {
  const dimmed = dimmedLate(span);
  const books: Hoard[] = [];
  const audit = (hoard: Hoard) => {
    books.push(hoard);
  };
  audits.push(audit);
  let past: Surface[] = [];
  try {
    past = pastOf(probeOf({ ...EARTH, water: EARTH_WATER, detail, living: () => null, dimmed }));
  } finally {
    audits.splice(audits.indexOf(audit), 1);
  }
  const late = freezesOf(past).filter(({ first }) => first.since > 3.8 * GIGAYEAR);
  assert.equal(late.length, 1, `${late.length} freezes`);
  return { ...late[0], books };
};
const dimmedShortly = once(() => frozenLate(2 * MYR, 16 * SETTLED));

test("an Earth without life that its star freezes over late, dimmed to 0.6 for two million years, opens before the longer glaciation of the Earth has passed, with its sea's carbon apart from its air's", () => {
  const { first, after, books } = dimmedShortly();
  assert.ok(after !== undefined, "frozen to its age");
  const lasted = after.since - first.since;
  assert.ok(lasted <= GLACIATIONS[1], `${lasted / MYR} Myr`);
  for (const { time, surface, under } of books) {
    assert.ok(under >= 0 && under <= surface, `${time / MYR} Myr: ${under} of ${surface}`);
  }
});

test("a late freeze of an Earth without life weathers no land under its ice and ends with more carbon dioxide than it began with", () => {
  const { first, under, after } = dimmedShortly();
  assert.ok(under.length > 0, `${under.length} steps under ice`);
  assert.ok(under.every(({ weathered }) => weathered === 0));
  assert.ok(after !== undefined && dioxideOf(after) > dioxideOf(first));
});

test("an Earth without life that its star freezes over late, dimmed to 0.6 for two million years, stays frozen as long as the shorter glaciation of the Earth", {
  todo: "it opens after 2.5 million years where the shorter glaciation lasted 3.0 or more, at 0.015 to 0.030 bar of carbon dioxide where 0.1 to 0.29 end the published snowballs, as its ice lies under the clouds of today's Earth: issue #584",
}, () => {
  const { first, after } = dimmedShortly();
  const lasted = (after?.since ?? Number.POSITIVE_INFINITY) - first.since;
  assert.ok(lasted >= GLACIATIONS[0], `${lasted / MYR} Myr`);
});

test("rock gives an Earth held frozen over the 0.1 to 0.29 bar of carbon dioxide that end the published snowballs in the time the glaciations of the Earth lasted, what its sea takes among it", () => {
  const { first, under } = frozenLate(40 * MYR, SETTLED * SETTLED);
  const [soonest, latest] = [1e4, 2.9e4].map((wanted) => {
    const reached = under.find((step) => partialOf(step, DIOXIDE) >= wanted);
    assert.ok(reached !== undefined, `never ${wanted} Pa`);
    return reached.since - first.since;
  });
  const [least, most] = GLACIATIONS;
  assert.ok(soonest >= least && latest <= most, `${soonest / MYR} to ${latest / MYR} Myr`);
});

const PLANTS_LEAST = 10e-6;
const HOLLAND_SPREAD = 10 / (10 - 3.3);
const TURNOVER = (1.25e21 / 1.25e12) * YEAR;

const partsOf = (body: Physics) => {
  const moles = body.gases.map((share, at) => (HEAVY[at] ? share / WEIGHT_LIST[at] : 0));
  const dry = moles.reduce((sum, mole) => sum + mole, 0);
  return dry > 0 ? moles[DIOXIDE] / dry : 0;
};
const bookedOf = ({ books }: ReturnType<typeof breathed>) =>
  books.slice(1).map(({ hoard, breath }, at) => ({
    hoard,
    before: books[at].hoard,
    span: hoard.time - books[at].hoard.time,
    buried: breath?.lived?.buried ?? null,
    back: (breath?.heated ?? 0) + (breath?.weathered ?? 0),
  }));

const givesBack = (from: number) => {
  const settled = bookedOf(wetLiving()).filter(({ hoard }) => hoard.time > from);
  assert.ok(settled.length > 10, `${settled.length}`);
  for (const { hoard, buried, back } of settled) {
    const ratio = (buried ?? 0) / back;
    const at = `${hoard.time / GIGAYEAR}`;
    assert.ok(ratio > 1 / HOLLAND_SPREAD && ratio < HOLLAND_SPREAD, `${at}: ${ratio}`);
  }
};

test("an Earth whose life turns oxygenic gives back by heat and oxygen what it buries, within the spread of Holland (2002), over its last half billion years, at the settled detail", () => {
  givesBack(EARTH.age - 0.5 * GIGAYEAR);
});

test("an Earth whose life turns oxygenic gives back by heat and oxygen what it buries, within the spread of Holland (2002), once its store has turned over, at the settled detail", {
  todo: "it buries 0.655 of what it gives back as that time begins, as the store from before its oxygen still drains: issue #695",
}, () => {
  givesBack((wetFine().biota?.oxygenic as number) + TURNOVER);
});

test("what an Earth with life buries stays in its organic store until heat or oxygen gives it back, and its carbon is kept", () => {
  const booked = bookedOf(loneLiving());
  const oxygenic = booked.filter(({ buried }) => buried !== null);
  assert.ok(oxygenic.length > 50, `${oxygenic.length}`);
  for (const { hoard, before, span, buried, back } of [...booked, ...bookedOf(turning())]) {
    const held =
      hoard.mantle +
      hoard.crust +
      hoard.store +
      hoard.surface +
      hoard.fled +
      hoard.organic +
      hoard.methane;
    const at = `${hoard.time / GIGAYEAR}`;
    assert.ok(Math.abs(held - hoard.gathered) <= 1e-9 * hoard.gathered, at);
    const laid = hoard.organic - before.organic + back * span;
    assert.ok(laid >= -1e-9 * before.organic, `${at}: ${laid}`);
    if (buried !== null) {
      const due = buried * span;
      assert.ok(Math.abs(laid - due) <= 1e-2 * due + 1e-9 * hoard.organic, `${at}: ${laid / due}`);
    }
  }
});

test("an Earth whose life turns oxygenic does not freeze over once its burial and its return agree, at the settled detail", () => {
  const onset = fine().biota?.oxygenic as number;
  const agreed = bookedOf(loneLiving()).find(
    ({ hoard, buried, back }) =>
      hoard.time > onset && buried !== null && buried < HOLLAND_SPREAD * back,
  );
  assert.ok(agreed !== undefined, "burial and return agree");
  const later = pastOf(fine()).filter(({ since }) => since >= agreed.hoard.time);
  assert.ok(later.length > 50, `${later.length}`);
  assert.ok(
    later.every((step) => !frozenOver(step)),
    `${agreed.hoard.time / GIGAYEAR}`,
  );
});

test("an Earth whose life turns oxygenic keeps its carbon dioxide within a factor of two of its lifeless twin and over the 10 parts in a million of plants, at the settled detail", () => {
  const living = partsOf(fine());
  const twin = partsOf(lifeless());
  assert.ok(living > twin / 2 && living < 2 * twin, `${living} against ${twin}`);
  assert.ok(living > PLANTS_LEAST, `${living}`);
});

test("an Earth with the Earth's carbon whose life turns oxygenic keeps within a factor of three of the carbon dioxide of the Earth before industry, at the settled detail", () => {
  const earth = probeOf({ ...EARTH, water: EARTH_WATER, detail: SETTLED });
  assert.ok((earth.biota?.oxygenic ?? null) !== null, "the drawn life turns oxygenic");
  const parts = partsOf(earth);
  assert.ok(parts > BEFORE_INDUSTRY / 3 && parts < 3 * BEFORE_INDUSTRY, `${parts}`);
});
