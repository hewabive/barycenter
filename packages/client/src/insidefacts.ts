import {
  fallOf,
  givingOf,
  type Heats,
  interiorOf,
  type Matter,
  moltenOf,
  type Physics,
  SUN_GLOW,
  SUN_MASS,
  shieldOf,
  starHeat,
  type Warmth,
  withinOf,
  YEAR,
} from "@barycenter/nature";
import { evenly, type Fact, fact, lacks, type Part } from "./facts.ts";
import { counted, degrees, figure, lived, power, share, squeeze, tesla } from "./figures.ts";
import { holeOf } from "./looks.ts";
import { ago, HELD_OUT, type Subject } from "./subject.ts";

const HELD_OUT_TIDES = ["Titan"];
const THIN_SHELL = 1e-3;
const SPENT_LEAST = 0.01;
const TOLD_MELT = 0.005;
const EARTH_FIELD = 29.8e-6;
const FIELD_SOURCES = {
  core: "the stirring of its iron core",
  metal: "hydrogen pressed into a metal, turning over",
  water: "a shell of water that conducts, turning over",
  shell: "the stirred shell of the star",
  frozen: "a field kept from before, not made anew",
};
const MATTERS: Record<Matter, string> = {
  iron: "iron",
  rock: "rock",
  ice: "ice",
  blend: "mix",
  metal: "metallic hydrogen",
  gas: "hydrogen and helium",
};

function ventedTold({ given, rate, degassed, plates }: Warmth, redox: number): string[] {
  const mantle = [
    `${share(degassed)} of the gas its rock holds given off`,
    `a mantle ${figure(Math.abs(redox))} ${redox < 0 ? "below" : "above"} the iron–wüstite buffer`,
  ];
  if (given === null || rate <= 0) {
    return [`none now, no rock melts under its ${plates ? "plates" : "lid"}`, ...mantle];
  }
  return [
    `${figure(given.carbon * YEAR)} kg of carbon dioxide a year`,
    `${figure(given.water * YEAR)} kg of water a year`,
    `${figure(given.reducing * YEAR)} mol of hydrogen and carbon monoxide a year`,
    ...mantle,
  ];
}

function reducingFacts(physics: Physics, warmth: Warmth): Fact[] {
  const given = givingOf(physics, warmth);
  if (given === null || physics.vent === undefined) {
    return [];
  }
  const { volcanic, serpentine, metamorphic, sulfur } = given;
  const total = volcanic + serpentine + metamorphic + sulfur;
  const ferric = `${share(physics.vent.ferric)} of the iron of its crust ferric`;
  return [
    total > 0
      ? fact(
          "Gas that reduces",
          `${figure(total * YEAR)} mol a year as hydrogen`,
          `${share(volcanic / total)} from its melt`,
          `${share(serpentine / total)} from rock its sea turns to serpentine`,
          `${share(metamorphic / total)} from its crust as it is buried and heated`,
          `${share(sulfur / total)} as sulfur`,
          ferric,
        )
      : fact("Gas that reduces", "none now", ferric),
  ];
}

export function depthFacts({ physics }: Subject): Fact[] {
  const depths = holeOf(physics) ? null : withinOf(physics);
  if (depths === null) {
    return [];
  }
  const zones =
    depths.spent >= 1
      ? ["spent matter that its own weight packs"]
      : depths.floor < THIN_SHELL
        ? ["stirred all the way down"]
        : [
            depths.core >= THIN_SHELL
              ? `stirred at its centre, ${share(depths.core)} of its mass`
              : null,
            depths.spent >= SPENT_LEAST ? `spent to ${share(depths.spent)} of its mass` : null,
            ...(1 - depths.floor >= THIN_SHELL
              ? [
                  `still to ${share(depths.floor)} of its radius`,
                  `stirred above, ${share(depths.wrap)} of its mass`,
                ]
              : ["still up to its surface"]),
          ];
  return [
    evenly("Inside", ...zones),
    ...(depths.dense > 0
      ? [
          evenly(
            "At its centre",
            depths.heat > 0 ? `${figure(depths.heat / 1e6)} million K` : null,
            `${figure(depths.dense)} kg/m³`,
          ),
        ]
      : []),
  ];
}

