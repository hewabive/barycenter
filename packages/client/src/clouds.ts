import {
  type Body,
  coveredShare,
  createRandom,
  DAY,
  deckShare,
  EARTH_LIGHT,
  floodedOf,
  GASES,
  type Gas,
  gravityOf,
  iceOf,
  MIDDLES,
  openOf,
  type Physics,
  shareOf,
  WEIGHTS,
} from "@barycenter/nature";

export const SKY_TEXELS = 128;
export const EYE_ROOM = 20;
export const CLEAR_LEVEL = 6;
export const HEAP_EDGE = 3;
export const HEAP_EVEN = [2.16, 0.71];
export const RARE_LEVEL = 0.4;

const FULL_LEVEL = -3;
const ADIABAT = (0.77 * 2) / 7;
const RIPE = 1.35;
const TROPOPAUSE = 1e4;
const TOP_SHARES: [number, number] = [0.05, 0.3];
export const COLD_TRAP = 0.84;
const CLIMB = 0.98;
const TOP_VAPOR = 0.015;
const LEAST_COVER = 0.004;
const LEAST_DEPTH = 0.2;

interface Curve {
  weight: number;
  triple: [heat: number, pressure: number];
  critical: [heat: number, pressure: number];
  ice: number;
}

export const CURVES: Partial<Record<Gas, Curve>> & Record<"methane" | "ammonia" | "water", Curve> =
  {
    water: { weight: 18, triple: [273.16, 611.657], critical: [647.096, 22.064e6], ice: 22.43 },
    methane: { weight: 16, triple: [90.6941, 11696], critical: [190.564, 4.5992e6], ice: 13 },
    ammonia: { weight: 17, triple: [195.492, 6054.38], critical: [405.56, 1.13634e7], ice: 19.35 },
    nitrogen: { weight: 28, triple: [63.151, 12519.8], critical: [126.192, 3.3958e6], ice: 13.31 },
    oxygen: { weight: 32, triple: [54.3611, 146.28], critical: [154.581, 5.043e6], ice: 20.06 },
    "carbon dioxide": {
      weight: 44,
      triple: [216.592, 517950],
      critical: [304.1282, 7.3773e6],
      ice: 14.59,
    },
  };

const LIGHT: Partial<Record<Gas, number>> = { hydrogen: 2, helium: 4 };

export interface Cloud {
  gas: Gas;
  depth: number;
  above: number;
  polar: number[];
  starlit: number[];
  led: number;
}

export interface Eye {
  at: [x: number, y: number, z: number];
  size: number;
  spin: number;
}

export function vaporOver(gas: Gas, heat: number): number {
  const curve = CURVES[gas];
  if (curve === undefined || heat >= curve.critical[0]) {
    return Number.POSITIVE_INFINITY;
  }
  const [melts, pressure] = curve.triple;
  const [most, highest] = curve.critical;
  const fall = heat < melts ? curve.ice : Math.log(highest / pressure) / (1 - melts / most);
  return pressure * Math.exp(fall * (1 - melts / Math.max(heat, 1)));
}

const molarOf = ({ gases }: Physics) => {
  const whole = gases.reduce((sum, share) => sum + share, 0);
  const mass = gases.reduce(
    (sum, share, at) => sum + share * (CURVES[GASES[at]]?.weight ?? LIGHT[GASES[at]] ?? 28),
    0,
  );
  return whole > 0 ? mass / whole : 28;
};

const ceilingOf = ({ air }: Physics) =>
  Math.min(TOP_SHARES[1], Math.max(TOP_SHARES[0], TROPOPAUSE / air));

interface Rise {
  base: number;
  top: number;
  column: number;
}

function riseOf(physics: Physics, gas: Gas, ground: number, partial: number): Rise | null {
  const { mass, radius, radiant, heat } = physics;
  const least = ceilingOf(physics);
  const trap = COLD_TRAP * Math.min(radiant ?? heat, heat);
  const heatAt = (share: number) => Math.max(trap, ground * share ** ADIABAT);
  const ripe = gas === "water" ? 1 : RIPE;
  let base = 1;
  while (base >= least && partial * base < ripe * vaporOver(gas, heatAt(base))) {
    base *= CLIMB;
  }
  if (base < least) {
    return null;
  }
  const held = vaporOver(gas, heatAt(base));
  let top = base;
  while (top * CLIMB >= least && vaporOver(gas, heatAt(top)) > TOP_VAPOR * held) {
    top *= CLIMB;
  }
  const weight = (CURVES[gas]?.weight ?? 28) / molarOf(physics);
  return { base, top, column: (partial * base * weight) / gravityOf(mass, radius) };
}

