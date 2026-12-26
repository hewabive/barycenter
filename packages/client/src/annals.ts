import { type Body, GIGAYEAR, type Sketch } from "@barycenter/nature";
import { createCharts } from "./charts.ts";
import { AGE_LEAST, AGE_MOST, type Choice, planOf } from "./choice.ts";
import { button, el, write } from "./dom.ts";
import type { Answered, Asked, AskedBody, AskedStars } from "./elder.ts";
import { lived } from "./figures.ts";
import { glimpseOf, type StarLife, starsOf } from "./glimpse.ts";
import {
  type Chronicle,
  type Clock,
  chroniclesOf,
  HELD_PAST,
  HISTORY,
  type Later,
  type Line,
  type Lines,
  type Unkept,
} from "./records.ts";
import { sunny } from "./roster.ts";
import { starHistoryOf } from "./starlife.ts";

export interface Annals {
  root: HTMLElement;
  show(name: string, body: Body | null, system: Sketch, choice: Choice): void;
  step(by: number): boolean;
  settle(): boolean;
  close(): boolean;
}

interface Shown {
  name: string;
  body: Body | null;
  system: Sketch;
  choice: Choice;
}

const FINE = 0.001;
const DIGITS_LEAST = 3;
const DIGITS_MOST = 9;
const RECKONING = "The model is reckoning the life of this star…";
const UNTOLD = "The model could not tell the life of this star apart from its system.";
const LINES: [Line, string, string][] = [
  ["stages", "Stages", "Draw each stage of the life of the star as wide as the next"],
  ["tenfold", "Log", "Draw each tenfold of time as long as the last, so the young years have room"],
  ["even", "Linear", "Draw every billion years as long as the next"],
];

const ageOn = (clock: Clock, place: number): [age: number, digits: number] => {
  const time = clock.timeAt(place);
  const step = clock.timeAt(Math.min(1, place + FINE)) - clock.timeAt(Math.max(0, place - FINE));
  const digits = Math.min(
    DIGITS_MOST,
    Math.max(DIGITS_LEAST, 1 + Math.ceil(Math.log10((2 * time) / step))),
  );
  const age = Number((time / GIGAYEAR).toPrecision(digits));
  return [Math.min(AGE_MOST, Math.max(AGE_LEAST, age)), digits];
};

