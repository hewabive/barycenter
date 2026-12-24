import {
  DataTexture,
  DataUtils,
  HalfFloatType,
  LinearFilter,
  type PixelFormat,
  RGBAFormat,
} from "three";

export function chart(
  values: ArrayLike<number>,
  width: number,
  height: number,
  format: PixelFormat = RGBAFormat,
): DataTexture {
  const data = Uint16Array.from(values, (value) => DataUtils.toHalfFloat(value));
  const texture = new DataTexture(data, width, height, format, HalfFloatType);
  texture.minFilter = LinearFilter;
  texture.magFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}
