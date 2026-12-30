import assert from "node:assert/strict";
import { test } from "node:test";
import {
  growthsOf,
  type Linked,
  restingOf,
  steadinessOf,
  stretchesOf,
  touchingOf,
  yieldingOf,
} from "../src/chains.ts";
import { weakenedOf } from "../src/cores.ts";
import { pairDrawOf } from "../src/forming.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, GRAVITY, SUN_MASS } from "../src/physics.ts";
import type { Step } from "../src/resonance.ts";
import {
  bareRow,
  type Chained,
  closingFrom,
  closingThree,
  EDGE_ENDS,
  heldAtDeadZone,
  leftBehind,
  pebbledChain,
  pressedInward,
  sweptUp,
  wanderedChain,
} from "./chained.ts";

const near = (value: number, expected: number, share: number) =>
  Math.abs(value / expected - 1) <= share;
const stepOf = (fast: number): Step => ({ fast, slow: fast - 1 });
const UNIT = Math.cbrt(GRAVITY * SUN_MASS);
const TURN = 2 * Math.PI;

interface Body {
  share: number;
  pace: number;
  rounding: number;
}

test("two neighbours touch where the far point of the inner meets the near point of the outer, and round ones never", () => {
  assert.equal(touchingOf({ orbit: 1, stretch: 0 }, { orbit: 1.5, stretch: 0 }), Infinity);
  for (const [low, high] of [
    [0.1, 0.2],
    [2, 0.01],
    [0, 3],
  ]) {
    const share = touchingOf({ orbit: 1, stretch: low }, { orbit: 1.5, stretch: high });
    assert.ok(near(1 + share * low, 1.5 * (1 - share * high), 1e-12), `${low} ${high}`);
  }
});

const membersOf = (bodies: Body[], fasts: number[]): Linked[] => {
  let orbit = UNIT;
  return bodies.map(({ share, pace, rounding }, index) => {
    orbit *= index > 0 ? (fasts[index - 1] / (fasts[index - 1] - 1)) ** (2 / 3) : 1;
    return {
      mass: share * SUN_MASS,
      orbit,
      pace: pace / TURN,
      slope: 0,
      rounding: rounding / TURN,
    };
  });
};

const pairOf = (share: number, rounding: number) => {
  const outer = 1.31e-5 / (1 + share);
  return membersOf(
    [
      { share: 1.31e-5 - outer, pace: -2e-7, rounding: 1e-4 / rounding },
      { share: outer, pace: -1e-6, rounding: 1e-4 },
    ],
    [3],
  );
};

const restedOf = (shares: number[], fasts: number[], eased: number) =>
  membersOf(
    shares.map((share, index) => {
      const pace = index === 0 ? 0 : (-1e-6 * share) / Math.max(...shares);
      return { share, pace, rounding: -eased * pace };
    }),
    fasts,
  );

const laplaceOf = (order: number, ratio: number, points = 4096) => {
  let sum = 0;
  for (let point = 0; point < points; point++) {
    const angle = (2 * Math.PI * point) / points;
    sum += Math.cos(order * angle) / Math.sqrt(1 - 2 * ratio * Math.cos(angle) + ratio * ratio);
  }
  return (2 * sum) / points;
};

const pullsOf = (fast: number): [number, number] => {
  const ratio = ((fast - 1) / fast) ** (2 / 3);
  const step = 1e-5;
  const steepOf = (order: number) =>
    (ratio * (laplaceOf(order, ratio + step) - laplaceOf(order, ratio - step))) / (2 * step);
  const indirect = fast === 2 ? 2 * ratio : 0;
  return [
    -(2 * fast * laplaceOf(fast, ratio) + steepOf(fast)) / 2,
    ((2 * fast - 1) * laplaceOf(fast - 1, ratio) + steepOf(fast - 1)) / 2 - indirect,
  ];
};

