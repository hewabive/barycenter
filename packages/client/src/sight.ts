import { Matrix4, type Object3D, type PerspectiveCamera, Vector2, Vector3, Vector4 } from "three";

export const SIGHT = { turns: 512, slopes: 256 };
export const DECK = { turns: 512, reaches: 192 };
const SLOPE_MOST = 40;
const SLOPE_SPARE = 1.35;
const STRETCHED = 2;
const DECK_LEAST = 0.1;
const TURN_SPARE = 1.02;
const BEND = 0.15;
const KNEE = { near: 0.5, most: 1 };
const LOOKS = 8;
const MARGIN = 3;
const CELLS_LEAST = 16;

export interface Dish {
  inner: number;
  outer: number;
  top: number;
  steep: number;
  lopsided: number;
}

export interface Sight {
  field: Vector4;
  bend: Vector4;
}

export interface Pane {
  left: number;
  low: number;
  wide: number;
  high: number;
}

export function keepEye(part: Object3D, eye: Vector3): void {
  part.onBeforeRender = (_renderer, _scene, camera) => {
    part.worldToLocal(eye.setFromMatrixPosition(camera.matrixWorld));
  };
}

export function sightOf(eye: Vector3, { inner, outer, top, steep, lopsided }: Dish): Sight | null {
  const apart = Math.hypot(eye.x, eye.z);
  const brink = outer * (1 + lopsided);
  const near = Math.max(apart - brink, 0);
  const within = near === 0 && Math.abs(eye.y) < top;
  const most = within ? SLOPE_MOST : SLOPE_SPARE * steep * (1 + STRETCHED * lopsided);
  const [floor, roof] = [-top - eye.y, top - eye.y];
  const low = Math.max(-most, floor / (floor < 0 ? near : apart + brink));
  const high = Math.min(most, roof / (roof > 0 ? near : apart + brink));
  if (low >= high) {
    return null;
  }
  const bend = BEND * steep;
  const middle = -eye.y / Math.max(apart, outer);
  const turn = near > 0 ? TURN_SPARE * Math.asin(brink / apart) : Math.PI;
  const knee = Math.min(KNEE.most, (KNEE.near * inner) / Math.max(apart, 1e-9));
  const [x, z] = apart > 0 ? [-eye.x / apart, -eye.z / apart] : [1, 0];
  return {
    field: new Vector4(
      Math.asinh((low - middle) / bend),
      Math.asinh((high - middle) / bend),
      turn,
      knee,
    ),
    bend: new Vector4(bend, middle, x, z),
  };
}

export function deckOf(eye: Vector3, { inner, outer, top, steep, lopsided }: Dish): Vector2 {
  const brink = outer * (1 + lopsided);
  const slope = Math.max(steep, Math.abs(eye.y) / (Math.hypot(eye.x, eye.z) + 2 * brink));
  const past = ((1 + STRETCHED * lopsided) * top) / slope;
  return new Vector2(Math.max(DECK_LEAST * inner, inner - past), outer + past);
}

const cellsOf = (most: number, pixels: number) =>
  Math.max(CELLS_LEAST, Math.min(most, Math.ceil(pixels)));

export function sightCells({ field, bend }: Sight, pitch: number, share: number): Vector2 {
  const widest = bend.x * Math.cosh(Math.max(-field.x, field.y));
  return new Vector2(
    cellsOf(share * SIGHT.turns, (2 * (field.w + field.z) * Math.log1p(field.z / field.w)) / pitch),
    cellsOf(share * SIGHT.slopes, (widest * (field.y - field.x)) / pitch),
  );
}

export function deckCells(eye: Vector3, rim: Vector2, pitch: number, share: number): Vector2 {
  const apart = Math.max(Math.hypot(eye.x, eye.z) - rim.y, 0);
  const seen = Math.max(Math.hypot(apart, eye.y), 1e-9) * pitch;
  return new Vector2(
    cellsOf(share * DECK.turns, (2 * Math.PI * rim.y) / seen),
    cellsOf(share * DECK.reaches, (rim.y - rim.x) / seen),
  );
}

export function spotOf({ field, bend }: Sight, ray: Vector3): [number, number] {
  const level = Math.max(Math.hypot(ray.x, ray.z), 1e-9);
  const turn = Math.atan2(ray.x * bend.w - ray.z * bend.z, ray.x * bend.z + ray.z * bend.w);
  const share = Math.log1p(Math.abs(turn) / field.w) / Math.log1p(field.z / field.w);
  const tilt = Math.asinh((ray.y / level - bend.y) / bend.x);
  return [0.5 + 0.5 * Math.sign(turn) * share, (tilt - field.x) / (field.y - field.x)];
}

