import {
  AdditiveBlending,
  DoubleSide,
  HalfFloatType,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  LinearFilter,
  Mesh,
  type PerspectiveCamera,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  Vector4,
  type WebGLRenderer,
  WebGLRenderTarget,
} from "three";
import { createLens } from "./lens.ts";
import { aimOf, METER_GRID, readingOf } from "./meter.ts";
import { createPress, passOf } from "./press.ts";
import {
  BLAZE_ROOM,
  DEVELOP_FRAGMENT,
  GATHER_FRAGMENT,
  GHOST_FRAGMENT,
  GHOST_VERTEX,
  GLARE_FRAGMENT,
  SLITS,
  SPREAD_FRAGMENT,
} from "./shaders.ts";
import { createTally } from "./tally.ts";

const FLARE_PIXELS = 4;
const LEVEL_LEAST = 4;
const LEVELS_MOST = 10;
const SCATTERED = 0.045;
const SCATTER_SPAN = [Math.PI / 180 / 60, Math.PI / 3];
const PER_TURN = SCATTERED / (2 * Math.PI * Math.log(SCATTER_SPAN[1] / SCATTER_SPAN[0]));

export interface Camera {
  target: WebGLRenderTarget;
  blazes: Vector4[];
  lights: Vector3[];
  covers: Vector4[];
  bared: number[];
  veils: Vector4[];
  slits: Vector4[];
  fit(samples: number): void;
  develop(camera: PerspectiveCamera, glass: boolean): void;
  meter(): void;
  metered(exposure: number, most: number): number;
  metering(exposure: number, most: number): Promise<number>;
  dispose(): void;
}

