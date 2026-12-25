import type { GivenMoon } from "../src/drafts.ts";
import type { Body, GivenPlanet, GivenSystem, Plan, Sketch } from "../src/index.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  GIGAYEAR,
  HOUR,
  SUN_MASS,
  starborn,
} from "../src/physics.ts";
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

export const CYCLED: World[] = [1.1, 1.2, 1.3].map((slant) => ({
  label: `a gas dwarf with four moons under a companion that leans ${slant}`,
  age: 1.2 * GIGAYEAR,
  layout: {
    star: {
      mass: 1.2 * SUN_MASS,
      kin: [{ mass: 0.6 * SUN_MASS, orbit: 1000 * ASTRONOMICAL_UNIT, stretch: 0.4, slant }],
    },
    zones: [
      {
        planets: [
          {
            orbit: 15 * ASTRONOMICAL_UNIT,
            mass: 10 * EARTH_MASS,
            made: { gas: 0.2 },
            moons: [0.005, 0.01, 0.02, 0.03].map((orbit) => ({
              mass: 0.002 * EARTH_MASS,
              orbit: orbit * ASTRONOMICAL_UNIT,
              stretch: 0,
            })),
          },
        ],
      },
    ],
  },
}));

export const GATHERED: World = {
  label: "a planet of 1.7 Earths that turned in 500 hours when its moon of 0.1 Earths fell",
  age: 0.2 * GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [
          {
            orbit: 1.5 * ASTRONOMICAL_UNIT,
            mass: 1.7 * EARTH_MASS,
            made: { gas: 0 },
            told: { free: 500 * HOUR },
            moons: [{ mass: 0.1 * EARTH_MASS, orbit: 0.0003 * ASTRONOMICAL_UNIT, stretch: 0 }],
          },
        ],
      },
    ],
  },
};

export const RETURNING: World = {
  label: "a brown dwarf of 4400 Earths that turned in 12 hours when its moon of 0.35 Earths fell",
  age: 6 * GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [
          {
            orbit: 1.7 * ASTRONOMICAL_UNIT,
            mass: 4400 * EARTH_MASS,
            made: { gas: 0.99 },
            told: { free: 12 * HOUR, shed: 0 },
            moons: [{ mass: 0.35 * EARTH_MASS, orbit: 0.002 * ASTRONOMICAL_UNIT, stretch: 0 }],
          },
        ],
      },
    ],
  },
};

export const RING_FED = 2e-4;

const ICY_RINGED = [
  { suns: 0.12, units: 0.15, earths: 3, gathers: 2.96e-4 },
  { suns: 0.2, units: 0.2, earths: 2, gathers: 2.96e-4 },
  { suns: 0.3, units: 0.3, earths: 3, gathers: 2.17e-4 },
];

export const icyRinged = (hours: number): World[] =>
  ICY_RINGED.map(({ suns, units, earths, gathers }) => ({
    label: `a planet of ${earths} Earths, ${units} AU from ${suns} Suns, that turned in ${hours} hours`,
    age: 0.3 * GIGAYEAR,
    layout: {
      star: { mass: suns * SUN_MASS },
      zones: [
        {
          planets: [
            {
              orbit: units * ASTRONOMICAL_UNIT,
              mass: earths * EARTH_MASS,
              made: { gas: 0 },
              told: { free: hours * HOUR, vigor: 0.5 },
              moons: [
                { mass: gathers * earths * EARTH_MASS, orbit: 0.0002 * ASTRONOMICAL_UNIT, tip: 3 },
              ],
            },
          ],
        },
      ],
    },
  }));

export const LOST_SEAS = [
  { suns: 0.19, orbit: 0.0683, earths: 0.344, kept: 0.02 },
  { suns: 0.19, orbit: 0.0683, earths: 0.344, kept: 0.05 },
  { suns: 0.19, orbit: 0.0683, earths: 0.344, kept: 0.1 },
  { suns: 0.19, orbit: 0.0683, earths: 0.344, kept: 0.192 },
  { suns: 0.425, orbit: 0.188, earths: 0.15, kept: 0.02 },
  { suns: 0.425, orbit: 0.188, earths: 0.15, kept: 0.1 },
];

export const steamedLabel = ({ suns, orbit, earths, kept }: (typeof LOST_SEAS)[number]) =>
  `${earths} Earths, ${kept} of it water, at ${orbit} AU from ${suns} Suns`;

export const LEANING_GIANT: World = {
  label: "a giant that leans by 0.4 with three moons inside its Laplace radius and three beyond",
  age: GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [
          {
            ...giantAt(
              5,
              300,
              [0.003, 0.006, 0.009, 0.03, 0.045, 0.07].map((units) => [0.0005, units]),
            ),
            tilt: 0.4,
          },
        ],
      },
    ],
  },
};

