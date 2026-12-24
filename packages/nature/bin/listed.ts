import { CONTRACTING_HEAT } from "../src/physics.ts";

const WIDE = 100;
export const HOTTEST = CONTRACTING_HEAT;
export const FINE = 3.6e-3;

export function coded(heat: number): number {
  return Math.round(Math.log(HOTTEST / heat) / FINE) || 0;
}

export function listed(name: string, values: number[], room: number): string {
  const indent = " ".repeat(room);
  const line = `${indent}${name}[${values.join(", ")}],`;
  if (line.length <= WIDE) {
    return line;
  }
  const lines: string[] = [];
  for (const value of values) {
    const last = lines.at(-1);
    if (last === undefined || `${last} ${value},`.length > WIDE) {
      lines.push(`${indent}  ${value},`);
    } else {
      lines[lines.length - 1] = `${last} ${value},`;
    }
  }
  return `${indent}${name}[\n${lines.join("\n")}\n${indent}],`;
}
