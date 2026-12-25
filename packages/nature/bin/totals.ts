const BODY_LINE = /^ {4}/;

export function totalsOf(report: string[]): string[] {
  const totals = report.filter((line) => !BODY_LINE.test(line));
  const left = report.length - totals.length;
  return left === 0 ? totals : [...totals, `${left} lines of single bodies left out by --quiet`];
}
