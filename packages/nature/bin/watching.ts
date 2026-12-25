import { setTimeout as paused } from "node:timers/promises";

export interface Look {
  status: string;
  jobs: { name: string; status: string; conclusion: string }[];
}

const ENDED = "completed";
const UNNAMED = "matrix.";
const LOOKED_EVERY = 20_000;

function countsOf({ jobs }: Look): string {
  const counts = new Map<string, number>();
  for (const { status } of jobs) {
    counts.set(status, (counts.get(status) ?? 0) + 1);
  }
  return [...counts]
    .sort()
    .map(([status, count]) => `${status} ${count}`)
    .join(", ");
}

export function lookLines(before: Look | null, now: Look): string[] {
  const known = new Set(
    before?.jobs.filter(({ status }) => status === ENDED).map(({ name }) => name) ?? [],
  );
  const ended = now.jobs.filter(
    ({ name, status }) => status === ENDED && !known.has(name) && !name.startsWith(UNNAMED),
  );
  const [was, is] = [before, now].map((look) =>
    look === null ? "" : `${look.status}: ${countsOf(look)}`,
  );
  return [
    ...ended.map(({ name, conclusion }) => `  ${name}: ${conclusion}`),
    ...(was === is ? [] : [is]),
  ];
}

export async function watchedTo(
  look: () => Promise<Look>,
  tell: (lines: string[]) => void,
  pause: number = LOOKED_EVERY,
): Promise<void> {
  for (let before: Look | null = null; before?.status !== ENDED; ) {
    if (before !== null) {
      await paused(pause);
    }
    const now = await look();
    tell(lookLines(before, now));
    before = now;
  }
}
