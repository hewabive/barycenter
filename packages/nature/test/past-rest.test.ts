import assert from "node:assert/strict";
import { test } from "node:test";
import { audits } from "../src/books.ts";
import { CLOSED_FLOOR, type Hoard } from "../src/carbon.ts";
import { PLATES_HOTTEST, platesOf } from "../src/heat.ts";
import { GIGAYEAR, gravityOf, YEAR } from "../src/physics.ts";
import { pooledOver } from "../src/pool.ts";
import { type Dimmed, type Probe, probeOf } from "../src/probe.ts";
import { droveBetween } from "../src/shaped.ts";
import { bracketedRoot } from "../src/solve.ts";
import { GASES, type Physics } from "../src/types.ts";
import { eventFloor } from "../src/water.ts";
import {
  AT_STEPS,
  CUT_AFTER,
  DIMMING,
  dimmingShare,
  HELD_BY_TIDES,
  HELD_LIGHTS,
  HELD_LIGHTS_DRAWN,
  HELD_MAKE,
  HELD_WORLD,
  inThree,
  LEAN_LIGHT,
  LEAN_SEA,
  labelOf,
  ONE_PAST,
  PARTS,
  type Parting,
  POOR_SEA,
  partedAt,
  type ReadAtSteps,
  SEAS,
  type SeaWorld,
  SHALLOW_SEAS,
  stepAt,
  WALKED,
  WALKED_BETWEEN,
  type WalkedWorld,
} from "./pasts.ts";

const SHORT_STEP = 1e-4;
const CLOSING_ORBITS = Array.from({ length: 8 }, (_, at) => (140 + at) / 1000);
const CLOSED_AFTER = 1.05;
const CHANGED_AT = 0.5;
const CHANGED_BY = [3, 0.3];

const closingAt = (orbit: number, age: number, dimmed?: Dimmed): Physics =>
  probeOf({
    suns: 0.246,
    orbit,
    earths: 0.113,
    water: 0.107,
    tied: true,
    age,
    ...(dimmed === undefined ? {} : { dimmed }),
  });

const freezingOf = (orbit: number) => {
  const later = closingAt(orbit, GIGAYEAR);
  const past = later.vent?.past ?? [];
  const freezes = past.find(({ open }, at) => open === 0 && (past[at - 1]?.open ?? 0) > 0);
  assert.ok(freezes !== undefined, `at ${orbit} astronomical units it never freezes over`);
  const [from, to] = stepAt(freezes.since).map((each) => each * GIGAYEAR);
  const closed = freezes.since;
  return {
    later,
    closed,
    to,
    within: [closed - CUT_AFTER * (closed - from), closed + CUT_AFTER * (to - closed)],
  };
};

test("a given sea keeps one past read in the step in which it freezes over, before and after it freezes, and later", () => {
  for (const orbit of CLOSING_ORBITS) {
    const { later, to, within } = freezingOf(orbit);
    for (const age of [...within, CLOSED_AFTER * to]) {
      const early = closingAt(orbit, age);
      const label = `at ${orbit}, read at ${age / GIGAYEAR}`;
      assert.equal(early.vent?.past.at(-1)?.since, age, label);
      assert.deepEqual(partedAt(early, later), [], label);
    }
  }
});

test("a given sea read in the step in which it freezes over is the same whatever its star does after its age in that step, and holds nothing after its age", () => {
  for (const orbit of CLOSING_ORBITS.filter((_, at) => at % 2 === 0)) {
    const { closed, to, within } = freezingOf(orbit);
    for (const age of within) {
      const last = Math.max(age, closed);
      const changed = last + CHANGED_AT * (to - last);
      const read = (share: number) =>
        closingAt(orbit, age, { from: changed, to: 10 * GIGAYEAR, share });
      const kept = read(1);
      const label = `at ${orbit}, read at ${age / GIGAYEAR}`;
      const sinces = (kept.vent?.past ?? []).map(({ since }) => since);
      assert.equal(sinces.at(-1), age, label);
      assert.ok(
        sinces.slice(0, -1).every((since) => since < age),
        label,
      );
      for (const share of CHANGED_BY) {
        assert.deepEqual(
          read(share),
          kept,
          `${label}, lit ${share} times from ${changed / GIGAYEAR}`,
        );
      }
    }
  }
});

