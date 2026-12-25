import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { type TestContext, test } from "node:test";
import { branchOf } from "../bin/pushed.ts";

const RUN = 7;
const BRANCH = "ci/halfway";
const REF = `refs/heads/${BRANCH}`;
const WHO = { NAME: "Nobody", EMAIL: "nobody@example.com" };

const STOPS_PUSH = `#!/bin/sh
rm "$0"
at=$PPID
while [ "$at" -gt 1 ] && ! ps -o args= -p "$at" | grep -q "^git push"; do
  at=$(ps -o ppid= -p "$at" | tr -d " ")
done
[ "$at" -gt 1 ] && kill -KILL "$at"
sleep 1
`;

function given(t: TestContext) {
  const root = mkdtempSync(join(tmpdir(), "pushed-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const [origin, cwd, bin] = ["origin.git", "work", "bin"].map((name) => join(root, name));
  const cancelled = join(root, "cancelled");
  mkdirSync(bin);
  writeFileSync(cancelled, "");
  const env: NodeJS.ProcessEnv = {
    ...process.env,
    PATH: `${bin}${delimiter}${process.env.PATH}`,
    ...Object.fromEntries(
      ["AUTHOR", "COMMITTER"].flatMap((who) =>
        Object.entries(WHO).map(([name, value]) => [`GIT_${who}_${name}`, value]),
      ),
    ),
  };
  const git = (args: string[], input = "") => {
    const { status, stdout, stderr } = spawnSync("git", args, {
      cwd: root,
      encoding: "utf8",
      env,
      input,
    });
    assert.equal(status, 0, stderr);
    return stdout.trim();
  };
  git(["init", "--quiet", "--bare", origin]);
  git(["init", "--quiet", cwd]);
  git(["-C", cwd, "remote", "add", "origin", origin]);
  const tree = git(["-C", cwd, "mktree"]);
  const committed = (told: string) => git(["-C", cwd, "commit-tree", tree, "-m", told]);
  const [commit, other] = [committed("one"), committed("two")];
  const listed = JSON.stringify([{ databaseId: RUN, headSha: commit }]);
  writeFileSync(
    join(bin, "gh"),
    `#!/bin/sh\nif [ "$2" = list ]; then echo '${listed}'; else echo "$3" >> '${cancelled}'; fi\n`,
    { mode: 0o755 },
  );
  const sent = { cwd, branch: BRANCH, commit, workflow: "checks.yml", pause: 10, env };
  return {
    push: (one: string) => git(["-C", cwd, "push", "--quiet", "origin", `${one}:${REF}`]),
    stopsNextPush: () => {
      writeFileSync(join(origin, "hooks", "post-receive"), STOPS_PUSH, { mode: 0o755 });
    },
    losesLooks: () => {
      const lost = `#!/bin/sh\n[ "$1" = ls-remote ] && exit 128\nPATH='${process.env.PATH}' exec git "$@"\n`;
      writeFileSync(join(bin, "git"), lost, { mode: 0o755 });
    },
    other,
    stands: () => git(["-C", origin, "for-each-ref", "--format=%(objectname)", REF]),
    commit,
    cancelled: () => readFileSync(cancelled, "utf8").trim(),
    branch: branchOf(sent),
    resumed: () => branchOf({ ...sent, standing: true }),
  };
}

test("a push stopped after origin took the branch still takes the branch away and cancels the run it began", (t) => {
  const { branch, commit, stands, stopsNextPush, cancelled } = given(t);
  stopsNextPush();
  assert.throws(branch.push, /was stopped by SIGKILL/);
  assert.equal(stands(), commit);
  assert.deepEqual(branch.remove(null), [`deleted ${BRANCH} on origin`, `cancelled run ${RUN}`]);
  assert.equal(stands(), "");
  assert.equal(cancelled(), String(RUN));
  assert.deepEqual(branch.remove(null), []);
});

test("a run that ended keeps its answer as its branch goes, and a branch that was never pushed or holds another commit is left alone", (t) => {
  const whole = given(t);
  whole.branch.push();
  assert.deepEqual(whole.branch.remove(RUN), [`deleted ${BRANCH} on origin`]);
  assert.deepEqual([whole.stands(), whole.cancelled()], ["", ""]);
  const taken = given(t);
  taken.push(taken.other);
  assert.deepEqual(taken.branch.remove(null), []);
  assert.throws(taken.branch.push, /failed/);
  assert.deepEqual(taken.branch.remove(null), [`${BRANCH} does not stand on origin`]);
  assert.deepEqual([taken.stands(), taken.cancelled()], [taken.other, ""]);
  taken.losesLooks();
  assert.throws(taken.branch.push, /failed/);
  const [told] = taken.branch.remove(null);
  assert.equal(taken.stands(), taken.other);
  assert.match(told, /^could not delete ci\/halfway: it holds another commit or origin did not/);
  const own = given(t);
  own.branch.push();
  own.losesLooks();
  assert.deepEqual(own.branch.remove(RUN), [`deleted ${BRANCH} on origin`]);
  assert.equal(own.stands(), "");
});

test("a run taken up takes its branch away where that still stands, and cancels nothing", (t) => {
  const { push, commit, other, resumed, stands, cancelled } = given(t);
  push(commit);
  assert.deepEqual(resumed().remove(RUN), [`deleted ${BRANCH} on origin`]);
  assert.deepEqual([stands(), cancelled()], ["", ""]);
  assert.deepEqual(resumed().remove(RUN), [`${BRANCH} does not stand on origin`]);
  push(other);
  assert.deepEqual(resumed().remove(RUN), [`${BRANCH} does not stand on origin`]);
  assert.equal(stands(), other);
});
