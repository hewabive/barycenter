import type { Body } from "@barycenter/nature";
import { BufferAttribute, type BufferGeometry, Vector3 } from "three";
import type { Mate } from "./flows.ts";
import { glowOf } from "./looks.ts";
import {
  blownAt,
  calmedTo,
  dimmedBy,
  type Ledge,
  landedAt,
  type Passing,
  pullIn,
} from "./passing.ts";
import { RADIATION } from "./spectra.ts";

const SENT_BACK = [0.5, 1];
const SLICES = 15;
const RINGS = 12;
const SPOKES = 24;
const FAINTEST = 1e-3;
const LANDED = Array.from({ length: 12 }, (_, step) => ((step - 5.5) * Math.PI) / 6);

interface Patch {
  at: Vector3;
  out: Vector3;
  light: number;
}

export interface Face {
  pull(at: Vector3): number;
  lit(at: Vector3, out: Vector3): number;
}

export function ballSeen(facing: number, far: number): number {
  const part = 1 / (far * far);
  const below = Math.sqrt(1 - part);
  if (facing >= 1 / far) {
    return part * facing;
  }
  if (facing <= -1 / far) {
    return 0;
  }
  const aside = Math.sqrt(1 - facing * facing);
  const rest = Math.sqrt(Math.max(0, part - facing * facing));
  const set = Math.acos(Math.max(-1, Math.min(1, (-far * below * facing) / aside)));
  const over = part * facing * set - below * rest + Math.atan2(rest, below);
  return Math.max(0, over / Math.PI);
}

const thinned = (ledges: Ledge[], apart: number): Ledge[] =>
  Array.from({ length: Math.min(ledges.length, RINGS + 1) }, (_, ring) => {
    const ledge = ledges[Math.round((ring * (ledges.length - 1)) / RINGS)];
    return { ...ledge, at: ledge.at / apart, high: ledge.high / apart };
  });

export function clears(rings: Pick<Ledge, "at" | "high">[], from: Vector3, to: Vector3): boolean {
  const [x, z] = [from.x - 1, from.z];
  const [east, up, south] = [to.x - from.x, to.y - from.y, to.z - from.z];
  const level = Math.max(east * east + south * south, 1e-12);
  const along = x * east + z * south;
  const start = x * x + z * z;
  const side = Math.sign(from.y);
  return rings.every(({ at, high }) => {
    const room = at * at - start;
    if (room <= 1e-9) {
      return true;
    }
    const gone = (Math.sqrt(along * along + level * room) - along) / level;
    return gone >= 1 || side * (from.y + up * gone) >= high * (1 - 1e-6);
  });
}

function patchesOf(rings: Ledge[]): Patch[] {
  const slopes = rings.slice(1).map((outer, ring) => {
    const inner = rings[ring];
    const [along, rise] = [outer.at - inner.at, outer.high - inner.high];
    const long = Math.hypot(along, rise);
    const at = 0.5 * (inner.at + outer.at);
    return {
      at,
      high: 0.5 * (inner.high + outer.high),
      out: -rise / long,
      up: along / long,
      light: Math.PI * RADIATION * (inner.heat ** 4 + outer.heat ** 4) * at * long,
    };
  });
  const rim = rings[rings.length - 1];
  const light = 4 * Math.PI * RADIATION * rim.heat ** 4 * rim.at * rim.high;
  const wall = { at: rim.at, high: 0, out: 1, up: 0, light };
  const under = slopes.map((one) => ({ ...one, high: -one.high, up: -one.up }));
  return [...slopes, ...under, wall].flatMap(({ at, high, out, up, light }) =>
    Array.from({ length: SPOKES }, (_, spoke) => {
      const bend = (2 * Math.PI * (spoke + 0.5)) / SPOKES;
      const [east, south] = [Math.cos(bend), Math.sin(bend)];
      return {
        at: new Vector3(1 + at * east, high, at * south),
        out: new Vector3(out * east, up, out * south),
        light: light / (Math.PI * SPOKES),
      };
    }),
  );
}

