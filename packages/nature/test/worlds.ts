import type { GivenMoon } from "../src/drafts.ts";
import type { Moves } from "../src/history.ts";
import type { Body, GivenPlanet, GivenSystem, Plan, Sketch } from "../src/index.ts";
import { wrapped } from "../src/interior.ts";
import {
  ASTRONOMICAL_UNIT,
  EARTH_MASS,
  GIGAYEAR,
  HOUR,
  holeRadius,
  STAR_LEAST,
  SUN_HEAT,
  SUN_MASS,
  starborn,
  YEAR,
} from "../src/physics.ts";
import { FREEZING } from "../src/solids.ts";
import { recordFor } from "../src/system.ts";
import type { Disk } from "../src/types.ts";
import { sketched } from "./systems.ts";

export interface World {
  label: string;
  age: number;
  layout: GivenSystem;
  seed?: number;
}

const LEAN = 0.14;

const leaning = (planet: GivenPlanet): GivenPlanet => ({
  ...planet,
  told: { lean: LEAN, ...planet.told },
});

export const planOf = ({ layout, age }: World, then = age): Plan => ({
  star: null,
  age: then,
  layout: {
    ...layout,
    zones: layout.zones.map((zone) => ({ ...zone, planets: zone.planets.map(leaning) })),
  },
});

export const laidAs = (world: World, then?: number): Sketch =>
  sketched(world.seed ?? 1, planOf(world, then));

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

export const HELD_BY_MOONS: World[] = [
  { suns: 1, units: 3, stretch: 0.02, earths: 0.1, share: 0.1, far: 2e8 },
  { suns: 1, units: 5, stretch: 0.02, earths: 0.3, share: 0.08, far: 2e8 },
  { suns: 0.24, units: 5.9, stretch: 0.29, earths: 0.046, share: 0.0082, far: 3e7, hours: 26 },
  { suns: 0.24, units: 5.9, stretch: 0.1, earths: 0.06, share: 0.0082, far: 3e7, hours: 26 },
].map(({ suns, units, stretch, earths, share, far, hours }) => ({
  label: `a planet of ${earths} Earths held by a moon of ${share} of its mass`,
  seed: 1,
  age: 4.5 * GIGAYEAR,
  layout: {
    star: { mass: suns * SUN_MASS },
    zones: [
      {
        planets: [
          {
            orbit: units * ASTRONOMICAL_UNIT,
            mass: earths * EARTH_MASS,
            stretch,
            made: { gas: 0, water: 0.3 },
            ...(hours === undefined ? {} : { told: { free: hours * HOUR } }),
            moons: [{ mass: share * earths * EARTH_MASS, orbit: far, stretch: 0 }],
          },
        ],
      },
    ],
  },
}));

const BESIDE = {
  suns: [0.3, 0.6, 0.9, 1.1],
  units: [0.04, 0.07, 0.12, 0.2, 0.35, 0.6, 1.1],
  earths: [0.5, 3, 1, 5, 0.3, 2, 1.5],
};

export function besideStar(seed: number): World {
  const { suns, units, earths } = BESIDE;
  const star = suns[seed % suns.length];
  return {
    label: `seven bare planets beside a star of ${star} Suns`,
    seed,
    age: 4.5 * GIGAYEAR,
    layout: {
      star: { mass: star * SUN_MASS },
      zones: [
        {
          planets: units.map((orbit, at) => ({
            orbit: orbit * Math.sqrt(star) * ASTRONOMICAL_UNIT,
            mass: earths[(at + seed) % earths.length] * EARTH_MASS,
            stretch: 0.02,
            made: { gas: 0, water: 0 },
          })),
        },
      ],
    },
  };
}

export const lowMooned = (seed: number): World => ({
  label: "three rocky planets that turn in two days, each with two small moons that circle faster",
  seed,
  age: 4.5 * GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [1, 0.5, 0.3].map((earths, at) => ({
          ...bareAt([0.9, 1.4, 2.2][at], earths, 0, 0.02),
          told: { free: 48 * HOUR },
          moons: [2.7e-4, 3.4e-4].map((units) => ({
            mass: 1e-9 * EARTH_MASS,
            orbit: units * Math.cbrt(earths) * ASTRONOMICAL_UNIT,
            stretch: 0,
          })),
        })),
      },
    ],
  },
});

export interface Torn {
  world: World;
  system: Sketch;
  moon: Body;
  label: string;
}

const ovalMoons = (world: World, stretch: number): World => ({
  ...world,
  layout: {
    ...world.layout,
    zones: world.layout.zones.map((zone) => ({
      ...zone,
      planets: zone.planets.map(({ moons = [], ...planet }) => ({
        ...planet,
        moons: moons.map((moon) => ({ ...moon, stretch })),
      })),
    })),
  },
});

export const tornMoons = (stretch = 0): Torn[] =>
  TORN.map((world) => ovalMoons(world, stretch)).flatMap((world) => {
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

const mooned = (label: string, units: number): World => ({
  label,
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
            moons: [{ mass: 0.35 * EARTH_MASS, orbit: units * ASTRONOMICAL_UNIT, stretch: 0 }],
          },
        ],
      },
    ],
  },
});

export const RETURNING = mooned(
  "a brown dwarf of 4400 Earths that turned in 12 hours when its moon of 0.35 Earths fell",
  0.002,
);

export const FALLS_LATE = mooned(
  "a brown dwarf of 4400 Earths whose moon of 0.35 Earths falls after 0.4 billion years",
  0.0026,
);

export const REGATHERED: [world: World, ages: number[]][] = [
  [
    {
      label: "a planet of 0.1 Earths, 0.1 AU from 0.45 Suns, whose moon fell in its first years",
      age: 0.3 * GIGAYEAR,
      layout: {
        star: { mass: 0.45 * SUN_MASS },
        zones: [
          {
            planets: [
              {
                orbit: 0.1 * ASTRONOMICAL_UNIT,
                mass: 0.1 * EARTH_MASS,
                stretch: 0.003,
                made: { gas: 0, water: 0 },
                told: { free: 4 * HOUR, lean: 0.4 },
                moons: [{ mass: 2e-4 * EARTH_MASS, orbit: 1.2e-4 * ASTRONOMICAL_UNIT, stretch: 0 }],
              },
            ],
          },
        ],
      },
    },
    [0.01, 0.03, 0.07, 0.1, 0.14, 0.2, 0.3, 1.2],
  ],
  [RETURNING, [0.2, 0.3, 0.5, 0.8, 1.2, 2, 3, 5, 8]],
];

export const RING_FED = 2e-4;

const ICY_RINGED = [
  { suns: 0.12, units: 0.15, earths: 3, gathers: 2.96e-4 },
  { suns: 0.2, units: 0.2, earths: 2, gathers: 2.96e-4 },
  { suns: 0.3, units: 0.3, earths: 3, gathers: 2.96e-4 },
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

export interface Steamed {
  suns: number;
  orbit: number;
  earths: number;
  kept: number;
}

export const steamedLabel = ({ suns, orbit, earths, kept }: Steamed) =>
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

export const FALLING_LATE: World = {
  label: "a planet of 0.64 Earths by 0.8 Suns whose heavy moon falls past 14 billion years",
  age: 14.75 * GIGAYEAR,
  layout: {
    star: { mass: 0.8 * SUN_MASS },
    zones: [
      {
        planets: [
          {
            orbit: 0.5 * ASTRONOMICAL_UNIT,
            mass: 0.6433 * EARTH_MASS,
            made: { gas: 0, water: 0.001 },
            told: { free: 2.576 * HOUR, lean: 0.1 },
            moons: [{ mass: 0.0159 * EARTH_MASS, orbit: 3.44e7, stretch: 0 }],
          },
        ],
      },
    ],
  },
};

export const RING_BORN: World = {
  label: "a dwarf planet on its side by 0.12 Suns whose ring has gathered a moon",
  age: 3 * GIGAYEAR,
  layout: leaningBy(
    0.12,
    1.1,
    {
      orbit: 0.6 * ASTRONOMICAL_UNIT,
      mass: 0.001 * EARTH_MASS,
      made: { gas: 0 },
      told: { free: 7 * HOUR, vigor: 0.5 },
    },
    [],
    [{ mass: 1e-5 * EARTH_MASS, orbit: 2.07e6, tip: 3 }],
  ),
};

export const NESTED: World & { seed: number } = {
  label: "a cold planet of 0.3 Earths whose moon of 0.0005 draws a moon of its own",
  seed: 86,
  age: 0.1 * GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [
          {
            orbit: 6 * ASTRONOMICAL_UNIT,
            mass: 0.3 * EARTH_MASS,
            made: { gas: 0, water: 0.3 },
            moons: [{ mass: 0.0005 * EARTH_MASS, orbit: 4e8, stretch: 0 }],
          },
        ],
      },
    ],
  },
};

