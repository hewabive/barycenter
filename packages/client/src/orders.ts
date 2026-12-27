import type { GatheredZone, GatheringRecord } from "@barycenter/nature";
import { address, type Choice } from "./choice.ts";
import type { Scales } from "./making.ts";

export interface Made {
  scales: Scales | null;
}

export interface Risen {
  zones: GatheringRecord[];
  unformed: number[];
}

const UNTOLD: Risen = { zones: [], unformed: [] };

export type Word = Made | Risen;

export const gatheredBy = (told: GatheredZone[]): Risen => ({
  zones: told.flatMap(({ record }) =>
    record === null || record.bodies.length === 0 ? [] : [record],
  ),
  unformed: told.every(({ record }) => record === null) ? (told[0]?.stars ?? []) : [],
});

export interface Hand {
  make(choice: Choice): void;
  stop(): void;
}

export interface Orders {
  ask(choice: Choice): void;
  drop(): void;
}

export const madeFrom = (choice: Choice): string => address({ ...choice, real: false });

const lineOf = (choice: Choice): string => madeFrom({ ...choice, age: null });

export function createOrders(
  hire: (heard: (word: Word) => void) => Hand,
  done: (choice: Choice, made: Made, risen: Risen) => void,
  risen: (choice: Choice, told: Risen) => void = () => {},
): Orders {
  let hand: Hand | null = null;
  let doing: Choice | null = null;
  let wanted: Choice | null = null;
  let record = UNTOLD;

  const dismiss = () => {
    hand?.stop();
    hand = null;
    doing = null;
  };
  const begin = (choice: Choice) => {
    if (hand === null) {
      const hired = hire((word) => {
        if (hand === hired) {
          heard(word);
        }
      });
      hand = hired;
    }
    doing = choice;
    record = UNTOLD;
    hand.make(choice);
  };
  const tell = () => {
    if (doing !== null && wanted !== null && madeFrom(doing) === madeFrom(wanted)) {
      risen(wanted, record);
    }
  };
  const heard = (made: Word) => {
    if ("zones" in made) {
      record = made;
      tell();
      return;
    }
    const finished = doing;
    doing = null;
    if (made.scales === null) {
      dismiss();
    }
    if (wanted === null || finished === null) {
      return;
    }
    if (madeFrom(finished) === madeFrom(wanted)) {
      const choice = wanted;
      wanted = null;
      done(choice, made, record);
    } else {
      begin(wanted);
    }
  };

  return {
    ask(choice) {
      wanted = choice;
      if (doing !== null && lineOf(doing) !== lineOf(choice)) {
        dismiss();
      }
      if (doing === null) {
        begin(choice);
      } else if (record !== UNTOLD) {
        tell();
      }
    },
    drop() {
      wanted = null;
    },
  };
}
