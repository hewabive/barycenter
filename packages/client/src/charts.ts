import { button, el, SVG, write } from "./dom.ts";
import { css, SHARE_TINTS, type Tinted } from "./palette.ts";
import type { Chronicle, Plot, Run, Unkept } from "./records.ts";
import { scaleOf } from "./scales.ts";

export interface Manner {
  tools: HTMLElement[];
  docked: boolean;
  told(place: number): string;
  take(place: number): void;
}

export interface Charts {
  root: HTMLElement;
  show(name: string, chronicles: (Chronicle | Unkept)[], manner: Manner): void;
  open(which: string): void;
  shown(): string | null;
  step(by: number): boolean;
  settle(): boolean;
  close(): boolean;
}

const LEFT = 70;
const RIGHT = 14;
const TALL = { line: 78, stack: 54, blocks: 18 };
const LANE = 16;
const FOOT = 16;
const TALL_MOST = 0.45;
const SHRUNK_LEAST = 0.5;
const HEAD = 6;
const LETTER = 6.2;
const RECORD = 1.8;

const svg = (tag: string, given: Record<string, string | number>, text = ""): SVGElement => {
  const item = document.createElementNS(SVG, tag);
  for (const [name, value] of Object.entries(given)) {
    item.setAttribute(name, String(value));
  }
  item.textContent = text;
  return item;
};
const painted = (tint: Tinted | number) => css(typeof tint === "number" ? tint : SHARE_TINTS[tint]);

const pathOf = (points: [x: number, y: number][]) => {
  let pen = "M";
  let path = "";
  for (const [x, y] of points) {
    if (Number.isFinite(y)) {
      path += `${pen}${x.toFixed(1)} ${y.toFixed(1)}`;
      pen = "L";
    } else {
      pen = "M";
    }
  }
  return path;
};

const TURNING = "in turns";

export const legendOf = (names: [string, Tinted][], turning = false) =>
  el(
    "span",
    { class: "legend" },
    ...names.map(([name, tint]) => {
      const dot = el("i");
      dot.style.backgroundColor = painted(tint);
      return el("span", {}, dot, name);
    }),
    turning ? el("span", {}, el("i", { class: "turning" }), TURNING) : null,
  );

