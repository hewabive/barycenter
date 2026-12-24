import {
  type Body,
  createRandom,
  type Fall,
  fallOf,
  fieldOf,
  SUN_GLOW,
  seenGlow,
  starborn,
} from "@barycenter/nature";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  type Color,
  Mesh,
  ShaderMaterial,
  Vector3,
  Vector4,
} from "three";
import { balanced, lightOf } from "./looks.ts";
import { FALL_FRAGMENT, FALL_VERTEX } from "./shaders.ts";
import { lineLight } from "./spectra.ts";

const PATH_STEPS = 28;
const AROUND = 24;
const LEAN_MOST = (70 * Math.PI) / 180;
export const HELD_OFF = 1.15;
const LINES: [color: number, power: number, height: number][] = [
  [656.3, 1.13, 1.74],
  [486.1, 1.14, 2.59],
  [434, 1.11, 2.69],
  [410.2, 1.07, 2.64],
];

export interface Falling {
  fall: Fall;
  axis: Vector3;
  path: Vector3[] | null;
}

export function fieldAxis(lean: number, toward: number): Vector3 {
  return new Vector3(
    Math.sin(lean) * Math.cos(toward),
    Math.cos(lean),
    Math.sin(lean) * Math.sin(toward),
  );
}

export function fallPath(hole: number, lean: number, toward: number): Vector3[] {
  const axis = fieldAxis(lean, toward);
  const start = new Vector3(Math.cos(toward), 0, Math.sin(toward));
  const from = Math.PI / 2 - lean;
  const across = start.clone().addScaledVector(axis, -Math.cos(from)).divideScalar(Math.sin(from));
  const shell = hole / Math.sin(from) ** 2;
  const foot = Math.asin(Math.sqrt(1 / shell));
  return Array.from({ length: PATH_STEPS + 1 }, (_, step) => {
    const angle = from + ((foot - from) * step) / PATH_STEPS;
    const far = shell * Math.sin(angle) ** 2;
    return axis
      .clone()
      .multiplyScalar(far * Math.cos(angle))
      .addScaledVector(across, far * Math.sin(angle));
  });
}

export const leaningOf = (star: Body, tilt: number) => ({
  lean: Math.min(tilt, LEAN_MOST),
  toward: 2 * Math.PI * createRandom(star.seed + 389).next(),
});

export function fallingOf(star: Body, bodies: Body[]): Falling | null {
  const { physics } = star;
  const fall = starborn(physics) ? fallOf(star, bodies) : null;
  if (fall === null) {
    return null;
  }
  const field = fieldOf(physics, null);
  const hole = fall.edge / physics.radius;
  if (field === null || hole < HELD_OFF) {
    return { fall, axis: new Vector3(0, 1, 0), path: null };
  }
  const { lean, toward } = leaningOf(star, field.tilt);
  return { fall, axis: fieldAxis(lean, toward), path: fallPath(hole, lean, toward) };
}

export function landingOf({ fall, path }: Falling): { place: Vector4; light: Color } {
  const light = balanced(lightOf(fall.heat)).multiplyScalar(seenGlow(fall.heat) / Math.PI);
  if (path === null) {
    return { place: new Vector4(0, 0, 0, fall.spots), light };
  }
  const foot = path[path.length - 1].clone().normalize();
  return { place: new Vector4(foot.x, foot.y, foot.z, 1 - fall.spots), light };
}

export function girthsOf({ fall, axis, path }: Falling): number[] {
  const strength = (point: Vector3) => {
    const far = point.length();
    return Math.sqrt(1 + 3 * (point.dot(axis) / far) ** 2) / far ** 3;
  };
  if (path === null) {
    return [];
  }
  const foot = path[path.length - 1];
  const wide = Math.sin(Math.acos(1 - fall.spots));
  return path.map((point) => wide * Math.sqrt(strength(foot) / strength(point)));
}

export const linesOf = (fallen: number): [color: number, light: number][] =>
  LINES.map(([color, power, height]) => [
    color,
    SUN_GLOW * 10 ** ((Math.log10(fallen / SUN_GLOW) - height) / power),
  ]);

export function streamLight(falling: Falling, radius: number): number[] {
  const { fall, path } = falling;
  const girths = girthsOf(falling);
  const skin = (path ?? []).reduce((sum, point, at) => {
    const next = path?.[at + 1];
    return next === undefined
      ? sum
      : sum + Math.PI * (girths[at] + girths[at + 1]) * point.distanceTo(next);
  }, 0);
  return skin === 0
    ? [0, 0, 0]
    : lineLight(linesOf(fall.light)).map((part) => part / (Math.PI * 2 * skin * radius ** 2));
}

export function createFalls(falling: Falling, radius: number): Mesh | null {
  const { path } = falling;
  if (path === null) {
    return null;
  }
  const girths = girthsOf(falling);
  const places: number[] = [];
  const faces: number[] = [];
  const corners: number[] = [];
  const ahead = new Vector3();
  const aside = new Vector3().crossVectors(path[0], path[path.length - 1]).normalize();
  const upward = new Vector3();
  const spot = new Vector3();
  for (const side of [1, -1]) {
    const first = places.length / 3;
    path.forEach((point, at) => {
      ahead.copy(path[at + 1] ?? point).sub(path[at - 1] ?? point);
      upward.crossVectors(ahead, aside).normalize();
      for (let turn = 0; turn < AROUND; turn++) {
        const angle = (2 * Math.PI * turn) / AROUND;
        spot.copy(aside).multiplyScalar(Math.cos(angle)).addScaledVector(upward, Math.sin(angle));
        faces.push(side * spot.x, side * spot.y, side * spot.z);
        spot.multiplyScalar(girths[at]).add(point);
        places.push(side * spot.x, side * spot.y, side * spot.z);
        if (at > 0) {
          const [here, next] = [turn, (turn + 1) % AROUND].map((one) => first + at * AROUND + one);
          const [low, beyond] = [here - AROUND, next - AROUND];
          corners.push(
            ...(side < 0
              ? [low, here, beyond, beyond, here, next]
              : [low, beyond, here, beyond, next, here]),
          );
        }
      }
    });
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(places), 3));
  geometry.setAttribute("normal", new BufferAttribute(new Float32Array(faces), 3));
  geometry.setIndex(corners);
  const mesh = new Mesh(
    geometry,
    new ShaderMaterial({
      vertexShader: FALL_VERTEX,
      fragmentShader: FALL_FRAGMENT,
      uniforms: { tint: { value: new Vector3(...streamLight(falling, radius)) } },
      blending: AdditiveBlending,
      premultipliedAlpha: true,
      transparent: true,
      depthWrite: false,
    }),
  );
  mesh.frustumCulled = false;
  mesh.visible = false;
  return mesh;
}
