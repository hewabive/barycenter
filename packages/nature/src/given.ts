import { mixedOf } from "./architecture.ts";
import type { Cloud } from "./cloud.ts";
import type { GivenStar } from "./companions.ts";
import type { Zone } from "./drafts.ts";
import { type Packed, packedOf, unpackedOf } from "./gathering.ts";
import { type History, historyAs } from "./history.ts";
import {
  type Dice,
  type Layout,
  type Placed,
  placedOf,
  type Run,
  siteOf,
  ZONE_DRAWS,
  type Zoning,
  zonedOf,
} from "./layout.ts";
import type { Lot, Made } from "./lots.ts";

export interface GivenPlanet<Past = History> extends Partial<Omit<Placed, "site" | "history">> {
  orbit: number;
  mass: number;
  history?: Past | null;
  told?: Partial<Lot>;
  made?: Made;
}

export interface GivenZone<Past = History> extends Partial<Zoning> {
  planets: GivenPlanet<Past>[];
  run?: Run;
}

export interface GivenSystem<Past = History> {
  star: Omit<GivenStar, "orbit">;
  cloud?: Cloud;
  prime?: number;
  zones: GivenZone<Past>[];
}

function givenAs<From, To>(
  given: GivenSystem<From>,
  turned: (history: From) => To,
): GivenSystem<To> {
  return {
    ...given,
    zones: given.zones.map((zone) => ({
      ...zone,
      planets: zone.planets.map(({ history, ...planet }) =>
        history === undefined
          ? planet
          : { ...planet, history: history === null ? null : turned(history) },
      ),
    })),
  };
}

export function packedAway(given: GivenSystem): () => GivenSystem {
  const packed: GivenSystem<History<Packed>> = givenAs(given, (history) =>
    historyAs(history, packedOf),
  );
  return () => givenAs(packed, (history) => historyAs(history, unpackedOf));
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
  { planets, run: _, ...zoning }: GivenZone,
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