function plotOf(plot: Plot, chronicle: Chronicle, wide: number, grown: number, docked: boolean) {
  const { drawn } = plot;
  const tall = Math.floor(TALL[drawn.kind] * (drawn.kind === "blocks" ? 1 : grown));
  const x = (place: number) => LEFT + place * (wide - LEFT - RIGHT);
  const xs = chronicle.places.map(x);
  const picture = svg("svg", { width: wide, height: tall + 2 * HEAD, class: "plot" });
  const floor = HEAD + tall;
  const steps = (heights: number[]) =>
    heights.flatMap((height, at): [number, number][] => [
      [x(chronicle.edges[at]), height],
      [x(chronicle.edges[at + 1]), height],
    ]);
  const course = (heights: number[]) =>
    chronicle.held
      ? steps(heights)
      : heights.map((height, at): [number, number] => [xs[at], height]);
  const between = (upper: [number, number][], lower: [number, number][]) =>
    `${pathOf(upper)}${pathOf(lower.reverse()).replace("M", "L")}Z`;
  const dots: { values: number[]; y: (value: number) => number; dot: SVGElement }[] = [];
  plot.turning?.forEach((turning, at) => {
    if (turning) {
      const [from, to] = [at, at + 1].map((edge) => x(chronicle.edges[edge]));
      picture.append(
        svg("rect", { class: "turning", x: from, y: HEAD, width: to - from, height: tall }),
      );
    }
  });
  for (const { at } of chronicle.ticks) {
    picture.append(svg("line", { class: "grid", x1: x(at), x2: x(at), y1: HEAD, y2: floor }));
  }
  if (drawn.kind === "line") {
    const scale = scaleOf(drawn);
    const y = (value: number) => floor - scale.at(value) * tall;
    for (const tick of scale.ticks) {
      picture.append(
        svg("line", { class: "grid", x1: LEFT, x2: wide - RIGHT, y1: y(tick), y2: y(tick) }),
        svg(
          "text",
          { class: "tick", x: LEFT - 6, y: y(tick) + 4 },
          plot.unit(tick).replace(/\.0+e/, "e"),
        ),
      );
    }
    const { low, high } = drawn;
    if (low !== undefined && high !== undefined) {
      picture.append(
        svg("path", {
          class: "reach",
          d: between(course(high.map(y)), course(low.map(y))),
          fill: painted(drawn.runs[0].tint),
        }),
      );
    }
    for (const { values, tint } of drawn.runs) {
      const color = painted(tint);
      const dot = svg("circle", { class: "dot", r: 4, fill: color });
      const heights = values.map(y);
      picture.append(
        svg("path", {
          class: "line",
          d: pathOf(course(heights)),
          stroke: color,
        }),
        ...(drawn.dotted === true ? heights : []).flatMap((height, at) =>
          Number.isFinite(height)
            ? [svg("circle", { cx: xs[at], cy: height, r: RECORD, fill: color })]
            : [],
        ),
      );
      dots.push({ values, y, dot });
    }
  } else if (drawn.kind === "stack") {
    const under = xs.map(() => 0);
    const y = (part: number) => floor - Math.min(1, part) * tall;
    for (const { values, tint } of drawn.runs) {
      const base = [...under];
      values.forEach((value, at) => {
        under[at] += value;
      });
      picture.append(
        svg("path", {
          class: "layer",
          d: between(steps(under.map(y)), steps(base.map(y))),
          fill: painted(tint),
        }),
      );
    }
    for (const part of [0, 1]) {
      picture.append(svg("text", { class: "tick", x: LEFT - 6, y: y(part) + 4 }, plot.unit(part)));
    }
  } else {
    drawn.tints.forEach((tint, at) => {
      if (tint !== null) {
        const [from, to] = [at, at + 1].map((edge) => x(chronicle.edges[edge]));
        picture.append(
          svg("rect", {
            class: "block",
            x: from,
            y: HEAD,
            width: to - from + 0.5,
            height: tall,
            fill: painted(tint),
          }),
        );
      }
    });
  }
  const hair = svg("line", { class: "hair", y1: 0, y2: floor + HEAD });
  const veil = svg("rect", { class: "veil", y: 0, height: floor + HEAD });
  const now = svg("line", { class: "now", y1: 0, y2: floor + HEAD });
  const aim = (place: number) => {
    const at = x(place);
    now.setAttribute("x1", String(at));
    now.setAttribute("x2", String(at));
    veil.setAttribute("x", String(at));
    veil.setAttribute("width", String(Math.max(0, wide - at)));
  };
  if (docked && chronicle.clock !== undefined) {
    aim(chronicle.clock.placeOf(chronicle.clock.now));
    picture.append(veil, now);
  }
  picture.append(
    ...chronicle.events.map(({ at }) =>
      svg("line", { class: "event", x1: x(at), x2: x(at), y1: 0, y2: floor + HEAD }),
    ),
    hair,
    ...dots.map(({ dot }) => dot),
  );
  const told = el("span", { class: "told" });
  const names: [string, Tinted][] =
    drawn.kind === "blocks" ? drawn.names : drawn.runs.map(({ name, tint }: Run) => [name, tint]);
  return {
    item: el(
      "figure",
      {},
      el(
        "figcaption",
        {},
        el("b", {}, plot.name),
        names.length > (drawn.kind === "blocks" ? 0 : 1) || plot.turning !== undefined
          ? legendOf(names, plot.turning !== undefined)
          : null,
        told,
      ),
      picture as unknown as HTMLElement,
    ),
    aim,
    point: (at: number) => {
      write(told, plot.told[at]);
      hair.setAttribute("x1", String(xs[at]));
      hair.setAttribute("x2", String(xs[at]));
      for (const { values, y, dot } of dots) {
        const height = y(values[at]);
        dot.setAttribute("visibility", Number.isFinite(height) ? "visible" : "hidden");
        dot.setAttribute("cx", String(xs[at]));
        dot.setAttribute("cy", String(Number.isFinite(height) ? height : 0));
      }
    },
  };
}

