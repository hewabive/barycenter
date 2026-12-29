import assert from "node:assert/strict";
import { test } from "node:test";
import { DIOXIDE_WEIGHT } from "../src/carbon.ts";
import { classOf, EARTH_MASS, GIGAYEAR, gravityOf, partialOf } from "../src/physics.ts";
import { probeOf } from "../src/probe.ts";
import { TRIM_DIGITS } from "../src/trims.ts";
import { GASES, type Physics, type Surface } from "../src/types.ts";
import {
  COLD_LIGHT,
  coldBooksAt,
  coldMisses,
  coldWorldAt,
  coldWorldsLaid,
  KEPT_LIGHT,
  KEPT_WATERS,
  LATE_AGE,
  LEAVING_WATERS,
  MARS_EARTHS,
  NEAR_WATERS,
  OCEAN,
  PASCAL_NITROGEN,
  STOPPED_WATERS,
} from "./coldworlds.ts";

const cagedOf = (stores: { phase: string; column: number }[] | undefined) =>
  stores?.find(({ phase }) => phase === "clathrate")?.column ?? 0;

const DIOXIDE = GASES.indexOf("carbon dioxide");
const BOOKS_APART = 8 * Number.EPSILON;
const SHOWN_APART = 1e-9;
const SHOWN_LEAST = 1;

const trimWidthOf = (value: number): number =>
  value === 0 ? 0 : 0.5 * 10 ** (Math.floor(Math.log10(Math.abs(value))) - (TRIM_DIGITS - 1));

const dioxideIn = (stores: { gas: string; column: number }[] | undefined, width = false) =>
  (stores ?? [])
    .filter(({ gas }) => gas === "carbon dioxide")
    .reduce((sum, { column }) => sum + (width ? trimWidthOf(column) : column), 0);

const airTrimmedOf = ({ air, gases }: Surface) => {
  const share = gases?.[DIOXIDE] ?? 0;
  return share > 0 && air > 0 ? trimWidthOf(air) / air + trimWidthOf(share) / share : 0;
};

interface Kept {
  since: number;
  left: number;
  caged: number;
  through: boolean;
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
  const kept = past.map(({ since, left = 1, stores, through }) => ({
    since,
    left,
    caged: cagedOf(stores),
    through: through === true,
  }));
  keptWorlds.set(said, kept);
  return kept;
};

const keptAt = (light: number, detail: number, time = Number.POSITIVE_INFINITY): number => {
  const read = keptOver(light, detail).findLast(({ since }) => since <= time);
  assert.ok(read?.through === true, `light ${light} at detail ${detail}: not frozen through`);
  return read.left;
};

const LEFT_THIN =
  "its caps melt back into a sea that freezes through at 0.83, 0.84 and 0.80 billion years at details 1, 2 and 4 under an air of about a pascal, told as none where it is thinner, and its share of ice follows that air: 0.085, 0.160 and 0.155 of it at a billion years, 0.109, 0.189 and 0.207 at its age and 0.244 at detail 8: issue #674, water-caps.md";

const LEFT_TWICE =
  "its caps melt back into a sea that freezes through and thaws by turns from 0.95 to 1.2 billion years, at other hours at each detail, so at a billion years it keeps 0.044 of its ice at detail 1 and 0.027 at 4 and lies thawed at 2, and at its age it lies thawed at 4: issue #674, water-caps.md";

const LEFT_STEADY = 0.17;

const LEFT_THIN_UNDER = 0.2;

const LEFT_TWICE_UNDER = 0.23;

const LEAVES_WHOLE = 0.27;

const KEPT_BY: [time: number, said: string][] = [
  [0.1 * GIGAYEAR, " at a tenth of a billion years"],
  [GIGAYEAR, " at a billion years"],
  [Number.POSITIVE_INFINITY, " at its age"],
];

const keptNear = (light: number, detail: number, time: number) => {
  const [kept, fine] = [keptAt(light, detail, time), keptAt(light, 4, time)];
  return { near: Math.abs(kept - fine) < 0.1 * fine, said: `${kept} against ${fine}` };
};

