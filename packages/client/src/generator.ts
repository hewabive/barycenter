import "./style.css";
import "./warp.css";
import "./generator.css";
import {
  type Body,
  classOf,
  GIGAYEAR,
  heatAt,
  lampsAt,
  RUNS,
  type RunName,
} from "@barycenter/nature";
import { Vector3 } from "three";
import { createAnnals } from "./annals.ts";
import { girdlesDossier, laneOf, reachOf, warmOf, weightOf } from "./beltfacts.ts";
import { dossierOf, HELD_OUT_BODIES, LAMPS } from "./bodyfacts.ts";
import {
  AGE_LEAST,
  AGE_MOST,
  address,
  type Choice,
  choiceOf,
  layoutNamed,
  RUN_NAMES,
  runOf,
} from "./choice.ts";
import { createCradle } from "./cradle.ts";
import { button, dismissible, el, required, write } from "./dom.ts";
import { createDossier, OPEN_FIRST } from "./dossier.ts";
import type { Dossier } from "./facts.ts";
import { exposureTold, figure, lived, massesOf, massOf } from "./figures.ts";
import {
  DRAWN,
  type Gaze,
  gazeOf,
  gazeQuery,
  HELD_LEAST,
  HELD_MOST,
  REALISTIC,
  STOPS_LEAST,
  STOPS_MOST,
  shownBy,
} from "./gaze.ts";
import { girdleKind, girdleName } from "./girdles.ts";
import { createGrader, QUALITIES, qualityNamed } from "./grade.ts";
import { icon } from "./icons.ts";
import { type Deed, deedOf, KEYS_TOLD } from "./keys.ts";
import { flameOf, shownOf } from "./looks.ts";
import type { Scales } from "./making.ts";
import { lostTold } from "./orbitfacts.ts";
import { createOrders, type Made, madeFrom, type Risen, type Word } from "./orders.ts";
import { css } from "./palette.ts";
import { dayOf, hourOf, spanOf } from "./readout.ts";
import { linesOf } from "./records.ts";
import { unformedTold } from "./rising.ts";
import { heirsOf, type Listed, unfolded as openIn, rosterOf, standInOf, sunny } from "./roster.ts";
import { type Shot, shotOf, shotQuery } from "./shot.ts";
import { createSpace } from "./space.ts";
import { HELD_OUT } from "./subject.ts";
import { createTools } from "./tools.ts";
import { SHEETS, type Tool } from "./toolset.ts";
import { createWarp, WARPS, weatherPace } from "./warp.ts";
import { leave } from "./way.ts";

const PACES = [...WARPS, 1e8];
const FIRST_LEVEL = 4;
const NEAR_VIEW = 12;
const GIRDLE_VIEW = 2.9;
const DETAILED = 8;
const FPS_SPAN = 0.5;
const EXPOSED_SPAN = 0.2;
const COPIED_FOR = 1500;
const AT_REST = "at rest";
const ROW_ROOM = 8;
const STAGED: readonly Tool[] = ["facts", ...SHEETS];
const SOLAR_AGE = 4.567;
const RUN_TOLD: Record<RunName, string> = {
  R0: "published budgets",
  R1: "dry and lean",
  R2: "wet and rich",
  R3: "early impact",
  R4: "late impact",
  R5: "dry Venus",
  R6: "reduced mantles",
  R7: "no resonance, a spike of impacts and a ring",
  tuned: "the Earth by the model's defaults",
};

const namedOf = ({ run, seed }: Choice) =>
  run === null ? `the system of seed ${seed}` : "the Solar System";
const noticeOf = (next: Choice) => `Making ${namedOf(next)}${next.detail > 1 ? " in detail" : ""}…`;
let heard: (next: Choice, made: Made, risen: Risen) => void = () => {};
const orders = createOrders(
  (told) => {
    const maker = new Worker(new URL("./maker.ts", import.meta.url), { type: "module" });
    maker.addEventListener("message", ({ data }: MessageEvent<Word>) => told(data));
    maker.addEventListener("error", () => told({ scales: null }));
    return { make: (next) => maker.postMessage(next), stop: () => maker.terminate() };
  },
  (next, made, risen) => heard(next, made, risen),
  (next, { zones, unformed }) => {
    if (fresh) {
      cradle.show(zones, noticeOf(next), unformedTold(next, unformed));
    }
  },
);
let fresh = true;
interface Laid {
  from: string;
  scales: Scales;
  risen: Risen;
}
const formedTold = (next: Choice) => `How ${namedOf(next)} formed`;

