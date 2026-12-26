import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { availableParallelism, tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { parseArgs } from "node:util";
import {
  type Around,
  aroundOf,
  type Grown,
  type Moved,
  movedOf,
  type Side,
  scoresOf,
  sideOf,
  starLinesOf,
  waterLineOf,
} from "../forming/aims.ts";
import { deviationOf, issueOf, type Row, whereOf } from "../forming/rows.ts";
import { sharedRecords } from "./bases.ts";
import { digestOf, ROOT } from "./records.ts";
import { stopOnSignals } from "./spawned.ts";
import { watchedWorker } from "./watch.ts";

interface Tree {
  told: string;
  key: string | null;
  root: () => string;
}

const DISKS = 320;
const THREADS = 4;
const NATURE = "packages/nature";
const GROWS = [`${NATURE}/src`, `${NATURE}/forming`];
const WORKER = new URL("./grown.ts", import.meta.url);
const USE =
  "Use pnpm aim [<ref> or the folder of another worktree] [--disks n] [--threads n] [--fresh] [--says] [--out <file>], each optional.";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    disks: { type: "string", default: String(DISKS) },
    threads: { type: "string", default: String(Math.min(THREADS, availableParallelism())) },
    fresh: { type: "boolean", default: false },
    says: { type: "boolean", default: false },
    out: { type: "string" },
  },
});
const disks = Number(values.disks);
const threads = Number(values.threads);
if (
  positionals.length > 1 ||
  !(Number.isInteger(disks) && disks >= 8) ||
  !(Number.isInteger(threads) && threads >= 1)
) {
  throw new Error(USE);
}
const asked = aroundOf(disks);
const told: string[] = [];

function print(line: string): void {
  told.push(line);
  process.stdout.write(`${line}\n`);
}

function said(args: string[], cwd = ROOT): string | null {
  const { status, stdout } = spawnSync("git", args, { cwd, encoding: "utf8" });
  return status === 0 ? stdout.trim() : null;
}

function keyAt(commit: string, cwd = ROOT): string {
  const trees = GROWS.map((path) => said(["rev-parse", "--verify", `${commit}:${path}`], cwd));
  return digestOf(
    [
      process.version,
      digestOf(JSON.stringify(asked)),
      ...trees,
      digestOf(readFileSync(WORKER)),
    ].join("\n"),
  );
}

function treeIn(root: string, name: string): Tree {
  const changed = said(["status", "--porcelain", "--", ...GROWS], root);
  const head = said(["log", "-1", "--format=%h"], root);
  return {
    told: `${name} on ${head}${changed === "" ? "" : ", changed"}`,
    key: changed === "" ? keyAt("HEAD", root) : null,
    root: () => root,
  };
}

function treeOf(ref: string, holder: string): Tree {
  const folder = resolve(process.env.INIT_CWD ?? process.cwd(), ref);
  if (existsSync(join(folder, GROWS[0]))) {
    return treeIn(folder, folder);
  }
  const commit = said(["rev-parse", "--verify", `${ref}^{commit}`]);
  if (commit === null) {
    throw new Error(`${ref} names no commit and no worktree.`);
  }
  return {
    told: `${ref} (${commit.slice(0, 8)})`,
    key: keyAt(commit),
    root: () => {
      const packed = join(holder, "base.tar");
      const taken = said(["archive", `--output=${packed}`, commit, NATURE]);
      if (
        taken === null ||
        spawnSync("tar", ["-xf", packed, "-C", holder], { stdio: "inherit" }).status !== 0
      ) {
        throw new Error(`${commit} could not be unpacked into ${holder}.`);
      }
      return holder;
    },
  };
}

async function grownOn(root: string): Promise<Grown[]> {
  const waiting = [...asked.entries()];
  const grown: Grown[] = [];
  const workers = Array.from({ length: Math.min(threads, asked.length) }, () =>
    watchedWorker(WORKER, root),
  );
  try {
    await Promise.all(
      workers.map(
        (worker) =>
          new Promise<void>((finished, failed) => {
            let at = 0;
            const next = () => {
              const task: [number, Around] | undefined = waiting.shift();
              if (task === undefined) {
                finished();
              } else {
                at = task[0];
                worker.postMessage(task[1]);
              }
            };
            worker.on("message", (one: Grown) => {
              grown[at] = one;
              next();
            });
            worker.once("error", failed);
            next();
          }),
      ),
    );
  } finally {
    await Promise.all(workers.map((worker) => worker.terminate()));
  }
  return grown;
}

