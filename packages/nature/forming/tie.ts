import {
  ASTRONOMICAL_UNIT,
  DAY,
  EARTH_MASS,
  GRAVITY,
  JUPITER_MASS,
  SUN_MASS,
} from "../src/physics.ts";
import type { Kept } from "./seen.ts";

export type Measure = (body: Kept, lean: number) => boolean;

export type Picked = (body: Kept) => boolean;

export type TieName = "bonomo2023" | "bonomo2025" | "zhu";

export type Ties = Record<TieName, [number, number]>;

const JUPITER = JUPITER_MASS / EARTH_MASS;
const STRETCH_MOST = 0.99;

export const TIE_BOXES = {
  rosenthal: {
    inner: [2, 30, 0.023, 1],
    outer: [30, 6000, 0.23, 10],
    small: [2, 20, 0.023, 0.5],
  },
  bonomo2023: { small: [1, 20, 100], sizes: [1, 4], cold: [0.3, 13, 1, 10] },
  bonomo2025: { small: [1, 20, 100], cold: [0.5, 20, 1, 10] },
  zhu: { small: [20, 400], sizes: [1, 4], cold: [0.3, 400, 8000], pull: 1 },
  keplerLike: { size: 1, days: 400 },
};

export const HALVES: Record<"bonomo2025" | "zhu", { transit: number; sighted: number }> = {
  bonomo2025: { transit: 134, sighted: 83 },
  zhu: { transit: 22, sighted: 32 },
};

export const daysOf = (orbit: number) =>
  (2 * Math.PI * Math.sqrt((orbit * ASTRONOMICAL_UNIT) ** 3 / (GRAVITY * SUN_MASS))) / DAY;

export const pullOf = ({ mass, orbit, stretch }: Kept, lean: number) =>
  (((mass * lean * EARTH_MASS) / SUN_MASS) *
    Math.sqrt((GRAVITY * SUN_MASS) / (orbit * ASTRONOMICAL_UNIT))) /
  Math.sqrt(1 - Math.min(stretch, STRETCH_MOST) ** 2);

const boxed =
  ([least, most, inner, outer]: number[], unit = 1): Measure =>
  ({ mass, orbit }, lean) =>
    mass * lean >= least * unit && mass * lean < most * unit && orbit >= inner && orbit < outer;

const within =
  ([least, most, days]: number[]): Measure =>
  ({ mass, orbit }, lean) =>
    mass * lean >= least && mass * lean < most && daysOf(orbit) < days;

const { rosenthal, bonomo2023, bonomo2025, zhu, keplerLike } = TIE_BOXES;

export const SIGHTED = {
  inner: boxed(rosenthal.inner),
  outer: boxed(rosenthal.outer),
  small: boxed(rosenthal.small),
  cold2023: boxed(bonomo2023.cold, JUPITER),
  small2025: within(bonomo2025.small),
  mixed2025: ((body, lean) =>
    body.mass * lean >= bonomo2025.small[1] && daysOf(body.orbit) < bonomo2025.small[2]) as Measure,
  cold2025: boxed(bonomo2025.cold, JUPITER),
  superEarth: ((body, lean) =>
    body.mass * lean < zhu.small[0] &&
    daysOf(body.orbit) < zhu.small[1] &&
    pullOf(body, lean) >= zhu.pull) as Measure,
  cold: ((body, lean) =>
    body.mass * lean >= zhu.cold[0] * JUPITER &&
    daysOf(body.orbit) >= zhu.cold[1] &&
    daysOf(body.orbit) < zhu.cold[2]) as Measure,
};

export const keplerLikeOf: Picked = (body) =>
  body.size >= keplerLike.size && daysOf(body.orbit) < keplerLike.days;

const TRANSITED: Record<TieName, Picked> = {
  bonomo2023: (body) =>
    within(bonomo2023.small)(body, 1) &&
    body.size >= bonomo2023.sizes[0] &&
    body.size < bonomo2023.sizes[1],
  bonomo2025: (body) => within(bonomo2025.small)(body, 1),
  zhu: (body) =>
    body.size >= zhu.sizes[0] && body.size < zhu.sizes[1] && daysOf(body.orbit) < zhu.small[1],
};

const TIES: { name: TieName; barred: Measure | null; cold: Measure }[] = [
  { name: "bonomo2023", barred: null, cold: SIGHTED.cold2023 },
  { name: "bonomo2025", barred: SIGHTED.mixed2025, cold: SIGHTED.cold2025 },
  { name: "zhu", barred: null, cold: SIGHTED.cold },
];

export const untied = (): Ties => ({ bonomo2023: [0, 0], bonomo2025: [0, 0], zhu: [0, 0] });

export function tieLook(
  ties: Ties,
  bodies: Kept[],
  leanOf: (at: number) => number,
  found: number[],
  share: number,
): void {
  for (const { name, barred, cold } of TIES) {
    if (!found.some((at) => TRANSITED[name](bodies[at]))) {
      continue;
    }
    if (barred !== null && bodies.some((body, at) => barred(body, leanOf(at)))) {
      continue;
    }
    ties[name][0] += share;
    if (bodies.some((body, at) => cold(body, leanOf(at)))) {
      ties[name][1] += share;
    }
  }
}
