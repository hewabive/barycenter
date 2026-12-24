import {
  type Body,
  createRandom,
  type Fall,
  fallOf,
  fieldOf,
  SUN_GLOW,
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
import { glowOf } from "./looks.ts";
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

export interface Stream {
  axis: Vector3;
  path: Vector3[];
}

export interface Falling {
  fall: Fall;
  stream: Stream | null;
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

export function leaningOf(star: Body, tilt: number) {
  const random = createRandom(star.seed + 389);
  const toward = 2 * Math.PI * random.next();
  return { lean: Math.min(tilt, LEAN_MOST), toward, random };
}

export function fallingOf(star: Body, bodies: Body[]): Falling | null {
  const { physics } = star;
  const fall = starborn(physics) ? fallOf(star, bodies) : null;
  if (fall === null) {
    return null;
  }
  const field = fieldOf(physics, null);
  const hole = fall.edge / physics.radius;
  if (field === null || hole < HELD_OFF) {
    return { fall, stream: null };
  }
  const { lean, toward } = leaningOf(star, field.tilt);
  const stream = { axis: fieldAxis(lean, toward), path: fallPath(hole, lean, toward) };
  return { fall, stream };
}

export function landingOf({ fall, stream }: Falling): { place: Vector4; light: Color } {
  const foot = stream?.path[stream.path.length - 1].clone().normalize() ?? new Vector3();
  return { place: new Vector4(...foot.toArray(), fall.spots), light: glowOf(fall.heat) };
}

export function girthsOf({ spots }: Fall, { axis, path }: Stream): number[] {
  const strength = (point: Vector3) => {
    const far = point.length();
    return Math.sqrt(1 + 3 * (point.dot(axis) / far) ** 2) / far ** 3;
  };
  const foot = path[path.length - 1];
  const wide = Math.sin(Math.acos(1 - spots));
  return path.map((point) => wide * Math.sqrt(strength(foot) / strength(point)));
}

export const linesOf = (fallen: number): [color: number, light: number][] =>
  LINES.map(([color, power, height]) => [
    color,
    SUN_GLOW * 10 ** ((Math.log10(fallen / SUN_GLOW) - height) / power),
  ]);

export function streamLight(fall: Fall, stream: Stream, radius: number): number[] {
  const girths = girthsOf(fall, stream);
  const skin = stream.path.slice(1).reduce((sum, point, at) => {
    const far = point.distanceTo(stream.path[at]);
    return sum + Math.PI * (girths[at] + girths[at + 1]) * far;
  }, 0);
  return lineLight(linesOf(fall.light)).map((part) => part / (Math.PI * 2 * skin * radius ** 2));
}

export function createFalls({ fall, stream }: Falling, radius: number) {
  if (stream === null) {
    return null;
  }
  const { path } = stream;
  const girths = girthsOf(fall, stream);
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
      uniforms: { tint: { value: new Vector3(...streamLight(fall, stream, radius)) } },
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
