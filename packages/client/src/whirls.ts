import type { Body, Physics } from "@barycenter/nature";
import {
  BackSide,
  Box3,
  BoxGeometry,
  type BufferGeometry,
  Color,
  CylinderGeometry,
  Group,
  MathUtils,
  Mesh,
  Quaternion,
  ShaderMaterial,
  SphereGeometry,
  Vector2,
  Vector3,
  Vector4,
} from "three";
import { brookMap, brookOf, clearThrough, plainOf } from "./brooks.ts";
import { reachOf, type Torn } from "./falls.ts";
import { type Glows, glowTable } from "./glows.ts";
import { glowOf } from "./looks.ts";
import {
  blownWhole,
  fallIn,
  HEAT_UNIT,
  heapedAt,
  type Landing,
  type Ledge,
  landedAt,
  type Passing,
  raisedBy,
  turnAt,
  warmthOf,
  whirlOf,
} from "./passing.ts";
import {
  BROOK_FRAGMENT,
  PLAIN_VERTEX,
  SPLASH_FRAGMENT,
  SWIRL_FRAGMENT,
  SWIRL_STAR,
} from "./shaders.ts";
import { keepEye } from "./sight.ts";
import type { Gas } from "./smoke.ts";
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

const SPOT_LIFT = 1.004;
const WORTH = 1.1;
const SPLASH_ROOM = 4;
const BROOK_ENTERED = 0.1;
const BROOK_SUNK = -0.8;
const SIDES = 32;
const AXES = ["x", "y", "z"] as const;

export interface Whirls {
  mesh: Group;
  disk: Gas | null;
  ball: number;
  eye: Vector3;
  reach: number;
  rise: number;
  place(from: Vector3, to: Vector3, stance: Quaternion): void;
  watch(eye: Vector3): void;
  turn(seconds: number): void;
  measure(on: boolean): void;
  dispose(): void;
  passing(from: Vector3, to: Vector3): number;
}

export function raisedOver(way: Vector3, pole: Vector3, least: number): Vector3 {
  way.normalize();
  const up = way.dot(pole);
  const flat = way.clone().addScaledVector(pole, -up);
  if (Math.abs(up) >= Math.sin(least) || flat.lengthSq() < 1e-12) {
    return way;
  }
  return way
    .copy(flat)
    .setLength(Math.cos(least))
    .addScaledVector(pole, pole.y < 0 ? -Math.sin(least) : Math.sin(least));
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

interface Spun {
  star: Pick<Physics, "mass" | "radius" | "heat">;
  apart: number;
  ledges: Ledge[];
  landing: Landing;
  pair: number | null;
  foot: number;
  donor: Vector4;
  broad: number;
  dusty: boolean;
}

const UNSTRUCK: Landing = {
  heat: 0,
  light: 0,
  wide: 1,
  front: 1,
  long: 1,
  raise: 1,
  still: 1,
};

function swirlIn(spun: Spun, glows: Glows) {
  const { star, apart, ledges, landing, pair, donor } = spun;
  const unlit = new Vector4(0, 0, 0, donor.w);
  const [first, rim] = [ledges[0], ledges[ledges.length - 1]];
  const { mass, heat, radius } = star;
  const swirls = swirlsOf(ledges, mass, pair);
  const { wide, high } = boundsOf(spun, swirls);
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
    lamp: { value: new Color(0, 0, 0) },
    donor: { value: unlit },
    blow: {
      value: new Vector4(warmthOf(landing.heat), landing.front, landing.long, landing.wide / apart),
    },
    raise: { value: landing.raise },
    broad: { value: spun.broad },
    weave: { value: new Vector4(...cells, SEETHING, 1 / waveMean()) },
    tile: { value: new Vector2(1 / FLECK_CELLS, 1 / long) },
    rings: { value: rings },
    foot: { value: spun.foot },
    ringed: { value: stir.rings },
    pair: { value: (pair ?? 0) / stir.slowest },
    texel: { value: 1e-3 },
    hollow: { value: 0 },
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
    dust(on: boolean) {
      uniforms.lamp.value = on && spun.dusty ? glowOf(heat) : new Color(0, 0, 0);
      uniforms.donor.value = on ? donor : unlit;
    },
  };
}

function splashOn(taker: Body, passing: Passing, core: number, glows: Glows) {
  const { stations, landing } = passing;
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
      SPOT_LIFT * core,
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
        span: { value: new Vector4(landedAt(stations, core), swing, wide / radius, tail) },
      },
    },
  };
}

function brookIn(giver: Body, taker: Body, passing: Passing, glows: Glows, solid: boolean) {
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
          value: hits
            ? new Vector3()
            : new Vector3(rim.at / apart, rim.high / apart, solid ? BROOK_ENTERED : BROOK_SUNK),
        },
      },
    },
    clear: (from: Vector3, to: Vector3) =>
      clearThrough(brook, thick, { tall, tip, core }, from, to),
  };
}

function ringOf(giver: Body, taker: Body, passing: Passing): Spun {
  const { apart, ledges, landing, stations } = passing;
  const share = (giver.physics.radius / apart) ** 2;
  const lamp = glowOf(giver.physics.heat).multiplyScalar(share);
  return {
    star: taker.physics,
    apart,
    ledges,
    landing,
    pair: turnAt(taker.physics.mass + giver.physics.mass, apart),
    foot: landedAt(stations),
    donor: new Vector4(...lamp.toArray(), share * warmthOf(giver.physics.heat)),
    broad: 0.5 * Math.sqrt(share),
    dusty: true,
  };
}

