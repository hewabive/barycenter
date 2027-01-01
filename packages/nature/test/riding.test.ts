import assert from "node:assert/strict";
import { test } from "node:test";
import { type Linked, restingOf } from "../src/chains.ts";
import { weakenedOf } from "../src/cores.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, SUN_MASS, YEAR } from "../src/physics.ts";
import {
  chainOf,
  FADES,
  keptRides,
  linkedAt,
  type ReadAt,
  type Riding,
  restedOf,
  riddenOf,
  riddenTogether,
  type Start,
  turningOf,
} from "../src/riding.ts";
import { type Body, membersOf, stepOf, swungOf, TURN } from "./swung.ts";

const near = (value: number, expected: number, share: number) =>
  Math.abs(value / expected - 1) <= share;

type PaceAt = (index: number, stretch: number, moved: number) => number;

function startOf(members: Linked[], fasts: number[], paceAt: PaceAt, begun?: number[]): Start {
  const steps = fasts.map(stepOf);
  const stretches = begun ?? restingOf(members, steps, SUN_MASS)?.stretches ?? [];
  const riders = members.map(({ mass, orbit }, index) => ({
    mass,
    orbit,
    stretch: stretches[index] ?? 0,
  }));
  return {
    riding: { riders },
    steps,
    readAt: (orbits) => (now) =>
      members.map(({ rounding, orbit }, index) => ({
        pace: paceAt(index, now[index], Math.log(orbits[index] / orbit)),
        rounding,
      })),
  };
}

function riderOf(...told: Parameters<typeof startOf>) {
  const { riding, steps, readAt } = startOf(...told);
  return (span: number, from: Riding = riding) => riddenOf(from, steps, SUN_MASS, span, readAt);
}

const movedOf = (members: Linked[], { riders }: Riding) =>
  Math.log(riders[0].orbit / members[0].orbit);

const breathing = (back: number, out: number) => {
  const inward = -3e-6;
  const bodies: Body[] = [
    { share: 1e-5, pace: -inward * Math.cbrt(1.5), rounding: 3e-4 },
    { share: 1e-5, pace: inward, rounding: 3e-4 },
  ];
  const members = membersOf(bodies, [3]);
  const paceAt: PaceAt = (index, stretch, moved) =>
    members[index].pace + (index === 0 ? (out * stretch * stretch - back * moved) / TURN : 0);
  return { members, paceAt };
};

test("a chain drawn off at its outer link holds while the member between can pass the pull, and lets that link go past it, as its averaged motion shows", () => {
  const fasts = [4, 4];
  for (const outward of [3e-7, 4.25e-7, 6e-7]) {
    const members = membersOf(
      [
        { share: 6e-6, pace: 0, rounding: 2e-4 },
        { share: 4e-6, pace: -1.5e-6, rounding: 1e-4 },
        { share: 3e-6, pace: outward, rounding: 1e-4 },
      ],
      fasts,
    );
    const { opened } = swungOf(members, fasts, 1e6);
    const { passed } = riderOf(members, fasts, (index) => members[index].pace)(1e6);
    const holds = outward < 4e-7;
    assert.deepEqual(
      opened.map((change) => change > 0.01),
      [false, !holds],
    );
    assert.equal(passed, holds ? undefined : 1, `${outward}`);
  }
});

test("a pair that is pressed together holds, and one that is drawn apart is let go", () => {
  const passedAt = (inner: number, outer: number) => {
    const bodies = [
      { share: 6e-6, pace: inner, rounding: 2e-4 },
      { share: 3e-6, pace: outer, rounding: 1e-4 },
    ];
    const members = membersOf(bodies, [4]);
    return riderOf(members, [4], (index) => members[index].pace, [0.01, 0.01])(1e6).passed;
  };
  assert.equal(passedAt(0, -1e-6), undefined);
  assert.equal(passedAt(-1e-6, 0), 0);
});

test("a caught pair begins with the stretches it came with: closing on 3:2 from outside, it is as stretched a tenth and four tenths of a rounding after the ratio as its averaged motion shows, and one begun round is not", () => {
  const [closing, rounding, own] = [1e-7, 3e-6, 0.02];
  const members = membersOf(
    [0, -closing].map((pace) => ({ share: 1e-5, pace, rounding })),
    [3],
  );
  const hours = [0.1, 0.4].map((share) => (share * TURN) / rounding);
  const wides = [0.012, 0.0128, 0.0136, 0.0144];
  const reachedAt = (wide: number) => (wide * TURN) / closing;
  const courses = wides.map((wide) => {
    const begun = members.map(({ orbit }, index) => ({
      orbit: orbit * (1 + index * wide),
      stretch: own,
    }));
    const { course, span } = swungOf(
      members,
      [3],
      reachedAt(wide) + 1.1 * hours[1],
      undefined,
      begun,
    );
    return hours.map((hour) => {
      const seen = course.slice(
        Math.round((reachedAt(wide) + 0.9 * hour) / span),
        Math.round((reachedAt(wide) + 1.1 * hour) / span),
      );
      return seen.reduce((sum, { stretches }) => sum + stretches[0] ** 2, 0) / seen.length;
    });
  });
  const left = own * Math.exp((-rounding / TURN) * reachedAt(0.0132));
  for (const [at, hour] of hours.entries()) {
    const seen = Math.sqrt(courses.reduce((sum, means) => sum + means[at], 0) / wides.length);
    const [kept, bare] = [left, 1e-9].map(
      (stretch) =>
        riderOf(members, [3], (index) => members[index].pace, [stretch, stretch])(hour).riders[0]
          .stretch,
    );
    assert.ok(near(kept, seen, 0.03) && !near(bare, seen, 0.03), `${kept} ${bare} ${seen}`);
  }
});

