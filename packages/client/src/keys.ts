export type Deed = "pace" | "slower" | "faster" | "zero" | "before" | "after" | "out" | "bare";

const DEEDS: Record<string, Deed> = {
  Space: "pace",
  Comma: "slower",
  Period: "faster",
  Digit0: "zero",
  ArrowLeft: "before",
  ArrowUp: "before",
  ArrowRight: "after",
  ArrowDown: "after",
  Escape: "out",
  KeyH: "bare",
};

export const KEYS_TOLD: [keys: string, told: string][] = [
  ["Space", "stop time or let it run"],
  [", .", "time slower and faster"],
  ["0", "the clock back to zero"],
  ["← →", "the body before or after in the list"],
  ["Esc", "the body it circles"],
  ["H", "hide the controls or show them"],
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
  return (typing && deed !== "out") || (pressing && deed === "pace") ? null : deed;
}