const RAIN_COVER = [1.52, 0.41];
const DRY_NIGHT = 0.05;
const PSYCHRO = 0.066;
const MAGNUS = [17.27, 35.86, 273.15, 0.611];
const RELATIVE = 0.7;
const SENT = 0.3;
const DROP_DEPTH = 0.055;
const WATER_MOST = [5, 8];
const DEPTH_MOST = 30;
const RARE_MOST = 8;
const RARE_COVER = 0.5;
const RARE_POWER = 1.5;
const MAIN_SHARE = 0.5;
const MAIN_DEPTH = [3.6, 1.5];
const WISP = { cover: 0.5, depth: 1.5 };
const DECK_COVER = [0.92, 0.08];
const DECK_EDGE = [-0.1, 0.5];
const NIGHT_COVER = 0.6;
const NIGHT_EDGE = [0.25, -0.35];
const NIGHT_LIGHT = [675, 1500];
const NIGHT_DEPTH = 10;
const NIGHT_TOP = 1e3;

const smooth = (from: number, to: number, value: number) => {
  const share = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return share * share * (3 - 2 * share);
};

function wantOf(heat: number): number {
  const [steep, off, melts, vapor] = MAGNUS;
  const above = Math.max(1, heat - off);
  const held = vapor * Math.exp((steep * (heat - melts)) / above);
  const slope = (held * steep * (melts - off)) / above ** 2;
  return slope / (slope + PSYCHRO);
}

export function rainedOver({ physics, tilt }: Pick<Body, "physics" | "tilt">): number[] {
  const { rain, bands, light } = physics;
  if (rain === undefined || bands === undefined) {
    return Array.from(MIDDLES, () => 0);
  }
  const lean = -(5 / 16) * (3 * Math.cos(tilt) ** 2 - 1);
  const taken = ((1 - SENT) * light) / 4;
  const raw = Array.from(MIDDLES, (line, band) => {
    const lit = bands.facing ? 4 * Math.max(0, line) : 1 + lean * (1.5 * line * line - 0.5);
    const potential = (taken * Math.max(DRY_NIGHT, lit) * wantOf(rain.heat[band])) / LATENT;
    const [gain, power] = RAIN_COVER;
    return potential > 0 ? 1 - Math.exp(-gain * (rain.fall[band] / potential) ** power) : 0;
  });
  return evened(raw, EVEN_TURNS[bands.facing ? 1 : 0]);
}

const LATENT = 2.5e6;
const EVEN_TURNS = [2, 8];

const evened = (cover: number[], turns: number) => {
  let past = cover;
  for (let turn = 0; turn < turns; turn++) {
    past = past.map(
      (share, at) => (2 * share + (past[at - 1] ?? share) + (past[at + 1] ?? share)) / 4,
    );
  }
  return past;
};

export const meanOver = (cover: number[]) =>
  cover.reduce((sum, share, band) => sum + WEIGHTS[band] * share, 0);

const alongLines = (from: (line: number) => number) => Array.from(MIDDLES, (line) => from(line));

function seaHeatOf({ heat, rain, bands }: Physics): number {
  if (rain === undefined || bands === undefined) {
    return heat;
  }
  const open = Array.from(
    WEIGHTS,
    (weight, band) => weight * (1 - coveredShare(bands.edges, band)),
  );
  const whole = open.reduce((sum, share) => sum + share, 0);
  return whole > 0
    ? open.reduce((sum, share, band) => sum + share * rain.heat[band], 0) / whole
    : heat;
}

function wateryOf(body: Body, slow: number, facing: boolean): Cloud | null {
  const { physics } = body;
  const ground = seaHeatOf(physics);
  const partial = Math.max(
    shareOf(physics, "water") * physics.air,
    RELATIVE * vaporOver("water", ground),
  );
  const rise = riseOf(physics, "water", ground, partial);
  if (rise === null) {
    return null;
  }
  const [full, clear] = DECK_COVER;
  const [dark, bright] = DECK_EDGE;
  const [turning, held] = WATER_MOST;
  const polar = rainedOver(body);
  const deck = alongLines((line) => clear + full * smooth(dark, bright, line));
  return {
    gas: "water",
    depth: Math.min(turning + (held - turning) * slow, DROP_DEPTH * rise.column),
    above: rise.top,
    polar,
    starlit: facing ? deck.map((share, at) => slow * share + (1 - slow) * polar[at]) : deck,
    led: facing ? 1 : slow,
  };
}

