import { DAY, HOUR, passesOf } from "@barycenter/nature";
import { button, el, write } from "./dom.ts";
import { card } from "./forms.ts";
import { glyph } from "./glyphs.ts";
import { TONES } from "./headings.ts";
import { createLever } from "./lever.ts";
import { lengthOf, spanOf, speedOf } from "./readout.ts";
import { frame, type Push, plan, planAim, replan, route, sizeOf, touch } from "./route.ts";
import { burning, burnSpan, engine, live, runTo, turnNow } from "./ship.ts";
import { createTumbler, type Place } from "./tumbler.ts";
import { bodies, course, rails, space, stage } from "./voyage.ts";

type Part = "along" | "north" | "out";

const PUSH_AHEAD = 600;
const PUSH_LEAD = 10;
const LEVER_DECADES = 6;
const LEVER_MARKS: [value: number, label: string][] = [
  [-1e6, "−1M"],
  [-1e4, "−10k"],
  [-100, "−100"],
  [0, "0"],
  [100, "100"],
  [1e4, "10k"],
  [1e6, "1M"],
];
const SPEED_PLACES: (Place | string)[] = [
  { step: 1e6, within: Number.POSITIVE_INFINITY, title: "1,000 km/s a notch" },
  { step: 1e5, within: Number.POSITIVE_INFINITY, title: "100 km/s a notch" },
  { step: 1e4, within: Number.POSITIVE_INFINITY, title: "10 km/s a notch" },
  { step: 1e3, within: Number.POSITIVE_INFINITY, title: "1 km/s a notch" },
  { step: 100, within: Number.POSITIVE_INFINITY, title: "100 m/s a notch" },
  { step: 10, within: Number.POSITIVE_INFINITY, title: "10 m/s a notch" },
  { step: 1, within: Number.POSITIVE_INFINITY, title: "1 m/s a notch" },
  ".",
  { step: 0.1, within: Number.POSITIVE_INFINITY, title: "0.1 m/s a notch" },
];
const TIME_PLACES: (Place | string)[] = [
  { step: 10 * DAY, within: Number.POSITIVE_INFINITY, title: "Ten days a notch" },
  { step: DAY, within: Number.POSITIVE_INFINITY, title: "A day a notch" },
  " d ",
  { step: 10 * HOUR, within: DAY, title: "Ten hours a notch" },
  { step: HOUR, within: DAY, title: "An hour a notch" },
  ":",
  { step: 600, within: HOUR, title: "Ten minutes a notch" },
  { step: 60, within: HOUR, title: "A minute a notch" },
  ":",
  { step: 10, within: 60, title: "Ten seconds a notch" },
  { step: 1, within: 60, title: "A second a notch" },
];

const menuWhen = el("div", { class: "hint" }, "");
export const menu = el(
  "div",
  { class: "pathmenu" },
  menuWhen,
  button("Plan a push", "Plan a push at this point of the path", () => {
    const time = route.menuAt;
    shut();
    if (time !== null) {
      add(time);
    }
  }),
  button("Run time to here", "Speed time up until the ship is here", () => {
    const time = route.menuAt;
    shut();
    if (time !== null) {
      runTo(time);
    }
  }),
);
menu.style.display = "none";

export function shut(): void {
  route.menuAt = null;
  menu.style.display = "none";
  space.invalidate();
}
export const offer = (time: number, x: number, y: number) => {
  route.menuAt = time;
  menu.style.display = "";
  const left = Math.min(x + 14, stage.clientWidth - menu.offsetWidth - 8);
  const top = Math.min(y + 14, stage.clientHeight - menu.offsetHeight - 8);
  menu.style.transform = `translate(${Math.max(8, left).toFixed(0)}px, ${Math.max(8, top).toFixed(0)}px)`;
  live.sinceReadout = Number.POSITIVE_INFINITY;
  space.invalidate();
};

