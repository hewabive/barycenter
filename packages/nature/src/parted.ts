import type { Cloud, Mixture } from "./cloud.ts";
import { ROCK_START } from "./heat.ts";
import type { History } from "./history.ts";
import { type Growing, hotOf, hotThrough, type Paced, widthsOf } from "./hotgrowth.ts";
import { quickestOf, wrapped } from "./interior.ts";
import {
  IRON_WARMTH,
  type Make,
  massOf,
  mixedState,
  plainOf,
  type State,
  seaState,
  stonyState,
} from "./melts.ts";
import { type Hot, type Laid, laidOut, RUNNY, sumOver, wholeOf } from "./parting.ts";
import { RADIATION } from "./physics.ts";
import * as Real from "./real.ts";
import { FREEZING, solidsOf } from "./solids.ts";
import type { Band, Handed, Heats, Parting, Physics } from "./types.ts";

export interface Cradle {
  cloud: Cloud;
  gas: number;
  sulfur?: number;
  glowAt: (time: number) => number;
  coldAt?: (orbit: number, time: number) => number;
}

const PARTED = 1e-3;

const makes = new WeakMap<Cloud, Make[]>();

export function sulfuredOf(cloud: Mixture, sulfur: number): Make[] {
  return FREEZING.map((heat) => {
    const { iron, rock, water, ice, sulfur: given } = solidsOf(cloud, heat);
    return { iron: (iron - given) / (1 - sulfur), rock, ice: water + ice };
  });
}

export function makesOf(cloud: Cloud): Make[] {
  const known = makes.get(cloud);
  if (known !== undefined) {
    return known;
  }
  const made = FREEZING.map((heat) => {
    const { iron, rock, water, ice } = solidsOf(cloud, heat);
    return { iron, rock, ice: water + ice };
  });
  makes.set(cloud, made);
  return made;
}

export function partingIn({
  core,
  stones,
  mixes,
  sea,
}: Pick<Hot, "core" | "stones" | "mixes" | "sea">): Parting | null {
  const [bed, mix] = [sumOver(stones), sumOver(mixes)];
  const iron = core.mass + bed.iron + mix.iron;
  const rock = bed.rock + mix.rock;
  const ice = sea.mass + mix.ice;
  if (!(bed.iron + mix.iron + mix.rock + mix.ice > PARTED * (iron + rock + ice))) {
    return null;
  }
  return {
    core: iron > 0 ? core.mass / iron : 1,
    metal: iron > 0 ? bed.iron / iron : 0,
    rock: rock > 0 ? bed.rock / rock : 1,
    ice: ice > 0 ? sea.mass / ice : 1,
  };
}

function bandsOf(laid: Laid[], stateOf: typeof mixedState, runny: number): Band[] {
  const whole = laid.reduce((sum, { shell }) => sum + massOf(shell), 0);
  const bands: (Band & { mass: number })[] = [];
  let under = 0;
  for (const { shell, melts } of laid) {
    const { heat, melt }: State = stateOf(shell, melts, shell.joules);
    const mass = massOf(shell);
    under += mass;
    const last = bands[bands.length - 1];
    if (last !== undefined && last.melt > runny === melt > runny) {
      last.melt = (last.melt * last.mass + melt * mass) / (last.mass + mass);
      last.mass += mass;
      last.share = under / whole;
      last.top = heat;
    } else {
      bands.push({ share: under / whole, foot: heat, top: heat, melt, mass });
    }
  }
  return bands.map(({ mass: _, ...band }) => band);
}

export function heatsIn(body: Hot, radius: number): Heats {
  const { core, sea } = body;
  const { stones, mixes } = laidOut(body, radius);
  const water = sea.mass > 0 ? seaState(sea.mass, sea.joules) : null;
  return {
    core: core.mass > 0 ? core.joules / (core.mass * IRON_WARMTH) : null,
    rock: bandsOf(stones, stonyState, RUNNY),
    mix: bandsOf(mixes, mixedState, 0),
    sea: water === null ? null : { heat: water.heat, melt: Math.min(1, water.melt) },
    flow: body.flow,
  };
}

function growingIn(
  history: History,
  { cloud, gas, sulfur, glowAt, coldAt }: Cradle,
  { iron, rock, ice }: Make,
): Growing {
  const sunned = (orbit: number, time: number) =>
    Real.pow(glowAt(time) / (16 * Math.PI * RADIATION * orbit * orbit), 0.25);
  return {
    line: history,
    gas,
    ...(sulfur === undefined ? {} : { sulfur }),
    makes: sulfur === undefined ? makesOf(cloud) : sulfuredOf(cloud, sulfur),
    coldAt: coldAt ?? sunned,
    ...(coldAt === undefined ? { known: [gas, sulfur, iron, rock, ice].join(" ") } : {}),
  };
}

