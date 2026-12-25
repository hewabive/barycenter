import { MathUtils } from "three";

const PRESSES = [1, 100, 10000];
const VAPORS: [heat: number, ...means: [own: number, clear: number, full: number][]][] = [
  [500, [-4.86, -3.79, -0.71], [-4.37, -3.76, -0.69], [-2.83, -3.67, -0.68]],
  [800, [-5.07, -4.26, -1.1], [-4.0, -4.03, -1.07], [-2.14, -3.52, -0.7]],
  [1000, [-4.14, -3.95, -1.09], [-4.02, -3.92, -1.06], [-2.89, -3.66, -0.18]],
  [1200, [-3.4, -3.74, -1.04], [-3.43, -3.76, -1.06], [-3.14, -3.56, -0.21]],
  [1400, [-2.86, -2.94, -0.93], [-2.85, -3.15, -0.93], [-2.91, -3.32, -0.24]],
  [1600, [-2.48, -2.29, -0.42], [-2.46, -2.28, -0.42], [-2.49, -2.66, -0.25]],
  [2000, [-2.32, -2.11, -0.45], [-2.02, -1.95, -0.39], [-1.98, -1.93, -0.11]],
  [2300, [-4.12, -3.68, -1.07], [-1.94, -1.87, -0.46], [-1.77, -1.78, -0.16]],
  [2600, [-4.79, -4.43, -1.55], [-2.82, -2.56, -0.95], [-1.59, -1.59, -0.3]],
  [3000, [-4.34, -4.16, -1.56], [-3.79, -3.56, -1.54], [-1.66, -1.58, -0.78]],
  [3500, [-4.05, -3.98, -2.12], [-3.33, -3.25, -1.58], [-2.04, -1.97, -1.33]],
  [4000, [-3.95, -3.95, -3.55], [-3.12, -3.12, -2.13], [-1.68, -1.68, -1.27]],
];
const HEATS = VAPORS.map(([heat]) => heat);
export const VAPOR_MOST = HEATS[HEATS.length - 1];
const NODES = 24;
const REACHED = 4;

export interface Vapor {
  own: number;
  clear: number;
  full: number;
}

const within = (value: number, nodes: number[]): [cell: number, part: number] => {
  const last = nodes.length - 2;
  const found = nodes.findIndex((_, at) => at === last || value < nodes[at + 1]);
  return [
    found,
    MathUtils.clamp(
      Math.log(value / nodes[found]) / Math.log(nodes[found + 1] / nodes[found]),
      0,
      1,
    ),
  ];
};

export function vaporOf(heat: number, pressure: number): Vapor {
  const [row, warmer] = within(heat, HEATS);
  const [column, denser] = within(Math.max(10 * pressure, 1e-9), PRESSES);
  const [own, clear, full] = [0, 1, 2].map((mean) => {
    const at = (line: number) => {
      const [, ...means] = VAPORS[line];
      return MathUtils.lerp(means[column][mean], means[column + 1][mean], denser);
    };
    return 0.1 * 10 ** MathUtils.lerp(at(row), at(row + 1), warmer);
  });
  return { own, clear, full };
}

export function sentThrough({ clear, full }: Vapor, column: number): number {
  const middle = Math.sqrt(clear * full);
  const spread = Math.sqrt(Math.log(Math.max(full / clear, 1)));
  let sent = 0;
  let whole = 0;
  for (let node = -NODES; node <= NODES; node++) {
    const off = (REACHED * node) / NODES;
    const share = Math.exp(-0.5 * off * off);
    sent += share * Math.exp(-column * middle * Math.exp(spread * off));
    whole += share;
  }
  return sent / whole;
}