test("a given world read at the very moment any step of its past ends has that past up to there", async (t) => {
  const worlds = await inThree<ReadAtSteps>("readAtStepsOf", [...AT_STEPS.keys()]);
  for (const { label, steps, reads } of worlds) {
    await t.test(label, () => {
      assert.ok(steps > 40, `${steps} steps`);
      assert.equal(reads.length, steps - 2);
      for (const { read, own, told, apart } of reads) {
        assert.deepEqual(own, told, read);
        for (const [step, by] of apart.entries()) {
          const ends = `${read}, the step that ends at ${own[step] / GIGAYEAR}`;
          assert.ok(by <= ONE_PAST, `${ends} is ${by} apart`);
        }
      }
    });
  }
});

const JUST_AFTER = 1 + 1e-3;
const nextTo = (time: number) => time + (time * Number.EPSILON) / 2;

test("a given world whose steam falls to a sea between two moments with none between them, their middle rounded to the earlier, has the sea from the later one on", () => {
  const world = { ...HELD_BY_TIDES, orbit: 0.145 };
  const plain = probeOf(world).vent?.past ?? [];
  const opened = plain.findIndex(({ sea }, at) => sea && at > 0 && !plain[at - 1].sea);
  assert.ok(opened > 0, `${plain.map(({ sea }) => sea)}`);
  const after = plain[opened].since * JUST_AFTER;
  assert.ok(after < plain[opened + 1].since, `${after / GIGAYEAR}`);
  const from = (after + nextTo(after)) / 2;
  const to = nextTo(from);
  assert.ok(to > from && (from + to) / 2 === from, `${from} ${to}`);
  const past = probeOf({ ...world, dimmed: { from, to, share: 1 } }).vent?.past ?? [];
  const at = past.findIndex(({ since }) => since === to);
  assert.ok(at > 0, `${past.map(({ since }) => since / GIGAYEAR)}`);
  assert.deepEqual([past[at - 1].sea, past[at].sea], [false, true]);
});

const BALANCED_TO = 1e-3;
const POOR_MOST = 0.1;

const atRestWithLimestone = (heat: number) =>
  pooledOver(1, 1, heat, 1, { weight: 0, lean: 0 }).kept;

const fewPoor = (label: string, poor: number, whole: number) =>
  assert.ok(poor <= POOR_MOST * whole, `${label}: ${poor} of ${whole} poor`);

