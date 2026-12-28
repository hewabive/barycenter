import {
  type Cleared,
  createRandom,
  type Disk,
  EARTH_MASS,
  type Lane,
  type Ridge,
  type Vector,
} from "@barycenter/nature";
import {
  AdditiveBlending,
  BackSide,
  BufferAttribute,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DataTexture,
  DoubleSide,
  FloatType,
  Matrix4,
  Mesh,
  type PerspectiveCamera,
  PlaneGeometry,
  Points,
  Quaternion,
  RedFormat,
  RGBAFormat,
  RGFormat,
  ShaderMaterial,
  SphereGeometry,
  type Texture,
  Vector2,
  Vector3,
  Vector4,
  type WebGLRenderer,
  WebGLRenderTarget,
} from "three";
import { KEPLER } from "./clocked.ts";
import { createFilm, type Film, layOf } from "./dust.ts";
import {
  HAZE_COLUMNS,
  LAMP_HEIGHT,
  type Layer,
  passingOf,
  profileOf,
  SHADE_COLUMNS,
  SHADE_ROWS,
  shadeOf,
  shadowAt,
} from "./haze.ts";
import {
  ARC_ROOM,
  BELT_FRAGMENT,
  BELT_VERTEX,
  BLOCKER_ROOM,
  BUBBLE_ROOM,
  COCOON_FRAGMENT,
  COCOON_VERTEX,
  CROSSING_FRAGMENT,
  CROSSING_VERTEX,
  HAZE_FRAGMENT,
  HAZE_STEPS,
  HAZE_VERTEX,
  JET_FRAGMENT,
  JET_VERTEX,
  MIST_FRAGMENT,
  MIST_VERTEX,
  SCREEN_ROOM,
  SPIRAL_ROOM,
  STREAK_ROWS,
  STREAK_SCALES,
  STREAK_WIDE,
  SWARM_VERTEX,
  sentToward,
} from "./shaders.ts";
import { chart } from "./textures.ts";

export interface Shroud {
  lanes: Texture;
  span: Vector2;
  hull: Vector3;
  eye: Vector3;
}

export interface Belt {
  points: Points;
  into: Matrix4;
  turn(tick: number, dense: number, scale: number): void;
  veil(shroud: Shroud): void;
}

export interface Jet {
  mesh: Mesh;
  into: Matrix4;
  outerInto: Matrix4;
  veilAlso(shroud: Shroud): void;
  turn(tick: number, distance: number): void;
}

export interface Cocoon {
  mesh: Mesh;
  eye: Vector3;
}

export interface Crossing {
  mesh: Mesh;
  cavity: Vector3;
  place(star: Vector3): void;
  turn(tick: number): void;
}

export interface Swarm extends Belt {
  guide(angle: number): void;
}

export interface Lamp {
  girth: number;
  shine: Color;
  level(far: number): number;
  ember(far: number): number;
  star: Color;
  sent(far: number): number;
  burning: Color;
  burn(far: number, thick: number): number;
}

export interface Sight {
  kept(off: number): number;
  least(far: number): number;
}

export interface Haze {
  mesh: Mesh;
  film(renderer: WebGLRenderer, exposure: { value: number }): Film;
  eye: Vector3;
  blockers: Vector4[];
  blockerPoles: Vector4[];
  lopsided: Vector4;
  screens: Vector4[];
  screenPoles: Vector4[];
  wraps: number[];
  heart: { value: number };
  behind: { value: number };
  bubbles: Vector4[];
  reach: number;
  shroud: Shroud;
  spirals: Vector4[];
  faint: { value: number };
  shines: Color[];
  show(exposure: number, sight: Sight): boolean;
  passed(at: Vector3): number;
  passing(from: Vector3, eye: Vector3): number;
  turn(tick: number, pitch: number): void;
}

export interface Veil {
  target: WebGLRenderTarget;
  mesh: Mesh;
}

