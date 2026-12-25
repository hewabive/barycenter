import "./style.css";
import "./warp.css";
import "./flight.css";
import "./marks.ts";
import { drive, landable } from "@barycenter/nature";
import { Vector3 } from "three";
import { lists, orbits, paths, sees, ships, showBodies, showOrbit, showShip } from "./cards.ts";
import { deck, gauge, instrument, showMotion } from "./deck.ts";
import { button, el, required, write } from "./dom.ts";
import {
  advance,
  brew,
  chase,
  keys,
  launch,
  parked,
  ride,
  setDown,
  steer,
  wheel,
} from "./flying.ts";
import { type Card, card } from "./forms.ts";
import { MODES } from "./headings.ts";
import { drop, listPlan, plans, runToPush, showPlan, shut } from "./plans.ts";
import { dayOf, figure, hourOf, rateOf, spanOf, speedOf } from "./readout.ts";
import { plan, route } from "./route.ts";
import { live, onCraft, pick, point, relative, say, settle, turnNow, upright } from "./ship.ts";
import { quests, think } from "./transfer.ts";
import {
  bodies,
  first,
  flown,
  grounded,
  lander,
  lowOver,
  probe,
  rails,
  rig,
  space,
  terrain,
  unit,
} from "./voyage.ts";
import { createWarp, WARPS } from "./warp.ts";
import { left, wayBack } from "./way.ts";

const LONGEST_FRAME = 0.1;
const READOUT_PACE = 0.15;
const WEATHER_SPAN = 72;
const WEATHER_MOST = 16;
const PLUMB_FULL = 0.05;
const ROVER_PACE = 4;
const PLUMB_NONE = 0.3;
const MAP_FIT = 4.2;
const DECK_LIFT = 0.11;
const OPEN_FIT = 3;
const NARROW = 760;
const KEYS: [keys: string, deed: string][] = [
  ["W S", "nose up and down"],
  ["A D", "nose left and right"],
  ["Q E", "roll"],
  ["drag the ball", "turn the ship with the mouse"],
  ["R F", "throttle up and down"],
  ["Z X", "full throttle, engine off"],
  ["1 – 8", "headings, in the order of their buttons"],
  [". ,", "time faster and slower"],
  ["/", "time back to its real speed"],
  ["Space", "pause"],
  ["click the path", "plan a push there or run time to it"],
  ["scroll a digit", "change that place of a number in the plan"],
  ["drag a push", "move it along the path"],
  ["Enter", "run time to the next push"],
  ["Delete", "drop the chosen push"],
  ["M", "the whole orbit and back to the ship"],
  ["G", "set the rover down by a landed ship, then switch between the two"],
  ["W S A D B", "in the rover: drive, steer and brake"],
  ["[ ]", "look at the next body"],
  ["H", "this list"],
];

let weather = 0;
let pace = 0;

const hud = required<HTMLElement>("#hud");

const plumbLine = new Vector3();

space.onFrame((elapsed) => {
  const tick = Math.min(elapsed, LONGEST_FRAME);
  steer(tick);
  chase();
  think();
  if (live.toast !== null) {
    live.toast.left -= tick;
    if (live.toast.left <= 0) {
      live.toast = null;
      live.sinceReadout = Number.POSITIVE_INFINITY;
    }
  }
  const before = live.flight.time;
  if (!live.paused && live.flight.wrecked === null) {
    advance(live.flight.time + WARPS[live.level] * tick);
    weather += tick * Math.min(WARPS[live.level] / WEATHER_SPAN, WEATHER_MOST);
    live.dirty = true;
  }
  if (tick > 0) {
    pace += 0.1 * ((live.flight.time - before) / tick - pace);
  }
  if (live.rover !== null && !live.paused && live.flight.time > before) {
    drive(
      lander.crust,
      rails.radii[live.rover.body],
      rails.pulls[live.rover.body],
      live.rover,
      live.driving ? wheel : parked,
      Math.min(live.flight.time - before, ROVER_PACE * tick),
    );
  }
  brew();
  if (live.dirty) {
    settle();
    space.clock(live.flight.time, 0, weather);
    live.dirty = false;
  }
  const [overX, overY, overZ] = relative(live.about);
  const high = Math.hypot(overX, overY, overZ) / rails.radii[live.about] - 1;
  const standing = onCraft() && landable(bodies[live.about]);
  space.plumb(
    standing ? plumbLine.set(overX, overY, overZ) : null,
    1 - Math.max(0, Math.min(1, (high - PLUMB_FULL) / (PLUMB_NONE - PLUMB_FULL))),
  );
  instrument();
  showWarp();
  gauge();
  live.sinceReadout += elapsed;
  if (live.sinceReadout >= READOUT_PACE) {
    live.sinceReadout = 0;
    refresh();
  }
});

