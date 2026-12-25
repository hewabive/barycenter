import {
  ASTRONOMICAL_UNIT,
  type Body,
  createRandom,
  type Fall,
  fallOf,
  fieldOf,
  GRAVITY,
  type Physics,
  SUN_GLOW,
  starborn,
} from "@barycenter/nature";
import {
  BackSide,
  Color,
  Data3DTexture,
  LinearFilter,
  MathUtils,
  Matrix3,
  Mesh,
  RedFormat,
  RepeatWrapping,
  ShaderMaterial,
  SphereGeometry,
  Vector2,
  Vector3,
  Vector4,
} from "three";
import { glowOf } from "./looks.ts";
import { warmthOf, whirlOf } from "./passing.ts";
import { DUST_KEPT, STREAM_FRAGMENT, STREAM_STIRRED, STREAM_VERTEX } from "./shaders.ts";
import { keepEye } from "./sight.ts";
import type { Gas } from "./smoke.ts";
import { BOLTZMANN, lineLight } from "./spectra.ts";
import {
  DENTED,
  rootTurn,
  sizedFor,
  TONGUE_HIGH,
  TONGUE_LONG,
  TONGUE_ROOM,
  TONGUE_WIDE,
  type Tonguing,
  tongueAt,
  tonguedAt,
  tongueRoom,
  tonguingOf,
  usualWeight,
} from "./tongues.ts";

const LEAN_MOST = (70 * Math.PI) / 180;
export const HELD_OFF = 1.15;
const LINES: [color: number, power: number, height: number, might: number][] = [
  [656.3, 1.13, 1.74, 0.6407],
  [486.1, 1.14, 2.59, 0.1193],
  [434, 1.11, 2.69, 0.0447],
  [410.2, 1.07, 2.64, 0.0221],
];
const LANDS = Math.sin(MathUtils.degToRad(17)) ** 2;
const WIDE = MathUtils.degToRad(7.9);
const LONG: [lean: number, half: number][] = [
  [2, 352],
  [5, 248],
  [10, 181],
  [20, 123],
  [30, 111],
];
const AHEAD = [148, 135, 0.6, 1.1];
const THINLY = 0.6;
const RIPPLE = 2;
const UNEVEN = 0.04;
const DISK_GAS = 2.34;
const FOOT_CELLS = [24, 32];
const FOOT_CUTS = 16;
const LEANS = [0, 5, 10, 20, 30, 50, 70];
const GROWN_MOST = 4;
const PATH_STEPS = 28;
const PATH_CUTS = 40;
const GLOW_STEPS = 32;
const HALF_ROUND = Math.sqrt(Math.PI);
const STRAIN = 0.85;
const EULER = 1.781;
const STREAM_HEAT = 7000;
const PROTON = 1.6726e-27;
const HELIUM = 1.4;
const ELECTRON = 9.10938e-31;
const PLANCK = 6.62607e-34;
const IONIZING = 157821;
const SECOND = 39455;
const LINE_AREA = 2.654e-6;
const FAINT = 0.02;
const REACH = 1.8;
const STREAM_ORDER = 0.15;
const TONGUE_CELLS = 24;
const SHEET_STEP = 0.25;
const SHEET_NODES = Array.from({ length: 25 }, (_, node) => (node - 12) * SHEET_STEP);
const WISPS = 16;
const PLAIN_DEEP = 60;
const PLAIN_LIGHT = 1.5;
const PLAIN_DUST = 0xb39474;
const WALL = 0.07 * ASTRONOMICAL_UNIT;

export interface Footing {
  hole: number;
  lean: number;
  bent: number;
  field: Vector2;
  wide: number;
  long: number;
  ahead: number;
  peak: number;
  core: number;
  dense: number;
  broad: number;
  thin: number;
}

export interface Lifted {
  wall: number;
  stops: number;
}

export interface Falling {
  fall: Fall;
  lifted: Lifted | null;
  shut: number;
  strands: number;
  around: number;
  footings: Footing[];
  tonguing: Tonguing | null;
  axis: Vector3;
  haste: number;
}

