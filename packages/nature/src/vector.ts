import * as Real from "./real.ts";
import type { Vector } from "./types.ts";

export function subtract(left: Vector, right: Vector): Vector {
  return { x: left.x - right.x, y: left.y - right.y, z: left.z - right.z };
}

export function add(...vectors: Vector[]): Vector {
  return vectors.reduce((sum, { x, y, z }) => ({ x: sum.x + x, y: sum.y + y, z: sum.z + z }));
}

export function scale(vector: Vector, by: number): Vector {
  return { x: by * vector.x, y: by * vector.y, z: by * vector.z };
}

export function dot(left: Vector, right: Vector): number {
  return left.x * right.x + left.y * right.y + left.z * right.z;
}

export function cross(left: Vector, right: Vector): Vector {
  return {
    x: left.y * right.z - left.z * right.y,
    y: left.z * right.x - left.x * right.z,
    z: left.x * right.y - left.y * right.x,
  };
}

export function lengthOf(vector: Vector): number {
  return Math.sqrt(dot(vector, vector));
}

export function normalize(vector: Vector): Vector {
  const length = lengthOf(vector);
  if (length === 0) {
    return { x: 1, y: 0, z: 0 };
  }
  return { x: vector.x / length, y: vector.y / length, z: vector.z / length };
}

export function angleBetween(left: Vector, right: Vector): number {
  return Real.acos(Math.max(-1, Math.min(1, dot(left, right))));
}

export function slerp(from: Vector, to: Vector, share: number): Vector {
  const angle = angleBetween(from, to);
  const sine = Real.sin(angle);
  if (sine < 1e-6) {
    return from;
  }
  const near = Real.sin((1 - share) * angle) / sine;
  const far = Real.sin(share * angle) / sine;
  return {
    x: from.x * near + to.x * far,
    y: from.y * near + to.y * far,
    z: from.z * near + to.z * far,
  };
}
