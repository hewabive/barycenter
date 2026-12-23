import type { Body, GivenPlanet, GivenSystem, Plan, Sketch } from "../src/index.ts";
import { ASTRONOMICAL_UNIT, EARTH_MASS, GIGAYEAR, SUN_MASS } from "../src/physics.ts";
import { recordFor } from "../src/system.ts";
import { sketched } from "./systems.ts";

export interface World {
  label: string;
  age: number;
  layout: GivenSystem;
}

export const planOf = ({ layout, age }: World, then = age): Plan => ({
  star: null,
  age: then,
  layout,
});

export const laidAs = (world: World, then?: number): Sketch => sketched(1, planOf(world, then));

function giantAt(
  units: number,
  earths: number,
  moons: [earths: number, units: number][] = [],
): GivenPlanet {
  return {
    orbit: units * ASTRONOMICAL_UNIT,
    mass: earths * EARTH_MASS,
    made: { gas: 0.9 },
    moons: moons.map(([mass, orbit]) => ({
      mass: mass * EARTH_MASS,
      orbit: orbit * ASTRONOMICAL_UNIT,
      stretch: 0,
    })),
  };
}

const TORN: World[] = [
  {
    label: "two moons of a giant that falls into its swelling star of 1.5 Suns",
    age: 3.6 * GIGAYEAR,
    layout: {
      star: { mass: 1.5 * SUN_MASS },
      zones: [
        {
          planets: [
            giantAt(2.5, 1000, [
              [0.3, 0.06],
              [0.02, 0.08],
            ]),
          ],
        },
      ],
    },
  },
  {
    label: "a moon of a giant that falls into its swelling star of 1.2 Suns",
    age: 7.5 * GIGAYEAR,
    layout: {
      star: { mass: 1.2 * SUN_MASS },
      zones: [{ planets: [giantAt(2, 1000, [[0.3, 0.06]])] }],
    },
  },
  {
    label: "a small moon of a giant that falls into the companion of a white dwarf",
    age: 2.2 * GIGAYEAR,
    layout: {
      star: {
        mass: 2.2 * SUN_MASS,
        kin: [{ mass: 1.9 * SUN_MASS, orbit: 400 * ASTRONOMICAL_UNIT, stretch: 0.2 }],
      },
      zones: [{ planets: [] }, { planets: [giantAt(3, 800, [[0.01, 0.06]])] }],
    },
  },
];

export interface Torn {
  world: World;
  system: Sketch;
  moon: Body;
  label: string;
}

export const tornMoons = (): Torn[] =>
  TORN.flatMap((world) => {
    const system = laidAs(world);
    return system.bodies
      .filter(({ freed }) => freed !== null)
      .map((moon) => {
        const earths = Number((moon.physics.mass / EARTH_MASS).toPrecision(2));
        return { world, system, moon, label: `${world.label}: the one of ${earths} Earths` };
      });
  });

export const HELD_STIFF: World = {
  label: "a planet held stiff by a giant until its star takes the giant, under a leaning companion",
  age: 3 * GIGAYEAR,
  layout: {
    star: {
      mass: 1.6 * SUN_MASS,
      kin: [{ mass: 0.4 * SUN_MASS, orbit: 1000 * ASTRONOMICAL_UNIT, stretch: 0.4, slant: 1.2 }],
    },
    zones: [
      {
        planets: [
          giantAt(3, 800),
          { orbit: 10 * ASTRONOMICAL_UNIT, mass: 2 * EARTH_MASS, made: { gas: 0 }, moons: [] },
        ],
      },
    ],
  },
};

export function releaseOf(world: World): { planet: Body; fall: number; swings: number[] } {
  const system = laidAs(world);
  const [star] = system.bodies;
  const planet = system.bodies.find(({ slanted }) => slanted?.by === "cycles");
  const [fallen] = star.swallowed;
  if (planet === undefined || fallen === undefined) {
    throw new Error(`${world.label}: nothing fell, or nothing cycles after it`);
  }
  const legs = recordFor(system, planet.name)?.legs ?? [];
  return {
    planet,
    fall: world.age - fallen.since,
    swings: legs.filter(({ what }) => what === "swings").map(({ from }) => from),
  };
}