export function fieldAxis(lean: number, toward: number): Vector3 {
  return new Vector3(
    Math.sin(lean) * Math.cos(toward),
    Math.cos(lean),
    Math.sin(lean) * Math.sin(toward),
  );
}

function longOf(lean: number): number {
  const tilt = MathUtils.radToDeg(lean);
  const after = LONG.findIndex(([at]) => at >= tilt);
  if (after <= 0) {
    return MathUtils.degToRad(LONG[after === 0 ? 0 : LONG.length - 1][1]);
  }
  const [[low, from], [high, to]] = [LONG[after - 1], LONG[after]];
  return MathUtils.degToRad(MathUtils.mapLinear(tilt, low, high, from, to));
}

export const shellAt = ({ x, y }: Vector2, far: number): number => x * (1 / far - y * far ** 2);

export const middleAt = ({ bent, lean }: Pick<Footing, "bent" | "lean">, turn: number): number =>
  Math.asin(Math.sqrt((bent * Math.cos(lean) ** 2) / (1 - (Math.sin(lean) * Math.sin(turn)) ** 2)));

const nearest = (turn: number): number =>
  MathUtils.euclideanModulo(turn + Math.PI, 2 * Math.PI) - Math.PI;

export const landsAt = (footing: Footing, down: number, turn: number): number =>
  Math.exp(
    -(((down - middleAt(footing, turn)) / footing.wide) ** 2) -
      (nearest(turn - footing.ahead) / footing.long) ** 2,
  );

function coverOf(footing: Footing): number {
  const [downs, turns] = FOOT_CELLS;
  let sum = 0;
  for (let step = 0; step < turns; step++) {
    const turn = (2 * Math.PI * (step + 0.5)) / turns;
    const middle = middleAt(footing, turn);
    const low = Math.max(0, middle - 3 * footing.wide);
    const high = Math.min(Math.PI, middle + 3 * footing.wide);
    for (let cell = 0; cell < downs; cell++) {
      const down = low + ((cell + 0.5) / downs) * (high - low);
      sum += (landsAt(footing, down, turn) * Math.sin(down) * (high - low)) / downs;
    }
  }
  return sum / turns;
}

function pressedAt(hole: number) {
  const bent = Math.min(LANDS, 1 / hole);
  return { bent, pressed: hole > 1 ? Math.max(0, (1 / hole - bent) / (hole ** 2 - bent)) : 0 };
}

export function reachOf(hole: number): number {
  const { pressed } = pressedAt(hole);
  return Math.min(REACH * hole, pressed > 0 ? Math.cbrt(1 / pressed) : Number.POSITIVE_INFINITY);
}

export function footingOf(hole: number, lean: number, lag: number, spots: number): Footing {
  const { bent, pressed } = pressedAt(hole);
  const [start, slope, least, most] = AHEAD;
  const base: Footing = {
    hole,
    lean,
    bent,
    field: new Vector2(1 / (1 - pressed), pressed),
    wide: WIDE,
    long: longOf(lean),
    ahead: MathUtils.degToRad(start - slope * MathUtils.clamp(lag, least, most)),
    peak: 1,
    core: 1,
    dense: 1,
    broad: 1,
    thin: 0,
  };
  const grown = (size: number): Footing => ({
    ...base,
    wide: size * base.wide,
    long: size * base.long,
  });
  const sizeOver = (cover: number): number => {
    let [low, high] = [0, GROWN_MOST];
    for (let cut = 0; cut < FOOT_CUTS; cut++) {
      const middle = 0.5 * (low + high);
      if (coverOf(grown(middle)) < cover) {
        low = middle;
      } else {
        high = middle;
      }
    }
    return high;
  };
  const size = sizeOver(spots);
  const broad = Math.max(1, size);
  const thin = (THINLY * spots) / coverOf(grown(broad));
  const core = sizeOver(((1 - THINLY) * spots) / (1 - thin));
  const footing = grown(size);
  return {
    ...footing,
    peak: spots / coverOf(footing),
    core: core / size,
    dense: ((1 - THINLY) * spots) / coverOf(grown(core)),
    broad: broad / size,
    thin,
  };
}

