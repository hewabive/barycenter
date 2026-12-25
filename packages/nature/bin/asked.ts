import { spawn } from "node:child_process";
import { setTimeout as paused } from "node:timers/promises";

export interface Answer {
  code: number;
  told: string;
  error: string;
}

export interface Patience {
  print: (line: string) => void;
  tries?: number;
  pause?: number;
}

const ASKED_TRIES = 10;
const PAUSE = 2000;
const PAUSE_MOST = 60_000;
const SECOND = 1000;
const STATUS = /\bHTTP (\d{3})\b/;
const MISSING = 404;
const FAULTS = 500;
const CUT =
  /error connecting to|dial tcp|no such host|connection (?:reset|refused)|broken pipe|\bEOF\b|time(?:d )?out|deadline exceeded|network is unreachable|stream error/i;

export function passing(error: string): boolean {
  const status = STATUS.exec(error)?.[1];
  return status === undefined
    ? CUT.test(error)
    : Number(status) === MISSING || Number(status) >= FAULTS;
}

export function ghRan(args: string[], cwd: string, env = process.env): Promise<Answer> {
  return new Promise((done, fail) => {
    const child = spawn("gh", args, { cwd, env, stdio: ["ignore", "pipe", "pipe"] });
    const [told, error]: Buffer[][] = [[], []];
    child.stdout.on("data", (chunk: Buffer) => told.push(chunk));
    child.stderr.on("data", (chunk: Buffer) => error.push(chunk));
    child.on("error", fail);
    child.on("close", (code) => {
      const [said, failed] = [told, error].map((chunks) => Buffer.concat(chunks).toString().trim());
      done({ code: code ?? 1, told: said, error: failed });
    });
  });
}

export async function asked(
  what: string,
  ask: () => Promise<Answer>,
  { print, tries = ASKED_TRIES, pause = PAUSE }: Patience,
): Promise<string> {
  for (let tried = 1; ; tried += 1) {
    const { code, told, error } = await ask();
    if (code === 0) {
      return told;
    }
    if (!passing(error) || tried >= tries) {
      throw new Error(`${what} failed${tried === 1 ? "" : ` ${tried} times`}: ${error}`);
    }
    const wait = Math.min(PAUSE_MOST, pause * 2 ** (tried - 1));
    print(
      `${what} failed, to be asked again in ${(wait / SECOND).toFixed(0)} s: ${error.split("\n")[0]}`,
    );
    await paused(wait);
  }
}
