import { cumulativeOf } from "./normal.ts";
import { ASTRONOMICAL_UNIT } from "./physics.ts";
import * as Real from "./real.ts";
import { clusterWindAt } from "./winds.ts";

export interface Shed {
  mass: number;
  radius: number;
  spreading: number;
  light: number;
  hidden: number;
}

export type SurfaceAt = (orbit: number, time: number) => number;

export interface Edged {
  edge(time: number): number;
  reach(time: number): number;
  feed(time: number): number;
  passed(time: number): number;
  held(time: number): number;
  blown(time: number): number;
  shapeFrom(inner: number): SurfaceAt;
  fallAt(orbit: number, time: number): number;
}

interface Drained {
  time: number;
  mass: number;
  edge: number;
}

const OPEN = Number.POSITIVE_INFINITY;
const RINGS = { least: 5 * ASTRONOMICAL_UNIT, most: 2000 * ASTRONOMICAL_UNIT, count: 64 };
const BASE_LEAST = 0.3;
const SPANS = { most: 1e4, count: 64, rounds: 12 };
const BALANCED = { rounds: 40, close: 1e-3, least: 1e-12 };
const INTEGRAL_TERMS = 40;
const SINE_TERMS = 12;
const FALL_MOST = 0.99;
export const REACH_SHARE = 1 - Real.exp(-1);
const SINE_REACH = Real.pow(Real.acos(1 - 2 * REACH_SHARE) / Math.PI, 2);

export const risenOf = (share: number) => (share > 1 ? share : 0);

export function beyondOf(near: number, share: number): number {
  const risen = risenOf(share);
  if (risen === 0) {
    return Real.exp(-near) - 2 * Math.sqrt(Math.PI * share) * cumulativeOf(-Math.sqrt(2 * near));
  }
  let fraction = near + 2 * INTEGRAL_TERMS + 0.5;
  for (let index = INTEGRAL_TERMS; index >= 1; index--) {
    fraction = near + 2 * index - 1.5 - (index * (index - 0.5)) / fraction;
  }
  return Real.exp(risen - near) * (1 - Math.sqrt(share * near) / fraction);
}

function sineIntegralOf(value: number): number {
  let [term, sum] = [value, value];
  for (let index = 1; index <= SINE_TERMS; index++) {
    term *= -(value * value) / (2 * index * (2 * index + 1));
    sum += term / (2 * index + 1);
  }
  return sum;
}

const sineHeldOf = (hole: number) =>
  (1 + Real.cos(Math.PI * hole)) / Math.PI -
  hole * (sineIntegralOf(Math.PI) - sineIntegralOf(Math.PI * hole));

const shareOf = (low: number, high: number) => low / (low - high);

