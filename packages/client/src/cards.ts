import { classOf, DAY, HOUR, STANDARD_GRAVITY, YEAR } from "@barycenter/nature";
import { button, el, write } from "./dom.ts";
import { launch, setDown } from "./flying.ts";
import { card, cell, choice, line } from "./forms.ts";
import { study } from "./plans.ts";
import { figure, forceOf, lengthOf, massOf, spanOf, speedOf } from "./readout.ts";
import { frame, plan, replan, route } from "./route.ts";
import { engine, fuelLeft, live, onCraft, relative, turnNow } from "./ship.ts";
import { at, bodies, lowOver, named, probe, rails, search, space } from "./voyage.ts";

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
export const aimAt = (id: number | null) => {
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

export const orbits = card(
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

export const paths = card(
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
export const ships = card(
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
export const lists = card(
  "lists",
  "Bodies",
  el("table", { class: "bodies" }, shipRow, ...rows.map(({ row }) => row)),
  el(
    "div",
    { class: "strip" },
    el("a", { href: `./?${search}&scale=real` }, "The whole system and its numbers"),
  ),
);

export const sees = el(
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

export const showOrbit = () => {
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
export const showShip = () => {
  const mass = live.flight.state[6];
  write(massCell, massOf(mass));
  const gives = engine.thrust / mass;
  write(pushCell, `${figure(gives, 3)} m/s² · ${figure(gives / STANDARD_GRAVITY, 3)} g`);
  for (const each of dials) {
    each.show();
  }
};
export const showBodies = () => {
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
