export const FEW = 3;

export const whereEmpty = (few: number, least: number): "near" | "out" =>
  few < least ? "out" : "near";
