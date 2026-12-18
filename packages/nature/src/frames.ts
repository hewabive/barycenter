import { FROZEN_OVER, type Frost, type Sky, vaporOpening } from "./bands.ts";
import { CARBON_KEPT, CARBON_WEIGHT, freedOf } from "./carbon.ts";
import { decayOf } from "./heat.ts";
import { radiusOf, rockHeatAt, solidOf } from "./interior.ts";
import { framed, grownGasOf, type Lot, sharesOf } from "./lots.ts";
import { frozenNitrogen, type Nitrogen } from "./nitrogen.ts";
import { heldBy, mantleOf } from "./oxygen.ts";
import { gravityOf, gripOf, HEAVY, holdsGas, LOOSE_GRIP, yearOf } from "./physics.ts";
import * as Real from "./real.ts";
import { type Chronicle, legAt, type Swinging, skyAt } from "./record.ts";
import { type Site, stillOf } from "./sites.ts";
import { smooth } from "./spans.ts";
import { MOON_FROM } from "./stages.ts";
import { trimmedLight } from "./trims.ts";
import { GASES, type Gas, type Ultraviolet } from "./types.ts";
import {
  type Course,
  type Foot,
  frozenAt,
  type Grown,
  IMPACT_KEPT,
  type Opening,
  type Past,
  pastOf,
  ROCK_WATER_MOST,
  type Then,
  WHOLE,
} from "./water.ts";

interface Holder {
  mass: number;
  radius: number;
  bare: number;
  worst: number;
}

interface Framing {
  light: number;
  glow: number;
  bare: number;
  worst: number;
  inner: number;
  iron: number;
  rock: number;
  ice: number;
  radius: number;
  fluid: boolean;
}

interface Shares {
  iron: number;
  rock: number;
  ice: number;
  gas: number;
}

export interface Frame {
  detail: number;
  born: number;
  drawn: number;
  framing: Framing;
  grown: number;
  holdingAt: (holder: Holder) => boolean[];
  course: Course;
  whole: Shares;
  record: Chronicle;
  skyThen: (time: number) => Sky;
  swingThen: (time: number) => Swinging | null;
  swinging: Swinging | null;
  sky: Sky;
  grownAs: Grown;
  clearing: number;
  hard: (time: number) => number;
  ionizing: (time: number) => number;
  wind: (time: number) => number;
  litAt: (time: number, distance: number) => Ultraviolet;
  opening: Opening | null;
  past: Past | null;
  cooled: number | null;
  bornFrost: Frost | null;
  airy: boolean;
  holding: boolean[];
  water: number;
  frozenHeld: number;
  parts: number;
  fromBlend: boolean[];
  decay: number;
  hue: number;
  hoarded: number;
  parted: Nitrogen;
  freedShare: number;
  freezing: number;
  foot: Foot;
}

function coolingOf(nodes: Then[], freezing: number): number | null {
  const steamed = nodes.findLastIndex(({ light, boil }) => light >= boil);
  if (steamed < 0 || nodes[steamed].time <= freezing) {
    return nodes.length > 0 ? Number.NEGATIVE_INFINITY : null;
  }
  return nodes
    .slice(steamed + 1)
    .reduce((least, { light }) => Math.min(least, light), Number.POSITIVE_INFINITY);
}

