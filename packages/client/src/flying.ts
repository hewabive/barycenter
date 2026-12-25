import {
  circling,
  createFlight,
  createFlyer,
  createForecast,
  createRover,
  crustOf,
  landable,
  poleOf,
  SOFT_LANDING,
} from "@barycenter/nature";
import { Vector3 } from "three";
import { drop, study } from "./plans.ts";
import { speedOf } from "./readout.ts";
import { plan, replan, route, sighted, sizeOf } from "./route.ts";
import {
  aim,
  burning,
  burnNow,
  burnSpan,
  engine,
  follow,
  fuelLeft,
  kicksNow,
  live,
  say,
  settle,
  turn,
  upNow,
  upright,
} from "./ship.ts";
import {
  at,
  bodies,
  candles,
  footed,
  lander,
  probe,
  rails,
  rig,
  STAND,
  space,
  speed,
  system,
} from "./voyage.ts";
import { WARPS } from "./warp.ts";

const BUDGET = 7;
const BATCH = 6;
const FORECAST_BUDGET = 3;
const EDIT_BUDGET = 9;
const EDIT_SPAN = 600;
export const FORECAST_ROOM = 5000;
const FORECAST_WORN = 0.25;
const PUSH_DONE = 1e-6;
const PUSH_GRACE = 5;
const WARP_LEAD = 1;
export const AUTO_LEVEL = 1;
const TURN_RATE = 0.9;
const ROLL_RATE = 1.4;
const THROTTLE_RATE = 0.7;
const ROVER_APART = 14;
const SET_DOWN_TURN = 0.95;
const LIFT_CLEAR = 0.2;

const fly = createFlyer(rails, footed(lander.crust));

export const keys = new Set<string>();

let brewingFor: number[] = [];

const drift = new Float64Array(3);

const foresee = createFlyer(rails, footed(crustOf(system)));

export const wheel = { throttle: 0, turn: 0, brake: false };
export const parked = { throttle: 0, turn: 0, brake: true };

export const ride = () => {
  if (live.rover !== null) {
    space.focus(live.driving ? probe.id : rig.id);
    return;
  }
  if (live.rested === null || live.flight.wrecked !== null) {
    say("Land the ship softly to set the rover down");
    return;
  }
  const { body } = live.rested;
  const { radius } = bodies[body].physics;
  const flat = lander.crust.squash[body];
  const far = Math.hypot(live.rested.x, live.rested.y / flat, live.rested.z);
  const at = { x: live.rested.x / far, y: live.rested.y / flat / far, z: live.rested.z / far };
  const east = Math.hypot(at.x, at.z) > 1e-3 ? { x: at.z, y: 0, z: -at.x } : { x: 1, y: 0, z: 0 };
  const span = ROVER_APART / radius / Math.hypot(east.x, east.z);
  live.rover = createRover(
    lander.crust,
    radius,
    body,
    { x: at.x + span * east.x, y: at.y, z: at.z + span * east.z },
    east,
  );
  space.focus(rig.id);
  say("The rover is down · W S drive · A D steer · B brakes · G back to the ship");
};