test("a pair at rest stands wide of its ratio by what its stretch asks: at 3:2, 5:4 and 8:7 by 0.8 of the mass of the outer in stars over the stretch of a light inner, to a tenth (Goldreich and Schlichting 2014, their equation 13)", () => {
  for (const fast of [3, 5, 8]) {
    for (const share of [1e-6, 1e-5]) {
      const members = membersOf(
        [
          { share: 1e-9, pace: 0, rounding: 1e-4 },
          { share, pace: -3e-9 * fast, rounding: 1e-5 },
        ],
        [fast],
      );
      const [inner, outer] = riderOf(members, [fast], (index) => members[index].pace)(1e7).riders;
      const wide = ((outer.orbit / inner.orbit) ** 1.5 * (fast - 1)) / fast - 1;
      const asked = (0.8 * share) / inner.stretch;
      assert.ok(near(wide, asked, 0.1), `${fast}: ${wide} for ${asked}, ${inner.stretch}`);
    }
  }
});

test("a pair whose paces weaken with its stretch comes to one rest from round and from wide, where its averaged motion stands", () => {
  const members = membersOf(
    [
      { share: 3e-6, pace: 0, rounding: 3e-5 },
      { share: 1e-5, pace: 0, rounding: 1e-4 },
    ],
    [3],
  );
  const rounds = members.map(({ orbit }, index) => ({
    lindblad: (([-5e-7, -2e-6][index] ?? 0) / TURN) * orbit,
    corotation: (([0, 1e-6][index] ?? 0) / TURN) * orbit,
    height: 0.03,
  }));
  const paceAt: PaceAt = (index, stretch) =>
    weakenedOf(rounds[index], stretch).drift / members[index].orbit;
  const [round, wide] = [0, 0.05].map((stretch) =>
    riderOf(members, [3], paceAt, [stretch, stretch])(6e6).riders.map((rider) => rider.stretch),
  );
  const paced = members.map((member, index) => ({
    ...member,
    pace: paceAt(index, round[index], 0),
  }));
  const { course } = swungOf(paced, [3], 4e5, paceAt);
  const tail = course.slice(course.length / 2);
  const rested = restedOf(
    members.map(({ mass, orbit }) => ({ mass, orbit, stretch: 0.05 })),
    [stepOf(3)],
    SUN_MASS,
    (now) =>
      members.map(({ rounding }, index) => ({
        pace: paceAt(index, now[index], 0),
        rounding,
      })),
  );
  for (const [index, stretch] of round.entries()) {
    const seen = tail.reduce((sum, { stretches }) => sum + stretches[index], 0) / tail.length;
    assert.ok(near(wide[index], stretch, 1e-6), `${wide[index]} ${stretch}`);
    assert.ok(near(seen, stretch, 0.01), `${seen} ${stretch}`);
    assert.ok(near(rested?.[index] ?? 0, seen, 0.01), `${rested?.[index]} ${seen}`);
  }
});

const breathOf = (course: { place: number; stretch: number }[]) => {
  const rises = course.flatMap(({ place }, at) =>
    at > course.length / 4 && course[at - 1].place < 0.01 && place >= 0.01 ? [at] : [],
  );
  const isBreath = rises.length > 1;
  const whole = isBreath ? course.slice(rises[0], rises.at(-1)) : course.slice(-50);
  const meanOf = (values: number[]) => values.reduce((sum, one) => sum + one, 0) / values.length;
  return {
    breaths: isBreath ? rises.length - 1 : 0,
    place: meanOf(whole.map(({ place }) => place)),
    stretch: Math.sqrt(meanOf(whole.map(({ stretch }) => stretch * stretch))),
  };
};

const breathsOf = (back: number, out: number) => {
  const { members, paceAt } = breathing(back, out);
  const { course } = swungOf(members, [3], 6e5, paceAt);
  const averaged = breathOf(
    course
      .filter((_, at) => at % 20 === 0)
      .map(({ place, stretches }) => ({ place, stretch: stretches[0] })),
  );
  const ride = riderOf(members, [3], paceAt);
  let riding = ride(1.5e6);
  const ridden = breathOf(
    Array.from({ length: 1500 }, () => {
      riding = ride(400, riding);
      return {
        place: movedOf(members, riding),
        stretch: riding.riders[0].stretch,
      };
    }),
  );
  return { ridden, averaged };
};