export function frameOf(lot: Lot, site: Site, share: number, fed: number): Frame {
  const { detail } = site;
  const born = lot.mass * share;
  const drawn = share === 1 ? lot.gas : grownGasOf(lot.gas, born, lot.mass);
  const framing = framed({ ...lot, mass: born, gas: drawn }, site, fed);
  const { bare, worst, fluid } = framing;
  const grown = smooth(MOON_FROM, 1, share);
  const holdingAt = ({ mass, radius, bare, worst }: Holder): boolean[] => {
    const gripping = (kind: Gas) => gripOf(mass, radius, worst, kind);
    const held = gripping("nitrogen");
    const keeping = held > 1 && (!lot.beyond || lot.luck < held - 0.6);
    return GASES.map((kind, index) =>
      HEAVY[index] && !lot.beyond
        ? holdsGas(mass, radius, bare, kind)
        : keeping && gripping(kind) >= LOOSE_GRIP,
    );
  };
  const given = site.course ?? WHOLE;
  const whole = sharesOf(lot.gas, lot.damp, lot.metal);
  const circling = yearOf(site.orbit, site.around.mass + born);
  const record = site.record ?? stillOf(site, circling, lot.free);
  const skyThen = (time: number) => skyAt(record, time, circling);
  const swingThen = (time: number) => legAt(record, time).swing;
  const swinging = swingThen(site.star.age);
  const sky =
    swinging === null
      ? skyThen(site.star.age)
      : { ...skyThen(site.star.age), stretch: swinging.oval(site.star.age) };
  const grownAs: Grown = {
    whole: lot.mass,
    mass: lot.mass,
    radius: radiusOf(lot.mass, whole),
    ice: whole.ice,
    room: lot.beyond ? 0 : ROCK_WATER_MOST * whole.rock * lot.mass,
    age: site.star.age,
  };
  const hard = (time: number) => record.shine(time).hard;
  const ionizing = (time: number) => record.shine(time).ionizing;
  const wind = (time: number) => record.shine(time).wind;
  const litAt = (time: number, distance: number): Ultraviolet =>
    trimmedLight(record.shine(time).ultraviolet(), distance);
  const opening = lot.beyond ? vaporOpening : null;
  const finding = given.melts === true && given.steam === undefined;
  const impact = finding ? IMPACT_KEPT * (lot.struck ?? 0) * lot.mass : null;
  const mantle =
    impact !== null && impact > 0
      ? mantleOf(
          solidOf(lot.mass * (framing.iron + framing.rock), {
            iron: framing.iron,
            rock: framing.rock,
            ice: 0,
          }).layers,
        )
      : null;
  const held = mantle === null ? null : heldBy(mantle);
  const foot = (left: number, press: number, steam: number) =>
    held === null ? 0 : held(left, press, steam).heat * rockHeatAt(1, press);
  const store = impact === null ? null : { heat: impact, foot };
  const past = fluid ? null : pastOf(grownAs, given, record, detail, opening, store);
  const course: Course = finding
    ? { ...given, steam: (past?.frozen ?? given.done) - given.done }
    : given;
  const clearing = Math.max(course.clear ?? 0, course.done);
  const cooled = lot.beyond ? coolingOf(past?.nodes ?? [], frozenAt(course)) : null;
  const bornFrost = cooled === Number.NEGATIVE_INFINITY ? FROZEN_OVER : null;
  const airy =
    !lot.beyond &&
    (past?.nodes ?? []).some((node) =>
      holdsGas(node.mass, node.radius, node.worst, "carbon dioxide"),
    );
  const holding = holdingAt({ mass: born, radius: framing.radius, bare, worst }).map(
    (held, index) => held && (lot.beyond || airy || !HEAVY[index]),
  );
  const water = framing.ice * born;
  const frozenHeld = Math.min(water, past?.nodes.at(-1)?.held ?? 0);
  const parts = Object.values(lot.blend).reduce((sum, part) => sum + part, 0);
  const fromBlend = GASES.map((kind) => Object.hasOwn(lot.blend, kind));
  const decay = whole.rock * lot.mass * (lot.decay ?? 1) * decayOf(site.star.age, lot.thorium);
  const hue = record.shine(site.star.age).hue;
  const carbonMost = lot.uncapped ? Number.POSITIVE_INFINITY : CARBON_KEPT * born;
  const hoarded =
    lot.beyond || fluid ? 0 : Math.min(lot.carbon * water, carbonMost) / CARBON_WEIGHT;
  const parted = frozenNitrogen(
    hoarded * CARBON_WEIGHT * lot.nitrogen,
    whole.rock * lot.mass,
    4 * Math.PI * Real.pow(grownAs.radius, 2),
    gravityOf(lot.mass, grownAs.radius),
    lot.redox,
  );
  const freedShare = freedOf(
    whole.rock * lot.mass,
    4 * Math.PI * Real.pow(grownAs.radius, 2),
    gravityOf(lot.mass, grownAs.radius),
  );
  const freezing = frozenAt(course);
  return {
    detail,
    born,
    drawn,
    framing,
    grown,
    holdingAt,
    course,
    whole,
    record,
    skyThen,
    swingThen,
    swinging,
    sky,
    grownAs,
    clearing,
    hard,
    ionizing,
    wind,
    litAt,
    opening,
    past,
    cooled,
    bornFrost,
    airy,
    holding,
    water,
    frozenHeld,
    parts,
    fromBlend,
    decay,
    hue,
    hoarded,
    parted,
    freedShare,
    freezing,
    foot,
  };
}
