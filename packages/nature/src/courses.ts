import { litReach, SKY_LIGHT, seenGlow, starborn } from "./physics.ts";
import * as Real from "./real.ts";
import type { Step } from "./resonance.ts";
import { poleAt } from "./swings.ts";
import type { Body, Plane, Scheme, Sketch, Vector } from "./types.ts";
import { cross, dot, lengthOf, scale as scaled, subtract } from "./vector.ts";

export interface Lamp {
  source: number;
  seen: number;
  reach: number;
}

const KEPLER_STEPS = 5;
const KEPLER_MOST = 40;
const KEPLER_EXACT = 1e-12;
const KEPLER_STEEP = 0.8;
const KEPLER_LEAD = 0.85;
const SEASONS_BY_LEAN = 2;
export const LAMP_LEAST = 1e-3;
const CHASE_SHARP = 0.97;
const ALONE = { ahead: 0, sway: 0, lane: 0, year: 1, phase: 0 };

export function centredOf(
  inner: Pick<Body, "node" | "apse" | "phase">,
  outer: Pick<Body, "node">,
  step: Step,
): { phase: number; apse: number } {
  const turned = (angle: number) => ((angle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  const nearest = inner.node + inner.apse;
  const along = nearest + inner.phase;
  const apse = turned(nearest + Math.PI - outer.node);
  return { phase: turned((step.slow * along + nearest) / step.fast - outer.node - apse), apse };
}

interface Family {
  children: number[];
  shares: number[];
}

interface Tree {
  weights: number[];
  families: Family[];
  sharers: number[][];
  candles: number[];
}

export interface Pose {
  shift: number;
  scale: number;
  drift: number;
  swell: number;
}

export interface Places {
  at: Vector[];
  hub: Vector[];
  centre: Vector[];
}

const trees = new WeakMap<Body[], Tree>();
const moments = new WeakMap<Body[], ({ tick: number; places: Places } | undefined)[]>();

export function treeOf(system: Sketch): Tree {
  const known = trees.get(system.bodies);
  if (known !== undefined) {
    return known;
  }
  const kids: number[][] = system.bodies.map(() => []);
  const sharers: number[][] = system.bodies.map(() => []);
  for (const body of system.bodies) {
    if (body.parent !== null) {
      kids[body.parent].push(body.id);
    }
    if (body.shared !== null) {
      sharers[body.shared.with].push(body.id);
    }
  }
  const weights = system.bodies.map(() => 0);
  const weigh = (id: number): number => {
    const retinue = kids[id].reduce((sum, kid) => sum + weigh(kid), 0);
    weights[id] = system.bodies[id].physics.mass + retinue;
    return weights[id];
  };
  for (const body of system.bodies) {
    if (body.parent === null) {
      weigh(body.id);
    }
  }
  const families = system.bodies.map((body) => {
    const children = kids[body.id]
      .filter((kid) => system.bodies[kid].shared === null)
      .sort(
        (left, right) => system.bodies[left].physics.orbit - system.bodies[right].physics.orbit,
      );
    let within = body.physics.mass;
    const shares = children.map((child) => {
      const group = sharers[child].reduce((sum, other) => sum + weights[other], weights[child]);
      within += group;
      return group / within;
    });
    return { children, shares };
  });
  const candles = system.bodies.map(
    ({ physics }) => seenGlow(physics.radiant ?? physics.heat) * Real.pow(physics.radius, 2),
  );
  const tree = { weights, families, sharers, candles };
  trees.set(system.bodies, tree);
  return tree;
}

export function weightOf(system: Sketch, id: number): number {
  return treeOf(system).weights[id];
}

export function swayOf(system: Sketch, id: number): number {
  const { parent, shared } = system.bodies[id];
  if (parent === null) {
    return 0;
  }
  const { children, shares } = treeOf(system).families[parent];
  return shares[children.indexOf(shared === null ? id : shared.with)];
}

export function posesOf(system: Sketch, lead: number, tick: number): Pose[] {
  const { weights, sharers } = treeOf(system);
  const others = sharers[lead];
  if (others.length === 0) {
    return [{ shift: 0, scale: 1, drift: 0, swell: 0 }];
  }
  const whole = others.reduce((sum, id) => sum + weights[id], weights[lead]);
  const steps = others.map((id) => {
    const { ahead, sway, lane, year, phase } = system.bodies[id].shared ?? ALONE;
    const turn = phase + (2 * Math.PI * tick) / year;
    const pace = (2 * Math.PI) / year;
    const sine = Real.sin(turn);
    const cosine = Real.cos(turn);
    const sharp = sway > Math.PI / 2 ? CHASE_SHARP : 0;
    const blunt = Math.sqrt(1 - Real.pow(sharp * sine, 2));
    const wave = sharp > 0 ? Real.asin(sharp * sine) / Real.asin(sharp) : sine;
    const surge = sharp > 0 ? (sharp * cosine) / (blunt * Real.asin(sharp)) : cosine;
    const share = weights[id] / whole;
    return {
      ahead,
      angle: ahead + sway * wave,
      gap: (-lane * cosine) / blunt,
      turning: sway * surge * pace,
      parting: (lane * sine * pace * (1 - Real.pow(sharp, 2))) / Real.pow(blunt, 3),
      share,
    };
  });
  const back = steps.reduce((sum, step) => sum + step.share * step.angle, 0);
  const down = steps.reduce((sum, step) => sum + step.share * step.gap, 0);
  const round = steps.reduce((sum, step) => sum + step.share * step.turning, 0);
  const sink = steps.reduce((sum, step) => sum + step.share * step.parting, 0);
  return [
    { shift: -back, scale: 1 - down, drift: -round, swell: -sink },
    ...steps.map((step) => ({
      shift: step.angle - step.ahead - back,
      scale: 1 + step.gap - down,
      drift: step.turning - round,
      swell: step.parting - sink,
    })),
  ];
}

export function poseOf(system: Sketch, id: number, tick: number): Pose {
  const { shared } = system.bodies[id];
  const lead = shared === null ? id : shared.with;
  const at = shared === null ? 0 : 1 + treeOf(system).sharers[lead].indexOf(id);
  return posesOf(system, lead, tick)[at];
}

export function lampsOf(system: Sketch, id: number): Lamp[] {
  const { candles } = treeOf(system);
  const wide = ({ physics }: Body) => litReach(physics.orbit, physics.stretch);
  const chain = (from: number) => {
    const line = [from];
    for (let up = system.bodies[from].parent; up !== null; up = system.bodies[up].parent) {
      line.push(up);
    }
    return line.reverse();
  };
  const own = chain(id);
  const lamps: Lamp[] = [];
  for (const source of system.bodies) {
    if (source.id === id || candles[source.id] <= 0) {
      continue;
    }
    const other = chain(source.id);
    let fork = 0;
    while (fork < own.length && fork < other.length && own[fork] === other[fork]) {
      fork += 1;
    }
    const reach = Math.max(
      fork < own.length ? wide(system.bodies[own[fork]]) : 0,
      fork < other.length ? wide(system.bodies[other[fork]]) : 0,
    );
    const seen = candles[source.id] / Real.pow(reach, 2);
    if (seen >= LAMP_LEAST * SKY_LIGHT) {
      lamps.push({ source: source.id, seen, reach });
    }
  }
  return lamps.sort((left, right) => right.seen - left.seen);
}

export function lampsAt(system: Sketch, id: number, tick: number): Lamp[] {
  const here = positionOf(system, id, tick, true);
  return lampsOf(system, id).map(({ source, seen, reach }) => {
    const there = positionOf(system, source, tick, true);
    const apart = Real.hypot(there.x - here.x, there.y - here.y, there.z - here.z);
    return { source, seen: seen * Real.pow(reach / apart, 2), reach: apart };
  });
}

export const stoodOf = (body: Body): Body | Scheme => body.scheme ?? body;

export function ovalOf({ physics, scheme }: Body, real = false): number {
  return real || scheme === undefined ? physics.stretch : 0;
}

export function courseOf(body: Body, anomaly: number, real = false, scale = 1): Vector {
  const oval = ovalOf(body, real);
  const { slant, node, apse } = real ? body : stoodOf(body);
  const reach = scale * (real ? body.physics.orbit : body.orbit);
  const along = reach * (Real.cos(anomaly) - oval);
  const across = reach * Math.sqrt(1 - Real.pow(oval, 2)) * Real.sin(anomaly);
  const ahead = along * Real.cos(apse) - across * Real.sin(apse);
  const aside = along * Real.sin(apse) + across * Real.cos(apse);
  const flat = -aside * Real.cos(slant);
  return {
    x: ahead * Real.cos(node) + flat * Real.sin(node),
    y: aside * Real.sin(slant),
    z: flat * Real.cos(node) - ahead * Real.sin(node),
  };
}

export function anomalyOf(body: Body, tick: number, shift = 0): number {
  const oval = body.physics.stretch;
  const mean = body.phase + (2 * Math.PI * tick) / body.year + shift;
  const side = Real.sin(mean) < 0 ? -1 : 1;
  let anomaly =
    oval > KEPLER_STEEP ? mean + KEPLER_LEAD * oval * side : mean + oval * Real.sin(mean);
  const missed = () => Math.abs(anomaly - oval * Real.sin(anomaly) - mean);
  for (
    let step = 0;
    step < KEPLER_STEPS ||
    (step < KEPLER_MOST && missed() > KEPLER_EXACT * Math.max(1, Math.abs(mean)));
    step++
  ) {
    anomaly -= (anomaly - oval * Real.sin(anomaly) - mean) / (1 - oval * Real.cos(anomaly));
  }
  return anomaly;
}

export function angleAt(body: Body, tick: number, shift = 0, real = false): number {
  if (real || body.scheme === undefined) {
    return anomalyOf(body, tick, shift);
  }
  const oval = body.physics.stretch;
  const half = anomalyOf(body, tick) / 2;
  const [across, along] = [Math.sqrt(1 + oval), Math.sqrt(1 - oval)];
  return shift + 2 * Real.atan2(across * Real.sin(half), along * Real.cos(half));
}

export function placesOf(system: Sketch, tick: number, real = false): Places {
  const kept = moments.get(system.bodies) ?? [];
  const slot = real ? 1 : 0;
  const known = kept[slot];
  if (known !== undefined && known.tick === tick) {
    return known.places;
  }
  const { families, sharers, weights } = treeOf(system);
  const origin = { x: 0, y: 0, z: 0 };
  const places: Places = {
    at: system.bodies.map(() => origin),
    hub: system.bodies.map(() => origin),
    centre: system.bodies.map(() => origin),
  };
  const settle = (id: number, hub: Vector) => {
    const { children, shares } = families[id];
    let within = hub;
    places.hub[id] = hub;
    for (let index = children.length - 1; index >= 0; index--) {
      const lead = children[index];
      const group = [lead, ...sharers[lead]];
      const poses = posesOf(system, lead, tick);
      const reaches = group.map((member, at) => {
        const body = system.bodies[member];
        const { shift, scale } = poses[at];
        return courseOf(body, angleAt(body, tick, shift, real), real, scale);
      });
      const whole = group.reduce((sum, member) => sum + weights[member], 0);
      const pull = shares[index] / whole;
      const inner = reaches.reduce(
        (sum, reach, at) => ({
          x: sum.x - pull * weights[group[at]] * reach.x,
          y: sum.y - pull * weights[group[at]] * reach.y,
          z: sum.z - pull * weights[group[at]] * reach.z,
        }),
        within,
      );
      for (const [at, member] of group.entries()) {
        const reach = reaches[at];
        places.centre[member] = within;
        settle(member, { x: inner.x + reach.x, y: inner.y + reach.y, z: inner.z + reach.z });
      }
      within = inner;
    }
    places.at[id] = within;
  };
  for (const body of system.bodies) {
    if (body.parent === null) {
      settle(body.id, origin);
    }
  }
  kept[slot] = { tick, places };
  moments.set(system.bodies, kept);
  return places;
}

export function centreOf(system: Sketch, id: number, tick: number, real = false): Vector {
  return placesOf(system, tick, real).centre[id];
}

export function hubOf(system: Sketch, id: number, tick: number, real = false): Vector {
  return placesOf(system, tick, real).hub[id];
}

export function positionOf(system: Sketch, id: number, tick: number, real = false): Vector {
  return placesOf(system, tick, real).at[id];
}

export function litPathOf(system: Sketch, id: number): Body {
  let path = system.bodies[id];
  while (path.parent !== null) {
    const host = system.bodies[path.parent];
    if (host.parent === null || starborn(host.physics)) {
      break;
    }
    path = host;
  }
  return path;
}

export function heatAt(system: Sketch, id: number, tick: number): number {
  const { heat, coldest, hottest } = system.bodies[id].physics;
  const path = litPathOf(system, id);
  const oval = path.physics.stretch;
  if (path.parent === null || oval <= 0 || hottest - coldest <= 0) {
    return heat;
  }
  const even = litReach(1, oval);
  const share = (reach: number) => Math.sqrt(even / reach);
  const { shift } = poseOf(system, path.id, tick);
  const now = share(1 - oval * Real.cos(anomalyOf(path, tick, shift)));
  return now >= 1
    ? heat + ((hottest - heat) * (now - 1)) / (share(1 - oval) - 1)
    : heat - ((heat - coldest) * (1 - now)) / (1 - share(1 + oval));
}

export function seasonAt(system: Sketch, id: number, tick: number, real = false): number {
  const body = system.bodies[id];
  const path = litPathOf(system, id);
  if (path.parent === null) {
    return 0;
  }
  const oval = path.physics.stretch;
  const { shift } = poseOf(system, path.id, tick);
  const part = (mean: number) => mean / (2 * Math.PI) - Math.floor(mean / (2 * Math.PI));
  const pole = poleOf(body);
  const axis = planeOf(real ? path : stoodOf(path));
  const summer = subtract(pole, scaled(axis, dot(pole, axis)));
  if (!(lengthOf(summer) > SEASONS_BY_LEAN * oval)) {
    return part(path.phase + (2 * Math.PI * tick) / path.year + shift);
  }
  const out = courseOf(path, angleAt(path, tick, shift, real), real);
  const half = Real.atan2(-dot(axis, cross(summer, out)), -dot(summer, out)) / 2;
  const anomaly =
    2 * Real.atan2(Math.sqrt(1 - oval) * Real.sin(half), Math.sqrt(1 + oval) * Real.cos(half));
  return part(anomaly - oval * Real.sin(anomaly));
}

export function poleOf(body: Pick<Body, "tilt" | "swing">): Vector {
  const lean = Real.sin(body.tilt);
  return {
    x: lean * Real.sin(body.swing),
    y: Real.cos(body.tilt),
    z: lean * Real.cos(body.swing),
  };
}

export function midplaneOf(body: Pick<Body, "tilt" | "swing" | "midplane">): Vector {
  return body.midplane === null ? poleOf(body) : poleAt(body.midplane.slant, body.midplane.node);
}

export function planeOf(body: Plane): Vector {
  const lean = Real.sin(body.slant);
  return {
    x: lean * Real.sin(body.node),
    y: Real.cos(body.slant),
    z: lean * Real.cos(body.node),
  };
}

export function spinOf(body: Body, tick: number): number {
  return (2 * Math.PI * tick) / body.day;
}
