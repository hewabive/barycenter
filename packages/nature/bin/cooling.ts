import { HYDROGEN_ADIABATS } from "../src/adiabats.ts";
import { gasStateOf } from "../src/envelope.ts";
import { decayOf } from "../src/heat.ts";
import { envelopedOf, ownOf } from "../src/interior.ts";
import { GRAVITY, glowOf, YEAR } from "../src/physics.ts";
import { gasDense, quietOf, rowAt, warmAt } from "../src/quiet.ts";
import { burntAt } from "./deuterium.ts";

export interface Wrapped {
  solids: number;
  gas: number;
  ice: number;
  lit: number;
}

interface Rung {
  inner: number;
  light: number;
  spent: number;
  radius: number;
  high: number;
  deep: number;
  burning: number;
}

export interface Ladder {
  rungs: Rung[];
  rock: number;
}

export type Cooled = Omit<Rung, "spent" | "burning">;

interface Stack {
  gas: number;
  warmth: number;
  burning: number;
  radius: number;
}

interface Laid extends Stack {
  high: number;
  foot: number;
  deep: number;
}

const IRON = 0.325;
const HEATS = { iron: 840, rock: 1200, ice: 6000 };
const LIFT = 1.6;
const STEP = 0.08;
const TOP = Math.log(1e3);
const SKY = Math.log(1e5);
const HIGH = Math.log(2e3);
const NEAR = 0.5;
const ENTROPY = { at: 1e8, from: Math.log(300), step: 0.02, count: 240 };
const LADDER = { from: 1500, least: 2, stride: 0.9 };
const FIRST = 1e4 * YEAR;

let entropies: number[] | undefined;

function entropyAt(kelvin: number): number {
  if (entropies === undefined) {
    const { at, from, step, count } = ENTROPY;
    const worth = (heat: number) => {
      const { energy, density } = gasStateOf(at, heat);
      return energy + at / density;
    };
    entropies = [0];
    for (let index = 1; index < count; index++) {
      const low = Math.exp(from + (index - 1) * step);
      const high = low * Math.exp(step);
      entropies.push(entropies[index - 1] + (worth(high) - worth(low)) / Math.sqrt(low * high));
    }
  }
  const place = (Math.log(kelvin) - ENTROPY.from) / ENTROPY.step;
  const held = Math.max(0, Math.min(ENTROPY.count - 1.001, place));
  const index = Math.floor(held);
  return entropies[index] + (held - index) * (entropies[index + 1] - entropies[index]);
}

function stackOf(
  deep: number,
  top: number,
  under: { mass: number; radius: number },
  heats: Float64Array,
  denses: Float64Array,
): Stack {
  let [radius, mass, warmth, burning] = [under.radius, under.mass, 0, 0];
  let depth = deep;
  while (depth > top) {
    const place = (depth - TOP) / STEP;
    const next = Math.max(top, TOP + (Math.ceil(place - 1e-9) - 1) * STEP);
    const middle = ((depth + next) / 2 - TOP) / STEP;
    const index = Math.floor(middle);
    const part = middle - index;
    const dense = denses[index] ** (1 - part) * denses[index + 1] ** part;
    const kelvin = heats[index] + (heats[index + 1] - heats[index]) * part;
    const pressure = Math.exp((depth + next) / 2);
    const half = ((pressure * radius * radius) / (dense * GRAVITY * mass)) * (depth - next) * 0.5;
    const wide = radius + Math.min(half, 0.5 * radius);
    const held = mass + 4 * Math.PI * radius * radius * dense * half;
    const rise = Math.min(
      (pressure * wide * wide * (depth - next)) / (dense * GRAVITY * held),
      radius,
    );
    const shell = 4 * Math.PI * wide * wide * dense * rise;
    mass += shell;
    warmth += kelvin * shell;
    burning += burntAt(dense, kelvin) * shell;
    radius += rise;
    depth = next;
  }
  return { gas: mass - under.mass, warmth, burning, radius };
}

