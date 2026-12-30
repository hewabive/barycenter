import assert from "node:assert/strict";
import { test } from "node:test";
import { type Encounters, encountersOf, type Grown, sizeOf } from "../src/encounters.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  GRAVITY,
  JUPITER_MASS,
  SUN_MASS,
  SUN_RADIUS,
  YEAR,
} from "../src/physics.ts";
import { createRandom, type Random } from "../src/random.ts";

const AU = ASTRONOMICAL_UNIT;
const MY = 1e6 * YEAR;
const GAS = 0.95;
const SATURN_MASS = 5.683e26;
const DRAWS = 4;
const TEMPERATE_RUNS = 96;
const NEAR = 2;

type Body = Grown["bodies"][number];
interface Start {
  bodies: Body[];
  embryo: boolean[];
}

const rocky = (mass: number, orbit: number): Body => ({
  solids: mass,
  gas: 0,
  gathered: [mass],
  seeds: 1,
  orbit,
});
const giant = (mass: number, orbit: number, stretch = 0, apse = 0): Body => ({
  solids: (1 - GAS) * mass,
  gas: GAS * mass,
  gathered: [(1 - GAS) * mass],
  seeds: 1,
  orbit,
  stretch,
  apse: apse * (Math.PI / 180),
});

const startOf = (bodies: Body[], embryos: number): Start => {
  const laid = bodies.map((body, at) => ({ body, embryo: at < embryos }));
  laid.sort((one, two) => one.body.orbit - two.body.orbit);
  return { bodies: laid.map(({ body }) => body), embryo: laid.map(({ embryo }) => embryo) };
};

const CHAMBERS = {
  surface: 80,
  peak: 0.7,
  inner: 0.3,
  outer: 2,
  age: 300 * MY,
  calm: { stretch: 0.01, tilt: 0.5 * (Math.PI / 180) },
  stirred: { stretch: 0.1, tilt: 5 * (Math.PI / 180) },
  giants: () => [
    giant(JUPITER_MASS, 5.203 * AU, 0.0489, 14.75),
    giant(SATURN_MASS, 9.537 * AU, 0.0565, 92.4),
  ],
};

const surfaceOf = (au: number) =>
  au < CHAMBERS.peak
    ? CHAMBERS.surface *
      CHAMBERS.peak ** -1.5 *
      Math.max(0, (au - CHAMBERS.inner) / (CHAMBERS.peak - CHAMBERS.inner))
    : CHAMBERS.surface * au ** -1.5;

const evenlyOf = (count: number, mass: number): Body[] => {
  const steps = 20000;
  const width = (CHAMBERS.outer - CHAMBERS.inner) / steps;
  const held = [0];
  for (let at = 1; at <= steps; at++) {
    const middle = CHAMBERS.inner + (at - 0.5) * width;
    held.push(held[at - 1] + middle * surfaceOf(middle) * width);
  }
  return Array.from({ length: count }, (_, index) => {
    const wanted = ((index + 0.5) / count) * held[steps];
    const at = held.findIndex((value) => value >= wanted);
    return rocky(mass, (CHAMBERS.inner + at * width) * AU);
  });
};

const gradedOf = (atOne: number, share: number): Body[] => {
  const area = (atOne * EARTH_MASS) / (share * CHAMBERS.surface);
  const [inner, outer] = [CHAMBERS.inner * AU, CHAMBERS.outer * AU];
  const count = Math.round((Math.PI * (outer ** 2 - inner ** 2)) / area);
  return Array.from({ length: count }, (_, index) => {
    const orbit = Math.sqrt(inner ** 2 + ((index + 0.5) * area) / Math.PI);
    return rocky((atOne * EARTH_MASS * surfaceOf(orbit / AU)) / CHAMBERS.surface, orbit);
  });
};