export const ringBeside = (orbit: number): World => ({
  label: `a dwarf planet by 0.12 Suns whose ring has gathered a moon, with a speck at ${orbit} m`,
  age: 0.2 * GIGAYEAR,
  layout: leaningBy(
    0.12,
    1.1,
    {
      orbit: 0.6 * ASTRONOMICAL_UNIT,
      mass: 0.001 * EARTH_MASS,
      made: { gas: 0 },
      told: {
        free: 6 * HOUR,
        vigor: 0.5,
        rim: [
          {
            inner: 1.07e6,
            outer: 1.45e6,
            mass: 1e14,
            depth: 0.47,
            ice: 0.83,
            gas: 0,
            grain: 1,
            height: 3e-6,
            flare: -1,
            fade: 0,
            since: 0,
            lasts: 0,
            wreck: null,
          },
        ],
      },
    },
    [],
    [
      { mass: 1e-5 * EARTH_MASS, orbit: 2.07e6, tip: 3 },
      { mass: 1e-13 * EARTH_MASS, orbit },
    ],
  ),
});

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

export const SWUNG_LOOSE: World[] = [120, 130, 140].map((near) => ({
  label: `a gas dwarf with a moon at sixty degrees from one ${near} million metres off that meets the next in a resonance`,
  age: 0.2 * GIGAYEAR,
  layout: {
    star: { mass: 0.5 * SUN_MASS },
    zones: [
      {
        planets: [
          {
            orbit: 14 * ASTRONOMICAL_UNIT,
            mass: 11 * EARTH_MASS,
            made: { gas: 0.05 },
            moons: [
              { mass: 1.3e21, orbit: near * 1e6, stretch: 0, beside: 1e16 },
              { mass: 6e21, orbit: 1.62 * near * 1e6, stretch: 0 },
            ],
          },
        ],
      },
    ],
  },
}));

export const SHAKEN_LOOSE: World[] = [0.002, 0.005, 0.01].map((earths) => ({
  label: `a planet as the Earth at 3 AU whose tide carries off a moon of ${earths} Earths with a mate at sixty degrees`,
  age: 4.5 * GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [
          {
            orbit: 3 * ASTRONOMICAL_UNIT,
            mass: EARTH_MASS,
            made: { gas: 0 },
            moons: [{ mass: earths * EARTH_MASS, orbit: 2e7, stretch: 0, beside: 1e17 }],
          },
        ],
      },
    ],
  },
}));

const rockWhole = (units: number, mass: number, whole: number): GivenPlanet => ({
  orbit: units * ASTRONOMICAL_UNIT,
  mass,
  made: { gas: 0, water: 0 },
  done: whole,
});

export const JUST_FINISHED: World[] = [0.65, 0.72, 0.8].flatMap((units) =>
  [9e6, 12e6].map((years) => ({
    label: `a planet of 0.3 Earths at ${units} AU of half a Sun, whole at ${years / 1e6} million years`,
    age: 1.5e7 * YEAR,
    layout: {
      star: { mass: 0.5 * SUN_MASS },
      zones: [{ planets: [rockWhole(units, 0.3 * EARTH_MASS, years * YEAR)] }],
    },
  })),
);

const WHOLE_LATE = 3e7 * YEAR;

export const BARE_AND_STRUCK: (World & { stands: boolean; struck: boolean })[] = [
  { told: "still gathering", age: 4e6 * YEAR, beside: true, stands: false, struck: false },
  {
    told: "with nothing left to strike it",
    age: GIGAYEAR,
    beside: false,
    stands: true,
    struck: false,
  },
  {
    told: "struck for 50 thousand years",
    age: WHOLE_LATE + 5e4 * YEAR,
    beside: true,
    stands: true,
    struck: true,
  },
].flatMap(({ told, age, beside, stands, struck }) =>
  [1.6, 2, 2.5].map((units) => ({
    label: `a bare body of 3e22 kg at ${units} AU, ${told}`,
    age,
    stands,
    struck,
    layout: {
      star: { mass: SUN_MASS },
      zones: [
        {
          planets: [
            rockWhole(units, 3e22, WHOLE_LATE),
            ...(beside ? [rockWhole(1, EARTH_MASS, 1e7 * YEAR)] : []),
          ],
        },
      ],
    },
  })),
);

const ROCK_KIND = 4;

type Grown = [years: number, earths: number, gas: number, units?: number];

export const grownAs = (marks: Grown[]): GivenPlanet => {
  const growth = marks.map(([years, earths, gas, units = 0.6]) => ({
    time: years * YEAR,
    orbit: units * ASTRONOMICAL_UNIT,
    stretch: 0,
    pebbles: FREEZING.map(() => 0),
    boulders: FREEZING.map((_, kind) => (kind === ROCK_KIND ? earths * EARTH_MASS : 0)),
    stirred: 0,
    fresh: 0,
    gas: gas * EARTH_MASS,
  }));
  const { time: since, orbit, gas } = growth[growth.length - 1];
  const solids = marks[marks.length - 1][1] * EARTH_MASS;
  return {
    orbit,
    mass: solids + gas,
    told: { gas: gas / (solids + gas), damp: 0.002 },
    done: since,
    levels: [{ time: since, mass: 1, gas: 1 }],
    history: { since, orbit, solids, gas, growth, joinings: [], origin: 0, marks: [] },
  };
};

const grownBy = (label: string, marks: Grown[]): World => ({
  label,
  age: marks[marks.length - 1][0] * YEAR,
  layout: { star: { mass: SUN_MASS }, zones: [{ planets: [grownAs(marks)] }] },
});

export const PASSING: World = {
  label: "a planet its disk takes in past another by 4 million years",
  age: 4e6 * YEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [
          grownAs([
            [2e5, 0.01, 0, 3],
            [1e6, 1, 0, 2.6],
            [3e6, 2, 0, 0.6],
            [4e6, 2, 0, 0.5],
          ]),
          grownAs([
            [2e5, 0.01, 0, 1.4],
            [1e6, 0.5, 0, 1.4],
            [4e6, 1, 0, 1.4],
          ]),
        ],
      },
    ],
  },
};

export const BARE_AGAIN: (World & { isWrappedLate: boolean })[] = [8.5e-4, 9e-4, 9.5e-4].flatMap(
  (gas) =>
    [gas, 1.2e-3].map((last) => ({
      isWrappedLate: last > gas,
      ...grownBy(
        `a planet that takes ${gas} Earths of gas by a million years and grows to 8 Earths of rock and ${last} of gas by 8`,
        [
          [2e5, 0.01, 0],
          [8e5, 0.3, 1e-5],
          [1e6, 0.4, gas],
          [2e6, 0.8, gas],
          [4e6, 2.8, gas],
          [6e6, 5.6, last],
          [8e6, 8, last],
        ],
      ),
    })),
);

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

type KneadedMoon = [earths: number, units: number, stretch: number];