function laidOf({ solids, gas, ice, lit }: Wrapped, inner: number): Laid | null {
  const mass = solids + gas;
  const dry = (solids * (1 - ice)) / mass;
  const shares = {
    iron: IRON * dry,
    rock: (1 - IRON) * dry,
    ice: (solids * ice) / mass,
    gas: gas / mass,
  };
  const { held, radius, layers } = envelopedOf(mass, shares, inner, lit);
  const first = layers.findIndex(({ matter }) => matter === "gas" || matter === "metal");
  if (!held || first < 1) {
    return null;
  }
  const still = quietOf(ownOf(inner, lit, mass), lit, (GRAVITY * mass) / (radius * radius));
  const place = rowAt(HYDROGEN_ADIABATS, still.foot, still.footing);
  const heatAt = (pascals: number) =>
    pascals < still.foot ? still.heat(pascals) : warmAt(HYDROGEN_ADIABATS, place, pascals);
  const under = { mass: solids, radius: layers[first - 1].radius };
  let [low, high] = [-NEAR, NEAR].map((off) => Math.log(layers[first].pressure) + off);
  const pressures = Array.from({ length: Math.ceil((high - TOP) / STEP) + 2 }, (_, index) =>
    Math.exp(TOP + index * STEP),
  );
  const heats = Float64Array.from(pressures, heatAt);
  const denses = Float64Array.from(pressures, (pascals, index) => gasDense(pascals, heats[index]));
  while (high - low > 1e-7) {
    const middle = (low + high) / 2;
    if (stackOf(middle, SKY, under, heats, denses).gas < gas) {
      low = middle;
    } else {
      high = middle;
    }
  }
  const foot = heatAt(Math.exp(low));
  return {
    ...stackOf(low, SKY, under, heats, denses),
    radius,
    high: stackOf(low, HIGH, under, heats, denses).radius,
    foot,
    deep: warmAt(HYDROGEN_ADIABATS, rowAt(HYDROGEN_ADIABATS, Math.exp(low), foot), ENTROPY.at),
  };
}

export function ladderOf(body: Wrapped, { from, least, stride } = LADDER): Ladder {
  const { solids, ice } = body;
  const dry = 1 - ice;
  const heat =
    solids * (dry * LIFT * (IRON * HEATS.iron + (1 - IRON) * HEATS.rock) + ice * HEATS.ice);
  const rungs: Rung[] = [];
  let before: Laid | null = null;
  let spent = 0;
  for (let inner = from; inner > least; inner *= stride) {
    const now = laidOf(body, inner);
    if (now === null) {
      continue;
    }
    if (before !== null) {
      const drop = Math.max(0, entropyAt(before.deep) - entropyAt(now.deep));
      spent +=
        (drop * (before.warmth + now.warmth)) / 2 + heat * Math.max(0, before.foot - now.foot);
    }
    const { radius, high, deep, burning } = now;
    rungs.push({ inner, light: glowOf(radius, inner), spent, radius, high, deep, burning });
    before = now;
  }
  return { rungs, rock: solids * dry * (1 - IRON) };
}

export function cooledOf(
  { rungs, rock }: Ladder,
  ages: number[],
  begin: { age: number; light: number },
): Cooled[] {
  const last = rungs.length - 1;
  const whole = rungs[last].spent;
  const between = (value: number, one: number, two: number) =>
    Math.max(Math.min(one, two), Math.min(Math.max(one, two), value));
  const read = (key: keyof Rung, place: number) => {
    const at = Math.min(last - 1, Math.floor(place));
    return rungs[at][key] * (rungs[at + 1][key] / rungs[at][key]) ** (place - at);
  };
  const spentAt = (place: number) => {
    const at = Math.min(last - 1, Math.floor(place));
    return rungs[at].spent + (place - at) * (rungs[at + 1].spent - rungs[at].spent);
  };
  const shining = (light: number) => {
    const dim = rungs.findIndex((rung) => rung.light <= light);
    if (dim < 1) {
      return dim < 0 ? last : 0;
    }
    const bright = rungs[dim - 1].light;
    return dim - 1 + Math.log(bright / light) / Math.log(bright / rungs[dim].light);
  };
  const moved = (from: number, net: number, span: number, balance: number) => {
    const spent = between(spentAt(from) + net * span, 0, whole);
    let at = Math.min(last - 1, Math.floor(from));
    while (at < last - 1 && rungs[at + 1].spent <= spent) {
      at += 1;
    }
    while (at > 0 && rungs[at].spent > spent) {
      at -= 1;
    }
    const wide = rungs[at + 1].spent - rungs[at].spent;
    const reached = at + (wide > 0 ? between((spent - rungs[at].spent) / wide, 0, 1) : 0);
    return between(reached, from, balance);
  };
  let place = Math.min(shining(begin.light), last);
  let time = begin.age;
  return ages.map((age) => {
    while (time < age) {
      const decay = rock * decayOf(time);
      const net = read("light", place) - decay;
      const room = 2e-4 * whole + 0.03 * spentAt(place);
      const step = Math.min(
        age - time,
        0.03 * time + FIRST,
        room / Math.max(1e-300, Math.abs(net)),
      );
      const half = moved(place, net, step / 2, shining(decay));
      const later = rock * decayOf(time + step / 2);
      place = moved(place, read("light", half) - later, step, shining(later));
      time += step;
    }
    return {
      inner: read("inner", place),
      light: read("light", place),
      radius: read("radius", place),
      high: read("high", place),
      deep: read("deep", place),
    };
  });
}
