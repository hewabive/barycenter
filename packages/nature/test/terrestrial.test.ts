import assert from "node:assert/strict";
import { test } from "node:test";
import { type Encounters, encountersOf, type Grown } from "../src/encounters.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  JUPITER_MASS,
  SUN_MASS,
  SUN_RADIUS,
  YEAR,
} from "../src/physics.ts";
import { createRandom } from "../src/random.ts";

const AU = ASTRONOMICAL_UNIT;
const MY = 1e6 * YEAR;
const GAS = 0.95;
const SATURN_MASS = 5.683e26;
const LUCKS = [1, 2, 3, 4];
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
const giant = (mass: number, orbit: number): Body => ({
  solids: (1 - GAS) * mass,
  gas: GAS * mass,
  gathered: [(1 - GAS) * mass],
  seeds: 1,
  orbit,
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
  giants: () => [giant(JUPITER_MASS, 5.203 * AU), giant(SATURN_MASS, 9.537 * AU)],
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

const raymondStart = (luck: number): Start => {
  const random = createRandom(1000 + luck);
  const [inner, outer, slope] = [0.5, 4.5, 1.5];
  const power = 2 - slope;
  const annulus = (from: number, to: number) => (to ** power - from ** power) / power;
  const sigma = 2.5 / annulus(inner, outer);
  const draws = Array.from({ length: 400 }, () => 3 + 3 * random.next());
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
  let [low, high] = [1e-6, 1];
  for (let turn = 0; turn < 80; turn++) {
    const middle = Math.sqrt(low * high);
    [low, high] = layOut(middle).length > 88 ? [middle, high] : [low, middle];
  }
  const laid = layOut(high);
  const sum = laid.reduce((all, [mass]) => all + mass, 0);
  const embryos = laid.map(([mass, au]) => rocky((mass / sum) * 2.5 * EARTH_MASS, au * AU));
  const small = Array.from({ length: 1000 }, () => {
    const au = (inner ** power + random.next() * (outer ** power - inner ** power)) ** (1 / power);
    return rocky(0.0025 * EARTH_MASS, au * AU);
  });
  const giants = [giant(JUPITER_MASS, 5.45 * AU), giant(SATURN_MASS, 8.18 * AU)];
  return startOf([...embryos, ...small, ...giants], embryos.length);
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

const grownOf = (start: Start, age: number, luck: number): Grew => {
  const run = encountersOf(
    { bodies: start.bodies, end: 0 },
    { star: SUN_MASS, age, luck, surfaceAt: () => SUN_RADIUS },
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
    LUCKS.map((luck) => grownOf(start, CHAMBERS.age, luck)),
  );
  return chambersRuns;
};

const massIn = (planets: { solids: number }[]) =>
  planets.reduce((sum, { solids }) => sum + solids, 0);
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

test("the largest planet left from the starts of Chambers holds a share of their mass within a factor of two of his third to two thirds", () => {
  const shares = chambersGrown().map(
    ({ planets }) => Math.max(...planets.map(({ solids }) => solids)) / massIn(planets),
  );
  assert.ok(
    shares.every((share) => near(share, 0.326, 0.722)),
    shares.map((share) => share.toFixed(3)).join(" "),
  );
});

test("the starts of Chambers leave as many planets as his 2 to 4, within a factor of two", {
  todo: "they leave 6 to 12, his count holding the smallest too: a third of them bodies under 0.05 Earths inside 0.5 AU that nothing sweeps, and one or two past 2 AU, which his ν6 clears and giants on round orbits do not: issue #33",
}, () => {
  const counts = chambersGrown().map(({ planets }) => planets.length);
  const split = chambersGrown().map(({ planets }) => {
    const tiny = planets.filter(
      ({ orbit, solids }) => orbit < 0.5 * AU && solids < 0.05 * EARTH_MASS,
    );
    const past = planets.filter(({ orbit }) => orbit > 2 * AU);
    return `${planets.length}: ${tiny.length} tiny inside 0.5 AU, ${past.length} past 2 AU`;
  });
  assert.ok(
    counts.every((count) => near(count, 2, 4)),
    split.join("; "),
  );
});

test("the starts of Chambers lose a share of their mass within a factor of two of his 27 and 22 percent", {
  todo: "they lose at most 11 percent, all thrown out by the giants and none into the Sun, where his go mostly into the Sun from the ν6 of a Jupiter and Saturn on their stretched orbits: a gap of the start, as the giants come to the encounters round, not of the encounters: issue #700",
}, () => {
  const runs = chambersGrown();
  const losses = runs.map(({ start, planets, run }) => {
    const laid = massIn(start.bodies.filter(({ gas }) => gas === 0));
    const fell = massIn(run.fallen.filter(({ gas }) => gas === 0));
    return { lost: 1 - massIn(planets) / laid, fell: fell / laid };
  });
  const even = losses.slice(0, 2 * LUCKS.length);
  const paired = losses.slice(2 * LUCKS.length);
  const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;
  const said = losses
    .map(({ lost, fell }) => `${lost.toFixed(3)} lost, ${fell.toFixed(3)} fell`)
    .join("; ");
  assert.ok(near(mean(even.map(({ lost }) => lost)), 0.27, 0.27), said);
  assert.ok(near(mean(paired.map(({ lost }) => lost)), 0.22, 0.22), said);
});

test("the Earth of the starts of Chambers has half its mass at a middle time within a factor of two of his 20 million years and nine tenths within a factor of two of his 54", {
  todo: "its half comes as the gas ends and its nine tenths at 2 million years in the middle, as bodies merge as soon as they cross: issue #33",
}, () => {
  const runs = chambersGrown();
  const times = (share: number) =>
    runs.map((grew) => {
      const earth = earthOf(grew);
      return earth === undefined ? 0 : grew.shareAt(earth.id, share) / MY;
    });
  const [half, most] = [middleOf(times(0.5)), middleOf(times(0.9))];
  assert.ok(near(half, 20, 20) && near(most, 54, 54), `${half} and ${most} million years`);
});

test("the start of Raymond and others with Jupiter and Saturn on round orbits leaves as many planets inside 2 AU, and as much mass in them, as their 3 to 4 and 2.68 to 2.89 Earths, within a factor of two", () => {
  for (const luck of LUCKS) {
    const grew = grownOf(raymondStart(luck), 200 * MY, luck);
    const inside = grew.planets.filter(({ id, orbit }) => orbit < 2 * AU && grew.holds(id));
    const mass = massIn(inside) / EARTH_MASS;
    assert.ok(near(inside.length, 3, 4), `${luck}: ${inside.length} planets`);
    assert.ok(near(mass, 2.68, 2.89), `${luck}: ${mass} Earths`);
  }
});

test("the start of Hansen leaves a Mars of 0.02 to 0.2 Earths beyond 1.3 AU in at least half his 57 percent of runs with Jupiter from the start", {
  todo: "1 of 4 runs leaves one: issue #33",
}, () => {
  const kept = LUCKS.filter((luck) => {
    const { planets } = grownOf(hansenStart(luck), 1000 * MY, luck);
    return planets.some(
      ({ orbit, solids }) =>
        orbit > 1.3 * AU && solids > 0.02 * EARTH_MASS && solids < 0.2 * EARTH_MASS,
    );
  });
  assert.ok(kept.length >= (0.57 / NEAR) * LUCKS.length, `${kept.length} of ${LUCKS.length}`);
});
