import assert from "node:assert/strict";
import { test } from "node:test";
import { growthsOf, type Linked, restingOf, steadinessOf, touchingOf } from "../src/chains.ts";
import { weakenedOf } from "../src/cores.ts";
import { type Passed, pairDrawOf, type Watched } from "../src/forming.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, SUN_MASS, YEAR } from "../src/physics.ts";
import { riddenOf, turningOf } from "../src/riding.ts";
import {
  bareRow,
  type Chained,
  closingFrom,
  closingInFull,
  closingThree,
  EDGE_ENDS,
  freedBeside,
  heldAtDeadZone,
  heldAtFadingTrap,
  hurriedToEdge,
  leftBehind,
  pebbledChain,
  pressedInward,
  sweptUp,
  wanderedChain,
} from "./chained.ts";
import { membersOf, pullsOf, stepOf, swungOf, TURN } from "./swung.ts";

const near = (value: number, expected: number, share: number) =>
  Math.abs(value / expected - 1) <= share;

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

test("a chain whose paces weaken with its stretch swings at rest as its averaged motion shows", () => {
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
    }));
    const weakAt = (index: number, stretch: number) => {
      const { drift, slope } = weakenedOf(drawn[index].round, stretch);
      return { pace: drift / drawn[index].orbit, slope: slope / drawn[index].orbit };
    };
    const riders = drawn.map(({ mass, orbit }) => ({ mass, orbit, stretch: 0 }));
    const { riders: settled } = riddenOf(
      { riders },
      [stepOf(3)],
      SUN_MASS,
      6e6,
      () => (stretches) =>
        stretches.map((stretch, index) => ({
          pace: weakAt(index, stretch).pace,
          rounding: drawn[index].rounding,
        })),
    );
    const ovals = settled.map(({ stretch }) => stretch);
    const members = drawn.map((member, index) => ({ ...member, ...weakAt(index, ovals[index]) }));
    const resting = restingOf(members, [stepOf(3)], SUN_MASS, ovals);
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

test("the steep inner edge of Ataiee and Kley 2021 holds 10 Earths pressed by 100 where theirs does", {
  todo: "issue #114: at 1.207 AU for their 1.17, as ours is caught at 2:1, which theirs passes; followed in full it is caught there too and rests at 1.193",
}, () => {
  isHeldAsTheirs([10, 100], 0.05, 1.17);
});

