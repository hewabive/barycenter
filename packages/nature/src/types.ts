import type { MISSES, Misses } from "./solve.ts";

export interface Vector {
  x: number;
  y: number;
  z: number;
}

export interface Relief {
  frequency: number;
  warp: number;
  ridge: number;
  sea: number | null;
  peak: number;
  height: number;
  craters: number;
}

export const GASES = [
  "hydrogen",
  "helium",
  "methane",
  "ammonia",
  "water",
  "nitrogen",
  "oxygen",
  "carbon dioxide",
] as const;

export type Gas = (typeof GASES)[number];

export interface Disk {
  inner: number;
  outer: number;
  mass: number;
  depth: number;
  ice: number;
  gas: number;
  grain: number;
  height: number;
  flare: number;
  fade: number;
  since: number;
  lasts: number;
  wreck: Wreck | null;
  feed?: number;
}

export type Wreck = "break" | "tide" | "return" | "gas";

export interface Lane {
  inner: number;
  outer: number;
  year: number;
}

export interface Parting {
  core: number;
  metal: number;
  rock: number;
  ice: number;
}

export interface Band {
  share: number;
  foot: number;
  top: number;
  melt: number;
}

export interface Heats {
  core: number | null;
  rock: Band[];
  mix: Band[];
  sea: { heat: number; melt: number } | null;
  flow: number;
}

export interface Physics {
  mass: number;
  radius: number;
  iron: number;
  rock: number;
  ice: number;
  gas: number;
  lost: number;
  heat: number;
  coldest: number;
  hottest: number;
  glow: number;
  light: number;
  air: number;
  gases: number[];
  life: number;
  vigor: number;
  age: number;
  orbit: number;
  stretch: number;
  year: number;
  day: number;
  disks: Disk[];
  lock?: number;
  vent?: Vent;
  molten?: Molten;
  tide?: number;
  laid?: number;
  pulls?: Pull[];
  grounds?: Lit[];
  sulfur?: number;
  silicon?: number;
  decay?: number;
  thorium?: number;
  potassium?: number;
  limb?: Limb;
  radiant?: number;
  bands?: Bands;
  winter?: Winter;
  rain?: Rain;
  impacts?: Impacts;
  biota?: Lineage;
  detail?: number;
  whole?: Whole;
  before?: Before[];
  remade?: number;
  metals?: number;
  hot?: boolean;
  parting?: Parting;
  heats?: Heats;
  [MISSES]?: Misses;
}

export interface Whole {
  mass: number;
  radius: number;
  frozen: number;
}

export interface Before {
  done: number;
  frozen: number;
  mass: number;
  radius: number;
  past: Surface[];
  grounds?: Lit[];
}

export interface Limb {
  radius: number;
  heat: number;
  boiled: boolean;
}

export interface Pull {
  since: number;
  orbit: number;
  around: number;
  heat: number;
  rest?: number;
  most?: number;
  airless?: number;
  night?: number;
  water?: number;
  held?: number;
  steamed?: { light: number; hue: number };
  stretch?: number;
  rounding?: number;
}

export type Lit = Pick<Pull, "since" | "airless" | "night" | "water" | "held" | "steamed">;

export interface Impacts {
  since: number;
  speed: number;
  before?: { until: number; speed: number };
  boiled: number | null;
  scorched: number | null;
  sterile: number | null;
  craters: number;
  thrown: number;
}

export interface Bands {
  open: number;
  wet: number;
  flooded: number;
  ice: number;
  cold: number;
  warm: number;
  low: number;
  high: number;
  edges: number[];
  snow: number[];
  bare: number[];
  salt: number;
  facing: boolean;
  stores: Store[];
}

export interface Store {
  gas: Gas;
  phase: "ice" | "liquid" | "clathrate";
  column: number;
  cover: number;
  spans: number[];
}

export interface Winter {
  sea: number[];
  land: number[];
  lands: number[];
  spells?: { sea: number[][]; land: number[][] };
}

export interface Rain {
  fall: number[];
  runoff: number[];
  aridity: number[];
  heat: number[];
  hottest: number[];
  coldest: number[];
  iced: number[];
  land: number[];
}

export interface Surface extends Bands {
  since: number;
  heat: number;
  sea: boolean;
  air: number;
  water: number;
  held: number;
  gases?: number[];
  light?: number;
  hue?: number;
  weathered?: number;
  altered?: number;
  reducing?: number;
  freeing?: number;
  buried?: number;
  coming?: number;
  flow?: number;
  melt?: number;
  cycling?: boolean;
  turns?: Turns;
  serpentine?: number;
  acidity?: number;
  ultraviolet?: Ultraviolet;
  thrown?: number;
  struck?: number;
  struckAt?: number;
  laid?: boolean;
  through?: boolean;
  freezes?: boolean;
  left?: number;
}