export function paneOf(
  sight: Sight,
  cells: Vector2,
  camera: PerspectiveCamera,
  place: Matrix4,
): Pane | null {
  const into = new Matrix4().copy(place).invert().multiply(camera.matrixWorld);
  const high = Math.tan((camera.fov * Math.PI) / 360) / camera.zoom;
  const wide = high * camera.aspect;
  const spots: [number, number][] = [];
  for (let across = 0; across <= LOOKS; across++) {
    for (let up = 0; up <= LOOKS; up++) {
      const ray = new Vector3(
        wide * ((2 * across) / LOOKS - 1),
        high * ((2 * up) / LOOKS - 1),
        -1,
      ).transformDirection(into);
      spots.push(spotOf(sight, ray));
    }
  }
  const pole = new Vector3(0, 1, 0).transformDirection(into.invert());
  const poled =
    Math.abs(pole.x) <= wide * Math.abs(pole.z) && Math.abs(pole.y) <= high * Math.abs(pole.z);
  const reach = (at: 0 | 1, count: number) => {
    const all = spots.map((spot) => spot[at]);
    const least = Math.floor(Math.min(...all) * (count - 1)) - MARGIN;
    const most = Math.ceil(Math.max(...all) * (count - 1)) + MARGIN;
    return [Math.max(0, least), Math.min(count - 1, most)];
  };
  const [left, right] = poled ? [0, cells.x - 1] : reach(0, cells.x);
  const [low, roof] = poled ? [0, cells.y - 1] : reach(1, cells.y);
  return left > right || low > roof
    ? null
    : { left, low, wide: right - left + 1, high: roof - low + 1 };
}

export const SIGHTED = `
uniform vec4 field;
uniform vec4 bend;
uniform vec4 cells;
uniform vec2 rim;

vec2 cellOf(vec3 ray, float level) {
  float turn = level > 1e-6 ? atan(ray.x * bend.w - ray.z * bend.z, ray.x * bend.z + ray.z * bend.w) : 0.0;
  float share = log(1.0 + abs(turn) / field.w) / log(1.0 + field.z / field.w);
  float off = (ray.y / max(level, 1e-9) - bend.y) / bend.x;
  float tilt = (off < 0.0 ? -1.0 : 1.0) * log(abs(off) + sqrt(off * off + 1.0));
  vec2 spot = vec2(0.5 + (turn < 0.0 ? -0.5 : 0.5) * share, (tilt - field.x) / (field.y - field.x));
  return 0.5 + (cells.xy - 1.0) * clamp(spot, 0.0, 1.0);
}

vec3 rayAt(vec2 cell, out float breadth) {
  vec2 spot = (cell - 0.5) / (cells.xy - 1.0);
  float side = 2.0 * spot.x - 1.0;
  float turn = field.w * (exp(abs(side) * log(1.0 + field.z / field.w)) - 1.0) * (side < 0.0 ? -1.0 : 1.0);
  float tilt = mix(field.x, field.y, spot.y);
  float slope = bend.y + 0.5 * bend.x * (exp(tilt) - exp(-tilt));
  float level = inversesqrt(1.0 + slope * slope);
  breadth = 0.5 * bend.x * (exp(tilt) + exp(-tilt)) * (field.y - field.x) / (cells.y - 1.0) * level * level;
  vec2 way = vec2(bend.z * cos(turn) + bend.w * sin(turn), bend.w * cos(turn) - bend.z * sin(turn));
  return level * vec3(way.x, slope, way.y);
}

vec3 plankOf(vec3 eye, vec3 ray) {
  float at = -eye.y / ray.y;
  vec2 spot = eye.xz + at * ray.xz;
  float share = log(max(lopsidedReach(spot), 1e-9) / rim.x) / log(rim.y / rim.x);
  float turn = dot(spot, spot) > 0.0 ? atan(spot.y, spot.x) : 0.0;
  return vec3(
    0.5 + (cells.zw - 1.0) * clamp(vec2(0.5 + turn / 6.2831853, share), 0.0, 1.0),
    at > 0.0 && share > 0.0 && share < 1.0 ? 1.0 : 0.0
  );
}

vec3 rayOver(vec3 eye, vec2 cell) {
  float turn = 6.2831853 * ((cell.x - 0.5) / (cells.z - 1.0) - 0.5);
  vec2 way = vec2(cos(turn), sin(turn));
  float reach = roundReach(rim.x * pow(rim.y / rim.x, (cell.y - 0.5) / (cells.w - 1.0)), way);
  return normalize(vec3(reach * way.x - eye.x, -eye.y, reach * way.y - eye.z));
}
`;

const TOLD_APART = 1e-5;

export function openFar(camera: PerspectiveCamera): void {
  camera.updateProjectionMatrix();
  if (camera.near < TOLD_APART * camera.far) {
    const { projectionMatrix, projectionMatrixInverse } = camera;
    projectionMatrix.elements[10] = -1;
    projectionMatrix.elements[14] = -2 * camera.near;
    projectionMatrixInverse.copy(projectionMatrix).invert();
  }
}
