import { GRAVITY } from "../src/physics.ts";

export type Complex = [real: number, imaginary: number];

export interface Shelled {
  outer: number;
  dense: number;
  stiff: Complex;
}

const NONE: Complex = [0, 0];
const DEGREE = 2;
const PARTS = 24;

const real = (value: number): Complex => [value, 0];
const plus = (one: Complex, other: Complex): Complex => [one[0] + other[0], one[1] + other[1]];
const times = (one: Complex, other: Complex): Complex => [
  one[0] * other[0] - one[1] * other[1],
  one[0] * other[1] + one[1] * other[0],
];
const over = (one: Complex, other: Complex): Complex => {
  const size = squared(other);
  return [
    (one[0] * other[0] + one[1] * other[1]) / size,
    (one[1] * other[0] - one[0] * other[1]) / size,
  ];
};
const squared = (one: Complex) => one[0] ** 2 + one[1] ** 2;

export function yieldingAt(stiff: number, viscous: number, turn: number): Complex {
  const lag = (viscous * turn) / stiff;
  return [(stiff * lag * lag) / (1 + lag * lag), (stiff * lag) / (1 + lag * lag)];
}

function columnsAt(r: number, { dense, stiff }: Shelled, pull: number): Complex[][] {
  const l = DEGREE;
  const [near, far] = [2 * (2 * l + 3), 2 * (2 * l - 1)];
  const heavy = dense * pull * r;
  const eased = (weight: number, by: number) => plus(real(weight), times(real(by), stiff));
  const pulled = 4 * Math.PI * GRAVITY * dense;
  return [
    [
      real((l * r ** (l + 1)) / near),
      real(r ** (l - 1)),
      NONE,
      real(((l + 1) * r ** -l) / far),
      real(r ** (-l - 2)),
      NONE,
    ],
    [
      real(((l + 3) * r ** (l + 1)) / (near * (l + 1))),
      real(r ** (l - 1) / l),
      NONE,
      real(((2 - l) * r ** -l) / (l * far)),
      real(-(r ** (-l - 2)) / (l + 1)),
      NONE,
    ],
    [
      eased((l * heavy * r ** l) / near, (2 * (l * l - l - 3) * r ** l) / near),
      eased(heavy * r ** (l - 2), 2 * (l - 1) * r ** (l - 2)),
      real(-dense * r ** l),
      eased(
        ((l + 1) * heavy) / (far * r ** (l + 1)),
        (-2 * (l * l + 3 * l - 1)) / (far * r ** (l + 1)),
      ),
      eased(heavy / r ** (l + 3), (-2 * (l + 2)) / r ** (l + 3)),
      real(-dense / r ** (l + 1)),
    ],
    [
      eased(0, (2 * l * (l + 2) * r ** l) / (near * (l + 1))),
      eased(0, (2 * (l - 1) * r ** (l - 2)) / l),
      NONE,
      eased(0, (2 * (l * l - 1)) / (l * far * r ** (l + 1))),
      eased(0, (2 * (l + 2)) / ((l + 1) * r ** (l + 3))),
      NONE,
    ],
    [NONE, NONE, real(-(r ** l)), NONE, NONE, real(-(r ** (-l - 1)))],
    [
      real((pulled * l * r ** (l + 1)) / near),
      real(pulled * r ** (l - 1)),
      real(-(2 * l + 1) * r ** (l - 1)),
      real((pulled * (l + 1)) / (far * r ** l)),
      real(pulled / r ** (l + 2)),
      NONE,
    ],
  ];
}