function rareOf(physics: Physics, gas: Gas): Cloud | null {
  const { air, heat, light, rain, bands } = physics;
  const own = shareOf(physics, gas) * air;
  const iced = gas === "water" && (iceOf(physics) > 0 || floodedOf(physics) > 0);
  const main = shareOf(physics, gas) > MAIN_SHARE;
  const often = main ? 1 : Math.min(1, Math.sqrt(light / EARTH_LIGHT));
  const least = ceilingOf(physics);
  let column = 0;
  let above = 0;
  let whole = 0;
  const polar = Array.from(MIDDLES, (_, band) => {
    const warm = rain?.heat[band] ?? heat;
    const partial = iced ? Math.max(own, RELATIVE * vaporOver(gas, warm)) : own;
    const rise = partial > 0 ? riseOf(physics, gas, warm, partial) : null;
    if (rise === null) {
      return 0;
    }
    const near = 1 - Math.log(rise.base) / Math.log(least);
    const cover = RARE_COVER * often * Math.max(0, near) ** RARE_POWER;
    column += cover * rise.column;
    above += cover * rise.top;
    whole += cover;
    return cover;
  });
  if (!(whole > 0)) {
    return null;
  }
  const [gain, power] = MAIN_DEPTH;
  return {
    gas,
    depth: main
      ? Math.min(DEPTH_MOST, gain * (air / 1e5) ** power)
      : Math.min(RARE_MOST, (DROP_DEPTH * column) / whole),
    above: above / whole,
    polar,
    starlit: polar,
    led: bands?.facing === true ? 1 : 0,
  };
}

function nightly({ air, light }: Physics): Cloud {
  const [from, to] = NIGHT_EDGE;
  const cover = NIGHT_COVER * (1 - smooth(NIGHT_LIGHT[0], NIGHT_LIGHT[1], light / 4));
  const starlit = alongLines((line) => cover * smooth(from, to, line));
  return {
    gas: "water",
    depth: NIGHT_DEPTH,
    above: Math.min(1, NIGHT_TOP / air),
    polar: starlit,
    starlit,
    led: 1,
  };
}

function wispsOver(cloud: Cloud, air: number): Cloud {
  const thinned = (cover: number[]) => cover.map((share) => WISP.cover * share);
  return {
    ...cloud,
    depth: Math.min(WISP.depth, cloud.depth),
    above: Math.min(cloud.above, TROPOPAUSE / air),
    polar: thinned(cloud.polar),
    starlit: thinned(cloud.starlit),
  };
}

export const sentBackBy = (depth: number) => (0.13 * depth) / (1 + 0.13 * depth);

export function cloudsOver(body: Body, openLit: number): Cloud[] {
  const { physics } = body;
  const { air, radius, year, day, stretch, bands, limb } = physics;
  if (!(air > 0) || physics.gas > 0.01) {
    return [];
  }
  const found: Cloud[] = [];
  if (limb?.boiled === true) {
    found.push(nightly(physics));
  } else if (openOf(physics) > 0 && bands !== undefined) {
    const { facing } = bands;
    const around = !facing && year === day ? Number.POSITIVE_INFINITY : year;
    const sky = { year: around, day, stretch, lean: body.tilt, facing };
    const cloud = wateryOf(body, deckShare({ sky, radius, air }) * openLit, facing);
    if (cloud !== null) {
      found.push(cloud, wispsOver(cloud, air));
    }
  } else if (shareOf(physics, "water") < MAIN_SHARE) {
    const cloud = rareOf(physics, "water");
    if (cloud !== null) {
      found.push(cloud);
    }
  }
  for (const gas of GASES) {
    const cloud = gas === "water" || CURVES[gas] === undefined ? null : rareOf(physics, gas);
    if (cloud !== null) {
      found.push(cloud);
    }
  }
  const coverOf = ({ polar, starlit, led }: Cloud) =>
    (1 - led) * meanOver(polar) + led * meanOver(starlit);
  return found
    .filter((cloud) => coverOf(cloud) > LEAST_COVER && cloud.depth > LEAST_DEPTH)
    .sort(
      (one, other) =>
        coverOf(other) * sentBackBy(other.depth) - coverOf(one) * sentBackBy(one.depth),
    );
}

export function levelOf(cover: number): number {
  if (cover <= 1e-4) {
    return CLEAR_LEVEL;
  }
  if (cover >= 1 - 1e-4) {
    return FULL_LEVEL;
  }
  const tail = Math.min(cover, 1 - cover);
  const root = Math.sqrt(-2 * Math.log(tail));
  const off =
    root -
    (2.515517 + 0.802853 * root + 0.010328 * root ** 2) /
      (1 + 1.432788 * root + 0.189269 * root ** 2 + 0.001308 * root ** 3);
  return cover < 0.5 ? off : -off;
}

