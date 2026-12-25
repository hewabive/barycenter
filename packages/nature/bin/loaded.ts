import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const IN_ONE_PROCESS = "--test-isolation=none";
const CODE = /\.ts$/;

export function filesAsked(): string[] {
  return process.execArgv.includes(IN_ONE_PROCESS)
    ? process.argv.slice(1).filter((one) => CODE.test(one))
    : [];
}

export async function brokenAsLoaded(files: string[]): Promise<Map<string, string>> {
  const broken = new Map<string, string>();
  for (const file of files) {
    try {
      await import(pathToFileURL(resolve(file)).href);
    } catch (error) {
      broken.set(file, error instanceof Error ? (error.stack ?? error.message) : String(error));
    }
  }
  return broken;
}