const swayedOf = (
  start: Start,
  { stretch, tilt }: { stretch: number; tilt: number },
  luck: number,
): Start => {
  const random = createRandom(luck);
  return {
    ...start,
    bodies: start.bodies.map((body) =>
      body.gas > 0
        ? body
        : { ...body, stretch: stretch * random.next(), tilt: tilt * random.next() },
    ),
  };
};

const chambersStarts = (): Start[] => {
  const giants = CHAMBERS.giants();
  const graded = gradedOf(0.0233, 1);
  const [large, small] = [gradedOf(0.13, 0.5), gradedOf(0.013, 0.5)];
  return [
    startOf([...evenlyOf(153, 0.0167 * EARTH_MASS), ...giants], 153),
    startOf([...graded, ...giants], graded.length),
    startOf(
      [...evenlyOf(14, 0.0933 * EARTH_MASS), ...evenlyOf(140, 0.00933 * EARTH_MASS), ...giants],
      14,
    ),
    startOf([...large, ...small, ...giants], large.length),
  ];
};

interface Laying {
  inner: number;
  outer: number;
  slope: number;
  earths: number;
  count: number;
  apart: [least: number, more: number];
}

const embryosOf = (random: Random, laying: Laying): Body[] => {
  const { inner, outer, slope, earths, count, apart } = laying;
  const power = 2 - slope;
  const sigma = (earths * power) / (outer ** power - inner ** power);
  const draws = Array.from({ length: 400 }, () => apart[0] + apart[1] * random.next());
  const layOut = (scale: number) => {
    const laid: [number, number][] = [];
    let at = inner;
    while (at < outer && laid.length < draws.length) {
      const mass = scale * at ** (1.5 * power) * draws[laid.length] ** 1.5;
      const width = mass / (sigma * at ** (1 - slope));
      if (at + width > outer) {
        break;
      }
      laid.push([mass, at + width / 2]);
      at += width;
    }
    return laid;
  };
  let [low, high] = [1e-9, 1];
  for (let turn = 0; turn < 80; turn++) {
    const middle = Math.sqrt(low * high);
    [low, high] = layOut(middle).length > count ? [middle, high] : [low, middle];
  }
  const laid = layOut(high);
  const sum = laid.reduce((all, [mass]) => all + mass, 0);
  return laid.map(([mass, au]) => rocky((mass / sum) * earths * EARTH_MASS, au * AU));
};

const raymondStart = (luck: number): Start => {
  const random = createRandom(1000 + luck);
  const [inner, outer, slope] = [0.5, 4.5, 1.5];
  const power = 2 - slope;
  const embryos = embryosOf(random, {
    inner,
    outer,
    slope,
    earths: 2.5,
    count: 88,
    apart: [3, 3],
  });
  const small = Array.from({ length: 1000 }, () => {
    const au = (inner ** power + random.next() * (outer ** power - inner ** power)) ** (1 / power);
    return rocky(0.0025 * EARTH_MASS, au * AU);
  });
  const giants = [giant(JUPITER_MASS, 5.45 * AU), giant(SATURN_MASS, 8.18 * AU)];
  return startOf([...embryos, ...small, ...giants], embryos.length);
};

const LIGHTER = {
  sun: { suns: 1, inner: 0.5, outer: 4, earths: 4.95, count: 75, zone: [0.8, 1.5] },
  dwarf: { suns: 0.6, inner: 0.12, outer: 1, earths: 0.75, count: 100, zone: [0.2, 0.37] },
};

const temperateOf = ({ suns, zone, ...laid }: (typeof LIGHTER)["sun"]) => {
  const runs = Array.from({ length: TEMPERATE_RUNS }, (_, at) => {
    const random = createRandom(1001 + at);
    const embryos = embryosOf(random, { ...laid, slope: 1, apart: [5, 5] });
    const bodies = embryos.map((body) => ({ ...body, stretch: 0.02 * random.next() }));
    return grownOf(startOf(bodies, bodies.length), 200 * MY, at + 1, suns).planets.filter(
      ({ orbit }) => orbit >= zone[0] * AU && orbit <= zone[1] * AU,
    );
  });
  const count = runs.flat().length;
  return { each: count / runs.length, mean: massIn(runs.flat()) / count / EARTH_MASS };
};

