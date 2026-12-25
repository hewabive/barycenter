import { spawnSync } from "node:child_process";

export interface Run {
  databaseId: number;
  headSha: string;
}

export interface Sent {
  cwd: string;
  branch: string;
  commit: string;
  workflow: string;
  standing?: boolean;
  pause?: number;
  env?: NodeJS.ProcessEnv;
}

export interface Branch {
  push: () => void;
  runs: () => Run[];
  cancel: (id: number) => void;
  remove: (known: number | null) => string[];
}

const LOOKS = 5;
const PAUSE = 3000;

function waited(milliseconds: number): void {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, milliseconds);
}

export function branchOf({
  cwd,
  branch,
  commit,
  workflow,
  standing = false,
  pause = PAUSE,
  env,
}: Sent): Branch {
  const ref = `refs/heads/${branch}`;
  let begun = standing;
  let ended = standing;
  const ran = (command: string, args: string[]) =>
    spawnSync(command, args, { cwd, encoding: "utf8", env: env ?? process.env });
  const looked = <Found>(look: () => Found | null, looks: number): Found | null => {
    for (let at = 0; at < looks; at += 1) {
      const found = look();
      if (found !== null) {
        return found;
      }
      if (at < looks - 1) {
        waited(pause);
      }
    }
    return null;
  };
  const stands = (): boolean | null => {
    const { status, stdout } = ran("git", ["ls-remote", "origin", ref]);
    return status !== 0 || stdout.startsWith(commit) ? true : null;
  };
  const runs = (): Run[] => {
    const args = ["run", "list", "--workflow", workflow, "--branch", branch, "--limit", "20"];
    const { status, stdout, stderr } = ran("gh", [...args, "--json", "databaseId,headSha"]);
    if (status !== 0) {
      throw new Error(`gh run list failed: ${stderr.trim()}`);
    }
    return (JSON.parse(stdout) as Run[]).filter(({ headSha }) => headSha === commit);
  };
  const cancel = (id: number): void => {
    ran("gh", ["run", "cancel", String(id)]);
  };
  const began = (): number | null => {
    try {
      return runs()[0]?.databaseId ?? null;
    } catch {
      return null;
    }
  };
  return {
    push: () => {
      begun = true;
      const args = ["push", "--quiet", "origin", `${commit}:${ref}`];
      const { status, signal, stderr } = ran("git", args);
      if (status !== 0) {
        const how = signal === null ? "failed" : `was stopped by ${signal}`;
        throw new Error(`git push of ${branch} ${how}: ${stderr.trim()}`);
      }
      ended = true;
    },
    runs,
    cancel,
    remove: (known) => {
      if (!begun) {
        return [];
      }
      begun = false;
      if (looked(stands, ended ? 1 : LOOKS) === null) {
        return [`${branch} does not stand on origin`];
      }
      const lease = `--force-with-lease=${ref}:${commit}`;
      const { status } = ran("git", ["push", "--quiet", lease, "origin", `:${ref}`]);
      const told =
        status === 0
          ? `deleted ${branch} on origin`
          : `could not delete ${branch}: it holds another commit or origin did not answer; look with git ls-remote origin ${ref}`;
      if (known !== null) {
        return [told];
      }
      const id = looked(began, LOOKS);
      if (id === null) {
        return [told, `no run of ${branch} was found to cancel: look with gh run list`];
      }
      cancel(id);
      return [told, `cancelled run ${id}`];
    },
  };
}