function laneOf({ events }: Chronicle, wide: number): SVGElement | null {
  if (events.length === 0) {
    return null;
  }
  const ends: number[] = [];
  const placed = events
    .filter(({ name }) => name !== "")
    .map(({ at, name }) => {
      const x = LEFT + at * (wide - LEFT - RIGHT);
      const long = LETTER * name.length;
      const leftward = x + long + 6 > wide;
      const from = leftward ? x - long - 6 : x;
      const row = ends.findIndex((end) => end <= from);
      const lane = row < 0 ? ends.length : row;
      ends[lane] = leftward ? x + 4 : x + long + 12;
      return { x, name, leftward, lane };
    });
  const tall = LANE * ends.length + 2;
  const lane = svg("svg", { width: wide, height: tall, class: "plot lane" });
  for (const { x, name, leftward, lane: row } of placed) {
    lane.append(
      svg("line", { class: "event", x1: x, x2: x, y1: LANE * row + 3, y2: tall }),
      svg(
        "text",
        { x: leftward ? x - 5 : x + 5, y: LANE * row + 12, class: leftward ? "ends" : "" },
        name,
      ),
    );
  }
  return lane;
}

function axisOf({ ticks, caption }: Chronicle, wide: number): SVGElement {
  const axis = svg("svg", { width: wide, height: 34, class: "plot axis" });
  const laid = (names: string[]) => {
    let free = 0;
    return ticks.flatMap(({ at }, tick) => {
      const half = (LETTER * names[tick].length) / 2;
      const middle = Math.min(wide - half, Math.max(half, LEFT + at * (wide - LEFT - RIGHT)));
      if (middle - half < free) {
        return [];
      }
      free = middle + half + 8;
      return [{ middle, name: names[tick] }];
    });
  };
  const whole = laid(ticks.map(({ name }) => name));
  const shown =
    whole.length === ticks.length ? whole : laid(ticks.map(({ name, brief }) => brief ?? name));
  axis.append(...shown.map(({ middle, name }) => svg("text", { x: middle, y: 13 }, name)));
  axis.append(svg("text", { class: "caption", x: (LEFT + wide - RIGHT) / 2, y: 30 }, caption));
  return axis;
}

