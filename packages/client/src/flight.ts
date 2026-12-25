import "./style.css";
import "./warp.css";
import "./flight.css";
import "./marks.ts";
import {
  classOf,
  createFlight,
  createFlyer,
  DAY,
  drive,
  type Heading,
  HOUR,
  headingOf,
  landable,
  type Outcome,
  poleOf,
  STANDARD_GRAVITY,
  seek,
  YEAR,
} from "@barycenter/nature";
import { Vector3 } from "three";
import { button, el, required, write } from "./dom.ts";
import {
  AUTO_LEVEL,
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
import { type Card, card, cell, choice, line } from "./forms.ts";
import { glyph } from "./glyphs.ts";
import { MODES, TONES } from "./headings.ts";
import { BALL_SIZE, type Bearing, createNavball } from "./navball.ts";
import {
  burnBar,
  choose,
  drop,
  listPlan,
  plans,
  runToPush,
  showPlan,
  shut,
  study,
} from "./plans.ts";
import {
  dayOf,
  figure,
  forceOf,
  hourOf,
  lengthOf,
  massOf,
  rateOf,
  spanOf,
  speedOf,
} from "./readout.ts";
import { frame, plan, planAim, replan, route, sighted } from "./route.ts";
import {
  burning,
  driveNow,
  engine,
  fuelLeft,
  held,
  kicksNow,
  live,
  nose,
  onCraft,
  passing,
  pick,
  point,
  relative,
  roof,
  runTo,
  say,
  settle,
  skimming,
  turn,
  turnNow,
  upright,
} from "./ship.ts";
import {
  at,
  bodies,
  first,
  flown,
  grounded,
  lander,
  lowOver,
  named,
  probe,
  rails,
  rig,
  STAND,
  search,
  space,
  terrain,
  unit,
} from "./voyage.ts";
import { createWarp, WARPS } from "./warp.ts";
import { left, wayBack } from "./way.ts";

const AHEADS: [span: number | null, label: string][] = [
  [null, "as the orbit asks"],
  [HOUR, "1 hour"],
  [6 * HOUR, "6 hours"],
  [DAY, "1 day"],
  [10 * DAY, "10 days"],
  [100 * DAY, "100 days"],
  [YEAR, "1 year"],
  [10 * YEAR, "10 years"],
  [100 * YEAR, "100 years"],
];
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
const QUEST_LEAD = 600;
const QUEST_BUDGET = 6;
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

const seeker = createFlyer(rails);
const ball = createNavball();

const plumbLine = new Vector3();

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
const instrument = () => {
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

const heightName = el("div", { class: "name" }, "Height");
const speedName = el("div", { class: "name" }, "Speed");
const heightNote = el("div", { class: "big" }, "");
const speedNote = el("div", { class: "big" }, "");
const tankNote = el("span", { class: "value" }, "");
const budgetNote = el("span", { class: "value" }, "");
const massCell = cell();
const pushCell = cell();
const readings = {
  high: cell(),
  highIn: cell(),
  low: cell(),
  lowIn: cell(),
  year: cell(),
  stretch: cell(),
  lean: cell(),
};
const referenceField = choice(
  "The body the readings and the headings are counted from",
  [["auto", "nearest hold"], ...named],
  (value) => {
    live.chosen = value === "auto" ? null : Number(value);
    live.dirty = true;
  },
);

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

const deck = el(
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

const aheadLine = el("div", { class: "hint" }, "");
const nearLine = el("div", { class: "hint" }, "");

const aheadField = choice(
  "How far ahead the path is worked out, from now or from the last planned push",
  AHEADS.map(([, label], index) => [String(index), label]),
  (value) => {
    route.lookahead = AHEADS[Number(value)][0];
    replan();
  },
);
const turningField = el("input", { type: "checkbox" });
const reframe = () => {
  study();
  live.dirty = true;
};
const frameField = choice(
  "The body the path is drawn around",
  [["own", "the body holding each part"], ...named],
  (value) => {
    frame.body = value === "own" ? null : Number(value);
    reframe();
  },
);
turningField.addEventListener("change", () => {
  frame.turning = turningField.checked;
  reframe();
});
const aimAt = (id: number | null) => {
  route.target = id;
  targetField.value = id === null ? "none" : String(id);
  reframe();
};
const targetField = choice(
  "The body whose nearest pass is marked on the path",
  [["none", "none"], ...named],
  (value) => aimAt(value === "none" ? null : Number(value)),
);

interface Dial {
  parts: HTMLElement[];
  show(): void;
}
const dial = (
  name: string,
  title: string,
  from: number,
  to: number,
  read: () => number,
  set: (value: number) => void,
  shown: (value: number) => string,
): Dial => {
  const field = el("input", {
    type: "range",
    min: String(from),
    max: String(to),
    step: "0.01",
    value: String(Math.log10(read())),
    title,
  });
  const note = el("span", {}, shown(read()));
  field.addEventListener("input", () => {
    set(10 ** Number(field.value));
    write(note, shown(read()));
    live.dirty = true;
    route.stalePlan = true;
    live.sinceReadout = Number.POSITIVE_INFINITY;
  });
  return { parts: [el("span", {}, name), field, note], show: () => write(note, shown(read())) };
};
const dials = [
  dial(
    "Thrust",
    "The push of the engine at full throttle",
    2,
    8,
    () => engine.thrust,
    (value) => {
      engine.thrust = value;
    },
    forceOf,
  ),
  dial(
    "Exhaust",
    "The speed of the exhaust: the faster, the farther a tank goes",
    3,
    7.5,
    () => engine.exhaust,
    (value) => {
      engine.exhaust = value;
    },
    (value) => `${speedOf(value)} · ${figure(value / STANDARD_GRAVITY, 3)} s`,
  ),
  dial(
    "Ship",
    "The mass of the ship with empty tanks",
    2,
    6,
    () => engine.dry,
    (value) => {
      live.flight.state[6] += value - engine.dry;
      engine.dry = value;
    },
    massOf,
  ),
  dial(
    "Tanks",
    "The propellant the tanks hold when full",
    2,
    7,
    () => engine.tank,
    (value) => {
      engine.tank = value;
      live.flight.state[6] = engine.dry + Math.min(fuelLeft(), value);
    },
    massOf,
  ),
];
const endlessField = el("input", { type: "checkbox" });
endlessField.addEventListener("change", () => {
  engine.endless = endlessField.checked;
  live.dirty = true;
});

const heightField = el("input", {
  type: "number",
  min: "1",
  step: "10",
  placeholder: "low",
  title: "Height above the body in kilometers; empty for a low orbit",
});
const seeName = el("strong", {}, "");
const seeKind = el("span", { class: "hint" }, "");
const seeFar = el("div", { class: "value" }, "");
const aimButton = button("Target", "Mark the nearest pass by this body on the path", () => {
  aimAt(route.target === live.focused ? null : live.focused);
});
const orbitButton = button("Orbit it", "Set the ship into a round orbit of this body", () => {
  const typed = Number.parseFloat(heightField.value);
  const id = onCraft() ? live.about : live.focused;
  launch(id, Number.isFinite(typed) && typed > 0 ? typed * 1000 : lowOver(id));
  space.focus(probe.id);
});

const depthOf = (id: number): number => {
  const { parent } = bodies[id];
  return parent === null ? 0 : 1 + depthOf(parent);
};
const shipRow = el("tr", {}, el("td", {}, "Ship"), el("td", {}, ""), el("td", {}, ""));
shipRow.addEventListener("click", () => space.focus(probe.id));
const rows = bodies.map((body) => {
  const far = cell();
  const row = el(
    "tr",
    {},
    el("td", { style: `padding-left: ${4 + 10 * depthOf(body.id)}px` }, body.name),
    el("td", {}, classOf(body.physics)),
    far,
  );
  row.addEventListener("click", () => space.focus(body.id));
  return { row, far };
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

const orbits = card(
  "orbit",
  "Orbit",
  el(
    "table",
    { class: "facts" },
    el("tr", {}, el("td", {}, "Around"), el("td", { colspan: "2" }, referenceField)),
    line("Highest", readings.high, readings.highIn),
    line("Lowest", readings.low, readings.lowIn),
    line("Period", readings.year, cell()),
    line("Stretch", readings.stretch, cell()),
    line("Lean", readings.lean, cell()),
  ),
  aheadLine,
  nearLine,
);

const paths = card(
  "paths",
  "Path",
  el(
    "table",
    { class: "facts" },
    el("tr", {}, el("td", {}, "Ahead"), el("td", {}, aheadField)),
    el("tr", {}, el("td", {}, "Around"), el("td", {}, frameField)),
    el(
      "tr",
      {},
      el("td", {}, "Turning"),
      el(
        "td",
        {},
        el(
          "label",
          {
            class: "check",
            title:
              "Draw the path as seen turning with that body round what it circles, and mark its five points of balance",
          },
          turningField,
          "with that body",
        ),
      ),
    ),
    el("tr", {}, el("td", {}, "Target"), el("td", {}, targetField)),
  ),
);
const ships = card(
  "ships",
  "Ship",
  el("table", { class: "facts" }, line("Mass", massCell), line("Full thrust", pushCell)),
  el("div", { class: "dial" }, ...dials.flatMap((each) => each.parts)),
  el(
    "div",
    { class: "strip" },
    el("label", { class: "check" }, endlessField, "tanks never empty"),
    button("Refill", "Fill the tanks", () => {
      live.flight.state[6] = engine.dry + engine.tank;
      live.dirty = true;
      route.stalePlan = true;
    }),
  ),
);
const lists = card(
  "lists",
  "Bodies",
  el("table", { class: "bodies" }, shipRow, ...rows.map(({ row }) => row)),
  el(
    "div",
    { class: "strip" },
    el("a", { href: `./?${search}&scale=real` }, "The whole system and its numbers"),
  ),
);

let quest: { run: Generator<number, Outcome, void>; target: number } | null = null;
let opening: number | null = null;
const questNote = el(
  "div",
  { class: "hint" },
  "Name a body and how high to pass it, and a push that takes the ship there is worked out and set into the plan.",
);
const questField = choice("The body to fly to", named, () => {});
questField.value = String(
  bodies.find((body) => body.parent === first)?.id ?? bodies.find((body) => body.id !== first)?.id,
);
const passField = el("input", {
  type: "number",
  min: "1",
  step: "10",
  placeholder: "low",
  title: "Height of the pass above the body in kilometers; empty for a low pass",
});
const openingButton = button("Run time to it", "Speed time up until that window opens", () => {
  if (opening !== null) {
    runTo(opening - QUEST_LEAD);
  }
});
openingButton.hidden = true;
const ask = () => {
  if (live.flight.wrecked !== null || burning()) {
    write(questNote, "A way is worked out for a ship that coasts.");
    return;
  }
  const to = Number(questField.value);
  const typed = Number.parseFloat(passField.value);
  const kicks = kicksNow();
  const since = kicks.reduce((latest, kick) => Math.max(latest, kick.time), live.flight.time);
  pick(Math.min(live.level, AUTO_LEVEL));
  opening = null;
  openingButton.hidden = true;
  aimAt(to);
  quest = {
    target: to,
    run: seek({
      rails,
      fly: seeker,
      flight: createFlight(live.flight.time, live.flight.state),
      plan: kicks,
      kick: {
        time: since + QUEST_LEAD,
        along: 0,
        north: 0,
        out: 0,
        about: null,
        drive: driveNow(),
      },
      target: to,
      height: Number.isFinite(typed) && typed > 0 ? typed * 1000 : lowOver(to),
    }),
  };
  write(questNote, "Thinking");
};
const answer = (to: number, { way, opening: later, trouble }: Outcome) => {
  const { name } = bodies[to];
  const lines: string[] = [];
  if (trouble === "same") {
    lines.push(`The ship already circles ${name}.`);
  } else if (trouble === "nested") {
    lines.push(
      `No way is worked out from a moon to a body beyond its planet. Leave ${bodies[live.about].name} first.`,
    );
  } else if (way === null || !way.settled) {
    lines.push(`No way to ${name} was found from here for now.`);
  } else {
    const { kick, approach, cost } = way;
    route.pushes += 1;
    plan.push({
      id: route.pushes,
      time: kick.time,
      along: kick.along,
      north: kick.north,
      out: kick.out,
      left: 1,
    });
    replan();
    choose(route.pushes);
    lines.push(
      `A push of ${speedOf(cost)} in ${spanOf(kick.time - live.flight.time)} is set into the plan. It passes ${lengthOf(approach.gap - rails.radii[to])} over ${name} ${spanOf(approach.time - kick.time)} later, at ${speedOf(approach.speed)}.`,
    );
  }
  if (later !== null) {
    opening = later.time;
    lines.push(
      `A ${way?.settled ? "cheaper " : ""}window opens in ${spanOf(later.time - live.flight.time)}: about ${speedOf(later.cost)}.`,
    );
  }
  openingButton.hidden = later === null;
  write(questNote, lines.join(" "));
};
function think(): void {
  if (quest === null) {
    return;
  }
  const started = performance.now();
  do {
    const step = quest.run.next();
    if (step.done) {
      const { target: to } = quest;
      quest = null;
      answer(to, step.value);
      return;
    }
    write(questNote, `Thinking: ${step.value} paths flown`);
  } while (performance.now() - started < QUEST_BUDGET);
}
const quests = card(
  "quests",
  "Transfer",
  el(
    "table",
    { class: "facts" },
    el("tr", {}, el("td", {}, "To"), el("td", {}, questField)),
    el("tr", {}, el("td", {}, "Pass"), el("td", {}, el("label", {}, passField, " km over it"))),
  ),
  el(
    "div",
    { class: "strip" },
    button("Find a way", "Work out a push that takes the ship past that body", ask),
    openingButton,
  ),
  questNote,
);
const helps = card(
  "helps",
  "Keys",
  el(
    "table",
    { class: "facts keys" },
    ...KEYS.map(([name, deed]) => el("tr", {}, el("td", {}, name), el("td", {}, deed))),
  ),
);
const sees = el(
  "section",
  { class: "card sees" },
  el(
    "div",
    { class: "inside" },
    el("div", { class: "title" }, seeName, seeKind),
    seeFar,
    el(
      "div",
      { class: "strip" },
      aimButton,
      orbitButton,
      el("label", {}, "at", heightField, "km"),
      button("Land on it", "Set the ship down on the sunlit ground of this body", () => {
        setDown(onCraft() ? live.about : live.focused);
      }),
      button("Ship", "Look at the ship again (M)", () => space.focus(probe.id)),
    ),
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
function gauge(): void {
  const share = burning() || live.throttle === 0 ? live.throttle : 0;
  throttleFill.style.height = `${(100 * live.throttle).toFixed(1)}%`;
  throttleTrack.classList.toggle("live", share > 0);
  write(throttleNote, `${Math.round(100 * live.throttle)}%`);
  for (const { name, control } of modes) {
    control.classList.toggle("active", name === live.steering);
  }
}

const showMotion = () => {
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
const showOrbit = () => {
  const radius = rails.radii[live.about];
  const orbit = turnNow();
  const closed = Number.isFinite(orbit.high);
  write(readings.high, closed ? lengthOf(orbit.high - radius) : "none");
  write(readings.highIn, closed ? `in ${spanOf(orbit.toHigh)}` : "the path is open");
  write(readings.low, orbit.low < radius ? "underground" : lengthOf(orbit.low - radius));
  write(
    readings.lowIn,
    orbit.toLow >= 0 ? `in ${spanOf(orbit.toLow)}` : `${spanOf(-orbit.toLow)} ago`,
  );
  readings.low.classList.toggle("alert", orbit.low < radius);
  write(readings.year, spanOf(orbit.year));
  write(readings.stretch, figure(orbit.stretch, 4));
  write(readings.lean, `${((orbit.lean * 180) / Math.PI).toFixed(2)}°`);

  const ahead = route.passAhead;
  const struck = route.forecast === null ? null : route.forecast.wrecked;
  const told = ahead !== null && (plan.length > 0 || ahead.body !== live.about || struck !== null);
  write(
    aheadLine,
    ahead === null || !told
      ? ""
      : `Ahead, around ${bodies[ahead.body].name}: ${
          ahead.low === null
            ? "no lowest point"
            : `lowest ${lengthOf(ahead.low)} in ${spanOf(ahead.lowAt - live.flight.time)}`
        } · ${
          ahead.high === null
            ? "no highest point"
            : `highest ${lengthOf(ahead.high)} in ${spanOf(ahead.highAt - live.flight.time)}`
        }${struck === null ? "" : ` · strikes ${bodies[struck].name}`}`,
  );
  aheadLine.classList.toggle("alert", struck !== null);
  write(
    nearLine,
    route.target === null
      ? ""
      : route.passNear === null
        ? `The path ahead has no nearest pass by ${bodies[route.target].name}.`
        : `Nearest to ${bodies[route.target].name}: ${lengthOf(route.passNear.gap)} in ${spanOf(route.passNear.time - live.flight.time)}`,
  );
  if (referenceField.value === "auto") {
    referenceField.options[0].textContent = `${bodies[live.about].name} (nearest hold)`;
  }
};
const showShip = () => {
  const mass = live.flight.state[6];
  write(massCell, massOf(mass));
  const gives = engine.thrust / mass;
  write(pushCell, `${figure(gives, 3)} m/s² · ${figure(gives / STANDARD_GRAVITY, 3)} g`);
  for (const each of dials) {
    each.show();
  }
};
const showBodies = () => {
  rows.forEach(({ far, row }, id) => {
    write(
      far,
      lengthOf(
        Math.hypot(
          at[3 * id] - live.flight.state[0],
          at[3 * id + 1] - live.flight.state[1],
          at[3 * id + 2] - live.flight.state[2],
        ),
      ),
    );
    row.classList.toggle("active", live.focused === id);
    row.classList.toggle("aimed", route.target === id);
  });
  shipRow.classList.toggle("active", live.focused === probe.id);

  const seeing = !onCraft();
  sees.hidden = !seeing;
  if (seeing) {
    const [sx, sy, sz, wx, wy, wz] = relative(live.focused);
    write(seeName, bodies[live.focused].name);
    write(seeKind, classOf(bodies[live.focused].physics));
    write(
      seeFar,
      `${lengthOf(Math.hypot(sx, sy, sz) - rails.radii[live.focused])} away · ${speedOf(Math.hypot(wx, wy, wz))} past it`,
    );
    aimButton.classList.toggle("active", route.target === live.focused);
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
