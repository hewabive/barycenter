export interface Threads {
  least: number;
  most: number;
}

export interface Sheet {
  name: string;
  path: string;
  args: string[];
  made: (Threads & { seconds: number; jobs: boolean }) | null;
  last?: true;
}

export const THREADS = 8;
export const REGIONS_PATH = "docs/generated/regions.md";
export const YARDSTICK_PATH = "docs/generated/yardstick.md";
export const READ = {
  forming: "docs/generated/forming.md",
  stars: "docs/generated/forming-stars.md",
  census: "docs/generated/census.md",
  regions: REGIONS_PATH,
  solar: "docs/generated/solar.md",
  page: "docs/nature/disk-regions.md",
  gas: "docs/nature/disk-gas.md",
  given: "docs/nature/disk-light.md",
  birth: "docs/nature/disk-birth.md",
  end: "docs/nature/disk-end.md",
};

const census = (seconds: number) => ({ least: 4, most: 4, seconds, jobs: true });
const forming = (seconds: number) => ({ least: 2, most: THREADS, seconds, jobs: true });

export const SHEETS: Sheet[] = [
  { name: "solar", path: "docs/generated/solar.md", args: ["solar"], made: null },
  { name: "gate-sheet", path: "docs/generated/gate.md", args: ["gate", "--sheet"], made: null },
  { name: "census", path: "docs/generated/census.md", args: ["census"], made: census(300) },
  {
    name: "census-empirical",
    path: "docs/generated/census-empirical.md",
    args: ["census", "--layout", "empirical"],
    made: census(360),
  },
  { name: "forming", path: "docs/generated/forming.md", args: ["forming"], made: forming(240) },
  {
    name: "forming-stars",
    path: "docs/generated/forming-stars.md",
    args: ["forming", "--stars"],
    made: forming(600),
  },
  {
    name: "forming-ladder",
    path: "docs/generated/forming-ladder.md",
    args: ["forming", "--layout", "ladder"],
    made: forming(25),
  },
  {
    name: "forming-stars-ladder",
    path: "docs/generated/forming-stars-ladder.md",
    args: ["forming", "--layout", "ladder", "--stars"],
    made: forming(15),
  },
  {
    name: "forming-layer",
    path: "docs/generated/forming-layer.md",
    args: ["forming", "--layout", "layer"],
    made: forming(40),
  },
  {
    name: "forming-stars-layer",
    path: "docs/generated/forming-stars-layer.md",
    args: ["forming", "--layout", "layer", "--stars"],
    made: forming(25),
  },
  {
    name: "regions",
    path: REGIONS_PATH,
    args: ["regions"],
    made: { least: 2, most: 4, seconds: 200, jobs: true },
  },
  { name: "yardstick", path: YARDSTICK_PATH, args: ["yardstick"], made: null, last: true },
];