function swungOf(
  members: Linked[],
  fasts: number[],
  time: number,
  paceAt = (index: number, _stretch: number, _moved: number) => members[index].pace,
) {
  const count = members.length;
  const pulls = fasts.map(pullsOf);
  const weights = members.map(({ mass, orbit }) => mass * Math.sqrt(orbit));
  const common =
    members.reduce((sum, { pace }, index) => sum + weights[index] * pace, 0) /
    weights.reduce((sum, weight) => sum + weight, 0);
  const rateOf = (state: number[]) => {
    const rate = state.map(() => 0);
    const orbits = members.map((_, index) => Math.exp(state[2 * count + index]));
    const turns = orbits.map((orbit) => orbit ** -1.5);
    for (const [index, { rounding }] of members.entries()) {
      const [along, across] = [state[index], state[count + index]];
      rate[index] = -rounding * along;
      rate[count + index] = -rounding * across;
      const square = along * along + across * across;
      const moved = Math.log((orbits[index] * UNIT) / members[index].orbit);
      rate[2 * count + index] =
        paceAt(index, Math.sqrt(square), moved) - common - 2 * rounding * square;
    }
    for (const [link, fast] of fasts.entries()) {
      const phase = state[3 * count + link];
      const [cosine, sine] = [Math.cos(phase), Math.sin(phase)];
      const [one, two] = pulls[link];
      const beyond =
        (turns[link] * (orbits[link] / orbits[link + 1]) * members[link + 1].mass) / SUN_MASS;
      const inside = (turns[link + 1] * members[link].mass) / SUN_MASS;
      const torque =
        -one * (state[link] * sine - state[count + link] * cosine) -
        two * (state[link + 1] * sine - state[count + link + 1] * cosine);
      rate[link] -= beyond * one * sine;
      rate[count + link] += beyond * one * cosine;
      rate[link + 1] -= inside * two * sine;
      rate[count + link + 1] += inside * two * cosine;
      rate[2 * count + link] -= 2 * (fast - 1) * beyond * torque;
      rate[2 * count + link + 1] += 2 * fast * inside * torque;
      rate[3 * count + link] = fast * turns[link + 1] - (fast - 1) * turns[link];
    }
    return rate;
  };
  const stretches =
    restingOf(members, fasts.map(stepOf), SUN_MASS)?.stretches ?? members.map(() => 0);
  let state = [
    ...stretches.map((stretch, index) => (index % 2 === 0 ? stretch : -stretch)),
    ...members.map(() => 0),
    ...members.map(({ orbit }) => Math.log(orbit / UNIT)),
    ...fasts.map((_, link) => Math.PI * link),
  ];
  const span = 20;
  const apart: number[][] = [];
  for (let now = 0; now < time; now += span) {
    const move = (rate: number[], part: number) =>
      state.map((value, index) => value + part * span * rate[index]);
    const first = rateOf(state);
    const second = rateOf(move(first, 0.5));
    const third = rateOf(move(second, 0.5));
    const fourth = rateOf(move(third, 1));
    state = state.map(
      (value, index) =>
        value + (span / 6) * (first[index] + 2 * second[index] + 2 * third[index] + fourth[index]),
    );
    apart.push(fasts.map((_, link) => state[2 * count + link + 1] - state[2 * count + link]));
  }
  const widthAt = (from: number) => {
    const seen = apart.slice(from / span, from / span + 2000);
    return Math.max(
      ...fasts.map(
        (_, link) =>
          Math.max(...seen.map((ratios) => ratios[link])) -
          Math.min(...seen.map((ratios) => ratios[link])),
      ),
    );
  };
  const opened = fasts.map((_, link) => apart[apart.length - 1][link] - apart[0][link]);
  return { widthAt, opened };
}

