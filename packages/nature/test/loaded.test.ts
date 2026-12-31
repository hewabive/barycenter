import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { filesPassedIn } from "../bin/filed.ts";
import { spentIn } from "../bin/spent.ts";

const TESTED = fileURLToPath(new URL("../bin/tested.ts", import.meta.url));
const DECLARED = 'import { test } from "node:test";\ntest("declared", () => undefined);\n';
const WHOLE = `${DECLARED}globalThis.loads = (globalThis.loads ?? 0) + 1;\ntest("loaded once", () => {\n  if (globalThis.loads !== 1) throw new Error(String(globalThis.loads));\n});\n`;
const THROWN = `${DECLARED}throw new Error("no such pick");\n`;
const UNFOUND = `import "./nowhere.ts";\n${DECLARED}`;
const SLOW = `${DECLARED}const from = Date.now();\nwhile (Date.now() - from < 1500);\n`;
const FAILED = `${DECLARED}test("fails", () => {\n  throw new Error("wrong");\n});\n`;
const HELD = `${DECLARED}test("held", { todo: "a fault" }, () => {\n  throw new Error("still there");\n});\n`;
const MENDED = `${DECLARED}test("held", { todo: "a fault" }, () => undefined);\n`;
const LATE = `${DECLARED}setTimeout(() => {\n  throw new Error("after the tests");\n}, 5);\ntest("waits", () => new Promise((done) => setTimeout(done, 50)));\n`;

function ranInOne(files: Record<string, string>): { status: number | null; stdout: string } {
  const folder = mkdtempSync(join(tmpdir(), "loaded-"));
  try {
    mkdirSync(join(folder, "test"));
    const paths = Object.keys(files).map((name) => `test/${name}.test.ts`);
    for (const [at, text] of Object.values(files).entries()) {
      writeFileSync(join(folder, paths[at]), text);
    }
    const { NODE_TEST_CONTEXT, ...env } = process.env;
    const { status, stdout, stderr } = spawnSync(
      process.execPath,
      [TESTED, "--test-isolation=none", ...paths],
      { cwd: folder, env, encoding: "utf8" },
    );
    return { status, stdout: `${stdout}${stderr}` };
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

test("a group whose test file breaks as it loads fails and names it, and one whose files all load passes", () => {
  const whole = ranInOne({ one: WHOLE, two: DECLARED });
  assert.equal(whole.status, 0, whole.stdout);
  assert.doesNotMatch(whole.stdout, /broke as it loaded/);
  for (const [text, why] of [
    [THROWN, /no such pick/],
    [UNFOUND, /nowhere\.ts/],
  ] as const) {
    const { status, stdout } = ranInOne({ one: text, two: DECLARED });
    assert.equal(status, 1, stdout);
    assert.match(stdout, /broke as it loaded: test\/one\.test\.ts/);
    assert.match(stdout, why);
    assert.doesNotMatch(stdout, /broke as it loaded: test\/two\.test\.ts/);
  }
});

test("a group tells the seconds a test file takes to load beside that file, and not those of its tests", () => {
  const { status, stdout } = ranInOne({ one: DECLARED, two: SLOW, three: DECLARED });
  assert.equal(status, 0, stdout);
  const loaded = [...stdout.matchAll(/^loaded in (\d+\.\d) s: (.+)$/gm)];
  assert.deepEqual(
    loaded.map(([, , file]) => file),
    ["test/two.test.ts"],
    stdout,
  );
  assert.ok(Number(loaded[0][1]) >= 1.5 && (spentIn(stdout).get("two") ?? 0) >= 1.5, stdout);
});

test("a group names each file that passed whole, also when another failed, and none when an error belongs to no test", () => {
  const passedOf = (files: Record<string, string>) => {
    const { status, stdout } = ranInOne(files);
    return { status, passed: filesPassedIn(stdout).map(({ file }) => file) };
  };
  assert.deepEqual(passedOf({ one: WHOLE, two: HELD }), { status: 0, passed: ["one", "two"] });
  for (const text of [FAILED, THROWN, UNFOUND, MENDED]) {
    assert.deepEqual(passedOf({ one: text, two: HELD }), { status: 1, passed: ["two"] }, text);
  }
  assert.deepEqual(passedOf({ one: LATE, two: DECLARED }), { status: 1, passed: [] });
});
