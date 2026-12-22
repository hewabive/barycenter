import { lifeIn, settledIn } from "./metals.ts";
import { deviateOf } from "./normal.ts";
import {
  DAY,
  fastestOf,
  type Gain,
  GRAVITY,
  SUN_HEAT,
  SUN_MASS,
  SUN_RADIUS,
  starHeat,
  turnover,
  YEAR,
} from "./physics.ts";
import * as Real from "./real.ts";
import { bracketedRoot } from "./solve.ts";
import { smooth } from "./spans.ts";
import { withinOf } from "./stars.ts";

const SUN_PACE = 2.67e-6;
const STARTS = { swift: 0.82, middle: 4.76, slow: 13.4, deviate: 1.645 };
const LUCK_LEAST = 1e-6;
const LET_GO = { time: 13.5, power: -0.5, most: 15 };
export const WALKED = [1.25, 1.35];
export const CORED = [0.35, 0.4];
const CORELESS = 2.25;
const STIRRED_TURNS = [2.33, 1.5, 0.31, 0.5];
const STIRRED_LEAST = 0.08;
const GRIP = { scale: 11, reach: 1.3, fleeing: 0.0506, power: 0.2177 };
const DIPOLE = { field: 1.35, fall: 1.32 };
const LOSS = { rate: 1.4e-14, wide: 2, heavy: 0.649, fall: 1.76 };
const FULL_ROSSBY = 0.0605 / 0.97;
const QUICK = { from: 0.1, scale: 0.93, limit: 1.01, fall: -0.43, rise: 0.31, steep: 7.5 };
const TIED = { time: 565, mass: 0.6, light: -1.83, heavy: -5.72, start: 3.79, quick: -0.5 };
const FIRST = 1e5;
const PACES = { early: 1e6, coarse: 1.12, fine: 1.04, share: 50 };
const CLOSE = 0.3;
const BARELY = 1e-3;
const WHOLE = { wrap: 0.97, floor: 0.05 };
const LAYER = { top: 0.9995, floor: 0.02, wrap: 0.999, steps: 60, close: 1e-7, span: [1e-3, 1e4] };
const COURSES_KEPT = 64;
const WALKS_KEPT = 256;

interface Frame {
  at: number;
  radius: number;
  turnover: number;
  shell: number;
  core: number;
  split: boolean;
  inner: number;
  floor: number;
  most: number;
  grip: number;
  escape: number;
}

interface Stand {
  at: number;
  shell: number;
  core: number;
}

export interface Spread {
  swift: number;
  middle: number;
  slow: number;
  deviate: number;
}

export function drawnFrom({ swift, middle, slow, deviate }: Spread, luck: number): number {
  const off = deviateOf(Math.max(LUCK_LEAST, Math.min(1 - LUCK_LEAST, luck))) / deviate;
  return middle * Real.pow(off > 0 ? slow / middle : middle / swift, off);
}

export function startOf(luck: number): number {
  return (2 * Math.PI) / (DAY * drawnFrom(STARTS, luck));
}

export function letGoOf(luck: number): number {
  const { time, power, most } = LET_GO;
  return 1e6 * YEAR * Math.min(most, time * Real.pow(startOf(luck) / SUN_PACE, power));
}

export function walkedShare(mass: number): number {
  const [last, past] = WALKED;
  return 1 - smooth(last, past, mass / SUN_MASS);
}

export function stirredTurn(mass: number): number {
  const [base, slope, bend, most] = STIRRED_TURNS;
  const suns = Math.max(STIRRED_LEAST, mass / SUN_MASS);
  return suns > most ? 0 : DAY * Real.pow(10, base - slope * suns + bend * Real.pow(suns, 2));
}

