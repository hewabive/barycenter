import {
  centreOf,
  createFlyer,
  createForecast,
  crustOf,
  hubOf,
  lagrangeOf,
  shownLight,
  swayOf,
} from "@barycenter/nature";
import { Vector3 } from "three";
import { BUGGY_REACH } from "./buggy.ts";
import type { Sight } from "./course.ts";
import { CRAFT_REACH } from "./craft.ts";
import { el, write } from "./dom.ts";
import { FORECAST_ROOM } from "./flying.ts";
import { choose, menu, offer, shut } from "./plans.ts";
import { spanOf } from "./readout.ts";
import { frame, type Pin, plan, route, touch } from "./route.ts";
import { burning, kicksNow, live, nose, roof } from "./ship.ts";
import {
  at,
  bodies,
  buggy,
  candles,
  course,
  craft,
  footed,
  lander,
  probe,
  rail,
  rails,
  rig,
  space,
  stage,
  system,
  terrain,
  unit,
} from "./voyage.ts";

interface Haul {
  id: number;
  pointer: number;
  x: number;
  y: number;
  moved: boolean;
}

const LABEL_GAP = 10;
const SEEN_LEAST = 0.6;
const TAG_MOST = 40;
const PICK_REACH = 12;
const TOUCH_REACH = 26;
const HAUL_SLACK = 4;
const HAUL_HUSH = 300;
const LAY_BUDGET = 250;

const forelay = createFlyer(rails, footed(crustOf(system)));

const roverAt = new Float64Array(3);
const roverWay = new Float64Array(3);

const tag = el("button", { class: "label craft", type: "button" }, "Ship");
tag.addEventListener("click", () => space.focus(probe.id));
space.labels.append(tag);

space.onArrange(() => {
  const { state } = live.flight;
  probe.frame.position.set(state[0] / unit, state[1] / unit, state[2] / unit);
  if (live.rover !== null) {
    const base = 3 * live.rover.body;
    const far = rails.radii[live.rover.body] + live.rover.height;
    lander.crust.turns[live.rover.body].spun(
      live.flight.time,
      live.rover.at.x * far,
      lander.crust.squash[live.rover.body] * live.rover.at.y * far,
      live.rover.at.z * far,
      roverAt,
    );
    rig.frame.position.set(
      (at[base] + roverAt[0]) / unit,
      (at[base + 1] + roverAt[1]) / unit,
      (at[base + 2] + roverAt[2]) / unit,
    );
  }
});

const shipAt = new Vector3();
const roverSpot = new Vector3();
const roverAhead = new Vector3();
const roverUp = new Vector3();
const eyeAt = new Vector3();
const toward = new Vector3();
const above = new Vector3();
const sunward = new Vector3();
const projected = new Vector3();
const blocked = (
  fromX: number,
  fromY: number,
  fromZ: number,
  toX: number,
  toY: number,
  toZ: number,
  skip: number,
) => {
  const dx = toX - fromX;
  const dy = toY - fromY;
  const dz = toZ - fromZ;
  const whole = dx * dx + dy * dy + dz * dz;
  for (let body = 0; body < rails.count; body++) {
    if (body === skip) {
      continue;
    }
    const cx = at[3 * body] - fromX;
    const cy = at[3 * body + 1] - fromY;
    const cz = at[3 * body + 2] - fromZ;
    const along = (cx * dx + cy * dy + cz * dz) / whole;
    if (along <= 0 || along >= 1) {
      continue;
    }
    const aside = cx * cx + cy * cy + cz * cz - along * along * whole;
    if (aside < rails.radii[body] ** 2) {
      return true;
    }
  }
  return false;
};
const sight: Sight = {
  camera: space.camera,
  width: 1,
  height: 1,
  seen: (spot) =>
    !blocked(eyeAt.x, eyeAt.y, eyeAt.z, spot.x * unit, spot.y * unit, spot.z * unit, -1),
};

const hover = { x: 0, y: 0, on: false };
const coarse = window.matchMedia("(pointer: coarse)");
const ghost = el("div", { class: "label ghost" }, "");
ghost.style.display = "none";
space.labels.append(ghost);

