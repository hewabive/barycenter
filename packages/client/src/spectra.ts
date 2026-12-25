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
const WATER = [
  135, 30, 10, 215, 1110, 161, 54, 587, 293, 161, 165, 67, 807, 4700, 1130, 638, 149, 199, 1810,
  1300, 324, 1690, 1930, 952, 3370, 24300, 13900, 2550, 521, 1680, 1790, 1600, 8220, 13500, 6460,
  1900, 959, 1720, 18700, 16600, 14000, 20300, 209000, 111000, 72300, 15500, 2760, 501, 472, 4160,
  8220, 13900, 18800, 55600, 88600, 67700, 36700, 15300, 3760, 1680, 3290, 7920, 19500, 176000,
  166000, 184000, 189000, 399000, 1040000,
];
const WIDTH_UNIT = 1e-34;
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

export function shoneOver(wave: number, other: number, heat: number): number {
  const [here, there] = [wave, other].map((one) => WIEN / (one * heat));
  const falls = Math.expm1(-there) / Math.expm1(-here);
  return (other / wave) ** 5 * Math.exp(there - here) * falls;
}

const seenBy = (lobes: Lobe[], color: number) =>
  lobes.reduce((sum, [height, middle, short, long]) => {
    const off = (color - middle) / (color < middle ? short : long);
    return sum + height * Math.exp(-0.5 * off * off);
  }, 0);

export const LUMA = [0.2126, 0.7152, 0.0722];

export const lumaOf = ([red, green, blue]: number[]): number =>
  LUMA[0] * red + LUMA[1] * green + LUMA[2] * blue;

const screened = (seen: number[]): number[] =>
  SCREEN.map((row) => row.reduce((sum, weight, part) => sum + weight * seen[part], 0));

export function lineLight(lines: [color: number, sent: number][]): number[] {
  const seen = EYE.map((lobes) =>
    lines.reduce((sum, [color, sent]) => sum + sent * seenBy(lobes, color), 0),
  );
  const shade = screened(seen).map((part) => Math.max(0, part));
  const luma = lumaOf(shade);
  return shade.map((part) => (luma > 0 ? (part * seen[1]) / luma : 0));
}

const EYED = COLORS.map((color) => {
  const sun = shone(1e-3 * color, SUN_HEAT);
  return EYE.map((lobes) => sun * seenBy(lobes, color));
});

function rawScreen(sent: number[]): number[] {
  return screened(
    [0, 1, 2].map((part) => sent.reduce((sum, v, at) => sum + v * EYED[at][part], 0)),
  );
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

const perKilogram = (width: number) => width * WIDTH_UNIT * (MOLE / GAS_WEIGHT);
const METHANE_KEPT = METHANE.map(perKilogram);
const WATER_KEPT = WATER.map(perKilogram);

export const BOLTZMANN = 1.380649e-23;
export const PLANCK = 6.62607015e-34;
export const RADIATION = 5.670374e-8;
export const LIGHT_SPEED = 299792458;
const ERG = 1e7;
const LIGHT = 2.99792458e10;
const PER_KELVIN = 1.438777;
const LINE_AREA = 8.8528e-13;
const WING_FALL = 0.4;
const SAMPLES = 8;
const PLACES = COLORS.flatMap((color) =>
  Array.from({ length: SAMPLES }, (_, at) => 1e7 / (color + STEP * ((at + 0.5) / SAMPLES - 0.5))),
);

function lineAt(wave: number, strength: number) {
  const offs = Float64Array.from(PLACES, (place) => Math.abs(place - 1e7 / wave));
  return { area: LINE_AREA * strength, offs, falls: offs.map((off) => off ** -1.5) };
}

interface Metal {
  weight: number;
  pull: number;
  turn: number;
  lines: ReturnType<typeof lineAt>[];
}
const SODIUM: Metal = {
  weight: 22.99,
  pull: 2.05e-32,
  turn: 30,
  lines: [lineAt(588.995, 0.641), lineAt(589.592, 0.32)],
};
const POTASSIUM: Metal = {
  weight: 39.098,
  pull: 1.16e-31,
  turn: 20,
  lines: [
    lineAt(404.414, 5.67e-3),
    lineAt(404.721, 2.63e-3),
    lineAt(766.49, 0.6661),
    lineAt(769.896, 0.332),
  ],
};

function wingsOf({ weight, pull, turn, lines }: Metal, heat: number, pressure: number): number[] {
  const stir = ERG * BOLTZMANN * heat;
  const speed = Math.sqrt((8 * stir * MOLE * (1 / weight + 1 / (1e3 * GAS_WEIGHT))) / Math.PI);
  const reach = ((3 * Math.PI ** 2 * pull) / (4 * speed)) ** 0.2;
  const met = ((10 * pressure) / stir) * speed * Math.PI * reach ** 2;
  const wide = met / (2 * Math.PI * LIGHT);
  const bend = turn * (heat / 500) ** 0.6;
  const core = (off: number) => wide / (Math.PI * (off ** 2 + wide ** 2));
  const rate = (WING_FALL * PER_KELVIN) / heat;
  const past = core(bend) * bend ** 1.5 * Math.exp(rate * bend);
  return COLORS.map((_, color) => {
    let logs = 0;
    for (let at = SAMPLES * color; at < SAMPLES * (color + 1); at++) {
      let sum = 0;
      for (const { area, offs, falls } of lines) {
        const off = offs[at];
        sum += area * (off < bend ? core(off) : past * falls[at] * Math.exp(-rate * off));
      }
      logs += Math.log(sum);
    }
    return Math.exp(logs / SAMPLES) * 1e-4 * (MOLE / GAS_WEIGHT);
  });
}

export interface Vapors {
  methane: number;
  water: number;
  sodium: number;
  potassium: number;
}

export function takenBy(
  { methane, water, sodium, potassium }: Vapors,
  mass: number,
  heat: number,
  pressure: number,
): number[] {
  const salty = sodium > 0 ? wingsOf(SODIUM, heat, pressure) : [];
  const ashen = potassium > 0 ? wingsOf(POTASSIUM, heat, pressure) : [];
  return COLORS.map(
    (_, at) =>
      mass *
      (METHANE_KEPT[at] * methane +
        WATER_KEPT[at] * water +
        (salty[at] ?? 0) * sodium +
        (ashen[at] ?? 0) * potassium),
  );
}

export interface Layer {
  mass: number;
  taken: number[];
  cloud: number;
}

const FORWARD = 0.85;
const LOST_LEAST = 1e-9;
const SLANT = Math.sqrt(3);

export function sentBy(layers: Layer[]): number[] {
  return COLORS.map((_, at) => {
    let below = 0;
    for (const { mass, taken, cloud } of layers) {
      const sent = SCATTERED[at] * mass + cloud;
      const whole = sent + taken[at];
      const lean = (FORWARD * cloud) / sent;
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
