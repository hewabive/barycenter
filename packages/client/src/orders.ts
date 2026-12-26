import { address, type Choice } from "./choice.ts";
import type { Scales } from "./making.ts";

export interface Made {
  scales: Scales | null;
}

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
  hire: (heard: (made: Made) => void) => Hand,
  done: (choice: Choice, made: Made) => void,
): Orders {
  let hand: Hand | null = null;
  let doing: Choice | null = null;
  let wanted: Choice | null = null;

  const dismiss = () => {
    hand?.stop();
    hand = null;
    doing = null;
  };
  const begin = (choice: Choice) => {
    if (hand === null) {
      const hired = hire((made) => {
        if (hand === hired) {
          heard(made);
        }
      });
      hand = hired;
    }
    doing = choice;
    hand.make(choice);
  };
  const heard = (made: Made) => {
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
      done(choice, made);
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
      }
    },
    drop() {
      wanted = null;
    },
  };
}
