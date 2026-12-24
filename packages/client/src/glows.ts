import { Color, DataTexture, FloatType, MathUtils, NearestFilter, RGBAFormat } from "three";
import { emberOf, flameTint, glowOf, LAVA_HUE } from "./looks.ts";
import { GLOW_CELLS, GLOW_SPAN } from "./shaders.ts";

const DARK = -60;
const KINDLED: [number, number] = [2400, 3600];
const PAINTED = 3;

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

function paintedOf(hottest: number): Float32Array {
  const [low, high] = GLOW_SPAN;
  return Float32Array.from(
    Array.from({ length: GLOW_CELLS }, (_, cell) => {
      const heat = 2 ** (low + ((high - low) * cell) / (GLOW_CELLS - 1));
      const shade = new Color(...emberOf(heat, 0, LAVA_HUE)).lerp(
        new Color(flameTint(Math.max(heat, KINDLED[0]))),
        MathUtils.smoothstep(heat, ...KINDLED),
      );
      const level = Math.min(1, heat / hottest) ** PAINTED;
      return [...shade.toArray().map((part) => Math.log2(Math.max(1e-6, part * level))), 1];
    }).flat(),
  );
}

export function glowTable(hottest: number | null = null): DataTexture {
  const cells = hottest === null ? glowsOf() : paintedOf(hottest);
  const table = new DataTexture(cells, GLOW_CELLS, 1, RGBAFormat, FloatType);
  table.minFilter = NearestFilter;
  table.magFilter = NearestFilter;
  table.needsUpdate = true;
  return table;
}