test("a pair that an edge holds and its own stretch pushes out breathes where its averaged motion does, with the same mean stretch to 3 percent, and where that comes to rest it rests at the same place and stretch to a hundredth", () => {
  const { ridden, averaged } = breathsOf(1.5e-3, 1.3e-2);
  assert.deepEqual([ridden.breaths, averaged.breaths], [0, 0]);
  assert.ok(near(ridden.place, averaged.place, 0.01), `${ridden.place} ${averaged.place}`);
  assert.ok(near(ridden.stretch, averaged.stretch, 0.01), `${ridden.stretch} ${averaged.stretch}`);
  const swung = breathsOf(1e-3, 1.3e-2);
  assert.ok(swung.ridden.breaths > 1 && swung.averaged.breaths > 1);
  assert.ok(near(swung.ridden.stretch, swung.averaged.stretch, 0.03), `${swung.ridden.stretch}`);
});

test("a breathing pair has the mean place of its averaged motion to 3 percent", () => {
  const { ridden, averaged } = breathsOf(1e-3, 1.3e-2);
  assert.ok(near(ridden.place, averaged.place, 0.03), `${ridden.place} ${averaged.place}`);
});

test("a light body that a planet pushes ahead undamped is stretched by its way inward alone, the square of the stretch being the way over the lower number of the ratio, to a hundredth half way to the end of its pull, and is let go in the last twentieth before it", () => {
  for (const fast of [3, 4, 6, 8]) {
    const bodies = [
      { share: 1e-8, pace: 0, rounding: 0 },
      { share: 1.2e-5, pace: -3e-6, rounding: 8e-3 },
    ];
    const members = membersOf(bodies, [fast]);
    const end = FADES[fast] * (members[1].orbit / members[0].orbit - 1);
    const span = ((end * end * (fast - 1)) / 3e-6) * TURN;
    const ride = riderOf(members, [fast], (index) => members[index].pace, [0.01, 0]);
    const half = ride(span / 2);
    const { stretch } = half.riders[0];
    const asked = -movedOf(members, half) / (fast - 1);
    assert.ok(near(stretch * stretch, asked, 0.01), `${fast}: ${(stretch * stretch) / asked}`);
    const { passed, riders } = ride(2 * span, half);
    assert.equal(passed, 0);
    const kept = riders[0].stretch / end;
    assert.ok(kept > 0.95 && kept < 1, `${fast}: ${kept}`);
  }
});

test("a chain holds what stretches of 0.05 bring, and one whose members bring 0.1 lets a link go at once and hands them back as they came", () => {
  for (const fasts of [[8], [6, 8], [8, 7], [6, 6, 8], [6, 8, 7, 4]]) {
    const bodies = [2.7e-5, 1.5e-5, 3.9e-6, 8.3e-6, 9.9e-6].slice(0, fasts.length + 1);
    const members = membersOf(
      bodies.map((share) => ({ share, pace: -1e-6, rounding: 1e-3 })),
      fasts,
    );
    const riddenFrom = (stretch: number) => {
      const begun = members.map(() => stretch);
      return riderOf(members, fasts, (index) => members[index].pace, begun)(1000 * TURN);
    };
    const held = riddenFrom(0.05);
    assert.equal(held.passed, undefined, `${fasts}`);
    assert.ok(Math.max(...held.riders.map(({ stretch }) => stretch)) < 0.05, `${fasts}`);
    const { passed, riders } = riddenFrom(0.1);
    assert.ok(passed !== undefined, `${fasts}`);
    assert.deepEqual(
      riders,
      members.map(({ mass, orbit }) => ({ mass, orbit, stretch: 0.1 })),
    );
  }
});

const roundedFast = (rounding: number, nudge = 1) => {
  const members = membersOf(
    [2.2e-6, 1.5e-6].map((share) => ({
      share,
      pace: 0,
      rounding: rounding * TURN,
    })),
    [5],
  ).map((member) => ({ ...member, mass: member.mass * nudge }));
  const paceAt: PaceAt = (index, stretch, moved) =>
    index === 0
      ? 8.8e-7 / (1 + stretch / 7e-3) - 8e-7 - 2.1e-5 * moved
      : (-1.3e-7 * stretch) / (stretch + 5e-3) - 6e-7 - 4.8e-6 * moved;
  return { members, paceAt, ride: riderOf(members, [5], paceAt, [0, 0]) };
};

test("a pair at its rest holds however long it is ridden: its rest moved by a ten-millionth or a thousandth of its place, it stands at the new one to a millionth after 50 thousand and 500 thousand orbits", () => {
  for (const back of [3e-3, 6e-3, 1.5e-2]) {
    const { members, paceAt } = breathing(back, 1.3e-2);
    const rested = riderOf(members, [3], paceAt, [0.03, 0.03])(3e7);
    for (const shift of [1e-7, -1e-7, 1e-3]) {
      const ride = riderOf(members, [3], (index, stretch, by) =>
        paceAt(index, stretch, by - shift),
      );
      for (const span of [3e5, 3e6]) {
        const riding = ride(span, rested);
        assert.equal(riding.passed, undefined, `${back} moved by ${shift} over ${span}`);
        const apart = movedOf(members, riding) - movedOf(members, rested) - shift;
        assert.ok(Math.abs(apart) < 1e-6, `${back} moved by ${shift} over ${span}: ${apart} apart`);
      }
    }
  }
});

