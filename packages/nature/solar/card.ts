import { shareOf } from "../src/physics.ts";
import type { Remade } from "../src/remade.ts";
import type { Named, RunName } from "../src/solar.ts";
import type { Gas } from "../src/types.ts";

export type Status = "CS" | "C" | "H" | "R" | "N";

export interface Part {
  body: string;
  measure: string;
  unit: string;
  least?: number;
  most?: number;
  of: (made: Remade) => number;
}

export interface Line {
  id: string;
  observable: string;
  status: Status;
  runs: RunName[];
  source: string;
  parts: Part[];
}

export const COUNTED: RunName[] = ["R0", "R1", "R2", "R3", "R4", "R5", "R6", "R7"];

type Unit = "bar" | "mbar" | "Pa" | "ppm";

const PASCALS: Record<Exclude<Unit, "ppm">, number> = { bar: 1e5, mbar: 100, Pa: 1 };
const MILLION = 1e6;
const AIRLESS = 1e-6;

function bounded(least: number | undefined, most: number | undefined) {
  return { ...(least === undefined ? {} : { least }), ...(most === undefined ? {} : { most }) };
}

function ground(body: Named, least: number, most: number): Part {
  return { body, measure: "ground", unit: "K", least, most, of: (made) => made[body].heat };
}

function air(body: Named, unit: Unit, least?: number, most?: number, gas?: Gas): Part {
  const of = (made: Remade) => {
    const physics = made[body];
    const share = gas === undefined ? 1 : shareOf(physics, gas);
    return unit === "ppm" ? share * MILLION : (share * physics.air) / PASCALS[unit];
  };
  return { body, measure: gas ?? "air", unit, ...bounded(least, most), of };
}

function above(upper: Named, lower: Named): Part {
  const of = (made: Remade) => made[upper].air / Math.max(made[lower].air, AIRLESS * PASCALS.bar);
  return { body: `${upper} over ${lower}`, measure: "air", unit: "times", least: 1, of };
}

export const CARD: Line[] = [
  {
    id: "E1",
    observable: "mean ground of the Earth",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [ground("Earth", 278, 298)],
  },
  {
    id: "E2",
    observable: "nitrogen of a lifeless Earth",
    status: "C",
    runs: COUNTED,
    source: "Johnson and Goldblatt 2015",
    parts: [air("Earth", "bar", 0.3, 2, "nitrogen")],
  },
  {
    id: "E3",
    observable: "carbon dioxide of the Earth before industry",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [air("Earth", "ppm", 30, 3000, "carbon dioxide")],
  },
  {
    id: "E23",
    observable: "oxygen of a lifeless Earth",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [air("Earth", "bar", undefined, 1e-6, "oxygen")],
  },
  {
    id: "M2",
    observable: "air of the Moon",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [air("Moon", "bar", undefined, 1e-9)],
  },
  {
    id: "V1",
    observable: "carbon dioxide of Venus",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [air("Venus", "bar", 30, 300, "carbon dioxide")],
  },
  {
    id: "V2",
    observable: "mean ground of Venus",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [ground("Venus", 650, 850)],
  },
  {
    id: "V3",
    observable: "nitrogen of Venus",
    status: "C",
    runs: COUNTED,
    source: "Johnson and Goldblatt 2015",
    parts: [air("Venus", "bar", 1, 8, "nitrogen")],
  },
  {
    id: "V4",
    observable: "oxygen of Venus",
    status: "C",
    runs: COUNTED,
    source: "unchecked; #47",
    parts: [air("Venus", "bar", undefined, 1, "oxygen")],
  },
  {
    id: "V5",
    observable: "steam of Venus",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [air("Venus", "bar", undefined, 0.05, "water")],
  },
  {
    id: "A1",
    observable: "air of Mars",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [air("Mars", "mbar", 1, 100)],
  },
  {
    id: "A2",
    observable: "nitrogen of Mars",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [air("Mars", "mbar", 0.005, 5, "nitrogen")],
  },
  {
    id: "A3",
    observable: "mean ground of Mars",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [ground("Mars", 200, 230)],
  },
  {
    id: "H3",
    observable: "air of Mercury",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [air("Mercury", "bar", undefined, AIRLESS)],
  },
  {
    id: "J11",
    observable: "air of the four moons of Galileo",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: (["Io", "Europa", "Ganymede", "Callisto"] as const).map((moon) =>
      air(moon, "bar", undefined, AIRLESS),
    ),
  },
  {
    id: "S5",
    observable: "air and ground of Titan",
    status: "CS",
    runs: COUNTED,
    source: "unchecked",
    parts: [air("Titan", "bar", 0.5, 4), ground("Titan", 85, 105)],
  },
  {
    id: "T1",
    observable: "air of Triton",
    status: "C",
    runs: COUNTED,
    source: "Marques Oliveira and others 2022",
    parts: [air("Triton", "Pa", 0.2, 10)],
  },
  {
    id: "P1",
    observable: "air of Pluto",
    status: "C",
    runs: COUNTED,
    source: "Bertrand and others 2018",
    parts: [air("Pluto", "Pa", 0.05, 20)],
  },
  {
    id: "X2",
    observable: "order by air: Venus, Titan, the Earth, Mars, then Mercury and the Moon with none",
    status: "C",
    runs: COUNTED,
    source: "unchecked",
    parts: [
      above("Venus", "Titan"),
      above("Titan", "Earth"),
      above("Earth", "Mars"),
      air("Mercury", "bar", undefined, AIRLESS),
      air("Moon", "bar", undefined, AIRLESS),
    ],
  },
];
