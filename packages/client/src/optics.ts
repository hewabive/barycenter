import {
  AdditiveBlending,
  type Color,
  DoubleSide,
  HalfFloatType,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  LinearFilter,
  MathUtils,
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
import type { Lent } from "./bodies.ts";
import { createLens } from "./lens.ts";
import { lumaOf } from "./looks.ts";
import { METER_GRID, type Reading, readingOf } from "./meter.ts";
import { createPress, passOf } from "./press.ts";
import {
  BLAZE_ROOM,
  DEVELOP_FRAGMENT,
  GATHER_FRAGMENT,
  GHOST_FRAGMENT,
  GHOST_VERTEX,
  SLITS,
  SPREAD_FRAGMENT,
} from "./shaders.ts";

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
  metered(exposure: number): Reading;
  metering(exposure: number): Promise<Reading>;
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
  const metering = passOf(DEVELOP_FRAGMENT, develop.uniforms);
  metering.defines = { METERED: "" };
  const [across, down] = METER_GRID;
  const spots = new WebGLRenderTarget(across, down, { depthBuffer: false });
  const taken = () => new Uint8Array(4 * across * down);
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
      if (lensed && levels.length > 0) {
        levels.forEach((level, at) => {
          const from = at === 0 ? target : levels[at - 1];
          gather.uniforms.from.value = from.texture;
          gather.uniforms.texel.value.set(1 / from.width, 1 / from.height);
          gather.uniforms.first.value = at === 0 ? 1 : 0;
          print(gather, level);
        });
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
            if (develop.uniforms.flared.value === 0) {
              renderer.clear();
            }
            renderer.render(attic, eye);
            develop.uniforms.flared.value = 1;
          }
        });
        renderer.autoClear = clears;
      }
      develop.uniforms.glow.value = levels[0]?.texture ?? null;
      develop.uniforms.scatter.value.set(
        lensed ? 2 * Math.PI * Math.LN2 * PER_TURN : 0,
        lensed ? PER_TURN : 0,
      );
      print(develop, null);
    },
    meter() {
      print(metering, spots);
      renderer.setRenderTarget(null);
    },
    metered(exposure) {
      const found = taken();
      renderer.readRenderTargetPixels(spots, 0, 0, across, down, found);
      return readingOf(found, exposure);
    },
    metering: (exposure) =>
      renderer
        .readRenderTargetPixelsAsync(spots, 0, 0, across, down, taken())
        .then((found) => readingOf(found as Uint8Array, exposure)),
    dispose() {
      target.dispose();
      spots.dispose();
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
      develop.dispose();
    },
  };
}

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

export function hoodOf(toward: Vector3, wide: number, lens: { x: number; y: number }): number {
  const ahead = Math.max(-toward.z, 1e-6);
  const edge = new Vector3(
    MathUtils.clamp(toward.x / ahead, -lens.x, lens.x),
    MathUtils.clamp(toward.y / ahead, -lens.y, lens.y),
    -1,
  );
  return 1 - MathUtils.smoothstep(edge.angleTo(toward) - wide, 0, HOOD);
}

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
  const rows = Array.from({ length: SLITS }, (_, at) => {
    const lift = (2 * at + 1) / SLITS - 1;
    const half = Math.sqrt(1 - lift ** 2);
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
