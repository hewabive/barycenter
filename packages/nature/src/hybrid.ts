import {
  type Centre,
  type ClassGiant,
  type Conditioned,
  classGiantOf,
  type DiskDraw,
  diskDrawOf,
  type FreeDraw,
  freeOf,
  GIANT_MASSES,
  type Giant,
  type GiantDraw,
  giantSourceOf,
  giantsOf,
  innerAmongOf,
  LAYER_SALT,
  mixedOf,
  type Orbiting,
  PERIOD_SPAN,
  TRIES,
  wantedOf,
  wolthoffClassOf,
} from "./architecture.ts";
import { massOf, type Planet } from "./encounters.ts";
import { DAY, EARTH_MASS, GRAVITY } from "./physics.ts";
import { createRandom } from "./random.ts";
import * as Real from "./real.ts";

const NODES = 4;

export interface Thinning {
  tries: number;
  wanted: boolean;
  met: boolean;
}

export interface Thinned<T> {
  run: T;
  thinned?: Thinning;
}

export interface Joined {
  kept: Planet[];
  nodes: number[];
  replaced: Planet[];
  giants: GiantDraw | undefined;
  added: ClassGiant | undefined;
  drawn: Giant[];
  conditioned: Conditioned;
  free: FreeDraw;
}

export const nodeOf = (world: number, zone: number, id: number) =>
  2 * Math.PI * createRandom(mixedOf(world ^ LAYER_SALT, zone, NODES, id)).next();

export const innerEdgeOf = (star: number) =>
  Real.cbrt((GRAVITY * star * Real.pow(PERIOD_SPAN[1] * DAY, 2)) / (4 * Real.pow(Math.PI, 2)));

export function thinnedOf<T>(
  star: Pick<Centre, "mass" | "iron" | "companion">,
  world: number,
  zone: number,
  first: T,
  again: (draw: DiskDraw) => T,
  bodiesOf: (run: T) => Planet[],
): Thinned<T> {
  if (giantSourceOf(star.mass) !== "thinned") {
    return { run: first };
  }
  const wanted = wantedOf(star, world, zone);
  const holds = (run: T) =>
    bodiesOf(run).some((planet) => wolthoffClassOf(massOf(planet), planet.orbit, star.mass));
  let run = first;
  let tries = 1;
  while (holds(run) !== wanted && tries < TRIES.disks) {
    run = again(diskDrawOf(world, zone, tries));
    tries++;
  }
  const met = holds(run) === wanted;
  return { run: met ? run : first, thinned: { tries, wanted, met } };
}

export function joinedOf(
  star: Centre,
  world: number,
  zone: number,
  bodies: Planet[],
  ejected: Planet[],
  thinned: Thinning | undefined,
  suppressed = false,
): Joined {
  const edge = innerEdgeOf(star.mass);
  const least = GIANT_MASSES[0] * EARTH_MASS;
  const drawsGiants = giantSourceOf(star.mass) === "layer";
  const keeps = (planet: Planet) =>
    !suppressed && (massOf(planet) >= least ? !drawsGiants : planet.orbit > edge);
  const kept = bodies.filter(keeps);
  const replaced = bodies.filter((planet) => !keeps(planet));
  const nodes = kept.map((planet) => nodeOf(world, zone, planet.id));
  const noded = kept.map(
    (planet, at): Orbiting => ({
      mass: massOf(planet),
      orbit: planet.orbit,
      stretch: planet.stretch,
      lean: planet.tilt,
      node: nodes[at],
    }),
  );
  const giants = drawsGiants ? giantsOf(star, world, zone, noded) : undefined;
  const added =
    thinned?.wanted && !thinned.met && !suppressed
      ? classGiantOf(star, world, zone, noded)
      : undefined;
  const drawn = [...(giants?.giants ?? []), ...(added?.giant ? [added.giant] : [])];
  const conditioned = innerAmongOf(star, [...noded, ...drawn], world, zone, least);
  const bound = [
    ...noded,
    ...drawn,
    ...conditioned.planets.map(({ mass, orbit }) => ({ mass, orbit })),
  ];
  const free = freeOf(
    world,
    zone,
    suppressed ? [] : ejected.map(massOf),
    bound.map(({ mass, orbit }) => ({ mass, orbit })),
  );
  return { kept, nodes, replaced, giants, added, drawn, conditioned, free };
}
