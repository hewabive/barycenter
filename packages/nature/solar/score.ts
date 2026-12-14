import type { RunName } from "../src/solar.ts";
import type { Line, Part, Reader, Status } from "./card.ts";

export type Values = Record<string, (number | null)[]>;
export type Told = Partial<Record<RunName, Values>>;
export type Verdict = "held" | "fragile" | "fails" | "set" | "recorded";

export interface Scored {
  line: Line;
  passes: number;
  verdict: Verdict;
  tuned: boolean | null;
  values: Partial<Record<RunName, (number | null)[]>>;
}

const SHOWN: Status[] = ["CS", "C", "R"];
const SEALED: Status[] = ["H"];
const HELD = 0.75;
const FRAGILE = 0.25;
const DIGITS = 3;
const PLAIN = [1e-3, 1e5];

export function chosenOf(card: Line[], sealed: boolean): Line[] {
  const statuses = sealed ? SEALED : SHOWN;
  return card.filter(({ status }) => statuses.includes(status));
}

export function valuesOf(card: Line[], read: Reader, sealed: boolean): Values {
  return Object.fromEntries(
    chosenOf(card, sealed).map(({ id, parts }) => [id, parts.map((part) => part.of(read))]),
  );
}

function within({ least, most }: Part, value: number | null): boolean {
  return (
    typeof value === "number" &&
    value >= (least ?? Number.NEGATIVE_INFINITY) &&
    value <= (most ?? Number.POSITIVE_INFINITY)
  );
}

export function passedIn(line: Line, values: (number | null)[] | undefined): boolean {
  return values !== undefined && line.parts.every((part, at) => within(part, values[at]));
}

export function verdictOf({ status, runs, anyRun }: Line, passes: number): Verdict {
  if (status === "CS") {
    return "set";
  }
  if (status === "R") {
    return "recorded";
  }
  if (anyRun) {
    return passes > 0 ? "held" : "fails";
  }
  const counted = runs.length;
  return passes >= HELD * counted ? "held" : passes >= FRAGILE * counted ? "fragile" : "fails";
}

export function scored(card: Line[], told: Told, sealed: boolean): Scored[] {
  return chosenOf(card, sealed).map((line) => {
    const valuesIn = (run: RunName) => told[run]?.[line.id];
    const passes = line.runs.filter((run) => passedIn(line, valuesIn(run))).length;
    const tuned = valuesIn("tuned");
    const values = Object.fromEntries(
      Object.entries(told).map(([run, measured]) => [run, measured?.[line.id] ?? []]),
    );
    return {
      line,
      passes,
      verdict: verdictOf(line, passes),
      tuned: tuned === undefined ? null : passedIn(line, tuned),
      values,
    };
  });
}

function said(value: number | null | undefined): string {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return "none";
  }
  const plain = value === 0 || (Math.abs(value) >= PLAIN[0] && Math.abs(value) < PLAIN[1]);
  return plain ? String(Number(value.toPrecision(DIGITS))) : value.toExponential(DIGITS - 1);
}

function boundsOf({ least, most, unit }: Part): string {
  if (unit === "yes") {
    return least === undefined ? "no" : "yes";
  }
  if (least === undefined) {
    return `at most ${said(most)} ${unit}`;
  }
  return most === undefined
    ? `${said(least)} ${unit} or more`
    : `${said(least)} to ${said(most)} ${unit}`;
}

function spanOf(values: (number | null)[]): string {
  const known = values.filter(
    (value): value is number => typeof value === "number" && !Number.isNaN(value),
  );
  if (known.length === 0) {
    return "none";
  }
  const [least, most] = [Math.min(...known), Math.max(...known)];
  return least === most ? said(least) : `${said(least)} to ${said(most)}`;
}

export function sheetOf(head: string, scores: Scored[]): string {
  const rows = scores.map(({ line, passes, verdict, tuned }) => {
    const mark = tuned === null ? "none" : tuned ? "passes" : "fails";
    return `| ${line.id} | ${line.observable} | ${line.status} | ${passes} of ${line.runs.length} | ${verdict} | ${mark} |`;
  });
  const parts = scores.flatMap(({ line, values }) =>
    line.parts.map((part, at) => {
      const counted = line.runs.map((run) => values[run]?.[at] ?? Number.NaN);
      const tuned = values.tuned?.[at];
      return `| ${line.id} | ${part.body} | ${part.measure} | ${boundsOf(part)} | ${said(values.R0?.[at])} | ${spanOf(counted)} | ${said(tuned)} |`;
    }),
  );
  return [
    head,
    "",
    "| Row | Observable | Status | Runs inside | Score | `tuned` |",
    "| --- | --- | --- | ---: | --- | --- |",
    ...rows,
    "",
    "| Row | Body | Measure | Bounds | R0 | R0 to R7 | `tuned` |",
    "| --- | --- | --- | --- | ---: | ---: | ---: |",
    ...parts,
    "",
  ].join("\n");
}

export function sealedLine(shown: string, scores: Scored[]): string {
  const count = scores.length;
  return `${shown}: ${count} held-out ${count === 1 ? "row" : "rows"}`;
}

export interface Checked {
  current: boolean;
  told: string[];
}

const HEAD = "head";
const FORM = "form";
const ROW_ID = /^\| ([^\s|]+) \|/;

function keyOf(line: string, at: number): string {
  if (at === 0) {
    return HEAD;
  }
  const id = ROW_ID.exec(line)?.[1];
  return id === undefined || id === "Row" || id.startsWith("-") ? FORM : id;
}

function linesBy(sheet: string): Map<string, string[]> {
  const by = new Map<string, string[]>();
  for (const [at, line] of sheet.split("\n").entries()) {
    const key = keyOf(line, at);
    by.set(key, [...(by.get(key) ?? []), line]);
  }
  return by;
}

export function checkedOf(shown: string, has: string | null, want: string): Checked {
  if (has === want) {
    return { current: true, told: [`${shown} holds the rows the present card and runs make.`] };
  }
  if (has === null) {
    return { current: false, told: [`${shown} is missing.`] };
  }
  const [was, now] = [has, want].map(linesBy);
  const keys = [...new Set([...now.keys(), ...was.keys()])];
  const moved = keys.filter(
    (key) => (was.get(key) ?? []).join("\n") !== (now.get(key) ?? []).join("\n"),
  );
  const lines = moved.flatMap((key) => {
    const [before, after] = [was.get(key) ?? [], now.get(key) ?? []];
    return [
      ...before.filter((line) => !after.includes(line)).map((line) => `  has:  ${line}`),
      ...after.filter((line) => !before.includes(line)).map((line) => `  want: ${line}`),
    ];
  });
  return {
    current: false,
    told: [
      `${shown} is not what the present card and runs make; moved: ${moved.join(", ")}.`,
      ...lines,
    ],
  };
}
