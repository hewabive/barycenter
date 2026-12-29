import assert from "node:assert/strict";
import { test } from "node:test";
import { rockHeatAt } from "../src/interior.ts";
import {
  type Bed,
  copiedLid,
  crustGiven,
  crustGives,
  holdingUnder,
  type Lid,
  ledAtFoot,
  lidAfter,
  lidOver,
  lidThrough,
  metIn,
  restLead,
  rockOnceIn,
  warmedTo,
  warmingOf,
} from "../src/lid.ts";
import { GIGAYEAR } from "../src/physics.ts";

const RADIUS = 3.39e6;
const HEART = 1.7e6;
const bed: Bed = {
  heart: HEART,
  dense: 3300,
  conduct: 4.2,
  store: 1265,
  deeper: Number.POSITIVE_INFINITY,
  warming: { top: 1, slope: 0, bend: 0 },
  lift: 1,
  made: 5e-12,
  crust: 0,
  baked: 0,
  fed: 0,
  under: 1700,
  foot: 1521,
  lean: 0.8,
  turning: 0.03,
  melt: 0,
  lava: 0,
  latent: 6e5,
  ground: 215,
  seam: 0,
  risen: 0,
  core: Number.POSITIVE_INFINITY,
  molten: 2000,
};
const bulk = (outer: number, inner: number) => (4 / 3) * Math.PI * (outer ** 3 - inner ** 3);
const storedIn = ({ radius, thick, heats }: Lid) =>
  heats.reduce((sum, heat, at) => {
    const low = radius - thick + (at * thick) / heats.length;
    const high = radius - thick + ((at + 1) * thick) / heats.length;
    return sum + bed.dense * bed.store * heat * bulk(high, low);
  }, 0);
const over = (radius: number, heart: number, thick: number): Lid => ({
  ...lidOver(radius, heart, thick, bed.foot, bed.ground, bed.conduct),
  rock: bed.under,
});
const begun = () => over(RADIUS, HEART, 50e3);

test("what the rock below gives a lid and what the lid makes stay in it or leave by its top", () => {
  for (const [turning, melt, crust] of [
    [0.03, 0, 0],
    [0, 2e5, 0],
    [0.2, 1e7, 0],
    [0.03, 0, 45e3],
    [0.2, 1e7, 15e3],
  ]) {
    const lid = begun();
    const baked = crust > 0 ? 2e12 : 0;
    let [most, again] = [0, 0];
    for (let step = 0; step < 60; step++) {
      const [before, thick] = [storedIn(lid), lid.thick];
      const span = 0.05 * (step + 1) * 1e-2 * GIGAYEAR;
      const books = { ...bed, turning, melt, lava: 0.2 * melt, crust, baked };
      const { lost, poured, remelted } = lidAfter(lid, books, span);
      again += remelted;
      const joined = bed.dense * bed.store * bed.under * bulk(RADIUS - thick, RADIUS - lid.thick);
      const made = bed.dense * bed.made * bulk(RADIUS, RADIUS - lid.thick) + baked;
      const lava = books.lava * (bed.store * (lid.rock - bed.ground) + bed.latent);
      const gained = (lost + made - lid.top - (poured - lava)) * span;
      most = Math.max(most, Math.abs(storedIn(lid) - before - joined - gained) / (lid.top * span));
    }
    assert.ok(
      most < 1e-6,
      `turning ${turning}, melt ${melt}, crust ${crust}: ${most} of what leaves`,
    );
    assert.equal(again > 0, crust > 0, `crust ${crust}: ${again} melts again`);
  }
});

test("a lid just laid takes up at its foot what it leads straight through, far more than the rock below brings, and in the end only that", () => {
  const lid = over(RADIUS, HEART, 200);
  const straight = (bed.conduct * (bed.foot - bed.ground)) / lid.thick;
  assert.ok(Math.abs(ledAtFoot(lid, bed.foot, bed.conduct) / straight - 1) < 1e-3);
  let before = Number.POSITIVE_INFINITY;
  for (const span of [1e-4, 1e-3, 1e-2, 0.1, 1]) {
    for (let step = 0; step < 20; step++) {
      lidAfter(lid, { ...bed, made: 0 }, (span / 20) * GIGAYEAR);
    }
    const taken = ledAtFoot(lid, bed.foot, bed.conduct);
    assert.ok(taken < before && taken > 0.9 * bed.turning, `${span}: ${taken} after ${before}`);
    before = taken;
  }
  assert.ok(before < 1.2 * bed.turning, `${before} at the end`);
});