function mantleFacts(physics: Physics, warmth: Warmth): Fact[] {
  if (warmth.mantle === null) {
    return [];
  }
  const { plates, turned } = warmth;
  return [
    fact(
      "Rock within",
      `${figure(warmth.mantle)} K where it turns over`,
      plates
        ? `under plates that move${turned === null ? "" : `, for the last ${lived(physics.age - turned)}`}`
        : `under one still lid${turned === null ? "" : `, since its plates stopped ${ago(physics, turned)}`}`,
      warmth.crust >= 1
        ? `a crust of ${figure(warmth.crust / 1000)} km that holds ${share(warmth.enriched)} of its heat sources`
        : null,
      warmth.magma > 0 ? `${figure(warmth.magma * YEAR)} kg of it melts a year` : null,
      warmth.melt > 0 ? `${power(warmth.melt)} comes up as molten rock` : null,
    ),
    ...(warmth.given === null || physics.vent === undefined
      ? []
      : [fact("Gas given off", ...ventedTold(warmth, physics.vent.redoxNow))]),
    ...reducingFacts(physics, warmth),
  ];
}

function coreFacts({ core }: Warmth): Fact[] {
  if (core === null) {
    return [];
  }
  const flux = `giving off ${figure(1000 * core.flux)} mW/m²`;
  return [
    fact(
      "Iron core",
      `${figure(core.heat)} K at its top`,
      `${share(core.sulfur)} sulfur`,
      core.frozen >= 1
        ? "frozen through"
        : core.frozen <= 0
          ? "all molten"
          : `solid to ${share(core.frozen)} of its radius`,
      core.frozen >= 1
        ? flux
        : `${core.stirring > 0 ? "stirred" : "still"}, ${flux} where ${figure(1000 * core.steep)} would pass without stirring`,
    ),
  ];
}

function buriedFacts({ sea }: Warmth): Fact[] {
  return sea === null
    ? []
    : [
        fact(
          "Sea under ice",
          `${figure(sea.depth / 1000)} km deep`,
          `under ${figure(sea.roof / 1000)} km of ice`,
          `${figure(sea.heat)} K`,
          sea.hydrogen > 0
            ? `on rock that gives it ${figure(sea.hydrogen * YEAR)} mol of hydrogen a year`
            : null,
        ),
      ];
}

function heatsText(low: number, high: number): string {
  const [cool, hot] = [figure(low), figure(high)];
  return cool === hot ? `${hot} K` : `${cool} to ${hot} K`;
}

function meltText(melts: { from: number; share: number; melt: number }[]): string {
  const molten = melts.reduce((sum, { from, share, melt }) => sum + (share - from) * melt, 0);
  return molten < TOLD_MELT ? "firm" : `${share(molten)} of it molten`;
}

const runsOf = (bands: Heats["rock"]) =>
  bands.map(({ share, melt }, at) => ({ from: bands[at - 1]?.share ?? 0, share, melt }));

const spreadOf = (bands: Heats["rock"]) => {
  const heats = bands.flatMap(({ foot, top }) => [foot, top]);
  return heatsText(Math.min(...heats), Math.max(...heats));
};

function partedFacts({ iron, ice, parting }: Physics): Fact[] {
  if (parting === undefined) {
    return [];
  }
  const { core, rock, ice: water } = parting;
  return [
    evenly(
      "Parted so far",
      iron > 0 ? `${share(core)} of its iron sunk into a core` : null,
      ice > 0 && rock < 1 ? `${share(rock)} of its rock fallen out of its ice` : null,
      ice > 0 && water < 1 ? `${share(water)} of its ice risen clear of its rock` : null,
    ),
  ];
}

function gatheringFacts({ core, rock, mix, sea, flow }: Heats): Fact[] {
  return [
    fact(
      "Heat from within",
      `${figure(1000 * flow)} mW/m²`,
      "left by what fell on it and by decay",
    ),
    ...(core === null ? [] : [fact("Iron core", `${figure(core)} K at its top`)]),
    ...(rock.length === 0 ? [] : [fact("Rock within", spreadOf(rock), meltText(runsOf(rock)))]),
    ...(mix.length === 0 ? [] : [fact("Mix of ice and rock", spreadOf(mix))]),
    ...(sea === null
      ? []
      : [
          fact(
            "Water within",
            `${figure(sea.heat)} K`,
            meltText([{ from: 0, share: 1, melt: sea.melt }]),
          ),
        ]),
  ];
}

export const madeOf = ({ iron, rock, ice, gas }: Physics): Part[] =>
  [
    { name: "iron", share: iron, tint: "iron" } as const,
    { name: "rock", share: rock, tint: "rock" } as const,
    { name: "water", share: ice, tint: "water" } as const,
    { name: "gas", share: gas, tint: "gas" } as const,
  ].filter((part) => part.share > 0);

const ownFact = (physics: Physics): Fact =>
  fact(
    "Heat of its own",
    `${figure(starHeat(physics.glow, physics.radius))} K`,
    `${figure(physics.glow)} W`,
    counted(physics.glow / SUN_GLOW, "sun"),
  );

