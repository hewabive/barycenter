import { cloudOf, elementsOf, type Mixture, SUN_MIXTURE } from "../src/cloud.ts";
import {
  anomalyOf,
  type Body,
  classOf,
  courseOf,
  EARTH_LIGHT,
  EARTH_MASS,
  GIGAYEAR,
  iceOf,
  type LaidFrom,
  moltenOf,
  openOf,
  type Physics,
  planeOf,
  type Sketch,
  STAR_LEAST,
  sketchSystem,
  starborn,
  wrapped,
} from "../src/index.ts";
import { rockHeatAt } from "../src/interior.ts";
import { heldOf, moleShareOf, partialOf } from "../src/physics.ts";
import { ironOf } from "../src/solids.ts";
import { withinOf } from "../src/stars.ts";
import { CAPPED } from "../src/stores.ts";
import { GASES, type Gas, type Vector } from "../src/types.ts";
import { pairsCount, pairsEmpty } from "./pairs.ts";
import { sightOf } from "./sight.ts";
import { metalsCount, TARGET_ROWS } from "./targets.ts";

export interface Sky {
  lean: number;
  apart: number;
}

export interface Mate {
  physics: Physics;
  orbit: number;
  apart: number;
}

export interface Sighted {
  sky: Map<Physics, Sky>;
  mates: Map<Physics, Mate[]>;
}

export interface Seen {
  sighted: Sighted;
  physics: Physics;
  iron: number;
  stone: number;
  kind: string;
  star: Physics | null;
  moon: boolean;
  host: Physics | null;
  children: Physics[];
  kin: Physics[];
}

interface Row {
  id: string;
  of: string | null;
  says: string;
}

export interface BodyRow extends Row {
  holds: (seen: Seen) => boolean;
  weighs?: (seen: Seen) => number;
}

export interface SystemRow extends Row {
  with: string | null;
}

const WEIGHT_UNIT = 1e6;

export type Tally = Record<string, number>;

const BAR = 1e5;
const MILLIONTH = 1e-6;
const EARTH_OXYGEN = 0.2095;
const THIN = 1000;
const THAWED = 273.15;
const ICE_DENSITY = 917;
const OVER_ICE = 0.95;
const DAMP = 1e-5;
const MANTLE = 2000;
const HALF = 0.5;
const SMALL = 1e-4;
const TEMPERATE = 330;
const ZONE_MASS = [0.1, 10];
const ZONE_HEAT = [2600, 7200];
const ZONE_SUN = 5780;
const LIGHT_EARTH = [0.99, 1.209e-4, 1.404e-8, -7.418e-12, -1.713e-15];
const ONE_EARTH = [1.107, 1.332e-4, 1.58e-8, -8.308e-12, -1.931e-15];
const FIVE_EARTHS = [1.188, 1.433e-4, 1.707e-8, -8.968e-12, -2.084e-15];
const MOST_GREENHOUSE = [0.356, 6.171e-5, 1.698e-9, -3.198e-12, -5.575e-16];

function lightOf(terms: number[], heat: number): number {
  return terms.reduceRight((sum, term) => sum * (heat - ZONE_SUN) + term, 0);
}

function between(low: number, high: number, share: number): number {
  return low + (high - low) * Math.min(1, share);
}

function zoned({ physics, star }: Seen): boolean {
  if (star === null || star.mass < STAR_LEAST || withinOf(star)?.stage !== "prime") {
    return false;
  }
  const earths = physics.mass / EARTH_MASS;
  const { heat } = star;
  if (
    earths < ZONE_MASS[0] ||
    earths > ZONE_MASS[1] ||
    heat < ZONE_HEAT[0] ||
    heat > ZONE_HEAT[1]
  ) {
    return false;
  }
  const one = lightOf(ONE_EARTH, heat);
  const inner =
    earths < 1
      ? between(lightOf(LIGHT_EARTH, heat), one, Math.log10(earths) + 1)
      : between(one, lightOf(FIVE_EARTHS, heat), Math.log10(earths) / Math.log10(5));
  const light = physics.light / EARTH_LIGHT;
  return light <= inner && light >= lightOf(MOST_GREENHOUSE, heat);
}