test("a chain drawn off at its outer link holds while the member between can pass the pull, and yields there past it, as its averaged motion shows", () => {
  const fasts = [4, 4];
  const steps = fasts.map(stepOf);
  for (const { outward, rests, yields } of [
    { outward: 3e-7, rests: true, yields: undefined },
    { outward: 4.25e-7, rests: true, yields: 1 },
    { outward: 6e-7, rests: false, yields: 1 },
  ]) {
    const members = membersOf(
      [
        { share: 6e-6, pace: 0, rounding: 2e-4 },
        { share: 4e-6, pace: -1.5e-6, rounding: 1e-4 },
        { share: 3e-6, pace: outward, rounding: 1e-4 },
      ],
      fasts,
    );
    assert.equal(restingOf(members, steps, SUN_MASS) !== undefined, rests);
    assert.equal(yieldingOf(members, steps, SUN_MASS), yields);
    const { opened } = swungOf(members, fasts, 1e6);
    assert.deepEqual(
      opened.map((change) => change > 0.01),
      [false, yields === 1],
    );
  }
  const pairAt = (inner: number, outer: number) =>
    membersOf(
      [
        { share: 6e-6, pace: inner, rounding: 2e-4 },
        { share: 3e-6, pace: outer, rounding: 1e-4 },
      ],
      [4],
    );
  assert.equal(yieldingOf(pairAt(0, -1e-6), [stepOf(4)], SUN_MASS), undefined);
  assert.equal(yieldingOf(pairAt(-1e-6, 0), [stepOf(4)], SUN_MASS), 0);
});
test("the stretches of a pair stand as its Laplace coefficients say for every step from 2:1 to 16:15 (Deck and Batygin 2015, their equation 11)", () => {
  for (const fast of Array.from({ length: 15 }, (_, index) => index + 2)) {
    const bodies = [
      { share: 4e-6, pace: 0, rounding: 1e-4 },
      { share: 5e-6, pace: -1e-6, rounding: 1e-4 },
    ];
    const resting = restingOf(membersOf(bodies, [fast]), [stepOf(fast)], SUN_MASS);
    const [inner, outer] = resting?.stretches ?? [];
    const [one, two] = pullsOf(fast);
    const expected = 0.8 * ((fast - 1) / fast) ** (1 / 3) * Math.abs(two / one);
    assert.ok(near(outer / inner, expected, 0.06), `${fast}: ${outer / inner} ${expected}`);
  }
});

test("a light body moving out to a heavy one rests, swings and leaves where Goldreich and Schlichting 2014 print it (their equations 24, 26 and 28)", () => {
  const [eased, moved] = [1e5, 1e7];
  for (const slow of [1, 2, 3, 5]) {
    const restingAt = (share: number) =>
      restingOf(
        membersOf(
          [
            { share: 1e-12, pace: TURN / (1.5 * moved), rounding: TURN / eased },
            { share, pace: 0, rounding: 0 },
          ],
          [slow + 1],
        ),
        [stepOf(slow + 1)],
        SUN_MASS,
      );
    const stretch = restingAt(1e-5)?.stretches[0] ?? 0;
    assert.ok(near(stretch, Math.sqrt(eased / (3 * (slow + 1) * moved)), 1e-4), `${stretch}`);
    const swinging = (eased / moved) ** 1.5 / (Math.sqrt(3) * (slow + 1) ** 1.5 * 0.8);
    const growthAt = (share: number) => restingAt(share)?.modes[0].growth ?? 0;
    assert.ok(growthAt(0.95 * swinging) > 0 && growthAt(1.1 * swinging) < 0, `${slow}`);
    const nearnessAt = (share: number) => restingAt(share)?.modes[0].nearness ?? 0;
    const leaving = (slow * swinging) / 8;
    assert.ok(nearnessAt(0.95 * leaving) < 1 / 8 && nearnessAt(1.1 * leaving) > 1 / 8, `${slow}`);
  }
});

test("a pair at 3:2 swings ever wider where Deck and Batygin 2015 find it does (their Figs. 8 to 11)", () => {
  const third = 10 ** -0.5;
  for (const [share, rounding, leaves] of [
    [third, 0.1, false],
    [third, 0.5, true],
    [third, 1, true],
    [third, 3, true],
    [third, 10, false],
    [0.1, 1, true],
    [1, 1, false],
    [3, 1, false],
  ] as const) {
    const [growth] = growthsOf(pairOf(share, rounding), [stepOf(3)], SUN_MASS);
    assert.equal(growth > 0, leaves, `${share} ${rounding}`);
  }
});

