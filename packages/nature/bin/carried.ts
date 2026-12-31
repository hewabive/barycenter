import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { ROOT } from "./records.ts";

export interface Shares {
  key: string;
  digests: string[][];
}

interface State {
  commit: string;
  carries: number;
  reached: string | null;
}

export interface Carrying {
  share: number | null;
  why: string;
}

export interface Part {
  shown: string;
  reached: string;
  share: number;
  at: number;
  of: number;
  count: number;
  differs: string | null;
}

export const SHARES = 16;
export const SMALL_SHARES = 4;
export const IS_CARRIED = " is carried: ";
export const NOT_CARRIED = " is not carried: ";
export const TRIED = "a share can carry it";
export const SNAPSHOT_ON = "A snapshot of a worktree on";
const CARRIES = 10;
const DIGEST = 8;
const COMMIT = 12;
const STATED = 2;
const WHOLE = /^Whole: .+ over commit ([0-9a-f]+)\.$/;
const CARRIED =
  /^Carried, not whole: made whole on a worktree over commit ([0-9a-f]+) and carried (\d+) times since, .+, the last time to (.+)\. No other disk/;
const KEYED = /^- Made by the code outside `src` of key ([0-9a-f]+)\.$/;
const LISTED = /^- Share (\d+): ([0-9a-f ]+)$/;
const SNAPSHOT = new RegExp(`^${SNAPSHOT_ON} ([0-9a-f]+),`, "m");

function exact(_: string, value: unknown): unknown {
  return typeof value === "number" && (!Number.isFinite(value) || Object.is(value, -0))
    ? `${Object.is(value, -0) ? "-" : ""}${value}`
    : value;
}

export function digestOf(value: unknown): string {
  return createHash("sha1").update(JSON.stringify(value, exact)).digest("hex").slice(0, DIGEST);
}

export function basisNow(): string {
  const { stdout } = spawnSync("git", ["log", "-1", "--format=%H%n%B"], {
    cwd: ROOT,
    encoding: "utf8",
  });
  return (SNAPSHOT.exec(stdout)?.[1] ?? stdout).slice(0, COMMIT);
}

function wholeLine(commit: string): string {
  return `Whole: every disk is made by the code the first line names, on a worktree over commit ${commit}.`;
}

function carriedLine(commit: string, carries: number, of: number, reached: string): string {
  const shares = Array.from({ length: carries }, (_, at) => at).join(", ");
  return `Carried, not whole: made whole on a worktree over commit ${commit} and carried ${carries} times since, by shares ${shares} of ${of}, each made again by the code of its time and the same to the last digit, the last time to ${reached}. No other disk is made again since: the first line names the code that made them.`;
}

export function wholeText(page: string, commit: string, { key, digests }: Shares): string {
  const [head, ...rest] = page.split("\n");
  return [
    head,
    "",
    wholeLine(commit),
    ...rest,
    "## Shares",
    "",
    `- Made by the code outside \`src\` of key ${key}.`,
    ...digests.map((some, at) => `- Share ${at}: ${some.join(" ")}`),
    "",
  ].join("\n");
}

function stateIn(text: string): State | null {
  const line = text.split("\n")[STATED] ?? "";
  const whole = WHOLE.exec(line);
  const carried = CARRIED.exec(line);
  return whole !== null
    ? { commit: whole[1], carries: 0, reached: null }
    : carried !== null
      ? { commit: carried[1], carries: Number(carried[2]), reached: carried[3] }
      : null;
}

export function sharesIn(text: string): Shares | null {
  const lines = text.split("\n");
  const key = lines.flatMap((line) => KEYED.exec(line)?.[1] ?? [])[0];
  const digests = lines.flatMap((line) => {
    const found = LISTED.exec(line);
    return found === null ? [] : [found[2].split(" ")];
  });
  return key === undefined || ![SHARES, SMALL_SHARES].includes(digests.length)
    ? null
    : { key, digests };
}

export function currentIn(text: string, head: string, reached: string): boolean {
  return text.split("\n")[0] === head || stateIn(text)?.reached === reached;
}

export function carryingOf(text: string, key: string): Carrying {
  const [state, shares] = [stateIn(text), sharesIn(text)];
  if (state === null || shares === null) {
    return { share: null, why: "it keeps no digests of its shares" };
  }
  if (shares.key !== key) {
    return { share: null, why: "the code outside src that made or judged it changed" };
  }
  const of = shares.digests.length;
  return state.carries >= Math.min(CARRIES, of)
    ? { share: null, why: `it is carried ${state.carries} times since it was made whole` }
    : { share: state.carries, why: `${TRIED}, its share ${state.carries} of ${of}` };
}

export function refusedBy(parts: Part[], share: number, reached: string): string | null {
  const differing = parts.flatMap(({ differs }) => (differs === null ? [] : [differs]));
  if (differing.length > 0) {
    return `its share ${share} gives other disks ${differing.join(" and ")}`;
  }
  if (parts.some((part) => part.share !== share || part.reached !== reached)) {
    return "a part was made by other code or of another share";
  }
  const of = parts[0]?.of ?? 0;
  const told = new Set(parts.map(({ at }) => at));
  return of > 0 && told.size === of && parts.every((part) => part.of === of && part.at < of)
    ? null
    : `${told.size} of the ${of === 0 ? "" : `${of} `}parts of its share ${share} reported`;
}

export function carriedText(text: string, reached: string): string {
  const [state, shares] = [stateIn(text), sharesIn(text)];
  if (state === null || shares === null) {
    throw new Error("Only a sheet that says how it was made can be carried.");
  }
  const lines = text.split("\n");
  lines[STATED] = carriedLine(state.commit, state.carries + 1, shares.digests.length, reached);
  return lines.join("\n");
}
