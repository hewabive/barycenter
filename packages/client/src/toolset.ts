export const TOOLS = ["system", "bodies", "facts", "time", "camera"] as const;

export type Tool = (typeof TOOLS)[number];

export type Layout = "wide" | "side" | "tall";

export const SHEETS: readonly Tool[] = ["system", "bodies"];
const CARDS: readonly Tool[] = ["time", "camera"];
const PASSING: readonly Tool[] = ["system", "facts"];
const WIDE_FIRST: readonly Tool[] = ["bodies", "facts", "time", "camera"];

export function pressed(open: ReadonlySet<Tool>, tool: Tool, layout: Layout): Set<Tool> {
  const next = new Set(open);
  if (layout === "wide" || tool === "facts") {
    if (!next.delete(tool)) {
      next.add(tool);
    }
    return next;
  }
  const covers = open.has("facts") && (layout === "tall" || SHEETS.includes(tool));
  if (covers) {
    next.delete("facts");
  } else if (next.delete(tool)) {
    return next;
  }
  for (const other of SHEETS.includes(tool) ? SHEETS : CARDS) {
    next.delete(other);
  }
  return next.add(tool);
}

export function toolsTold(open: ReadonlySet<Tool>, layout: Layout): string {
  return TOOLS.filter(
    (tool) => open.has(tool) && (layout === "wide" || !PASSING.includes(tool)),
  ).join(" ");
}

export function toolsKept(told: string | null, layout: Layout): Set<Tool> {
  if (told === null) {
    return new Set(layout === "wide" ? WIDE_FIRST : []);
  }
  const names = told.split(" ");
  return new Set(TOOLS.filter((tool) => names.includes(tool)));
}
