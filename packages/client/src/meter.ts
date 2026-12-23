const WHITE_SHARE = 0.02;
const SHUT_TIME = 0.2;
const OPEN_TIME = 0.6;
const TURNED = Math.log(20);
const STIRRED = 0.03;
const STILL = 0.003;

export const METER_GRID = [128, 80];
export const METER_SPAN = [-32, 32];
export const METER_CODES = 65535;

const lightOf = (code: number): number =>
  code === 0 ? 0 : 2 ** (METER_SPAN[0] + ((METER_SPAN[1] - METER_SPAN[0]) * code) / METER_CODES);

export function whiteOf(taken: Uint8Array): number {
  const codes = new Uint16Array(taken.length / 4);
  for (let spot = 0; spot < codes.length; spot++) {
    codes[spot] = 256 * taken[4 * spot] + taken[4 * spot + 1];
  }
  codes.sort();
  const at = (codes.length - 1) * (1 - WHITE_SHARE);
  const under = Math.floor(at);
  return lightOf(codes[under] + (at - under) * (codes[Math.ceil(at)] - codes[under]));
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
