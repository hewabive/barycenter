import {
  type Body,
  createRandom,
  floodedOf,
  type Lamp,
  lampsOf,
  pitsOf,
  type Section,
  type Sketch,
  seenGlow,
  seenRadius,
  shownLight,
} from "@barycenter/nature";
import {
  AdditiveBlending,
  BackSide,
  BufferGeometry,
  type Camera,
  Color,
  CubeTexture,
  type Data3DTexture,
  DataTexture,
  DataUtils,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  HalfFloatType,
  IcosahedronGeometry,
  LinearFilter,
  LinearMipmapLinearFilter,
  MathUtils,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  NearestFilter,
  OrthographicCamera,
  PerspectiveCamera,
  PlaneGeometry,
  Quaternion,
  RedFormat,
  RepeatWrapping,
  RingGeometry,
  Scene,
  ShaderMaterial,
  Sphere,
  UnsignedByteType,
  Vector2,
  Vector3,
  Vector4,
  WebGL3DRenderTarget,
  WebGLCubeRenderTarget,
  type WebGLRenderer,
} from "three";
import {
  type Cloud,
  EYE_ROOM,
  overcastOf,
  SKY_TEXELS,
  type Weather,
  weatherOf,
  whiteOf,
} from "./clouds.ts";
import { type Cutaway, createCutaway } from "./cutaway.ts";
import { faceOf, sentBy, unevenOf } from "./faces.ts";
import { createStreams, type Falling, fallingOf, landedLight, type Torn } from "./falls.ts";
import { type Mate, mateOf, molded } from "./flows.ts";
import { soilOf } from "./gaze.ts";
import { glowTable } from "./glows.ts";
import {
  airlessOf,
  balanced,
  brimOf,
  cloudsSeen,
  depthsOf,
  emberOf,
  familyOf,
  flameOf,
  flatnessOf,
  fogOf,
  fringeOf,
  type Giant,
  giantOf,
  glowOf,
  glowShare,
  type Hoop,
  holeOf,
  hoopOf,
  type Layer,
  layersOf,
  levelOf,
  lightOf,
  meanOf,
  measuredOf,
  mirrorOf,
  PROFILE_TEXELS,
  profileOf,
  reckonedOf,
  rimeOf,
  rimOf,
  SHADOW,
  type Spells,
  SUN_CELLS,
  seasonOf,
  shiningOf,
  skinOf,
  veilOf,
  WAVES,
  wintersInto,
} from "./looks.ts";
import type { Passing } from "./passing.ts";
import { createProminences } from "./prominences.ts";
import {
  BAKE_FRAGMENT,
  BAKE_VERTEX,
  bodyFragment,
  CAST_ROOM,
  DEPTH_ROOM,
  EXPOSURE,
  FLARE_FRAGMENT,
  FLARE_VERTEX,
  FRINGE_FRAGMENT,
  FRINGE_VERTEX,
  GAS_BAKE_FRAGMENT,
  GAS_STEP_FRAGMENT,
  GAS_STEPS,
  GRAIN_BAKE_FRAGMENT,
  GRAIN_CELLS,
  HEAP_BAKE_FRAGMENT,
  HEAP_FRAGMENT,
  LAMP_ROOM,
  LAYER_ROOM,
  LENT_ROOM,
  LIMB,
  LIMB_DEPTH,
  LUMP_VERTEX,
  PALETTE_ROOM,
  PROMINENCE_FRAGMENT,
  PROMINENCE_ROOM,
  PROMINENCE_VERTEX,
  RING_FRAGMENT,
  RING_VERTEX,
  SCREEN_ROOM,
  SHELL_FRAGMENT,
  SHELL_VERTEX,
  STAR_BAKE_FRAGMENT,
  STAR_FRAGMENT,
  STAR_VERTEX,
  STORM_ROOM,
} from "./shaders.ts";
import type { Gas } from "./smoke.ts";
import { lumaOf, WIEN } from "./spectra.ts";
import { createActivity, createRoll, darkPoleOf, type Sight, sift } from "./spots.ts";
import { chart } from "./textures.ts";

export interface Look {
  body: Body;
  frame: Group;
  girth: number;
  ball: number;
  flat: number;
  wrap: number;
  clear(reach: number): number;
  halo: number;
  screens: Vector4[];
  poles: Vector4[];
  casters: Vector4[];
  bulbs: Vector4[];
  suns: number[];
  tone: Color;
  soil: number;
  ember: Color;
  shines: Color[];
  dusk: number;
  paint: Paint | null;
  skyless: boolean;
  toward: number | null;
  detail(): number;
  relief(): CubeTexture;
  bare(next: boolean): void;
  light(rays: Vector3[], chart: number, tick: number): void;
  lend(lent: Lent[]): void;
  warm(heat: number, glare: number[]): boolean;
  season?(phase: number, timely: number): void;
  hold(up: Vector3): void;
  falling?: Falling | null;
  torn?: Torn | null;
  gas?: Gas | null;
  measure(on: boolean, passing: Passing | null): void;
  refine(size: number): void;
  recede(far: boolean): void;
  restore(): void;
  cut(section: Section | null): Cutaway | null;
  dispose(): void;
}

export interface Lent {
  ray: Vector3;
  span: number;
  light: Color;
}

export type Paint = Record<string, { value: unknown }>;

export interface Glare {
  seen: number;
  wide: number;
  tint: Color;
  heat: number;
}

export interface Studio {
  shineOf(source: Body): Color;
  shape(
    body: Body,
    lamps: Glare[],
    spare?: number,
    mate?: Mate | null,
    falling?: Falling | null,
  ): Look;
}

interface Band {
  side: number;
  from: number;
  to: number;
  dark: boolean;
  tint: Color;
}

interface Storm {
  height: number;
  turn: number;
  year: number;
  size: number;
  stretch: number;
  spin: number;
  wake: number;
  crest: number;
  tint: Color;
  cover: number;
}

const SPECK_SLANT = 2;
const FRINGE_SLACK = 1.001;
const RING_SLACK = 0.02;
const RING_ORDER = 0.2;
const FLARE_REACH = 3;
const LUMP_SWELL = 1.75;
const JET_TURN = 1800;
const FLOW_LIFE = 300;
const SKY_TURN = 43200;
const SKY_LIFE = 3600;
const BAND_STEPS = 1024;
const BAND_LEAST = 0.05;
const RISE_LEAST = 0.1;
const WAKE_SHIFT = 3;
const RING_STEPS = 512;
const RING_EDGE = 0.004;
const RING_VIEW = 0.7;
const STORM_YEAR = 5000;
const GRAIN_LIFE = 480;
const GRAIN_FADE = 0.1;
const GRANULE_PACE = 0.125;
const BOIL_LEAST = 0.1;
const GRAIN_SIZE = 128;
const GOLDEN_TURN = 2.39996;
const SHINE_PALE = 0.6;
const DIM_PALE = 0.25;
const SPECK_EMBER = 0.6;
const RING_GLEAM = 0.25;
const RING_FADE = 0.3;
const WARM_STEP = 0.5;
const GLARE_STEP = 0.02;
const EVENED_WITHIN = Math.cos(0.05);
const DISC_STEPS = 16;
const RIBBON_STEPS = 48;
const RIBBON_ROWS = 3;
const RIBBON_LANES = 3;
const PROMINENCE_DRIFT = 0.00004;
const STORM_LEAST = 1e-6;
const VENT_FACED = 0.83;
const NOWHERE = new Vector3();
const SEASON_STEP = 1e-3;
const UNLENT: Lent = { ray: NOWHERE, span: 0, light: new Color(0, 0, 0) };