test("a lid that makes no heat comes to rest where it conducts what the rock below brings", () => {
  for (const turning of [0.02, 0.05, 0.2]) {
    const lid = begun();
    for (let step = 0; step < 400; step++) {
      lidAfter(lid, { ...bed, made: 0, turning }, 0.1 * GIGAYEAR);
    }
    const inner = RADIUS - lid.thick;
    const led = (bed.conduct * (bed.foot - bed.ground) * RADIUS) / (inner * lid.thick);
    assert.ok(Math.abs(led / turning - 1) < 2e-3, `${turning}: ${led} at ${lid.thick}`);
    const taken = ledAtFoot(lid, bed.foot, bed.conduct);
    assert.ok(Math.abs(taken / turning - 1) < 2e-3, `${turning}: ${taken} at its foot`);
    const top = lid.top / (4 * Math.PI * inner * inner);
    assert.ok(Math.abs(top / turning - 1) < 2e-3, `${turning}: ${top} leaves`);
  }
});

test("the depth where a lid is hot enough to break carbonate is that of a ball at rest, and stays as ground that warms cuts what leaves by its top", () => {
  const lineAt = (depth: number) => 835.5 + 3.125e-3 * depth;
  for (const turning of [0.05, 0.1, 0.2]) {
    const lid = begun();
    for (let step = 0; step < 400; step++) {
      lidAfter(lid, { ...bed, made: 0, turning }, 0.1 * GIGAYEAR);
    }
    const at = metIn(lid, bed.ground, bed.foot, lineAt);
    const inner = RADIUS - lid.thick;
    const share = (1 / (RADIUS - at) - 1 / RADIUS) / (1 / inner - 1 / RADIUS);
    const heat = bed.ground + (bed.foot - bed.ground) * share;
    assert.ok(Math.abs(heat - lineAt(at)) < 2, `${turning}: ${heat} K at ${at}`);
    const led = lid.top;
    lidAfter(lid, { ...bed, made: 0, turning, ground: bed.ground + 24 }, 1e-5 * GIGAYEAR);
    const next = metIn(lid, bed.ground + 24, bed.foot, lineAt);
    assert.ok(lid.top < 0.6 * led, `${turning}: ${lid.top} leaves after ${led}`);
    assert.ok(Math.abs(next / at - 1) < 0.01, `${turning}: ${next} after ${at}`);
  }
  const cold = begun();
  assert.equal(
    metIn(cold, bed.ground, bed.foot, (depth) => 1600 + depth),
    Number.POSITIVE_INFINITY,
  );
  assert.equal(metIn(cold, 900, bed.foot, lineAt), 0);
});

test("a lid over rock that brings no heat gives off what a cooling ball does while its cold is shallow", () => {
  const lid = over(RADIUS, 0, 300);
  const spread = bed.conduct / (bed.dense * bed.store);
  let time = 0;
  for (const until of [1e-4, 1e-3, 1e-2, 0.1, 1]) {
    while (time < until * GIGAYEAR) {
      const span = 0.05 * Math.max(time, 1e-6 * GIGAYEAR);
      lidAfter(lid, { ...bed, made: 0, turning: 0, heart: 0 }, span);
      time += span;
    }
    const round = 1 / Math.sqrt(Math.PI * spread * time) - 1 / RADIUS;
    const led = bed.conduct * (bed.under - bed.ground) * round;
    const top = lid.top / (4 * Math.PI * RADIUS ** 2);
    assert.ok(Math.abs(top / led - 1) < 0.02, `${until}: ${top} where a ball gives ${led}`);
  }
});