function oneSeaRead(label: string, robbed: string[], { mass, radius, past, seas }: SeaWorld) {
  const met = { frozen: 0, liquid: 0, closing: 0, airless: 0, rich: 0, poor: 0 };
  const face = 4 * Math.PI * radius ** 2;
  let scarce = 0;
  let began = { met: false, own: false };
  for (const [at, step] of past.entries()) {
    const stood = began;
    began = { met: false, own: false };
    if (!(step.flooded > 0)) {
      continue;
    }
    const liquid = step.through !== true;
    const told = `${label} at ${step.since / GIGAYEAR} billion years`;
    const floor = (gravityOf(mass, radius) * step.water) / (step.flooded * face);
    const dioxide = step.air * (step.gases?.[GASES.indexOf("carbon dioxide")] ?? 0);
    const altering = liquid && floor < CLOSED_FLOOR && (step.melt ?? 0) > 0;
    const altered = (step.altered ?? 0) > 0;
    const closing = step.freezes === true;
    met[closing ? "closing" : liquid ? "liquid" : "frozen"] += 1;
    assert.equal(platesOf(step), liquid && !closing && step.heat < PLATES_HOTTEST, told);
    if (closing) {
      assert.ok(liquid && past[at - 1]?.laid !== true && past[at + 1]?.through === true, told);
    }
    assert.ok(altering || !altered, `${told}: ${step.altered}`);
    if (altering && at < past.length - 1) {
      const { own, reached } = seas.get(step.since) ?? { own: Number.NaN, reached: Number.NaN };
      const comes = !altered && !(past[at - 1]?.flooded > 0);
      const came = ((step.coming ?? 0) * (step.since - (past[at - 1]?.since ?? 0))) / step.water;
      const least = atRestWithLimestone(step.heat);
      const agrees = (carbon: number, over: boolean) =>
        comes ||
        (altered && over) ||
        altered === carbon > least ||
        Math.abs(carbon - least) < BALANCED_TO * came;
      const carbon = (step.open > 0 ? reached : own) / step.water;
      assert.ok(
        agrees(carbon, stood.met),
        `${told}: ${carbon} of ${least} mol/kg, ${step.altered}`,
      );
      if (!agrees(own / step.water, stood.own)) {
        robbed.push(`${told}: ${own / step.water} of ${least} mol/kg, ${step.altered}`);
      }
      began = { met: carbon > least, own: own / step.water > least };
      met[altered ? "rich" : "poor"] += 1;
      scarce += altered ? 0 : past[at + 1].since - step.since;
    }
    met.airless += altered && step.open === 0 && dioxide === 0 ? 1 : 0;
    const bound = (past[at + 1]?.held ?? step.held) - step.held;
    assert.ok((liquid && !closing) || bound <= 0, `${told}: ${bound} kg bound`);
  }
  assert.ok(met.rich > 0, label);
  return { ...met, scarce, span: past[past.length - 1].since };
}

function drawnRead(label: string, world: SeaWorld) {
  const robbed: string[] = [];
  const met = oneSeaRead(label, robbed, world);
  assert.ok(met.liquid > 0 && met.airless > 10 && met.poor > 0, JSON.stringify(met));
  return { ...met, robbed };
}

const ROBBED_BY_ALL =
  "a sea with a little less of its own than limestone leaves it is told to give rock the carbon of the air and the ground too: issue #676";

test("plates, the crust that binds water and the carbon read one state of the sea at every step of the past, liquid at the rock or frozen to its floor, but that no plates begin in the one step of a melt that freezes through, and only where air, ground and sea are poor in carbon, or the sea comes in that step, does the rock take none, but for the step in which they become so", async (t) => {
  const taken: string[] = [];
  const worlds = await inThree<SeaWorld>("seaWorldOf", [...SEAS.keys()]);
  const [shallows, helds, drawns] = [SHALLOW_SEAS, HELD_LIGHTS, HELD_LIGHTS_DRAWN].map(
    ({ length }) => worlds.splice(0, length),
  );
  const [lean] = worlds;
  const shallowAsked = (at: number) => {
    const { water, light, carbon } = SHALLOW_SEAS[at];
    const label = `${water} of water with ${carbon} of the usual carbon under ${light} of the Earth's light`;
    const { frozen, liquid, closing, scarce, span } = oneSeaRead(label, taken, shallows[at]);
    const met = `${frozen} ${liquid} ${closing}`;
    assert.ok(frozen > 0 && liquid > 0 && (closing > 0 || carbon > 1), met);
    fewPoor(label, scarce, span);
  };
  const [swinging, steady] = [true, false].map((poor) =>
    [...SHALLOW_SEAS.keys()].filter((at) => SHALLOW_SEAS[at].swings === poor),
  );
  for (const at of steady) {
    const { water, light } = SHALLOW_SEAS[at];
    await t.test(`${water} of water under ${light} of the Earth's light`, () => shallowAsked(at));
  }
  await t.test("seas under ice poor in carbon", { todo: POOR_SEA }, () => {
    const failed = swinging.flatMap((at) => {
      try {
        shallowAsked(at);
        return [];
      } catch (error) {
        return [String(error)];
      }
    });
    assert.deepEqual(failed, []);
  });
  const own =
    "of these the rock takes no carbon from any with less of its own than limestone leaves it";
  await t.test(own, () => {
    assert.deepEqual(taken, []);
  });
  for (const [at, light] of HELD_LIGHTS.entries()) {
    const label = `a held world under ${light} of the Earth's light`;
    await t.test(label, () => {
      const robbed: string[] = [];
      const met = oneSeaRead(label, robbed, helds[at]);
      assert.ok(met.liquid > 0 && met.airless > 10, JSON.stringify(met));
      fewPoor(label, met.scarce, met.span);
      assert.deepEqual(robbed, []);
    });
  }
  for (const [at, light] of HELD_LIGHTS_DRAWN.entries()) {
    const label = `a held world under ${light} of the Earth's light with carbon left after its steam, whose sea lies open until its land has drawn the carbon`;
    await t.test(label, () => {
      const met = drawnRead(label, drawns[at]);
      fewPoor(label, met.scarce, met.span);
    });
    const todo = light === 0.41 ? ROBBED_BY_ALL : undefined;
    const spared = "its rock takes no carbon while it has less of its own than limestone leaves it";
    await t.test(`${label}: ${spared}`, { todo }, () => {
      assert.deepEqual(drawnRead(label, drawns[at]).robbed, []);
    });
  }
  const leanly = `a held world under ${LEAN_LIGHT} of the Earth's light with half the carbon left after its steam`;
  await t.test(leanly, () => {
    assert.deepEqual(drawnRead(leanly, lean).robbed, []);
  });
  await t.test(
    `${leanly}: its rock takes carbon but for a tenth of its past`,
    { todo: LEAN_SEA },
    () => {
      const { scarce, span } = drawnRead(leanly, lean);
      fewPoor(leanly, scarce, span);
    },
  );
});

