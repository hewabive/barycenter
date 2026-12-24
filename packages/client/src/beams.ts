import { ASTRONOMICAL_UNIT, SUN_GLOW, YEAR } from "@barycenter/nature";
import {
  AdditiveBlending,
  BackSide,
  BoxGeometry,
  Matrix4,
  Mesh,
  ShaderMaterial,
  Vector3,
} from "three";
import { cloak, cloaked, outerCloak, outerCloaked, type Shroud } from "./belts.ts";
import { lumaOf } from "./looks.ts";
import { BEAM_FRAGMENT, BEAM_GIRTH, BEAM_LONG, BEAM_NEAR, BEAM_VERTEX } from "./shaders.ts";
import { lineLight } from "./spectra.ts";

const RED_LINES: [number, number][] = [
  [630, 1],
  [636.4, 1 / 3],
];
const LINE_LIGHT = [0.75, -4.03];
const MEASURED_OUT = 75;
const FWHM = 2 * Math.sqrt(2 * Math.LN2);
const BEAM_SHOWN = 250;
export const KNOT_YEARS = 2.5;

export const lineOf = (fallen: number): number =>
  SUN_GLOW * 10 ** (LINE_LIGHT[0] * Math.log10(fallen / SUN_GLOW) + LINE_LIGHT[1]);

export const girthAt = (out: number): number =>
  BEAM_GIRTH.foot +
  BEAM_GIRTH.held * (1 - Math.exp(-out / BEAM_GIRTH.over)) +
  BEAM_GIRTH.spread * out;

export function beamLight(fallen: number, out: number): number[] {
  const perLength =
    lineOf(fallen) / (BEAM_NEAR * Math.atan(MEASURED_OUT / BEAM_NEAR) * ASTRONOMICAL_UNIT);
  const across = (girthAt(out) / FWHM) * ASTRONOMICAL_UNIT * Math.sqrt(2 * Math.PI);
  const sent = perLength / (1 + (out / BEAM_NEAR) ** 2) / (4 * Math.PI * across);
  return lineLight(RED_LINES).map((part) => part * sent);
}

export interface Beam {
  mesh: Mesh<BoxGeometry, ShaderMaterial>;
  into: Matrix4;
  outerInto: Matrix4;
  peak: number;
  reach: number;
  shown: number;
  veilAlso(outer: Shroud): void;
  turn(seconds: number): void;
}

export function createBeam(fallen: number, unit: number, shroud: Shroud): Beam {
  const scale = ASTRONOMICAL_UNIT / unit;
  const start = lineOf(fallen) / (BEAM_NEAR * Math.atan(MEASURED_OUT / BEAM_NEAR));
  const strength = start / (4 * Math.PI * 2 * Math.PI * ASTRONOMICAL_UNIT ** 2);
  const uniforms = {
    ...cloaked(),
    ...outerCloaked(),
    from: { value: new Vector3() },
    tint: { value: new Vector3(...lineLight(RED_LINES)).multiplyScalar(strength) },
    flow: { value: 0 },
  };
  cloak(uniforms, shroud);
  uniforms.into.value.copy(new Matrix4().makeScale(scale, scale, scale));
  const wide = 3.6 * (girthAt(BEAM_LONG) / FWHM);
  const mesh = new Mesh(
    new BoxGeometry(2 * wide, 2 * BEAM_LONG, 2 * wide),
    new ShaderMaterial({
      vertexShader: BEAM_VERTEX,
      fragmentShader: BEAM_FRAGMENT,
      uniforms,
      blending: AdditiveBlending,
      premultipliedAlpha: true,
      depthWrite: false,
      side: BackSide,
    }),
  );
  mesh.scale.setScalar(scale);
  mesh.frustumCulled = false;
  mesh.visible = false;
  mesh.onBeforeRender = (_renderer, _scene, camera) => {
    mesh.worldToLocal(uniforms.from.value.setFromMatrixPosition(camera.matrixWorld));
  };
  return {
    mesh,
    into: uniforms.into.value,
    outerInto: uniforms.outerInto.value,
    peak: lumaOf(beamLight(fallen, 0)),
    reach: BEAM_LONG * scale,
    shown: BEAM_SHOWN * scale,
    veilAlso: (outer) => outerCloak(uniforms, outer),
    turn(seconds) {
      const gone = seconds / (KNOT_YEARS * YEAR);
      uniforms.flow.value = gone - Math.floor(gone);
    },
  };
}
