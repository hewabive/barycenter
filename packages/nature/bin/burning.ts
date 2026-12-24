import { decayOf } from "../src/heat.ts";
import { CONTRACTING_HEAT, EARTH_MASS, JUPITER_MASS, SUN_GLOW, YEAR } from "../src/physics.ts";
import { curvedAlong } from "../src/spans.ts";
import { type Ladder, ladderOf } from "./cooling.ts";
import { DEUTERIUM_HEAT } from "./deuterium.ts";

interface Begun {
  age: number;
  light: number;
}

export interface Burnt {
  inner: number;
  light: number;
  radius: number;
  left: number;
}

const LADDER = { from: CONTRACTING_HEAT, least: 20, stride: 0.95 };
const SOLIDS_ICE = 0.5;
const SOLIDS_MOST = 0.6;
const FORMED = 0.33e6 * YEAR;
const STRIDE = { spent: 0.01, time: 0.02, first: 1e3 * YEAR };
const STARTS = {
  jupiters: [1, 2, 3, 5, 7, 10, 12],
  cores: [20, 33, 49, 127],
  lights: [
    [-4.47, -4.28, -4.37, -4.75, -5.03, -5.15, -5.15],
    [-4.42, -4.08, -3.99, -4.07, -4.21, -4.3, -4.31],
    [-4.4, -3.97, -3.78, -3.71, -3.77, -3.84, -3.87],
    [-4.29, -3.78, -3.44, -3.2, -3.11, -3.08, -3.09],
  ],
};

const within = (nodes: number[], value: number) =>
  Math.log(Math.max(nodes[0], Math.min(nodes[nodes.length - 1], value)));

export function startOf(mass: number, solids: number): number {
  const { jupiters, cores, lights } = STARTS;
  const heavy = within(jupiters, mass / JUPITER_MASS);
  const cored = lights.map((row) => curvedAlong(jupiters.map(Math.log), row, heavy));
  const core = within(cores, solids / EARTH_MASS);
  return SUN_GLOW * 10 ** curvedAlong(cores.map(Math.log), cored, core);
}

function burntOf({ rungs, rock }: Ladder, gas: number, begin: Begun, ages: number[]): Burnt[] {
  const last = rungs.length - 1;
  const fuel = DEUTERIUM_HEAT * gas;
  const read = (key: "inner" | "light" | "radius" | "burning", place: number) => {
    const at = Math.min(last - 1, Math.floor(place));
    return rungs[at][key] * (rungs[at + 1][key] / rungs[at][key]) ** (place - at);
  };
  const spentAt = (place: number) => {
    const at = Math.min(last - 1, Math.floor(place));
    return rungs[at].spent + (place - at) * (rungs[at + 1].spent - rungs[at].spent);
  };
  const placed = (spent: number) => {
    let at = 0;
    while (at < last - 1 && rungs[at + 1].spent <= spent) {
      at += 1;
    }
    const part = (spent - rungs[at].spent) / (rungs[at + 1].spent - rungs[at].spent);
    return at + Math.max(0, Math.min(1, part));
  };
  const dim = rungs.findIndex(({ light }) => light < begin.light);
  if (dim < 0) {
    throw new Error(`no rung is as dim as ${begin.light}`);
  }
  const bright = rungs[Math.max(0, dim - 1)].light;
  let place =
    dim === 0 ? 0 : dim - 1 + Math.log(bright / begin.light) / Math.log(bright / rungs[dim].light);
  let time = begin.age;
  let left = 1;
  return ages.map((age) => {
    while (time < age) {
      const burning = read("burning", place);
      const cooling = read("light", place) - rock * decayOf(time);
      const room = STRIDE.spent * (spentAt(place) + 0.02 * rungs[last].spent);
      const step = Math.min(
        age - time,
        STRIDE.time * time + STRIDE.first,
        room / Math.max(1, Math.abs(cooling - left * burning)),
      );
      const kept = left * Math.exp((-burning * step) / fuel);
      place = placed(spentAt(place) + cooling * step - fuel * (left - kept));
      left = kept;
      time += step;
    }
    const [inner, light, radius] = [
      read("inner", place),
      read("light", place),
      read("radius", place),
    ];
    return { inner, light, radius, left };
  });
}

export function trackAt(jupiters: number, earths: number, million: number[]): Burnt[] {
  const mass = jupiters * JUPITER_MASS;
  const solids = Math.min(SOLIDS_MOST * mass, earths * EARTH_MASS);
  const gas = mass - solids;
  return burntOf(
    ladderOf({ solids, gas, ice: SOLIDS_ICE, lit: 0 }, LADDER),
    gas,
    { age: FORMED, light: startOf(mass, solids) },
    million.map((age) => age * 1e6 * YEAR),
  );
}
