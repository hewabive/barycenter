import {
  coreOf,
  type Life,
  lateStagesOf,
  lifeOf,
  mainOf,
  type Settled,
  SUN_MASS,
  settledOf,
  starDawn,
  starHeat,
  starLife,
  starSpan,
  starStages,
} from "./physics.ts";
import * as Real from "./real.ts";
import { METAL_SHIFTS } from "./shifts.ts";
import { goneOf, mainKnots } from "./stars.ts";

export interface MetalStar {
  mass: number;
  radius: number;
  glow: number;
  heat: number;
}

export type SettledStar = Pick<Settled, "dawn" | "main" | "radius" | "heat">;

export interface MetalTrack {
  dawn: number;
  ends: number[];
  stages: number[];
  settled: SettledStar;
  main(age: number): Pick<Life, "radius" | "glow">;
  at(age: number): MetalStar;
  life(age: number): Life;
  clock(age: number): number;
  age(clock: number): number;
  shift(age: number): [number, number];
}

interface Place {
  clock: number;
  shifts: [number, number] | null;
}

type Lit = Pick<MetalStar, "radius" | "glow">;

interface Crest {
  ages: number[];
  widest: number[];
  brightest: number[];
}

interface Shifts {
  spans: number[];
  marks: number[][];
  plain: number[][];
  light: number[];
  width: number[];
}

const { fine, metals: METALS, young: YOUNG, stars } = METAL_SHIFTS;
const SUN_INDEX = METALS.indexOf(0);
const INNER = [5, 2, 0, 0];
const FROM = [0, 6, 10, 11].map((node) => YOUNG.length + node);
const CREST_SAMPLES = 16;
const CREST_TURNS = 60;
const CREST_NUDGE = 1e-9;
const GOLDEN = (Math.sqrt(5) - 1) / 2;

function slopeAt(values: number[], at: number): number {
  const step = (index: number) =>
    (values[index + 1] - values[index]) / (METALS[index + 1] - METALS[index]);
  if (at === 0 || at === METALS.length - 1) {
    return step(Math.min(at, METALS.length - 2));
  }
  const [before, after] = [step(at - 1), step(at)];
  if (before * after <= 0) {
    return 0;
  }
  const [near, far] = [METALS[at] - METALS[at - 1], METALS[at + 1] - METALS[at]];
  const [first, second] = [2 * far + near, far + 2 * near];
  return (first + second) / (first / before + second / after);
}

function alongMetals(values: number[], metals: number): number {
  const last = METALS.length - 1;
  if (metals <= METALS[0]) {
    return values[0] + slopeAt(values, 0) * (metals - METALS[0]);
  }
  if (metals >= METALS[last]) {
    return values[last] + slopeAt(values, last) * (metals - METALS[last]);
  }
  const index = METALS.findLastIndex((node) => node <= metals);
  const wide = METALS[index + 1] - METALS[index];
  const share = (metals - METALS[index]) / wide;
  const [from, to] = [slopeAt(values, index) * wide, slopeAt(values, index + 1) * wide];
  const [square, cube] = [Real.pow(share, 2), Real.pow(share, 3)];
  return (
    values[index] * (2 * cube - 3 * square + 1) +
    from * (cube - 2 * square + share) +
    values[index + 1] * (3 * square - 2 * cube) +
    to * (cube - square)
  );
}

function shiftsOf(suns: number, metals: number): Shifts {
  const found = stars.findIndex((star) => star.suns >= suns);
  const above = found < 0 ? stars.length - 1 : Math.max(1, found);
  const [light, heavy] = [stars[above - 1], stars[above]];
  const part = Math.max(
    0,
    Math.min(1, Real.log(suns / light.suns) / Real.log(heavy.suns / light.suns)),
  );
  const read = (low: number[], high: number[], unit: number, at: (row: number[]) => number) =>
    unit * (at(low) + (at(high) - at(low)) * part);
  const rows = (
    name: "spans" | "marks" | "light" | "width",
    at: (row: number[]) => number = (row) => alongMetals(row, metals),
  ) => light[name].map((row, index) => read(row, heavy[name][index], fine[name], at));
  const staged = (flat: number[]) => {
    let from = 0;
    return INNER.map((inner) => {
      from += inner;
      return [0, ...flat.slice(from - inner, from), 1];
    });
  };
  return {
    spans: rows("spans"),
    marks: staged(rows("marks")),
    plain: staged(rows("marks", (row) => row[SUN_INDEX])),
    light: rows("light"),
    width: rows("width"),
  };
}