function partOf({ physics }: Seen, gas: Gas): number {
  return partialOf(physics, GASES.indexOf(gas));
}

function moleOf({ physics }: Seen, gas: Gas): number {
  return moleShareOf(physics.gases, GASES.indexOf(gas));
}

function outside({ physics }: Seen): number {
  return physics.ice - heldOf(physics);
}

function layerOf(seen: Seen): number {
  const { mass, radius } = seen.physics;
  return (outside(seen) * mass) / (ICE_DENSITY * 4 * Math.PI * radius ** 2);
}

function capped({ physics }: Seen): boolean {
  const stores = physics.bands?.stores ?? [];
  const cap = stores.find((store) => store.gas === "carbon dioxide" && store.phase === "ice");
  return (
    cap !== undefined &&
    cap.cover >= CAPPED * (1 - 1e-9) &&
    stores.some((store) => store.phase === "clathrate")
  );
}

function walked({ physics }: Seen): boolean {
  return (physics.vent?.past.length ?? 0) > 0;
}

function cycling({ physics }: Seen): boolean {
  return physics.vent?.past.at(-1)?.cycling ?? false;
}

function onMantle({ physics }: Seen): boolean {
  return Math.abs(physics.heat - rockHeatAt(MANTLE, physics.air)) < 1;
}

function named(...words: string[]): (seen: Seen) => boolean {
  return ({ kind }) => words.some((word) => kind.startsWith(`${word} `));
}

const STARS: [string, string, number, number][] = [
  ["m", "under 3900 K", 0, 3900],
  ["k", "from 3900 to 5300 K", 3900, 5300],
  ["g", "from 5300 to 6000 K", 5300, 6000],
  ["f", "from 6000 to 7500 K", 6000, 7500],
  ["hotter", "of 7500 K or more", 7500, Number.POSITIVE_INFINITY],
];

const LEADS = GASES.filter((gas) => gas !== "water");

function byStar(of: string, what: string): BodyRow[] {
  return STARS.map(([type, words, least, most]) => ({
    id: `${of}-${type}`,
    of,
    says: `${what} that go round a star, brown dwarf or remnant ${words}, themselves or with their planet.`,
    holds: ({ star }) => star !== null && star.heat >= least && star.heat < most,
  }));
}

function withOxygen(bars: number): BodyRow {
  return {
    id: `oxygen-${bars}`,
    of: "solid",
    says: `Solid bodies under more than ${bars} bar of oxygen.`,
    holds: (seen) => partOf(seen, "oxygen") > bars * BAR,
  };
}

function withMethane(parts: number): BodyRow {
  return {
    id: `methane-${parts}`,
    of: "solid",
    says: `Solid bodies whose rock gave gas that reduces, holding more than ${parts} in a million of methane by mole, from their rock and the life in it.`,
    holds: (seen) =>
      moleOf(seen, "methane") > parts * MILLIONTH &&
      (seen.physics.vent?.past ?? []).some(({ reducing }) => (reducing ?? 0) > 0),
  };
}

function underThin(id: string, meters: number, words: string): BodyRow[] {
  return [
    {
      id,
      of: "thin",
      says: `Those with more than ${words} of water outside their rock, laid over them as ice of 917 kg/m³.`,
      holds: (seen) => layerOf(seen) > meters,
    },
    {
      id: `${id}-iced`,
      of: id,
      says: "Those of them with ice over 0.95 of their face or more.",
      holds: ({ physics }) => iceOf(physics) >= OVER_ICE,
    },
    {
      id: `${id}-warm`,
      of: id,
      says: "Those of them whose warmest band is over 273.15 K in the mean of the year.",
      holds: ({ physics }) => (physics.bands?.warm ?? physics.heat) > THAWED,
    },
  ];
}

function thick({ physics }: Seen): boolean {
  return physics.air >= THIN;
}

export const SYSTEM_ROWS: SystemRow[] = [
  { id: "systems", of: null, says: "Systems made, each read at its own age.", with: null },
  {
    id: "systems-sea",
    of: "systems",
    says: "Systems that hold a body counted in `sea`.",
    with: "sea",
  },
];

