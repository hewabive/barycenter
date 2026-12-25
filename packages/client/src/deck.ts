import { type Heading, headingOf, landable, poleOf } from "@barycenter/nature";
import { Vector3 } from "three";
import { el, write } from "./dom.ts";
import { glyph } from "./glyphs.ts";
import { MODES, TONES } from "./headings.ts";
import { BALL_SIZE, type Bearing, createNavball } from "./navball.ts";
import { burnBar } from "./plans.ts";
import { lengthOf, speedOf } from "./readout.ts";
import { planAim, route, sighted } from "./route.ts";
import {
  burning,
  engine,
  fuelLeft,
  held,
  live,
  nose,
  passing,
  point,
  relative,
  roof,
  skimming,
  turn,
} from "./ship.ts";
import { at, bodies, lander, rails, STAND } from "./voyage.ts";

const ball = createNavball();

const sky = new Vector3();
const north = new Vector3();
const scratch = new Float64Array(3);
const marked = {
  prograde: new Vector3(),
  retrograde: new Vector3(),
  normal: new Vector3(),
  antinormal: new Vector3(),
  outward: new Vector3(),
  inward: new Vector3(),
  plan: new Vector3(),
  target: new Vector3(),
};
const steady: Bearing[] = [
  { glyph: "normal", tone: TONES.north, toward: marked.normal, edge: false },
  { glyph: "antinormal", tone: TONES.north, toward: marked.antinormal, edge: false },
  { glyph: "outward", tone: TONES.out, toward: marked.outward, edge: false },
  { glyph: "inward", tone: TONES.out, toward: marked.inward, edge: false },
  { glyph: "prograde", tone: TONES.along, toward: marked.prograde, edge: false },
  { glyph: "retrograde", tone: TONES.along, toward: marked.retrograde, edge: false },
];
const toPlan: Bearing = { glyph: "plan", tone: TONES.plan, toward: marked.plan, edge: true };
const toTarget: Bearing = {
  glyph: "target",
  tone: TONES.target,
  toward: marked.target,
  edge: true,
};
export const instrument = () => {
  const [rx, ry, rz, vx, vy, vz] = passing(live.about);
  const pairs: [Heading, Vector3, Vector3][] = [
    ["prograde", marked.prograde, marked.retrograde],
    ["normal", marked.normal, marked.antinormal],
    ["outward", marked.outward, marked.inward],
  ];
  for (const [name, fore, back] of pairs) {
    headingOf(name, held, rx, ry, rz, vx, vy, vz, scratch);
    fore.set(scratch[0], scratch[1], scratch[2]);
    back.copy(fore).negate();
  }
  sky.set(rx, ry, rz).normalize();
  const pole = poleOf(bodies[live.about]);
  north.set(pole.x, pole.y, pole.z);
  const bearings = [...steady];
  if (route.target !== null && route.target !== live.about) {
    const [tx, ty, tz] = relative(route.target);
    marked.target.set(-tx, -ty, -tz).normalize();
    bearings.push(toTarget);
  }
  if (sighted()) {
    marked.plan.set(planAim.x, planAim.y, planAim.z);
    bearings.push(toPlan);
  }
  ball.draw(nose, roof, sky, north, bearings);
};

const heightName = el("div", { class: "name" }, "Height");
const speedName = el("div", { class: "name" }, "Speed");
const heightNote = el("div", { class: "big" }, "");
const speedNote = el("div", { class: "big" }, "");
const tankNote = el("span", { class: "value" }, "");
const budgetNote = el("span", { class: "value" }, "");

const throttleFill = el("div", { class: "fill" });
const throttleNote = el("div", { class: "note" }, "0%");
const throttleTrack = el(
  "div",
  { class: "track", title: "Throttle: drag, or R and F, Z for full and X for off" },
  throttleFill,
);
const slide = (event: PointerEvent) => {
  const bounds = throttleTrack.getBoundingClientRect();
  live.throttle = Math.max(0, Math.min(1, (bounds.bottom - event.clientY) / bounds.height));
  if (live.throttle < 0.03) {
    live.throttle = 0;
  }
  live.dirty = true;
};
throttleTrack.addEventListener("pointerdown", (event) => {
  throttleTrack.setPointerCapture(event.pointerId);
  slide(event);
});
throttleTrack.addEventListener("pointermove", (event) => {
  if (throttleTrack.hasPointerCapture(event.pointerId)) {
    slide(event);
  }
});