export const launch = (id: number, height: number) => {
  const { time } = live.flight;
  live.flight = createFlight(time, [
    ...circling(rails, system, id, height, time),
    engine.dry + engine.tank,
  ]);
  live.throttle = 0;
  live.warpTo = null;
  live.steering = "prograde";
  live.rested = null;
  settle();
  upright();
  live.dirty = true;
  replan();
};
const ground = (id: number) => {
  rails.place(live.flight.time, at, speed);
  lander.slip(id, at, speed, live.flight.state, drift);
  live.impact = Math.hypot(drift[0], drift[1], drift[2]);
  live.rested = lander.touch(id, live.flight.time, at, live.flight.state, STAND);
  lander.hold(live.rested, live.flight.time, at, speed, live.flight.state);
  live.throttle = 0;
  live.warpTo = null;
  live.level = 0;
  if (live.impact <= SOFT_LANDING && landable(bodies[id])) {
    live.flight.wrecked = null;
    route.forecast = null;
    route.brewing = null;
    study();
    say(`Landed on ${bodies[id].name} at ${speedOf(live.impact)}`);
  }
};
export const setDown = (id: number) => {
  const body = bodies[id];
  if (!landable(body)) {
    say(`${body.name} has no ground to stand on`);
    return;
  }
  const { time } = live.flight;
  rails.place(time, at, speed);
  const base = 3 * id;
  let sun = 0;
  let seen = 0;
  for (let lamp = 0; lamp < rails.count; lamp++) {
    const apart =
      (at[3 * lamp] - at[base]) ** 2 +
      (at[3 * lamp + 1] - at[base + 1]) ** 2 +
      (at[3 * lamp + 2] - at[base + 2]) ** 2;
    if (lamp !== id && candles[lamp] / apart > seen) {
      seen = candles[lamp] / apart;
      sun = lamp;
    }
  }
  const pole = poleOf(body);
  const lit = new Vector3(
    at[3 * sun] - at[base],
    at[3 * sun + 1] - at[base + 1],
    at[3 * sun + 2] - at[base + 2],
  ).normalize();
  const aside = new Vector3(pole.x, pole.y, pole.z).cross(lit);
  if (aside.lengthSq() < 1e-6) {
    aside.set(1, 0, 0).cross(lit);
  }
  lit
    .multiplyScalar(Math.cos(SET_DOWN_TURN))
    .addScaledVector(aside.normalize(), Math.sin(SET_DOWN_TURN));
  const far = 1.2 * rails.radii[id];
  live.flight = createFlight(time, [
    at[base] + far * lit.x,
    at[base + 1] + far * lit.y,
    at[base + 2] + far * lit.z,
    speed[base],
    speed[base + 1],
    speed[base + 2],
    engine.dry + engine.tank,
  ]);
  live.rested = lander.touch(id, time, at, live.flight.state, STAND);
  lander.hold(live.rested, time, at, speed, live.flight.state);
  live.rover = null;
  live.throttle = 0;
  live.warpTo = null;
  live.level = 0;
  route.forecast = null;
  route.brewing = null;
  study();
  settle();
  live.dirty = true;
  space.focus(probe.id);
  say(`The ship stands on ${body.name}`);
};
const stay = (until: number): boolean => {
  if (live.rested === null) {
    return false;
  }
  const site = live.rested;
  const { state } = live.flight;
  const burn = burnNow();
  const far = Math.hypot(site.x, site.y, site.z);
  lander.up(site, live.flight.time, upNow);
  const lift =
    burn === null
      ? 0
      : (burn.force / state[6]) * (aim[0] * upNow[0] + aim[1] * upNow[1] + aim[2] * upNow[2]);
  if (lift > rails.pulls[site.body] / far ** 2) {
    const clear = 1 + LIFT_CLEAR / far;
    rails.place(live.flight.time, at, speed);
    lander.hold(
      { body: site.body, x: site.x * clear, y: site.y * clear, z: site.z * clear },
      live.flight.time,
      at,
      speed,
      state,
    );
    live.rested = null;
    route.stalePlan = true;
    say("Lift-off");
    return false;
  }
  if (burn !== null && !burn.endless) {
    state[6] = Math.max(
      burn.dry,
      state[6] - (burn.force / burn.exhaust) * (until - live.flight.time),
    );
  }
  live.flight.time = until;
  rails.place(until, at, speed);
  lander.hold(site, until, at, speed, state);
  return true;
};
export const advance = (until: number) => {
  const started = performance.now();
  while (
    live.flight.time < until &&
    live.flight.wrecked === null &&
    performance.now() - started < BUDGET
  ) {
    if (stay(until)) {
      break;
    }
    let stop = until;
    const push = plan.length > 0 ? plan[0] : null;
    const size = push === null ? 0 : sizeOf(push);
    const pushing = push !== null && size > 0 && live.steering === "plan" && burning();
    if (push !== null && !pushing) {
      const half = burnSpan(push.left * size, engine.thrust) / 2;
      if (live.flight.time > push.time + half + PUSH_GRACE) {
        drop(push);
        continue;
      }
      if (live.autopilot && size > 0 && sighted() && (engine.endless || fuelLeft() > 0)) {
        if (live.flight.time >= push.time - half) {
          live.steering = "plan";
          live.throttle = 1;
          follow();
          live.level = Math.min(live.level, AUTO_LEVEL);
          continue;
        }
        stop = Math.min(stop, push.time - half);
      }
    }
    if (push !== null && pushing) {
      stop = Math.min(
        stop,
        live.flight.time + burnSpan(push.left * size, live.throttle * engine.thrust),
      );
    }
    const burn = burnNow();
    const mass = live.flight.state[6];
    const from = live.flight.time;
    fly(live.flight, stop, burn, BATCH);
    if (live.flight.wrecked !== null) {
      ground(live.flight.wrecked);
      break;
    }
    if (burn !== null) {
      route.stalePlan = true;
    }
    if (burn !== null && !burning()) {
      live.throttle = 0;
      say("The tanks are empty");
    }
    if (push !== null && pushing && burn !== null) {
      const gained = engine.endless
        ? (burn.force / mass) * (live.flight.time - from)
        : engine.exhaust * Math.log(mass / live.flight.state[6]);
      push.left -= gained / size;
      if (push.left <= PUSH_DONE || !burning()) {
        if (push.left <= PUSH_DONE) {
          say("The push is given");
        }
        live.throttle = 0;
        live.steering = "hold";
        drop(push);
      }
    }
  }
};
export const brew = () => {
  if (live.rested !== null) {
    return;
  }
  if (route.brewing === null) {
    const worn =
      route.forecast === null ||
      live.flight.time - route.forecast.times[0] >
        FORECAST_WORN * (route.forecast.times[route.forecast.count - 1] - route.forecast.times[0]);
    if (!route.stalePlan && !worn) {
      return;
    }
    route.brewing = createForecast(
      rails,
      foresee,
      live.flight,
      kicksNow(),
      route.lookahead,
      FORECAST_ROOM,
      route.spare,
    );
    brewingFor = plan.map((push) => push.id);
    route.spare = null;
    route.stalePlan = false;
  }
  const started = performance.now();
  const budget = started - route.edited < EDIT_SPAN ? EDIT_BUDGET : FORECAST_BUDGET;
  while (!route.brewing.done && performance.now() - started < budget) {
    route.brewing.extend(4);
  }
  if (route.brewing.done) {
    route.spare = route.forecast;
    route.forecast = route.brewing;
    route.forecastFor = brewingFor;
    route.brewing = null;
    study();
    live.dirty = true;
  }
};

