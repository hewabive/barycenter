import { type Fire, GASES, type Gas, leadOf, type Section, type Zone } from "@barycenter/nature";
import {
  CircleGeometry,
  Color,
  DoubleSide,
  Mesh,
  type Object3D,
  ShaderMaterial,
  Vector3,
  Vector4,
} from "three";
import { emberOf } from "./looks.ts";
import { figure } from "./readout.ts";
import { CUT_FRAGMENT, CUT_REACH, CUT_VERTEX, FIRE_ROOM, ZONE_ROOM } from "./shaders.ts";

export interface Cutaway {
  aim(eye: Vector3): void;
  turn(clock: number): void;
  anchor(reach: number, side: number, out: Vector3): Vector3;
  dispose(): void;
}

export interface Note {
  reach: number;
  title: string;
  detail: string[];
  tint: string;
}

const TINTS: Record<string, number> = {
  "iron solid": 0xf2d98c,
  iron: 0xe5853a,
  "rock upper": 0x9a6a46,
  "rock transition": 0xa65f3c,
  "rock lower": 0xb4523a,
  "rock still": 0x6d5a4b,
  "rock molten": 0xd9481e,
  blend: 0x8b7b69,
  "ice Ih": 0xe6f2fc,
  "ice II": 0xcde3f4,
  "ice III": 0xd9ebf8,
  "ice V": 0xc0dbf0,
  "ice VI": 0xb3d3ec,
  "ice VII": 0x99c2e3,
  "ice X": 0x83b1d8,
  sea: 0x2f72b3,
  water: 0x2e8e9c,
  metal: 0x7f94b8,
  gas: 0xd9c49a,
  "gas still": 0xeadcbc,
  hydrogen: 0xff9440,
  "hydrogen still": 0xffc864,
  helium: 0xffe08a,
  "helium still": 0xfff1c6,
  carbon: 0xdde4ff,
  neon: 0xe5d6ff,
  crust: 0x9ba4b6,
  neutrons: 0xb7a0ef,
};
const FLAMES = { hydrogen: new Color(0.55, 0.42, 0.16), helium: new Color(0.3, 0.42, 0.6) };
const GLOW_FROM = 900;
const GLOW_FULL = 4000;
const GLOW_HUE = 0.25;
const GLOW_GAIN = 0.35;
const GAS_TONE = 0.55;
const LIFT = (22 * Math.PI) / 180;
const DIAGONAL = Math.SQRT1_2;
const KILOMETERS_MOST = 1e8;
const THIN = 0.03;
const TOLD_GAS = 0.01;
const SAME_HEAT = 0.03;
const CELL_PACE = 0.04;

const smooth = (from: number, to: number, value: number) => {
  const share = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return share * share * (3 - 2 * share);
};

const keyOf = (zone: Zone, stirredRock: boolean): string => {
  switch (zone.stuff) {
    case "iron":
      return zone.solid ? "iron solid" : "iron";
    case "rock":
      if (!zone.solid) {
        return "rock molten";
      }
      return !zone.stirred && stirredRock ? "rock still" : `rock ${zone.form ?? "upper"}`;
    case "ice":
      return `ice ${zone.form ?? "Ih"}`;
    case "gas":
    case "hydrogen":
    case "helium":
      return zone.stirred ? zone.stuff : `${zone.stuff} still`;
    default:
      return zone.stuff;
  }
};

function tintsOf(
  section: Section,
  tone: Color,
  star: boolean,
  sky: Color,
): { deep: Color; high: Color }[] {
  const { zones, radius } = section;
  const stirredRock = zones.some(
    ({ stuff, solid, stirred }) => stuff === "rock" && solid && stirred,
  );
  const heats = zones.flatMap(({ heat, top }) => [heat, top]).filter((heat) => heat !== null);
  const [cold, hot] = [Math.min(...heats), Math.max(...heats)];
  const span = Math.log(Math.max(hot / Math.max(cold, 1), 1.0001));
  const colorAt = (base: Color, heat: number | null, reach: number, glowing: boolean) => {
    const color = base.clone();
    if (heat === null) {
      return color.multiplyScalar(0.92 + 0.12 * (1 - reach));
    }
    if (star) {
      const share = Math.log(Math.max(heat, cold) / Math.max(cold, 1)) / span;
      return color.lerp(new Color(1, 1, 1), 0.45 * share).multiplyScalar(0.75 + 0.35 * share);
    }
    const glow = smooth(GLOW_FROM, GLOW_FULL, heat);
    const [red, green, blue] = emberOf(heat);
    return color
      .lerp(new Color(red, green, blue), glowing ? GLOW_HUE * glow : 0)
      .multiplyScalar(1 + GLOW_GAIN * glow);
  };
  return zones.map((zone) => {
    const base =
      zone.stuff === "air" ? sky.clone() : new Color(TINTS[keyOf(zone, stirredRock)] ?? 0x888888);
    if (zone.stuff === "gas") {
      base.lerp(tone, GAS_TONE);
    }
    const glowing = zone.stuff === "iron" || zone.stuff === "rock";
    return {
      deep: colorAt(base, zone.heat, zone.inner / radius, glowing),
      high: colorAt(base, zone.top, zone.outer / radius, glowing),
    };
  });
}

