import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { Keyed } from "./keys.ts";
import type { Ran } from "./spawned.ts";

const OUTSIDE = / read \d+ files of the repository outside its key: /;

export function readsOutside(log: string): boolean {
  return OUTSIDE.test(log);
}

function outsideLine(name: string, outside: string[]): string {
  return `\n${name} read ${outside.length} files of the repository outside its key: ${outside.join(", ")}\n`;
}

export function judged(one: Ran, name: string, outside: string[]): Ran {
  if (outside.length === 0) {
    return one;
  }
  const said = outsideLine(name, [...new Set(outside)].sort());
  process.stdout.write(said);
  return {
    ...one,
    code: one.code === 0 ? 1 : one.code,
    told: Buffer.concat([one.told, Buffer.from(said)]),
  };
}

export async function guarded(
  { name, files }: Pick<Keyed, "name" | "files">,
  run: (env: NodeJS.ProcessEnv) => Promise<Ran>,
): Promise<Ran> {
  const folder = mkdtempSync(join(tmpdir(), "reach-"));
  const [keyed, seen] = [join(folder, "keyed"), join(folder, "seen")];
  writeFileSync(keyed, files.join("\n"));
  writeFileSync(seen, "");
  try {
    const one = await run({ REACH_KEYED: keyed, REACH_SEEN: seen });
    const outside = readFileSync(seen, "utf8")
      .split("\n")
      .filter((line) => line !== "");
    return judged(one, name, outside);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}