const givenAt = (time: number, all: number, plates = true) => ({
  time,
  degassed: all,
  held: all,
  power: all,
  mantle: all,
  piped: all,
  plates,
  beneath: {
    rock: all,
    own: all,
    still: all,
    stir: all,
    lid: all,
    crown: { heat: all, leads: all },
  },
  flows: {
    swept: all,
    renewed: all,
    buried: all,
    sunk: all,
    melted: all,
    drawn: all,
    vented: all,
    crust: all,
    metamorphosed: all,
    serpentinized: all,
  },
});

test("what a rock gives and the heat from below at a falling pace are read within a step a third as far off as by even shares, evenly in the first step, and never run past the ends of a step whose pace jumps", () => {
  const falling = (time: number) => givenAt(time, 1 - Math.exp(-time));
  for (const width of [0.1, 0.2, 0.4]) {
    const [older, from, to] = [falling(1 - width), falling(1), falling(1 + width)];
    for (const share of [0.25, 0.5, 0.75]) {
      const time = 1 + share * width;
      const right = falling(time).held;
      const even = from.held + share * (to.held - from.held);
      const { degassed, held, flows, power, mantle, piped, beneath } = droveBetween(
        older,
        from,
        to,
        time,
      );
      assert.ok(
        Math.abs(held - right) < Math.abs(even - right) / 3,
        `${width} ${share}: ${held} and ${even} where it gives ${right}`,
      );
      assert.deepEqual(
        [degassed, flows.melted, power, mantle, piped, beneath?.stir, beneath?.crown?.leads],
        Array(7).fill(held),
      );
      assert.ok(Math.abs(droveBetween(null, from, to, time).held - even) < 1e-12);
    }
  }
  for (const before of [-100, 0, 100]) {
    const ends = [givenAt(0, -before), givenAt(1, 0), givenAt(2, 1)] as const;
    const read = [1, 1.2, 1.4, 1.6, 1.8, 2].map((time) => droveBetween(...ends, time).held);
    assert.deepEqual([read[0], read[5]], [0, 1]);
    assert.ok(
      read.every((held, at) => at === 0 || held > read[at - 1]),
      `${before}: ${read}`,
    );
  }
});