const hansenStart = (luck: number): Start => {
  const random = createRandom(1000 + luck);
  const bodies = Array.from({ length: 400 }, () =>
    rocky(0.005 * EARTH_MASS, Math.sqrt(0.49 + 0.51 * random.next()) * AU),
  );
  return startOf([...bodies, giant(JUPITER_MASS, 5.2 * AU)], 400);
};

interface Grew {
  start: Start;
  run: Encounters;
  planets: Encounters["bodies"];
  holds: (id: number) => boolean;
  shareAt: (id: number, share: number) => number;
}

const grownOf = (start: Start, age: number, luck: number, suns = 1): Grew => {
  const run = encountersOf(
    { bodies: start.bodies, end: 0 },
    { star: suns * SUN_MASS, age, luck, surfaceAt: () => suns * SUN_RADIUS },
  );
  const mass = new Map(start.bodies.map((body, id) => [id, body.solids + body.gas]));
  const holding = new Map(start.embryo.map((embryo, id) => [id, embryo]));
  const parents = new Map<number, [number, number, number]>();
  for (const { time, joined } of run.encounters) {
    for (const { from, into } of joined) {
      mass.set(into, (mass.get(from[0]) ?? 0) + (mass.get(from[1]) ?? 0));
      holding.set(into, (holding.get(from[0]) ?? false) || (holding.get(from[1]) ?? false));
      parents.set(into, [...from, time]);
    }
  }
  const shareAt = (id: number, share: number) => {
    const whole = mass.get(id) ?? 0;
    let [at, reached] = [id, 0];
    while (parents.has(at)) {
      const [one, two, time] = parents.get(at) as [number, number, number];
      if ((mass.get(at) ?? 0) >= share * whole) {
        reached = time;
      }
      at = (mass.get(one) ?? 0) >= (mass.get(two) ?? 0) ? one : two;
    }
    return (mass.get(at) ?? 0) >= share * whole ? 0 : reached;
  };
  const planets = run.bodies
    .filter(({ gas }) => gas === 0)
    .toSorted((one, two) => one.orbit - two.orbit);
  return { start, run, planets, holds: (id) => holding.get(id) === true, shareAt };
};

let chambersRuns: Grew[] | undefined;
const chambersGrown = () => {
  chambersRuns ??= chambersStarts().flatMap((start) =>
    Array.from({ length: DRAWS }, (_, at) => {
      const laid = at < DRAWS / 2 ? CHAMBERS.calm : CHAMBERS.stirred;
      return grownOf(swayedOf(start, laid, at + 1), CHAMBERS.age, at + 1);
    }),
  );
  return chambersRuns;
};

const massIn = (planets: { solids: number }[]) =>
  planets.reduce((sum, { solids }) => sum + solids, 0);
const meanOf = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;
const middleOf = (values: number[]) => {
  const sorted = values.toSorted((one, two) => one - two);
  return (
    (sorted[Math.floor((sorted.length - 1) / 2)] + sorted[Math.ceil((sorted.length - 1) / 2)]) / 2
  );
};
const near = (value: number, low: number, high: number) =>
  value >= low / NEAR && value <= high * NEAR;
const earthOf = ({ planets }: Grew) => {
  if (planets.length < 3) {
    return planets.at(-1);
  }
  if (planets.length === 4) {
    return planets[2];
  }
  const [one, two] = planets.toSorted((first, second) => second.solids - first.solids);
  return one.orbit > two.orbit ? one : two;
};