test("a pair swings wider at the rate its averaged motion shows, and a chain wider or calmer within a quarter of it, holding a pair that alone would leave", () => {
  const steps = [stepOf(4), stepOf(4)];
  const pair = pairOf(10 ** -0.5, 1);
  const growing = restedOf([4e-6, 2e-6, 8e-6], [3, 5], 300);
  const calm = restedOf([1e-5, 3e-6, 6e-6], [4, 4], 200);
  for (const { members, fasts, from, share } of [
    { members: pair, fasts: [3], from: 2e5, share: 0.02 },
    { members: growing, fasts: [3, 5], from: 2.4e6, share: 0.25 },
    { members: calm, fasts: [4, 4], from: 2.4e6, share: 0.25 },
  ]) {
    const modes = restingOf(members, fasts.map(stepOf), SUN_MASS)?.modes ?? [];
    const widest = Math.max(...modes.map(({ growth }) => growth));
    const span = 4e5;
    const { widthAt } = swungOf(members, fasts, from + span + 4e4);
    const seen = Math.log(widthAt(from + span) / widthAt(from)) / span;
    assert.ok(near(seen, widest, share), `${fasts}: ${seen} ${widest}`);
  }
  const dying = growthsOf(calm, steps, SUN_MASS);
  assert.ok(
    dying.every((growth) => growth < 0),
    `${dying}`,
  );
  const [, inner, outer] = calm;
  const [alone] = growthsOf([{ ...inner, pace: 0 }, outer], steps.slice(1), SUN_MASS);
  assert.ok(alone > 0, `${alone}`);
});

test("a pace that falls with the orbit takes from the growth of a swing what the averaged motion shows, and enough of it calms the swing", () => {
  const pair = pairOf(10 ** -0.5, 1);
  const chain = restedOf([4e-6, 2e-6, 8e-6], [3, 5], 300);
  for (const { members, fasts, from, returning, share } of [
    { members: pair, fasts: [3], from: 2e5, returning: [3e-5, 0], share: 0.03 },
    { members: pair, fasts: [3], from: 2e5, returning: [0, 3e-5], share: 0.03 },
    { members: pair, fasts: [3], from: 1e5, returning: [1e-4, 0], share: 0.03 },
    { members: chain, fasts: [3, 5], from: 2.4e6, returning: [3e-5, 3e-5, 3e-5], share: 0.15 },
  ]) {
    const held = members.map((member, index) => ({
      ...member,
      returning: returning[index] / TURN,
    }));
    const widestOf = (all: Linked[]) =>
      Math.max(
        ...(restingOf(all, fasts.map(stepOf), SUN_MASS)?.modes ?? []).map(({ growth }) => growth),
      );
    const widest = widestOf(held);
    const span = 2e5;
    const { widthAt } = swungOf(
      held,
      fasts,
      from + span + 4e4,
      (index, _, moved) => held[index].pace - held[index].returning * moved,
    );
    const seen = Math.log(widthAt(from + span) / widthAt(from)) / span;
    assert.ok(widestOf(members) > 0 && widest < widestOf(members), `${widest}`);
    assert.ok(near(seen, widest, share), `${returning}: ${seen} ${widest}`);
  }
});