const LEANING = ["wide", "long", "peak", "core", "dense", "broad", "thin"] as const;

export function leanedTo(footings: Footing[], lean: number): Footing {
  const after = Math.max(
    1,
    footings.findIndex((footing) => footing.lean >= lean),
  );
  const [low, high] = [footings[after - 1], footings[after]];
  const share = MathUtils.clamp((lean - low.lean) / (high.lean - low.lean), 0, 1);
  const between = (key: (typeof LEANING)[number]) => MathUtils.lerp(low[key], high[key], share);
  return {
    ...low,
    lean,
    ...Object.fromEntries(LEANING.map((key) => [key, between(key)])),
  };
}

export function poleOf(axis: Vector3, up: Vector3): { pole: Matrix3; near: Vector3; lean: number } {
  const north = axis.clone().multiplyScalar(axis.dot(up) < 0 ? -1 : 1);
  const near = north.clone().multiplyScalar(north.dot(up)).sub(up);
  if (near.lengthSq() < 1e-12) {
    near.set(1, 0, 0).addScaledVector(north, -north.x);
  }
  near.normalize();
  const side = new Vector3().crossVectors(north, near);
  return {
    near,
    lean: north.angleTo(up),
    pole: new Matrix3().set(...near.toArray(), ...north.toArray(), ...side.toArray()),
  };
}

export function fallPath(footing: Footing): Vector3[] {
  const { hole, field, ahead } = footing;
  const foot = middleAt(footing, ahead);
  const rise = Math.atan(Math.tan(footing.lean) * Math.cos(ahead));
  return Array.from({ length: PATH_STEPS + 1 }, (_, step) => {
    const down = MathUtils.lerp(Math.PI / 2 - rise, foot, step / PATH_STEPS);
    const shell = (Math.sin(foot) / Math.sin(down)) ** 2;
    let [low, high] = [1, hole];
    for (let cut = 0; cut < PATH_CUTS; cut++) {
      const middle = 0.5 * (low + high);
      if (shellAt(field, middle) > shell) {
        low = middle;
      } else {
        high = middle;
      }
    }
    return new Vector3(
      Math.sin(down) * Math.cos(ahead),
      Math.cos(down),
      Math.sin(down) * Math.sin(ahead),
    ).multiplyScalar(low);
  });
}

export const dustAt = (star: Body): number =>
  (star.disks[0]?.inner ?? Number.POSITIVE_INFINITY) / star.radius;

export function holeIn(star: Body, fall: Fall | null): number | null {
  const hole = Math.min((fall?.edge ?? 0) / star.physics.radius, dustAt(star));
  return hole < HELD_OFF || fieldOf(star.physics, null) === null ? null : hole;
}

function shutAt(star: Physics, rate: number, hole: number, dust: number): number {
  const { radius } = star;
  if (!Number.isFinite(dust) || dust <= hole) {
    return hole;
  }
  const rings = whirlOf(star, rate, dust * radius, 0, hole * radius, false);
  return (rings.find(({ depth }) => depth > 1)?.at ?? dust * radius) / radius;
}

export const wallAt = (glow: number): number => WALL * Math.sqrt(glow / SUN_GLOW);

export function liftedOf(
  { radius, glow, disks }: Pick<Physics, "radius" | "glow" | "disks">,
  { rate, spots, speed }: Fall,
  hole: number,
): Lifted | null {
  const [disk] = disks;
  const wall = wallAt(glow) / radius;
  if (disk === undefined || disk.gas <= 0 || disk.depth <= 0 || wall >= hole) {
    return null;
  }
  const taken = (disk.depth * Math.PI * (disk.outer ** 2 - disk.inner ** 2)) / disk.gas;
  return { wall, stops: (taken * rate) / (spots * 4 * Math.PI * radius * speed) };
}