test("the heat from below is not blended with that of the step before where the plates stopped or began between them, while the mantle and what the rock gives still are", () => {
  for (const plates of [true, false]) {
    const [older, from] = [givenAt(0, 5, plates), givenAt(1, 4, plates)];
    const [to, last] = [givenAt(2, 2, !plates), givenAt(3, 1, !plates)];
    const { held, flows, mantle, power, piped, beneath } = droveBetween(older, from, to, 1.25);
    assert.deepEqual([flows.melted, mantle, beneath?.rock], Array(3).fill(held));
    assert.ok(held > 3 && held < 4, `${held} held`);
    assert.deepEqual([power, piped, beneath?.stir, beneath?.crown?.leads], Array(4).fill(2));
    const after = droveBetween(from, to, last, 2.5);
    assert.deepEqual([after.power, after.piped, after.beneath?.stir], Array(3).fill(1.5));
  }
});

test("a step is halved four times to an event in it, whatever its length and wherever the event falls", () => {
  for (let length = 0; length <= 48; length++) {
    const start = 1e13 * 10 ** (length / 16);
    const end = start * 10 ** (1 / 8);
    const floor = eventFloor(end - start, 1);
    for (let place = 1; place < 49; place++) {
      const event = start + (place / 49) * (end - start);
      const { rounds } = bracketedRoot((time) => event - time, start, end, floor, null);
      assert.equal(rounds, 4, `${start} to ${end}, event at ${event}`);
    }
  }
});

test("a step in which a given young sea freezes over is cut at a sixteenth of it and not again within the cut", () => {
  for (const light of [0.545, 0.55, 0.555]) {
    const { vent } = probeOf({ suns: 1, light, earths: 0.7, water: 0.02, age: 2 * GIGAYEAR });
    const past = vent?.past ?? [];
    const at = past.findIndex(({ sea }, step) => !sea && past[step - 1]?.sea);
    assert.ok(at > 1 && at + 1 < past.length, `${light}: ${at} of ${past.length}`);
    const times = past.slice(at - 2, at + 2).map(({ since }) => since);
    const least = eventFloor(times[3] - times[0], 1);
    const told = `${light}: ${times.map((one) => one / GIGAYEAR)}`;
    for (const [step, time] of times.slice(1).entries()) {
      assert.ok(time - times[step] > 0.999 * least, told);
    }
  }
});

const TURNED_BACK = 3;

const SHORT_WALKS = 3;
const CUT_LIGHTS = Array.from({ length: 11 }, (_, at) => 0.66 + at / 100);
const CUT_DRY: Probe[] = CUT_LIGHTS.map((light) => ({
  suns: 0.4,
  light,
  earths: 0.7,
  water: 0.003,
  age: GIGAYEAR,
  detail: 4,
}));
const CUT_SMALL: Probe[] = [0.68, 0.69, 0.7, 0.71, 0.72].map((light) => ({
  ...CUT_DRY[0],
  light,
  earths: 0.3,
  age: 0.2 * GIGAYEAR,
}));
const CUT_WALKS: Probe[] = [
  ...[0.14, 0.145, 0.148].map((orbit) => ({
    suns: 0.246,
    orbit,
    earths: 0.113,
    water: 0.107,
    tied: true,
    age: 0.1 * GIGAYEAR,
  })),
  { suns: 1, light: 0.431, earths: 0.107, water: 0.3, vigor: 0.7, age: 4.567 * GIGAYEAR },
  ...CUT_DRY,
  ...CUT_SMALL,
];

const COVERED_WALKS = CUT_WALKS.filter(({ orbit }) => orbit === 0.145 || orbit === 0.148);