export function faceOf(body: Body, mate: Mate, passing: Passing | null): Face {
  const { heat } = body.physics;
  const apart = (mate.body.parent === body.id ? mate.body : body).physics.orbit;
  const wide = mate.body.physics.radius / apart;
  const bright = RADIATION * mate.body.physics.heat ** 4;
  const rings = thinned(passing?.ledges ?? [], apart);
  const patches = rings.length === 0 ? [] : patchesOf(rings);
  if (passing !== null) {
    const { landing, stations, hits } = passing;
    const last = stations[stations.length - 1];
    const start = landedAt(stations);
    const far = Math.hypot(last.x - 1, last.y);
    const parts = hits
      ? [{ off: 0, blown: 1 }]
      : LANDED.map((off) => ({ off, blown: blownAt(landing, off) }));
    const all = parts.reduce((sum, { blown }) => sum + blown, 0);
    for (const { off, blown } of parts) {
      const out = new Vector3(Math.cos(start + off), 0, -Math.sin(start + off));
      patches.push({
        at: out
          .clone()
          .multiplyScalar(far)
          .add(new Vector3(1, 0, 0)),
        out,
        light: (landing.light * blown) / (all * Math.PI * apart * apart),
      });
    }
  }
  const slices = Array.from({ length: SLICES }, (_, slice) => {
    const high = (2 * (slice + 0.5)) / SLICES - 1;
    return { from: new Vector3(1, high * wide, 0), chord: Math.sqrt(1 - high * high) };
  });
  const whole = slices.reduce((sum, { chord }) => sum + chord, 0);
  const way = new Vector3();
  const power = dimmedBy(heat);
  const sent = calmedTo(SENT_BACK, heat) / (RADIATION * heat ** 4);
  return {
    pull: (at) => pullIn(mate.share, at) ** power,
    lit(at, out) {
      way.set(1, 0, 0).sub(at);
      const far = way.length();
      const facing = way.dot(out) / far;
      const share = ballSeen(facing, Math.max(far / wide, 1.0001));
      const clear =
        share === 0
          ? 0
          : slices.reduce(
              (sum, { from, chord }) => sum + (clears(rings, from, at) ? chord : 0),
              0,
            ) / whole;
      const fallen = patches.reduce(
        (sum, patch) => {
          way.copy(patch.at).sub(at);
          const gap = way.length();
          const [here, there] = [way.dot(out) / gap, -way.dot(patch.out) / gap];
          return here <= 0 || there <= 0 || !clears(rings, patch.at, at)
            ? sum
            : sum + (patch.light * here * there) / (gap * gap);
        },
        bright * share * clear,
      );
      return sent * fallen;
    },
  };
}

export function sentBy(geometry: BufferGeometry, span: number, face: Face): number[] {
  const [places, leans] = [geometry.getAttribute("position"), geometry.getAttribute("normal")];
  const known = new Map<string, { pull: number; lit: number }>();
  const seats = Array.from({ length: places.count }, (_, index) => {
    const at = new Vector3().fromBufferAttribute(places, index).multiplyScalar(span);
    const key = [at.x, Math.abs(at.y), at.z].map((part) => part.toFixed(6)).join();
    let spot = known.get(key);
    if (spot === undefined) {
      const out = new Vector3().fromBufferAttribute(leans, index);
      spot = { pull: face.pull(at), lit: face.lit(at, out) };
      known.set(key, spot);
    }
    return { ...spot, at };
  });
  let [wide, pulled] = [0, 0];
  for (let first = 0; first < seats.length; first += 3) {
    const [one, two, three] = seats.slice(first, first + 3);
    const area = two.at.clone().sub(one.at).cross(three.at.clone().sub(one.at)).length();
    wide += area;
    pulled += (area * (one.pull + two.pull + three.pull)) / 3;
  }
  return seats.map(({ pull, lit }) => (pull * wide) / pulled + lit);
}

export function unevenOf(shares: number[], heat: number): BufferAttribute {
  const plain = glowOf(heat).toArray();
  const tones = new Map<number, number[]>();
  const told = shares.flatMap((share) => {
    const tone =
      tones.get(share) ??
      glowOf(heat * Math.max(FAINTEST, share) ** 0.25)
        .toArray()
        .map((light, wave) => light / plain[wave]);
    tones.set(share, tone);
    return tone;
  });
  return new BufferAttribute(new Float32Array(told), 3);
}
