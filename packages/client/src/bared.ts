import { type Color, MathUtils, Vector3 } from "three";
import type { Lent } from "./bodies.ts";
import { SLIT_LIFTS, SLIT_WINGS } from "./shaders.ts";
import { lumaOf } from "./spectra.ts";

export interface Screen extends Round {
  look: { flat: number };
}

export interface Round {
  place: Vector3;
  ball: number;
}

export function lentBy<Other extends Round>(
  body: Round,
  kin: Other[],
  sent: (other: Other, toward: Vector3) => Color,
): Lent[] {
  return kin
    .map((other) => {
      const ray = other.place.clone().sub(body.place);
      const span = Math.min(1, other.ball / ray.length());
      ray.normalize();
      return { ray, span, light: sent(other, ray.clone().negate()).multiplyScalar(span ** 2) };
    })
    .sort((left, right) => brightOf(right) - brightOf(left));
}

export const brightOf = ({ light }: Lent): number => lumaOf([light.r, light.g, light.b]);

export function overcast(body: Round, star: Round, { place, ball }: Round): boolean {
  const up = star.place.clone().sub(body.place);
  const gap = up.length();
  up.divideScalar(gap);
  const to = place.clone().sub(body.place);
  const along = to.dot(up);
  const behind = Math.max(along + body.ball, 0);
  const reach = body.ball + ball + (behind * (star.ball + ball)) / Math.max(gap - along, 1e-9);
  return along > -body.ball && along < gap && to.addScaledVector(up, -along).length() < reach;
}

const HOOD = Math.PI / 18;

type Frame = { x: number; y: number };

function outsideOf(toward: Vector3, lens: Frame): number {
  const ahead = Math.max(-toward.z, 1e-6);
  const edge = new Vector3(
    MathUtils.clamp(toward.x / ahead, -lens.x, lens.x),
    MathUtils.clamp(toward.y / ahead, -lens.y, lens.y),
    -1,
  );
  return edge.angleTo(toward);
}

export const hoodOf = (toward: Vector3, wide: number, lens: Frame): number =>
  1 - MathUtils.smoothstep(outsideOf(toward, lens) - wide, 0, HOOD);

export const pastEdge = (toward: Vector3, lens: Frame): number => {
  const [across, up] = [Math.hypot(1, lens.x), Math.hypot(1, lens.y)];
  return Math.max(
    0,
    Math.asin((Math.abs(toward.x) + lens.x * toward.z) / across),
    Math.asin((Math.abs(toward.y) + lens.y * toward.z) / up),
    Math.acos(MathUtils.clamp(-toward.z, -1, 1)) - Math.atan(Math.hypot(lens.x, lens.y)),
  );
};

export const spreadOver = (toward: Vector3, lens: Frame, share: number): number =>
  (4 * lens.x * lens.y * share) / Math.PI + outsideOf(toward, lens) ** 2;

const RAYS = 256;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

const SLIT_RAYS = [-2 / 3, 0, 2 / 3];
const VEILED = 0.999;

export interface Slits {
  share: number;
  seen: number[];
}

export function slitsOf(
  toward: Vector3,
  wide: number,
  axis: Vector3,
  passing: (ray: Vector3) => number,
): Slits | null {
  const across = new Vector3().crossVectors(toward, axis);
  const rows = SLIT_LIFTS.map((lift, at) => {
    const half = SLIT_WINGS[at];
    const seen = SLIT_RAYS.reduce(
      (sum, aside) =>
        sum +
        passing(
          toward
            .clone()
            .addScaledVector(axis, lift * wide)
            .addScaledVector(across, aside * half * wide),
        ) /
          SLIT_RAYS.length,
      0,
    );
    return { half, seen };
  });
  if (rows.every(({ seen }) => seen > VEILED)) {
    return null;
  }
  const whole = rows.reduce((sum, { half }) => sum + half, 0);
  return {
    share: rows.reduce((sum, { half, seen }) => sum + half * seen, 0) / whole,
    seen: rows.map(({ seen }) => seen),
  };
}

export function unhidden<Found extends Screen>(
  eye: Vector3,
  star: Vector3,
  ball: number,
  screens: Found[],
  poleOf: (screen: Found) => Vector3,
): { share: number; toward: Vector3; cover: Found | null } {
  const toward = star.clone().sub(eye);
  const gap = toward.length();
  toward.divideScalar(gap);
  const wide = Math.min(1, ball / gap);
  const near = screens
    .map((screen) => {
      const middle = screen.place.clone().sub(eye);
      const apart = middle.length();
      const off = middle.angleTo(toward);
      const reach = Math.asin(Math.min(1, screen.ball / apart)) + Math.asin(wide);
      return { screen, middle, met: apart < gap && off < 1.1 * reach };
    })
    .filter(({ met }) => met)
    .map(({ screen, middle }) => {
      const pole = poleOf(screen).clone();
      const steep = 1 / screen.look.flat - 1;
      const rounded = (from: Vector3) => from.clone().addScaledVector(pole, steep * from.dot(pole));
      return { screen, rounded, heart: rounded(middle), ball: screen.ball, hidden: 0 };
    });
  if (near.length === 0) {
    return { share: 1, toward, cover: null };
  }
  const side = new Vector3(1, 0, 0);
  if (Math.abs(toward.x) > 0.9) {
    side.set(0, 1, 0);
  }
  side.addScaledVector(toward, -side.dot(toward)).normalize();
  const over = new Vector3().crossVectors(toward, side);
  const sum = new Vector3();
  let open = 0;
  for (let at = 0; at < RAYS; at++) {
    const out = wide * Math.sqrt((at + 0.5) / RAYS);
    const ray = toward
      .clone()
      .addScaledVector(side, out * Math.cos(at * GOLDEN))
      .addScaledVector(over, out * Math.sin(at * GOLDEN));
    const before = near.filter(({ rounded, heart, ball: reach }) => {
      const sight = rounded(ray);
      const steep = sight.lengthSq();
      const along = heart.dot(sight);
      return along > 0 && heart.lengthSq() - along ** 2 / steep <= reach ** 2;
    });
    for (const one of before) {
      one.hidden += 1;
    }
    if (before.length === 0) {
      open += 1;
      sum.add(ray);
    }
  }
  const cover = near.reduce((most, one) => (one.hidden > most.hidden ? one : most));
  return {
    share: open / RAYS,
    toward: open > 0 ? sum.normalize() : toward,
    cover: cover.hidden > 0 ? cover.screen : null,
  };
}
