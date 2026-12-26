export type Deed =
  | "pace"
  | "slower"
  | "faster"
  | "zero"
  | "before"
  | "after"
  | "fold"
  | "unfold"
  | "settle"
  | "out"
  | "bare"
  | "frames";

const DEEDS: Record<string, Deed> = {
  Space: "pace",
  Comma: "slower",
  Period: "faster",
  Digit0: "zero",
  ArrowUp: "before",
  ArrowDown: "after",
  ArrowLeft: "fold",
  ArrowRight: "unfold",
  Enter: "settle",
  Escape: "out",
  KeyH: "bare",
  KeyF: "frames",
};

export const KEYS_TOLD: [keys: string, told: string][] = [
  ["Space", "stop time or let it run"],
  [", .", "time slower and faster"],
  ["0", "the clock back to zero"],
  ["↑ ↓", "the body before or after in the list"],
  ["← →", "fold what circles the body, unfold it; on a chart, step along it"],
  ["Enter", "set the age picked on the chart"],
  ["Esc", "the body it circles"],
  ["H", "hide the controls or show them"],
  ["F", "write the frames a second or not"],
];

export interface Pressed {
  code: string;
  ctrlKey: boolean;
  altKey: boolean;
  metaKey: boolean;
}

export function deedOf(pressed: Pressed, held: { tag: string; type: string } | null): Deed | null {
  const deed = DEEDS[pressed.code] ?? null;
  if (deed === null || pressed.ctrlKey || pressed.altKey || pressed.metaKey) {
    return null;
  }
  const sliding = held?.tag === "INPUT" && held.type === "range";
  if (sliding) {
    return pressed.code.startsWith("Arrow") ? null : deed;
  }
  const typing = held !== null && ["INPUT", "SELECT", "TEXTAREA"].includes(held.tag);
  const pressing = held !== null && ["BUTTON", "A", "SUMMARY"].includes(held.tag);
  return (typing && deed !== "out") || (pressing && (deed === "pace" || deed === "settle"))
    ? null
    : deed;
}
