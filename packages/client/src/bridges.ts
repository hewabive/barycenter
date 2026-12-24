import { type Disk, GRAVITY } from "@barycenter/nature";
import {
  type Color,
  CustomBlending,
  DoubleSide,
  Mesh,
  OneFactor,
  OneMinusSrcAlphaFactor,
  ShaderMaterial,
  Vector3,
  type Vector4,
} from "three";
import {
  CROSSING_LEAD,
  CROSSING_WIDE,
  cloak,
  cloaked,
  crossingRibbon,
  type Shroud,
} from "./belts.ts";
import { BRIDGE_FRAGMENT, CROSSING_VERTEX } from "./shaders.ts";

const FALLS_AT = 0.1;
const BELL = 16 / 15;
const ROOTED = 1.15;

export function bridgeDepth(rate: number, mass: number, disk: Disk): number {
  if (disk.gas <= 0) {
    return 0;
  }
  const speed = FALLS_AT * Math.sqrt((GRAVITY * mass) / disk.inner);
  const stopped = (disk.depth * Math.PI * (disk.outer ** 2 - disk.inner ** 2)) / disk.gas;
  return (stopped * rate) / (speed * BELL * CROSSING_WIDE * disk.inner);
}

export interface Bridge {
  mesh: Mesh;
  cavity: Vector3;
  star: Vector3;
}

export function createBridge(
  edge: number,
  landing: number,
  depth: number,
  ring: { shroud: Shroud; blockers: Vector4[]; shines: Color[] },
): Bridge {
  const uniforms = {
    ...cloaked(),
    star: { value: new Vector3() },
    bend: { value: new Vector3(ROOTED * edge, landing, CROSSING_LEAD) },
    cavity: { value: new Vector3(0, 1, 0) },
    wide: { value: CROSSING_WIDE * edge },
    depth: { value: depth },
    blockers: { value: ring.blockers },
    shines: { value: ring.shines },
  };
  cloak(uniforms, ring.shroud);
  const mesh = new Mesh(
    crossingRibbon(),
    new ShaderMaterial({
      vertexShader: CROSSING_VERTEX,
      fragmentShader: BRIDGE_FRAGMENT,
      uniforms,
      transparent: true,
      blending: CustomBlending,
      blendSrc: OneFactor,
      blendDst: OneMinusSrcAlphaFactor,
      depthWrite: false,
      side: DoubleSide,
    }),
  );
  mesh.frustumCulled = false;
  mesh.visible = false;
  return { mesh, cavity: uniforms.cavity.value, star: uniforms.star.value };
}