function sightOf(camera: Camera, globe: Mesh): Sight | null {
  if (!(camera instanceof PerspectiveCamera)) {
    return null;
  }
  const inward = new Matrix4().copy(globe.matrixWorld).invert();
  const eye = new Vector3().setFromMatrixPosition(camera.matrixWorld).applyMatrix4(inward);
  const ahead = camera.getWorldDirection(new Vector3()).transformDirection(inward);
  const { elements } = camera.projectionMatrix;
  return {
    eye: [eye.x, eye.y, eye.z],
    ahead: [ahead.x, ahead.y, ahead.z],
    wide: Math.atan(Math.hypot(1 / elements[0], 1 / elements[5])),
  };
}

function ribbonsOf(): BufferGeometry {
  const places: number[] = [];
  const corners: number[] = [];
  for (let sheet = 0; sheet < PROMINENCE_ROOM * RIBBON_LANES; sheet++) {
    const first = places.length / 3;
    const mark = Math.floor(sheet / RIBBON_LANES) + (sheet % RIBBON_LANES) / 4;
    for (let row = 0; row <= RIBBON_ROWS; row++) {
      for (let step = 0; step <= RIBBON_STEPS; step++) {
        places.push((2 * step) / RIBBON_STEPS - 1, row / RIBBON_ROWS, mark);
      }
    }
    for (let row = 0; row < RIBBON_ROWS; row++) {
      for (let step = 0; step < RIBBON_STEPS; step++) {
        const low = first + row * (RIBBON_STEPS + 1) + step;
        const high = low + RIBBON_STEPS + 1;
        corners.push(low, low + 1, high, high, low + 1, high + 1);
      }
    }
  }
  const ribbons = new BufferGeometry();
  ribbons.setAttribute("position", new Float32BufferAttribute(places, 3));
  ribbons.setIndex(corners);
  ribbons.boundingSphere = new Sphere(new Vector3(), 2);
  return ribbons;
}

function bandsOf(body: Body, giant: Giant): Band[] {
  const random = createRandom(body.seed + 17);
  const pick = (list: number[]) => {
    const at = random.next() * list.length;
    const first = new Color(list[Math.floor(at) % list.length]);
    return first.lerp(new Color(list[(Math.floor(at) + 1) % list.length]), at % 1);
  };
  return [1, -1].flatMap((side) => {
    const bands: Band[] = [];
    let from = giant.first * (0.85 + 0.3 * random.next());
    let width = giant.width;
    let dark = true;
    bands.push({ side, from: 0, to: from, dark: false, tint: new Color(giant.zones[0]) });
    while (from < giant.cap) {
      const to = from + width * (0.75 + 0.5 * random.next());
      bands.push({ side, from, to, dark, tint: pick(dark ? giant.belts : giant.zones) });
      from = to;
      width = Math.max(width * giant.narrowing, BAND_LEAST);
      dark = !dark;
    }
    return bands;
  });
}

function ripple(random: { next(): number }, steps: number): (at: number) => number {
  const values = Array.from({ length: steps + 1 }, () => 2 * random.next() - 1);
  return (at) => {
    const place = Math.max(0, Math.min(steps - 1e-6, at * steps));
    const share = place % 1;
    const eased = share * share * (3 - 2 * share);
    return values[Math.floor(place)] * (1 - eased) + values[Math.floor(place) + 1] * eased;
  };
}

function flowOf(giant: Giant, bands: Band[]): (height: number) => number {
  if (giant.jets === 0) {
    return (height) => {
      const share = MathUtils.smoothstep(Math.abs(height), 0, 1.25);
      return (giant.eastward ? 1 : -1) * (1 - 1.7 * share);
    };
  }
  return (height) => {
    const side = height < 0 ? -1 : 1;
    const level = Math.abs(height);
    const own = bands.filter((band) => band.side === side);
    const knots = [{ at: 0, speed: 0.8 }];
    own.forEach((band, index) => {
      const fade = Math.exp(-band.to / 0.8);
      knots.push({ at: band.to, speed: (index === 0 ? 1 : band.dark ? -0.4 : 0.75) * fade });
    });
    knots.push({ at: Math.PI / 2, speed: 0 });
    const next = Math.max(
      1,
      knots.findIndex((knot) => knot.at >= level),
    );
    const before = knots[next - 1];
    const after = knots[next];
    const share = (level - before.at) / Math.max(after.at - before.at, 1e-6);
    return giant.jets * (before.speed + (after.speed - before.speed) * Math.min(1, share));
  };
}

function chartOf(body: Body, giant: Giant, bands: Band[]): DataTexture {
  const random = createRandom(body.seed + 29);
  const coarse = ripple(random, 40);
  const fine = ripple(random, 130);
  const finest = ripple(random, 420);
  const flow = flowOf(giant, bands);
  const pole = new Color(giant.pole);
  const wisp = new Color(giant.wisp);
  const data = new Uint8Array(BAND_STEPS * 2 * 4);
  const shade = new Color();
  for (let step = 0; step < BAND_STEPS; step++) {
    const share = (step + 0.5) / BAND_STEPS;
    const height = (share - 0.5) * Math.PI;
    const level = Math.abs(height);
    const own = bands.filter((band) => band.side === (height < 0 ? -1 : 1));
    shade.copy(own[0].tint);
    let stir = 0.3;
    let puff = 0.15;
    own.slice(1).forEach((band, index) => {
      const soft = giant.edge * (0.5 + (2.5 * ((index * 7 + 3) % 5)) / 4);
      const within = MathUtils.smoothstep(level, band.from - soft, band.from + soft);
      shade.lerp(band.tint, within);
      if (band.dark && level > band.from && level < band.to) {
        const middle = Math.sin((Math.PI * (level - band.from)) / (band.to - band.from));
        const wide = MathUtils.smoothstep(band.to - band.from, 0.06, 0.14);
        shade.lerp(own[0].tint, 0.3 * wide * middle ** 3);
        shade.multiplyScalar(1 - 0.14 * giant.marked * (1 - middle));
      }
      const calm = MathUtils.clamp((band.to - band.from) / 0.12, 0.3, 1);
      stir += ((band.dark ? 1 : 0.3) * calm - stir) * within;
      puff += ((band.dark ? 1 : 0.1) - puff) * within;
      const brink = Math.exp(-(((level - band.from) / (2.5 * giant.edge + 0.012)) ** 2));
      stir += 0.5 * calm * brink;
      if (index === 0) {
        shade.lerp(wisp, giant.wispy * Math.exp(-(((level - band.from - 0.012) / 0.014) ** 2)));
      }
    });
    const capped = MathUtils.smoothstep(level, giant.cap - 0.12, giant.cap + 0.12);
    shade.lerp(pole, 0.85 * capped);
    stir += (0.8 - stir) * capped;
    puff += (0.7 - puff) * capped;
    const veins =
      1 + giant.veins * (0.9 * coarse(share) + 0.7 * fine(share) + 0.45 * finest(share));
    const at = step * 4;
    data[at] = 255 * Math.sqrt(MathUtils.clamp(shade.r * veins, 0, 1));
    data[at + 1] = 255 * Math.sqrt(MathUtils.clamp(shade.g * veins, 0, 1));
    data[at + 2] = 255 * Math.sqrt(MathUtils.clamp(shade.b * veins, 0, 1));
    data[at + 3] = 255 * MathUtils.clamp(puff, 0, 1);
    const below = (BAND_STEPS + step) * 4;
    data[below] = 255 * MathUtils.clamp(0.5 + 0.5 * flow(height), 0, 1);
    data[below + 1] = 255 * MathUtils.clamp(stir, 0, 1);
    data[below + 2] = 0;
    data[below + 3] = 255;
  }
  const chart = new DataTexture(data, BAND_STEPS, 2);
  chart.minFilter = LinearFilter;
  chart.magFilter = LinearFilter;
  chart.needsUpdate = true;
  return chart;
}