test("a crust that makes heat and leads less of it than rock stands as warm at its foot as at rest it must", () => {
  const [crust, radius, heart] = [50e3, 3.39e8, 3.38e8];
  const plate = 4 * Math.PI * radius ** 2;
  for (const flow of [0, 0.012, 0.03]) {
    const lid = over(radius, heart, 150e3);
    const books = { ...bed, heart, made: 0, turning: 0.03, crust, baked: flow * plate };
    for (let step = 0; step < 60; step++) {
      lidAfter(lid, books, 0.5 * GIGAYEAR);
    }
    const under = lid.top / plate - flow;
    const [wide, count] = [lid.thick / lid.heats.length, lid.heats.length];
    const heatAt = (depth: number) =>
      bed.ground +
      (depth < crust
        ? ((under + flow) * depth - (flow * depth * depth) / (2 * crust)) / 3
        : ((under + flow / 2) * crust) / 3 + (under * (depth - crust)) / bed.conduct);
    assert.ok(Math.abs(under / 0.03 - 1) < 0.01, `${under} W/m² from below`);
    for (let at = 0; at < count; at++) {
      const wanted = heatAt((count - at - 0.5) * wide);
      assert.ok(Math.abs(lid.heats[at] - wanted) < 12, `${at}: ${lid.heats[at]} for ${wanted} K`);
    }
  }
});

const crustFoot = (lid: Lid) => {
  const wide = lid.thick / lid.heats.length;
  const at = (lid.thick - lid.crust) / wide - 0.5;
  const under = Math.floor(at);
  return lid.heats[under] + (at - under) * (lid.heats[under + 1] - lid.heats[under]);
};

test("crust gets no hotter than 1273 K at its foot, and what melts of it hangs little on the length of steps", () => {
  const plate = 4 * Math.PI * RADIUS ** 2;
  const walked = (steps: number) => {
    const lid = over(RADIUS, HEART, 100e3);
    let again = 0;
    for (let step = 0; step < steps; step++) {
      const span = GIGAYEAR / steps;
      const crust = 30e3 + (30e3 * (step + 1)) / steps;
      const books = { ...bed, ground: 730, crust, baked: 0.02 * plate };
      again += lidAfter(lid, books, span).remelted * span;
      assert.ok(crustFoot(lid) < 1273.01, `step ${step} of ${steps}: ${crustFoot(lid)} K`);
    }
    return { again, thick: lid.thick, rock: lid.rock };
  };
  const fine = walked(320);
  assert.ok(fine.again > 0);
  for (const steps of [20, 40, 80]) {
    const { again, thick, rock } = walked(steps);
    const near = 1 / steps;
    assert.ok(Math.abs(again / fine.again - 1) < near, `${steps} steps: ${again / fine.again}`);
    assert.ok(Math.abs(thick / fine.thick - 1) < near && Math.abs(rock - fine.rock) < 1);
  }
});

test("crust under ground that has cooled gives off once what it holds over 1273 K, the less the warmer the ground is left", () => {
  for (const crust of [30e3, 60e3, 90e3]) {
    const lid = over(RADIUS, HEART, 100e3);
    for (let step = 0; step < 160; step++) {
      lidAfter(lid, { ...bed, made: 0, ground: 1420, crust }, GIGAYEAR / 40);
    }
    const grounds = [1420, 1350, 1300, 1273, 900, 600];
    const gives = grounds.map((ground) => crustGives(lid, bed, ground));
    assert.ok(gives[0] < 1e-3 * gives[3], `${crust} m: ${gives[0]} J under the ground it had`);
    assert.ok(
      gives.every((given, at) => at === 0 || given > gives[at - 1]),
      `${crust} m: ${gives}`,
    );
    const before = storedIn(lid);
    const given = crustGiven(lid, bed, 600);
    assert.ok(Math.abs((before - storedIn(lid)) / given - 1) < 1e-9, `${crust} m: ${given} J`);
    assert.ok(crustFoot(lid) < 1273.01, `${crust} m: ${crustFoot(lid)} K`);
    const again = crustGives(lid, bed, 600);
    assert.ok(again < 1e-3 * given, `${crust} m: ${again} J after ${given}`);
  }
});

