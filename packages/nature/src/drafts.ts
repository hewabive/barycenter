import type { Cloud } from "./cloud.ts";
import type { Fated } from "./doomed.ts";
import type { Drift, Sinker } from "./infall.ts";
import type { Star } from "./kindling.ts";
import type { LaidBy } from "./layout.ts";
import type { Lot } from "./lots.ts";
import type { Spin } from "./momentum.ts";
import type { GasDisk, Mate } from "./nebula.ts";
import type { Phase, Turn } from "./pairs.ts";
import { yearOf } from "./physics.ts";
import type { Random } from "./random.ts";
import * as Real from "./real.ts";
import type { Beacon, Chronicle, Shine } from "./record.ts";
import type { Past } from "./sites.ts";
import type { Swept } from "./swings.ts";
import type { Fate, Rider, Sprung } from "./tides.ts";
import type { Pace } from "./trail.ts";
import type { Bend, Disk, Physics, Plane, Planted, Pull, Vector } from "./types.ts";
import type { Course } from "./water.ts";

export interface Beat {
  sun: number;
  heat: number;
  sweep: number;
  season: number;
}

export interface GivenMoon {
  mass: number;
  orbit: number;
  stretch?: number;
  tip?: number;
  begun?: number;
  told?: Partial<Lot>;
  beside?: number;
}

export interface Share {
  ahead: number;
  sway: number;
  lane: number;
  chase: number;
}

export interface Draft {
  physics: Physics;
  tide: number | null;
  parent: number | null;
  tilt: number | null;
  slant: number | null;
  plane: number | null;
  lean: number | null;
  beat: Beat | null;
  shared: (Share & { with: number }) | null;
  apart: boolean;
  sprung: boolean;
  stream: Random | null;
  gone: boolean;
  absent: boolean;
  share: number;
  held: number | null;
  upright: number;
  sprout: Sprung | null;
  setting: Setting | null;
  aged: ((age: number, last: boolean) => void) | null;
  swings: ((age: number, now: number, spells: Spell[]) => void) | null;
  strew: ((age: number) => void) | null;
  sinking: Sinking | null;
  fell: number | null;
  loose: ((age: number) => void) | null;
  freed: { from: number; at: number } | null;
  aboard: ((time: number) => boolean) | null;
  pitch: number | null;
  seed?: number;
  own?: Plane;
  berth?: number;
  whole?: number;
  edge?: number;
  later?: boolean;
  left?: number;
  oval?: (time: number) => number;
  trace?: (time: number) => number | null;
  retold?: () => void;
  sided?: (beyond: boolean) => Pick<Draft, "slant" | "plane" | "lean">;
  narrowest?: (time: number) => number;
  widths?: Width[];
  rider?: Rider;
  spin?: Spin;
  pulls?: (age: number) => Pull[];
  path?: Path;
  lost?: Lost;
  stripped?: number;
  planted?: Planted;
  walked?: (() => Physics) | null;
  doom?: Fated;
}

export function onceOf(shape: () => Physics): () => Physics {
  let shaped: Physics | null = null;
  return () => {
    shaped ??= shape();
    return shaped;
  };
}

export function walkedOf({ physics, walked }: Draft): () => Physics {
  return walked ?? (() => physics);
}

export function layBody(draft: Draft, last: boolean, shape: (walks: boolean) => Physics): void {
  draft.physics = shape(last);
  draft.walked = last ? null : onceOf(() => shape(true));
}

export interface Width {
  from: number;
  radius: number;
}

export function radiusThen(widths: Width[], time: number): number {
  const next = widths.findIndex(({ from }) => from > time);
  if (next <= 0) {
    return widths[next === 0 ? 0 : widths.length - 1].radius;
  }
  const [before, after] = [widths[next - 1], widths[next]];
  const share = Real.log(time / before.from) / Real.log(after.from / before.from);
  return before.radius * Real.pow(after.radius / before.radius, share);
}

export interface Path {
  from: number;
  leaps: number[];
  at: (time: number) => Drift;
  after: (time: number) => Drift;
  laidAfter: (time: number) => Pace;
  gathered: (time: number) => number;
}

export interface Lost {
  at: number;
  fell: boolean;
  beside: Draft | null;
}

export interface Spell {
  from: number;
  start: { j: Vector; e: Vector };
  swept: Swept;
  unit: number;
  relativity: number | null;
}

export interface Bent {
  lean: number;
  turn: number;
  base: Zone["plane"];
  by: Bend;
  of: number | null;
}

export interface Sinking {
  sinker: Sinker;
  laidAt: (time: number) => Pace;
  freeAt: (time: number) => Pace;
}