let choice = choiceOf(location.search);
const arrival = shotOf(location.search);
let gaze = gazeOf(location.search);
const QUALITY_KEPT = "barycenter:graphics";
const BELTS_KEPT = "barycenter:belts";
const TOPICS_KEPT = "barycenter:facts";
const TIMELINE_KEPT = "barycenter:timeline";
const WRITTEN_KEPT = "barycenter:written";
const toolsNamed = (compact: boolean) => `barycenter:tools${compact ? ":compact" : ""}`;
const keptOf = (name: string): string | null => {
  try {
    return localStorage.getItem(name);
  } catch {
    return null;
  }
};
const keep = (name: string, value: string) => {
  try {
    localStorage.setItem(name, value);
  } catch {}
};
const grader = createGrader(
  qualityNamed(new URLSearchParams(location.search).get("graphics") ?? keptOf(QUALITY_KEPT)),
);
const addressed = (next: Choice) => {
  const query = gazeQuery(gaze);
  return query === "" ? address(next) : `${address(next)}&${query}`;
};
history.replaceState(null, "", addressed(choice));
const stage = required<HTMLElement>("#stage");
const marked = <Item extends HTMLElement>(item: Item, name: string): Item => {
  item.classList.add(name);
  return item;
};
const formation = marked(
  button("Formation", "", () => {
    if (cradle.shown()) {
      cradle.close();
      return;
    }
    annals.close();
    unveil();
    cradle.show(
      laid.risen.zones,
      formedTold(choice),
      unformedTold(choice, laid.risen.unformed),
      new Map(system.bodies.map(({ seed, name }) => [seed, name])),
    );
  }),
  "formation",
);
const cradle = createCradle(stage, (on) => formation.classList.toggle("active", on));
const working = el("div", { class: "working", role: "status" }, noticeOf(choice));
stage.append(working);
const refused = (next: Choice) => {
  cradle.clear();
  write(working, `The model could not make ${namedOf(next)}.`);
};
let laid = await new Promise<Laid>((done) => {
  heard = (next, { scales }, risen) => {
    if (scales === null) {
      refused(next);
    } else {
      done({ from: madeFrom(next), scales, risen });
    }
  };
  orders.ask(choice);
});
working.remove();
const scaled = ({ real }: Choice) => (real ? laid.scales.real : laid.scales.drawn);
let system = scaled(choice);

const tools = createTools(
  {
    read: (compact) => keptOf(toolsNamed(compact)),
    write: (compact, told) => keep(toolsNamed(compact), told),
  },
  () => arrange(),
  (tool) => {
    if (
      STAGED.includes(tool) &&
      tools.shows(tool) &&
      tools.layout() === "tall" &&
      document.body.classList.contains("timed")
    ) {
      annals.close();
    }
    if (tools.shows("facts")) {
      refresh();
    }
    reach();
  },
  () => {
    if (!annals.close()) {
      tools.press("facts");
    }
  },
);
let space = createSpace(stage, system, choice.real, gaze, grader);
let cutting = arrival.cut;
space.cut(cutting);

const asked = (): Choice => pending ?? choice;
let pending: Choice | null = null;
let tick = 0;
let paused = true;
let level = FIRST_LEVEL;
let pace = 0;
let weather = 0;
let refresh = () => {};
const clock = el("div", { class: "clock" });
const date = el("div", { class: "date" });
const dial = () => {
  write(clock, hourOf(tick));
  write(date, dayOf(tick));
};
const paceTold = (rate: number) => `${spanOf(rate)} a second`;
const run = (rung: number, still: boolean) => {
  level = Math.max(0, Math.min(PACES.length - 1, rung));
  paused = still;
  pace = paused ? 0 : PACES[level];
  space.clock(tick, pace, weather);
  warp.show(level, paused);
  tools.mark("time", "running", !paused);
};
const warp = createWarp(
  () => PACES.map(paceTold),
  () => run(level, !paused),
  (rung) => run(rung, false),
);
const rewind = () => {
  tick = 0;
  weather = 0;
  dial();
  refresh();
  run(level, paused);
};
warp.line.append(
  marked(
    button("↺", "Set the clock back to zero (0)", () => rewind()),
    "rewind",
  ),
);

const fps = el(
  "span",
  {
    class: "fps",
    title:
      "Frames of the scene drawn a second; while nothing in it moves it is at rest and is not drawn again",
  },
  AT_REST,
);
let drew = false;
let frames = 0;
let drawing = 0;
let waited = 0;
let told = 0;
const watch = () => {
  space.onFrame((elapsed) => {
    if (pace > 0) {
      tick += elapsed * pace;
      weather += elapsed * weatherPace(pace);
      space.clock(tick, pace, weather);
      dial();
      if (tools.shows("facts")) {
        refresh();
      }
    }
  });
  space.onPresent(() => {
    drew = true;
    noted();
  });
  space.onFrame((elapsed) => {
    told += elapsed;
    if (told >= EXPOSED_SPAN && !exposureLine.hidden) {
      write(exposureLine, exposureTold(space.daylights()));
      told = 0;
    }
    waited += elapsed;
    if (drew) {
      frames += 1;
      drawing += elapsed;
      drew = false;
    }
    if (waited >= FPS_SPAN && pending === null) {
      write(fps, drawing > 0 ? `${Math.round(frames / drawing)} fps` : AT_REST);
      frames = 0;
      drawing = 0;
      waited = 0;
    }
  });
  space.onFocus(show);
};

const seedField = el("input", {
  type: "number",
  min: "0",
  step: "1",
  inputmode: "numeric",
  enterkeyhint: "go",
});
const starField = el("input", {
  type: "number",
  inputmode: "decimal",
  enterkeyhint: "go",
  min: "0.013",
  max: "60",
  step: "0.01",
  placeholder: "any",
});
const ageField = el("input", {
  type: "number",
  inputmode: "decimal",
  enterkeyhint: "go",
  min: String(AGE_LEAST),
  max: String(AGE_MOST),
  step: "any",
  placeholder: "drawn",
});
const ageSlide = el("input", {
  type: "range",
  min: String(Math.log10(AGE_LEAST)),
  max: String(Math.log10(AGE_MOST)),
  step: "0.01",
});
const ageRead = el("span", { class: "read" });
const AGE_TITLE =
  "The age of the system in billions of years; left empty, it is drawn with the seed";
const SOLAR_AGE_TITLE =
  "The Solar System is shown at its present age alone: its past ages would show rows held out of its check (solar-system.md)";
