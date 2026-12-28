import assert from "node:assert/strict";
import { GIGAYEAR, gravityOf, ICE_DENSE, starborn } from "../src/physics.ts";
import { coverOf, rockBedOf } from "../src/pour.ts";
import type { Bands, Physics } from "../src/types.ts";
import { GASES } from "../src/types.ts";
import { iceVaporOf, STEAM_GAS } from "../src/vapor.ts";
import { sketched } from "./systems.ts";

const BAR = 1e5;
const STEAM = GASES.indexOf("water");

const layerOf = ({ ice, mass, radius, vent }: Physics) =>
  (ice * mass - (vent?.held ?? 0)) / (ICE_DENSE * 4 * Math.PI * radius ** 2);

const holdsVapor = ({ mass, radius, light }: Physics) => {
  const black = (light / (4 * 5.670374e-8)) ** 0.25;
  return (6.6743e-11 * mass * 18.015 * 1.66054e-27) / (radius * 1.380649e-23 * black) > 34.6;
};

const restUnderVapor = ({ air, gases, mass, radius }: Physics, layer: number) =>
  layer - ((gases[STEAM] ?? 0) * air) / gravityOf(mass, radius) / ICE_DENSE;

const isShown = (physics: Physics, bands: Bands) => {
  const { mass, radius } = physics;
  const rest = restUnderVapor(physics, layerOf(physics));
  const sheet = 2 * Math.sqrt((2 * BAR * radius) / (ICE_DENSE * gravityOf(mass, radius)));
  return bands.flooded > 0 || bands.ice >= 0.95 || (bands.ice > 0 && rest < sheet);
};

const LEAST_LAID = 0.5;
const LEAST_MOVED = 0.01;

export function isStillIceUnshown(physics: Physics): boolean {
  const { bands, mass, radius, hottest } = physics;
  if (bands === undefined || isShown(physics, bands)) {
    return false;
  }
  const column = layerOf(physics) * ICE_DENSE;
  const noon = Math.SQRT2 * hottest;
  const flown = iceVaporOf(noon) / Math.sqrt(2 * Math.PI * STEAM_GAS * noon);
  const liquid = column * 4 * Math.PI * radius ** 2;
  return (
    flown * GIGAYEAR < LEAST_MOVED * column &&
    coverOf(liquid, mass, radius, rockBedOf(mass, radius, false, 0)) < LEAST_LAID
  );
}

export const showsWaterUnderVapor = (said: string, physics: Physics) => {
  const { air, bands } = physics;
  assert.ok(bands !== undefined, said);
  assert.ok(isShown(physics, bands), said);
  const rest = restUnderVapor(physics, layerOf(physics));
  assert.ok(rest < 1e4 || air >= 1000 || bands.warm < 273.2, said);
};

export interface Watered {
  under: number;
  still: string[];
}

export function holdWater(seeds: number[]): Watered {
  const still: Watered["still"] = [];
  let under = 0;
  for (const seed of seeds) {
    const system = sketched(seed, { star: null });
    for (const { name, parent, physics } of system.bodies) {
      const { bands, mass, radius, gas } = physics;
      if (parent === null || starborn(physics) || gas > 0 || bands === undefined) {
        continue;
      }
      const layer = layerOf(physics);
      const said = `${seed} ${name} ${layer} m, ${physics.heat} K, ice ${bands.ice}`;
      const whole = (physics.ice * mass) / (ICE_DENSE * 4 * Math.PI * radius ** 2);
      assert.ok(layer >= -1e-4 * whole, said);
      const rest = restUnderVapor(physics, layer);
      if (!holdsVapor(physics) || rest < 1e-3 * layer || rest < 1000) {
        continue;
      }
      if (isStillIceUnshown(physics)) {
        still.push(said);
        continue;
      }
      showsWaterUnderVapor(said, physics);
      under += 1;
    }
  }
  return { under, still };
}
