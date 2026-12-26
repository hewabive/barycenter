import { el, write } from "./dom.ts";
import { icon } from "./icons.ts";
import { type Layout, pressed, TOOLS, type Tool, toolsKept, toolsTold } from "./toolset.ts";

const TALL = "(max-width: 820px) and (orientation: portrait)";
const COMPACT =
  "(max-width: 1020px), (max-height: 520px), (pointer: coarse) and (max-width: 1170px)";

interface Leaving extends EventTarget {
  destroy(): void;
}

const { CloseWatcher: Watcher } = window as { CloseWatcher?: new () => Leaving };

const TOLD: Record<Tool, [name: string, title: string]> = {
  system: ["System", "Make a system: its seed, its star and its age"],
  bodies: ["Bodies", "The list of the bodies"],
  facts: ["Facts", "What is known of the body in focus"],
  time: ["Time", "The clock and the speed of time"],
  camera: ["Camera", "How the scene is drawn: exposure, lens, names, orbits and graphics"],
};

export interface Tools {
  root: HTMLElement;
  layout(): Layout;
  shows(tool: Tool): boolean;
  press(tool: Tool): void;
  name(tool: Tool, text: string): void;
  mark(tool: Tool, state: string, on: boolean): void;
}

export interface ToolsKept {
  read(compact: boolean): string | null;
  write(compact: boolean, told: string): void;
}

export function createTools(
  kept: ToolsKept,
  arrange: (layout: Layout) => void,
  turned: (tool: Tool) => void,
  back: () => void,
): Tools {
  const [tall, compact] = [matchMedia(TALL), matchMedia(COMPACT)];
  const layoutNow = (): Layout => (tall.matches ? "tall" : compact.matches ? "side" : "wide");
  let layout = layoutNow();
  let open = toolsKept(kept.read(layout !== "wide"), layout);
  let leaving: Leaving | null = null;

  const buttons = new Map(
    TOOLS.map((tool) => {
      const [name, title] = TOLD[tool];
      const control = el(
        "button",
        { type: "button", class: "tool", "data-tool": tool, title },
        icon(tool),
        el("span", {}, name),
      );
      control.addEventListener("click", () => press(tool));
      return [tool, control];
    }),
  );
  const show = () => {
    document.body.dataset.layout = layout;
    document.body.dataset.open = [...open].join(" ");
    const covered = layout !== "wide" && open.has("facts");
    for (const [tool, control] of buttons) {
      const seen = open.has(tool) && !(covered && (tool === "system" || tool === "bodies"));
      control.classList.toggle("active", seen);
      control.setAttribute("aria-pressed", String(seen));
    }
    if (!covered) {
      leaving?.destroy();
      leaving = null;
    } else if (leaving === null && Watcher !== undefined) {
      leaving = new Watcher();
      leaving.addEventListener("close", () => {
        leaving = null;
        back();
        show();
      });
    }
  };
  const press = (tool: Tool) => {
    open = pressed(open, tool, layout);
    kept.write(layout !== "wide", toolsTold(open, layout));
    show();
    turned(tool);
  };
  const lay = () => {
    const before = layout;
    layout = layoutNow();
    if (layout === before) {
      return;
    }
    if ((layout === "wide") !== (before === "wide")) {
      open = toolsKept(kept.read(layout !== "wide"), layout);
    }
    show();
    arrange(layout);
  };
  tall.addEventListener("change", lay);
  compact.addEventListener("change", lay);
  show();

  return {
    root: el("nav", { id: "tools" }, ...buttons.values()),
    layout: () => layout,
    shows: (tool) => open.has(tool),
    press,
    name(tool, text) {
      const label = buttons.get(tool)?.querySelector("span");
      if (label != null) {
        write(label, text);
      }
    },
    mark(tool, state, on) {
      buttons.get(tool)?.classList.toggle(state, on);
    },
  };
}