const kneadedBy = (
  label: string,
  units: number,
  earths: number,
  moons: KneadedMoon[],
  told?: GivenMoon["told"],
): World => ({
  label,
  age: 2 * GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [
          {
            ...giantAt(units, earths),
            moons: moons.map(([mass, orbit, stretch]) => ({
              mass: mass * EARTH_MASS,
              orbit: orbit * ASTRONOMICAL_UNIT,
              stretch,
              ...(told === undefined ? {} : { told }),
            })),
          },
        ],
      },
    ],
  },
});

const MOONS_ROUNDED: KneadedMoon[] = [
  [0.01, 0.003, 0.3],
  [0.02, 0.006, 0.3],
  [0.015, 0.012, 0.2],
  [0.04, 0.018, 0.4],
  [0.005, 0.025, 0.3],
];

export const ROUNDED_MOONS = kneadedBy(
  "a giant at 5 AU that rounds the paths of five moons of ice",
  5,
  300,
  MOONS_ROUNDED,
);

export const WARM_MOONS = kneadedBy(
  "a giant at 2 AU that rounds the paths of five moons, each with a past of its own",
  2,
  300,
  MOONS_ROUNDED,
);

export const SMALL_MOONS = kneadedBy("a giant at 8 AU that kneads five small moons", 8, 300, [
  [0.0005, 0.002, 0.2],
  [0.001, 0.003, 0.2],
  [0.0015, 0.0045, 0.2],
  [0.0008, 0.0065, 0.2],
  [0.001, 0.009, 0.2],
]);

export const DRY_MOONS = kneadedBy(
  "a giant at 5 AU that kneads four dry moons under air",
  5,
  600,
  [
    [0.1, 0.003, 0.3],
    [0.3, 0.006, 0.3],
    [0.2, 0.011, 0.3],
    [0.05, 0.018, 0.3],
  ],
  { damp: 0 },
);

const ICY = { beyond: true };

type HeldPlanet = [units: number, earths: number, water: number, stretch: number];

const heldBy = (
  label: string,
  suns: number,
  years: number,
  planets: HeldPlanet[],
  told?: GivenPlanet["told"],
): World => ({
  label,
  age: years * GIGAYEAR,
  layout: {
    star: { mass: suns * SUN_MASS },
    zones: [
      {
        planets: planets.map(([units, earths, water, stretch]) => ({
          orbit: units * ASTRONOMICAL_UNIT,
          mass: earths * EARTH_MASS,
          stretch,
          moons: [],
          made: { gas: 0, water },
          ...(told === undefined ? {} : { told }),
        })),
      },
    ],
  },
});

export const MOONED_YEARS = 4;

export interface Mooned {
  suns: number;
  units: number;
  earths: number;
  water?: number;
  gas?: number;
  icy?: boolean;
  stretch?: number;
  years?: number;
  moon: [earths: number, units: number, water?: number];
  oval?: number;
  lean?: number;
}

export const moonedBy = (
  label: string,
  {
    suns,
    units,
    earths,
    water,
    gas = 0,
    icy,
    stretch = 0,
    years = MOONED_YEARS,
    moon,
    oval = 0,
    lean,
  }: Mooned,
): World => ({
  label,
  age: years * GIGAYEAR,
  layout: {
    star: { mass: suns * SUN_MASS },
    zones: [
      {
        planets: [
          {
            orbit: units * ASTRONOMICAL_UNIT,
            mass: earths * EARTH_MASS,
            stretch,
            made: { gas, ...(water === undefined ? {} : { water }) },
            told: { ...(icy === true ? ICY : {}), ...(lean === undefined ? {} : { lean }) },
            moons: [
              {
                mass: moon[0] * EARTH_MASS,
                orbit: moon[1] * ASTRONOMICAL_UNIT,
                stretch: oval,
                ...(moon[2] === undefined ? {} : { made: { gas: 0, water: moon[2] } }),
              },
            ],
          },
        ],
      },
    ],
  },
});

type Joining = [years: number, mass: number, struck?: number];

const joinedBy = (world: World, joinings: Joining[]): World => ({
  ...world,
  layout: {
    ...world.layout,
    zones: world.layout.zones.map((zone) => ({
      ...zone,
      planets: zone.planets.map((planet) => ({
        ...planet,
        done: joinings[joinings.length - 1][0] * YEAR,
        levels: joinings.map(([years, mass, struck]) => ({
          time: years * YEAR,
          mass,
          gas: 1,
          ...(struck === undefined ? {} : { struck }),
        })),
      })),
    })),
  },
});

export const gatheredBy = ({ layout }: World): number => {
  const [first] = layout.zones[0].planets[0].levels ?? [];
  if (first === undefined) {
    throw new Error("a given world without the end of its gathering");
  }
  return first.time;
};

export const diskGoneOf = (world: World): number => {
  const { layout } = world;
  const empty = { ...layout, zones: layout.zones.map((zone) => ({ ...zone, planets: [] })) };
  const holds = (age: number) =>
    laidAs({ ...world, layout: empty }, age).bodies.some(
      ({ parent, physics }) => parent === null && physics.disks.some(({ gas }) => gas > 0),
    );
  let [before, after] = [3e5 * YEAR, 3e7 * YEAR];
  if (!holds(before) || holds(after)) {
    throw new Error("the gas of a given world does not end from 0.3 to 30 million years");
  }
  while (after / before > 1.01) {
    const middle = Math.sqrt(before * after);
    [before, after] = holds(middle) ? [middle, after] : [before, middle];
  }
  return after;
};

export const STEAM_HELD: World[] = [
  heldBy(
    "three planets of steam and ice held by a star of 0.8 Suns",
    0.8,
    3,
    [
      [0.02, 4, 0.5, 0.05],
      [0.033, 4.7, 0.4, 0.05],
      [0.052, 5, 0.35, 0.05],
    ],
    { beyond: true },
  ),
  heldBy(
    "three planets of steam and ice held by a star of 0.45 Suns, two of them dried",
    0.45,
    3,
    [
      [0.01, 0.9, 0.55, 0.05],
      [0.0167, 0.35, 0.3, 0.05],
      [0.054, 0.94, 0.5, 0.05],
    ],
    { beyond: true },
  ),
];

const steamedBy = (
  suns: number,
  years: number,
  [units, earths, water]: [units: number, earths: number, water: number],
  told?: GivenPlanet["told"],
): World =>
  heldBy(
    `${earths} Earths, ${water} of it water, at ${units} AU from ${suns} Suns, ${years} billion years old`,
    suns,
    years,
    [[units, earths, water, 0]],
    told,
  );

export const LAID_NITROGEN_SEAS: World[] = [
  steamedBy(0.54, 8.6, [3, 0.17, 0.04]),
  steamedBy(0.82, 3, [7, 0.26, 0.077]),
  steamedBy(0.82, 3, [7, 0.5, 0.02]),
  steamedBy(0.82, 3, [6, 0.5, 0.02]),
  steamedBy(0.82, 3, [6, 3, 0.05]),
];

export const STEAM_BOUND: World[] = [
  steamedBy(0.46, 7, [0.103, 1.38, 0.056]),
  steamedBy(0.54, 8.5, [0.138, 0.67, 0.052]),
  steamedBy(0.54, 8.5, [0.066, 0.83, 0.12]),
  steamedBy(0.54, 8.5, [0.066, 1.2, 0.12]),
  steamedBy(0.74, 1, [0.083, 1.27, 0.22], ICY),
  steamedBy(0.29, 9.8, [0.0226, 0.93, 0.22], ICY),
  steamedBy(1.07, 7.3, [0.24, 1.6, 0.039]),
  steamedBy(0.74, 1, [0.037, 2.85, 0.11], ICY),
  steamedBy(0.74, 1, [0.064, 1.44, 0.17], ICY),
  steamedBy(0.29, 9.8, [0.014, 2.9, 0.28], ICY),
  steamedBy(1.49, 0.19, [0.12, 4, 0.15], ICY),
  steamedBy(1.49, 0.19, [0.12, 2.5, 0.2], ICY),
];

