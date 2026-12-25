import { SNAPSHOT_ON } from "./carried.ts";

export interface Resumed {
  id: number;
  branch: string;
  commit: string;
  parent: string;
  tree: string;
  message: string;
}

interface Begun {
  headBranch: string;
  headSha: string;
}

interface Committed {
  message: string;
  tree: { sha: string };
  parents: { sha: string }[];
}

const RUN = /^[1-9]\d*$/;
const TEMPORARY = "ci/";

export function runIdOf(said: string): number {
  if (!RUN.test(said)) {
    throw new Error(`Use --take with the id of a run, the number its address ends in: ${said}`);
  }
  return Number(said);
}

export async function resumedOf(
  id: number,
  ask: (args: string[]) => Promise<string>,
): Promise<Resumed> {
  const begun = await ask(["run", "view", String(id), "--json", "headBranch,headSha"]);
  const { headBranch, headSha } = JSON.parse(begun) as Begun;
  const told = await ask(["api", `repos/{owner}/{repo}/git/commits/${headSha}`]);
  const { message, tree, parents } = JSON.parse(told) as Committed;
  if (!headBranch.startsWith(TEMPORARY) || !message.includes(SNAPSHOT_ON) || parents.length !== 1) {
    throw new Error(`Run ${id} is of ${headBranch}, and pnpm actions did not push it.`);
  }
  return {
    id,
    branch: headBranch,
    commit: headSha,
    parent: parents[0].sha,
    tree: tree.sha,
    message,
  };
}

export function heldTo({ id, commit, tree }: Resumed, here: string): void {
  if (tree !== here) {
    throw new Error(
      `Run ${id} is of commit ${commit.slice(0, 12)}, whose tree is ${tree.slice(0, 12)}, and the worktree is ${here.slice(0, 12)}: nothing is taken.`,
    );
  }
}
