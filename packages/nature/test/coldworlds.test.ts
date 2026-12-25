import assert from "node:assert/strict";
import { test } from "node:test";
import { classOf, EARTH_MASS, GIGAYEAR } from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";
import type { Surface } from "../src/types.ts";
import {
  COLD_LIGHT,
  COLD_OCEANS,
  coldMisses,
  coldWorldAt,
  coldWorldsLaid,
  LATE_AGE,
  LEAVING_WATERS,
  MARS_EARTHS,
  NEAR_WATERS,
  OCEAN,
  PASCAL_OCEANS,
  STOPPED_WATERS,
} from "./coldworlds.ts";

const cagedOf = (stores: { phase: string; column: number }[] | undefined) =>
  stores?.find(({ phase }) => phase === "clathrate")?.column ?? 0;

interface Kept {
  since: number;
  left: number;
  caged: number;
}

const keptWorlds = new Map<string, Kept[]>();

const keptOver = (light: number, detail: number): Kept[] => {
  const said = `light ${light} at detail ${detail}`;
  const read = keptWorlds.get(said);
  if (read !== undefined) {
    return read;
  }
  const { vent } = probeOf({
    light,
    earths: MARS_EARTHS,
    suns: 1,
    age: 1.2 * GIGAYEAR,
    vigor: 0.7,
    detail,
    water: (0.3 * OCEAN) / (MARS_EARTHS * EARTH_MASS),
  });
  const past = vent?.past ?? [];
  assert.ok(past.at(-1)?.through === true, `${said}: not frozen through`);
  const kept = past.map(({ since, left = 1, stores }) => ({ since, left, caged: cagedOf(stores) }));
  keptWorlds.set(said, kept);
  return kept;
};

const keptAt = (light: number, detail: number, time = Number.POSITIVE_INFINITY): number =>
  keptOver(light, detail).findLast(({ since }) => since <= time)?.left ?? 1;

const LEFT_LATE =
  "its air comes to just over a pascal before it freezes through at details 1 and 4, at 1.010 and 0.982 billion years, and stays under one at 2, where it does so at 0.957, and as its ice then halves every 0.04 billion years, it keeps 0.115, 0.062 and 0.046 of it at 1, 4 and 2: issue #674, water-caps.md";

test("a sea frozen through keeps a share of its ice that does not hang on the step, at its age and at a billion years", async (t) => {
  for (const light of [0.2, 0.23, 0.26]) {
    for (const detail of [1, 2]) {
      for (const time of [GIGAYEAR, Number.POSITIVE_INFINITY]) {
        const label = `light ${light} at detail ${detail}${time === GIGAYEAR ? " at a billion years" : ""}`;
        await t.test(label, label.startsWith("light 0.26 ") ? { todo: LEFT_LATE } : {}, () => {
          const [kept, fine] = [keptAt(light, detail, time), keptAt(light, 4, time)];
          assert.ok(Math.abs(kept - fine) < 0.1 * fine, `${kept} against ${fine}`);
        });
      }
    }
  }
});

test("a sea frozen through keeps the less of its ice the warmer it lies", () => {
  const kept = [0.2, 0.23, 0.26].map((light) => keptAt(light, 4));
  assert.ok(kept[0] < 1 && kept[1] < kept[0] && kept[2] < kept[1] && kept[2] > 0, `${kept}`);
});

test("a cold world of Mars's mass whose frozen sea's ice moves reads that leaving on its caps, so its water never lies as ice over the whole body", async (t) => {
  for (const detail of [1, 2]) {
    await t.test(`detail ${detail}`, () => {
      const past = coldWorldAt(detail).vent?.past ?? [];
      const laid = past.findIndex((step) => step.laid === true);
      assert.ok(laid >= 0, "no sea laid");
      assert.ok(
        past.some((step) => step.laid === true && step.open === 0 && step.ice > 0.999),
        "no sea frozen over",
      );
      for (const step of past.slice(laid)) {
        const when = `${step.since / GIGAYEAR}`;
        assert.ok(step.laid === true || step.ice < 0.999, `${when}: ice ${step.ice}`);
      }
    });
  }
});

const SHARE_HANGS = 0.05;
const LEAVING_HANGS = 0.02;

