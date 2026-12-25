import type { Forecast } from "@barycenter/nature";
import type { Frame } from "./course.ts";

export interface Push {
  id: number;
  time: number;
  along: number;
  north: number;
  out: number;
  left: number;
}

export interface Pin {
  text: string;
  tone: string;
  slot: number;
  share: number;
  act: ((x: number, y: number) => void) | null;
  grab: number | null;
}

export const plan: Push[] = [];
export const planAim = { x: 1, y: 0, z: 0 };
export const frame: Frame = { body: null, turning: false };

interface Route {
  forecast: Forecast | null;
  forecastFor: number[];
  brewing: Forecast | null;
  spare: Forecast | null;
  stalePlan: boolean;
  edited: number;
  lookahead: number | null;
  target: number | null;
  pushes: number;
  selected: number | null;
  aimedFor: number;
  pins: Pin[];
  litPin: string;
  passAhead: {
    body: number;
    low: number | null;
    high: number | null;
    lowAt: number;
    highAt: number;
  } | null;
  passNear: { gap: number; time: number } | null;
  menuAt: number | null;
}

export const route: Route = {
  forecast: null,
  forecastFor: [],
  brewing: null,
  spare: null,
  stalePlan: true,
  edited: Number.NEGATIVE_INFINITY,
  lookahead: null,
  target: null,
  pushes: 0,
  selected: null,
  aimedFor: -1,
  pins: [],
  litPin: "",
  passAhead: null,
  passNear: null,
  menuAt: null,
};

export const sighted = () => plan.length > 0 && route.aimedFor === plan[0].id;

export const sizeOf = (push: Push) => Math.hypot(push.along, push.north, push.out);

const order = () => plan.sort((left, right) => left.time - right.time);
export function replan(): void {
  order();
  route.spare = route.spare ?? route.brewing;
  route.brewing = null;
  route.stalePlan = true;
}
export const touch = () => {
  order();
  route.stalePlan = true;
  route.edited = performance.now();
};
