import { el, write } from "./dom.ts";
import { type Dossier, type Fact, lacking, type Moment, type Part, type Topic } from "./facts.ts";
import { share } from "./figures.ts";
import { css, SHARE_TINTS } from "./palette.ts";

type Tell = (now: Moment) => void;

export interface DossierView {
  root: HTMLElement;
  head: HTMLElement;
  openers: HTMLElement;
  show(dossier: Dossier): Tell;
}

export const OPEN_FIRST = ["Climate", "Air", "Sea and ice", "Light", "Life", "Orbit"];

const linesOf = (told: string[], { mark, even }: Fact): HTMLElement[] =>
  told.map((line, at) =>
    el(
      "div",
      { class: at === 0 || even ? "main" : "note" },
      line,
      at === 0 && mark !== undefined ? el("span", { class: "mark" }, mark) : null,
    ),
  );

const paint = (item: HTMLElement, { tint }: Part): HTMLElement => {
  item.style.backgroundColor = css(SHARE_TINTS[tint]);
  return item;
};

function sharesOf(parts: Part[]): HTMLElement[] {
  const bar = el("div", { class: "shares" });
  const legend = el("div", { class: "legend" });
  for (const part of parts) {
    const told = share(part.share);
    const title = `${part.name} ${told}${part.hint === undefined ? "" : ` · ${part.hint}`}`;
    const piece = paint(el("i", { title }), part);
    piece.style.flexGrow = String(part.share);
    bar.append(piece);
    legend.append(el("span", { title }, paint(el("i"), part), `${part.name} `, el("b", {}, told)));
  }
  return parts.length > 1 ? [bar, legend] : [legend];
}

function rowOf(fact: Fact, live: Tell[]): HTMLElement {
  const value = el("dd");
  const { told, parts } = fact;
  if (typeof told === "function") {
    let before = "";
    live.push((now) => {
      const lines = told(now);
      const text = lines.join("\n");
      if (text !== before) {
        before = text;
        value.replaceChildren(...linesOf(lines, fact));
      }
    });
  } else {
    value.append(...(parts === undefined ? [] : sharesOf(parts)), ...linesOf(told, fact));
  }
  return el("div", { class: "fact" }, el("dt", {}, fact.name), value);
}

export function createDossier(opened: Set<string>, turned: () => void): DossierView {
  const name = el("h3");
  const kind = el("div", { class: "kind" });
  const head = el("header", { class: "who" }, el("div", {}, name, kind));
  const tiles = el("div", { class: "tiles" });
  const openers = el("div", { class: "openers" });
  const topics = el("div", { class: "topics" });

  const topicOf = (
    { name: title, short, facts }: Topic,
    { foldable, topics: all }: Dossier,
    live: Tell[],
  ) => {
    const some = facts.filter((fact) => !lacking(fact));
    const none = facts.filter(lacking).map((fact) => fact.name.toLowerCase());
    if (some.length === 0) {
      return el(
        "div",
        { class: "topic" },
        el("span", {}, title),
        el("span", { class: "short" }, "none"),
      );
    }
    const item = el(
      "details",
      { class: "topic" },
      el("summary", {}, el("span", {}, title), el("span", { class: "short" }, short)),
      el(
        "dl",
        {},
        ...some.map((fact) => rowOf(fact, live)),
        none.length === 0 ? null : el("div", { class: "none" }, `None: ${none.join(", ")}`),
      ),
    );
    item.open = foldable ? opened.has(title) : all.length === 1;
    if (foldable) {
      item.addEventListener("toggle", () => {
        if (item.open === opened.has(title) || !item.isConnected) {
          return;
        }
        if (item.open) {
          opened.add(title);
        } else {
          opened.delete(title);
        }
        turned();
      });
    }
    return item;
  };

  return {
    root: el("section", { class: "dossier" }, head, tiles, openers, topics),
    head,
    openers,
    show(dossier) {
      const live: Tell[] = [];
      write(name, dossier.name);
      write(kind, dossier.kind);
      tiles.replaceChildren(
        ...dossier.tiles.map((tile) =>
          el(
            "div",
            { class: "tile", title: `${tile.name}: ${tile.main}${tile.note && ` · ${tile.note}`}` },
            el("div", { class: "note" }, tile.name),
            el("div", { class: "main" }, tile.main),
            tile.note === "" ? null : el("div", { class: "note" }, tile.note),
          ),
        ),
      );
      topics.replaceChildren(...dossier.topics.map((topic) => topicOf(topic, dossier, live)));
      return (now) => {
        for (const tell of live) {
          tell(now);
        }
      };
    },
  };
}