test("a chain whose paces weaken with its stretch settles at one stretch from round or wide, and swings as its averaged motion shows", () => {
  for (const { lindblad, corotation, height, grows } of [
    { lindblad: [-5e-7, -2e-6], corotation: [0, 1e-6], height: 0.03, grows: false },
    { lindblad: [0, -2e-6], corotation: [0, 5e-7], height: 0.02, grows: true },
  ]) {
    const bodies = [
      { share: 3e-6, pace: 0, rounding: 3e-5 },
      { share: 1e-5, pace: 0, rounding: 1e-4 },
    ];
    const drawn = membersOf(bodies, [3]).map((member, index) => ({
      ...member,
      round: {
        lindblad: (lindblad[index] / TURN) * member.orbit,
        corotation: (corotation[index] / TURN) * member.orbit,
        height,
      },
      stretch: 0,
    }));
    const settled = stretchesOf(drawn, [stepOf(3)], SUN_MASS);
    const wide = drawn.map((member) => ({ ...member, stretch: 0.3 }));
    const eased = stretchesOf(wide, [stepOf(3)], SUN_MASS);
    const weakAt = (index: number, stretch: number) => {
      const { drift, slope } = weakenedOf(drawn[index].round, stretch);
      return { pace: drift / drawn[index].orbit, slope: slope / drawn[index].orbit };
    };
    const members = drawn.map((member, index) => ({ ...member, ...weakAt(index, settled[index]) }));
    const resting = restingOf(members, [stepOf(3)], SUN_MASS);
    for (const [index, stretch] of settled.entries()) {
      assert.ok(near(eased[index], stretch, 1e-9), `${eased[index]} ${stretch}`);
      assert.ok(near(resting?.stretches[index] ?? 0, stretch, 1e-9), `${stretch}`);
    }
    const growth = resting?.modes[0].growth ?? 0;
    assert.equal(growth > 0, grows);
    const { widthAt } = swungOf(members, [3], 1e6, (index, stretch) => weakAt(index, stretch).pace);
    const seen = Math.log(widthAt(8e5) / widthAt(4e5)) / 4e5;
    assert.ok(near(seen, growth, 0.05), `${seen} ${growth}`);
  }
});

const innerOf = ({ bodies }: Chained, within: number) =>
  bodies
    .map(({ solids, orbit }) => ({
      earths: solids / EARTH_MASS,
      units: orbit / ASTRONOMICAL_UNIT,
    }))
    .filter(({ units }) => units < within);

const isHeldAsTheirs = (earths: number[], height: number, theirs: number) => {
  const inner = Array.from({ length: 16 }, (_, index) => {
    const { bodies } = heldAtDeadZone(earths, height, 3.2e4 + 2e3 * index);
    assert.equal(bodies.length, earths.length);
    return Math.min(...bodies.map(({ orbit }) => orbit)) / ASTRONOMICAL_UNIT;
  });
  const [least, most] = [Math.min(...inner), Math.max(...inner)];
  assert.ok(
    near(least, theirs, 0.02) && near(most, theirs, 0.02),
    `${earths} Earths at ${height}: ${least} to ${most} for ${theirs}`,
  );
};

test("the steep inner edge of Ataiee and Kley 2021 holds a pair that presses on it where theirs does through the second half of the run, its inner planet outside the edge", () => {
  isHeldAsTheirs([10, 20], 0.05, 1.15);
});

test("the steep inner edge of Ataiee and Kley 2021 holds 10 and 20 Earths still in gas of a height of 0.03 where theirs does", {
  todo: "issue #114: to and fro from 1.03 to 1.23 AU for their 1.095, as ours is caught at 2:1, which theirs passes",
}, () => {
  isHeldAsTheirs([10, 20], 0.03, 1.095);
});

test("the steep inner edge of Ataiee and Kley 2021 holds 10 Earths pressed by 100 where theirs does", {
  todo: "issue #114: at 1.20 AU for their 1.17, as ours is caught at 2:1, which theirs passes",
}, () => {
  isHeldAsTheirs([10, 100], 0.05, 1.17);
});

test("a chain set down where its torques cancel does not hang on a last digit: three planets of 10 Earths pressed on the edge of Ataiee and Kley end where they do with one ulp more mass", () => {
  const [one, two] = [10, 10 * (1 + Number.EPSILON)].map((earths) =>
    heldAtDeadZone([earths, earths, earths], 0.05),
  );
  assert.equal(two.bodies.length, 3);
  for (const [index, { orbit }] of one.bodies.entries()) {
    assert.ok(near(two.bodies[index].orbit, orbit, 1e-9), `${index}: ${orbit}`);
  }
});