function gritOf(body: Body, hoop: Hoop): DataTexture {
  const random = createRandom(body.seed + 59);
  const coarse = ripple(random, 24);
  const fine = ripple(random, 150);
  const tint = new Color(hoop.tint);
  const from = hoop.parts[0][0];
  const to = hoop.parts[hoop.parts.length - 1][1];
  const data = new Uint8Array(RING_STEPS * 4);
  for (let step = 0; step < RING_STEPS; step++) {
    const share = (step + 0.5) / RING_STEPS;
    const radius = from + (to - from) * share;
    const whole = hoop.parts.reduce(
      (sum, [inner, outer, density]) =>
        sum +
        density *
          MathUtils.smoothstep(radius, inner - RING_EDGE, inner + RING_EDGE) *
          (1 - MathUtils.smoothstep(radius, outer - RING_EDGE, outer + RING_EDGE)),
      0,
    );
    const dense = MathUtils.clamp(whole * (1 + 0.25 * coarse(share) + 0.2 * fine(share)), 0, 1);
    const pale = (0.72 + 0.28 * dense) * (1 + 0.06 * fine(share));
    const at = step * 4;
    data[at] = 255 * Math.sqrt(MathUtils.clamp(tint.r * pale, 0, 1));
    data[at + 1] = 255 * Math.sqrt(MathUtils.clamp(tint.g * pale, 0, 1));
    data[at + 2] = 255 * Math.sqrt(MathUtils.clamp(tint.b * pale, 0, 1));
    data[at + 3] = 255 * dense;
  }
  const grit = new DataTexture(data, RING_STEPS, 1);
  grit.generateMipmaps = true;
  grit.minFilter = LinearMipmapLinearFilter;
  grit.magFilter = LinearFilter;
  grit.needsUpdate = true;
  return grit;
}

function profileTextureOf(body: Body, layers: Layer[]): DataTexture {
  return chart(profileOf(body.physics, layers), PROFILE_TEXELS, 2);
}

function seasoned(
  profile: DataTexture,
  spells: Spells,
  timely: { value: number },
): NonNullable<Look["season"]> {
  const texels = profile.image.data as Uint16Array;
  let drawn = Number.POSITIVE_INFINITY;
  return (phase, share) => {
    timely.value = share;
    if (share > 0 && Math.abs(phase - drawn) > SEASON_STEP) {
      wintersInto(
        (texel, sea, land) => {
          texels[4 * texel + 2] = DataUtils.toHalfFloat(sea);
          texels[4 * texel + 3] = DataUtils.toHalfFloat(land);
        },
        spells,
        phase,
      );
      profile.needsUpdate = true;
      drawn = phase;
    }
  };
}

function overcastTextureOf(clouds: Cloud[]): DataTexture {
  return chart(overcastOf(clouds), SKY_TEXELS, 1);
}

function stormsOf(body: Body, giant: Giant, bands: Band[]): Storm[] {
  const random = createRandom(body.seed + 43);
  const flow = flowOf(giant, bands);
  return giant.brews
    .flatMap((brew) => {
      const side = brew.side === 0 ? (random.next() < 0.5 ? -1 : 1) : brew.side;
      const own = bands.filter((band) => band.side === side);
      const band = own[Math.min(brew.band, own.length - 1)];
      const width = band.to - band.from;
      const size = Math.min(brew.size * width, 0.16);
      const level = (band.from + band.to) / 2 + (brew.seat * (width - 2 * size)) / 2;
      const year = (random.next() < 0.5 ? -1 : 1) * STORM_YEAR * (1 + random.next());
      const shear = flow(side * (level + 0.02)) - flow(side * (level - 0.02));
      const start = 2 * Math.PI * random.next();
      const gap = (2 * Math.PI) / Math.max(brew.count, 5);
      return Array.from({ length: brew.count }, (_, index) => ({
        height: side * (level + (index === 0 ? 0 : 0.012 * (2 * random.next() - 1))),
        turn: start + index * gap * (0.7 + 0.5 * random.next()),
        year,
        size: size * (index === 0 ? 1 : 0.7 + 0.3 * random.next()),
        stretch: brew.stretch,
        spin: shear * side > 0 ? -1 : 1,
        wake: brew.wake * (flow(side * (level - size)) < 0 ? -1 : 1),
        crest: brew.crest,
        tint: new Color(brew.tint),
        cover: brew.cover,
      }));
    })
    .slice(0, STORM_ROOM);
}

interface Dress {
  bands: DataTexture;
  mood: Vector3;
  stains: Vector4[];
  haze: Color;
  tone: Color;
}

function dressOf(body: Body, giant: Giant, lanes: Band[], storms: Storm[], haze: number): Dress {
  return {
    bands: chartOf(body, giant, lanes),
    mood: new Vector3(giant.stir, giant.streak, giant.puff),
    stains: Array.from({ length: STORM_ROOM }, (_, index) => {
      const storm = storms[index];
      return storm === undefined
        ? new Vector4(0, 0, 0, 0)
        : new Vector4(storm.tint.r, storm.tint.g, storm.tint.b, storm.cover);
    }),
    haze: new Color(haze),
    tone: meanOf(giant),
  };
}

export function createLooks(
  renderer: WebGLRenderer,
  system: Sketch,
): { looks: Look[]; lamps: Lamp[][]; tintOf(source: Body): Color } {
  const studio = createStudio(renderer);
  const every = system.bodies.map((body) => lampsOf(system, body.id));
  const lamps = every.map((list) => list.slice(0, LAMP_ROOM));
  const looks = system.bodies.map((body, id) =>
    studio.shape(
      body,
      lamps[id].map(({ source, seen, reach }) => ({
        seen,
        wide: system.bodies[source].physics.radius / reach,
        tint: studio.shineOf(system.bodies[source]),
        heat: shiningOf(system.bodies[source].physics),
      })),
      every[id].slice(LAMP_ROOM).reduce((sum, lamp) => sum + lamp.seen, 0),
      mateOf(system, body),
      fallingOf(body, system.bodies),
    ),
  );
  return { looks, lamps, tintOf: studio.shineOf };
}

