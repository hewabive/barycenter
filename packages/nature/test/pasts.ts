import { audits } from "../src/books.ts";
import { CARBON_KEPT, type Hoard } from "../src/carbon.ts";
import { sketchSystem } from "../src/index.ts";
import { NITROGEN_PER_CARBON } from "../src/nitrogen.ts";
import { EARTH_MASS, GIGAYEAR, YEAR } from "../src/physics.ts";
import { type Probe, probeOf } from "../src/probe.ts";
import { tracedSystem } from "../src/system.ts";
import { GASES, type Physics, type Surface } from "../src/types.ts";
import { nodesTo } from "../src/water.ts";
import { spread } from "./spread.ts";
import { madeAnew } from "./systems.ts";

export const PARTS = 3;

interface Told {
  asked: number;
}

export async function inThree<T extends Told>(name: string, asked: number[]): Promise<T[]> {
  const told = await spread<T>(new URL("./pasts.ts", import.meta.url), name, asked, PARTS);
  return told.sort((one, other) => one.asked - other.asked);
}

type Sketched = ReturnType<typeof tracedSystem>;

export const ONE_PAST = 1e-9;
export const CUT_AFTER = 0.37;
const CUT_APART = 1.001;
const PICKED_AT = [1 / 3, 2 / 3];

const apartOf = (one: unknown, other: unknown): number => {
  if (typeof one === "number" && typeof other === "number") {
    const most = Math.max(Math.abs(one), Math.abs(other));
    return one === other || most === 0 ? 0 : Math.abs(one - other) / most;
  }
  if (typeof one !== "object" || typeof other !== "object" || one === null || other === null) {
    return one === other ? 0 : Number.POSITIVE_INFINITY;
  }
  if (
    Array.isArray(one) !== Array.isArray(other) ||
    (Array.isArray(one) && Array.isArray(other) && one.length !== other.length)
  ) {
    return Number.POSITIVE_INFINITY;
  }
  const keys = new Set([...Object.keys(one), ...Object.keys(other)]);
  return Math.max(
    0,
    ...[...keys].map((key) =>
      apartOf((one as Record<string, unknown>)[key], (other as Record<string, unknown>)[key]),
    ),
  );
};

const readsBesideCuts = (system: Sketched): number[] => {
  const { age } = system.bodies[0].physics;
  const grid = new Set(nodesTo(age, 1));
  const cuts = system.bodies
    .flatMap(({ physics }) => {
      const past = physics.vent?.past ?? [];
      return past
        .slice(0, -2)
        .map(({ since }, at) => ({ since, next: past[at + 1].since }))
        .filter(({ since, next }) => !grid.has(since) && next > CUT_APART * since);
    })
    .sort((one, other) => one.since - other.since);
  return cuts.length === 0
    ? []
    : PICKED_AT.map((share) => cuts[Math.floor(share * cuts.length)]).map(
        ({ since, next }) => since + CUT_AFTER * (next - since),
      );
};

const stagesOf = ({ before = [], vent }: Physics): Surface[][] => [
  ...before.map(({ past }) => past),
  vent?.past ?? [],
];

export const toldOf = (physics: Physics): Surface[] => stagesOf(physics).flat();

const sameAs = (early: Physics, later: Physics) =>
  early.mass === later.mass && early.ice === later.ice;

const placeOf = (past: Surface[], at: number): number =>
  past.slice(0, at).filter(({ since }) => since === past[at].since).length;

const matchOf = (past: Surface[] | undefined, since: number, place: number) =>
  past?.filter((surface) => surface.since === since)[place];

export const partedAt = (early: Physics, later: Physics): number[] => {
  const again = stagesOf(later);
  return stagesOf(early).flatMap((past, stage, { length }) => {
    const waiting = stage === length - 1;
    const told = waiting ? past.slice(0, -1) : past;
    const read = waiting ? (past.at(-1)?.since ?? 0) : Number.POSITIVE_INFINITY;
    const parted = told.filter((surface, at) => {
      const same = matchOf(again[stage], surface.since, placeOf(past, at));
      return same === undefined || !(apartOf(surface, same) <= ONE_PAST);
    });
    const missing = (again[stage] ?? []).filter(
      ({ since }, at, other) =>
        since < read && matchOf(past, since, placeOf(other, at)) === undefined,
    );
    return [...parted, ...missing].map(({ since }) => since / GIGAYEAR);
  });
};

