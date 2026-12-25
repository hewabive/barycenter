import { relative } from "node:path";
import type { TestEvent } from "node:test/reporters";
import { readsOutside } from "./outside.ts";
import { spentIn } from "./spent.ts";

export interface Heard {
  passed: Set<string>;
  failed: Set<string>;
  stray: boolean;
}

export interface FilePassed {
  file: string;
  seconds: number;
}

const PASSED = /^file passed: test\/([\w-]+)\.test\.ts$/gm;
const STRAY = /^(?:Error|Warning): /;

export function heardNone(): Heard {
  return { passed: new Set(), failed: new Set(), stray: false };
}

export function heardWith(heard: Heard, event: TestEvent): void {
  if (event.type === "test:summary") {
    heard.stray ||= event.data.file === undefined && !event.data.success && heard.failed.size === 0;
  } else if (event.type === "test:diagnostic") {
    heard.stray ||= STRAY.test(event.data.message);
  } else if (event.type === "test:pass" || event.type === "test:fail") {
    const file = relative(process.cwd(), event.data.file ?? "");
    const held = event.data.todo !== undefined && event.data.todo !== false;
    if (event.type === "test:pass" ? held : !held && event.data.nesting === 0) {
      heard.failed.add(file);
    } else if (event.data.nesting === 0) {
      heard.passed.add(file);
    }
  }
}

export function passedLines({ passed, failed, stray }: Heard, asked: string[]): string {
  const known = new Set(asked);
  return stray || [...failed].some((file) => !known.has(file))
    ? ""
    : asked
        .filter((file) => passed.has(file) && !failed.has(file))
        .map((file) => `file passed: ${file}\n`)
        .join("");
}

export function filesPassedIn(log: string): FilePassed[] {
  if (readsOutside(log)) {
    return [];
  }
  const spent = spentIn(log);
  return [...log.matchAll(PASSED)].map(([, file]) => ({ file, seconds: spent.get(file) ?? 0 }));
}
