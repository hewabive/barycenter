import { EARTH_SEEN } from "@barycenter/nature";

export interface Gaze {
  measured: boolean;
  stops: number;
  lens: boolean;
  fading: boolean;
  counted: boolean;
  tracks: boolean;
  names: boolean;
}

export const DRAWN: Gaze = {
  measured: false,
  stops: 0,
  lens: false,
  fading: false,
  counted: false,
  tracks: true,
  names: true,
};

export const REALISTIC: Gaze = {
  measured: true,
  stops: 0,
  lens: true,
  fading: true,
  counted: true,
  tracks: false,
  names: false,
};

export const STOPS_LEAST = -6;
export const STOPS_MOST = 20;
const METERED_MOST = 10;
const DARKEST = EARTH_SEEN / 2 ** METERED_MOST;

export const FLAGS = ["lens", "fading", "counted", "tracks", "names"] as const;

export function gazeOf(search: string): Gaze {
  const query = new URLSearchParams(search);
  const preset = query.get("view") === "real" ? REALISTIC : DRAWN;
  const flag = (name: string, usual: boolean) =>
    query.get(name) === "1" || (query.get(name) !== "0" && usual);
  const stops = Number.parseFloat(query.get("stops") ?? "");
  return {
    ...preset,
    ...Object.fromEntries(FLAGS.map((name) => [name, flag(name, preset[name])])),
    stops: Number.isFinite(stops) ? Math.max(STOPS_LEAST, Math.min(STOPS_MOST, stops)) : 0,
  };
}

export function gazeQuery(gaze: Gaze): string {
  const preset = gaze.measured ? REALISTIC : DRAWN;
  return [
    gaze.measured ? "view=real" : null,
    ...FLAGS.map((name) =>
      gaze[name] === preset[name] ? null : `${name}=${gaze[name] ? "1" : "0"}`,
    ),
    gaze.stops === preset.stops ? null : `stops=${gaze.stops}`,
  ]
    .filter((part) => part !== null)
    .join("&");
}

export const shownBy = (asked: Gaze, measurable: boolean): Gaze =>
  asked.measured && !measurable ? DRAWN : asked;

export const exposedBy = (light: number, stops: number): number =>
  (Math.PI * 2 ** stops) / Math.max(light, DARKEST);

export function phaseOf(angle: number): number {
  return (Math.sin(angle) + (Math.PI - angle) * Math.cos(angle)) / Math.PI;
}

export const FULL_SHARE = 2 / 3;

export const SURGE = [
  [0.0244, 30.1],
  [0.0384, 5.55],
  [0.0842, 0.633],
];
export const SURGED = SURGE.reduce((sum, [height]) => sum + height, 0);
export const SOIL = [0.16, 0.78];

export const soilOf = (bright: number): number =>
  1 - Math.max(0, Math.min(1, (bright - SOIL[0]) / (SOIL[1] - SOIL[0])));

export function soilShare(angle: number): number {
  const turn = Math.min(angle, 0.99 * Math.PI);
  const surge = SURGE.reduce((sum, [height, fall]) => sum + height * Math.exp(-fall * turn), 0);
  const power = 2 + turn / (Math.PI - turn);
  const disc =
    ((2 * (Math.PI - turn)) / Math.PI ** 2) *
    Math.cos(turn / 2) *
    Math.sqrt((2 * Math.PI) / (power + 0.5));
  return (surge / SURGED) * disc;
}

export function sentShare(angle: number, soil: number): number {
  return (1 - soil) * FULL_SHARE * phaseOf(angle) + soil * soilShare(angle);
}
