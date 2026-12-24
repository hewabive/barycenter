export const GLARE_SHARES = [0.001, 0.02];
export const LIT_ROOM = [0.0003, 0.003];
export const FACE_ROOM = [0.008, 0.12];
export const SPOT_ROOM = [0.01, 0.1];
export const WHITE_LIGHT = 0.1;
export const LIT_LEAST = 0.1;
const SHUT_TIME = 0.2;
const OPEN_TIME = 0.6;
const TURNED = Math.log(20);
const STIRRED = 0.03;
const STILL = 0.003;
export const FAINTEST = 1e-30;

export const METER_GRID = [256, 160];
export const METER_SPAN = [-32, 32];
export const METER_CODES = 65535;

let known: Float64Array | null = null;
function lightsOf(): Float64Array {
  known ??= Float64Array.from({ length: METER_CODES + 1 }, (_, code) =>
    code === 0 ? 0 : 2 ** (METER_SPAN[0] + ((METER_SPAN[1] - METER_SPAN[0]) * code) / METER_CODES),
  );
  return known;
}

interface White {
  white: number;
  rest: number;
  room: number;
}

export interface Reading {
  whites: number[];
  beside: number;
  lit: White;
  face: White;
  faced: number;
}

function passedBy(counts: Uint32Array, most: number, weights: Float64Array | null): number {
  let sum = 0;
  let code = METER_CODES;
  while (code > 0) {
    sum += counts[code] * (weights?.[code] ?? 1);
    if (sum > most) {
      break;
    }
    code--;
  }
  return lightsOf()[code];
}

function whiteOf(counts: Uint32Array, exposure: number): White {
  const lights = lightsOf();
  const all = counts.reduce((sum, count, code) => sum + count * lights[code], 0);
  const white = passedBy(counts, WHITE_LIGHT * all, lights);
  const dimmer = counts.slice();
  let room = 0;
  let sent = all;
  for (let code = METER_CODES; code > 0 && lights[code] >= LIT_LEAST * white; code--) {
    room += counts[code];
    sent -= counts[code] * lights[code];
    dimmer[code] = 0;
  }
  const rest = passedBy(dimmer, WHITE_LIGHT * sent, lights);
  return { white: white / exposure, rest: rest / exposure, room };
}

export function readingOf(taken: Uint8Array, exposure: number): Reading {
  const spots = taken.length / 4;
  const [glare, lit, face] = Array.from({ length: 3 }, () => new Uint32Array(METER_CODES + 1));
  let faced = 0;
  for (let at = 0; at < taken.length; at += 4) {
    const whole = 256 * taken[at] + taken[at + 1];
    const code = 256 * taken[at + 2] + taken[at + 3];
    if (code === METER_CODES) {
      face[whole]++;
      faced++;
    } else {
      glare[whole]++;
      lit[code]++;
    }
  }
  const whites = GLARE_SHARES.map((share) => passedBy(glare, share * spots, null));
  const lights = lightsOf();
  let beside = 0;
  for (let code = METER_CODES; code > 0 && lights[code] >= LIT_LEAST * whites[1]; code--) {
    beside += lit[code];
  }
  const [litWhite, faceWhite] = [lit, face].map((counts) => whiteOf(counts, exposure));
  return {
    whites: whites.map((white) => white / exposure),
    beside: beside / spots,
    lit: { ...litWhite, room: litWhite.room / spots },
    face: { ...faceWhite, room: faceWhite.room / Math.max(1, faced) },
    faced: faced / spots,
  };
}

const grown = (room: number, [few, enough]: number[]): number =>
  Math.max(0, Math.min(1, Math.log(Math.max(room, FAINTEST) / few) / Math.log(enough / few)));

const between = (from: number, to: number, share: number): number =>
  from ** (1 - share) * to ** share;

const openedFor = ({ white, rest }: White, seen: number): number =>
  1 / between(Math.max(rest, FAINTEST), Math.max(white, FAINTEST), seen);

export function aimOf({ whites, beside, lit, face, faced }: Reading, most: number): number {
  const [strict, loose] = whites.map((white) => 1 / Math.max(white, FAINTEST));
  const open = Math.min(
    most,
    openedFor(lit, grown(lit.room, LIT_ROOM)),
    between(strict, loose, grown(beside, LIT_ROOM)),
  );
  const bare = openedFor(face, grown(face.room, SPOT_ROOM));
  return between(open, Math.min(open, bare), grown(faced, FACE_ROOM));
}

export interface Iris {
  opened(): number;
  snap(aim: number): void;
  turn(aim: number, elapsed: number): boolean;
}

export function createIris(): Iris {
  let open = 1;
  let turning = false;
  return {
    opened: () => open,
    snap(aim) {
      open = aim;
      turning = false;
    },
    turn(aim, elapsed) {
      const off = Math.log2(aim / open);
      turning = Math.abs(off) > (turning ? STILL : STIRRED);
      if (turning) {
        const time = off < 0 ? SHUT_TIME : OPEN_TIME;
        open *= 2 ** (off * (1 - Math.exp((-TURNED * elapsed) / time)));
      }
      return turning;
    },
  };
}