export type Setting = Pick<
  Surface,
  | "open"
  | "wet"
  | "flooded"
  | "cold"
  | "low"
  | "air"
  | "gases"
  | "ultraviolet"
  | "serpentine"
  | "acidity"
  | "heat"
  | "through"
>;

export interface Turns {
  warm: number;
  period: number;
  dioxide: { froze: number; thawed: number };
  drawn: { land: number; sea: number };
  other?: Setting;
}

export interface Biota {
  methane: number;
  eating: boolean;
  oxygenic: boolean;
  making: number;
  oxygen: number;
  weathering: number;
  ground: number | null;
}

export type Living = (time: number, past: readonly Surface[]) => Biota | null;

export type Ending = "dry" | "hot" | "struck";

export interface Planted {
  since: number;
  oxygenic: number;
}

export interface Lineage {
  since: number | null;
  ended: number | null;
  cause: Ending | null;
  origins: number;
  window: number;
  surface: number;
  vents: number;
  oxygenic: number | null;
}

export interface Ultraviolet {
  hard: number;
  far: number;
  c: number;
  b: number;
  a: number;
  flares: number[];
}

export interface Inner {
  rock: number;
  iron: number;
  dried: number;
  loose?: number;
}

export interface Warmed {
  rock: number;
  iron: number;
  loose: number;
  ice: number;
  flow?: number;
}

export interface Handed extends Warmed {
  flow: number;
  open: { store: number; rock: number; iron: number } | null;
}

export interface Grew extends Omit<Warmed, "ice"> {
  time: number;
  flow: number;
  open: boolean;
}

export interface Molten {
  from: number;
  to: number;
  warmed?: Warmed;
  grew?: Grew[];
  fresh?: true;
  share?: number;
  left?: Inner;
}

export interface Vent {
  carbon: number;
  held: number;
  redox: number;
  redoxNow: number;
  ferric: number;
  molten?: Molten;
  past: Surface[];
}

export interface Shared {
  with: number;
  ahead: number;
  sway: number;
  lane: number;
  chase: number;
  year: number;
  phase: number;
}

export interface Body {
  id: number;
  name: string;
  seed: number;
  parent: number | null;
  physics: Physics;
  radius: number;
  orbit: number;
  year: number;
  phase: number;
  slant: number;
  node: number;
  apse: number;
  tilt: number;
  swing: number;
  day: number;
  disks: Lane[];
  relief: Relief;
  shared: Shared | null;
  gathered: Gathered | null;
  drawn: Drawn | null;
  swallowed: Swallowed[];
  freed: Freed | null;
  lobe: number;
  passages: Passage[];
  shell: Shell | null;
  slanted: Slanted | null;
  midplane: Plane | null;
  skewed: Skewed | null;
  scheme?: Scheme;
  doomed?: Doom;
}

export interface Doom {
  kind: "joined" | "thrown" | "fallen" | "drawn";
  at: number;
  into: string | null;
}

export interface Scheme {
  slant: number;
  node: number;
  apse: number;
  tilt: number;
  swing: number;
  roll: number;
  midplane: Plane | null;
}

export interface Plane {
  slant: number;
  node: number;
}

export type Bend = "disk" | "neighbors" | "near" | "inside" | "scattering" | "cycles";

export type Skew = "birth" | "companion" | "locked";

export interface Skewed {
  by: Skew;
  of: string | null;
  lean: number;
  born: number;
  period: number | null;
}

export interface Slanted {
  by: Bend;
  of: string | null;
  lean: number;
  period: number | null;
  widest: number | null;
}

export interface Shell {
  radius: number;
  reach: number;
  since: number;
  mass: number;
}

export interface Passage {
  kind: "gave" | "took" | "shed";
  with: string | null;
  mass: number;
  from: number;
  until: number | null;
  since: number;
  rate: number;
  lost?: number;
}

export interface Gathered {
  since: number;
  turn: number;
}

export interface Drawn {
  from: number;
  stretch: number;
  falls: number | null;
}

export interface Swallowed {
  name: string;
  of: string | null;
  mass: number;
  since: number;
}

export interface Freed {
  from: string;
  since: number;
  falls: number | null;
}

export interface Sketch {
  bodies: Body[];
}

export interface StarSystem extends Sketch {
  home: number;
}

export interface Survey extends Sketch {
  unit: number;
}
