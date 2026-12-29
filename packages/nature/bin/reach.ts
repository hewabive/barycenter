import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { relative } from "node:path";
import { fileURLToPath } from "node:url";

interface Statement {
  start: number;
  end: number;
  text: string;
  words: string[];
  kind: "type" | "link" | "decl" | "root";
  name: string | null;
  from: string | null;
  bindings: { local: string; imported: string }[];
  exported: boolean;
}

interface Module {
  file: URL;
  text: string;
  statements: Statement[] | null;
  named: Map<string, number[]>;
}

export interface Reach {
  head: string;
  declarations: number;
  files: number;
  kept: Map<string, [number, number][]>;
  said: Map<string, string[]>;
}

type Parsed = Omit<Statement, "start" | "end" | "text" | "words">;

const ROOT = fileURLToPath(new URL("../../../", import.meta.url));
const FORMING = new URL("./forming.ts", import.meta.url);
const READER = new URL("../forming/sizes.ts", FORMING);
const ADAPTERS = [
  ...["disks", "ladder", "layer"].map((name) => new URL(`../forming/${name}.ts`, FORMING)),
  READER,
];
const STARRED = new URL("../forming/stars.ts", import.meta.url);
const SWEEPS = new URL("../test/", import.meta.url);
const CORE = new URL("../src/", import.meta.url).href;
const KEPT = 16;
const NAMED = /["'`](\.{1,2}\/[^"'`$\s]+\.(?:ts|json))["'`]/g;
const WORD = /[A-Za-z_$][\w$]*/y;
const SPLIT = /[\s})\]>]/;
const REGEX_AFTER = new Set([..."(,=:[!&|?{};+-*%<>~^", ""]);
const REGEX_WORDS = /^(?:return|typeof|case|do|else|in|of|void|yield)$/;
const TYPED =
  /^(?:import type\b|export type \{|(?:export )?(?:declare |interface |type [\w$]+ ?(?:<[^=]*>)? ?=))/;
const LINKED = /^(import|export) ?(?:\* ?(?:as ([\w$]+) )?|\{([^}]*)\} ?)from ?"([^"]+)"/;
const DECLARED = /^(?:export )?(?:async )?(?:function\*? ?([\w$]+)|(?:const|let|var) ([\w$]+))/;
const ARROW = /^(?:async )?(?:\([^()]*\)|[\w$]+)(?: ?:[^=]*?)? ?=>/;
const EFFECT = /\bnew\b|\bawait\b|\bdelete\b|[\w$)\]] ?[(`]|\+\+|--|[^=!<>]=(?![=>])/;
const TOLD = new Set(["says", "issues"]);
const VALUED = /\s*:/y;
const ISSUED = /_ISSUE$/;
const PURE = /\b(?:Math|Real)\.[\w$]+ ?\(/g;

function bindingsOf(listed: string): Statement["bindings"] {
  return listed
    .split(",")
    .map((part) => part.trim().split(" "))
    .filter((words) => words[0] !== "" && words[0] !== "type")
    .map((words) => ({ local: words.at(-1) ?? "", imported: words[0] }));
}

function parsed(said: string): Parsed {
  const plain = { name: null, from: null, bindings: [], exported: false };
  const linked = LINKED.exec(said);
  if (TYPED.test(said)) {
    return { ...plain, kind: "type" };
  }
  if (linked !== null) {
    const [, how, alias, listed, from] = linked;
    const star = listed === undefined ? [{ local: alias ?? "*", imported: "*" }] : [];
    const bindings = [...star, ...bindingsOf(listed ?? "")];
    const relative = from.startsWith(".") ? from : null;
    return { ...plain, kind: "link", from: relative, bindings, exported: how === "export" };
  }
  const declared = DECLARED.exec(said);
  if (declared === null) {
    return { ...plain, kind: "root" };
  }
  const given = said.slice(said.indexOf("=", declared[0].length) + 1).trim();
  const acts =
    declared[2] !== undefined && !ARROW.test(given) && EFFECT.test(given.replace(PURE, "("));
  return { ...plain, kind: acts ? "root" : "decl", name: declared[1] ?? declared[2] ?? null };
}

function scanned(text: string): Statement[] | null {
  const found: Statement[] = [];
  const nests: number[] = [];
  const parts: string[] = [];
  const words: string[] = [];
  let [depth, start, at, last] = [0, 0, 0, ""];
  let telling: { depth: number; nests: number } | null = null;
  const cut = (end: number) => {
    const said = parts.join("").trim();
    if (said !== "") {
      found.push({ ...parsed(said), start, end, text: said, words: [...words] });
    }
    [parts.length, words.length, start, last] = [0, 0, end, ""];
  };
  while (at < text.length) {
    const char = text[at];
    WORD.lastIndex = at;
    const word = /\d/.test(char) ? undefined : WORD.exec(text)?.[0];
    let next = at + 1;
    let token = word ?? char;
    if (/\s/.test(char)) {
      if (char === "\n" && depth === 0 && nests.length === 0 && !SPLIT.test(text[next] ?? " ")) {
        cut(next);
      } else if (telling === null && parts.at(-1) !== " ") {
        parts.push(" ");
      }
      at = next;
      continue;
    }
    if (char === "/" && (text[next] === "/" || text[next] === "*")) {
      const end = text[next] === "/" ? text.indexOf("\n", at) : text.indexOf("*/", at) + 2;
      at = end <= at ? text.length : end;
      continue;
    }
    if (char === '"' || char === "'" || char === "`" || (char === "}" && nests.at(-1) === depth)) {
      const close = char === "}" ? "`" : char;
      token = "a";
      if (char === "}") {
        nests.pop();
      }
      while (
        next < text.length &&
        text[next] !== close &&
        !(close === "`" && text.startsWith("${", next))
      ) {
        next += text[next] === "\\" ? 2 : 1;
      }
      if (text[next] === "$") {
        nests.push(depth);
        next += 1;
      }
      next += 1;
    } else if (char === "/" && (REGEX_AFTER.has(last) || REGEX_WORDS.test(last))) {
      let inside = false;
      while (next < text.length && (inside || text[next] !== "/") && text[next] !== "\n") {
        inside = text[next] === "[" || (inside && text[next] !== "]");
        next += text[next] === "\\" ? 2 : 1;
      }
      next += 1;
      while (/[a-z]/.test(text[next] ?? "")) {
        next += 1;
      }
    } else if (word !== undefined) {
      if (telling === null && (text[at - 1] !== "." || text.slice(at - 3, at) === "...")) {
        words.push(word);
      }
      next = at + word.length;
      VALUED.lastIndex = next;
      if (telling === null && TOLD.has(word) && "{,".includes(last || " ") && VALUED.test(text)) {
        parts.push(word);
        telling = { depth, nests: nests.length };
      }
    } else if (/\d/.test(char)) {
      while (/[\w.]/.test(text[next] ?? "")) {
        next += 1;
      }
    } else {
      if (telling?.depth === depth && telling.nests === nests.length && ",)]}".includes(char)) {
        telling = null;
      }
      depth += "([{".includes(char) ? 1 : ")]}".includes(char) ? -1 : 0;
    }
    if (next > text.length || depth < 0) {
      return null;
    }
    if (telling === null) {
      parts.push(text.slice(at, next));
    }
    last = token;
    at = next;
  }
  cut(text.length);
  return depth === 0 && nests.length === 0 ? found : null;
}

const textOf = (file: URL) => readFileSync(file, "utf8");

export function reachOf(
  entries: URL[],
  left: ReadonlySet<string> = new Set(),
  read = textOf,
): Reach {
  const modules = new Map<string, Module>();
  const kept = new Map<string, Set<number>>();
  const work: [Module, number][] = [];
  const keep = (module: Module, at: number) => {
    const marks = kept.get(module.file.href);
    if (marks !== undefined && !marks.has(at)) {
      marks.add(at);
      work.push([module, at]);
    }
  };
  const moduleOf = (file: URL): Module | null => {
    const known = modules.get(file.href);
    if (known !== undefined || left.has(file.href) || !existsSync(file)) {
      return known ?? null;
    }
    const text = read(file);
    const statements = file.pathname.endsWith(".ts") ? scanned(text) : null;
    const named = new Map<string, number[]>();
    for (const [at, { name, kind }] of (statements ?? []).entries()) {
      if (name !== null && kind !== "type") {
        named.set(name, [...(named.get(name) ?? []), at]);
      }
    }
    const module = { file, text, statements, named };
    modules.set(file.href, module);
    kept.set(file.href, new Set());
    for (const [at, { kind, from }] of (statements ?? []).entries()) {
      if (kind === "root") {
        keep(module, at);
      }
      if (kind === "link" && from !== null) {
        moduleOf(new URL(from, file));
      }
    }
    return module;
  };
  const whole = (file: URL) => {
    const module = moduleOf(file);
    for (const [at, { kind }] of (module?.statements ?? []).entries()) {
      if (module !== null && (kind === "decl" || kind === "root")) {
        keep(module, at);
      }
    }
  };
  const linked = (module: Module, local: string, exported: boolean) =>
    (module.statements ?? []).flatMap(({ kind, from, bindings, exported: out }) =>
      kind === "link" && out === exported && from !== null
        ? bindings
            .filter((one) => one.local === local || (exported && one.local === "*"))
            .map((one) => ({ ...one, from: new URL(from, module.file) }))
        : [],
    );
  const resolve = (file: URL, name: string, seen: Set<string>): void => {
    const module = moduleOf(file);
    if (module === null || seen.has(`${file.href} ${name}`)) {
      return;
    }
    seen.add(`${file.href} ${name}`);
    const named = module.named.get(name) ?? [];
    const through = named.length > 0 ? [] : linked(module, name, true);
    if (module.statements === null || (named.length === 0 && through.length === 0)) {
      whole(file);
    }
    for (const at of named) {
      keep(module, at);
    }
    for (const { from, imported, local } of through) {
      if (imported === "*" && local !== "*") {
        whole(from);
      } else {
        resolve(from, imported === "*" ? name : imported, seen);
      }
    }
  };
  for (const entry of entries) {
    whole(entry);
  }
  for (let step = work.pop(); step !== undefined; step = work.pop()) {
    const [module, at] = step;
    const { start, end, words } = (module.statements ?? [])[at];
    for (const [, path] of module.text.slice(start, end).matchAll(NAMED)) {
      whole(new URL(path, module.file));
    }
    for (const word of new Set(words)) {
      for (const index of module.named.get(word) ?? []) {
        keep(module, index);
      }
      for (const { from, imported } of linked(module, word, false)) {
        if (imported === "*") {
          whole(from);
        } else {
          resolve(from, imported, new Set());
        }
      }
    }
  }
  const hash = createHash("sha256");
  const ranges = new Map<string, [number, number][]>();
  const texts = new Map<string, string[]>();
  let declarations = 0;
  for (const href of [...modules.keys()].sort()) {
    const { file, text, statements } = modules.get(href) as Module;
    const marks = [...(kept.get(href) ?? [])]
      .sort((one, two) => one - two)
      .map((at) => (statements ?? [])[at]);
    const parts =
      statements === null
        ? [text]
        : marks.filter(({ name }) => !ISSUED.test(name ?? "")).map(({ text: said }) => said);
    hash.update(`${relative(ROOT, fileURLToPath(file))} ${parts.length}\n${parts.join("\n")}\n`);
    declarations += parts.length;
    texts.set(href, parts);
    ranges.set(
      href,
      statements === null ? [[0, text.length]] : marks.map(({ start, end }) => [start, end]),
    );
  }
  const head = hash.digest("hex").slice(0, KEPT);
  return { head, declarations, files: modules.size, kept: ranges, said: texts };
}

export function formingReach(adapter: URL, stars: boolean): Reach {
  const others = ADAPTERS.filter(({ href }) => href !== adapter.href).map(({ href }) => href);
  return reachOf([FORMING], new Set(stars ? others : [...others, STARRED.href]));
}

export function readingReach(): Reach {
  return reachOf([READER]);
}

export function outsideHead({ said }: Reach): string {
  const hash = createHash("sha256");
  for (const [href, parts] of said) {
    if (!href.startsWith(CORE)) {
      hash.update(`${relative(ROOT, fileURLToPath(href))} ${parts.length}\n${parts.join("\n")}\n`);
    }
  }
  return hash.digest("hex").slice(0, KEPT);
}

export function sweepsReach(): Reach {
  const sweeps = readdirSync(SWEEPS)
    .filter((name) => name.endsWith(".sweep.ts"))
    .map((name) => new URL(name, SWEEPS));
  return reachOf([...sweeps, new URL("./spawned.ts", import.meta.url)]);
}

export function sweepsFilesNow(): string[] {
  return [...sweepsReach().kept.keys()].map((href) => relative(ROOT, fileURLToPath(href)));
}

export function sweepsKeyNow(): string {
  return `${sweepsReach().head}-${process.version}`;
}
