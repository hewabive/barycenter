import type { Body, Sketch } from "@barycenter/nature";
import { createCharts } from "./charts.ts";
import type { Choice } from "./choice.ts";
import { button, el } from "./dom.ts";
import { chroniclesOf, type Line } from "./records.ts";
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

const LINES: [Line, string, string][] = [
  ["tenfold", "Log", "Draw each tenfold of time as long as the last, so the young years have room"],
  ["even", "Linear", "Draw every billion years as long as the next"],
];

export function createAnnals(
  openers: HTMLElement,
  lined: Line,
  keep: (line: Line) => void,
): Annals {
  let line = lined;
  let shown: Shown | null = null;

  const charts = createCharts(() => {
    for (const opener of openers.querySelectorAll("button")) {
      opener.classList.toggle("active", opener.textContent === charts.shown());
    }
  });
  const lines = LINES.map(([kind, name, title]) =>
    button(name, title, () => {
      line = kind;
      keep(kind);
      draw();
    }),
  );
  const ruler = el("div", { class: "views" }, ...lines);

  const draw = () => {
    if (shown === null) {
      return;
    }
    const { name, body, system, choice } = shown;
    const host = body?.parent == null ? null : system.bodies[body.parent].physics;
    const chronicles =
      body === null || sunny(body)
        ? []
        : chroniclesOf(body.physics, host, choice.run, { line, later: null });
    LINES.forEach(([kind], at) => {
      lines[at].classList.toggle("active", kind === line);
      lines[at].setAttribute("aria-pressed", String(kind === line));
    });
    charts.show(name, chronicles, [ruler]);
    openers.replaceChildren(
      ...chronicles.map((chronicle) => {
        const lacking = "why" in chronicle;
        const title = lacking ? chronicle.why : chronicle.plots.map((plot) => plot.name).join(", ");
        const opener = button(chronicle.name, title, () => {
          if (charts.shown() === chronicle.name) {
            charts.close();
          } else {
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
