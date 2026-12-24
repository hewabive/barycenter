import { createRandom, LUMENS, type Random } from "@barycenter/nature";
import {
  AdditiveBlending,
  BackSide,
  BoxGeometry,
  BufferGeometry,
  CubeCamera,
  CustomBlending,
  Float32BufferAttribute,
  HalfFloatType,
  LinearMipmapLinearFilter,
  Mesh,
  MinEquation,
  OneFactor,
  Points,
  Scene,
  ShaderMaterial,
  type ShaderMaterialParameters,
  Vector3,
  type Vector4,
  WebGLCubeRenderTarget,
  type WebGLRenderer,
} from "three";
import { balanced, lightOf } from "./looks.ts";
import {
  GALAXY_FRAGMENT,
  GALAXY_VERTEX,
  GLOW_FRAGMENT,
  LONE_FRAGMENT,
  SKY_VERTEX,
  SPLAT_ROOM,
} from "./shaders.ts";

const ZERO_LUX = 2.54e-6;
const COUNTED = [4, 8];
const NEAR_PLANE = Math.sin((20 * Math.PI) / 180);
const EVEN_RISE = 0.6;
const FAINT_ROW = [15.75, 17.5];
const GALAXY_SIDE = 512;
const GALAXY_HEATS = [6000, 4900];

export const luxOfMagnitude = (magnitude: number) => ZERO_LUX * 10 ** (-0.4 * magnitude);

export function starsWithin(magnitude: number, high: number, inward: number): number {
  const rise = Math.max(Math.abs(high), NEAR_PLANE);
  const level = Math.sqrt(1 - rise * rise);
  const [disk, ball] = FAINT_ROW.map((from) => magnitude - from);
  const flat = rise * (1 - (0.03 * level * inward) / rise);
  const near = level * inward;
  return (
    (925 * 10 ** (0.035 * disk)) / (1 + 10 ** (-0.132 * disk)) ** 3 / flat ** 1.2 +
    (1050 * 10 ** (0.087 * ball)) /
      (1 + 10 ** (-0.18 * ball)) ** 2.5 /
      (1 - near) ** (1.45 - 0.2 * near)
  );
}

const SQUARE_DEGREES = (4 * 180 ** 2) / Math.PI;
const HIGHS = 24;
const TURNS = 24;

export function starsOfSky(magnitude: number): number {
  let sum = 0;
  for (let row = 0; row < HIGHS; row++) {
    for (let turn = 0; turn < TURNS; turn++) {
      const inward = Math.cos((2 * Math.PI * (turn + 0.5)) / TURNS);
      sum += starsWithin(magnitude, (row + 0.5) / HIGHS, inward);
    }
  }
  return (SQUARE_DEGREES * sum) / (HIGHS * TURNS);
}

export function magnitudesOf(): number[] {
  const [bright, faint] = COUNTED;
  const marks = Array.from({ length: faint - bright + 1 }, (_, at) =>
    Math.log(starsOfSky(bright + at)),
  );
  return Array.from({ length: Math.round(Math.exp(marks[marks.length - 1])) }, (_, rank) => {
    const sought = Math.log(rank + 0.5);
    if (sought < marks[0]) {
      return bright + (sought - marks[0]) / (EVEN_RISE * Math.LN10);
    }
    const at = Math.min(marks.length - 2, marks.filter((mark) => mark <= sought).length - 1);
    return bright + at + (sought - marks[at]) / (marks[at + 1] - marks[at]);
  });
}

export function skyOf(
  directions: number[],
  shades: number[],
  lenses: Vector4[],
  echoes: number,
  { uniforms, ...given }: ShaderMaterialParameters,
): Points[] {
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(directions, 3));
  geometry.setAttribute("shade", new Float32BufferAttribute(shades, 3));
  return Array.from({ length: 1 + echoes }, (_, pass) => {
    const sky = new Points(
      geometry,
      new ShaderMaterial({
        vertexShader: SKY_VERTEX,
        uniforms: { lenses: { value: lenses }, echo: { value: pass - 1 }, ...uniforms },
        depthTest: false,
        depthWrite: false,
        ...given,
      }),
    );
    sky.frustumCulled = false;
    sky.renderOrder = -1;
    return sky;
  });
}