export function axisOf(star: Body): Vector3 {
  const tilt = fieldOf(star.physics, null)?.tilt ?? 0;
  const toward = 2 * Math.PI * createRandom(star.seed + 389).next();
  return fieldAxis(Math.min(tilt, LEAN_MOST), toward);
}

export function strandsOf({ mass, heat, radius }: Physics, edge: number): number {
  const warm = heat * Math.sqrt(radius / (2 * edge));
  const sound = Math.sqrt((BOLTZMANN * warm) / (DISK_GAS * PROTON));
  const height = sound / Math.sqrt((GRAVITY * mass) / edge);
  return Math.max(1, Math.round((2 * Math.PI) / (RIPPLE * height) / WISPS));
}

export function fallingOf(star: Body, bodies: Body[]): Falling | null {
  const { physics } = star;
  const fall = starborn(physics) ? fallOf(star, bodies) : null;
  if (fall === null) {
    return null;
  }
  const hole = holeIn(star, fall);
  const paced = Math.cbrt(GRAVITY * physics.mass * (physics.day / (2 * Math.PI)) ** 2);
  const lag = fall.edge / paced;
  return {
    fall,
    lifted: hole === null ? null : liftedOf(physics, fall, hole),
    shut: hole === null ? 1 : shutAt(physics, fall.rate, hole, dustAt(star)),
    strands: strandsOf(physics, fall.edge),
    around: Math.max(reachOf(hole ?? 1), star.disks.length === 0 ? 0 : dustAt(star)),
    footings:
      hole === null
        ? []
        : LEANS.map((lean) => footingOf(hole, MathUtils.degToRad(lean), lag, fall.spots)),
    tonguing: hole === null ? null : tonguingOf(lag, hole, star.seed + 613),
    axis: axisOf(star),
    haste: lag ** 1.5 / (4 * Math.SQRT2),
  };
}

export function landedLight(
  { fall: { spots, heat }, footings, axis }: Pick<Falling, "fall" | "footings" | "axis">,
  own: number,
): Color {
  const sum = new Color(0, 0, 0);
  const bare = glowOf(own).multiplyScalar(-1);
  const bell = (peak: number, light: number) => {
    for (let step = 0; step < GLOW_STEPS; step++) {
      const share = (step + 0.5) / GLOW_STEPS;
      const lit = glowOf((own ** 4 + share * peak * heat ** 4) ** 0.25).add(bare);
      sum.add(lit.multiplyScalar((light * spots) / peak / GLOW_STEPS / share));
    }
  };
  if (footings.length === 0) {
    bell(1, 1);
    return sum;
  }
  const { thin, dense } = leanedTo(footings, Math.acos(Math.min(1, Math.abs(axis.y))));
  bell(thin, THINLY);
  bell(dense, 1 - THINLY);
  return sum;
}

export const linesOf = (fallen: number): [color: number, light: number][] =>
  LINES.map(([color, power, height]) => [
    color,
    SUN_GLOW * 10 ** ((Math.log10(fallen / SUN_GLOW) - height) / power),
  ]);

export function lineDepths({ rate, spots, speed }: Fall, radius: number): number[] {
  const flow = rate / (spots * 4 * Math.PI * radius ** 2);
  const grains = flow / speed / (HELIUM * PROTON);
  const spread = PLANCK ** 2 / (2 * Math.PI * ELECTRON * BOLTZMANN * STREAM_HEAT);
  const torn = Math.exp(-IONIZING / STREAM_HEAT) / spread ** 1.5 / grains;
  const free = (Math.sqrt(torn ** 2 + 4 * torn) - torn) / 2;
  const raised = 4 * (free * grains) ** 2 * spread ** 1.5 * Math.exp(SECOND / STREAM_HEAT);
  return LINES.map(
    ([color, , , might]) => (raised * LINE_AREA * might * color * 1e-9 * radius) / speed,
  );
}