export function overcastOf(clouds: Cloud[]): number[] {
  return Array.from({ length: SKY_TEXELS }, (_, texel) => {
    const along = (texel + 0.5) / SKY_TEXELS;
    const read = (cover: number[] | undefined) => {
      if (cover === undefined) {
        return CLEAR_LEVEL;
      }
      const place = Math.max(0, Math.min(cover.length - 1, along * cover.length - 0.5));
      const low = Math.floor(place);
      const share = place - low;
      return levelOf(cover[low] * (1 - share) + (cover[low + 1] ?? cover[low]) * share);
    };
    return [
      read(clouds[0]?.polar),
      read(clouds[1]?.polar),
      read(clouds[0]?.starlit),
      read(clouds[1]?.starlit),
    ];
  }).flat();
}

const DECK_SHEAR = 1.6;
const DECK_WIND = 9;
const JET_SHEAR = 0.12;
const CELL_EDGE = 0.5;
const GALE_SPEED = 103;
const GALE_WIDE = 1.35;
const GALE_LEAST = 0.05;
const GALE_LARGEST = 0.42;
const GALE_CROWD = 0.4;
const GALE_POLE = 0.93;
const GALE_AIR = 5e3;

export interface Weather {
  eyes: Eye[];
  habit: [edge: number, stormy: number, shear: number, streaky: number];
  winds: [speed: number, calm: number, inland: number];
}

export function weatherOf(body: Body, streaky: boolean): Weather {
  if (streaky) {
    return { eyes: [], habit: [1, 0, DECK_SHEAR, 1], winds: [DECK_WIND, 0, 0] };
  }
  const eyes = eyesOf(body);
  const edge = calmEdgeOf(body.physics);
  const inland = openOf(body.physics) > 0 ? 1 : 0;
  return {
    eyes,
    habit: eyes.length > 0 ? [edge, 1, JET_SHEAR, 0] : [1, 0, 0, 0],
    winds: edge < 1 ? [1, 1.4, inland] : [0.5, 0, inland],
  };
}

const SPREADS = Array.from({ length: 81 }, (_, step) => {
  const at = (step - 40) / 10;
  return { at, share: (0.1 * Math.exp(-0.5 * at * at)) / Math.sqrt(2 * Math.PI) };
});

export function sentOver(cover: number, depth: number): number {
  const level = levelOf(cover);
  const [whole, steep] = HEAP_EVEN;
  const peak = depth * Math.exp(whole + steep * Math.min(level, RARE_LEVEL));
  return SPREADS.reduce((sum, { at, share }) => {
    const over = Math.min(1, Math.max(0, (at - level) / HEAP_EDGE));
    return sum + share * sentBackBy(peak * over * over);
  }, 0);
}

export const whiteOf = (clouds: Cloud[]) =>
  1 -
  clouds.reduce((clear, { polar, starlit, led, depth }) => {
    const turning = sentOver(meanOver(polar), depth);
    const [lit, whole] = starlit.reduce(
      ([sum, all], cover, band) => {
        const light = WEIGHTS[band] * Math.max(0, MIDDLES[band]);
        return light > 0 ? [sum + light * sentOver(cover, depth), all + light] : [sum, all];
      },
      [0, 0],
    );
    return clear * (1 - (1 - led) * turning - (led * lit) / whole);
  }, 1);

export const calmEdgeOf = ({ day }: Pick<Physics, "day">) =>
  Math.min(1, CELL_EDGE * Math.sqrt(day / DAY));

export function eyesOf(body: Body): Eye[] {
  const { physics, seed } = body;
  const { day, radius, heat, air } = physics;
  const edge = calmEdgeOf(physics);
  const span = GALE_POLE - edge;
  if (air < GALE_AIR || span < 0.05) {
    return [];
  }
  const middle = edge + 0.45 * span;
  const speed = GALE_SPEED * Math.sqrt(((heat / 288) * 29) / molarOf(physics));
  const size = (GALE_WIDE * speed * day) / (4 * Math.PI * Math.max(0.3, middle) * radius);
  if (size > GALE_LARGEST) {
    return [];
  }
  const wide = Math.max(GALE_LEAST, size);
  const count = Math.min(EYE_ROOM, Math.round((GALE_CROWD * 4 * span) / wide ** 2));
  const random = createRandom(seed + 83);
  const turn = 2 * Math.PI * random.next();
  return Array.from({ length: count }, (_, index) => {
    const side = index % 2 === 0 ? 1 : -1;
    const lift = side * (edge + span * (0.15 + 0.75 * random.next()));
    const along =
      turn + (2 * Math.PI * (Math.floor(index / 2) + 0.7 * random.next())) / Math.ceil(count / 2);
    const level = Math.sqrt(1 - lift ** 2);
    return {
      at: [level * Math.cos(along), lift, level * Math.sin(along)],
      size: wide * (0.7 + 0.6 * random.next()),
      spin: side * (0.5 + 0.5 * random.next()),
    };
  });
}
