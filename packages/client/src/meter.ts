const GLARE_SHARES = [0.001, 0.02];
const LIT_ROOM = [0.0003, 0.003];
const FACE_ROOM = [0.008, 0.12];
const WHITE_LIGHT = 0.1;
const LIT_LEAST = 0.1;
const SHUT_TIME = 0.2;
const OPEN_TIME = 0.6;
const TURNED = Math.log(20);
const STIRRED = 0.03;
const STILL = 0.003;
const FAINTEST = 1e-30;

export const LAW = {
  glareShares: GLARE_SHARES,
  litRoom: LIT_ROOM,
  faceRoom: FACE_ROOM,
  whiteLight: WHITE_LIGHT,
  litLeast: LIT_LEAST,
  faintest: FAINTEST,
};

export const METER_GRID = [256, 160];
export const METER_SPAN = [-32, 32];
export const METER_CODES = 65535;

const LIGHTS = Float64Array.from({ length: METER_CODES + 1 }, (_, code) =>
  code === 0 ? 0 : 2 ** (METER_SPAN[0] + ((METER_SPAN[1] - METER_SPAN[0]) * code) / METER_CODES),
);

export interface Reading {
  whites: number[];
  lit: number;
  room: number;
  face: number;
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
  return LIGHTS[code];
}

export function readingOf(taken: Uint8Array, exposure: number): Reading {
  const spots = taken.length / 4;
  const [glare, lit, face] = Array.from({ length: 3 }, () => new Uint32Array(METER_CODES + 1));
  let sent = 0;
  let faced = 0;
  let blazed = 0;
  for (let at = 0; at < taken.length; at += 4) {
    const whole = 256 * taken[at] + taken[at + 1];
    const code = 256 * taken[at + 2] + taken[at + 3];
    if (code === METER_CODES) {
      face[whole]++;
      blazed += LIGHTS[whole];
      faced++;
    } else {
      glare[whole]++;
      lit[code]++;
      sent += LIGHTS[code];
    }
  }
  const white = passedBy(lit, WHITE_LIGHT * sent, LIGHTS);
  let room = 0;
  for (let code = METER_CODES; code > 0 && LIGHTS[code] >= LIT_LEAST * white; code--) {
    room += lit[code];
  }
  return {
    whites: GLARE_SHARES.map((share) => passedBy(glare, share * spots, null) / exposure),
    lit: white / exposure,
    room: room / spots,
    face: passedBy(face, WHITE_LIGHT * blazed, LIGHTS) / exposure,
    faced: faced / spots,
  };
}

const grown = (room: number, [few, enough]: number[]): number =>
  Math.max(0, Math.min(1, Math.log(Math.max(room, FAINTEST) / few) / Math.log(enough / few)));

const between = (from: number, to: number, share: number): number =>
  from ** (1 - share) * to ** share;

export function aimOf({ whites, lit, room, face, faced }: Reading, most: number): number {
  const [strict, loose] = whites.map((white) => 1 / Math.max(white, FAINTEST));
  const open = Math.min(
    most,
    1 / Math.max(lit, FAINTEST),
    between(strict, loose, grown(room, LIT_ROOM)),
  );
  return between(open, Math.min(open, 1 / Math.max(face, FAINTEST)), grown(faced, FACE_ROOM));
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