test("what crust gives off under ground that has cooled does not leap as it grows past the edge or the middle of a shell of the lid, and its foot is left at 1273 K however deep it is: crust-melt.md", () => {
  const lid = over(RADIUS, HEART, 100e3);
  for (let step = 0; step < 160; step++) {
    lidAfter(lid, { ...bed, made: 0, ground: 1420, crust: 60e3 }, GIGAYEAR / 40);
  }
  const wide = lid.thick / lid.heats.length;
  for (const ground of [1200, 600]) {
    for (let shells = 1; shells <= 15; shells += 0.125) {
      const laid = { ...copiedLid(lid), crust: shells * wide };
      const label = `${shells} shells under ${ground} K`;
      const [less, more] = [1 - 1e-6, 1 + 1e-6].map((by) =>
        crustGives({ ...laid, crust: by * laid.crust }, bed, ground),
      );
      assert.ok(Math.abs(more / less - 1) < 1e-4, `${label}: ${less} to ${more} J`);
      crustGiven(laid, bed, ground);
      assert.ok(crustFoot(laid) < 1273.01, `${label}: ${crustFoot(laid)} K`);
    }
  }
});

test("a crust too thin for its radius to tell gives its heat to the rock under the lid", () => {
  const plate = 4 * Math.PI * 3.39e6 ** 2;
  const [bare, coated] = [0, 1e-12].map((crust) => {
    const lid = over(3.39e6, 1.8e6, 150e3);
    lidAfter(lid, { ...bed, crust, baked: 0.01 * plate }, 1e-3 * GIGAYEAR);
    return lid;
  });
  assert.ok(Number.isFinite(coated.rock), `${coated.rock} K`);
  assert.deepEqual({ ...coated, crust: 0 }, bare);
});

test("rock at rest and heated evenly within leads its heat as a ball and as a plate do", () => {
  assert.ok(Math.abs(restLead(1e6, 0) * 1e6 - 5) < 1e-9, `${restLead(1e6, 0)}`);
  const thin = restLead(1e6, 1e6 - 1e3) * 1e3;
  assert.ok(Math.abs(thin - 3) < 0.01, `${thin}`);
});

const io = (share: number) => {
  const [radius, heart, melt] = [1.76e6, 7.2e5, 8.2e7];
  const lid = { ...lidOver(radius, heart, 30e3, 1753, 110, bed.conduct), rock: 2000 };
  const under = { ...bed, heart, under: 2000, foot: 1753, lean: 0.75, turning: 0.027, ground: 110 };
  const books = { ...under, melt, lava: share * melt, deeper: Number.POSITIVE_INFINITY };
  let given = 0;
  for (let step = 0; step < 600; step++) {
    const { poured } = lidAfter(lid, books, 1e-3 * GIGAYEAR);
    given = lid.top + poured;
  }
  const above = lid.heats.findIndex((heat) => heat < 1000);
  const [warm, cool] = [lid.heats[above - 1], lid.heats[above]];
  const crossed = above - 0.5 + (warm - 1000) / (warm - cool);
  const lava = share * melt * (bed.store * (2000 - 110) + bed.latent);
  return { cold: lid.thick * (1 - crossed / lid.heats.length), erupted: lava / given };
};

test("the more of its melt a lid lets out the thicker its cold part is", () => {
  const lids = [0.1, 0.2, 0.3].map(io);
  assert.ok(
    lids.every(({ cold }, at) => at === 0 || cold > 1.4 * lids[at - 1].cold),
    `${lids.map(({ cold }) => cold)}`,
  );
  assert.ok(lids[2].erupted > 0.9, `${lids[2].erupted} of the heat comes up as lava`);
});

test("the cold lid of Io bears its mountains", {
  todo: "4.4 km, as a fifth of its melt erupts, where the heat of the rest would ask for three tenths: #668, heat-left-out.md",
}, () => {
  const { cold } = io(0.2);
  assert.ok(cold > 13e3, `${cold}`);
});