export const BODY_ROWS: BodyRow[] = [
  {
    id: "bodies",
    of: null,
    says: "Bodies of those systems, stars, brown dwarfs and remnants among them.",
    holds: () => true,
  },
  {
    id: "gas",
    of: "bodies",
    says: "Bodies with iron, rock or ice in them whose gas from the disk presses on what lies under it with 1000 bar or more: gas giants, ice giants and gas dwarfs, hot or not.",
    holds: ({ physics }) => !starborn(physics) && wrapped(physics),
  },
  {
    id: "solid",
    of: "bodies",
    says: "Bodies with iron, rock or ice in them that are not in `gas`: planets, moons and lumps.",
    holds: ({ physics }) => !starborn(physics) && !wrapped(physics),
  },
  {
    id: "moons",
    of: "solid",
    says: "Solid bodies that circle a body with iron, rock or ice in it.",
    holds: ({ moon }) => moon,
  },
  {
    id: "sea",
    of: "solid",
    says: "Solid bodies with open water now: those whose class is ocean, sea, eyeball or living world.",
    holds: named("ocean", "sea", "eyeball", "living"),
  },
  {
    id: "ocean",
    of: "sea",
    says: "Those whose class is ocean world.",
    holds: named("ocean"),
  },
  {
    id: "eyeball",
    of: "sea",
    says: "Those whose class is eyeball world.",
    holds: named("eyeball"),
  },
  ...byStar("sea", "Bodies in `sea`"),
  {
    id: "frozen-sea",
    of: "solid",
    says: "Solid bodies whose class is frozen sea world.",
    holds: named("frozen sea"),
  },
  {
    id: "snowball",
    of: "solid",
    says: "Solid bodies whose class is snowball world.",
    holds: named("snowball"),
  },
  {
    id: "steam",
    of: "solid",
    says: "Solid bodies whose class is steam world, steam body or steam lump.",
    holds: named("steam"),
  },
  ...byStar("steam", "Bodies in `steam`"),
  {
    id: "steam-bar",
    of: "steam",
    says: "Bodies in `steam` under more than 1 bar of air.",
    holds: ({ physics }) => physics.air > BAR,
  },
  {
    id: "steam-mantle",
    of: "steam-bar",
    says: "Those within 1 K of the ground over a mantle of 2000 K (`rockHeatAt`) at the pressure of their air.",
    holds: onMantle,
  },
  {
    id: "steam-unwalked",
    of: "steam-bar",
    says: "Those whose climate is not followed through a past.",
    holds: (seen) => !walked(seen),
  },
  {
    id: "veiled",
    of: "solid",
    says: "Solid bodies under more than 10 atmospheres of air whose class is named by the gas that leads it by mass, or is veiled world.",
    holds: named("veiled", ...LEADS),
  },
  {
    id: "lava",
    of: "solid",
    says: "Solid bodies whose class is lava world, lava body or lava lump.",
    holds: named("lava"),
  },
  {
    id: "ice",
    of: "solid",
    says: "Solid bodies whose class is ice world, ice body or ice lump.",
    holds: named("ice"),
  },
  {
    id: "desert",
    of: "solid",
    says: "Solid bodies whose class is desert world, desert body or desert lump.",
    holds: named("desert"),
  },
  {
    id: "barren",
    of: "solid",
    says: "Solid bodies whose class is barren world, barren body or barren lump.",
    holds: named("barren"),
  },
  {
    id: "molten-some",
    of: "solid",
    says: "Solid bodies with some of their ground molten (`moltenOf` over 0).",
    holds: ({ physics }) => moltenOf(physics) > 0,
  },
  {
    id: "molten-half",
    of: "solid",
    says: "Solid bodies with half of their ground molten or more.",
    holds: ({ physics }) => moltenOf(physics) >= HALF,
  },
  ...[0.2, 1, 10, 100, 1000, 10000].map(withOxygen),
  {
    id: "oxygen-0.2-sea",
    of: "oxygen-0.2",
    says: "Those that are in `sea`.",
    holds: ({ physics }) => openOf(physics) > 0,
  },
  ...[1, 10].map(withMethane),
  {
    id: "dioxide-0.1",
    of: "solid",
    says: "Solid bodies under more than 0.1 bar of carbon dioxide.",
    holds: (seen) => partOf(seen, "carbon dioxide") > 0.1 * BAR,
  },
  {
    id: "capped",
    of: "solid",
    says: "Solid bodies whose cap of carbon dioxide covers the coldest tenth of them (`CAPPED`) over a cage of clathrate, so what it cannot hold there sinks.",
    holds: capped,
  },
  {
    id: "thin",
    of: "solid",
    says: "Solid bodies under less than 10 mbar of air.",
    holds: (seen) => !thick(seen),
  },
  ...underThin("thin-100m", 100, "100 m"),
  ...underThin("thin-1km", 1000, "1 km"),
  ...underThin("thin-10km", 10000, "10 km"),
  {
    id: "walked",
    of: "solid",
    says: "Solid bodies whose climate is followed through a past of one step or more; that of the others is found at the age read alone.",
    holds: walked,
  },
  {
    id: "zone",
    of: "solid",
    says: "Solid bodies of 0.1 to 10 Earths with 10^-5 of their mass or more as water outside their rock, between the runaway greenhouse for their mass and the maximum greenhouse of Kopparapu and others (2014) of a star on the main sequence of 2600 to 7200 K.",
    holds: (seen) => outside(seen) >= DAMP && zoned(seen),
  },
  {
    id: "zone-open",
    of: "zone",
    says: "Those with 10 mbar of air or more and open water, below 330 K.",
    holds: (seen) => thick(seen) && openOf(seen.physics) > 0 && seen.physics.heat < TEMPERATE,
  },
  {
    id: "zone-hot",
    of: "zone",
    says: "Those with 10 mbar of air or more at 330 K or more.",
    holds: (seen) => thick(seen) && seen.physics.heat >= TEMPERATE,
  },
  {
    id: "zone-cycling",
    of: "zone",
    says: "Those with 10 mbar of air or more and no open water, below 330 K, whose last step of the past takes turns between frozen and open.",
    holds: (seen) =>
      thick(seen) && openOf(seen.physics) === 0 && seen.physics.heat < TEMPERATE && cycling(seen),
  },
  {
    id: "zone-frozen",
    of: "zone",
    says: "Those with 10 mbar of air or more and no open water, below 330 K, that do not cycle.",
    holds: (seen) =>
      thick(seen) && openOf(seen.physics) === 0 && seen.physics.heat < TEMPERATE && !cycling(seen),
  },
  {
    id: "zone-thin",
    of: "zone",
    says: "Those under less than 10 mbar of air.",
    holds: (seen) => !thick(seen),
  },
  {
    id: "braked",
    of: "solid",
    says: "Solid bodies that circle a star, brown dwarf or remnant and whose spin it has braked to a whole or half number of turns an orbit.",
    holds: ({ physics, moon }) => !moon && physics.lock !== undefined,
  },
  {
    id: "braked-1",
    of: "braked",
    says: "Those that turn once an orbit.",
    holds: ({ physics }) => Math.abs((physics.lock ?? 0) - 1) < SMALL,
  },
  {
    id: "braked-3:2",
    of: "braked",
    says: "Those that turn three times in two orbits.",
    holds: ({ physics }) => Math.abs((physics.lock ?? 0) - 1.5) < SMALL,
  },
  {
    id: "living",
    of: "solid",
    says: "Solid bodies alive at their age.",
    holds: ({ physics }) => (physics.biota?.since ?? null) !== null,
  },
  ...byStar("living", "Bodies in `living`"),
  {
    id: "living-methane-10",
    of: "living",
    says: "Those holding more than 10 in a million of methane by mole.",
    holds: (seen) => moleOf(seen, "methane") > 10 * MILLIONTH,
  },
  {
    id: "living-methane-100",
    of: "living",
    says: "Those holding more than 100 in a million of methane by mole, the least of the Archean.",
    holds: (seen) => moleOf(seen, "methane") > 100 * MILLIONTH,
  },
  {
    id: "living-haze-due",
    of: "living",
    says: "Those whose methane is at least a tenth of their carbon dioxide by mole, where haze would form; haze is not made.",
    holds: (seen) =>
      moleOf(seen, "methane") > 0 &&
      moleOf(seen, "methane") >= 0.1 * moleOf(seen, "carbon dioxide"),
  },
  {
    id: "living-oxygen",
    of: "living",
    says: "Those whose oxygen is over 10^-5 of the Earth's now, 0.2095 by mole, from life or not.",
    holds: (seen) => moleOf(seen, "oxygen") > 1e-5 * EARTH_OXYGEN,
  },
  {
    id: "living-oxygenic",
    of: "living",
    says: "Those whose life makes oxygen at their age.",
    holds: ({ physics }) => (physics.biota?.oxygenic ?? null) !== null,
  },
  {
    id: "living-oxygenic-risen",
    of: "living-oxygenic",
    says: "Those whose oxygen is over 10^-5 of the Earth's now.",
    holds: (seen) => moleOf(seen, "oxygen") > 1e-5 * EARTH_OXYGEN,
  },
  {
    id: "living-ever",
    of: "solid",
    says: "Solid bodies in which life began at least once.",
    holds: ({ physics }) => (physics.biota?.origins ?? 0) > 0,
  },
  {
    id: "living-again",
    of: "living-ever",
    says: "Those in which it began again after an end.",
    holds: ({ physics }) => (physics.biota?.origins ?? 0) > 1,
  },
  {
    id: "living-ended-dry",
    of: "living-ever",
    says: "Those not alive at their age whose life last ended as their sea dried away.",
    holds: ({ physics }) => physics.biota?.since === null && physics.biota.cause === "dry",
  },
  {
    id: "living-ended-hot",
    of: "living-ever",
    says: "Those not alive at their age whose life last ended as their coldest band passed 395 K.",
    holds: ({ physics }) => physics.biota?.since === null && physics.biota.cause === "hot",
  },
  {
    id: "window",
    of: "solid",
    says: "Solid bodies whose window to life was ever open, by the surface or by vents.",
    holds: ({ physics }) => (physics.biota?.window ?? 0) > 0,
  },
  {
    id: "window-surface",
    of: "window",
    says: "Those open by the surface alone.",
    holds: ({ physics }) => (physics.biota?.surface ?? 0) > 0 && physics.biota?.vents === 0,
  },
  {
    id: "window-vents",
    of: "window",
    says: "Those open by vents alone.",
    holds: ({ physics }) => (physics.biota?.vents ?? 0) > 0 && physics.biota?.surface === 0,
  },
  {
    id: "window-both",
    of: "window",
    says: "Those open by both, at one time or another.",
    holds: ({ physics }) => (physics.biota?.surface ?? 0) > 0 && (physics.biota?.vents ?? 0) > 0,
  },
  {
    id: "habitable-lifeless",
    of: "solid",
    says: "Solid bodies with a billion years or more open to life under 395 K in which life never began.",
    holds: ({ physics }) =>
      physics.biota !== undefined &&
      physics.biota.origins === 0 &&
      physics.biota.window >= GIGAYEAR,
  },
  ...TARGET_ROWS,
];

