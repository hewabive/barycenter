import { MathUtils, type Vector3 } from "three";

const HOP_TIME = [1, 0.35];
const HOP_FRAMED = 0.8;
const HOP_STEPS = 64;
const LIT_TURN = Math.PI / 3;
const LIFT_SHARE = 0.57;

export interface Hop {
  time: number;
  distance(share: number): number;
  gone(share: number): number;
}

export interface Aim {
  turn: number;
  lift: number;
}

export function eased(share: number): number {
  return share * share * (3 - 2 * share);
}

export function hopOf(from: number, to: number, gap: number, slope: number): Hop {
  const [low, rise] = [Math.log(from), Math.log(to) - Math.log(from)];
  const both = Math.log(Math.max(from, to, gap / (2 * HOP_FRAMED * slope)));
  const over = both - low - rise / 2;
  const arch = (over + Math.sqrt(Math.max(0, over ** 2 - rise ** 2 / 4))) / 2;
  const height = (part: number) => low + rise * part + 4 * arch * part * (1 - part);
  const swept = (start: number, end: number) => {
    const step = (end - start) / HOP_STEPS;
    let sum = 0;
    for (let index = 0; index <= HOP_STEPS; index++) {
      const weight = index === 0 || index === HOP_STEPS ? 1 : index % 2 === 0 ? 2 : 4;
      sum += weight * Math.exp(height(start + index * step) - both);
    }
    return (sum * step) / 3;
  };
  const half = [swept(0, 0.5), swept(0.5, 1)];
  const whole = half[0] + half[1];
  const [least, more] = HOP_TIME;
  return {
    time: least + more * Math.log(1 + 2 * both - 2 * low - rise),
    distance: (share) => Math.exp(height(eased(share))),
    gone(share) {
      const part = eased(share);
      return part <= 0.5 ? swept(0, part) / whole : 1 - swept(part, 1) / whole;
    },
  };
}

export function asideOf(apart: number, distance: number, clear: number): number {
  const over = Math.sqrt(Math.max(0, apart ** 2 - clear ** 2));
  if (distance >= over) {
    return Math.asin(Math.min(1, clear / apart));
  }
  const cosine = (apart ** 2 + distance ** 2 - clear ** 2) / (2 * apart * distance);
  return cosine < 1 ? Math.acos(cosine) : 0;
}

export function aimOf(way: Vector3): Aim {
  return { turn: Math.atan2(way.x, way.z), lift: Math.asin(MathUtils.clamp(way.y, -1, 1)) };
}

export function wayOf(aim: Aim, into: Vector3): Vector3 {
  const level = Math.cos(aim.lift);
  return into.set(level * Math.sin(aim.turn), Math.sin(aim.lift), level * Math.cos(aim.turn));
}

export function turnTo(from: number, to: number): number {
  return MathUtils.euclideanModulo(to - from + Math.PI, 2 * Math.PI) - Math.PI;
}

export function between(from: Aim, to: Aim, share: number): Aim {
  return {
    turn: from.turn + turnTo(from.turn, to.turn) * share,
    lift: from.lift + (to.lift - from.lift) * share,
  };
}

export function litSide(from: Aim, light: Aim, aside: number, most = LIT_TURN): Aim {
  const steep = LIFT_SHARE * most;
  const lift = MathUtils.clamp(from.lift, light.lift - steep, light.lift + steep);
  const level = Math.max(Math.cos(lift) * Math.cos(light.lift), 1e-6);
  const turnedBy = (angle: number) =>
    Math.acos(
      MathUtils.clamp((Math.cos(angle) - Math.sin(lift) * Math.sin(light.lift)) / level, -1, 1),
    );
  const off = turnTo(light.turn, from.turn);
  const kept = MathUtils.clamp(Math.abs(off), turnedBy(aside), turnedBy(Math.max(aside, most)));
  return { turn: light.turn + Math.sign(off || 1) * kept, lift };
}

export function passOver(at: Vector3, ball: Vector3, clear: number): Vector3 {
  const across = Math.hypot(at.x - ball.x, at.z - ball.z);
  const up = at.y - ball.y;
  if (Math.hypot(across, up) < clear) {
    at.y = ball.y + (up < 0 ? -1 : 1) * Math.sqrt(clear ** 2 - across ** 2);
  }
  return at;
}