const clearOf = ({ sea, mixes }: Pick<Hot, "sea" | "mixes">): number => {
  const ice = sea.mass + sumOver(mixes).ice;
  return ice > 0 ? sea.mass / ice : 1;
};

export function warmedFrom(body: Hot, radius: number): Handed {
  const { core, sea, flow } = body;
  const { stones, mixes } = laidOut(body, radius);
  const beds = stones.map(({ shell, melts }) => ({
    shell,
    melts,
    ...stonyState(shell, melts, shell.joules),
  }));
  const layers = [
    ...beds,
    ...mixes.map(({ shell, melts }) => ({ shell, ...mixedState(shell, melts, shell.joules) })),
  ];
  const stony = layers.reduce((sum, { shell }) => sum + shell.rock, 0);
  const meanOf = (most: number) =>
    stony > 0
      ? layers.reduce((sum, { shell, heat }) => sum + shell.rock * Math.min(most, heat), 0) / stony
      : 0;
  const rock = meanOf(Number.POSITIVE_INFINITY);
  const iron = core.mass > 0 ? core.joules / (core.mass * IRON_WARMTH) : rock;
  const metal = core.mass + layers.reduce((sum, { shell }) => sum + shell.iron, 0);
  const clear = sea.mass + sumOver(body.mixes).ice;
  const stored = mixes.reduce((sum, { shell, melts }) => {
    const { heat } = mixedState(shell, melts, shell.joules);
    return sum + shell.joules - plainOf(shell) * heat;
  }, sea.joules);
  const isOpen = mixes.length === 0 && (beds.at(-1)?.melt ?? 0) > RUNNY;
  const overSolid = beds.reduce(
    (sum, { shell, melts }) => sum + Math.max(0, shell.joules - plainOf(shell) * melts),
    core.mass * IRON_WARMTH * Math.max(0, iron - ROCK_START),
  );
  return {
    rock,
    iron,
    loose: metal > 0 ? 1 - core.mass / metal : 0,
    ice: clear > 0 ? stored / clear : 0,
    flow,
    open: isOpen
      ? { store: overSolid, rock: meanOf(ROCK_START), iron: Math.min(ROCK_START, iron) }
      : null,
  };
}

export function grewIn(
  history: History,
  cradle: Cradle,
  share: Make,
  until: number,
): { risen: (time: number) => number; warmed: (at: number) => Handed } {
  const nodes: [time: number, risen: number][] = [];
  const widthAt = widthsOf(share);
  let known: Paced | null = null;
  const handed = new Map<number, Handed>();
  const paced = () => {
    known ??= hotThrough(growingIn(history, cradle, share), until, widthAt, (body) =>
      nodes.push([body.time, clearOf(body)]),
    );
    return known;
  };
  const risen = (time: number) => {
    paced().reach(time);
    const next = nodes.findIndex(([at]) => at >= time);
    if (next <= 0) {
      return nodes[next === 0 ? 0 : nodes.length - 1]?.[1] ?? 1;
    }
    const [[from, low], [to, high]] = [nodes[next - 1], nodes[next]];
    return low + ((high - low) * (time - from)) / (to - from);
  };
  return {
    risen,
    warmed: (at) => {
      const known = handed.get(at);
      if (known !== undefined) {
        return known;
      }
      const body = paced().stood(at);
      const stood = warmedFrom(body, widthAt(wholeOf(body)));
      handed.set(at, stood);
      return stood;
    },
  };
}

export function partingOf(
  history: History,
  cradle: Cradle,
  physics: Physics,
  age: number,
): Partial<Pick<Physics, "parting" | "heats" | "day">> {
  const { iron, rock, ice } = physics;
  const make = { iron, rock, ice };
  const widthAt = widthsOf(make);
  const body = hotOf(growingIn(history, cradle, make), age, widthAt);
  const parting = partingIn(body);
  return {
    ...(parting === null
      ? {}
      : { parting, day: Math.max(physics.day, quickestOf({ ...physics, parting })) }),
    ...(age < history.since && !wrapped(physics)
      ? { heats: heatsIn(body, widthAt(wholeOf(body))) }
      : {}),
  };
}
