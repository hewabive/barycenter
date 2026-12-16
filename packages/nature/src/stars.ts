import { metalTrack } from "./metals.ts";
import {
  DENSE_STAR,
  densityOf,
  holeRadius,
  mainOf,
  SUN_MASS,
  starDawn,
  starGlow,
  starRadius,
  starSpan,
  starStages,
  YEAR,
} from "./physics.ts";
import * as Real from "./real.ts";
import { STAR_TRACKS } from "./tracks.ts";
import type { Physics } from "./types.ts";

export type Stage = "young" | "prime" | "climb" | "helium" | "last" | "ember" | "pulsar";

export interface Within {
  stage: Stage;
  core: number;
  wrap: number;
  floor: number;
  spent: number;
  turning: number;
  love: number;
  heat: number;
  dense: number;
}

export type Star = Pick<Physics, "mass" | "radius" | "glow" | "age" | "metals">;

const { fine, embers, stars } = STAR_TRACKS;
const LATE_FROM = stars.findIndex(({ late }) => late.length > 0);
const SWOLLEN = 1.001;
const LIGHT_WEIGHT = 0.5;
const STAGE_BIAS = 0.3;
const HELIUM = 1;
const CENTRAL = [0, 3, 6, 7];
const PULSAR_TURNING = [0.237, 4.2, 90];
const PULSAR_LOVE = 2 * 0.0763;

function mixed(from: number[], to: number[], share: number): number[] {
  return from.map((value, index) => value + (to[index] - value) * share);
}

function along(rows: number[][], key: number): number[] {
  const found = rows.findIndex(([at]) => at >= key);
  const next = found < 0 ? rows.length - 1 : Math.max(1, found);
  const [from, to] = [rows[next - 1], rows[next]];
  const share = Math.max(0, Math.min(1, (key - from[0]) / (to[0] - from[0] || 1)));
  return mixed(from, to, share).slice(1);
}

function nearest(
  groups: number[][][],
  wide: number,
  bright: number,
  favored: number,
  passed: number,
): number[] {
  let best = groups[0][0];
  let least = Number.POSITIVE_INFINITY;
  let found = 0;
  let before: number[] | null = null;
  for (const [group, rows] of groups.entries()) {
    for (const row of rows) {
      const from = before ?? row;
      const [across, up] = [row[1] - from[1], LIGHT_WEIGHT * (row[2] - from[2])];
      const [right, above] = [wide - from[1], LIGHT_WEIGHT * (bright - from[2])];
      const length = across * across + up * up;
      const share =
        length > 0 ? Math.max(0, Math.min(1, (right * across + above * up) / length)) : 0;
      const bias = group === favored ? 0 : STAGE_BIAS / fine;
      const far =
        Real.pow(right - across * share, 2) + Real.pow(above - up * share, 2) + bias * bias;
      if (far < least) {
        least = far;
        found = group;
        best = mixed(from, row, share).slice(1);
      }
      before = row;
    }
  }
  const placed = best.slice(2);
  if (found !== HELIUM || favored !== HELIUM) {
    return placed;
  }
  const timed = along(groups[HELIUM], passed).slice(2);
  return placed.map((value, index) => (CENTRAL.includes(index) ? timed[index] : value));
}

export interface Shape {
  radius: number;
  glow: number;
  widest: number;
  brightest: number;
}

function shapeAlong(rows: number[][], key: number): Shape {
  let [widest, brightest] = [rows[0][1], rows[0][2]];
  for (let index = 1; index < rows.length; index++) {
    const [from, to] = [rows[index - 1], rows[index]];
    if (to[0] >= key) {
      const share = Math.max(0, Math.min(1, (key - from[0]) / (to[0] - from[0] || 1)));
      const radius = from[1] + (to[1] - from[1]) * share;
      const glow = from[2] + (to[2] - from[2]) * share;
      return {
        radius,
        glow,
        widest: Math.max(widest, radius),
        brightest: Math.max(brightest, glow),
      };
    }
    widest = Math.max(widest, to[1]);
    brightest = Math.max(brightest, to[2]);
  }
  const [, radius, glow] = rows[rows.length - 1];
  return { radius, glow, widest, brightest };
}

interface Bracket {
  light: (typeof stars)[number];
  heavy: (typeof stars)[number];
  part: number;
}

function bracketOf(mass: number): Bracket {
  const suns = mass / SUN_MASS;
  const found = stars.findIndex((track) => track.suns >= suns);
  const above = found < 0 ? stars.length - 1 : Math.max(1, found);
  const [light, heavy] = [stars[above - 1], stars[above]];
  const part = Math.max(
    0,
    Math.min(1, Real.log(suns / light.suns) / Real.log(heavy.suns / light.suns)),
  );
  return { light, heavy, part };
}

export function settlingOf(mass: number): number {
  const { light, heavy, part } = bracketOf(mass);
  const years = (light.settling + (heavy.settling - light.settling) * part) * fine;
  const entry = (light.entry + (heavy.entry - light.entry) * part) * fine;
  return Real.pow(10, years) * (1 - entry) * YEAR;
}

function goneFrom(entry: number, share: number): number {
  return Real.log10(entry * fine + (1 - entry * fine) * share);
}

