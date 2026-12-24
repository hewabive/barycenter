import { type Body, GRAVITY, seenGlow } from "@barycenter/nature";
import {
  AddEquation,
  BackSide,
  BoxGeometry,
  type BufferGeometry,
  CustomBlending,
  CylinderGeometry,
  DataTexture,
  FloatType,
  Group,
  type Material,
  Mesh,
  NearestFilter,
  OneFactor,
  OneMinusSrcAlphaFactor,
  type Quaternion,
  RGBAFormat,
  ShaderMaterial,
  SphereGeometry,
  Vector2,
  Vector3,
  Vector4,
} from "three";
import { BROOK_FAINT, brookMap, brookOf, clearThrough } from "./brooks.ts";
import { balanced, lightOf } from "./looks.ts";
import {
  blownWhole,
  fallIn,
  heapedAt,
  type Ledge,
  type Passing,
  RADIATION,
  raisedBy,
  rimLamp,
} from "./passing.ts";
import {
  BROOK_FRAGMENT,
  GLOW_CELLS,
  GLOW_SPAN,
  SPLASH_FRAGMENT,
  SWIRL_FRAGMENT,
  SWIRL_VERTEX,
} from "./shaders.ts";
import {
  boundsOf,
  FLECK_CELLS,
  flecksOf,
  fleckTexture,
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

const HEAT_UNIT = 1e4;
const DARK = -60;
const SPOT_LIFT = 1.004;
const SPLASH_ROOM = 4;
const SIDES = 32;

export interface Whirls {
  group: Group;
  place(from: Vector3, to: Vector3, stance: Quaternion, eye: Vector3): void;
  turn(seconds: number): void;
  through(at: Vector3, eye: Vector3): number;
  dispose(): void;
}

const heated = (heat: number): number => (heat / HEAT_UNIT) ** 4;

export function glowOf(heat: number): [number, number, number] {
  const { r, g, b } = balanced(lightOf(heat)).multiplyScalar(seenGlow(heat) / Math.PI);
  return [r, g, b];
}

function glowTable(): DataTexture {
  const cells = new Float32Array(4 * GLOW_CELLS);
  const [low, high] = GLOW_SPAN;
  for (let cell = 0; cell < GLOW_CELLS; cell++) {
    const heat = 2 ** (low + ((high - low) * cell) / (GLOW_CELLS - 1));
    const told = glowOf(heat).map((light) => (light > 0 ? Math.max(DARK, Math.log2(light)) : DARK));
    cells.set([...told, 1], 4 * cell);
  }
  const table = new DataTexture(cells, GLOW_CELLS, 1, RGBAFormat, FloatType);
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
  const met = ledges
    .flatMap(({ at, high, depth }) => {
      const inside = along ** 2 - level * (from.x ** 2 + from.z ** 2 - at ** 2);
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
  const rim = ledges[ledges.length - 1].at;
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

interface Lit {
  glows: { value: DataTexture };
  lamp: number[];
  share: number;
  foot: Vector3;
}

function swirlIn(giver: Body, taker: Body, passing: Passing, { glows, lamp, share, foot }: Lit) {
  const { apart, ledges, landing } = passing;
  const [first, rim] = [ledges[0], ledges[ledges.length - 1]];
  const { mass, heat, radius } = taker.physics;
  const pair = Math.sqrt((GRAVITY * (mass + giver.physics.mass)) / apart ** 3);
  const swirls = swirlsOf(ledges, mass, pair);
  const { wide, high } = boundsOf(passing, swirls);
  const { cells, long } = weaveOf(ledges);
  const told = flecksOf(long);
  const [profile, grain] = [profileOf(ledges, swirls), fleckTexture(told)];
  const steep = told.steep * Math.hypot(cells[0], 0.75 * LIFE * cells[1]);
  const stir = stirOf(ledges, taker);
  const rings = new Float32Array(4 * RING_ROOM);
  stir.tell(0, 0, rings);
  const uniforms = {
    profile: { value: profile },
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
    star: { value: new Vector2(heated(heat), steep) },
    lamp: { value: new Vector3(...glowOf(heat)) },
    donor: { value: new Vector4(...lamp, share * heated(giver.physics.heat)) },
    blow: {
      value: new Vector4(heated(landing.heat), landing.front, landing.long, landing.wide / apart),
    },
    raise: { value: landing.raise },
    broad: { value: 0.5 * Math.sqrt(share) },
    weave: { value: new Vector4(...cells, SEETHING, 1 / waveMean()) },
    tile: { value: new Vector2(1 / FLECK_CELLS, 1 / long) },
    rings: { value: rings },
    foot: { value: Math.atan2(-foot.z, foot.x) },
    ringed: { value: stir.rings },
    pair: { value: pair / stir.slowest },
    texel: { value: 1e-3 },
  };
  let last = 0;
  return {
    geometry: new CylinderGeometry(
      wide / Math.cos(Math.PI / SIDES),
      wide / Math.cos(Math.PI / SIDES),
      2 * high,
      SIDES,
    ),
    material: { vertexShader: SWIRL_VERTEX, fragmentShader: SWIRL_FRAGMENT, uniforms },
    turn(seconds: number) {
      stir.tell(seconds, Math.abs(seconds - last), rings);
      last = seconds;
    },
    dispose() {
      profile.dispose();
      grain.dispose();
    },
  };
}

const footOf = ({ stations }: Passing): Vector3 => {
  const { x, y } = stations[stations.length - 1];
  return new Vector3(x - 1, 0, -y);
};

function splashOn(taker: Body, passing: Passing, glows: Lit["glows"]) {
  const { apart, stations, landing } = passing;
  const { front, long, still, light, wide, heat } = landing;
  const { radius } = taker.physics;
  const [before, last] = stations.slice(-2);
  const [east, north] = [last.x - before.x, last.y - before.y];
  const swing = Math.sign((last.x - 1) * north - last.y * east) || 1;
  const foot = footOf(passing);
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
      vertexShader: SWIRL_VERTEX,
      fragmentShader: SPLASH_FRAGMENT,
      uniforms: {
        glows,
        eye: { value: new Vector3() },
        blow: { value: new Vector3(heated(heat), front, long) },
        span: {
          value: new Vector4(Math.atan2(-foot.z, foot.x), swing, wide / radius, tail),
        },
      },
    },
  };
}

function brookIn(giver: Body, taker: Body, passing: Passing, glows: Lit["glows"]) {
  const { apart, level, tall, ledges, landing, stations, hits } = passing;
  const [give, take] = [giver.physics, taker.physics];
  const share = give.mass / take.mass;
  const [lead, rest] = [share / (1 + share), 1 / (1 + share)];
  const core = take.radius / apart;
  const brook = brookOf(passing);
  const map = brookMap(brook, level);
  const { west, east, south, north, high, brim, room } = brook;
  const [{ x: tip }] = stations;
  const squared = tall ** 2 * (lead / tip ** 3 + rest / (1 - tip) ** 3);
  const rim = ledges[ledges.length - 1];
  const mate = hits ? take : rimLamp(rim);
  const lamps = [
    { x: 0, z: 0, wide: give.radius, heat: give.heat },
    { x: 1, z: 0, wide: mate.radius, heat: mate.heat },
    { x: 1 + footOf(passing).x, z: footOf(passing).z, wide: landing.wide, heat: landing.heat },
  ];
  return {
    geometry: new BoxGeometry(east - west, 2 * high, north - south).translate(
      0.5 * (east + west),
      0,
      -0.5 * (north + south),
    ),
    material: {
      vertexShader: SWIRL_VERTEX,
      fragmentShader: BROOK_FRAGMENT,
      uniforms: {
        glows,
        map: { value: map },
        eye: { value: new Vector3() },
        frame: { value: new Vector4(west, south, 1 / (east - west), 1 / (north - south)) },
        neck: { value: new Vector4(tip, room, brim, tall) },
        pulls: { value: new Vector4(lead, rest, fallIn(share, tip, 0, 0), squared) },
        ends: {
          value: new Vector4(high, hits ? core : 0, BROOK_FAINT - Math.log(tall), level),
        },
        lamps: { value: lamps.map(({ x, z, wide }) => new Vector4(x, 0, z, wide / apart)) },
        warms: { value: lamps.map(({ heat }) => heated(heat)) },
        wall: {
          value: hits ? new Vector2() : new Vector2(rim.at / apart, rim.high / apart),
        },
      },
    },
    clear: (from: Vector3, to: Vector3) =>
      clearThrough(brook, map.thick, { tall, tip, core }, from, to),
    dispose: () => map.dispose(),
  };
}

export function createWhirls(giver: Body, taker: Body, passing: Passing): Whirls {
  const { apart, ledges, landing, hits } = passing;
  const table = { value: glowTable() };
  const blended = {
    transparent: true,
    blending: CustomBlending,
    blendEquation: AddEquation,
    blendSrc: OneFactor,
    blendDst: OneMinusSrcAlphaFactor,
  } as const;
  const group = new Group();
  const parts: Mesh<BufferGeometry, ShaderMaterial>[] = [];
  const seen = new Vector3();
  const size = new Vector2();
  const add = (geometry: BufferGeometry, material: ShaderMaterial) => {
    const mesh = new Mesh(geometry, material);
    mesh.frustumCulled = false;
    mesh.renderOrder = parts.length;
    parts.push(mesh);
    group.add(mesh);
    return mesh;
  };
  const foot = footOf(passing);
  const share = (giver.physics.radius / apart) ** 2;
  const lamp = glowOf(giver.physics.heat).map((light) => light * share);
  const swirl =
    ledges.length === 0
      ? null
      : swirlIn(giver, taker, passing, { glows: table, lamp, share, foot });
  if (swirl !== null) {
    const { geometry, material } = swirl;
    const disk = add(geometry, new ShaderMaterial({ ...material, ...blended, side: BackSide }));
    disk.position.set(1, 0, 0);
    disk.onBeforeRender = (renderer, _scene, camera) => {
      const { projectionMatrix } = camera;
      renderer.getDrawingBufferSize(size);
      material.uniforms.texel.value = 2 / (projectionMatrix.elements[5] * size.y);
      disk.worldToLocal(material.uniforms.eye.value.copy(camera.position));
    };
  }
  const inPlace = (mesh: Mesh<BufferGeometry, ShaderMaterial>) => {
    mesh.onBeforeRender = (_renderer, _scene, camera) => {
      mesh.worldToLocal(mesh.material.uniforms.eye.value.copy(camera.position));
    };
  };
  if (hits) {
    const { geometry, material } = splashOn(taker, passing, table);
    const splash = add(
      geometry,
      new ShaderMaterial({ ...material, ...blended, blendDst: OneFactor, depthWrite: false }),
    );
    splash.position.set(1, 0, 0);
    inPlace(splash);
  }
  const brook = brookIn(giver, taker, passing, table);
  const stream = add(
    brook.geometry,
    new ShaderMaterial({ ...brook.material, ...blended, side: BackSide }),
  );
  inPlace(stream);
  const rim = ledges[ledges.length - 1];
  const outer = foot.clone().normalize();
  return {
    group,
    place(from, to, stance, eye) {
      group.position.copy(from);
      group.quaternion.copy(stance);
      group.scale.setScalar(from.distanceTo(to));
      group.updateMatrixWorld();
      const local = group.worldToLocal(seen.copy(eye));
      const ahead = outer.x * (local.x - 1) + outer.z * local.z > Math.hypot(foot.x, foot.z);
      stream.renderOrder = ahead || hits ? parts.length : -1;
    },
    turn(seconds) {
      swirl?.turn(seconds);
    },
    through(at, from) {
      const [start, end] = [at, from].map((place) => group.worldToLocal(place.clone()));
      const left = brook.clear(start, end);
      if (ledges.length === 0) {
        return left;
      }
      const into = (local: Vector3) =>
        new Vector3(local.x - 1, local.y, local.z).multiplyScalar(apart);
      const landed = Math.atan2(-foot.z, foot.x);
      const raised = (at: number, bend: number) => {
        const off = bend - landed;
        const turned = off - 2 * Math.PI * Math.floor(off / (2 * Math.PI) + 0.5);
        const deep = struckAt(landing, rim.at - rim.high, at);
        return raisedBy(landing, deep * heapedAt(landing, turned));
      };
      return left * shadeThrough(ledges, into(start), into(end), raised);
    },
    dispose() {
      for (const { geometry, material } of parts) {
        geometry.dispose();
        (material as Material).dispose();
      }
      table.value.dispose();
      brook.dispose();
      swirl?.dispose();
    },
  };
}
