import { spawn } from "node:child_process";
import { availableParallelism } from "node:os";
import { parseArgs } from "node:util";
import { CAUSES, type Cause, type MishapKind, surveySystem, trial } from "../src/index.ts";

interface Fall {
  name: string;
  against: string;
  kind: MishapKind;
  turns: number;
  cause: Cause;
}

interface Verdict {
  seed: number;
  bodies: number;
  falls: Fall[];
}

const { values } = parseArgs({
  options: {
    seed: { type: "string", default: "1" },
    systems: { type: "string", default: "100" },
    turns: { type: "string", default: "10000" },
    jobs: { type: "string", default: String(availableParallelism()) },
    list: { type: "boolean", default: false },
    part: { type: "string" },
  },
});

const first = Number(values.seed);
const systems = Number(values.systems);
const turns = Number(values.turns);
const jobs = Math.max(1, Math.min(Number(values.jobs), systems));
if (![first, systems, turns, jobs].every(Number.isFinite)) {
  throw new Error("Use --seed N --systems N --turns N --jobs N [--list].");
}

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function cell(value: string | number, width: number): string {
  return String(value).padStart(width);
}

function judge(seed: number): Verdict {
  const system = surveySystem(seed, { star: null });
  const { bodies } = system;
  const falls = trial(system, turns).losses.map((loss) => ({
    name: bodies[loss.body].name,
    against: bodies[loss.other].name,
    kind: loss.kind,
    turns: loss.turns,
    cause: loss.cause,
  }));
  return { seed, bodies: bodies.length - 1, falls };
}

function share(part: number, whole: number): string {
  return `${((100 * part) / Math.max(1, whole)).toFixed(1)}%`;
}

function report(verdicts: Verdict[]): void {
  const broken = verdicts.filter((verdict) => verdict.falls.length > 0);
  const bodies = verdicts.reduce((sum, verdict) => sum + verdict.bodies, 0);
  const falls = verdicts.flatMap((verdict) => verdict.falls);
  print("");
  print(
    `${verdicts.length} systems, seeds ${first}..` +
      `${first + systems - 1}, every body followed for ${turns / 8} to ${turns} of its turns`,
  );
  print(
    `a body is lost in ${broken.length} systems (${share(broken.length, verdicts.length)}), ` +
      `${falls.length} of ${bodies} bodies (${share(falls.length, bodies)})`,
  );
  print(
    `${"cause".padEnd(30)}${cell("systems", 9)}${cell("bodies", 8)}${cell("half by turn", 14)}`,
  );
  for (const cause of CAUSES) {
    const lost = falls.filter((fall) => fall.cause === cause);
    if (lost.length === 0) {
      continue;
    }
    const hit = verdicts.filter((verdict) => verdict.falls.some((fall) => fall.cause === cause));
    const sorted = lost.map((fall) => fall.turns).sort((left, right) => left - right);
    print(
      `${cause.padEnd(30)}${cell(share(hit.length, verdicts.length), 9)}${cell(lost.length, 8)}` +
        `${cell(sorted[sorted.length >> 1].toFixed(0), 14)}`,
    );
  }
  if (values.list) {
    for (const verdict of broken) {
      for (const fall of verdict.falls) {
        print(
          `seed ${verdict.seed}: ${fall.name} against ${fall.against}, ${fall.kind} after ` +
            `${fall.turns.toFixed(0)} turns, ${fall.cause}`,
        );
      }
    }
  }
}

function work(part: number): Verdict[] {
  const verdicts: Verdict[] = [];
  for (let seed = first + part; seed < first + systems; seed += jobs) {
    verdicts.push(judge(seed));
  }
  return verdicts;
}

function hire(part: number): Promise<Verdict[]> {
  return new Promise((resolve, reject) => {
    const passed = process.argv.slice(2).filter((word) => word !== "--list");
    const child = spawn(process.execPath, [process.argv[1], ...passed, "--part", String(part)], {
      stdio: ["ignore", "pipe", "inherit"],
    });
    let text = "";
    child.stdout.on("data", (chunk: Buffer) => {
      text += chunk.toString();
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) {
        resolve(JSON.parse(text) as Verdict[]);
      } else {
        reject(new Error(`A worker stopped with code ${code}.`));
      }
    });
  });
}

if (values.part !== undefined) {
  process.stdout.write(JSON.stringify(work(Number(values.part))));
} else {
  const parts = await Promise.all(Array.from({ length: jobs }, (_, part) => hire(part)));
  const verdicts = parts.flat().sort((left, right) => left.seed - right.seed);
  report(verdicts);
}
