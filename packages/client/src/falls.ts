import {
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
import { STREAM_FRAGMENT, STREAM_STIRRED, STREAM_VERTEX } from "./shaders.ts";
import { keepEye } from "./sight.ts";
import { BOLTZMANN, lineLight } from "./spectra.ts";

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
const WISPS = 16;
const PLAIN_DEEP = 60;
const PLAIN_LIGHT = 1.5;

export interface Footing {
  hole: number;
  lean: number;
  bent: number;
  field: Vector2;
  wide: number;
  long: number;
  ahead: number;
  peak: number;
}

export interface Falling {
  fall: Fall;
  shut: number;
  around: number;
  footings: Footing[];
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
  };
  const grown = (size: number): Footing => ({
    ...base,
    wide: size * base.wide,
    long: size * base.long,
  });
  let [low, high] = [0, GROWN_MOST];
  for (let cut = 0; cut < FOOT_CUTS; cut++) {
    const middle = 0.5 * (low + high);
    if (coverOf(grown(middle)) < spots) {
      low = middle;
    } else {
      high = middle;
    }
  }
  const footing = grown(high);
  return { ...footing, peak: spots / coverOf(footing) };
}

export function leanedTo(footings: Footing[], lean: number): Footing {
  const after = Math.max(
    1,
    footings.findIndex((footing) => footing.lean >= lean),
  );
  const [low, high] = [footings[after - 1], footings[after]];
  const share = MathUtils.clamp((lean - low.lean) / (high.lean - low.lean), 0, 1);
  const between = (key: "wide" | "long" | "peak") => MathUtils.lerp(low[key], high[key], share);
  return {
    ...low,
    lean,
    wide: between("wide"),
    long: between("long"),
    peak: between("peak"),
  };
}

export function poleOf(axis: Vector3, up: Vector3): { pole: Matrix3; lean: number } {
  const north = axis.clone().multiplyScalar(axis.dot(up) < 0 ? -1 : 1);
  const near = north.clone().multiplyScalar(north.dot(up)).sub(up);
  if (near.lengthSq() < 1e-12) {
    near.set(1, 0, 0).addScaledVector(north, -north.x);
  }
  near.normalize();
  const side = new Vector3().crossVectors(north, near);
  return {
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

export function fallingOf(star: Body, bodies: Body[]): Falling | null {
  const { physics } = star;
  const fall = starborn(physics) ? fallOf(star, bodies) : null;
  if (fall === null) {
    return null;
  }
  const field = fieldOf(physics, null);
  const hole = holeIn(star, fall);
  const toward = 2 * Math.PI * createRandom(star.seed + 389).next();
  const paced = Math.cbrt(GRAVITY * physics.mass * (physics.day / (2 * Math.PI)) ** 2);
  const lag = fall.edge / paced;
  return {
    fall,
    shut: hole === null ? 1 : shutAt(physics, fall.rate, hole, dustAt(star)),
    around: Math.max(reachOf(hole ?? 1), star.disks.length === 0 ? 0 : dustAt(star)),
    footings:
      hole === null
        ? []
        : LEANS.map((lean) => footingOf(hole, MathUtils.degToRad(lean), lag, fall.spots)),
    axis: fieldAxis(Math.min(field?.tilt ?? 0, LEAN_MOST), toward),
    haste: lag ** 1.5 / (4 * Math.SQRT2),
  };
}

export function landedLight({ spots, heat }: Fall, own: number): Color {
  const sum = new Color(0, 0, 0);
  const bare = glowOf(own).multiplyScalar(-1);
  for (let step = 0; step < GLOW_STEPS; step++) {
    const share = (step + 0.5) / GLOW_STEPS;
    const lit = glowOf((own ** 4 + share * heat ** 4) ** 0.25).add(bare);
    sum.add(lit.multiplyScalar(spots / GLOW_STEPS / share));
  }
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

export function streamLight(fall: Fall, footing: Footing, radius: number): number[][] {
  const glares = glareOfLines(footing, lineDepths(fall, radius));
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

export interface Streams {
  skin: Record<string, { value: unknown }>;
  mesh: Mesh<SphereGeometry, ShaderMaterial> | null;
  hold(up: Vector3): void;
  measure(on: boolean): void;
  turn(turns: number): void;
}

export function createStreams(
  { fall, shut, footings, axis, haste }: Falling,
  star: Physics,
): Streams {
  const { radius, heat } = star;
  const pole = { value: new Matrix3() };
  const foot = { value: new Vector4(1, 1, 0, 1) };
  const slope = { value: new Vector2(1, 0) };
  const level = { value: new Vector3(0, 1, 0) };
  const landed = { value: new Vector2(warmthOf(heat), warmthOf(fall.heat)) };
  const footed = { pole, foot, slope, level };
  const skin = { ...footed, landed, belt: { value: footings.length === 0 ? fall.spots : 0 } };
  if (footings.length === 0) {
    return {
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
  const held = (up: Vector3) => {
    const stance = poleOf(axis, up);
    const footing = leanedTo(footings, stance.lean);
    pole.value.copy(stance.pole);
    level.value.copy(up);
    foot.value.set(footing.bent, 1 / footing.wide, footing.ahead, 1 / footing.long);
    slope.value.set(Math.cos(footing.lean) ** 2, Math.sin(footing.lean) ** 2);
    landed.value.y = warmthOf(fall.heat) * footing.peak;
    ends.value.z = 1 / strengthAt(footing, 1, middleAt(footing, footing.ahead));
    return footing;
  };
  const footing = held(level.value.clone());
  const depths = lineDepths(fall, radius);
  const lights = streamLight(fall, footing, radius).map((light) => new Vector3(...light));
  const brightest = Math.max(...lights.reduce((sum, one) => sum.add(one), new Vector3()).toArray());
  const measured = { depths: new Vector4(...depths), lights };
  const plain = {
    depths: measured.depths.clone().multiplyScalar(PLAIN_DEEP / depths[0]),
    lights: lights.map((light) => light.clone().multiplyScalar(PLAIN_LIGHT / brightest)),
  };
  const reach = reachOf(hole);
  ends.value.y = reach;
  const eye = { value: new Vector3() };
  const flow = { value: 0 };
  const mesh = new Mesh(
    new SphereGeometry(1.02 * reach, 32, 16),
    new ShaderMaterial({
      vertexShader: STREAM_VERTEX,
      fragmentShader: STREAM_FRAGMENT,
      uniforms: {
        ...footed,
        eye,
        flow,
        ends,
        shut: { value: 1 / shut },
        wisps: { value: wispsOf() },
        field: { value: field },
        depths: { value: plain.depths },
        lights: { value: plain.lights },
      },
      side: BackSide,
      premultipliedAlpha: true,
      transparent: true,
      depthWrite: false,
    }),
  );
  mesh.frustumCulled = false;
  mesh.renderOrder = STREAM_ORDER;
  keepEye(mesh, eye.value);
  return {
    skin,
    mesh,
    hold(up) {
      held(up);
    },
    measure(on) {
      const { uniforms } = mesh.material;
      uniforms.depths.value = (on ? measured : plain).depths;
      uniforms.lights.value = (on ? measured : plain).lights;
    },
    turn(turns) {
      flow.value = (turns / haste) % WISPS;
    },
  };
}