test("a sea frozen through keeps a share of its ice that does not hang on the step: at a tenth of a billion years under 0.17, 0.2, 0.23 and 0.27 of the light, and at a billion and at its age under 0.17", async (t) => {
  for (const light of [LEFT_STEADY, LEFT_THIN_UNDER, LEFT_TWICE_UNDER, LEAVES_WHOLE]) {
    for (const detail of [1, 2]) {
      for (const [time, said] of KEPT_BY) {
        if (light !== LEFT_STEADY && time > 0.1 * GIGAYEAR) {
          continue;
        }
        await t.test(`light ${light} at detail ${detail}${said}`, () => {
          const { near, said: read } = keptNear(light, detail, time);
          assert.ok(near, read);
        });
      }
    }
  }
});

const keepsLater = (light: number) => {
  const read = [1, 2].flatMap((detail) =>
    KEPT_BY.filter(([time]) => time > 0.1 * GIGAYEAR).map(([time, said]) => ({
      ...keptNear(light, detail, time),
      at: `detail ${detail}${said}`,
    })),
  );
  assert.ok(
    read.every(({ near }) => near),
    read.map(({ at, said }) => `${at}: ${said}`).join("; "),
  );
};

test(
  "a sea frozen through under 0.2 of the light keeps a share of its ice that does not hang on the step, at a billion years and at its age",
  {
    todo: LEFT_THIN,
  },
  () => keepsLater(LEFT_THIN_UNDER),
);

test(
  "a sea frozen through under 0.23 of the light keeps a share of its ice that does not hang on the step, at a billion years and at its age",
  {
    todo: LEFT_TWICE,
  },
  () => keepsLater(LEFT_TWICE_UNDER),
);

test("a sea frozen through keeps the less of its ice the warmer it lies, and none under 0.27 of the light at its age", () => {
  const kept = [LEFT_STEADY, LEFT_THIN_UNDER].map((light) => keptAt(light, 4));
  const warmest = keptOver(LEAVES_WHOLE, 4).at(-1);
  assert.ok(
    kept[0] < 1 && kept[1] < kept[0] && kept[1] > 0 && warmest?.through === false,
    `${kept}, and under ${LEAVES_WHOLE} frozen through: ${warmest?.through}`,
  );
});