test("the largest planet left from the starts of Chambers holds a third to two thirds of their mass on the mean, as his", () => {
  const shares = chambersGrown().flatMap(({ planets }) =>
    planets.length === 0
      ? []
      : [Math.max(...planets.map(({ solids }) => solids)) / massIn(planets)],
  );
  const share = meanOf(shares);
  assert.ok(share > 0.326 && share < 0.722, shares.map((one) => one.toFixed(3)).join(" "));
});

test("the starts of Chambers leave 2 to 4 planets on the mean inside the 2 AU they lie in, as his", {
  todo: "they leave 5, as single embryos stretched by 0.1 to 0.7 stay among 2 or 3 planets: encounters-sun.md",
}, () => {
  const counts = chambersGrown().map(
    ({ planets }) => planets.filter(({ orbit }) => orbit < CHAMBERS.outer * AU).length,
  );
  assert.ok(meanOf(counts) >= 2 && meanOf(counts) <= 4, counts.join(" "));
});

test("the starts of Chambers lose a share of their mass within a factor of two of his 27 and 22 percent, most of it into the Sun as his", () => {
  const runs = chambersGrown();
  const losses = runs.map(({ start, planets, run }) => {
    const laid = massIn(start.bodies.filter(({ gas }) => gas === 0));
    const fell = massIn(run.fallen.filter(({ gas }) => gas === 0));
    return { lost: 1 - massIn(planets) / laid, fell: fell / laid };
  });
  const even = losses.slice(0, 2 * DRAWS);
  const paired = losses.slice(2 * DRAWS);
  const said = losses
    .map(({ lost, fell }) => `${lost.toFixed(3)} lost, ${fell.toFixed(3)} fell`)
    .join("; ");
  assert.ok(near(meanOf(even.map(({ lost }) => lost)), 0.27, 0.27), said);
  assert.ok(near(meanOf(paired.map(({ lost }) => lost)), 0.22, 0.22), said);
  assert.ok(
    meanOf(losses.map(({ fell }) => fell)) > meanOf(losses.map(({ lost }) => lost)) / 2,
    said,
  );
});

const earthTimes = (share: number) =>
  middleOf(
    chambersGrown().map((grew) => {
      const earth = earthOf(grew);
      return earth === undefined ? 0 : grew.shareAt(earth.id, share) / MY;
    }),
  );

test("the Earth of the starts of Chambers has half its mass at a middle time within a factor of two of his 20 million years", () => {
  const half = earthTimes(0.5);
  assert.ok(near(half, 20, 20), `${half} million years`);
});

test("the Earth of the starts of Chambers has nine tenths of its mass at a middle time within a factor of two of his 54 million years", () => {
  const most = earthTimes(0.9);
  assert.ok(near(most, 54, 54), `${most} million years`);
});

test("the 153 embryos of Chambers strike as often in their first hundred thousand years as his, 24 times where they start calm and 3 where stirred, within twice the scatter of his one run and ours", () => {
  const [even] = chambersStarts();
  for (const [laid, his] of [
    [CHAMBERS.calm, 24],
    [CHAMBERS.stirred, 3],
  ] as const) {
    const hits = Array.from({ length: 6 }, (_, at) => {
      const { run } = grownOf(swayedOf(even, laid, at + 1), 1e5 * YEAR, at + 1);
      return run.encounters.flatMap(({ joined }) => joined).length;
    });
    const scatter = Math.sqrt(meanOf(hits.map((hit) => (hit - meanOf(hits)) ** 2)));
    const wide = 2 * (Math.sqrt(his) + scatter);
    assert.ok(Math.abs(meanOf(hits) - his) < wide, `${hits.join(" ")} against ${his}`);
  }
});

const LUCKS = Array.from({ length: 96 }, (_, at) => at + 1);