const LAYOUT_TITLE =
  "How the planets are laid: by the processes that form them, or drawn from fits to the statistics of known planets";
const layoutField = el(
  "select",
  {},
  el("option", { value: "process" }, "Process"),
  el("option", { value: "empirical" }, "Empirical"),
);
let seeded: Choice = { ...choice, run: null };
const read = () => {
  const typed = Number.parseInt(seedField.value, 10);
  return Number.isFinite(typed) ? typed : seeded.seed;
};
const typed = (field: HTMLInputElement) => {
  const value = Number.parseFloat(field.value);
  return Number.isFinite(value) && value > 0 ? value : null;
};
const go = (change: Partial<Choice> = {}) => {
  const before = asked();
  const fields =
    before.run === null
      ? {
          seed: read(),
          star: typed(starField),
          age: typed(ageField),
          layout: layoutNamed(layoutField.value),
        }
      : seeded;
  const { real, detail, run } = before;
  const next = choiceOf(address({ ...fields, real, detail, run, ...change }));
  if (address(next) === address(before)) {
    return;
  }
  if (pending === null) {
    history.pushState(null, "", addressed(next));
  } else {
    history.replaceState(null, "", addressed(next));
  }
  open(next);
};
const sow = (seed: number) => go({ seed, run: null });
const clearing = marked(
  button("×", "Let the age be drawn with the seed again", () => {
    ageField.value = "";
    go();
  }),
  "clear",
);
const ageLabel = el("label", { class: "age", title: AGE_TITLE }, "Age", ageSlide, ageRead);
const handheld = window.matchMedia("(pointer: coarse)");
for (const [field, taken] of [
  [seedField, () => sow(read())],
  [starField, () => go()],
  [ageField, () => go()],
] as const) {
  field.addEventListener("change", taken);
  field.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      if (handheld.matches) {
        field.blur();
      }
      taken();
    }
  });
}
ageSlide.addEventListener("input", () => {
  write(ageRead, lived(GIGAYEAR * 10 ** Number(ageSlide.value)));
});
ageSlide.addEventListener("change", () => {
  ageField.value = (10 ** Number(ageSlide.value)).toPrecision(3);
  go();
});
layoutField.addEventListener("change", () => go());
addEventListener("popstate", () => {
  gaze = gazeOf(location.search);
  open(choiceOf(location.search));
});

const topbar = required<HTMLElement>("#topbar");
const finer = button(
  "Fine steps",
  `Make the system with the steps of its past ${DETAILED} times finer, which takes longer`,
  () => go({ detail: asked().detail > 1 ? 1 : DETAILED }),
);
const cutter = button("Cut", "Show the body in focus cut open, with what lies inside it", () => {
  cutting = !cutting;
  space.cut(cutting);
  cutter.classList.toggle("active", cutting);
});
cutter.classList.toggle("active", cutting);
const fly = el("a", { class: "fly", title: "Fly a ship through this system" }, "Fly");
fly.addEventListener("click", () => {
  const here = shown();
  leave(here);
  history.replaceState(null, "", here);
});
const RUN_TITLE =
  "Each run lays the Solar System from other published budgets and starts; R0 to R7 are scored, tuned is the model's own Earth";
const runField = el(
  "select",
  {},
  ...RUN_NAMES.map((name) => el("option", { value: name }, `${name}, ${RUN_TOLD[name]}`)),
);
runField.addEventListener("change", () => go({ run: runOf(runField.value) }));
const solar = marked(
  button("Solar System", "", () => go({ run: asked().run === null ? "R0" : null })),
  "solar",
);
const exposed = el("input", {
  type: "range",
  step: "0.25",
});
const exposedRead = el("span", { class: "read" });
const lacking = el("div", { class: "remark", role: "status" });
const exposureLine = el("div", { class: "remark" });
const look = (next: Gaze) => {
  gaze = next;
  if (asked().real === choice.real) {
    space.see(gaze);
  }
  history.replaceState(null, "", addressed(asked()));
  gazed();
};
const switched = (label: string, title: string, name: "lens" | "names" | "tracks") => {
  const control = button(label, title, () => look({ ...gaze, [name]: !gaze[name] }));
  return { control, name };
};
const switches = [
  switched("Lens", "Show what a lens adds to the light: glare, rays and ghosts", "lens"),
  switched("Names", "Show the names of the bodies", "names"),
  switched("Orbits", "Show the tracks of the orbits", "tracks"),
];
const pick = (real: boolean, measured: boolean) => {
  const next = !measured
    ? DRAWN
    : gaze.measured
      ? gaze
      : { ...REALISTIC, stops: gaze.stops, held: gaze.held };
  if (real === asked().real) {
    look(next);
  } else {
    gaze = next;
    go({ real });
  }
};
const drawnView = button("Drawn", "The scale of the game, squeezed to fit a screen", () =>
  pick(false, false),
);
const realView = button("Real scale", "Real sizes and distances", () => pick(true, false));
const cameraView = button("Realistic", "", () => pick(true, true));
const automatic = button(
  "Auto",
  "Let the camera set the exposure by the picture. Off, it stays as it is wherever you go",
  () => look({ ...gaze, held: gaze.held === null ? space.held() : null }),
);
exposed.addEventListener("input", () => {
  const value = Number(exposed.value);
  look(gaze.held === null ? { ...gaze, stops: value } : { ...gaze, held: value });
});
const GRAPHICS_TITLE =
  "How sharp the picture is. Auto draws it less sharp while it moves too slowly, and sharp again at rest";
