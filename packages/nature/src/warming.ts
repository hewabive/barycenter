import {
  GAS_CONSTANT,
  LID,
  LID_VISCOUS,
  ROCK_BARRIER,
  ROCK_CONDUCT,
  ROCK_SPREAD,
  ROCK_SWELL,
} from "./heat.ts";
import {
  IRON_WARMTH,
  iceWarmth,
  MELT_SPAN,
  MELT_WARMTH,
  mixedJoules,
  mixedState,
  plainOf,
  SEA_WARMTH,
  type Shell,
  type State,
  seaState,
  stonyJoules,
  stonyState,
  sumOf,
  THAW_SPAN,
  THAWED,
} from "./melts.ts";
import {
  type Bed,
  DAMP,
  type Hot,
  type Laid,
  type Layout,
  LOOSE,
  type Pool,
  RUNNY,
  type Stirred,
  volumeOf,
  wholeOf,
} from "./parting.ts";
import {
  BOLTZMANN,
  DALTON,
  EARTH_MASS,
  GAS_WEIGHT,
  GRAVITY,
  ICE_CONDUCT,
  ICE_DENSE,
  RADIATION,
} from "./physics.ts";
import * as Real from "./real.ts";
import { ICE_LATENT, ICE_STEEP, ICE_VISCOUS } from "./shell.ts";
import { heatedGround, letThrough } from "./steam.ts";

export interface Top {
  lit: number;
  flow: number;
  ground: number;
  pull: number;
  steam: number;
  given: number;
  boils: boolean;
  wrapped: boolean;
}

interface Topped {
  mass: number;
  radius: number;
  wet: number;
  flow: number;
  lit: number;
  wrapped: boolean;
}

interface Node {
  pool: Pool | Shell;
  stateAt: (joules: number) => State;
  joulesAt: (heat: number) => number;
  outer: number;
  middle: number;
  below: number;
  above: number;
}

interface Edge {
  radius: number;
  span: number;
  top: Top;
  bed: number;
}

export const STEAM = { most: 282, least: 1 };
const BLANKET = { from: 0.4 * EARTH_MASS, power: 0.17 };
const ICE_SWELL = 1.6e-4;
const ICE_MIXED = 1500;
const ICE_BINDS = 0.35;
const CONTACT = 1e-6;
const EVEN = 1e-3;
const LID_TURN = Math.PI / (2 * Math.SQRT2);
const CLOSE_HEAT = 1e-2;
const TURNS = 24;
const PARTINGS = 24;
const SHED = 0.25;
const SPENT = 1e-3;
const LIDS = { rounds: 4, close: 0.2, turn: 2 };

export const fourth = (heat: number) => Real.pow(heat, 4);

export function topOf({ mass, radius, wet, flow, lit, wrapped }: Topped): Top {
  const pull = (GRAVITY * mass) / (radius * radius);
  const steam = (pull * wet) / (4 * Math.PI * radius * radius);
  const bare = fourth(lit) + flow / RADIATION;
  if (wrapped) {
    const under =
      ((pull * radius * GAS_WEIGHT * DALTON) / (4 * BOLTZMANN)) *
      Real.pow(Math.max(1, mass / BLANKET.from), -BLANKET.power);
    const ground = Real.pow(bare + fourth(under), 0.25);
    return { lit, flow, ground, pull, steam, given: RADIATION * bare, boils: false, wrapped };
  }
  const boils = steam > STEAM.least && RADIATION * bare > STEAM.most;
  const ground = boils ? heatedGround(lit, flow, steam, pull) : Real.pow(bare, 0.25);
  const given = boils ? 0 : RADIATION * bare;
  return { lit, flow, ground, pull, steam, given, boils, wrapped };
}

function sentAbove(top: Top, heat: number): number {
  const { lit, flow, ground, pull, steam, wrapped } = top;
  if (wrapped || !(steam > STEAM.least)) {
    return RADIATION * (fourth(heat) - fourth(ground));
  }
  const boiling = Math.min(STEAM.most, RADIATION * fourth(heat)) - RADIATION * fourth(lit);
  return Math.max(0, Math.max(boiling, letThrough(lit, heat, steam, pull)) - flow);
}