export const ROWS: Row[] = [...SYSTEM_ROWS, ...BODY_ROWS];

const WEIGHTS = new Map(
  BODY_ROWS.flatMap(({ id, weighs }) => (weighs === undefined ? [] : [[id, weighs] as const])),
);

export function countOf(id: string, tally: Tally): string {
  return WEIGHTS.has(id)
    ? (tally[id] / WEIGHT_UNIT).toFixed(1)
    : String(tally[id]).replace(/\B(?=(\d{3})+$)/g, " ");
}

function childrenOf(system: Sketch, parent: number): Physics[] {
  return system.bodies
    .filter((body) => body.parent === parent && body.shared === null)
    .map(({ physics }) => physics);
}

function dot(one: Vector, other: Vector): number {
  return one.x * other.x + one.y * other.y + one.z * other.z;
}

export function sightedOf(system: Sketch): Sighted {
  const sight = sightOf(system.bodies[0]?.seed ?? 0);
  const sky = new Map<Physics, Sky>();
  for (const body of system.bodies) {
    const facing = dot(planeOf(body), sight);
    const place = courseOf(body, anomalyOf(body, 0), true);
    const toward = dot(place, sight);
    sky.set(body.physics, {
      lean: Math.sqrt(Math.max(0, 1 - facing * facing)),
      apart: Math.sqrt(Math.max(0, dot(place, place) - toward * toward)),
    });
  }
  const mates = new Map<Physics, Mate[]>();
  for (const body of system.bodies) {
    if (!starborn(body.physics)) {
      continue;
    }
    const below = system.bodies
      .filter(({ parent, shared }) => parent === body.id && shared === null)
      .map(({ physics }) => ({
        physics,
        orbit: physics.orbit,
        apart: sky.get(physics)?.apart ?? physics.orbit,
      }));
    const above =
      body.parent === null
        ? []
        : [
            {
              physics: system.bodies[body.parent].physics,
              orbit: body.physics.orbit,
              apart: sky.get(body.physics)?.apart ?? body.physics.orbit,
            },
          ];
    mates.set(body.physics, [...below, ...above]);
  }
  return { sky, mates };
}

