import { type PerspectiveCamera, Vector3 } from "three";
import type { Cutaway, Note } from "./cutaway.ts";
import { el } from "./dom.ts";

const NOTE_GAP = 4;
const NOTE_WIDE = 230;
const NOTE_CLEAR = 28;
const NOTE_EDGE = 12;
const SMALLEST = 70;
const ROOM_LEAST = 0.2;
const ROOM_MOST = 0.4;

interface Placed {
  note: Note;
  x: number;
  y: number;
}

export interface Notes {
  show(
    notes: Note[],
    cutaway: Cutaway | null,
    camera: PerspectiveCamera,
    middle: Vector3,
    girth: number,
    size: { width: number; height: number },
  ): void;
  hide(): void;
  dispose(): void;
}

const SVG = "http://www.w3.org/2000/svg";

export function roomFor(width: number, height: number): number {
  const narrow = width < 2 * NOTE_WIDE + 2 * NOTE_EDGE;
  const wide = narrow ? NOTE_WIDE / 2 : NOTE_WIDE;
  const least = ROOM_LEAST * Math.min(width, height);
  return Math.max(least, Math.min(ROOM_MOST * height, width / 2 - wide - NOTE_CLEAR - NOTE_EDGE));
}

export function createNotes(root: HTMLElement): Notes {
  const box = el("div", { class: "cut-notes" });
  const sketch = document.createElementNS(SVG, "svg");
  box.append(sketch);
  root.append(box);
  let shown: Note[] = [];
  let cards: HTMLElement[] = [];
  let heights: number[] = [];
  let measured = "";
  let leads: SVGPolylineElement[] = [];
  let dots: SVGCircleElement[] = [];
  const point = new Vector3();
  const seat = new Vector3();
  const build = (notes: Note[]) => {
    shown = notes;
    measured = "";
    for (const card of cards) {
      card.remove();
    }
    sketch.replaceChildren();
    cards = notes.map((note) => {
      const card = el(
        "div",
        { class: "cut-note" },
        el("strong", {}, note.title),
        ...note.detail.map((line) => el("span", {}, line)),
      );
      card.style.borderLeftColor = note.tint;
      box.append(card);
      return card;
    });
    leads = notes.map(() => {
      const lead = document.createElementNS(SVG, "polyline");
      sketch.append(lead);
      return lead;
    });
    dots = notes.map(() => {
      const dot = document.createElementNS(SVG, "circle");
      dot.setAttribute("r", "2.5");
      sketch.append(dot);
      return dot;
    });
  };
  const screen = (camera: PerspectiveCamera, at: Vector3, width: number, height: number) => {
    seat.copy(at).project(camera);
    return { x: (seat.x * 0.5 + 0.5) * width, y: (0.5 - seat.y * 0.5) * height, ahead: seat.z < 1 };
  };
  return {
    show(notes, cutaway, camera, middle, girth, { width, height }) {
      if (notes !== shown) {
        build(notes);
      }
      const centre = screen(camera, middle, width, height);
      const half = Math.tan((camera.fov * Math.PI) / 360);
      const disc =
        (girth / Math.max(middle.distanceTo(camera.position), 1e-9) / half) * (height / 2);
      if (!centre.ahead || disc < SMALLEST) {
        box.style.display = "none";
        return;
      }
      box.style.display = "";
      const narrow = width < 2 * NOTE_WIDE + 2 * NOTE_EDGE;
      box.classList.toggle("narrow", narrow);
      const wide = narrow ? NOTE_WIDE / 2 : NOTE_WIDE;
      if (measured !== `${narrow}`) {
        for (const card of cards) {
          card.style.display = "";
          card.style.maxWidth = `${wide}px`;
        }
        heights = cards.map((card) => card.offsetHeight);
        measured = `${narrow}`;
      }
      const sides = [1, -1].map((side) => {
        const at =
          cutaway === null
            ? centre
            : screen(camera, cutaway.anchor(0.7, side, point), width, height);
        return { side, x: at.x };
      });
      const [right, left] = sides[0].x >= sides[1].x ? sides : [sides[1], sides[0]];
      const roomRight = width - NOTE_EDGE - (centre.x + disc + NOTE_CLEAR);
      const roomLeft = centre.x - disc - NOTE_CLEAR - NOTE_EDGE;
      const onRight = roomRight >= wide || roomRight >= roomLeft;
      const face = onRight ? right.side : left.side;
      const column = onRight
        ? Math.min(centre.x + disc + NOTE_CLEAR, width - NOTE_EDGE - wide)
        : Math.max(centre.x - disc - NOTE_CLEAR, NOTE_EDGE + wide);
      const placed: Placed[] = shown
        .map((note) => {
          const at =
            cutaway === null
              ? centre
              : screen(camera, cutaway.anchor(note.reach, face, point), width, height);
          return { note, x: at.x, y: at.y, ahead: at.ahead };
        })
        .filter(({ ahead, x, y }) => ahead && x >= 0 && x <= width && y >= 0 && y <= height)
        .sort((one, two) => one.y - two.y);
      const tall = placed.map(({ note }) => heights[shown.indexOf(note)] ?? 0);
      const rows = placed.map(({ y }) => y);
      for (let index = 1; index < rows.length; index++) {
        rows[index] = Math.max(
          rows[index],
          rows[index - 1] + (tall[index - 1] + tall[index]) / 2 + NOTE_GAP,
        );
      }
      const last = rows.length - 1;
      const over = (rows[last] ?? 0) + (tall[last] ?? 0) / 2 + NOTE_EDGE - height;
      const lift = Math.max(0, Math.min(over, (rows[0] ?? 0) - (tall[0] ?? 0) / 2 - NOTE_EDGE));
      shown.forEach((_, index) => {
        cards[index].style.display = "none";
        leads[index].style.display = "none";
        dots[index].style.display = "none";
      });
      placed.forEach(({ note, x, y }, order) => {
        const index = shown.indexOf(note);
        const row = rows[order] - lift;
        const top = row - tall[order] / 2;
        const card = cards[index];
        card.style.display = "";
        card.style.transform = onRight
          ? `translate(${column.toFixed(1)}px, ${top.toFixed(1)}px)`
          : `translate(calc(${column.toFixed(1)}px - 100%), ${top.toFixed(1)}px)`;
        const bend = column + (onRight ? -10 : 10);
        leads[index].style.display = "";
        leads[index].setAttribute(
          "points",
          `${x.toFixed(1)},${y.toFixed(1)} ${bend.toFixed(1)},${row.toFixed(1)} ${(column + (onRight ? -2 : 2)).toFixed(1)},${row.toFixed(1)}`,
        );
        dots[index].style.display = "";
        dots[index].setAttribute("cx", x.toFixed(1));
        dots[index].setAttribute("cy", y.toFixed(1));
      });
    },
    hide() {
      box.style.display = "none";
    },
    dispose() {
      box.remove();
    },
  };
}