export function study(): void {
  course.show(route.forecast, frame);
  route.pins = [];
  route.passAhead = null;
  route.passNear = null;
  route.litPin = "";
  if (route.forecast === null) {
    return;
  }
  const { marks, count } = route.forecast;
  let last = 0;
  marks.forEach((mark, index) => {
    const id = route.forecastFor[index];
    const place = plan.findIndex((push) => push.id === id);
    if (mark < 0 || place < 0) {
      return;
    }
    const text = `Push ${place + 1}`;
    route.pins.push({ text, tone: "push", slot: mark, share: 0, act: () => choose(id), grab: id });
    if (id === route.selected) {
      route.litPin = text;
    }
    last = mark;
  });
  if (plan.length > 0 && route.forecastFor[0] === plan[0].id && marks[0] >= 0) {
    const size = Math.hypot(
      route.forecast.pushes[0],
      route.forecast.pushes[1],
      route.forecast.pushes[2],
    );
    if (size > 0) {
      planAim.x = route.forecast.pushes[0] / size;
      planAim.y = route.forecast.pushes[1] / size;
      planAim.z = route.forecast.pushes[2] / size;
      route.aimedFor = plan[0].id;
    }
  }
  const body = frame.body ?? route.forecast.holds[count - 1];
  const radius = rails.radii[body];
  let entered = count - 1;
  while (frame.body === null && entered > last && route.forecast.holds[entered - 1] === body) {
    entered -= 1;
  }
  const since = route.forecast.times[frame.body === null ? entered : last];
  const { lows, highs } = passesOf(route.forecast, rails.count, body, since);
  const low = lows.length > 0 ? lows[0] : null;
  const high = highs.length > 0 ? highs[0] : null;
  if (low !== null) {
    route.pins.push({
      text: `Lowest ${lengthOf(low.gap - radius)}`,
      tone: "turn",
      slot: low.index,
      share: low.share,
      act: (x, y) => offer(low.time, x, y),
      grab: null,
    });
  }
  if (high !== null) {
    route.pins.push({
      text: `Highest ${lengthOf(high.gap - radius)}`,
      tone: "turn",
      slot: high.index,
      share: high.share,
      act: (x, y) => offer(high.time, x, y),
      grab: null,
    });
  }
  route.passAhead = {
    body,
    low: low === null ? null : low.gap - radius,
    high: high === null ? null : high.gap - radius,
    lowAt: low?.time ?? 0,
    highAt: high?.time ?? 0,
  };
  if (route.target !== null) {
    const { nearest } = passesOf(
      route.forecast,
      rails.count,
      route.target,
      route.forecast.times[0],
    );
    if (nearest !== null) {
      const gap = nearest.gap - rails.radii[route.target];
      route.pins.push({
        text: `Nearest ${bodies[route.target].name} ${lengthOf(gap)}`,
        tone: "near",
        slot: nearest.index,
        share: nearest.share,
        act: (x, y) => offer(nearest.time, x, y),
        grab: null,
      });
      route.passNear = { gap, time: nearest.time };
    }
  }
  if (route.forecast.wrecked !== null) {
    route.pins.push({
      text: `Strikes ${bodies[route.forecast.wrecked].name}`,
      tone: "wreck",
      slot: count - 1,
      share: 0,
      act: null,
      grab: null,
    });
  }
}

const burnFill = el("div", { class: "fill" });
const burnNote = el("span", {}, "");
const burnRun = button("Run to it", "Speed time up until the push is due (Enter)", () =>
  runToPush(),
);
export const burnBar = el(
  "div",
  { class: "burn" },
  glyph("plan"),
  burnNote,
  burnRun,
  el("div", { class: "bar" }, burnFill),
);

const planList = el("div", { class: "plan" });
const planHint = el("div", { class: "hint" }, "");

let planRows: {
  push: Push;
  name: HTMLElement;
  when: HTMLElement;
  size: HTMLElement;
  sum: HTMLElement | null;
  shows: (() => void)[];
}[] = [];

export function choose(id: number | null): void {
  route.selected = id;
  listPlan();
  study();
  plans.fold(false);
  space.invalidate();
}
export function drop(push: Push): void {
  const index = plan.indexOf(push);
  if (index < 0) {
    return;
  }
  plan.splice(index, 1);
  if (route.selected === push.id) {
    route.selected = plan.length > 0 ? plan[Math.min(index, plan.length - 1)].id : null;
  }
  replan();
  listPlan();
}
export const runToPush = () => {
  if (plan.length > 0) {
    const push = plan[0];
    runTo(push.time - burnSpan(push.left * sizeOf(push), engine.thrust) / 2 - PUSH_LEAD);
  }
};
export function listPlan(): void {
  planList.replaceChildren();
  planRows = plan.map((push) => {
    const open = push.id === route.selected;
    const name = el("strong", {}, "");
    const when = el("span", { class: "value" }, "");
    const size = el("span", { class: "value" }, "");
    const head = el("button", { class: "head", type: "button" }, glyph("plan"), name, when, size);
    head.addEventListener("click", () => choose(open ? null : push.id));
    const frame = el("div", { class: open ? "push open" : "push" }, head);
    planList.append(frame);
    if (!open) {
      return { push, name, when, size, sum: null, shows: [] };
    }
    const shows: (() => void)[] = [];
    const told = () => {
      touch();
      live.sinceReadout = Number.POSITIVE_INFINITY;
    };
    const part = (label: string, tone: string, title: string, key: Part) => {
      const set = (value: number) => {
        push[key] = value;
        push.left = 1;
        told();
      };
      const wheel = createTumbler(SPEED_PLACES, 0.1, 1, true, (by) => set(push[key] + by));
      const lever = createLever(
        LEVER_DECADES,
        LEVER_MARKS,
        "A rough setting on a scale of tenfold steps; the digits above finish it",
        set,
      );
      shows.push(() => {
        wheel.show(push[key]);
        lever.show(push[key]);
      });
      const row = el(
        "div",
        { class: "part", title },
        el("span", { class: "name" }, label),
        wheel.frame,
        el("span", { class: "unit" }, "m/s"),
        button("0", "Back to nothing", () => set(0)),
        lever.frame,
      );
      row.style.setProperty("--tone", tone);
      return row;
    };
    const move = (by: number) => {
      const place = plan.indexOf(push);
      push.time = Math.max(live.flight.time + 1, push.time + by);
      told();
      if (plan.indexOf(push) !== place) {
        listPlan();
      }
    };
    const turns = (by: number) => {
      const { year } = turnNow();
      if (Number.isFinite(year)) {
        move(by * year);
      }
    };
    const moment = createTumbler(TIME_PLACES, 1, 1, false, move);
    shows.push(() => moment.show(push.time - live.flight.time));
    const sum = el("span", {}, "");
    frame.append(
      el(
        "div",
        { class: "part", title: "The moment of the push, counted from now" },
        el("span", { class: "name" }, "In"),
        moment.frame,
        button("−", "One turn of the present orbit earlier", () => turns(-1)),
        el("span", { class: "unit" }, "orbit"),
        button("+", "One turn of the present orbit later", () => turns(1)),
      ),
      part(
        "Along",
        TONES.along,
        "Meters a second along the path, or against it when negative",
        "along",
      ),
      part("North", TONES.north, "Meters a second across the plane of the orbit", "north"),
      part("Out", TONES.out, "Meters a second outward, or inward when negative", "out"),
      el(
        "div",
        { class: "foot" },
        sum,
        button("Drop", "Take this push out of the plan (Delete)", () => drop(push)),
      ),
    );
    return { push, name, when, size, sum, shows };
  });
}