export const stepAt = (time: number): number[] => {
  const nodes = nodesTo(10 * GIGAYEAR, 1);
  const next = nodes.findIndex((node) => node > time);
  return [nodes[next - 1] / GIGAYEAR, nodes[next] / GIGAYEAR];
};

const firstWhole = ({ before = [], impacts }: Physics): number => {
  const struck = impacts?.since ?? 0;
  return before[0]?.done ?? (Number.isFinite(struck) ? struck : 0);
};

export interface ReadTwice extends Told {
  own: {
    name: string;
    age: number;
    since: number;
    past: { since: number; struckAt: number | undefined }[];
  }[];
  twice: { label: string; name: string; before: number[]; parted: boolean; nursed: boolean }[];
}

export function readTwiceOf([seed]: number[]): ReadTwice {
  const own = tracedSystem(seed, { star: null });
  const reads = readsBesideCuts(own).map((age) => sketchSystem(seed, { star: null, age }));
  const all = [own, ...reads].sort(
    (one, other) => one.bodies[0].physics.age - other.bodies[0].physics.age,
  );
  const twice = all.flatMap((early, at) => {
    const [from] = stepAt(early.bodies[0].physics.age);
    return all.slice(at + 1).flatMap((later) =>
      early.bodies.flatMap((body) => {
        const again = later.bodies.find(({ name }) => name === body.name);
        if (
          toldOf(body.physics).length < 2 ||
          again === undefined ||
          body.physics.age < firstWhole(again.physics) ||
          !(sameAs(body.physics, again.physics) || madeAnew(body.physics, again.physics))
        ) {
          return [];
        }
        const parted = partedAt(body.physics, again.physics);
        const host = body.parent === null ? null : early.bodies[body.parent];
        const label = `seed ${seed}, ${body.name} read at ${body.physics.age / GIGAYEAR} and ${again.physics.age / GIGAYEAR}`;
        return [
          {
            label,
            name: body.name,
            before: parted.filter((since) => since <= from),
            parted: parted.length > 0,
            nursed: host?.slanted?.by === "disk",
          },
        ];
      }),
    );
  });
  return {
    asked: seed,
    own: own.bodies.map(({ name, physics: { age, impacts, vent } }) => ({
      name,
      age,
      since: impacts?.since ?? Number.POSITIVE_INFINITY,
      past: (vent?.past ?? []).map(({ since, struckAt }) => ({ since, struckAt })),
    })),
    twice,
  };
}

export const HELD_BY_TIDES = {
  suns: 0.246,
  earths: 0.113,
  water: 0.107,
  tied: true,
  age: 0.3 * GIGAYEAR,
};
const DIMMED_LONG = { suns: 0.6, orbit: 0.28, water: 0.2, carbon: 1, age: 2.5 * GIGAYEAR };
const DRY_NEAR = { suns: 0.4, orbit: 0.16, earths: 0.9, water: 0.003, age: GIGAYEAR };
const dimmedTo = (share: number) => ({ from: GIGAYEAR, to: 2 * GIGAYEAR, share });
const READ_AT_STEPS: [string, Probe][] = [
  ["held by its star at 0.14 astronomical units", { ...HELD_BY_TIDES, orbit: 0.14 }],
  ["held by its star at 0.145 astronomical units", { ...HELD_BY_TIDES, orbit: 0.145 }],
  ["of 0.1 Earths, dimmed to 0.5", { ...DIMMED_LONG, earths: 0.1, dimmed: dimmedTo(0.5) }],
  ["of 0.1 Earths, dimmed to 0.7", { ...DIMMED_LONG, earths: 0.1, dimmed: dimmedTo(0.7) }],
  ["of 0.3 Earths, dimmed to 0.5", { ...DIMMED_LONG, earths: 0.3, dimmed: dimmedTo(0.5) }],
  ["of 0.9 Earths with little water", DRY_NEAR],
];

export const AT_STEPS = READ_AT_STEPS.flatMap(([said, world]) =>
  [1, 2].map((detail) => ({
    label: `a world ${said}, at detail ${detail}`,
    world: { ...world, detail },
  })),
);

export interface ReadAtSteps extends Told {
  label: string;
  steps: number;
  reads: { read: string; own: number[]; told: number[]; apart: number[] }[];
}

export function readAtStepsOf([index]: number[]): ReadAtSteps {
  const { label, world } = AT_STEPS[index];
  const past = probeOf(world).vent?.past ?? [];
  const reads = past.slice(1, -1).map(({ since: age }, at) => {
    const own = probeOf({ ...world, age }).vent?.past ?? [];
    return {
      read: `${label}, read at ${age / GIGAYEAR}`,
      own: own.map(({ since }) => since),
      told: past.slice(0, at + 2).map(({ since }) => since),
      apart: own.slice(0, -1).map((surface, step) => apartOf(surface, past[step])),
    };
  });
  return { asked: index, label, steps: past.length, reads };
}

