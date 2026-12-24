import { type Body, seenGlow } from "@barycenter/nature";
import {
  AddEquation,
  BufferAttribute,
  BufferGeometry,
  CustomBlending,
  DataTexture,
  DoubleSide,
  FloatType,
  Group,
  type Material,
  Mesh,
  NearestFilter,
  OneFactor,
  OneMinusSrcAlphaFactor,
  type Quaternion,
  RGBAFormat,
  RingGeometry,
  ShaderMaterial,
  Vector2,
  Vector3,
  Vector4,
} from "three";
import { balanced, lightOf } from "./looks.ts";
import { dustyOf, type Ledge, type Passing, type Station } from "./passing.ts";
import {
  GLOW_CELLS,
  GLOW_SPAN,
  LANDING_FRAGMENT,
  LANDING_VERTEX,
  STREAM_FRAGMENT,
  STREAM_VERTEX,
  TORUS_FRAGMENT,
  TORUS_VERTEX,
} from "./shaders.ts";

const TURNS = 96;
const HEAT_UNIT = 1e4;
const THINNEST = 3e-3;
const PAST_RIM = 8;
const PAST_STEPS = 8;
const ACROSS = 12;
const TURNED = 2;
const DARK = -60;
const SPOT_LIFT = 1.004;
const SPOT_WIDE = 3;
const BRIM = 1;
const BRIM_STEPS = 12;

