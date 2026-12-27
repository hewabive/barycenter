import { diskOf, leftOf } from "./disks.ts";
import { radiusOf } from "./interior.ts";
import { type Lot, RING_HEAT, SUBMOON_REST } from "./lots.ts";
import { hillOf, yearOf } from "./physics.ts";
import * as Real from "./real.ts";
import { smooth } from "./spans.ts";
import type { Beneath } from "./steam.ts";
import type { Feed, Stage } from "./tides.ts";
import type { Bands, Physics } from "./types.ts";
import { MOON_FROM, type Then, WIDTH_POWER } from "./water.ts";

export const ICE_LOST = 200;
export const RING_ICY = 0.5;
export const RING_CLEAR = 1.05;
const RING_LEAST = 2e-3;
const STAGE_LEAST = 1e-6;

export const hottest = new WeakMap<Physics, number>();
export const warmings = new WeakMap<Bands, Warming>();
export const unspent = new WeakMap<Physics, Physics>();
export const pasts = new WeakMap<Physics, { nodes: Then[]; later: () => Then[] }>();

export type Warmed = Pick<
  Physics,
  "radius" | "heat" | "air" | "gases" | "bands" | "winter" | "rain" | "limb" | "radiant"
>;

interface Warming {
  dark: number;
  ease: number;
  again: ((flow: number, beneath: Beneath | null) => Warmed) | null;
}

export function bornOf(physics: Physics): Physics {
  return unspent.get(physics) ?? physics;
}

type Worn = Pick<Physics, "mass" | "lost" | "iron" | "rock" | "ice" | "gas">;

export function bornWidth({ mass, lost, iron, rock, ice, gas }: Worn): number {
  const whole = mass + lost;
  const part = mass / whole;
  return radiusOf(whole, {
    iron: part * iron,
    rock: part * rock,
    ice: part * ice + lost / whole,
    gas: part * gas,
  });
}

export function stagesOf(made: Physics, from: number, laid: number, lasting: boolean): Stage[] {
  const whole = bornOf(made);
  const still: Stage = { from, mass: made.mass, radius: made.radius, ice: made.ice };
  const known = pasts.get(made);
  if (known === undefined || whole.ice === 0) {
    return [still];
  }
  const after = lasting ? known.later().filter((node) => node.time > laid) : [];
  const nodes = [...known.nodes, ...after];
  const opening = nodes.find((node) => node.time >= from)?.time ?? from;
  const massAt = (time: number) =>
    nodes.findLast((node) => node.time <= Math.max(time, opening))?.mass ?? whole.mass;
  const kept = massAt(laid);
  const dry = whole.mass * (1 - whole.ice);
  const weightAt = (time: number) =>
    Math.max(dry, Math.min(whole.mass, made.mass + massAt(time) - kept));
  const stageOf = (time: number, mass: number): Stage => {
    if (mass === made.mass) {
      return { ...still, from: time };
    }
    const ice = Math.max(0, whole.ice * whole.mass - (whole.mass - mass)) / mass;
    const radius = made.radius * Real.pow(mass / made.mass, WIDTH_POWER);
    return { from: time, mass, radius, ice };
  };
  const stages = [stageOf(from, weightAt(from))];
  for (const node of nodes) {
    const mass = weightAt(node.time);
    const last = stages[stages.length - 1].mass;
    if (node.time > opening && Math.abs(mass - last) > last * STAGE_LEAST) {
      stages.push(stageOf(node.time, mass));
    }
  }
  return stages;
}

export function spentAt(made: Physics, from: number, laid: number): number {
  if (bornOf(made).ice < 1) {
    return Number.POSITIVE_INFINITY;
  }
  const spent = stagesOf(made, from, laid, true).find(({ mass }) => mass <= 0);
  return spent?.from ?? Number.POSITIVE_INFINITY;
}

export function bornAs(next: Physics, from: Physics): Physics {
  const whole = unspent.get(from);
  if (whole !== undefined) {
    unspent.set(next, { ...whole, day: next.day, year: next.year });
  }
  const known = pasts.get(from);
  if (known !== undefined) {
    pasts.set(next, known);
  }
  return next;
}

export function worn(
  physics: Physics,
  lot: Lot,
  share: number,
  age: number,
  torn: Feed[],
  around: number,
): Physics {
  const [rim] = lot.rim;
  const { orbit, stretch, mass: own } = physics;
  const hold = SUBMOON_REST * hillOf(orbit * (1 - stretch), own, around);
  const whole = smooth(MOON_FROM, 1, share);
  const worst = hottest.get(physics) ?? physics.heat;
  const lasting =
    rim !== undefined &&
    whole > 0 &&
    rim.inner >= RING_CLEAR * physics.radius &&
    rim.inner < hold &&
    worst <= (rim.ice > RING_ICY ? ICE_LOST : RING_HEAT);
  if (!lasting) {
    return physics.disks.length === 0 ? physics : { ...physics, disks: [] };
  }
  const outer = Math.min(rim.outer, hold);
  const within =
    (Real.pow(outer, 2) - Real.pow(rim.inner, 2)) /
    (Real.pow(rim.outer, 2) - Real.pow(rim.inner, 2));
  const year = yearOf(outer, physics.mass);
  const broken = lot.breaks.map((at): Feed => ({ at, mass: rim.mass, wreck: "break" }));
  const fed = [...broken, ...torn].filter(({ at }) => at <= age);
  const mass = fed.reduce(
    (sum, { at, mass }) => sum + leftOf(mass, physics.mass, year, lot.wear, age - at),
    0,
  );
  const last = fed.reduce<Feed | null>(
    (latest, feed) => (latest === null || feed.at > latest.at ? feed : latest),
    null,
  );
  const disk = diskOf(rim.inner, outer, rim.ice, {
    mass: mass * whole * within,
    since: age - (last?.at ?? 0),
    lasts: lot.wear,
    wreck: last?.wreck ?? null,
  });
  return { ...physics, disks: disk.depth >= RING_LEAST ? [disk] : [] };
}
