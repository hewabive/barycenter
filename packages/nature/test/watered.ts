import assert from "node:assert/strict";
import { gravityOf, ICE_DENSE, starborn } from "../src/physics.ts";
import type { Physics } from "../src/types.ts";
import { GASES } from "../src/types.ts";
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

export const showsWaterUnderVapor = (said: string, physics: Physics) => {
  const { air, bands, mass, radius } = physics;
  assert.ok(bands !== undefined, said);
  const rest = restUnderVapor(physics, layerOf(physics));
  const sheet = 2 * Math.sqrt((2 * BAR * radius) / (ICE_DENSE * gravityOf(mass, radius)));
  const shown = bands.flooded > 0 || bands.ice >= 0.95 || (bands.ice > 0 && rest < sheet);
  assert.ok(shown, said);
  assert.ok(rest < 1e4 || air >= 1000 || bands.warm < 273.2, said);
};

export function holdWater(seeds: number[]): number {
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
      showsWaterUnderVapor(said, physics);
      under += 1;
    }
  }
  return under;
}