export function edgedOf(star: { mass: number }, shed: Shed): Edged {
  const { mass, radius, spreading, light, hidden } = shed;
  const born = mass / (2 * spreading);
  const pace = (Math.PI * Math.PI * radius) / (4 * spreading);
  const stride = Real.log(RINGS.most / RINGS.least) / (RINGS.count - 1);
  const orbits = Array.from(
    { length: RINGS.count },
    (_, ring) => RINGS.least * Real.exp(ring * stride),
  );
  const windAt = orbits.map((orbit) => clusterWindAt(star.mass, light, orbit));
  const spanOf = (time: number) => 1 + Math.max(0, time) / spreading;
  const bare = spanOf(hidden);
  const freelyHeld = (span: number) => mass / Math.sqrt(span);
  const freelyFed = (span: number) => born / Real.pow(span, 1.5);
  const heldWithin = (edge: number, span: number) =>
    freelyHeld(span) * (edge === OPEN ? 1 : -Real.expm1(-edge / (radius * span)));
  const spreadAt = (orbit: number, span: number) =>
    (mass * Real.exp(-orbit / (radius * span))) /
    (2 * Math.PI * radius * orbit * Real.pow(span, 1.5));

  const balances: { mass: number; edge: number }[] = [];
  const nearest = Math.floor(Real.log(BASE_LEAST) / stride);
  for (let ring = 1; light > 0 && ring < RINGS.count; ring++) {
    const edge = orbits[ring];
    let held = Math.max(mass, balances[balances.length - 1]?.mass ?? 0);
    for (let round = 0; round < BALANCED.rounds; round++) {
      let strongest = 0;
      for (let base = Math.max(0, ring + nearest); base < ring; base++) {
        const orbit = orbits[base];
        const surface =
          (held * Real.sin(Math.PI * Math.sqrt(orbit / edge))) /
          (8 * Math.sqrt(edge * orbit) * orbit);
        strongest = Math.max(strongest, windAt[base](surface));
      }
      const next = (2 * edge * strongest) / pace;
      const met = Math.abs(next - held) <= BALANCED.close * held;
      held = next;
      if (met || held < BALANCED.least * mass) {
        break;
      }
    }
    if (held >= BALANCED.least * mass && held > (balances[balances.length - 1]?.mass ?? 0)) {
      balances.push({ mass: held, edge });
    }
    if (held >= mass) {
      break;
    }
  }
  const edgeOf = (held: number) => {
    const above = balances.findIndex((balance) => balance.mass >= held);
    if (above < 0) {
      return OPEN;
    }
    if (above === 0) {
      return balances[0].edge;
    }
    const [low, high] = [balances[above - 1], balances[above]];
    const part = Real.log(held / low.mass) / Real.log(high.mass / low.mass);
    return low.edge * Real.pow(high.edge / low.edge, part);
  };
  const drainFed = (held: number) => (pace * held) / (2 * edgeOf(held));

  const metAt = (span: number): number | null => {
    let [strongest, prior, edge] = [0, OPEN, OPEN as number | null];
    for (let ring = 0; ring < RINGS.count; ring++) {
      const near = orbits[ring] / (radius * span);
      strongest = Math.max(strongest, windAt[ring](spreadAt(orbits[ring], span)));
      const beaten = freelyFed(span) * (2 * near - 1) * Real.exp(-near) - strongest;
      if (beaten < 0 && prior >= 0) {
        edge =
          near < 0.5
            ? null
            : prior === OPEN
              ? orbits[0]
              : orbits[ring - 1] * Real.exp(stride * shareOf(prior, beaten));
      } else if (beaten >= 0) {
        edge = OPEN;
      }
      prior = beaten;
    }
    return edge;
  };

  const eaten: { time: number; edge: number }[] = [];
  const first = light > 0 ? metAt(bare) : OPEN;
  const drains = (edge: number | null, span: number) =>
    edge === null || drainFed(heldWithin(edge, span)) >= freelyFed(span);
  const overwhelmed = drains(first, bare);
  if (first !== OPEN || overwhelmed) {
    const strongest = [0];
    for (let ring = 0; ring < RINGS.count; ring++) {
      strongest.push(Math.max(strongest[ring], windAt[ring](spreadAt(orbits[ring], bare))));
    }
    let [time, held] = [hidden, freelyHeld(bare)];
    for (let ring = RINGS.count - 1; ring >= 0; ring--) {
      const within = heldWithin(orbits[ring], bare);
      time += (held - within) / strongest[ring + 1];
      held = within;
      eaten.push({ time, edge: orbits[ring] });
      if (overwhelmed ? edgeOf(within) >= orbits[ring] : orbits[ring] <= (first ?? 0)) {
        break;
      }
    }
  }
  const eatenAt = (time: number) => {
    if (eaten.length === 0) {
      return 0;
    }
    const after = eaten.findIndex((one) => one.time >= time);
    if (after === 0) {
      return OPEN;
    }
    if (after < 0) {
      return overwhelmed ? eaten[eaten.length - 1].edge : 0;
    }
    const [early, late] = [eaten[after - 1], eaten[after]];
    return early.edge + (late.edge - early.edge) * ((time - early.time) / (late.time - early.time));
  };

  const spans: number[] = [];
  const met: number[] = [];
  const step = Real.log(SPANS.most) / (SPANS.count - 1);
  let turned = OPEN;
  if (overwhelmed) {
    turned = eaten[eaten.length - 1].time;
  } else if (light > 0) {
    for (let node = 0; node < SPANS.count; node++) {
      const span = bare * Real.exp(node * step);
      const edge = metAt(span);
      if (drains(edge, span)) {
        let [low, high] = [spans[node - 1], span];
        for (let round = 0; round < SPANS.rounds; round++) {
          const middle = Math.sqrt(low * high);
          const at = metAt(middle);
          if (drains(at, middle)) {
            high = middle;
          } else {
            low = middle;
            met[node] = at ?? OPEN;
            spans[node] = middle;
          }
        }
        turned = (low - 1) * spreading;
        break;
      }
      spans.push(span);
      met.push(edge ?? OPEN);
    }
  }
  const metOver = (span: number) => {
    const above = spans.findIndex((one) => one >= span);
    if (above <= 0) {
      return above === 0 ? met[0] : (met[met.length - 1] ?? OPEN);
    }
    const [low, high] = [met[above - 1], met[above]];
    if (low === OPEN || high === OPEN) {
      return high;
    }
    const part = Real.log(span / spans[above - 1]) / Real.log(spans[above] / spans[above - 1]);
    return low * Real.pow(high / low, part);
  };
  const spreadEdge = (time: number) => {
    if (time < hidden) {
      return OPEN;
    }
    return overwhelmed ? eatenAt(time) : Math.max(eatenAt(time), metOver(spanOf(time)));
  };

  const drained: Drained[] = [];
  const passedFreely = (time: number) => mass - freelyHeld(spanOf(time));
  if (turned < OPEN) {
    const held = heldWithin(spreadEdge(turned), spanOf(turned));
    drained.push({ time: turned, mass: held, edge: Math.min(edgeOf(held), spreadEdge(turned)) });
    for (let at = balances.length - 1; at >= 0; at--) {
      const last = drained[drained.length - 1];
      const next = balances[at];
      if (next.mass < last.mass && next.edge <= last.edge) {
        const lasted = (Real.log(last.mass / next.mass) * (last.edge + next.edge)) / (2 * pace);
        drained.push({ ...next, time: last.time + lasted });
      }
    }
  }
  const known: Drained = { time: Number.NaN, mass: 0, edge: 0 };
  const drainedAt = (time: number): Drained => {
    if (time !== known.time) {
      let at = 0;
      while (at + 1 < drained.length && drained[at + 1].time <= time) {
        at++;
      }
      const [from, to] = [drained[at], drained[at + 1]];
      const gone = pace * (time - from.time);
      const narrowing =
        to === undefined ? 0 : (from.edge - to.edge) / (2 * Real.log(from.mass / to.mass));
      const root = Math.sqrt(Math.max(0, from.edge * from.edge - 4 * narrowing * gone));
      const fallen = (2 * gone) / (from.edge + root);
      known.time = time;
      known.mass = from.mass * Real.exp(-fallen);
      known.edge = from.edge - 2 * narrowing * fallen;
    }
    return known;
  };

  const edge = (time: number) => (time < turned ? spreadEdge(time) : drainedAt(time).edge);
  const held = (time: number) =>
    time < turned ? heldWithin(spreadEdge(time), spanOf(time)) : drainedAt(time).mass;
  const passed = (time: number) =>
    time < turned
      ? passedFreely(time)
      : passedFreely(turned) + (drained[0].mass - drainedAt(time).mass) / 2;
  const shapeFrom = (inner: number): SurfaceAt => {
    const laid = { time: Number.NaN, edge: 0, span: 1, risen: 0, scale: 0 };
    const laidAt = (time: number) => {
      if (time !== laid.time) {
        laid.time = time;
        laid.edge = edge(time);
        laid.span = spanOf(time);
        if (time >= turned && inner < laid.edge) {
          const root = Math.sqrt(laid.edge);
          laid.scale = held(time) / (4 * Math.PI * root * sineHeldOf(Math.sqrt(inner) / root));
        } else {
          const reach = radius * laid.span;
          const share = inner / reach;
          const tapered = beyondOf(share, share);
          if (!(inner < laid.edge)) {
            laid.edge = OPEN;
          }
          const beyond = laid.edge === OPEN ? 0 : beyondOf(laid.edge / reach, share);
          laid.risen = risenOf(share);
          laid.scale = held(time) / (2 * Math.PI * reach * (tapered - beyond));
        }
      }
      return laid;
    };
    return (orbit, time) => {
      const now = laidAt(time);
      if (orbit >= now.edge) {
        return 0;
      }
      const taper = 1 - Math.sqrt(inner / orbit);
      return time >= turned && now.edge !== OPEN
        ? (now.scale * taper * Real.sin(Math.PI * Math.sqrt(orbit / now.edge))) /
            Real.pow(orbit, 1.5)
        : (now.scale * taper * Real.exp(now.risen - orbit / (radius * now.span))) / orbit;
    };
  };
  return {
    edge,
    reach: (time) => {
      if (time >= turned) {
        return SINE_REACH * edge(time);
      }
      const spread = radius * spanOf(time);
      const within = -Real.expm1(-edge(time) / spread);
      return -spread * Real.log1p(-REACH_SHARE * within);
    },
    feed: (time) => {
      if (time < turned) {
        return freelyFed(spanOf(time));
      }
      const now = drainedAt(time);
      return (pace * now.mass) / (2 * now.edge);
    },
    passed,
    held,
    blown: (time) =>
      time < turned
        ? freelyHeld(spanOf(time)) - held(time)
        : freelyHeld(spanOf(turned)) - (drained[0].mass + drainedAt(time).mass) / 2,
    shapeFrom,
    fallAt: (orbit, time) => {
      if (time < turned) {
        return 1 + orbit / (radius * spanOf(time));
      }
      const at = Math.PI * Math.min(FALL_MOST, Math.sqrt(orbit / edge(time)));
      return 1.5 - (0.5 * at * Real.cos(at)) / Real.sin(at);
    },
  };
}