export interface Now {
  physics: Physics;
  phase: Phase | null;
  young: boolean;
  weight: number;
  glow: number;
  swell: number;
  peak: number;
  alone: boolean;
  gone: boolean;
  fell: { at: number; mass: number } | null;
  kin: Now[];
}

export interface Career {
  mate: Star | null;
  phase(age: number): Phase;
  turns: Turn[];
  marks: number[];
  edges: number[];
  seat: 0 | 1;
  plain: boolean;
}

export interface Span {
  centre: Physics;
  inner: number;
  outer: number;
  before: Star | null;
  next: Star | null;
  mate: Mate | null;
}

export interface Zone {
  scattered: boolean;
  centre: Physics;
  stars: number[];
  around: number;
  inner: number;
  floor: number;
  outer: number;
  lent: number;
  beacons: Beacon[];
  dawn: number;
  plane: "system" | "equator" | number;
  last: boolean;
  sun: Star | null;
  airy: number;
  gas: GasDisk;
  shine: (time: number) => Shine;
  glow: (time: number) => number;
  marks: number[];
  cloud: Cloud;
  companion: number | null;
  lesser: boolean;
  pair: boolean;
}

export interface Ground {
  centre: Physics;
  young: boolean;
  widened: number;
  swallowed: number;
  inner: number;
  outer: number;
  lent: number;
  peak: number;
}

export interface Row {
  draft: Draft;
  kind: LaidBy;
  orbit: number;
  stretch: number;
  last: { orbit: number; stretch: number };
  settled: number;
  now: number;
  round: number;
  mass: number;
  dwarf: boolean;
  whole: number;
  rocky: boolean;
}

export interface Post {
  id: number;
  zones: Zone[];
  belts: Disk[][];
  rows: Row[][];
  doomed: Row[][];
}

export interface Setting {
  star: Physics;
  distance: number;
  lent: number;
  past: Past | null;
  course?: Course | undefined;
  record: Chronicle;
}

export const DRIFT_LEAST = 1e-3;

export function drifted(drift: Pick<Drift, "orbit" | "stretch">, from: Pace): boolean {
  return (
    Math.abs(drift.orbit / from.orbit - 1) > DRIFT_LEAST ||
    Math.abs(drift.stretch - from.stretch) > DRIFT_LEAST
  );
}

export function driftedTo(laid: number, fate: Fate | undefined): number {
  return fate === undefined || Math.abs(fate.orbit / laid - 1) < DRIFT_LEAST ? laid : fate.orbit;
}

export function paced(drafts: Draft[]): void {
  const kids: number[][] = drafts.map(() => []);
  for (const [id, draft] of drafts.entries()) {
    if (draft.parent !== null) {
      kids[draft.parent].push(id);
    }
  }
  const weights = drafts.map(() => 0);
  const weigh = (id: number): number => {
    const whole = kids[id].reduce((sum, kid) => sum + weigh(kid), drafts[id].physics.mass);
    weights[id] = drafts[id].doom === undefined ? whole : 0;
    return weights[id];
  };
  for (const [id, draft] of drafts.entries()) {
    if (draft.parent === null) {
      weigh(id);
    }
  }
  const turn = (id: number, year: number) => {
    const draft = drafts[id];
    const { physics, shared } = draft;
    const rate = year / physics.year;
    const { lock } = physics;
    draft.physics = { ...physics, year, day: lock === undefined ? physics.day : year / lock };
    draft.shared = shared === null ? null : { ...shared, chase: shared.chase * rate };
  };
  for (const [id, draft] of drafts.entries()) {
    let within = draft.physics.mass;
    const leads = kids[id]
      .filter((kid) => drafts[kid].shared === null)
      .sort((left, right) => drafts[left].physics.orbit - drafts[right].physics.orbit);
    for (const lead of leads) {
      const group = [lead, ...kids[id].filter((kid) => drafts[kid].shared?.with === lead)];
      within += group.reduce((sum, member) => sum + weights[member], 0);
      const { doom, physics } = drafts[lead];
      const year = yearOf(physics.orbit, doom === undefined ? within : within + physics.mass);
      for (const member of group) {
        turn(member, year);
      }
    }
  }
  for (const draft of drafts) {
    if (draft.held !== null) {
      draft.physics = { ...draft.physics, day: drafts[draft.held].physics.year };
    }
  }
  const seasons = new Set<Beat>();
  for (const { beat, physics } of drafts) {
    if (beat !== null && !seasons.has(beat)) {
      seasons.add(beat);
      beat.season = physics.year;
    }
  }
}
