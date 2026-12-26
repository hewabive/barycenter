import { SVG } from "./dom.ts";

const DRAWN = {
  system:
    "M12 9.5a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5M7.6 9.3C3.8 12.6 1.7 16.2 3.1 17.9C5 20.2 10.8 17.6 15.5 13.7S22.4 5.5 20.7 4.2C19.3 3 16.2 4 12.9 6",
  bodies: "M4 5h16M6.5 5v14H10M6.5 12H10M13 12h7M13 19h7",
  facts: "M12 3a9 9 0 1 1 0 18a9 9 0 1 1 0-18M12 11v5.5M12 7.5v.1",
  time: "M12 3a9 9 0 1 1 0 18a9 9 0 1 1 0-18M12 7v5l3.5 2.5",
  camera:
    "M4 8h3.5L9.2 5.5h5.6L16.5 8H20a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1M12 9.8a3.4 3.4 0 1 1 0 6.8a3.4 3.4 0 1 1 0-6.8",
  tuning:
    "M4 7h8M17 7h3M4 17h3M12 17h8M14.5 4.5a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5M9.5 14.5a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5",
  more: "M4 6.5h16M4 12h16M4 17.5h16",
};

export type Icon = keyof typeof DRAWN;

export function icon(name: Icon): SVGSVGElement {
  const root = document.createElementNS(SVG, "svg");
  root.setAttribute("viewBox", "0 0 24 24");
  root.setAttribute("class", "icon");
  root.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(SVG, "path");
  path.setAttribute("d", DRAWN[name]);
  root.append(path);
  return root;
}