export const POOR_SEA =
  "poor in carbon, a sea under ice swings from step to step between none and what limestone leaves it: rock takes none at 30 million years from one of these with seven times that, and none at 40 from another with five: issue #696, weathering.md";
export const SHALLOW_SEAS = [
  { water: 3e-4, light: 0.45, carbon: 1, swings: true },
  { water: 3e-4, light: 0.46, carbon: 1, swings: true },
  { water: 3.3e-4, light: 0.45, carbon: 1, swings: true },
  { water: 3e-4, light: 0.46, carbon: 2, swings: false },
  { water: 3.3e-4, light: 0.45, carbon: 2, swings: false },
];
export const HELD_WORLD = {
  suns: 0.338,
  earths: 0.0577,
  kept: 0.0322,
  tied: true,
  age: 2.5 * GIGAYEAR,
};
export const HELD_MAKE = { iron: 0.324, carbon: 0.857, nitrogen: 1.07, redox: 0.241, vent: 40.1 };
export const HELD_LIGHTS = [0.35, 0.36, 0.37];
export const HELD_LIGHTS_DRAWN = [0.39, 0.4, 0.41];
export const LEAN_LIGHT = 0.41;
export const LEAN_SEA =
  "a sea frozen over ends its steps empty, and its rock is told to take none, for nearly half of its past, though rock took the gas the sea was given through them: issue #696";
const MOST_KEPT = CARBON_KEPT * HELD_WORLD.earths * EARTH_MASS;
const GIVEN_FOR_CARBON_LEFT_AFTER_STEAM = 1.6;
const CARBON_LEFT_AFTER_STEAM = {
  carbon: GIVEN_FOR_CARBON_LEFT_AFTER_STEAM * MOST_KEPT,
  nitrogen: HELD_MAKE.nitrogen * NITROGEN_PER_CARBON * MOST_KEPT,
};

function carbonInSeas(read: () => Physics) {
  const seas = new Map<number, { own: number; reached: number }>();
  const audit = ({ time, under, surface }: Hoard) => {
    const { own, reached } = seas.get(time) ?? { own: 0, reached: 0 };
    seas.set(time, { own: Math.max(under, own), reached: Math.max(surface, reached) });
  };
  audits.push(audit);
  try {
    return { physics: read(), seas };
  } finally {
    audits.splice(audits.indexOf(audit), 1);
  }
}

export const SEAS: Probe[] = [
  ...SHALLOW_SEAS.map(({ water, light, carbon }) => ({
    suns: 1,
    age: 4.5 * GIGAYEAR,
    earths: 0.3,
    water,
    light,
    carbon,
  })),
  ...HELD_LIGHTS.map((light) => ({ ...HELD_WORLD, ...HELD_MAKE, light })),
  ...HELD_LIGHTS_DRAWN.map((light) => ({
    ...HELD_WORLD,
    ...HELD_MAKE,
    hoard: CARBON_LEFT_AFTER_STEAM,
    light,
  })),
  { ...HELD_WORLD, ...HELD_MAKE, light: LEAN_LIGHT, detail: 2 },
];

export interface SeaWorld extends Told {
  mass: number;
  radius: number;
  past: Surface[];
  seas: Map<number, { own: number; reached: number }>;
}

export function seaWorldOf([index]: number[]): SeaWorld {
  const { physics, seas } = carbonInSeas(() => probeOf(SEAS[index]));
  const { mass, radius, vent } = physics;
  return { asked: index, mass, radius, past: vent?.past ?? [], seas };
}

export const DIMMING = { from: GIGAYEAR, turn: 2 * GIGAYEAR, to: 3 * GIGAYEAR };
const READ_AFTER_ENDS = [0, 1, 1e3, 1e5];
const SOON_AFTER_ENDS = 1;
const MELT_WITHIN = 2;
const MELT_BEGUN = 0.01;
const STEAM_ALOFT = 1e5;
const RAINED_OUT = 0.5;
const CRUST_MELTS = 1273;

export const dimmingShare = (time: number) =>
  time < DIMMING.turn
    ? 1 - (0.25 * (time - DIMMING.from)) / (DIMMING.turn - DIMMING.from)
    : 0.75 + (1.65 * (time - DIMMING.turn)) / (DIMMING.to - DIMMING.turn);