const leaningBy = (
  suns: number,
  tilt: number,
  planet: GivenPlanet,
  moons: number[],
  heavy: GivenMoon[] = [],
): GivenSystem => ({
  star: { mass: suns * SUN_MASS },
  zones: [
    {
      planets: [
        {
          ...planet,
          tilt,
          moons: [
            ...heavy,
            ...moons.map((units) => ({
              mass: 1e-6 * planet.mass,
              orbit: units * ASTRONOMICAL_UNIT,
            })),
          ],
        },
      ],
    },
  ],
});

export const LEANING_THEN: World[] = [
  {
    label: "a planet of 3.5 Earths, at 60 million years bare and not yet whole",
    age: 0.06 * GIGAYEAR,
    layout: leaningBy(
      1,
      1.1,
      { orbit: 0.85 * ASTRONOMICAL_UNIT, mass: 3.5 * EARTH_MASS, made: { gas: 0.003 } },
      [0.0002, 0.0004, 0.001, 0.0017],
    ),
  },
  {
    label: "a giant whose star of 2 Suns has shed",
    age: 1.5 * GIGAYEAR,
    layout: leaningBy(2, 0.4, giantAt(5, 300), [0.003, 0.006, 0.0135, 0.02, 0.035]),
  },
  {
    label: "a bare planet whose heavy moon of ice has dried as its star was a giant",
    age: 1.5 * GIGAYEAR,
    layout: leaningBy(
      2,
      0.4,
      { orbit: 5 * ASTRONOMICAL_UNIT, mass: 3 * EARTH_MASS, made: { gas: 0, water: 0 } },
      [0.006, 0.0087, 0.0095, 0.0099, 0.0107, 0.0134],
      [{ mass: 2e22, orbit: 2e8, told: { damp: 0.6 } }],
    ),
  },
];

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

function rockUnder(
  apart: number,
  slant: number,
  units: number,
  stretch: number,
  moons: [earths: number, units: number][],
): GivenSystem {
  return {
    star: {
      mass: 1.6 * SUN_MASS,
      kin: [{ mass: 0.4 * SUN_MASS, orbit: apart * ASTRONOMICAL_UNIT, stretch: 0.4, slant }],
    },
    zones: [
      {
        planets: [
          {
            orbit: units * ASTRONOMICAL_UNIT,
            stretch,
            mass: 2 * EARTH_MASS,
            made: { gas: 0 },
            moons: moons.map(([mass, orbit]) => ({
              mass: mass * EARTH_MASS,
              orbit: orbit * ASTRONOMICAL_UNIT,
              stretch: 0,
            })),
          },
        ],
      },
    ],
  };
}

export const CYCLED_MOONS: World[] = [900, 1000, 1100].map((apart) => ({
  label: `a planet with three moons that cycles under a companion at ${apart} AU`,
  age: 2 * GIGAYEAR,
  layout: rockUnder(apart, 1.2, 10, 0.1, [
    [0.0003, 0.0008],
    [0.0003, 0.0012],
    [0.0003, 0.0018],
  ]),
}));

export const MOON_CARRIED_OFF: World[] = [500, 600, 700].map((apart) => ({
  label: `a moon the tide carries out past what the cycles leave, under a companion at ${apart} AU`,
  age: 2 * GIGAYEAR,
  layout: rockUnder(apart, 1.3, 5, 0, [[0.001, 0.0001]]),
}));

export const DRAWN_OVAL: World[] = [0.115, 0.12, 0.125].map((units) => ({
  label: `a gas giant drawn in by a Sun from ${units} AU and a stretch of 0.7`,
  age: 11 * GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [{ planets: [{ ...giantAt(units, 300), stretch: 0.7 }] }],
  },
}));

export const STRETCHED_ACROSS: World = {
  label: "0.17 Earths stretched 0.99, from 0.227 to 45.1 AU, across 2.97 Earths at 0.546 AU",
  age: GIGAYEAR,
  layout: {
    star: { mass: 0.74 * SUN_MASS },
    zones: [
      {
        planets: [
          { orbit: 0.546 * ASTRONOMICAL_UNIT, mass: 2.97 * EARTH_MASS, made: { gas: 0 } },
          {
            orbit: 22.66 * ASTRONOMICAL_UNIT,
            stretch: 0.99,
            mass: 0.17 * EARTH_MASS,
            made: { gas: 0 },
          },
        ].map((planet) => ({ ...planet, moons: [] })),
      },
    ],
  },
};

export function planetOf(system: Sketch): Body {
  const planets = system.bodies.filter(({ parent, physics }) => parent === 0 && !starborn(physics));
  if (planets.length !== 1) {
    throw new Error(`${planets.length} planets round the first star, and not one`);
  }
  return planets[0];
}