test("a sea frozen through under 0.27 of the light leaves all its ice by 0.17 billion years at every detail", () => {
  for (const detail of [1, 2, 4]) {
    const gone = keptOver(LEAVES_WHOLE, detail).find(
      ({ since, through }) => since > 0.1 * GIGAYEAR && !through,
    );
    assert.ok(
      gone !== undefined && gone.since < 0.17 * GIGAYEAR,
      `detail ${detail}: ${gone?.since}`,
    );
  }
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

interface Frozen {
  past: Surface[];
  at: number;
}

const frozenIn = (world: Physics, said: string): Frozen => {
  const past = world.vent?.past ?? [];
  const at = past.findIndex(({ through }) => through === true);
  assert.ok(at > 0, `${said}: not frozen through`);
  return { past, at };
};

const alike = (heats: number[]) => {
  assert.ok(Math.max(...heats) - Math.min(...heats) < 0.01 * heats[heats.length - 1], `${heats} K`);
};

const LEFT_AT = 1.8 * GIGAYEAR;

const flowAt = (past: Surface[], time: number) => {
  const next = past.findIndex(({ since }) => since >= time);
  const [one, other] = [past[next - 1], past[next]];
  const [from, to] = [one.flow ?? 0, other.flow ?? 0];
  return from + ((time - one.since) / (other.since - one.since)) * (to - from);
};

const DETAILS = [1, 2, 4];

const stoppedAt = (share: number) =>
  DETAILS.map((detail) => {
    const said = `${share} of the water, detail ${detail}`;
    const { past, at } = frozenIn(coldWorldAt(detail, KEPT_LIGHT, share), said);
    const flow = flowAt(past, LEFT_AT);
    assert.ok(flow > (past[at].flow ?? 0) / 2, `${said}: ${flow} W/m²`);
    const left = past[at + 1].left ?? Number.NaN;
    const then = past.findLast(({ since }) => since <= LEFT_AT);
    assert.ok(left > 0 && then !== undefined, `${said}: ${left} left`);
    return { left, heat: then.heat };
  });

const [DIPPED_WATER, ...STEADY_WATERS] = KEPT_WATERS;

const keepsOneShare = (share: number) => {
  const read = stoppedAt(share);
  const fine = read[read.length - 1];
  assert.ok(
    read.every(({ left }) => Math.abs(left - fine.left) < SHARE_HANGS * fine.left),
    `${share} of the water: ${read.map(({ left }) => left)} left`,
  );
  alike(read.map(({ heat }) => heat));
};

test("a frozen sea whose plates stop as it freezes through keeps one share of its ice while the rock goes on giving most of the heat under it, with its ground at one heat, at 1.8 billion years, whatever the step, at 0.9935, 1, 1.01 and 1.0185 of the water", async () => {
  await coldWorldsLaid();
  for (const share of STEADY_WATERS) {
    keepsOneShare(share);
  }
});

test(
  "and so does one at 0.957 of the water",
  {
    todo: "at details 2, 4 and 8 it freezes through at 0.064 to 0.065 billion years, as its flow of heat falls to 0.076 W/m², and its ice is gone by 0.176, where detail 1 steps over that hour and it freezes through at 1.52: issue #45, water-caps.md",
  },
  () => keepsOneShare(DIPPED_WATER),
);

const goneAt = (detail: number, share = 1, nitrogen = 1) => {
  const said = `${share} of the water, ${nitrogen} of the nitrogen, detail ${detail}`;
  const world = coldWorldAt(detail, COLD_LIGHT, share, undefined, nitrogen);
  const { past, at } = frozenIn(world, said);
  const { since } = past[at];
  const gone = past.find(({ laid }, step) => step > at && laid !== true);
  assert.ok(gone !== undefined, `${said}: its ice stays`);
  return {
    past,
    gone: gone.since,
    date: gone.since / GIGAYEAR,
    after: (gone.since - since) / GIGAYEAR,
  };
};

const atOneTime = (times: number[], said: string) =>
  assert.ok(
    Math.max(...times) - Math.min(...times) < LEAVING_HANGS,
    `${said}: ${times} billion years`,
  );

test("a frozen sea whose ice all leaves as it freezes through is gone as long after at every detail, under 1.5 percent less water to 1 more", () => {
  for (const share of STOPPED_WATERS) {
    atOneTime(
      DETAILS.map((detail) => goneAt(detail, share).after),
      `${share} of the water`,
    );
  }
});

test("and it is gone at one date", {
  todo: "it freezes through at 1.723 billion years at detail 1, at 1.711 at 2 and at 1.713 at 4: issue #45, water-caps.md",
}, () => {
  for (const share of STOPPED_WATERS) {
    atOneTime(
      DETAILS.map((detail) => goneAt(detail, share).date),
      `${share} of the water`,
    );
  }
});

const [UNAIRED, AIRED] = PASCAL_NITROGEN;

const goneAsLongAfter = (nitrogen: number) =>
  atOneTime(
    DETAILS.map((detail) => goneAt(detail, 1, nitrogen).after),
    `${nitrogen} of the nitrogen`,
  );

test("so is one as long after that freezes through with 42 times the nitrogen, under less than a pascal of it", () =>
  goneAsLongAfter(UNAIRED));

test("and one with 44 times the nitrogen, under more", () => goneAsLongAfter(AIRED));

test("the sea freezes through under no air that counts with 42 times the nitrogen and under some with 44, at every detail", () => {
  const sides = PASCAL_NITROGEN.map(
    (nitrogen) =>
      new Set(
        DETAILS.map((detail) => {
          const said = `${nitrogen} of the nitrogen, detail ${detail}`;
          const { past, at } = frozenIn(
            coldWorldAt(detail, COLD_LIGHT, 1, undefined, nitrogen),
            said,
          );
          return past[at].air > 0;
        }),
      ),
  );
  assert.deepEqual(sides, [new Set([false]), new Set([true])]);
});

test("and both are gone at one date", {
  todo: "at details 1, 2 and 4 it is gone at 1.778, 1.763 and 1.767 billion years under some 3 pascals of nitrogen, and at 1.737, 1.719 and 1.724 with 5 percent less, under none that counts: issue #674, water-caps.md",
}, () => {
  for (const detail of DETAILS) {
    atOneTime(
      PASCAL_NITROGEN.map((nitrogen) => goneAt(detail, 1, nitrogen).date),
      `detail ${detail}`,
    );
  }
});

const leavesAtAllOrNone = (light: number) => {
  const leaves = DETAILS.map((detail) =>
    coldWorldAt(detail, light).vent?.past.some(
      ({ since, laid }) => since > GIGAYEAR && since < 2 * GIGAYEAR && laid !== true,
    ),
  );
  assert.equal(new Set(leaves).size, 1, `light ${light}: ${leaves}`);
};

const NEAR_LIGHTS = [0.4345, 0.436, 0.438];

test("a frozen sea leaves within 2 billion years at every detail or at none under a little less or more light", () => {
  for (const light of [...NEAR_LIGHTS, 0.4365, 0.44]) {
    leavesAtAllOrNone(light);
  }
});

test(
  "and under 0.425 of the light of the Earth",
  {
    todo: "it keeps 0.135 of its ice as it freezes through, and that is gone by 1.86 billion years at detail 4, but at details 1 and 2 only as a sea opens later: issue #648, water-caps.md",
  },
  () => leavesAtAllOrNone(0.425),
);

const heatBy = (past: Surface[], time: number): number => {
  const next = past.findIndex(({ since }) => since >= time);
  const [before, after] = [past[next - 1], past[next]];
  const share = (time - before.since) / (after.since - before.since);
  return before.heat + share * (after.heat - before.heat);
};

const leavesAlike = (read: { past: Surface[]; gone: number }[]) => {
  const allGone = Math.max(...read.map(({ gone }) => gone));
  alike(read.map(({ past }) => heatBy(past, allGone)));
};

test("a frozen sea whose ice all leaves as it freezes through leaves its ground at one heat by the first age at which it has left at every step, under 1 percent more or less water too", () => {
  for (const share of LEAVING_WATERS) {
    leavesAlike(DETAILS.map((detail) => goneAt(detail, share)));
  }
});

const leavesAlikeUnder = (nitrogen: number) =>
  leavesAlike(DETAILS.map((detail) => goneAt(detail, 1, nitrogen)));

test("so does one that freezes through with 42 times the nitrogen, under the line at which its air counts as none", () =>
  leavesAlikeUnder(UNAIRED));

test("and one with 44 times the nitrogen, over that line", () => leavesAlikeUnder(AIRED));

test("caps that melt into a sea cold enough to freeze through leave it frozen through, with no plates under it, whatever step they melt in", () => {
  for (const light of NEAR_LIGHTS) {
    const past = coldWorldAt(2, light).vent?.past ?? [];
    const at = past.findIndex(
      ({ since, laid }, step) =>
        since > 2 * GIGAYEAR && laid === true && past[step - 1].laid !== true,
    );
    assert.ok(at > 0, `light ${light}: no caps melt`);
    const [melted, next] = [past[at], past[at + 1]];
    const told = `light ${light}: ${melted.flow} then ${next.flow} W/m²`;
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

const nearWorldsAt = (detail: number, age?: number) =>
  NEAR_WATERS.map((share) => coldWorldAt(detail, COLD_LIGHT, share, age));

const middleOf = (five: number[]) => five.toSorted((low, high) => low - high)[2];

test("a frozen sea whose ice moves gives up its store only until its ice melts back, in cold worlds of Mars's mass and 0.352 oceans, 1 percent more or less, at detail 1, 2 and 4", () => {
  for (const { vent } of [1, 2, 4].flatMap((detail) => nearWorldsAt(detail))) {
    const past = vent?.past ?? [];
    const frozen = past.findIndex(({ through }) => through === true);
    assert.ok(frozen > 0, "not frozen through");
    const gone = past.slice(frozen).find(({ laid }) => laid !== true);
    const most = Math.max(...past.map((step) => cagedOf(step.stores)));
    const left = cagedOf(gone?.stores);
    assert.ok(most > 0 && left > 0.5 * most && left < most, `store ${left} of ${most} kg/m²`);
  }
});

const oneClassAt = (age?: number) => {
  const [coarse, fine, finest] = [1, 2, 4].map((detail) => nearWorldsAt(detail, age));
  const said = [coarse, fine, finest]
    .map((five) => five.map((world) => `${classOf(world)} ${world.heat} K`).join(", "))
    .join(" / ");
  assert.equal(new Set([...coarse, ...fine, ...finest].map(classOf)).size, 1, said);
  const [middle, other] = [fine, finest].map((five) => middleOf(five.map(({ heat }) => heat)));
  assert.ok(Math.abs(other - middle) <= 0.02 * middle, said);
};

test("cold worlds of Mars's mass and 0.352 oceans, 1 percent more or less, whose frozen sea leaves for its caps have one class at detail 1, 2 and 4 once their late sea has frozen over, and in the middle of five one heat at 2 and 4 within 2 %", () =>
  oneClassAt(LATE_AGE));

const LATE_HOURS =
  "the late sea opens at 4.52 to 4.55 billion years at details 1 and 2 and at 4.56 to 4.60 at 4, so at that age it has frozen over again at 2 and lies open or is still to come at 4, over 320 K where it is open and 199 to 221 where it is not: issue #45, water-caps.md";

test(
  "and so they have at the age of the Sun, within the hours their late sea lies open",
  { todo: LATE_HOURS },
  () => oneClassAt(),
);

test("and end then in the middle of five under one air at detail 2 and 4, within a factor of 1.2, as they do 5 billion years after birth", {
  todo: LATE_HOURS,
}, () => {
  const airs = [2, 4].map((detail) => nearWorldsAt(detail).map(({ air }) => air));
  const middles = airs.map(middleOf);
  assert.ok(Math.max(...middles) <= 1.2 * Math.min(...middles), `${airs.join(" / ")} Pa`);
});

test("each of five cold worlds of Mars's mass and 0.352 oceans, 1 percent more or less, ends at detail 1 within 2 % of the middle heat of the five at 2, and under its middle air within a factor of 1.2", () => {
  const [coarse, fine] = [1, 2].map((detail) => nearWorldsAt(detail));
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

test("no value that is not a number is read as cold worlds of Mars's mass and 0.352 oceans, 1 percent more or less, are laid at detail 1, 2 and 4", () => {
  for (const detail of [1, 2, 4]) {
    nearWorldsAt(detail);
  }
  const asked = coldMisses();
  assert.ok(asked.length >= 3 * NEAR_WATERS.length, `${asked.length} worlds`);
  const read = asked.filter(([, misses]) => misses.has("number"));
  assert.deepEqual(
    read.map(([world]) => world),
    [],
  );
});

const COLD_SHARES = [STOPPED_WATERS[0], ...NEAR_WATERS];

test("the carbon of cold worlds of Mars's mass and 0.32 oceans, from 1.5 percent less to 1 percent more, add up at every step at detail 1, 2 and 4 to all their rock has given, but for the rounding of their sum", () => {
  for (const detail of [1, 2, 4]) {
    for (const share of COLD_SHARES) {
      const books = coldBooksAt(detail, COLD_LIGHT, share);
      const worst = books.reduce((most, { apart }) => Math.max(most, apart), 0);
      assert.ok(books.length > 20 && worst < BOOKS_APART, `detail ${detail}, ${share}: ${worst}`);
    }
  }
});

const shownOverOf = (detail: number, share: number, beside: boolean) => {
  const { mass, radius, vent } = coldWorldAt(detail, COLD_LIGHT, share);
  const books = new Map(coldBooksAt(detail, COLD_LIGHT, share).map((one) => [one.time, one]));
  const molesOf = (column: number) => (column * 4 * Math.PI * radius ** 2) / DIOXIDE_WEIGHT;
  let told = 0;
  const over = (vent?.past ?? []).flatMap((step) => {
    const book = books.get(step.since);
    if (book === undefined) {
      return [];
    }
    told += 1;
    const aloft = partialOf(step, DIOXIDE) / gravityOf(mass, radius);
    const shown = molesOf(dioxideIn(step.stores) + aloft);
    const trimmed = molesOf(dioxideIn(step.stores, true) + aloft * airTrimmedOf(step));
    const held = beside ? book.surface - book.under : book.surface;
    return shown > held * (1 + SHOWN_APART) + trimmed + SHOWN_LEAST
      ? [`${step.since / GIGAYEAR}: ${shown} of ${held} mol`]
      : [];
  });
  assert.ok(told > 20, `detail ${detail}, ${share}: ${told} steps stand in the books`);
  return over;
};

test("what cold worlds of Mars's mass and 0.32 oceans, from 1.5 percent less to 1 percent more, show of carbon dioxide in their air, frost and clathrate at detail 1, 2 and 4 is never more than their books hold on the surface, the sea under the ice among it, but for the digits it is trimmed to", () => {
  for (const detail of [1, 2, 4]) {
    for (const share of COLD_SHARES) {
      assert.deepEqual(shownOverOf(detail, share, false), [], `detail ${detail}, ${share}`);
    }
  }
});

test("what cold worlds of Mars's mass and 0.32 oceans, from 1.5 percent less to 1 percent more, show of carbon dioxide in their air, frost and clathrate at detail 1, 2 and 4 is never more than their books leave beside the sea, but for the digits it is trimmed to", {
  todo: "in the one step in which its frozen sea comes back, at 3.61 to 3.66 billion years, each shows 3.6 to 3.7 percent more beside it than lies there, as the books dissolve 7.2 to 7.6e19 mol in the new sea: issue #702, frozen-sea.md",
}, () => {
  for (const detail of [1, 2, 4]) {
    for (const share of COLD_SHARES) {
      assert.deepEqual(shownOverOf(detail, share, true), [], `detail ${detail}, ${share}`);
    }
  }
});

const lateStaysAt = (detail: number) =>
  NEAR_WATERS.map((share) => {
    const { vent } = coldWorldAt(detail, COLD_LIGHT, share, LATE_AGE);
    const past = vent?.past ?? [];
    const caps = past.findLastIndex(({ laid }) => laid !== true);
    const late = past.slice(caps + 1);
    const told = `detail ${detail}, ${share} of the water: ${late.map(({ open }) => open)}`;
    assert.ok(caps >= 0 && late.length > 0 && !(late[late.length - 1].open > 0), told);
    const stay = late.slice(1).reduce((sum, { since, turns }, at) => {
      const open = turns?.warm ?? (late[at].open > 0 ? 1 : 0);
      return sum + open * (since - late[at].since);
    }, 0);
    return stay / (1e-3 * GIGAYEAR);
  });

test("the air the late sea of cold worlds of Mars's mass and 0.352 oceans, 1 percent more or less, leaves 5 billion years after birth is one at detail 1, 2 and 4, within a factor of 1.2", () => {
  const airs = [1, 2, 4].map((detail) =>
    NEAR_WATERS.map((share) => coldWorldAt(detail, COLD_LIGHT, share, LATE_AGE).air),
  );
  const all = airs.flat();
  assert.ok(Math.max(...all) <= 1.2 * Math.min(...all), `${airs.join(" / ")} Pa`);
});

test("a cold world whose late sea has frozen over again has one past whatever age it is read at, and only the step that ends at that age is its own", () => {
  const whole = coldWorldAt(1, COLD_LIGHT, 1, LATE_AGE).vent?.past ?? [];
  const sea = whole.findLast(({ open }) => open > 0);
  assert.ok(sea !== undefined && sea.since > 4 * GIGAYEAR);
  for (const age of [4.65, 4.72]) {
    const past = coldWorldAt(1, COLD_LIGHT, 1, age * GIGAYEAR).vent?.past ?? [];
    const before = past.slice(0, -1);
    assert.deepEqual(before, whole.slice(0, before.length), `${age}`);
  }
});

test("the late sea of cold worlds of Mars's mass and 0.352 oceans, 1 percent more or less, freezes over again in each at detail 1, 2 and 4 and lies open 10 to 25 million years in the middle of five at 2 and 4", () => {
  const [, ...finer] = [1, 2, 4].map((detail) => lateStaysAt(detail));
  for (const stays of finer) {
    const middle = middleOf(stays);
    assert.ok(middle > 10 && middle < 25, `${stays} million years`);
  }
});

test("the late sea of each of five cold worlds of Mars's mass and 0.352 oceans, 1 percent more or less, lies open 10 to 25 million years at detail 1", () => {
  const stays = lateStaysAt(1);
  assert.ok(
    stays.every((stay) => stay > 10 && stay < 25),
    `${stays} million years`,
  );
});