export function createCutaway(
  globe: Object3D,
  wedge: { value: Vector3 },
  section: Section,
  options: {
    lump: Vector4;
    seed: number;
    tone: Color;
    star: boolean;
    sky: Color;
    radius: number;
  },
): Cutaway {
  const { radius } = options;
  const tints = tintsOf(section, options.tone, options.star, options.sky);
  const zones = Array.from({ length: ZONE_ROOM }, (_, index) => {
    const zone = section.zones[Math.min(index, section.zones.length - 1)];
    return new Vector4(
      zone.inner / radius,
      zone.outer / radius,
      zone.stirred ? 1 : 0,
      zone.solid ? 1 : 0,
    );
  });
  const deeps = Array.from({ length: ZONE_ROOM }, (_, index) =>
    (tints[index] ?? tints[tints.length - 1]).deep.clone(),
  );
  const highs = Array.from({ length: ZONE_ROOM }, (_, index) =>
    (tints[index] ?? tints[tints.length - 1]).high.clone(),
  );
  const lit = section.fires.slice(0, FIRE_ROOM);
  const fires = Array.from({ length: FIRE_ROOM }, (_, index) => {
    const fire = lit[index];
    return fire === undefined
      ? new Vector4(0, 0, 0, 0)
      : new Vector4(fire.inner / radius, fire.outer / radius, 0, 0);
  });
  const flames = Array.from({ length: FIRE_ROOM }, (_, index) => {
    const fire = lit[index];
    return fire === undefined ? new Color(0, 0, 0) : FLAMES[fire.fuel].clone();
  });
  const clock = { value: 0 };
  const shared = {
    cut: wedge,
    reach: { value: options.lump.x > 0 ? CUT_REACH : 1 },
    lump: { value: options.lump },
    seed: { value: options.seed },
    zones: { value: zones },
    deeps: { value: deeps },
    highs: { value: highs },
    count: { value: Math.min(ZONE_ROOM, section.zones.length) },
    fires: { value: fires },
    flames: { value: flames },
    burning: { value: lit.length },
    clock,
  };
  const disc = new CircleGeometry(1, 160, -Math.PI / 2, Math.PI);
  const faces = [1, -1].map((side) => {
    const face = new Mesh(
      disc,
      new ShaderMaterial({
        vertexShader: CUT_VERTEX,
        fragmentShader: CUT_FRAGMENT,
        side: DoubleSide,
        uniforms: { ...shared, side: { value: side } },
      }),
    );
    face.frustumCulled = false;
    globe.add(face);
    return face;
  });
  const local = new Vector3();
  wedge.value.set(0, 1, 1);
  return {
    aim(eye) {
      globe.worldToLocal(local.copy(eye));
      const level = Math.hypot(local.x, local.z);
      if (level > 1e-9) {
        wedge.value.set(local.x / level, local.z / level, 1);
      }
    },
    turn(tick) {
      clock.value = tick * CELL_PACE;
    },
    anchor(reach, side, out) {
      const [across, along] = [wedge.value.x, wedge.value.y];
      const turn = side * DIAGONAL;
      const [x, z] = [across * DIAGONAL - along * turn, across * turn + along * DIAGONAL];
      const level = reach * Math.cos(LIFT);
      return globe.localToWorld(out.set(x * level, reach * Math.sin(LIFT), z * level));
    },
    dispose() {
      for (const face of faces) {
        globe.remove(face);
        face.material.dispose();
      }
      disc.dispose();
      wedge.value.set(0, 1, 0);
    },
  };
}

const heatText = (value: number) =>
  value >= 1e6 ? `${figure(value / 1e6, 3)} million K` : `${figure(value, 3)} K`;