export function createStudio(renderer: WebGLRenderer): Studio {
  const packed =
    !renderer.extensions.has("EXT_color_buffer_half_float") &&
    !renderer.extensions.has("EXT_color_buffer_float");
  const defines: Record<string, string> = packed ? { PACKED: "" } : {};
  const ball = new IcosahedronGeometry(1, 20);
  const sheet = new PlaneGeometry(2, 2);
  const ribbons = ribbonsOf();

  const press = new ShaderMaterial({
    vertexShader: BAKE_VERTEX,
    fragmentShader: BAKE_FRAGMENT,
    defines,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      seed: { value: 0 },
      shape: { value: new Vector3() },
      sea: { value: 0 },
      pits: { value: new Vector4(0, 1, 0, 0) },
      grain: { value: 1 },
      size: { value: 1 },
      face: { value: 0 },
    },
  });
  const forge = new ShaderMaterial({
    vertexShader: BAKE_VERTEX,
    fragmentShader: STAR_BAKE_FRAGMENT,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      seed: { value: 0 },
      size: { value: 1 },
      face: { value: 0 },
    },
  });
  const tools = (fragmentShader: string) =>
    new ShaderMaterial({
      vertexShader: BAKE_VERTEX,
      fragmentShader,
      defines,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        seed: { value: 0 },
        size: { value: 1 },
        face: { value: 0 },
        prior: { value: null as CubeTexture | null },
      },
    });
  const mill = new ShaderMaterial({
    vertexShader: BAKE_VERTEX,
    fragmentShader: GRAIN_BAKE_FRAGMENT,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      seed: { value: 0 },
      size: { value: GRAIN_SIZE },
      layer: { value: 0 },
    },
  });
  const stir = tools(GAS_STEP_FRAGMENT);
  const brew = tools(HEAP_FRAGMENT);
  const eyes = Array.from({ length: EYE_ROOM }, () => new Vector4(0, 1, 0, 1));
  const spins = eyes.map(() => 0);
  Object.assign(brew.uniforms, {
    eyes: { value: eyes },
    spins: { value: spins },
    gales: { value: 0 },
    habit: { value: new Vector4() },
  });
  const ladle = tools(HEAP_BAKE_FRAGMENT);
  const churn = tools(GAS_BAKE_FRAGMENT);
  const plate = new Mesh(sheet, press);
  const bench = new Scene();
  bench.add(plate);
  const lens = new OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const stamp = (target: WebGLCubeRenderTarget, tool: ShaderMaterial, body: Body) => {
    tool.uniforms.seed.value = body.seed;
    tool.uniforms.size.value = target.width;
    plate.material = tool;
    for (let face = 0; face < 6; face++) {
      tool.uniforms.face.value = face;
      tool.uniformsNeedUpdate = true;
      renderer.setRenderTarget(target, face);
      renderer.render(bench, lens);
    }
  };
  let grain: WebGL3DRenderTarget | null = null;
  const grind = (target: WebGL3DRenderTarget) => {
    const before = renderer.getRenderTarget();
    plate.material = mill;
    for (let layer = 0; layer < GRAIN_SIZE; layer++) {
      mill.uniforms.layer.value = (layer + 0.5) / GRAIN_SIZE;
      mill.uniformsNeedUpdate = true;
      renderer.setRenderTarget(target, layer);
      target.texture.generateMipmaps = layer === GRAIN_SIZE - 1;
      renderer.render(bench, lens);
    }
    renderer.setRenderTarget(before);
  };
  const grainOf = (): Data3DTexture => {
    if (grain === null) {
      grain = new WebGL3DRenderTarget(GRAIN_SIZE, GRAIN_SIZE, GRAIN_SIZE, {
        format: RedFormat,
        type: UnsignedByteType,
        generateMipmaps: true,
        minFilter: LinearMipmapLinearFilter,
        magFilter: LinearFilter,
        depthBuffer: false,
      });
      grain.texture.wrapS = RepeatWrapping;
      grain.texture.wrapT = RepeatWrapping;
      grain.texture.wrapR = RepeatWrapping;
      grind(grain);
    }
    return grain.texture;
  };
  renderer.domElement.addEventListener("webglcontextrestored", () => {
    if (grain !== null) {
      grind(grain);
    }
  });
  const fill = (target: WebGLCubeRenderTarget, body: Body) => {
    const before = renderer.getRenderTarget();
    const family = familyOf(body.physics);
    if (family === "star") {
      stamp(target, forge, body);
    } else if (family === "fluid") {
      const drafts = packed
        ? []
        : [0, 1].map(
            () =>
              new WebGLCubeRenderTarget(target.width, {
                type: HalfFloatType,
                generateMipmaps: false,
                minFilter: NearestFilter,
                magFilter: NearestFilter,
                depthBuffer: false,
              }),
          );
      churn.uniforms.prior.value = null;
      for (let step = 0; step < GAS_STEPS && drafts.length > 0; step++) {
        stir.uniforms.prior.value = step === 0 ? null : drafts[(step + 1) % 2].texture;
        stamp(drafts[step % 2], stir, body);
        churn.uniforms.prior.value = drafts[step % 2].texture;
      }
      stamp(target, churn, body);
      stir.uniforms.prior.value = null;
      churn.uniforms.prior.value = null;
      for (const draft of drafts) {
        draft.dispose();
      }
    } else {
      const pits = pitsOf(body);
      press.uniforms.shape.value.set(body.relief.frequency, body.relief.warp, body.relief.ridge);
      press.uniforms.sea.value = body.relief.sea ?? 0;
      press.uniforms.pits.value.set(pits.cover, pits.bowl, pits.lift, 0);
      press.uniforms.grain.value = Math.PI / 2 / target.width;
      stamp(target, press, body);
    }
    renderer.setRenderTarget(before);
  };
  const heap = (target: WebGLCubeRenderTarget, body: Body, weather: Weather) => {
    const before = renderer.getRenderTarget();
    weather.eyes.forEach(({ at, size, spin }, index) => {
      eyes[index].set(...at, size);
      spins[index] = spin;
    });
    brew.uniforms.gales.value = weather.eyes.length;
    brew.uniforms.habit.value.set(...weather.habit);
    const draft = new WebGLCubeRenderTarget(target.width, {
      type: packed ? UnsignedByteType : HalfFloatType,
      generateMipmaps: false,
      minFilter: LinearFilter,
      magFilter: LinearFilter,
      depthBuffer: false,
    });
    stamp(draft, brew, body);
    ladle.uniforms.prior.value = draft.texture;
    stamp(target, ladle, body);
    ladle.uniforms.prior.value = null;
    draft.dispose();
    renderer.setRenderTarget(before);
  };
  const mapOf = (size: number, rough: boolean) =>
    new WebGLCubeRenderTarget(size, {
      type: rough ? UnsignedByteType : HalfFloatType,
      generateMipmaps: true,
      minFilter: LinearMipmapLinearFilter,
      magFilter: LinearFilter,
      depthBuffer: false,
    });
  const bake = (body: Body, size: number): WebGLCubeRenderTarget => {
    const target = mapOf(size, packed || familyOf(body.physics) === "star");
    fill(target, body);
    return target;
  };
  const baked = (
    body: Body,
    slot: { value: CubeTexture | null },
    shown: Mesh[],
    sky: { weather: Weather; slot: { value: CubeTexture | null } } | null = null,
  ) => {
    let size = 0;
    let above: WebGLCubeRenderTarget | null = null;
    let far = false;
    let stripped = false;
    let target: WebGLCubeRenderTarget | null = null;
    const settle = () => {
      slot.value = target?.texture ?? null;
      shown.forEach((mesh, index) => {
        mesh.visible = target !== null && !far && !(stripped && index === 0);
      });
    };
    return {
      detail: () => size,
      relief() {
        if (target === null) {
          throw new Error(`${body.name} has no map yet`);
        }
        return target.texture;
      },
      refine(wanted: number) {
        if (wanted === size) {
          return;
        }
        const old = target;
        size = wanted;
        target = wanted === 0 ? null : bake(body, wanted);
        if (sky !== null) {
          const past = above;
          above = wanted === 0 ? null : mapOf(wanted, packed);
          if (above !== null) {
            heap(above, body, sky.weather);
          }
          sky.slot.value = above?.texture ?? null;
          past?.dispose();
        }
        settle();
        old?.dispose();
      },
      recede(next: boolean) {
        if (next !== far) {
          far = next;
          settle();
        }
      },
      bare(next: boolean) {
        if (next !== stripped) {
          stripped = next;
          settle();
        }
      },
      restore() {
        if (target !== null) {
          fill(target, body);
        }
        if (above !== null && sky !== null) {
          heap(above, body, sky.weather);
        }
      },
      release() {
        target?.dispose();
        above?.dispose();
        target = null;
        above = null;
        size = 0;
      },
    };
  };

  const shineOf = (source: Body) => {
    if (familyOf(source.physics) === "star") {
      return new Color(flameOf(source).tint).lerp(new Color(0xffffff), SHINE_PALE);
    }
    const [red, green, blue] = emberOf(shiningOf(source.physics));
    return new Color(red, green, blue).lerp(new Color(0xffffff), DIM_PALE);
  };

  const ignite = (body: Body, mate: Mate | null, falling: Falling | null): Look => {
    const flame = flameOf(body);
    const mold = molded(body, mate, ball);
    const girth = mold?.girth ?? body.radius;
    const brim = girth * (mold?.least ?? 1);
    const dark = darkPoleOf(body);
    const activity = createActivity(body.seed, flame, dark !== null);
    const roll = createRoll();
    const crowd = { value: 0 };
    const shuffle = 2 * Math.PI * createRandom(body.seed + 97).next();
    const prominences = createProminences(body.seed, flame);
    const drift = { value: 0 };
    const pace = Math.max(BOIL_LEAST, Math.min(1, flame.cells / SUN_CELLS)) / GRAIN_LIFE;
    const boil = new Vector4(0, 1, 0, 0);
    const screens = Array.from({ length: SCREEN_ROOM }, () => new Vector4(0, 0, 0, 0));
    const poles = Array.from({ length: SCREEN_ROOM }, () => new Vector4(0, 0, 0, 0));
    const suns = Array.from({ length: SCREEN_ROOM }, () => 0);
    const flow = new Vector2();
    const tint = new Color(flame.tint);
    const hue = tint.clone();
    const steep = new Vector3(...WAVES.map((wave) => WIEN / (wave * flame.kelvin)));
    const limb = (power: number, facing: number) =>
      MathUtils.lerp(LIMB_DEPTH, 1, facing) ** (LIMB * power);
    const glow = (shade: number, power: number, facing: number) =>
      1 - Math.exp(-EXPOSURE * shade * limb(power, facing));
    const overDisc = (sent: (facing: number) => number) => {
      let mean = 0;
      for (let step = 0; step < DISC_STEPS; step++) {
        const facing = (step + 0.5) / DISC_STEPS;
        mean += (2 * facing * sent(facing)) / DISC_STEPS;
      }
      return mean;
    };
    const disc = (shade: number, power: number) =>
      -Math.log(1 - overDisc((facing) => glow(shade, power, facing)));
    const dimmed = (power: number) => overDisc((facing) => limb(power, facing));
    const truly = glowOf(body.physics.heat);
    const streams = falling === null ? null : createStreams(falling, body.physics);
    const middle = new Color(
      truly.r / dimmed(steep.x),
      truly.g / dimmed(steep.y),
      truly.b / dimmed(steep.z),
    );
    const rim = new Color(
      glow(tint.r, steep.x, 0),
      glow(tint.g, steep.y, 0),
      glow(tint.b, steep.z, 0),
    );
    const shown = new Color(disc(tint.r, steep.x), disc(tint.g, steep.y), disc(tint.b, steep.z));
    const ember = shown.clone();
    const uniforms = {
      relief: { value: null as CubeTexture | null },
      granules: { value: grainOf() },
      pitch: {
        value: new Vector2(
          flame.cells / GRAIN_CELLS,
          (GRANULE_PACE * GRAIN_LIFE) / Math.max(flame.cells, SUN_CELLS),
        ),
      },
      regions: { value: roll.regions },
      plages: { value: roll.plages },
      spots: { value: roll.spots },
      crowd,
      flash: { value: activity.flash },
      burst: { value: 0 },
      boil: { value: boil },
      flow: { value: flow },
      tint: { value: tint },
      steep: { value: steep },
      traits: { value: new Vector3(flame.grain, flame.chill, flame.poles) },
      coarse: { value: flame.coarse },
      cut: { value: new Vector3(0, 1, 0) },
      ...(dark === null ? {} : { shade: { value: dark } }),
      ...(streams === null ? {} : { ...streams.skin, glows: { value: glowTable() } }),
    };
    if (falling !== null) {
      truly.add(landedLight(falling, body.physics.heat));
    }
    let opened: Cutaway | null = null;
    const frame = new Group();
    const globe = new Mesh(
      mold?.geometry ?? ball,
      new ShaderMaterial({
        vertexShader: STAR_VERTEX,
        fragmentShader: STAR_FRAGMENT,
        defines: {
          ...(mold === null ? {} : { UNEVEN: "" }),
          ...(dark === null ? {} : { SHADED: "" }),
          ...(streams === null ? {} : { FED: "", ...streams.defines }),
        },
        uniforms,
      }),
    );
    globe.visible = false;
    globe.onBeforeRender = (_renderer, _scene, camera) => {
      crowd.value = sift(activity, sightOf(camera, globe), roll);
    };
    const flare = new Mesh(
      sheet,
      new ShaderMaterial({
        vertexShader: FLARE_VERTEX,
        fragmentShader: FLARE_FRAGMENT,
        blending: AdditiveBlending,
        transparent: true,
        depthWrite: false,
        uniforms: {
          relief: uniforms.relief,
          fuzz: { value: Math.min(1, flame.grain / 0.02) },
          screens: { value: screens },
          poles: { value: poles },
          suns: { value: suns },
          rim: { value: rim },
          reach: { value: girth * FLARE_REACH },
          girth: { value: brim },
        },
      }),
    );
    flare.frustumCulled = false;
    const plumes = new Mesh(
      ribbons,
      new ShaderMaterial({
        vertexShader: PROMINENCE_VERTEX,
        fragmentShader: PROMINENCE_FRAGMENT,
        transparent: true,
        depthWrite: false,
        side: DoubleSide,
        uniforms: {
          relief: uniforms.relief,
          seats: { value: prominences.seats },
          leans: { value: prominences.leans },
          forms: { value: prominences.forms },
          screens: { value: screens },
          suns: { value: suns },
          tint: { value: new Color(1, 0.25, 0.25).multiplyScalar(rim.r) },
          drift,
        },
      }),
    );
    plumes.visible = false;
    plumes.frustumCulled = false;
    let measured = false;
    const aura = () => {
      flare.material.visible = opened === null && !measured;
      plumes.material.visible = opened === null && !measured;
      if (streams?.mesh) {
        streams.mesh.visible = opened === null;
      }
    };
    const { release, ...surfaced } = baked(body, uniforms.relief, [globe, plumes]);
    globe.scale.setScalar(girth);
    plumes.scale.setScalar(brim);
    frame.add(globe, flare, plumes);
    if (streams?.mesh) {
      streams.mesh.scale.setScalar(girth);
      frame.add(streams.mesh);
    }

    const beat = (age: number) => {
      const cycle = Math.floor(age);
      const share = age - cycle;
      return {
        shift: (cycle * GOLDEN_TURN + shuffle) % (2 * Math.PI),
        weight:
          MathUtils.clamp(share / GRAIN_FADE, 0, 1) *
          MathUtils.clamp((0.5 + GRAIN_FADE - share) / GRAIN_FADE, 0, 1),
        share,
      };
    };

    return {
      body,
      frame,
      girth,
      ball: girth,
      flat: 1,
      wrap: (falling?.around ?? 0) * girth,
      clear: () => 1,
      halo: girth * FLARE_REACH,
      screens,
      poles,
      casters: [],
      bulbs: [],
      suns,
      tone: hue,
      soil: 0,
      ember,
      shines: [],
      dusk: 0,
      paint: null,
      skyless: false,
      toward: mold === null || mate === null ? null : mate.body.id,
      ...surfaced,
      warm: () => false,
      falling,
      torn: streams?.torn ?? null,
      gas: streams?.mesh ?? null,
      hold: (up) => {
        streams?.hold(up);
      },
      measure(on, passing) {
        measured = on;
        if (on && mold !== null && mate !== null && !mold.geometry.hasAttribute("uneven")) {
          const face = faceOf(body, mate, passing);
          const shares = sentBy(mold.geometry, mold.mean, face);
          mold.geometry.setAttribute("uneven", unevenOf(shares, body.physics.heat));
        }
        tint.copy(on ? middle : hue);
        ember.copy(on ? truly : shown);
        streams?.measure(on);
        aura();
      },
      lend() {},
      light(_rays, _chart, tick) {
        const one = beat(tick * pace);
        const two = beat(tick * pace + 0.5);
        boil.set(one.shift, one.weight, two.shift, two.weight);
        flow.set(one.share, two.share);
        activity.turn(tick);
        uniforms.burst.value = activity.burst;
        prominences.turn(tick);
        drift.value = tick * PROMINENCE_DRIFT;
        streams?.turn(tick / body.day);
      },
      cut(section) {
        opened?.dispose();
        opened =
          section === null
            ? null
            : createCutaway(globe, uniforms.cut, section, {
                lump: new Vector4(0, 1, 1, 1),
                seed: body.seed,
                tone: hue,
                star: true,
                sky: hue,
                radius: section.radius,
              });
        aura();
        return opened;
      },
      dispose() {
        opened?.dispose();
        release();
        mold?.geometry.dispose();
        globe.material.dispose();
        plumes.material.dispose();
        flare.material.dispose();
        streams?.mesh?.geometry.dispose();
        streams?.mesh?.material.dispose();
      },
    };
  };

  const hollow = (body: Body): Look => {
    const frame = new Group();
    const shadow = new Mesh(ball, new MeshBasicMaterial({ color: 0x000000 }));
    const girth = SHADOW * body.radius;
    const dark = new Color(0, 0, 0);
    const blank = new CubeTexture();
    const shown = { size: 0, far: false };
    const settle = () => {
      shadow.visible = shown.size > 0 && !shown.far;
    };
    shadow.scale.setScalar(girth);
    settle();
    frame.add(shadow);
    return {
      body,
      frame,
      girth,
      ball: girth,
      flat: 1,
      wrap: 0,
      clear: () => 1,
      halo: 0,
      screens: [],
      poles: [],
      casters: [],
      bulbs: [],
      suns: [],
      tone: dark,
      soil: 0,
      ember: dark,
      shines: [],
      dusk: 0,
      paint: null,
      skyless: false,
      toward: null,
      detail: () => shown.size,
      relief: () => blank,
      bare() {},
      light() {},
      lend() {},
      warm: () => false,
      hold() {},
      measure() {},
      refine(wanted) {
        shown.size = wanted;
        settle();
      },
      recede(next) {
        shown.far = next;
        settle();
      },
      restore() {},
      cut: () => null,
      dispose() {
        shadow.material.dispose();
        blank.dispose();
      },
    };
  };

  const shape = (
    body: Body,
    lamps: Glare[],
    spare = 0,
    mate: Mate | null = null,
    falling: Falling | null = null,
  ): Look => {
    const family = familyOf(body.physics);
    if (family === "star") {
      return holeOf(body.physics) ? hollow(body) : ignite(body, mate, falling);
    }
    const seen = lamps.map((lamp) => lamp.seen);
    const giant = family === "fluid" ? giantOf(body, seen, spare) : null;
    const skin = giant === null ? skinOf(body, seen, spare) : null;
    const suns = Array.from({ length: LAMP_ROOM + LENT_ROOM }, () => new Vector3());
    const shines = suns.map(() => new Color(0, 0, 0));
    const bulbs = suns.map(() => new Vector4());
    const spans = suns.map(() => 0);
    const casters = Array.from({ length: CAST_ROOM }, () => new Vector4());
    const dusk = { value: 0 };
    const wet = body.relief.sea !== null;
    const palette = Array.from(
      { length: PALETTE_ROOM },
      (_, index) => new Color(skin?.palette[index] ?? 0),
    );
    const veil = new Vector3(...(skin?.veil ?? [0, 0, 0]));
    const rim = rimOf(body.physics, veil.toArray());
    const clouds = skin === null ? [] : cloudsSeen(body);
    const led = new Vector2(clouds[0]?.led ?? 0, clouds[1]?.led ?? 0);
    const weather = weatherOf(body, clouds.length === 0);
    const skyless =
      skin !== null && veil.lengthSq() === 0 && clouds.length === 0 && skin.streaks === 0;
    const overcast = clouds.length === 0 ? null : overcastTextureOf(clouds);
    const over = (cloud: Cloud | undefined) =>
      new Vector3(...veilOf(body.physics, cloud?.above ?? 1));
    const haze = new Color(giant?.haze ?? 0);
    let reckoned: Dress | null = null;
    const airless = giant === null ? airlessOf(body.physics) : 0;
    const lanes = giant === null ? [] : bandsOf(body, giant);
    const storms = giant === null ? [] : stormsOf(body, giant, lanes);
    const spots = Array.from({ length: STORM_ROOM }, () => new Vector4(1, 0, 0, 0));
    const sweeps = Array.from({ length: STORM_ROOM }, () => new Vector3());
    const rises = Array.from({ length: STORM_ROOM }, () => new Vector3());
    const stream = new Vector4(0, 1, 0, 0);
    const shift = new Vector2();
    const flat = 1 - flatnessOf(body.physics);
    const lump = skin === null ? new Vector4(0, 1, 1, 1) : new Vector4(...skin.lump);
    const girth = body.radius / Math.cbrt(lump.y * lump.z * lump.w);
    const hoop = hoopOf(body);
    const grit = hoop === null ? null : gritOf(body, hoop);
    const drawn = giant === null ? null : dressOf(body, giant, lanes, storms, giant.haze);
    const reach =
      hoop === null
        ? new Vector2(0, 0)
        : new Vector2(hoop.parts[0][0], hoop.parts[hoop.parts.length - 1][1]);
    const sunny = new Vector3(1, 0, 0);
    const upright = new Quaternion();
    const embers = new Vector4();
    const melt = new Vector2();
    const warm = new Vector2();
    const rime = rimeOf(body.physics);
    const layers = layersOf(body.physics, LAYER_ROOM);
    const clime = new Vector4(
      rime.share > 0 && (wet || (skin?.frosted ?? 0) > 0) ? 1 : 0,
      skin?.lift ?? 0,
      skin?.snowy ?? 0,
      wet ? 1 : 0,
    );
    const profile = skin === null ? null : profileTextureOf(body, layers);
    const timely = { value: 0 };
    const toward = new Vector3(0, 1, 0);
    const evened = toward.clone();
    const quads = (count: number) => Array.from({ length: count }, () => new Vector4());
    const rims = [
      { edges: rime.sea, into: quads(3) },
      { edges: rime.land, into: quads(3) },
    ];
    const laid = quads(3 * LAYER_ROOM);
    for (let at = 0; at < LAYER_ROOM; at++) {
      rims.push({ edges: layers[at]?.edges ?? [], into: laid.slice(3 * at, 3 * at + 3) });
    }
    const even = () => {
      for (const { edges, into } of rims) {
        const { spans, softs, steeps } = brimOf(body, edges, toward);
        into[0].set(...spans);
        into[1].set(...softs);
        into[2].set(...steeps);
      }
      evened.copy(toward);
    };
    if (skin !== null) {
      even();
    }
    const beam = new Color(0, 0, 0);
    const gleam = new Color(0, 0, 0);
    const ember = new Color(0, 0, 0);
    const fade = RING_GLEAM / Math.max(1, (reach.x + reach.y) / 2) ** 3;
    let warmth = body.physics.heat;
    let measured = false;
    const hueOf = (lamp: Glare) => (measured ? balanced(lightOf(lamp.heat)) : lamp.tint);
    const relit = () => {
      const season = (measured ? measuredOf : seasonOf)(body, seen, warmth, spare);
      const [red, green, blue, strength] = season.ember;
      const vented = measured && giant !== null ? (VENT_FACED * (1 + giant.vents)) / 2 : 1;
      embers.set(red, green, blue, strength / vented);
      melt.set(...season.melt);
      warm.set(...season.warm);
      lamps.forEach((lamp, at) => {
        shines[at].copy(hueOf(lamp)).multiplyScalar(season.shown.lamps[at]);
      });
      dusk.value = season.shown.sky;
      if (grit !== null) {
        const cast = giant === null ? 0 : seenGlow(warmth) * fade;
        const hooped = measured
          ? { lamps: [...seen, cast].map((light) => light / Math.PI) }
          : shownLight([...seen, cast], 0, spare);
        if (lamps.length > 0) {
          beam.copy(hueOf(lamps[0])).multiplyScalar(hooped.lamps[0]);
        }
        gleam.setRGB(red, green, blue).multiplyScalar(hooped.lamps[seen.length]);
      }
      const bared = giant === null ? glowShare(season.warm) * (1 - (skin?.shroud ?? 0)) : 1;
      ember
        .setRGB(red, green, blue)
        .multiplyScalar((measured ? 1 : SPECK_EMBER) * strength * bared);
    };
    relit();
    const heaps = { value: null as CubeTexture | null };
    const edge = giant === null ? null : fringeOf(body.physics, giant.air);
    const uniforms = {
      relief: { value: null as CubeTexture | null },
      palette: { value: palette },
      haze: { value: haze },
      suns: { value: suns },
      shines: { value: shines },
      bulbs: { value: bulbs },
      spans: { value: spans },
      casters: { value: casters },
      dusk,
      chart: { value: 0 },
      air: { value: giant?.air ?? 0 },
      airless: { value: airless },
      veil: { value: veil },
      thin: { value: edge?.thin ?? rim.thin },
      brimmed: { value: edge?.depth ?? 0 },
      dip: { value: rim.dip },
      groundless: { value: rim.groundless },
      girth: { value: body.radius },
      aloft: { value: new Vector3(...rim.aloft) },
      fog: { value: new Color(skin?.fog ?? 0xffffff) },
      stream: { value: stream },
      shift: { value: shift },
      squash: { value: 1 / flat ** 2 },
      grit: { value: grit },
      hoop: { value: reach },
      sunny: { value: sunny },
      ember: { value: embers },
      lump: { value: lump },
      seed: { value: body.seed },
      cut: { value: new Vector3(0, 1, 0) },
      ...(skin === null
        ? {}
        : {
            melt: { value: melt },
            warm: { value: warm },
            mirror: { value: mirrorOf(lamps[0]?.wide ?? 0) },
            ramp: {
              value: wet
                ? new Vector2(0, Math.max(RISE_LEAST, body.relief.peak - (body.relief.sea ?? 0)))
                : new Vector2(skin.low, skin.span),
            },
            clime: { value: clime },
            frosted: { value: skin.frosted },
            seaLevel: { value: body.relief.sea ?? 0 },
            layers: { value: laid },
            depths: {
              value: layers.some((layer) => layer.liquid)
                ? depthsOf(body, DEPTH_ROOM)
                : Array.from({ length: DEPTH_ROOM }, () => 0),
            },
            layerTones: {
              value: Array.from({ length: LAYER_ROOM }, (_, at) => {
                const shade = new Color(layers[at]?.tone ?? 0);
                return new Vector4(shade.r, shade.g, shade.b, layers[at]?.liquid ? 1 : 0);
              }),
            },
            coats: {
              value: Array.from({ length: LAYER_ROOM }, (_, at) => layers[at]?.coat ?? 0),
            },
            held: { value: rims[0].into },
            snowed: { value: rims[1].into },
            profile: { value: profile },
            timely,
            thaw: { value: new Vector2(...rime.thaw) },
            toward: { value: toward },
            marks: {
              value: new Vector4(
                skin.patch,
                skin.belted,
                skin.cracks,
                body.relief.craters > 0 ? 1 : 0,
              ),
            },
            deck: { value: new Vector2(clouds.length > 0 ? 1 : 0, skin.streaks) },
            heaps,
            overcast: { value: overcast },
            heavy: { value: new Vector2(clouds[0]?.depth ?? 0, clouds[1]?.depth ?? 0) },
            oversOne: { value: over(clouds[0]) },
            oversTwo: { value: over(clouds[1]) },
            winds: { value: new Vector3(...weather.winds) },
            led: { value: led },
            relish: { value: skin.bump },
          }),
      ...(giant === null
        ? {}
        : {
            vents: { value: giant.vents },
            bands: { value: drawn?.bands },
            mood: { value: drawn?.mood },
            gales: { value: storms.length },
            storms: { value: spots },
            sweeps: { value: sweeps },
            rises: { value: rises },
            whirls: {
              value: Array.from({ length: STORM_ROOM }, (_, index) => {
                const storm = storms[index];
                return storm === undefined
                  ? new Vector4(1, 0, 0, 0)
                  : new Vector4(storm.stretch, storm.spin, storm.wake * WAKE_SHIFT, storm.crest);
              }),
            },
            stains: { value: drawn?.stains },
          }),
    };
    const shown: Mesh[] = [];
    const { release, ...surface } = baked(
      body,
      uniforms.relief,
      shown,
      clouds.length > 0 || (skin?.streaks ?? 0) > 0 ? { weather, slot: heaps } : null,
    );

    const frame = new Group();
    const globe = new Mesh(
      ball,
      new ShaderMaterial({
        vertexShader: LUMP_VERTEX,
        fragmentShader: bodyFragment(giant !== null),
        defines: skyless ? { ...defines, SKYLESS: "" } : defines,
        uniforms,
      }),
    );
    globe.scale.set(girth, girth * flat, girth);
    globe.onBeforeRender = () => {
      uniforms.girth.value = globe.matrixWorld.getMaxScaleOnAxis();
    };
    globe.frustumCulled = lump.x === 0;
    globe.visible = false;
    shown.push(globe);
    frame.add(globe);

    const parts: Mesh<IcosahedronGeometry | RingGeometry, ShaderMaterial>[] = [globe];
    let aired = 0;
    const thin = edge?.thin ?? rim.thin;
    const grazed = edge?.depth ?? 2 * rim.aloft[1] * levelOf(thin);
    if (edge !== null) {
      const reach = (1 + edge.top) * FRINGE_SLACK;
      aired = reach;
      const eye = new Vector3();
      const fringe = new Mesh(
        ball,
        new ShaderMaterial({
          vertexShader: FRINGE_VERTEX,
          fragmentShader: FRINGE_FRAGMENT,
          side: BackSide,
          transparent: true,
          depthWrite: false,
          uniforms: {
            haze: uniforms.haze,
            suns: uniforms.suns,
            shines: uniforms.shines,
            bulbs: uniforms.bulbs,
            casters: uniforms.casters,
            girth: uniforms.girth,
            dusk,
            squash: uniforms.squash,
            eye: { value: eye },
            fringe: { value: new Vector3(reach, edge.thin, edge.depth) },
          },
        }),
      );
      fringe.scale.copy(globe.scale).multiplyScalar(reach);
      fringe.onBeforeRender = (_renderer, _scene, camera) => {
        fringe.worldToLocal(eye.setFromMatrixPosition(camera.matrixWorld));
      };
      fringe.visible = false;
      shown.push(fringe);
      frame.add(fringe);
      parts.push(fringe);
    } else if (rim.top > 0) {
      const reach = (1 + rim.top) * FRINGE_SLACK;
      const eye = new Vector3();
      const shell = new Mesh(
        ball,
        new ShaderMaterial({
          vertexShader: SHELL_VERTEX,
          fragmentShader: SHELL_FRAGMENT,
          side: BackSide,
          transparent: true,
          premultipliedAlpha: true,
          depthWrite: false,
          uniforms: {
            fog: uniforms.fog,
            suns: uniforms.suns,
            shines: uniforms.shines,
            bulbs: uniforms.bulbs,
            casters: uniforms.casters,
            girth: uniforms.girth,
            dusk,
            squash: uniforms.squash,
            chart: uniforms.chart,
            thin: uniforms.thin,
            dip: uniforms.dip,
            reach: { value: reach },
            aloft: uniforms.aloft,
            veil: uniforms.veil,
            eye: { value: eye },
          },
        }),
      );
      shell.scale.copy(globe.scale).multiplyScalar(reach);
      shell.onBeforeRender = (_renderer, _scene, camera) => {
        shell.worldToLocal(eye.setFromMatrixPosition(camera.matrixWorld));
        uniforms.girth.value = shell.matrixWorld.getMaxScaleOnAxis() / reach;
      };
      aired = reach;
      shell.visible = false;
      shown.push(shell);
      frame.add(shell);
      parts.push(shell);
    }

    const ringFade = { value: 1 };
    const hidden = parts.slice(1);
    let opened: Cutaway | null = null;
    if (grit !== null) {
      const ring = new Mesh(
        new RingGeometry(reach.x * (1 - RING_SLACK), reach.y * (1 + RING_SLACK), 128, 1).rotateX(
          -Math.PI / 2,
        ),
        new ShaderMaterial({
          vertexShader: RING_VERTEX,
          fragmentShader: RING_FRAGMENT,
          side: DoubleSide,
          transparent: true,
          premultipliedAlpha: true,
          depthWrite: false,
          uniforms: {
            grit: { value: grit },
            hoop: { value: reach },
            sunny: { value: sunny },
            shine: { value: beam },
            inner: { value: gleam },
            squash: uniforms.squash,
            fade: ringFade,
          },
        }),
      );
      ring.scale.setScalar(body.radius);
      ring.renderOrder = RING_ORDER;
      frame.add(ring);
      parts.push(ring);
    }

    const tone = new Color(0, 0, 0);
    if (drawn !== null) {
      tone.copy(drawn.tone);
    } else if (skin !== null) {
      tone.copy(palette[3]).lerp(palette[4], 0.5);
      tone.lerp(palette[1], 0.8 * floodedOf(body.physics));
      tone.lerp(palette[6], rime.afloat + skin.frosted * (rime.share - rime.afloat));
      for (const layer of layers) {
        tone.lerp(new Color(layer.tone), layer.cover * layer.coat);
      }
      const fog = new Color(skin.fog);
      tone.lerp(new Color(0xffffff), whiteOf(clouds));
      const [red, green, blue] = skin.veil.map((depth) => Math.exp(-SPECK_SLANT * depth));
      tone.r = fog.r + (tone.r - fog.r) * red;
      tone.g = fog.g + (tone.g - fog.g) * green;
      tone.b = fog.b + (tone.b - fog.b) * blue;
    }

    const wear = (dress: Dress) => {
      haze.copy(dress.haze);
      tone.copy(dress.tone);
      const { bands, mood, stains } = uniforms as Paint;
      bands.value = dress.bands;
      mood.value = dress.mood;
      stains.value = dress.stains;
    };

    return {
      body,
      frame,
      girth: body.radius * Math.max(1, RING_VIEW * reach.y),
      ball:
        lump.x > 0
          ? girth * Math.min(lump.y, lump.z, lump.w) * (1 - LUMP_SWELL * lump.x)
          : body.radius,
      flat: lump.x > 0 ? 1 : flat,
      clear: (reach) => Math.exp(-grazed * Math.exp((1 - reach) / thin)),
      wrap: Math.max(aired * girth, grit === null ? 0 : reach.y * (1 + RING_SLACK) * body.radius),
      halo: 0,
      screens: [],
      poles: [],
      casters,
      bulbs,
      suns: [],
      tone,
      soil: airless * soilOf(lumaOf([tone.r, tone.g, tone.b])),
      ember,
      shines,
      get dusk() {
        return dusk.value;
      },
      paint: skin === null ? null : uniforms,
      skyless,
      toward: null,
      ...surface,
      warm(heat, glare) {
        const moved = seen.some((was, at) => Math.abs(glare[at] - was) > GLARE_STEP * was);
        if (!moved && Math.abs(heat - warmth) < WARM_STEP) {
          return false;
        }
        warmth = heat;
        seen.forEach((_, at) => {
          seen[at] = glare[at];
        });
        relit();
        return true;
      },
      ...(profile === null || rime.spells === null
        ? {}
        : { season: seasoned(profile, rime.spells, timely) }),
      hold() {},
      measure(on) {
        measured = on;
        if (giant !== null && drawn !== null) {
          if (on && reckoned === null) {
            const told = reckonedOf(giant, body.physics);
            const lit = meanOf(told).getHex();
            reckoned = dressOf(body, told, bandsOf(body, told), stormsOf(body, told, lanes), lit);
          }
          wear(on && reckoned !== null ? reckoned : drawn);
        }
        relit();
      },
      lend(lent) {
        for (let at = 0; at < LENT_ROOM; at++) {
          const { ray, span, light } = lent[at] ?? UNLENT;
          suns[LAMP_ROOM + at].copy(ray);
          shines[LAMP_ROOM + at].copy(light);
          spans[LAMP_ROOM + at] = span;
        }
      },
      light(rays, chart, tick) {
        for (let at = 0; at < LAMP_ROOM; at++) {
          suns[at].copy(rays[at] ?? NOWHERE);
        }
        uniforms.chart.value = chart;
        if (grit !== null || rime.facing || led.x + led.y > 0) {
          sunny.copy(suns[0]).applyQuaternion(frame.getWorldQuaternion(upright).invert());
        }
        if (rime.facing && sunny.lengthSq() > 0.25) {
          toward.copy(sunny).normalize();
          if (toward.dot(evened) < EVENED_WITHIN) {
            even();
          }
        }
        if (giant === null && heaps.value === null) {
          return;
        }
        const [life, lap] = giant === null ? [SKY_LIFE, SKY_TURN] : [FLOW_LIFE, JET_TURN];
        const beat = (age: number, offset: number) => {
          const cycle = Math.floor(age);
          const share = age - cycle;
          return {
            lag: (share - 0.5) * ((2 * Math.PI * life) / lap),
            weight: 1 - Math.abs(2 * share - 1),
            turn: ((cycle + offset) * GOLDEN_TURN) % (2 * Math.PI),
          };
        };
        const one = beat(tick / life, 0);
        const two = beat(tick / life + 0.5, 0.5);
        const whole = Math.hypot(one.weight, two.weight);
        stream.set(one.lag, one.weight / whole, two.lag, two.weight / whole);
        shift.set(one.turn, two.turn);
        storms.forEach((storm, index) => {
          const angle = storm.turn + (2 * Math.PI * tick) / storm.year;
          const level = Math.cos(storm.height);
          const lift = Math.sin(storm.height);
          const span = storm.size + STORM_LEAST;
          spots[index].set(level * Math.cos(angle), lift, level * Math.sin(angle), storm.size);
          sweeps[index]
            .set(Math.sin(angle), 0, -Math.cos(angle))
            .divideScalar(storm.stretch * span);
          rises[index]
            .set(-lift * Math.cos(angle), level, -lift * Math.sin(angle))
            .divideScalar(span);
        });
      },
      cut(section) {
        opened?.dispose();
        opened =
          section === null
            ? null
            : createCutaway(globe, uniforms.cut, section, {
                lump,
                seed: body.seed,
                tone,
                star: false,
                sky: fogOf(body.physics),
                radius: seenRadius(body.physics),
              });
        for (const part of hidden) {
          part.material.visible = opened === null;
        }
        ringFade.value = opened === null ? 1 : RING_FADE;
        return opened;
      },
      dispose() {
        opened?.dispose();
        release();
        grit?.dispose();
        drawn?.bands.dispose();
        reckoned?.bands.dispose();
        profile?.dispose();
        overcast?.dispose();
        for (const part of parts) {
          part.material.dispose();
          if (part.geometry !== ball) {
            part.geometry.dispose();
          }
        }
      },
    };
  };

  return { shineOf, shape };
}
