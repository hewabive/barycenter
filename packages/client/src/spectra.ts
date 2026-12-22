import { SUN_HEAT } from "@barycenter/nature";

const SHORTEST = 380;
const STEP = 5;
const METHANE = [
  0, 0, 0, 0, 0, 242, 15, 0, 134, 0, 22, 268, 1309, 193, 52, 342, 937, 179, 112, 320, 2075, 8444,
  728, 149, 565, 2128, 4784, 2031, 1607, 1630, 1531, 6714, 30780, 31096, 840, 1014, 1167, 2270,
  6696, 15400, 8196, 894, 1489, 9156, 8118, 4466, 18760, 108940, 223400, 54880, 4390, 1638, 6026,
  8776, 12792, 23660, 35200, 69500, 45020, 7736, 8042, 17720, 7580, 18522, 87340, 102640, 42780,
  71300, 433800,
];
const METHANE_UNIT = 1e-34;
const COLORS = METHANE.map((_, at) => SHORTEST + STEP * at);

type Lobe = [height: number, middle: number, short: number, long: number];
const EYE: Lobe[][] = [
  [
    [1.056, 599.8, 37.9, 31],
    [0.362, 442, 16, 26.7],
    [-0.065, 501.1, 20.4, 26.2],
  ],
  [
    [0.821, 568.8, 46.9, 40.5],
    [0.286, 530.9, 16.3, 31.1],
  ],
  [
    [1.217, 437, 11.8, 36],
    [0.681, 459, 26, 13.8],
  ],
];
const SCREEN = [
  [3.2406, -1.5372, -0.4986],
  [-0.9689, 1.8758, 0.0415],
  [0.0557, -0.204, 1.057],
];
export const WIEN = 14388;

export const shone = (wave: number, heat: number) =>
  wave ** -5 / (Math.exp(WIEN / (wave * heat)) - 1);

const seenBy = (lobes: Lobe[], color: number) =>
  lobes.reduce((sum, [height, middle, short, long]) => {
    const off = (color - middle) / (color < middle ? short : long);
    return sum + height * Math.exp(-0.5 * off * off);
  }, 0);

const EYED = COLORS.map((color) => {
  const sun = shone(1e-3 * color, SUN_HEAT);
  return EYE.map((lobes) => sun * seenBy(lobes, color));
});

function rawScreen(sent: number[]): number[] {
  const seen = [0, 1, 2].map((part) => sent.reduce((sum, v, at) => sum + v * EYED[at][part], 0));
  return SCREEN.map((row) => row.reduce((sum, weight, part) => sum + weight * seen[part], 0));
}

const WHITE = rawScreen(COLORS.map(() => 1));

export const onScreen = (sent: number[]): number[] =>
  rawScreen(sent).map((value, channel) => value / WHITE[channel]);

export const MOLE = 6.02214e23;
export const GAS_WEIGHT = 2.3e-3;
const HYDROGEN_SHARE = 0.85;
const DENSE_AT = 2.6868e25;

const bending = (color: number) => {
  const wave = (1e3 / color) ** 2;
  const hydrogen = 0.0148956 / (180.7 - wave) + 0.0049037 / (92 - wave);
  const helium = 0.01470091 / (423.98 - wave);
  return HYDROGEN_SHARE * hydrogen ** 2 + (1 - HYDROGEN_SHARE) * helium ** 2;
};

const SCATTERED = COLORS.map(
  (color) =>
    ((32 * Math.PI ** 3) / 3) *
    (bending(color) / (DENSE_AT ** 2 * (color * 1e-9) ** 4)) *
    (MOLE / GAS_WEIGHT),
);

const METHANE_KEPT = METHANE.map((width) => width * METHANE_UNIT * (MOLE / GAS_WEIGHT));

const AMMONIA_DULL = [
  [320, 2.546e-6],
  [432.6, 2.109e-5],
  [667.7, 3.963e-5],
  [1462, 5.817e-5],
];
const AMMONIA_BEND = 1.43;
const THROUGH = (4 / 3) * ((AMMONIA_BEND ** 3 - (AMMONIA_BEND ** 2 - 1) ** 1.5) / AMMONIA_BEND);

const DULL = COLORS.map((color) => {
  const next = AMMONIA_DULL.findIndex(([at]) => at > color);
  const [[from, low], [to, high]] = [AMMONIA_DULL[next - 1], AMMONIA_DULL[next]];
  const dull = low + ((high - low) * (color - from)) / (to - from);
  return (THROUGH * 2 * Math.PI * dull) / (color * 1e-9);
});

export interface Layer {
  mass: number;
  methane: number;
  clouds: { dull: boolean; depth: number; drop: number }[];
}

const FORWARD = 0.85;
const LOST_LEAST = 1e-9;
const SLANT = Math.sqrt(3);

export function sentBy(layers: Layer[]): number[] {
  return COLORS.map((_, at) => {
    let below = 0;
    for (const { mass, methane, clouds } of layers) {
      const scattered = SCATTERED[at] * mass;
      let [cloudy, lost] = [0, METHANE_KEPT[at] * methane * mass];
      for (const { dull, depth, drop } of clouds) {
        const kept = dull ? 0.5 * Math.exp(-2 * DULL[at] * drop) + 0.5 : 1;
        cloudy += depth * kept;
        lost += depth * (1 - kept);
      }
      const sent = scattered + cloudy;
      const whole = sent + lost;
      const lean = (FORWARD * cloudy) / sent;
      const peak = lean ** 2;
      const share = Math.min(sent / whole, 1 - LOST_LEAST);
      const depth = (1 - share * peak) * whole;
      const turned = ((1 - peak) * share) / (1 - share * peak);
      const bias = lean / (1 + lean);
      const out = (SLANT / 2) * (2 - turned * (1 + bias));
      const back = (SLANT / 2) * turned * (1 - bias);
      const dim = Math.sqrt(out ** 2 - back ** 2);
      const deep = back / (out + dim);
      const left = Math.exp(-dim * depth);
      const rest = 1 - (deep * left) ** 2;
      const thrown = (deep * (1 - left ** 2)) / rest;
      const passed = ((1 - deep ** 2) * left) / rest;
      below = thrown + (passed ** 2 * below) / (1 - thrown * below);
    }
    return below;
  });
}