test("a chain that stands where its neighbours have left it a thirtieth of the gas is not moved by the full gas about a speck far beyond it", () => {
  const earths = [10, 10, 10];
  const alone = heldAtDeadZone(earths, 0.05).bodies;
  const beyond = { orbit: 20 * ASTRONOMICAL_UNIT, fuller: 30 };
  const { bodies, small, merged } = heldAtDeadZone(earths, 0.05, 6e4, beyond);
  assert.deepEqual([bodies.length, small.length, merged], [3, 1, 0]);
  for (const [index, { orbit }] of alone.entries()) {
    assert.ok(near(bodies[index].orbit, orbit, 1e-6), `${index}: ${bodies[index].orbit / orbit}`);
  }
});

test("a pair that stands on 5:4 and closes is caught there, be it on the ratio or a last digit to either side, also where a speck joins the inner or the outer of the two, and one laid a millionth inside it goes on to 6:5", () => {
  const spacingFrom = (ratio: number, speck?: number) => {
    const { bodies, merged } = closingFrom(ratio, speck);
    assert.deepEqual([bodies.length, merged], [2, speck === undefined ? 0 : 1]);
    return (bodies[1].orbit / bodies[0].orbit) ** 1.5;
  };
  for (const ulps of [-4, -2, -1, 0, 1, 2, 4]) {
    for (const speck of [undefined, 0.95, 1.17]) {
      const spacing = spacingFrom(1.25 * (1 + ulps * Number.EPSILON), speck);
      assert.ok(near(spacing, 1.25, 1e-9), `${ulps} ulps off, a speck at ${speck}: ${spacing}`);
    }
  }
  assert.ok(near(spacingFrom(1.25 * (1 - 1.5e-6)), 1.2, 1e-9));
});

test("a pair caught at 5:4 whose inner joins a speck in the same hour is held on, whatever the last digit of its orbit", () => {
  const reachedFrom = (ulps: number) =>
    closingFrom(1.25 * (1 + 1e-4), 0.95, 1 + ulps * Number.EPSILON).bodies[0].orbit;
  const reached = reachedFrom(0);
  for (const ulps of [1, 2, 3, 4, 5]) {
    const other = reachedFrom(ulps);
    assert.ok(near(other, reached, 1e-9), `${ulps} ulps off: ${other / reached}`);
  }
});

test("a chain goes to a place that moved inward by its pace, however far off it is: where the edge that holds it moves in at once by just under and just over a hundredth, it stands no further apart than the two edges a year, 700 and 3000 years on, and by then on its place", () => {
  const heldAt = (share: number, after: number) => {
    const { bodies, merged } = pressedInward(share, after);
    assert.deepEqual([bodies.length, merged], [3, 0]);
    return bodies[0].orbit;
  };
  for (const after of [1, 700, 3000]) {
    const [under, over] = [0.0099, 0.0101].map((share) => heldAt(share, after));
    assert.ok(over < under && near(over, under, 2.1e-4), `${after} years: ${over / under}`);
  }
  const [still, moved] = [0, 0.0101].map((share) => heldAt(share, 3000) / (1 - share));
  assert.ok(near(moved, still, 1e-4), `${moved / still}`);
});

test("a chain left behind by the edge that held it goes back to it however fast the gas carries it, and not past the end of the gas: where the edge moves out at once as the gas grows 10 or 100 times fuller, it stands within a hundredth of where the thin gas sets it", () => {
  for (const [share, fuller] of [
    [0.02, 100],
    [0.05, 10],
  ]) {
    const [thin, full] = [1, fuller].map((more) => {
      const { bodies, merged, fallen } = leftBehind(share, more);
      assert.deepEqual([bodies.length, merged, fallen], [2, 0, 0]);
      return bodies[0].orbit;
    });
    assert.ok(near(full, thin, 0.01), `${full / thin} of its place in gas ${fuller} times fuller`);
  }
});

test("a chain that stands at an edge moving out meets every body it is carried past: time never runs back, and those before it are swept into one", () => {
  for (const apart of [1.012, 1.03]) {
    const { bodies, merged, fallen, back } = sweptUp(1e-5, apart);
    const swept = Math.floor(Math.log(2) / Math.log(apart));
    assert.deepEqual([back, fallen, bodies.length, merged], [0, 0, 1, swept]);
    assert.ok(near(bodies[0].solids, 5 * EARTH_MASS, 1e-12));
  }
});