async function madeBy({ told: name, key, root }: Tree): Promise<Grown[]> {
  const path = key === null ? null : join(sharedRecords(), `aim-${key}.json`);
  if (path !== null && !values.fresh && existsSync(path)) {
    print(`${name}: ${disks} disks taken from ${path}`);
    return JSON.parse(readFileSync(path, "utf8")) as Grown[];
  }
  const start = performance.now();
  const grown = await grownOn(root());
  print(
    `${name}: ${asked.length} disks grown in ${((performance.now() - start) / 1000).toFixed(0)} s on ${threads} threads`,
  );
  if (path !== null) {
    mkdirSync(dirname(path), { recursive: true });
    const beside = `${path}.${process.pid}`;
    writeFileSync(beside, JSON.stringify(grown));
    renameSync(beside, path);
  }
  return grown;
}

const shown = (value: number) =>
  Number.isFinite(value) ? String(Number(value.toPrecision(3))) : "—";

const spreadIn = ({ drawn }: Side, at: number) => deviationOf(drawn[at]);

function lineOf(row: Row, at: number, now: Side, base: Side | null, moved: Moved[]): string {
  const sigma = spreadIn(now, at);
  const where = Number.isFinite(row.ours) ? whereOf(row, sigma) : "—";
  const issue = where === "within" || where === "—" ? undefined : issueOf(row, "module");
  const cells = [`\`${row.id}\``, row.shown, shown(row.ours), shown(sigma), where];
  if (base !== null) {
    const { change, sigma: noise, told: verdict } = moved[at];
    cells.push(
      shown(base.rows[at].ours),
      verdict === "same" ? "0" : shown(change),
      verdict === "same" ? "" : shown(noise),
      verdict,
    );
  }
  cells.push(issue === undefined ? "" : `#${issue}`);
  return `| ${cells.join(" | ")} |${values.says ? ` ${row.says}` : ""}`;
}

function scoreLine(now: Side, base: Side | null): string {
  const mine = scoresOf(now, base);
  const spreadOf = (pick: "within" | "miss") => deviationOf(mine.draws.map((one) => one[pick]));
  const alone = `Within ${mine.score.within} of ${mine.counted} (σ ${shown(spreadOf("within"))}), away by a factor of ${shown(Math.exp(mine.score.miss))} on the mean`;
  if (base === null) {
    return `${alone}.`;
  }
  const theirs = scoresOf(base, now);
  const noise = deviationOf(mine.draws.map(({ miss }, draw) => miss - theirs.draws[draw].miss));
  const change = mine.score.miss - theirs.score.miss;
  return `${alone}; the base ${theirs.score.within} and ${shown(Math.exp(theirs.score.miss))}. The mean ln away moved by ${shown(change)}, σ ${shown(noise)}: ${Math.abs(change) <= 2 * noise ? "no more than its scatter" : change < 0 ? "nearer" : "farther"}.`;
}

function rowsPrinted(now: Side, base: Side | null): void {
  const moved = base === null ? [] : movedOf(now, base);
  const heads = ["Row", "Theirs", "Ours", "σ", "Where"];
  const beside = base === null ? [] : ["Base", "Change", "σ of it", "To theirs"];
  const all = [...heads, ...beside, "Issue"];
  print("");
  print(`| ${all.join(" | ")} |`);
  print(`| ${all.map(() => "---").join(" | ")} |`);
  for (const [at, row] of now.rows.entries()) {
    print(lineOf(row, at, now, base, moved));
  }
  print("");
  print(scoreLine(now, base));
}

const holder = mkdtempSync(join(tmpdir(), "aim-"));
const removed = (): void => rmSync(holder, { recursive: true, force: true });
process.on("exit", removed);
stopOnSignals("aim stopped", removed);
const present = treeIn(ROOT, "this tree");
const before = positionals.length === 0 ? null : treeOf(positionals[0], holder);
const based = before === null ? null : await madeBy(before);
const grown = await madeBy(present);
rowsPrinted(sideOf(grown), based === null ? null : sideOf(based));
print("");
for (const line of [waterLineOf(grown), ...starLinesOf(grown)]) {
  print(line);
}
if (values.out !== undefined) {
  writeFileSync(resolve(process.env.INIT_CWD ?? process.cwd(), values.out), `${told.join("\n")}\n`);
}
