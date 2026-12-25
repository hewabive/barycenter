import {
  type BufferGeometry,
  DepthTexture,
  HalfFloatType,
  LinearFilter,
  Matrix3,
  Matrix4,
  type Mesh,
  type Object3D,
  type PerspectiveCamera,
  ShaderMaterial,
  Vector2,
  Vector3,
  type Vector4,
  type WebGLRenderer,
  WebGLRenderTarget,
} from "three";
import { frameOver } from "./belts.ts";
import { LAID_FRAGMENT } from "./shaders.ts";

const SIDES = [1, 1.5, 2, 3, 4];
const SPARE = 2;

export type Gas = Mesh<BufferGeometry, ShaderMaterial>;

interface Part {
  mesh: Gas;
  whole: ShaderMaterial;
  laid: ShaderMaterial;
  target: WebGLRenderTarget;
  room: Room;
}

export interface Room {
  cells: number;
  still: number;
  ball: number;
}

export interface Smoke {
  wholes: ShaderMaterial[];
  enroll(mesh: Gas, room: Room): void;
  draw(camera: PerspectiveCamera, still: boolean, share: number): void;
  rough(): boolean;
  dispose(): void;
}

export const sideFor = (area: number, cells: number): number =>
  SIDES.find((side) => area / side ** 2 <= cells) ?? SIDES[SIDES.length - 1];

export function areaOf(frame: Vector4, size: Vector2): number {
  const wide = Math.min(1, frame.z) - Math.max(0, frame.x);
  const high = Math.min(1, frame.w) - Math.max(0, frame.y);
  return Math.max(0, wide) * Math.max(0, high) * size.x * size.y;
}

function shown(part: Object3D | null): boolean {
  return part === null || (part.visible && shown(part.parent));
}

export function createSmoke(renderer: WebGLRenderer): Smoke {
  const parts: Part[] = [];
  const size = new Vector2();
  const into = new Matrix4();
  let coarse = false;
  const lay = (
    { mesh, whole, laid, target, room }: Part,
    camera: PerspectiveCamera,
    still: boolean,
    share: number,
  ) => {
    const frame = frameOver([mesh], camera);
    const area = areaOf(frame, size);
    if (area <= 0) {
      return;
    }
    const finest = sideFor(area, room.still);
    const side = still ? finest : sideFor(area, share ** 2 * room.cells);
    coarse ||= side !== finest;
    const [wide, high] = [Math.ceil(size.x / side), Math.ceil(size.y / side)];
    target.setSize(wide, high);
    const [left, low] = [frame.x * wide, frame.y * high].map((edge) =>
      Math.max(0, Math.floor(edge) - SPARE),
    );
    target.scissorTest = true;
    target.scissor.set(
      left,
      low,
      Math.min(wide, Math.ceil(frame.z * wide) + SPARE) - left,
      Math.min(high, Math.ceil(frame.w * high) + SPARE) - low,
    );
    mesh.material = whole;
    renderer.setRenderTarget(target);
    renderer.render(mesh, camera);
    mesh.material = laid;
    const { cells: grid, rays, seen } = laid.uniforms;
    laid.uniforms.whole.value.copy(size);
    grid.value.set(wide, high);
    into.copy(mesh.matrixWorld).invert().multiply(camera.matrixWorld);
    seen.value.setFromMatrixPosition(into);
    const { elements } = camera.projectionMatrix;
    rays.value
      .setFromMatrix4(into)
      .multiply(
        new Matrix3().set(
          1 / elements[0],
          0,
          elements[8] / elements[0],
          0,
          1 / elements[5],
          elements[9] / elements[5],
          0,
          0,
          -1,
        ),
      );
  };
  return {
    wholes: [],
    enroll(mesh, room) {
      const whole = mesh.material;
      const target = new WebGLRenderTarget(1, 1, {
        type: HalfFloatType,
        minFilter: LinearFilter,
        magFilter: LinearFilter,
        depthBuffer: whole.depthWrite,
      });
      if (whole.depthWrite) {
        target.depthTexture = new DepthTexture(1, 1);
      }
      whole.defines = { ...whole.defines, SMALL: "" };
      const laid = new ShaderMaterial({
        vertexShader: whole.vertexShader,
        fragmentShader: LAID_FRAGMENT,
        defines: whole.depthWrite ? { DEEP: "" } : {},
        uniforms: {
          ...whole.uniforms,
          small: { value: target.texture },
          deeps: { value: target.depthTexture },
          whole: { value: new Vector2(1, 1) },
          cells: { value: new Vector2(1, 1) },
          rays: { value: new Matrix3() },
          seen: { value: new Vector3() },
          ball: { value: room.ball },
        },
        side: whole.side,
        transparent: true,
        premultipliedAlpha: true,
        depthWrite: whole.depthWrite,
      });
      mesh.material = laid;
      this.wholes.push(whole);
      parts.push({ mesh, whole, laid, target, room });
    },
    draw(camera, still, share) {
      coarse = false;
      const drawn = parts.filter(({ mesh }) => shown(mesh));
      if (drawn.length === 0) {
        return;
      }
      const alpha = renderer.getClearAlpha();
      renderer.getDrawingBufferSize(size);
      renderer.setClearAlpha(0);
      for (const part of drawn) {
        lay(part, camera, still, share);
      }
      renderer.setRenderTarget(null);
      renderer.setClearAlpha(alpha);
    },
    rough: () => coarse,
    dispose() {
      for (const { whole, laid, target } of parts.splice(0)) {
        whole.dispose();
        laid.dispose();
        target.depthTexture?.dispose();
        target.dispose();
      }
    },
  };
}
