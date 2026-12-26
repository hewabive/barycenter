import type { Cloud } from "./cloud.ts";
import type { History } from "./history.ts";
import { hotOf, widthsOf } from "./hotgrowth.ts";
import { quickestOf, wrapped } from "./interior.ts";
import {
  IRON_WARMTH,
  type Make,
  massOf,
  mixedState,
  type State,
  seaState,
  stonyState,
} from "./melts.ts";
import { type Hot, type Laid, laidOut, RUNNY, sumOver, wholeOf } from "./parting.ts";
import { RADIATION } from "./physics.ts";
import * as Real from "./real.ts";
import { FREEZING, solidsOf } from "./solids.ts";
import type { Band, Heats, Parting, Physics } from "./types.ts";

export interface Cradle {
  cloud: Cloud;
  gas: number;
  glowAt: (time: number) => number;
}

const PARTED = 1e-3;

const makes = new WeakMap<Cloud, Make[]>();

function makesOf(cloud: Cloud): Make[] {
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

export function partingOf(
  history: History,
  { cloud, gas, glowAt }: Cradle,
  physics: Physics,
  age: number,
): Partial<Pick<Physics, "parting" | "heats" | "day">> {
  const { iron, rock, ice } = physics;
  const coldAt = (orbit: number, time: number) =>
    Real.pow(glowAt(time) / (16 * Math.PI * RADIATION * orbit * orbit), 0.25);
  const growing = { line: history, gas, makes: makesOf(cloud), coldAt };
  const widthAt = widthsOf({ iron, rock, ice });
  const body = hotOf(growing, age, widthAt);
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