test("rock and iron frozen under a lid cool with it in steps far longer than heat needs to cross them, and lose what leaves by the top", () => {
  const [radius, heart] = [4.6e5, 2.45e5];
  const store = 1265 * 3400;
  const core = 4.6e20 * 840;
  const at = (rock: number, more: Partial<Bed> = {}): Bed => ({
    ...bed,
    heart,
    dense: 3400,
    deeper: 1,
    made: 2e-12,
    under: rock,
    foot: rock - 6e-5 * rock * rock,
    lean: 1 - 1.2e-4 * rock,
    turning: 0,
    ground: 19,
    seam: 4 * Math.PI * heart ** 2,
    core,
    ...more,
  });
  const heldIn = (lid: Lid) =>
    (storedIn(lid) / (bed.dense * bed.store)) * store +
    store * lid.rock * bulk(radius - lid.thick, heart) +
    core * lid.iron;
  const ends = [0.01, 0.3].map((share) => {
    const lid = { ...lidOver(radius, heart, 50e3, at(1200).foot, 19, 4.2), rock: 1200, iron: 1250 };
    let time = 1e-3 * GIGAYEAR;
    while (time < 10 * GIGAYEAR) {
      const span = Math.min(share * time, 10 * GIGAYEAR - time);
      const before = heldIn(lid);
      lidAfter(lid, at(lid.rock), span);
      const made = 3400 * 2e-12 * bulk(radius, heart) * span;
      const apart = Math.abs(heldIn(lid) - before - made + lid.top * span);
      assert.ok(apart < 1e-3 * lid.top * span, `${time / GIGAYEAR}: ${apart / (lid.top * span)}`);
      assert.ok(lid.heats.every((heat, layer) => heat > 19 && heat < 1200 && layer >= 0));
      time += span;
    }
    return lid;
  });
  const [short, long] = ends.map(({ rock }) => rock);
  assert.ok(Math.abs(long / short - 1) < 0.1, `${short}, ${long}`);
});

test("rock whose plates stop and start again has lost with its lid what left by the top and in lava, warmer below than at its top or not", () => {
  for (const [deeper, melt, crust, foot] of [
    [1, 0, 0, 1],
    [1.32, 0, 0, 1],
    [1.32, 5e6, 0, 1],
    [1.32, 0, 30e3, 1],
    [1.32, 5e6, 0, 1.22],
  ]) {
    const warming = warmingOf(RADIUS, HEART, { top: 1, foot, rising: (foot - 1) * 5e-7 });
    const baked = crust > 0 ? 2e12 : 0;
    const at = (rock: number, thick: number): Bed => {
      const under = rock * warmedTo(warming, RADIUS, RADIUS - thick);
      return { ...bed, deeper, warming, under, foot: under - 6e-5 * under * under };
    };
    const plateOver = (rock: number) => ({
      ...lidOver(RADIUS, HEART, 47e3, at(rock, 47e3).foot, bed.ground, bed.conduct),
      rock,
    });
    const heldIn = (lid: Lid) =>
      storedIn(lid) +
      bed.dense *
        bed.store *
        lid.rock *
        holdingUnder(RADIUS, RADIUS - lid.thick, { heart: HEART, deeper, warming });
    const lid = plateOver(1700);
    const begun = heldIn(lid);
    let [left, put] = [0, 0];
    for (let step = 0; step < 100; step++) {
      const span = 1e-2 * GIGAYEAR;
      const books = { ...at(lid.rock, lid.thick), fed: 1e11, melt, lava: 0.2 * melt, crust, baked };
      const { poured } = lidAfter(lid, books, span);
      left += (lid.top + poured) * span;
      put += (bed.dense * bed.made * bulk(RADIUS, HEART) + baked + 1e11) * span;
    }
    let rock = lid.rock;
    for (let turn = 0; turn < 3; turn++) {
      rock = rockOnceIn(lid, plateOver(rock), { heart: HEART, deeper, warming });
    }
    const apart = Math.abs(heldIn(plateOver(rock)) - begun - put + left) / left;
    assert.ok(apart < 1e-5, `${deeper}, melt ${melt}: ${apart} of what left`);
    assert.ok(rock < lid.rock - 20, `${deeper}, melt ${melt}: ${lid.rock} to ${rock}`);
  }
});

