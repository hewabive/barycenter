import { spawn } from "node:child_process";
import { SYSTEM_SECONDS, slowIn } from "./bounds.ts";

interface Ran {
  code: number | null;
  over: boolean;
}

function ran(args: string[], heard: (line: string) => void): Promise<Ran> {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, args, { stdio: ["ignore", "pipe", "pipe"] });
    let [open, said] = ["", ""];
    child.stdout.setEncoding("utf8").on("data", (text: string) => {
      const lines = `${open}${text}`.split("\n");
      open = lines.pop() ?? "";
      lines.forEach(heard);
    });
    child.stderr.setEncoding("utf8").on("data", (text: string) => {
      process.stderr.write(text);
      said += text;
    });
    child.on("error", reject);
    child.on("close", (code) => {
      const over = slowIn(said).some((line) =>
        line.endsWith(`not done within ${SYSTEM_SECONDS} s`),
      );
      resolve({ code, over });
    });
  });
}

export async function laidEach<Found>(
  seeds: number[],
  argsPast: (done: number) => string[],
  ended: (seed: number, seconds: number) => void,
): Promise<Found[]> {
  const found: Found[] = [];
  for (let done = 0; done < seeds.length; done += 1) {
    let since = performance.now();
    const { code, over } = await ran(argsPast(done), (line) => {
      found.push(JSON.parse(line) as Found);
      since = performance.now();
      done += 1;
    });
    if (code === 0 && done === seeds.length) {
      break;
    }
    if (code === 0 || !over) {
      throw new Error(`A worker stopped with code ${code} at seed ${seeds[done]}.`);
    }
    ended(seeds[done], (performance.now() - since) / 1000);
  }
  return found;
}
