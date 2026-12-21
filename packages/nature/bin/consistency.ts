import { spawn } from "node:child_process";
import { availableParallelism } from "node:os";
import { parseArgs } from "node:util";
import {
  FLAWS,
  type Flaw,
  flawsOf,
  GIGAYEAR,
  groundedOf,
  missesOf,
  SOLVERS,
  type Solver,
  sketchSystem,
  YEAR,
} from "../src/index.ts";

interface Seen {
  name: string;
  young: boolean;
  flaws: Flaw[];
}

interface Verdict {
  seed: number;
  solids: number;
  young: number;
  seen: Seen[];
  missed: Solver[];
}

const YOUNG = 1e8 * YEAR;

const { values } = parseArgs({
  options: {
    seed: { type: "string", default: "1" },
    systems: { type: "string", default: "1000" },
    age: { type: "string" },
    jobs: { type: "string", default: String(availableParallelism()) },
    list: { type: "boolean", default: false },
    part: { type: "string" },
  },
});

const first = Number(values.seed);
const systems = Number(values.systems);
const age = values.age === undefined ? null : Number(values.age) * GIGAYEAR;
const jobs = Math.max(1, Math.min(Number(values.jobs), systems));
if (![first, systems, jobs, age ?? 0].every(Number.isFinite)) {
  throw new Error("Use --seed N --systems N --age <billions of years> --jobs N [--list].");
}

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function cell(value: string | number, width: number): string {
  return String(value).padStart(width);
}

function share(part: number, whole: number): string {
  return `${((100 * part) / Math.max(1, whole)).toFixed(1)}%`;
}

function judge(seed: number): Verdict {
  const { made: system, misses } = missesOf(() => sketchSystem(seed, { star: null, age }));
  const found = flawsOf(system);
  const solids = system.bodies.filter((body) => groundedOf(body.physics));
  const seen = solids
    .map((body) => ({
      name: body.name,
      young: body.physics.age < YOUNG,
      flaws: found.filter((each) => each.body === body.id).map((each) => each.flaw),
    }))
    .filter((each) => each.flaws.length > 0);
  const young = solids.filter((body) => body.physics.age < YOUNG).length;
  return { seed, solids: solids.length, young, seen, missed: misses };
}

function report(verdicts: Verdict[]): void {
  const solids = verdicts.reduce((sum, verdict) => sum + verdict.solids, 0);
  const young = verdicts.reduce((sum, verdict) => sum + verdict.young, 0);
  const seen = verdicts.flatMap((verdict) => verdict.seen);
  print("");
  print(
    `${verdicts.length} systems, seeds ${first}..` +
      `${first + systems - 1}${age === null ? "" : `, read at ${values.age} billion years`}: ` +
      `${solids} solid bodies, ${young} of them younger than 100 million years`,
  );
  print(
    `flawed: ${seen.length} (${share(seen.length, solids)}), ` +
      `${seen.filter((each) => each.young).length} of them young`,
  );
  print(`${"flaw".padEnd(48)}${cell("bodies", 8)}${cell("share", 8)}${cell("young", 7)}`);
  for (const flaw of FLAWS) {
    const hit = seen.filter((each) => each.flaws.includes(flaw));
    if (hit.length > 0) {
      print(
        `${flaw.padEnd(48)}${cell(hit.length, 8)}${cell(share(hit.length, solids), 8)}` +
          `${cell(hit.filter((each) => each.young).length, 7)}`,
      );
    }
  }
  print("");
  print(`${"unconverged solver".padEnd(48)}${cell("results", 8)}${cell("systems", 9)}`);
  for (const solver of SOLVERS) {
    const hit = verdicts.filter((verdict) => verdict.missed.includes(solver));
    const results = verdicts.reduce(
      (sum, verdict) => sum + verdict.missed.filter((each) => each === solver).length,
      0,
    );
    if (results > 0) {
      print(`${solver.padEnd(48)}${cell(results, 8)}${cell(hit.length, 9)}`);
    }
  }
  if (values.list) {
    for (const verdict of verdicts) {
      for (const each of verdict.seen) {
        print(`seed ${verdict.seed}: ${each.name}, ${each.flaws.join("; ")}`);
      }
    }
    for (const verdict of verdicts) {
      const counts = SOLVERS.map(
        (solver) => [solver, verdict.missed.filter((each) => each === solver).length] as const,
      ).filter(([, count]) => count > 0);
      if (counts.length > 0) {
        print(
          `seed ${verdict.seed} unconverged: ${counts.map(([solver, count]) => `${solver} ${count}`).join(", ")}`,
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