export function createCharts(turned: () => void): Charts {
  const name = el("h2");
  const tabs = el("div", { class: "tabs" });
  const bench = el("div", { class: "bench" });
  const told = el("div", { class: "when" });
  const plots = el("div", { class: "plots" });
  let chronicles: (Chronicle | Unkept)[] = [];
  let which = "";
  let measure = "";
  let aiming = false;
  let waiting = () => {};
  let picked = 0;
  let stepping: ((by: number) => void) | null = null;
  let settling: (() => void) | null = null;
  let manner: Manner = { tools: [], docked: false, told: () => "", take: () => {} };
  const point = (drawn: ReturnType<typeof plotOf>[], { told: lines }: Chronicle, at: number) => {
    picked = at;
    write(told, lines[at]);
    for (const each of drawn) {
      each.point(at);
    }
  };

  const close = () => {
    const was = !root.hidden;
    root.hidden = true;
    turned();
    return was;
  };
  const root = el(
    "section",
    { class: "charts" },
    el("header", {}, name, tabs, bench, button("✕", "Close the charts (Esc)", close)),
    told,
    plots,
  );
  root.hidden = true;

  const chosen = () => chronicles.find((other) => other.name === which) ?? chronicles[0];
  const plotsOf = (chronicle: Chronicle) =>
    manner.docked
      ? [
          chronicle.plots.find((plot) => plot.name === measure) ??
            chronicle.plots.find(({ drawn }) => drawn.kind !== "blocks") ??
            chronicle.plots[0],
        ]
      : chronicle.plots;
  const tabbed = (name: string, title: string, active: boolean, press: () => void) => {
    const tab = button(name, title, press);
    tab.classList.toggle("active", active);
    return tab;
  };
  const lay = (chronicle: Chronicle, wide: number, grown: number) => {
    const drawn = plotsOf(chronicle).map((plot) =>
      plotOf(plot, chronicle, wide, grown, manner.docked),
    );
    const lane = laneOf(chronicle, wide);
    plots.replaceChildren(
      ...(lane === null ? [] : [lane]),
      ...drawn.map(({ item }) => item),
      axisOf(chronicle, wide),
      ...(chronicle.note === undefined ? [] : [el("p", { class: "note" }, chronicle.note)]),
    );
    return drawn;
  };
  const draw = () => {
    if (root.hidden) {
      return;
    }
    const chronicle = chosen();
    stepping = settling = null;
    bench.hidden = chronicle === undefined || "why" in chronicle || chronicle.clock === undefined;
    const kept = chronicle === undefined || "why" in chronicle ? null : chronicle;
    root.classList.toggle("docked", manner.docked);
    tabs.replaceChildren(
      ...(manner.docked && kept !== null
        ? kept.plots.map(({ name }) =>
            tabbed(name, `Draw ${name.toLowerCase()}`, plotsOf(kept)[0].name === name, () => {
              measure = name;
              draw();
            }),
          )
        : chronicles.map((other) =>
            tabbed(other.name, `Show it ${other.name.toLowerCase()}`, other === chronicle, () =>
              open(other.name),
            ),
          )),
    );
    if (chronicle === undefined || "why" in chronicle) {
      write(told, "");
      plots.replaceChildren(el("p", { class: "note" }, chronicle?.why ?? "Belts have no charts."));
      plots.onpointermove = plots.onpointerdown = plots.onpointerleave = null;
      plots.onpointerup = plots.onpointercancel = null;
      return;
    }
    const wide = plots.clientWidth;
    let drawn = lay(chronicle, wide, 1);
    point(drawn, chronicle, chronicle.rest);
    const growing = plotsOf(chronicle).reduce(
      (sum, { drawn: { kind } }) => sum + (kind === "blocks" ? 0 : TALL[kind]),
      0,
    );
    const spare = root.clientHeight - plots.offsetTop - plots.offsetHeight - FOOT;
    if (spare > 0 || manner.docked) {
      drawn = lay(
        chronicle,
        wide,
        Math.max(
          manner.docked ? SHRUNK_LEAST : 1,
          Math.min((TALL_MOST * wide) / TALL.line, 1 + spare / growing),
        ),
      );
      point(drawn, chronicle, chronicle.rest);
    }
    const placeOf = (event: PointerEvent) =>
      Math.min(
        1,
        Math.max(
          0,
          (event.clientX - plots.getBoundingClientRect().left - LEFT) / (wide - LEFT - RIGHT),
        ),
      );
    const track = (event: PointerEvent) => {
      const place = placeOf(event);
      point(
        drawn,
        chronicle,
        Math.min(
          chronicle.places.length - 1,
          chronicle.edges.findLastIndex((edge) => edge <= place),
        ),
      );
      if (aiming) {
        sight(place);
      }
    };
    const sight = (place: number) => {
      write(told, manner.told(place));
      for (const each of drawn) {
        each.aim(place);
      }
    };
    const { clock, places } = chronicle;
    const setting = manner.docked && clock !== undefined;
    stepping = (by) => {
      point(drawn, chronicle, Math.min(places.length - 1, Math.max(0, picked + by)));
      if (setting) {
        sight(places[picked]);
      }
    };
    settling = setting ? () => manner.take(places[picked]) : null;
    plots.onpointermove = track;
    plots.onpointerdown = (event) => {
      aiming = manner.docked && chronicle.clock !== undefined;
      if (aiming) {
        plots.setPointerCapture(event.pointerId);
      }
      track(event);
    };
    plots.onpointerup = (event) => {
      if (aiming) {
        aiming = false;
        manner.take(placeOf(event));
        waiting();
      }
    };
    plots.onpointercancel = () => {
      if (aiming && chronicle.clock !== undefined) {
        aiming = false;
        sight(chronicle.clock.placeOf(chronicle.clock.now));
        waiting();
      }
      point(drawn, chronicle, chronicle.rest);
    };
    plots.onpointerleave = () => {
      if (!aiming) {
        point(drawn, chronicle, chronicle.rest);
      }
    };
  };
  const open = (wanted: string) => {
    which = wanted;
    root.hidden = false;
    draw();
    turned();
  };
  let size = "";
  new ResizeObserver(() => {
    const now = `${root.clientWidth} ${root.clientHeight}`;
    if (now !== size) {
      size = now;
      draw();
    }
  }).observe(root);

  return {
    root,
    show(told, given, held) {
      const lay = () => {
        waiting = () => {};
        write(name, told);
        chronicles = given;
        manner = held;
        bench.replaceChildren(...held.tools);
        draw();
      };
      if (aiming) {
        waiting = lay;
      } else {
        lay();
      }
    },
    open,
    step(by) {
      if (root.hidden || stepping === null) {
        return false;
      }
      stepping(by);
      return true;
    },
    settle() {
      if (root.hidden || settling === null) {
        return false;
      }
      settling();
      return true;
    },
    shown: () => (root.hidden ? null : (chosen()?.name ?? null)),
    close,
  };
}
