import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const CLIENT = new URL("../", import.meta.url);
const SOURCES = new URL("src/", CLIENT);
const SCRIPT = /<script[^>]* src="\/([^"]+)"/g;
const LOADS =
  /(?:^(?:import|export) (?!type )(?:[^;"]* from )?|\b(?:import|new URL)\(\s*)"(\.[^"]+)"/gm;

const saidIn = (file: URL, pattern: RegExp) =>
  [...readFileSync(file, "utf8").matchAll(pattern)].map(([, said]) => said);

function loadedBy(pages: string[]): Set<string> {
  const scripts = pages.flatMap((page) => saidIn(new URL(page, CLIENT), SCRIPT));
  const loaded = new Set(scripts.map((script) => new URL(script, CLIENT).href));
  for (const file of loaded) {
    for (const said of file.endsWith(".ts") ? saidIn(new URL(file), LOADS) : []) {
      loaded.add(new URL(said, file).href);
    }
  }
  return loaded;
}

test("a page of the client loads every file of its source", () => {
  const loaded = loadedBy(readdirSync(CLIENT).filter((name) => name.endsWith(".html")));
  const lost = readdirSync(SOURCES).filter(
    (name) => !name.endsWith(".d.ts") && !loaded.has(new URL(name, SOURCES).href),
  );
  assert.deepEqual(lost, [], `no page loads ${lost.join(", ")}`);
});