export function createAnnals(
  openers: HTMLElement,
  lines: Lines,
  keep: (kept: string) => void,
  live: (age: number) => void,
  docked: (on: boolean) => void,
): Annals {
  let shown: Shown | null = null;
  let aging = false;
  let later: { key: string; found: Later | null } | null = null;
  let lives: { key: string; lives: StarLife[] } | null = null;
  let asked = { ticket: 0, key: "" };
  let elder: Worker | null = null;

  const dock = (on: boolean) => {
    const turned = on !== aging;
    aging = on;
    document.body.classList.toggle("timed", on);
    if (turned) {
      docked(on);
    }
  };
  const charts = createCharts(() => {
    dock(aging && charts.shown() !== null);
    for (const opener of openers.querySelectorAll("button")) {
      opener.classList.toggle("active", opener.textContent === charts.shown());
    }
  });
  const status = el("span", { class: "hint", role: "status" });
  const heard = ({ data }: MessageEvent<Answered>) => {
    if (data.ticket !== asked.ticket) {
      return;
    }
    if (data.task === "stars") {
      lives = { key: asked.key, lives: data.lives };
    } else {
      const { found, gone } = data;
      later = { key: asked.key, found: found === null ? null : { ...found, gone } };
    }
    asked.key = "";
    draw();
  };
  const ask = (key: string, question: Omit<AskedBody, "ticket"> | Omit<AskedStars, "ticket">) => {
    if (asked.key === key) {
      return;
    }
    asked = { ticket: asked.ticket + 1, key };
    if (elder === null) {
      elder = new Worker(new URL("./elder.ts", import.meta.url), { type: "module" });
      elder.addEventListener("message", heard);
    }
    elder.postMessage({ ...question, ticket: asked.ticket } as Asked);
  };

  const starred = (body: Body, { system, choice }: Shown): Chronicle | Unkept => {
    if (choice.run !== null) {
      return { name: HISTORY, why: HELD_PAST };
    }
    const plan = { ...planOf(choice), age: null };
    const names = starsOf(system).map(({ name }) => name);
    const key = JSON.stringify(["stars", choice.seed, plan]);
    const known = lives?.key === key ? lives.lives : null;
    const life = known?.find(({ name }) => name === body.name);
    if (life !== undefined) {
      return starHistoryOf(life, glimpseOf(body.physics), lines.star, aging);
    }
    if (known !== null && known.length === 0) {
      return { name: HISTORY, why: UNTOLD };
    }
    if (charts.shown() !== null) {
      ask(key, {
        task: "stars",
        seed: choice.seed,
        plan,
        now: body.physics.age,
        names,
      });
    }
    return { name: HISTORY, why: RECKONING };
  };
  const followed = (body: Body, { system, choice }: Shown): (Chronicle | Unkept)[] => {
    const host = body.parent === null ? null : system.bodies[body.parent].physics;
    const until = AGE_MOST * GIGAYEAR;
    const plan = { ...planOf(choice), age: null };
    const key = JSON.stringify(["body", choice.seed, plan, body.name]);
    const { age } = body.physics;
    if (aging && choice.run === null && later?.key !== key && age < until) {
      ask(key, { task: "body", seed: choice.seed, plan, name: body.name, from: age, until });
    }
    return chroniclesOf(body.physics, host, choice.run, {
      line: lines.body,
      later: aging && later?.key === key ? later.found : null,
    });
  };

  const rulers = LINES.map(([kind, name, title]) => {
    const press = button(name, title, () => {
      if (shown?.body != null && sunny(shown.body)) {
        lines.star = kind;
      } else {
        lines.body = kind;
      }
      keep(`${lines.body}|${lines.star}`);
      draw();
    });
    return { kind, press };
  });
  const toggle = button(
    "Set age",
    "Lay the chart under the scene, with the life to come, and set the age of the system on it",
    () => {
      dock(!aging);
      draw();
    },
  );

  const draw = () => {
    if (shown === null) {
      return;
    }
    const { name, body } = shown;
    const star = body !== null && sunny(body);
    const chronicles = body === null ? [] : star ? [starred(body, shown)] : followed(body, shown);
    const clock = chronicles.find((one): one is Chronicle => "clock" in one)?.clock;
    const line = star ? lines.star : lines.body;
    const ruler = el("div", { class: "views" });
    for (const { kind, press } of rulers) {
      press.classList.toggle("active", kind === line);
      press.setAttribute("aria-pressed", String(kind === line));
      if (star || kind !== "stages") {
        ruler.append(press);
      }
    }
    toggle.classList.toggle("active", aging);
    toggle.setAttribute("aria-pressed", String(aging));
    write(status, aging && !star && asked.key !== "" ? "reckoning its life to come…" : "");
    charts.show(name, chronicles, {
      tools: [ruler, toggle, status],
      docked: aging,
      told: (place) => {
        const [age, digits] = clock === undefined ? [0, DIGITS_LEAST] : ageOn(clock, place);
        return `set the age to ${lived(age * GIGAYEAR, digits)}`;
      },
      take: (place) => {
        if (clock !== undefined) {
          live(ageOn(clock, place)[0]);
        }
      },
    });
    openers.replaceChildren(
      ...chronicles.map((chronicle) => {
        const waits = "why" in chronicle && chronicle.why === RECKONING;
        const lacking = "why" in chronicle && !waits;
        const title =
          "why" in chronicle
            ? waits
              ? "Kind, Temperature, Light, Radius"
              : chronicle.why
            : chronicle.plots.map((plot) => plot.name).join(", ");
        const opener = button(chronicle.name, title, () => {
          if (charts.shown() === chronicle.name) {
            charts.close();
          } else {
            aging = false;
            charts.open(chronicle.name);
            draw();
          }
        });
        opener.classList.toggle("lacking", lacking);
        opener.classList.toggle("active", charts.shown() === chronicle.name);
        return opener;
      }),
    );
  };

  return {
    root: charts.root,
    show(name, body, system, choice) {
      shown = { name, body, system, choice };
      draw();
    },
    step: charts.step,
    settle: charts.settle,
    close: charts.close,
  };
}