export interface Mist {
  ahead: Veil;
  behind: Veil;
  screens: Vector4[];
  screenPoles: Vector4[];
  wraps: number[];
  lens: Vector2;
  grid: Vector2;
  frame: Vector4;
  fit(width: number, height: number, texel: number): void;
}

const spot = new Vector3();

export function frameOver(meshes: Mesh[], camera: PerspectiveCamera): Vector4 {
  const frame = new Vector4(1, 1, 0, 0);
  for (const mesh of meshes) {
    mesh.updateWorldMatrix(true, false);
    const corners = mesh.geometry.getAttribute("position");
    for (let index = 0; index < corners.count; index++) {
      spot.fromBufferAttribute(corners, index);
      spot.applyMatrix4(mesh.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
      if (spot.z > -camera.near) {
        return new Vector4(0, 0, 1, 1);
      }
      spot.applyMatrix4(camera.projectionMatrix);
      frame.x = Math.min(frame.x, 0.5 + 0.5 * spot.x);
      frame.y = Math.min(frame.y, 0.5 + 0.5 * spot.y);
      frame.z = Math.max(frame.z, 0.5 + 0.5 * spot.x);
      frame.w = Math.max(frame.w, 0.5 + 0.5 * spot.y);
    }
  }
  return frame;
}

const ROCK = 0x8a8076;
const ICE = 0xcdd6dd;
const LEAN_MOST = 3;
const LEAST = 300;
const MOST = 1800;
const BARED = [1e-3, 1e-4];
const CLEARED_TURNS = 12;
export const DUST = 0xb39474;
const FROST = 0xaab4bd;
const HAZE_LEAST = 2e-5;
export const HAZE_SHOWN = 5e-5;
export const BARE: Sight = { kept: () => 1, least: () => 0 };
export const AHEAD = [0, 3, 6, 9, 12, 16, 22, 30, 45, 90, 180].map(
  (angle) => (angle * Math.PI) / 180,
);
const HAZE_HIDES = 1e-3;
const HAZE_SIDES = 64;
const HAZE_COARSE = 0.7;
const SKINNED = 0.3;
const EMBER_LEAST = 0.004;
const HULL_LEAST = 1e-12;
const BURNT_LEAST = 1e-9;
const SHADE_LEAST = 1e-4;
const ARC_LEAST = 0.6;
const ARC_MOST = 2;
const ARC_GAIN = 0.9;
const ARC_DEEP = 0.03;
const ARC_SEED = 7.31e-9;
const JET_STEPS = 48;
const JET_OPEN = 0.029;
const JET_FAR = [1.2, 2.5];
const JET_FOOT = 0.5;
const JET_YEARS = 36;
const CROSSING_STEPS = 40;
export const CROSSING_WIDE = 0.05;
export const CROSSING_LEAD = -0.9;
const CROSSING_YEARS = 9;
const CROSSING_PULSE = 0.5;
const SWARM_LEAST = 120;
const SWARM_MOST = 700;
const SWARM_DENSE = 900;
const SWARM_CAMPED = 100;
const SWARM_NARROW = 0.02;
const SWARM_TAIL = 0.9;
const SWARM_HEAD = 0.45;
const TURNING_AXIS = new Vector3(0, -1, 0);

export function diskFrameOf(pole: Vector): Quaternion {
  return new Quaternion().setFromUnitVectors(TURNING_AXIS, new Vector3(pole.x, pole.y, pole.z));
}

export function createBelt(
  lane: Lane,
  disk: Disk,
  seed: number,
  shine: Color,
  sparse: boolean,
  cleared: Cleared[] = [],
  shear = KEPLER,
): Belt {
  const random = createRandom(seed + 113);
  const weight = Math.log10(disk.mass / EARTH_MASS) + 5;
  const full = Math.max(LEAST, Math.min(MOST, Math.round(500 + 250 * weight)));
  const count = sparse ? Math.round(full / 2) : full;
  const courses = new Float32Array(3 * count);
  const grains = new Float32Array(count);
  const power = Math.log(disk.outer / disk.inner) / Math.log(lane.outer / lane.inner);
  const kept = (reach: number) => {
    const real = disk.inner * (reach / lane.inner) ** power;
    return cleared.every(({ at, wide }) => Math.abs(real / at - 1) > wide);
  };
  for (let index = 0; index < count; index++) {
    let reach = 0;
    for (let turn = 0; turn < CLEARED_TURNS && (turn === 0 || !kept(reach)); turn++) {
      reach = lane.inner + ((lane.outer - lane.inner) * (random.next() + random.next())) / 2;
    }
    const lean = Math.sqrt(-2 * Math.log(1 - random.next()));
    courses[3 * index] = reach;
    courses[3 * index + 1] = 2 * Math.PI * random.next();
    courses[3 * index + 2] = disk.height * Math.min(LEAN_MOST, lean);
    grains[index] = random.next();
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(courses, 3));
  geometry.setAttribute("grain", new BufferAttribute(grains, 1));
  const rocky =
    disk.gas > 0
      ? 0
      : Math.log(BARED[0] / Math.max(disk.depth, 1e-30)) / Math.log(BARED[0] / BARED[1]);
  const uniforms = {
    ...cloaked(),
    tick: { value: 0 },
    year: { value: lane.year },
    middle: { value: (lane.inner + lane.outer) / 2 },
    shear: { value: shear * power },
    dense: { value: 1 },
    scale: { value: 1 },
    room: { value: (Math.PI * (lane.outer ** 2 - lane.inner ** 2)) / count },
    tint: { value: new Color(ROCK).lerp(new Color(ICE), disk.ice) },
    shine: { value: shine.clone().multiplyScalar(Math.max(0, Math.min(1, rocky))) },
  };
  const points = strewn(geometry, BELT_VERTEX, uniforms);
  points.visible = rocky > 0;
  return {
    points,
    into: uniforms.into.value,
    turn(tick, dense, scale) {
      uniforms.tick.value = tick;
      uniforms.dense.value = dense;
      uniforms.scale.value = scale;
    },
    veil: (shroud) => cloak(uniforms, shroud),
  };
}

export interface Cloaked {
  lanes: { value: Texture | null };
  span: { value: Vector2 };
  hull: { value: Vector3 };
  eye: { value: Vector3 };
  into: { value: Matrix4 };
  veiled: { value: number };
}

export const stopsOf = ({ depth, outer, inner, gas }: Disk): number =>
  (depth * Math.PI * (outer ** 2 - inner ** 2)) / gas;

export function cloaked(): Cloaked {
  return {
    lanes: { value: null },
    span: { value: new Vector2(1, 2) },
    hull: { value: new Vector3(1, 1, 1) },
    eye: { value: new Vector3() },
    into: { value: new Matrix4() },
    veiled: { value: 0 },
  };
}

export function cloak(uniforms: Cloaked, shroud: Shroud): void {
  uniforms.lanes.value = shroud.lanes;
  uniforms.span.value = shroud.span;
  uniforms.hull.value = shroud.hull;
  uniforms.eye.value = shroud.eye;
  uniforms.veiled.value = 1;
}

export const outerCloaked = () => ({
  outerLanes: { value: null as Texture | null },
  outerSpan: { value: new Vector2(1, 2) },
  outerHull: { value: new Vector3(1, 1, 1) },
  outerEye: { value: new Vector3() },
  outerInto: { value: new Matrix4() },
  outerVeiled: { value: 0 },
});

export function outerCloak(uniforms: ReturnType<typeof outerCloaked>, outer: Shroud): void {
  uniforms.outerLanes.value = outer.lanes;
  uniforms.outerSpan.value = outer.span;
  uniforms.outerHull.value = outer.hull;
  uniforms.outerEye.value = outer.eye;
  uniforms.outerVeiled.value = 1;
}

function strewn(
  geometry: BufferGeometry,
  vertexShader: string,
  uniforms: ShaderMaterial["uniforms"],
): Points {
  const points = new Points(
    geometry,
    new ShaderMaterial({
      vertexShader,
      fragmentShader: BELT_FRAGMENT,
      uniforms,
      transparent: true,
      depthWrite: false,
    }),
  );
  points.frustumCulled = false;
  return points;
}

export function createSwarm(
  lane: Lane,
  orbit: number,
  held: number,
  lean: number,
  ice: number,
  seed: number,
  shine: Color,
  sparse: boolean,
  shear = KEPLER,
): Swarm {
  const random = createRandom(seed + 211);
  const wide = Math.log(lane.outer / lane.inner);
  const free = Math.round(
    Math.max(SWARM_LEAST, Math.min(SWARM_MOST, SWARM_DENSE * wide)) * (sparse ? 0.5 : 1),
  );
  const camped = Math.round(2 * held * SWARM_CAMPED * (sparse ? 0.5 : 1));
  const count = free + camped;
  const courses = new Float32Array(3 * count);
  const grains = new Float32Array(count);
  const camps = new Float32Array(count);
  for (let index = 0; index < count; index++) {
    const tall = lean * Math.min(LEAN_MOST, Math.sqrt(-2 * Math.log(1 - random.next())));
    if (index < free) {
      courses[3 * index] = lane.inner * Math.exp(wide * random.next());
      courses[3 * index + 1] = 2 * Math.PI * random.next();
    } else {
      const aside = random.next() + random.next() - 1;
      const along = random.next() ** 2;
      courses[3 * index] = orbit * (1 + SWARM_NARROW * aside);
      courses[3 * index + 1] = SWARM_TAIL * along - SWARM_HEAD * (1 - along) * random.next();
      camps[index] = index % 2 === 0 ? 1 : -1;
    }
    courses[3 * index + 2] = tall;
    grains[index] = random.next();
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(courses, 3));
  geometry.setAttribute("grain", new BufferAttribute(grains, 1));
  geometry.setAttribute("camp", new BufferAttribute(camps, 1));
  const uniforms = {
    ...cloaked(),
    tick: { value: 0 },
    year: { value: lane.year },
    middle: { value: orbit },
    shear: { value: shear },
    guide: { value: 0 },
    dense: { value: 1 },
    scale: { value: 1 },
    room: { value: (Math.PI * (lane.outer ** 2 - lane.inner ** 2)) / Math.max(1, free) },
    tint: { value: new Color(ROCK).lerp(new Color(ICE), ice) },
    shine: { value: shine },
  };
  return {
    points: strewn(geometry, SWARM_VERTEX, uniforms),
    into: uniforms.into.value,
    turn(tick, dense, scale) {
      uniforms.tick.value = tick;
      uniforms.dense.value = dense;
      uniforms.scale.value = scale;
    },
    veil: (shroud) => cloak(uniforms, shroud),
    guide(angle) {
      uniforms.guide.value = angle;
    },
  };
}

export function clearest(
  light: number,
  ember: number,
  sent: number[],
  reach: number,
  left: Sight["kept"],
): number {
  const behind = Math.max(sent[AHEAD.length - 2], sent[AHEAD.length - 1]);
  if (reach >= 1) {
    return light * behind + ember;
  }
  const kept = (angle: number) => left(Math.asin(reach * Math.sin(angle)));
  return AHEAD.slice(1, -1).reduce(
    (most, angle, at) => Math.max(most, (light * sent[at] + ember) * kept(angle)),
    (light * behind + ember) * kept(Math.PI / 2),
  );
}

export function createHaze(
  layers: Layer[],
  ridges: Ridge[],
  lamp: Lamp,
  sparse: boolean,
  least = HAZE_LEAST,
  shear = KEPLER,
): Haze | null {
  const profile = profileOf(layers, ridges);
  if (profile.dense.every((seen) => seen < least)) {
    return null;
  }
  const shade = shadeOf(profile, LAMP_HEIGHT * lamp.girth, least > 0 ? 0 : SHADE_LEAST);
  const lanes: number[] = [];
  const tones: number[] = [];
  let hot = 0;
  const lights = new Float32Array(HAZE_COLUMNS);
  const embers = new Float32Array(HAZE_COLUMNS);
  const sents: number[][] = [];
  const slants = new Float32Array(HAZE_COLUMNS);
  let burning = BURNT_LEAST;
  profile.dense.forEach((seen, column) => {
    const far = profile.far[column];
    const ember = lamp.ember(far);
    lanes.push(Math.log(Math.max(seen, 1e-13)), Math.log(profile.tall[column]), lamp.level(far));
    lanes.push(profile.fine[column]);
    const burnt = lamp.burn(far, profile.fine[column]);
    tones.push(profile.ice[column], ember, Math.log(Math.max(shade.hull[column], HULL_LEAST)));
    tones.push(Math.log(Math.max(burnt, BURNT_LEAST)));
    burning = Math.max(burning, burnt);
    const slant = Math.min(1, seen / profile.tall[column]);
    lights[column] = slant * lamp.sent(far);
    embers[column] = slant * burnt;
    sents.push(AHEAD.map((angle) => sentToward(Math.cos(angle), profile.fine[column])));
    slants[column] = slant;
    hot = ember > EMBER_LEAST ? (column + 1) / (HAZE_COLUMNS - 1) : hot;
  });
  const eye = new Vector3();
  const screens = Array.from({ length: SCREEN_ROOM }, () => new Vector4(0, 0, 0, 0));
  const screenPoles = Array.from({ length: SCREEN_ROOM }, () => new Vector4(0, 1, 0, 0));
  const wraps = Array.from({ length: SCREEN_ROOM }, () => 0);
  const behind = { value: 0 };
  const bubbles = Array.from({ length: BUBBLE_ROOM }, () => new Vector4(0, 0, 0, 0));
  const wide = profile.outer / Math.cos(Math.PI / HAZE_SIDES);
  const { lane, disk } = layers[0];
  const years = Array.from(
    profile.far,
    (far) => lane.year * ((2 * far) / (disk.inner + disk.outer)) ** shear,
  );
  const rows = STREAK_SCALES.flatMap(([finer, off]) =>
    Array.from({ length: STREAK_ROWS }, (_, row) => {
      const along = (STREAK_WIDE * (row - off)) / finer / Math.log(profile.outer / profile.inner);
      const share = (HAZE_COLUMNS - 1) * Math.max(0, Math.min(1, along));
      const column = Math.min(HAZE_COLUMNS - 2, Math.floor(share));
      return years[column] * (years[column + 1] / years[column]) ** (share - column);
    }),
  );
  const turns = new Float32Array(rows.length);
  const spins = new DataTexture(turns, STREAK_ROWS, STREAK_SCALES.length, RedFormat, FloatType);
  const pitch = { value: 0 };
  const faint = { value: 1 };
  const tables = chart(lanes, HAZE_COLUMNS, 1, RGBAFormat);
  const spirals = Array.from({ length: SPIRAL_ROOM }, () => new Vector4(1, 0, 1, 0));
  const arcs = Array.from({ length: ARC_ROOM }, () => new Vector4(1, 1, 1, 0));
  const lifts = arcs.map(() => 0);
  const heaps = ridges
    .filter(({ rise }) => rise >= ARC_LEAST)
    .sort((left, right) => right.rise - left.rise)
    .slice(0, ARC_ROOM)
    .map(({ at, rise }, index) => {
      const crest = Math.max(
        1,
        profile.far.findIndex((far) => far >= at),
      );
      const share = crest / (HAZE_COLUMNS - 1);
      arcs[index].x = profile.inner * (profile.outer / profile.inner) ** share;
      arcs[index].y = Math.max(ARC_DEEP, profile.tall[crest]);
      lifts[index] = (ARC_GAIN * Math.min(rise, ARC_MOST)) / ARC_MOST;
      return { year: years[crest], start: 2 * Math.PI * ((at * ARC_SEED) % 1) };
    });
  const heart = { value: -1 };
  const span = new Vector2(profile.inner, profile.outer);
  const hull = new Vector3(profile.outer, shade.top, shade.steep);
  const brim = new Vector2(profile.outer, shade.top);
  const blockers = Array.from({ length: BLOCKER_ROOM }, () => new Vector4(0, 0, 0, 0));
  const blockerPoles = Array.from({ length: BLOCKER_ROOM }, () => new Vector4(0, 1, 0, 0));
  const lopsided = new Vector4(0, 1, 0, 1);
  const shines = blockers.map((_, index) => (index === 0 ? lamp.star.clone() : new Color(0, 0, 0)));
  const shaded = Array.from(shade.depth, (depth, at) => [
    depth,
    profile.fine[Math.round(((at % SHADE_COLUMNS) * (HAZE_COLUMNS - 1)) / (SHADE_COLUMNS - 1))],
  ]);
  const shared = {
    shade: { value: chart(shaded.flat(), SHADE_COLUMNS, SHADE_ROWS, RGFormat) },
    eye: { value: eye },
    span: { value: span },
    hull: { value: hull },
    brim: { value: brim },
    screens: { value: screens },
    screenPoles: { value: screenPoles },
    wraps: { value: wraps },
    heart,
    spirals: { value: spirals },
    faint,
    blockers: { value: blockers },
    blockerPoles: { value: blockerPoles },
    lopsided: { value: lopsided },
  };
  const mesh = new Mesh(
    new CylinderGeometry(wide, wide, 2 * shade.top, HAZE_SIDES, 1),
    new ShaderMaterial({
      vertexShader: HAZE_VERTEX,
      fragmentShader: HAZE_FRAGMENT,
      uniforms: {
        ...shared,
        lanes: { value: tables },
        tones: { value: chart(tones, HAZE_COLUMNS, 1, RGBAFormat) },
        hot: { value: hot },
        count: {
          value: Math.round(
            HAZE_STEPS[shade.deepest > SKINNED ? 0 : 1] * (sparse ? HAZE_COARSE : 1),
          ),
        },
        behind,
        bubbles: { value: bubbles },
        shine: { value: lamp.shine },
        dust: { value: new Color(DUST) },
        frost: { value: new Color(FROST) },
        spins: { value: spins },
        pitch,
        arcs: { value: arcs },
        lifts: { value: lifts },
      },
      transparent: true,
      premultipliedAlpha: true,
      depthTest: false,
      depthWrite: false,
      side: BackSide,
    }),
  );
  mesh.frustumCulled = false;
  const film = (renderer: WebGLRenderer, exposure: { value: number }) => {
    const strata = Array.from(profile.dense, (_, column) => [
      ...lanes.slice(4 * column, 4 * column + 2),
      ...tones.slice(4 * column + 2, 4 * column + 4),
    ]);
    return createFilm(
      renderer,
      mesh.geometry,
      layOf(profile, shade.steep, shade.deepest > SKINNED),
      { dark: Math.max(...slants), burnt: burning },
      {
        ...shared,
        strata: { value: chart(strata.flat(), HAZE_COLUMNS, 1, RGBAFormat) },
        shines: { value: shines },
        burning: { value: lamp.burning },
        exposure,
      },
    );
  };
  return {
    mesh,
    film,
    eye,
    blockers,
    blockerPoles,
    lopsided,
    screens,
    screenPoles,
    wraps,
    heart,
    behind,
    bubbles,
    reach: Math.hypot(wide, shade.top),
    shroud: { lanes: tables, span, hull, eye },
    spirals,
    faint,
    shines,
    show(exposure, { kept, least }) {
      const apart = eye.length();
      const lone = !(blockers[1].w > 0);
      const reachOf = (column: number) =>
        profile.inner * (profile.outer / profile.inner) ** (column / (HAZE_COLUMNS - 1));
      const seen = slants.findLastIndex((slant, column) => {
        if (slant > HAZE_HIDES) {
          return true;
        }
        const [light, ember] = [lights[column] * exposure, embers[column] * exposure];
        if (light * sents[column][0] + ember <= HAZE_SHOWN) {
          return false;
        }
        if (!lone) {
          return true;
        }
        const reach = reachOf(column) / apart;
        const from = least(apart * Math.max(0, 1 - reach));
        const left = (off: number) => (off < from ? 0 : kept(off));
        return clearest(light, ember, sents[column], reach, left) > HAZE_SHOWN;
      });
      const last = Math.min(HAZE_COLUMNS - 1, seen + 1);
      brim.set(reachOf(last), Math.max(...shade.hull.subarray(0, last + 1)));
      return seen >= 0;
    },
    passed: (at) => Math.exp(-shadowAt(profile, shade, Math.hypot(at.x, at.z), at.y)),
    passing: (from, at) => passingOf(profile, shade.top, from, at),
    turn(tick, texel) {
      rows.forEach((year, row) => {
        turns[row] = (tick / year) % 1;
      });
      spins.needsUpdate = true;
      pitch.value = texel;
      heaps.forEach(({ year, start }, index) => {
        const angle = start + (2 * Math.PI * (tick % year)) / year;
        arcs[index].z = Math.cos(angle);
        arcs[index].w = Math.sin(angle);
      });
    },
  };
}

export function createMist(): Mist {
  const screens = Array.from({ length: SCREEN_ROOM }, () => new Vector4(0, 0, 0, 0));
  const screenPoles = Array.from({ length: SCREEN_ROOM }, () => new Vector4(0, 1, 0, 0));
  const wraps = Array.from({ length: SCREEN_ROOM }, () => 0);
  const lens = new Vector2(1, 1);
  const grid = new Vector2(1, 1);
  const frame = new Vector4(0, 0, 1, 1);
  const sheet = new PlaneGeometry(2, 2);
  const veil = (behind: boolean): Veil => {
    const target = new WebGLRenderTarget(1, 1, { depthBuffer: false });
    const mesh = new Mesh(
      sheet,
      new ShaderMaterial({
        vertexShader: MIST_VERTEX,
        fragmentShader: MIST_FRAGMENT,
        defines: behind ? { BEHIND: "" } : {},
        uniforms: {
          mist: { value: target.texture },
          frame: { value: frame },
          grid: { value: grid },
          lens: { value: lens },
          screens: { value: screens },
          screenPoles: { value: screenPoles },
          wraps: { value: wraps },
        },
        transparent: true,
        premultipliedAlpha: true,
        depthTest: behind,
        depthWrite: false,
      }),
    );
    mesh.frustumCulled = false;
    return { target, mesh };
  };
  const ahead = veil(false);
  const behind = veil(true);
  return {
    ahead,
    behind,
    screens,
    screenPoles,
    wraps,
    lens,
    grid,
    frame,
    fit(width, height, texel) {
      const wide = Math.max(1, Math.ceil(width / texel));
      const high = Math.max(1, Math.ceil(height / texel));
      ahead.target.setSize(wide, high);
      behind.target.setSize(wide, high);
      grid.set(wide, high);
    },
  };
}

export function createJet(
  reach: number,
  girth: number,
  year: number,
  strength: number,
  shroud: Shroud,
): Jet {
  const spots: number[] = [];
  const corners: number[] = [];
  for (const pole of [1, -1]) {
    for (let step = 0; step <= JET_STEPS; step++) {
      spots.push(-1, step / JET_STEPS, pole, 1, step / JET_STEPS, pole);
    }
    const first = pole > 0 ? 0 : 2 * (JET_STEPS + 1);
    for (let step = 0; step < JET_STEPS; step++) {
      const low = first + 2 * step;
      corners.push(low, low + 1, low + 2, low + 1, low + 3, low + 2);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(spots), 3));
  geometry.setIndex(corners);
  const uniforms = {
    ...cloaked(),
    reach: { value: reach },
    girth: { value: new Vector2(girth, JET_OPEN) },
    strength: { value: strength },
    flow: { value: 0 },
    top: { value: 1 },
    ...outerCloaked(),
  };
  cloak(uniforms, shroud);
  const mesh = new Mesh(
    geometry,
    new ShaderMaterial({
      vertexShader: JET_VERTEX,
      fragmentShader: JET_FRAGMENT,
      uniforms,
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      side: DoubleSide,
    }),
  );
  mesh.frustumCulled = false;
  return {
    mesh,
    into: uniforms.into.value,
    outerInto: uniforms.outerInto.value,
    veilAlso: (outer) => outerCloak(uniforms, outer),
    turn(tick, distance) {
      const gone = tick / (JET_YEARS * year);
      const away = distance / shroud.span.y;
      const far = Math.max(0, Math.min(1, (away - JET_FAR[0]) / (JET_FAR[1] - JET_FAR[0])));
      const grown = far * far * (3 - 2 * far);
      const foot = Math.min(1, (JET_FOOT * distance) / reach);
      uniforms.flow.value = gone - Math.floor(gone);
      uniforms.top.value = foot + (1 - foot) * grown;
    },
  };
}

export function crossingRibbon(): BufferGeometry {
  const spots: number[] = [];
  const corners: number[] = [];
  for (let step = 0; step <= CROSSING_STEPS; step++) {
    spots.push(-1, step / CROSSING_STEPS, 0, 1, step / CROSSING_STEPS, 0);
    if (step < CROSSING_STEPS) {
      const low = 2 * step;
      corners.push(low, low + 1, low + 2, low + 1, low + 3, low + 2);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(spots), 3));
  geometry.setIndex(corners);
  return geometry;
}

export function createCrossing(
  edge: number,
  landing: number,
  tint: Color,
  strength: number,
  pair: { year: number; phase: number },
  shroud: Shroud,
): Crossing {
  const uniforms = {
    ...cloaked(),
    star: { value: new Vector3() },
    bend: { value: new Vector3(edge, landing, CROSSING_LEAD) },
    cavity: { value: new Vector3(0, 1, 0) },
    wide: { value: CROSSING_WIDE * edge },
    tint: { value: tint },
    strength: { value: strength },
    flow: { value: 0 },
    pulse: { value: 1 },
  };
  cloak(uniforms, shroud);
  const mesh = new Mesh(
    crossingRibbon(),
    new ShaderMaterial({
      vertexShader: CROSSING_VERTEX,
      fragmentShader: CROSSING_FRAGMENT,
      uniforms,
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      side: DoubleSide,
    }),
  );
  mesh.frustumCulled = false;
  return {
    mesh,
    cavity: uniforms.cavity.value,
    place(star) {
      uniforms.star.value.copy(star);
    },
    turn(tick) {
      const turns = tick / pair.year + pair.phase / (2 * Math.PI);
      const gone = tick / (CROSSING_YEARS * pair.year);
      uniforms.flow.value = gone - Math.floor(gone);
      uniforms.pulse.value = 1 + CROSSING_PULSE * Math.cos(2 * Math.PI * turns - Math.PI);
    },
  };
}

export function createCocoon(
  reach: number,
  inner: number,
  open: number,
  strength: number,
  tint: Color,
): Cocoon {
  const eye = new Vector3();
  const mesh = new Mesh(
    new SphereGeometry(reach, 32, 16),
    new ShaderMaterial({
      vertexShader: COCOON_VERTEX,
      fragmentShader: COCOON_FRAGMENT,
      uniforms: {
        eye: { value: eye },
        shape: { value: new Vector3(reach, inner, open) },
        tint: { value: tint },
        strength: { value: strength },
      },
      transparent: true,
      premultipliedAlpha: true,
      depthTest: false,
      depthWrite: false,
      side: BackSide,
    }),
  );
  mesh.frustumCulled = false;
  return { mesh, eye };
}