test("a pair rounded about as fast as its pull turns, its inner body pushed out while round and drawn in when stretched, stands where its averaged motion does, to a hundredth in place and a twentieth in stretch, and a last digit of its masses moves neither by more than 10^-8", () => {
  for (const rounding of [4e-4, 5e-4, 8e-4]) {
    const { members, paceAt, ride } = roundedFast(rounding);
    const round = members.map(({ orbit }) => ({ orbit, stretch: 0 }));
    const { course } = swungOf(members, [5], 1.2e5, paceAt, round);
    const end = course.slice(-2000);
    const square = end.reduce((sum, { stretches }) => sum + stretches[0] ** 2, 0) / end.length;
    const [one, two] = [ride(1.2e5), roundedFast(rounding, 1 + Number.EPSILON).ride(1.2e5)].map(
      (ridden) => {
        assert.equal(ridden.passed, undefined, `${rounding}`);
        return [movedOf(members, ridden), ridden.riders[0].stretch];
      },
    );
    const averaged = [end[end.length - 1].place - course[0].place, Math.sqrt(square)];
    for (const [at, share] of [0.01, 0.05].entries()) {
      assert.ok(near(one[at], averaged[at], share), `${rounding}: ${one[at]} for ${averaged[at]}`);
      assert.ok(near(two[at], one[at], 1e-8), `${rounding}: ${two[at]} beside ${one[at]}`);
    }
  }
});

test("long steps bring a pair where short ones do: one whose stretches answer its widening faster than its pull turns and one at a slowly moving rest end in one ride where they do in 1024, to a thousandth, over the 0.0006 by which a step of 0.3 of a return lags behind such a rest", () => {
  for (const rounding of [3.5e-4, 4e-4, 8e-4]) {
    const { members, ride } = roundedFast(rounding);
    const riddenIn = (parts: number) => {
      let riding = ride(1.2e5 / parts);
      for (let part = 1; part < parts; part++) {
        riding = ride(1.2e5 / parts, riding);
      }
      assert.equal(riding.passed, undefined, `${rounding} in ${parts}`);
      return [movedOf(members, riding), ...riding.riders.map(({ stretch }) => stretch)];
    };
    const [whole, parted] = [1, 1024].map(riddenIn);
    for (const [at, value] of whole.entries()) {
      assert.ok(near(value, parted[at], 1e-3), `${rounding}: ${value} for ${parted[at]}`);
    }
  }
});

test("a chain stopped on its way rides on with the angular momentum its members have, to 1e-12, no orbit moving by more than the squares of the stretches found anew change, added up, times the upper number of a ratio, as energy and angular momentum allow for even masses, and ages by the time it was ridden: stopped a hundred times, each at a tenth of the way it was to go, a caught pair and a chain of three are as stretched as when never stopped, to a tenth", () => {
  for (const paces of [
    [0, -3e-7],
    [0, -1e-7, -3e-7],
  ]) {
    const fasts = [3, 4].slice(0, paces.length - 1);
    const members = membersOf(
      paces.map((pace) => ({ share: 1e-5, pace, rounding: 1e-5 })),
      fasts,
    );
    const ride = riderOf(
      members,
      fasts,
      (index) => members[index].pace,
      paces.map(() => 0.005),
    );
    const [whole, stops, part] = [1e5, 100, 0.1];
    let stood = ride(0);
    for (let stop = 0; stop < stops; stop++) {
      const ahead = ride(whole / stops / part, stood);
      const riders = stood.riders.map(({ mass, orbit, stretch }, index) => ({
        mass,
        orbit: orbit * (ahead.riders[index].orbit / orbit) ** part,
        stretch: stretch + part * (ahead.riders[index].stretch - stretch),
      }));
      stood = ride(0, { ...ahead, riders });
      const [before, after] = [riders, stood.riders].map(turningOf);
      assert.ok(near(after, before, 1e-12), `${after} for ${before}`);
      const changes = riders.map(
        ({ stretch }, index) => stretch ** 2 - stood.riders[index].stretch ** 2,
      );
      const bound = Math.max(...fasts) * changes.reduce((sum, one) => sum + Math.abs(one), 1e-12);
      for (const [index, { orbit }] of riders.entries()) {
        const moved = Math.abs(Math.log(stood.riders[index].orbit / orbit));
        assert.ok(moved < bound, `${index}: ${moved} for ${bound}`);
      }
    }
    for (const [index, { stretch }] of ride(whole, ride(0)).riders.entries()) {
      assert.ok(near(stood.riders[index].stretch, stretch, 0.1), `${stood.riders[index].stretch}`);
    }
  }
});

