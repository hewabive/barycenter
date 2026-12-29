import type { Secular } from "./encounters.ts";
import { GRAVITY } from "./physics.ts";
import * as Real from "./real.ts";
import { provenApart } from "./scattering.ts";

export interface Lone {
  mass: number;
  orbit: number;
  stretch: number;
  tilt: number;
}

export interface Nearing {
  nearest: number;
  cycle: number;
  chances: number[];
}

const PHASES = 32;
const PLACES = 96;
const STRETCH_LAST = 0.95;
const EDGE = 0.5;
const FARTHER = { first: -0.25, slope: 1.19, spread: 1.22 };

export function staysClear(low: Lone, high: Lone, star: number): boolean {
  const [first, second] = [low.mass / star, high.mass / star];
  const far = high.orbit / low.orbit;
  const [within, whole] = [1 + first, 1 + first + second];
  const energy = -first / 2 - (second * within) / (2 * far);
  const spinOf = (share: number, orbit: number, stretch: number) =>
    share * Math.sqrt(orbit * (1 - stretch * stretch));
  const [one, two] = [
    spinOf(first / Math.sqrt(within), 1, low.stretch),
    spinOf((second * within) / Math.sqrt(whole), far, high.stretch),
  ];
  const spin = one * one + two * two + 2 * one * two * Real.cos(low.tilt + high.tilt);
  return provenApart(first, second, energy, spin);
}

function pathAt(orbit: number, x: number, y: number) {
  const stretch = Real.hypot(x, y);
  const held = stretch > STRETCH_LAST ? STRETCH_LAST / stretch : 1;
  const oval = Math.min(STRETCH_LAST, stretch);
  return { orbit, x: x * held, y: y * held, round: 1 - oval * oval };
}

function seenAt({ orbit, x, y, round }: ReturnType<typeof pathAt>, cos: number, sin: number) {
  const wide = orbit * round;
  const away = wide / (1 + x * cos + y * sin);
  const spin = Math.sqrt(wide);
  return {
    away,
    along: spin / away,
    out: (x * sin - y * cos) / spin,
    share: (away * away) / (orbit * orbit * Math.sqrt(round)),
  };
}

export function nearingOf({ orbits, masses, frequencies, modes }: Secular, star: number): Nearing {
  const mean = (orbits[0] + orbits[1]) / 2;
  const hill = Real.cbrt((masses[0] + masses[1]) / (3 * star));
  const beat = frequencies[1] - frequencies[0];
  const turns = Math.sqrt((GRAVITY * star) / (mean * mean * mean));
  let nearest = Number.POSITIVE_INFINITY;
  const chances = Array.from({ length: PHASES }, (_, phase) => {
    const angle = (Math.sign(beat) * 2 * Math.PI * phase) / PHASES;
    const [cosine, sine] = [Real.cos(angle), Real.sin(angle)];
    const [inner, outer] = orbits.map((orbit, body) => {
      const [[steadyX, steadyY], [x, y]] = [modes[0][body], modes[1][body]];
      return pathAt(orbit / mean, steadyX + x * cosine - y * sine, steadyY + x * sine + y * cosine);
    });
    let [chance, near] = [0, Number.POSITIVE_INFINITY];
    for (let place = 0; place < PLACES; place++) {
      const where = (2 * Math.PI * (place + 0.5)) / PLACES;
      const [cos, sin] = [Real.cos(where), Real.sin(where)];
      const [one, two] = [seenAt(inner, cos, sin), seenAt(outer, cos, sin)];
      const gap = Math.abs(one.away - two.away) / hill;
      const slope = (one.out / one.along + two.out / two.along) / 2;
      near = Math.min(near, gap / Math.sqrt(1 + slope * slope));
      const [across, along] = [one.out - two.out, Math.abs(one.along - two.along)];
      const speed = Math.sqrt(across * across + along * along);
      const missed = speed > 0 ? (gap * along) / speed : gap;
      const swept = Math.abs(one.along / one.away - two.along / two.away);
      chance += shareWithin(missed) * one.share * two.share * swept;
    }
    nearest = Math.min(nearest, near);
    return ((chance * shareWithin(near)) / (2 * Math.PI * PLACES)) * turns;
  });
  return { nearest, cycle: (2 * Math.PI) / Math.abs(beat), chances };
}

const shareWithin = (away: number) => Math.min(1, Math.max(0, (1 + EDGE - away) / (2 * EDGE)));

export function chancedAfter({ cycle, chances }: Nearing, goal: number): number {
  const span = cycle / chances.length;
  const whole = chances.reduce((sum, chance) => sum + chance * span, 0);
  if (!(whole > 0)) {
    return Number.POSITIVE_INFINITY;
  }
  const rounds = Math.floor(goal / whole);
  let left = goal - rounds * whole;
  let time = rounds * cycle;
  for (const chance of chances) {
    if (chance * span >= left) {
      return time + (chance > 0 ? left / chance : 0);
    }
    left -= chance * span;
    time += span;
  }
  return time;
}

export function meetsAfter(nearing: Nearing, draw: number, swing: number): number {
  const { nearest, cycle } = nearing;
  const chanced = chancedAfter(nearing, -Real.log(1 - draw));
  if (nearest <= 1) {
    return chanced;
  }
  const { first, slope, spread } = FARTHER;
  return Math.min(chanced, cycle * Real.pow(10, first + slope * (nearest - 1) + spread * swing));
}