test("the start of Raymond and others with Jupiter and Saturn on round orbits leaves on the mean as many planets inside 2 AU, and as much mass in them, as their 3 to 4 and 2.68 to 2.89 Earths, within a factor of two", () => {
  const inside = LUCKS.slice(0, 2).map((luck) => {
    const grew = grownOf(raymondStart(luck), 200 * MY, luck);
    return grew.planets.filter(({ id, orbit }) => orbit < 2 * AU && grew.holds(id));
  });
  const count = meanOf(inside.map((planets) => planets.length));
  const mass = meanOf(inside.map(massIn)) / EARTH_MASS;
  assert.ok(near(count, 3, 4), `${count} planets`);
  assert.ok(near(mass, 2.68, 2.89), `${mass} Earths`);
});

test("the start of Hansen leaves a Mars of 0.02 to 0.2 Earths beyond 1.3 AU in at least half his 57 percent of runs with Jupiter from the start", () => {
  const lucks = LUCKS.slice(0, 12);
  const kept = lucks.filter((luck) => {
    const { planets } = grownOf(hansenStart(luck), 1000 * MY, luck);
    return planets.some(
      ({ orbit, solids }) =>
        orbit > 1.3 * AU && solids > 0.02 * EARTH_MASS && solids < 0.2 * EARTH_MASS,
    );
  });
  assert.ok(kept.length >= (0.57 / NEAR) * lucks.length, `${kept.length} of ${lucks.length}`);
});

const KOKUBO = [
  {
    surface: 3,
    count: 30,
    whole: 0.72,
    age: 300,
    left: [3.9, 0.6],
    first: [0.3, 0.05],
    second: [0.22, 0.05],
  },
  {
    surface: 10,
    count: 16,
    whole: 2.3,
    age: 200,
    left: [3.4, 0.6],
    lasting: [105, 58],
    first: [1.27, 0.25],
    second: [0.66, 0.23],
  },
  {
    surface: 30,
    count: 9,
    whole: 6.66,
    age: 100,
    left: [3, 0.4],
    first: [3.8, 0.55],
    second: [1.83, 0.47],
  },
  {
    surface: 100,
    count: 5,
    whole: 22.81,
    age: 100,
    left: [2.3, 0.6],
    first: [14.6, 3.2],
    second: [6.63, 2.5],
  },
];
const kokuboStart = (surface: number, count: number, whole: number, luck: number): Start => {
  const random = createRandom(luck);
  const apart = 10 * Math.cbrt(2 / (3 * SUN_MASS));
  const laid: { orbit: number; mass: number }[] = [];
  let inner = 0.5 * AU;
  for (let at = 0; at < count; at++) {
    let [orbit, mass] = [inner, 0];
    for (let round = 0; round < 60; round++) {
      const spread = 10 * surface * (orbit / AU) ** -1.5;
      mass = (2 * Math.PI * orbit * orbit * apart * spread) ** 1.5;
      orbit = inner / (1 - (apart * Math.cbrt(mass)) / 2);
    }
    laid.push({ orbit, mass });
    inner = orbit * (1 + (apart * Math.cbrt(mass)) / 2);
  }
  const scale = (whole * EARTH_MASS) / laid.reduce((sum, { mass }) => sum + mass, 0);
  const stretched = 0.01 * Math.sqrt(surface / 10);
  return startOf(
    laid.map(({ orbit, mass }) => ({
      ...rocky(scale * mass, orbit),
      stretch: stretched * Math.sqrt(-Math.log(1 - random.next())),
    })),
    count,
  );
};

test("the starts of Kokubo and others 2006 of 3 to 100 g/cm² at 1 AU leave as many planets on the mean within twice the scatter of their 20 runs, the two heaviest of their mass within it", () => {
  for (const { surface, count, whole, age, left, first, second } of KOKUBO) {
    const runs = Array.from({ length: 96 }, (_, at) =>
      grownOf(kokuboStart(surface, count, whole, at + 1), age * MY, at + 1)
        .planets.map(({ solids }) => solids / EARTH_MASS)
        .sort((one, two) => two - one),
    );
    const said = `${surface} g/cm²:`;
    const planets = meanOf(runs.map(({ length }) => length));
    assert.ok(Math.abs(planets - left[0]) < 2 * left[1], `${said} ${planets} planets`);
    for (const [rank, [mass, scatter]] of [first, second].entries()) {
      const ours = meanOf(runs.map((masses) => masses[rank] ?? 0));
      assert.ok(Math.abs(ours - mass) < scatter, `${said} ${ours} Earths against ${mass}`);
    }
  }
});

