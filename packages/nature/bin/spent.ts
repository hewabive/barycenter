import { relative } from "node:path";
import type { TestEvent } from "node:test/reporters";

const SPENT = /^spent (\d+\.\d) s: test\/([\w-]+)\.test\.ts$/gm;
const SECOND = 1000;

export function spentIn(log: string): Map<string, number> {
  return new Map([...log.matchAll(SPENT)].map(([, seconds, file]) => [file, Number(seconds)]));
}

export function spentWith(spent: Map<string, number>, event: TestEvent): void {
  if ((event.type === "test:pass" || event.type === "test:fail") && event.data.nesting === 0) {
    const file = relative(process.cwd(), event.data.file ?? "");
    spent.set(file, (spent.get(file) ?? 0) + event.data.details.duration_ms / SECOND);
  }
}

export function spentLines(spent: ReadonlyMap<string, number>): string {
  return [...spent].map(([file, seconds]) => `spent ${seconds.toFixed(1)} s: ${file}\n`).join("");
}
