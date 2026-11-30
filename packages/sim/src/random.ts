export interface Random {
  next(): number;
}

export interface Stream extends Random {
  mark(): () => void;
}

export function createRandom(seed: number): Stream {
  let state = seed >>> 0;
  return {
    next() {
      state = (state + 0x6d2b79f5) >>> 0;
      let mixed = state;
      mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
      mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
      return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
    },
    mark() {
      const then = state;
      return () => {
        state = then;
      };
    },
  };
}