const heatsText = (low: number, high: number) =>
  low >= 1e6
    ? `${figure(low / 1e6, 3)}–${figure(high / 1e6, 3)} million K`
    : high < 1e6
      ? `${figure(low, 3)}–${figure(high, 3)} K`
      : `${heatText(low)} to ${heatText(high)}`;

const pressText = (pascals: number) =>
  pascals >= 1e8
    ? `${figure(pascals / 1e9, 3)} GPa`
    : pascals >= 1e5
      ? `${figure(pascals / 1e6, 3)} MPa`
      : `${figure(pascals / 1e3, 3)} kPa`;

function airText(gases: readonly number[]): string {
  const told = GASES.map((gas, index): [gas: Gas, part: number] => [gas, gases[index] ?? 0])
    .filter(([, part]) => part >= TOLD_GAS)
    .sort((left, right) => right[1] - left[1]);
  return told.length === 0 || (told.length === 1 && told[0][0] === "water")
    ? "its water as air"
    : told.map(([gas, part]) => `${gas} ${figure(100 * part, 2)}%`).join(" · ");
}

function groundOf({ zones, radius }: Section): number {
  return zones.findLast(({ stuff }) => stuff !== "air")?.outer ?? radius;
}

function nameOf(zone: Zone, section: Section, wrapped: boolean, gases: readonly number[]): string {
  const { zones } = section;
  const radius = groundOf(section);
  const has = (test: (other: Zone) => boolean) => zones.some(test);
  const dwarf = has(({ stuff }) => stuff === "carbon" || stuff === "neon");
  switch (zone.stuff) {
    case "iron":
      if (wrapped) {
        return zone.solid ? "Iron core" : "Molten iron core";
      }
      if (zone.solid) {
        return has(({ stuff, solid }) => stuff === "iron" && !solid)
          ? "Inner core"
          : "Core, frozen through";
      }
      return has(({ stuff, solid }) => stuff === "iron" && solid) ? "Outer core" : "Core";
    case "rock": {
      const mantle =
        zone.form === "lower"
          ? "Lower mantle"
          : zone.form === "transition"
            ? "Transition zone"
            : "Upper mantle";
      if (wrapped) {
        if (!zone.solid) {
          return "Molten rock";
        }
        return has(({ stuff, form }) => stuff === "rock" && form !== zone.form)
          ? mantle
          : "Rock core";
      }
      if (!zone.solid) {
        return "Magma ocean";
      }
      if (!zone.stirred && has(({ stuff, stirred }) => stuff === "rock" && stirred)) {
        return "Lithosphere";
      }
      return mantle;
    }
    case "blend":
      return "One mix";
    case "ice":
      return zone.form === "X" ? "Ice VIII and X" : `Ice ${zone.form ?? "Ih"}`;
    case "sea":
      return zone.outer >= radius ? "Sea" : "Sea under ice";
    case "water":
      return "Hot water";
    case "air": {
      const lead = leadOf(gases);
      return lead === null || lead === "water" ? "Steam" : `Air of ${lead}`;
    }
    case "metal":
      return "Metallic hydrogen";
    case "gas":
      return zone.stirred ? "Hydrogen and helium" : "Still gas";
    case "hydrogen":
      if (dwarf) {
        return "Hydrogen";
      }
      if (!zone.stirred) {
        return "Still zone";
      }
      return zone.inner <= 0
        ? zone.outer >= radius
          ? "Stirred throughout"
          : "Stirred core"
        : "Stirred shell";
    case "helium":
      return dwarf ? "Helium" : zone.stirred ? "Stirred core of helium" : "Spent core of helium";
    case "carbon":
      return "Core of carbon and oxygen";
    case "neon":
      return "Core of oxygen and neon";
    case "crust":
      return "Crust";
    case "neutrons":
      return "Core of neutrons";
  }
}