function strengthAt({ field }: Footing, far: number, down: number): number {
  const up = (2 * Math.cos(down) * shellAt(field, far)) / far ** 2;
  const along = (Math.sin(down) * field.x * (1 / far ** 2 + 2 * field.y * far)) / far;
  return Math.hypot(up, along);
}

export function glareOfLines(footing: Footing, depths: number[]): number[] {
  const path = fallPath(footing);
  const foot = middleAt(footing, footing.ahead);
  const rooted = strengthAt(footing, 1, foot);
  const ends = 1 / footing.hole;
  const quick = path.map((point) =>
    Math.sqrt((Math.max(0, 1 / point.length() - ends) + FAINT) / (1 - ends + FAINT)),
  );
  return depths.map((depth) =>
    path.slice(1).reduce((sum, point, at) => {
      const far = point.length();
      const down = Math.acos(point.y / far);
      const across = far * Math.sin(down);
      const strong = strengthAt(footing, far, down);
      const dense = strong / rooted / quick[at + 1];
      const thin = (footing.wide * Math.sin(2 * foot)) / (across * strong);
      const long = point.distanceTo(path[at]);
      const spread = Math.max(STREAM_STIRRED, (STRAIN * (quick[at + 1] - quick[at])) / long);
      const deep = (depth * dense ** 2) / spread;
      const broad = across * Math.min(footing.long, HALF_ROUND);
      return sum + Math.PI * thin * broad * long * spread * Math.log1p(EULER * deep);
    }, 0),
  );
}

export function glareOfTongues(
  footing: Footing,
  tonguing: Tonguing,
  { grown, peak }: ReturnType<typeof sizedFor>,
  depths: number[],
): number[] {
  const { hole, field, bent } = footing;
  const ends = 1 / hole;
  const quickAt = (far: number) =>
    Math.sqrt((Math.max(0, 1 / far - ends) + FAINT) / (1 - ends + FAINT));
  const edge = Math.asin(Math.sqrt(bent));
  const rooted = field.x * (1 + 2 * field.y);
  const lands = tongueAt({ ...tonguing, ordered: true }, 0, 0, edge).lands;
  const [high, broad] = [TONGUE_HIGH[1], grown * TONGUE_LONG];
  const sums = depths.map(() => 0);
  const [step, down] = [(hole - 1) / TONGUE_CELLS, Math.PI / 2 / TONGUE_CELLS];
  for (let ring = 0; ring < TONGUE_CELLS; ring++) {
    const far = 1 + (ring + 0.5) * step;
    const quick = quickAt(far);
    const shear = Math.abs(quickAt(far + 0.5 * step) - quickAt(far - 0.5 * step)) / step;
    const spread = Math.max(STREAM_STIRRED, STRAIN * shear);
    for (let cell = 0; cell < TONGUE_CELLS; cell++) {
      const at = (cell + 0.5) * down;
      const inner = Math.asin(Math.sqrt(Math.min(1, Math.sin(at) ** 2 * shellAt(field, far))));
      if (inner < edge) {
        continue;
      }
      const landing = (inner - lands) / broad;
      const strong =
        strengthAt(footing, far, at) / Math.hypot(2 * Math.cos(inner), rooted * Math.sin(inner));
      const sheet =
        (2 * broad * Math.sin(lands) * Math.exp(-((Math.cos(at) / high) ** 2))) /
        (high * far ** 2 * (1 + Math.exp(2.4 * landing)));
      const dense = (peak * (Math.exp(-(landing ** 2)) * strong + sheet)) / quick;
      const room = 2 * far ** 2 * Math.sin(at) * step * down * grown * TONGUE_WIDE;
      depths.forEach((depth, line) => {
        const deep = (depth * dense ** 2) / spread;
        sums[line] +=
          room *
          spread *
          SHEET_NODES.reduce(
            (sum, off) => sum + SHEET_STEP * (1 - Math.exp(-deep * Math.exp(-2 * off * off))),
            0,
          );
      });
    }
  }
  return sums.map((sum) => tonguing.count * usualWeight(tonguing) * sum);
}

