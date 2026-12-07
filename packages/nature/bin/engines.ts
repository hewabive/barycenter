import { type ChildProcess, spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer, type Server } from "node:http";
import { stripTypeScriptTypes } from "node:module";
import { tmpdir } from "node:os";
import { extname, join } from "node:path";
import { parseArgs } from "node:util";
import { MADE } from "./prints.ts";

type Prints = [label: string, print: string][];

interface Run {
  name: string;
  prints: () => Promise<Prints>;
}

const OTHERS = 300;
const TUNABLES = "glibc.cpu.hwcaps=-AVX2,-FMA";
const BROWSER_WAIT = 3_600_000;
const SOURCE = new URL("../src/", import.meta.url);
const PRINTS = new URL("./prints.ts", import.meta.url);
const TYPES: Record<string, string> = { ".js": "text/javascript", ".html": "text/html" };

const { values } = parseArgs({
  options: {
    chrome: { type: "string" },
    jobs: { type: "string", default: "3" },
  },
});
const jobs = Number(values.jobs);
if (!(Number.isInteger(jobs) && jobs >= 1)) {
  throw new Error("Use [--chrome <path of a Chrome or Chromium>] [--jobs 1..].");
}

function print(line: string): void {
  process.stdout.write(`${line}\n`);
}

function stripped(text: string): string {
  return stripTypeScriptTypes(text).replace(
    /((?:from|import)\s*\(?\s*)"(\.{1,2}\/[^"]+)\.ts"/g,
    (_, before: string, path: string) => `${before}"${path}.js"`,
  );
}

function laid(): string {
  const root = mkdtempSync(join(tmpdir(), "engines-"));
  mkdirSync(join(root, "src"));
  mkdirSync(join(root, "bin"));
  for (const file of readdirSync(SOURCE).filter((name) => name.endsWith(".ts"))) {
    const text = readFileSync(new URL(file, SOURCE), "utf8");
    writeFileSync(join(root, "src", file.replace(/\.ts$/, ".js")), stripped(text));
  }
  writeFileSync(join(root, "bin", "prints.js"), stripped(readFileSync(PRINTS, "utf8")));
  writeFileSync(
    join(root, "run.js"),
    [
      'import { othersMade, printsOf } from "./bin/prints.js";',
      "othersMade(Number(process.argv[2] ?? 0));",
      "process.stdout.write(JSON.stringify(printsOf()));",
    ].join("\n"),
  );
  writeFileSync(
    join(root, "index.html"),
    [
      "<!doctype html>",
      '<script type="module">',
      'import { printsOf } from "./bin/prints.js";',
      "const send = (path, body) => fetch(path, { method: 'POST', body });",
      "try { await send('/prints', JSON.stringify(printsOf())); }",
      "catch (error) { await send('/failed', String(error && error.stack || error)); }",
      "</script>",
    ].join("\n"),
  );
  return root;
}

function finished(child: ChildProcess): Promise<number | null> {
  return new Promise((done) => child.once("close", (code) => done(code)));
}

function nodeRun(
  root: string,
  name: string,
  flags: string[],
  env: NodeJS.ProcessEnv,
  others = 0,
): Run {
  return {
    name,
    prints: async () => {
      const child = spawn(process.execPath, [...flags, join(root, "run.js"), String(others)], {
        env: { ...process.env, ...env },
        stdio: ["ignore", "pipe", "inherit"],
      });
      const chunks: Buffer[] = [];
      child.stdout?.on("data", (chunk: Buffer) => chunks.push(chunk));
      const code = await finished(child);
      if (code !== 0) {
        throw new Error(`${name} exited with ${code}`);
      }
      return JSON.parse(Buffer.concat(chunks).toString("utf8"));
    },
  };
}

