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

const FLAGS = ["lens", "fading", "counted", "tracks", "names"] as const;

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

export const exposedBy = (light: number, stops: number): number =>
  (Math.PI * 2 ** stops) / Math.max(light, DARKEST);

export function phaseOf(angle: number): number {
  return (Math.sin(angle) + (Math.PI - angle) * Math.cos(angle)) / Math.PI;
}

export const FULL_SHARE = 2 / 3;
