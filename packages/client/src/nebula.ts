import { type Body, LUMENS, type Physics, YEAR } from "@barycenter/nature";
import {
  AdditiveBlending,
  BackSide,
  IcosahedronGeometry,
  Mesh,
  ShaderMaterial,
  Vector3,
} from "three";
import { NEBULA_FRAGMENT, NEBULA_ROOM, NEBULA_VERTEX } from "./shaders.ts";

const PLANCK = 6.62607015e-34;
const BOLTZMANN = 1.380649e-23;
const LIGHT_SPEED = 299792458;
const VOLT = 1.602176634e-19;
const HYDROGEN = 1.6735e-27;

const EDGES = { hydrogen: 13.6, helium: 24.6, bared: 54.4 };
const PHOTON_STEPS = 400;
const WARM = 1.1e4;
const COOLED = (WARM / 1e4) ** -0.9;
const HELIUM = 0.1;
const OXYGEN = 4.9e-4;
const JOINED = { hydrogen: 2.6e-19, helium: 2.7e-19, bared: 1.5e-18 };
const SENT = { blue: 1.24e-38, violet: 1.52e-37 };
const RED_OVER_BLUE = 2.85;
const STRUCK = 2.29;
const GREEN_VOLTS = 2.51;
const CROWDED = 6.9e11;

const HOLLOW = 0.45;
const RIMMED = 0.52;
const THINNED = 0.3;
const GATHERED = 2.1e4;

const LINES = {
  red: [0.2047, 0.0758, 0],
  green: [0.0046, 0.335, 0.2636],
  teal: [0.0129, 0.27, 0.3387],
  blue: [0.0523, 0.178, 0.583],
  violet: [0.211, 0.0862, 1.355],
};
const TEAL_OVER_GREEN = 0.335;

export interface Layer {
  out: number;
  sent: number[];
}

export interface Nebula {
  reach: number;
  gathered: number;
  lit: number;
  balmer: number;
  layers: Layer[];
}

export function ionizing(
  { radius, heat }: Pick<Physics, "radius" | "heat">,
  volts: number,
): number {
  const edge = (volts * VOLT) / (BOLTZMANN * heat);
  let sum = 0;
  for (let step = 0; step < PHOTON_STEPS; step++) {
    const past = (30 * (step + 0.5)) / PHOTON_STEPS;
    sum += (((edge + past) ** 2 / Math.expm1(edge + past)) * 30) / PHOTON_STEPS;
  }
  const flux = ((2 * Math.PI) / LIGHT_SPEED ** 2) * ((BOLTZMANN * heat) / PLANCK) ** 3 * sum;
  return 4 * Math.PI * radius ** 2 * flux;
}

function colorOf(sent: Record<keyof typeof LINES, number>): number[] {
  const [x, y, z] = [0, 1, 2].map((part) =>
    Object.entries(LINES).reduce(
      (sum, [line, seen]) => sum + sent[line as keyof typeof LINES] * seen[part],
      0,
    ),
  );
  const shade = [
    3.2406 * x - 1.5372 * y - 0.4986 * z,
    -0.9689 * x + 1.8758 * y + 0.0415 * z,
    0.0557 * x - 0.204 * y + 1.057 * z,
  ].map((part) => Math.max(0, part));
  const luma = 0.2126 * shade[0] + 0.7152 * shade[1] + 0.0722 * shade[2];
  return shade.map((part) => (luma > 0 ? (part * y) / luma : 0));
}

function sentBy(dense: number, bared: boolean, oxidized: boolean, metals: number): number[] {
  const free = dense * (1 + HELIUM * (bared ? 2 : 1));
  const blue = SENT.blue * COOLED * free * dense;
  const rate = (8.63e-12 / Math.sqrt(WARM)) * (STRUCK / 9);
  const struck = rate * Math.exp((-GREEN_VOLTS * VOLT) / (BOLTZMANN * WARM)) * GREEN_VOLTS * VOLT;
  const oxygen = oxidized && !bared ? OXYGEN * 10 ** metals * dense : 0;
  const both = (struck * free * oxygen) / (1 + free / CROWDED);
  return colorOf({
    red: RED_OVER_BLUE * blue,
    blue,
    green: both / (1 + TEAL_OVER_GREEN),
    teal: (both * TEAL_OVER_GREEN) / (1 + TEAL_OVER_GREEN),
    violet: bared ? SENT.violet * COOLED * free * HELIUM * dense : 0,
  }).map((part) => part / (4 * Math.PI));
}