const resetting = button("↺", "Set the exposure back: by the camera, with no stops added", () =>
  look({ ...gaze, stops: REALISTIC.stops, held: REALISTIC.held }),
);
const QUALITY_TOLD = {
  auto: "Auto detail",
  high: "High detail",
  medium: "Medium detail",
  low: "Low detail",
};
const graphics = el(
  "select",
  { title: GRAPHICS_TITLE, "aria-label": "Graphics" },
  ...QUALITIES.map((name) => el("option", { value: name }, QUALITY_TOLD[name])),
);
graphics.value = grader.quality;
graphics.addEventListener("change", () => {
  grader.quality = qualityNamed(graphics.value);
  keep(QUALITY_KEPT, grader.quality);
  space.invalidate();
});
const exposing = el(
  "label",
  { class: "exposing" },
  el("span", { class: "word" }, "Exposure"),
  exposedRead,
  exposed,
);
const tuning = marked(
  button(icon("tuning"), "Lens, names, orbits and detail", () => {
    const open = film.classList.toggle("open");
    tuning.classList.toggle("active", open);
    tuning.setAttribute("aria-expanded", String(open));
  }),
  "tuning",
);
const written = new Set(keptOf(WRITTEN_KEPT)?.split(" ") ?? ["fps", "exposure"]);
const writer = (label: string, title: string, name: "fps" | "exposure") =>
  button(label, title, () => {
    if (!written.delete(name)) {
      written.add(name);
    }
    keep(WRITTEN_KEPT, [...written].join(" "));
    gazed();
  });
const framing = writer("FPS", "Write the frames a second over the scene (F)", "fps");
const metering = writer(
  "EV",
  "Write over the scene what exposure the camera has set by itself",
  "exposure",
);
const looks = el("div", { class: "looks" });
const extras = el(
  "div",
  { class: "extras" },
  ...switches.map(({ control }) => control),
  metering,
  graphics,
);
const film = el("div", { class: "film" }, exposing, resetting, automatic, tuning, extras);
const darkroom = el("div", { class: "darkroom" }, looks, film);
const when = el(
  "section",
  { class: "card time" },
  warp.line,
  el("div", { class: "now" }, clock, date),
);
const caption = marked(
  button(null, "What is known of the body in focus", () => tools.press("facts")),
  "caption",
);
const deck = el("div", { class: "deck" }, lacking, exposureLine, when, darkroom);
const noted = () => {
  const { missing } = space;
  const hiding = space.buried();
  const notes = [
    hiding === null ? null : `${hiding} hides ${system.bodies[space.view().focus].name}`,
    missing.length > 0 ? `Not drawn yet: ${missing.join(", ")}` : null,
  ];
  write(lacking, notes.filter((note) => note !== null).join(". "));
};
const gazed = () => {
  const { measured } = shownBy(gaze, space.measurable);
  const { real } = asked();
  cameraView.disabled = real && !space.measurable;
  cameraView.title = cameraView.disabled
    ? "This graphics card cannot hold the range of light a true picture needs"
    : "The real scale as a camera would see it, with the true light of its stars";
  drawnView.classList.toggle("active", !real);
  realView.classList.toggle("active", real && !measured);
  cameraView.classList.toggle("active", real && measured);
  film.hidden = !measured;
  darkroom.classList.toggle("plain", !measured);
  tools.mark("camera", "plain", !measured);
  lacking.hidden = !measured;
  exposureLine.hidden = !measured || gaze.held !== null || !written.has("exposure");
  fps.hidden = !written.has("fps");
  framing.classList.toggle("active", !fps.hidden);
  metering.classList.toggle("active", written.has("exposure"));
  if (measured || tools.layout() === "wide") {
    metering.before(framing);
  } else {
    looks.append(framing);
  }
  const { stops, held } = gaze;
  exposed.min = String(held === null ? STOPS_LEAST : HELD_LEAST);
  exposed.max = String(held === null ? STOPS_MOST : HELD_MOST);
  exposed.value = String(held ?? stops);
  exposing.title =
    held === null
      ? "Stops of light beside the exposure the camera sets; each doubles the light"
      : "Stops of light beside the exposure of a white card in the Sun at the Earth; each doubles the light";
  write(exposedRead, `${(held ?? stops) > 0 ? "+" : ""}${held ?? stops} EV`);
  automatic.classList.toggle("active", held === null);
  resetting.disabled = held === REALISTIC.held && stops === REALISTIC.stops;
  for (const { control, name } of switches) {
    control.classList.toggle("active", gaze[name]);
  }
  noted();
};
const shown = () => {
  const view = space.view();
  const shot: Shot = {
    focus: system.bodies[view.focus].name,
    camera: [view.camera.x, view.camera.y, view.camera.z],
    tick,
    weather,
    cut: cutting,
  };
  return `${addressed(choice)}&${shotQuery(shot)}`;
};
const linked = () => `${location.origin}${location.pathname}${shown()}`;
const detailed = () => {
  const setting = [
    paused ? "time paused" : `time at ${paceTold(pace)}`,
    `window ${innerWidth}×${innerHeight}`,
    `scene ${stage.clientWidth}×${stage.clientHeight}`,
    `pixel ratio ${devicePixelRatio}`,
    handheld.matches ? "coarse pointer" : "fine pointer",
    fps.textContent,
    `graphics ${grader.quality}, moving ${grader.grade(false).name}`,
    `build ${import.meta.env.VITE_BUILD}`,
    space.gpu(),
    navigator.userAgent,
  ];
  return `${linked()}\n${setting.join(" · ")}`;
};
const copied = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = el("textarea", { readonly: "", style: "position: fixed; opacity: 0" }, text);
    document.body.append(field);
    field.select();
    field.setSelectionRange(0, text.length);
    const done = document.execCommand("copy");
    field.remove();
    return done;
  }
};
const copier = (label: string, title: string, textOf: () => string) => {
  let timer = 0;
  const control = button(label, title, () => {
    const text = textOf();
    void copied(text).then((done) => {
      if (!done) {
        prompt(label, text);
      }
      write(control, done ? "Copied" : label);
      clearTimeout(timer);
      timer = setTimeout(() => write(control, label), COPIED_FOR);
    });
  });
  control.classList.add("copy");
  return control;
};
const copyLink = copier(
  "Copy link",
  "Copy a link that opens this system on the same frame: the body in focus, the camera and the clock, paused",
  linked,
);
const copyDetails = copier(
  "Copy details",
  "Copy the link with the speed of time, the size of the screen, the build, the graphics card and the browser, to report what is drawn",
  detailed,
);
const bare = (hidden: boolean) => document.body.classList.toggle("bare", hidden);
const unfolded = (name: string, opener: HTMLButtonElement, ...inside: Node[]) => {
  const root: HTMLElement = el(
    "span",
    { class: `fold-out ${name}` },
    opener,
    el("span", { class: "leaf" }, ...inside),
  );
  opener.classList.add("opener");
  opener.addEventListener("click", () => root.classList.toggle("open"));
  dismissible(root, "open");
  return root;
};
const options = unfolded(
  "options",
  el(
    "button",
    {
      type: "button",
      title:
        "Star, age, layout and steps. Lit while one of them is set, as it then stays for every seed",
    },
    "Options",
  ),
  marked(el("label", { title: RUN_TITLE }, "Run", runField), "run"),
  marked(
    el(
      "label",
      {
        title:
          "The mass of the centre at its birth in solar masses; below 0.075 it is a brown dwarf",
      },
      "Star",
      starField,
      el("span", { class: "unit" }, "suns"),
    ),
    "star",
  ),
  marked(
    el(
      "label",
      { title: AGE_TITLE },
      "Age",
      ageField,
      el("span", { class: "unit" }, "billion years"),
    ),
    "exact",
  ),
  marked(el("label", { title: LAYOUT_TITLE }, "Layout", layoutField), "layout"),
  marked(finer, "finer"),
);
const views = el("span", { class: "views", role: "group" }, drawnView, realView, cameraView);
const others = unfolded(
  "others",
  el(
    "button",
    { type: "button", class: "tool", title: "Other pages, a report and the keys" },
    icon("more"),
    el("span", {}, "More"),
  ),
  copyDetails,
  marked(
    button("Hide controls", "Leave the picture alone on the page (H)", () => bare(true)),
    "hide",
  ),
  el("a", { href: "atlas.html" }, "Atlas"),
  fly,
  el(
    "span",
    { class: "keys" },
    ...KEYS_TOLD.flatMap(([keys, told]) => [el("kbd", {}, keys), el("span", {}, told)]),
  ),
);
topbar.append(
  el("strong", { class: "title" }, "Generator"),
  el(
    "span",
    { class: "sown" },
    el("label", { class: "seed" }, "Seed", seedField),
    button("Next", "Make the system of the next seed", () => sow(read() + 1)),
    button("Random", "Make the system of a random seed; what is set in Options stays", () =>
      sow(Math.floor(Math.random() * 1e6)),
    ),
  ),
  solar,
  el("span", { class: "aging" }, ageLabel, clearing),
  options,
);
stage.append(
  caption,
  fps,
  deck,
  marked(
    button("☰", "Show the controls again (H)", () => bare(false)),
    "reveal",
  ),
);