function layerOf(wrap: number, floor: number): { turning: number; crossing: number } {
  const { top, steps, close, span } = LAYER;
  const lowest = Math.max(floor, LAYER.floor);
  const goal = 1 - Math.min(wrap, LAYER.wrap);
  const width = (top - lowest) / steps;
  const pass = (loose: number, told: boolean) => {
    const pull = 1 / (2.5 * loose);
    let [at, mass, turning, crossing] = [top, 1, 0, 0];
    let warmth = (1 / top - 1) * pull;
    for (let step = 0; step < steps && mass > 0; step++) {
      const middle = at - width / 2;
      const within = warmth + ((pull * mass) / (at * at)) * (width / 2);
      const dense = within * Math.sqrt(within);
      const part = 3 * middle * middle * dense * width;
      if (told) {
        turning += (2 / 3) * middle * middle * part;
        crossing += Real.cbrt(middle * middle * dense) * width;
      }
      warmth += ((pull * (mass - part / 2)) / (middle * middle)) * width;
      mass -= part;
      at -= width;
    }
    return { mass, turning, crossing };
  };
  const [low, high] = span.map(Real.log);
  let [before, was] = [Number.NaN, Number.NaN];
  const { value: loose } = bracketedRoot(
    (at) => goal - pass(Real.exp(at), false).mass,
    low,
    high,
    close,
    null,
    {
      step: (at, value) => {
        const next = at - (value * (at - before)) / (value - was);
        [before, was] = [at, value];
        return next;
      },
    },
  );
  return pass(Real.exp(loose), true);
}

interface Wind {
  turn: number;
  more: number;
}

interface Course {
  main: number;
  stirring: number;
  wind: Wind;
  frame: (index: number) => Frame;
  indexOf: (at: number) => number;
}

const courses = new Map<string, Course>();

function courseOf(born: number, metals: number): Course {
  const key = `${born} ${metals}`;
  const known = courses.get(key);
  if (known !== undefined) {
    return known;
  }
  const made = courseFor(born, metals);
  if (courses.size >= COURSES_KEPT) {
    courses.clear();
  }
  courses.set(key, made);
  return made;
}

function courseFor(born: number, metals: number): Course {
  const { dawn, main } = settledIn(born, metals);
  const suns = born / SUN_MASS;
  const insideAt = (at: number) => {
    const { radius, glow } = lifeIn(born, metals, at);
    const within = withinOf({ mass: born, radius, glow, age: at, metals });
    const { wrap, floor, turning } = within ?? { wrap: 1, floor: 0, turning: 0 };
    const size = born * Real.pow(radius, 2);
    const layer = floor < LAYER.top ? layerOf(wrap, floor) : { turning: 0, crossing: 0 };
    return {
      radius,
      wrap,
      floor,
      whole: turning * size,
      shell: layer.turning * size,
      heat: starHeat(glow, radius),
      crossing: layer.crossing * Real.cbrt(size / glow),
    };
  };
  const settled = insideAt(dawn);
  const [last] = WALKED;
  const stirring =
    suns > last
      ? courseOf(last * SUN_MASS, metals).stirring
      : turnover(settled.heat) / settled.crossing;
  const { scale, reach, fleeing, power } = GRIP;
  const held =
    1e-7 *
    scale *
    Real.pow(reach, 2) *
    Real.pow(DIPOLE.field, 4 * power) *
    Real.pow(((LOSS.rate * SUN_MASS * 1e3) / YEAR) * Real.pow(suns, LOSS.heavy), 1 - 2 * power);
  const madeAt = (at: number): Frame => {
    const { radius, wrap, floor, whole, shell, heat, crossing } = insideAt(at);
    const solid = wrap > WHOLE.wrap || floor <= WHOLE.floor;
    const own = solid ? whole : Math.min(whole, shell);
    return {
      at,
      radius,
      turnover: Math.max(at < dawn ? stirring * crossing : 0, turnover(heat)),
      shell: own,
      core: whole - own,
      split: whole - own > BARELY * own,
      inner: solid ? 0 : (1 - wrap) * born,
      floor: floor * radius,
      most: fastestOf(born, radius),
      grip:
        held *
        Real.pow(radius / SUN_RADIUS, LOSS.wide * (1 - 2 * power)) *
        Real.pow(100 * radius, 4 * power + 2),
      escape: (Real.pow(fleeing * 100, 2) * 2 * GRAVITY * born) / radius,
    };
  };
  const [from, to] = CORED;
  const wind = {
    turn: stirredTurn(born),
    more: CORELESS + (1 - CORELESS) * smooth(from, to, suns),
  };
  const { early, coarse, fine, share } = PACES;
  const times = [FIRST * YEAR];
  const timeOf = (index: number) => {
    for (let next = times.length; next <= index; next++) {
      const last = times[next - 1];
      const near = last >= early * YEAR && last < 2 * dawn;
      times.push(Math.min(main, last * (near ? fine : coarse), last + main / share));
    }
    return times[index];
  };
  const frames: Frame[] = [];
  return {
    main,
    stirring,
    wind,
    frame: (index) => {
      for (let next = frames.length; next <= index; next++) {
        frames.push(madeAt(timeOf(next)));
      }
      return frames[index];
    },
    indexOf: (at) => {
      let high = times.length - 1;
      while (timeOf(high) <= at && times[high] < main) {
        high += 1;
      }
      let low = 0;
      while (high - low > 1) {
        const middle = (low + high) >> 1;
        [low, high] = times[middle] <= at ? [middle, high] : [low, middle];
      }
      return low;
    },
  };
}