export function seenOf(
  system: Sketch,
  body: Body,
  cloud: Mixture = SUN_MIXTURE,
  sighted: Sighted = sightedOf(system),
): Seen {
  const hostOf = ({ parent }: Body) => (parent === null ? null : system.bodies[parent]);
  const own = hostOf(body);
  let host = own;
  while (host !== null && !starborn(host.physics)) {
    host = hostOf(host);
  }
  const lit = own !== null && starborn(own.physics);
  return {
    sighted,
    physics: body.physics,
    iron: cloud.iron,
    stone: ironOf(elementsOf(cloud)),
    kind: classOf(body.physics),
    star: host?.physics ?? null,
    moon: own !== null && !starborn(own.physics),
    host: lit ? own.physics : null,
    children: childrenOf(system, body.id),
    kin: lit && body.parent !== null ? childrenOf(system, body.parent) : [],
  };
}

export function rowsHeldBy(seen: Seen): Set<string> {
  const held = new Set<string>();
  for (const { id, of, holds } of BODY_ROWS) {
    if ((of === null || held.has(of)) && holds(seen)) {
      held.add(id);
    }
  }
  return held;
}

export function emptyTally(): Tally {
  return {
    ...Object.fromEntries(ROWS.map(({ id }) => [id, 0])),
    ...pairsEmpty(),
  };
}