export const STEAM_ALOFT: World[] = [
  steamedBy(0.46, 7, [0.103, 1.38, 0.056]),
  steamedBy(0.46, 7, [0.103, 1, 0.056]),
  steamedBy(0.46, 7, [0.12, 1.38, 0.056]),
  steamedBy(0.46, 7, [0.164, 0.96, 0.21], ICY),
];

export const STEAM_STANDING: World[] = [
  steamedBy(0.46, 3, [0.103, 1.38, 0.056]),
  steamedBy(0.46, 3, [0.103, 1, 0.056]),
  steamedBy(0.46, 3, [0.12, 1.38, 0.056]),
];

export const STEAM_YOUNG: World[] = [
  steamedBy(1.33, 0.166, [0.58, 0.16, 0.012]),
  steamedBy(1.33, 0.166, [0.74, 0.11, 0.0085]),
  steamedBy(1.33, 0.166, [1, 0.33, 0.008]),
  steamedBy(1.33, 0.166, [0.74, 0.33, 0.012]),
];

export const STEAM_LIMBED: World[] = [
  steamedBy(0.22, 0.01, [0.032, 0.26, 0.035]),
  steamedBy(0.46, 0.01, [0.079, 0.57, 5e-3]),
  steamedBy(0.46, 0.01, [0.103, 1.38, 0.056]),
  steamedBy(0.46, 0.01, [0.103, 0.57, 0.056]),
  steamedBy(0.46, 0.01, [0.164, 0.96, 0.21], ICY),
];

export const EYED: World[] = [
  steamedBy(0.463, 7, [0.26, 0.78, 0.143], ICY),
  steamedBy(0.463, 7, [0.25, 0.78, 0.143], ICY),
  steamedBy(0.463, 7, [0.24, 0.78, 0.143], ICY),
  steamedBy(0.463, 7, [0.26, 1, 0.143], ICY),
  steamedBy(0.463, 7, [0.26, 0.78, 0.2], ICY),
];

export const BARE_GROUNDS: World[] = [
  steamedBy(0.189, 4.75, [0.089, 0.0253, 0]),
  steamedBy(0.189, 4.75, [0.089, 0.05, 0]),
  steamedBy(0.189, 4.75, [0.12, 0.0253, 0]),
  steamedBy(1, 4.5, [0.39, 0.055, 0]),
];

export const DROWNED: World[] = [
  steamedBy(0.189, 4.75, [0.23, 0.159, 0.017]),
  steamedBy(0.189, 4.75, [0.62, 0.134, 0.059]),
  steamedBy(0.189, 4.75, [0.62, 0.3, 0.059]),
  steamedBy(1, 4.5, [1, 1, 0.01]),
];

export const LOSING_WATER: World[] = [
  steamedBy(0.463, 3, [0.103, 1.38, 0.056]),
  steamedBy(0.463, 3, [0.103, 1, 0.056]),
  steamedBy(0.244, 3, [0.0312, 1.473, 0.0032]),
  steamedBy(0.244, 3, [0.0312, 1.473, 0.01]),
  steamedBy(0.244, 3, [0.0312, 1, 0.0032]),
];

export const LOSING_BY_BLOWS: World[] = [
  [16.3, 0.22, 0.076],
  [18.8, 0.47, 0.078],
  [16.3, 0.22, 0.05],
].map(([units, earths, water]) =>
  heldBy(
    `${earths} Earths, ${water} of it water, at ${units} AU from 2.5 Suns, with a planet further out`,
    2.5,
    12,
    [
      [units, earths, water, 0],
      [1.5 * units, 0.3, 0.1, 0],
    ],
  ),
);

export const OVAL_HOSTED: World[] = [
  { stretch: 0.176, mass: 9.2e-10, units: 8.7e-5 },
  { stretch: 0.176, mass: 1e-6, units: 2e-3 },
  { stretch: 0.176, mass: 1e-6, units: 5e-3 },
  { stretch: 0.35, mass: 9.2e-10, units: 8.7e-5 },
  { stretch: 0.35, mass: 1e-6, units: 2e-3 },
].map(({ stretch, mass, units }) =>
  joinedBy(
    moonedBy(`a moon of ${mass} Earths at ${units} AU from a planet stretched ${stretch}`, {
      suns: 2.5,
      units: 6.9,
      earths: 0.15,
      water: 0.167,
      icy: true,
      stretch,
      years: 0.33,
      moon: [mass, units],
    }),
    [[5.5e6, 1]],
  ),
);

export const FINELY_RAINED: World[] = [
  heldBy(
    "a hot ocean world held by a star of 0.244 Suns",
    0.244,
    2.57,
    [[0.105, 1.86, 0.141, 0.0535]],
    ICY,
  ),
  heldBy(
    "a smaller ocean world held by a star of 0.244 Suns",
    0.244,
    2.57,
    [[0.105, 1.4, 0.141, 0.0535]],
    ICY,
  ),
  heldBy(
    "an ocean world held closer by a star of 0.244 Suns",
    0.244,
    2.57,
    [[0.095, 1.86, 0.141, 0.0535]],
    ICY,
  ),
];

export const SEAS_BY_TURNS: World[] = [
  steamedBy(0.19, 4.8, [0.23, 0.16, 0.017]),
  steamedBy(0.19, 4.8, [0.23, 0.2, 0.017]),
  steamedBy(0.19, 4.8, [0.2, 0.16, 0.017]),
  steamedBy(0.5, 6.6, [0.24, 0.1, 0.01]),
  steamedBy(0.5, 6.6, [0.39, 0.12, 0.004]),
  steamedBy(0.5, 6.6, [0.39, 0.12, 0.008]),
];

export const FROZEN_LATE = heldBy(
  "a planet held by a star of 0.14 Suns, its sea open while it is young and frozen over when old",
  0.14,
  5,
  [[0.088, 1, 0.01, 0.05]],
);

export const BRAKED: World[] = [
  heldBy("four planets a star of 1 Sun has rounded and dried", 1, 5, [
    [0.04, 0.4, 0.09, 0.2],
    [0.06, 0.5, 0.08, 0.2],
    [0.09, 0.4, 0.07, 0.25],
    [0.14, 0.3, 0.06, 0.2],
  ]),
  heldBy("three planets a star of 0.5 Suns has rounded and dried", 0.5, 5, [
    [0.02, 0.5, 0.09, 0.25],
    [0.035, 0.7, 0.08, 0.2],
    [0.06, 0.2, 0.07, 0.25],
  ]),
  heldBy(
    "two icy planets, that keep no past, rounded and dried by a star of 0.5 Suns",
    0.5,
    5,
    [
      [0.02, 0.5, 0.2, 0.25],
      [0.035, 0.7, 0.1, 0.2],
    ],
    { beyond: true },
  ),
];

export const MELTED: World[] = [
  heldBy("a planet of 1 Earth at 0.03 AU from a star of 1 Sun", 1, 5, [[0.03, 1, 0.02, 0]]),
  heldBy("a planet of 1.5 Earths at 0.02 AU from a star of 0.8 Suns", 0.8, 5, [
    [0.02, 1.5, 0.05, 0],
  ]),
];

export const MELTED_GROWN: World[] = [
  joinedBy(
    heldBy("a planet of 0.16 Earths at 0.23 AU from 0.19 Suns, struck thrice", 0.19, 4.8, [
      [0.23, 0.16, 0.017, 0],
    ]),
    [
      [1.4e6, 0.09],
      [2.6e6, 0.18, 2.6e6],
      [3.2e6, 0.51, 8.3e6],
      [4.2e6, 1, 5.1e6],
    ],
  ),
  joinedBy(
    heldBy("a planet of 0.47 Earths at 0.07 AU from 0.24 Suns, struck once", 0.24, 2.6, [
      [0.07, 0.47, 0.027, 0],
    ]),
    [
      [1.8e6, 0.52],
      [2e6, 1, 1.1e7],
    ],
  ),
  joinedBy(
    heldBy("a planet of 1.4 Earths at 0.1 AU from 0.46 Suns, whole as its gas ends", 0.46, 7, [
      [0.1, 1.4, 0.056, 0],
    ]),
    [[3.3e6, 1]],
  ),
  joinedBy(
    heldBy("a planet of 0.43 Earths at 0.021 AU from 0.24 Suns, whole as its gas ends", 0.24, 2.6, [
      [0.021, 0.43, 0.0031, 0],
    ]),
    [[1.8e6, 1]],
  ),
];

