import { relative } from "node:path";
import type { TestEvent } from "node:test/reporters";

const SPENT = /^(?:spent|loaded in) (\d+\.\d) s: test\/([\w-]+)\.test\.ts$/gm;
const SECOND = 1000;
const LOADED_LEAST = 1;

export function spentIn(log: string): Map<string, number> {
  const spent = new Map<string, number>();
  for (const [, seconds, file] of log.matchAll(SPENT)) {
    spent.set(file, (spent.get(file) ?? 0) + Number(seconds));
  }
  return spent;
}

export function spentWith(spent: Map<string, number>, event: TestEvent): void {
  if ((event.type === "test:pass" || event.type === "test:fail") && event.data.nesting === 0) {
    const file = relative(process.cwd(), event.data.file ?? "");
    spent.set(file, (spent.get(file) ?? 0) + event.data.details.duration_ms / SECOND);
  }
}

export function loadedLines(loaded: ReadonlyMap<string, number>): string {
  return [...loaded]
    .filter(([, seconds]) => seconds >= LOADED_LEAST)
    .map(([file, seconds]) => `loaded in ${seconds.toFixed(1)} s: ${file}\n`)
    .join("");
}

export function spentLines(spent: ReadonlyMap<string, number>): string {
  return [...spent].map(([file, seconds]) => `spent ${seconds.toFixed(1)} s: ${file}\n`).join("");
}
