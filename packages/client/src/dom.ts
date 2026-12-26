export const SVG = "http://www.w3.org/2000/svg";

type Child = Node | string | null;

export function el<Tag extends keyof HTMLElementTagNameMap>(
  tag: Tag,
  attributes: Record<string, string> = {},
  ...children: Child[]
): HTMLElementTagNameMap[Tag] {
  const element = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, value);
  }
  for (const child of children) {
    if (child !== null) {
      element.append(child);
    }
  }
  return element;
}

export function button(label: Child, title: string, onClick: () => void): HTMLButtonElement {
  const element = el("button", { type: "button", title }, label);
  element.addEventListener("click", onClick);
  return element;
}

export function drawing(name: string, drawn: string): SVGSVGElement {
  const frame = document.createElementNS(SVG, "svg");
  frame.setAttribute("viewBox", "0 0 24 24");
  frame.setAttribute("class", name);
  const path = document.createElementNS(SVG, "path");
  path.setAttribute("d", drawn);
  frame.append(path);
  return frame;
}

export function dismissible(root: HTMLElement, state: string): void {
  document.addEventListener(
    "pointerdown",
    (event) => {
      const inside = event.target instanceof Node && root.contains(event.target);
      if (!inside && root.classList.contains(state)) {
        root.classList.remove(state);
        event.stopPropagation();
      }
    },
    { capture: true },
  );
}

export function write(target: HTMLElement, text: string): void {
  if (target.textContent !== text) {
    target.textContent = text;
  }
}

export function amount(value: number, digits = 1): string {
  return value.toFixed(digits);
}

export function percent(value: number): string {
  return `${Math.round(value * 100)}%`;
}

export function required<Type extends Element>(selector: string): Type {
  const element = document.querySelector<Type>(selector);
  if (element === null) {
    throw new Error(`Missing element ${selector}`);
  }
  return element;
}