const STRUCK_LATE: Joining[] = [
  [1.4e6, 0.23],
  [8.9e6, 0.28, 1.9e6],
  [2.4e7, 0.32, 1.4e6],
  [4.3e7, 0.51, 6.6e6],
  [2e8, 1, 6.8e6],
];

export const COLD_EDGES: [hue: number, light: number, share: number][] = [
  [3400, 0.244, 0.05],
  [4600, 0.29, 0.03],
  [SUN_HEAT, 0.356, 0.03],
  [7200, 0.436, 0.1],
];

export const RAINED_LATE: World[] = (
  [
    [1.07, 0.38, 0.0072, 0.03],
    [1, 0.38, 0.0072, 0.03],
    [1.07, 0.5, 0.0072, 0.03],
    [1.07, 0.38, 0.02, 0.03],
  ] satisfies HeldPlanet[]
).map((planet) =>
  joinedBy(
    heldBy(
      `${planet[1]} Earths, ${planet[2]} of it water, at ${planet[0]} AU from 0.9 Suns, struck last at 0.2 billion years`,
      0.9,
      12,
      [planet],
    ),
    STRUCK_LATE,
  ),
);

const roundPair = (world: World, suns: number, units: number): World => ({
  ...world,
  layout: {
    star: {
      ...world.layout.star,
      kin: [{ mass: suns * SUN_MASS, orbit: units * ASTRONOMICAL_UNIT, stretch: 0 }],
    },
    zones: [{ planets: [] }, { planets: [] }, ...world.layout.zones],
  },
});

export const RAINED_BY_PAIR: World[] = [1.05, 1.07, 1.09].map((units) =>
  roundPair(
    joinedBy(
      heldBy(
        `0.378 Earths, 0.0072 of it water, at ${units} AU from a pair of 0.9 and 0.26 Suns, struck last at 0.2 billion years`,
        0.9,
        12,
        [[units, 0.378, 0.0072, 0.03]],
      ),
      STRUCK_LATE,
    ),
    0.26,
    0.25,
  ),
);

export const LIT_NIGHT: World = {
  label: "a bare planet of 0.01 Earths whose night a second star of 1 Sun lights from 0.6 AU",
  age: 10 * GIGAYEAR,
  layout: {
    star: {
      mass: SUN_MASS,
      kin: [{ mass: 0.2 * SUN_MASS, orbit: 0.6 * ASTRONOMICAL_UNIT, stretch: 0 }],
    },
    zones: [
      { planets: [] },
      {
        planets: [
          {
            orbit: 0.05 * ASTRONOMICAL_UNIT,
            mass: 0.01 * EARTH_MASS,
            made: { gas: 0, water: 0 },
            moons: [],
          },
        ],
      },
    ],
  },
};

export const ICE_GIANT_MOONS: World = {
  label: "four moons of an ice giant far from a star of 0.3 Suns",
  age: GIGAYEAR,
  layout: {
    star: { mass: 0.3 * SUN_MASS },
    zones: [
      {
        planets: [
          {
            orbit: 8 * ASTRONOMICAL_UNIT,
            mass: 15 * EARTH_MASS,
            made: { gas: 0.15 },
            moons: [
              { mass: 2e-4 * EARTH_MASS, orbit: 0.0015 * ASTRONOMICAL_UNIT, stretch: 0 },
              { mass: 6e-4 * EARTH_MASS, orbit: 0.0025 * ASTRONOMICAL_UNIT, stretch: 0 },
              { mass: 5e-4 * EARTH_MASS, orbit: 0.004 * ASTRONOMICAL_UNIT, stretch: 0 },
              { mass: 4e-4 * EARTH_MASS, orbit: 0.006 * ASTRONOMICAL_UNIT, stretch: 0 },
            ],
          },
        ],
      },
    ],
  },
};

const GATHERED_HOST = GATHERED.layout.zones[0].planets[0];

export const GATHERED_BESIDE: World = {
  label: "a moon a ring gathers beside two born with their planet",
  age: GATHERED.age,
  layout: {
    ...GATHERED.layout,
    zones: [
      {
        planets: [
          {
            ...GATHERED_HOST,
            moons: [
              ...(GATHERED_HOST.moons ?? []),
              { mass: 1e-4 * EARTH_MASS, orbit: 0.002 * ASTRONOMICAL_UNIT, stretch: 0 },
              { mass: 3e-4 * EARTH_MASS, orbit: 0.0035 * ASTRONOMICAL_UNIT, stretch: 0 },
            ],
          },
        ],
      },
    ],
  },
};

const ringOf = (inner: number, outer: number, ice: number): Disk => ({
  inner,
  outer,
  mass: 1e21,
  depth: 1,
  ice,
  gas: 0,
  grain: 1,
  height: 10,
  flare: 0,
  fade: 1,
  since: 0,
  lasts: 10 * GIGAYEAR,
  wreck: null,
});

export const DRAWN_IN: World = {
  label: "a giant of 1000 Earths with a ring that its star of 0.7 Suns draws in",
  age: 8 * GIGAYEAR,
  layout: {
    star: { mass: 0.7 * SUN_MASS },
    zones: [
      {
        planets: [
          {
            ...giantAt(0.035, 1000),
            told: {
              rim: [ringOf(1e8, 1e9, 0)],
              breaks: [GIGAYEAR],
              wear: 10 * GIGAYEAR,
            },
          },
        ],
      },
    ],
  },
};

export const DRAWS_A_CHASING_PAIR = 28;

export const CHASING_AT_RIM: World[] = [
  { suns: 1, units: 5, earths: 20, gas: 0.2, ring: [3.2e7, 5e7] },
  { suns: 0.6, units: 9, earths: 10, gas: 0.1, ring: [2.6e7, 4e7] },
].map(({ suns, units, earths, gas, ring: [inner, outer] }) => ({
  label: `two moons that chase at the rim of a dense ring of a gas dwarf of ${earths} Earths`,
  age: GIGAYEAR,
  seed: DRAWS_A_CHASING_PAIR,
  layout: {
    star: { mass: suns * SUN_MASS },
    zones: [
      {
        planets: [
          {
            orbit: units * ASTRONOMICAL_UNIT,
            mass: earths * EARTH_MASS,
            made: { gas },
            told: {
              ring: [ringOf(inner, outer, 1)],
              breaks: [0.5 * GIGAYEAR],
              wear: 10 * GIGAYEAR,
            },
          },
        ],
      },
    ],
  },
}));

const giantsOf = (label: string, told: { orbit: number; mass: number; gas: number }[]): World => ({
  label,
  age: 4.5 * GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: told.map(({ orbit, mass, gas }) => ({
          orbit: orbit * ASTRONOMICAL_UNIT,
          mass: mass * EARTH_MASS,
          made: { gas },
          moons: [],
        })),
      },
    ],
  },
});

export const GIVEN_GIANTS = giantsOf("planets of 318, 95 and 17 Earths at 5.2, 9.6 and 30 AU", [
  { orbit: 5.2, mass: 318, gas: 0.93 },
  { orbit: 9.6, mass: 95, gas: 0.8 },
  { orbit: 30, mass: 17, gas: 0.15 },
]);

export const FEEDING_GIANTS = giantsOf(
  "four planets of 1500 Earths at 1.5 to 4.7 AU",
  [1.5, 2.2, 3.2, 4.7].map((orbit) => ({ orbit, mass: 1500, gas: 0.95 })),
);

export const BELT_EDGES = [2, 3.2].map((units) => units * ASTRONOMICAL_UNIT);