test("ground hotter than the foot of a lid warms it from above as deep as heat reaches, and its foot moves as under cold ground until then", () => {
  const [steps, span] = [200, 0.01 * GIGAYEAR];
  const hotter = bed.foot + 200 - bed.ground;
  const [cold, hot] = [0, hotter].map((more) => {
    const lid = over(RADIUS, HEART, 115e3);
    let brought = 0;
    for (let step = 0; step < steps; step++) {
      const { lost } = lidAfter(lid, { ...bed, made: 0, ground: bed.ground + more }, span / steps);
      brought += (lost * span) / steps;
    }
    return { lid, brought, held: storedIn(lid) - brought };
  });
  const taken = (hot.held - cold.held) / (4 * Math.PI * RADIUS ** 2);
  const store = bed.dense * bed.store;
  const led = 2 * hotter * Math.sqrt((bed.conduct * store * span) / Math.PI);
  assert.ok(Math.abs(taken / led - 1) < 0.05, `${taken / led} of what ground so hot leads in`);
  assert.ok(Math.abs(hot.lid.thick / cold.lid.thick - 1) < 1e-4, `${hot.lid.thick / 1e3} km`);
  assert.ok(Math.abs(hot.brought / cold.brought - 1) < 1e-3, `${hot.brought / cold.brought}`);
});

test("ground hotter than its foot for a billion years melts a lid into the rock below alike in 5 steps and in 50", () => {
  const ends = [5, 50].map((steps) => {
    const lid = over(RADIUS, HEART, 150e3);
    const span = GIGAYEAR / steps;
    for (let step = 0; step < steps; step++) {
      const under = { ...bed, deeper: 1, made: 0, under: lid.rock, ground: 1600 };
      const now = { ...under, foot: lid.rock - 6.2e-5 * lid.rock ** 2 };
      lidThrough(lid, now, now, span);
    }
    return lid;
  });
  const [few, many] = ends;
  assert.ok(few.thick < 1e3 && many.thick < 1e3, `${few.thick} m, ${many.thick} m left`);
  assert.ok(Math.abs(few.rock - many.rock) < 5, `${few.rock} K, ${many.rock} K`);
});

test("rock never goes under the coldest of its lid, its core, its ground and itself, however thick the lid and long the step: rock-lid.md", () => {
  const [radius, heart] = [4.4e5, 2.6e5];
  const most = radius - heart;
  const lifts = [0, 2e9, 5e9, 2.5e10].map((press) => rockHeatAt(1, press));
  let walked = 0;
  for (const walk of ["one stage", "two"]) {
    for (const thick of [200, 2e4, 0.7 * most, 0.9985 * most, 0.999 * most]) {
      for (const [foot, top] of [
        [180, 160],
        [180, 500],
        [400, 600],
        [900, 300],
      ]) {
        for (const rock of [150, 200, 600, 1300]) {
          for (const iron of [rock - 30, rock + 400]) {
            for (const [ground, years, lift] of [top, 160, 900].flatMap((heat) =>
              [1e4, 1e6, 1e8].flatMap((span) => lifts.map((lift) => [heat, span, lift])),
            )) {
              const under: Bed = {
                ...bed,
                heart,
                deeper: 0.5 * (1 + lift),
                lift,
                warming: warmingOf(radius, heart, { top: 1, foot: lift, rising: 1e-8 }),
                made: 0,
                under: rock,
                foot: rock - 6.2e-5 * rock ** 2,
                lean: 1 - 1.24e-4 * rock,
                turning: 0,
                ground,
                seam: 4 * Math.PI * heart ** 2,
                core: 5e23,
              };
              const lid = { ...lidOver(radius, heart, 50e3, foot, top, 4.2), thick, rock, iron };
              const coldest = Math.min(rock, iron / lift, ground, ...lid.heats);
              if (walk === "two") {
                lidThrough(lid, under, under, years * 3.156e7);
              } else {
                lidAfter(lid, under, years * 3.156e7);
              }
              const told = `${walk}, ${thick} m of ${foot} to ${top} K, ${rock} K over ${iron}, ground ${ground}, lift ${lift}, ${years} years: ${lid.rock}`;
              assert.ok(lid.rock > (1 - 1e-6) * coldest, told);
              walked += 1;
            }
          }
        }
      }
    }
  }
  assert.ok(walked > 2000, `${walked}`);
});

test("a copy of a lid is walked without moving the lid it was taken from", () => {
  const lid = begun();
  const told = { ...lid, heats: [...lid.heats] };
  lidAfter(copiedLid(lid), bed, 0.1 * GIGAYEAR);
  assert.deepEqual({ ...lid, heats: [...lid.heats] }, told);
});