function shownSwirl({ geometry, material }: ReturnType<typeof swirlIn>, within = Infinity) {
  const disk: Gas = new Mesh(
    geometry,
    new ShaderMaterial({
      ...material,
      transparent: true,
      premultipliedAlpha: true,
      side: BackSide,
    }),
  );
  const size = new Vector2();
  disk.frustumCulled = false;
  disk.onBeforeRender = (renderer, _scene, camera) => {
    const { projectionMatrix } = camera;
    const high = renderer.getRenderTarget()?.height ?? renderer.getDrawingBufferSize(size).y;
    material.uniforms.texel.value = 2 / (projectionMatrix.elements[5] * high);
    const eye = disk.worldToLocal(material.uniforms.eye.value.copy(camera.position));
    material.uniforms.hollow.value = Math.max(eye.length() - within, 0);
  };
  return disk;
}

export interface Annulus {
  mesh: Gas;
  measure(on: boolean): void;
  face(star: Quaternion, disk: Quaternion): void;
  turn(seconds: number): void;
}

export function createAnnulus(
  star: Pick<Physics, "mass" | "radius" | "heat">,
  rate: number,
  hole: number,
  dust: number,
  torn: Torn | null = null,
): Annulus | null {
  if (dust < WORTH * hole) {
    return null;
  }
  const { radius } = star;
  const ledges = whirlOf(star, rate, dust * radius, 0, hole * radius, false);
  const painted = glowTable([star.heat]);
  const measured = glowTable();
  const glows = { value: painted };
  const swirl = swirlIn(
    {
      star,
      apart: radius,
      ledges,
      landing: UNSTRUCK,
      pair: null,
      foot: 0,
      donor: new Vector4(0, 0, 0, 0),
      broad: 1,
      dusty: false,
    },
    glows,
  );
  swirl.material.uniforms.bounds.value.x = dust;
  swirl.material.uniforms.bounds.value.w = dust;
  const mesh = shownSwirl(swirl, reachOf(hole));
  const turned = { value: 0 };
  if (torn !== null) {
    const { tongues, root } = torn;
    mesh.material.defines = { TONGUED: "" };
    Object.assign(mesh.material.uniforms, { tongues, root, turned });
  }
  const near = new Vector3();
  const still = new Quaternion();
  return {
    mesh,
    measure(on) {
      glows.value = on ? measured : painted;
    },
    face(star, disk) {
      if (torn !== null) {
        near.copy(torn.toward).applyQuaternion(star).applyQuaternion(still.copy(disk).invert());
        turned.value = Math.atan2(-near.z, near.x);
      }
    },
    turn: swirl.turn,
  };
}

export function createWhirls(
  giver: Body,
  taker: Body,
  passing: Passing,
  drawnApart: number,
): Whirls {
  const { apart, ledges, landing, stations, hits } = passing;
  const painted = glowTable([...ledges, ...stations, landing].map(({ heat }) => heat));
  const measured = glowTable();
  const glows = { value: painted };
  const layered = { transparent: true, premultipliedAlpha: true };
  const mesh = new Group();
  const add = (geometry: BufferGeometry, material: ShaderMaterial) => {
    const part = new Mesh(geometry, material);
    part.frustumCulled = false;
    mesh.add(part);
    return part;
  };
  const swirl = hits ? null : swirlIn(ringOf(giver, taker, passing), glows);
  const disk = swirl === null ? null : shownSwirl(swirl);
  if (disk !== null) {
    disk.position.set(1, 0, 0);
    mesh.add(disk);
  } else {
    const { geometry, material } = splashOn(taker, passing, taker.radius / drawnApart, glows);
    const splash = add(
      geometry,
      new ShaderMaterial({
        ...material,
        ...layered,
        depthWrite: false,
      }),
    );
    splash.position.set(1, 0, 0);
    keepEye(splash, material.uniforms.eye.value);
  }
  const shown = plainOf(passing);
  const solid = shown === passing;
  const poured = (from: Passing) => {
    const brook = brookIn(giver, taker, from, glows, solid);
    const stream = add(
      brook.geometry,
      new ShaderMaterial({
        ...brook.material,
        ...layered,
        side: BackSide,
        depthWrite: solid,
      }),
    );
    keepEye(stream, brook.material.uniforms.eye.value);
    return { stream, clear: brook.clear };
  };
  const plain = poured(shown);
  const real = solid ? plain : poured(passing);
  real.stream.visible = real === plain;
  let brook = plain;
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
    disk,
    ball: (SWIRL_STAR * taker.physics.radius) / apart,
    eye,
    reach: far,
    rise: Math.atan(Math.max(0, ...ledges.map(({ at, high }) => high / at))),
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
      for (const { stream } of [plain, real]) {
        stream.renderOrder = ahead || hits ? 1 : -1;
      }
    },
    turn: (seconds) => swirl?.turn(seconds),
    measure(on) {
      glows.value = on ? measured : painted;
      swirl?.dust(on);
      brook = on ? real : plain;
      plain.stream.visible = brook === plain;
      real.stream.visible = brook === real;
    },
    dispose() {
      mesh.traverse((part) => {
        if (part instanceof Mesh) {
          part.geometry.dispose();
          part.material.dispose();
        }
      });
    },
    passing: (from, to) =>
      brook.clear(from, to) * (hits ? 1 : shadeThrough(ledges, inDisk(from), inDisk(to), raised)),
  };
  return whirls;
}