function solvedFor(rows: Complex[][]): Complex[] {
  const size = rows.length;
  const widest = rows.map((_, at) => Math.sqrt(Math.max(...rows.map((row) => squared(row[at])))));
  for (const row of rows) {
    for (let at = 0; at < size; at++) {
      row[at] = over(row[at], real(widest[at]));
    }
    const most = Math.sqrt(Math.max(...row.slice(0, size).map(squared)));
    row.forEach((each, at) => {
      row[at] = over(each, real(most));
    });
  }
  for (let at = 0; at < size; at++) {
    let best = at;
    for (let row = at + 1; row < size; row++) {
      best = squared(rows[row][at]) > squared(rows[best][at]) ? row : best;
    }
    [rows[at], rows[best]] = [rows[best], rows[at]];
    for (let row = at + 1; row < size; row++) {
      const by = times(real(-1), over(rows[row][at], rows[at][at]));
      for (let column = at; column <= size; column++) {
        rows[row][column] = plus(rows[row][column], times(by, rows[at][column]));
      }
    }
  }
  const found = new Array<Complex>(size).fill(NONE);
  for (let at = size - 1; at >= 0; at--) {
    let sum = rows[at][size];
    for (let column = at + 1; column < size; column++) {
      sum = plus(sum, times(real(-1), times(rows[at][column], found[column])));
    }
    found[at] = over(sum, rows[at][at]);
  }
  return found.map((each, at) => over(each, real(widest[at])));
}

export function tideIn(layers: Shelled[], turn: number, stretch: number): number[] {
  const radius = layers[layers.length - 1].outer;
  const size = 6 * layers.length - 3;
  const first = (at: number) => (at === 0 ? 0 : 6 * at - 3);
  const wide = (at: number) => (at === 0 ? 3 : 6);
  let mass = 0;
  const pulls = layers.map(({ outer, dense }, at) => {
    const inner = layers[at - 1]?.outer ?? 0;
    const below = mass;
    const within = (r: number) => (4 / 3) * Math.PI * dense * (r ** 3 - inner ** 3);
    mass += within(outer);
    return (r: number) => (GRAVITY * (below + within(r))) / r ** 2;
  });
  const columnsIn = (at: number, r: number) => columnsAt(r, layers[at], pulls[at](r));
  const rows: Complex[][] = [];
  const laid = (at: number, given: Complex[], sign: number, row: Complex[]) => {
    for (let column = 0; column < wide(at); column++) {
      row[first(at) + column] = times(real(sign), given[column]);
    }
    return row;
  };
  const empty = () => new Array<Complex>(size + 1).fill(NONE);
  for (let at = 0; at + 1 < layers.length; at++) {
    const [low, high] = [at, at + 1].map((one) => columnsIn(one, layers[at].outer));
    low.forEach((given, row) => {
      rows.push(laid(at + 1, high[row], -1, laid(at, given, 1, empty())));
    });
  }
  const last = layers.length - 1;
  const top = columnsIn(last, radius);
  for (const [row, forced] of [
    [2, 0],
    [3, 0],
    [5, -(2 * DEGREE + 1) / radius],
  ]) {
    const free = laid(last, top[row], 1, empty());
    free[size] = real(forced);
    rows.push(free);
  }
  const found = solvedFor(rows);
  const strainAt = (at: number, r: number) => {
    const [out, along, , sheared] = columnsIn(at, r).map((row) =>
      row
        .slice(0, wide(at))
        .reduce((sum, each, column) => plus(sum, times(each, found[first(at) + column])), NONE),
    );
    const across = plus(times(real(2), out), times(real(-6), along));
    return (
      3 * squared(across) +
      (6 * r * r * squared(sheared)) / squared(layers[at].stiff) +
      24 * squared(along)
    );
  };
  const scale = ((42 * Math.PI) / 5) * turn ** 5 * radius ** 4 * stretch ** 2;
  return layers.map(({ outer, stiff }, at) => {
    const inner = layers[at - 1]?.outer ?? 0;
    const step = (outer - inner) / PARTS;
    let sum = 0;
    for (let part = 0; part < PARTS; part++) {
      sum += strainAt(at, inner + (part + 0.5) * step) * step;
    }
    return scale * sum * stiff[1];
  });
}