export function createCamera(renderer: WebGLRenderer, field: number): Camera {
  const flat = { type: HalfFloatType, depthBuffer: false, minFilter: LinearFilter };
  const target = new WebGLRenderTarget(1, 1, {
    type: HalfFloatType,
    resolveDepthBuffer: false,
  });
  const levels: WebGLRenderTarget[] = [];
  const { sheet, eye, print } = createPress(renderer);
  const gather = passOf(GATHER_FRAGMENT, {
    from: { value: null },
    texel: { value: new Vector2() },
    first: { value: 0 },
  });
  const spread = passOf(SPREAD_FRAGMENT, {
    from: { value: null },
    texel: { value: new Vector2() },
  });
  spread.blending = AdditiveBlending;
  const blazes = Array.from({ length: BLAZE_ROOM }, () => new Vector4());
  const lights = blazes.map(() => new Vector3());
  const covers = blazes.map(() => new Vector4());
  const bared = blazes.map(() => 1);
  const veils = blazes.map(() => new Vector4());
  const slits = Array.from({ length: (BLAZE_ROOM * SLITS) / 4 }, () => new Vector4());
  const develop = passOf(DEVELOP_FRAGMENT, {
    scene: { value: target.texture },
    glow: { value: null },
    lens: { value: new Vector2(1, 1) },
    scatter: { value: new Vector2() },
    grain: { value: 1e-3 },
    ghosts: { value: null },
    flared: { value: 0 },
    spikes: { value: new Vector3() },
    blazes: { value: blazes },
    blazeTints: { value: lights },
    covers: { value: covers },
    bared: { value: bared },
    veils: { value: veils },
    slits: { value: slits },
  });
  const glare = passOf(GLARE_FRAGMENT, develop.uniforms);
  const metering = passOf(DEVELOP_FRAGMENT, develop.uniforms);
  metering.defines = { METERED: "" };
  const [across, down] = METER_GRID;
  const spots = new WebGLRenderTarget(across, down, { depthBuffer: false });
  const taken = () => new Uint8Array(4 * across * down);
  const tally = createTally(renderer, spots.texture);
  const glass = createLens(Math.tan((field * Math.PI) / 360));
  develop.uniforms.spikes.value.fromArray(glass.spikes);
  const flare = new WebGLRenderTarget(1, 1, flat);
  develop.uniforms.ghosts.value = flare.texture;
  const quads = new InstancedBufferGeometry();
  quads.index = sheet.index;
  quads.setAttribute("position", sheet.getAttribute("position"));
  const each = (name: string, room: number, values: number[][]) =>
    quads.setAttribute(name, new InstancedBufferAttribute(new Float32Array(values.flat()), room));
  each(
    "image",
    2,
    glass.ghosts.map(({ image }) => image),
  );
  each(
    "waist",
    2,
    glass.ghosts.map(({ iris }) => iris),
  );
  each(
    "exit",
    2,
    glass.ghosts.map(({ rear }) => rear),
  );
  each(
    "light",
    3,
    glass.ghosts.map(({ light }) => light),
  );
  quads.instanceCount = glass.ghosts.length;
  const haunt = new ShaderMaterial({
    vertexShader: GHOST_VERTEX,
    fragmentShader: GHOST_FRAGMENT,
    uniforms: {
      star: { value: new Vector2() },
      wide: { value: 0 },
      grain: develop.uniforms.grain,
      iris: { value: glass.iris },
      rims: { value: new Vector2(glass.front, glass.rear) },
      tint: { value: new Vector3() },
      lens: develop.uniforms.lens,
    },
    blending: AdditiveBlending,
    side: DoubleSide,
    depthTest: false,
    depthWrite: false,
  });
  const haunted = new Mesh(quads, haunt);
  haunted.frustumCulled = false;
  const attic = new Scene();
  attic.add(haunted);
  return {
    target,
    blazes,
    lights,
    covers,
    bared,
    veils,
    slits,
    fit(samples) {
      const size = renderer.getDrawingBufferSize(new Vector2());
      if (target.samples !== samples) {
        target.samples = samples;
        target.dispose();
      }
      if (target.width === size.x && target.height === size.y) {
        return;
      }
      target.setSize(size.x, size.y);
      for (const level of levels.splice(0)) {
        level.dispose();
      }
      flare.setSize(Math.ceil(size.x / FLARE_PIXELS), Math.ceil(size.y / FLARE_PIXELS));
      while (levels.length < LEVELS_MOST && Math.min(size.x, size.y) > 2 * LEVEL_LEAST) {
        size.set(Math.ceil(size.x / 2), Math.ceil(size.y / 2));
        levels.push(new WebGLRenderTarget(size.x, size.y, flat));
      }
    },
    develop(camera, lensed) {
      const clears = renderer.autoClear;
      const slope = Math.tan((camera.fov * Math.PI) / 360);
      develop.uniforms.lens.value.set(slope * camera.aspect, slope);
      develop.uniforms.grain.value = (2 * slope) / target.height;
      develop.uniforms.flared.value = 0;
      develop.uniforms.scatter.value.set(
        lensed ? 2 * Math.PI * Math.LN2 * PER_TURN : 0,
        lensed ? PER_TURN : 0,
      );
      if (lensed && levels.length > 0) {
        levels.forEach((level, at) => {
          const from = at === 0 ? target : levels[at - 1];
          gather.uniforms.from.value = from.texture;
          gather.uniforms.texel.value.set(1 / from.width, 1 / from.height);
          gather.uniforms.first.value = at === 0 ? 1 : 0;
          print(gather, level);
        });
        print(glare, flare);
        renderer.autoClear = false;
        for (let at = levels.length - 2; at >= 0; at--) {
          const from = levels[at + 1];
          spread.uniforms.from.value = from.texture;
          spread.uniforms.texel.value.set(1 / from.width, 1 / from.height);
          print(spread, levels[at]);
        }
        blazes.forEach((blaze, at) => {
          if (blaze.w > 0 && blaze.z < 0) {
            haunt.uniforms.star.value.set(-blaze.x / blaze.z, -blaze.y / blaze.z);
            haunt.uniforms.wide.value = blaze.w;
            haunt.uniforms.tint.value = lights[at];
            renderer.setRenderTarget(flare);
            renderer.render(attic, eye);
            develop.uniforms.flared.value = 1;
          }
        });
        renderer.autoClear = clears;
      }
      develop.uniforms.glow.value = levels[0]?.texture ?? null;
      print(develop, null);
    },
    meter() {
      print(metering, spots);
      renderer.setRenderTarget(null);
    },
    metered(exposure, most) {
      const found = taken();
      renderer.readRenderTargetPixels(spots, 0, 0, across, down, found);
      return aimOf(readingOf(found, exposure), most);
    },
    metering: (exposure, most) =>
      tally?.ask(exposure, most) ??
      renderer
        .readRenderTargetPixelsAsync(spots, 0, 0, across, down, taken())
        .then((found) => aimOf(readingOf(found as Uint8Array, exposure), most)),
    dispose() {
      target.dispose();
      spots.dispose();
      tally?.dispose();
      metering.dispose();
      for (const level of levels) {
        level.dispose();
      }
      sheet.dispose();
      flare.dispose();
      quads.dispose();
      haunt.dispose();
      gather.dispose();
      spread.dispose();
      glare.dispose();
      develop.dispose();
    },
  };
}
