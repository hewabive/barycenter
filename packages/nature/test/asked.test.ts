import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { type TestContext, test } from "node:test";
import { type Answer, asked, ghRan, passing } from "../bin/asked.ts";

const GONE = "failed to get run: HTTP 404: Not Found (https://api.github.com/repos/a/b)";
const PASSING = [
  GONE,
  "gh: Not Found (HTTP 404)",
  "HTTP 502: 502 Bad Gateway (https://api.github.com/graphql)",
  "gh: Server Error (HTTP 503)",
  "error connecting to api.github.com\ncheck your internet connection or https://githubstatus.com",
  'Get "https://api.github.com/repos/a/b": dial tcp: lookup api.github.com: no such host',
  'Get "https://api.github.com/repos/a/b": read tcp 1.2.3.4:5->6.7.8.9:443: read: connection reset by peer',
  'Get "https://api.github.com/repos/a/b": net/http: TLS handshake timeout',
  'Post "https://api.github.com/graphql": unexpected EOF',
];
const STAYING = [
  "HTTP 401: Bad credentials (https://api.github.com/repos/a/b)",
  "gh: Resource not accessible by integration (HTTP 403)",
  "HTTP 403: API rate limit exceeded, retry after a timeout (https://api.github.com/graphql)",
  "HTTP 422: Validation Failed (https://api.github.com/repos/a/b)",
  "unknown flag: --josn",
  "",
];

function answering(errors: string[]): { ask: () => Promise<Answer>; times: () => number } {
  let times = 0;
  return {
    ask: () => {
      const error = errors[times];
      times += 1;
      return Promise.resolve(
        error === undefined ? { code: 0, told: "told", error: "" } : { code: 1, told: "", error },
      );
    },
    times: () => times,
  };
}

function ghIn(t: TestContext, script: string): { env: NodeJS.ProcessEnv; root: string } {
  const root = mkdtempSync(join(tmpdir(), "asked-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, "bin"));
  writeFileSync(join(root, "bin", "gh"), `#!/bin/sh\n${script}\n`, { mode: 0o755 });
  return {
    env: { ...process.env, PATH: `${join(root, "bin")}${delimiter}${process.env.PATH}` },
    root,
  };
}

test("a 404, a fault of the server and a cut connection may pass, and a refusal or a wrong command does not", () => {
  assert.deepEqual(
    PASSING.filter((error) => !passing(error)),
    [],
  );
  assert.deepEqual(STAYING.filter(passing), []);
});

test("a question that fails in a way that may pass is asked again at growing pauses until it is answered", async () => {
  const told: string[] = [];
  const { ask, times } = answering([GONE, PASSING[2], PASSING[4]]);
  const print = (line: string) => told.push(line);
  assert.equal(await asked("gh run view 7", ask, { print, pause: 4 }), "told");
  assert.equal(times(), 4);
  assert.equal(told.length, 3);
  assert.match(
    told[0],
    /^gh run view 7 failed, to be asked again in 0 s: failed to get run: HTTP 404/,
  );
  const start = performance.now();
  await asked("gh", answering([GONE, GONE, GONE]).ask, { print, pause: 20 });
  assert.ok(performance.now() - start >= 20 + 40 + 80 - 3);
});

test("a question is given up at once on a refusal, and after ten failures that may pass", async () => {
  const print = () => {};
  for (const error of STAYING.slice(0, 2)) {
    const refused = answering([error, error]);
    await assert.rejects(asked("gh run view 7", refused.ask, { print, pause: 1 }), {
      message: `gh run view 7 failed: ${error}`,
    });
    assert.equal(refused.times(), 1);
  }
  const gone = answering(Array.from({ length: 20 }, () => GONE));
  await assert.rejects(asked("gh", gone.ask, { print, pause: 0 }), {
    message: `gh failed 10 times: ${GONE}`,
  });
  assert.equal(gone.times(), 10);
});

test("gh is run with its answer apart from its error", async (t) => {
  const { env, root } = ghIn(t, 'echo "seen $1 $3"; echo "HTTP 404: gone" >&2; exit 3');
  assert.deepEqual(await ghRan(["run", "view", "7"], root, env), {
    code: 3,
    told: "seen run 7",
    error: "HTTP 404: gone",
  });
});