const leavingAt = (
  detail: number,
  share = 1,
  oceans = COLD_OCEANS,
): { past: Surface[]; at: number } => {
  const past = coldWorldAt(detail, COLD_LIGHT, share, oceans).vent?.past ?? [];
  const at = past.findIndex(({ through }) => through === true);
  assert.ok(at > 0, `detail ${detail}: not frozen through`);
  return { past, at };
};

const alike = (heats: number[]) => {
  assert.ok(Math.max(...heats) - Math.min(...heats) < 0.01 * heats[heats.length - 1], `${heats} K`);
};

const DETAILS = [1, 2, 4];
const GONE_AT_ONCE = { share: 0.985, detail: 2 };

const firmAt = (share: number) =>
  share === GONE_AT_ONCE.share
    ? DETAILS.filter((detail) => detail !== GONE_AT_ONCE.detail)
    : DETAILS;

const stoppedAt = (share: number, details: number[]) =>
  details.map((detail) => {
    const { past, at } = leavingAt(detail, share);
    const [frozen, next] = [past[at], past[at + 1]];
    const said = `${share} of the water, detail ${detail}`;
    assert.ok((next.flow ?? 0) > 0.8 * (frozen.flow ?? 0), `${said}: ${next.flow} W/m²`);
    const left = next.left ?? Number.NaN;
    const gone = past.find(({ laid }, step) => step > at && laid !== true);
    const then = past.findLast(({ since }) => since <= 1.8 * GIGAYEAR);
    assert.ok(left > 0 && gone !== undefined && then !== undefined, `${said}: ${left} left`);
    return { left, gone: gone.since / GIGAYEAR, heat: then.heat, aired: frozen.air > 0 };
  });

const keepsOneShare = (share: number, details: number[]) => {
  const read = stoppedAt(share, details);
  const fine = read[read.length - 1];
  assert.ok(
    read.every(({ left }) => Math.abs(left - fine.left) < SHARE_HANGS * fine.left),
    `${share} of the water: ${read.map(({ left }) => left)} left`,
  );
  alike(read.map(({ heat }) => heat));
};

test("a frozen sea whose plates stop as it freezes through keeps one share of its ice while the rock goes on giving most of the heat under it, and then leaves for its caps, with its ground at one heat at 1.8 billion years, whatever the step, under 1.5 percent less water to 1 more too", async () => {
  await coldWorldsLaid();
  for (const share of STOPPED_WATERS) {
    keepsOneShare(share, firmAt(share));
  }
});

test(
  "so does one with 1.5 percent less water at detail 2",
  {
    todo: "1.3 pascals of air lie on it as it freezes through there, at 1.667 billion years and not at the 1.585 and 1.595 of details 4 and 1, and all its ice is gone by its next step, 0.105 billion years on: issue #674, water-caps.md",
  },
  () => keepsOneShare(GONE_AT_ONCE.share, DETAILS),
);

const leavesAtOneTime = (sided: boolean) => {
  for (const share of STOPPED_WATERS) {
    const read = stoppedAt(share, firmAt(share));
    for (const { gone, aired } of read) {
      const fine = read.findLast((one) => !sided || one.aired === aired) ?? read[0];
      assert.ok(
        Math.abs(gone - fine.gone) < LEAVING_HANGS,
        `${share} of the water: ${gone} and ${fine.gone} billion years`,
      );
    }
  }
};

test("and it leaves at one time at every detail that freezes through on one side of the line under which its air counts as none", () =>
  leavesAtOneTime(true));

test(
  "and at one time on both sides of it",
  {
    todo: "with 0.32 oceans it leaves at 1.768 billion years at detail 4, under just over a pascal of air as it freezes through, and at 1.722 and 1.733 at 1 and 2, under less: issue #674, water-caps.md",
  },
  () => leavesAtOneTime(false),
);

const leavesAtAllOrNone = (light: number, details: number[]) => {
  const leaves = details.map((detail) =>
    coldWorldAt(detail, light).vent?.past.some(
      ({ since, laid }) => since > GIGAYEAR && since < 2 * GIGAYEAR && laid !== true,
    ),
  );
  assert.equal(new Set(leaves).size, 1, `light ${light}, details ${details}: ${leaves}`);
};

test("so does one under a little more light, where it leaves within 2 billion years at details 1 and 4 or at neither", () => {
  for (const light of [0.4345, 0.436, 0.438, 0.44]) {
    leavesAtAllOrNone(light, [1, 4]);
  }
});

