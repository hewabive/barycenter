import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { deserialize, serialize } from "node:v8";

interface Held<T> {
  at: number;
  of: number;
  seeds: number[];
  parts: T[];
}

const SHARE = /^(\d+)\/(\d+)$/;

export function sharedEnv(at: number, of: number, into: string): NodeJS.ProcessEnv {
  return { SWEEP_SHARE: `${at}/${of}`, SWEEP_INTO: into };
}

export function composedEnv(from: string): NodeJS.ProcessEnv {
  return { SWEEP_FROM: from };
}

function composed<T>(folder: string, seeds: number[]): T[] {
  const shares = readdirSync(folder)
    .map((name) => deserialize(readFileSync(join(folder, name))) as Held<T>)
    .sort((one, two) => one.at - two.at);
  const of = shares[0]?.of ?? 0;
  if (
    of === 0 ||
    shares.length !== of ||
    shares.some((share, index) => share.of !== of || share.at !== index)
  ) {
    throw new Error(`${folder} does not hold each share of 0 to n - 1 of one n once.`);
  }
  const held = shares.reduce((sum, share) => sum + share.seeds.length, 0);
  const placed = seeds.every(
    (seed, place) => shares[place % of].seeds[Math.floor(place / of)] === seed,
  );
  if (held !== seeds.length || !placed) {
    throw new Error(`The shares in ${folder} hold other seeds than the ${seeds.length} asked.`);
  }
  return shares.flatMap((share) => share.parts);
}

export async function swept<T>(
  seeds: number[],
  made: (seeds: number[]) => Promise<T[]>,
): Promise<T[] | null> {
  const { SWEEP_SHARE: share, SWEEP_INTO: into, SWEEP_FROM: from } = process.env;
  if (from !== undefined) {
    return composed<T>(from, seeds);
  }
  if (share === undefined || into === undefined) {
    return made(seeds);
  }
  const found = SHARE.exec(share);
  const [at, of] = found === null ? [0, 0] : [Number(found[1]), Number(found[2])];
  if (!(of >= 1 && at < of)) {
    throw new Error(`SWEEP_SHARE is ${share}, not k/n with 0 <= k < n.`);
  }
  const mine = seeds.filter((_, place) => place % of === at);
  const held: Held<T> = { at, of, seeds: mine, parts: await made(mine) };
  writeFileSync(into, serialize(held), { flag: "wx" });
  return null;
}