const meltsIn = (world: Probe) => {
  const kept: { time: number; melted: number }[] = [];
  const audit = ({ time, flows }: Hoard) => {
    kept.push({ time, melted: flows.melted });
  };
  audits.push(audit);
  let body: Physics;
  try {
    body = probeOf({ ...world, living: () => null });
  } finally {
    audits.splice(audits.indexOf(audit), 1);
  }
  const past = body.vent?.past ?? [];
  const { from, to } = body.vent?.molten ?? { from: 0, to: 0 };
  const opened = past.find(({ since, sea }) => since > to && sea)?.since ?? body.age;
  const nearest = (time: number) =>
    past.toSorted((one, other) => Math.abs(one.since - time) - Math.abs(other.since - time))[0];
  return kept
    .slice(1)
    .map(({ time, melted }, at) => ({
      time,
      width: time - kept[at].time,
      melt: melted - kept[at].melted,
      told: nearest(time)?.melt ?? 0,
      molten: kept[at].time >= from * (1 - SHORT_STEP) && time <= to * (1 + SHORT_STEP),
      wet: time > opened,
    }))
    .filter(({ width }) => width > 0);
};

test("rock melts in every step of a walk its past tells of melt in, however short a cut leaves it, that lies between two in which it melts", () => {
  let short = 0;
  for (const world of CUT_WALKS) {
    if (short >= SHORT_WALKS) {
      break;
    }
    const steps = meltsIn(world);
    short += steps.some(({ time, width }) => width < SHORT_STEP * time) ? 1 : 0;
    const idle = steps.filter(
      ({ melt, told }, at) =>
        told > 0 && !(melt > 0) && steps[at - 1]?.melt > 0 && steps[at + 1]?.melt > 0,
    );
    assert.deepEqual(idle, [], JSON.stringify(world));
  }
  assert.ok(
    short >= SHORT_WALKS,
    `${short} walks here have a step shorter than ${SHORT_STEP} of its time`,
  );
});

const PACED_FROM = 0.03 * GIGAYEAR;
const PACE_APART = 0.05;
const PACED_STEPS = 20;

test("a step of a walk whose sea has opened melts rock at the pace of the steps beside it, however short a cut leaves it", () => {
  for (const world of CUT_DRY) {
    const paces = meltsIn(world)
      .filter(({ time, wet }) => wet && time > PACED_FROM)
      .map(({ time, width, melt }) => ({ time, width, pace: melt / width }));
    assert.ok(paces.length > PACED_STEPS, `light ${world.light}: ${paces.length} steps`);
    for (const [at, { time, width, pace }] of paces.slice(1, -1).entries()) {
      const beside = [paces[at].pace, paces[at + 2].pace];
      assert.ok(
        pace >= (1 - PACE_APART) * Math.min(...beside) &&
          pace <= (1 + PACE_APART) * Math.max(...beside),
        `light ${world.light}, ${width / GIGAYEAR} billion years to ${time / GIGAYEAR}: ${pace} kg/s beside ${beside}`,
      );
    }
  }
});

test("rock whose ground deep steam holds molten makes no melt of its own beside that ocean, and melts again once it has frozen", () => {
  for (const world of COVERED_WALKS) {
    const steps = meltsIn(world);
    const first = steps.findIndex(({ molten }) => molten);
    const last = steps.findLastIndex(({ molten }) => molten);
    const [before, ocean, after] = [
      steps.slice(0, first),
      steps.slice(first, last + 1),
      steps.slice(last + 1),
    ].map((part) => part.map(({ melt }) => melt > 0));
    const said = `${JSON.stringify(world)}: ${before} | ${ocean} | ${after}`;
    assert.ok(ocean.length > 4 && !ocean.includes(true), said);
    assert.ok(before.includes(true) && after[0] === true && after.at(-1) === true, said);
  }
});

