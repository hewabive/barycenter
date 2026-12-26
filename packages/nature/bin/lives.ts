import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { EARTH_OCEAN } from "../src/carbon.ts";
import {
  ASTRONOMICAL_UNIT,
  type Body,
  classOf,
  EARTH_MASS,
  GIGAYEAR,
  iceOf,
  openOf,
  starborn,
  wrapped,
} from "../src/index.ts";
import { partialOf } from "../src/physics.ts";
import { type Ending, GASES } from "../src/types.ts";

export interface Life {
  seed: number;
  name: string;
  kind: string;
  solid: boolean;
  mass: number;
  orbit: number;
  gas: number;
  lost: number;
  heat: number;
  air: number;
  oxygen: number;
  water: number;
  open: number;
  ice: number;
  age: number;
  since: number | null;
  ended: number | null;
  cause: Ending | null;
}

export interface Listed {
  set: string;
  systems: number;
  detail: number;
  code: string;
  commit: string;
  ended?: number[];
}

export interface Lives extends Listed {
  living: number;
  seas: number;
  bodies: Life[];
}

export const LIVES = "lives";
const KEPT = 10;
const BAR = 1e5;
const DIGITS = 5;
const SEA = /^(?:ocean|sea|eyeball|living) /;

const rounded = (value: number) => Number(value.toPrecision(DIGITS));
const agedOf = (time: number | null | undefined) =>
  time === null || time === undefined ? null : rounded(time / GIGAYEAR);
const isLiving = ({ since }: Life) => since !== null;
const isSea = ({ kind }: Life) => SEA.test(kind);
const solidIn = (bodies: Life[]) => bodies.filter(({ solid }) => solid).length;
const keyOf = ({ seed, name }: Life) => `${seed} ${name}`;

export function livesOf(bodies: Pick<Body, "name" | "physics">[], seed: number): Life[] {
  return bodies
    .filter(({ physics }) => !starborn(physics))
    .map(({ name, physics }) => ({
      seed,
      name,
      kind: classOf(physics),
      solid: !wrapped(physics),
      mass: rounded(physics.mass / EARTH_MASS),
      orbit: rounded(physics.orbit / ASTRONOMICAL_UNIT),
      gas: rounded(physics.gas),
      lost: rounded(physics.lost / EARTH_MASS),
      heat: rounded(physics.heat),
      air: rounded(physics.air / BAR),
      oxygen: rounded(partialOf(physics, GASES.indexOf("oxygen")) / BAR),
      water: rounded((physics.ice * physics.mass) / EARTH_OCEAN),
      open: rounded(openOf(physics)),
      ice: rounded(iceOf(physics)),
      age: rounded(physics.age / GIGAYEAR),
      since: agedOf(physics.biota?.since),
      ended: agedOf(physics.biota?.ended),
      cause: physics.biota?.cause ?? null,
    }));
}

export function livesListed(listed: Listed, bodies: Life[]): Lives {
  const sorted = [...bodies].sort(
    (one, two) => one.seed - two.seed || (one.name < two.name ? -1 : one.name > two.name ? 1 : 0),
  );
  return {
    ...listed,
    living: sorted.filter(isLiving).length,
    seas: sorted.filter(isSea).length,
    bodies: sorted,
  };
}

export function livesText({ bodies, ...head }: Lives): string {
  const lines = bodies.map((body) => `    ${JSON.stringify(body)}`);
  const said = Object.entries(head).map(
    ([name, value]) => `  ${JSON.stringify(name)}: ${JSON.stringify(value)}`,
  );
  return `{\n${said.join(",\n")},\n  "bodies": [\n${lines.join(",\n")}\n  ]\n}\n`;
}

export function listsIn(folder: string): string[] {
  const names = existsSync(folder) ? readdirSync(folder) : [];
  return names.filter((name) => name.startsWith(`${LIVES}-`)).map((name) => join(folder, name));
}

export function livesKept(lives: Lives, folder: string): string {
  const { set, systems, detail, code } = lives;
  const path = join(folder, `${LIVES}-${set}-${systems}-${detail}-${code}.json`);
  mkdirSync(folder, { recursive: true });
  writeFileSync(path, livesText(lives));
  const lists = listsIn(folder)
    .map((list) => ({ list, time: statSync(list).mtimeMs }))
    .sort((one, two) => two.time - one.time);
  for (const { list } of lists.slice(KEPT)) {
    rmSync(list, { force: true });
  }
  return path;
}

export function livesIn(path: string): Lives {
  return JSON.parse(readFileSync(path, "utf8")) as Lives;
}

export function livesLine({ living, seas, bodies, detail }: Lives, path: string): string {
  return `${living} living bodies and ${seas} open seas of ${solidIn(bodies)} solid bodies, at detail ${detail}, listed in ${path}`;
}

function listedLine(lives: Lives): string {
  const { set, systems, detail, code, commit, living, seas, bodies, ended = [] } = lives;
  const without =
    ended.length === 0 ? "" : ` but for the seeds over their time (${ended.join(", ")})`;
  return `${living} living, ${seas} open seas, ${solidIn(bodies)} solid bodies: ${systems} systems${without} of the set ${set} at detail ${detail}, code ${code}, over commit ${commit}`;
}

function bodyLine(body: Life | undefined): string {
  if (body === undefined) {
    return "missing";
  }
  const { kind, heat, air, oxygen, water, open, ice, since, ended, cause } = body;
  const life =
    since !== null
      ? `alive since ${since}`
      : ended !== null
        ? `life ended at ${ended}${cause === null ? "" : `, ${cause}`}`
        : "no life";
  return `${kind}, ${heat} K, ${air} bar, oxygen ${oxygen}, water ${water}, open ${open}, ice ${ice}, ${life}`;
}

export function apartLines(one: Lives, two: Lives): string[] {
  if (one.set !== two.set || one.systems !== two.systems) {
    throw new Error(
      `The lists are of other systems: ${one.systems} of the set ${one.set}, ${two.systems} of the set ${two.set}.`,
    );
  }
  const [first, second] = [one, two].map(
    ({ bodies }) => new Map(bodies.map((body) => [keyOf(body), body])),
  );
  const told = (title: string, holds: (body: Life) => boolean): string[] => {
    const only = (here: Map<string, Life>, there: Map<string, Life>) =>
      [...here].filter(([key, body]) => {
        const other = there.get(key);
        return holds(body) && (other === undefined || !holds(other));
      });
    return [
      [`${title} in the first alone`, only(first, second)] as const,
      [`${title} in the second alone`, only(second, first)] as const,
    ].flatMap(([said, some]) => [
      `${said}: ${some.length}`,
      ...some.flatMap(([key]) => [
        `  ${key}, at ${(first.get(key) ?? second.get(key))?.age}`,
        `    first:  ${bodyLine(first.get(key))}`,
        `    second: ${bodyLine(second.get(key))}`,
      ]),
    ]);
  };
  const missing = (here: Map<string, Life>, there: Map<string, Life>) =>
    [...here.keys()].filter((key) => !there.has(key));
  const gone = (said: string, keys: string[]) =>
    `${said}: ${keys.length}${keys.length === 0 ? "" : `: ${keys.join(", ")}`}`;
  return [
    `first:  ${listedLine(one)}`,
    `second: ${listedLine(two)}`,
    "heat in K, air and oxygen in bar, water in oceans of the Earth, open sea and ice as shares of the face, times in billion years from the birth of the system",
    ...told("living", isLiving),
    ...told("open seas", isSea),
    gone("bodies in the first alone", missing(first, second)),
    gone("bodies in the second alone", missing(second, first)),
  ];
}
