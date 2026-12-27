import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  type GatheringRecord,
  RUNS,
  SUN_MASS,
} from "@barycenter/nature";
import { legendOf } from "./charts.ts";
import { button, el, write } from "./dom.ts";
import { counted, figure, lived } from "./figures.ts";
import { css, SHARE_TINTS, type Tinted } from "./palette.ts";
import {
  type Dot,
  dotsAt,
  type Make,
  type Names,
  type Story,
  standingOf,
  storyOf,
  talliedAt,
  timeAt,
} from "./rising.ts";

export interface Cradle {
  show(zones: GatheringRecord[], title: string, lacking: string, names?: Names): void;
  clear(): void;
  close(): void;
  shown(): boolean;
}

const RUN = 5;
const TINTS: Record<Make, Tinted> = { solid: "nitrogen", wrapped: "water", gas: "ammonia" };
const MAKES: [Make, string][] = [
  ["solid", "Rock and ice"],
  ["wrapped", "With an envelope of gas"],
  ["gas", "Mostly gas"],
];
const WEIGHTS: [string, number][] = [
  ["Ceres", 0.000157],
  ...(["Moon", "Mars", "Earth", "Neptune", "Jupiter"] as const).map((name): [string, number] => [
    name,
    RUNS.R0.bodies[name].earths,
  ]),
];
const INK = { text: "#dfe5ee", muted: "#8c96a8", line: "#2a3142", ground: "#10141c" };
const GAS = "rgb(63 167 255 / 9%)";
const FONT = "11px system-ui, sans-serif";
const FOOT = 18;
const GUTTER = 50;
const DOT = { least: 2, scale: 4.2, power: 0.19, most: 17 };

const widthOf = (mass: number) =>
  Math.min(DOT.most, Math.max(DOT.least, DOT.scale * (mass / EARTH_MASS) ** DOT.power));

