import type { Body } from "@barycenter/nature";
import {
  AdditiveBlending,
  BackSide,
  Box3,
  BoxGeometry,
  type BufferGeometry,
  CylinderGeometry,
  DataTexture,
  FloatType,
  Group,
  MathUtils,
  Mesh,
  NearestFilter,
  type Quaternion,
  RGBAFormat,
  ShaderMaterial,
  SphereGeometry,
  Vector2,
  Vector3,
  Vector4,
} from "three";
import { brookMap, brookOf, clearThrough } from "./brooks.ts";
import { glowOf } from "./looks.ts";
import {
  blownWhole,
  fallIn,
  HEAT_UNIT,
  heapedAt,
  type Ledge,
  landedAt,
  type Passing,
  raisedBy,
  turnAt,
  warmthOf,
} from "./passing.ts";
import {
  BROOK_FRAGMENT,
  GLOW_CELLS,
  GLOW_SPAN,
  PLAIN_VERTEX,
  SPLASH_FRAGMENT,
  SWIRL_FRAGMENT,
} from "./shaders.ts";
import { keepEye } from "./sight.ts";
import { RADIATION } from "./spectra.ts";
import {
  boundsOf,
  FLECK_CELLS,
  grainOf,
  LIFE,
  profileOf,
  RING_ROOM,
  SEETHING,
  stirOf,
  struckAt,
  swirlsOf,
  waveMean,
  weaveOf,
} from "./swirls.ts";

const DARK = -60;
const SPOT_LIFT = 1.004;
const SPLASH_ROOM = 4;
const SIDES = 32;
const AXES = ["x", "y", "z"] as const;

export interface Whirls {
  mesh: Group;
  eye: Vector3;
  reach: number;
  place(from: Vector3, to: Vector3, stance: Quaternion): void;
  watch(eye: Vector3): void;
  turn(seconds: number): void;
  passing(from: Vector3, to: Vector3): number;
}

