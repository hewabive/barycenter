import { relative } from "node:path";
import { beforeEach } from "node:test";
import { isMainThread } from "node:worker_threads";
import { watch } from "./watch.ts";

if (isMainThread) {
  let file: string | undefined;
  let since = Date.now();
  watch("file", "the test files, as they load");
  beforeEach(({ filePath, fullName }) => {
    if (filePath !== file) {
      file = filePath;
      since = Date.now();
    }
    watch("file", `${relative(process.cwd(), filePath ?? "")}, in the test "${fullName}"`, since);
  });
}