export function streamLight(
  fall: Fall,
  footing: Footing,
  radius: number,
  share = 0,
  tonguing: Tonguing | null = null,
): number[][] {
  const depths = lineDepths(fall, radius);
  const even = glareOfLines(
    footing,
    depths.map((depth) => depth * (1 - share) ** 2),
  );
  const broken =
    tonguing === null || share === 0
      ? depths.map(() => 0)
      : glareOfTongues(
          footing,
          tonguing,
          sizedFor(tonguing, fall.spots),
          depths.map((depth) => depth * share ** 2),
        );
  const glares = even.map((glare, at) => glare + broken[at]);
  return linesOf(fall.light).map((line, at) =>
    lineLight([line]).map((part) => part / (4 * Math.PI * glares[at] * radius ** 2)),
  );
}

let wisps: Data3DTexture | null = null;
function wispsOf(): Data3DTexture {
  if (wisps === null) {
    const random = createRandom(977);
    const cells = Uint8Array.from({ length: WISPS ** 3 }, () => Math.floor(256 * random.next()));
    wisps = new Data3DTexture(cells, WISPS, WISPS, WISPS);
    wisps.format = RedFormat;
    wisps.minFilter = LinearFilter;
    wisps.magFilter = LinearFilter;
    wisps.wrapS = RepeatWrapping;
    wisps.wrapT = RepeatWrapping;
    wisps.wrapR = RepeatWrapping;
    wisps.unpackAlignment = 1;
    wisps.needsUpdate = true;
  }
  return wisps;
}

export interface Torn {
  tongues: { value: Vector4[] };
  root: { value: Vector4 };
  toward: Vector3;
}

export interface Streams {
  defines: Record<string, string>;
  torn: Torn | null;
  skin: Record<string, { value: unknown }>;
  mesh: Gas | null;
  hold(up: Vector3): void;
  measure(on: boolean): void;
  turn(turns: number): void;
}

