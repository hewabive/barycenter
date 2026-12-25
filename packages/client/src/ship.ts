import {
  type Berth,
  type Burn,
  burnFor,
  circling,
  createFlight,
  type Drive,
  type Flight,
  type Heading,
  headingOf,
  type Kick,
  landable,
  orbitOf,
  poleOf,
  primaryOf,
  type Rover,
} from "@barycenter/nature";
import { Vector3 } from "three";
import type { Steering } from "./headings.ts";
import { plan, planAim, sighted } from "./route.ts";
import {
  at,
  bodies,
  first,
  lander,
  lofty,
  lowOver,
  probe,
  rails,
  speed,
  system,
} from "./voyage.ts";
import { WARPS } from "./warp.ts";

const SKIM_SHARE = 0.03;
const TOAST_SPAN = 5;

export const engine = { thrust: 1e5, exhaust: 4500, dry: 4000, tank: 16000, endless: false };
export const held = { x: 1, y: 0, z: 0 };
export const aim = new Float64Array(3);
export const nose = new Vector3(1, 0, 0);
export const roof = new Vector3(0, 1, 0);
const side = new Vector3();

export const upNow = new Float64Array(3);
const swirl = { x: 0, y: 0, z: 0 };

export const say = (text: string) => {
  live.toast = { text, left: TOAST_SPAN };
  live.sinceReadout = Number.POSITIVE_INFINITY;
};

export const fuelLeft = () => Math.max(0, live.flight.state[6] - engine.dry);

interface Live {
  flight: Flight;
  about: number;
  chosen: number | null;
  focused: number;
  steering: Steering;
  throttle: number;
  autopilot: boolean;
  level: number;
  paused: boolean;
  warpTo: number | null;
  rested: Berth | null;
  impact: number;
  rover: Rover | null;
  driving: boolean;
  toast: { text: string; left: number } | null;
  dirty: boolean;
  sinceReadout: number;
}

export const live: Live = {
  flight: createFlight(0, [
    ...circling(
      rails,
      system,
      first,
      Number.isFinite(lofty) && lofty > 0 ? lofty : lowOver(first),
      0,
    ),
    engine.dry + engine.tank,
  ]),
  about: 0,
  chosen: null,
  focused: probe.id,
  steering: "prograde",
  throttle: 0,
  autopilot: true,
  level: 0,
  paused: false,
  warpTo: null,
  rested: null,
  impact: 0,
  rover: null,
  driving: false,
  toast: null,
  dirty: true,
  sinceReadout: Number.POSITIVE_INFINITY,
};

export const onCraft = () => live.focused >= bodies.length;

export const relative = (id: number) => {
  const base = 3 * id;
  const { state } = live.flight;
  return [
    state[0] - at[base],
    state[1] - at[base + 1],
    state[2] - at[base + 2],
    state[3] - speed[base],
    state[4] - speed[base + 1],
    state[5] - speed[base + 2],
  ] as const;
};
export const skimming = (id: number) => {
  const base = 3 * id;
  const { state } = live.flight;
  const far = Math.hypot(state[0] - at[base], state[1] - at[base + 1], state[2] - at[base + 2]);
  return landable(bodies[id]) && far < (1 + SKIM_SHARE) * rails.radii[id];
};
const swirlOf = (id: number) => {
  const { pole, rate } = lander.crust.turns[id];
  const share = skimming(id) ? rate : 0;
  swirl.x = share * pole.x;
  swirl.y = share * pole.y;
  swirl.z = share * pole.z;
  return swirl;
};
export const passing = (id: number) => {
  const [rx, ry, rz, vx, vy, vz] = relative(id);
  const turn = swirlOf(id);
  return [
    rx,
    ry,
    rz,
    vx - (turn.y * rz - turn.z * ry),
    vy - (turn.z * rx - turn.x * rz),
    vz - (turn.x * ry - turn.y * rx),
  ] as const;
};
export const burning = () => live.throttle > 0 && (engine.endless || fuelLeft() > 0);
const headingNow = (): Heading => (live.steering === "plan" ? "hold" : live.steering);

export const follow = () => {
  held.x = planAim.x;
  held.y = planAim.y;
  held.z = planAim.z;
};
const square = () => {
  nose.set(aim[0], aim[1], aim[2]);
  roof.addScaledVector(nose, -roof.dot(nose));
  if (roof.lengthSq() < 1e-12) {
    roof.set(0, 1, 0).addScaledVector(nose, -nose.y);
  }
  if (roof.lengthSq() < 1e-12) {
    roof.set(1, 0, 0);
  }
  roof.normalize();
  side.crossVectors(nose, roof);
};
export const settle = () => {
  rails.place(live.flight.time, at, speed);
  live.about = live.chosen ?? primaryOf(rails, at, live.flight.state);
  if (live.steering === "plan" && sighted() && !burning()) {
    follow();
  }
  if (live.rested !== null) {
    lander.up(live.rested, live.flight.time, upNow);
    live.steering = "hold";
    held.x = upNow[0];
    held.y = upNow[1];
    held.z = upNow[2];
  }
  headingOf(headingNow(), held, ...passing(live.about), aim);
  square();
};
export const upright = () => {
  const [rx, ry, rz] = relative(live.about);
  roof.set(rx, ry, rz).normalize();
  square();
};
export const burnNow = (): Burn | null =>
  burning()
    ? {
        force: live.throttle * engine.thrust,
        exhaust: engine.exhaust,
        dry: engine.dry,
        endless: engine.endless,
        heading: headingNow(),
        about: live.about,
        held: { ...held },
        swirl: { ...swirlOf(live.about) },
      }
    : null;
export const point = (next: Steering) => {
  if (next === "hold") {
    held.x = aim[0];
    held.y = aim[1];
    held.z = aim[2];
  }
  live.steering = next;
  live.dirty = true;
};
export const turn = (pitch: number, yaw: number, roll: number) => {
  if (live.steering !== "hold") {
    point("hold");
  }
  nose.applyAxisAngle(side, pitch);
  roof.applyAxisAngle(side, pitch);
  nose.applyAxisAngle(roof, -yaw).normalize();
  roof.applyAxisAngle(nose, roll);
  held.x = nose.x;
  held.y = nose.y;
  held.z = nose.z;
  aim[0] = nose.x;
  aim[1] = nose.y;
  aim[2] = nose.z;
  square();
  live.dirty = true;
};

export const driveNow = (): Drive => ({
  force: engine.thrust,
  exhaust: engine.exhaust,
  dry: engine.dry,
  endless: engine.endless,
});
export const burnSpan = (gain: number, force: number): number =>
  burnFor({ ...driveNow(), force }, live.flight.state[6], gain);
export const kicksNow = (): Kick[] =>
  plan.map((push) => ({
    time: Math.max(push.time, live.flight.time + 1e-3),
    along: push.along * push.left,
    north: push.north * push.left,
    out: push.out * push.left,
    about: null,
    drive: driveNow(),
  }));

export const pick = (rung: number) => {
  live.level = Math.max(0, Math.min(WARPS.length - 1, rung));
  live.warpTo = null;
};
export const runTo = (time: number) => {
  if (time > live.flight.time && live.flight.wrecked === null) {
    live.warpTo = time;
    live.paused = false;
  }
};

export const turnNow = () =>
  orbitOf(rails.pulls[live.about], ...relative(live.about), poleOf(bodies[live.about]));