function between(nodes: number[], at: number): [number, number] {
  const next = nodes.findIndex((node) => node >= at);
  const index = next < 0 ? nodes.length - 1 : Math.max(1, next);
  const [from, to] = [nodes[index - 1], nodes[index]];
  return [index - 1, to > from ? Math.max(0, Math.min(1, (at - from) / (to - from))) : 1];
}

const mixed = (values: number[], [index, share]: [number, number]) =>
  values[index] + (values[index + 1] - values[index]) * share;

function trackFor(born: number, metals: number): MetalTrack {
  const { spans, marks, plain, light, width } = shiftsOf(born / SUN_MASS, metals);
  const dawn = starDawn(born);
  const [main, turned, climbed, relit, last] = starStages(born);
  const sun = [dawn, main, climbed, relit, last];
  const ends = [dawn];
  for (const [stage, span] of spans.entries()) {
    ends.push(ends[stage] + (sun[stage + 1] - sun[stage]) * Real.pow(10, span));
  }
  const placeIn = (stage: number, share: number): Place => {
    const place = between(marks[stage], share);
    const alike = mixed(plain[stage], place);
    const clock = sun[stage] + (sun[stage + 1] - sun[stage]) * alike;
    return { clock, shifts: [FROM[stage] + place[0], place[1]] };
  };
  const stageOf = (age: number) => ends.findIndex((end, index) => index > 0 && age <= end) - 1;
  const placeOf = (age: number): Place => {
    if (age < dawn) {
      return { clock: age, shifts: between([...YOUNG, 0], goneOf(born, age / dawn)) };
    }
    const stage = stageOf(age);
    if (stage < 0) {
      return { clock: last + age - ends[ends.length - 1], shifts: null };
    }
    return placeIn(stage, (age - ends[stage]) / (ends[stage + 1] - ends[stage]));
  };
  const shiftOf = ({ shifts }: Place): [number, number] =>
    shifts === null ? [0, 0] : [mixed(light, shifts), mixed(width, shifts)];
  const shifted = (place: Place): MetalStar => {
    const life = lifeOf(born, place.clock);
    const [brighter, wider] = shiftOf(place);
    const glow = life.glow * Real.pow(10, brighter);
    const radius = life.radius * Real.pow(10, wider);
    return { mass: life.mass, radius, glow, heat: starHeat(glow, radius) };
  };
  const ageOf = (stage: number, clock: number) => {
    const alike = (clock - sun[stage]) / (sun[stage + 1] - sun[stage]);
    const share = mixed(marks[stage], between(plain[stage], alike));
    return ends[stage] + (ends[stage + 1] - ends[stage]) * share;
  };
  const stages = [ends[1], ageOf(1, turned), ends[2], ends[3], ends[4]];
  const ageAt = (clock: number) => {
    if (clock < dawn) {
      return clock;
    }
    const stage = sun.findIndex((end, index) => index > 0 && clock <= end) - 1;
    return stage < 0 ? ends[4] + clock - last : ageOf(stage, clock);
  };
  const litAt = (age: number): Lit => shifted(placeOf(age));
  const edgeOf = (stage: number, share: 0 | 1): Lit => {
    const [brighter, wider] = shiftOf(placeIn(stage, share));
    const own =
      stage === 0
        ? mainOf(born, share === 0 ? dawn : main)
        : lateStagesOf(born).stages[stage === 1 && share === 0 ? 0 : stage](share);
    return { radius: own.radius * Real.pow(10, wider), glow: own.glow * Real.pow(10, brighter) };
  };
  const crestOf = (
    low: number,
    high: number,
    inside: [number, Lit],
    pick: (lit: Lit) => number,
  ): [number, Lit] => {
    let top = inside;
    const tried = (age: number) => {
      const lit = litAt(age);
      top = pick(lit) > pick(top[1]) ? [age, lit] : top;
      return pick(lit);
    };
    let [left, right] = [low, high];
    let [near, far] = [right - GOLDEN * (right - left), left + GOLDEN * (right - left)];
    let [nearValue, farValue] = [tried(near), tried(far)];
    for (let turn = 0; turn < CREST_TURNS; turn++) {
      if (nearValue >= farValue) {
        [right, far, farValue] = [far, near, nearValue];
        near = right - GOLDEN * (right - left);
        nearValue = tried(near);
      } else {
        [left, near, nearValue] = [near, far, farValue];
        far = left + GOLDEN * (right - left);
        farValue = tried(far);
      }
    }
    return top;
  };
  const picks = [(lit: Lit) => lit.radius, (lit: Lit) => lit.glow];
  const crestsIn = (stage: number, carried: Lit): Crest => {
    const [from, to] = [ends[stage], ends[stage + 1]];
    const straight = stage === 0;
    const inner = [
      ...marks[stage].map((mark) => from + (to - from) * mark),
      ...(straight ? mainKnots(born).map((share) => ageAt(dawn + share * (main - dawn))) : []),
      ...(stage === 1 ? [stages[1]] : []),
    ]
      .filter((age) => age > from && age < to)
      .sort((left, right) => left - right);
    const knots = [from, ...inner.filter((age, index) => age > (inner[index - 1] ?? from)), to];
    const samples = straight ? 1 : CREST_SAMPLES;
    const ages = [from];
    for (let index = 1; index < knots.length; index++) {
      const [low, high] = [knots[index - 1], knots[index]];
      for (let at = 1; at < samples; at++) {
        ages.push(low + ((high - low) * at) / samples);
      }
      ages.push(high);
    }
    const last = ages.length - 1;
    const found = ages.map((age, index): [number, Lit] => [
      age,
      index === 0 ? edgeOf(stage, 0) : index === last ? edgeOf(stage, 1) : litAt(age),
    ]);
    for (let index = 1; !straight && index <= last; index++) {
      const [low, high] = [found[index - 1], found[index]];
      const nudge = CREST_NUDGE * (high[0] - low[0]);
      const [rising, falling] = [litAt(low[0] + nudge), litAt(high[0] - nudge)];
      for (const pick of picks) {
        if (pick(rising) > pick(low[1]) && pick(falling) > pick(high[1])) {
          found.push(crestOf(low[0], high[0], pick(low[1]) > pick(high[1]) ? low : high, pick));
        }
      }
    }
    found.sort((left, right) => left[0] - right[0]);
    const [widest, brightest]: number[][] = [[], []];
    for (const [, { radius, glow }] of found) {
      widest.push(Math.max(widest.at(-1) ?? carried.radius, radius));
      brightest.push(Math.max(brightest.at(-1) ?? carried.glow, glow));
    }
    return { ages: found.map(([age]) => age), widest, brightest };
  };
  const crests: Crest[] = [];
  const crestsTo = (stage: number): Crest => {
    while (crests.length <= stage) {
      const before = crests.at(-1);
      const carried = {
        radius: before?.widest.at(-1) ?? 0,
        glow: before?.brightest.at(-1) ?? 0,
      };
      crests.push(crestsIn(crests.length, carried));
    }
    return crests[stage];
  };
  const mostTo = (age: number, { radius, glow }: Lit): [number, number] => {
    const stage = stageOf(age);
    const { ages, widest, brightest } = crestsTo(stage < 0 ? ends.length - 2 : stage);
    if (stage < 0) {
      return [widest[widest.length - 1], brightest[brightest.length - 1]];
    }
    let [low, high] = [0, ages.length - 1];
    while (low < high) {
      const middle = Math.ceil((low + high) / 2);
      if (ages[middle] <= age) {
        low = middle;
      } else {
        high = middle - 1;
      }
    }
    return [Math.max(radius, widest[low]), Math.max(glow, brightest[low])];
  };
  const settled = shiftOf(placeOf(dawn));
  const plainly = settledOf(born);
  const [lit, widened] = shiftOf(placeOf(ageAt(plainly.at)));
  const [glow, radius] = [plainly.glow * Real.pow(10, lit), plainly.radius * Real.pow(10, widened)];
  return {
    dawn,
    ends: ends.slice(1),
    stages,
    settled: { dawn, main: stages[0], radius, heat: starHeat(glow, radius) },
    main(age) {
      const place = placeOf(Math.min(Math.max(age, dawn), stages[0]));
      const plain = mainOf(born, place.clock);
      const [brighter, wider] = shiftOf(place);
      return {
        radius: plain.radius * Real.pow(10, wider),
        glow: plain.glow * Real.pow(10, brighter),
      };
    },
    at: (age) => shifted(placeOf(age)),
    clock: (age) => placeOf(age).clock,
    age: ageAt,
    shift: (age) => shiftOf(placeOf(age)),
    life(age) {
      const place = placeOf(age);
      const own = lifeOf(born, place.clock);
      const [brighter, wider] = shiftOf(place);
      const glow = own.glow * Real.pow(10, brighter);
      const radius = own.radius * Real.pow(10, wider);
      if (own.spent > 0) {
        const [swell, peak] = mostTo(age, own);
        return { ...own, swell, peak };
      }
      if (age < dawn) {
        const [kept, wide] = settled;
        return {
          ...own,
          glow,
          radius,
          swell: own.swell * Real.pow(10, wide),
          peak: own.peak * Real.pow(10, kept),
        };
      }
      const [swell, peak] = mostTo(age, { radius, glow });
      return { ...own, glow, radius, swell, peak };
    },
  };
}