test("what a catch or a release sets on or beside the ratio the whole chain pays for: the outer bodies move and all then the other way, so that the angular momentum of the chain stays to 1e-14 and every other ratio in it to 1e-14", () => {
  const stood = [
    { mass: 3, orbit: 0.06, stretch: 0.3 },
    { mass: 8, orbit: 0.079, stretch: 0.01 },
    { mass: 0.02, orbit: 0.1, stretch: 0.2 },
    { mass: 5, orbit: 0.128, stretch: 0 },
  ];
  for (const [link, stands] of [1, 1 - 1e-6, 1.02].entries()) {
    const { back, orbits } = linkedAt(stood, link, stepOf(3), stands);
    assert.ok(near(orbits[link + 1] / orbits[link], stands * 1.5 ** (2 / 3), 1e-14), `${orbits}`);
    const laid = stood.map((rider, index) => ({ ...rider, orbit: orbits[index] }));
    assert.ok(near(turningOf(laid), turningOf(stood), 1e-14), `${orbits}`);
    for (const other of [0, 1, 2].filter((one) => one !== link)) {
      const ratio = stood[other + 1].orbit / stood[other].orbit;
      assert.ok(near(orbits[other + 1] / orbits[other], ratio, 1e-14), `${orbits}`);
    }
    assert.equal(orbits[0] < stood[0].orbit, back > 1);
  }
});

test("a link is let go at one hour however long the ride: a chain drawn off at its outer link and a pair whose press slackens as it sinks part at one hour to a billionth in rides that end a thousandth past it, at twice it and at ten times it, and in 1024 rides to a thousandth, as near as long steps bring a pair where short ones do", () => {
  const chain = membersOf(
    [
      { share: 6e-6, pace: 0, rounding: 2e-4 },
      { share: 4e-6, pace: -1.5e-6, rounding: 1e-4 },
      { share: 3e-6, pace: 6e-7, rounding: 1e-4 },
    ],
    [4, 4],
  );
  const pair = membersOf(
    [
      { share: 1e-5, pace: 0, rounding: 3e-4 },
      { share: 1e-5, pace: 0, rounding: 3e-4 },
    ],
    [3],
  );
  const slackening: PaceAt = (index, _, moved) =>
    (-1e-6 - (index === 1 ? 1e-6 * (1 + moved / 0.02) : 0)) / TURN;
  const rides = [
    {
      ride: riderOf(chain, [4, 4], (index) => chain[index].pace),
      long: 1e6,
      link: 1,
    },
    { ride: riderOf(pair, [3], slackening), long: 2.5e6, link: 0 },
  ];
  for (const { ride, long, link } of rides) {
    const hourOf = (span: number) => {
      const { passed, left = 0 } = ride(span);
      assert.equal(passed, link);
      return span - left;
    };
    const hour = hourOf(long);
    for (const more of [1e-3, 1, 9]) {
      const found = hourOf(hour * (1 + more));
      assert.ok(near(found, hour, 1e-9), `${found} for ${hour}, ${more} past it`);
    }
    const part = (1.01 * hour) / 1024;
    let riding = ride(part);
    let gone = part;
    while (riding.passed === undefined && gone < 1.1 * hour) {
      riding = ride(part, riding);
      gone += part;
    }
    const parted = gone - (riding.left ?? 0);
    assert.equal(riding.passed, link);
    assert.ok(near(parted, hour, 1e-3), `${parted} for ${hour} in parts`);
  }
});