function framedAt(from: Frame, to: Frame, at: number): Frame {
  const span = to.at - from.at;
  const part = span > 0 ? Math.max(0, Math.min(1, (at - from.at) / span)) : 1;
  const mix = (left: number, right: number) => left + (right - left) * part;
  return {
    at,
    radius: mix(from.radius, to.radius),
    turnover: mix(from.turnover, to.turnover),
    shell: mix(from.shell, to.shell),
    core: mix(from.core, to.core),
    split: from.split && to.split,
    inner: mix(from.inner, to.inner),
    floor: mix(from.floor, to.floor),
    most: mix(from.most, to.most),
    grip: mix(from.grip, to.grip),
    escape: mix(from.escape, to.escape),
  };
}

function dragOf(frame: Frame, { turn, more }: Wind, pace: number): number {
  const { fall } = DIPOLE;
  const { power } = GRIP;
  const { from, scale, limit, rise, steep } = QUICK;
  const own = (2 * Math.PI) / (pace * Math.max(frame.turnover, turn));
  const sunny = (2 * Math.PI) / (SUN_PACE * turnover(SUN_HEAT));
  const rossby = Math.max(FULL_ROSSBY, own / sunny);
  if (rossby > 1) {
    return 0;
  }
  const near = pace / frame.most;
  const flung =
    near <= from
      ? 1
      : scale *
        Real.pow(limit - Math.min(near, 1), QUICK.fall) *
        Real.exp(rise * Real.pow(near, steep));
  return (
    ((rossby > FULL_ROSSBY ? more : 1) *
      frame.grip *
      Real.pow(rossby, -4 * power * fall - (1 - 2 * power) * LOSS.fall) *
      Real.pow(flung, 1 - 2 * power)) /
    Real.pow(frame.escape + Real.pow(100 * frame.radius * pace, 2), power)
  );
}

function tieOf(suns: number, start: number): number {
  const { time, mass, light, heavy, quick } = TIED;
  const slow = time * Real.pow(suns / mass, suns < mass ? light : heavy);
  return 1e6 * YEAR * slow * Math.min(1, Real.pow(start / (SUN_PACE * TIED.start), quick));
}

interface Walk {
  stands: Stand[];
  read: (at: number) => number;
}

const walks = new Map<string, Walk>();