const STEAM_INDEX = GASES.indexOf("water");

const steamAloft = ({ air, gases }: { air: number; gases?: number[] }) =>
  (gases?.[STEAM_INDEX] ?? 0) * air;

export interface Parting {
  by: number;
  where: string;
  reads: number;
}

export interface WalkedWorld extends Told {
  world: string;
  halfway: number;
  soon: Parting;
  molten: Parting;
  rained: Parting;
  cooled: Parting;
  other: Parting;
  wrong: string[];
}

export const WALKED = [1, 2].flatMap((detail) =>
  [0.1, 0.08].map((earths) => ({ earths, water: 0.2, detail })),
);
export const WALKED_BETWEEN = [
  ...WALKED,
  ...[1, 2].map((detail) => ({ earths: 1, water: 0.02, detail })),
];
export const labelOf = ({ earths, detail }: (typeof WALKED)[number]) =>
  `${earths} ${earths === 1 ? "Earth" : "Earths"} at detail ${detail}`;

export function walkedOf([index]: number[]): WalkedWorld {
  const walked = WALKED_BETWEEN[Math.floor(index / PARTS)];
  const { earths, water, detail } = walked;
  const dimmed = { from: DIMMING.from, to: DIMMING.to, share: dimmingShare };
  const readAt = (age: number) =>
    probeOf({ suns: 0.6, orbit: 0.28, earths, water, carbon: 1, detail, age, dimmed });
  const { vent } = readAt(2.99 * GIGAYEAR);
  const past = (vent?.past ?? []).filter(({ since }) => since > 0.05 * GIGAYEAR);
  const froze = vent?.molten?.to ?? 0;
  const begun = MELT_BEGUN * Math.max(...past.map(({ melt = 0 }) => melt));
  const world = labelOf(walked);
  const wrong: string[] = [];
  const soon: Parting = { by: 0, where: "", reads: 0 };
  const molten: Parting = { by: 0, where: "", reads: 0 };
  const rained: Parting = { by: 0, where: "", reads: 0 };
  const cooled: Parting = { by: 0, where: "", reads: 0 };
  const other: Parting = { by: 0, where: "", reads: 0 };
  let halfway = 0;
  for (const [at, step] of past.slice(0, -1).entries()) {
    if (at % PARTS !== index % PARTS) {
      continue;
    }
    const next = past[at + 1];
    const turned = step.sea !== next.sea;
    const steam = steamAloft(step);
    const afterRain =
      step.sea &&
      steam > STEAM_ALOFT &&
      ((at > 0 && !past[at - 1].sea) || steamAloft(next) < RAINED_OUT * steam);
    const walkAt = (age: number) =>
      step.heat + ((age - step.since) / (next.since - step.since)) * (next.heat - step.heat);
    const node = step.since / GIGAYEAR;
    const covered = step.since < froze;
    const between =
      at > 0 && past[at - 1].heat >= CRUST_MELTS && step.heat < CRUST_MELTS ? cooled : other;
    const [coldest, hottest] = [step.heat, next.heat].sort((one, two) => one - two);
    if (!turned && !afterRain && !covered) {
      const middle = (step.since + next.since) / 2;
      halfway = Math.max(halfway, Math.abs(readAt(middle).heat - walkAt(middle)));
    }
    const [lowest, most] = [step.melt ?? 0, next.melt ?? 0].sort((one, two) => one - two);
    for (const after of READ_AFTER_ENDS) {
      const age = step.since + after * YEAR;
      const read = readAt(age);
      const melt = read.vent?.past.at(-1)?.melt ?? 0;
      if (melt < lowest / MELT_WITHIN - begun || melt > most * MELT_WITHIN + begun) {
        wrong.push(
          `${world}, ${after} years after ${node}: melt ${melt} where its walk has ${lowest} to ${most}`,
        );
      }
      if (after > 0 && age < next.since) {
        const outside = Math.max(coldest - read.heat, read.heat - hottest, 0);
        between.reads += 1;
        if (outside > between.by) {
          between.by = outside;
          between.where = `${after} years after ${node}`;
        }
      }
      const parting = covered ? molten : afterRain ? rained : soon;
      const parted = Math.abs(read.heat - walkAt(age));
      if (turned || after > SOON_AFTER_ENDS) {
        continue;
      }
      parting.reads += 1;
      if (parted > parting.by) {
        parting.by = parted;
        parting.where = `${after} years after ${node}`;
      }
    }
  }
  return { asked: index, world, halfway, soon, molten, rained, cooled, other, wrong };
}