test("chains walked side by side end when a quarter of the gap between them is gone, at one hour to a millionth however far they look ahead and whoever walks beside them, to a thousandth where each stands ridden alone, and to a hundredth in 50 rounds, with one of them breathing and one that sinks the faster the deeper it is", () => {
  const { members, paceAt } = breathing(1e-3, 1.3e-2);
  const placed = (bodies: Linked[], far: number) =>
    bodies.map((body) => ({ ...body, orbit: far * body.orbit }));
  const sinking = membersOf(
    [-4e-7, -8e-7].map((pace) => ({ share: 1e-5, pace, rounding: 3e-4 })),
    [3],
  );
  const sinksAt: PaceAt = (index, _, moved) => sinking[index].pace * Math.exp(-12 * moved);
  const pair = [
    startOf(members, [3], paceAt, [0.03, 0.03]),
    startOf(placed(sinking, 1.7), [3], sinksAt, [0.02, 0.02]),
  ];
  const hasty = startOf(placed(members, 0.2), [3], paceAt, [0.03, 0.03]);
  const orbitsOf = ({ riders }: Riding) => riders.map(({ orbit }) => orbit);
  const [low, high] = pair.map(({ riding }) => orbitsOf(riding));
  const usedAt = ([inner, outer]: number[][]) =>
    (1 - (high[0] * outer[0] - low[1] * inner[1]) / (high[0] - low[1])) / 0.25;
  const hourOf = (starts: Start[], most: number) =>
    riddenTogether(starts, SUN_MASS, most, usedAt).span;
  const { span: hour, moved } = riddenTogether(pair, SUN_MASS, 1e6, usedAt);
  assert.ok(near(usedAt(moved), 1, 1e-3), `${usedAt(moved)}`);
  assert.ok(hour < 5e5, `${hour}`);
  for (const [starts, most] of [
    [pair, 1.1 * hour],
    [pair, 5e6],
    [[...pair, hasty], 1e6],
  ] as const) {
    const found = hourOf([...starts], most);
    assert.ok(near(found, hour, 1e-6), `${found} for ${hour}, ${starts.length} and ${most}`);
  }
  const alone = pair.map(({ riding, steps, readAt }) => {
    const [begun, ended] = [1e-3, hour].map((span) =>
      orbitsOf(riddenOf(riding, steps, SUN_MASS, span, readAt)),
    );
    return ended.map((orbit, index) => orbit / begun[index]);
  });
  assert.ok(near(usedAt(alone), 1, 1e-3), `${usedAt(alone)}`);
  const first = riddenTogether(pair, SUN_MASS, 1e-3, usedAt).ridings.map(orbitsOf);
  let [starts, gone, isOver] = [pair, 0, false];
  while (!isOver && gone < 2 * hour) {
    const since = starts.map(({ riding }, row) =>
      orbitsOf(riding).map((orbit, index) => (gone > 0 ? orbit / first[row][index] : 1)),
    );
    const { span, ridings } = riddenTogether(starts, SUN_MASS, hour / 50, (moved) =>
      usedAt(moved.map((row, at) => row.map((move, index) => move * since[at][index]))),
    );
    starts = starts.map((start, index) => ({ ...start, riding: ridings[index] }));
    gone += span;
    isOver = span < hour / 50;
  }
  assert.ok(near(gone, hour, 1e-2), `${gone} for ${hour} in rounds`);
});

test("a chain has moved nowhere as its walk begins, however far from its rest it was caught: a pair caught a hundredth wide of 3:2 is told within a billionth of where it began, and a body that stands a millionth beyond it ends no round at its start", () => {
  const members = membersOf(
    [0, -1e-7].map((pace) => ({ share: 1e-5, pace, rounding: 3e-6 })),
    [3],
  ).map((body, index) => ({ ...body, orbit: body.orbit * (1 + index * 1e-2) }));
  const start = startOf(members, [3], (index) => members[index].pace, [0.05, 0.02]);
  const told: number[] = [];
  const { span } = riddenTogether([start], SUN_MASS, 1e-3, ([moved]) => {
    told.push(...moved.map((move) => Math.abs(move - 1)));
    return (moved[1] - 1) / (0.25 * 1e-6);
  });
  assert.equal(span, 1e-3);
  assert.ok(told.length > 0 && Math.max(...told) < 1e-9, `${told}`);
});

test("a walk whose one chain lets a link go as it begins, or that has none, still ends as its bound is used up", () => {
  const members = membersOf(
    [0, 1e-6].map((pace) => ({ share: 1e-5, pace, rounding: 1e-5 })),
    [3],
  );
  const riding = {
    riders: members.map(({ mass, orbit }) => ({ mass, orbit, stretch: 0.3 })),
  };
  const readAt = () => () => members.map(({ pace, rounding }) => ({ pace, rounding }));
  const lost = { riding, steps: [stepOf(3)], readAt };
  for (const starts of [[], [lost]]) {
    const { span, moved } = riddenTogether(starts, SUN_MASS, 1e6, (_, hour) => (hour / 2e5) ** 2);
    assert.ok(near(span, 2e5, 1e-6), `${span}`);
    assert.ok(
      moved.flat().every((one) => near(one, 1, 1e-12)),
      `${moved}`,
    );
  }
});

test("a chain walked by a bound that is never used up ends to the last digit where it does without one, also where a link goes on the way", () => {
  const members = membersOf(
    [
      { share: 6e-6, pace: 0, rounding: 2e-4 },
      { share: 4e-6, pace: -1.5e-6, rounding: 1e-4 },
      { share: 3e-6, pace: 6e-7, rounding: 1e-4 },
    ],
    [4, 4],
  );
  const start = startOf(members, [4, 4], (index) => members[index].pace);
  const [none, one] = [2e4, 1e6].map((most) => {
    const { span, ridings } = riddenTogether([start], SUN_MASS, most, () => 0.9);
    const ridden = riddenOf(start.riding, start.steps, SUN_MASS, most, start.readAt);
    assert.deepEqual({ ...ridings[0], left: most - span }, ridden);
    return ridden.passed;
  });
  assert.deepEqual([none, one], [undefined, 1]);
});

