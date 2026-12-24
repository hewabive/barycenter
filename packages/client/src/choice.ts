import {
  GIGAYEAR,
  LAID_FROM,
  type LaidFrom,
  type Plan,
  RUNS,
  type RunName,
  SUN_MASS,
} from "@barycenter/nature";

export const AGE_LEAST = 1e-4;
export const AGE_MOST = 13;
export const DETAIL_MOST = 16;
export const RUN_NAMES = Object.keys(RUNS) as RunName[];

export interface Choice {
  seed: number;
  star: number | null;
  age: number | null;
  real: boolean;
  detail: number;
  layout: LaidFrom;
  run: RunName | null;
}

export const planOf = ({ star, age, detail, layout }: Choice): Plan => ({
  star: star === null ? null : star * SUN_MASS,
  age: age === null ? null : age * GIGAYEAR,
  detail,
  layout,
});

export const runOf = (asked: string | null): RunName =>
  RUN_NAMES.find((name) => name === asked) ?? "R0";

export const layoutNamed = (asked: string | null): LaidFrom =>
  LAID_FROM.find((layout) => layout === asked) ?? "process";

export const choiceOf = (search: string): Choice => {
  const query = new URLSearchParams(search);
  const asked = Number.parseInt(query.get("seed") ?? "", 10);
  const given = Number.parseFloat(query.get("star") ?? "");
  const old = Number.parseFloat(query.get("age") ?? "");
  const finer = Number.parseInt(query.get("detail") ?? "", 10);
  const run = query.get("system") === "sun" ? runOf(query.get("run")) : null;
  return {
    seed: Number.isFinite(asked) ? asked : Math.floor(Math.random() * 1e6),
    star: Number.isFinite(given) && given > 0 ? Math.min(60, Math.max(0.013, given)) : null,
    age: Number.isFinite(old) && old > 0 ? Math.min(AGE_MOST, Math.max(AGE_LEAST, old)) : null,
    real: query.get("scale") === "real",
    detail: Number.isFinite(finer) ? Math.min(DETAIL_MOST, Math.max(1, finer)) : 1,
    layout: run === null ? layoutNamed(query.get("layout")) : "process",
    run,
  };
};

export const address = (next: Choice) => {
  const search = new URLSearchParams(
    next.run === null ? { seed: String(next.seed) } : { system: "sun", run: next.run },
  );
  if (next.star !== null && next.run === null) {
    search.set("star", String(next.star));
  }
  if (next.age !== null && next.run === null) {
    search.set("age", String(next.age));
  }
  if (next.layout !== "process" && next.run === null) {
    search.set("layout", next.layout);
  }
  if (next.real) {
    search.set("scale", "real");
  }
  if (next.detail > 1) {
    search.set("detail", String(next.detail));
  }
  return `?${search}`;
};