test(
  "and at every detail under a light between those",
  {
    todo: "under 0.4365 of the light of the Earth it keeps 0.15 of its ice as it freezes through, and that is gone at 1.75 billion years at detail 2, but at details 1 and 4 only as a sea opens at 2.40 and 2.31: issue #648, water-caps.md",
  },
  () => leavesAtAllOrNone(0.4365, DETAILS),
);

const heatBy = (past: Surface[], time: number): number => {
  const next = past.findIndex(({ since }) => since >= time);
  const [before, after] = [past[next - 1], past[next]];
  const share = (time - before.since) / (after.since - before.since);
  return before.heat + share * (after.heat - before.heat);
};

const leavesAlike = (oceans: number) => {
  for (const share of LEAVING_WATERS) {
    const read = [1, 2, 4].map((detail) => leavingAt(detail, share, oceans));
    const allLeft = Math.max(...read.map(({ past, at }) => past[at + 1].since));
    alike(read.map(({ past }) => heatBy(past, allLeft)));
  }
};

test("a frozen sea whose plates stop as it freezes through leaves its ground at one heat by the first age at which it has left at every step, under 1 percent more or less water too", () =>
  leavesAlike(COLD_OCEANS));

test("so does one that freezes through under about a pascal of gas, on either side of the line under which its air counts as none", () =>
  leavesAlike(PASCAL_OCEANS));

test("caps that melt into a sea cold enough to freeze through leave it frozen through, with no plates under it, whatever step they melt in", () => {
  for (const share of [0.99, 0.992, 0.994]) {
    const past = coldWorldAt(2, share * COLD_LIGHT).vent?.past ?? [];
    const at = past.findIndex(
      ({ since, laid }, step) =>
        since > 2 * GIGAYEAR && laid === true && past[step - 1].laid !== true,
    );
    assert.ok(at > 0, `light ${share}: no caps melt`);
    const [melted, next] = [past[at], past[at + 1]];
    const told = `light ${share}: ${melted.flow} then ${next.flow} W/m²`;
    assert.ok(melted.freezes === true && next.through === true, told);
    assert.ok(Math.abs((next.flow ?? 0) / (melted.flow ?? 0) - 1) < 0.05, told);
  }
});

test("a frozen sea whose ice goes on leaving frees of the gas it caged the share of its ice that goes, until its caps melt back into it", () => {
  for (const detail of [1, 2, 4]) {
    const kept = keptOver(0.2, detail);
    const from = kept.findIndex(({ left }) => left < 1);
    const back = kept.findIndex(({ left }, at) => at > from && left === 1);
    const going = kept.slice(from, back < 0 ? kept.length : back);
    const most = going.reduce((one, other) => (other.left > one.left ? other : one));
    const last = going[going.length - 1];
    const [ice, gas] = [last.left / most.left, last.caged / most.caged];
    const said = `detail ${detail}: ${ice} of its ice, ${gas} of its gas`;
    assert.ok(ice < 0.98, said);
    assert.ok(Math.abs(gas - ice) < 0.2 * (1 - ice), said);
  }
});

const nearWorldsAt = (detail: number) =>
  NEAR_WATERS.map((share) => coldWorldAt(detail, COLD_LIGHT, share));

const middleOf = (five: number[]) => five.toSorted((low, high) => low - high)[2];

test("a frozen sea whose ice moves gives up its store only until its ice melts back, in cold worlds of Mars's mass and 0.32 oceans, 1 percent more or less, at detail 1, 2 and 4", () => {
  for (const { vent } of [1, 2, 4].flatMap(nearWorldsAt)) {
    const past = vent?.past ?? [];
    const frozen = past.findIndex(({ through }) => through === true);
    assert.ok(frozen > 0, "not frozen through");
    const gone = past.slice(frozen).find(({ laid }) => laid !== true);
    const most = Math.max(...past.map((step) => cagedOf(step.stores)));
    const left = cagedOf(gone?.stores);
    assert.ok(most > 0 && left > 0.5 * most && left < most, `store ${left} of ${most} kg/m²`);
  }
});

