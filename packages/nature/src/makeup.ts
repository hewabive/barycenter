import type { Mixture } from "./cloud.ts";
import { type Gathering, gatheredAt } from "./gathering.ts";
import { sulfurOf } from "./heat.ts";
import type { Line, Mark } from "./history.ts";
import { sulfuredOf } from "./parted.ts";
import { FREEZING, solidsOf } from "./solids.ts";

export interface MakeUp {
  metal: number;
  sulfur: number;
}

export type Grower = Pick<Line, "since" | "growth" | "joinings"> & {
  marks?: Pick<Mark, "joined">[];
};

type Taken = (mass: number, band: number, orbit: number, time: number) => void;

const heldIn = ({ pebbles, boulders }: Gathering) =>
  pebbles.map((mass, band) => mass + boulders[band]);

function eachTaken({ since, growth, joinings, marks = [] }: Grower, taken: Taken): void {
  const own = [...growth.filter(({ time }) => time < since), gatheredAt(growth, since)];
  let last: number[] = [];
  for (const entry of own) {
    const held = heldIn(entry);
    for (const [band, mass] of held.entries()) {
      taken(mass - (last[band] ?? 0), band, entry.orbit, entry.time);
    }
    last = held;
  }
  for (const { joined } of [...joinings, ...marks]) {
    if (joined !== undefined) {
      eachTaken(joined, taken);
    }
  }
}

const heatIn = (heat: number, band: number) =>
  Math.min(FREEZING[band], Math.max(FREEZING[band - 1] ?? 0, heat));

export function makeUpOf(
  line: Grower,
  cloud: Mixture,
  heatAt: (orbit: number, time: number) => number,
): MakeUp {
  const bare = FREEZING.map((heat) => {
    const { iron, sulfur } = solidsOf(cloud, heat);
    return iron - sulfur;
  });
  const gathered = FREEZING.map(() => 0);
  let [iron, kept] = [0, 0];
  eachTaken(line, (mass, band, orbit, time) => {
    gathered[band] += mass;
    iron += mass * bare[band];
    kept += mass * bare[band] * sulfurOf(heatIn(heatAt(orbit, time), band));
  });
  const sulfur = iron > 0 ? kept / iron : 0;
  const makes = sulfuredOf(cloud, sulfur);
  const sumOf = (kind: "iron" | "rock") =>
    gathered.reduce((sum, mass, band) => sum + mass * makes[band][kind], 0);
  const metal = sumOf("iron");
  return { metal: metal / (metal + sumOf("rock")), sulfur };
}