test("the sixteen embryos of Kokubo and others 2006 go on striking for as long as in their 20 runs, 105 million years from the first blow to the last, within their scatter of 58", () => {
  const { surface, count, whole, age, lasting = [0, 0] } = KOKUBO[1];
  const spans = LUCKS.map((luck) => {
    const { run } = grownOf(kokuboStart(surface, count, whole, luck), age * MY, luck);
    const times = run.encounters.flatMap(({ time, joined }) => (joined.length > 0 ? [time] : []));
    return (Math.max(...times) - Math.min(...times)) / MY;
  });
  assert.ok(Math.abs(meanOf(spans) - lasting[0]) < lasting[1], `${meanOf(spans)} million years`);
});

test("sixteen embryos strike within a tenth of the 1.4 times their escape speed Kokubo and Genda 2010 find where over half an Earth is made, and leave the two heaviest stretched within a factor of two of their 0.1", () => {
  const { surface, count, whole, age } = KOKUBO[1];
  const runs = LUCKS.map((luck) => {
    const start = kokuboStart(surface, count, whole, luck);
    return { start, run: grownOf(start, age * MY, luck).run };
  });
  const paces = runs.flatMap(({ start, run }) => {
    const mass = new Map(start.bodies.map(({ solids }, id) => [id, solids]));
    return run.encounters
      .flatMap(({ joined }) => joined)
      .flatMap(({ from, into, speed }) => {
        const [one, two] = from.map((id) => mass.get(id) ?? 0);
        mass.set(into, one + two);
        const free = (2 * GRAVITY * (one + two)) / (sizeOf(one, 0) + sizeOf(two, 0));
        return one + two > 0.5 * EARTH_MASS ? [speed ** 2 / free] : [];
      });
  });
  const pace = Math.sqrt(meanOf(paces));
  assert.ok(Math.abs(pace / 1.4 - 1) < 0.1, `${pace} of the escape speed`);
  for (const rank of [0, 1]) {
    const stretch = meanOf(
      runs.map(({ run }) => {
        const heaviest = run.bodies.toSorted((one, two) => two.solids - one.solids);
        return heaviest[rank]?.stretch ?? 0;
      }),
    );
    assert.ok(near(stretch, 0.1, 0.1), `${stretch}`);
  }
});

test("the starts of Raymond and others 2007 round the Sun leave as many planets a run in its habitable zone, and as heavy in the mean, as their four runs: none to 2, 0.31 Earths to the 3.07 that four with a mean of 1 leave the heaviest", () => {
  const { each, mean } = temperateOf(LIGHTER.sun);
  const said = `${each.toFixed(2)} a run of ${mean.toFixed(3)} Earths`;
  assert.ok(each > 0 && each <= 2 && mean >= 0.31 && mean <= 3.07, said);
});

test("the starts of Raymond and others 2007 round 0.6 Suns leave as many planets a run in its habitable zone, and as heavy in the mean, as their four runs: 1 to 2, 0.06 to 0.18 Earths", {
  todo: "they leave 2.1 a run, of 0.07 Earths: issue #130",
}, () => {
  const { each, mean } = temperateOf(LIGHTER.dwarf);
  const said = `${each.toFixed(2)} a run of ${mean.toFixed(3)} Earths`;
  assert.ok(each >= 1 && each <= 2 && mean >= 0.06 && mean <= 0.18, said);
});
