import { el } from "./dom.ts";

export interface Card {
  frame: HTMLElement;
  fold(closed: boolean): void;
}

export const card = (name: string, title: string, ...inside: (Node | null)[]): Card => {
  const head = el("button", { class: "fold", type: "button" }, title);
  const frame = el(
    "section",
    { class: `card ${name}` },
    head,
    el("div", { class: "inside" }, ...inside),
  );
  head.addEventListener("click", () => frame.classList.toggle("folded"));
  return { frame, fold: (closed) => frame.classList.toggle("folded", closed) };
};
export const cell = () => el("td", {}, "");
export const line = (name: string, ...values: HTMLElement[]) =>
  el("tr", {}, el("td", {}, name), ...values);
export const choice = (
  title: string,
  options: [value: string, label: string][],
  onPick: (value: string) => void,
) => {
  const field = el(
    "select",
    { title },
    ...options.map(([value, label]) => el("option", { value }, label)),
  );
  field.addEventListener("change", () => {
    onPick(field.value);
    field.blur();
  });
  return field;
};
