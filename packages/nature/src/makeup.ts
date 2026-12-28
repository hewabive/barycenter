import type { Mixture } from "./cloud.ts";
import { type Gathering, gatheredAt } from "./gathering.ts";
import { siliconOf, sulfurOf } from "./heat.ts";
import type { Line, Mark } from "./history.ts";
import { sulfuredOf } from "./parted.ts";
import { FREEZING, solidsOf } from "./solids.ts";

export interface MakeUp {
  metal: number;
  sulfur: number;
  silicon: number;
}

export type Grower = Pick<Line, "since" | "growth" | "joinings"> & {
  marks?: Pick<Mark, "time" | "joined">[];
};

type Taken = (mass: number, band: number, orbit: number, time: number) => void;

const heldIn = ({ pebbles, boulders }: Gathering) =>
  pebbles.map((mass, band) => mass + boulders[band]);

function eachTaken(
  { growth, joinings, marks = [] }: Omit<Grower, "since">,
  until: number,
  taken: Taken,
): void {
  const own = [...growth.filter(({ time }) => time < until), gatheredAt(growth, until)];
  let last: number[] = [];
  for (const entry of own) {
    const held = heldIn(entry);
    for (const [band, mass] of held.entries()) {
      taken(mass - (last[band] ?? 0), band, entry.orbit, entry.time);
    }
    last = held;
  }
  for (const { joined } of joinings) {
    eachTaken(joined, joined.since, taken);
  }
  for (const { time, joined } of marks) {
    if (joined !== undefined) {
      eachTaken(joined, time, taken);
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
  let [iron, kept, taken] = [0, 0, 0];
  eachTaken(line, Number.POSITIVE_INFINITY, (mass, band, orbit, time) => {
    gathered[band] += mass;
    iron += mass * bare[band];
    const heat = heatIn(heatAt(orbit, time), band);
    kept += mass * bare[band] * sulfurOf(heat);
    taken += mass * bare[band] * siliconOf(heat);
  });
  const sulfur = iron > 0 ? kept / iron : 0;
  const makes = sulfuredOf(cloud, sulfur);
  const sumOf = (kind: "iron" | "rock") =>
    gathered.reduce((sum, mass, band) => sum + mass * makes[band][kind], 0);
  const metal = sumOf("iron");
  const silicon = iron > 0 ? taken / iron : 0;
  return { metal: metal / (metal + sumOf("rock")), sulfur, silicon };
}