interface Glows {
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

function glowTable(): DataTexture {
  const table = new DataTexture(glowsOf(), GLOW_CELLS, 1, RGBAFormat, FloatType);
  table.minFilter = NearestFilter;
  table.magFilter = NearestFilter;
  table.needsUpdate = true;
  return table;
}

export function shadeThrough(
  ledges: Pick<Ledge, "at" | "high" | "depth">[],
  from: Vector3,
  to: Vector3,
  raised: (at: number, bend: number) => number = () => 1,
): number {
  const toward = to.clone().sub(from);
  const far = toward.length();
  toward.divideScalar(far);
  const level = Math.max(toward.x ** 2 + toward.z ** 2, 1e-12);
  const along = from.x * toward.x + from.z * toward.z;
  const start = from.x ** 2 + from.z ** 2;
  const rim = ledges[ledges.length - 1].at;
  if (along ** 2 < level * (start - rim ** 2)) {
    return 1;
  }
  const met = ledges
    .flatMap(({ at, high, depth }) => {
      const inside = along ** 2 - level * (start - at ** 2);
      return inside < 0
        ? []
        : [-1, 1].map((side) => {
            const gone = (side * Math.sqrt(inside) - along) / level;
            const bend = Math.atan2(-(from.z + gone * toward.z), from.x + gone * toward.x);
            return { gone, high: high * raised(at, bend), depth };
          });
    })
    .filter(({ gone }) => gone > 0 && gone < far)
    .sort((left, right) => left.gone - right.gone);
  const slant = Math.max(Math.abs(toward.y), 1e-3);
  let clear = 1;
  let last = { height: from.y, within: Math.hypot(from.x, from.z) < rim };
  for (const { gone, high, depth } of met) {
    const height = from.y + toward.y * gone;
    if (Math.abs(height) < high) {
      return 0;
    }
    if (last.within && height * last.height < 0) {
      clear *= Math.exp(-depth / slant);
    }
    last = { height, within: true };
  }
  return last.within && to.y * last.height < 0 && Math.hypot(to.x, to.z) < rim ? 0 : clear;
}

function swirlIn(giver: Body, taker: Body, passing: Passing, glows: Glows) {
  const { apart, ledges, landing, stations } = passing;
  const [first, rim] = [ledges[0], ledges[ledges.length - 1]];
  const { mass, heat, radius } = taker.physics;
  const share = (giver.physics.radius / apart) ** 2;
  const lamp = glowOf(giver.physics.heat).multiplyScalar(share);
  const pair = turnAt(mass + giver.physics.mass, apart);
  const swirls = swirlsOf(ledges, mass, pair);
  const { wide, high } = boundsOf(passing, swirls);
  const { cells, long } = weaveOf(ledges);
  const { grain, steep } = grainOf(long);
  const stir = stirOf(ledges, mass);
  const rings = new Float32Array(4 * RING_ROOM);
  stir.tell(0, 0, rings);
  const uniforms = {
    profile: { value: profileOf(ledges, swirls) },
    grain: { value: grain },
    glows,
    eye: { value: new Vector3() },
    shape: {
      value: new Vector4(
        first.at / apart,
        rim.at / apart,
        Math.log(rim.at / first.at),
        ledges.length,
      ),
    },
    bounds: { value: new Vector4(wide, high, radius / apart, (rim.at - rim.high) / apart) },
    star: {
      value: new Vector2(warmthOf(heat), steep * Math.hypot(cells[0], 0.75 * LIFE * cells[1])),
    },
    lamp: { value: glowOf(heat) },
    donor: { value: new Vector4(...lamp.toArray(), share * warmthOf(giver.physics.heat)) },
    blow: {
      value: new Vector4(warmthOf(landing.heat), landing.front, landing.long, landing.wide / apart),
    },
    raise: { value: landing.raise },
    broad: { value: 0.5 * Math.sqrt(share) },
    weave: { value: new Vector4(...cells, SEETHING, 1 / waveMean()) },
    tile: { value: new Vector2(1 / FLECK_CELLS, 1 / long) },
    rings: { value: rings },
    foot: { value: landedAt(stations) },
    ringed: { value: stir.rings },
    pair: { value: pair / stir.slowest },
    texel: { value: 1e-3 },
  };
  const across = wide / Math.cos(Math.PI / SIDES);
  let last = 0;
  return {
    geometry: new CylinderGeometry(across, across, 2 * high, SIDES),
    material: { vertexShader: PLAIN_VERTEX, fragmentShader: SWIRL_FRAGMENT, uniforms },
    turn(seconds: number) {
      stir.tell(seconds, Math.abs(seconds - last), rings);
      last = seconds;
    },
  };
}

function splashOn(taker: Body, passing: Passing, glows: Glows) {
  const { apart, stations, landing } = passing;
  const { front, long, still, light, wide, heat } = landing;
  const { radius } = taker.physics;
  const [before, last] = stations.slice(-2);
  const [east, north] = [last.x - before.x, last.y - before.y];
  const swing = Math.sign((last.x - 1) * north - last.y * east) || 1;
  const band = blownWhole(landing) * Math.sqrt(2 * Math.PI) * wide * radius;
  const tail = ((1 - still) * light) / (RADIATION * HEAT_UNIT ** 4 * band);
  const upright = Math.min(Math.PI / 2, (SPLASH_ROOM * wide) / radius);
  return {
    geometry: new SphereGeometry(
      (SPOT_LIFT * radius) / apart,
      96,
      32,
      0,
      2 * Math.PI,
      Math.PI / 2 - upright,
      2 * upright,
    ),
    material: {
      vertexShader: PLAIN_VERTEX,
      fragmentShader: SPLASH_FRAGMENT,
      uniforms: {
        glows,
        eye: { value: new Vector3() },
        blow: { value: new Vector3(warmthOf(heat), front, long) },
        span: { value: new Vector4(landedAt(stations), swing, wide / radius, tail) },
      },
    },
  };
}

function brookIn(giver: Body, taker: Body, passing: Passing, glows: Glows) {
  const { apart, level, tall, ledges, landing, stations, hits } = passing;
  const [give, take] = [giver.physics, taker.physics];
  const share = give.mass / take.mass;
  const [lead, rest] = [share / (1 + share), 1 / (1 + share)];
  const core = take.radius / apart;
  const brook = brookOf(passing);
  const { map, thick } = brookMap(brook, level);
  const { west, east, south, north, high, brim, faint, room } = brook;
  const [{ x: tip }] = stations;
  const last = stations[stations.length - 1];
  const squared = tall ** 2 * (lead / tip ** 3 + rest / (1 - tip) ** 3);
  const rim = ledges[ledges.length - 1];
  const lamps = [
    { x: 0, z: 0, wide: give.radius, heat: give.heat },
    { x: 1, z: 0, wide: take.radius, heat: hits ? take.heat : rim.heat },
    { x: last.x, z: -last.y, wide: landing.wide, heat: landing.heat },
  ];
  return {
    geometry: new BoxGeometry(east - west, 2 * high, north - south).translate(
      0.5 * (east + west),
      0,
      -0.5 * (north + south),
    ),
    material: {
      vertexShader: PLAIN_VERTEX,
      fragmentShader: BROOK_FRAGMENT,
      uniforms: {
        glows,
        map: { value: map },
        eye: { value: new Vector3() },
        frame: { value: new Vector4(west, south, 1 / (east - west), 1 / (north - south)) },
        neck: { value: new Vector4(tip, room, brim, tall) },
        pulls: { value: new Vector4(lead, rest, fallIn(share, tip, 0, 0), squared) },
        ends: { value: new Vector4(high, hits ? core : 0, faint, level) },
        lamps: { value: lamps.map(({ x, z, wide }) => new Vector4(x, 0, z, wide / apart)) },
        warms: { value: lamps.map(({ heat }) => warmthOf(heat)) },
        wall: {
          value: hits ? new Vector2() : new Vector2(rim.at / apart, rim.high / apart),
        },
      },
    },
    clear: (from: Vector3, to: Vector3) =>
      clearThrough(brook, thick, { tall, tip, core }, from, to),
  };
}

export function createWhirls(giver: Body, taker: Body, passing: Passing): Whirls {
  const { apart, ledges, landing, stations, hits } = passing;
  const glows = { value: glowTable() };
  const layered = { transparent: true, premultipliedAlpha: true };
  const mesh = new Group();
  const size = new Vector2();
  const add = (geometry: BufferGeometry, material: ShaderMaterial) => {
    const part = new Mesh(geometry, material);
    part.frustumCulled = false;
    mesh.add(part);
    return part;
  };
  const swirl = hits ? null : swirlIn(giver, taker, passing, glows);
  if (swirl !== null) {
    const { geometry, material } = swirl;
    const disk = add(geometry, new ShaderMaterial({ ...material, ...layered, side: BackSide }));
    disk.position.set(1, 0, 0);
    disk.onBeforeRender = (renderer, _scene, camera) => {
      const { projectionMatrix } = camera;
      renderer.getDrawingBufferSize(size);
      material.uniforms.texel.value = 2 / (projectionMatrix.elements[5] * size.y);
      disk.worldToLocal(material.uniforms.eye.value.copy(camera.position));
    };
  } else {
    const { geometry, material } = splashOn(taker, passing, glows);
    const splash = add(
      geometry,
      new ShaderMaterial({
        ...material,
        ...layered,
        blending: AdditiveBlending,
        depthWrite: false,
      }),
    );
    splash.position.set(1, 0, 0);
    keepEye(splash, material.uniforms.eye.value);
  }
  const brook = brookIn(giver, taker, passing, glows);
  const stream = add(
    brook.geometry,
    new ShaderMaterial({ ...brook.material, ...layered, side: BackSide }),
  );
  keepEye(stream, brook.material.uniforms.eye.value);
  const room = new Box3().setFromObject(mesh);
  const far = Math.hypot(...AXES.map((axis) => Math.max(-room.min[axis], room.max[axis])));
  const last = stations[stations.length - 1];
  const [east, south] = [last.x - 1, -last.y];
  const landed = landedAt(stations);
  const rim = ledges[ledges.length - 1];
  const raised = (at: number, bend: number) => {
    const turned = MathUtils.euclideanModulo(bend - landed + Math.PI, 2 * Math.PI) - Math.PI;
    return raisedBy(landing, struckAt(landing, rim.at - rim.high, at) * heapedAt(landing, turned));
  };
  const inDisk = ({ x, y, z }: Vector3) => new Vector3(x - 1, y, z).multiplyScalar(apart);
  const eye = new Vector3();
  const whirls: Whirls = {
    mesh,
    eye,
    reach: far,
    place(from, to, stance) {
      const span = from.distanceTo(to);
      mesh.position.copy(from);
      mesh.quaternion.copy(stance);
      mesh.scale.setScalar(span);
      whirls.reach = far * span;
    },
    watch(from) {
      mesh.worldToLocal(eye.copy(from));
      const ahead = east * (eye.x - 1) + south * eye.z > east ** 2 + south ** 2;
      stream.renderOrder = ahead || hits ? 1 : -1;
    },
    turn: (seconds) => swirl?.turn(seconds),
    passing: (from, to) =>
      brook.clear(from, to) * (hits ? 1 : shadeThrough(ledges, inDisk(from), inDisk(to), raised)),
  };
  return whirls;
}