export const BELTED: World = {
  label: "two planets at the edges of a belt",
  age: 4 * GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [0.9975, 1.003].map((share, at) => ({
          orbit: share * BELT_EDGES[at],
          mass: EARTH_MASS,
          stretch: 0,
          made: { gas: 0 },
          moons: [],
        })),
        belts: [
          {
            inner: BELT_EDGES[0],
            outer: BELT_EDGES[1],
            middle: 2.6 * ASTRONOMICAL_UNIT,
            ice: 0.1,
            iceLaidBack: 0,
            mass: 1e-3 * EARTH_MASS,
          },
        ],
      },
    ],
  },
};

export const YOUNG_WIDE: World = {
  label: "a gas dwarf of 3.5 Earths, 0.125 of it gas, at 0.3 AU from a star of 1 Sun",
  age: 0.01 * GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [
          {
            orbit: 0.3 * ASTRONOMICAL_UNIT,
            mass: 3.5 * EARTH_MASS,
            stretch: 0,
            made: { gas: 0.125 },
            moons: [],
          },
        ],
      },
    ],
  },
};

const TWIN_STARS: GivenSystem["star"] = {
  mass: 1.101 * SUN_MASS,
  kin: [{ mass: 1.055 * SUN_MASS, orbit: 0.13408 * ASTRONOMICAL_UNIT, stretch: 0.0402 }],
};

export const TWINS: World = {
  label: "twins of 1.101 and 1.055 Suns that pass gas from 7.840 to 7.884 billion years",
  age: 7.853 * GIGAYEAR,
  layout: { star: TWIN_STARS, zones: [{ planets: [] }, { planets: [] }] },
};

const bareAt = (units: number, earths: number, water: number, stretch = 0.03): GivenPlanet => ({
  orbit: units * ASTRONOMICAL_UNIT,
  mass: earths * EARTH_MASS,
  stretch,
  moons: [],
  made: { gas: 0, water },
});

export const ROUND_TWINS: World = {
  label: "three planets round twins that pass gas from 7.840 to 7.884 billion years",
  age: 6 * GIGAYEAR,
  layout: {
    star: TWIN_STARS,
    zones: [
      { planets: [] },
      { planets: [] },
      { planets: [bareAt(1.2, 0.6, 1e-3), bareAt(2, 1, 1e-3), bareAt(3.4, 0.3, 0.01)] },
    ],
  },
};

export const SHEDDING_BESIDE: World = {
  label: "two planets of a star of 0.8 Suns whose companion of 1.2 sheds its envelope",
  age: 3 * GIGAYEAR,
  layout: {
    star: {
      mass: 1.2 * SUN_MASS,
      kin: [{ mass: 0.8 * SUN_MASS, orbit: 60 * ASTRONOMICAL_UNIT, stretch: 0.2 }],
    },
    zones: [{ planets: [] }, { planets: [bareAt(0.4, 0.8, 1e-3), bareAt(0.65, 1, 1e-3)] }],
  },
};

const sheddingEarly = (suns: number, units: number): World => ({
  label: `a planet of a star of 2.5 Suns and one of its companion of ${suns} at ${units} AU, which sheds its envelope early`,
  age: 3 * GIGAYEAR,
  layout: {
    star: {
      mass: 2.5 * SUN_MASS,
      kin: [{ mass: suns * SUN_MASS, orbit: units * ASTRONOMICAL_UNIT, stretch: 0.2 }],
    },
    zones: [{ planets: [bareAt(8, 0.47, 0.078)] }, { planets: [bareAt(3.8, 0.52, 0.041)] }],
  },
});

export const SHEDDING_EARLY = sheddingEarly(1.94, 278);

export const LIT_BY_SHEDDING: World[] = [
  SHEDDING_EARLY,
  sheddingEarly(1.94, 500),
  sheddingEarly(1.72, 278),
];

export const ROUNDED_BY_DWARF: World[] = [1e-3, 1.6e-3].map((units) =>
  moonedBy(
    `a moon of 0.0045 Earths laid at ${units} AU from a planet of 0.47 Earths and 2.5 Suns`,
    {
      suns: 2.5,
      units: 18.8,
      earths: 0.47,
      water: 0.078,
      moon: [4.5e-3, units],
      oval: 0.3,
    },
  ),
);

export const SLOWED: World = {
  label: "two planets a star of 0.7 Suns slows",
  age: 3 * GIGAYEAR,
  layout: {
    star: { mass: 0.7 * SUN_MASS },
    zones: [{ planets: [bareAt(0.25, 1, 1e-3, 0.02), bareAt(0.45, 1, 1e-3, 0.02)] }],
  },
};

export const BOOKED: World[] = [
  SLOWED,
  heldBy("1 Earth, 0.05 of it water, at 1 AU, whose sea closes its floor", 1, 4.5, [
    [1, 1, 0.05, 0],
  ]),
  joinedBy(
    heldBy("0.008 Earths, 0.08 of it water, at 1.3 AU, whose sea lies as its rock freezes", 1, 1, [
      [1.3, 0.008, 0.08, 0],
    ]),
    [[1.6e6, 1]],
  ),
  joinedBy(
    heldBy("0.1 Earths, 0.05 of it water, at 0.9 AU, joined from four", 1, 1, [
      [0.9, 0.1, 0.05, 0],
    ]),
    [
      [1.6e6, 0.16],
      [5e6, 0.33],
      [9e6, 0.5],
      [1.7e7, 1],
    ],
  ),
];

export const SLOWED_BY_MOON: World = {
  label: "a planet of 1 Earth with a moon of 0.025 Earths at 0.0015 AU",
  age: 6 * GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [
          {
            ...bareAt(2, 1, 1e-3, 0.02),
            told: { free: 12 * HOUR },
            moons: [{ mass: 0.025 * EARTH_MASS, orbit: 0.0015 * ASTRONOMICAL_UNIT, stretch: 0 }],
          },
        ],
      },
    ],
  },
};

export const JUST_SHED: World = {
  label: "a star of 3 Suns",
  age: GIGAYEAR,
  layout: { star: { mass: 3 * SUN_MASS }, zones: [{ planets: [] }] },
};

export const LONE_GIANT: World = {
  label: "a giant of 300 Earths at 1.5 AU between two planets of one star",
  age: 4 * GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [
          bareAt(0.1, 1, 0),
          { ...giantAt(1.5, 300), stretch: 0.03 },
          { orbit: 12 * ASTRONOMICAL_UNIT, mass: 15 * EARTH_MASS, made: { gas: 0.15 }, moons: [] },
        ],
      },
    ],
  },
};

export const COLD_LUMPS: World = {
  label: "four small planets far from a white dwarf",
  age: 12 * GIGAYEAR,
  layout: {
    star: { mass: 3 * SUN_MASS },
    zones: [
      {
        planets: [
          bareAt(60, 2e-3, 0.3, 0),
          bareAt(100, 5e-4, 0.3, 0),
          bareAt(160, 1e-4, 0.3, 0),
          bareAt(250, 5e-5, 0.3, 0),
        ],
      },
    ],
  },
};

const youngPair = (
  label: string,
  heavy: number,
  light: number,
  units: number,
  stretch: number,
  years: number,
): World => ({
  label,
  age: years * YEAR,
  layout: {
    star: {
      mass: heavy * SUN_MASS,
      kin: [{ mass: light * SUN_MASS, orbit: units * ASTRONOMICAL_UNIT, stretch }],
    },
    zones: [{ planets: [] }, { planets: [] }, { planets: [] }],
  },
});

export const FED_PAIR = youngPair("a pair of 1 and 0.6 Suns at 5 AU", 1, 0.6, 5, 0.2, 2e5);

export const TIGHT_PAIR = youngPair(
  "a pair of 0.8 and 0.5 Suns at 0.04 AU",
  0.8,
  0.5,
  0.04,
  0,
  5e5,
);

export const SWALLOWED_PAIR: World = {
  label: "a braked planet of a star of 0.6 Suns that one of 4 swallows as it swells",
  age: 0.2 * GIGAYEAR,
  layout: {
    star: {
      mass: 4 * SUN_MASS,
      kin: [{ mass: 0.6 * SUN_MASS, orbit: ASTRONOMICAL_UNIT, stretch: 0 }],
    },
    zones: [{ planets: [] }, { planets: [bareAt(0.05, 1, 1e-3, 0.2)] }],
  },
};