export function countedInto(system: Sketch, seed: number, tally: Tally): void {
  const cloud = cloudOf(seed);
  const sighted = sightedOf(system);
  pairsCount(system, tally, sighted);
  const met = new Set<string>();
  for (const body of system.bodies) {
    const seen = seenOf(system, body, cloud, sighted);
    const held = rowsHeldBy(seen);
    if (held.has("stars")) {
      metalsCount(seen, tally);
    }
    for (const id of held) {
      const weighs = WEIGHTS.get(id);
      tally[id] += weighs === undefined ? 1 : Math.round(WEIGHT_UNIT * weighs(seen));
      met.add(id);
    }
  }
  for (const row of SYSTEM_ROWS) {
    tally[row.id] += row.with === null || met.has(row.with) ? 1 : 0;
  }
}

export function tallyOf(seeds: number[], layout: LaidFrom = "process"): Tally {
  const tally = emptyTally();
  for (const seed of seeds) {
    countedInto(sketchSystem(seed, { star: null, layout }), seed, tally);
  }
  return tally;
}

export function summed(parts: Tally[]): Tally {
  const keys = new Set(parts.flatMap((part) => Object.keys(part)));
  return Object.fromEntries(
    [...keys].map((key) => [key, parts.reduce((sum, part) => sum + (part[key] ?? 0), 0)]),
  );
}
