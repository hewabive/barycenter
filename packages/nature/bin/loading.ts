import { registerHooks } from "node:module";
import { relative } from "node:path";
import { fileURLToPath } from "node:url";

const TESTS = /\.(?:test|sweep)\.ts$/;
const SECOND = 1000;

let file: string | null = null;
let since = 0;
const loaded = new Map<string, number>();

export function loadingEnded(): void {
  if (file !== null) {
    loaded.set(file, (performance.now() - since) / SECOND);
    file = null;
  }
}

export function loadingTimed(): void {
  registerHooks({
    load(url, context, next) {
      if (TESTS.test(url)) {
        loadingEnded();
        file = relative(process.cwd(), fileURLToPath(url));
        since = performance.now();
      }
      return next(url, context);
    },
  });
}

export function secondsLoaded(): ReadonlyMap<string, number> {
  return loaded;
}