test("a disk whose next step does not go on stops, and names the hour and the two bodies: a planet of 5 Earths laid outside its neighbour", () => {
  assert.throws(
    () => sweptUp(1e-5, 1.5, 0.5),
    /a step of -\d+\.\d+ years at 0\.0+ years: 5\.000 Earths at 0\.620000 AU before 0\.00001000 Earths at 0\.500000 AU/,
  );
});

test("two bodies of the same numbers draw otherwise round another star and alike in the same disk read again: over 20000 disks a draw lies under a chance as often as the chance says, for one pair and for all pairs of a disk, to four standard errors", () => {
  const many = 20000;
  const isEven = (draws: number[]) => {
    for (const chance of [0.05, 0.3, 0.5, 0.9]) {
      const share = draws.filter((draw) => draw < chance).length / draws.length;
      const error = Math.sqrt((chance * (1 - chance)) / draws.length);
      assert.ok(Math.abs(share - chance) < 4 * error, `${share} under ${chance}`);
    }
  };
  for (const step of [stepOf(3), stepOf(4)]) {
    const round = Array.from({ length: many }, (_, luck) => pairDrawOf(luck, 5, 6, step));
    isEven(round);
    assert.equal(new Set(round.slice(0, 1000)).size, 1000);
    assert.equal(pairDrawOf(7, 5, 6, step), round[7]);
  }
  const lots = Array.from({ length: many }, (_, at) =>
    pairDrawOf(11, Math.floor(at / 150), (at % 150) + 150, stepOf(3)),
  );
  isEven(lots);
});

test("the luck of a disk sets how long its bare neighbours wait and where its cores are caught: twelve disks of the same bodies end in more than one way, and one read again ends as it did", () => {
  const toldOf = ({ bodies, merged }: Chained) =>
    JSON.stringify([
      merged,
      bodies.map(({ solids, orbit, joinings }) => [solids, orbit, joinings]),
    ]);
  const linksOf = ({ bodies }: Chained) =>
    bodies.map(({ outer }) => (outer === null ? "" : `${outer.fast}:${outer.slow}`)).join(" ");
  const lucks = Array.from({ length: 12 }, (_, at) => at + 1);
  const [rows, threes] = [lucks.map(bareRow), lucks.map(closingThree)];
  assert.ok(new Set(rows.map(toldOf)).size === 12, `${new Set(rows.map(toldOf)).size} rows`);
  assert.ok(new Set(threes.map(linksOf)).size > 2, threes.map(linksOf).join(", "));
  assert.equal(toldOf(bareRow(3)), toldOf(rows[2]));
  assert.equal(toldOf(closingThree(3)), toldOf(threes[2]));
});

const PEBBLED = Array.from({ length: 12 }, (_, run) => pebbledChain(run));

test("from the seeds, the gas and the pebbles of Lambrechts and others 2019 an edge at 0.1 AU keeps a chain of planets of up to 12 Earths at 0.022 to 0.15 AU, as theirs, in most of twelve runs", () => {
  let kept = 0;
  for (const [run, chain] of PEBBLED.entries()) {
    const left = innerOf(chain, 0.5);
    const told = left.map(({ earths, units }) => `${earths} at ${units}`).join(", ");
    assert.equal(chain.fallen, 0);
    assert.ok(
      left.every(({ units }) => units > 0.022 && units < 0.15),
      `run ${run}: ${told}`,
    );
    kept += Number(
      left.length >= 6 && left.length <= 12 && left.every(({ earths }) => earths < 13),
    );
  }
  assert.ok(kept >= 7, `${kept} of 12`);
});

test("no planet that edge keeps in the twelve runs is under 0.5 Earths", {
  todo: "issue #787: one of 0.499 Earths in one run, beside chains that go too deep inside the edge",
}, () => {
  const lightest = PEBBLED.map((chain) =>
    Math.min(...innerOf(chain, 0.5).map(({ earths }) => earths)),
  );
  assert.ok(Math.min(...lightest) > 0.5, `${lightest}`);
});