function served(root: string, answer: (path: string, body: string) => void): Promise<Server> {
  const server = createServer((request, response) => {
    const path = new URL(request.url ?? "/", "http://localhost").pathname;
    if (request.method === "POST") {
      const chunks: Buffer[] = [];
      request.on("data", (chunk: Buffer) => chunks.push(chunk));
      request.on("end", () => {
        response.end();
        answer(path, Buffer.concat(chunks).toString("utf8"));
      });
      return;
    }
    const file = join(root, path === "/" ? "index.html" : path);
    if (!file.startsWith(root)) {
      response.writeHead(403).end();
      return;
    }
    try {
      const body = readFileSync(file);
      response.writeHead(200, { "content-type": TYPES[extname(file)] ?? "text/plain" }).end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  return new Promise((done) => server.listen(0, "127.0.0.1", () => done(server)));
}

function browserRun(root: string, chrome: string): Run {
  return {
    name: "chrome",
    prints: async () => {
      let settle: (path: string, body: string) => void = () => undefined;
      const answered = new Promise<Prints>((done, fail) => {
        settle = (path, body) =>
          path === "/prints" ? done(JSON.parse(body)) : fail(new Error(body));
      });
      const server = await served(root, (path, body) => settle(path, body));
      const address = server.address();
      const port = typeof address === "object" && address !== null ? address.port : 0;
      const browser = spawn(
        chrome,
        [
          "--headless",
          "--no-first-run",
          "--no-default-browser-check",
          "--disable-extensions",
          `--user-data-dir=${join(root, "profile")}`,
          `http://127.0.0.1:${port}/index.html`,
        ],
        { stdio: "ignore", env: { ...process.env, DBUS_SESSION_BUS_ADDRESS: "disabled:" } },
      );
      const closed = finished(browser).then((code) => {
        settle("/failed", `the browser closed with ${code} before it answered`);
      });
      const timer = setTimeout(() => settle("/failed", "the browser gave no answer"), BROWSER_WAIT);
      try {
        return await answered;
      } finally {
        clearTimeout(timer);
        browser.kill("SIGTERM");
        await closed;
        server.close();
      }
    },
  };
}

async function allOf(runs: Run[]): Promise<Map<string, Prints | Error>> {
  const found = new Map<string, Prints | Error>();
  const waiting = [...runs];
  const worker = async () => {
    for (let run = waiting.shift(); run !== undefined; run = waiting.shift()) {
      const started = performance.now();
      try {
        found.set(run.name, await run.prints());
      } catch (error) {
        found.set(run.name, error instanceof Error ? error : new Error(String(error)));
      }
      print(`${run.name}: ${((performance.now() - started) / 1000).toFixed(0)} s`);
    }
  };
  await Promise.all(Array.from({ length: Math.min(jobs, runs.length) }, worker));
  return found;
}

const root = laid();
try {
  const runs = [
    nodeRun(root, "node", [], {}),
    nodeRun(root, "jitless", ["--jitless"], {}),
    nodeRun(root, "no AVX2 or FMA", [], { GLIBC_TUNABLES: TUNABLES }),
    nodeRun(root, `after ${OTHERS}`, [], {}, OTHERS),
    ...(values.chrome === undefined ? [] : [browserRun(root, values.chrome)]),
  ];
  const found = await allOf(runs);
  const names = runs.map(({ name }) => name);
  const [first] = names;
  const reference = found.get(first);
  let differs = 0;
  print(`node ${process.version}; ${MADE.length} systems; runs: ${names.join(", ")}`);
  for (const name of names) {
    const prints = found.get(name);
    if (prints instanceof Error || prints === undefined) {
      differs++;
      print(`${name}: failed: ${prints?.message ?? "no answer"}`);
    }
  }
  if (Array.isArray(reference)) {
    for (const [at, [label, wanted]] of reference.entries()) {
      const others = names.slice(1).map((name) => {
        const prints = found.get(name);
        return Array.isArray(prints) ? prints[at]?.[1] === wanted : false;
      });
      const same = others.every(Boolean);
      differs += same ? 0 : 1;
      print(`${same ? "same" : "differs"}  ${wanted}  ${label}`);
    }
  }
  print(differs === 0 ? "every run made every system alike" : `${differs} differ`);
  process.exitCode = differs === 0 ? 0 : 1;
} finally {
  rmSync(root, { recursive: true, force: true });
}