const wetToStrike = (label: string, by: number): World => ({
  label,
  age: 2 * GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [
          [4, 0.6, 0.004],
          [4.6, 1, 0.006],
          [5.2, 0.5, 0.01],
          [6, 1, 0.008],
          [7.5, 1, 0.004],
        ].map(([units, earths, water]) => ({
          orbit: units * ASTRONOMICAL_UNIT,
          mass: earths * EARTH_MASS,
          stretch: 0,
          made: { gas: 0, water: by * water },
        })),
      },
    ],
  },
});

export const WET_TO_STRIKE = wetToStrike(
  "five wet planets at 4 to 7.5 AU, where an impact may strike a moon from each",
  1,
);
export const ICY_TO_STRIKE = wetToStrike(
  "the same five with 0.12 to 0.3 of their mass in water",
  30,
);

export const YOUNG_GIANT: World = {
  label: "a giant of 300 Earths, still wide, the first of its three moons close to it",
  age: 0.0035 * GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [
          giantAt(3, 300, [
            [0.02, 0.0012],
            [0.01, 0.003],
            [0.02, 0.008],
          ]),
        ],
      },
    ],
  },
};

export const YOUNG_STAR: World = {
  label: "a star of 0.8 Suns, 600 thousand years old",
  age: 6e5 * YEAR,
  layout: { star: { mass: 0.8 * SUN_MASS }, zones: [{ planets: [] }] },
};

export const ROUND_EIGHT_SUNS: World = {
  label: "a planet a star of 8 Suns holds in its youth, and a giant with two moons",
  age: 0.02 * GIGAYEAR,
  layout: {
    star: { mass: 8 * SUN_MASS },
    zones: [
      {
        planets: [
          bareAt(0.25, 1, 0),
          giantAt(8, 300, [
            [0.02, 0.004],
            [0.01, 0.008],
          ]),
        ],
      },
    ],
  },
};

export const STEAM_DWARFED: World = {
  label: "a wet planet of 1 Earth at 8 AU whose star of 2.5 Suns turns into a white dwarf",
  age: 12 * GIGAYEAR,
  layout: { star: { mass: 2.5 * SUN_MASS }, zones: [{ planets: [bareAt(8, 1, 0.02, 0)] }] },
};

export const COLLIDED = GIGAYEAR;

interface Shift {
  gas: number;
  mass: [before: number, after: number];
  units: [before: number, after: number];
  stretch: number;
}

function movedLate({ gas, mass, units, stretch }: Shift): Moves {
  const whole = mass[1] * EARTH_MASS;
  const [orbit, next] = units.map((each) => each * ASTRONOMICAL_UNIT);
  const met = whole - mass[0] * EARTH_MASS;
  return {
    since: 1e7 * YEAR,
    orbit,
    marks: [
      {
        time: COLLIDED,
        solids: (1 - gas) * whole,
        gas: gas * whole,
        from: { orbit, stretch: 0, tilt: 0 },
        to: { orbit: next, stretch, tilt: 0 },
        ...(met > 0 ? { blow: { mass: met, whole, speed: 1.2e5, heat: 0 } } : {}),
      },
    ],
  };
}

const thrownWith = (
  suns: number,
  { orbit, mass, stretch }: { orbit: number; mass: number; stretch: number },
  moon: number,
): GivenSystem => ({
  star: { mass: suns * SUN_MASS },
  zones: [
    {
      planets: [
        {
          orbit: orbit * ASTRONOMICAL_UNIT,
          mass: mass * EARTH_MASS,
          stretch,
          made: { gas: 0 },
          moons: [
            {
              mass: moon * EARTH_MASS,
              orbit: 1.5e8,
              stretch: 0,
              told: { damp: 1 },
            },
          ],
          moves: movedLate({ gas: 0, mass: [mass, mass], units: [orbit, orbit], stretch }),
        },
      ],
    },
  ],
});

export const THROWN_WITH_MOONS: World[] = [2, 5, 6, 7, 8].map((seed) => ({
  label: `the moons born with a giant thrown late onto an orbit stretched 0.93, seed ${seed}`,
  seed,
  age: 1.01 * COLLIDED,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [
          {
            orbit: 2.5 * ASTRONOMICAL_UNIT,
            mass: 1000 * EARTH_MASS,
            stretch: 0.93,
            made: { gas: 0.9 },
            moves: movedLate({ gas: 0.9, mass: [1000, 1000], units: [2.5, 2.5], stretch: 0.93 }),
          },
        ],
      },
    ],
  },
}));

export const LOOSE_AND_SPENT: World = {
  label: "a moon of ice alone, torn from a planet thrown late onto an orbit stretched 0.984",
  age: 12 * GIGAYEAR,
  layout: thrownWith(1, { orbit: 7, mass: 1, stretch: 0.984 }, 0.0022),
};

export const LATE_WHOLE = 3 * GIGAYEAR;

const lateWith = (label: string, first: number, moon: number, stretch: number): World => ({
  label: `a planet of 2 Earths, ${first} of it there at its last impact, ${label}`,
  age: 4 * GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [
          {
            orbit: 5 * ASTRONOMICAL_UNIT,
            mass: 2 * EARTH_MASS,
            stretch,
            made: { gas: 0 },
            told: { free: 100 * HOUR },
            done: 1e7 * YEAR,
            levels: [
              { time: 1e7 * YEAR, mass: first, gas: 1 },
              { time: LATE_WHOLE, mass: 1, gas: 1 },
            ],
            moons: [{ mass: 0.001 * EARTH_MASS, orbit: moon, stretch: 0 }],
            ...(stretch > 0
              ? { moves: movedLate({ gas: 0, mass: [2, 2], units: [5, 5], stretch }) }
              : {}),
          },
        ],
      },
    ],
  },
});

export const THROWN_BEFORE_MOON = lateWith("thrown wide of its moon", 0.5, 6e8, 0.9);
export const THROWN_WITH_MOON = lateWith("thrown wide of its moon", 0.9, 6e8, 0.9);
export const THROWN_NEAR_MOON = lateWith("thrown, its moon near", 0.5, 2.2e8, 0.9);
export const RINGED_LATE = lateWith("with a moon that falls", 0.5, 1.5e7, 0);
export const RINGED_EARLY = lateWith("with a moon that falls", 0.9, 1.5e7, 0);

export const ICY_BY_DWARF: World = {
  label: "a moon of ice alone by 0.12 Suns, of a planet thrown late onto an orbit stretched 0.5",
  age: 1.1 * GIGAYEAR,
  layout: thrownWith(0.12, { orbit: 0.34, mass: 0.4, stretch: 0.5 }, 0.001),
};

export const GROW_WITH_GAS: World[] = [
  { suns: 0.2, units: 1, earths: 0.24 },
  { suns: 0.2, units: 1, earths: 0.2 },
  { suns: 0.2, units: 0.8, earths: 0.24 },
  { suns: 0.4, units: 1.5, earths: 0.24 },
].map(({ suns, units, earths }) => ({
  label: `a planet of ${earths} Earths ${units} AU from ${suns} Suns that doubles in two steps after its gas is bound`,
  age: 5 * GIGAYEAR,
  layout: {
    star: { mass: suns * SUN_MASS },
    prime: 5 * GIGAYEAR,
    zones: [
      {
        planets: [
          {
            orbit: units * ASTRONOMICAL_UNIT,
            mass: earths * EARTH_MASS,
            made: { gas: 0.0054 },
            done: 2 * GIGAYEAR,
            levels: [
              { time: 1e7 * YEAR, mass: 0.47, gas: 1 },
              { time: 0.5 * GIGAYEAR, mass: 0.75, gas: 1 },
              { time: 2 * GIGAYEAR, mass: 1, gas: 1 },
            ],
            moons: [],
          },
        ],
      },
    ],
  },
}));

