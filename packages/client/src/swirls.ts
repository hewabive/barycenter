import {
  DataTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  MathUtils,
  RepeatWrapping,
} from "three";
import {
  HEAT_UNIT,
  type Landing,
  type Ledge,
  type Passing,
  raisedBy,
  SEEN_DEPTH,
  STIRRED,
  soundOf,
  turnAt,
} from "./passing.ts";
import { chart } from "./textures.ts";

const PUFFED = 3.8;
const HALVINGS = 40;
const WAVING = 0.02;
const EVEN_MACH = 10;
export const WAVE_FADE = 6 * STIRRED * Math.PI;
export const WAVE_FRONT = 0.25;
export const LIFE = 2 * Math.PI;
export const SEETHING = 0.7;
const BLURRED = 0.2;
const LONG = 5;
export const RING_ROOM = 12;
export const FLECK_CELLS = 16;
export const FLECK_TEXELS = 512;
const OCTAVES = [1, 0.6, 0.36, 0.22];
export const FLECK_VALUE = 8;
export const FLECK_LEAN = 24;

export interface Swirl {
  tall: number;
  depth: number;
  wound: number;
  lean: number;
  arms: number;
}

export function pastOf(height: number): number {
  const part = 1 / (1 + 0.5 * height);
  const terms = [
    -1.26551223, 1.00002368, 0.37409196, 0.09678418, -0.18628806, 0.27886807, -1.13520398,
    1.48851587, -0.82215223, 0.17087277,
  ];
  const sum = terms.reduceRight((whole, term) => whole * part + term, 0);
  return part * Math.exp(sum - height * height);
}

function deepest(depth: number): number {
  const wanted = Math.min(1, (2 * SEEN_DEPTH) / depth);
  let [low, high] = [0, 6];
  for (let halving = 0; halving < HALVINGS; halving++) {
    const middle = 0.5 * (low + high);
    [low, high] = pastOf(middle) > wanted ? [middle, high] : [low, middle];
  }
  return 0.5 * (low + high);
}

export function swirlsOf(ledges: Ledge[], mass: number, pair: number | null): Swirl[] {
  const swirls: Swirl[] = [];
  let wound = 0;
  for (let line = ledges.length - 1; line >= 0; line--) {
    const { at, high, heat, depth, scale } = ledges[line];
    const turn = turnAt(mass, at);
    const held = deepest(depth);
    const puffed = (PUFFED * soundOf(heat)) / turn;
    const tall = high > 0 ? Math.min(puffed, high / (Math.SQRT2 * held)) : scale;
    const seen = high > 0 ? 2 * SEEN_DEPTH : depth;
    const past = pastOf(high / (Math.SQRT2 * tall));
    const mach = at / scale;
    const lean = mach * Math.sqrt(Math.max(WAVING, (1 - (pair ?? 0) / turn) ** 2 - 0.25));
    if (line < ledges.length - 1) {
      wound += 0.5 * (lean + swirls[0].lean) * Math.log(ledges[line + 1].at / at);
    }
    swirls.unshift({
      tall: tall / at,
      depth: Math.log(seen / (Math.sqrt(2 * Math.PI) * past * (tall / at))),
      wound,
      lean,
      arms: pair === null ? 0 : 1 / (1 + mach / EVEN_MACH),
    });
  }
  return swirls;
}

export function profileOf(ledges: Ledge[], swirls: Swirl[]): DataTexture {
  const wind = ledges.flatMap(({ at, high }, line) => {
    const { depth, tall, wound } = swirls[line];
    return [depth, tall, wound / Math.PI, high / at];
  });
  const work = ledges.flatMap(({ heat, own }, line) => {
    const { lean, arms } = swirls[line];
    const hot = heat / HEAT_UNIT;
    return [hot * own ** 0.25, hot * (1 - own) ** 0.25, arms, lean];
  });
  return chart([...wind, ...work], ledges.length, 2);
}

const mixed = (seed: number): number => {
  let state = Math.imul(seed ^ (seed >>> 15), 0x2c1b3c6d);
  state = Math.imul(state ^ (state >>> 12), 0x297a2d39);
  return ((state ^ (state >>> 15)) >>> 0) / 2 ** 32;
};

export interface Flecks {
  values: Float32Array;
  long: number;
  steep: number;
}

export function flecksOf(long = FLECK_CELLS): Flecks {
  const size = FLECK_TEXELS;
  const values = new Float32Array(size * size);
  for (const [octave, share] of OCTAVES.entries()) {
    const cells = FLECK_CELLS << octave;
    const span = size / cells;
    const rows = long << octave;
    const knots = Float32Array.from(
      { length: cells * rows },
      (_, knot) => 2 * mixed(1 + octave * 0x10000 + knot) - 1,
    );
    const eased = Float32Array.from({ length: span }, (_, step) =>
      MathUtils.smootherstep(step / span, 0, 1),
    );
    for (let y = 0; y < size; y++) {
      const row = Math.floor((y * rows) / size);
      const top = row * cells;
      const under = ((row + 1) % rows) * cells;
      const down = MathUtils.smootherstep((y * rows) / size - row, 0, 1);
      for (let left = 0; left < cells; left++) {
        const right = (left + 1) % cells;
        const from = knots[top + left] * (1 - down) + knots[under + left] * down;
        const to = knots[top + right] * (1 - down) + knots[under + right] * down;
        for (let step = 0; step < span; step++) {
          values[y * size + left * span + step] += share * (from + (to - from) * eased[step]);
        }
      }
    }
  }
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  const spread = Math.sqrt(
    values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length,
  );
  let steep = 0;
  for (let at = 0; at < values.length; at++) {
    values[at] = (values[at] - mean) / spread;
  }
  const cell = size / FLECK_CELLS;
  for (let at = 0; at < values.length; at++) {
    const next = at - (at % size) + ((at + 1) % size);
    steep += ((values[next] - values[at]) * cell) ** 2 / values.length;
  }
  return { values, long, steep: Math.sqrt(steep) };
}