test("a given held world at the edge of freezing over does not turn between frozen over and open at every step of its past", async (t) => {
  for (const light of HELD_LIGHTS) {
    for (const detail of [2, 4]) {
      await t.test(`under ${light} of the Earth's light at detail ${detail}`, () => {
        const past = probeOf({ ...HELD_WORLD, ...HELD_MAKE, light, detail }).vent?.past ?? [];
        assert.ok(
          past.at(-1)?.facing === true &&
            past.some((state) => state.sea) &&
            past.some((state) => !state.sea && state.ice === 1),
          "it is held, and both opens and freezes over in its past",
        );
        const lone = past
          .filter(
            (state, at) =>
              at > 0 &&
              at + 1 < past.length &&
              state.sea !== past[at - 1].sea &&
              state.sea !== past[at + 1].sea,
          )
          .map((state) => state.since / GIGAYEAR);
        assert.ok(
          lone.length <= TURNED_BACK,
          `it turns and turns back in one step at ${lone.join(", ")}`,
        );
      });
    }
  }
});

const OXYGEN_WITHIN = 1.2;
const OXYGEN_INDEX = GASES.indexOf("oxygen");

const oxygenAloft = ({ air, gases }: { air: number; gases?: number[] }) =>
  (gases?.[OXYGEN_INDEX] ?? 0) * air;

test("a read a year after a node of a sea under oxygen has the oxygen aloft of its node", () => {
  const wrong: string[] = [];
  for (const detail of [1, 2]) {
    for (const earths of [0.1, 0.08]) {
      const dimmed = { from: DIMMING.from, to: DIMMING.to, share: dimmingShare };
      const readAt = (age: number) =>
        probeOf({ suns: 0.6, orbit: 0.28, earths, water: 0.2, carbon: 1, detail, age, dimmed });
      const past = (readAt(2.99 * GIGAYEAR).vent?.past ?? []).filter(
        ({ since }) => since > 0.05 * GIGAYEAR,
      );
      let reads = 0;
      for (const [at, step] of past.entries()) {
        const before = past[at - 1];
        const next = past[at + 1];
        if (!before?.sea || !step.sea || !next?.sea || !(oxygenAloft(before) > 1)) {
          continue;
        }
        reads += 1;
        const read = Math.max(1, oxygenAloft(readAt(step.since + YEAR)));
        const node = Math.max(1, oxygenAloft(step));
        if (Math.max(read, node) > OXYGEN_WITHIN * Math.min(read, node)) {
          wrong.push(
            `${earths} Earths at detail ${detail}, a year after ${step.since / GIGAYEAR}: ${read} Pa of oxygen where its node has ${node}`,
          );
        }
      }
      assert.ok(reads > 0, `${earths} Earths at detail ${detail}: no sea under oxygen`);
    }
  }
  assert.deepEqual(wrong, []);
});

const farther = (one: Parting, other: Parting): Parting => ({
  ...(other.by > one.by ? other : one),
  reads: one.reads + other.reads,
});

const walkedWhole = (parts: WalkedWorld[]): WalkedWorld =>
  parts.reduce((one, other) => ({
    asked: one.asked,
    world: one.world,
    halfway: Math.max(one.halfway, other.halfway),
    soon: farther(one.soon, other.soon),
    molten: farther(one.molten, other.molten),
    rained: farther(one.rained, other.rained),
    cooled: farther(one.cooled, other.cooled),
    other: farther(one.other, other.other),
    wrong: [...one.wrong, ...other.wrong],
  }));

let walkedWorlds: Promise<WalkedWorld[]> | null = null;
const walkedBetween = () => {
  const parts = Array.from({ length: PARTS * WALKED_BETWEEN.length }, (_, part) => part);
  walkedWorlds ??= inThree<WalkedWorld>("walkedOf", parts).then((all) =>
    WALKED_BETWEEN.map((_, at) => walkedWhole(all.slice(PARTS * at, PARTS * (at + 1)))),
  );
  return walkedWorlds;
};

const walkedWorldsOf = async () => (await walkedBetween()).slice(0, WALKED.length);

const partedOver = ({ world, halfway }: WalkedWorld, { by, where }: Parting) =>
  by > halfway
    ? [`${world}: ${by} K off its walk ${where}, where halfway reads part by ${halfway}`]
    : [];