const pressed = (code: string) => (keys.has(code) ? 1 : 0);
export const steer = (elapsed: number) => {
  wheel.throttle = live.driving ? pressed("KeyW") - pressed("KeyS") : 0;
  wheel.turn = live.driving ? pressed("KeyD") - pressed("KeyA") : 0;
  wheel.brake = live.driving && keys.has("KeyB");
  if (live.driving) {
    return;
  }
  const pitch = pressed("KeyW") - pressed("KeyS");
  const yaw = pressed("KeyD") - pressed("KeyA");
  const roll = pressed("KeyE") - pressed("KeyQ");
  if (pitch !== 0 || yaw !== 0 || roll !== 0) {
    turn(pitch * TURN_RATE * elapsed, yaw * TURN_RATE * elapsed, roll * ROLL_RATE * elapsed);
  }
  const lift = pressed("KeyR") - pressed("KeyF");
  if (lift !== 0) {
    live.throttle = Math.max(0, Math.min(1, live.throttle + lift * THROTTLE_RATE * elapsed));
    live.dirty = true;
  }
};
export const chase = () => {
  if (live.warpTo === null) {
    return;
  }
  const left = live.warpTo - live.flight.time;
  if (left <= 0 || live.flight.wrecked !== null) {
    live.warpTo = null;
    live.level = 0;
    return;
  }
  let rung = 0;
  while (rung + 1 < WARPS.length && WARPS[rung + 1] * WARP_LEAD <= left) {
    rung += 1;
  }
  live.level = burning() ? Math.min(rung, AUTO_LEVEL) : rung;
};