const step = (by: number) => {
  const next = entries[chosen + by];
  if (next !== undefined) {
    attend(next);
  }
};
const outward = () => {
  const folds = document.querySelectorAll(".fold-out.open");
  if (folds.length > 0) {
    for (const one of folds) {
      one.classList.remove("open");
    }
  } else if (annals.close()) {
    return;
  } else if (document.body.classList.contains("bare")) {
    bare(false);
  } else if (tools.layout() !== "wide" && tools.shows("facts")) {
    tools.press("facts");
  } else {
    const { body, girdles } = entries[chosen];
    space.focus(girdles.length > 0 ? body.id : (body.parent ?? 0));
  }
};
const inward = () => {
  const { body, girdles } = entries[chosen];
  if (girdles.length > 0) {
    space.focus(body.id);
  } else if (heirsOf(system.bodies, body.id) > 0 && !folded.has(body.name)) {
    fold(body, true);
  } else if (body.parent !== null) {
    space.focus(body.parent);
  }
};
const outspread = () => {
  const { body, girdles } = entries[chosen];
  if (girdles.length > 0 || heirsOf(system.bodies, body.id) === 0) {
    return;
  }
  if (folded.has(body.name)) {
    fold(body, false);
  } else {
    step(1);
  }
};
const DEEDS: Record<Deed, () => void> = {
  pace: () => run(level, !paused),
  slower: () => run(level - 1, paused),
  faster: () => run(level + 1, paused),
  zero: rewind,
  before: () => step(-1),
  after: () => step(1),
  fold: () => annals.step(-1) || inward(),
  unfold: () => annals.step(1) || outspread(),
  settle: () => annals.settle(),
  out: outward,
  bare: () => bare(!document.body.classList.contains("bare")),
  frames: () => framing.click(),
};
addEventListener("keydown", (event) => {
  const held = document.activeElement;
  const deed = deedOf(
    event,
    held === null ? null : { tag: held.tagName, type: held.getAttribute("type") ?? "" },
  );
  if (deed !== null) {
    event.preventDefault();
    DEEDS[deed]();
  }
});
document.addEventListener("click", (event) => {
  const pressed =
    event.target instanceof Element ? event.target.closest<HTMLElement>("button, summary") : null;
  if (event.detail > 0) {
    pressed?.blur();
  }
});

