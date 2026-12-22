type Pair = [number, number];

interface Surface {
  bend: number;
  next: number;
  glass: number;
  high: number;
}

export const SURFACES: Surface[] = [
  { bend: 1 / 30.81, next: 7.7, glass: 1.652, high: 14.5 },
  { bend: -1 / 89.35, next: 1.85, glass: 1.603, high: 14.5 },
  { bend: 1 / 580.38, next: 3.52, glass: 1, high: 14.5 },
  { bend: -1 / 80.63, next: 1.85, glass: 1.643, high: 12.3 },
  { bend: 1 / 28.34, next: 4.18, glass: 1, high: 12 },
  { bend: 0, next: 3, glass: 1, high: 11.6 },
  { bend: 0, next: 1.85, glass: 1.581, high: 12.3 },
  { bend: 1 / 32.19, next: 7.27, glass: 1.694, high: 12.3 },
  { bend: -1 / 52.99, next: 81.857, glass: 1, high: 12.3 },
];
const IRIS = 5;
const LAST = SURFACES.length - 1;
const FILM = 1.38;
const FILM_WAVES = [500, 560, 620];
const WAVES = [610, 550, 465];
const STOP = 11;
export const BLADES = 6;
const ROUND_STOP = 2.8;
const FRAME_HALF = 12;

interface Ray {
  high: Pair;
  slope: Pair;
}

const mixed = (left: Pair, right: Pair, by: number): Pair => [
  left[0] + by * right[0],
  left[1] + by * right[1],
];

const glassBefore = (at: number) => (at === 0 ? 1 : SURFACES[at - 1].glass);

const moved = ({ high, slope }: Ray, along: number): Ray => ({
  high: mixed(high, slope, along),
  slope,
});

function bent({ high, slope }: Ray, at: number, from: number, into: number): Ray {
  const { bend } = SURFACES[at];
  const turned = mixed(slope, high, (-(into - from) * bend) / from);
  return { high, slope: [(turned[0] * from) / into, (turned[1] * from) / into] };
}

const returned = ({ high, slope }: Ray, at: number): Ray => ({
  high,
  slope: mixed([-slope[0], -slope[1]], high, -2 * SURFACES[at].bend),
});

function traced(turns: number[]): { heights: Pair[]; last: Ray } {
  let ray: Ray = { high: [1, 0], slope: [0, 1] };
  const heights: Pair[] = [];
  const [far = LAST + 1, near = -1] = turns;
  const onward = (from: number, to: number) => {
    for (let at = from; at < to; at++) {
      heights[at] = ray.high;
      ray = moved(bent(ray, at, glassBefore(at), SURFACES[at].glass), SURFACES[at].next);
    }
  };
  onward(0, Math.min(far, LAST + 1));
  if (turns.length > 0) {
    ray = returned(ray, far);
    for (let at = far - 1; at > near; at--) {
      ray = moved(ray, -SURFACES[at].next);
      ray = bent(ray, at, SURFACES[at].glass, glassBefore(at));
    }
    ray = returned(moved(ray, -SURFACES[near].next), near);
    ray = moved(ray, SURFACES[near].next);
    onward(near + 1, LAST + 1);
  }
  return { heights, last: ray };
}

export function returnedShare(at: number, wave: number): number {
  const [from, into] = [glassBefore(at), SURFACES[at].glass];
  if (Math.min(from, into) > 1) {
    return ((from - into) / (from + into)) ** 2;
  }
  const glass = Math.max(from, into);
  const outer = (1 - FILM) / (1 + FILM);
  const inner = (FILM - glass) / (FILM + glass);
  const turn = 2 * outer * inner * Math.cos((Math.PI * FILM_WAVES[at % FILM_WAVES.length]) / wave);
  return (outer ** 2 + inner ** 2 + turn) / (1 + (outer * inner) ** 2 + turn);
}

export interface Ghost {
  image: Pair;
  iris: Pair;
  rear: Pair;
  light: number[];
}

export interface Lens {
  focus: number;
  back: number;
  iris: number;
  front: number;
  rear: number;
  ghosts: Ghost[];
  spikes: number[];
}

const irisCorners = (2 * Math.PI) / BLADES;

export const IRIS_FAN = (2 * Math.sin(Math.PI / BLADES) * ROUND_STOP) / STOP;

export function createLens(slope: number): Lens {
  const plain = traced([]);
  const behind: Ray = moved(plain.last, -SURFACES[LAST].next);
  const focus = -1 / behind.slope[0];
  const back = -behind.high[0] / behind.slope[0];
  const pupil = focus / (2 * STOP);
  const pairs = SURFACES.flatMap((_, far) =>
    SURFACES.slice(0, far).map((_, near): Pair => [far, near]),
  ).filter(([far, near]) => far !== IRIS && near !== IRIS && far < IRIS === near < IRIS);
  const ghosts = pairs.map(([far, near]) => {
    const { heights, last } = traced([far, near]);
    const image = moved(last, back - SURFACES[LAST].next).high;
    return {
      image: [image[0], image[1] / focus] as Pair,
      iris: heights[IRIS],
      rear: heights[LAST],
      light: WAVES.map(
        (wave) =>
          (returnedShare(far, wave) * returnedShare(near, wave) * 4 * STOP ** 2) /
          (Math.PI * image[0] ** 2),
      ),
    };
  });
  const corner = FRAME_HALF / slope / (2 * STOP);
  const [edge, area] = [
    2 * corner * Math.sin(irisCorners / 2),
    (BLADES / 2) * corner ** 2 * Math.sin(irisCorners),
  ];
  return {
    focus,
    back,
    iris: Math.abs(plain.heights[IRIS][0]) * pupil,
    front: SURFACES[0].high,
    rear: SURFACES[LAST].high,
    ghosts: ghosts.map((ghost) => ({ ...ghost, image: [ghost.image[0] / focus, ghost.image[1]] })),
    spikes: WAVES.map((wave) => (2 * edge * wave * 1e-6) / (4 * Math.PI ** 2 * area)),
  };
}
