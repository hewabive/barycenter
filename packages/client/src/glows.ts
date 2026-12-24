import { Color, DataTexture, FloatType, NearestFilter, RGBAFormat } from "three";
import { flameTint, glowOf } from "./looks.ts";
import { GLOW_CELLS, GLOW_SPAN } from "./shaders.ts";

const DARK = -60;
const PAINTED = 3;
const PALEST = 0.2;
const BRIGHTEST = 2.5;

export interface Glows {
  value: DataTexture;
}

let glowing: Float32Array | null = null;
function glowsOf(): Float32Array {
  const [low, high] = GLOW_SPAN;
  glowing ??= Float32Array.from(
    Array.from({ length: GLOW_CELLS }, (_, cell) => {
      const heat = 2 ** (low + ((high - low) * cell) / (GLOW_CELLS - 1));
      const told = glowOf(heat).toArray();
      return [...told.map((light) => (light > 0 ? Math.max(DARK, Math.log2(light)) : DARK)), 1];
    }).flat(),
  );
  return glowing;
}

function paintedOf(coolest: number, hottest: number): Float32Array {
  const [low, high] = GLOW_SPAN;
  const steep = Math.min(PAINTED, Math.log(PALEST) / Math.log(Math.min(coolest / hottest, 0.99)));
  return Float32Array.from(
    Array.from({ length: GLOW_CELLS }, (_, cell) => {
      const heat = 2 ** (low + ((high - low) * cell) / (GLOW_CELLS - 1));
      const shade = new Color(flameTint(heat));
      const level = BRIGHTEST * Math.min(1, heat / hottest) ** steep;
      return [
        ...shade.toArray().map((part) => Math.log2(Math.max(1e-6, 1 - Math.exp(-level * part)))),
        1,
      ];
    }).flat(),
  );
}

export function glowTable(painted: number[] | null = null): DataTexture {
  const cells =
    painted === null ? glowsOf() : paintedOf(Math.min(...painted), Math.max(...painted));
  const table = new DataTexture(cells, GLOW_CELLS, 1, RGBAFormat, FloatType);
  table.minFilter = NearestFilter;
  table.magFilter = NearestFilter;
  table.needsUpdate = true;
  return table;
}