const clock = el("div", { class: "clock" }, hourOf(0));
const date = el("div", { class: "date" }, dayOf(0));
const rate = el("span", { class: "rate" }, "");
const chaseNote = el("div", { class: "hint" }, "");
const warp = createWarp(
  () => WARPS.map((rate) => `${figure(rate)} seconds a second`),
  () => {
    live.paused = !live.paused;
    live.warpTo = null;
    live.dirty = true;
  },
  (rung) => {
    pick(rung);
    live.paused = false;
  },
);
warp.line.append(rate);

const helps = card(
  "helps",
  "Keys",
  el(
    "table",
    { class: "facts keys" },
    ...KEYS.map(([name, deed]) => el("tr", {}, el("td", {}, name), el("td", {}, deed))),
  ),
);

const drawers: [string, Card, string][] = [
  ["Transfer", quests, "A push that takes the ship to another body"],
  ["Path", paths, "How the path ahead is drawn"],
  ["Ship", ships, "The engine and the tanks"],
  ["Bodies", lists, "Every body of the system"],
  ["Keys", helps, "What the keys do (H)"],
];
const tabs = drawers.map(([label, drawer, title]) => {
  drawer.fold(true);
  drawer.frame.hidden = true;
  const tab = button(label, title, () => {
    const open = drawer.frame.hidden;
    for (const [, other] of drawers) {
      other.frame.hidden = true;
    }
    drawer.frame.hidden = !open;
    drawer.fold(!open);
    tint();
  });
  return { tab, drawer };
});
function tint(): void {
  for (const { tab, drawer } of tabs) {
    tab.classList.toggle("active", !drawer.frame.hidden);
  }
}

const notice = el("div", { class: "notice" }, "");
const again = button("Back into orbit", "Set a new ship into a low orbit of that body", () => {
  launch(live.flight.wrecked ?? first, lowOver(live.flight.wrecked ?? first));
  space.focus(probe.id);
});
const wreck = el("div", { class: "card wreck" }, notice, again);

hud.append(
  el(
    "div",
    { class: "column left" },
    el(
      "section",
      { class: "card time" },
      warp.line,
      el("div", { class: "now" }, clock, date),
      chaseNote,
    ),
    orbits.frame,
  ),
  el("div", { class: "middle" }, wreck),
  el(
    "div",
    { class: "column right" },
    el(
      "nav",
      { class: "tabs" },
      el(
        "a",
        {
          href: wayBack(flown, left()),
          title: "Back to the generator, on the view it was left on",
        },
        "‹ Generator",
      ),
      button("Map", "The whole orbit, and back to the ship (M)", () => chart()),
      button("Rover", "Set the rover down by a landed ship, or switch to it and back (G)", () =>
        ride(),
      ),
      ...tabs.map(({ tab }) => tab),
    ),
    sees,
    ...drawers.map(([, drawer]) => drawer.frame),
    plans.frame,
  ),
  deck,
);
if (window.innerWidth < NARROW) {
  orbits.fold(true);
  plans.fold(true);
}

space.onResize((width, height) => {
  space.camera.setViewOffset(width, height, 0, DECK_LIFT * height, width, height);
});
space.onFocus((id) => {
  live.focused = id;
  live.driving = id === rig.id;
  live.sinceReadout = Number.POSITIVE_INFINITY;
});

let wasLevel = -1;
let wasPaused: boolean | null = null;
const showWarp = () => {
  if (live.level !== wasLevel || live.paused !== wasPaused) {
    wasLevel = live.level;
    wasPaused = live.paused;
    warp.show(live.level, live.paused);
  }
};