export function goneOf(mass: number, share: number): number {
  const { light, heavy, part } = bracketOf(mass);
  return goneFrom(light.entry + (heavy.entry - light.entry) * part, share);
}

export function dawnShape(mass: number, share: number): Pick<Shape, "radius" | "glow"> {
  const { light, heavy, part } = bracketOf(mass);
  const read = ({ dawn, entry }: typeof light) => along(dawn, goneFrom(entry, share) / fine);
  const [radius, glow] = mixed(read(light), read(heavy), part);
  return { radius: radius * fine, glow: glow * fine };
}

export function mainKnots(mass: number): number[] {
  const { light, heavy } = bracketOf(mass);
  return [...light.main, ...heavy.main].map(([key]) => key * fine);
}

export function mainShape(mass: number, share: number): Shape {
  const { light, heavy, part } = bracketOf(mass);
  const key = Math.max(0, Math.min(1, share)) / fine;
  const [low, high] = [shapeAlong(light.main, key), shapeAlong(heavy.main, key)];
  const mix = (from: number, to: number) => (from + (to - from) * part) * fine;
  return {
    radius: mix(low.radius, high.radius),
    glow: mix(low.glow, high.glow),
    widest: mix(low.widest, high.widest),
    brightest: mix(low.brightest, high.brightest),
  };
}

function emberOf(suns: number): Within {
  const [turning, love, dense] = along(embers, suns / fine);
  return {
    stage: "ember",
    core: 0,
    wrap: 0,
    floor: 1,
    spent: 1,
    turning: turning * fine,
    love: 2 * Real.pow(10, love * fine),
    heat: 0,
    dense: Real.pow(10, dense * fine),
  };
}

function pulsarOf(suns: number, radius: number): Within {
  const [plain, slope, steep] = PULSAR_TURNING;
  const tight = suns / (radius / 1000);
  return {
    stage: "pulsar",
    core: 0,
    wrap: 0,
    floor: 1,
    spent: 1,
    turning: plain * (1 + slope * tight + steep * Real.pow(tight, 4)),
    love: PULSAR_LOVE,
    heat: 0,
    dense: 0,
  };
}

function plainOf(star: Star): Star {
  if (star.metals === undefined || star.metals === 0) {
    return star;
  }
  const track = metalTrack(star.mass, star.metals);
  const [brighter, wider] = track.shift(star.age);
  return {
    mass: star.mass,
    radius: star.radius / Real.pow(10, wider),
    glow: star.glow / Real.pow(10, brighter),
    age: track.clock(star.age),
  };
}

export function withinOf(shown: Star): Within | null {
  const packed = densityOf(shown.mass, shown.radius);
  if (shown.radius < 1.5 * holeRadius(shown.mass)) {
    return null;
  }
  const suns = shown.mass / SUN_MASS;
  if (packed > DENSE_STAR[1]) {
    return pulsarOf(suns, shown.radius);
  }
  if (packed > DENSE_STAR[0]) {
    return emberOf(suns);
  }
  const star = plainOf(shown);
  const dwarf = starRadius(star.mass);
  const main = mainOf(star.mass, star.age);
  const young = star.age < starDawn(star.mass) && star.radius > main.radius;
  const late =
    !young &&
    (star.radius > SWOLLEN * main.radius ||
      star.radius < main.radius / SWOLLEN ||
      star.glow > SWOLLEN * main.glow);
  const [, , climbed, relit] = starStages(star.mass);
  const favored = star.age <= climbed ? 0 : star.age <= relit ? HELIUM : 2;
  const passed = (star.age - climbed) / (relit - climbed);
  const dawn = starDawn(star.mass);
  const burnt = (star.age - dawn) / (starSpan(star.mass) - dawn);
  const read = ({ entry, young: early, prime, late: after }: (typeof stars)[number]) =>
    young
      ? along(early, goneFrom(entry, star.age / dawn) / fine)
      : late
        ? nearest(
            after,
            Real.log10(star.radius / dwarf) / fine,
            Real.log10(star.glow / starGlow(star.mass)) / fine,
            favored,
            passed / fine,
          )
        : along(prime, Math.max(0, Math.min(1, burnt)) / fine);
  const found = stars.findIndex((track) => track.suns >= suns);
  const above = found < 0 ? stars.length - 1 : Math.max((late ? LATE_FROM : 0) + 1, found);
  const [light, heavy] = [stars[above - 1], stars[above]];
  const share = Math.max(
    0,
    Math.min(1, Real.log(suns / light.suns) / Real.log(heavy.suns / light.suns)),
  );
  const [core, wrap, floor, spent, turning, love, heat, dense] = mixed(
    read(light),
    read(heavy),
    share,
  );
  const stages: Stage[] = ["climb", "helium", "last"];
  return {
    stage: young ? "young" : late ? stages[favored] : "prime",
    core: core * fine,
    wrap: wrap * fine,
    floor: floor * fine,
    spent: spent * fine,
    turning: turning * fine,
    love: 2 * Real.pow(10, love * fine),
    heat: Real.pow(10, heat * fine),
    dense: Real.pow(10, dense * fine),
  };
}