test("a world read at the end of each of its steps, and a year, a thousand and a hundred thousand years on, melts its rock as its walk does there, to a hundredth of the most its walk melts, and within a year of it parts from its walk by no more than a read halfway between two nodes does, but across a turn of its sea, while its ground is still molten or in a rain of its steam", async () => {
  const wrong = (await walkedWorldsOf()).flatMap((walked) => [
    ...walked.wrong,
    ...partedOver(walked, walked.soon),
  ]);
  assert.deepEqual(wrong, []);
});

test("a read of a world whose ground is still molten agrees with its walk as closely", async () => {
  const walks = await walkedWorldsOf();
  for (const { world, molten } of walks) {
    assert.ok(molten.reads > 0, `${world}: no read while its ground is molten`);
  }
  const wrong = walks.flatMap((walked) => partedOver(walked, walked.molten));
  assert.deepEqual(wrong, []);
});

test("a read soon after the step in which steam rains out agrees with the state that step ends in", {
  todo: "the floor of a new sea weathers a hundred times as much from its first year on, and its carbon dioxide falls at once: issue #783",
}, async () => {
  const wrong = (await walkedWorldsOf()).flatMap((walked) => partedOver(walked, walked.rained));
  assert.deepEqual(wrong, []);
});

const outsideOf = ({ world, halfway }: WalkedWorld, { by, where }: Parting) =>
  by > halfway
    ? [`${world}: ${by} K outside its two nodes ${where}, where halfway reads part by ${halfway}`]
    : [];

test("a read a year, a thousand and a hundred thousand years after a node whose ground has cooled under the 1273 K at which its crust melts lies between the states of its two nodes, within what a read halfway between two nodes parts by", async (t) => {
  for (const walked of await walkedBetween()) {
    const { world, cooled } = walked;
    assert.ok(cooled.reads > 0, `${world}: its ground never cools under 1273 K`);
    await t.test(world, () => {
      assert.deepEqual(outsideOf(walked, cooled), []);
    });
  }
});

function todosOn(labels: string[], todos: Record<string, string>) {
  const lost = Object.keys(todos).filter((label) => !labels.includes(label));
  if (lost.length > 0) {
    throw new Error(`${lost.join("; ")} has a todo and is no entry: look for its fault, verify.md`);
  }
  return (label: string): string | undefined => todos[label];
}

test("a read as long after any other node lies between the states of its two nodes as closely", async (t) => {
  const SEA_BY_ITS_STEP =
    "a sea near its boil is told by the threshold its step began with, which a read a year on no longer has: issue #678";
  const todoOf = todosOn(WALKED_BETWEEN.map(labelOf), {
    "1 Earth at detail 1": SEA_BY_ITS_STEP,
    "1 Earth at detail 2": SEA_BY_ITS_STEP,
  });
  for (const walked of await walkedBetween()) {
    const { world, other } = walked;
    assert.ok(other.reads > 0, `${world}: no read after a node`);
    await t.test(world, { todo: todoOf(world) }, () => {
      assert.deepEqual(outsideOf(walked, other), []);
    });
  }
});

test("a light given world held to its star whose sea cools under its deck of cloud never leaps back to a hot sea", () => {
  for (const detail of [1, 4]) {
    const { vent } = probeOf({
      suns: 0.32,
      age: 0.45 * GIGAYEAR,
      orbit: 0.1126,
      earths: 0.22,
      kept: 0.033,
      carbon: 2,
      redox: 0.5,
      vent: 3,
      tied: true,
      stretch: 0,
      detail,
    });
    const past = vent?.past ?? [];
    const hot = past.findIndex(({ sea, heat }) => sea && heat > 320);
    const cooled = past.findIndex(({ sea, heat }, at) => at > hot && sea && heat < 290);
    assert.ok(hot >= 0 && cooled > hot, `detail ${detail}: its hot sea does not cool`);
    const leaps = past.filter(({ sea, heat }, at) => at > cooled && sea && heat > 300);
    assert.equal(leaps.length, 0, `detail ${detail}: ${leaps.map(({ heat }) => heat.toFixed(0))}`);
  }
});