const summary = el("div", { class: "made" });
const tally = el("span", { class: "name" });
const roster = el("table", { class: "bodies" });
let belted = keptOf(BELTS_KEPT) === "on";
const belting = marked(
  button("Belts", "Show the belts and disks among the bodies", () => {
    belted = !belted;
    keep(BELTS_KEPT, belted ? "on" : "off");
    relist();
  }),
  "belting",
);
let entries: Listed[] = [];
let rows: HTMLTableRowElement[] = [];
let chosen = 0;
let faced = "";
const folded = new Set<string>();
const opened = new Set(keptOf(TOPICS_KEPT)?.split("|") ?? OPEN_FIRST);
const dossier = createDossier(opened, () => keep(TOPICS_KEPT, [...opened].join("|")));
const raw = el("pre", { class: "raw" });
const earlier = button("‹", "The body before in the list (↑)", () => step(-1));
const later = button("›", "The body after in the list (↓)", () => step(1));
dossier.head.append(
  earlier,
  later,
  marked(
    button("×", "Close the facts", () => tools.press("facts")),
    "closer",
  ),
);
const reach = () => {
  const row = rows[chosen];
  if (row === undefined || picker.clientHeight === 0) {
    return;
  }
  const [seen, pane] = [row.getBoundingClientRect(), picker.getBoundingClientRect()];
  if (seen.top < pane.top) {
    picker.scrollTop += seen.top - pane.top - ROW_ROOM;
  } else if (seen.bottom > pane.bottom) {
    picker.scrollTop += seen.bottom - pane.bottom + ROW_ROOM;
  }
};
const light = (place: number) => {
  chosen = place;
  earlier.disabled = place <= 0;
  later.disabled = place >= entries.length - 1;
  rows.forEach((row, at) => {
    row.classList.toggle("active", at === place);
  });
  reach();
};
const placeOf = (id: number): number => {
  const place = entries.findIndex(({ body, girdles }) => body.id === id && girdles.length === 0);
  const { parent } = system.bodies[id];
  return place < 0 && parent !== null ? placeOf(parent) : place;
};
const relist = () => {
  const { body, girdles } = entries[chosen];
  enlist();
  if (girdles.length === 0) {
    light(placeOf(space.view().focus));
    return;
  }
  const again = entries.findIndex((entry) => entry.girdles[0] === girdles[0]);
  if (again < 0) {
    show(body.id);
  } else {
    light(again);
  }
};
const fold = (body: Body, shut: boolean) => {
  if (shut) {
    folded.add(body.name);
  } else {
    folded.delete(body.name);
  }
  relist();
};
const reveal = (id: number) => {
  if (entries[placeOf(id)].body.id === id) {
    return;
  }
  let { parent } = system.bodies[id];
  while (parent !== null) {
    folded.delete(system.bodies[parent].name);
    parent = sunny(system.bodies[parent]) ? null : system.bodies[parent].parent;
  }
  enlist();
};
const unveil = () => {
  for (const tool of tools.layout() === "tall" ? STAGED : []) {
    if (tools.shows(tool)) {
      tools.press(tool);
    }
  }
};
const annals = createAnnals(
  dossier.openers,
  linesOf(keptOf(TIMELINE_KEPT)),
  (lines) => keep(TIMELINE_KEPT, lines),
  (age) => go({ age }),
  unveil,
);
document.body.append(annals.root);
const present = (told: Dossier, body: Body | null) => {
  caption.replaceChildren(el("strong", {}, told.name), el("span", { class: "kind" }, told.kind));
  annals.show(told.name, body, system, choice);
  return dossier.show(told);
};
const show = (id: number) => {
  const body = system.bodies[id];
  if (body.name !== faced) {
    reveal(id);
  }
  faced = body.name;
  light(placeOf(id));
  space.outline(id, []);
  const tell = present(dossierOf(system, body, choice.run), body);
  refresh = () => {
    const heat = heatAt(system, id, tick);
    const lamps = lampsAt(system, id, tick).slice(0, LAMPS);
    const seen = lamps.map((lamp) => lamp.seen);
    tell({ heat, lamps, shown: shownOf(body.physics, seen, heat) });
  };
  refresh();
  const hidden =
    choice.run === null
      ? []
      : ["past", ...(HELD_OUT_BODIES.includes(body.name) ? ["lost", "held"] : [])];
  write(
    raw,
    JSON.stringify(body, (key, value) => (hidden.includes(key) ? HELD_OUT : value), 1),
  );
};