const drawnOff = [
  {
    bodies: [
      { share: 1.7e-5, pace: -1.8e-8, rounding: 5.3e-6 },
      { share: 1.9e-5, pace: -3.1e-8, rounding: 8.7e-6 },
      { share: 1.1e-5, pace: -1.9e-8, rounding: 2.5e-6 },
    ],
    ...{
      fasts: [2, 5],
      push: 1.26e-4,
      fall: 0.051,
      rides: [{ long: 1.75e7, rounds: 1 }],
    },
  },
  {
    bodies: [
      { share: 1.11e-5, pace: -1.37e-8, rounding: 2.08e-6 },
      { share: 2.01e-5, pace: -6.5e-9, rounding: 6.8e-6 },
      { share: 1.14e-5, pace: -3.63e-8, rounding: 8.87e-6 },
      { share: 2.4e-5, pace: -7.5e-9, rounding: 1e-5 },
    ],
    ...{ fasts: [2, 3, 2], push: 4.58e-5, fall: 0.043 },
    rides: [
      { long: 3.525e7, rounds: 4 },
      { long: 4.7e7, rounds: 3 },
    ],
  },
  {
    bodies: [
      { share: 1.4e-5, pace: -2.5e-8, rounding: 9.4e-6 },
      { share: 1.9e-5, pace: -1.2e-8, rounding: 8.4e-6 },
      { share: 1.3e-5, pace: -3.2e-8, rounding: 8e-6 },
    ],
    ...{ fasts: [2, 4], push: 5.4e-5, fall: 0.058 },
    rides: [
      { long: 7e7, rounds: 1 },
      { long: 1.68e8, rounds: 1 },
    ],
  },
  {
    bodies: [
      { share: 3.2e-5, pace: -2.2e-8, rounding: 2e-6 },
      { share: 4.1e-5, pace: -3.5e-8, rounding: 3.6e-6 },
      { share: 1.2e-5, pace: -1.4e-8, rounding: 9.3e-6 },
    ],
    ...{ fasts: [2, 4], push: 6.21e-5, fall: 0.054, rides: [{ long: 2.15e7, rounds: 1 }] },
  },
];

test("a chain ridden on begins where it stood, to 1e-12 of its orbits, and one that took in a body and lost it again is not set back to where it stood before that", () => {
  const { members, paceAt } = breathing(1e-3, 1.3e-2);
  const ride = riderOf(members, [3], paceAt, [0.03, 0.03]);
  const steps = [stepOf(3)];
  const [caught, low, high] = ["caught", "low", "high"].map((name) => ({ name }));
  const chain = [low, high];
  const rides = keptRides<{ name: string }>();
  assert.equal(rides.keptOf(chain, steps), undefined);
  const stood = ride(2e4);
  rides.keep(chain, steps, stood);
  const begun = ride(0, rides.keptOf(chain, steps));
  for (const [index, { orbit }] of begun.riders.entries()) {
    assert.ok(near(orbit, stood.riders[index].orbit, 1e-12), `${orbit}`);
  }
  rides.part(caught, low);
  assert.equal(rides.keptOf(chain, steps), stood);
  rides.keep([caught, ...chain], [stepOf(4), ...steps], ride(4e4));
  rides.part(caught, low);
  assert.equal(rides.keptOf(chain, steps), undefined);
  rides.keep(chain, steps, stood);
  rides.part(low, high);
  assert.equal(rides.keptOf(chain, steps), undefined);
});

test("a link asked for more than its member can bear goes at once, however short that lasts and however long the ride, also where that member can bear nothing: four chains whose innermost planet is pushed out by its stretch lose their second link in long rides where they do in 64 times as many", () => {
  for (const { bodies, fasts, push, fall, rides } of drawnOff) {
    const members = membersOf(bodies, fasts).map((member, index) => ({
      ...member,
      orbit: member.orbit * 1.001 ** index,
    }));
    const pushed: PaceAt = (index, stretch, moved) =>
      members[index].pace +
      (index === 0 ? (push * stretch * stretch * Math.exp(-moved / fall)) / TURN : 0);
    const begun = bodies.map(() => 0.01);
    const ride = riderOf(members, fasts, pushed, begun);
    for (const { long, rounds } of rides) {
      const [whole, parted] = [1, 64].map((parts) => {
        let riding = ride(long / parts);
        for (let part = 1; part < parts * rounds && riding.passed === undefined; part++) {
          riding = ride(long / parts, riding);
        }
        return riding;
      });
      assert.deepEqual([whole.passed, parted.passed], [1, 1], `${fasts} over ${long}`);
      const apart = movedOf(members, whole) - movedOf(members, parted);
      assert.ok(Math.abs(apart) < 1e-3, `${fasts} over ${long}: ${apart} apart`);
    }
  }
});