function walkFor(born: number, metals: number, start: number, freed: number, gains: Gain[]): Walk {
  const course = courseOf(born, metals);
  const tie = tieOf(born / SUN_MASS, start);
  const taken = gains.filter(({ at }) => at > freed).sort((left, right) => left.at - right.at);
  const first = course.frame(0);
  const begun = Math.min(start, first.most);
  const stands: Stand[] = [{ at: first.at, shell: begun, core: begun }];

  const drift = (stand: Stand, from: Frame, to: Frame, until: number) => {
    const held = until <= freed;
    const growth = to.at > from.at ? (to.inner - from.inner) / (to.at - from.at) : 0;
    const slopesAt = (frame: Frame, shell: number, core: number) => {
      const drag = held ? 0 : dragOf(frame, course.wind, shell);
      if (!frame.split) {
        return { shell: -drag * shell, core: 0, rate: drag / (frame.shell + frame.core) };
      }
      const bond = (frame.shell * frame.core) / (frame.shell + frame.core) / tie;
      const lever = (2 / 3) * Real.pow(frame.floor, 2) * growth;
      const given = bond * (core - shell) - lever * (growth > 0 ? shell : core);
      const rate = (drag + bond) / frame.shell + bond / frame.core;
      return { shell: given - drag * shell, core: -given, rate };
    };
    const pacesIn = (frame: Frame, outer: number, inner: number): [number, number] => {
      const { split } = frame;
      const free = split ? outer / frame.shell : (outer + inner) / (frame.shell + frame.core);
      const shell = Math.min(held ? start : free, frame.most);
      return [shell, split ? Math.min(inner / frame.core, frame.most) : shell];
    };
    let here = framedAt(from, to, stand.at);
    while (stand.at < until) {
      const outer = here.shell * stand.shell;
      const inner = here.core * stand.core;
      const first = slopesAt(here, stand.shell, stand.core);
      const step = Math.min(until - stand.at, CLOSE / first.rate);
      const last = stand.at + step >= until;
      const middle = framedAt(from, to, stand.at + step / 2);
      here = framedAt(from, to, last ? until : stand.at + step);
      const pushed = (frame: Frame, span: number, slopes: { shell: number; core: number }) =>
        pacesIn(frame, outer + span * slopes.shell, inner + span * slopes.core);
      const second = slopesAt(middle, ...pushed(middle, step / 2, first));
      const third = slopesAt(middle, ...pushed(middle, step / 2, second));
      const fourth = slopesAt(here, ...pushed(here, step, third));
      [stand.shell, stand.core] = pushed(here, step / 6, {
        shell: first.shell + 2 * (second.shell + third.shell) + fourth.shell,
        core: first.core + 2 * (second.core + third.core) + fourth.core,
      });
      stand.at = here.at;
    }
  };
  const advance = (stand: Stand, index: number, until: number) => {
    const [from, to] = [course.frame(index), course.frame(index + 1)];
    const reach = (at: number) => drift(stand, from, to, at);
    if (freed > stand.at && freed < until) {
      reach(freed);
    }
    for (const { at, spin } of taken) {
      if (at > stand.at && at <= until) {
        reach(at);
        const frame = framedAt(from, to, at);
        const { split } = frame;
        const pace = stand.shell + spin / (split ? frame.shell : frame.shell + frame.core);
        stand.shell = Math.min(pace, frame.most);
        stand.core = split ? stand.core : stand.shell;
      }
    }
    reach(until);
  };
  return {
    stands,
    read: (age) => {
      const at = Math.min(age, course.main);
      if (at <= first.at) {
        return begun;
      }
      const index = course.indexOf(at);
      for (let next = stands.length; next <= index; next++) {
        const stand = { ...stands[next - 1] };
        advance(stand, next - 1, course.frame(next).at);
        stands.push(stand);
      }
      const stand = { ...stands[index] };
      advance(stand, index, at);
      return stand.shell;
    },
  };
}

export function walkedDay(
  born: number,
  metals: number,
  luck: number,
  freed: number,
  gains: Gain[],
  at: number,
): number {
  const told = gains.map((gain) => `${gain.at}:${gain.spin}`).join(" ");
  const key = `${born} ${metals} ${luck} ${freed} ${told}`;
  let walk = walks.get(key);
  if (walk === undefined) {
    walk = walkFor(born, metals, startOf(luck), freed, gains);
    if (walks.size >= WALKS_KEPT) {
      walks.clear();
    }
    walks.set(key, walk);
  }
  return (2 * Math.PI) / walk.read(at);
}

export interface Stirred {
  mass: number;
  heat: number;
  age?: number | undefined;
  metals?: number | undefined;
}

export function stirringOf(star: Stirred): number {
  const { mass, heat, age, metals = 0 } = star;
  if (age === undefined || age >= settledIn(mass, metals).dawn) {
    return turnover(heat);
  }
  const course = courseOf(mass, metals);
  const index = course.indexOf(age);
  return framedAt(course.frame(index), course.frame(index + 1), age).turnover;
}
