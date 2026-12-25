export interface Cut {
  name: string;
  files: string[];
  cheap?: boolean;
}

const UNEVEN = 1.3;
const GAINED = 0.95;
const CHEAP_MOST = 30;

function longestOf(seconds: number[]): number {
  return seconds.indexOf(Math.max(...seconds));
}

export function packedFiles(
  files: string[],
  spent: ReadonlyMap<string, number>,
  parts: number,
  most: number,
): { groups: string[][]; left: string[] } {
  const secondsOf = (file: string) => spent.get(file) ?? 0;
  const rising = [...files].sort((one, two) => secondsOf(one) - secondsOf(two));
  let sum = 0;
  const taken = rising.filter((file) => {
    sum += secondsOf(file);
    return secondsOf(file) <= most && sum <= parts * most;
  });
  const groups = Array.from({ length: parts }, () => ({ seconds: 0, files: [] as string[] }));
  for (const file of [...taken].reverse()) {
    const group = groups.reduce((one, two) => (two.seconds < one.seconds ? two : one));
    group.seconds += secondsOf(file);
    group.files.push(file);
  }
  return {
    groups: groups.map(({ files: held }) => held.sort()).filter((held) => held.length > 0),
    left: files.filter((file) => !taken.includes(file)),
  };
}

export function dearLines(cuts: Cut[], spent: ReadonlyMap<string, number>): string[] {
  return cuts
    .filter(({ cheap }) => cheap === true)
    .flatMap(({ name, files }) =>
      files
        .map((file) => ({ file, seconds: spent.get(file) ?? 0 }))
        .filter(({ seconds }) => seconds > CHEAP_MOST)
        .map(
          ({ file, seconds }) =>
            `dear: ${file} takes ${seconds.toFixed(0)} s in ${name}, the group of cheap files: move it to another`,
        ),
    );
}

export function unevenLines(
  all: Cut[],
  staying: ReadonlySet<string>,
  spent: ReadonlyMap<string, number>,
): string[] {
  const cuts = all.filter(({ cheap }) => cheap !== true);
  const secondsOf = (file: string) => spent.get(file) ?? 0;
  const files = cuts.map((cut) => cut.files.filter((file) => !staying.has(file)));
  const seconds = cuts.map((cut) => cut.files.reduce((sum, file) => sum + secondsOf(file), 0));
  const mean = seconds.reduce((sum, one) => sum + one, 0) / cuts.length;
  const held = cuts.map((cut) => cut.files.length);
  const longest = () => longestOf(seconds.map((one, at) => (held[at] > 1 ? one : 0)));
  const first = longest();
  if (seconds[first] <= UNEVEN * mean) {
    return [];
  }
  const moves: string[] = [];
  for (;;) {
    const from = longest();
    const [best] = files[from]
      .flatMap((file) =>
        cuts.map((_, to) => ({
          file,
          to,
          longer: Math.max(seconds[from] - secondsOf(file), seconds[to] + secondsOf(file)),
        })),
      )
      .filter(({ to }) => to !== from)
      .sort((one, two) => one.longer - two.longer);
    if (best === undefined || best.longer > GAINED * seconds[from]) {
      break;
    }
    const { file, to } = best;
    files[from] = files[from].filter((one) => one !== file);
    files[to].push(file);
    seconds[from] -= secondsOf(file);
    seconds[to] += secondsOf(file);
    held[from] -= 1;
    held[to] += 1;
    moves.push(
      `  move ${file}, ${secondsOf(file).toFixed(0)} s, from ${cuts[from].name} to ${cuts[to].name}`,
    );
  }
  const last = longest();
  const before = cuts[first].files.reduce((sum, file) => sum + secondsOf(file), 0);
  return [
    `uneven: ${cuts[first].name} takes ${before.toFixed(0)} s, ${(before / mean).toFixed(1)} times the mean of the groups, ${mean.toFixed(0)} s`,
    ...(moves.length === 0
      ? ["  no file free to move evens it"]
      : [...moves, `  then the longest is ${cuts[last].name}, ${seconds[last].toFixed(0)} s`]),
  ];
}
