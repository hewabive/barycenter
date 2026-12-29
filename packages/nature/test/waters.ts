import assert from "node:assert/strict";
import { bounded } from "../bin/watch.ts";
import { wrapped } from "../src/interior.ts";
import {
  BOLTZMANN,
  classOf,
  columnOf,
  DALTON,
  escapeOf,
  floodedOf,
  GIGAYEAR,
  ICE_DENSE,
  iceOf,
  MELTING,
  shareOf,
  starborn,
} from "../src/physics.ts";
import type { Body, Physics } from "../src/types.ts";
import { waterVapor } from "../src/vapor.ts";
import { spread } from "./spread.ts";
import { grownSince, sketched } from "./systems.ts";

const STEAM = 18.015 * DALTON;
const KILOMETRE = 1e6;
const EVAPORATION = 2.5e6;

export const boundAt = (mass: number, radius: number, heat: number) =>
  (escapeOf(mass, radius) ** 2 * STEAM) / (2 * BOLTZMANN * heat);

const windOf = (mass: number, radius: number, heat: number) => {
  const bound = boundAt(mass, radius, heat);
  const sound = Math.sqrt((BOLTZMANN * heat) / STEAM);
  const share = Math.min(1 / Math.sqrt(2 * Math.PI), (bound / 2) ** 2 * Math.exp(1.5 - bound));
  return (waterVapor(heat) * share) / sound;
};

const solid = ({ physics }: Body) => !starborn(physics) && !wrapped(physics);
export const outsideOf = ({ ice, mass, vent }: Physics) => ice * mass - (vent?.held ?? 0);

const DIGITS = 5;
const halfStep = (told: number) =>
  told > 0 ? 0.5 * 10 ** (Math.floor(Math.log10(told)) + 1 - DIGITS) : 0;
const hiddenByDigits = ({ ice, mass, vent }: Physics) =>
  halfStep(ice) * mass + halfStep(vent?.held ?? 0);

export const losesKilometre = ({ mass, radius, age }: Physics, light: number) => {
  const bright = (light / (4 * 5.670374419e-8)) ** 0.25;
  const blown = Math.min(windOf(mass, radius, 0.95 * bright), light / 4 / EVAPORATION);
  return bright > 1.1 * MELTING && 0.01 * blown * age > KILOMETRE;
};

const litEarlier = (seed: number, { name, physics }: Body) => {
  const { bodies } = bounded(`seed ${seed} a hundredth earlier in test/waters.ts`, () =>
    sketched(seed, { star: null, age: 0.99 * physics.age }),
  );
  return bodies.find((body) => body.name === name)?.physics.light ?? 0;
};

export const layerOf = (physics: Physics) =>
  outsideOf(physics) / (ICE_DENSE * 4 * Math.PI * physics.radius ** 2);

export interface Watered {
  same: number;
  steamy: number;
  dry: number;
}

export function wateredOf(seeds: number[]): Watered {
  let same = 0;
  let steamy = 0;
  let dry = 0;
  for (const seed of seeds) {
    const [early, late] = [1, 4].map((age) =>
      bounded(
        `seed ${seed} at ${age} billion years in test/waters.ts`,
        () => sketched(seed, { star: null, age: age * GIGAYEAR }).bodies,
      ),
    );
    const [young, old] = [early, late].map((bodies) => bodies.filter(solid));
    for (const body of [...young, ...old]) {
      const { name, physics } = body;
      const label = `seed ${seed}, ${name} at ${physics.age / GIGAYEAR}`;
      const [sun] = young.includes(body) ? early : late;
      const swelling = classOf(sun.physics).endsWith("giant");
      const { mass, radius, heat, air, light } = physics;
      const outside = outsideOf(physics);
      assert.ok(outside >= -1e-4 * physics.ice * mass, `${label}: ${outside} kg outside its rock`);
      const vapor = (shareOf(physics, "water") * air * mass) / columnOf(mass, radius);
      const bright = (light / (4 * 5.670374419e-8)) ** 0.25;
      const bound = boundAt(mass, radius, bright);
      const layer = layerOf(physics);
      if (classOf(physics) === "steam world" && floodedOf(physics) === 0 && heat > 700) {
        const room = 1e-3 * outside + hiddenByDigits(physics);
        assert.ok(Math.abs(vapor - outside) < room, `${label}: ${vapor} of ${outside} kg`);
        assert.ok(bound > 34 || swelling, `${label}: ${bound}`);
        steamy += 1;
      }
      if (
        losesKilometre(physics, light) &&
        (!swelling || losesKilometre(physics, litEarlier(seed, body)))
      ) {
        assert.ok(layer < 1e-3, `${label}: ${layer} m its wind takes at ${bright} K`);
        dry += 1;
      }
      assert.ok(
        air > 0 || heat < MELTING || iceOf(physics) > 0 || layer < 100,
        `${label}: ${layer} m at ${heat} K, with no air, sea or ice`,
      );
      for (const then of physics.vent?.past ?? []) {
        const whole = physics.ice * mass + physics.lost;
        const most = whole * (1 + 1e-4) + Number.EPSILON * mass;
        assert.ok(then.water + then.held <= most, `${label} at ${then.since}`);
      }
    }
    const growing = ({ parent }: Body) => {
      const host = parent === null ? undefined : early[parent];
      return (
        host !== undefined &&
        !starborn(host.physics) &&
        grownSince(host.physics, late.find(({ name }) => name === host.name)?.physics)
      );
    };
    for (const body of young.filter((one) => !growing(one))) {
      const { name, physics } = body;
      const later = old.find((one) => one.name === name)?.physics;
      const rock = (body: Physics) => (body.rock + body.iron) * body.mass;
      if (later === undefined || Math.abs(rock(later) / rock(physics) - 1) > 1e-6) {
        continue;
      }
      const whole = (body: Physics) => body.ice * body.mass + body.lost;
      assert.ok(
        Math.abs(whole(later) - whole(physics)) <= 1e-4 * whole(physics) + 1e-9 * physics.mass,
        `seed ${seed}, ${name}: ${whole(physics)} and ${whole(later)} kg of water`,
      );
      same += 1;
    }
  }
  return { same, steamy, dry };
}

export async function wateredThrough(): Promise<Watered> {
  const seeds = Array.from({ length: 60 }, (_, at) => at + 1);
  const parts = await spread<Watered>(new URL(import.meta.url), "wateredOf", seeds, 3);
  const sum = (key: keyof Watered) => parts.reduce((total, part) => total + part[key], 0);
  return { same: sum("same"), steamy: sum("steamy"), dry: sum("dry") };
}