function add(time: number): void {
  if (!Number.isFinite(time) || time <= live.flight.time) {
    return;
  }
  route.pushes += 1;
  plan.push({ id: route.pushes, time, along: 0, north: 0, out: 0, left: 1 });
  replan();
  choose(route.pushes);
}
const autoField = el("input", { type: "checkbox" });
autoField.checked = live.autopilot;
autoField.addEventListener("change", () => {
  live.autopilot = autoField.checked;
});

export const plans = card(
  "plans",
  "Plan",
  planHint,
  el(
    "div",
    { class: "strip" },
    button("At lowest", "Plan a push at the lowest point of the orbit", () =>
      add(live.flight.time + turnNow().toLow),
    ),
    button("At highest", "Plan a push at the highest point of the orbit", () =>
      add(live.flight.time + turnNow().toHigh),
    ),
    button("In 10 min", "Plan a push ten minutes from now", () =>
      add(live.flight.time + PUSH_AHEAD),
    ),
  ),
  planList,
  el(
    "label",
    {
      class: "check",
      title: "The ship turns and burns each planned push by itself, half before its moment",
    },
    autoField,
    "the ship flies the plan by itself",
  ),
);

export const showPlan = () => {
  const mass = live.flight.state[6];
  write(
    planHint,
    plan.length === 0
      ? "Click the path ahead, or one of its marks, to plan a push there."
      : "A lever sets a part roughly. Its digits finish it: scroll over one, drag it or click its upper or lower half. Drag a push along the path to move it.",
  );
  for (const { push, name, when, size, sum, shows } of planRows) {
    const whole = sizeOf(push);
    write(name, `Push ${plan.indexOf(push) + 1}`);
    write(when, `in ${spanOf(push.time - live.flight.time)}`);
    write(size, speedOf(push.left * whole));
    for (const show of shows) {
      show();
    }
    if (sum !== null) {
      const span = burnSpan(push.left * whole, engine.thrust);
      const short =
        !engine.endless && push.left * whole > engine.exhaust * Math.log(mass / engine.dry);
      write(
        sum,
        short
          ? "more than the tanks hold"
          : `${push.left < 1 ? `${speedOf(push.left * whole)} left of ${speedOf(whole)} · ` : ""}a burn of ${spanOf(span)} at full thrust`,
      );
      sum.classList.toggle("alert", short);
    }
  }
  const next = plan.length > 0 ? plan[0] : null;
  burnBar.hidden = next === null;
  if (next !== null) {
    const whole = sizeOf(next);
    const span = burnSpan(next.left * whole, engine.thrust);
    const due = next.time - span / 2 - live.flight.time;
    const underway = live.steering === "plan" && burning();
    write(
      burnNote,
      underway
        ? `Burning · ${speedOf(next.left * whole)} to go`
        : whole === 0
          ? `Push 1 in ${spanOf(next.time - live.flight.time)} · set its size`
          : due > 0
            ? `Push 1 · ${speedOf(next.left * whole)} · burn in ${spanOf(due)} for ${spanOf(span)}`
            : `Push 1 · ${speedOf(next.left * whole)} · burn now for ${spanOf(span)}`,
    );
    burnFill.style.width = `${(100 * (1 - next.left)).toFixed(1)}%`;
    burnRun.hidden = underway || due <= PUSH_LEAD;
  }
  if (route.menuAt !== null) {
    write(menuWhen, `in ${spanOf(route.menuAt - live.flight.time)}`);
  }
};