test("what all links of a chain tell is what all its members need, to 1e-12, also while its stretches grow about as fast as the gas rounds them: four chains whose innermost planet is pushed out", () => {
  let fastest = 0;
  for (const { bodies, fasts, push } of drawnOff) {
    const members = membersOf(bodies, fasts);
    const riders = members.map(({ mass, orbit }) => ({ mass, orbit, stretch: 0.01 }));
    const chain = chainOf(riders, fasts.map(stepOf), SUN_MASS);
    const { place, slow, ...caught } = chain.caughtAt();
    for (const strong of [1, 3, 10]) {
      const slowness = Math.exp(slow);
      const flow = chain.settledAt(slowness, caught, (now) => ({
        turning: chain.turningAt(place, slowness),
        drifts: members.map(({ pace, rounding }, index) => ({
          pace: pace + (index === 0 ? (strong * push * now[index] ** 2) / TURN : 0),
          rounding,
        })),
      }));
      const least = Math.min(...members.map(({ rounding }) => rounding));
      fastest = Math.max(fastest, Math.abs(flow.swelling) / least);
      assert.ok(!flow.folded, `${fasts} pushed ${strong} times`);
      const { left } = flow.asked();
      assert.ok(Math.abs(left) < 1e-12, `${fasts}: ${left} left`);
    }
  }
  assert.ok(fastest > 0.5, `${fastest}`);
});

test("a chain that is pushed out and then sinks for longer than it is ridden ends one ride where it does in 4, 16 or 64: three planets that an edge holds, to a thousandth", () => {
  const bodies: Body[] = [
    { share: 4e-5, pace: -1.2e-8, rounding: 3.5e-6 },
    { share: 1e-5, pace: -2.5e-8, rounding: 3e-6 },
    { share: 1e-5, pace: -1e-8, rounding: 5.6e-6 },
  ];
  const members = membersOf(bodies, [2, 3]);
  const paceAt: PaceAt = (index, stretch, moved) =>
    members[index].pace +
    (index === 0 ? (5e-5 * stretch * stretch * Math.exp(-10 * moved)) / TURN : 0);
  const placeIn = (span: number, parts: number) => {
    const ride = riderOf(members, [2, 3], paceAt, [0.01, 0.01, 0.01]);
    let riding = ride(span / parts);
    for (let part = 1; part < parts; part++) {
      riding = ride(span / parts, riding);
    }
    return movedOf(members, riding);
  };
  for (const span of [2.8e7, 3.7e7]) {
    const whole = placeIn(span, 1);
    assert.ok(whole > 0.03, `${whole}`);
    for (const parts of [4, 16, 64]) {
      const parted = placeIn(span, parts);
      assert.ok(Math.abs(parted - whole) < 1e-3, `${parts}: ${parted} ${whole}`);
    }
  }
});

test("a breathing pair is told where it stands in its breath: after 16 breaths it stands at one place and stretch to 0.0006, ridden in one round or in 3 to 3000, and a last digit is not magnified", () => {
  const { members, paceAt } = breathing(1e-3, 1.3e-2);
  const riddenIn = (rounds: number, begun = 0.03) => {
    const ride = riderOf(members, [3], paceAt, [begun, begun]);
    let riding = ride(1.3e6 / rounds);
    for (let round = 1; round < rounds; round++) {
      riding = ride(1.3e6 / rounds, riding);
    }
    return [movedOf(members, riding), riding.riders[0].stretch];
  };
  const one = riddenIn(1);
  const isAt = (told: number[], far: number) =>
    told.every((value, at) => Math.abs(value - one[at]) < far);
  assert.ok(isAt(riddenIn(1, 0.03 * (1 + Number.EPSILON)), 1e-10));
  for (const rounds of [3, 47, 400, 3000]) {
    const told = riddenIn(rounds);
    assert.ok(isAt(told, 6e-4), `${rounds} rounds: ${told} for ${one}`);
  }
});

test("a pair that comes to where its stretches can only leap lets its link go there, and does not stand before it in ever shorter steps", () => {
  const begun = [
    [2.80766, 0.2451],
    [1.188263, 0.3890719],
  ].map(([earths, orbit]) => [earths * EARTH_MASS, orbit * ASTRONOMICAL_UNIT]);
  const riders = begun.map(([mass, orbit]) => ({ mass, orbit, stretch: 0 }));
  const most = 1e5;
  let asked = 0;
  const readAt: ReadAt = (orbits) => {
    const [near, far] = orbits.map((orbit, index) => Math.log(orbit / riders[index].orbit));
    return ([inner, outer]) => {
      asked++;
      assert.ok(asked <= most, `its paces asked over ${most} times`);
      const pushed = 1.141 * (0.0155 * inner ** 2 + 1.2e-4 * inner) - 2e-7 - 1.762e-4 * near;
      const drawn = 0.052 * outer ** 2 - 9.8e-4 * outer - 9.46e-7 - 1.17e-5 * far;
      const thin = Math.max(1.494e-4, 7.7e-5 + 0.0125 * inner + 0.0285 * near);
      return [
        { pace: pushed / YEAR, rounding: (0.999 * thin) / YEAR },
        { pace: drawn / YEAR, rounding: 0.01058 / YEAR },
      ];
    };
  };
  const span = 18712 * YEAR;
  const { passed, left = 0 } = riddenOf({ riders }, [stepOf(2)], 1.766 * SUN_MASS, span, readAt);
  assert.equal(passed, 0);
  const held = (span - left) / YEAR;
  assert.ok(held > 900 && held < 1100, `${held} years`);
});