const showGirdles = ({ body, girdles }: Listed) => {
  light(entries.findIndex((entry) => entry.girdles === girdles));
  space.outline(
    body.id,
    girdles.map((disk) => body.physics.disks.indexOf(disk)),
  );
  refresh = () => {};
  present(girdlesDossier(system, { body, girdles }), null);
  write(raw, JSON.stringify(girdles, null, 1));
};
const attend = ({ body, girdles }: Listed) => {
  if (girdles.length === 0) {
    space.focus(body.id);
    return;
  }
  const outer = Math.max(...girdles.map((disk) => laneOf(body, disk).outer));
  const tall = Math.max(1, stage.clientHeight / Math.max(1, stage.clientWidth));
  space.focus(body.id, GIRDLE_VIEW * tall * outer);
  showGirdles({ body, girdles });
};

const picker = el(
  "section",
  { class: "pane picker" },
  roster,
  el("div", { class: "footed" }, tally, belting),
);
const about = el(
  "section",
  { class: "pane about" },
  dossier.root,
  el("details", {}, el("summary", {}, "Description as stored"), raw),
);
required<HTMLElement>("#panel").append(picker, about);
const tight = window.matchMedia("(max-width: 1170px), (pointer: coarse) and (max-width: 1275px)");
const arrange = () => {
  const wide = tools.layout() === "wide";
  if (wide) {
    picker.prepend(summary);
    topbar.append(views, cutter, copyLink, tools.root, others);
  } else {
    topbar.append(summary);
    looks.append(views, cutter);
    copyDetails.before(copyLink);
    tools.root.append(others);
    document.body.append(tools.root);
  }
  if (wide && !tight.matches) {
    views.before(formation);
  } else {
    belting.before(formation);
  }
  gazed();
  refresh();
  reach();
};
arrange();
tight.addEventListener("change", arrange);

const depthOf = (body: Body): number =>
  body.parent === null ? 0 : 1 + depthOf(system.bodies[body.parent]);
const sparkOf = (star: Body) =>
  classOf(star.physics) === "black hole"
    ? el("span", { class: "spark hole" })
    : el("span", { class: "spark", style: `color: ${css(flameOf(star).tint)}` });
const foldOf = (body: Body) => {
  const heirs = heirsOf(system.bodies, body.id);
  if (heirs === 0) {
    return null;
  }
  const shut = folded.has(body.name);
  const title = shut
    ? `Unfold the ${heirs} that circle ${body.name} (→)`
    : `Fold what circles ${body.name} (←)`;
  const control = button(shut ? `▸ ${heirs}` : "▾", title, () => fold(body, !shut));
  control.addEventListener("click", (event) => event.stopPropagation());
  control.setAttribute("aria-expanded", String(!shut));
  control.classList.add("tuck");
  control.classList.toggle("shut", shut);
  return control;
};
const enlist = () => {
  const all = rosterOf(system.bodies);
  const strewn = all.some(({ girdles }) => girdles.length > 0);
  belting.hidden = !strewn;
  belting.classList.toggle("active", belted);
  belting.setAttribute("aria-pressed", String(belted));
  entries = openIn(all, system.bodies, folded).filter(
    ({ girdles }) => belted || girdles.length === 0,
  );
  rows = entries.map((entry) => {
    const { body, girdles } = entry;
    const deep = depthOf(body) + (girdles.length === 0 ? 0 : 1);
    const cells =
      girdles.length === 0
        ? [
            body.name,
            classOf(body.physics),
            massesOf(body.physics.mass)[0],
            `${figure(body.physics.heat)} K`,
          ]
        : [
            girdleName(girdles),
            girdleKind(girdles),
            massesOf(weightOf(girdles))[0],
            warmOf(system, body, reachOf(girdles)),
          ];
    const kind = girdles.length > 0 ? "girdle" : sunny(body) ? "sun" : "";
    const row = el(
      "tr",
      { class: kind },
      ...cells.map((text, at) =>
        el(
          "td",
          at === 0 ? { style: `padding-left: ${18 + 12 * deep}px` } : {},
          at === 0 && kind === "sun" ? sparkOf(body) : null,
          text,
          at === 0 && girdles.length === 0 ? foldOf(body) : null,
        ),
      ),
    );
    if (girdles.length === 0 && body.doomed !== undefined) {
      row.title = lostTold(body, body.doomed).join(" ");
    }
    row.addEventListener("click", () => attend(entry));
    return row;
  });
  roster.replaceChildren(...rows);
};
const filled = () => {
  const { age } = system.bodies[0].physics;
  seedField.value = String(seeded.seed);
  starField.value = choice.star === null ? "" : String(choice.star);
  ageField.value =
    choice.run !== null ? String(SOLAR_AGE) : choice.age === null ? "" : String(choice.age);
  if (choice.run === null) {
    layoutField.value = choice.layout;
  }
  ageField.disabled = choice.run !== null;
  ageSlide.disabled = choice.run !== null;
  ageLabel.title = choice.run !== null ? SOLAR_AGE_TITLE : AGE_TITLE;
  clearing.classList.toggle("needed", choice.run === null && choice.age !== null);
  topbar.classList.toggle("sun", choice.run !== null);
  solar.classList.toggle("active", choice.run !== null);
  solar.title =
    choice.run === null
      ? "Show the Solar System as the model makes it"
      : `Go back to ${namedOf(seeded)}`;
  const set =
    choice.detail > 1 ||
    (choice.run === null &&
      (choice.star !== null || choice.age !== null || choice.layout !== "process"));
  options.classList.toggle("set", set);
  tools.mark("system", "set", set);
  if (choice.run !== null) {
    runField.value = choice.run;
  }
  ageSlide.value = String(Math.log10(age / GIGAYEAR));
  write(ageRead, lived(age));
  finer.classList.toggle("active", choice.detail > 1);
  formation.disabled = false;
  const unformed = laid.risen.zones.length === 0;
  formation.classList.toggle("lacking", unformed);
  formation.title = unformed
    ? unformedTold(choice, laid.risen.unformed)
    : "Show how the planets of this system formed";
};
const settle = (kept: number | null, rescaled = false) => {
  const last = entries[chosen]?.girdles ?? [];
  const star = system.bodies[0];
  dial();
  watch();
  run(level, paused);

  filled();
  gazed();
  fly.href = `flight.html${madeFrom({ ...choice, detail: 1 })}`;

  const suns = system.bodies.filter((body) => sunny(body));
  const doomed = system.bodies.filter((body) => body.doomed !== undefined).length;
  const planets =
    system.bodies.filter((body) => !sunny(body) && sunny(system.bodies[body.parent ?? 0])).length -
    doomed;
  summary.replaceChildren(
    el(
      "div",
      {},
      `${suns
        .map(
          (body) =>
            `${body.name}, ${classOf(body.physics)} of ${massOf(body.physics.mass)} and ${figure(body.physics.heat, 4)} K`,
        )
        .join(" with ")}, ${lived(star.physics.age)} old`,
    ),
    choice.run === null
      ? ""
      : el(
          "div",
          { class: "hint" },
          `As the model makes it, run ${choice.run} (${RUN_TOLD[choice.run]}), from ${RUNS[choice.run].bodies.Earth.born} million years`,
        ),
  );
  write(
    tally,
    `${planets} planets, ${doomed === 0 ? "" : `${doomed} that will be lost, `}${system.bodies.length - suns.length - planets - doomed} moons and ${suns.reduce((sum, body) => sum + body.physics.disks.length, 0)} ${
      suns.some((body) => body.physics.disks.some((disk) => disk.gas > 0)) ? "disks" : "belts"
    }`,
  );
  enlist();
  const same =
    kept === null
      ? undefined
      : entries.find(
          ({ body, girdles }) =>
            body.id === kept &&
            girdles.some((disk) =>
              last.some(({ inner, outer }) => disk.inner < outer && disk.outer > inner),
            ),
        );
  if (same === undefined) {
    show(kept ?? star.id);
  } else if (rescaled) {
    attend(same);
  } else {
    showGirdles(same);
  }
  if (kept === null) {
    picker.scrollTop = 0;
    about.scrollTop = 0;
  }
  document.body.dataset.done = "true";
};
const alike = (next: Choice) =>
  next.run === null
    ? choice.run === null &&
      next.seed === choice.seed &&
      next.star === choice.star &&
      next.layout === choice.layout
    : choice.run !== null;