export function insideFacts({ body, physics, warmth, family, solar, sealed }: Subject): Fact[] {
  const inside = interiorOf(physics);
  const molten = moltenOf(physics);
  const held = physics.vent?.held ?? 0;
  const stuff = (matter: Matter) =>
    matter === "ice" && family === "fluid" ? "water" : MATTERS[matter];
  const shells = (inside?.layers ?? []).filter(
    ({ radius }, index, layers) =>
      radius - (layers[index - 1]?.radius ?? 0) >= THIN_SHELL * physics.radius,
  );
  return [
    { ...lacks("Made of"), parts: madeOf(physics) },
    physics.glow > 0 ? ownFact(physics) : lacks("Heat of its own"),
    ...(inside === null
      ? []
      : [
          shells.length === 1 && shells[0].matter === "blend"
            ? fact(
                "Inside",
                "one mix all the way down",
                physics.heats === undefined
                  ? "too small to have parted into layers"
                  : "not parted into layers yet",
              )
            : evenly(
                "Inside",
                ...shells.map(
                  ({ matter, radius }) => `${stuff(matter)} to ${figure(radius / 1000)} km`,
                ),
              ),
          evenly(
            "Pressure inside",
            `${squeeze(inside.centre)} at the centre`,
            ...shells
              .slice(1)
              .map(({ matter, pressure }) => `${squeeze(pressure)} under the ${stuff(matter)}`),
          ),
        ]),
    ...partedFacts(physics),
    ...(physics.heats !== undefined
      ? gatheringFacts(physics.heats)
      : warmth === null
        ? []
        : [
            solar && HELD_OUT_TIDES.includes(body.name)
              ? fact("Heat from within", HELD_OUT)
              : fact(
                  "Heat from within",
                  `${figure(1000 * warmth.flow)} mW/m²`,
                  `${power(warmth.decay)} by decay`,
                  warmth.tide > 0.01 * warmth.decay ? `${power(warmth.tide)} by its tide` : null,
                ),
            ...coreFacts(warmth),
            ...buriedFacts(warmth),
            ...mantleFacts(physics, warmth),
          ]),
    molten > 0 ? fact("Molten rock", `${share(molten)} of the surface`) : lacks("Molten rock"),
    ...(held > 0
      ? [
          sealed
            ? fact("Water in its rock", HELD_OUT)
            : fact(
                "Water in its rock",
                `${figure(held)} kg`,
                `${share(held / (physics.ice * physics.mass))} of its water`,
              ),
        ]
      : []),
  ];
}

export function fieldFacts({ system, body, physics, sun, family }: Subject): Fact[] {
  const { field, press, reach, inside } = shieldOf(system, body.id);
  const wide = reach / physics.radius;
  const fall = family === "star" ? fallOf(body, system.bodies) : null;
  return [
    ...(field === null
      ? [lacks("Field of its own")]
      : [
          fact(
            "Field of its own",
            `${tesla(field.surface)} at its equator`,
            `${figure(field.surface / EARTH_FIELD)} of the Earth's`,
          ),
          fact("Made by", FIELD_SOURCES[field.source]),
          fact(
            "Poles",
            `${field.split ? "many, with a dipole" : "two, a dipole"} tilted ${degrees(field.tilt)} to its axis`,
            `${figure(field.moment)} A·m²`,
          ),
          ...(field.source === "shell" ? [fact("Mean over its surface", tesla(field.mean))] : []),
        ]),
    ...(inside !== null
      ? [
          fact(
            "Shelter",
            `inside the field of ${system.bodies[inside].name}`,
            field === null ? null : `its own holds out to ${figure(wide)} of its radii`,
          ),
        ]
      : press <= 0 || family === "star"
        ? []
        : [
            field === null || wide <= 1
              ? fact("Shelter", "none", `the wind of ${sun.name} reaches it`)
              : fact(
                  "Shelter",
                  `holds off the wind of ${sun.name}`,
                  `out to ${figure(wide)} of its radii`,
                ),
          ]),
    ...(fall === null
      ? []
      : [
          fact(
            "Gas falling in",
            `${counted((fall.rate * YEAR) / SUN_MASS, "sun")} a year`,
            fall.edge > physics.radius
              ? `stopped by the field at ${figure(fall.edge / physics.radius)} radii, it falls at ${figure(
                  fall.speed / 1000,
                )} km/s onto ${share(fall.spots)} of the surface, lit to ${figure(fall.heat)} K`
              : "straight from the disk onto the equator",
            `${counted(fall.light / SUN_GLOW, "sun")} of light`,
          ),
        ]),
  ];
}