export const LEANING_PAIR: World = {
  label:
    "a leaning companion, a planet round each star and one round both, one of them merged late",
  age: 4 * GIGAYEAR,
  layout: {
    star: {
      mass: SUN_MASS,
      kin: [{ mass: 0.6 * SUN_MASS, orbit: 12 * ASTRONOMICAL_UNIT, stretch: 0.3, slant: 0.5 }],
    },
    zones: [
      {
        planets: [
          {
            orbit: 0.7 * ASTRONOMICAL_UNIT,
            mass: 2 * EARTH_MASS,
            stretch: 0.03,
            made: { gas: 0 },
            done: COLLIDED,
            levels: [
              { time: 1e7 * YEAR, mass: 0.5, gas: 1 },
              { time: COLLIDED, mass: 1, gas: 1, struck: 0.5 },
            ],
            moves: movedLate({ gas: 0, mass: [1, 2], units: [0.8, 0.7], stretch: 0.03 }),
          },
        ],
      },
      { planets: [{ orbit: 0.3 * ASTRONOMICAL_UNIT, mass: 0.5 * EARTH_MASS, made: { gas: 0 } }] },
      { planets: [giantAt(70, 40, [[0.01, 0.01]])] },
    ],
  },
};

export const SWUNG_ACROSS: World[] = [0.1, 0.4].map((stretch) => ({
  label: `a planet a giant holds stiff until another strikes it inward late, left at a stretch of ${stretch} under a companion`,
  age: 1.5 * GIGAYEAR,
  layout: {
    star: {
      mass: SUN_MASS,
      kin: [{ mass: 0.6 * SUN_MASS, orbit: 41 * ASTRONOMICAL_UNIT, stretch: 0.2, slant: 1.2 }],
    },
    zones: [
      {
        planets: [
          giantAt(1.25, 3000),
          {
            ...giantAt(2.5, 3000),
            moves: movedLate({ gas: 0.9, mass: [1500, 3000], units: [4, 2.5], stretch: 0 }),
          },
          {
            orbit: 5 * ASTRONOMICAL_UNIT,
            mass: EARTH_MASS,
            stretch,
            made: { gas: 0 },
            moons: [],
            moves: movedLate({ gas: 0, mass: [1, 1], units: [5, 5], stretch }),
          },
        ],
      },
    ],
  },
}));

export const FALLING_WITH_MOONS: World[] = [
  { units: 1.5, stretch: 0.1, far: 0.03 },
  { units: 1.7, stretch: 0.2, far: 0.024 },
].map(({ units, stretch, far }) => ({
  label: `a giant at ${units} AU, stretched ${stretch}, that falls into its swelling star of 1 Sun, a moon at ${far} AU torn away`,
  age: 12.5 * GIGAYEAR,
  layout: {
    star: { mass: SUN_MASS },
    zones: [
      {
        planets: [
          {
            ...giantAt(units, 300, [
              [0.02, 0.004],
              [0.02, 0.01],
              [0.02, far],
            ]),
            stretch,
          },
        ],
      },
    ],
  },
}));

interface Shedding {
  units: number;
  earths: number;
  gas: number;
  inner: number;
  moon: number;
}

const sheddingAt = ({ units, earths, gas, inner, moon }: Shedding): GivenPlanet => {
  const ring = [ringOf(inner, 1.5 * inner, 0)];
  return {
    orbit: units * ASTRONOMICAL_UNIT,
    mass: earths * EARTH_MASS,
    stretch: 0,
    made: { gas },
    told: { shed: 3e-5, ring, rim: ring, breaks: [0], wear: 3e8 * YEAR },
    moons: [{ mass: 1e-4 * earths * EARTH_MASS, orbit: moon, stretch: 0 }],
  };
};

export const FALLING_WITH_GATHERED: World[] = [
  {
    label: "a planet of 1.7 Earths that its star of 1 Sun swallows with the moon its ring gathered",
    age: 12.5 * GIGAYEAR,
    layout: {
      ...GATHERED.layout,
      zones: [{ planets: [{ ...GATHERED_HOST, orbit: 0.8 * ASTRONOMICAL_UNIT }] }],
    },
  },
  {
    label: "a gas dwarf that its star of 1 Sun swallows with the chain of moons its ring gathered",
    age: 12.5 * GIGAYEAR,
    layout: {
      star: { mass: SUN_MASS },
      zones: [
        { planets: [sheddingAt({ units: 1, earths: 17, gas: 0.15, inner: 6e7, moon: 5e8 })] },
      ],
    },
  },
];

export const GONE_WITH_STAR: World[] = [
  { suns: 2, apart: 400, units: 3, earths: 95, gas: 0.8, inner: 1.2e8, moon: 1e9 },
  { suns: 1.5, apart: 1000, units: 2, earths: 17, gas: 0.15, inner: 6e7, moon: 5e8 },
  { suns: 1.2, apart: 100, units: 1.2, earths: 60, gas: 0.6, inner: 1.2e8, moon: 8e8 },
].map(({ suns, apart, ...planet }) => ({
  label: `a planet of ${planet.earths} Earths with a ring round a star of ${suns} Suns, ${apart} AU from one of 10`,
  age: 0.01 * GIGAYEAR,
  layout: {
    star: {
      mass: 10 * SUN_MASS,
      kin: [{ mass: suns * SUN_MASS, orbit: apart * ASTRONOMICAL_UNIT, stretch: 0.2 }],
    },
    zones: [{ planets: [] }, { planets: [sheddingAt(planet)] }],
  },
}));

const HOLED: World[] = [
  {
    suns: 20,
    damp: 0.05,
    giant: giantAt(30, 1000, [
      [0.3, 0.005],
      [0.5, 0.01],
      [1, 0.03],
    ]),
  },
  {
    suns: 20,
    damp: 0.2,
    giant: giantAt(100, 5000, [
      [0.1, 0.005],
      [1, 0.01],
      [2, 0.03],
    ]),
  },
  { suns: 30, damp: 0.05, giant: giantAt(50, 300, [[0.3, 0.01]]) },
].map(({ suns, damp, giant }) => ({
  label: `a planet of ${Math.round(giant.mass / EARTH_MASS)} Earths round what a star of ${suns} Suns leaves`,
  age: 0.03 * GIGAYEAR,
  layout: {
    star: { mass: suns * SUN_MASS },
    zones: [
      {
        planets: [
          { ...giant, moons: (giant.moons ?? []).map((moon) => ({ ...moon, told: { damp } })) },
        ],
      },
    ],
  },
}));

export const litByHosts = (): { label: string; body: Body }[] =>
  HOLED.flatMap((world) => {
    const { bodies } = laidAs(world);
    const [{ physics: star }] = bodies;
    if (star.radius >= 1.5 * holeRadius(star.mass)) {
      throw new Error(`${world.label}: no black hole`);
    }
    return bodies
      .filter(
        ({ parent, physics }) =>
          parent !== null &&
          parent !== 0 &&
          bodies[parent].physics.mass < STAR_LEAST &&
          !wrapped(physics) &&
          (physics.air ?? 0) > 0,
      )
      .map((body) => {
        const earths = Number((body.physics.mass / EARTH_MASS).toPrecision(1));
        return { body, label: `${world.label}: its moon of ${earths} Earths` };
      });
  });

export const FROZEN_FROM_STEAM: World[] = [
  heldBy("1 Earth, 0.002 of it water, at 0.25 AU from 0.35 Suns", 0.35, 12, [
    [0.25, 1, 0.002, 0.02],
  ]),
  heldBy("0.7 Earths, 0.002 of it water, at 0.35 AU from 0.5 Suns", 0.5, 12, [
    [0.35, 0.7, 0.002, 0.02],
  ]),
  heldBy("0.5 Earths, 0.003 of it water, at 0.55 AU from 0.7 Suns", 0.7, 12, [
    [0.55, 0.5, 0.003, 0.02],
  ]),
];