const rest = () => {
  pending = null;
  working.remove();
  stage.classList.remove("making");
  document.body.dataset.done = "true";
};
const stay = () => {
  rest();
  filled();
  gazed();
};
const build = () => {
  if (pending === null || madeFrom(pending) !== laid.from) {
    return;
  }
  const next = pending;
  rest();
  const rescaled = next.real !== choice.real;
  const held = alike(next) ? space.view() : null;
  if (held === null) {
    folded.clear();
  }
  const before = system.bodies;
  choice = next;
  system = scaled(next);
  space.dispose();
  space = createSpace(stage, system, next.real, gaze, grader);
  space.cut(cutting);
  const kept = held === null ? null : standInOf(before[held.focus], before, system.bodies);
  if (held !== null && kept !== null) {
    const left = before[held.focus];
    const near = held.camera.length() < NEAR_VIEW * Math.max(kept.radius, left.radius);
    space.resume({
      focus: kept.id,
      camera:
        rescaled || near ? held.camera.multiplyScalar(kept.radius / left.radius) : held.camera,
    });
    if (kept.name !== left.name) {
      space.focus(kept.id);
    }
  }
  if (held === null || kept === null) {
    tick = 0;
    weather = 0;
  }
  settle(kept?.id ?? null, rescaled);
};
const open = (next: Choice) => {
  seeded = next.run === null ? next : seeded;
  seedField.value = String(seeded.seed);
  if (address(next) === address(choice)) {
    orders.drop();
    cradle.clear();
    space.see(gaze);
    stay();
    return;
  }
  write(fps, "making…");
  stage.classList.add("making");
  delete document.body.dataset.done;
  const same = pending !== null && madeFrom(pending) === madeFrom(next);
  pending = next;
  if (madeFrom(next) === laid.from) {
    orders.drop();
    working.remove();
    requestAnimationFrame(() => setTimeout(build));
  } else {
    write(working, noticeOf(next));
    stage.append(working);
    if (!same) {
      cradle.clear();
    }
    formation.disabled = true;
    fresh = !alike(next);
    orders.ask(next);
  }
  gazed();
};
heard = (next, { scales }, risen) => {
  if (scales !== null) {
    laid = { from: madeFrom(next), scales, risen };
    build();
    cradle.clear();
    return;
  }
  stay();
  refused(next);
  stage.append(working);
  history.replaceState(null, "", addressed(choice));
};
const land = (shot: Shot): number | null => {
  const focus = system.bodies.find((body) => body.name === shot.focus) ?? null;
  tick = shot.tick;
  weather = shot.weather ?? 0;
  if (shot.camera !== null) {
    space.resume({
      focus: focus?.id ?? space.view().focus,
      camera: new Vector3(...shot.camera),
    });
  } else if (focus !== null) {
    space.focus(focus.id);
  }
  return focus?.id ?? null;
};
settle(land(arrival));
cradle.clear();
