import { wrapped } from "./interior.ts";
import { EARTH_MASS, floodedOf, ICY_SHARE } from "./physics.ts";
import { createRandom } from "./random.ts";
import * as Real from "./real.ts";
import { cratersOf, elevationAt, fieldMostOf, heightOf } from "./relief.ts";
import { smooth } from "./spans.ts";
import { scatter } from "./sphere.ts";
import type { Physics, Relief } from "./types.ts";

const SHORE_POINTS = 240;
const HIGH_SHARE = 0.82;
const FLUID_RELIEF: Relief = {
  frequency: 2,
  warp: 0.7,
  ridge: 0,
  sea: null,
  peak: 0.5,
  height: 0,
  craters: 0,
};

function stirOf(physics: Physics): [small: number, lively: number] {
  const small = 1 - smooth(-2, 0, Real.log10(physics.mass / EARTH_MASS));
  return [small, physics.vigor * (1 - small)];
}

export function reliefOf(
  physics: Physics,
  seed: number,
  given: Pick<Relief, "frequency" | "warp" | "ridge"> | null = null,
): Relief {
  if (wrapped(physics)) {
    return FLUID_RELIEF;
  }
  const random = createRandom(seed + 71);
  const [small, lively] = stirOf(physics);
  const shape =
    given ??
    (physics.ice >= ICY_SHARE
      ? { frequency: 1.6 + 0.4 * random.next(), warp: 0.55, ridge: 0.7 }
      : { frequency: 1.3 + 1.1 * small, warp: 0.25 + 0.3 * lively, ridge: 0.2 + 0.45 * lively });
  const cover = floodedOf(physics);
  const dry = {
    ...shape,
    sea: null,
    peak: 0.5,
    height: heightOf(physics, lively),
    craters: cratersOf(physics, lively, seed),
  };
  if (cover === 0) {
    return dry;
  }
  const heights = scatter(SHORE_POINTS, random)
    .map((at) => elevationAt(seed, dry, at))
    .sort((left, right) => left - right);
  const level = (share: number) =>
    heights[Math.min(heights.length - 1, Math.floor(share * heights.length))];
  const sea = cover < 1 ? level(cover) : fieldMostOf(dry);
  return { ...dry, sea, peak: level(cover + HIGH_SHARE * (1 - cover)) };
}
