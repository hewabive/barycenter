import { lifeOf, SUN_MASS, starDawn, starHeat, starStages } from "./physics.ts";
import { METAL_SHIFTS } from "./shifts.ts";

export interface MetalStar {
  mass: number;
  radius: number;
  glow: number;
  heat: number;
}

export interface MetalTrack {
  dawn: number;
  ends: number[];
  at(age: number): MetalStar;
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
  const [square, cube] = [share ** 2, share ** 3];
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
    Math.min(1, Math.log(suns / light.suns) / Math.log(heavy.suns / light.suns)),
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

export function metalTrack(born: number, metals: number): MetalTrack {
  const { spans, marks, plain, light, width } = shiftsOf(born / SUN_MASS, metals);
  const dawn = starDawn(born);
  const [main, , climbed, relit, last] = starStages(born);
  const sun = [dawn, main, climbed, relit, last];
  const ends = [dawn];
  for (const [stage, span] of spans.entries()) {
    ends.push(ends[stage] + (sun[stage + 1] - sun[stage]) * 10 ** span);
  }
  const shifted = (age: number, shifts: [number, number] | null): MetalStar => {
    const life = lifeOf(born, age);
    const [brighter, wider] =
      shifts === null ? [0, 0] : [mixed(light, shifts), mixed(width, shifts)];
    const glow = life.glow * 10 ** brighter;
    const radius = life.radius * 10 ** wider;
    return { mass: life.mass, radius, glow, heat: starHeat(glow, radius) };
  };
  return {
    dawn,
    ends: ends.slice(1),
    at(age) {
      if (age < dawn) {
        const place = between([...YOUNG, 0], Math.log10(age / dawn));
        return shifted(age, place);
      }
      const stage = ends.findIndex((end, index) => index > 0 && age <= end) - 1;
      if (stage < 0) {
        return shifted(last + age - ends[ends.length - 1], null);
      }
      const share = (age - ends[stage]) / (ends[stage + 1] - ends[stage]);
      const place = between(marks[stage], share);
      const alike = mixed(plain[stage], place);
      const from = FROM[stage] + place[0];
      return shifted(sun[stage] + (sun[stage + 1] - sun[stage]) * alike, [from, place[1]]);
    },
  };
}