space.labels.append(menu);

stage.addEventListener("pointermove", (event) => {
  const bounds = stage.getBoundingClientRect();
  hover.x = event.clientX - bounds.left;
  hover.y = event.clientY - bounds.top;
  hover.on = event.pointerType === "mouse" && event.buttons === 0;
  space.invalidate();
});
stage.addEventListener("pointerleave", () => {
  hover.on = false;
  space.invalidate();
});
space.onClaim((x, y) => {
  const open = route.menuAt !== null;
  shut();
  const bounds = stage.getBoundingClientRect();
  const reach = coarse.matches ? TOUCH_REACH : PICK_REACH;
  const found = course.near(sight, x - bounds.left, y - bounds.top, reach, live.flight.time);
  if (found === null) {
    return open;
  }
  offer(found.time, x - bounds.left, y - bounds.top);
  return true;
});

const pinLabels: HTMLButtonElement[] = [];
const pinActs: (Pin["act"] | undefined)[] = [];
const pinGrabs: (number | null)[] = [];
const pinSpots: [number, number][] = [];
let haul: Haul | null = null;
let hauledAt = Number.NEGATIVE_INFINITY;
const pinAt = new Vector3();
const arm = new Vector3();
const heart = new Vector3();
const shares = new Map<number, ReturnType<typeof lagrangeOf>>();
let pinned = 0;
const pin = (
  text: string,
  tone: string,
  where: Vector3,
  act: Pin["act"],
  grab: number | null = null,
  bright = false,
) => {
  const { world, camera } = space;
  if (!sight.seen(where)) {
    return;
  }
  where.applyMatrix4(world.matrixWorld);
  if (projected.copy(where).applyMatrix4(camera.matrixWorldInverse).z >= 0) {
    return;
  }
  if (pinned === pinLabels.length) {
    const index = pinLabels.length;
    const made = el("button", { class: "label pin", type: "button" }, "");
    made.addEventListener("click", () => {
      if (performance.now() - hauledAt > HAUL_HUSH) {
        pinActs[index]?.(...pinSpots[index]);
      }
    });
    made.addEventListener("pointerdown", (event) => {
      const id = pinGrabs[index];
      if (id !== null && id !== undefined && event.button === 0) {
        event.preventDefault();
        haul = { id, pointer: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
      }
    });
    space.labels.append(made);
    pinLabels.push(made);
    pinSpots.push([0, 0]);
  }
  const label = pinLabels[pinned];
  projected.copy(where).project(camera);
  const x = (projected.x * 0.5 + 0.5) * stage.clientWidth;
  const y = (0.5 - projected.y * 0.5) * stage.clientHeight;
  pinActs[pinned] = act;
  pinGrabs[pinned] = grab;
  pinSpots[pinned] = [x, y];
  pinned += 1;
  write(label, text);
  label.dataset.tone = tone;
  label.classList.toggle("live", act !== null);
  label.classList.toggle("grab", grab !== null);
  label.classList.toggle("lit", bright);
  label.style.display = "";
  const lift = tone === "turn" ? "30%" : "-130%";
  label.style.transform = `translate(-50%, ${lift}) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
};
const balances = (id: number) => {
  const hub = hubOf(system, id, live.flight.time, true);
  const centre = centreOf(system, id, live.flight.time, true);
  const share = swayOf(system, id);
  const found = shares.get(id) ?? lagrangeOf(share);
  shares.set(id, found);
  arm.set(hub.x - centre.x, hub.y - centre.y, hub.z - centre.z).divideScalar(1 - share);
  heart.set(hub.x, hub.y, hub.z).sub(arm);
  const spots: [string, number, number][] = [
    ["L1", 1 - found.inner, 0],
    ["L2", 1 + found.outer, 0],
    ["L3", -found.far, 0],
    ["L4", 1, Math.PI / 3],
    ["L5", 1, -Math.PI / 3],
  ];
  for (const [name, reach, angle] of spots) {
    pinAt
      .copy(arm)
      .applyAxisAngle(course.pole(id), angle)
      .multiplyScalar(reach)
      .add(heart)
      .divideScalar(unit);
    pin(name, "balance", pinAt, null);
  }
};

space.onPresent(() => {
  terrain.update();
  const { world, camera } = space;
  const { state } = live.flight;
  course.place(live.flight.time, at, state);
  if (haul?.moved) {
    rail.place(live.flight.time, at, state);
  }
  shipAt.copy(probe.frame.position).applyMatrix4(world.matrixWorld);
  const gap = shipAt.distanceTo(camera.position);
  eyeAt.copy(camera.position);
  world.worldToLocal(eyeAt).multiplyScalar(unit);
  sight.width = stage.clientWidth;
  sight.height = stage.clientHeight;
  const hidden = blocked(eyeAt.x, eyeAt.y, eyeAt.z, state[0], state[1], state[2], -1);

  let sun = 0;
  let seen = 0;
  for (let body = 0; body < rails.count; body++) {
    const apart =
      (at[3 * body] - state[0]) ** 2 +
      (at[3 * body + 1] - state[1]) ** 2 +
      (at[3 * body + 2] - state[2]) ** 2;
    if (candles[body] / apart > seen) {
      seen = candles[body] / apart;
      sun = body;
    }
  }
  const lampX = at[3 * sun];
  const lampY = at[3 * sun + 1];
  const lampZ = at[3 * sun + 2];
  const shaded = blocked(state[0], state[1], state[2], lampX, lampY, lampZ, sun);
  const lit = shaded || seen <= 0 ? 0 : shownLight([seen], 0).lamps[0];
  sunward
    .set(lampX - state[0], lampY - state[1], lampZ - state[2])
    .normalize()
    .applyQuaternion(world.quaternion);
  toward.copy(nose).applyQuaternion(world.quaternion);
  above.copy(roof).applyQuaternion(world.quaternion);

  const reach = CRAFT_REACH / unit;
  const pixels = stage.clientHeight / 2 / Math.tan((camera.fov * Math.PI) / 360);
  const wide = (reach * pixels) / Math.max(gap, 1e-12);
  craft.frame.position.copy(shipAt);
  craft.frame.visible = !hidden && wide >= SEEN_LEAST;
  craft.pose(toward, above, burning() ? live.throttle : 0, sunward, lit);
  let nearest = Math.max(gap - 3 * reach, 0.05 * gap);
  let farthest = gap + 3 * reach;
  buggy.frame.visible = false;
  if (live.rover !== null) {
    const turn = lander.crust.turns[live.rover.body];
    roverSpot.copy(rig.frame.position).applyMatrix4(world.matrixWorld);
    const apart = roverSpot.distanceTo(camera.position);
    const size = BUGGY_REACH / unit;
    buggy.frame.visible = (size * pixels) / Math.max(apart, 1e-12) >= SEEN_LEAST;
    if (buggy.frame.visible) {
      turn.spun(
        live.flight.time,
        live.rover.ahead.x,
        live.rover.ahead.y,
        live.rover.ahead.z,
        roverWay,
      );
      roverAhead.set(roverWay[0], roverWay[1], roverWay[2]).applyQuaternion(world.quaternion);
      turn.spun(live.flight.time, live.rover.up.x, live.rover.up.y, live.rover.up.z, roverWay);
      roverUp.set(roverWay[0], roverWay[1], roverWay[2]).applyQuaternion(world.quaternion);
      buggy.frame.position.copy(roverSpot);
      buggy.pose(roverAhead, roverUp);
      const close = Math.max(apart - 3 * size, 0.05 * apart);
      nearest = craft.frame.visible ? Math.min(nearest, close) : close;
      farthest = craft.frame.visible ? Math.max(farthest, apart + 3 * size) : apart + 3 * size;
    }
  }
  space.depth(nearest, farthest);

  const ahead = projected.copy(shipAt).applyMatrix4(camera.matrixWorldInverse).z < 0;
  const shown = !hidden && ahead && wide < TAG_MOST;
  tag.style.display = shown ? "" : "none";
  if (shown) {
    projected.copy(shipAt).project(camera);
    const x = (projected.x * 0.5 + 0.5) * stage.clientWidth;
    const y = (0.5 - projected.y * 0.5) * stage.clientHeight;
    tag.classList.toggle("focus", live.focused === probe.id);
    tag.style.transform = `translate(-50%, 0) translate(${x.toFixed(1)}px, ${(y + wide + LABEL_GAP).toFixed(1)}px)`;
  }

  pinned = 0;
  if (route.forecast !== null) {
    for (const each of route.pins) {
      const late =
        route.forecast.times[Math.min(each.slot + 1, route.forecast.count - 1)] >= live.flight.time;
      if (late && course.spot(each.slot, each.share, pinAt)) {
        const bright = each.tone === "push" && each.text === route.litPin;
        pin(each.text, each.tone, pinAt, each.act, each.grab, bright);
      }
    }
  }
  if (frame.turning && frame.body !== null && bodies[frame.body].parent !== null) {
    balances(frame.body);
  }
  for (let index = pinned; index < pinLabels.length; index++) {
    pinLabels[index].style.display = "none";
  }

  const fixed = route.menuAt === null ? null : course.find(route.menuAt);
  const near =
    fixed ?? (hover.on ? course.near(sight, hover.x, hover.y, PICK_REACH, live.flight.time) : null);
  let ghostly = false;
  if (near !== null && course.spot(near.slot, near.share, pinAt)) {
    pinAt.applyMatrix4(world.matrixWorld);
    if (projected.copy(pinAt).applyMatrix4(camera.matrixWorldInverse).z < 0) {
      projected.copy(pinAt).project(camera);
      const x = (projected.x * 0.5 + 0.5) * stage.clientWidth;
      const y = (0.5 - projected.y * 0.5) * stage.clientHeight;
      write(ghost, fixed === null ? `in ${spanOf(near.time - live.flight.time)}` : "");
      ghost.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      ghostly = true;
    }
  }
  ghost.style.display = ghostly ? "" : "none";
  stage.classList.toggle("aiming", ghostly && fixed === null);
  if (route.menuAt !== null && route.menuAt <= live.flight.time) {
    shut();
  }
});

const lay = (id: number) => {
  const index = plan.findIndex((push) => push.id === id);
  if (index < 0) {
    return;
  }
  if (route.selected !== id) {
    choose(id);
  }
  const before = kicksNow().slice(0, index);
  const ghost = createForecast(rails, forelay, live.flight, before, route.lookahead, FORECAST_ROOM);
  const started = performance.now();
  while (!ghost.done && performance.now() - started < LAY_BUDGET) {
    ghost.extend(16);
  }
  rail.show(ghost, frame);
};
const tow = (id: number, x: number, y: number) => {
  const index = plan.findIndex((push) => push.id === id);
  if (index < 0) {
    return;
  }
  const bounds = stage.getBoundingClientRect();
  const from = Math.max(live.flight.time, index > 0 ? plan[index - 1].time : 0) + 1;
  const until = index + 1 < plan.length ? plan[index + 1].time - 1 : Number.POSITIVE_INFINITY;
  const found = rail.near(sight, x - bounds.left, y - bounds.top, Number.POSITIVE_INFINITY, from);
  if (found !== null) {
    plan[index].time = Math.min(until, Math.max(from, found.time));
    touch();
    live.sinceReadout = Number.POSITIVE_INFINITY;
  }
};
window.addEventListener("pointermove", (event) => {
  if (haul === null || haul.pointer !== event.pointerId) {
    return;
  }
  if (!haul.moved) {
    if (Math.hypot(event.clientX - haul.x, event.clientY - haul.y) < HAUL_SLACK) {
      return;
    }
    haul.moved = true;
    lay(haul.id);
  }
  tow(haul.id, event.clientX, event.clientY);
});
const letGo = (event: PointerEvent) => {
  if (haul === null || haul.pointer !== event.pointerId) {
    return;
  }
  if (haul.moved) {
    hauledAt = performance.now();
    rail.show(null, frame);
    space.invalidate();
  }
  haul = null;
};
window.addEventListener("pointerup", letGo);
window.addEventListener("pointercancel", letGo);