export function shone(body: Hot, stones: Laid[], radius: number, span: number, top: Top): number {
  const { core, sea } = body;
  let [excess, hottest, molten] = [0, 0, 0];
  const overs = stones.map(({ shell, melts }, at) => {
    const { heat, melt } = stonyState(shell, melts, shell.joules);
    if (!(melt > RUNNY)) {
      return 0;
    }
    const plain = plainOf(shell);
    const over =
      shell.joules - plain * melts - RUNNY * (shell.rock * MELT_WARMTH + plain * MELT_SPAN);
    hottest = Math.max(hottest, heat);
    excess += over;
    if (at === 0) {
      molten = Math.max(0, core.joules - core.mass * IRON_WARMTH * (melts + RUNNY * MELT_SPAN));
    }
    return over;
  });
  excess += molten;
  const calm = Math.max(THAWED + THAW_SPAN, top.ground);
  const kept =
    sea.mass * (iceWarmth(THAWED) + ICE_LATENT + SEA_WARMTH * (calm - THAWED - THAW_SPAN));
  const boiled = Math.max(0, sea.joules - kept);
  if (boiled > 0) {
    excess += boiled;
    hottest = Math.max(hottest, seaState(sea.mass, sea.joules).heat);
  }
  if (!(excess > 0)) {
    return span;
  }
  const face = 4 * Math.PI * radius * radius;
  const cool = Math.min(hottest, Math.max(top.ground, stones[0]?.melts ?? 0, THAWED));
  let [left, rest] = [1, span];
  while (left > SPENT && rest > 0) {
    const sent = face * sentAbove(top, cool + (hottest - cool) * left);
    if (!(sent > 0)) {
      break;
    }
    const time = Math.min(rest, (SHED * left * excess) / sent);
    left -= (sent * time) / excess;
    rest -= time;
  }
  const share = left > SPENT ? 1 - left : 1;
  for (const [at, shell] of body.stones.entries()) {
    shell.joules -= share * overs[at];
  }
  core.joules -= share * molten;
  sea.joules -= share * boiled;
  body.lost += share * excess;
  return rest;
}

function lidOf(inner: Node[], roof: number, pull: number, thaw: number, iced: number): number {
  const states = inner.map(({ pool, stateAt }) => stateAt(pool.joules));
  const heat =
    sumOf(states, ({ heat, holds }) => heat * holds) / sumOf(states, ({ holds }) => holds);
  if (!(heat > roof)) {
    return Number.POSITIVE_INFINITY;
  }
  const [rocky, icy] = [ROCK_BARRIER / GAS_CONSTANT, ICE_STEEP * thaw];
  const share = Math.min(1, iced / ICE_BINDS);
  const steep = rocky + (icy - rocky) * share;
  const thick =
    Real.pow(LID_VISCOUS * Real.exp(rocky / heat), 1 - share) *
    Real.pow((ICE_VISCOUS / ICE_MIXED) * Real.exp(icy / heat - ICE_STEEP), share);
  const swell = ROCK_SWELL + (ICE_SWELL - ROCK_SWELL) * share;
  const stir = Real.cbrt((swell * pull) / (ROCK_SPREAD * thick));
  const flux = LID * ROCK_CONDUCT * stir * Real.pow((heat * heat) / steep, 4 / 3);
  return flux > 0 ? (ROCK_CONDUCT * (heat - roof)) / flux : Number.POSITIVE_INFINITY;
}

const crossedBy = (deep: number, lid: number) =>
  deep / Real.cbrt(1 + Real.pow(deep / (lid * LID_TURN), 3)) / ROCK_CONDUCT;

function coverWith(inner: Node[], lid: number): void {
  const edge = inner[inner.length - 1].outer;
  for (const node of inner) {
    const [high, middle] = [edge - node.outer, edge - node.middle].map((deep) =>
      crossedBy(deep, lid),
    );
    const low = crossedBy(edge - Math.max(0, 2 * node.middle - node.outer), lid);
    node.above = middle - high;
    node.below = low - middle;
  }
}

function leavingFrom(body: Hot, last: Node, heat: number, edge: Edge): number {
  const { radius, span, top, bed } = edge;
  const { ground } = top;
  const over = heat - ground;
  const swift = 4 * RADIATION * Real.pow(ground, 3);
  const outward =
    over > EVEN * ground
      ? sentAbove(top, heat) / over
      : over < -EVEN * ground
        ? Math.min(swift, top.given / -over)
        : top.given > 0
          ? swift
          : 0;
  const area = 4 * Math.PI * radius * radius;
  if (last.pool !== body.sea) {
    return area / (last.above + 1 / outward);
  }
  const { mass, joules } = body.sea;
  const { melt } = seaState(mass, joules);
  const conduct = (2 * ICE_CONDUCT) / (heat + ground);
  const crust = (1 - Math.min(1, melt)) * (radius - bed);
  if (!(melt > 0) || !(over > 0)) {
    return area / (crust / 2 / conduct + 1 / outward);
  }
  const warm = Math.max(0, joules - mass * (iceWarmth(THAWED) + ICE_LATENT));
  const icing = ground < THAWED ? Math.max(0, span - warm / (outward * over * area)) : 0;
  const grown = Math.sqrt(crust * crust + (2 * conduct * over * icing) / (ICE_DENSE * ICE_LATENT));
  return area / ((crust + Math.min(radius - bed, grown)) / 2 / conduct + 1 / outward);
}

