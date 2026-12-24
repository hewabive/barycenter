import { type Body, lobeShape, type Sketch, starborn, YEAR } from "@barycenter/nature";
import {
  AdditiveBlending,
  BackSide,
  BufferAttribute,
  BufferGeometry,
  Color,
  IcosahedronGeometry,
  Matrix4,
  Mesh,
  type Quaternion,
  ShaderMaterial,
  Vector3,
} from "three";
import { HUSK_FRAGMENT, HUSK_VERTEX } from "./shaders.ts";

const SHAPED_FROM = 0.5;
const FULL_FROM = 0.98;
const HUSK_YEARS = 2.1e4;
const HUSK_THIN = 0.12;
const HUSK_MIGHT = 1;
const HUSK_WARM = [1, 0.3, 0.24];
const HUSK_KEEN = [0.22, 0.8, 0.66];
const HUSK_HOT = 25000;

export interface Mate {
  body: Body;
  share: number;
  apart: number;
}

export interface Molded {
  geometry: BufferGeometry;
  mean: number;
  girth: number;
  least: number;
}

export interface Husk {
  mesh: Mesh;
  dispose(): void;
}

export function mateOf(system: Sketch, body: Body): Mate | null {
  if (!starborn(body.physics) || body.lobe <= 0) {
    return null;
  }
  const inner = system.bodies
    .filter((other) => other.parent === body.id && starborn(other.physics) && other.lobe > 0)
    .sort((left, right) => left.physics.orbit - right.physics.orbit)[0];
  const outer = body.parent === null ? undefined : system.bodies[body.parent];
  const mate = inner ?? (outer !== undefined && starborn(outer.physics) ? outer : undefined);
  if (mate === undefined) {
    return null;
  }
  const apart = mate.parent === body.id ? mate.orbit : body.orbit;
  return { body: mate, share: body.physics.mass / mate.physics.mass, apart };
}

export function molded(body: Body, mate: Mate | null, ball: BufferGeometry): Molded | null {
  if (mate === null || body.lobe < SHAPED_FROM) {
    return null;
  }
  const full = body.lobe >= FULL_FROM;
  const lobe = lobeShape(mate.share, full ? 1 : body.lobe);
  const from = ball.getAttribute("position");
  const places = new Float32Array(3 * from.count);
  const leans = new Float32Array(3 * from.count);
  const known = new Map<string, number[]>();
  for (let index = 0; index < from.count; index++) {
    const [x, y, z] = [from.getX(index), from.getY(index), from.getZ(index)];
    const key = `${x.toFixed(5)},${y.toFixed(5)},${z.toFixed(5)}`;
    let made = known.get(key);
    if (made === undefined) {
      const reach = lobe.at(x, -z, y) / lobe.mean;
      const [east, north, up] = lobe.out(x, -z, y);
      made = [x * reach, y * reach, z * reach, east, up, -north];
      known.set(key, made);
    }
    places.set(made.slice(0, 3), 3 * index);
    leans.set(made.slice(3), 3 * index);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(places, 3));
  geometry.setAttribute("normal", new BufferAttribute(leans, 3));
  geometry.computeBoundingSphere();
  return {
    geometry,
    mean: lobe.mean,
    girth: full ? lobe.mean * mate.apart : body.radius,
    least: lobe.least / lobe.mean,
  };
}

export function stanceOf(from: Vector3, to: Vector3, pole: Vector3, into: Quaternion): Quaternion {
  const east = new Vector3().subVectors(to, from).normalize();
  const up = pole.clone().addScaledVector(east, -pole.dot(east)).normalize();
  const south = new Vector3().crossVectors(east, up);
  return into.setFromRotationMatrix(new Matrix4().makeBasis(east, up, south));
}

export function createHusk(body: Body): Husk | null {
  const { shell } = body;
  if (shell === null || shell.radius <= 0) {
    return null;
  }
  const age = shell.since / (HUSK_YEARS * YEAR);
  const lit = body.physics.heat >= HUSK_HOT;
  const mesh = new Mesh(
    new IcosahedronGeometry(1, 12),
    new ShaderMaterial({
      vertexShader: HUSK_VERTEX,
      fragmentShader: HUSK_FRAGMENT,
      blending: AdditiveBlending,
      transparent: true,
      depthWrite: false,
      side: BackSide,
      uniforms: {
        warm: { value: new Color(...HUSK_WARM) },
        keen: {
          value: lit ? new Color(...HUSK_KEEN) : new Color(...HUSK_WARM).multiplyScalar(0.5),
        },
        might: { value: HUSK_MIGHT * Math.max(0, 1 - age) ** 1.5 * (lit ? 1 : 0.4) },
        thin: { value: HUSK_THIN },
        salt: { value: body.seed >>> 0 },
      },
    }),
  );
  mesh.scale.setScalar(shell.radius);
  mesh.frustumCulled = false;
  return {
    mesh,
    dispose() {
      mesh.geometry.dispose();
      mesh.material.dispose();
    },
  };
}