const TRACKS_KEPT = 4096;
const tracks = new Map<number, Map<number, MetalTrack>>();
let kept = 0;

export function metalTrack(born: number, metals: number): MetalTrack {
  const known = tracks.get(metals)?.get(born);
  if (known !== undefined) {
    return known;
  }
  if (kept >= TRACKS_KEPT) {
    tracks.clear();
    kept = 0;
  }
  const made = trackFor(born, metals);
  const row = tracks.get(metals) ?? new Map<number, MetalTrack>();
  row.set(born, made);
  tracks.set(metals, row);
  kept += 1;
  return made;
}

export function lifeIn(born: number, metals: number, age: number): Life {
  return metals === 0 ? lifeOf(born, age) : metalTrack(born, metals).life(age);
}

export function stagesIn(born: number, metals: number): number[] {
  return metals === 0 ? starStages(born) : metalTrack(born, metals).stages;
}

export function wholeIn(born: number, metals: number): number {
  return metals === 0 ? starLife(born) : metalTrack(born, metals).stages[4];
}

export function ageIn(born: number, metals: number, clock: number): number {
  return metals === 0 ? clock : metalTrack(born, metals).age(clock);
}

export function coreIn(born: number, metals: number, age: number): number {
  return coreOf(born, metals === 0 ? age : metalTrack(born, metals).clock(age));
}

export function settledIn(born: number, metals: number): SettledStar {
  return metals === 0 ? settledOf(born) : metalTrack(born, metals).settled;
}

export function mainIn(born: number, metals: number, age: number): Pick<Life, "radius" | "glow"> {
  return metals === 0 ? mainOf(born, age) : metalTrack(born, metals).main(age);
}

export function spanIn(born: number, metals: number): number {
  return metals === 0 ? starSpan(born) : metalTrack(born, metals).stages[0];
}
