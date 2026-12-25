import { button, el, write } from "./dom.ts";

export const WARPS = [1, 10, 100, 1e3, 1e4, 1e5, 1e6, 1e7];

const WEATHER_SPAN = 72;
const WEATHER_MOST = 16;

export const weatherPace = (pace: number) => Math.min(pace / WEATHER_SPAN, WEATHER_MOST);

export interface Warp {
  line: HTMLElement;
  show(level: number, paused: boolean): void;
}

export function createWarp(
  told: () => string[],
  toggle: () => void,
  pick: (rung: number) => void,
): Warp {
  const pause = button("", "Stop or start time (Space)", toggle);
  pause.classList.add("pause");
  const rungs = told().map((_, rung) => {
    const control = button("", "", () => pick(rung));
    control.classList.add("rung");
    return control;
  });
  return {
    line: el("div", { class: "warp" }, pause, ...rungs),
    show(level, paused) {
      write(pause, paused ? "▶" : "❚❚");
      pause.classList.toggle("active", paused);
      pause.setAttribute("aria-label", paused ? "Start time" : "Stop time");
      const titles = told();
      rungs.forEach((control, rung) => {
        control.classList.toggle("lit", rung <= level);
        control.title = titles[rung];
        control.setAttribute("aria-label", titles[rung]);
      });
    },
  };
}
