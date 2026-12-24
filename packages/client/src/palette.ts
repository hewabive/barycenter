export const POWER_COLORS = [0x3fa7ff, 0xff5a4d, 0xffc23f, 0xb07cff, 0x4dd6a0, 0xff8ad1];

export const SKY = 0x05070c;
export const ORBIT = 0x5a6f96;
export const HEM = 0x3fa7ff;
export const UNEXPLORED = 0x1b1f27;
export const UNSEEN = 0x05070c;
export const BORDER = 0x0a0d13;
export const SELECTION = 0xffffff;

export const REGION_BORDER = 0x05070c;
export const HOLDING_BORDER = 0xf2f5fa;
export const STRAIT = 0x5fb9de;
export const ROAD_ORDER = 0xfff4a8;
export const ROAD = 0xe9d8a6;
export const GARRISON = 0xf2f5fa;
export const BREACH = 0xffffff;

export const MATTER = 0xffa64d;
export const ENERGY = 0xfff27a;
export const FORCE = 0xff4d79;

export const SHARE_TINTS = {
  iron: 0xe07f32,
  rock: 0xa05a38,
  gas: 0xbd963c,
  water: 0x338ced,
  nitrogen: 0x00a888,
  oxygen: 0xeb6263,
  "carbon dioxide": 0xd28e05,
  hydrogen: 0xe24d8b,
  helium: 0x0aac23,
  methane: 0x9887ef,
  ammonia: 0xe76624,
  A: 0x338ced,
  BWh: 0xeb6263,
  BWk: 0x00a888,
  BSh: 0xd28e05,
  BSk: 0x9887ef,
  C: 0x0aac23,
  D: 0xe24d8b,
  ET: 0x9aa4b8,
  EF: 0xe8eef7,
};
export type Tinted = keyof typeof SHARE_TINTS;

export function powerColor(power: number): number {
  return POWER_COLORS[power % POWER_COLORS.length];
}

export function css(color: number): string {
  return `#${color.toString(16).padStart(6, "0")}`;
}