function texelsOf({ values, long }: Flecks): Uint8Array<ArrayBuffer> {
  const size = FLECK_TEXELS;
  const data = new Uint8Array(4 * size * size);
  const kept = (value: number, room: number) =>
    Math.round(255 * Math.min(1, Math.max(0, value / room + 0.5)));
  const seat = (x: number, y: number) => ((y + size) % size) * size + ((x + size) % size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const across =
        ((0.5 * size) / FLECK_CELLS) * (values[seat(x + 1, y)] - values[seat(x - 1, y)]);
      const down = ((0.5 * size) / long) * (values[seat(x, y + 1)] - values[seat(x, y - 1)]);
      data.set(
        [
          kept(values[seat(x, y)], FLECK_VALUE),
          kept(across, FLECK_LEAN),
          kept(down, FLECK_LEAN),
          255,
        ],
        4 * seat(x, y),
      );
    }
  }
  return data;
}

const woven = new Map<number, { steep: number; texels: Uint8Array<ArrayBuffer> }>();

export function grainOf(long: number): { grain: DataTexture; steep: number } {
  let known = woven.get(long);
  if (known === undefined) {
    const flecks = flecksOf(long);
    known = { steep: flecks.steep, texels: texelsOf(flecks) };
    woven.set(long, known);
  }
  const grain = new DataTexture(known.texels, FLECK_TEXELS, FLECK_TEXELS);
  grain.wrapS = RepeatWrapping;
  grain.wrapT = RepeatWrapping;
  grain.generateMipmaps = true;
  grain.minFilter = LinearMipmapLinearFilter;
  grain.magFilter = LinearFilter;
  grain.needsUpdate = true;
  return { grain, steep: known.steep };
}

export interface Stir {
  rings: number;
  slowest: number;
  tell(seconds: number, gone: number, into: Float32Array): void;
}

export function stirOf(ledges: Ledge[], mass: number): Stir {
  const slowest = turnAt(mass, ledges[ledges.length - 1].at);
  const rings = Math.min(RING_ROOM, Math.ceil(Math.log2(turnAt(mass, ledges[0].at) / slowest)) + 2);
  return {
    rings,
    slowest,
    tell(seconds, gone, into) {
      for (let ring = 0; ring < rings; ring++) {
        const turn = slowest * 2 ** ring;
        const lives = (seconds * turn) / LIFE + mixed(ring + 77);
        const whole = Math.floor(lives);
        const blur = (turn * gone) / BLURRED;
        into[4 * ring] = lives - whole;
        into[4 * ring + 1] = mixed(((whole % 65536) + 65536) * 16 + ring);
        into[4 * ring + 2] = mixed(((Math.floor(lives + 0.5) % 65536) + 65536) * 16 + ring + 8);
        into[4 * ring + 3] = 1 / (1 + blur * blur);
      }
    },
  };
}

export function waveMean(): number {
  const steps = 400;
  let sum = 0;
  for (let step = 0; step < steps; step++) {
    const part = (step + 0.5) / steps;
    const front = MathUtils.smoothstep(part, 0, WAVE_FRONT);
    sum += (Math.exp(-WAVE_FADE * part) * (front + (1 - front) * Math.exp(-WAVE_FADE))) / steps;
  }
  return sum;
}

export interface Weave {
  cells: [number, number];
  long: number;
}

export function weaveOf(ledges: Ledge[]): Weave {
  const { at, scale } = ledges[ledges.length - 1];
  const across = at / scale;
  const around = Math.max(1, (2 * Math.PI * across) / LONG);
  const tiles = Math.ceil(around / FLECK_CELLS);
  const long = Math.max(1, Math.round(around / tiles));
  return { cells: [across, (tiles * long) / (2 * Math.PI)], long };
}

export function struckAt(landing: Pick<Landing, "wide">, rim: number, at: number): number {
  return Math.exp(-0.5 * (Math.max(0, rim - at) / landing.wide) ** 2);
}

export function boundsOf(
  { apart, ledges, landing }: Pick<Passing, "apart" | "ledges" | "landing">,
  swirls: Swirl[],
): { wide: number; high: number } {
  const rim = ledges[ledges.length - 1];
  const past = swirls.map(({ tall }, line) => {
    const { at, high } = ledges[line];
    const raised = raisedBy(landing, struckAt(landing, rim.at - rim.high, at));
    return raised * (1.35 * high + 1.2 * tall * at) - high;
  });
  return {
    wide: (rim.at + past[past.length - 1]) / apart,
    high: Math.max(...ledges.map(({ high }, line) => high + past[line])) / apart,
  };
}