export interface Whirls {
  group: Group;
  place(from: Vector3, to: Vector3, stance: Quaternion): void;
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

function roundedOf(ledges: Ledge[]): Ledge[] {
  const rim = ledges[ledges.length - 1];
  const from = rim.at - BRIM * rim.high;
  const kept = ledges.filter(({ at }) => at < from);
  const start = kept[kept.length - 1];
  if (start === undefined || rim.high <= 0) {
    return ledges;
  }
  const round = Array.from({ length: BRIM_STEPS + 1 }, (_, step) => {
    const bend = (0.5 * Math.PI * step) / BRIM_STEPS;
    const at = from + (rim.at - from) * Math.sin(bend);
    return { ...rim, at, high: step === BRIM_STEPS ? 0 : rim.high * Math.cos(bend) };
  });
  return [...kept, ...round];
}

function torusOf(ledges: Ledge[], apart: number, star: Body): BufferGeometry {
  const { heat, radius } = star.physics;
  const sent = glowOf(heat);
  const places: number[] = [];
  const leans: number[] = [];
  const warmths: number[] = [];
  const depths: number[] = [];
  const pales: number[] = [];
  const order: number[] = [];
  const profile = roundedOf(ledges);
  const rows = profile.map((ledge, at) => {
    const [before, after] = [
      profile[Math.max(0, at - 1)],
      profile[Math.min(profile.length - 1, at + 1)],
    ];
    const [along, rise] = [after.at - before.at, after.high - before.high];
    const long = Math.max(Math.hypot(along, rise), 1e-9);
    const lying = at === profile.length - 1 && ledge.high === 0 && before.high > 0;
    return { ledge, out: lying ? 1 : -rise / long, up: lying ? 0 : along / long };
  });
  for (const side of [1, -1]) {
    const first = places.length / 3;
    for (const { ledge, out, up } of rows) {
      const { high } = ledge;
      const facing = Math.max(0, up * (radius / ledge.at) * (4 / (3 * Math.PI)) + 0.1 * out);
      const white = dustyOf(ledge.heat) * (radius / ledge.at) ** 2 * Math.max(0, facing);
      for (let turn = 0; turn <= TURNS; turn++) {
        const bend = (2 * Math.PI * turn) / TURNS;
        const [east, south] = [Math.cos(bend), Math.sin(bend)];
        places.push((ledge.at * east) / apart, (side * high) / apart, (ledge.at * south) / apart);
        leans.push(out * east, side * up, out * south);
        warmths.push(heated(ledge.heat));
        depths.push(0.5 * ledge.depth);
        pales.push(white * sent[0], white * sent[1], white * sent[2], dustyOf(ledge.heat));
      }
    }
    for (let row = 0; row < rows.length - 1; row++) {
      for (let turn = 0; turn < TURNS; turn++) {
        const low = first + row * (TURNS + 1) + turn;
        const next = low + TURNS + 1;
        order.push(
          ...(side > 0
            ? [low, low + 1, next, next, low + 1, next + 1]
            : [low, next, low + 1, next, next + 1, low + 1]),
        );
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(places), 3));
  geometry.setAttribute("normal", new BufferAttribute(new Float32Array(leans), 3));
  geometry.setAttribute("warmth", new BufferAttribute(new Float32Array(warmths), 1));
  geometry.setAttribute("depth", new BufferAttribute(new Float32Array(depths), 1));
  geometry.setAttribute("pale", new BufferAttribute(new Float32Array(pales), 4));
  geometry.setIndex(order);
  return geometry;
}

const smooth = (part: number): number => part * part * (3 - 2 * part);

interface Bead extends Station {
  fade: number;
  swell: number;
  shown: number;
  close: number;
}

function drawnOut({ stations, roots, level, tall, hits }: Passing): Bead[] {
  const [first] = stations;
  const [before, last] = stations.slice(-2);
  const long = Math.hypot(last.x - before.x, last.y - before.y);
  const [east, north] = [(last.x - before.x) / long, (last.y - before.y) / long];
  const whole = Math.max(last.depth * Math.max(level, tall), 1.5);
  const reach = level * (hits ? Math.sqrt(2 * Math.log(whole)) : PAST_RIM);
  const past = Array.from({ length: PAST_STEPS }, (_, step) => {
    const gone = (step + 1) / PAST_STEPS;
    const place = { x: last.x + gone * reach * east, y: last.y + gone * reach * north };
    return {
      ...last,
      ...place,
      fade: gone ** 2,
      swell: 0,
      shown: 1,
      close: Math.sqrt(1 - gone ** 2),
    };
  });
  const root = roots.map(({ x, wide, heat }, step) => {
    const shown = smooth(step / roots.length);
    return { ...first, x, heat, fade: 0, swell: wide, shown, close: shown };
  });
  const way = stations.map((one) => ({ ...one, fade: 0, swell: 0, shown: 1, close: 1 }));
  return [...root, ...way, ...past];
}

function headingAt(beads: Bead[], { x, y }: Bead, over: number): [number, number] {
  let [east, north] = [0, 0];
  for (let at = 1; at < beads.length; at++) {
    const [from, to] = [beads[at - 1], beads[at]];
    const off = Math.hypot(0.5 * (from.x + to.x) - x, 0.5 * (from.y + to.y) - y) / over;
    const weight = Math.exp(-0.5 * off * off);
    east += weight * (to.x - from.x);
    north += weight * (to.y - from.y);
  }
  const long = Math.hypot(east, north);
  return [east / long, north / long];
}

function gushOf(passing: Passing): BufferGeometry {
  const beads = drawnOut(passing);
  const { level, tall } = passing;
  const places: number[] = [];
  const aheads: number[] = [];
  const seats: number[] = [];
  const gases: number[] = [];
  const forms: number[] = [];
  const order: number[] = [];
  for (const [at, bead] of beads.entries()) {
    const [east, north] = headingAt(beads, bead, TURNED * level);
    const whole = bead.depth * Math.max(level, tall);
    const depth = bead.depth * (THINNEST / Math.max(whole, THINNEST)) ** bead.fade;
    const reach = Math.sqrt(
      2 * Math.log(Math.max((depth * Math.max(level, tall)) / THINNEST, 1.05)),
    );
    for (let step = 0; step <= ACROSS; step++) {
      places.push(bead.x, 0, -bead.y);
      aheads.push(east, 0, -north);
      seats.push(((2 * step) / ACROSS - 1) * reach);
      gases.push(heated(bead.heat), depth);
      forms.push(bead.swell, bead.shown, bead.close);
      if (at > 0 && step > 0) {
        const base = at * (ACROSS + 1) + step;
        const under = base - ACROSS - 1;
        order.push(under - 1, under, base - 1, base - 1, under, base);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(places), 3));
  geometry.setAttribute("ahead", new BufferAttribute(new Float32Array(aheads), 3));
  geometry.setAttribute("seat", new BufferAttribute(new Float32Array(seats), 1));
  geometry.setAttribute("gas", new BufferAttribute(new Float32Array(gases), 2));
  geometry.setAttribute("form", new BufferAttribute(new Float32Array(forms), 3));
  geometry.setIndex(order);
  return geometry;
}

export function shadeThrough(ledges: Ledge[], from: Vector3, to: Vector3): number {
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
        : [-1, 1].map((side) => ({
            gone: (side * Math.sqrt(inside) - along) / level,
            high,
            depth,
          }));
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

export function createWhirls(giver: Body, taker: Body, passing: Passing): Whirls {
  const { apart, level, tall, ledges, landing, stations, hits } = passing;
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
  const eye = { value: new Vector3() };
  const seen = new Vector3();
  const add = (geometry: BufferGeometry, material: ShaderMaterial) => {
    const mesh = new Mesh(geometry, material);
    mesh.frustumCulled = false;
    mesh.renderOrder = parts.length;
    parts.push(mesh);
    group.add(mesh);
    return mesh;
  };
  const last = stations[stations.length - 1];
  const foot = new Vector3(last.x - 1, 0, -last.y);
  const share = (giver.physics.radius / apart) ** 2;
  const lamp = glowOf(giver.physics.heat).map((light) => light * share);
  if (ledges.length > 0) {
    const torus = add(
      torusOf(ledges, apart, taker),
      new ShaderMaterial({
        vertexShader: TORUS_VERTEX,
        fragmentShader: TORUS_FRAGMENT,
        ...blended,
        uniforms: {
          glows: table,
          donor: { value: new Vector4(...lamp, share * heated(giver.physics.heat)) },
          spot: { value: new Vector4(foot.x, foot.y, foot.z, heated(landing.heat)) },
          wide: { value: landing.wide },
        },
      }),
    );
    torus.position.set(1, 0, 0);
  }
  const stream = add(
    gushOf(passing),
    new ShaderMaterial({
      vertexShader: STREAM_VERTEX,
      fragmentShader: STREAM_FRAGMENT,
      ...blended,
      depthWrite: false,
      side: DoubleSide,
      uniforms: { glows: table, eye, wide: { value: new Vector2(level, tall) } },
    }),
  );
  stream.onBeforeRender = (_renderer, _scene, camera) => {
    eye.value.copy(camera.position);
    stream.worldToLocal(eye.value);
  };
  if (hits) {
    const core = taker.radius / giverSpan(giver, taker);
    const spot = add(
      new RingGeometry(0, 1, 32, 12),
      new ShaderMaterial({
        vertexShader: LANDING_VERTEX,
        fragmentShader: LANDING_FRAGMENT,
        ...blended,
        blendDst: OneFactor,
        depthWrite: false,
        uniforms: {
          glows: table,
          peak: { value: heated(landing.heat) },
          cap: {
            value: new Vector2((SPOT_WIDE * landing.wide) / core, SPOT_LIFT * core),
          },
        },
      }),
    );
    spot.position.set(1, 0, 0);
    spot.quaternion.setFromUnitVectors(new Vector3(0, 0, 1), foot.clone().normalize());
  }
  return {
    group,
    place(from, to, stance) {
      group.position.copy(from);
      group.quaternion.copy(stance);
      group.scale.setScalar(from.distanceTo(to));
    },
    through(at, from) {
      if (ledges.length === 0) {
        return 1;
      }
      const into = (place: Vector3) => {
        const local = group.worldToLocal(seen.copy(place));
        return new Vector3(local.x - 1, local.y, local.z).multiplyScalar(apart);
      };
      return shadeThrough(ledges, into(at), into(from));
    },
    dispose() {
      for (const { geometry, material } of parts) {
        geometry.dispose();
        (material as Material).dispose();
      }
      table.value.dispose();
    },
  };
}

const giverSpan = (giver: Body, taker: Body): number =>
  taker.parent === giver.id ? taker.orbit : giver.orbit;