function partOf(moves: number[], heats: number[], pushedAt: (part: number) => number): number {
  const most = moves.reduce(
    (least, move, at) => (move < 0 ? Math.min(least, heats[at] / (-2 * move)) : least),
    1,
  );
  if (!(pushedAt(most) > 0)) {
    return most;
  }
  let [low, high] = [0, most];
  for (let parting = 0; parting < PARTINGS; parting++) {
    const middle = (low + high) / 2;
    [low, high] = pushedAt(middle) > 0 ? [low, middle] : [middle, high];
  }
  return high;
}

function settle(body: Hot, nodes: Node[], edge: Edge): number {
  const { span } = edge;
  const { ground } = edge.top;
  const count = nodes.length;
  const old = nodes.map(({ pool }) => pool.joules);
  const leads = nodes.slice(1).map((next, at) => {
    const { outer, above } = nodes[at];
    return (4 * Math.PI * outer * outer) / (above + next.below + CONTACT);
  });
  const joules = [...old];
  const heats = new Float64Array(count);
  const upper = new Float64Array(count);
  let leaving = 0;
  for (let turn = 0; turn < TURNS; turn++) {
    let off = 0;
    const states = nodes.map(({ stateAt }, at) => stateAt(joules[at]));
    leaving = leavingFrom(body, nodes[count - 1], states[count - 1].heat, edge);
    for (let at = 0; at < count; at++) {
      const { heat, holds } = states[at];
      const own = holds / span;
      const below = at > 0 ? leads[at - 1] : 0;
      const above = at < count - 1 ? leads[at] : leaving;
      const middle = own + below + above - (at > 0 ? below * upper[at - 1] : 0);
      upper[at] = above / middle;
      heats[at] =
        (own * heat +
          (old[at] - joules[at]) / span +
          (at === count - 1 ? leaving * ground : 0) +
          (at > 0 ? below * heats[at - 1] : 0)) /
        middle;
    }
    for (let at = count - 2; at >= 0; at--) {
      heats[at] += upper[at] * heats[at + 1];
    }
    const stood = states.map(({ heat }) => heat);
    const moves = stood.map((heat, at) => heats[at] - heat);
    const pushedAt = (part: number) => {
      let pushed = 0;
      for (let at = 0; at < count; at++) {
        const heat = stood[at] + part * moves[at];
        const last = at === count - 1;
        const over = heat - (last ? ground : stood[at + 1] + part * moves[at + 1]);
        const apart = moves[at] - (last ? 0 : moves[at + 1]);
        pushed +=
          (moves[at] * (nodes[at].joulesAt(heat) - old[at])) / span +
          (last ? leaving : leads[at]) * over * apart;
      }
      return pushed;
    };
    off = Math.max(...moves.map(Math.abs));
    const part = off < CLOSE_HEAT ? 1 : partOf(moves, stood, pushedAt);
    for (let at = 0; at < count; at++) {
      joules[at] = nodes[at].joulesAt(stood[at] + part * moves[at]);
    }
    if (off < CLOSE_HEAT) {
      break;
    }
  }
  let passed = 0;
  for (const [at, { pool, stateAt }] of nodes.entries()) {
    const [below, above] = [at > 0 ? leads[at - 1] : 0, at < count - 1 ? leads[at] : leaving];
    const blur = Number.EPSILON * heats[at] * (below + above) * span;
    if (blur > CLOSE_HEAT * stateAt(joules[at]).holds) {
      passed += pool.joules - joules[at];
      pool.joules = joules[at];
      continue;
    }
    pool.joules += passed;
    passed = above * (heats[at] - (at < count - 1 ? heats[at + 1] : ground)) * span;
    pool.joules -= passed;
  }
  return passed;
}

const aheadOf = ({ now, before }: Stirred): number =>
  now > 0 && before > 0 ? now * Math.max(1 / LIDS.turn, Math.min(LIDS.turn, now / before)) : now;

