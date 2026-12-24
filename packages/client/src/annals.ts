import { type Body, GIGAYEAR, type Sketch } from "@barycenter/nature";
import { createCharts } from "./charts.ts";
import { AGE_LEAST, AGE_MOST, type Choice, planOf } from "./choice.ts";
import { button, el, write } from "./dom.ts";
import type { Answered, Asked } from "./elder.ts";
import { lived } from "./figures.ts";
import { type Chronicle, chroniclesOf, type Later, type Line } from "./records.ts";
import { sunny } from "./roster.ts";

export interface Annals {
  root: HTMLElement;
  show(name: string, body: Body | null, system: Sketch, choice: Choice): void;
  close(): boolean;
}

interface Shown {
  name: string;
  body: Body | null;
  system: Sketch;
  choice: Choice;
}

const AGE_DIGITS = 4;
const LINES: [Line, string, string][] = [
  ["tenfold", "Log", "Draw each tenfold of time as long as the last, so the young years have room"],
  ["even", "Linear", "Draw every billion years as long as the next"],
];

export function createAnnals(
  openers: HTMLElement,
  lined: Line,
  keep: (line: Line) => void,
  live: (age: number) => void,
): Annals {
  let line = lined;
  let shown: Shown | null = null;

  let aging = false;
  let later: Later | null = null;
  let known = "";
  let sure = false;
  let ticket = 0;
  let elder: Worker | null = null;

  const charts = createCharts(() => {
    aging = aging && charts.shown() !== null;
    document.body.classList.toggle("timed", aging);
    for (const opener of openers.querySelectorAll("button")) {
      opener.classList.toggle("active", opener.textContent === charts.shown());
    }
  });
  const status = el("span", { class: "hint", role: "status" });
  const heard = ({ data }: MessageEvent<Answered>) => {
    if (data.ticket !== ticket) {
      return;
    }
    later = data.found === null ? null : { ...data.found, gone: data.gone };
    sure = true;
    draw();
  };
  const ask = (body: Body, choice: Choice) => {
    const plan = { ...planOf(choice), age: null };
    const wanted = JSON.stringify([choice.seed, plan, body.name]);
    if (wanted === known) {
      return;
    }
    known = wanted;
    later = null;
    ticket += 1;
    const until = AGE_MOST * GIGAYEAR;
    sure = body.physics.age >= until;
    if (sure) {
      return;
    }
    if (elder === null) {
      elder = new Worker(new URL("./elder.ts", import.meta.url), { type: "module" });
      elder.addEventListener("message", heard);
    }
    elder.postMessage({
      ticket,
      seed: choice.seed,
      plan,
      name: body.name,
      from: body.physics.age,
      until,
    } satisfies Asked);
  };
  const lines = LINES.map(([kind, name, title]) =>
    button(name, title, () => {
      line = kind;
      keep(kind);
      draw();
    }),
  );
  const ruler = el("div", { class: "views" }, ...lines);
  const toggle = button(
    "Set age",
    "Lay the chart under the scene, with the life to come, and set the age of the system on it",
    () => {
      aging = !aging;
      document.body.classList.toggle("timed", aging);
      draw();
    },
  );

  const draw = () => {
    if (shown === null) {
      return;
    }
    const { name, body, system, choice } = shown;
    const host = body?.parent == null ? null : system.bodies[body.parent].physics;
    if (aging && body !== null && !sunny(body) && choice.run === null) {
      ask(body, choice);
    }
    const chronicles =
      body === null || sunny(body)
        ? []
        : chroniclesOf(body.physics, host, choice.run, { line, later: aging ? later : null });
    const clock = chronicles.find((one): one is Chronicle => "clock" in one)?.clock;
    toggle.classList.toggle("active", aging);
    toggle.setAttribute("aria-pressed", String(aging));
    write(status, aging && !sure ? "reckoning its life to come…" : "");
    LINES.forEach(([kind], at) => {
      lines[at].classList.toggle("active", kind === line);
      lines[at].setAttribute("aria-pressed", String(kind === line));
    });
    const ageAt = (place: number) =>
      Math.min(
        AGE_MOST,
        Math.max(
          AGE_LEAST,
          Number(((clock?.timeAt(place) ?? 0) / GIGAYEAR).toPrecision(AGE_DIGITS)),
        ),
      );
    charts.show(name, chronicles, {
      tools: [ruler, toggle, status],
      docked: aging,
      told: (place) => `set the age to ${lived(ageAt(place) * GIGAYEAR)}`,
      take: (place) => live(ageAt(place)),
    });
    openers.replaceChildren(
      ...chronicles.map((chronicle) => {
        const lacking = "why" in chronicle;
        const title = lacking ? chronicle.why : chronicle.plots.map((plot) => plot.name).join(", ");
        const opener = button(chronicle.name, title, () => {
          if (charts.shown() === chronicle.name) {
            charts.close();
          } else {
            aging = false;
            draw();
            charts.open(chronicle.name);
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
    close: charts.close,
  };
}
