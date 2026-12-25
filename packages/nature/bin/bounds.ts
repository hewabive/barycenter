export const SYSTEM_SECONDS = 750;
export const SLOW_SECONDS = 255;

const SLOW = new RegExp(
  `^(.+): (?:(\\d+ s), over ${SLOW_SECONDS}.*|(not done within \\d+ s).*)$`,
  "gm",
);

export function slowLine(label: string, seconds: number): string | null {
  return seconds > SLOW_SECONDS
    ? `${label}: ${Math.ceil(seconds)} s, over ${SLOW_SECONDS}; it has ended, and nothing is stopped`
    : null;
}

export function slowIn(log: string): string[] {
  return [...log.matchAll(SLOW)].map(([, label, took, stopped]) => `${label}: ${took ?? stopped}`);
}
