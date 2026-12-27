export interface Gathering {
  time: number;
  orbit: number;
  stretch: number;
  pebbles: number[];
  boulders: number[];
  stirred: number;
  fresh: number;
  gas: number;
}

export interface Recorder {
  note(entry: Gathering): void;
  leap(entry: Gathering): void;
  told(): Gathering[];
}

export const WITHIN = 0.01;

const sumOf = (masses: number[]) => masses.reduce((sum, mass) => sum + mass, 0);

export const solidsIn = ({ pebbles, boulders }: Gathering) => sumOf(pebbles) + sumOf(boulders);

export function sweptIn(growth: Gathering[], from: number, to: number): number[] {
  const [before, after] = [from, to].map((time) => gatheredAt(growth, time));
  return after.boulders.map(
    (mass, band) => mass - before.boulders[band] + after.pebbles[band] - before.pebbles[band],
  );
}

const CHANNELS = 6;

function channelsTo(values: Float64Array, entry: Gathering): void {
  const { pebbles, boulders } = entry;
  const bands = pebbles.length;
  let solids = 0;
  for (let band = 0; band < bands; band++) {
    values[CHANNELS + band] = pebbles[band];
    values[CHANNELS + bands + band] = boulders[band];
    solids += pebbles[band] + boulders[band];
  }
  values[0] = solids;
  values[1] = entry.orbit;
  values[2] = entry.stretch;
  values[3] = entry.stirred;
  values[4] = entry.fresh;
  values[5] = entry.gas;
}

function slacksTo(slacks: Float64Array, values: Float64Array, least: number): void {
  const solids = Math.max(least, values[0]);
  slacks.fill(WITHIN * solids);
  slacks[1] = WITHIN * values[1];
  slacks[2] = WITHIN;
  slacks[3] = WITHIN * values[3];
  slacks[5] = WITHIN * (solids + values[5]);
}

export function recorderOf(first: Gathering, least = 0): Recorder {
  const kept = [first];
  let origin = first;
  let latest = first;
  const count = CHANNELS + 2 * first.pebbles.length;
  const [from, values, slacks, low, high] = Array.from(
    { length: 5 },
    () => new Float64Array(count),
  );
  const open = (entry: Gathering) => {
    origin = entry;
    latest = entry;
    channelsTo(from, entry);
    low.fill(Number.NEGATIVE_INFINITY);
    high.fill(Number.POSITIVE_INFINITY);
  };
  const strays = (span: number) => {
    for (let at = 0; at < count; at++) {
      const pace = (values[at] - from[at]) / span;
      if (pace < low[at] || pace > high[at]) {
        return true;
      }
    }
    return false;
  };
  const keep = () => {
    if (latest !== origin) {
      kept.push(latest);
      open(latest);
    }
  };
  open(first);
  return {
    note: (entry) => {
      if (!(entry.time > latest.time)) {
        return;
      }
      channelsTo(values, entry);
      slacksTo(slacks, values, least);
      if (strays(entry.time - origin.time)) {
        keep();
      }
      const span = entry.time - origin.time;
      for (let at = 0; at < count; at++) {
        const pace = (values[at] - from[at]) / span;
        const slack = slacks[at] / span;
        low[at] = Math.max(low[at], pace - slack);
        high[at] = Math.min(high[at], pace + slack);
      }
      latest = entry;
    },
    leap: (entry) => {
      keep();
      kept.push(entry);
      open(entry);
    },
    told: () => (latest === origin ? [...kept] : [...kept, latest]),
  };
}

export function thinnedOf(growth: Gathering[], whole: number): Gathering[] {
  const recorder = recorderOf(growth[0], whole);
  for (const [at, entry] of growth.slice(1).entries()) {
    if (entry.time > growth[at].time) {
      recorder.note(entry);
    } else {
      recorder.leap(entry);
    }
  }
  return recorder.told();
}

export function gatheredAt(growth: Gathering[], time: number): Gathering {
  let [next, past] = [0, growth.length];
  while (next < past) {
    const middle = (next + past) >> 1;
    [next, past] = growth[middle].time > time ? [next, middle] : [middle + 1, past];
  }
  if (next === 0 || next === growth.length) {
    return growth[Math.max(0, next - 1)];
  }
  const [before, after] = [growth[next - 1], growth[next]];
  const share = (time - before.time) / (after.time - before.time);
  const between = (one: number, two: number) => one + share * (two - one);
  const blended = (one: number[], two: number[]) => one.map((mass, at) => between(mass, two[at]));
  return {
    time,
    orbit: between(before.orbit, after.orbit),
    stretch: between(before.stretch, after.stretch),
    pebbles: blended(before.pebbles, after.pebbles),
    boulders: blended(before.boulders, after.boulders),
    stirred: between(before.stirred, after.stirred),
    fresh: between(before.fresh, after.fresh),
    gas: between(before.gas, after.gas),
  };
}