const WANDERED = Array.from({ length: 6 }, (_, run) => wanderedChain(run));

test("a pair that lets go of a commensurability passes it: from the bodies and the gas of Izidoro and others 2017 fewer than two are caught for each body they begin with, but in chains that swing about the edge", () => {
  for (const [run, { bodies, merged, fallen, caughtBeyond }] of WANDERED.entries()) {
    const free = caughtBeyond.filter((orbit) => orbit > EDGE_ENDS).length;
    const began = bodies.length + merged + fallen;
    assert.ok(free < 2 * began, `run ${run}: ${free} of ${caughtBeyond.length}, ${began} bodies`);
  }
});

const CROWDED = 3;
const keptOf = (chain: Chained) => innerOf(chain, 0.5).map(({ earths }) => earths);

test("from the bodies and the gas of Izidoro and others 2017 the inner edge keeps 5 to 10 planets inside 0.5 AU in five of six starts, and half of those of all six are under 5.5 Earths, as theirs", () => {
  const kept = WANDERED.map(keptOf);
  for (const [run, left] of kept.entries()) {
    const isKept = left.length >= 5 && left.length <= 10;
    assert.ok(run === CROWDED || isKept, `run ${run}: ${left}`);
  }
  const all = kept.flat().sort((a, b) => a - b);
  const middle = all[Math.floor(all.length / 2)];
  assert.ok(middle > 3 && middle < 5.5, `${middle} Earths`);
});

test("the inner edge keeps 5 to 10 planets of the fourth start too, whatever the luck of its disk", {
  todo: "issue #800: under 5 in half of twelve draws, as cores that meet merge where most of the followed ones change places",
}, () => {
  const counts = Array.from({ length: 6 }, (_, at) =>
    at === 0 ? WANDERED[CROWDED] : wanderedChain(CROWDED, CROWDED + 1 + 6 * at),
  ).map((chain) => keptOf(chain).length);
  assert.ok(
    counts.every((count) => count >= 5 && count <= 10),
    `${counts}`,
  );
});

test("a chain is steady up to the number of planets Matsumoto and others 2012 find in their table 1, to a third in the measure", () => {
  for (const [fast, share, most] of [
    [6, 1e-5, 8],
    [7, 1e-5, 4],
    [8, 1e-5, 3],
    [4, 1e-4, 7],
  ]) {
    const [last, next] = [most, most + 1].map((count) => {
      const fasts = Array.from({ length: count - 1 }, () => fast);
      const bodies = Array.from({ length: count }, () => ({ share, pace: 0, rounding: 0 }));
      return steadinessOf(membersOf(bodies, fasts), fasts.map(stepOf), SUN_MASS);
    });
    assert.ok(last >= 2 / 3 && next <= 1.5, `${fast}: ${last} at ${most}, ${next} beyond`);
  }
});

test("a chain is steady up to the masses Goldberg and others 2022 print, and a pair at any (their equation 6)", () => {
  const steadyAt = (share: number, count: number, fast: number) => {
    const bodies = Array.from({ length: count }, () => ({ share, pace: 0, rounding: 0 }));
    const fasts = Array.from({ length: count - 1 }, () => fast);
    return steadinessOf(membersOf(bodies, fasts), fasts.map(stepOf), SUN_MASS);
  };
  for (const count of [3, 4, 6]) {
    for (const fast of [3, 4, 5, 6, 7]) {
      const most = 0.2 * ((fast - 1) / fast) ** (1.5 * count) * fast ** 1.2 * (fast - 1) ** -6.2;
      assert.ok(steadyAt(most, count, fast) >= 1, `${count} ${fast}`);
      assert.ok(steadyAt(1.2 * most, count, fast) < 1, `${count} ${fast}`);
    }
  }
  assert.equal(steadyAt(1e-3, 2, 5), Number.POSITIVE_INFINITY);
});
