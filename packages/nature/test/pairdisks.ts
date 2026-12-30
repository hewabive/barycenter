import { ASTRONOMICAL_UNIT, type Body, SUN_MASS, starborn } from "../src/index.ts";
import { sketchSystem } from "../src/system.ts";
import { MEGAYEAR, TAURUS } from "../yardstick/regions.ts";
import { starsAlone } from "./pairs.ts";

const AU = ASTRONOMICAL_UNIT;

export interface PairDisks {
  close: number;
  bare: number;
  alone: number;
  heavier: number;
}

const gassy = ({ physics }: Body) => physics.disks.some((disk) => disk.gas > 0);

export function pairDisksOf(seeds: number[]): PairDisks {
  let [close, bare, alone, heavier] = [0, 0, 0, 0];
  for (const seed of seeds) {
    const layout = starsAlone(seed, MEGAYEAR);
    if ((layout.star.kin ?? []).length === 0) {
      continue;
    }
    for (const age of [1, TAURUS.age]) {
      const { bodies } = sketchSystem(seed, { star: null, age: age * MEGAYEAR, layout });
      const kinOf = (id: number) =>
        bodies.filter((other) => other.parent === id && starborn(other.physics));
      const groupOf = (id: number): number =>
        kinOf(id).reduce((sum, other) => sum + groupOf(other.id), bodies[id].physics.mass);
      for (const body of bodies) {
        const host = body.parent === null ? null : bodies[body.parent];
        if (host === null || !starborn(body.physics) || !starborn(host.physics)) {
          continue;
        }
        const apart = body.physics.orbit;
        if (age === TAURUS.age && apart < 40 * AU && body.physics.mass >= 0.08 * SUN_MASS) {
          close += 1;
          bare += gassy(body) || gassy(host) ? 0 : 1;
        }
        const inner = kinOf(host.id).filter((other) => other.physics.orbit < apart);
        const held = inner.reduce((sum, other) => sum + groupOf(other.id), host.physics.mass);
        if (apart < 100 * AU && groupOf(body.id) < held && gassy(body) !== gassy(host)) {
          alone += 1;
          heavier += gassy(host) ? 1 : 0;
        }
      }
    }
  }
  return { close, bare, alone, heavier };
}
