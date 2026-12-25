import assert from "node:assert/strict";
import { test } from "node:test";
import { SNAPSHOT_ON } from "../bin/carried.ts";
import { heldTo, resumedOf, runIdOf } from "../bin/resumed.ts";

const [COMMIT, PARENT, TREE] = ["c", "a", "7"].map((digit) => digit.repeat(40));
const MESSAGE = `Run the checks\n\n${SNAPSHOT_ON} ${PARENT.slice(0, 12)}, pushed by pnpm actions\n\nOnly: gate`;

function github({ branch = "ci/seven", message = MESSAGE, parents = [PARENT] } = {}) {
  const questions: string[][] = [];
  return {
    questions,
    ask: (args: string[]) => {
      questions.push(args);
      return Promise.resolve(
        JSON.stringify(
          args[0] === "run"
            ? { headBranch: branch, headSha: COMMIT }
            : { message, tree: { sha: TREE }, parents: parents.map((sha) => ({ sha })) },
        ),
      );
    },
  };
}

test("a run is taken up by its id alone, with the commit it was pushed as", async () => {
  const { ask, questions } = github();
  assert.deepEqual(await resumedOf(runIdOf("51765862284"), ask), {
    id: 51765862284,
    branch: "ci/seven",
    commit: COMMIT,
    parent: PARENT,
    tree: TREE,
    message: MESSAGE,
  });
  assert.ok(questions[1].some((word) => word.endsWith(`/git/commits/${COMMIT}`)));
  for (const said of ["", "0", "-4", "latest", "12a"]) {
    assert.throws(() => runIdOf(said), /Use --take with the id of a run/);
  }
});

test("a run that pnpm actions did not push is not taken up", async () => {
  for (const other of [
    { branch: "main" },
    { message: "Lay the seas anew" },
    { parents: [PARENT, COMMIT] },
  ]) {
    await assert.rejects(resumedOf(7, github(other).ask), /pnpm actions did not push it/);
  }
});

test("a run is taken up only on a worktree of the tree it was pushed with", async () => {
  const run = await resumedOf(7, github().ask);
  heldTo(run, TREE);
  assert.throws(() => heldTo(run, COMMIT), /whose tree is 777777777777, and the worktree is cccc/);
});