const showTime = () => {
  write(clock, hourOf(live.flight.time));
  write(date, dayOf(live.flight.time));
  document.body.dataset.ground = `${terrain.shown()} ${terrain.waiting()}`;
  const wanted = WARPS[live.level];
  const slow = !live.paused && live.flight.wrecked === null && pace <= 0.8 * wanted;
  write(rate, slow ? `${rateOf(pace)} of ${rateOf(wanted)}` : rateOf(wanted));
  rate.classList.toggle("slow", slow);
  write(
    chaseNote,
    live.warpTo === null
      ? ""
      : `Running to a point ${spanOf(live.warpTo - live.flight.time)} ahead`,
  );
};
const showFate = () => {
  const lost = live.flight.wrecked;
  wreck.hidden = lost === null && live.toast === null;
  wreck.classList.toggle("alert", lost !== null);
  again.hidden = lost === null;
  write(
    notice,
    lost === null
      ? (live.toast?.text ?? "")
      : `The ship struck ${bodies[lost].name} at ${speedOf(live.impact)}`,
  );
};
function refresh(): void {
  showMotion();
  showOrbit();
  showShip();
  showBodies();
  showPlan();
  showTime();
  showFate();
}

const DIGITS = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8"];
const cycle = (by: number) => {
  const count = bodies.length + 1;
  const now = onCraft() ? 0 : live.focused + 1;
  const next = (now + by + count) % count;
  space.focus(next === 0 ? probe.id : next - 1);
};
const chart = () => {
  if (live.focused !== probe.id) {
    space.focus(probe.id);
    return;
  }
  const [rx, ry, rz] = relative(live.about);
  const orbit = turnNow();
  const far = Math.hypot(rx, ry, rz);
  const kept = Number.isFinite(orbit.high) && orbit.high < rails.domains[live.about];
  space.focus(live.about, (MAP_FIT * (kept ? orbit.high : OPEN_FIT * far)) / unit);
};
window.addEventListener("keydown", (event) => {
  const from = event.target;
  const typing =
    from instanceof HTMLSelectElement ||
    (from instanceof HTMLInputElement && (from.type === "number" || from.type === "text"));
  if (typing && (event.code === "Enter" || event.code === "Escape")) {
    from.blur();
    return;
  }
  if (typing || event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }
  const { code } = event;
  keys.add(code);
  const digit = DIGITS.indexOf(code);
  if (code === "Space") {
    live.paused = !live.paused;
    live.warpTo = null;
  } else if (code === "Period") {
    pick(live.level + 1);
  } else if (code === "Comma") {
    pick(live.level - 1);
  } else if (code === "Slash") {
    pick(0);
  } else if (code === "KeyZ") {
    live.throttle = 1;
  } else if (code === "KeyX") {
    live.throttle = 0;
  } else if (digit >= 0) {
    point(MODES[digit].name);
  } else if (code === "KeyM") {
    chart();
  } else if (code === "KeyG") {
    ride();
  } else if (code === "BracketRight") {
    cycle(1);
  } else if (code === "BracketLeft") {
    cycle(-1);
  } else if (code === "Enter") {
    runToPush();
  } else if (code === "Delete" || code === "Backspace") {
    const push = plan.find((each) => each.id === route.selected);
    if (push !== undefined) {
      drop(push);
    }
  } else if (code === "KeyH") {
    tabs[tabs.length - 1].tab.click();
  } else if (code === "Escape") {
    shut();
  } else {
    return;
  }
  event.preventDefault();
  live.dirty = true;
  live.sinceReadout = Number.POSITIVE_INFINITY;
});
window.addEventListener("keyup", (event) => {
  keys.delete(event.code);
});
window.addEventListener("blur", () => keys.clear());
document.addEventListener("click", (event) => {
  live.sinceReadout = Number.POSITIVE_INFINITY;
  if (event.detail > 0 && event.target instanceof HTMLElement) {
    event.target.closest("button")?.blur();
  }
});
document.addEventListener("change", (event) => {
  if (event.target instanceof HTMLInputElement && event.target.type === "checkbox") {
    event.target.blur();
  }
});

settle();
upright();
space.focus(probe.id);
listPlan();
showWarp();
gauge();
say("H shows the keys");
if (grounded) {
  setDown(first);
}
refresh();
document.body.dataset.done = "true";
