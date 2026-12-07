import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import * as Real from "../src/real.ts";

type Reference = [number, number] | [number, number, number];

const KERNEL: Record<string, (...values: number[]) => number> = { ...Real };
const SOURCE = new URL("../src/", import.meta.url);
const REFERENCES: Record<string, Reference[]> = JSON.parse(
  readFileSync(new URL("./real.json", import.meta.url), "utf8"),
);
const NEAREST = new Set(["exp", "log", "sin", "cos", "atan2"]);
const POWER_CLOSE = 1e-15;
const NORMAL_LEAST = 2 ** -1022;
const APPROXIMATED = [
  "exp",
  "expm1",
  "log",
  "log1p",
  "log2",
  "log10",
  "cbrt",
  "sin",
  "cos",
  "tan",
  "asin",
  "acos",
  "atan",
  "atan2",
  "sinh",
  "cosh",
  "tanh",
  "asinh",
  "acosh",
  "atanh",
  "hypot",
  "pow",
];
const SPECIAL = [
  Number.NaN,
  0,
  -0,
  Infinity,
  -Infinity,
  1,
  -1,
  2,
  -2,
  0.5,
  -0.5,
  Number.MIN_VALUE,
  -Number.MIN_VALUE,
  Number.MAX_VALUE,
  -Number.MAX_VALUE,
];

const WORD = new BigInt64Array(1);
const FLOAT = new Float64Array(WORD.buffer);

function orderedOf(value: number): bigint {
  FLOAT[0] = value;
  const word = WORD[0];
  return word < 0n ? -(word & 0x7fffffffffffffffn) : word;
}

function ulpsApart(one: number, two: number): number {
  const apart = orderedOf(one) - orderedOf(two);
  return Number(apart < 0n ? -apart : apart);
}

function edgeOf(value: number): boolean {
  return !Number.isFinite(value) || value === 0;
}

function kernelOf(name: string, inputs: number[]): number {
  return KERNEL[name](...inputs);
}

test("nature computes every function the language leaves to engines in its own kernel", () => {
  const words = new RegExp(`\\bMath\\.(${APPROXIMATED.join("|")})\\b`);
  const found = readdirSync(SOURCE)
    .filter((file) => file.endsWith(".ts") && file !== "real.ts")
    .flatMap((file) =>
      readFileSync(new URL(file, SOURCE), "utf8")
        .split("\n")
        .flatMap((line, at) =>
          words.test(line) || line.includes("**") ? [`${file}:${at + 1}`] : [],
        ),
    );
  assert.deepEqual(found, []);
});

test("the kernel stays within its bound of the correctly rounded value", () => {
  const missed: string[] = [];
  for (const [name, references] of Object.entries(REFERENCES)) {
    for (const reference of references) {
      const inputs = reference.slice(0, -1);
      const wanted = reference[reference.length - 1];
      const found = kernelOf(name, inputs);
      const apart = ulpsApart(found, wanted);
      const close =
        name === "pow" && Math.abs(wanted) >= NORMAL_LEAST
          ? Math.abs(found - wanted) <= POWER_CLOSE * Math.abs(wanted)
          : apart <= (NEAREST.has(name) || name === "pow" ? 1 : 2);
      if (!close || Number.isNaN(found) !== Number.isNaN(wanted)) {
        missed.push(`${name}(${inputs.join(", ")}) = ${found}, wanted ${wanted}`);
      }
    }
  }
  assert.deepEqual(missed, []);
  assert.equal(Object.keys(REFERENCES).length, 19);
});

test("the kernel gives what the language fixes for special values", () => {
  const engine = Math as unknown as Record<string, (...values: number[]) => number>;
  const missed = Object.keys(REFERENCES).flatMap((name) => {
    const pairs = ["atan2", "hypot", "pow"].includes(name)
      ? SPECIAL.flatMap((one) => SPECIAL.map((two) => [one, two]))
      : SPECIAL.map((one) => [one]);
    return pairs.flatMap((inputs) => {
      const wanted = engine[name](...inputs);
      const found = kernelOf(name, inputs);
      const fixed = [...inputs, wanted, found].some(edgeOf);
      return fixed && !Object.is(found, wanted)
        ? [`${name}(${inputs.join(", ")}) = ${found}, wanted ${wanted}`]
        : [];
    });
  });
  assert.deepEqual(missed, []);
});

test("the kernel takes small whole powers and halves exactly as products and roots", () => {
  for (const base of [0.1, 3, 1.5e10, -7.25, 1e-30]) {
    assert.equal(Real.pow(base, 2), base * base);
    assert.equal(Real.pow(base, 3), base * base * base);
    assert.equal(Real.pow(Math.abs(base), 0.5), Math.sqrt(Math.abs(base)));
    assert.equal(Real.pow(base, -1), 1 / base);
  }
  assert.equal(Real.pow(2, 10), 1024);
  assert.equal(Real.pow(-0, 0.5), 0);
  assert.equal(Real.pow(-Infinity, 0.5), Infinity);
});