let grip: { id: number; x: number; y: number } | null = null;
ball.frame.title = "Drag to turn the ship";
ball.frame.addEventListener("pointerdown", (event) => {
  ball.frame.setPointerCapture(event.pointerId);
  grip = { id: event.pointerId, x: event.clientX, y: event.clientY };
});
ball.frame.addEventListener("pointermove", (event) => {
  if (grip === null || grip.id !== event.pointerId) {
    return;
  }
  const scale = 2 / BALL_SIZE;
  turn((event.clientY - grip.y) * scale, (grip.x - event.clientX) * scale, 0);
  grip.x = event.clientX;
  grip.y = event.clientY;
});
const release = () => {
  grip = null;
};
ball.frame.addEventListener("pointerup", release);
ball.frame.addEventListener("pointercancel", release);

const modes = MODES.map((mode, index) => {
  const control = el(
    "button",
    { type: "button", class: "mode", title: `${mode.label}: ${mode.title} (${index + 1})` },
    glyph(mode.glyph),
  );
  control.style.setProperty("--tone", mode.tone);
  control.addEventListener("click", () => point(mode.name));
  return { name: mode.name, control };
});
const modeNote = el("div", { class: "note" }, "");
const tankFill = el("div", { class: "fill" });

export const deck = el(
  "div",
  { class: "deck" },
  burnBar,
  el(
    "section",
    { class: "card panel" },
    el("div", { class: "gauge" }, heightName, heightNote, speedName, speedNote),
    el("div", { class: "throttle" }, throttleNote, throttleTrack),
    ball.frame,
    el(
      "div",
      { class: "heading" },
      el("div", { class: "modes" }, ...modes.map(({ control }) => control)),
      modeNote,
    ),
    el(
      "div",
      { class: "tank" },
      el("span", { class: "name" }, "Fuel"),
      el("div", { class: "bar" }, tankFill),
      tankNote,
      el("span", { class: "name" }, "Δv"),
      budgetNote,
    ),
  ),
);

export function gauge(): void {
  const share = burning() || live.throttle === 0 ? live.throttle : 0;
  throttleFill.style.height = `${(100 * live.throttle).toFixed(1)}%`;
  throttleTrack.classList.toggle("live", share > 0);
  write(throttleNote, `${Math.round(100 * live.throttle)}%`);
  for (const { name, control } of modes) {
    control.classList.toggle("active", name === live.steering);
  }
}

export const showMotion = () => {
  const body = bodies[live.about];
  const [rx, ry, rz] = relative(live.about);
  const mass = live.flight.state[6];
  const [, , , gx, gy, gz] = passing(live.about);
  const over = landable(body)
    ? lander.clearance(live.about, live.flight.time, at, live.flight.state) - STAND
    : Math.hypot(rx, ry, rz) - rails.radii[live.about];
  const swift = Math.hypot(gx, gy, gz);
  write(heightNote, lengthOf(Math.max(0, over)));
  write(speedNote, speedOf(swift));
  write(heightName, landable(body) ? "Over ground" : "Height");
  write(speedName, skimming(live.about) ? "Ground speed" : "Speed");
  const fate =
    live.flight.wrecked !== null ? "wrecked" : live.rested !== null ? "landed" : "flying";
  document.body.dataset.flight = `${fate} ${over.toFixed(1)} ${swift.toFixed(2)}`;
  if (live.driving && live.rover !== null) {
    write(heightName, "Slope");
    write(heightNote, `${((Math.atan(live.rover.slope) * 180) / Math.PI).toFixed(1)}°`);
    write(speedName, "Rover speed");
    write(speedNote, speedOf(Math.abs(live.rover.speed)));
  }
  if (live.rover !== null) {
    document.body.dataset.rover = `${live.rover.speed.toFixed(2)} ${live.rover.slope.toFixed(3)} ${live.rover.height.toFixed(1)}`;
  }
  const full = engine.endless ? 1 : Math.min(1, fuelLeft() / engine.tank);
  tankFill.style.width = `${(100 * full).toFixed(1)}%`;
  tankFill.classList.toggle("low", !engine.endless && full < 0.1);
  write(tankNote, engine.endless ? "endless" : `${Math.round(100 * full)}%`);
  write(
    budgetNote,
    engine.endless ? "without end" : speedOf(engine.exhaust * Math.log(mass / engine.dry)),
  );
  write(modeNote, MODES.find((mode) => mode.name === live.steering)?.label ?? "");
};
