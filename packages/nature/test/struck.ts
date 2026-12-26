import { zoneOf } from "../forming/laid.ts";
import { hostOf } from "../forming/seen.ts";
import { breakOf, paceOf, storeOf } from "../src/figure.ts";
import { wrapped } from "../src/index.ts";
import { turningOf } from "../src/interior.ts";
import { diceOf, layoutOf, type Placed } from "../src/layout.ts";
import { framed } from "../src/lots.ts";
import { EARTH_MASS, EARTH_RADIUS, GRAVITY, HOUR, ICY_SHARE } from "../src/physics.ts";
import { unitOf } from "../src/strike.ts";

export interface Struck {
  mass: number;
  share: number;
  spin: number | null;
}

export const DISKS = 60;

const EARTH = { mass: EARTH_MASS, radius: EARTH_RADIUS, day: 5.9 * HOUR };
export const PUBLISHED = [
  storeOf(paceOf(EARTH), 0.33),
  (0.4 * 2.35) / HOUR / Math.sqrt((4 / 3) * Math.PI * GRAVITY * 3000),
];

export const rootMeanSquare = (spins: number[]): number =>
  Math.sqrt(spins.reduce((sum, spin) => sum + spin ** 2, 0) / spins.length);

function rockyOf({ lot, site, history }: Placed): Struck | null {
  const body = { ...lot, ...framed(lot, site) };
  if (wrapped(body) || body.ice >= ICY_SHARE) {
    return null;
  }
  const { mass, radius, free: day } = body;
  const { share, reach } = lot.moon ?? { share: 0, reach: 0 };
  const merged = history?.marks.some(({ blow }) => blow !== undefined);
  if (!merged || day === null) {
    return { mass, share, spin: null };
  }
  const turning = turningOf(body);
  const pace = paceOf({ mass, radius, day });
  const own = mass * radius ** 2 * breakOf(mass, radius) * storeOf(pace, turning);
  const pull = GRAVITY * mass * (1 + share);
  const carried = ((share * mass) / (1 + share)) * Math.sqrt(pull * reach * radius);
  return { mass, share, spin: (own + carried) / unitOf({ mass, radius }) };
}

export function struckOf(ranks: number[]): Struck[] {
  const host = hostOf(1, DISKS);
  return ranks.flatMap((rank) => {
    const laying = layoutOf(zoneOf(rank, host), diceOf(rank, 0), host.age, 1);
    const found: Placed[] = [];
    for (let step = laying.next(); !step.done; step = laying.next(step.value.mass)) {
      found.push(step.value);
    }
    return found.flatMap((placed) => rockyOf(placed) ?? []);
  });
}