export function conducted(
  body: Hot,
  { stones, mixes, heart }: Layout,
  radius: number,
  span: number,
  top: Top,
): void {
  const { ground, pull } = top;
  const nodes: Node[] = [];
  const { core, sea } = body;
  if (core.mass > 0) {
    const holds = core.mass * IRON_WARMTH;
    nodes.push({
      pool: core,
      stateAt: (joules) => ({ heat: joules / holds, melt: 0, holds }),
      joulesAt: (heat) => heat * holds,
      outer: heart,
      middle: heart / 2,
      below: 0,
      above: 0,
    });
  }
  const nodeOf = ({ shell, middle, outer, melts }: Laid, icy: boolean): Node => {
    const stateAt = (joules: number) => (icy ? mixedState : stonyState)(shell, melts, joules);
    const joulesAt = (heat: number) => (icy ? mixedJoules : stonyJoules)(shell, melts, heat);
    return { pool: shell, stateAt, joulesAt, middle, outer, below: 0, above: 0 };
  };
  const [rocky, icy] = [stones.map((at) => nodeOf(at, false)), mixes.map((at) => nodeOf(at, true))];
  nodes.push(...rocky, ...icy);
  const bed = nodes[nodes.length - 1].outer;
  const beds = [
    { name: "stones" as Bed, inner: rocky, shells: body.stones, thaw: THAWED },
    { name: "mixes" as Bed, inner: icy, shells: body.mixes, thaw: mixes[0]?.melts ?? THAWED },
  ].filter(({ inner }) => inner.length > 0);
  const roofOver = (inner: Node[]) => {
    if (inner === rocky && icy.length > 0) {
      return icy[0].stateAt(icy[0].pool.joules).heat;
    }
    return sea.mass > 0 ? seaState(sea.mass, sea.joules).heat : ground;
  };
  const stirringNow = () =>
    beds.map(({ inner, shells, thaw }) => {
      const iced = sumOf(shells, ({ ice }) => ice / LOOSE.ice) / sumOf(shells, volumeOf);
      return 1 / lidOf(inner, roofOver(inner), pull, thaw, iced);
    });
  const wet = sea.mass > DAMP * wholeOf(body);
  if (wet) {
    const { heat, melt } = seaState(sea.mass, sea.joules);
    nodes.push({
      pool: sea,
      stateAt: (joules) => seaState(sea.mass, joules),
      joulesAt: (heat) => mixedJoules({ iron: 0, rock: 0, ice: sea.mass }, THAWED, heat),
      outer: radius,
      middle: (bed + radius) / 2,
      below: melt > 0 ? 0 : ((radius - bed) * heat) / (2 * ICE_CONDUCT),
      above: 0,
    });
  }
  const edge = { radius, span, top, bed };
  const held = nodes.map(({ pool }) => pool.joules);
  const settledUnder = (stirring: number[]) => {
    for (const [at, { pool }] of nodes.entries()) {
      pool.joules = held[at];
    }
    for (const [at, { inner }] of beds.entries()) {
      coverWith(inner, 1 / stirring[at]);
    }
    return settle(body, nodes, edge);
  };
  const known = beds.flatMap(({ name }) => body.stirred[name] ?? []);
  let stirring = known.length === beds.length ? known.map(aheadOf) : stirringNow();
  const before = known.length === beds.length ? known.map(({ now }) => now) : stirring;
  let last = stirring;
  let gone = settledUnder(stirring);
  const bounds = beds.map(() => ({ low: 0, high: Number.POSITIVE_INFINITY }));
  for (let round = 0; round < LIDS.rounds; round++) {
    const next = stirringNow();
    last = next;
    if (
      next.every(
        (at, bed) => Math.abs(at - stirring[bed]) <= LIDS.close * Math.max(at, stirring[bed]),
      )
    ) {
      break;
    }
    stirring = stirring.map((used, at) => {
      const bound = bounds[at];
      if (next[at] > used) {
        bound.low = used;
      } else {
        bound.high = used;
      }
      const guess = next[at] > 0 && used > 0 ? Math.sqrt(next[at] * used) : (next[at] + used) / 2;
      return guess > bound.low && guess < bound.high ? guess : (bound.low + bound.high) / 2;
    });
    gone = settledUnder(stirring);
  }
  body.stirred = Object.fromEntries(
    beds.map(({ name }, at) => [name, { now: last[at], before: before[at] }]),
  );
  body.lost += gone;
}