function matterOf(zone: Zone, wrapped: boolean, dwarf: boolean, gases: readonly number[]): string {
  if (dwarf && (zone.stuff === "hydrogen" || zone.stuff === "helium")) {
    return zone.stuff === "hydrogen"
      ? "a thin skin of hydrogen"
      : "helium left from burning hydrogen";
  }
  switch (zone.stuff) {
    case "iron":
      if (wrapped) {
        return zone.uncharted
          ? "iron deeper than its melting is known"
          : `${zone.solid ? "solid" : "molten"} iron under the weight of the gas`;
      }
      return zone.solid ? "solid iron" : `molten iron, ${zone.stirred ? "stirred" : "still"}`;
    case "rock":
      if (wrapped) {
        return zone.uncharted
          ? "rock deeper than its melting is known"
          : `${zone.solid ? "solid" : "molten"} rock under the weight of the gas`;
      }
      if (!zone.solid) {
        return "molten rock, stirred";
      }
      return zone.stirred ? "rock that turns over" : "rock that holds still";
    case "blend":
      return "rock, iron and ice, too small to have parted";
    case "ice":
      return "ice";
    case "sea":
      return "liquid water";
    case "water":
      return "hot water under pressure, stirred";
    case "air":
      return `${airText(gases)}, up to 0.1 bar`;
    case "metal":
      return "hydrogen pressed into a metal, stirred";
    case "gas":
      return zone.stirred ? "stirred" : "heat crosses it as light";
    case "hydrogen":
    case "helium":
      return zone.stirred ? "stirred" : "heat crosses it as light";
    case "carbon":
    case "neon":
      return "packed by its own weight";
    case "crust":
      return "nuclei in a lattice, with free neutrons below";
    case "neutrons":
      return "neutrons with some protons and electrons";
  }
}

function spanText(inner: number, outer: number, radius: number): string {
  if (radius < KILOMETERS_MOST) {
    const deep = (at: number) => figure((radius - at) / 1000, 3);
    return outer >= radius
      ? `the top ${deep(inner)} km`
      : inner <= 0
        ? `below ${deep(outer)} km to the centre`
        : outer - inner < THIN * radius
          ? `${figure((outer - inner) / 1000, 3)} km thick, ${deep(outer)} km down`
          : `${deep(outer)}–${deep(inner)} km down`;
  }
  const part = (value: number) => (value <= 0 ? "0" : value >= 1 ? "1" : figure(value, 2));
  return `${part(inner / radius)}–${part(outer / radius)} of the radius`;
}

function airSpan({ inner, outer }: Zone): string {
  return `${figure((outer - inner) / 1000, 3)} km thick, over the ground`;
}

function fireOf(fire: Fire, radius: number): Note {
  const shell = fire.inner > 0;
  const title =
    fire.fuel === "hydrogen"
      ? shell
        ? "Shell burning hydrogen"
        : "Burns hydrogen into helium"
      : shell
        ? "Shell burning helium"
        : "Burns helium into carbon";
  return {
    reach: (fire.inner + fire.outer) / 2 / radius,
    title,
    detail: [spanText(fire.inner, fire.outer, radius)],
    tint: fire.fuel === "hydrogen" ? "#ffd27a" : "#a9c8ff",
  };
}

export function notesOf(
  section: Section,
  wrapped: boolean,
  tone: Color,
  star: boolean,
  gases: readonly number[],
  sky: Color,
): Note[] {
  const { radius } = section;
  const ground = groundOf(section);
  const tints = tintsOf(section, tone, star, sky);
  const dwarf = section.zones.some(({ stuff }) => stuff === "carbon" || stuff === "neon");
  const merged: { zone: Zone; title: string; index: number }[] = [];
  section.zones.forEach((zone, index) => {
    const title = nameOf(zone, section, wrapped, gases);
    const last = merged[merged.length - 1];
    if (last !== undefined && last.title === title) {
      last.zone = {
        ...last.zone,
        outer: zone.outer,
        top: zone.top,
        heat: last.zone.heat ?? zone.heat,
        pressure: last.zone.pressure ?? zone.pressure,
      };
    } else {
      merged.push({ zone, title, index });
    }
  });
  const zones = merged.map(({ zone, title, index }): Note => {
    const parts = [zone.stuff === "air" ? airSpan(zone) : spanText(zone.inner, zone.outer, ground)];
    const [hot, cool] = [zone.heat, zone.top];
    if (hot !== null && cool !== null) {
      parts.push(
        Math.abs(hot / cool - 1) < SAME_HEAT
          ? heatText(hot)
          : heatsText(Math.min(hot, cool), Math.max(hot, cool)),
      );
    } else if (cool !== null) {
      parts.push(`${heatText(cool)} at its top`);
    }
    if (zone.pressure !== null && zone.pressure > 0) {
      parts.push(`to ${pressText(zone.pressure)}`);
    }
    return {
      reach: (zone.inner + zone.outer) / 2 / radius,
      title,
      detail: [matterOf(zone, wrapped, dwarf, gases), parts.join(" · ")],
      tint: `#${tints[index].high.getHexString()}`,
    };
  });
  return [...zones, ...section.fires.map((fire) => fireOf(fire, radius))].sort(
    (left, right) => right.reach - left.reach,
  );
}
