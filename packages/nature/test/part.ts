import { SYSTEM_SECONDS } from "../bin/bounds.ts";
import { watch } from "../bin/watch.ts";

const [never, done, ...seeds] = process.argv.slice(2).map(Number);
for (const seed of seeds.slice(done)) {
  if (seed < 0) {
    throw new Error(`seed ${seed} cannot be laid`);
  }
  if (seed === never) {
    watch("system", `seed ${seed} of a given share`, Date.now() - 1000 * SYSTEM_SECONDS);
  }
  for (let turns = 0; seed === never; turns += 1) {
    Math.sqrt(turns);
  }
  process.stdout.write(`${JSON.stringify({ seed })}\n`);
}