test("cold worlds of Mars's mass and 0.32 oceans, 1 percent more or less, whose frozen sea leaves for its caps have one class at detail 1, 2 and 4, and in the middle of five one heat at 2 and 4 within 2 %", () => {
  const [coarse, fine, finest] = [1, 2, 4].map(nearWorldsAt);
  const said = [coarse, fine, finest]
    .map((five) => five.map((world) => `${classOf(world)} ${world.heat} K`).join(", "))
    .join(" / ");
  assert.equal(new Set([...coarse, ...fine, ...finest].map(classOf)).size, 1, said);
  const [middle, other] = [fine, finest].map((five) => middleOf(five.map(({ heat }) => heat)));
  assert.ok(Math.abs(other - middle) <= 0.02 * middle, said);
});

test("cold worlds of Mars's mass and 0.32 oceans, 1 percent more or less, whose frozen sea leaves for its caps end in the middle of five under one air at detail 2 and 4, within a factor of 1.2", () => {
  const airs = [2, 4].map((detail) => nearWorldsAt(detail).map(({ air }) => air));
  const middles = airs.map(middleOf);
  assert.ok(Math.max(...middles) <= 1.2 * Math.min(...middles), `${airs.join(" / ")} Pa`);
});

test("each of five cold worlds of Mars's mass and 0.32 oceans, 1 percent more or less, ends at detail 1 within 2 % of the middle heat of the five at 2, and under its middle air within a factor of 1.2", () => {
  const [coarse, fine] = [1, 2].map(nearWorldsAt);
  const heat = middleOf(fine.map((world) => world.heat));
  const air = middleOf(fine.map((world) => world.air));
  assert.ok(
    coarse.every(
      (world) =>
        Math.abs(world.heat - heat) <= 0.02 * heat &&
        Math.max(world.air / air, air / world.air) <= 1.2,
    ),
    `${coarse.map((world) => `${world.heat} K ${world.air} Pa`).join(", ")}, where the middle at 2 is ${heat} K and ${air} Pa`,
  );
});

test("no value that is not a number is read as cold worlds of Mars's mass and 0.32 oceans, 1 percent more or less, are laid at detail 1, 2 and 4", () => {
  [1, 2, 4].forEach(nearWorldsAt);
  const read = coldMisses().filter(([, misses]) => misses.has("number"));
  assert.deepEqual(
    read.map(([world]) => world),
    [],
  );
});

const lateStaysAt = (detail: number, waters = NEAR_WATERS) =>
  waters.map((share) => {
    const { vent } = coldWorldAt(detail, COLD_LIGHT, share, COLD_OCEANS, LATE_AGE);
    const past = vent?.past ?? [];
    const caps = past.findLastIndex(({ laid }) => laid !== true);
    const late = past.slice(caps + 1);
    const told = `detail ${detail}, ${share} of the water: ${late.map(({ open }) => open)}`;
    assert.ok(caps >= 0 && late.length > 0 && !(late[late.length - 1].open > 0), told);
    const stay = late.reduce(
      (sum, { open, since }, at) => (open > 0 ? sum + late[at + 1].since - since : sum),
      0,
    );
    return stay / (1e-3 * GIGAYEAR);
  });

test("the late sea of cold worlds of Mars's mass and 0.32 oceans, 1 percent more or less, freezes over again in each at detail 1, 2 and 4 and lies open 10 to 25 million years in the middle of five at 2 and 4", () => {
  const [, ...finer] = [1, 2, 4].map((detail) => lateStaysAt(detail));
  for (const stays of finer) {
    const middle = middleOf(stays);
    assert.ok(middle > 10 && middle < 25, `${stays} million years`);
  }
});

const LONG_WATERS = [0.995];

const liesOpenAsLong = (waters: number[]) => {
  const stays = lateStaysAt(1, waters);
  assert.ok(
    stays.every((stay) => stay > 10 && stay < 25),
    `${stays} million years`,
  );
};

test("the late sea of each of four cold worlds of Mars's mass and 0.32 oceans, 1 percent more or less, lies open 10 to 25 million years at detail 1", () =>
  liesOpenAsLong(NEAR_WATERS.filter((share) => !LONG_WATERS.includes(share))));

test(
  "so does that of a fifth, with half a percent less water",
  {
    todo: "it is told open for 30 million years, as its last open step is followed by one of 13.6 million, though read at any age in that one it is frozen over: issue #608, water-caps.md",
  },
  () => liesOpenAsLong(LONG_WATERS),
);