export function createStreams(
  { fall, lifted, shut, strands, footings, tonguing, axis, haste }: Falling,
  star: Physics,
): Streams {
  const { radius, heat } = star;
  const pole = { value: new Matrix3() };
  const toward = new Vector3(1, 0, 0);
  const foot = { value: new Vector4(1, 1, 0, 1) };
  const slope = { value: new Vector2(1, 0) };
  const level = { value: new Vector3(0, 1, 0) };
  const kindled = warmthOf(fall.heat);
  const landed = { value: new Vector3(warmthOf(heat), kindled, kindled) };
  const tongues = { value: tongueRoom() };
  const root = { value: new Vector4(0, tonguing?.count ?? 1, 1, 0) };
  const footed = { pole, foot, slope, level, tongues, root, wisps: { value: wispsOf() } };
  const fallen = { value: 0 };
  const laps = { value: new Vector4(1, 1, 1, 0) };
  const ripple = { value: new Vector2(strands, 1) };
  const defines: Record<string, string> = tonguing === null ? {} : { TONGUED: "" };
  const skin = {
    ...footed,
    landed,
    fallen,
    laps,
    ripple,
    belt: { value: footings.length === 0 ? fall.spots : 0 },
  };
  if (footings.length === 0) {
    return {
      defines,
      torn: null,
      skin,
      mesh: null,
      hold(up) {
        level.value.copy(up);
      },
      measure() {},
      turn() {},
    };
  }
  const { hole, field } = footings[0];
  const ends = { value: new Vector4(1 / hole, 0, 1, FAINT) };
  const share =
    tonguing === null ? 0 : tonguedAt(tonguing.lag, Math.acos(Math.min(1, Math.abs(axis.y))));
  let turned = 0;
  const broken = () => {
    if (tonguing === null) {
      return;
    }
    const { grown, peak } = sizedFor(tonguing, fall.spots);
    root.value.z = grown;
    root.value.w = DENTED * share;
    const edge = Math.asin(Math.sqrt(footings[0].bent));
    root.value.x = rootTurn(tonguing, turned);
    for (let slot = 0; slot < TONGUE_ROOM; slot++) {
      if (slot >= tonguing.count) {
        break;
      }
      const { stray, weight, lands } = tongueAt(tonguing, slot, turned, edge);
      tongues.value[slot].set(stray, share * peak * weight, lands, weight);
    }
  };
  const held = (up: Vector3) => {
    const stance = poleOf(axis, up);
    const footing = leanedTo(footings, stance.lean);
    pole.value.copy(stance.pole);
    toward.copy(stance.near);
    level.value.copy(up);
    foot.value.set(footing.bent, 1 / footing.wide, footing.ahead, 1 / footing.long);
    slope.value.set(Math.cos(footing.lean) ** 2, Math.sin(footing.lean) ** 2);
    landed.value.y = (1 - share) * kindled;
    laps.value.set(1 / footing.core, 1 / footing.broad, footing.dense, footing.thin);
    ripple.value.y = (UNEVEN * Math.tan(middleAt(footing, footing.ahead))) / (2 * footing.wide);
    ends.value.z = (1 - share) / strengthAt(footing, 1, middleAt(footing, footing.ahead));
    broken();
    return footing;
  };
  const footing = held(level.value.clone());
  const depths = lineDepths(fall, radius);
  const lights = streamLight(fall, footing, radius, share, tonguing).map(
    (light) => new Vector3(...light),
  );
  const brightest = Math.max(...lights.reduce((sum, one) => sum.add(one), new Vector3()).toArray());
  const measured = { depths: new Vector4(...depths), lights };
  const plain = {
    depths: measured.depths.clone().multiplyScalar(PLAIN_DEEP / depths[0]),
    lights: lights.map((light) => light.clone().multiplyScalar(PLAIN_LIGHT / brightest)),
  };
  const reach = reachOf(hole);
  ends.value.y = reach;
  const smoke = {
    measured: glowOf(heat).multiplyScalar(0.25 * DUST_KEPT[1]),
    plain: new Color(PLAIN_DUST),
  };
  const eye = { value: new Vector3() };
  const flow = { value: 0 };
  const mesh: Gas = new Mesh(
    new SphereGeometry(1.02 * reach, 32, 16),
    new ShaderMaterial({
      defines: lifted === null ? defines : { ...defines, LIFTED: "" },
      vertexShader: STREAM_VERTEX,
      fragmentShader: STREAM_FRAGMENT,
      uniforms: {
        ...footed,
        eye,
        flow,
        ends,
        shut: { value: 1 / shut },
        field: { value: field },
        depths: { value: plain.depths },
        lights: { value: plain.lights },
        lifted: { value: new Vector2(lifted?.wall ?? 1, lifted?.stops ?? 0) },
        smoke: { value: smoke.plain },
      },
      side: BackSide,
      premultipliedAlpha: true,
      transparent: true,
      depthWrite: false,
    }),
  );
  const { uniforms } = mesh.material;
  mesh.frustumCulled = false;
  mesh.renderOrder = STREAM_ORDER;
  keepEye(mesh, eye.value);
  const left = 1 / hole;
  const whole = (2 / Math.PI) * (Math.acos(Math.sqrt(left)) + Math.sqrt(left * (1 - left)));
  return {
    defines,
    torn: tonguing === null ? null : { tongues, root, toward },
    skin,
    mesh,
    hold(up) {
      held(up);
    },
    measure(on) {
      uniforms.depths.value = (on ? measured : plain).depths;
      uniforms.lights.value = (on ? measured : plain).lights;
      uniforms.smoke.value = on ? smoke.measured : smoke.plain;
    },
    turn(turns) {
      flow.value = (turns / haste) % WISPS;
      fallen.value = whole - flow.value;
      turned = turns;
      broken();
    },
  };
}
