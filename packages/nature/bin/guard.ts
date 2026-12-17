import fs from "node:fs";
import { registerHooks, syncBuiltinESMExports } from "node:module";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

type Wrapped = (...args: unknown[]) => unknown;

const ROOT = fileURLToPath(new URL("../../../", import.meta.url));
const KEYED = process.env.REACH_KEYED;
const SEEN = process.env.REACH_SEEN;
const UNWATCHED = new Set(["node_modules", ".git", ".records"]);
const ACCESS = 3;
const WRITE_ONLY = 1;
const READ = ["readFileSync", "readFile", "createReadStream", "copyFileSync", "copyFile", "cpSync"];
const OPENED = ["openSync", "open"];
const PROMISED = ["readFile", "copyFile", "cp"];

function pathOf(given: unknown): string | null {
  if (typeof given === "string") {
    return resolve(given);
  }
  if (given instanceof URL) {
    return given.protocol === "file:" ? fileURLToPath(given) : null;
  }
  return Buffer.isBuffer(given) ? resolve(given.toString("utf8")) : null;
}

function reads(flags: unknown): boolean {
  if (typeof flags === "number") {
    return (flags & ACCESS) !== WRITE_ONLY;
  }
  return typeof flags !== "string" || /r|\+/.test(flags);
}

if (KEYED !== undefined && SEEN !== undefined) {
  const append = fs.appendFileSync;
  const real = fs.realpathSync.native;
  const keyed = new Set(fs.readFileSync(KEYED, "utf8").split("\n"));
  const told = new Set<string>();
  const checked = (given: unknown): void => {
    const path = pathOf(given);
    if (path === null) {
      return;
    }
    let found = path;
    try {
      found = real(path);
    } catch {}
    const inside = relative(ROOT, found);
    const parts = inside.split(sep);
    if (inside === "" || parts[0] === ".." || isAbsolute(inside)) {
      return;
    }
    const named = parts.join("/");
    if (!parts.some((part) => UNWATCHED.has(part)) && !keyed.has(named) && !told.has(named)) {
      told.add(named);
      append(SEEN, `${named}\n`);
    }
  };
  const wrapped = (host: object, name: string, opens: boolean): void => {
    const original = Reflect.get(host, name) as Wrapped;
    const guarded = function (this: unknown, ...args: unknown[]) {
      if (!opens || reads(args[1])) {
        checked(args[0]);
      }
      return original.apply(this, args);
    };
    Reflect.set(host, name, Object.assign(guarded, original));
  };
  for (const name of READ) {
    wrapped(fs, name, false);
  }
  for (const name of OPENED) {
    wrapped(fs, name, true);
  }
  for (const name of PROMISED) {
    wrapped(fs.promises, name, false);
  }
  wrapped(fs.promises, "open", true);
  syncBuiltinESMExports();
  registerHooks({
    load(url, context, next) {
      if (url.startsWith("file:")) {
        checked(new URL(url));
      }
      return next(url, context);
    },
  });
}
