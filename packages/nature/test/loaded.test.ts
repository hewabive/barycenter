import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const TESTED = fileURLToPath(new URL("../bin/tested.ts", import.meta.url));
const DECLARED = 'import { test } from "node:test";\ntest("declared", () => undefined);\n';
const WHOLE = `${DECLARED}globalThis.loads = (globalThis.loads ?? 0) + 1;\ntest("loaded once", () => {\n  if (globalThis.loads !== 1) throw new Error(String(globalThis.loads));\n});\n`;
const THROWN = `${DECLARED}throw new Error("no such pick");\n`;
const UNFOUND = `import "./nowhere.ts";\n${DECLARED}`;

function ranInOne(files: Record<string, string>): { status: number | null; stdout: string } {
  const folder = mkdtempSync(join(tmpdir(), "loaded-"));
  try {
    for (const [name, text] of Object.entries(files)) {
      writeFileSync(join(folder, name), text);
    }
    const { NODE_TEST_CONTEXT, ...env } = process.env;
    const { status, stdout, stderr } = spawnSync(
      process.execPath,
      [TESTED, "--test-isolation=none", ...Object.keys(files)],
      { cwd: folder, env, encoding: "utf8" },
    );
    return { status, stdout: `${stdout}${stderr}` };
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

test("a group whose test file breaks as it loads fails and names it, and one whose files all load passes", () => {
  const whole = ranInOne({ "one.test.ts": WHOLE, "two.test.ts": DECLARED });
  assert.equal(whole.status, 0, whole.stdout);
  assert.doesNotMatch(whole.stdout, /broke as it loaded/);
  for (const [text, why] of [
    [THROWN, /no such pick/],
    [UNFOUND, /nowhere\.ts/],
  ] as const) {
    const { status, stdout } = ranInOne({ "one.test.ts": text, "two.test.ts": DECLARED });
    assert.equal(status, 1, stdout);
    assert.match(stdout, /broke as it loaded: one\.test\.ts/);
    assert.match(stdout, why);
    assert.doesNotMatch(stdout, /broke as it loaded: two\.test\.ts/);
  }
});