test("the steep inner edge of Ataiee and Kley 2021 holds 10 and 20 Earths still in gas of a height of 0.03 where theirs does", {
  todo: "issue #114: caught at 3:2 and pushed in to 0.78 to 0.84 AU, as when followed in full, for their 4:3 at 1.095",
}, () => {
  isHeldAsTheirs([10, 20], 0.03, 1.095);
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

test("a pair that stands on 5:4 and closes is caught there, be it on the ratio or a last digit to either side, also where a speck joins the inner or the outer of the two, and one laid a millionth inside it goes on to 6:5: it rests as wide of the ratio as its stretch asks (Goldreich and Schlichting 2014, their equation 13, the pull weakened by the gap the stretches take up), to a tenth", () => {
  const spacingFrom = (ratio: number, speck?: number) => {
    const { bodies, merged } = closingFrom(ratio, speck);
    assert.deepEqual([bodies.length, merged], [2, speck === undefined ? 0 : 1]);
    const [inner, outer] = bodies;
    const closed = 1 / touchingOf(inner, outer);
    const asked = (0.8 * outer.solids) / SUN_MASS / inner.stretch / (1 + closed) ** 2;
    return { spacing: (outer.orbit / inner.orbit) ** 1.5, asked };
  };
  const isWideOf = ({ spacing, asked }: { spacing: number; asked: number }, ratio: number) =>
    near(spacing / ratio - 1, asked, 0.1);
  for (const speck of [undefined, 0.95, 1.17]) {
    const exact = spacingFrom(1.25, speck);
    assert.ok(isWideOf(exact, 1.25), `a speck at ${speck}: ${exact.spacing} ${exact.asked}`);
    for (const ulps of [-4, -2, -1, 1, 2, 4]) {
      const { spacing } = spacingFrom(1.25 * (1 + ulps * Number.EPSILON), speck);
      assert.ok(
        near(spacing, exact.spacing, 1e-9),
        `${ulps} ulps off, a speck at ${speck}: ${spacing}`,
      );
    }
  }
  assert.ok(isWideOf(spacingFrom(1.25 * (1 - 1.5e-6)), 1.2));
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

test("a speck let go with its stretch, as its planet merges, comes in by 4 percent as it is rounded, and the two that stand on that way have met it and are one with it", () => {
  const [alone, among] = [[], [0.662, 0.672]].map(freedBeside);
  assert.deepEqual([alone.bodies.length, alone.small.length, alone.merged], [2, 1, 1]);
  assert.ok(near(alone.small[0].orbit / ASTRONOMICAL_UNIT, 0.654, 1e-3), `${alone.small[0].orbit}`);
  assert.deepEqual([among.bodies.length, among.small.length, among.merged], [2, 1, 3]);
  assert.ok(near(among.small[0].solids, 5e-9 * EARTH_MASS, 1e-3), `${among.small[0].solids}`);
});

test("a chain goes to a place that moved inward by its pace, however far off it is: where the edge that holds it moves in at once by just under and just over a hundredth, it stands no further apart than the two edges a year, 700 and 3000 years on, from 700 on nearer the star for the nearer edge, and by 3000 on its place", () => {
  const heldAt = (share: number, after: number) => {
    const { bodies, merged } = pressedInward(share, after);
    assert.deepEqual([bodies.length, merged], [3, 0]);
    return bodies[0].orbit;
  };
  for (const after of [1, 700, 3000]) {
    const [under, over] = [0.0099, 0.0101].map((share) => heldAt(share, after));
    assert.ok(near(over, under, 2.1e-4), `${after} years: ${over / under}`);
    assert.ok(after < 700 || over < under, `${after} years: ${over / under}`);
  }
  const [still, moved] = [0, 0.0101].map((share) => heldAt(share, 3000) / (1 - share));
  assert.ok(near(moved, still, 1e-4), `${moved / still}`);
});

test("a pair left behind by the edge that held it goes back to it: where the edge moves out at once by a fiftieth or a twentieth, it stands a thousandth or less from where it stood at the old one", () => {
  const [still, near2, near5] = [0, 0.02, 0.05].map((share) => {
    const { bodies, merged, fallen } = leftBehind(share, 1);
    assert.deepEqual([bodies.length, merged, fallen], [2, 0, 0]);
    return bodies[0].orbit / (1 + share);
  });
  assert.ok(near(near2, still, 1e-3) && near(near5, still, 1e-3), `${near2} ${near5} ${still}`);
});

test("gas that rounds a pair faster than its resonance turns takes it apart: 10 and 20 Earths at rest at 3:2 stay there in twice the gas, leave it for a closer step in three times, and in ten times merge or change places, as 7, 8 and 8 of eight beginnings followed in full from that rest do", () => {
  const [two, three, ten] = [2, 3, 10].map((fuller) => leftBehind(0.02, fuller));
  const [stays, leaves] = [two, three].map(({ bodies }) => {
    assert.equal(bodies.length, 2);
    return (bodies[1].orbit / bodies[0].orbit) ** 1.5;
  });
  assert.ok(near(stays, 1.5, 0.01) && leaves < 1.34, `${stays} ${leaves}`);
  const [inner, outer] = ten.bodies;
  assert.equal(ten.fallen, 0);
  assert.ok(ten.merged === 1 || inner.solids > outer.solids, `${ten.bodies.length} in order`);
});

test("of pairs of 10 and 20 Earths that close from 3:2 in ten times the gas as many merge as of 24 followed in full with their tilt damped alike, 6, within twice the error of both", {
  todo: "issue #800: cores that meet in the gas always merge, where 18 of 24 followed in full change places",
}, () => {
  const [followed, drawn] = [24, 48];
  const told = 6 / followed;
  const error = Math.sqrt(told * (1 - told) * (1 / followed + 1 / drawn));
  const merged = Array.from({ length: drawn }, (_, luck) => closingInFull(10, luck + 1).merged);
  const share = merged.reduce((sum, one) => sum + one, 0) / drawn;
  assert.ok(Math.abs(share - told) <= 2 * error, `${share} for ${told}, ${error}`);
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

interface Round {
  time: number;
  bodies: Watched[];
  torqued: number;
  passed: Passed[];
}
const noting =
  (rounds: Round[]) => (time: number, bodies: Watched[], torqued: number, passed: Passed[]) => {
    rounds.push({ time, bodies, torqued, passed });
  };
const watchedOf = (runs: number, chainOf: typeof pebbledChain, first: number) => {
  const roundsOf = Array.from({ length: runs }, (): Round[] => []);
  const chains = roundsOf.map((rounds, run) => chainOf(run, first + run, noting(rounds)));
  const turns = roundsOf.map((rounds) =>
    rounds.slice(1).map((after, at) => ({ before: rounds[at], after })),
  );
  return { chains, turns };
};
const { chains: PEBBLED, turns: PEBBLED_TURNS } = watchedOf(12, pebbledChain, 8001);

test("from the seeds, the gas and the pebbles of Lambrechts and others 2019 an edge at 0.1 AU keeps a chain of planets of up to 12 Earths at 0.022 to 0.15 AU, as theirs, in most of twelve runs", {
  todo: "issue #805: 7 to 11 of twelve by draw, but some out to 0.22 AU; followed in full so, four of six starts break",
}, () => {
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

test("no planet that edge keeps in the twelve runs, and in two by another luck, is under 0.5 Earths", {
  todo: "issue #800: one of 0.4975 Earths, and one under 0.5 in 9 of twelve draws",
}, () => {
  const lightest = [...PEBBLED, pebbledChain(7, 10_008), pebbledChain(9, 5010)].map((chain) =>
    Math.min(...innerOf(chain, 0.5).map(({ earths }) => earths)),
  );
  assert.ok(Math.min(...lightest) > 0.5, `${lightest}`);
});

const { chains: WANDERED, turns: TURNS } = watchedOf(6, wanderedChain, 1);

test("over a round the bodies lose and gain the angular momentum their torques give and no other, through every ride, catch, release and stretch given or taken: from the bodies and the gas of Izidoro and others 2017 to a billionth, and from those of Lambrechts and others 2019 to a millionth beside what lands on the planets with the momentum of their orbit", () => {
  for (const [run, rounds] of [...TURNS, ...PEBBLED_TURNS].entries()) {
    const bound = run < TURNS.length ? 1e-9 : 1e-6;
    const idsOf = ({ bodies }: Round) => bodies.map(({ id }) => id).join();
    const alike = rounds.filter(({ before, after }) => idsOf(before) === idsOf(after));
    assert.ok(
      alike.length > 0.9 * rounds.length,
      `run ${run}: ${alike.length} of ${rounds.length}`,
    );
    for (const { before, after } of alike) {
      const stood = after.bodies.map(({ mass }, at) => ({ ...before.bodies[at], mass }));
      const whole = turningOf(after.bodies);
      const off = Math.abs(whole - turningOf(stood) - after.torqued) / whole;
      assert.ok(off < bound, `run ${run}, ${before.time / YEAR} years: ${off}`);
    }
  }
});

test("every body rides every year of a round, also where its chain lets go a link on the way or at once", () => {
  for (const [run, rounds] of [...TURNS, ...PEBBLED_TURNS].entries()) {
    for (const { before, after } of rounds) {
      const span = after.time - before.time;
      for (const { id, rode } of after.bodies.filter((body) =>
        before.bodies.some(({ id }) => id === body.id),
      )) {
        const told = `run ${run}, body ${id}, ${before.time / YEAR} years: ${rode} of ${span} s`;
        assert.ok(Math.abs(rode - span) < 1e-9 * after.time, told);
      }
    }
  }
});

test("no body ends a round past a neighbour over a ten-thousandth of an Earth that it was not asked to meet: in the runs from the starts of Izidoro and others 2017 and of Lambrechts and others 2019, where two closer than 8:7 hurry to one edge, and where a planet is held with a speck at a trap that fades", () => {
  const given = [hurriedToEdge, heldAtFadingTrap].map((laid) => {
    const rounds: Round[] = [];
    laid(noting(rounds));
    return rounds.map((after) => ({ after }));
  });
  for (const [run, rounds] of [...TURNS, ...PEBBLED_TURNS, ...given].entries()) {
    for (const { time, passed } of rounds.map(({ after }) => after)) {
      for (const { masses, past } of passed) {
        const told = masses.map((mass) => mass / EARTH_MASS).join(" and ");
        const hour = `run ${run}, before ${time / YEAR} years`;
        assert.ok(Math.min(...masses) < 1e-4 * EARTH_MASS, `${hour}: ${told} by ${past}`);
      }
    }
  }
});

test("a link that only the gas a round leaves behind would break outlives it by that one round, as the next is ridden in that gas from its beginning: in the same runs, and where a planet is held with a speck at a trap that fades, from which it then goes in", () => {
  const fading: Round[] = [];
  const left = heldAtFadingTrap(noting(fading)).bodies.map(
    ({ orbit }) => orbit / ASTRONOMICAL_UNIT,
  );
  const latest = (rounds: Round[]) =>
    Math.max(...rounds.flatMap((round) => round.bodies.map(({ late }) => late)));
  assert.equal(latest(fading), 1);
  assert.ok(Math.max(...left) < 1, `${left} AU`);
  for (const [run, rounds] of [...TURNS, ...PEBBLED_TURNS].entries()) {
    const most = latest(rounds.map(({ after }) => after));
    assert.ok(most <= 1, `run ${run}: ${most} rounds`);
  }
});

test("no round throws a chain: where the gas it leaves behind is read as the chain goes, one that stays whole moves by the twentieth a ride is held to, or half more, read by its angular momentum, from the starts of Izidoro and others 2017 and of Lambrechts and others 2019", () => {
  const chainsIn = ({ bodies }: Round) => {
    const ends = bodies.flatMap(({ outer }, at) => (outer === null ? [at + 1] : []));
    return ends.map((end, at) => bodies.slice(ends[at - 1] ?? 0, end));
  };
  const idsOf = (chain: Watched[]) => chain.map(({ id }) => id).join();
  for (const [run, rounds] of [...TURNS, ...PEBBLED_TURNS].entries()) {
    for (const { before, after } of rounds) {
      const old = new Map(chainsIn(before).map((chain) => [idsOf(chain), chain]));
      for (const chain of chainsIn(after).filter(({ length }) => length > 1)) {
        const stood = old.get(idsOf(chain)) ?? chain;
        const was = chain.map(({ mass }, at) => ({ ...stood[at], mass }));
        const moved = 2 * Math.abs(Math.log(turningOf(chain) / turningOf(was)));
        const told = `run ${run}, ${idsOf(chain)}, ${before.time / YEAR} years: ${moved}`;
        assert.ok(moved < 1.5 * 0.05, told);
      }
    }
  }
});

test("a pair that lets go of a commensurability passes it: from the bodies and the gas of Izidoro and others 2017 fewer than two are caught for each body they begin with, but in chains that swing about the edge", () => {
  for (const [run, { bodies, merged, fallen, catches }] of WANDERED.entries()) {
    const free = catches.filter(({ orbit }) => orbit > EDGE_ENDS).length;
    const began = bodies.length + merged + fallen;
    assert.ok(free < 2 * began, `run ${run}: ${free} of ${catches.length}, ${began} bodies`);
  }
});

test("a pair that first draws apart, till its inner planet stops in its trap, is caught as it reaches its ratio: 10 and 20 Earths that let go of 3:2 in three times the gas are set back by less than a ten-thousandth", () => {
  const { catches } = leftBehind(0.02, 3);
  const backs = catches.map(({ back }) => Math.abs(back));
  assert.ok(backs.length > 1 && backs.every((back) => back < 1e-4), `${backs}`);
});

test("two that close are caught as they reach their ratio, and not a round later: from the bodies and the gas of Izidoro and others 2017 half of the catches of each run or more come within a ten-thousandth of it, and none is set back by over a tenth", () => {
  for (const [run, { catches }] of WANDERED.entries()) {
    const backs = catches.map(({ back }) => Math.abs(back)).sort((a, b) => a - b);
    const middle = backs[Math.floor(backs.length / 2)];
    assert.ok(backs.length > 20 && middle < 1e-4, `run ${run}: ${middle} of ${backs.length}`);
    assert.ok(backs[backs.length - 1] < 0.1, `run ${run}: ${backs[backs.length - 1]}`);
  }
});

const CROWDED = 3;
const keptOf = (chain: Chained) => innerOf(chain, 0.5).map(({ earths }) => earths);

test("from the bodies and the gas of Izidoro and others 2017 the inner edge keeps 5 to 10 planets inside 0.5 AU, as theirs", {
  todo: "issue #808: 19 of 72 runs over twelve draws keep 3 or 4, none over 10; two of four starts followed in full keep more, 12 and 11",
}, () => {
  for (const [run, left] of WANDERED.map(keptOf).entries()) {
    assert.ok(left.length >= 5 && left.length <= 10, `run ${run}: ${left}`);
  }
});

test("half of the planets the inner edge keeps from the starts of Izidoro and others 2017 are under 5.5 Earths, as theirs", {
  todo: "issue #808: half are under 8.5, by draw 5.4 to 9.2, and over 5.5 in 8 of twelve draws",
}, () => {
  const all = WANDERED.flatMap(keptOf).sort((a, b) => a - b);
  const middle = all[Math.floor(all.length / 2)];
  assert.ok(middle > 3 && middle < 5.5, `${middle} Earths`);
});

test("the inner edge keeps 5 to 10 planets of the fourth start whatever the luck of its disk", () => {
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
