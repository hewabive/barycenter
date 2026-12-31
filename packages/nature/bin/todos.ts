import { relative } from "node:path";
import type { TestEvent } from "node:test/reporters";
import { heardNone, heardWith, passedLines } from "./filed.ts";
import { brokenAsLoaded, filesAsked } from "./loaded.ts";
import { secondsLoaded } from "./loading.ts";
import { loadedLines, spentLines, spentWith } from "./spent.ts";

export default async function* todosPassed(
  events: AsyncIterable<TestEvent>,
): AsyncGenerator<string> {
  const spent = new Map<string, number>();
  const heard = heardNone();
  for await (const event of events) {
    spentWith(spent, event);
    heardWith(heard, event);
    if (event.type !== "test:pass" || event.data.todo === undefined || event.data.todo === false) {
      continue;
    }
    process.exitCode = 1;
    const { name, file, line } = event.data;
    const where = `${relative(process.cwd(), file ?? "")}:${line ?? 0}`;
    yield `\ntodo passed: "${name}" at ${where} no longer shows its fault\n`;
  }
  const asked = filesAsked();
  for (const [file, why] of await brokenAsLoaded(asked)) {
    heard.failed.add(file);
    process.exitCode = 1;
    yield `\nbroke as it loaded: ${file}, so the tests it had not declared yet did not run\n${why}\n`;
  }
  yield loadedLines(secondsLoaded());
  yield spentLines(spent);
  yield passedLines(heard, asked);
}