export function heading(random: Random): Vector3 {
  const height = 2 * random.next() - 1;
  const around = 2 * Math.PI * random.next();
  const level = Math.sqrt(1 - height * height);
  return new Vector3(level * Math.cos(around), height, level * Math.sin(around));
}

export function polesOf(random: Random): [Vector3, Vector3] {
  const [north, center] = [heading(random), heading(random)];
  return [north, center.addScaledVector(north, -center.dot(north)).normalize()];
}

export function createGalaxy(
  renderer: WebGLRenderer,
  seed: number,
  poles: [Vector3, Vector3],
  lenses: Vector4[],
  exposure: { value: number },
): Mesh {
  const target = new WebGLCubeRenderTarget(GALAXY_SIDE, {
    type: HalfFloatType,
    generateMipmaps: true,
    minFilter: LinearMipmapLinearFilter,
  });
  const box = new BoxGeometry(1, 1, 1);
  const [disk, bulge] = GALAXY_HEATS.map((heat) => balanced(lightOf(heat)));
  const made = new ShaderMaterial({
    vertexShader: GALAXY_VERTEX,
    fragmentShader: GALAXY_FRAGMENT,
    uniforms: {
      north: { value: poles[0] },
      center: { value: poles[1] },
      disk: { value: disk },
      bulge: { value: bulge },
      faintest: { value: COUNTED[1] },
      grain: { value: Math.PI / 2 / GALAXY_SIDE },
      seed: { value: seed >>> 0 },
    },
    side: BackSide,
    depthTest: false,
    depthWrite: false,
  });
  new CubeCamera(0.1, 4, target).update(renderer, new Scene().add(new Mesh(box, made)));
  made.dispose();
  const glow = new Mesh(
    box,
    new ShaderMaterial({
      vertexShader: GALAXY_VERTEX,
      fragmentShader: GLOW_FRAGMENT,
      uniforms: {
        glow: { value: target.texture },
        lenses: { value: lenses },
        exposure,
      },
      side: BackSide,
      blending: AdditiveBlending,
      premultipliedAlpha: true,
      depthTest: false,
      depthWrite: false,
    }),
  );
  glow.frustumCulled = false;
  glow.renderOrder = -2;
  return glow;
}

export function createHeaven(
  seed: number,
  lenses: Vector4[],
  echoes: number,
  exposure: { value: number },
  scale: { value: number },
): Points[] {
  const random = createRandom(seed);
  const magnitudes = magnitudesOf();
  const count = magnitudes.length;
  const [north, center] = polesOf(random);
  const crowd = starsWithin(COUNTED[1], 0, 1);
  const seat = new Vector3();
  const directions: number[] = [];
  const shades: number[] = [];
  for (let star = 0; star < count; star++) {
    let share = 0;
    do {
      seat.copy(heading(random));
      const high = seat.dot(north);
      const inward = seat.dot(center) / Math.max(Math.sqrt(1 - high * high), 1e-6);
      share = starsWithin(COUNTED[1], high, inward) / crowd;
    } while (random.next() > share);
    directions.push(seat.x, seat.y, seat.z);
    const heat =
      random.next() < 0.6 ? 7500 + 6000 * random.next() ** 2 : 3800 + 2000 * random.next();
    const light = luxOfMagnitude(magnitudes[star]) / LUMENS;
    shades.push(...balanced(lightOf(heat)).multiplyScalar(light).toArray());
  }
  return skyOf(directions, shades, lenses, echoes, {
    fragmentShader: LONE_FRAGMENT,
    uniforms: { size: { value: SPLAT_ROOM }, exposure, scale },
    blending: CustomBlending,
    blendSrc: OneFactor,
    blendDst: OneFactor,
    blendEquationAlpha: MinEquation,
  });
}