export function nebulaOf({ shell, physics }: Pick<Body, "shell" | "physics">): Nebula | null {
  if (shell === null || shell.reach <= 0 || shell.mass <= 0) {
    return null;
  }
  const { reach } = shell;
  const gathered = shell.mass * Math.min(1, shell.since / (GATHERED * YEAR));
  const room = (from: number, to: number) => (4 / 3) * Math.PI * (to ** 3 - from ** 3) * reach ** 3;
  const filled = room(HOLLOW, RIMMED) + THINNED * room(RIMMED, 1);
  const rim = gathered / ((1 + 4 * HELIUM) * HYDROGEN * filled);
  const parts = [
    { from: HOLLOW, to: RIMMED, dense: rim },
    { from: RIMMED, to: 1, dense: THINNED * rim },
  ];
  const frontOf = (photons: number, joined: number, share: number, free: number): number => {
    let left = photons;
    for (const { from, to, dense } of parts) {
      const spent = joined * share * free * dense * dense;
      if (left < spent * room(from, to)) {
        return Math.cbrt(from ** 3 + left / (spent * room(0, 1)));
      }
      left -= spent * room(from, to);
    }
    return 1;
  };
  const front = frontOf(ionizing(physics, EDGES.hydrogen), JOINED.hydrogen, 1, 1 + HELIUM);
  const oxidized = Math.min(
    front,
    frontOf(ionizing(physics, EDGES.helium), JOINED.helium, HELIUM, 1 + HELIUM),
  );
  const bared = Math.min(
    front,
    frontOf(ionizing(physics, EDGES.bared), JOINED.bared, HELIUM, 1 + 2 * HELIUM),
  );
  const outs = [...new Set([HOLLOW, bared, oxidized, front, ...(front > RIMMED ? [RIMMED] : [])])];
  const layers = outs
    .sort((left, right) => left - right)
    .map((out, at, all) => {
      const middle = at === 0 ? 0 : 0.5 * (all[at - 1] + out);
      const dense = middle < HOLLOW ? 0 : middle < RIMMED ? rim : THINNED * rim;
      const sent =
        dense === 0
          ? [0, 0, 0]
          : sentBy(dense, middle < bared, middle < oxidized, physics.metals ?? 0);
      return { out, sent };
    });
  const over = (power: number) =>
    parts.reduce(
      (sum, { from, to, dense }) =>
        sum + (front > from ? dense ** power * room(from, Math.min(to, front)) : 0),
      0,
    );
  return {
    reach,
    gathered,
    lit: over(1) * (1 + 4 * HELIUM) * HYDROGEN,
    balmer: RED_OVER_BLUE * SENT.blue * COOLED * (1 + HELIUM) * over(2),
    layers,
  };
}

export function lumaAcross({ reach, layers }: Nebula, off: number): number {
  const half = (out: number) => Math.sqrt(Math.max(0, out * out - off * off));
  return layers.reduce((sum, { out, sent }, at) => {
    const before = at === 0 ? 0 : half(layers[at - 1].out);
    const luma = 0.2126 * sent[0] + 0.7152 * sent[1] + 0.0722 * sent[2];
    return sum + 2 * reach * luma * (half(out) - before);
  }, 0);
}

export const candelasOf = (light: number): number => LUMENS * light;

export function createNebula(body: Body) {
  const nebula = nebulaOf(body);
  if (nebula === null || body.shell === null) {
    return null;
  }
  const { reach, layers } = nebula;
  const kept = layers.slice(0, NEBULA_ROOM);
  const outs = Array.from({ length: NEBULA_ROOM }, (_, at) => kept[Math.min(at, kept.length - 1)]);
  const mesh = new Mesh(
    new IcosahedronGeometry(1.03, 8),
    new ShaderMaterial({
      vertexShader: NEBULA_VERTEX,
      fragmentShader: NEBULA_FRAGMENT,
      blending: AdditiveBlending,
      premultipliedAlpha: true,
      depthWrite: false,
      side: BackSide,
      uniforms: {
        eye: { value: new Vector3() },
        outs: { value: outs.map(({ out }) => out) },
        sent: {
          value: outs.map(({ sent }) => new Vector3(...sent.map((part) => part * reach))),
        },
      },
    }),
  );
  mesh.scale.setScalar(body.shell.radius);
  mesh.frustumCulled = false;
  mesh.onBeforeRender = (_renderer, _scene, camera) => {
    const { eye } = (mesh.material as ShaderMaterial).uniforms;
    mesh.worldToLocal(eye.value.setFromMatrixPosition(camera.matrixWorld));
  };
  return {
    mesh,
    nebula,
    dispose() {
      mesh.geometry.dispose();
      mesh.material.dispose();
    },
  };
}
