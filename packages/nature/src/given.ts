import { mixedOf } from "./architecture.ts";
import type { Cloud } from "./cloud.ts";
import type { GivenStar } from "./companions.ts";
import type { Zone } from "./drafts.ts";
import {
  type Dice,
  type Layout,
  type Placed,
  placedOf,
  siteOf,
  ZONE_DRAWS,
  type Zoning,
  zonedOf,
} from "./layout.ts";
import type { Lot, Made } from "./lots.ts";

export interface GivenPlanet extends Partial<Omit<Placed, "site">> {
  orbit: number;
  mass: number;
  told?: Partial<Lot>;
  made?: Made;
}

export interface GivenZone extends Partial<Zoning> {
  planets: GivenPlanet[];
}

export interface GivenSystem {
  star: Omit<GivenStar, "orbit">;
  cloud?: Cloud;
  prime?: number;
  zones: GivenZone[];
}

export function plainOf({ site: _, ...plain }: Placed): GivenPlanet {
  return plain;
}

const BARE: Layout = {
  scattered: false,
  belts: [],
  belted: [],
  free: { thrown: [], drawn: [] },
  ledger: null,
};

function madeFor({ made, told }: GivenPlanet): { made?: Made } {
  if (told?.gas === undefined) {
    return made === undefined ? {} : { made };
  }
  const { gas, damp } = told;
  return { made: { gas, ...(damp === undefined ? {} : { water: damp }), ...made } };
}

export function* givenOf(
  zone: Zone,
  dice: Pick<Dice, "world" | "zone">,
  { planets, ...zoning }: GivenZone,
  prime: number,
  detail: number,
): Generator<Placed, Zoning, number> {
  const seeds = zonedOf(dice.world, dice.zone, ZONE_DRAWS.module);
  const seeded = planets.map((planet, index) => ({ seed: mixedOf(seeds, index), ...planet }));
  for (const planet of seeded.sort((one, two) => one.orbit - two.orbit)) {
    const { made: _, told, ...own } = planet;
    const body = {
      kind: "module" as const,
      stretch: 0,
      born: planet.orbit,
      dwarf: false,
      history: null,
      ...own,
      ...madeFor(planet),
    };
    const drawn = placedOf(zone, body, prime, detail);
    const placed = { ...drawn, ...own, lot: { ...(own.lot ?? drawn.lot), ...told } };
    const site = siteOf(zone, placed.orbit, placed.laid, placed.tied, detail);
    yield { ...placed, distance: site.distance, site };
  }
  return { ...BARE, by: "module", ...zoning };
}