export function createCradle(stage: HTMLElement, turned: (on: boolean) => void): Cradle {
  let zones: GatheringRecord[] = [];
  let picked: number | null = null;
  let names: Names = null;
  let story: Story | null = null;
  let share = 0;
  let running = false;
  let last = 0;
  let asked = 0;

  const canvas = el("canvas", { class: "nursery", role: "img" });
  const pen = canvas.getContext("2d");
  const title = el("span", { class: "naming" });
  const time = el("span");
  const tally = el("span", { class: "tally" });
  const reason = el("p", { class: "reason" });
  const picks = el("select", {
    class: "round",
    title: "The star whose planets are shown, or the pair they circle together",
    "aria-label": "Star",
  });
  const slide = el("input", {
    type: "range",
    min: "0",
    max: "1",
    step: "0.001",
    title: "The age of the system, by its logarithm; the gas ends at the mark",
  });
  const play = button("❚❚", "Stop or run the forming of the system", () => {
    if (running) {
      running = false;
    } else {
      share = share >= 1 ? 0 : share;
      start();
    }
    draw();
  });
  play.classList.add("play");
  const shut = button("×", "Close", () => close());
  const root = el(
    "section",
    { class: "cradle", "aria-label": "How the system formed" },
    el("header", {}, title, picks, shut),
    reason,
    canvas,
    el("div", { class: "course" }, play, el("span", { class: "slide" }, slide)),
    el("div", { class: "standing" }, time, tally),
    legendOf(MAKES.map(([make, name]) => [name, TINTS[make]])),
  );

  const close = () => {
    running = false;
    if (root.isConnected) {
      root.remove();
      turned(false);
    }
  };
  const paint = (shown: Story) => {
    const { zone, orbits, masses } = shown;
    const [width, height] = [canvas.clientWidth, canvas.clientHeight];
    const ratio = devicePixelRatio;
    if (pen === null || width === 0) {
      return;
    }
    if (
      canvas.width !== Math.round(width * ratio) ||
      canvas.height !== Math.round(height * ratio)
    ) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
    }
    const floor = height - FOOT;
    const along = (value: number, [low, high]: [number, number]) =>
      Math.log(value / low) / Math.log(high / low);
    const across = (orbit: number) =>
      GUTTER + along(Math.max(orbit, orbits[0] / 10), orbits) * (width - GUTTER);
    const up = (mass: number) => floor - along(mass, masses) * floor;
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    pen.clearRect(0, 0, width, height);
    pen.font = FONT;
    if (timeAt(shown, share) < zone.end) {
      const inner = across(zone.inner);
      pen.fillStyle = GAS;
      pen.fillRect(inner, 0, Math.min(width, across(Math.min(zone.rim, orbits[1]))) - inner, floor);
    }
    pen.lineWidth = 1;
    pen.strokeStyle = INK.line;
    pen.fillStyle = INK.muted;
    pen.textAlign = "left";
    for (const [name, weight] of WEIGHTS) {
      const level = Math.round(up(weight * EARTH_MASS)) + 0.5;
      if (level > 12 && level < floor - 4) {
        pen.beginPath();
        pen.moveTo(GUTTER, level);
        pen.lineTo(width, level);
        pen.stroke();
        pen.fillText(name, 0, level + 4);
      }
    }
    pen.textAlign = "center";
    const [least, most] = orbits.map((orbit) => Math.log10(orbit / ASTRONOMICAL_UNIT));
    for (let power = Math.ceil(least); power <= most; power++) {
      const place = Math.round(across(10 ** power * ASTRONOMICAL_UNIT)) + 0.5;
      pen.beginPath();
      pen.moveTo(place, floor);
      pen.lineTo(place, floor + 4);
      pen.stroke();
      if (place > GUTTER && place < width - 24) {
        pen.fillText(`${10 ** power} AU`, place, height - 3);
      }
    }
    pen.beginPath();
    pen.moveTo(GUTTER, floor + 0.5);
    pen.lineTo(width, floor + 0.5);
    pen.stroke();
    pen.save();
    pen.beginPath();
    pen.rect(GUTTER, 0, width - GUTTER, floor);
    pen.clip();
    const seatOf = ({ orbit, mass, going, left }: Dot): [number, number] => {
      const flown = going === "thrown" ? 1 - left : 0;
      const fallen = going === "fell" ? 1 - left : 0;
      return [
        across(orbit) + flown * 0.35 * width - fallen * (across(orbit) - GUTTER),
        up(mass) - flown * 0.25 * floor,
      ];
    };
    const dots = dotsAt(shown, share).sort((one, two) => two.mass - one.mass);
    for (const dot of dots) {
      const [x, y] = seatOf(dot);
      const size = widthOf(dot.mass);
      const tint = css(SHARE_TINTS[TINTS[dot.make]]);
      pen.globalAlpha = dot.left;
      pen.strokeStyle = tint;
      if (dot.stretch > 0.02 && dot.going === null) {
        pen.beginPath();
        pen.moveTo(across(dot.orbit * (1 - dot.stretch)), y);
        pen.lineTo(across(dot.orbit * (1 + dot.stretch)), y);
        pen.stroke();
      }
      pen.beginPath();
      pen.arc(x, y, size, 0, 2 * Math.PI);
      pen.fillStyle = tint;
      pen.fill();
      pen.strokeStyle = INK.ground;
      pen.stroke();
    }
    pen.restore();
    if (share < 1) {
      return;
    }
    const taken: [number, number, number][] = [];
    pen.fillStyle = INK.text;
    for (const dot of dots) {
      if (dot.name === null) {
        continue;
      }
      const [x, y] = seatOf(dot);
      const half = pen.measureText(dot.name).width / 2;
      const middle = Math.min(width - half - 2, Math.max(GUTTER + half + 2, x));
      const size = widthOf(dot.mass);
      const free = [y - size - 5, y + size + 13].find(
        (level) =>
          level > 10 &&
          level < floor - 2 &&
          taken.every(
            ([at, line, wide]) =>
              Math.abs(at - middle) > wide + half + 4 || Math.abs(line - level) > 12,
          ),
      );
      if (free !== undefined) {
        pen.fillText(dot.name, middle, free);
        taken.push([middle, free, half]);
      }
    }
  };
  const draw = () => {
    if (story === null) {
      return;
    }
    paint(story);
    const now = timeAt(story, share);
    const { bodies, joined, thrown, fell, lost, forming } = talliedAt(story, share);
    const gassy = now < story.zone.end;
    write(time, `${lived(now)}, ${gassy ? "gas in the disk" : "the gas is gone"}`);
    write(
      tally,
      [
        counted(bodies, "body", "bodies"),
        forming > 0 ? `${forming} still forming` : "",
        joined > 0 ? `${joined} merged` : "",
        thrown > 0 ? `${thrown} thrown out` : "",
        fell > 0 ? `${fell} fell in` : "",
        lost > 0 ? `${lost} gone by now` : "",
      ]
        .filter((part) => part !== "")
        .join(" · "),
    );
    slide.value = String(share);
    write(play, running ? "❚❚" : "▶");
  };
  const step = (now: number) => {
    asked = 0;
    const elapsed = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (!running) {
      return;
    }
    if (share < 1) {
      share = Math.min(1, share + elapsed / RUN);
    } else {
      running = false;
    }
    draw();
    begin();
  };
  const begin = () => {
    if (asked === 0 && running) {
      asked = requestAnimationFrame(step);
    }
  };
  const start = () => {
    running = true;
    last = performance.now();
    begin();
  };
  const choose = (at: number) => {
    story = storyOf(zones[at], names);
    root.style.setProperty("--gasless", String(story.gasless));
    picks.value = String(at);
    draw();
  };
  const list = () => {
    picks.replaceChildren(
      ...zones.map(({ stars }, at) =>
        el(
          "option",
          { value: String(at) },
          `Round ${stars.map((mass) => figure(mass / SUN_MASS)).join(" + ")} suns`,
        ),
      ),
    );
    const held = zones.map(
      (zone) => zone.bodies.filter((body) => standingOf(body, zone, names) !== "gone").length,
    );
    const largest = held.indexOf(Math.max(...held));
    choose(picked !== null && picked < zones.length ? picked : largest);
  };
  picks.addEventListener("change", () => {
    picked = Number(picks.value);
    choose(picked);
  });
  slide.addEventListener("input", () => {
    running = false;
    share = Number(slide.value);
    draw();
  });
  new ResizeObserver(() => draw()).observe(canvas);

  return {
    show(next, name, lacking, known = null) {
      const fresh = !root.isConnected || zones.length === 0;
      zones = next;
      names = known;
      write(title, name);
      write(reason, lacking);
      root.classList.toggle("unformed", next.length === 0);
      shut.hidden = known === null;
      picks.hidden = next.length < 2;
      if (!root.isConnected) {
        stage.append(root);
        turned(true);
      }
      if (next.length === 0) {
        return;
      }
      list();
      if (fresh) {
        share = 0;
        start();
        draw();
      }
    },
    clear() {
      zones = [];
      names = null;
      story = null;
      picked = null;
      close();
    },
    close,
    shown: () => root.isConnected,
  };
}
