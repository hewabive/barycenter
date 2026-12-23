export const QUALITIES = ["auto", "high", "medium", "low"] as const;
export type Quality = (typeof QUALITIES)[number];

export interface Grade {
  name: Quality;
  share: number;
  samples: number;
  maps: number;
}

const HIGH: Grade = { name: "high", share: 1, samples: 4, maps: 1 };
export const GRADES: Grade[] = [
  HIGH,
  { name: "medium", share: 0.8, samples: 4, maps: 0.75 },
  { name: "low", share: 0.6, samples: 2, maps: 0.5 },
];

const LATE_GAP = 20.5;
const COUNTED = { least: 6, most: 24, span: 600 };
const HITCHES = 2;
const CALM = { least: 240, most: 3840 };
const TRIAL = 36;

export const qualityNamed = (name: string | null): Quality =>
  QUALITIES.find((one) => one === name) ?? "auto";

export interface Grader {
  quality: Quality;
  grade(still: boolean): Grade;
  note(gap: number, late?: number): void;
}

export function createGrader(quality: Quality = "auto"): Grader {
  let at = 0;
  let gaps: number[] = [];
  let calm = 0;
  let wait = CALM.least;
  let trial = 0;
  const step = (next: number) => {
    at = Math.min(GRADES.length - 1, next);
    calm = 0;
  };
  return {
    quality,
    grade(still) {
      const usual = still ? HIGH : GRADES[at];
      return GRADES.find(({ name }) => name === this.quality) ?? usual;
    },
    note(gap, late = LATE_GAP) {
      if (this.quality !== "auto") {
        gaps = [];
        return;
      }
      gaps.push(gap);
      const span = gaps.reduce((sum, one) => sum + one, 0);
      if (gaps.length < (span > COUNTED.span ? COUNTED.least : COUNTED.most)) {
        return;
      }
      const counted = gaps.length;
      const usual = gaps.sort((left, right) => left - right).slice(0, -HITCHES);
      gaps = [];
      if (usual.reduce((sum, one) => sum + one, 0) / usual.length > late) {
        wait = trial > 0 ? Math.min(CALM.most, 2 * wait) : wait;
        trial = 0;
        step(at + 1);
        return;
      }
      trial = Math.max(0, trial - counted);
      calm += counted;
      if (calm >= wait && at > 0) {
        step(at - 1);
        trial = TRIAL;
      }
    },
  };
}
