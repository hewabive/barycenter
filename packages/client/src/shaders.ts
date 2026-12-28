import { LUMENS, PIT_SHAPE, RELIEF_SHAPE, SKY_LIGHT } from "@barycenter/nature";
import { CLEAR_LEVEL, EYE_ROOM, HEAP_EDGE, HEAP_EVEN, RARE_LEVEL } from "./clouds.ts";
import { SOIL, SURGE, SURGED } from "./gaze.ts";
import { BELL, HAZE_COLUMNS, SHADE_COLUMNS, SHADE_REACH, SHADE_ROWS, TAIL } from "./haze.ts";
import { BLADES, IRIS_FAN } from "./lens.ts";
import { EMBER_HUE, FRINGE_FAINT, GLOW_STEEP, ICE_JITTER, LAVA_HUE, WAVES } from "./looks.ts";
import { METER_CODES, METER_GRID, METER_SPAN } from "./meter.ts";
import { DUST_SENT, DUSTY, HEAPING, HEAT_UNIT } from "./passing.ts";
import { LUMA, WIEN } from "./spectra.ts";
import {
  FLECK_LEAN,
  FLECK_TEXELS,
  FLECK_VALUE,
  LIFE,
  RING_ROOM,
  WAVE_FADE,
  WAVE_FRONT,
} from "./swirls.ts";
import { GRIT_SPAN } from "./tile.ts";
import { TONGUE_CURVED, TONGUE_HIGH, TONGUE_LONG, TONGUE_ROOM, TONGUE_WIDE } from "./tongues.ts";

export const real = (value: number) => (Number.isInteger(value) ? `${value}.0` : String(value));
const tailed = (high: string) =>
  `(${real(1 - TAIL.share)} * ${high} + ${real(TAIL.share)} * sqrt(${high} * ${high} + ${real(TAIL.bend)}))`;
const shape = RELIEF_SHAPE;
const pit = PIT_SHAPE;

const NOISE = `
uint scramble(ivec3 cell, uint salt) {
  uint mixed = uint(cell.x) * 0x9e3779b1u ^ uint(cell.y) * 0x85ebca77u ^ uint(cell.z) * 0xc2b2ae3du ^ salt;
  mixed = (mixed ^ (mixed >> 15)) * 0x2c1b3c6du;
  mixed = (mixed ^ (mixed >> 12)) * 0x297a2d39u;
  return mixed ^ (mixed >> 15);
}

float lean(uint corner, vec3 at) {
  uint pick = corner & 15u;
  float first = pick < 8u ? at.x : at.y;
  float second = pick < 4u ? at.y : (pick == 12u || pick == 14u ? at.x : at.z);
  return ((pick & 1u) == 0u ? first : -first) + ((pick & 2u) == 0u ? second : -second);
}

float cornerOf(ivec3 base, vec3 inside, ivec3 step, uint salt) {
  return lean(scramble(base + step, salt), inside - vec3(step));
}

float noise(vec3 at, uint salt) {
  vec3 cell = floor(at);
  vec3 inside = at - cell;
  ivec3 base = ivec3(cell);
  vec3 share = inside * inside * inside * (inside * (inside * 6.0 - 15.0) + 10.0);
  float near = mix(
    mix(cornerOf(base, inside, ivec3(0, 0, 0), salt), cornerOf(base, inside, ivec3(1, 0, 0), salt), share.x),
    mix(cornerOf(base, inside, ivec3(0, 1, 0), salt), cornerOf(base, inside, ivec3(1, 1, 0), salt), share.x),
    share.y
  );
  float far = mix(
    mix(cornerOf(base, inside, ivec3(0, 0, 1), salt), cornerOf(base, inside, ivec3(1, 0, 1), salt), share.x),
    mix(cornerOf(base, inside, ivec3(0, 1, 1), salt), cornerOf(base, inside, ivec3(1, 1, 1), salt), share.x),
    share.y
  );
  return mix(near, far, share.z);
}
`;

const TURNED = `
vec3 turned(vec3 at) {
  return 2.0 * vec3(
    -0.8 * at.y - 0.6 * at.z,
    0.8 * at.x + 0.36 * at.y - 0.48 * at.z,
    0.6 * at.x - 0.48 * at.y + 0.64 * at.z
  );
}
`;

const FIELD = `
uniform uint seed;
uniform vec3 shape;
${NOISE}
${TURNED}
float layered(vec3 at, uint salt, int octaves) {
  float total = 0.0;
  float weight = 1.0;
  for (int octave = 0; octave < octaves; octave++) {
    total += weight * noise(at, salt + uint(octave));
    at = turned(at);
    weight *= 0.5;
  }
  return total;
}

float crested(vec3 at, uint salt, int octaves) {
  float total = 0.0;
  float weight = 1.0;
  for (int octave = 0; octave < octaves; octave++) {
    float value = 1.0 - abs(noise(at, salt + uint(octave)));
    total += weight * value * value;
    at = turned(at);
    weight *= 0.5;
  }
  return total;
}

float elevation(vec3 at) {
  vec3 scaled = at * shape.x;
  vec3 warped = scaled + shape.y * vec3(
    layered(scaled, seed + ${shape.warpSeed}u, ${shape.warpOctaves}),
    layered(scaled, seed + ${2 * shape.warpSeed}u, ${shape.warpOctaves}),
    layered(scaled, seed + ${3 * shape.warpSeed}u, ${shape.warpOctaves})
  );
  float base = layered(warped, seed, ${shape.octaves});
  float ridges = crested(warped * ${real(shape.ridgeScale)}, seed + ${shape.ridgeSeed}u, ${shape.ridgeOctaves})
    / ${real(shape.ridgeWeight)};
  return base + shape.z * ridges * smoothstep(${real(shape.ridgeFrom)}, ${real(shape.ridgeTo)}, base);
}
`;

const PIT_LAYERS = 8;
const PIT_EMBOSS = 45;

const PITS = `
uniform vec4 pits;
uniform float grain;

vec2 dent(float share, float radius) {
  float wide = max(1.0, radius / pits.y);
  float least = min(radius, pits.y);
  float depth = ${real(pit.depth)} * least * pow(wide, ${real(pit.deepen)});
  float rim = ${real(pit.rim)} * least * pow(wide, ${real(pit.raise)});
  if (share < 1.0) {
    float steep = min(${real(pit.steepest)}, 2.0 + log2(wide));
    float risen = (depth + rim) * pow(share, steep - 1.0);
    return vec2(risen * share - depth, steep * risen);
  }
  float past = (share - 1.0) / ${real(pit.reach - 1)};
  float faded = 1.0 - past * past * (3.0 - 2.0 * past);
  float cube = share * share * share;
  return vec2(
    rim * faded / cube,
    rim * (-3.0 * faded / (cube * share) - 6.0 * past * (1.0 - past) / (${real(pit.reach - 1)} * cube))
  );
}

vec4 pitted(vec3 at) {
  vec4 total = vec4(0.0);
  float pitch = ${real(pit.pitch)};
  float blurFrom = ${real(pit.blurFrom)} * grain;
  float blurTo = ${real(pit.blurTo)} * grain;
  for (int layer = 0; layer < ${PIT_LAYERS}; layer++) {
    if (${real(pit.most)} * pitch <= blurFrom) {
      break;
    }
    uint salt = seed + ${pit.seed}u + uint(layer);
    ivec3 base = ivec3(floor(at / pitch));
    for (int x = -1; x <= 1; x++) {
      for (int y = -1; y <= 1; y++) {
        for (int z = -1; z <= 1; z++) {
          ivec3 cell = base + ivec3(x, y, z);
          uint mixed = scramble(cell, salt);
          vec3 site = (vec3(cell) + vec3(mixed & 1023u, (mixed >> 10) & 1023u, (mixed >> 20) & 1023u) / 1024.0)
            * pitch;
          float span = length(site);
          float kept = 1.0 - smoothstep(${real(pit.shell)}, 1.0, abs(span - 1.0) / (0.5 * pitch));
          if (kept > 0.0) {
            uint more = scramble(cell, salt ^ ${pit.twin}u);
            float radius = pitch * mix(${real(pit.least)}, ${real(pit.most)}, float(more & 65535u) / 65536.0);
            float fresh = clamp((pits.x - float(more >> 16) / 65536.0) / ${real(pit.soft)}, 0.0, 1.0);
            float strength = kept * fresh * smoothstep(blurFrom, blurTo, radius);
            vec3 from = at - site / span;
            float away = length(from);
            float share = away / radius;
            if (strength > 0.0 && share < ${real(pit.reach)}) {
              vec2 found = dent(share, radius);
              vec3 along = (from - at * dot(from, at)) / max(away, 1e-9);
              total += strength * vec4(found.y / radius * along, found.x);
            }
          }
        }
      }
    }
    pitch *= 0.5;
  }
  return total;
}
`;

const SLOPE_RANGE = 8;
const SLOPE_SPAN = 5;
const EDDY_SCALE = 4;
const EDDY_SQUEEZE = 4;
const EDDY_REACH = 0.002;
const EDDY_SPAN = 0.008;
const LIFT_RANGE = 0.15;
const STREAK_SCALE = 5;
const STREAK_SQUEEZE = 7;
const PUFF_SCALE = 9;
const SECTOR_SCALE = 1.3;
const SWIRL_TWIST = 1.6;
const SWIRL_RATE = 4;
const WAKE_REACH = 3;
const WAKE_GAIN = 0.8;
const RING_SHADE = 0.8;
const RING_SLANT = 0.04;
const RING_GAIN = 3;
const RING_DUST = [0.1, 0.6];
const LUMP_SCALE = 0.9;
const LUMP_SPAN = 0.06;
const CELL_SIZE = 1.6;
const CELL_DEPTH = 0.3;
const GRAIN_DEPTH = 0.07;
const STRATA_DEPTH = 0.03;
const SEAM_SHADE = 0.5;
const LAVA_FLOOR = -0.4;
const LAVA_SPAN = 2;
const MUSH_SPAN = 0.35;
const MUSH_SHADE = 0.95;
const MUSH_LEVEL = 0.6;
const MUSH_FULL = -0.4;
const FLUID_SPAN = [1400, 2000];
const FLUID_EDGE = 0.2;
const LAVA_SHADE = 0.35;
const MOTLEY_FROM = [2300, 2500];
const MOTLEY_DEPTH = 0.6;
const MOTLEY_EDGE = [-0.45, 0.5];
const SEA_GLINT = 0.3;
const LAVA_GLINT = 0.55;
const DAY_EDGE = [-0.15, 0.25];
const TRUE_EDGE = 0.02;
const STAR_MOST = 64;
const DAYLIGHT = 1.1;
const FOG_LIGHT = 0.95;
const FOG_WRAP = 0.25;
const FOG_DUSK = 1.2;
const GRAZE = 1e-3;
const ALOFT_MOST = 40;
const MURK_GRAZE = 0.3;
const EIN_BEND = [0.781, 3.12];
const DECK_SEEN = 0.02;
const HEAP_GAIN = 0.68;
const INLAND = [-0.1, 0.36];
const INLAND_SPAN = [-0.25, 0.4];
const HEAP_RELIEF = 0.001;
const HEAP_SHADOW = 0.00125;
const HEAP_DUSK = 0.12;
const HEAP_SHADE = 0.55;
const HEAP_PACK = [8, 96];
const WIND_EYE = 0.02;
const EYE_REACH = 3.2;
const EYE_TWIST = 2.8;
const CHURN_SPAN = 0.02;
const STREAK_DEPTH = 0.05;
const FRINGE_CORE = 0.99;
const FRINGE_SUNK = 4;
export const LIGHT_MOST = 6e4;
const BLUR_MOST = 1e4;
const SEEN_AT = 0.5;
const GRAZED = { from: 2.6, to: 2.2, count: 10, dark: 60 };
const RIM_BEND = 1.75;
const RIM_SUM = [1, 3];
const LIMB_STEPS = 4;
const LIMB_EVEN = 0.3;
const DECK_DEEP = 1e3;
const WHITEST = 0.999;
const DECK_HELD = (1 - FOG_LIGHT) / (1 + FOG_LIGHT);

const GRAIN_MEAN = 0.446;
const GRAIN_LANES = 5;
const CELL_SCALE = 36;
const CELL_LANES = 7;
const NET_SCALE = 23;
const FILAMENT_SQUEEZE = 0.1;
const FILAMENT_FLOW = 1;
const FILAMENT_FINE = 3;
const GRAIN_MIDDLE = 0.3;
const COARSE_WARP = 0.05;
const COARSE_SOFT = 1.2;
const COARSE_FINE = 3.1;
const COARSE_GAIN = 0.5;
const COARSE_PATCH = 0.6;
const PENUMBRA = 1.3;
const PORE = 0.003;
const PLAGE = 0.6;
export const PLAGE_REACH = 6;
const RAGGED = 0.3;
const RAGGED_LEAST = 0.004;
const FRAY_FINE = 4;
const FRAY_GAIN = 1.6;
const FRAY_FROM = 0.42;
const FRAY_TO = 0.62;
const FRAY_BARE = 0.6;
const SHADE_RAGGED = 1.2;
const SHADE_SOFT = 0.06;
const SHADE_FRINGE = 0.12;
const FACULAE = 1.2;
const HYDROGEN = "vec3(1.0, 0.25, 0.2)";
const FUZZ_REACH = 0.05;
const FUZZ_RISE = 0.005;
const FUZZ_GLOW = 0.5;
const SWAY = 0.15;
const SWAY_WAVES = 5;
const SWAY_STEEP = 0.6;
const THICK = 0.18;
const LUMPS = 4;
const THREADS = 9;
const THREAD_RISE = 1.2;
const PROMINENCE_DEPTH = 0.9;
const PROMINENCE_SHADE = 0.25;
const PROMINENCE_DUSK = 0.3;
const PROMINENCE_CLEAR = [0.996, 1.002];
const HALO_SOFT = 0.25;
const HALO_RIM = 0.5;
const HALO_WIDE = 0.12;
const HALO_PEAK = HALO_RIM + HALO_WIDE;
const HALO_WRAP = 2;
const HALO_SHEET = 1.35;
const HALO_CORE = 0.99;
const HALO_EDGE = 2;
const BELT_COVER = 0.12;
const HAZE_GAIN = 6;
const HAZE_MOST_LIGHT = 1.4;
const HAZE_DIM = 2e-6;
const HAZE_SLACK = 1.1;
const HAZE_TURNS = 3;
const SWARM_SWAY = 9;
const JET_WIDE = 2.5;
const JET_KNOTS = [5, 8];
const JET_GLOW = 0.7;
const JET_ASIDE = [0.1, 0.35];
const CROSSING_MIDDLE = [0.55, 0.6];
const CROSSING_CLUMPS = 3;
const CROSSING_NARROWS = 0.6;
const CROSSING_FADES = [0.15, 0.85];
const ARC_WIDE = 2.4;
const SPIRAL_TWIST = 5;
const SPIRAL_REACH = 0.5;
const SPIRAL_WIDE = 29;
const SPIRAL_SECOND = 0.5;
export const STREAK_WIDE = 0.04;
export const STREAK_ROWS = 256;
export const STREAK_SCALES = [
  [1, 0],
  [0.57, 7.3],
];
const STREAK_CELLS = [40, 23];
const STREAK_GAIN = 0.3;
const STREAK_SHADE = 0.4;
const STREAK_FINE = [0.3, 0.6];
const MIST_RIM = 4;
export const ROUNDED = `
vec3 rounded(vec3 at, vec4 pole) {
  return at + pole.w * dot(at, pole.xyz) * pole.xyz;
}
`;
const HAZE_CLEAR = 0.01;
const HAZE_NEAR = 0.3;
const HAZE_LONG = 0.25;
const HAZE_ACROSS = 6;
const HAZE_MOST = 28;
const HAZE_DUST = [0.2, 0.5];
const HAZE_EMBER = "vec3(1.0, 0.42, 0.14)";

export const STORM_ROOM = 8;
export const LAMP_ROOM = 2;
export const LENT_ROOM = 2;
export const CAST_ROOM = 4;
export const PALETTE_ROOM = 9;
export const LAYER_ROOM = 4;
export const DEPTH_ROOM = 17;
export const REGION_ROOM = 16;
export const MEMBER_ROOM = 6;
export const SPOT_ROOM = REGION_ROOM * MEMBER_ROOM;
export const PROMINENCE_ROOM = 16;
const GRAIN_BITS = 4;
export const GRAIN_CELLS = 1 << GRAIN_BITS;
export const SCREEN_ROOM = 6;
export const ARC_ROOM = 3;
export const SPIRAL_ROOM = 2;
export const BUBBLE_ROOM = 2;
export const LIMB = 0.28;
export const LIMB_DEPTH = 0.4;
export const EXPOSURE = 1.97;
const HEIGHT_RANGE = 2.5;

const RIMMED = `
#ifdef MEASURED
centroid varying vec3 vAt;
#else
varying vec3 vAt;
#endif`;

const SOUND = `
float soundOf(float light) {
  return light > 0.0 ? min(light, ${real(LIGHT_MOST)}) : 0.0;
}

vec4 soundOf(vec4 found) {
  return vec4(soundOf(found.r), soundOf(found.g), soundOf(found.b), soundOf(found.a));
}`;

const PLACED = `
#ifdef MEASURED
centroid varying vec3 vAt;
centroid varying vec3 vPlace;
centroid varying vec3 vLean;
#else
varying vec3 vAt;
varying vec3 vPlace;
varying vec3 vLean;
#endif`;

const EXPOSED = `
#ifdef MEASURED
#define LAMPS ${LAMP_ROOM + LENT_ROOM}
#define DUSKED 1.0
uniform float exposure;
#else
#define LAMPS ${LAMP_ROOM}
#define DUSKED ${real(FOG_DUSK)}
#endif`;

const STARTED = `
#ifdef MEASURED
uniform float exposure;
#endif`;

const SPACED = `
#if defined(SMALL) && !defined(MEASURED)
  gl_FragColor = sRGBTransferOETF(gl_FragColor);
#else
  #include <colorspace_fragment>
#endif`;

const SENT = `
#ifdef MEASURED
  gl_FragColor.rgb = min(exposure * gl_FragColor.rgb, vec3(${real(LIGHT_MOST)}));
#endif
${SPACED}`;

const POURED = `
#ifndef MEASURED
  float laid = max(gl_FragColor.a, 1e-4);
  gl_FragColor.rgb /= laid;
#endif
${SENT}
#ifndef MEASURED
  gl_FragColor.rgb *= laid;
#endif`;

const SMALL_KEPT = 1e-3;
const EDGE_SPARE = 2;
const EDGE_AHEAD = 1.1;
const EDGE_KEPT = 0.01;
const EDGE_SURE = 4e-3;

export const LAID_FRAGMENT = `
uniform highp sampler2D small;
uniform highp sampler2D deeps;
uniform vec2 whole;
uniform vec2 cells;
uniform mat3 rays;
uniform vec3 eye;
uniform float ball;

#ifdef DEEP
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

float deepAt(vec2 cell) {
  ivec2 last = ivec2(cells) - 1;
  float depth = texelFetch(deeps, clamp(ivec2(cell + 0.5), ivec2(0), last), 0).r;
  for (int corner = 0; corner < 4 && depth == 1.0; corner++) {
    depth = texelFetch(deeps, clamp(ivec2(floor(cell)) + ivec2(corner & 1, corner >> 1), ivec2(0), last), 0).r;
  }
  return depth;
}

float aheadOf(vec2 at, float depth) {
  vec3 ray = normalize(rays * vec3(2.0 * at - 1.0, 1.0));
  float near = max(length(eye) - ${real(EDGE_AHEAD)} * ball, 1e-3 * ball);
  vec4 placed = projectionMatrix * (modelViewMatrix * vec4(eye + near * ray, 1.0));
  return min(depth, clamp(0.5 * placed.z / placed.w + 0.5, 0.0, 1.0));
}
#endif

float edgeAt(vec2 at) {
  vec3 ray = rays * vec3(2.0 * at - 1.0, 1.0);
  float toward = min(dot(eye, ray), 0.0);
  return toward * toward / dot(ray, ray) - dot(eye, eye) + ball * ball;
}

void main() {
  vec2 at = gl_FragCoord.xy / whole;
  vec2 cell = at * cells - 0.5;
  vec2 low = floor(cell);
  vec2 part = cell - low;
  float edge = edgeAt(at);
  if (abs(edge) > ${real(EDGE_SPARE)} * fwidth(edge) * whole.y / cells.y) {
    gl_FragColor = textureLod(small, at, 0.0);
#ifdef DEEP
    if (gl_FragColor.a < 0.002) {
      discard;
    }
    gl_FragDepth = edge > 0.0 ? aheadOf(at, deepAt(cell)) : deepAt(cell);
#endif
    return;
  }
  vec4 sum = vec4(0.0);
  float kept = 0.0;
  float most = 0.0;
  float depth = 1.0;
  for (int corner = 0; corner < 4; corner++) {
    vec2 step = vec2(float(corner & 1), float(corner >> 1));
    vec2 found = clamp(low + step, vec2(0.0), cells - 1.0);
    vec2 near = mix(1.0 - part, part, step);
    float beside = edgeAt((found + 0.5) / cells) * sign(edge);
    float share = near.x * near.y * (beside > ${real(EDGE_SURE)} * ball * ball ? 1.0 : ${real(SMALL_KEPT)}) + 1e-9;
    sum += share * texelFetch(small, ivec2(found), 0);
    kept += share;
#ifdef DEEP
    if (share > most) {
      most = share;
      depth = texelFetch(deeps, ivec2(found), 0).r;
    }
#endif
  }
  gl_FragColor = sum / kept;
#ifdef DEEP
  if (gl_FragColor.a < 0.002) {
    discard;
  }
  gl_FragDepth = edge > 0.0 && kept > ${real(EDGE_KEPT)} ? aheadOf(at, depth) : depth;
#endif
}
`;

export const PLAIN_VERTEX = `
varying vec3 vAt;

void main() {
  vAt = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const BAKE_VERTEX = `
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const HEADING = `
uniform float size;
uniform int face;

vec3 heading() {
  vec2 spot = gl_FragCoord.xy / size * 2.0 - 1.0;
  if (face == 0) return vec3(1.0, -spot.y, -spot.x);
  if (face == 1) return vec3(-1.0, -spot.y, spot.x);
  if (face == 2) return vec3(spot.x, 1.0, spot.y);
  if (face == 3) return vec3(spot.x, -1.0, -spot.y);
  if (face == 4) return vec3(spot.x, -spot.y, 1.0);
  return vec3(-spot.x, -spot.y, -1.0);
}
`;

const SPIN = `
vec3 spun(vec3 at, float angle) {
  float along = cos(angle);
  float across = sin(angle);
  return vec3(along * at.x + across * at.z, at.y, along * at.z - across * at.x);
}
`;

export const BAKE_FRAGMENT = `
${FIELD}
${HEADING}
${PITS}
uniform float sea;

void main() {
  vec3 at = normalize(heading());
  vec3 helper = abs(at.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 first = normalize(cross(helper, at));
  vec3 second = cross(at, first);
  float reach = ${real(SLOPE_SPAN)} / size;
  float here = elevation(at);
  float ahead = elevation(normalize(at + first * reach));
  float aside = elevation(normalize(at + second * reach));
  vec3 slope = ((ahead - here) * first + (aside - here) * second) / reach;
  if (pits.x > 0.0) {
    vec4 dug = pitted(at);
    slope += ${real(PIT_EMBOSS)} * dug.xyz + at * (pits.z * dug.w);
  }
  vec4 survey = vec4(slope, here - sea);
#ifdef PACKED
  survey = vec4(slope / ${real(SLOPE_RANGE)} + 0.5, (here - sea) / ${real(HEIGHT_RANGE)} + 0.5);
#endif
  gl_FragColor = survey;
}
`;

const cells = (seat: string) => `
vec3 nearest(vec3 at, uint salt) {
  vec3 cell = floor(at);
  vec3 inside = at - cell;
  ivec3 base = ivec3(cell);
  float first = 9.0;
  float second = 9.0;
  float mark = 0.0;
  for (int x = -1; x <= 1; x++) {
    for (int y = -1; y <= 1; y++) {
      for (int z = -1; z <= 1; z++) {
        ivec3 step = ivec3(x, y, z);
        uint mixed = scramble(${seat}, salt);
        vec3 site = vec3(step) - inside
          + vec3(mixed & 1023u, (mixed >> 10) & 1023u, (mixed >> 20) & 1023u) / 1023.0;
        float away = dot(site, site);
        if (away < first) {
          second = first;
          first = away;
          mark = float((mixed * 0x9e3779b1u) >> 24) / 255.0;
        } else if (away < second) {
          second = away;
        }
      }
    }
  }
  return vec3(sqrt(first), sqrt(second), mark);
}

float granules(vec3 at, uint salt, float lanes) {
  vec3 found = nearest(at, salt);
  return (1.0 - exp(-lanes * (found.y - found.x))) * (0.7 + 0.3 * found.z);
}
`;

export const STAR_BAKE_FRAGMENT = `
${FIELD}
${HEADING}
${cells("base + step")}

void main() {
  vec3 at = normalize(heading());
  vec3 net = nearest(at * ${real(NET_SCALE)}, seed + 31u);
  gl_FragColor = vec4(
    granules(at * ${real(CELL_SCALE)}, seed + 11u, ${real(CELL_LANES)}),
    0.0,
    clamp(0.5 + 0.45 * layered(at * 3.0, seed + 5u, 4), 0.0, 1.0),
    1.0 - smoothstep(0.0, 0.1, net.y - net.x)
  );
}
`;

export const GRAIN_BAKE_FRAGMENT = `
${FIELD}
${cells(`(base + step) & ${GRAIN_CELLS - 1}`)}
uniform float size;
uniform float layer;

void main() {
  vec3 at = vec3(gl_FragCoord.xy / size, layer) * ${real(GRAIN_CELLS)};
  gl_FragColor = vec4(granules(at, 11u, ${real(GRAIN_LANES)}), 0.0, 0.0, 1.0);
}
`;

export const GAS_STEPS = 8;

export const GAS_STEP_FRAGMENT = `
${FIELD}
${HEADING}
uniform samplerCube prior;

float swell(vec3 at) {
  vec3 wide = vec3(at.x, at.y * ${real(EDDY_SQUEEZE)}, at.z) * ${real(EDDY_SCALE)};
  return noise(wide, seed + 3u) + 0.4 * noise(turned(wide) * 1.15, seed + 4u);
}

void main() {
  vec3 from = normalize(heading());
  vec3 at = normalize(from + textureCube(prior, from).xyz);
  vec3 helper = abs(at.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 first = normalize(cross(helper, at));
  vec3 second = cross(at, first);
  float here = swell(at);
  float ahead = swell(normalize(at + first * ${real(EDDY_SPAN)}));
  float aside = swell(normalize(at + second * ${real(EDDY_SPAN)}));
  vec3 next = normalize(at - ${real(EDDY_REACH / EDDY_SPAN)} * ((ahead - here) * second - (aside - here) * first));
  gl_FragColor = vec4(next - from, 1.0);
}
`;

export const GAS_BAKE_FRAGMENT = `
${FIELD}
${HEADING}
uniform samplerCube prior;

void main() {
  vec3 at = normalize(heading());
  vec3 source = normalize(at + textureCube(prior, at).xyz);
  float lift = asin(clamp(source.y, -1.0, 1.0)) - asin(clamp(at.y, -1.0, 1.0));
  float streak = layered(
    vec3(source.x, source.y * ${real(STREAK_SQUEEZE)}, source.z) * ${real(STREAK_SCALE)}, seed + 41u, 4);
  float puff = layered(source * ${real(PUFF_SCALE)}, seed + 53u, 3);
  float sector = layered(vec3(at.x, at.y * 4.0, at.z) * ${real(SECTOR_SCALE)}, seed + 67u, 2);
  vec4 churned = vec4(lift / ${real(LIFT_RANGE)}, 0.45 * streak, 0.45 * puff, 0.45 * sector);
#ifdef PACKED
  churned = clamp(churned + 0.5, 0.0, 1.0);
#endif
  gl_FragColor = churned;
}
`;

export const HEAP_FRAGMENT = `
${FIELD}
${HEADING}
${SPIN}
uniform vec4 eyes[${EYE_ROOM}];
uniform float spins[${EYE_ROOM}];
uniform int gales;
uniform vec4 habit;

float roughened(vec3 at, uint salt, int octaves) {
  float total = 0.0;
  float weight = 1.0;
  for (int octave = 0; octave < octaves; octave++) {
    total += weight * noise(at, salt + uint(octave));
    at = turned(at);
    weight *= ${real(HEAP_GAIN)};
  }
  return total;
}

float billowed(vec3 at, uint salt, int octaves) {
  float total = 0.0;
  float weight = 1.0;
  for (int octave = 0; octave < octaves; octave++) {
    total += weight * (0.24 - abs(noise(at, salt + uint(octave))));
    at = turned(at);
    weight *= ${real(HEAP_GAIN)};
  }
  return total;
}

vec3 stirred(vec3 at, float scale, float reach, uint salt) {
  vec3 helper = abs(at.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 first = normalize(cross(helper, at));
  vec3 second = cross(at, first);
  float here = noise(at * scale, salt);
  float ahead = noise((at + first * ${real(CHURN_SPAN)}) * scale, salt) - here;
  float aside = noise((at + second * ${real(CHURN_SPAN)}) * scale, salt) - here;
  return normalize(at - reach / (scale * ${real(CHURN_SPAN)}) * (ahead * second - aside * first));
}

void main() {
  vec3 at = normalize(heading());
  vec3 from = spun(at, habit.z * log(max(1.0 - at.y * at.y, ${real(WIND_EYE)})));
  float front = 0.0;
  for (int index = 0; index < ${EYE_ROOM}; index++) {
    if (index >= gales) {
      break;
    }
    vec3 eye = eyes[index].xyz;
    float size = eyes[index].w;
    float away = length(from - eye) / size;
    if (away < ${real(EYE_REACH)}) {
      float fade = 1.0 - smoothstep(0.6 * ${real(EYE_REACH)}, ${real(EYE_REACH)}, away);
      float angle = -${real(EYE_TWIST)} * spins[index] * exp(-1.1 * away) * fade;
      from = normalize(from * cos(angle) + cross(eye, from) * sin(angle) + eye * dot(eye, from) * (1.0 - cos(angle)));
      vec3 east = normalize(vec3(eye.z, 0.0, -eye.x));
      vec2 seat = vec2(dot(from - eye, east), dot(from - eye, cross(eye, east)) * sign(eye.y)) / size;
      float strength = abs(spins[index]) * fade;
      float tail = exp(-pow((seat.x + 0.15 * seat.y) / 0.3, 2.0)) * smoothstep(0.5, -0.2, seat.y) * exp(-pow(seat.y / 1.8, 2.0));
      float shield = exp(-pow((seat.x - 0.5) / 0.7, 2.0) - pow((seat.y - 0.45) / 0.4, 2.0));
      float dry = exp(-pow((seat.x + 0.75) / 0.42, 2.0) - pow((seat.y + 0.2) / 0.9, 2.0));
      front += strength * (1.7 * tail + 1.3 * shield - 1.5 * dry);
    }
  }
  vec3 calm = from;
  from = stirred(from, 3.0, 0.035, seed + 3u);
  from = stirred(from, 7.0, 0.016, seed + 5u);
  vec3 eddied = stirred(from, 16.0, 0.006, seed + 7u);
  float lift = abs(at.y);
  float stormy = habit.y * smoothstep(habit.x - 0.12, habit.x + 0.12, lift);
  float clumped = 1.0 - stormy;
  float broad = layered(vec3(eddied.x, eddied.y * 1.7, eddied.z) * 2.3, seed + 11u, 4) / 0.32;
  float wide = layered(vec3(from.x, from.y * 1.5, from.z) * 3.1, seed + 23u, 3) / 0.32;
  float puffy = billowed(from * 9.0, seed + 31u, 5) / 0.23;
  float loose = smoothstep(-0.25, 0.25, noise(calm * 3.7, seed + 47u));
  float grainy = roughened(calm * 17.0, seed + 41u, 4) / 0.37 * mix(0.35, 1.3, loose);
  float mass = stormy * (0.72 * broad + 0.75 * front + 0.5 * grainy) + clumped * (0.6 * wide + 0.65 * puffy + 0.3 * grainy);
  mass = 1.1 * mass / sqrt(stormy * stormy + clumped * clumped) - 0.11;
  float streak = layered(vec3(from.x, from.y * 4.5, from.z) * 2.1, seed + 53u, 6) / 0.33;
  mass = mix(mass, streak, habit.w);
  float wisp = 0.82 * layered(vec3(eddied.x, eddied.y * 3.2, eddied.z) * 3.4, seed + 61u, 6) / 0.33 + 0.55 * mass;
  gl_FragColor = vec4(mass, 0.0, 0.0, wisp);
#ifdef PACKED
  gl_FragColor = gl_FragColor / ${real(HEAP_PACK[0])} + 0.5;
#endif
}
`;

export const HEAP_BAKE_FRAGMENT = `
${HEADING}
uniform samplerCube prior;

void main() {
  vec3 at = normalize(heading());
  vec3 east = normalize(vec3(at.z, 0.0, -at.x) + vec3(1e-6, 0.0, 0.0));
  float reach = 3.0 / size;
  vec4 here = textureCube(prior, at);
#ifdef PACKED
  gl_FragColor = vec4(here.r, 0.5, 0.5, here.a);
#else
  float ahead = textureCube(prior, normalize(at + east * reach)).r;
  float aside = textureCube(prior, normalize(at + cross(at, east) * reach)).r;
  gl_FragColor = vec4(here.r, (ahead - here.r) / reach, (aside - here.r) / reach, here.a);
#endif
}
`;

const SURVEY = `
uniform samplerCube relief;
${SPIN}
vec4 decoded(vec4 found) {
#ifdef PACKED
  found = vec4((found.rgb - 0.5) * ${real(SLOPE_RANGE)}, (found.a - 0.5) * ${real(HEIGHT_RANGE)});
#endif
  return found;
}

vec4 survey(vec3 at) {
  return decoded(textureCube(relief, at));
}

vec4 carried(vec3 at) {
  vec4 found = textureCube(relief, at);
#ifdef PACKED
  found -= 0.5;
#endif
  return found;
}

vec3 tilted(vec3 at, vec3 slope, float depth) {
  vec3 lean = slope * depth;
  return normalize(at - lean / (1.0 + 1.5 * length(lean)));
}

float hillshade(vec3 at, vec3 slope, float depth) {
  vec3 east = cross(vec3(0.0, 1.0, 0.0), at);
  float level = length(east);
  vec3 north = cross(at, east);
  vec3 toward = normalize(at + (north - east) / max(level, 1e-4));
  float lit = clamp(dot(tilted(at, slope, depth), toward) / 0.7071, 0.6, 1.3);
  return mix(1.0, lit, smoothstep(0.02, 0.25, level));
}
`;

export const STAR_VERTEX = `
#ifdef UNEVEN
attribute vec3 uneven;
varying vec3 vUneven;
#endif
varying vec3 vAt;
varying vec3 vPlace;
varying vec3 vOut;

void main() {
#ifdef UNEVEN
  vUneven = uneven;
#endif
  vAt = position;
  vec4 placed = modelMatrix * vec4(position, 1.0);
  vPlace = placed.xyz;
  vOut = mat3(modelMatrix) * normal;
  gl_Position = projectionMatrix * viewMatrix * placed;
}
`;

const OUTLINE = `
uniform vec4 lump;

float outline(vec3 at) {
  vec3 squeezed = at / lump.yzw;
  return inversesqrt(dot(squeezed, squeezed))
    * (1.0 + lump.x * layered(at * ${real(LUMP_SCALE)} + 3.7, seed + 211u, 3));
}
`;

const WEDGE = `
uniform vec3 cut;

bool opened(vec3 at) {
  return cut.z > 0.5 && dot(at.xz, cut.xy) > 0.70710678 * length(at.xz);
}
`;

export const ZONE_ROOM = 16;
export const FIRE_ROOM = 4;
export const CUT_REACH = 1.6;

export const CUT_VERTEX = `
uniform vec3 cut;
uniform float side;
uniform float reach;
varying vec2 vFace;
varying vec3 vAt;

void main() {
  vec2 face = position.xy * reach;
  vFace = face;
  float turn = side * 0.70710678;
  vec2 way = vec2(cut.x * 0.70710678 - cut.y * turn, cut.x * turn + cut.y * 0.70710678);
  vAt = vec3(way.x * face.x, face.y, way.y * face.x);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vAt, 1.0);
}
`;

export const CUT_FRAGMENT = `
${FIELD}
${OUTLINE}
uniform vec4 zones[${ZONE_ROOM}];
uniform vec3 deeps[${ZONE_ROOM}];
uniform vec3 highs[${ZONE_ROOM}];
uniform int count;
uniform vec4 fires[${FIRE_ROOM}];
uniform vec3 flames[${FIRE_ROOM}];
uniform int burning;
uniform float clock;
varying vec2 vFace;
varying vec3 vAt;

void main() {
  float edge = lump.x > 0.0 && length(vAt) > 1e-6 ? outline(normalize(vAt)) : 1.0;
  float reach = length(vFace) / edge;
  if (reach > 1.0) {
    discard;
  }
  float wide = max(fwidth(reach), 1e-6);
  int found = count - 1;
  for (int index = 0; index < ${ZONE_ROOM}; index++) {
    if (index >= count) {
      break;
    }
    if (reach <= zones[index].y) {
      found = index;
      break;
    }
  }
  vec4 zone = zones[found];
  float span = max(zone.y - zone.x, 1e-6);
  float along = clamp((reach - zone.x) / span, 0.0, 1.0);
  vec3 color = mix(deeps[found], highs[found], along);
  float pattern = 1.0;
  if (zone.z > 0.5) {
    float angle = atan(vFace.y, max(vFace.x, 1e-6));
    float middle = 0.5 * (zone.x + zone.y);
    vec3 cell = vec3(reach / span * ${real(CELL_SIZE)}, angle * middle / span * ${real(CELL_SIZE)}, clock);
    float rolls = 0.7 * noise(cell, 17u) + 0.3 * noise(cell * vec3(2.3, 2.3, 1.7), 29u);
    pattern = 1.0 + ${real(CELL_DEPTH)} * rolls * sin(3.1415927 * along);
  } else if (zone.w > 0.5) {
    pattern = 1.0 + ${real(GRAIN_DEPTH)} * noise(vec3(vFace * 140.0, 0.5), 41u)
      + ${real(GRAIN_DEPTH / 2)} * noise(vec3(vFace * 37.0, 1.5), 43u);
  } else {
    pattern = 1.0 + ${real(STRATA_DEPTH)} * sin(6.2831853 * along * max(3.0, floor(span * 40.0)));
  }
  color *= pattern;
  for (int index = 0; index < ${FIRE_ROOM}; index++) {
    if (index >= burning) {
      break;
    }
    vec4 fire = fires[index];
    float soft = max(0.25 * (fire.y - fire.x), 2.0 * wide);
    float lit = (fire.x > 0.0 ? smoothstep(fire.x - soft, fire.x + soft, reach) : 1.0)
      * (1.0 - smoothstep(fire.y - soft, fire.y + soft, reach));
    float flicker = 0.8 + 0.2 * noise(vec3(vFace * 9.0 / max(fire.y, 1e-3), 2.0 * clock), 53u);
    color += flames[index] * lit * flicker;
  }
  float seam = 1e9;
  for (int index = 0; index < ${ZONE_ROOM}; index++) {
    if (index >= count) {
      break;
    }
    seam = min(seam, abs(reach - zones[index].y));
  }
  color *= 1.0 - ${real(SEAM_SHADE)} * (1.0 - smoothstep(0.5, 1.5, seam / wide));
  gl_FragColor = vec4(min(color, vec3(1.0)), 1.0);
  #include <colorspace_fragment>
}
`;

export const LUMP_VERTEX = `
${FIELD}
${OUTLINE}
${PLACED}

void main() {
  vAt = position;
  vLean = position;
  vec3 moved = position;
  if (lump.x > 0.0) {
    vec3 helper = abs(position.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 first = normalize(cross(helper, position));
    vec3 second = cross(position, first);
    vec3 ahead = normalize(position + first * ${real(LUMP_SPAN)});
    vec3 aside = normalize(position + second * ${real(LUMP_SPAN)});
    moved = position * outline(position);
    vLean = normalize(cross(ahead * outline(ahead) - moved, aside * outline(aside) - moved));
  }
  vec4 placed = modelMatrix * vec4(moved, 1.0);
  vPlace = placed.xyz;
  gl_Position = projectionMatrix * viewMatrix * placed;
}
`;

export const TILE_VERTEX = `
attribute vec3 heading;
attribute vec3 grit;
${PLACED}
varying vec3 vGrit;

void main() {
  vAt = heading;
  vLean = normal;
  vGrit = grit;
  vPlace = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * (modelViewMatrix * vec4(position, 1.0));
}
`;

const GRIT_SCALES = [0.125, 1, 4];
const GRIT_DEPTHS = [0.12, 0.1, 0.08];

const GRIT = `
#ifdef TILED
varying vec3 vGrit;
uniform float gritty;

float speck(ivec3 cell, int mask) {
  uvec3 mixed = uvec3(cell & mask) * uvec3(0x9e3779b1u, 0x85ebca77u, 0xc2b2ae3du);
  uint joined = (mixed.x ^ mixed.y ^ mixed.z) * 0x2c1b3c6du;
  joined = (joined ^ (joined >> 15)) * 0x297a2d39u;
  return float((joined ^ (joined >> 13)) >> 8) / 16777216.0 - 0.5;
}

float grains(vec3 at, int mask) {
  vec3 cell = floor(at);
  vec3 inside = at - cell;
  vec3 share = inside * inside * (3.0 - 2.0 * inside);
  ivec3 base = ivec3(cell);
  float low = mix(
    mix(speck(base, mask), speck(base + ivec3(1, 0, 0), mask), share.x),
    mix(speck(base + ivec3(0, 1, 0), mask), speck(base + ivec3(1, 1, 0), mask), share.x),
    share.y
  );
  float high = mix(
    mix(speck(base + ivec3(0, 0, 1), mask), speck(base + ivec3(1, 0, 1), mask), share.x),
    mix(speck(base + ivec3(0, 1, 1), mask), speck(base + ivec3(1, 1, 1), mask), share.x),
    share.y
  );
  return mix(low, high, share.z);
}

float gritOf() {
  vec3 spread = fwidth(vGrit);
  float blur = max(spread.x, max(spread.y, spread.z));
  float total = 0.0;
${GRIT_SCALES.map(
  (scale, index) => `  if (gritty > 0.0 && blur < ${real(1 / scale)}) {
    total += ${real(GRIT_DEPTHS[index])} * (1.0 - smoothstep(${real(0.25 / scale)}, ${real(1 / scale)}, blur))
      * grains(vGrit * ${real(scale)}, ${Math.round(GRIT_SPAN * scale) - 1});
  }`,
).join("\n")}
  return 1.0 + 2.0 * gritty * total;
}
#endif
`;

const SEA_DAPPLE = [0.3, 0.6];
const LAND_DAPPLE = [0.8, 0.5];
const DAPPLE_JITTER = 0.2;
const WINTER_EDGE = 0.06;
const WINTER_SWAY = 1.2;
const WINTER_STRAY = 0.05;

const SOLID_UNIFORMS = `
uniform vec2 melt;
uniform vec2 warm;
uniform float mirror;
uniform vec2 ramp;
uniform vec4 clime;
uniform float frosted;
uniform float seaLevel;
uniform vec4 layers[${3 * LAYER_ROOM}];
uniform vec4 layerTones[${LAYER_ROOM}];
uniform float coats[${LAYER_ROOM}];
uniform float depths[${DEPTH_ROOM}];
uniform vec4 marks;
uniform vec2 deck;
uniform samplerCube heaps;
uniform sampler2D overcast;
uniform vec2 heavy;
uniform vec3 oversOne;
uniform vec3 oversTwo;
uniform vec4 stream;
uniform vec2 shift;
uniform vec3 winds;
uniform vec2 led;

vec4 heaped(vec3 at) {
  vec4 found = textureCube(heaps, at);
#ifdef PACKED
  found = (found - 0.5) * vec4(${real(HEAP_PACK[0])}, ${real(HEAP_PACK[1])}, ${real(HEAP_PACK[1])}, ${real(HEAP_PACK[0])});
#endif
  return found;
}

vec2 sentBy(vec2 field, vec2 level, vec2 peak) {
  vec2 over = clamp((field - level) / ${real(HEAP_EDGE)}, 0.0, 1.0);
  vec2 depth = peak * over * over;
  return 0.13 * depth / (1.0 + 0.13 * depth);
}
uniform float relish;
uniform vec4 held[3];
uniform vec4 snowed[3];
uniform sampler2D profile;
uniform vec2 thaw;
uniform float timely;
uniform vec3 toward;

float spanned(vec4 spans, vec4 softs, vec4 steeps, float line, float stray, float fuzz) {
  vec4 inward = line - spans + vec4(1.0, -1.0, 1.0, -1.0) * softs * stray;
  vec4 wide = max(softs, fuzz * (steeps + 0.5 * fuzz));
  vec4 past = smoothstep(-wide, wide, inward);
  return clamp(past.x - past.y + past.z - past.w, 0.0, 1.0);
}

vec3 glowOf(float heat, float most) {
  float hue = clamp(${real(EMBER_HUE[1])} * heat, ${real(EMBER_HUE[0])}, ${real(LAVA_HUE)});
  vec2 tint = vec2(${WAVES.slice(1)
    .map((wave) => real((WAVES[0] / wave) ** 5))
    .join(", ")}) * exp(vec2(${WAVES.slice(1)
    .map((wave) => real(WIEN / WAVES[0] - WIEN / wave))
    .join(", ")}) / hue);
  return vec3(1.0, tint) * exp(${real(GLOW_STEEP)} * (1.0 / most - 1.0 / heat));
}
`;

const SOLID = `
  vec4 ground = survey(at);
  float sunk = marks.w * dot(ground.rgb, at);
  float height = ground.a + sunk;
  float other = survey(at.zxy).a + seaLevel;
  float edge = fwidth(height) + 1e-4;
  slope = ground.rgb - at * sunk;
  float rise = (height - ramp.x) / ramp.y;
  float iced = 0.0;
  float cold = 0.0;
  float line = dot(at, toward);
  float northward = asin(clamp(line, -1.0, 1.0)) * ${real(1 / Math.PI)} + 0.5;
  float fuzz = ${real(Math.SQRT1_2)} * length(fwidth(at));
  float stray = ${real(ICE_JITTER)} * other;
  if (clime.x > 0.0) {
    float chill = clime.y * max(rise, 0.0) + stray;
    vec2 seasonal = vec2(0.0);
    float strayed = northward + timely * ${real(WINTER_STRAY)} * other;
    float met = sin((clamp(strayed, 0.0, 1.0) - 0.5) * ${real(Math.PI)});
    if (met <= thaw.x || met >= thaw.y) {
      vec4 winter = texture2D(profile, vec2(strayed, 0.25));
      vec2 dapple = vec2(
        ${real(SEA_DAPPLE[0])} + ${real(SEA_DAPPLE[1])} * smoothstep(0.0, 0.22, -height),
        ${real(LAND_DAPPLE[0])} - ${real(LAND_DAPPLE[1])} * rise
      ) + ${real(DAPPLE_JITTER)} * other;
      vec2 off = winter.ba + ${real(WINTER_SWAY)} * winter.rg * (1.0 - winter.rg) * (dapple - 0.5);
      vec2 from = clamp(mix(dapple, off, timely), ${real(WINTER_EDGE)}, ${real(1 - WINTER_EDGE)});
      seasonal = smoothstep(from - ${real(WINTER_EDGE)}, from + ${real(WINTER_EDGE)}, winter.rg);
    }
    iced = max(spanned(held[0], held[1], held[2], line, chill, fuzz), seasonal.x);
    cold = frosted * max(spanned(snowed[0], snowed[1], snowed[2], line, chill, fuzz), seasonal.y);
  }
  vec3 land = mix(palette[2], palette[3], smoothstep(0.0, 0.45, rise));
  float patchy = smoothstep(0.0, 0.5, other) * mix(1.0, 1.0 - smoothstep(0.5, 0.75, abs(at.y)), marks.y);
  land = mix(land, palette[7], marks.x * patchy * (1.0 - smoothstep(0.5, 1.0, rise)));
  land = mix(land, palette[4], smoothstep(0.45, 1.0, rise));
  land = mix(land, palette[5], smoothstep(0.95, 1.5, rise));
  land = mix(land, palette[8], marks.z * smoothstep(5.0, 11.0, length(slope)));
  land = mix(land, palette[6], max(cold, clime.z * smoothstep(1.5, 2.2, rise)));
  vec3 water = mix(palette[1], palette[0], smoothstep(0.0, 0.22, -height));
  water = mix(water, palette[6] * 0.9, iced * 0.9);
  wet = clime.w * (1.0 - smoothstep(-edge, edge, height));
  albedo = mix(land, water, wet);
  for (int index = 0; index < ${LAYER_ROOM}; index++) {
    if (coats[index] > 0.0) {
      vec4 tone = layerTones[index];
      float laid = spanned(layers[3 * index], layers[3 * index + 1], layers[3 * index + 2], line, stray, fuzz);
      if (tone.a > 0.5) {
        float share = texture2D(profile, vec2(northward, 0.75))[index];
        float place = share * ${real(DEPTH_ROOM - 1)};
        int step = min(int(place), ${DEPTH_ROOM - 2});
        float level = mix(depths[step], depths[step + 1], place - float(step));
        laid = share <= 0.0 ? 0.0 : share >= 1.0 ? 1.0 : smoothstep(-edge, edge, level - height);
      }
      laid *= coats[index];
      albedo = mix(albedo, tone.rgb, laid);
      wet = mix(wet, tone.a, laid);
    }
  }
  bump = relish;
  float pool = 0.0;
  float motley = 0.0;
  if (melt.y > 0.0) {
    float noon = pow(clamp(dot(round, sun), 0.0, 1.0), 0.25);
    float level = ${real(LAVA_FLOOR)} + ${real(LAVA_SPAN)} * mix(melt.x, melt.y, noon);
    float churn = survey(at.yzx).a + seaLevel;
    float stain = 0.6 * other - 0.8 * churn;
    float fluid = (mix(warm.x, warm.y, noon) - ${real(FLUID_SPAN[0])}) / ${real(FLUID_SPAN[1] - FLUID_SPAN[0])} - 0.5;
    float mush = smoothstep(${real(-MUSH_SPAN)}, ${real(MUSH_SPAN)}, level - rise) * smoothstep(-0.5, ${real(MUSH_FULL)}, fluid);
    pool = mush * smoothstep(${real(-FLUID_EDGE)}, ${real(FLUID_EDGE)}, fluid - stain);
    motley = pool * smoothstep(${real(MOTLEY_EDGE[0])}, ${real(MOTLEY_EDGE[1])}, stain);
    albedo = mix(albedo, palette[2] * mix(${real(MUSH_SHADE)}, ${real(LAVA_SHADE)}, pool), mush);
    bump *= 1.0 - max(${real(MUSH_LEVEL)} * mush, pool);
  }
#ifndef SKYLESS
  vec4 heap = vec4(0.0);
  vec2 level = vec2(${real(CLEAR_LEVEL)});
  vec2 peak = vec2(0.0);
  if (chart < 0.999 && deck.x + deck.y > ${real(DECK_SEEN)}) {
    float jet = winds.x * (1.0 - winds.y * exp(-6.0 * at.y * at.y));
    heap = heaped(spun(at, shift.x - jet * stream.x)) * stream.y
      + heaped(spun(at, shift.y - jet * stream.z)) * stream.w;
    murk = ${real(STREAK_DEPTH)} * deck.y * smoothstep(-1.5, 1.5, heap.x);
    level = texture2D(overcast, vec2(northward, 0.5)).xy;
    if (led.x + led.y > 0.0) {
      float under = asin(clamp(dot(at, sunny), -1.0, 1.0)) * ${real(1 / Math.PI)} + 0.5;
      level = mix(level, texture2D(overcast, vec2(under, 0.5)).zw, led);
    }
    level += winds.z * mix(${real(INLAND[0])}, ${real(INLAND[1])}, smoothstep(${real(INLAND_SPAN[0])}, ${real(INLAND_SPAN[1])}, rise));
    peak = heavy * exp(${real(HEAP_EVEN[0])} + ${real(HEAP_EVEN[1])} * min(level, ${real(RARE_LEVEL)}));
    piled = deck.x * sentBy(heap.xw, level, peak);
    cover = piled.x;
  }
#endif
`;

const GAS_UNIFORMS = `
uniform float brimmed;
uniform float vents;
uniform sampler2D bands;
uniform vec4 stream;
uniform vec2 shift;
uniform vec3 mood;
uniform int gales;
uniform vec4 storms[${STORM_ROOM}];
uniform vec3 sweeps[${STORM_ROOM}];
uniform vec3 rises[${STORM_ROOM}];
uniform vec4 whirls[${STORM_ROOM}];
uniform vec4 stains[${STORM_ROOM}];
`;

const GAS = `
  float lane = asin(clamp(at.y, -1.0, 1.0));
  float bend = 0.0;
  float churned = 0.0;
  float least = 1e9;
  float second = 1e9;
  int nearest = -1;
  vec2 seat = vec2(0.0);
  for (int index = 0; index < ${STORM_ROOM}; index++) {
    if (index >= gales) {
      break;
    }
    vec4 storm = storms[index];
    vec4 whirl = whirls[index];
    vec2 spot = vec2(dot(at, sweeps[index]), dot(at, rises[index]));
    float reach = dot(spot, spot);
    bend -= storm.w * spot.y / max(reach, 1.0) * exp(-reach / 40.0);
    vec2 trail = (spot - vec2(whirl.z, -1.6 * sign(storm.y))) / vec2(${real(WAKE_REACH)}, 1.0);
    churned += step(1e-3, abs(whirl.z)) * exp(-dot(trail, trail));
    if (reach < least) {
      second = least;
      least = reach;
      nearest = index;
      seat = spot;
    } else {
      second = min(second, reach);
    }
  }
  vec4 chief = vec4(0.0);
  vec4 habit = vec4(1.0, 0.0, 0.0, 0.0);
  vec4 stain = vec4(0.0);
  vec3 along = vec3(0.0);
  if (nearest >= 0) {
    chief = storms[nearest];
    habit = whirls[nearest];
    stain = stains[nearest];
    along = normalize(cross(vec3(0.0, 1.0, 0.0), chief.xyz));
  }
  float rank = sqrt(least);
  float alone = smoothstep(0.0, 0.6, 1.0 - least / second);
  float swirl = habit.y * alone * least * exp(1.0 - least);
  vec2 wind = swirl * (${real(SWIRL_TWIST)} + ${real(SWIRL_RATE)} * stream.xz);
  vec3 north = cross(chief.xyz, along);
  vec2 leanOne = vec2(cos(wind.x) * seat.x + sin(wind.x) * seat.y, cos(wind.x) * seat.y - sin(wind.x) * seat.x) - seat;
  vec2 leanTwo = vec2(cos(wind.y) * seat.x + sin(wind.y) * seat.y, cos(wind.y) * seat.y - sin(wind.y) * seat.x) - seat;
  vec3 placeOne = normalize(at + (leanOne.x * habit.x * along + leanOne.y * north) * chief.w);
  vec3 placeTwo = normalize(at + (leanTwo.x * habit.x * along + leanTwo.y * north) * chief.w);

  vec4 lanes = texture2D(bands, vec2(lane / ${real(Math.PI)} + 0.5, 0.75));
  float loose = smoothstep(0.7, 1.8, rank);
  vec2 slide = shift - (2.0 * lanes.r - 1.0) * loose * stream.xz;
  vec4 mixed = carried(spun(placeOne, slide.x)) * stream.y + carried(spun(placeTwo, slide.y)) * stream.w;

  float stir = mood.x * lanes.g * (1.0 + ${real(WAKE_GAIN)} * min(churned, 1.0)) * (1.0 + 1.2 * mixed.a);
  float label = lane + bend + stir * ${real(LIFT_RANGE)} * mixed.r;
  vec4 tone = texture2D(bands, vec2(label / ${real(Math.PI)} + 0.5, 0.25));
  vec3 cloud = tone.rgb * tone.rgb;
  cloud *= 1.0 + mood.y * (0.4 + lanes.g) * mixed.g;
  cloud = mix(cloud, sqrt(cloud), mood.z * tone.a * smoothstep(0.05, 0.3, mixed.b));

  float inside = 1.0 - smoothstep(0.92, 1.04, rank + 0.1 * mixed.g);
  float collar = smoothstep(0.7, 1.0, rank);
  vec3 dye = stain.rgb * (1.0 + 2.0 * mixed.g + 0.5 * mixed.r - 0.2 * collar - 0.12 * exp(-least / 0.15));
  cloud = mix(cloud, dye, inside * stain.a);
  float crest = exp(-pow((rank - 1.25) / 0.2, 2.0)) * smoothstep(0.1, 0.9, seat.y * sign(chief.y) / max(rank, 1e-3));
  cloud = mix(cloud, vec3(1.0), habit.w * crest * smoothstep(-0.1, 0.25, mixed.b + 0.5 * mixed.g));
  float facing = pow(max(dot(round, eye), 0.0), 0.6);
  albedo = min(cloud, 1.0);
  float vent = mix(vents, 1.0, tone.a) * (1.0 + 0.4 * mixed.g + 0.25 * mixed.b);
  emit = ember.rgb * ember.a * vent * (1.0 - 0.5 * inside * stain.a) * mix(0.45, 1.0, facing);
`;

const SOLID_STANCE = `
  float depth = bump * mix(1.0, 0.3, wet);
  vec3 charted = chart > 0.0 ? albedo * hillshade(at, slope, depth) : vec3(0.0);

#ifdef TILED
  albedo *= mix(gritOf(), 1.0, wet);
  vec3 normal = normalize(pose * (lean + tilted(at, slope, depth) - at));
#else
  vec3 normal = normalize(pose * ((lean + tilted(at, slope, depth) - at) * bulge));
#endif`;

const SOLID_EMBER = `
  if (ember.a > 0.0) {
    float facing = pow(clamp(dot(normal, sun), 0.0, 1.0), 0.25);
    float heat = max(mix(warm.x, warm.y, facing), 1.0);
    motley *= ${real(MOTLEY_DEPTH)} * smoothstep(${real(MOTLEY_FROM[0])}, ${real(MOTLEY_FROM[1])}, heat);
    emit = ember.a * (1.0 - motley) * glowOf(heat, warm.y);
  }`;

const SOLID_GLINT = `
  float glint = max(${real(SEA_GLINT)} * wet, ${real(LAVA_GLINT)} * pool) * (1.0 - cover) * midday;
#ifdef MEASURED
  orbited += shines[0] * struck * glint * pow(max(dot(reflect(-sun, round), eye), 0.0), mirror);
#else
  orbited += shines[0] * glint * pow(max(dot(reflect(-sun, round), eye), 0.0), mirror);
#endif`;

const ALONG = `
float levelAlong(float rise, float thin) {
  return 2.0 / (abs(rise) + sqrt(rise * rise + ${real(8 / Math.PI)} * thin));
}

vec3 lentTo(vec3 seen, float high, float thin, float dip) {
  float level = levelAlong(high, thin);
  float along = high >= 0.0
    ? level
    : 2.0 * levelAlong(0.0, thin) * exp(min(high * high / (2.0 * thin), ${real(ALOFT_MOST)})) - level;
  float day = smoothstep(-dip, ${real(DAY_EDGE[1])}, high) * clamp(high + ${real(FOG_WRAP)}, 0.0, 1.0);
  return max(vec3(day), clamp(max(high, 0.0) + ${real(FOG_WRAP)}, 0.0, 1.0) * exp(-seen * along));
}
`;

const EDGE_STRAIGHT = 16;

const CAST = `
#ifdef MEASURED
uniform vec4 casters[${CAST_ROOM}];
uniform vec4 bulbs[LAMPS];

float shutBy(float ball, float off) {
  if (off >= 1.0 + ball) {
    return 0.0;
  }
  if (off <= abs(ball - 1.0)) {
    return min(1.0, ball * ball);
  }
  if (ball > ${real(EDGE_STRAIGHT)}) {
    float over = clamp(ball - off, -1.0, 1.0);
    return (acos(-over) + over * sqrt(1.0 - over * over)) * ${real(1 / Math.PI)};
  }
  float near = (1.0 + (off - ball) * (off + ball)) / (2.0 * off);
  float far = (off * off + (ball - 1.0) * (ball + 1.0)) / (2.0 * off * ball);
  float kite = (1.0 + ball - off) * (off + ball - 1.0) * (off + 1.0 - ball) * (off + 1.0 + ball);
  float shut = acos(clamp(near, -1.0, 1.0)) + ball * ball * acos(clamp(far, -1.0, 1.0));
  return clamp((shut - 0.5 * sqrt(max(kite, 0.0))) * ${real(1 / Math.PI)}, 0.0, 1.0);
}

float openAt(vec3 spot, int lamp) {
  vec4 bulb = bulbs[lamp];
  if (bulb.w <= 0.0 || casters[0].w <= 0.0) {
    return 1.0;
  }
  vec3 up = bulb.xyz - spot;
  float gap = length(up);
  float wide = asin(clamp(bulb.w / max(gap, 1e-20), 1e-9, 1.0));
  float open = 1.0;
  for (int index = 0; index < ${CAST_ROOM}; index++) {
    vec4 caster = casters[index];
    if (caster.w <= 0.0) {
      break;
    }
    vec3 to = caster.xyz - spot;
    float apart = length(to);
    float along = dot(to, up);
    if (apart < gap && along > 0.0) {
      float off = atan(length(cross(to, up)), along);
      open -= shutBy(asin(min(caster.w / apart, 1.0)) / wide, off / wide);
    }
  }
  return max(open, 0.0);
}
#endif`;

const SCATTERED = `
vec3 heldIn(vec3 most, vec3 depth) {
  vec3 white = min(most, vec3(${real(WHITEST)}));
  vec3 fade = exp(${real(-2 * Math.sqrt(3))} * (1.0 - white) / (1.0 + white) * depth);
  vec3 back = white * (1.0 - fade) / (1.0 - white * white * fade);
  return (1.0 - back) / (1.0 + back);
}

vec3 singleOf(vec3 white) {
  vec3 lost = (1.0 - white) / (1.0 + white);
  return 0.25 * (1.0 - lost * lost);
}

vec3 deckOf(vec3 white) {
#ifdef MEASURED
  return heldIn(white, vec3(${real(DECK_DEEP)}));
#else
  return vec3(0.0);
#endif
}

vec3 paintOf(vec3 white) {
#ifdef MEASURED
  return singleOf(white);
#else
  return ${real((2 / 9) * DAYLIGHT)} * white;
#endif
}

float sideOf(float turn) {
  return 0.75 * (1.0 + turn * turn);
}

vec2 sunwardOf(float high, float thin) {
  float level = levelAlong(high, thin);
  float deep = exp(min(high * high / (2.0 * thin), ${real(ALOFT_MOST)}));
  return high < 0.0 ? vec2(2.0 * levelAlong(0.0, thin) * deep - level, deep) : vec2(level, 1.0);
}

vec3 againOf(vec3 held, float slant, float along, float side) {
  return side - 1.0 + (slant + 2.0) / (slant + 2.0 * held) * (along + 2.0) / (along + 2.0 * held);
}

float bentOf(float slant, float thin) {
  return 1.0 + ${real(RIM_BEND)} * pow(slant / levelAlong(0.0, thin), ${real(RIM_BEND)});
}

vec3 onceOf(vec3 depth, float slant, float curl, vec2 sunward) {
  float whole = slant + curl * sunward.x;
  return slant / whole * (1.0 - exp(-depth / sunward.y * whole));
}

vec3 sentUp(vec3 white, vec3 held, vec3 depth, float slant, vec2 sunward, float side) {
  return singleOf(white) * againOf(held, slant, sunward.x, side) * onceOf(depth, slant, 1.0, sunward);
}

vec3 straightOf(vec3 depth, vec2 sunward) {
  return exp(-depth / sunward.y * sunward.x);
}

vec3 reachedOf(vec3 depth, vec2 sunward) {
  float up = 3.0 / sunward.x;
  return (2.0 + up + (2.0 - up) * straightOf(depth, sunward)) / (4.0 + 3.0 * depth);
}

vec3 skyOf(vec3 white, vec3 depth, vec2 sunward) {
  vec3 sky = max(reachedOf(depth, sunward) - straightOf(depth, sunward), 0.0) / sunward.x;
  return sky * exp(${real(-Math.sqrt(3))} * (1.0 - white) / (1.0 + white) * depth);
}

vec3 risenOf(vec3 white, vec3 depth, float slant, vec3 ground) {
  vec2 upward = vec2(slant, 1.0);
  vec3 held = heldIn(white, depth);
  return (straightOf(depth, upward) + slant * skyOf(white, depth, upward))
    / (1.0 - min(ground, vec3(${real(WHITEST)})) * (1.0 - held) / (1.0 + held));
}

float tailOf(float at, float deep) {
  float high = 1.4142136 * abs(at);
  float tail = ${real(BELL)} * exp(min(deep * deep - at * at, ${real(ALOFT_MOST)})) / ${tailed("high")};
  return at < 0.0 ? exp(min(deep * deep, ${real(ALOFT_MOST)})) - tail : tail;
}

vec3 grazedOf(vec3 passed, vec3 here, float deep, vec3 foot, vec3 back, vec3 sun, float thin) {
  float wide = sqrt(2.0 * thin);
  float first = sqrt(deep * deep + ${real(GRAZED.from ** 2)});
  float last = deep > 1e-3 ? deep - log(1.0 + ${real(2 * GRAZED.to)} * deep) / (2.0 * deep) : ${real(-GRAZED.to)};
  float stride = (last - first) / ${real(GRAZED.count)};
  float highest = dot(normalize(foot + back * (0.5 * (first + last) * wide)), sun) + 0.5 * (first - last) * wide;
  float thinnest = min(here.r, min(here.g, here.b)) * ${real(Math.exp(-(GRAZED.from ** 2)))};
  if (highest < 0.0 && thinnest * sunwardOf(highest, thin).x > ${real(GRAZED.dark)}) {
    return vec3(0.0);
  }
  vec3 left = vec3(0.0);
  vec3 lent = vec3(0.0);
  vec3 before = exp(-passed * tailOf(first, deep));
  for (int at = 0; at < ${GRAZED.count}; at++) {
    float place = first + stride * (float(at) + 0.5);
    vec3 after = exp(-passed * tailOf(place + 0.5 * stride, deep));
    float along = sunwardOf(dot(normalize(foot + back * (place * wide)), sun), thin).x;
    lent = exp(-min(here * (exp(min(deep * deep - place * place, ${real(ALOFT_MOST)})) * along), ${real(GRAZED.dark)}));
    left += (before - after) * lent;
    before = after;
  }
  return left + max(before - exp(-passed * exp(min(deep * deep, ${real(ALOFT_MOST)}))), 0.0) * lent;
}
`;

const SOLID_LENT = `
#ifndef SKYLESS
#ifdef MEASURED
    vec2 sunward = sunwardOf(dot(lofty, suns[lamp]), thin);
    vec3 once = onceOf(veil, slanted, curl, sunward);
    if (rimward > 0.0) {
      once = mix(once, grazedOf(passed, aloft, deep, round - eye * steep, eye, suns[lamp], thin), rimward);
    }
    aired += shines[lamp] * open * singleOf(fog) * once
      * againOf(held, slanted, sunward.x, sideOf(dot(eye, suns[lamp])));
    if (deck.x > ${real(DECK_SEEN)}) {
      vec3 decked = shines[lamp] * open
        * sentUp(vec3(1.0), vec3(${real(DECK_HELD)}), vec3(${real(DECK_DEEP)}), slanted, downward, 1.0);
      veiled += decked * reachedOf(oversOne, downward);
      wisped += decked * reachedOf(oversTwo, downward);
    }
#else
    aired += shines[lamp] * (${real(FOG_LIGHT)} * there * open) * crossed
      * lentTo(seen, dot(lofty, suns[lamp]), thin, dip);
#endif
#endif`;

const SOLID_AIR = `
  float midday = 0.0;
  vec3 struck = vec3(1.0);
#ifndef SKYLESS
  vec3 veiled = vec3(0.0);
  float steep = max(dot(round, eye), 0.0);
  float away = length(cameraPosition - vPlace) / girth;
  float stand = sqrt(1.0 + 2.0 * steep * away + away * away);
  float above = exp(-min((stand - 1.0) / thin, ${real(ALOFT_MOST)}));
  float slant = max(levelAlong(steep, thin) - above * levelAlong((steep + away) / stand, thin), 0.0);
  float deep = steep / sqrt(2.0 * thin);
  float rimward = groundless * (1.0 - above) * (1.0 - smoothstep(${real(RIM_SUM[0])}, ${real(RIM_SUM[1])}, deep));
  vec3 passed = 2.0 * levelAlong(0.0, thin) * aloft;
  vec3 seen = mix(veil / (1.0 + veil * slant), aloft / (1.0 + aloft * slant), rimward);
  float loft = thin * log(max(aloft.g / max(seen.g, 1e-9), 1.0));
  float nearer = sqrt(steep * steep + loft * (2.0 + loft)) - steep;
  vec3 lofty = normalize(round + eye * min(nearer, away));
  murk *= smoothstep(0.0, ${real(MURK_GRAZE)}, steep);
  vec3 aired = vec3(0.0);
#ifdef MEASURED
  vec3 held = heldIn(fog, veil);
  float slanted = max(slant, 1e-4);
  float curl = bentOf(slanted, thin);
  vec3 wisped = vec3(0.0);
#else
  vec3 crossed = 1.0 - rimward * exp(-passed * exp(min(deep * deep, ${real(ALOFT_MOST)})));
#endif
#endif`;

const SKY_SIDE = [0.14, 0.3];

const NIGHT = `
uniform vec3 poles[2];

float nightOf(vec3 round) {
#ifdef MEASURED
  float high = dot(round, poles[0]);
  float leaning = ${real(SKY_SIDE[0])} * dot(round, poles[1]) - ${real(SKY_SIDE[1])} * (1.5 * high * high - 0.5);
  return dusk + ${SKY_LIGHT / Math.PI} * leaning;
#else
  return dusk;
#endif
}
`;

const LAID = `
vec3 laidOver(vec3 skied, vec3 below, vec3 gone, vec3 risen) {
#ifdef MEASURED
  return skied * (1.0 - gone) + below * risen;
#else
  return mix(skied, below, gone);
#endif
}
`;

const SOLID_LIMB = `
#ifndef SKYLESS
  vec3 through = exp(-veil * slant);
#ifdef MEASURED
  vec3 risen = risenOf(fog, veil, slanted, albedo);
  vec3 skied = (1.0 - murk) * (fog * ${real(FOG_DUSK)} * dim + aired / max(1.0 - through, 1e-6));
#else
  vec3 risen = through;
  vec3 wisped = veiled;
  vec3 skied = fog * (1.0 - murk) * (${real(FOG_DUSK)} * dim + aired);
#endif
  if (deck.x > ${real(DECK_SEEN)} && chart < 0.999) {
    vec3 throughOne = exp(-oversOne * slant);
    vec3 throughTwo = exp(-oversTwo * slant);
#ifdef MEASURED
    vec3 risenOne = risenOf(vec3(1.0), oversOne, slanted, vec3(${real(FOG_LIGHT)}));
    vec3 risenTwo = risenOf(vec3(1.0), oversTwo, slanted, vec3(${real(FOG_LIGHT)}));
#else
    vec3 risenOne = throughOne;
    vec3 risenTwo = throughTwo;
#endif
    vec3 east = normalize(vec3(at.z, 0.0, -at.x) + vec3(1e-6, 0.0, 0.0));
    vec3 leaning = normalize(pose * east) * heap.y + normalize(pose * cross(at, east)) * heap.z;
    float tilt = dot(leaning, sun);
    float high = dot(round, sun);
    float low = 1.0 / max(high, ${real(HEAP_DUSK)});
    vec2 shading = heap.xw + vec2(tilt * ${real(HEAP_SHADOW)} * low, 0.0);
    orbited *= 1.0 - ${real(HEAP_SHADE)} * deck.x * midday * sentBy(shading, level, peak).x;
    orbited = laidOver(skied, orbited, through, risen);
    float lit = clamp(1.0 - ${real(HEAP_RELIEF)} * tilt * low, 0.45, 1.35);
    vec3 topped = ${real(FOG_DUSK)} * dim + veiled * mix(1.0, lit, midday);
    orbited = mix(orbited, laidOver(skied, topped, throughOne, risenOne), piled.x);
    orbited = mix(orbited, laidOver(skied, ${real(FOG_DUSK)} * dim + wisped, throughTwo, risenTwo), piled.y);
  } else {
    orbited = laidOver(skied, orbited, through, risen);
  }
  charted += fog * (1.0 - through) * (0.4 * pow(1.0 - steep, 3.0));
#endif
  gl_FragColor = vec4(mix(orbited, charted, chart), 1.0);`;

const FLUID_LIMB = `
  float slant = 1.0 / max(dot(round, eye), ${real(GRAZE)}) - 1.0;
  vec3 misted = haze * (DUSKED * dim) + hazed;
  orbited = mix(orbited, misted, 1.0 - exp(-air * slant));

  gl_FragColor = vec4(orbited, 1.0);`;

const SOIL_LAW = `
#ifdef MEASURED
uniform float airless;
uniform float spans[LAMPS];

float fallOf(float high, float span) {
  if (abs(high) >= span) {
    return max(high, 0.0);
  }
  float level = sqrt(1.0 - span * span);
  float cut = span * sqrt(1.0 - high * high / (span * span));
  float turned = acos(clamp(-high * level / (span * sqrt(1.0 - high * high)), -1.0, 1.0));
  return max(high * turned + (atan(cut, level) - cut * level) / (span * span), 0.0) * ${real(1 / Math.PI)};
}

float soiled(float fall, float rise, float phase) {
  float up = max(rise, 0.02);
  float side = min(atan(fall / up - cos(phase), max(sin(phase), 1e-3)), 1.55);
  float level = min(up / cos(side), 1.0);
  float left = 3.1415927 - phase;
  float surge = ${SURGE.map(([height, fall]) => `${real(height / SURGED)} * exp(${real(-fall)} * phase)`).join(" + ")};
  return surge * max(cos(0.5 * phase) * cos(3.1415927 / left * (side - 0.5 * phase))
    * pow(level, phase / left) / cos(side), 0.0);
}
#endif
`;

const FLUID_DAY = `
    if (there < 0.5) {
      continue;
    }
#ifdef MEASURED
    open *= openAt(vPlace - modelMatrix[3].xyz, lamp);
#endif
    vec2 sunward = sunwardOf(dot(lofty, suns[lamp]), thin);
    vec3 thrown = shines[lamp] * open;
    thrown *= grazedOf(vec3(brimmed), vec3(base), deep, round - eye * steep, eye, suns[lamp], thin).g;
    shone += thrown * paintOf(sheet) * againOf(sheetHeld, slanted, sunward.x, 1.0);
    hazed += thrown * paintOf(haze) * againOf(hazeHeld, slanted, sunward.x, 1.0);`;

const FLUID_AIR = `
  vec3 hazed = vec3(0.0);
  vec3 sheet = min(albedo, vec3(${real(WHITEST)}));
  vec3 sheetHeld = deckOf(sheet);
  vec3 hazeHeld = deckOf(haze);
  float steep = max(dot(round, eye), 0.0);
  float slanted = levelAlong(steep, thin);
  float base = brimmed / (2.0 * levelAlong(0.0, thin));
  float deep = steep / sqrt(2.0 * thin);
  float loft = thin * log(1.0 + base * slanted / ${real(SEEN_AT)});
  vec3 lofty = normalize(round + eye * (sqrt(steep * steep + loft * (2.0 + loft)) - steep));`;

const SOLID_FALL = `
    float fall = fallOf(dot(normal, suns[lamp]), spans[lamp]);
    if (airless > 0.0) {
      float bright = dot(albedo, vec3(${LUMA.join(", ")}));
      float dull = airless * (1.0 - clamp((bright - ${real(SOIL[0])}) / ${real(SOIL[1] - SOIL[0])}, 0.0, 1.0));
      float phase = min(acos(clamp(dot(eye, suns[lamp]), -1.0, 1.0)), 3.1);
      fall = mix(fall, soiled(fall, dot(normal, eye), phase), dull);
    }
    float dawned = smoothstep(${real(-TRUE_EDGE)}, ${real(TRUE_EDGE)}, high + spans[lamp]);
#ifdef SKYLESS
    struck = lamp == 0 ? vec3(open) : struck;
    shone += shines[lamp] * (open * fall * dawned);
#else
    vec2 downward = sunwardOf(high, thin);
    vec3 straight = straightOf(veil, downward);
    struck = lamp == 0 ? straight * open : struck;
    shone += shines[lamp] * open * (fall * dawned * straight + skyOf(fog, veil, downward));
#endif`;

const SOLID_DAY = `
    float high = dot(round, suns[lamp]);
#ifdef MEASURED
    if (there < 0.5) {
      continue;
    }
#ifdef SKYLESS
    if (high + spans[lamp] <= ${real(-TRUE_EDGE)}) {
      continue;
    }
#endif
    open *= openAt(vPlace - modelMatrix[3].xyz, lamp);
    float day = smoothstep(0.0, ${real(DAY_EDGE[1])}, high);
${SOLID_FALL}
#else
    float day = smoothstep(${real(DAY_EDGE[0])}, ${real(DAY_EDGE[1])}, high) * there;
    shone += shines[lamp] * (${real(DAYLIGHT)} * clamp(dot(normal, suns[lamp]), 0.0, 1.0) * day * open);
#ifndef SKYLESS
    veiled += shines[lamp] * (${real(FOG_LIGHT)} * day * open * clamp(high + ${real(FOG_WRAP)}, 0.0, 1.0));
#endif
#endif
    midday = lamp == 0 ? day : midday;
${SOLID_LENT}`;

export function bodyFragment(fluid: boolean): string {
  return `
${SURVEY}
${EXPOSED}
uniform vec3 palette[${PALETTE_ROOM}];
uniform vec3 haze;
uniform vec3 fog;
uniform vec3 veil;
uniform float thin;
uniform float dip;
uniform float groundless;
uniform float girth;
uniform vec3 aloft;
uniform vec3 suns[LAMPS];
uniform vec3 shines[LAMPS];
uniform float dusk;
uniform float chart;
uniform float air;
uniform float squash;
uniform sampler2D grit;
uniform vec2 hoop;
uniform vec3 sunny;
uniform vec4 ember;
${fluid ? GAS_UNIFORMS : SOLID_UNIFORMS}
uniform mat4 modelMatrix;
${PLACED}
${GRIT}
${WEDGE}
${ALONG + SCATTERED + NIGHT + CAST}
${fluid ? "" : LAID + SOIL_LAW}
void main() {
  vec3 at = normalize(vAt);
  if (opened(at)) {
    discard;
  }
  vec3 lean = normalize(vLean);
  mat3 pose = mat3(modelMatrix);
  vec3 bulge = vec3(1.0, squash, 1.0);
#ifdef TILED
  vec3 round = normalize(pose * (at * bulge));
#else
  vec3 round = normalize(pose * (lean * bulge));
#endif
  float dim = nightOf(round);
  vec3 eye = normalize(cameraPosition - vPlace);
  vec3 sun = suns[0];
  vec3 emit = vec3(0.0);
  vec3 albedo;
  vec3 slope = vec3(0.0);
  float wet = 0.0;
  float cover = 0.0;
  float murk = 0.0;
  vec2 piled = vec2(0.0);
  float bump = 0.0;
  float shaded = 0.0;
  ${fluid ? GAS : SOLID}
  if (hoop.y > 0.0) {
    vec3 stood = at * vec3(1.0, inversesqrt(squash), 1.0);
    float drop = -stood.y / (abs(sunny.y) < 1e-4 ? 1e-4 : sunny.y);
    float across = (length((stood + sunny * drop).xz) - hoop.x) / (hoop.y - hoop.x);
    float veil = texture2D(grit, vec2(across, 0.5)).a * step(0.0, drop) * step(0.0, across) * step(across, 1.0);
    shaded = ${real(RING_SHADE)} * veil;
  }
${fluid ? "" : SOLID_STANCE + SOLID_EMBER}
  vec3 shone = vec3(0.0);
${fluid ? FLUID_AIR : SOLID_AIR}
  for (int lamp = 0; lamp < LAMPS; lamp++) {
    float there = step(0.5, dot(suns[lamp], suns[lamp]));
    float open = lamp == 0 ? 1.0 - shaded : 1.0;
${fluid ? FLUID_DAY : SOLID_DAY}
  }
  vec3 orbited = ${fluid ? "albedo * dim + shone" : "albedo * (dim + shone)"};
${fluid ? "" : SOLID_GLINT}
#ifdef MEASURED
  orbited += emit;
#else
  orbited += 1.0 - exp(-emit);
#endif
${fluid ? FLUID_LIMB : SOLID_LIMB}
${SENT}
}
`;
}

export const GLOW_CELLS = 256;
export const GLOW_SPAN = [8.5, 17.5];

const GLOWING = `
uniform sampler2D glows;

vec3 glowAt(float warmth) {
  float level = 0.25 * log2(max(warmth, 1e-20)) + ${real(Math.log2(HEAT_UNIT))};
  float seat = clamp((level - ${real(GLOW_SPAN[0])}) / ${real(GLOW_SPAN[1] - GLOW_SPAN[0])}, 0.0, 1.0) * ${real(GLOW_CELLS - 1)};
  float cell = min(floor(seat), ${real(GLOW_CELLS - 2)});
  vec3 low = texture2D(glows, vec2((cell + 0.5) / ${real(GLOW_CELLS)}, 0.5)).rgb;
  vec3 high = texture2D(glows, vec2((cell + 1.5) / ${real(GLOW_CELLS)}, 0.5)).rgb;
  return exp2(mix(low, high, seat - cell));
}

float limbed(float warmth, float facing, float cover) {
  return warmth * mix(1.0, 0.75 * facing + 0.5, cover);
}`;

const STREAM_STRANDS = 1;
const STREAM_LAYERS = 6;
const STREAM_KNOTS = 3;
const STREAM_POLAR = 0.25;
const SPOT_KNOTS = 6;
const STREAM_FRAY = 1.2;
const WISP_SPREAD = 0.141;
const SWAY_SPREAD = 0.152;
const KNOT_SPREAD = 0.131;
const FELL_LEAST = 1e-7;

const TORN = `
#ifdef TONGUED
uniform vec4 tongues[${TONGUE_ROOM}];
uniform vec4 root;

float tongueAt(float past, float turn, out vec4 tongue) {
  float slots = root.y * ${real(1 / (2 * Math.PI))};
  float slot = (turn - root.x - ${real(TONGUE_CURVED)} * past) * slots;
  float whole = floor(slot);
  float part = slot - whole - 0.5;
  tongue = tongues[int(whole - root.y * floor(whole / root.y) + 0.5)];
  tongue.yw *= 1.0 - smoothstep(0.35, 0.5, abs(part));
  return (part - tongue.x) / (slots * root.z * ${real(TONGUE_WIDE)});
}

float dentAt(float turn) {
  vec4 tongue;
  float off = tongueAt(0.0, turn, tongue);
  return 1.0 + root.w * (1.0 - tongue.w * exp(-0.25 * off * off));
}
#else
float dentAt(float turn) {
  return 1.0;
}
#endif`;

const FOOTED = `
uniform mat3 pole;
uniform vec4 foot;
uniform vec2 slope;
uniform vec3 level;

vec3 footAt(vec3 seat, float inner) {
  float across = max(seat.x * seat.x + seat.z * seat.z, 1e-9);
  float turn = atan(seat.z, seat.x);
  float middle = asin(sqrt(foot.x * slope.x / (1.0 - slope.y * seat.z * seat.z / across)));
  float past = turn - foot.z;
  past -= ${real(2 * Math.PI)} * floor(past / ${real(2 * Math.PI)} + 0.5);
  return vec3((inner - middle) * foot.y, past * foot.w, turn);
}
${TORN}`;

const FRAYED = `
uniform highp sampler3D wisps;

float wispAt(vec3 at) {
  vec3 cell = 16.0 * at + 0.5;
  vec3 whole = floor(cell);
  vec3 part = cell - whole;
  return textureLod(wisps, (whole + part * part * (3.0 - 2.0 * part) - 0.5) / 16.0, 0.0).r;
}

float frayed(float inner, float turn, float gone, float fray) {
  vec3 strand = vec3(
    turn * ${real(STREAM_STRANDS / (2 * Math.PI))},
    inner * ${real(STREAM_LAYERS / 16)},
    gone * ${real(STREAM_KNOTS / 16)}
  );
  float wisp = 0.7 * wispAt(strand) + 0.3 * wispAt(2.0 * strand + 0.37);
  return exp(fray * (${real(1 / WISP_SPREAD)} * (wisp - 0.5) - 0.5 * fray));
}`;

export const STAR_FRAGMENT = `
${EXPOSED}
uniform samplerCube relief;
uniform highp sampler3D granules;
uniform vec2 pitch;
uniform vec4 regions[${REGION_ROOM}];
uniform float plages[${REGION_ROOM}];
uniform vec4 spots[${SPOT_ROOM}];
uniform vec4 flash;
uniform float burst;
uniform vec4 boil;
uniform vec2 flow;
uniform vec3 tint;
uniform vec3 steep;
uniform vec3 traits;
uniform float coarse;
uniform int crowd;
#ifdef SHADED
uniform vec4 shade;
#endif
#ifdef FED
uniform float belt;
uniform vec3 landed;
uniform float fallen;
uniform vec4 laps;
uniform vec2 ripple;
${FOOTED}
${FRAYED}
${GLOWING}

float fellAt(vec3 seat, float opposite, float bent, float ring, float seen) {
  float inner = acos(clamp(seat.y, -1.0, 1.0));
  vec3 off = footAt(seat, inner);
  float lump = 0.0;
#ifdef TONGUED
  vec4 tongue;
  float aside = tongueAt(off.x / foot.y, off.z + opposite, tongue);
  float along = (inner - tongue.z) * ${real(1 / TONGUE_LONG)} / root.z;
  lump = landed.z * tongue.y * exp(-aside * aside - along * along);
#endif
  float near = max(length(off.xy) - ${real(0.5 / SWAY_SPREAD)} * ripple.y, 0.0) * laps.y;
  if (landed.y * exp(-near * near) + lump < ${real(FELL_LEAST)} * landed.x) {
    return 0.0;
  }
  vec3 strand = vec3(off.z * ripple.x * ${real(1 / (2 * Math.PI))}, ring, fallen * ${real(SPOT_KNOTS / 16)});
  float slow = max(floor(0.5 * ripple.x), 1.0);
  float swayed = wispAt(vec3(strand.x * slow / ripple.x + 0.31, 0.5, strand.z)) - 0.5;
  vec3 turned = vec3(2.0 * strand.x + strand.y, 2.0 * strand.y - strand.x, 2.0 * strand.z) + 0.61;
  float wisp = 0.5 * wispAt(strand) + 0.5 * wispAt(turned) - 0.5;
  vec2 shifted = vec2(off.x + seen * ripple.y * ${real(1 / SWAY_SPREAD)} * swayed, off.y);
  float fray = ${real(STREAM_FRAY * Math.SQRT1_2)} * seen;
  float fine = exp(fray * (${real(1 / KNOT_SPREAD)} * wisp - 0.5 * fray));
  float dense = fine * exp(-dot(shifted, shifted) * laps.x * laps.x);
  float fell = landed.y * (laps.z * dense + laps.w * exp(-dot(off.xy, off.xy) * laps.y * laps.y));
  fell += lump * fine;
  return fell * smoothstep(0.0, ${real(STREAM_POLAR)} * foot.x, bent) * frayed(inner, off.z, fallen, ${real(STREAM_FRAY * Math.SQRT1_2)});
}
#endif
#ifdef UNEVEN
varying vec3 vUneven;
#endif
varying vec3 vAt;
varying vec3 vPlace;
varying vec3 vOut;
${WEDGE}
void main() {
  vec3 at = normalize(vAt);
  if (opened(at)) {
    discard;
  }
  vec4 wide = textureCube(relief, at);

  float least = 1e9;
  vec4 core = vec4(0.0);
  float fray = 0.0;
  float stir = 0.0;
  for (int index = 0; index < ${REGION_ROOM}; index++) {
    if (index >= crowd) {
      break;
    }
    vec4 region = regions[index];
    vec3 apart = at - region.xyz;
    float span = dot(apart, apart) / (region.w * region.w + 1e-9);
    if (span < ${real(PLAGE_REACH)}) {
      stir += plages[index] * exp(-span / ${real(PLAGE)});
    }
    if (span < 1.0) {
      vec3 first = normalize(cross(abs(region.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0), region.xyz));
      vec3 second = cross(region.xyz, first);
      vec2 level = vec2(dot(apart, first), dot(apart, second));
      for (int part = 0; part < ${MEMBER_ROOM}; part++) {
        vec4 spot = spots[index * ${MEMBER_ROOM} + part];
        vec2 off = level - spot.xy;
        float reach = dot(off, off) / (spot.z * spot.z + 1e-9);
        if (reach < least) {
          least = reach;
          core = vec4(
            region.xyz * sqrt(max(1.0 - dot(spot.xy, spot.xy), 0.0)) + first * spot.x + second * spot.y,
            spot.z
          );
          fray = spot.w;
        }
      }
    }
  }
  vec3 from = at - core.xyz;
  float zoom = ${real(RAGGED)} * (1.0 + ${real(FRAY_FINE)} * fray) / (core.w + ${real(RAGGED_LEAST)});
  float ragged = textureCube(relief, normalize(core.xyz + from * zoom)).b;
  float lobe = (0.6 + 0.8 * ragged)
    * mix(1.0, ${real(FRAY_GAIN)} * smoothstep(${real(FRAY_FROM)}, ${real(FRAY_TO)}, ragged), fray);
  float rank = sqrt(least) / max(lobe, 1e-3);
  float skirt = 1.0 + ${real(PENUMBRA)}
    * smoothstep(${real(PORE)}, ${real(2 * PORE)}, core.w * (1.0 - ${real(FRAY_BARE)} * fray));
  float umbra = 1.0 - smoothstep(0.8, 1.0, rank);
  float fringe = (1.0 - smoothstep(skirt - 0.12, skirt, rank)) * (1.0 - umbra);

#ifdef SHADED
  float past = acos(min(abs(dot(at, shade.xyz)), 1.0)) / (shade.w * (1.0 + ${real(SHADE_RAGGED)} * (wide.b - 0.5)));
  float shaded = 1.0 - smoothstep(${real(1 - SHADE_SOFT)}, 1.0, past);
  umbra = max(umbra, shaded);
  fringe = max(fringe, 1.0 - smoothstep(1.0, ${real(1 + SHADE_FRINGE)}, past)) * (1.0 - umbra);
#endif

  float inside = max(skirt - rank, 0.0);
  vec2 squeeze = mix(
    vec2(1.0),
    (skirt - inside * (${real(FILAMENT_SQUEEZE)} + ${real(FILAMENT_FLOW)} * (flow - ${real(GRAIN_MIDDLE)})))
      / max(rank, 1e-3),
    step(rank, skirt)
  );
  float fine = mix(1.0, ${real(FILAMENT_FINE)}, step(rank, skirt));
  vec3 one = normalize(core.xyz + from * squeeze.x * fine);
  vec3 two = normalize(core.xyz + from * squeeze.y * fine);
  vec3 fore = pitch.x * (1.0 + pitch.y * (flow.x - ${real(GRAIN_MIDDLE)})) * one
    + boil.x * vec3(0.37, 0.61, 0.83);
  vec3 hind = pitch.x * (1.0 + pitch.y * (flow.y - ${real(GRAIN_MIDDLE)})) * two.yzx
    + boil.z * vec3(0.71, 0.43, 0.59);
  if (coarse > 0.0) {
    vec3 sway = vec3(wide.b, textureCube(relief, at.yzx).b, textureCube(relief, at.zxy).b) - 0.5;
    fore += ${real(COARSE_WARP)} * coarse * sway;
    hind += ${real(COARSE_WARP)} * coarse * sway.zxy;
  }
  float soft = ${real(COARSE_SOFT)} * coarse;
  float grain = (texture(granules, fore, soft).r - ${real(GRAIN_MEAN)}) * boil.y
    + (texture(granules, hind, soft).r - ${real(GRAIN_MEAN)}) * boil.w;
  if (coarse > 0.0) {
    float fine = (texture(granules, ${real(COARSE_FINE)} * fore.zxy).r - ${real(GRAIN_MEAN)}) * boil.y
      + (texture(granules, ${real(COARSE_FINE)} * hind.zxy).r - ${real(GRAIN_MEAN)}) * boil.w;
    grain += ${real(COARSE_GAIN)} * coarse * fine;
  }

  float facing = max(dot(normalize(vOut), normalize(cameraPosition - vPlace)), 0.0);
  float bright = wide.a * (0.15 + min(stir, 1.0)) * (0.25 + 0.5 * (1.0 - smoothstep(0.25, 0.9, facing)));
  float heat = 1.0 + traits.z * (at.y * at.y - 0.33)
    + traits.x * (grain * (0.35 + 0.65 * facing)
      + (0.17 + ${real(COARSE_PATCH)} * coarse) * (wide.b - 0.5) + ${real(FACULAE)} * bright);
  float chill = traits.y;
  heat = mix(heat, (0.75 + 0.25 * chill) * (1.0 + 1.6 * traits.x * grain), fringe);
  heat = mix(heat, chill * (1.0 + 0.3 * traits.x * grain), umbra);
  heat *= pow(mix(${real(LIMB_DEPTH)}, 1.0, facing), ${real(LIMB)});
  if (burst > 0.0) {
    vec3 lit = at - flash.xyz;
    float lanes = 0.2 + 0.8 * smoothstep(0.5, 0.15, wide.r);
    heat *= 1.0 + burst * lanes * exp(-dot(lit, lit) / (flash.w * flash.w + 1e-9));
  }

#ifdef FED
  vec3 seat = pole * at;
  float bent = 1.0 - seat.y * seat.y;
  float ring = log(max(bent, 1e-4)) * ripple.x * ${real(1 / (2 * Math.PI))};
  float seen = 1.0 - smoothstep(0.3, 0.9, 16.0 * fwidth(ring));
  float fell = belt > 0.0
    ? landed.y * (1.0 - smoothstep(0.85 * belt, 1.15 * belt, abs(dot(at, level))))
    : fellAt(seat, 0.0, bent, ring, seen) + fellAt(-seat, ${real(Math.PI)}, bent, ring, seen);
#ifndef MEASURED
  heat = pow(heat * heat * heat * heat + fell / landed.x, 0.25);
#endif
#endif
  vec3 glow = tint * pow(vec3(heat), steep);
#ifdef MEASURED
#ifdef UNEVEN
  glow *= vUneven;
#endif
#ifdef FED
  float under = landed.x * heat * heat * heat * heat;
  glow += fell > 0.0 ? glowAt(under + fell) - glowAt(under) : vec3(0.0);
#endif
  gl_FragColor = vec4(min(glow * exposure, vec3(${real(STAR_MOST)})), 0.0);
#else
  gl_FragColor = vec4(1.0 - exp(-${real(EXPOSURE)} * glow), 1.0);
#endif
  #include <colorspace_fragment>
}
`;

export const SHELL_VERTEX = `
${RIMMED}

void main() {
  vAt = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const SHELL_FRAGMENT = `
${EXPOSED}
uniform mat4 modelMatrix;
uniform vec3 fog;
uniform vec3 suns[LAMPS];
uniform vec3 shines[LAMPS];
uniform float dusk;
uniform float squash;
uniform float chart;
uniform float thin;
uniform float dip;
uniform float reach;
uniform float girth;
uniform vec3 aloft;
uniform vec3 veil;
uniform vec3 eye;
${RIMMED}
${ALONG}
${SCATTERED}
${NIGHT}
${CAST}
vec3 summed(vec3 depth) {
  return log(1.0 + depth + ${real(EIN_BEND[0])} * depth * depth / (depth + ${real(EIN_BEND[1])}));
}

void main() {
  vec3 ray = normalize(vAt - eye);
  vec3 from = eye * reach;
  float stand = length(from);
  float rise = dot(from, ray) / stand;
  float own = exp(-min((stand - 1.0) / thin, ${real(ALOFT_MOST)})) * levelAlong(rise, thin);
  vec3 foot = rise < 0.0 ? from - ray * dot(from, ray) : from;
  float low = (length(foot) - 1.0) / thin;
  float blur = clamp(0.5 * fwidth(low), 0.0, ${real(BLUR_MOST)});
  vec3 through = 2.0 * levelAlong(0.0, thin) * aloft;
  vec3 crossed = rise < 0.0 ? through * exp(-max(low, 0.0)) - aloft * own : aloft * own;
  vec3 sent = 1.0 - exp(-max(crossed, 0.0));
  if (rise < 0.0 && own < 1e-4) {
    float near = max(low - blur, 0.0);
    float far = max(low + blur, near + 1e-2);
    sent = (summed(through * exp(-near)) - summed(through * exp(-far))) / (far - near);
  }
  vec3 seen = aloft * exp(-max(low, 0.0));
  seen /= 1.0 + seen * levelAlong(0.0, thin);
  float loft = thin * log(max(aloft.g / max(seen.g, 1e-9), 1.0));
  float nearer = sqrt(max((1.0 + loft) * (1.0 + loft) - dot(foot, foot), 0.0));
  vec3 lofty = foot - ray * min(nearer, max(-dot(from, ray), 0.0));
  vec3 round = normalize(mat3(modelMatrix) * (normalize(lofty) * vec3(1.0, squash, 1.0)));
  float dim = nightOf(round);
#ifdef MEASURED
  bool past = rise < 0.0 && own < 1e-4;
  float foremost = past ? max(low - blur, 0.0) : max(low, 0.0);
  float hindmost = past ? max(low + blur, foremost + 1e-2) : foremost;
  float faint = log(max(max(through.r, max(through.g, through.b)) / ${real(FRINGE_FAINT)}, 1.0));
  float farthest = clamp(faint, foremost, hindmost);
  float part = past ? (farthest - foremost) / (hindmost - foremost) : 1.0;
  float path = max(crossed.g, 0.0) / (aloft.g * exp(-max(low, 0.0)));
  vec3 held = heldIn(fog, veil);
  vec3 grazed = exp(-2.0 * levelAlong(0.0, thin) * veil);
  int steps = farthest - foremost < ${real(LIMB_EVEN)} ? 1 : ${LIMB_STEPS};
  vec3 lowest = normalize(mat3(modelMatrix) * (normalize(foot) * vec3(1.0, squash, 1.0))) * length(foot);
  vec3 back = -normalize(mat3(modelMatrix) * ray);
  vec3 thrown = vec3(0.0);
  for (int lamp = 0; lamp < LAMPS; lamp++) {
    float there = step(0.5, dot(suns[lamp], suns[lamp]));
    if (there < 0.5) {
      continue;
    }
    float high = dot(round, suns[lamp]);
    float along = sunwardOf(high, thin).x;
    vec3 left = vec3(0.0);
    for (int at = 0; at < steps; at++) {
      vec3 here = aloft * exp(-mix(foremost, farthest, (float(at) + 0.5) / float(steps)));
      left += grazedOf(here * path, here, 0.0, lowest, back, suns[lamp], thin);
    }
    vec3 under = max(high * high / (2.0 * thin) - max(low, 0.0) - log(veil / aloft), 0.0);
    vec3 shut = high < 0.0 ? mix(vec3(1.0), exp(-under), grazed) : vec3(1.0);
    thrown += shines[lamp] * (openAt(round * girth, lamp) * part / float(steps)) * left * shut
      * againOf(held, past ? 0.5 * path : path, along, sideOf(dot(back, suns[lamp])));
  }
  thrown = fog * sent * ${real(FOG_DUSK)} * dim + singleOf(fog) * thrown;
  gl_FragColor = vec4(mix(thrown, fog * sent * 0.45, chart), sent.g);
#else
  vec3 lit = vec3(${real(FOG_DUSK)} * dim);
  for (int lamp = 0; lamp < LAMPS; lamp++) {
    float there = step(0.5, dot(suns[lamp], suns[lamp]));
    lit += shines[lamp] * (${real(FOG_LIGHT)} * there) * lentTo(seen, dot(round, suns[lamp]), thin, dip);
  }
  gl_FragColor = vec4(fog * sent * mix(lit, vec3(0.45), chart), sent.g);
#endif
${SENT}
}
`;

const FILLED = `
bool cornered(vec3 middle, float ball, vec2 corner) {
  vec3 ray = normalize(vec3(corner.x / projectionMatrix[0][0], corner.y / projectionMatrix[1][1], -1.0));
  float along = dot(middle, ray);
  return along > 0.0 && length(ray * along - middle) < ball;
}

bool filled(vec3 middle, float ball) {
  return cornered(middle, ball, vec2(-1.0, -1.0)) && cornered(middle, ball, vec2(1.0, -1.0))
    && cornered(middle, ball, vec2(-1.0, 1.0)) && cornered(middle, ball, vec2(1.0, 1.0));
}
`;

export const FRINGE_VERTEX = `
uniform vec3 fringe;
${RIMMED}
${FILLED}
void main() {
  vAt = position;
  vec3 middle = (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  gl_Position = filled(middle, ${real(FRINGE_CORE)} * length(modelMatrix[1].xyz) / fringe.x)
    ? vec4(2.0, 2.0, 2.0, 1.0)
    : projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const FRINGE_FRAGMENT = `
${EXPOSED}
uniform mat4 modelMatrix;
uniform vec3 haze;
uniform vec3 suns[LAMPS];
uniform vec3 shines[LAMPS];
uniform float dusk;
uniform float squash;
uniform float girth;
uniform vec3 eye;
uniform vec3 fringe;
${RIMMED}
${ALONG}
${SCATTERED}
${NIGHT}
${CAST}
void main() {
  vec3 ray = normalize(vAt - eye);
  vec3 foot = eye - ray * dot(eye, ray);
  float lofty = (length(foot) * fringe.x - 1.0) / fringe.y;
  float passed = fringe.z * exp(-max(lofty, ${real(-FRINGE_SUNK)}));
  float veil = 1.0 - exp(-passed);
  vec3 round = normalize(mat3(modelMatrix) * (normalize(foot) * vec3(1.0, squash, 1.0)));
  float dim = nightOf(round);
  vec3 lit = vec3(0.0);
  float level = levelAlong(0.0, fringe.y);
  float here = passed / (2.0 * level);
  float low = length(foot) * fringe.x;
  float high = 1.0 + fringe.y * (lofty + log(1.0 + here * level / ${real(SEEN_AT)}));
  float nearer = min(sqrt(max(high * high - low * low, 0.0)), max(-dot(eye, ray), 0.0) * fringe.x);
  vec3 aloft = foot * fringe.x - ray * nearer;
  vec3 seat = normalize(mat3(modelMatrix) * (normalize(aloft) * vec3(1.0, squash, 1.0)));
  vec3 back = -normalize(mat3(modelMatrix) * ray);
  vec3 held = deckOf(haze);
  for (int lamp = 0; lamp < LAMPS; lamp++) {
    float there = step(0.5, dot(suns[lamp], suns[lamp]));
    if (there < 0.5) {
      continue;
    }
    float along = sunwardOf(dot(seat, suns[lamp]), fringe.y).x;
    float grazed = grazedOf(vec3(passed), vec3(here), 0.0, round * low, back, suns[lamp], fringe.y).g;
#ifdef MEASURED
    grazed *= openAt(round * girth, lamp);
#endif
    lit += shines[lamp] * (grazed / max(veil, 1e-4)) * againOf(held, level, along, 1.0);
  }
  gl_FragColor = vec4(haze * (DUSKED * dim) + paintOf(haze) * lit, veil);
${SENT}
}
`;

const BELLED = `
float above(float height) {
  return ${real(BELL)} * exp(-0.5 * height * height) / ${tailed("height")};
}

float between(float low, float lowTail, float high, float highTail) {
  return low * high < 0.0 ? 1.0 - lowTail - highTail : abs(lowTail - highTail);
}

float spread(float low, float lowTail, float high, float highTail) {
  float wide = abs(high - low);
  float middle = 0.5 * (low + high);
  return wide > 0.02
    ? between(low, lowTail, high, highTail) / wide
    : 0.3989423 * exp(-0.5 * middle * middle);
}
`;

const GLINTING = `
float glint(float lean, float cosine) {
  float wide = 1.0 + lean * lean - 2.0 * lean * cosine;
  return (1.0 - lean * lean) / (wide * sqrt(wide));
}
`;

export const SLAB = `
${BELLED}
float strip(float before, float beforeLit, float after, float afterLit, float through, float gone) {
  float turn = after - before + through;
  return abs(turn) < 1e-3
    ? through * beforeLit * (1.0 - 0.5 * turn)
    : through * (beforeLit - afterLit * gone) / turn;
}

${GLINTING}`;

export const RING_VERTEX = `
varying vec3 vSpot;
varying vec3 vPlace;

void main() {
  vSpot = position;
  vec4 placed = modelMatrix * vec4(position, 1.0);
  vPlace = placed.xyz;
  gl_Position = projectionMatrix * viewMatrix * placed;
}
`;

export const RING_FRAGMENT = `
${EXPOSED}
uniform sampler2D grit;
uniform vec2 hoop;
uniform vec3 sunny;
uniform vec3 shine;
uniform vec3 inner;
uniform float squash;
uniform float fade;
uniform mat4 modelMatrix;
varying vec3 vSpot;
varying vec3 vPlace;
${SLAB}
void main() {
  float across = (length(vSpot.xz) - hoop.x) / (hoop.y - hoop.x);
  vec4 dust = texture2D(grit, vec2(across, 0.5));
  float dense = dust.a * step(0.0, across) * step(across, 1.0);
  vec3 stretch = vec3(1.0, sqrt(squash), 1.0);
  vec3 from = vSpot * stretch;
  vec3 ray = normalize(sunny * stretch);
  float ahead = dot(from, ray);
  float lit = max(step(0.0, ahead), smoothstep(0.97, 1.03, length(from - ray * ahead)));
  vec3 eye = normalize((cameraPosition - vPlace) * mat3(modelMatrix));
  vec3 sun = normalize(sunny);
  float seen = dense / max(abs(eye.y), ${real(RING_SLANT)});
  float sunk = dense / max(abs(sun.y), ${real(RING_SLANT)});
  float gone = exp(-seen);
  float dark = exp(-sunk);
  float sent = eye.y * sun.y > 0.0
    ? strip(0.0, 1.0, sunk, dark, seen, gone)
    : strip(sunk, dark, 0.0, 1.0, seen, gone);
  float turned = dot(eye, sun);
  float phase = acos(clamp(turned, -1.0, 1.0));
  float back = 0.8488264 * (sin(phase) + (3.1415927 - phase) * turned);
#ifdef MEASURED
  float gain = 0.25;
  float spare = 0.0;
#else
  float gain = ${real(RING_GAIN / 4)};
  float spare = 0.02;
#endif
  float glow = gain * sent * mix(back, glint(${real(RING_DUST[1])}, -turned), ${real(RING_DUST[0])});
  float near = length(vSpot.xz);
  float middle = 0.5 * (hoop.x + hoop.y);
  float veil = 1.0 - gone;
  vec3 lamp = shine * (spare * veil + lit * glow)
    + inner * pow(middle / near, 3.0) * (0.35 + 0.65 * dense) * veil;
  gl_FragColor = fade * vec4(dust.rgb * dust.rgb * lamp, veil);
${SENT}
}
`;

export const FLARE_VERTEX = `
uniform vec4 screens[${SCREEN_ROOM}];
uniform float suns[${SCREEN_ROOM}];
uniform float reach;
uniform float girth;
varying vec3 vSight;
varying vec3 vMiddle;
${FILLED}
void main() {
  vec4 placed = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  vMiddle = placed.xyz;
  if (length(vMiddle) < ${real(HALO_WRAP)} * reach) {
    vSight = vec3(position.x / projectionMatrix[0][0], position.y / projectionMatrix[1][1], -1.0);
    gl_Position = vec4(position.xy, 0.0, 1.0);
  } else {
    placed.xy += position.xy * reach * ${real(HALO_SHEET)};
    vSight = placed.xyz;
    gl_Position = projectionMatrix * placed;
  }
  bool buried = filled(vMiddle, ${real(HALO_CORE)} * girth);
  for (int index = 0; index < ${SCREEN_ROOM}; index++) {
    vec4 screen = screens[index];
    buried = buried && (screen.w <= 0.0 || suns[index] > 0.5
      || distance(screen.xyz, 0.5 * vMiddle) >= 0.5 * length(vMiddle) + screen.w);
  }
  if (buried) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  }
}
`;

export const FLARE_FRAGMENT = `
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform samplerCube relief;
uniform vec4 screens[${SCREEN_ROOM}];
uniform vec4 poles[${SCREEN_ROOM}];
uniform float suns[${SCREEN_ROOM}];
uniform vec3 rim;
uniform float reach;
uniform float girth;
uniform float fuzz;
varying vec3 vSight;
varying vec3 vMiddle;

float glared(float miss, float ball, float span) {
  float rise = max(miss / ball - 1.0, 0.0);
  return (${real(HALO_RIM)} * exp(-rise / 0.04) + ${real(HALO_WIDE)} / (1.0 + 12.0 * rise * rise))
    * (1.0 - smoothstep(0.6, 1.0, miss / span));
}

float unveiled(float along, float miss, float ball, float nearest) {
  float soft = ${real(HALO_SOFT)} * ball + max(miss - ball, 0.0);
  float before = 0.5 - 0.5 * along / length(vec2(along, soft));
  float until = nearest > 0.0
    ? 0.5 + 0.5 * (nearest - along) / length(vec2(nearest - along, soft))
    : 1.0;
  return max(until - before, 0.0);
}

void main() {
  vec3 ray = normalize(vSight);
  float along = dot(vMiddle, ray);
  vec3 aside = ray * along - vMiddle;
  float miss = length(aside);
  float blur = fwidth(miss);
  if (miss >= reach) {
    discard;
  }
  float rise = max(miss / girth - 1.0, 0.0);
  float nearest = 0.0;
  float blaze = 0.0;
  float past = 0.0;
  for (int index = 0; index < ${SCREEN_ROOM}; index++) {
    vec4 screen = screens[index];
    if (screen.w <= 0.0) {
      break;
    }
    vec4 pole = poles[index];
    vec3 aim = ray + pole.w * dot(ray, pole.xyz) * pole.xyz;
    vec3 heart = screen.xyz + pole.w * dot(screen.xyz, pole.xyz) * pole.xyz;
    float steep = dot(aim, aim);
    float toward = dot(aim, heart);
    float inside = toward * toward - steep * (dot(heart, heart) - screen.w * screen.w);
    float entry = (toward - sqrt(max(inside, 0.0))) / steep;
    if (inside > 0.0 && entry > 0.0) {
      if (suns[index] > 0.5) {
        if (blaze <= 0.0 || entry < blaze) {
          blaze = entry;
          past = 2.0 * toward / steep - entry;
        }
      } else {
        nearest = nearest > 0.0 ? min(nearest, entry) : entry;
      }
    }
  }
  if (along > 0.0
    && miss + ${real(HALO_EDGE)} * blur < ${real(HALO_CORE)} * girth
    && (nearest <= 0.0 || nearest > along)) {
    discard;
  } else {
    float rest = max(along + girth, 1e-3);
    if (nearest > 0.0) {
      rest = nearest * 0.999;
    }
    if (blaze > 0.0 && (nearest <= 0.0 || blaze < nearest)) {
      rest = max(rest, past * 1.001);
    }
    vec4 clip = projectionMatrix * vec4(ray * rest, 1.0);
    gl_FragDepth = 0.5 + 0.5 * clip.z / clip.w;
    float bare = unveiled(along, miss, girth, nearest);
    float mine = glared(miss, girth, reach) * bare;
    float total = mine;
    float room = 1.0 - mine / ${real(HALO_PEAK)};
    for (int index = 0; index < ${SCREEN_ROOM}; index++) {
      vec4 screen = screens[index];
      if (screen.w <= 0.0) {
        break;
      }
      if (suns[index] > 0.5) {
        float ahead = dot(screen.xyz, ray);
        float wide = length(ray * ahead - screen.xyz);
        float theirs = glared(wide, screen.w, screen.w * reach / girth)
          * unveiled(ahead, wide, screen.w, nearest);
        total += theirs;
        room *= 1.0 - theirs / ${real(HALO_PEAK)};
      }
    }
    float blades = 0.0;
    if (rise < ${real(FUZZ_REACH)}) {
      mat3 turn = mat3(modelViewMatrix);
      vec3 eye = normalize(-vMiddle) * turn;
      vec3 outward = aside * turn;
      vec3 limb = normalize(outward - dot(outward, eye) * eye);
      blades = fuzz * exp(-rise / (${real(FUZZ_RISE)} * (0.4 + 1.2 * textureLod(relief, limb, 2.0).r)));
    }
    vec3 lit = rim * ${real(HALO_PEAK)} * (1.0 - room)
      + ${HYDROGEN} * blades * ${real(FUZZ_GLOW)} * (0.15 + 0.5 * rim.r) * bare;
    gl_FragColor = vec4(lit, 1.0);
    #include <colorspace_fragment>
    gl_FragColor.rgb *= mine / max(total, 1e-6);
  }
}
`;

export const PROMINENCE_VERTEX = `
uniform vec4 seats[${PROMINENCE_ROOM}];
uniform vec4 leans[${PROMINENCE_ROOM}];
uniform vec4 forms[${PROMINENCE_ROOM}];
varying vec2 vPart;
varying vec4 vForm;
varying vec4 vSeat;
varying vec4 vLean;
varying vec3 vPlace;
varying float vLane;
${FILLED}
void main() {
  int slot = int(position.z + 0.01);
  vec4 seat = seats[slot];
  vec4 lean = leans[slot];
  vec4 form = forms[slot];
  vLane = floor(4.0 * fract(position.z) + 0.5) - 1.0;
  float angle = position.x * seat.w;
  vec3 aside = cross(seat.xyz, lean.xyz);
  float wave = ${real(Math.PI * SWAY_WAVES)} / seat.w;
  float swing = wave * angle + dot(seat.xyz, vec3(12.9, 78.2, 37.7)) + 2.1 * vLane;
  float sway = min(${real(SWAY)} * lean.w, ${real(SWAY_STEEP)} / wave);
  vec3 foot = normalize(
    seat.xyz * cos(angle) + lean.xyz * sin(angle)
      + aside * (${real(THICK)} * lean.w * vLane + sway * sin(swing))
  );
  float lift = form.w * (1.0 - position.x * position.x);
  vec4 placed = modelMatrix * vec4(foot * (1.0 + lift + position.y * lean.w * (1.0 + 4.0 * form.w)), 1.0);
  vPart = position.xy;
  vForm = form;
  vSeat = seat;
  vLean = lean;
  vPlace = placed.xyz;

  gl_Position = form.x > 0.0
    && !filled((viewMatrix * modelMatrix[3]).xyz, ${real(HALO_CORE)} * length(modelMatrix[0].xyz))
    ? projectionMatrix * viewMatrix * placed
    : vec4(2.0, 2.0, 2.0, 1.0);
}
`;

export const PROMINENCE_FRAGMENT = `
uniform samplerCube relief;
uniform mat4 modelMatrix;
uniform vec4 screens[${SCREEN_ROOM}];
uniform float suns[${SCREEN_ROOM}];
uniform vec3 tint;
uniform float drift;
varying vec2 vPart;
varying vec4 vForm;
varying vec4 vSeat;
varying vec4 vLean;
varying vec3 vPlace;
varying float vLane;

void main() {
  vec3 heart = modelMatrix[3].xyz;
  float girth = length(modelMatrix[0].xyz);
  vec3 ray = normalize(vPlace - cameraPosition);
  vec3 toward = heart - cameraPosition;
  float miss = length(toward - ray * dot(toward, ray));
  if (miss <= ${real(PROMINENCE_CLEAR[0])} * girth) {
    discard;
  }
  vec3 aside = cross(vSeat.xyz, vLean.xyz);
  float along = vPart.x * vSeat.w;
  float shift = drift + 0.07 * vLane;
  float lumps = textureCube(relief, normalize(vSeat.xyz + vLean.xyz * (along * ${real(LUMPS)}) + aside * shift)).b;
  float crown = pow(max(1.0 - vPart.x * vPart.x, 0.0), 0.35) * clamp(0.55 + 1.8 * (lumps - 0.5), 0.15, 1.0);
  float arch = pow(abs(sin(1.5708 * vForm.y * (vPart.x + 1.0))), 0.7);
  float base = vForm.z * crown * arch * step(0.5, vForm.y);
  float body = smoothstep(base - 0.06, base + 0.06, vPart.y) * (1.0 - smoothstep(0.75 * crown, crown, vPart.y));
  float threads = textureCube(relief, normalize(
    vSeat.xyz + vLean.xyz * (along * ${real(THREADS)}) + aside * (vPart.y * vLean.w * ${real(THREAD_RISE)} + shift)
  )).r;

  float clear = smoothstep(${real(PROMINENCE_CLEAR[0])} * girth, ${real(PROMINENCE_CLEAR[1])} * girth, miss);
  vec3 sight = mat3(viewMatrix) * ray;
  float sky = 1.0;
  for (int index = 0; index < ${SCREEN_ROOM}; index++) {
    vec4 screen = screens[index];
    if (screen.w <= 0.0) {
      break;
    }
    float ahead = dot(screen.xyz, sight);
    if (suns[index] > 0.5 && ahead > 0.0) {
      sky *= smoothstep(screen.w, 1.004 * screen.w, length(screen.xyz - sight * ahead));
    }
  }

  float dense = vForm.x * body * (0.15 + 0.85 * smoothstep(0.15, 0.8, threads)) * clear;
  float thick = 1.0 - exp(-${real(PROMINENCE_DEPTH)} * dense);
  gl_FragColor = vec4(
    tint * mix(${real(PROMINENCE_DUSK)}, 1.0, sky),
    thick * mix(${real(PROMINENCE_SHADE)}, 1.0, sky)
  );
  #include <colorspace_fragment>
}
`;

export const LENS_ROOM = 4;
const LENS_GAIN = 3;
const LENS_MOST = 3.1;

export const SKY_VERTEX = `
attribute vec3 shade;
uniform vec4 lenses[${LENS_ROOM}];
uniform float size;
uniform int echo;
varying vec3 vShade;

void main() {
  vec3 ray = normalize(position);
  float gain = 1.0;
  for (int index = 0; index < ${LENS_ROOM}; index++) {
    vec4 lens = lenses[index];
    if (lens.w > 0.0) {
      float along = clamp(dot(ray, lens.xyz), -1.0, 1.0);
      float off = acos(along);
      float root = sqrt(off * off + 4.0 * lens.w);
      float turned = index == echo ? -1.0 : 1.0;
      float bent = min(0.5 * (root + turned * off), ${real(LENS_MOST)});
      vec3 side = ray - lens.xyz * along;
      ray = lens.xyz * cos(bent) + turned * side / max(length(side), 1e-6) * sin(bent);
      float both = (off * off + 2.0 * lens.w) / max(2.0 * off * root, 1e-6);
      gain *= min(both + 0.5 * turned, ${real(LENS_GAIN)});
    }
  }
  vShade = shade * gain;
  gl_PointSize = size;
  gl_Position = echo >= 0 && lenses[max(echo, 0)].w <= 0.0
    ? vec4(2.0, 2.0, 2.0, 1.0)
    : projectionMatrix * modelViewMatrix * vec4(ray, 1.0);
}
`;

const SUN_STAND = [8.2, 0.025];
const DISK_LIGHT = 0.045;
const DISK_SIZE = [4.5, 0.218];
const BULGE_SIZE = [0.39, 0.6];
const BULGE_LIGHT = 5 / (8 * Math.PI * BULGE_SIZE[0] ** 3 * BULGE_SIZE[1]);
const DUST_SIZE = [5, 0.14];
const DUST_DIM = 1.8;
const DUST_BENT = [0.89, 1, 1.23];
const DUST_WHITE = 0.5;
const CLOUD_SIZE = [0.2, 0.3];
const CLOUD_ROUGH = 1.85;
const CLOUD_KEEP = 0.75;
const NOISE_WIDE = 0.27;
const CLEAR_WITHIN = 0.1;
const SEEN_WITHIN = 20;
const GALAXY_LAYERS = 16;
const GALAXY_OCTAVES = 7;
const COLUMN_GLOW = 3940;
const FIELD_GLOW = 80;
const FAR_GLOW = 1.1;
const LUMINOUS = [0.5, 2.2];
const GLOW_LIGHT = 755e-9 / LUMENS;
const MAGNITUDE_DEEP = 2.5 / Math.LN10;

export const GALAXY_VERTEX = `
varying vec3 vRay;

void main() {
  vRay = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const GALAXY_FRAGMENT = `
uniform vec3 north;
uniform vec3 center;
uniform vec3 disk;
uniform vec3 bulge;
uniform float faintest;
uniform float grain;
uniform uint seed;
varying vec3 vRay;
${NOISE}
${TURNED}
float lumped(vec3 at, float size, float finest) {
  float total = 0.0;
  float weight = 1.0;
  float held = 0.0;
  at /= size;
  for (int octave = 0; octave < ${GALAXY_OCTAVES}; octave++) {
    total += weight * noise(at, seed + uint(octave));
    held += weight * weight;
    size *= 0.5;
    if (size < finest) {
      break;
    }
    at = turned(at);
    weight *= ${real(CLOUD_KEEP)};
  }
  return total / (sqrt(held) * ${real(NOISE_WIDE)});
}

void main() {
  vec3 ray = normalize(vRay);
  vec3 way = vec3(dot(ray, center), dot(ray, cross(north, center)), dot(ray, north));
  vec3 deep = vec3(0.0);
  vec3 sum = vec3(${real(FAR_GLOW)});
  float near = 0.0;
  for (int layer = 0; layer <= ${GALAXY_LAYERS}; layer++) {
    float far = ${real(CLEAR_WITHIN)} * pow(${real(SEEN_WITHIN / CLEAR_WITHIN)}, float(layer) / ${real(GALAXY_LAYERS)});
    float along = 0.5 * (near + far);
    vec3 at = way * along;
    float round = length(vec2(${real(SUN_STAND[0])} - at.x, at.y));
    float high = abs(${real(SUN_STAND[1])} + at.z);
    float outward = round - ${real(SUN_STAND[0])};
    float thinned = exp(-outward / ${real(DISK_SIZE[0])});
    float size = min(${real(CLOUD_SIZE[0])}, ${real(CLOUD_SIZE[1])} * along);
    float rough = ${real(CLOUD_ROUGH)} * min(1.0, sqrt(size / (far - near)));
    float dust = layer == 0
      ? 0.0
      : ${real(DUST_DIM / MAGNITUDE_DEEP)} * exp(-outward / ${real(DUST_SIZE[0])} - high / ${real(DUST_SIZE[1])})
        * exp(rough * lumped(at, size, grain * along) - 0.5 * rough * rough);
    vec3 thick = dust * (far - near) * vec3(${DUST_BENT.map(real).join(", ")});
    float drawn = faintest - 5.0 * log(100.0 * along) / ${real(Math.LN10)} - ${real(MAGNITUDE_DEEP)} * (deep.g + 0.5 * thick.g);
    float left = 1.0 / (1.0 + exp(${real(-1.7 / LUMINOUS[1])} * (${real(LUMINOUS[0])} - drawn)));
    vec3 stars = disk * (${real(DISK_LIGHT)} * thinned * exp(-high / ${real(DISK_SIZE[1])}))
      + bulge * (${real(BULGE_LIGHT)} * exp(-length(vec2(round, high / ${real(BULGE_SIZE[1])})) / ${real(BULGE_SIZE[0])}));
    vec3 sent = stars * (left * (far - near) * ${real(COLUMN_GLOW)}) + disk * thick * (${real(DUST_WHITE * FIELD_GLOW)} * thinned);
    sum += sent * exp(-deep) * (1.0 - exp(-thick)) / max(thick, vec3(1e-6));
    deep += thick;
    near = far;
  }
  gl_FragColor = vec4(sum, 1.0);
}
`;

export const GLOW_FRAGMENT = `
uniform samplerCube glow;
uniform float exposure;
uniform vec4 lenses[${LENS_ROOM}];
varying vec3 vRay;

void main() {
  vec3 ray = normalize(vRay);
  for (int index = 0; index < ${LENS_ROOM}; index++) {
    vec4 lens = lenses[index];
    if (lens.w > 0.0) {
      float along = clamp(dot(ray, lens.xyz), -1.0, 1.0);
      float off = max(acos(along), 1e-4);
      float straight = max(off - lens.w / off, ${real(-LENS_MOST)});
      vec3 side = ray - lens.xyz * along;
      ray = lens.xyz * cos(straight) + side / max(length(side), 1e-6) * sin(straight);
    }
  }
  gl_FragColor = vec4(textureCube(glow, ray).rgb * (${GLOW_LIGHT} * exposure), 0.0);
}
`;

export const SKY_FRAGMENT = `
varying vec3 vShade;

void main() {
  gl_FragColor = vec4(vShade, 1.0);
  #include <colorspace_fragment>
}
`;

const SPLAT = 0.6;
const POINTED = [1.5, 4];
const POINT_CORE = 1.6;
export const SPLAT_ROOM = 5;

const LONE_SEEN = 0.01;
const UNCOUNTED = 0.75;

export const LONE_FRAGMENT = `
uniform float exposure;
uniform float scale;
uniform float size;
varying vec3 vShade;

void main() {
  vec2 off = (gl_PointCoord - 0.5) * size;
  float spread = ${real(1 / (2 * Math.PI * SPLAT ** 2))} * exp(${real(-0.5 / SPLAT ** 2)} * dot(off, off));
  vec3 light = vShade * (exposure * scale * scale * spread);
  gl_FragColor = vec4(light, light.g > ${real(LONE_SEEN)} ? ${real(UNCOUNTED)} : 1.0);
}
`;

export const POINT_VERTEX = `
attribute vec3 full;
attribute vec3 rest;
attribute vec3 lamp;
attribute float phase;
attribute float girth;
attribute float clear;
uniform float scale;
varying float vClear;
varying vec3 vFull;
varying vec3 vRest;
varying vec3 vSun;
varying float vPhase;
varying float vRadius;
varying float vSize;

void main() {
  vec4 placed = modelViewMatrix * vec4(position, 1.0);
  vSun = normalize(mat3(modelViewMatrix) * (lamp - position) + vec3(0.0, 0.0, 1e-9));
  vFull = full;
  vRest = rest;
  vPhase = phase;
  vClear = clear;
  vRadius = girth * scale / max(-placed.z, 1e-9);
  vSize = 2.0 * vRadius + ${real(SPLAT_ROOM)};
  gl_PointSize = vSize;
  gl_Position = girth > 0.0 ? projectionMatrix * placed : vec4(2.0, 2.0, 2.0, 1.0);
}
`;

export const POINT_FRAGMENT = `
uniform float exposure;
uniform float aid;
varying float vClear;
varying vec3 vFull;
varying vec3 vRest;
varying vec3 vSun;
varying float vPhase;
varying float vRadius;
varying float vSize;

void main() {
  vec2 off = vec2(gl_PointCoord.x - 0.5, 0.5 - gl_PointCoord.y) * vSize;
  float far = length(off);
  float peak = ${real(0.5 / SPLAT ** 2)} * vRadius * vRadius;
  float seat = peak * exp(${real(-0.5 / SPLAT ** 2)} * far * far);
  float ball = 1.0 / (1.0 + exp(${real(1.7 / SPLAT)} * (far - vRadius)));
  float whole = smoothstep(${real(POINTED[0])}, ${real(POINTED[1])}, vRadius);
  float cover = mix(min(seat, 1.0), ball, whole);
  vec2 spot = off / max(max(vRadius, far), 1e-6);
  float facing = clamp(dot(vec3(spot, sqrt(max(1.0 - dot(spot, spot), 0.0))), vSun), 0.0, 1.0);
  vec3 sent = vRest + vFull * mix(vPhase, facing, whole);
  vec3 heart = max(sent * (exposure * mix(peak, 1.0, whole)), vec3(1e-30));
  float edge = 1.0 - smoothstep(0.5 * vSize - 0.5, 0.5 * vSize, far);
  vec3 lit = sent * (exposure * mix(seat, ball, whole) * edge) * min(vec3(1.0), ${real(STAR_MOST)} / heart);
  float held = aid * (1.0 - whole) * (1.0 - smoothstep(${real(POINT_CORE - 0.6)}, ${real(POINT_CORE)}, far));
  vec3 hue = sent / max(max(sent.r, max(sent.g, sent.b)), 1e-30);
  gl_FragColor = vClear * vec4(max(lit, held * mix(vec3(1.0), hue, 0.5)), max(cover, step(1e-3, held)));
}
`;

export const SPECK_VERTEX = `
attribute vec3 tone;
attribute vec3 ember;
attribute vec3 lamp;
attribute vec4 shine;
attribute float girth;
uniform float scale;
uniform float least;
varying vec3 vTone;
varying vec3 vEmber;
varying vec4 vShine;
varying vec3 vSun;
varying float vAid;

void main() {
  vec4 placed = modelViewMatrix * vec4(position, 1.0);
  vSun = normalize(mat3(modelViewMatrix) * (lamp - position) + vec3(0.0, 0.0, 1e-6));
  vTone = tone;
  vEmber = ember;
  vShine = shine;
  float wide = 2.0 * girth * scale / max(-placed.z, 1e-3);
  vAid = 1.0 - smoothstep(least, 2.0 * least, wide);
  gl_PointSize = max(wide, least);
  gl_Position = girth > 0.0 ? projectionMatrix * placed : vec4(2.0, 2.0, 2.0, 1.0);
}
`;

export const SPECK_FRAGMENT = `
varying vec3 vTone;
varying vec3 vEmber;
varying vec4 vShine;
varying vec3 vSun;
varying float vAid;

void main() {
  vec2 spot = vec2(gl_PointCoord.x, 1.0 - gl_PointCoord.y) * 2.0 - 1.0;
  float reach = dot(spot, spot);
  if (reach > 1.0) discard;
  vec3 normal = vec3(spot, sqrt(1.0 - reach));
  float facing = dot(normal, vSun);
  float lit = smoothstep(-0.15, 0.25, facing) * clamp(facing, 0.0, 1.0);
  vec3 shaded = vTone * (vShine.a + 1.1 * lit * vShine.rgb);
  gl_FragColor = vec4(mix(shaded, 0.7 * vTone * vShine.rgb, vAid) + 1.0 - exp(-vEmber), 1.0);
  #include <colorspace_fragment>
}
`;

export const SHROUD_STEPS = 10;

const SHROUD = `
${BELLED}
uniform sampler2D lanes;
uniform vec2 span;
uniform vec3 hull;
uniform vec3 eye;
uniform mat4 into;
uniform float veiled;

float passing(vec3 spot) {
  if (veiled < 0.5) {
    return 1.0;
  }
  vec3 at = (into * vec4(spot, 1.0)).xyz;
  vec3 toward = eye - at;
  float whole = length(toward);
  vec3 ray = toward / max(whole, 1e-12);
  float first = 0.0;
  float most = whole;
  if (abs(ray.y) > 1e-9) {
    float one = (hull.y - at.y) / ray.y;
    float two = (-hull.y - at.y) / ray.y;
    first = clamp(min(one, two), 0.0, whole);
    most = clamp(max(one, two), 0.0, whole);
  }
  if (most <= first) {
    return 1.0;
  }
  float depth = 0.0;
  float past = first;
  for (int pace = 1; pace <= ${SHROUD_STEPS}; pace++) {
    float share = float(pace) / ${real(SHROUD_STEPS)};
    float next = first + (most - first) * share * share;
    vec3 here = at + 0.5 * (past + next) * ray;
    float reach = length(here.xz);
    float along = clamp(log(max(reach, 1e-12) / span.x) / log(span.y / span.x), 0.0, 1.0);
    vec4 lane = textureLod(lanes, vec2((0.5 + ${real(HAZE_COLUMNS - 1)} * along) / ${real(HAZE_COLUMNS)}, 0.5), 0.0);
    float stand = max(exp(lane.g) * reach, 1e-12);
    float low = (at.y + past * ray.y) / stand;
    float high = (at.y + next * ray.y) / stand;
    depth += exp(lane.r) * spread(low, above(abs(low)), high, above(abs(high))) * (next - past) / stand;
    past = next;
  }
  return exp(-depth);
}
`;

const OUTER_SHROUD = [
  ["lanes", "outerLanes"],
  ["span", "outerSpan"],
  ["hull", "outerHull"],
  ["eye", "outerEye"],
  ["into", "outerInto"],
  ["veiled", "outerVeiled"],
  ["passing", "passingOuter"],
].reduce(
  (chunk, [name, renamed]) => chunk.replace(new RegExp(`\\b${name}\\b`, "g"), renamed),
  SHROUD.replace(BELLED, ""),
);

const BELT_PLACED = `
  vec4 placed = modelViewMatrix * vec4(at, 1.0);
  float size = dense * (1.0 + grain * grain);
  float wide = scale / max(-placed.z, 1e-3);
  float kept = ${real(BELT_COVER)} * room * wide * wide / (size * size);
  vGlint = 0.22 + 0.45 * grain;
  vClear = passing(at);
  gl_PointSize = size;
  gl_Position = grain + kept < 1.0 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * placed;
`;

export const BELT_VERTEX = `
attribute float grain;
uniform float tick;
uniform float year;
uniform float middle;
uniform float shear;
uniform float dense;
uniform float scale;
uniform float room;
varying float vGlint;
varying float vClear;
${SHROUD}
void main() {
  float turn = position.y + 6.2831853 * tick / (year * pow(position.x / middle, shear));
  vec3 at = position.x * vec3(cos(turn), position.z * sin(turn + 40.0 * grain), sin(turn));
  ${BELT_PLACED}
}
`;

export const SWARM_CAMP = Math.PI / 3;

export const SWARM_VERTEX = `
attribute float grain;
attribute float camp;
uniform float tick;
uniform float year;
uniform float middle;
uniform float shear;
uniform float guide;
uniform float dense;
uniform float scale;
uniform float room;
varying float vGlint;
varying float vClear;
${SHROUD}
void main() {
  float adrift = position.y + 6.2831853 * tick / year * (pow(position.x / middle, -shear) - 1.0);
  float held = camp * (${real(SWARM_CAMP)} + position.y * (1.0 + 0.5 * sin(6.2831853 * tick / (${real(SWARM_SWAY)} * year) + 40.0 * grain)));
  float turn = guide + (camp == 0.0 ? adrift : held);
  vec3 at = position.x * vec3(cos(turn), position.z * sin(turn + 40.0 * grain), sin(turn));
  ${BELT_PLACED}
}
`;

export const BELT_FRAGMENT = `
uniform vec3 tint;
uniform vec3 shine;
varying float vGlint;
varying float vClear;

void main() {
  gl_FragColor = vec4(tint * shine * vGlint, vClear);
  #include <colorspace_fragment>
}
`;

export const JET_VERTEX = `
uniform float reach;
uniform vec2 girth;
varying float vAcross;
varying float vHigh;
varying float vClear;
${SHROUD}
${OUTER_SHROUD}
void main() {
  float high = reach * position.y * position.y;
  vec3 pole = vec3(0.0, position.z, 0.0);
  vec3 spot = pole * high;
  vec4 placed = modelViewMatrix * vec4(spot, 1.0);
  vec3 along = normalize((modelViewMatrix * vec4(pole, 0.0)).xyz);
  vec3 across = cross(along, normalize(placed.xyz));
  float lean = length(across);
  placed.xyz += (lean > 1e-4 ? across / lean : vec3(0.0)) * position.x * ${real(JET_WIDE)} * (girth.x + girth.y * high);
  vAcross = position.x;
  vHigh = position.y * position.y;
  vClear = passing(spot) * passingOuter(spot) * smoothstep(${real(JET_ASIDE[0])}, ${real(JET_ASIDE[1])}, lean);
  gl_Position = projectionMatrix * placed;
}
`;

export const JET_FRAGMENT = `
uniform float strength;
uniform float flow;
uniform float top;
varying float vAcross;
varying float vHigh;
varying float vClear;

void main() {
  float edge = 1.0 - vAcross * vAcross;
  float core = edge * edge * exp(-0.5 * ${real(JET_WIDE * JET_WIDE)} * vAcross * vAcross);
  float first = 0.5 + 0.5 * sin(6.2831853 * ${real(JET_KNOTS[0])} * (vHigh - flow));
  float second = 0.5 + 0.5 * sin(6.2831853 * ${real(JET_KNOTS[1])} * (vHigh - 0.875 * flow) + 1.7);
  float knots = 0.3 + 0.7 * first * first * (0.4 + 0.6 * second);
  float ends = smoothstep(0.0, 0.01, vHigh) * (1.0 - smoothstep(0.55 * top, top, vHigh));
  gl_FragColor = vec4(${HYDROGEN} * ${real(JET_GLOW)} * strength * core * knots * ends * vClear, 1.0);
  #include <colorspace_fragment>
}
`;

export const BEAM_LONG = 1000;
export const BEAM_NEAR = 20;
export const FWHM = 2 * Math.sqrt(2 * Math.LN2);
export const BEAM_GIRTH = { foot: 1, held: 15, over: 25, spread: 0.05 };
const BEAM_FADES = 700;
const BEAM_KNOTS = { apart: 105, dim: 0.4, aside: 0.37 };
const BEAM_STEPS = 24;
const BEAM_SWEEP = 3.5;

export const BEAM_FRAGMENT = `
uniform vec3 from;
uniform vec3 tint;
uniform float flow;
varying vec3 vAt;
${SHROUD}
${OUTER_SHROUD}
${STARTED}

float wideAt(float away) {
  return (${real(BEAM_GIRTH.foot)} + ${real(BEAM_GIRTH.held)} * (1.0 - exp(-away / ${real(BEAM_GIRTH.over)})) + ${real(BEAM_GIRTH.spread)} * away) / ${real(FWHM)};
}

float glowing(vec3 at) {
  float away = abs(at.y);
  float wide = wideAt(away);
  float bell = exp(-0.5 * dot(at.xz, at.xz) / (wide * wide)) / (wide * wide);
  float far = away / ${real(BEAM_NEAR)};
  float wave = 0.5 + 0.5 * cos(6.2831853 * (away / ${real(BEAM_KNOTS.apart)} - flow + (at.y < 0.0 ? ${real(BEAM_KNOTS.aside)} : 0.0)));
  float knots = ${real(BEAM_KNOTS.dim)} + ${real((1 - BEAM_KNOTS.dim) / 0.375)} * wave * wave;
  return bell * knots / (1.0 + far * far) * (1.0 - smoothstep(${real(BEAM_FADES)}, ${real(BEAM_LONG)}, away));
}

void main() {
  vec3 ray = normalize(vAt - from);
  float aslant = dot(ray.xz, ray.xz);
  float nearest = -dot(from, ray);
  float middle = clamp(-dot(from.xz, ray.xz) / max(aslant, 1e-6), nearest - ${real(BEAM_LONG)}, nearest + ${real(BEAM_LONG)});
  float pace = wideAt(abs(from.y + middle * ray.y)) / sqrt(max(aslant, 1e-3));
  vec2 sums = vec2(0.0);
  vec3 hearts[2];
  hearts[0] = vec3(0.0);
  hearts[1] = vec3(0.0);
  for (int beat = 0; beat < ${BEAM_STEPS}; beat++) {
    float way = ${real(BEAM_SWEEP)} * (2.0 * (float(beat) + 0.5) / ${real(BEAM_STEPS)} - 1.0);
    float grown = exp(way);
    float gone = middle + pace * 0.5 * (grown - 1.0 / grown);
    if (gone > 0.0) {
      vec3 at = from + gone * ray;
      float sent = glowing(at) * pace * 0.5 * (grown + 1.0 / grown);
      if (at.y > 0.0) {
        sums.x += sent;
        hearts[0] += sent * at;
      } else {
        sums.y += sent;
        hearts[1] += sent * at;
      }
    }
  }
  float light = 0.0;
  if (sums.x > 0.0) {
    vec3 heart = hearts[0] / sums.x;
    light += sums.x * passing(heart) * passingOuter(heart);
  }
  if (sums.y > 0.0) {
    vec3 heart = hearts[1] / sums.y;
    light += sums.y * passing(heart) * passingOuter(heart);
  }
  gl_FragColor = vec4(tint * light * ${real((2 * BEAM_SWEEP) / BEAM_STEPS)}, 0.0);
${SENT}
}
`;

export const CROSSING_VERTEX = `
uniform vec3 star;
uniform vec3 bend;
uniform vec3 cavity;
uniform float wide;
varying float vAcross;
varying float vAlong;
varying float vClear;
varying float vLean;
varying vec3 vSpot;
${SHROUD}
vec2 swept(float along, vec2 from, vec2 middle, vec2 to) {
  float rest = 1.0 - along;
  return rest * rest * from + 2.0 * rest * along * middle + along * along * to;
}
void main() {
  float edge = bend.x;
  float landing = bend.y;
  float lead = bend.z;
  float turned = atan(star.z, star.x);
  float near = length(star.xz);
  vec2 outward = vec2(cos(turned + lead), sin(turned + lead));
  vec2 from = edge * (1.0 - cavity.x * cavity.x) / (1.0 + cavity.x * dot(outward, cavity.yz)) * outward;
  float midway = mix(edge, near, ${real(CROSSING_MIDDLE[0])});
  vec2 middle = midway * vec2(cos(turned + ${real(CROSSING_MIDDLE[1])} * lead), sin(turned + ${real(CROSSING_MIDDLE[1])} * lead));
  vec2 toward = from - star.xz;
  vec2 to = star.xz + toward / max(length(toward), 1e-12) * landing;
  float along = position.y;
  vec2 curve = swept(along, from, middle, to);
  vec2 ahead = swept(min(1.0, along + 0.01), from, middle, to) - swept(max(0.0, along - 0.01), from, middle, to);
  vec3 spot = vec3(curve.x, star.y * along, curve.y);
  vec4 placed = modelViewMatrix * vec4(spot, 1.0);
  vec3 line = normalize((modelViewMatrix * vec4(ahead.x, 0.0, ahead.y, 0.0)).xyz);
  vec3 across = cross(line, normalize(placed.xyz));
  float lean = length(across);
  placed.xyz += (lean > 1e-4 ? across / lean : vec3(0.0)) * position.x * wide * (1.0 - ${real(CROSSING_NARROWS)} * along);
  vAcross = position.x;
  vAlong = along;
  vClear = passing(spot);
  vLean = lean;
  vSpot = spot;
  gl_Position = projectionMatrix * placed;
}
`;

export const CROSSING_FRAGMENT = `
uniform vec3 tint;
uniform float strength;
uniform float flow;
uniform float pulse;
varying float vAcross;
varying float vAlong;
varying float vClear;

void main() {
  float edge = 1.0 - vAcross * vAcross;
  float clumps = 0.55 + 0.45 * sin(6.2831853 * (${real(CROSSING_CLUMPS)} * vAlong - flow));
  float ends = smoothstep(0.0, ${real(CROSSING_FADES[0])}, vAlong) * (1.0 - smoothstep(${real(CROSSING_FADES[1])}, 1.0, vAlong));
  gl_FragColor = vec4(tint * strength * pulse * edge * edge * clumps * ends * vClear, 1.0);
  #include <colorspace_fragment>
}
`;

const COCOON_STEPS = 16;
const COCOON_WALL = 0.08;
const COCOON_HOLLOW = 0.97;
const COCOON_SHADE = 0.04;
const COCOON_DEPTH = 0.35;
const COCOON_VEIL = 0.55;

export const COCOON_VERTEX = `
varying vec3 vRay;

void main() {
  vec4 placed = modelViewMatrix * vec4(position, 1.0);
  vRay = placed.xyz * mat3(modelViewMatrix);
  gl_Position = projectionMatrix * placed;
}
`;

const GRAINED = `
float grainHere() {
  return fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
}`;

const SHOWN = `
vec3 onScreen(vec3 light) {
  return min(sRGBTransferOETF(vec4(light, 1.0)).rgb, vec3(1.0));
}
`;

export const COCOON_FRAGMENT = `
${GRAINED}
uniform vec3 eye;
uniform vec3 shape;
uniform vec3 tint;
uniform float strength;
varying vec3 vRay;
${SHOWN}

void main() {
  vec3 ray = normalize(vRay);
  float reach = shape.x;
  float inner = shape.y;
  float open = shape.z;
  float along = dot(eye, ray);
  float hit = along * along - (dot(eye, eye) - reach * reach);
  if (hit <= 0.0) {
    discard;
  }
  float from = max(0.0, -along - sqrt(hit));
  float to = -along + sqrt(hit);
  if (to <= from) {
    discard;
  }
  float pace = (to - from) / ${real(COCOON_STEPS)};
  float shift = grainHere();
  vec3 seen = vec3(0.0);
  float clear = 1.0;
  for (int step = 0; step < ${COCOON_STEPS}; step++) {
    vec3 at = eye + (from + (float(step) + shift) * pace) * ray;
    float far = max(length(at), inner);
    float lean = abs(at.y) / max(length(at), 1e-6 * inner);
    float edge = (lean - open) / ${real(COCOON_WALL)};
    float wall = exp(-edge * edge);
    float hollow = smoothstep(open - ${real(COCOON_WALL)}, open + ${real(COCOON_WALL)}, lean);
    float dense = pow(far / inner, -1.5) * (1.0 - hollow * ${real(COCOON_HOLLOW)}) * smoothstep(reach, 0.6 * reach, far);
    float lit = max(wall, hollow) + ${real(COCOON_SHADE)} * (1.0 - hollow);
    float through = dense * pace / inner * ${real(COCOON_DEPTH)} * strength;
    seen += clear * through * lit * (inner / far) * (inner / far) * tint;
    clear *= exp(-through);
  }
  gl_FragColor = vec4(onScreen(seen), (1.0 - clear) * ${real(COCOON_VEIL)});
}
`;

export const BLOCKER_ROOM = 2;
const BLOCKER_SOFT = [0.8, 1.25];
const BLOCKER_LEAST = 1e-4;
const LOPSIDED_FADE = 3;

export const HAZE_STEPS = [10, 3];

type Lobe = [share: number, lean: number];
export const DUST_LOBES: Lobe[][] = [
  [
    [0.665, 0.698],
    [0.33, -0.203],
    [0.005, -0.813],
  ],
  [[1, 0.5]],
];
export const DUST_KEPT = [0.08, 0.2];
export function sentToward(cosine: number, fine: number): number {
  const between = ([coarse, small]: number[]) => coarse + (small - coarse) * fine;
  const leaned = DUST_LOBES.map((of) =>
    of.reduce(
      (sum, [share, lean]) =>
        sum + (share * (1 - lean ** 2)) / (1 + lean ** 2 - 2 * lean * cosine) ** 1.5,
      0,
    ),
  );
  return 0.25 * between(DUST_KEPT) * between(leaned);
}

const lobes = (of: Lobe[]) =>
  of.map(([share, lean]) => `${real(share)} * glint(${real(lean)}, cosine)`).join(" + ");

export const LOPSIDED = `
float lopsidedReach(vec2 spot) {
  float reach = length(spot);
  if (lopsided.x <= 0.0) {
    return reach;
  }
  float facing = dot(spot, lopsided.yz) / max(reach, 1e-12);
  float stretch = lopsided.x * exp(-${real(LOPSIDED_FADE)} * max(reach / lopsided.w - 1.0, 0.0));
  return reach * (1.0 + stretch * facing) / (1.0 - stretch * stretch);
}

float roundReach(float along, vec2 way) {
  float reach = along;
  for (int turn = 0; turn < 4; turn++) {
    float stretch = lopsided.x * exp(-${real(LOPSIDED_FADE)} * max(reach / lopsided.w - 1.0, 0.0));
    reach = along * (1.0 - stretch * stretch) / (1.0 + stretch * dot(way, lopsided.yz));
  }
  return reach;
}
`;

export const OPEN_PAST = `
float openPast(int index, vec3 toward) {
  vec4 pole = blockerPoles[index];
  if (pole.w <= 0.0) {
    return 1.0;
  }
  float rise = abs(dot(toward, pole.xyz)) * inversesqrt(max(dot(toward, toward), 1e-24));
  return smoothstep(${real(BLOCKER_SOFT[0])} * pole.w, ${real(BLOCKER_SOFT[1])} * pole.w, rise);
}
`;

export const GRAINED_LIGHT = `
float grained(float cosine, float fine) {
  return mix(${lobes(DUST_LOBES[0])}, ${lobes(DUST_LOBES[1])}, fine);
}

vec3 bathed(vec3 at, vec3 ray, float fine) {
  vec3 sum = vec3(0.0);
  for (int index = 0; index < ${BLOCKER_ROOM}; index++) {
    if (index > 0 && blockers[index].w <= 0.0) {
      break;
    }
    vec3 toward = at - blockers[index].xyz;
    float far = max(dot(toward, toward), 1e-24);
    sum += shines[index] * openPast(index, toward) / far * grained(-dot(toward, ray) * inversesqrt(far), fine);
  }
  return 0.25 * sum;
}
`;

export const BRIDGE_FRAGMENT = `
uniform vec3 eye;
uniform vec3 bend;
uniform float depth;
uniform vec4 blockers[${BLOCKER_ROOM}];
uniform vec3 shines[${BLOCKER_ROOM}];
varying float vAcross;
varying float vAlong;
varying float vClear;
varying float vLean;
varying vec3 vSpot;
${STARTED}

float openPast(int index, vec3 toward) {
  return 1.0;
}
${GLINTING}${GRAINED_LIGHT}
void main() {
  float edge = 1.0 - vAcross * vAcross;
  float ends = smoothstep(0.0, ${real(CROSSING_FADES[0])}, vAlong) * (1.0 - smoothstep(${real(CROSSING_FADES[1])}, 1.0, vAlong));
  float slower = sqrt(length(vSpot.xz) / bend.x);
  float stopped = 1.0 - exp(-depth * edge * edge * ends * slower / ((1.0 - ${real(CROSSING_NARROWS)} * vAlong) * max(vLean, 0.1)));
  vec3 light = ${real(DUST_KEPT[1])} * bathed(vSpot, normalize(vSpot - eye), 1.0);
  gl_FragColor = vec4(light * stopped * vClear, stopped * vClear);
${SENT}
}
`;

export const WOUND = `
float wound(vec2 aim, float reach) {
  float lift = 0.0;
  for (int index = 0; index < ${SPIRAL_ROOM}; index++) {
    vec4 spiral = spirals[index];
    float turned = ${real(SPIRAL_TWIST)} * log(reach / spiral.x);
    vec2 arm = vec2(spiral.z * cos(turned) + spiral.w * sin(turned), spiral.w * cos(turned) - spiral.z * sin(turned));
    float facing = dot(aim, arm);
    lift += spiral.y * exp(-abs(turned) / ${real(SPIRAL_TWIST * SPIRAL_REACH)})
      * (exp(${real(SPIRAL_WIDE)} * (facing - 1.0)) + ${real(SPIRAL_SECOND)} * exp(${real(SPIRAL_WIDE)} * (-facing - 1.0)));
  }
  return lift;
}
`;

const hazeVertex = (at: string, given = "") => `
uniform vec4 lopsided;
${given}
varying vec3 vRay;

void main() {
  vec4 placed = modelViewMatrix * vec4(${at}, 1.0);
  vRay = placed.xyz * mat3(modelViewMatrix);
  gl_Position = projectionMatrix * placed;
}
`;

export const HAZE_VERTEX = hazeVertex("position");
export const DUST_VERTEX = hazeVertex(
  "position * vec2((1.0 + lopsided.x) * brim.x / span.y, brim.y / hull.y).xyx",
  "uniform vec2 brim;\nuniform vec2 span;\nuniform vec3 hull;",
);

export const HAZE_FRAGMENT = `
uniform sampler2D lanes;
uniform sampler2D tones;
uniform sampler2D shade;
uniform vec3 eye;
uniform vec2 span;
uniform vec3 hull;
uniform float hot;
uniform int count;
uniform vec4 screens[${SCREEN_ROOM}];
uniform vec4 screenPoles[${SCREEN_ROOM}];
uniform float wraps[${SCREEN_ROOM}];
uniform int heart;
uniform float behind;
uniform vec4 bubbles[${BUBBLE_ROOM}];
uniform vec3 shine;
uniform vec3 dust;
uniform vec3 frost;
uniform sampler2D spins;
uniform float pitch;
uniform vec4 arcs[${ARC_ROOM}];
uniform float lifts[${ARC_ROOM}];
uniform vec4 spirals[${SPIRAL_ROOM}];
uniform float faint;
uniform vec4 blockers[${BLOCKER_ROOM}];
uniform vec4 blockerPoles[${BLOCKER_ROOM}];
uniform vec4 lopsided;
${ROUNDED}
${LOPSIDED}
${OPEN_PAST}
float blocked(vec3 at) {
  float sum = 0.0;
  float kept = 0.0;
  for (int index = 0; index < ${BLOCKER_ROOM}; index++) {
    vec4 place = blockers[index];
    if (place.w > 0.0) {
      vec3 toward = at - place.xyz;
      float weight = place.w / max(dot(toward, toward), 1e-24);
      sum += weight;
      kept += weight * openPast(index, toward);
    }
  }
  return sum > 0.0 ? max(kept / sum, ${real(BLOCKER_LEAST)}) : 1.0;
}
varying vec3 vRay;
${SLAB}
float flake(vec2 cell, float seed) {
  return fract(sin(dot(cell + 19.19 * seed, vec2(127.1, 311.7))) * 43758.5453);
}

float eased(float part) {
  return part * part * part * (part * (6.0 * part - 15.0) + 10.0);
}

float strand(float row, float turn, float cells, int scale) {
  float gone = texelFetch(spins, ivec2(min(int(row), ${STREAK_ROWS - 1}), scale), 0).r;
  float at = fract(turn - gone) * cells;
  float cell = floor(at);
  float seed = 11.0 * float(scale);
  return mix(
    flake(vec2(row, cell), seed),
    flake(vec2(row, mod(cell + 1.0, cells)), seed),
    eased(at - cell)
  );
}

float flock(float ring, float turn, float cells, int scale) {
  float row = floor(ring);
  return mix(
    strand(row, turn, cells, scale),
    strand(row + 1.0, turn, cells, scale),
    eased(ring - row)
  );
}

float wisp(float ring, float turn) {
  float found = 0.6 * flock(ring, turn, ${real(STREAK_CELLS[0])}, 0)
    + 0.4 * flock(${real(STREAK_SCALES[1][0])} * ring + ${real(STREAK_SCALES[1][1])}, turn, ${real(STREAK_CELLS[1])}, 1);
  return smoothstep(0.53, 0.8, found) - ${real(STREAK_SHADE)} * smoothstep(0.47, 0.2, found);
}

struct Probe {
  vec2 spot;
  float share;
  float thick;
  float stand;
  float lamp;
  float fine;
  float height;
  float tail;
  float shadow;
  float lit;
};

float along(float reach) {
  return clamp(log(reach / span.x) / log(span.y / span.x), 0.0, 1.0);
}

vec4 laneAt(float share) {
  return textureLod(lanes, vec2((0.5 + ${real(HAZE_COLUMNS - 1)} * share) / ${real(HAZE_COLUMNS)}, 0.5), 0.0);
}

vec4 toneAt(float share) {
  return textureLod(tones, vec2((0.5 + ${real(HAZE_COLUMNS - 1)} * share) / ${real(HAZE_COLUMNS)}, 0.5), 0.0);
}

float brimAt(float reach) {
  return exp(toneAt(along(reach)).b);
}

Probe probe(vec3 ray, float anchor, float base, float offset) {
  Probe found;
  found.spot = eye.xz + (anchor + offset) * ray.xz;
  float reach = lopsidedReach(found.spot);
  found.share = along(reach);
  vec4 lane = laneAt(found.share);
  found.thick = exp(lane.r);
  found.stand = exp(lane.g) * reach;
  found.lamp = lane.b;
  found.fine = lane.a;
  float lift = base + offset * ray.y;
  for (int index = 0; index < ${BUBBLE_ROOM}; index++) {
    vec4 bubble = bubbles[index];
    if (bubble.w > 0.0) {
      float apart = distance(vec3(found.spot.x, lift, found.spot.y), bubble.xyz);
      found.thick *= smoothstep(bubble.w, 2.0 * bubble.w, apart);
    }
  }
  found.height = lift / found.stand;
  float high = abs(found.height);
  found.tail = above(high);
  vec2 at = vec2(
    (0.5 + ${real(SHADE_COLUMNS - 1)} * found.share) / ${real(SHADE_COLUMNS)},
    (0.5 + ${real(SHADE_ROWS - 1)} * min(high / ${real(SHADE_REACH)}, 1.0)) / ${real(SHADE_ROWS)}
  );
  found.shadow = exp(textureLod(shade, at, 0.0).r);
  found.shadow -= log(blocked(vec3(found.spot.x, lift, found.spot.y)));
  found.lit = exp(-found.shadow);
  return found;
}

${WOUND}
${SHOWN}
void main() {
  vec3 ray = normalize(vRay);
  float level = length(ray.xz);
  float climb = abs(ray.y);
  float from = 0.0;
  float to = 1e30;
  if (climb > 1e-9) {
    float low = (-hull.y - eye.y) / ray.y;
    float high = (hull.y - eye.y) / ray.y;
    from = max(from, min(low, high));
    to = min(to, max(low, high));
  } else if (abs(eye.y) > hull.y) {
    discard;
  }
  float lean = dot(eye.xz, ray.xz);
  float aside = dot(eye.xz, eye.xz);
  if (level > 1e-6) {
    float found = lean * lean - level * level * (aside - hull.x * hull.x);
    if (found <= 0.0) {
      discard;
    }
    float root = sqrt(found);
    from = max(from, (-lean - root) / (level * level));
    to = min(to, (-lean + root) / (level * level));
  } else if (aside > hull.x * hull.x) {
    discard;
  }
  float part = 1e30;
  for (int index = 0; index < ${SCREEN_ROOM}; index++) {
    vec4 screen = screens[index];
    if (screen.w <= 0.0) {
      break;
    }
    vec4 pole = screenPoles[index];
    vec3 toward = rounded(eye - screen.xyz, pole);
    vec3 sight = rounded(ray, pole);
    float steep = dot(sight, sight);
    float near = dot(toward, sight);
    float apart = dot(toward, toward);
    float inside = apart - screen.w * screen.w;
    float hit = near * near - steep * inside;
    if (hit > 0.0) {
      float met = (-near - sqrt(hit)) / steep;
      to = met > 0.0 ? min(to, met) : inside < 0.0 ? 0.0 : to;
    }
    if (wraps[index] > 0.0 && apart - near * near / steep < wraps[index] * wraps[index]) {
      float cut = max(-near / steep, 0.0);
      if (index == heart && climb > hull.z * level) {
        cut = -eye.y / ray.y < cut ? 1e30 : 0.0;
      }
      part = min(part, cut);
    }
  }
  if (behind > 0.5 ? part >= to : part <= from) {
    discard;
  }
  vec2 entered = eye.xz + from * ray.xz;
  vec2 left = eye.xz + to * ray.xz;
  if (to <= from || max(dot(entered, entered), dot(left, left)) <= span.x * span.x) {
    discard;
  } else {
    float anchor = from;
    float base = eye.y + from * ray.y;
    vec2 legs[3];
    legs[0] = vec2(0.0);
    legs[1] = vec2(0.0);
    legs[2] = vec2(0.0);
    if (climb > hull.z * level) {
      anchor = -eye.y / ray.y;
      base = 0.0;
      float most = hull.y / climb;
      float back = min(anchor - from, most);
      float fore = min(to - anchor, most);
      float drop = hull.z * level;
      for (int turn = 0; turn < ${HAZE_TURNS}; turn++) {
        float behind = brimAt(length(eye.xz + (anchor - back) * ray.xz));
        float ahead = brimAt(length(eye.xz + (anchor + fore) * ray.xz));
        back = min(back, (${real(HAZE_SLACK)} * behind + drop * back) / (climb + drop));
        fore = min(fore, (${real(HAZE_SLACK)} * ahead + drop * fore) / (climb + drop));
      }
      float first = max(from - anchor, -back);
      float last = min(to - anchor, fore);
      float split = clamp(0.0, first, last);
      legs[0] = vec2(first, split);
      legs[1] = vec2(split, last);
    } else {
      float whole = to - from;
      float bow = ray.y * ray.y - hull.z * hull.z * level * level;
      float tilt = eye.y * ray.y - hull.z * hull.z * lean;
      float found = tilt * tilt - bow * (eye.y * eye.y - hull.z * hull.z * aside);
      vec2 clearing = vec2(0.0);
      if (found > 0.0 && bow < -1e-12) {
        float root = sqrt(found);
        clearing = vec2((-tilt + root) / bow, (-tilt - root) / bow) - from;
      }
      float met = climb > 1e-9 ? -base / ray.y : -1.0;
      vec2 nearer = vec2(0.0, min(whole, clearing.x));
      vec2 farther = vec2(max(0.0, clearing.y), whole);
      if (met > nearer.x && met < nearer.y) {
        legs[0] = vec2(nearer.x, met);
        legs[1] = vec2(met, nearer.y);
        legs[2] = farther;
      } else if (met > farther.x && met < farther.y) {
        legs[0] = nearer;
        legs[1] = vec2(farther.x, met);
        legs[2] = vec2(met, farther.y);
      } else {
        legs[0] = nearer;
        legs[1] = farther;
      }
    }

    float nearest = level > 1e-6 ? -lean / (level * level) : anchor;
    float miss = level > 1e-6 ? sqrt(max(aside - lean * lean / (level * level), 0.0)) : sqrt(aside);
    float bend = level / max(miss, ${real(HAZE_NEAR)} * span.x);
    float clear = 1.0;
    float seen = 0.0;
    float lent = 0.0;
    float where = 0.0;
    float glow = 0.0;
    float away = 0.0;
    float early = 0.0;
    float spent = 0.0;
    float let = 1.0;
    vec2 mean = vec2(0.0);
    for (int leg = 0; leg < 3; leg++) {
      float start = legs[leg].x;
      float end = legs[leg].y;
      if (end <= start || clear == 0.0) {
        continue;
      }
      float low = asinh((anchor + start - nearest) * bend);
      float high = asinh((anchor + end - nearest) * bend);
      bool straight = level < 1e-4 || abs(high - low) < ${real(HAZE_LONG)};
      int paces = min(count + int(${real(HAZE_ACROSS)} * abs(high - low)), ${HAZE_MOST});
      float swell = exp(low);
      float rate = exp((high - low) / float(paces));
      Probe last = probe(ray, anchor, base, start);
      float past = start;
      for (int step = 1; step <= paces; step++) {
        swell *= rate;
        float next = straight
          ? mix(start, end, float(step) / float(paces))
          : nearest + 0.5 * (swell - 1.0 / swell) / bend - anchor;
        Probe here = probe(ray, anchor, base, next);
        float through = 0.5 * (last.thick + here.thick)
          * spread(last.height, last.tail, here.height, here.tail)
          * (next - past) / (0.5 * (last.stand + here.stand));
        float gone = exp(-through);
        float fore = part < to ? clamp((part - anchor - past) / max(next - past, 1e-20), 0.0, 1.0) : 1.0;
        vec3 middle = vec3(
          last.spot + here.spot,
          last.height * last.stand + here.height * here.stand
        ).xzy;
        float sent = clear
          * (strip(last.shadow, last.lit, here.shadow, here.lit, through, gone) + ${real(HAZE_DIM)} * (1.0 - gone))
          * glint(
            mix(${real(HAZE_DUST[0])}, ${real(HAZE_DUST[1])}, 0.5 * (last.fine + here.fine)),
            -dot(normalize(middle), ray)
          );
        seen += sent;
        lent += sent * 0.5 * (last.lamp + here.lamp);
        early += fore * sent * 0.5 * (last.lamp + here.lamp);
        where += sent * 0.5 * (last.share + here.share);
        away += sent * (anchor + 0.5 * (past + next));
        mean += sent * 0.5 * (last.spot + here.spot);
        if (here.share < hot) {
          float burnt = clear * (1.0 - gone) * toneAt(here.share).g;
          glow += burnt;
          spent += fore * burnt;
        }
        clear *= gone;
        let *= exp(-fore * through);
        if (clear < ${real(HAZE_CLEAR)}) {
          clear = 0.0;
          break;
        }
        last = here;
        past = next;
      }
    }
    float ice = toneAt(seen > 0.0 ? where / seen : 0.0).r;
    float glare = sqrt(${real(HAZE_GAIN)} * seen);
    float shown = seen > 0.0 ? lent / seen * glare / (1.0 + glare / ${real(HAZE_MOST_LIGHT)}) : 0.0;
    if (seen > 0.0) {
      vec2 middle = mean / seen;
      float reach = max(length(middle), span.x);
      float ring = log(reach / span.x) / ${real(STREAK_WIDE)};
      float coarse = pitch * away / seen / (${real(STREAK_WIDE)} * reach);
      float streak = wisp(ring, atan(middle.y, middle.x) / 6.2831853);
      vec2 aim = middle / max(length(middle), 1e-12);
      float lift = 0.0;
      for (int index = 0; index < ${ARC_ROOM}; index++) {
        vec4 arc = arcs[index];
        float off = log(reach / arc.x) / arc.y;
        lift += lifts[index] * exp(-0.5 * off * off + ${real(ARC_WIDE)} * (dot(aim, arc.zw) - 1.0));
      }
      lift += wound(aim, reach);
      shown *= (1.0 + lift)
        * (1.0 + ${real(STREAK_GAIN)} * streak * (1.0 - smoothstep(${real(STREAK_FINE[0])}, ${real(STREAK_FINE[1])}, coarse)));
    }
    vec3 dusty = shine * mix(dust, frost, ice) * shown;
    vec3 lamp = dusty + ${HAZE_EMBER} * glow;
    vec3 near = dusty * early / max(lent, 1e-20) + ${HAZE_EMBER} * spent;
    vec3 whole = onScreen(faint * lamp);
    float veil = faint * (1.0 - (let < ${real(HAZE_CLEAR)} ? 0.0 : let));
    float share = dot(near, vec3(1.0)) / max(dot(lamp, vec3(1.0)), 1e-20);
    share = clamp(max(share, 1.0 - (1.0 - veil) / max(max(whole.r, whole.g), max(whole.b, 1e-6))), 0.0, 1.0);
    if (behind > 0.5) {
      float left = max(1.0 - veil, 1e-3);
      gl_FragColor = vec4(whole * (1.0 - share), max(faint * (1.0 - clear) - veil, 0.0)) / left;
    } else {
      gl_FragColor = vec4(whole * share, veil);
    }
  }
}
`;

export const MIST_VERTEX = `
uniform vec4 frame;
varying vec2 vAt;

void main() {
  vAt = mix(frame.xy, frame.zw, 0.5 * position.xy + 0.5);
  gl_Position = vec4(2.0 * vAt - 1.0, 0.0, 1.0);
}
`;

export const MIST_FRAGMENT = `
${GRAINED}
uniform mat4 projectionMatrix;
uniform sampler2D mist;
uniform vec2 grid;
uniform vec2 lens;
uniform vec4 screens[${SCREEN_ROOM}];
uniform vec4 screenPoles[${SCREEN_ROOM}];
uniform float wraps[${SCREEN_ROOM}];
varying vec2 vAt;
${ROUNDED}
int metAt(vec2 at) {
  vec3 ray = normalize(vec3((2.0 * at - 1.0) * lens, -1.0));
  int found = -1;
  float first = 1e30;
  for (int index = 0; index < ${SCREEN_ROOM}; index++) {
    vec4 screen = screens[index];
    if (screen.w <= 0.0) {
      break;
    }
    vec3 middle = rounded(screen.xyz, screenPoles[index]);
    vec3 sight = rounded(ray, screenPoles[index]);
    float steep = dot(sight, sight);
    float along = dot(middle, sight);
    float inside = dot(middle, middle) - screen.w * screen.w;
    float hit = along * along - steep * inside;
    if (hit > 0.0) {
      float met = (along - sqrt(hit)) / steep;
      float stop = met > 0.0 ? met : inside < 0.0 ? 0.0 : 1e30;
      if (stop < first) {
        first = stop;
        found = index;
      }
    }
  }
  return found;
}

vec3 partedAt(vec2 at) {
  vec3 ray = normalize(vec3((2.0 * at - 1.0) * lens, -1.0));
  float found = -1.0;
  float first = 1e30;
  float past = 1e30;
  for (int index = 0; index < ${SCREEN_ROOM}; index++) {
    if (screens[index].w <= 0.0) {
      break;
    }
    vec3 middle = rounded(screens[index].xyz, screenPoles[index]);
    vec3 sight = rounded(ray, screenPoles[index]);
    float steep = dot(sight, sight);
    float along = dot(middle, sight);
    float part = max(along / steep, 0.0);
    if (wraps[index] > 0.0 && dot(middle, middle) - along * along / steep < wraps[index] * wraps[index] && part < first) {
      first = part;
      past = part + screens[index].w;
      found = float(index);
    }
  }
  return vec3(found, first, past);
}

int sideAt(vec2 at) {
  return (metAt(at) + 1) * ${SCREEN_ROOM + 1} + int(partedAt(at).x) + 1;
}

bool rimmed(vec2 at) {
  vec3 ray = normalize(vec3((2.0 * at - 1.0) * lens, -1.0));
  float slack = ${real(MIST_RIM)} * lens.y / grid.y;
  bool found = false;
  for (int index = 0; index < ${SCREEN_ROOM}; index++) {
    vec4 screen = screens[index];
    if (screen.w <= 0.0) {
      break;
    }
    vec3 middle = rounded(screen.xyz, screenPoles[index]);
    vec3 sight = rounded(ray, screenPoles[index]);
    float along = dot(middle, sight);
    float apart = dot(middle, middle);
    float aside = sqrt(max(apart - along * along / dot(sight, sight), 0.0));
    found = found || (along > 0.0 && abs(aside - screen.w) < slack * sqrt(apart));
    found = found || (wraps[index] > 0.0 && abs(aside - wraps[index]) < slack * sqrt(apart));
  }
  return found;
}

void main() {
  vec4 found = texture2D(mist, vAt);
  if (rimmed(vAt)) {
    vec2 cell = vAt * grid - 0.5;
    vec2 base = floor(cell);
    vec2 part = cell - base;
    int mine = sideAt(vAt);
    vec4 alike = vec4(0.0);
    float weight = 0.0;
    for (int corner = 0; corner < 4; corner++) {
      vec2 side = vec2(float(corner & 1), float(corner >> 1));
      vec2 at = (base + side + 0.5) / grid;
      vec2 shares = mix(1.0 - part, part, side);
      float share = shares.x * shares.y;
      if (sideAt(at) == mine) {
        alike += share * textureLod(mist, at, 0.0);
        weight += share;
      }
    }
    found = weight > 1e-3 ? alike / weight : found;
  }
  if (found.r + found.g + found.b + found.a <= 0.0) {
    discard;
  }
  float grain = grainHere() - 0.5;
  gl_FragColor = found;
  gl_FragColor.rgb = max(gl_FragColor.rgb + grain / 255.0 * step(1e-4, found.a + found.r + found.g + found.b), 0.0);
#ifdef BEHIND
  float part = partedAt(vAt).z;
  vec4 clip = projectionMatrix * vec4(normalize(vec3((2.0 * vAt - 1.0) * lens, -1.0)) * max(part, 1e-9), 1.0);
  gl_FragDepth = part < 1e29 ? clamp(0.5 + 0.5 * clip.z / clip.w, 0.0, 1.0) : 1.0;
#endif
}
`;

export const VEIL_VERTEX = `
attribute vec4 tint;
varying vec4 vTint;
varying vec3 vAt;

void main() {
  vTint = tint;
  vAt = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const VEIL_FRAGMENT = `
${SURVEY}
uniform float fade;
varying vec4 vTint;
varying vec3 vAt;

void main() {
  vec3 at = normalize(vAt);
  vec4 ground = survey(at);
  float edge = fwidth(ground.a) + 1e-4;
  float land = smoothstep(-edge, edge, ground.a);
  float shade = hillshade(at, ground.rgb, 0.07);
  gl_FragColor = vec4(vTint.rgb * shade, vTint.a * land * fade);
  #include <colorspace_fragment>
}
`;

const BROOK_AHEAD = 0.002;

const BLOWN = `
float blownAt(float bend, float front, float spent) {
  float risen = smoothstep(-2.0 * front, 2.0 * front, bend);
  return mix(exp(-(bend + ${real(2 * Math.PI)}) / spent), exp(-max(bend, 0.0) / spent), risen);
}`;

const SWIRL_STEPS = 96;
const SWIRL_FAINT = -5;
const SWIRL_ENTERED = -3.5;
const SWIRL_SWELL = 1.25;
const SWIRL_BLUNT = 0.03;
const SWIRL_SHUT = 0.01;
const SWIRL_VEIL = 0.02;
export const SWIRL_STAR = 0.99;

const ENTERED = `
float entry(vec3 from, vec3 ray, vec3 middle, float ball) {
  vec3 off = from - middle;
  float toward = dot(off, ray);
  float inside = toward * toward - dot(off, off) + ball * ball;
  float met = -toward - sqrt(max(inside, 0.0));
  return inside > 0.0 && met > 0.0 ? met : 1e9;
}`;

export const SWIRL_FRAGMENT = `
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform sampler2D profile;
uniform sampler2D grain;
uniform vec3 eye;
uniform float hollow;
uniform vec4 shape;
uniform vec4 bounds;
uniform vec2 star;
uniform vec3 lamp;
uniform vec4 donor;
uniform vec4 blow;
uniform vec4 weave;
uniform vec2 tile;
uniform vec4 rings[${RING_ROOM}];
uniform float raise;
uniform float broad;
uniform float foot;
uniform float ringed;
uniform float pair;
uniform float texel;
varying vec3 vAt;
uniform float turned;
${GLOWING}
${STARTED}
${TORN}

float shoreAt(float bend) {
  return shape.x * dentAt(bend - turned);
}

vec4 ringAt(float at, float row) {
  float seat = clamp(log(at / shape.x) / shape.z, 0.0, 1.0);
  return texture2D(profile, vec2((seat * (shape.w - 1.0) + 0.5) / shape.w, row));
}

#ifdef ARMED
float armAt(float phase, float share) {
  float part = fract(phase);
  float front = smoothstep(0.0, ${real(WAVE_FRONT)}, part);
  float gone = exp(-${real(WAVE_FADE)} * part) * mix(${real(Math.exp(-WAVE_FADE))}, 1.0, front);
  return 1.0 - share + share * gone * weave.w;
}
#else
float armAt(float phase, float share) {
  return 1.0;
}
#endif

${BLOWN}

vec2 struck(float off, float ring) {
  float deep = (bounds.w - ring) / blow.w;
  if (deep > 3.0) {
    return vec2(0.0);
  }
  float bend = ${real(2 * Math.PI)} * (fract(off * ${real(1 / (2 * Math.PI))} + 0.5) - 0.5);
  float late = max(blow.y, ${real(HEAPING / 2)});
  return exp(-0.5 * deep * deep) * vec2(blownAt(bend, blow.y, blow.z), blownAt(bend - ${real(HEAPING / 2)}, late, blow.z));
}

float raised(float hit) {
  return sqrt(1.0 + (raise * raise - 1.0) * hit);
}

vec2 seatOf(vec2 off, float at, float tall) {
  float rim = log(bounds.w / shape.x);
  float down = off.y > 0.0 ? acos(clamp(off.x / max(length(off), 1e-9), -1.0, 1.0)) : (off.x < 0.0 ? ${real(Math.PI)} : 0.0);
  float along = off.y > 0.0 ? rim : log(at / shape.x);
  return vec2(off.x < 0.0 && off.y <= 0.0 ? 2.0 * rim - along + ${real(Math.PI)} * tall : along + down * tall, cos(down));
}

vec4 stirred(vec2 seat, float at, float bend, float far) {
  vec2 cells = weave.xy;
  float level = clamp(1.5 * log2(shape.y / at), 0.0, ringed - 1.001);
  float low = floor(level);
  float part = level - low;
  vec3 sum = vec3(0.0);
  float kept = 0.0;
  for (int side = 0; side < 2; side++) {
    vec4 ring = rings[int(low) + side];
    float share = ring.w * (side == 0 ? cos(${real(Math.PI / 2)} * part) : sin(${real(Math.PI / 2)} * part));
    float quick = exp2(level - low - float(side));
    float still = exp2(-low - float(side)) * pair;
    kept += share * share;
    for (int turn = 0; turn < 2; turn++) {
      float age = turn == 0 ? ring.x : fract(ring.x + 0.5);
      float seed = turn == 0 ? ring.y : ring.z;
      float slid = ${real(LIFE)} * age * quick;
      vec2 spot = vec2(cells.x * seat.x + 37.0 * seed, cells.y * (bend - slid + ${real(LIFE)} * age * still) + 61.0 * seed);
      float shear = 1.5 * slid * cells.y * seat.y;
      float fine = log2(max(far / at * length(vec2(cells.x + abs(shear), cells.y) * tile) * ${real(FLECK_TEXELS)}, 1e-6));
      vec3 told = textureLod(grain, spot * tile, fine).xyz - 0.5;
      float weight = share * sin(${real(Math.PI)} * age);
      vec2 lean = ${real(FLECK_LEAN)} * told.yz;
      sum += weight * vec3(${real(FLECK_VALUE)} * told.x, lean.x * cells.x + lean.y * shear, lean.y * cells.y);
    }
  }
  return vec4(sum, kept);
}

${ENTERED}

vec3 shaded(vec3 whole, vec4 sum, vec3 ray) {
  vec3 place = whole / sum.w;
  float far = length(place.xz);
  float bend = atan(-place.z, place.x);
  float shore = shoreAt(bend);
  float ring = clamp(far, shore, bounds.w);
  float past = max(far - bounds.w, 0.0) + min(far - shore, 0.0);
  vec4 gas = ringAt(ring, 0.25);
  vec4 work = ringAt(ring, 0.75);
  vec2 seat = seatOf(vec2(place.y, past), ring, gas.w);
  vec4 told = stirred(seat, ring, bend, texel * (length(place - eye)) / sqrt(max(abs(dot(ray, normalize(vec3(place.x / far * past, place.y, place.z / far * past)))), 0.1)));
  float phase = (bend - foot) / ${real(Math.PI)} - gas.z;
  float arm = armAt(phase, work.z);
  float next = armAt(phase + 0.02, work.z);
  float flux = arm * exp(weave.z * told.x - 0.5 * weave.z * weave.z * told.w);
  float climb = 6.25 * log(next / arm);
  float rise = 0.125 * gas.w;
  vec2 hit = struck(bend - foot, ring);
  float more = (raise * raise - 1.0) / (2.0 + 2.0 * (raise * raise - 1.0) * hit.y);
  float swept = more * (struck(bend - foot + 0.02, ring).y - hit.y) * 50.0;
  float heaped = more * hit.y * (bounds.w - ring) * ring / (blow.w * blow.w);
  float slope = gas.w * (heaped + climb * work.w / ${real(Math.PI)} * seat.y + 0.125 * weave.z * told.y);
  float aside = gas.w * (climb / ${real(Math.PI)} + swept + 0.125 * weave.z * told.z);
  vec2 out2 = vec2(past, place.y) / max(length(vec2(past, place.y)), 1e-9);
  vec2 lying = out2 - vec2(abs(out2.y) * (gas.w + rise), 0.0) - slope * vec2(out2.y, -out2.x);
  float dip = 0.5 * bounds.z / ring;
  float grazed = 0.42 * bounds.z / ring;
  float tilted = -dot(lying, vec2(1.0, place.y / ring));
  float facing = abs(out2.y) * grazed + 0.5 * (tilted + sqrt(tilted * tilted + dip * dip));
  float spread = gas.w * 0.125 * weave.z * sqrt(told.w) * star.y;
  float usual = grazed + 0.5 * (rise + sqrt(rise * rise + dip * dip + 0.64 * spread * spread));
  float caught = facing / usual;
  vec3 round = vec3(place.x, 0.0, place.z) / max(far, 1e-6);
  vec3 onward = vec3(round.z, 0.0, -round.x);
  vec3 lean = normalize(lying.x * round + vec3(0.0, lying.y, 0.0) - aside * onward);
  vec3 mate = vec3(-1.0, 0.0, 0.0) - place;
  float near = dot(mate, mate);
  float aimed = dot(lean, mate) / sqrt(near);
  float given = 0.5 * (aimed + sqrt(aimed * aimed + broad * broad / near)) / near;
  float warmth = pow(work.x, 4.0) * flux + pow(work.y, 4.0) * caught
    + donor.w * given + blow.x * hit.x;
  float limb = sum.x > 0.0 ? min(sum.y / sum.x, 1.25) : 0.5;
  float thin = max(star.x * pow(0.5 * bounds.z / length(place), 2.0), 0.5 * warmth);
  float heat = ${real(HEAT_UNIT)} * pow(warmth, 0.25);
  float dusty = ${real(DUST_SENT)} * clamp((${real(DUSTY[1])} - heat) / ${real(DUSTY[1] - DUSTY[0])}, 0.0, 1.0);
  vec3 light = glowAt(warmth * limb) * sum.x + glowAt(thin) * sum.z;
  return light + sum.w * dusty * (lamp * pow(bounds.z / ring, 2.0) * facing + donor.rgb * given);
}

void main() {
  float reach = length(vAt - eye);
  vec3 ray = (vAt - eye) / reach;
  float level = max(dot(ray.xz, ray.xz), 1e-9);
  float toward = dot(vAt.xz, ray.xz);
  float inside = toward * toward - level * (dot(vAt.xz, vAt.xz) - bounds.x * bounds.x);
  float steep = abs(ray.y) > 1e-6 ? ray.y : 1e-6;
  float top = (sign(steep) * bounds.y - vAt.y) / steep;
  float bottom = (-sign(steep) * bounds.y - vAt.y) / steep;
  float root = sqrt(max(inside, 0.0));
  float gone = max(max((-toward - root) / level, bottom), -reach);
  float last = min((-toward + root) / level, top);
  last = min(last, entry(eye, ray, vec3(0.0), ${real(SWIRL_STAR)} * bounds.z) - reach);
  if (inside <= 0.0 || last <= gone) {
    discard;
  }
  float clear = 1.0;
  float leap = 0.0;
  int layerAt = 0;
  vec3 places[2] = vec3[2](vec3(0.0), vec3(0.0));
  vec4 sums[2] = vec4[2](vec4(0.0), vec4(0.0));
  for (int index = 0; index < ${SWIRL_STEPS}; index++) {
    if (gone >= last || clear < ${real(SWIRL_SHUT)}) {
      break;
    }
    float haste = 1.0 + float(index) / ${real(SWIRL_STEPS / 4)};
    vec3 at = vAt + ray * gone;
    float far = length(at.xz);
    float bend = atan(-at.z, at.x);
    float shore = shoreAt(bend);
    float ring = clamp(far, shore, bounds.w);
    vec4 gas = ringAt(ring, 0.25);
    float past = max(far - bounds.w, 0.0) + min(far - shore, 0.0);
    float height = length(vec2(at.y, past));
    float phase = (bend - foot) / ${real(Math.PI)} - gas.z;
    float lift = raise > 1.0 ? raised(struck(bend - foot, ring).y) : 1.0;
    float tall = ${real(SWIRL_SWELL)} * lift * gas.y * ring;
    float layer = tall * tall / max(height, 0.8 * tall);
    float excess = gas.x - 0.5 * pow(height / tall, 2.0) + log(layer / ring);
    bool close = excess > ${real(SWIRL_FAINT)};
    if (close) {
      vec3 told = stirred(seatOf(vec2(at.y, past), ring, gas.w), ring, bend, max(texel * (reach + gone), ${real(SWIRL_BLUNT)} * ring)).xyz;
      float swell = pow(armAt(phase, ringAt(ring, 0.75).z), 0.125) * exp(0.125 * weave.z * told.x);
      tall *= min(swell / ${real(SWIRL_SWELL)}, 1.0);
      layer = tall * tall / max(height, 0.8 * tall);
      excess = gas.x - 0.5 * pow(height / tall, 2.0) + log(layer / ring);
    }
    float outward = dot(at.xz, ray.xz) / max(far, 1e-6);
    if (excess < ${real(SWIRL_FAINT)}) {
      float under = sqrt(max(height * height - 2.0 * tall * tall * (${real(SWIRL_FAINT)} - excess), 0.0));
      float nearing = past == 0.0
        ? under / ring * outward - sign(at.y) * ray.y
        : -(at.y * ray.y + past * outward) / max(height, 1e-6);
      leap = min(max((height - under) / max(1.1 * nearing, 0.3), 0.5 * haste * layer), close ? ${real(SWIRL_BLUNT)} * haste * ring : 0.4 * ring + 0.5 * height);
      gone += leap;
      layerAt = sums[0].w > ${real(SWIRL_VEIL)} ? 1 : 0;
      continue;
    }
    if (excess > ${real(SWIRL_ENTERED)} && leap > 0.1 * layer) {
      leap *= 0.5;
      gone -= leap;
      continue;
    }
    leap = 0.0;
    float across = abs(at.y * ray.y + past * outward) / max(height, 1e-6);
    float pace = min(0.6 * layer / max(across, 0.15), last - gone);
    float thick = exp(excess) / layer;
    pace = min(pace, max(0.7 / thick, 0.08 * haste * layer));
    vec3 mid = at + ray * 0.5 * pace;
    float midFar = length(mid.xz);
    float midHeight = length(vec2(mid.y, max(midFar - bounds.w, 0.0) + min(midFar - shore, 0.0)));
    thick = exp(gas.x - 0.5 * pow(midHeight / tall, 2.0)) / ring;
    float took = clear * (1.0 - exp(-thick * pace));
    float shone = abs(mid.y) * ring / max(midFar, ring);
    float sunk = exp(gas.x - 0.5 * pow(shone / tall, 2.0)) * layer / ring;
    float lit = exp(-sunk / (0.42 * bounds.z / ring + 0.125 * gas.w));
    places[layerAt] += took * mid;
    sums[layerAt] += took * vec4(1.0 - lit, (1.0 - lit) * (0.75 * thick * layer + 0.5), lit, 1.0);
    clear -= took;
    gone += pace;
  }
  float took = 1.0 - clear;
  float cover = clear < ${real(SWIRL_SHUT)} ? 1.0 : took;
  if (cover < 0.002) {
    discard;
  }
  vec3 light = shaded(places[0], sums[0], ray);
  if (sums[1].w > 0.0) {
    light += shaded(places[1], sums[1], ray);
  }
  light *= cover / took;
  vec3 place = (places[0] + places[1]) / took;
  gl_FragColor = vec4(light, cover);
  float away = distance(place, eye);
  place = eye + (place - eye) * max(1.0, 1.001 * hollow / max(away, 1e-6));
  vec4 seen = projectionMatrix * (modelViewMatrix * vec4(place, 1.0));
  gl_FragDepth = clamp(0.5 * seen.z / seen.w + 0.5, 0.0, 1.0);
  ${POURED}
}
`;

const STREAM_STEPS = 128;
const STREAM_EVEN = 48;
const STREAM_PACE = 0.35;
const STREAM_FADED = 3;
const STREAM_LEAST = 0.01;
const STREAM_BLUNT = 0.3;
const WALL_SOFT = 0.05;
const TONGUE_FADED = 2.5;
const TONGUE_ENTERED = 0.05;
const TONGUE_RISEN = 0.15;
export const STREAM_STIRRED = 0.05;

export const STREAM_VERTEX = `
uniform vec3 eye;
uniform vec4 ends;
varying vec3 vAt;

void main() {
  vAt = position;
  vec3 ray = normalize(position - eye);
  float near = length(eye) - ends.y;
  vec4 placed = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  vec4 front = projectionMatrix * modelViewMatrix * vec4(eye + max(near, 1e-3) * ray, 1.0);
  placed.z = near > 1e-3 ? front.z / front.w * placed.w : -placed.w;
  gl_Position = placed;
}
`;

export const STREAM_FRAGMENT = `
uniform vec3 eye;
uniform float flow;
uniform vec2 field;
uniform vec4 ends;
uniform float shut;
uniform vec4 depths;
uniform vec3 lights[4];
uniform vec2 lifted;
uniform vec3 smoke;
varying vec3 vAt;
${FOOTED}
${FRAYED}
${STARTED}
${ENTERED}
${GLINTING}

vec4 gasAt(vec3 at, vec3 ray) {
  float side = dot(at, level) < 0.0 ? -1.0 : 1.0;
  float far = length(at);
  vec3 seat = side * (pole * at) / far;
  float across = max(sqrt(1.0 - min(seat.y * seat.y, 1.0)), 1e-3);
  float shell = field.x * (1.0 / far - field.y * far * far);
  if (shell < 1e-3) {
    return vec4(0.0, 0.05 * far, 0.0, 1.0);
  }
  float bent = min(across * across * shell, 0.9999);
  float inner = asin(sqrt(bent));
  vec3 off = footAt(seat, inner);
  float up = 2.0 * seat.y * shell / (far * far);
  float along = across * field.x * (1.0 / (far * far) + 2.0 * field.y * far) / far;
  float strong = length(vec2(up, along));
  float steep = far * across * strong;
  float thin = 2.0 * sqrt(bent * (1.0 - bent)) / (steep * foot.y);
  float broad = far * max(across, ${real(STREAM_BLUNT)}) / foot.w;
  vec2 past = max(abs(off.xy) - ${real(STREAM_FADED)}, 0.0);
  float dense = 0.0;
  float sunk = 0.0;
  float gap = 1e9;
  if (past.x + past.y > 0.0) {
    vec2 gaps = past * vec2(thin, broad);
    if (off.x > 0.0) {
      float edge = sin(inner - past.x / foot.y);
      gaps.x = (bent - edge * edge) / steep;
    }
    gap = 0.7 * length(gaps);
  } else {
    gap = 0.0;
    dense = exp(-dot(off.xy, off.xy)) * strong * ends.z * smoothstep(0.0, ${real(STREAM_POLAR)} * foot.x, bent);
  }
#ifdef TONGUED
  float deep = off.x / foot.y;
  vec4 tongue;
  float aside = tongueAt(deep, off.z + (side < 0.0 ? ${real(Math.PI)} : 0.0), tongue);
  float bends = ${real(TONGUE_CURVED)} / (thin * foot.y);
  float slim = root.z * ${real(TONGUE_WIDE)} / length(vec2(1.0 / (far * across), bends));
  float entered = smoothstep(${real(-TONGUE_ENTERED)}, ${real(TONGUE_ENTERED)}, deep);
  float left = max(abs(aside) - ${real(TONGUE_FADED)}, 0.0) * slim;
  left += max(-deep - ${real(TONGUE_ENTERED)}, 0.0) * thin * foot.y;
  if (left > 0.0 || tongue.y <= 0.0) {
    gap = min(gap, 0.7 * max(left, tongue.y <= 0.0 ? 0.1 * far : 0.0));
  } else {
    gap = 0.0;
    float rooted = 2.0 * field.x * field.y + field.x;
    float footed = sqrt(4.0 * (1.0 - bent) + bent * rooted * rooted);
    float landing = (inner - tongue.z) * ${real(1 / TONGUE_LONG)} / root.z;
    float tall = mix(${TONGUE_HIGH.map(real).join(", ")}, smoothstep(0.0, ${real(TONGUE_RISEN)}, deep));
    float lift = dot(at, level) / (far * tall);
    float sheet = tongue.y * entered * exp(-aside * aside);
    dense += sheet * exp(-landing * landing) * strong / footed;
    sunk = sheet * root.z * ${real(2 * TONGUE_LONG)} * sin(tongue.z) * exp(-lift * lift) / (tall * far * far * (1.0 + exp(2.4 * landing)));
    broad = min(broad, slim);
  }
#endif
  if (gap > 0.0) {
    return vec4(0.0, clamp(gap, ${real(STREAM_LEAST)} * far, 0.2 * far), 0.0, 1.0);
  }
  float quick = sqrt((max(1.0 / far - ends.x, 0.0) + ends.w) / (1.0 - ends.x + ends.w));
  float remains = clamp(far * ends.x, 0.0, 1.0);
  float gone = ${real(2 / Math.PI)} * (acos(sqrt(remains)) + sqrt(remains * (1.0 - remains)));
  broad = min(broad, ${real((2 * Math.PI) / (24 * STREAM_STRANDS))} * far * max(across, ${real(STREAM_BLUNT)}));
  vec3 outward = vec3(seat.x * seat.y, -across * across, seat.z * seat.y) / across;
  vec3 sight = side * (pole * ray);
  float whole = max(dense + sunk, 1e-20);
  vec3 course = (dense * (up * seat + along * outward) / strong + sunk * seat) / whole;
  float haste = -quick * dot(course, sight);
  float through = abs(dot(along * seat - up * outward, sight)) / strong;
  whole *= frayed(inner, off.z, gone - flow, ${real(STREAM_FRAY)}) / quick;
  return vec4(whole, ${real(STREAM_PACE)} * min(thin / max(through, ${real(STREAM_BLUNT)}), broad), haste, 0.0);
}

void main() {
  vec3 ray = normalize(vAt - eye);
  float toward = dot(eye, ray);
  float inside = toward * toward - dot(eye, eye) + ends.y * ends.y;
  if (inside <= 0.0) {
    discard;
  }
  float gone = max(-toward - sqrt(inside), 0.0);
  float last = min(-toward + sqrt(inside), entry(eye, ray, vec3(0.0), 1.0));
  float sinking = dot(ray, level);
  float plane = abs(sinking) > 1e-6 ? -dot(eye, level) / sinking : 1e9;
  float open = 1.0;
  if (plane > 0.0 && plane < 1e8) {
    vec3 crossed = eye + ray * plane;
    vec3 turned = pole * crossed;
    open -= smoothstep(0.94, 1.02, length(crossed) * shut / dentAt(atan(turned.z, turned.x)));
  }
  float clear = plane < gone ? open : 1.0;
  vec4 sum = vec4(0.0);
  float veil = 0.0;
  float sent = 0.0;
  vec4 gas = gasAt(eye + ray * gone, ray);
  for (int index = 0; index < ${STREAM_STEPS}; index++) {
    if (gone >= last || clear < 0.01) {
      break;
    }
    float ahead = plane - gone;
    if (ahead > 0.0 && ahead < 2e-4) {
      gone = plane + 1e-4;
      gas = gasAt(eye + ray * gone, ray);
      clear *= open;
    }
    float pace = min(gas.y * (gas.w > 0.5 ? 1.0 : max(1.0, float(index) / ${real(STREAM_EVEN)})), last - gone);
    pace = ahead > 2e-4 ? min(pace, ahead - 1e-4) : pace;
    vec4 next = gasAt(eye + ray * (gone + pace), ray);
    if (gas.w > 0.5 && next.w < 0.5 && pace > 2.0 * next.y) {
      gas.y = 0.5 * pace;
      continue;
    }
    if (gas.w + next.w < 0.5) {
      float spread = max(abs(next.z - gas.z) / pace, ${real(STREAM_STIRRED)});
      float dense = (gas.x * gas.x + gas.x * next.x + next.x * next.x) / 3.0;
      sum += clear * pace * spread * (1.0 - exp(-min(depths * dense / spread, 60.0)));
#ifdef LIFTED
      vec3 place = eye + ray * (gone + 0.5 * pace);
      float far = length(place);
      float cosine = -dot(place, ray) / far;
      float laden = 0.5 * (gas.x + next.x) * lifted.y * smoothstep(${real(1 - WALL_SOFT)}, ${real(1 + WALL_SOFT)}, far / lifted.x);
      float took = clear * (1.0 - exp(-laden * pace));
      veil += took;
      sent += took * (${lobes(DUST_LOBES[1])}) / (far * far);
      clear -= took;
#endif
    }
    gas = next;
    gone += pace;
  }
  gl_FragColor = vec4(lights[0] * sum.x + lights[1] * sum.y + lights[2] * sum.z + lights[3] * sum.w, 0.0);
#ifdef MEASURED
  gl_FragColor += vec4(smoke * sent, veil);
#else
  gl_FragColor.rgb = 1.0 - (1.0 - smoke * veil) * exp(-gl_FragColor.rgb);
#endif
${SENT}
#ifndef MEASURED
  gl_FragColor.a = max(dot(gl_FragColor.rgb, vec3(1.0 / 3.0)), veil);
#endif
}
`;

const BROOK_STEPS = 64;
const BROOK_GRAZED = 0.2;
const BROOK_MERGED = 0.5;
const BROOK_BRIMMED = 0.03;
const BROOK_LEAPT = 3;

export const BROOK_FRAGMENT = `
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform sampler2D map;
uniform vec3 eye;
uniform vec4 frame;
uniform vec4 neck;
uniform vec4 pulls;
uniform vec4 ends;
uniform vec4 lamps[3];
uniform float warms[3];
uniform vec3 wall;
varying vec3 vAt;
${GLOWING}
${STARTED}

${ENTERED}

vec4 toldAt(vec3 at) {
  return texture2D(map, (vec2(at.x, -at.z) - frame.xy) * frame.zw);
}

vec4 thickAt(vec3 at, out float under) {
  under = 0.0;
  vec4 told = toldAt(at);
  float up = at.y / (neck.w * neck.w);
  vec4 falling = vec4(told.y, -up, -told.z, told.x - 0.5 * up * at.y);
  float past = smoothstep(neck.x - 2.0 * ends.w, neck.x + ends.w, at.x);
  if (past < 1.0) {
    vec3 mate = at - vec3(1.0, 0.0, 0.0);
    vec3 off = vec3(at.x - pulls.y, 0.0, at.z);
    float near = length(at);
    float far = length(mate);
    vec3 pull = pulls.x / (near * near * near) * at + pulls.y / (far * far * far) * mate - off;
    float fallen = -pulls.x / near - pulls.y / far - 0.5 * dot(off, off);
    float fade = 1.0 - smoothstep(0.0, neck.y, neck.x - at.x);
    vec4 held = vec4(-pull / pulls.w, mix(ends.z, neck.z, fade) - (fallen - pulls.z) / pulls.w);
    under = at.x < neck.x ? pulls.z - fallen : 0.0;
    return mix(held, falling, past);
  }
  return falling;
}

void main() {
  float reach = length(vAt - eye);
  vec3 ray = (vAt - eye) / reach;
  vec3 slant = mix(vec3(-1.0), vec3(1.0), greaterThanEqual(ray, vec3(0.0))) * max(abs(ray), vec3(1e-6));
  vec3 low = (vec3(frame.x, -ends.x, -(frame.y + 1.0 / frame.w)) - eye) / slant;
  vec3 high = (vec3(frame.x + 1.0 / frame.z, ends.x, -frame.y) - eye) / slant;
  vec3 near = min(low, high);
  vec3 away = max(low, high);
  float gone = max(max(max(near.x, near.y), near.z), 0.0);
  float last = min(min(min(away.x, away.y), away.z), entry(eye, ray, vec3(1.0, 0.0, 0.0), ends.y));
  float faint = ends.z;
  float slim = neck.w;
  float clear = 1.0;
  float leap = 0.0;
  float under = 0.0;
  vec3 whole = vec3(0.0);
  for (int index = 0; index < ${BROOK_STEPS}; index++) {
    if (gone >= last || clear < 0.01) {
      break;
    }
    vec3 at = eye + ray * gone;
    bool rooted = at.x < neck.x;
    vec4 gas = thickAt(at, under);
    if (leap > 0.1 * slim && (under > 0.0 || gas.w > faint + ${real(BROOK_LEAPT)})) {
      leap *= 0.5;
      gone -= leap;
      continue;
    }
    leap = 0.0;
    float along = dot(gas.xyz, ray);
    if (under > 0.0 && (along > ${real(BROOK_GRAZED)} * length(gas.xyz) || under > ${real(BROOK_BRIMMED)})) {
      break;
    }
    float haste = 1.0 + float(index) / ${real(BROOK_STEPS / 4)};
    if (gas.w < faint) {
      leap = (faint - gas.w) / max(length(gas.xyz), 1e-3);
      leap = rooted ? leap / (1.0 + leap / length(at)) : leap;
      leap = max(leap, 0.5 * haste * slim);
      float gate = (neck.x + ends.w - at.x) / slant.x;
      leap = !rooted && gate > 0.0 ? min(leap, gate + 0.3 * slim) : leap;
      gone += leap;
      continue;
    }
    float thick = exp(min(gas.w, 20.0));
    float pace = min(0.5 * haste * min(slim, 2.0 / max(abs(along), 1e-3)), max(0.7 / thick, 0.03 * haste * slim));
    pace = rooted && under < 0.0 && along > 0.0 ? min(pace, max(-under / (pulls.w * along), 0.02 * slim)) : pace;
    pace = min(pace, last - gone);
    thick = exp(min(gas.w + 0.5 * pace * along, 20.0));
    float took = clear * (1.0 - exp(-thick * pace));
    whole += took * (at + 0.5 * pace * ray);
    clear -= took;
    gone += pace;
  }
  float took = 1.0 - clear;
  float cover = clear < 0.01 ? 1.0 : took;
  if (cover < 0.001) {
    discard;
  }
  vec3 place = whole / took;
  if (wall.x > 0.0) {
    float off = length(place.xz - vec2(1.0, 0.0)) - wall.x;
    cover *= smoothstep(0.0, ${real(BROOK_MERGED)} * wall.y, off - wall.z * wall.y);
    if (cover < 0.001) {
      discard;
    }
  }
  vec3 lean = -normalize(thickAt(place, under).xyz + vec3(0.0, 1e-9, 0.0));
  vec4 told = toldAt(place);
  float warm = told.w;
  float middle = told.x + 0.5 * ends.w * ends.w * dot(told.yz, told.yz);
  float shut = 1.0 - exp(-ends.w * exp(min(middle, 20.0)));
  for (int index = 0; index < (wall.x > 0.0 ? 1 : 3); index++) {
    vec3 way = lamps[index].xyz - place;
    float far = max(length(way), 1e-6);
    float wide = lamps[index].w;
    float facing = dot(lean, way) / far;
    float broad = 0.5 * wide / max(far, wide);
    float faced = 0.5 * (facing + sqrt(facing * facing + broad * broad));
    warm += warms[index] * pow(wide / max(far, wide), 2.0) * mix(0.25, faced, shut);
  }
  if (wall.x > 0.0) {
    vec2 back = vec2(1.0, 0.0) - place.xz;
    float far = length(back);
    float off = max(far - wall.x, 0.0);
    float sky = wall.y / sqrt(off * off + wall.y * wall.y);
    float beside = 1.0 - sqrt(1.0 - min(sky * sky, 1.0));
    float facing = sky * dot(lean.xz, back) / far;
    float onward = 0.5 + 0.5 * dot(lean.xz, vec2(-back.y, back.x)) / far;
    float faced = 0.5 * (facing + sqrt(facing * facing + beside * beside));
    warm += (warms[1] + warms[2] * onward) * mix(0.5 * beside, faced, shut);
  }
  gl_FragColor = vec4(glowAt(limbed(warm, abs(dot(lean, ray)), cover)) * cover, cover);
  vec4 seen = projectionMatrix * (modelViewMatrix * vec4(place - ${real(BROOK_AHEAD)} * ray, 1.0));
  gl_FragDepth = clamp(0.5 * seen.z / seen.w + 0.5, 0.0, 1.0);
  ${POURED}
}
`;

const SPLASH_WHOLE = 0.3;

export const SPLASH_FRAGMENT = `
uniform vec3 eye;
uniform vec3 blow;
uniform vec4 span;
varying vec3 vAt;
${GLOWING}
${STARTED}
${BLOWN}

void main() {
  vec3 out3 = normalize(vAt);
  float bend = span.y * (atan(-out3.z, out3.x) - span.x);
  bend -= ${real(2 * Math.PI)} * floor(bend / ${real(2 * Math.PI)} + 0.5);
  float up = asin(clamp(out3.y, -1.0, 1.0)) / span.z;
  float side = bend / blow.y;
  float spread = exp(-0.5 * up * up);
  float warm = spread * (blow.x * exp(-0.5 * side * side) + span.w * blownAt(bend, blow.y, blow.z));
  float facing = max(dot(out3, normalize(eye - vAt)), 0.0);
  gl_FragColor = vec4(glowAt(limbed(warm, facing, 1.0)), 0.0);
#ifndef MEASURED
  gl_FragColor.a = smoothstep(0.0, ${real(SPLASH_WHOLE)}, warm / blow.x);
  gl_FragColor.rgb *= gl_FragColor.a;
#endif
  ${POURED}
}
`;

export const HUSK_VERTEX = `
varying vec3 vPlace;

void main() {
  vec4 placed = modelMatrix * vec4(position, 1.0);
  vPlace = placed.xyz;
  gl_Position = projectionMatrix * viewMatrix * placed;
}
`;

export const HUSK_FRAGMENT = `
${NOISE}
uniform mat4 modelMatrix;
uniform vec3 warm;
uniform vec3 keen;
uniform float might;
uniform float thin;
uniform uint salt;
varying vec3 vPlace;

float wisps(vec3 at) {
  return max(0.75 + 0.6 * noise(3.0 * at, salt) + 0.35 * noise(9.0 * at, salt + 7u), 0.2);
}

void main() {
  vec3 ray = normalize(vPlace - cameraPosition);
  vec3 off = cameraPosition - modelMatrix[3].xyz;
  float ball = length(modelMatrix[0].xyz);
  float toward = dot(off, ray);
  float graze = sqrt(max(1.0 - (dot(off, off) - toward * toward) / (ball * ball), 0.0));
  mat3 inward = transpose(mat3(modelMatrix));
  float lit = wisps(normalize(inward * (off + ray * (ball * graze - toward))));
  if (dot(off, off) > ball * ball) {
    lit += wisps(normalize(inward * (off - ray * (ball * graze + toward))));
  }
  float path = thin / max(graze, thin);
  vec3 hue = mix(keen, warm, smoothstep(0.15, 0.85, path));
  gl_FragColor = vec4(hue * might * pow(path, 1.8) * lit, 1.0);
  #include <colorspace_fragment>
}
`;

export const NEBULA_ROOM = 6;

export const NEBULA_FRAGMENT = `
uniform vec3 eye;
uniform float outs[${NEBULA_ROOM}];
uniform vec3 sent[${NEBULA_ROOM}];
varying vec3 vAt;
${STARTED}

void main() {
  vec3 ray = normalize(vAt - eye);
  float along = -dot(eye, ray);
  vec3 near = eye + along * ray;
  float off = dot(near, near);
  vec3 light = vec3(0.0);
  float before = 0.0;
  for (int at = 0; at < ${NEBULA_ROOM}; at++) {
    float wide = sqrt(max(outs[at] * outs[at] - off, 0.0));
    float path = max(along + wide, 0.0) - max(along - wide, 0.0);
    light += sent[at] * max(path - before, 0.0);
    before = path;
  }
  gl_FragColor = vec4(light, 0.0);
${SENT}
}
`;

export const SCREEN_VERTEX = `
varying vec2 vAt;

void main() {
  vAt = 0.5 * position.xy + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const GATHER_FRAGMENT = `
uniform sampler2D from;
uniform vec2 texel;
uniform float first;
varying vec2 vAt;
${SOUND}

vec3 taken(vec2 at) {
  vec4 found = soundOf(texture2D(from, at));
  return found.rgb * mix(1.0, found.a, first);
}

void main() {
  vec3 sum = taken(vAt + texel * vec2(-1.0, -1.0)) + taken(vAt + texel * vec2(1.0, -1.0))
    + taken(vAt + texel * vec2(-1.0, 1.0)) + taken(vAt + texel * vec2(1.0, 1.0));
  gl_FragColor = vec4(0.25 * sum, 1.0);
}
`;

export const SPREAD_FRAGMENT = `
uniform sampler2D from;
uniform vec2 texel;
varying vec2 vAt;

void main() {
  vec3 sum = 4.0 * texture2D(from, vAt).rgb;
  sum += 2.0 * (texture2D(from, vAt + texel * vec2(1.0, 0.0)).rgb + texture2D(from, vAt - texel * vec2(1.0, 0.0)).rgb
    + texture2D(from, vAt + texel * vec2(0.0, 1.0)).rgb + texture2D(from, vAt - texel * vec2(0.0, 1.0)).rgb);
  sum += texture2D(from, vAt + texel).rgb + texture2D(from, vAt - texel).rgb
    + texture2D(from, vAt + texel * vec2(1.0, -1.0)).rgb + texture2D(from, vAt + texel * vec2(-1.0, 1.0)).rgb;
  gl_FragColor = vec4(sum / 16.0, 1.0);
}
`;

export const BLAZE_ROOM = 4;
const COVER_WAYS = 32;
export const SLITS = 24;
const SLITS_NEAR = 4;
const GLARE_NEAR = { pixels: 96, balls: 5, inner: 0.33 };
export const SLIT_LIFTS = Array.from({ length: SLITS }, (_, slit) => (2 * slit + 1) / SLITS - 1);
export const SLIT_WINGS = SLIT_LIFTS.map((lift) => Math.sqrt(1 - lift ** 2));
const IRIS_LEAN = 0.2;
const IRIS_SOFT = 0.05;
const FAN_WIDTH = IRIS_FAN / Math.sqrt(6);
const RAY_REACH = 25;
const GHOST_LEAST = 1.5e-5;

const IRIS_SIDES = Array.from({ length: BLADES / 2 }, (_, side) => {
  const angle = IRIS_LEAN + (2 * Math.PI * side) / BLADES;
  return `vec2(${real(Math.cos(angle))}, ${real(Math.sin(angle))})`;
});

export const GHOST_VERTEX = `
attribute vec2 image;
attribute vec2 waist;
attribute vec2 exit;
attribute vec3 light;
uniform vec2 star;
uniform float wide;
uniform float grain;
uniform float iris;
uniform vec2 lens;
uniform vec3 tint;
varying vec2 vWaist;
varying vec2 vExit;
varying vec2 vEntry;
varying float vSoft;
varying vec3 vLight;

void main() {
  float spread = abs(waist.y - waist.x * image.y / image.x) * wide + abs(waist.x / image.x) * grain;
  vSoft = spread + ${real(IRIS_SOFT)} * iris;
  vWaist = position.xy * (iris + vSoft);
  vEntry = (vWaist - waist.y * star) / waist.x;
  vExit = exit.x * vEntry + exit.y * star;
  vLight = tint * light * (iris * iris / (iris * iris + spread * spread));
  gl_Position = max(vLight.r, max(vLight.g, vLight.b)) < ${real(GHOST_LEAST)}
    ? vec4(2.0, 2.0, 2.0, 1.0)
    : vec4((image.x * vEntry + image.y * star) / lens, 0.0, 1.0);
}
`;

export const GHOST_FRAGMENT = `
uniform float iris;
uniform vec2 rims;
varying vec2 vWaist;
varying vec2 vExit;
varying vec2 vEntry;
varying float vSoft;
varying vec3 vLight;

void main() {
  float apart = 0.0;
${IRIS_SIDES.map((side) => `  apart = max(apart, abs(dot(vWaist, ${side})));`).join("\n")}
  float reach = ${real(Math.cos(Math.PI / BLADES))} * iris;
  float open = 1.0 - smoothstep(reach - vSoft, reach + vSoft, apart);
  open *= 1.0 - smoothstep(0.9, 1.0, length(vEntry) / rims.x);
  open *= 1.0 - smoothstep(0.9, 1.0, length(vExit) / rims.y);
  gl_FragColor = vec4(vLight * open, 1.0);
}
`;

const METER_STEPS = [1, METER_GRID[0]].map(
  (row) =>
    `vec2(${[0.7548776662466927, 0.5698402909980532].map((step) => (row * step) % 1).join(", ")})`,
);

const GLARING = `
uniform vec2 scatter;
uniform float grain;
uniform vec4 blazes[${BLAZE_ROOM}];
uniform vec3 blazeTints[${BLAZE_ROOM}];
uniform vec4 covers[${BLAZE_ROOM}];
uniform float bared[${BLAZE_ROOM}];
uniform vec4 veils[${BLAZE_ROOM}];
uniform vec4 slits[${(BLAZE_ROOM * SLITS) / 4}];

const vec4 SLIT_WINGS[${SLITS / 4}] = vec4[](${Array.from(
  { length: SLITS / 4 },
  (_, group) =>
    `vec4(${SLIT_WINGS.slice(4 * group, 4 * group + 4)
      .map(real)
      .join(", ")})`,
).join(", ")});

float openRound(vec3 from, vec3 cover, vec3 star, float ball, float hidden) {
  float gap = length(from);
  vec3 outward = gap > 1e-9 ? from / gap : normalize(cross(star, vec3(0.0, 1.0, 0.0)));
  vec2 heart = vec2(dot(cover, outward) - gap, dot(cover, cross(star, outward)));
  bool past = gap > ball;
  float wide = past ? asin(ball / gap) : 3.1415927;
  float sum = 0.0;
  for (int at = 0; at < ${COVER_WAYS}; at++) {
    float turn = 3.1415927 * ((float(at) + 0.5) / ${real(COVER_WAYS)} - 0.5);
    float angle = past ? wide * sin(turn) : 2.0 * turn;
    float weight = past ? 0.5 * wide * cos(turn) : 1.0;
    vec2 way = vec2(-cos(angle), sin(angle));
    float middle = -gap * way.x;
    float chord = sqrt(max(ball * ball - gap * gap + middle * middle, 0.0));
    float first = max(middle - chord, grain);
    float last = max(middle + chord, first);
    float nearest = dot(heart, way);
    float shade = sqrt(max(hidden * hidden - dot(heart, heart) + nearest * nearest, 0.0));
    float shut = clamp(nearest - shade, first, last);
    float opened = clamp(nearest + shade, shut, last);
    sum += weight * log(last * shut / (first * opened));
  }
  return sum * ${real(2 / COVER_WAYS)};
}

float slitRound(vec3 from, int index) {
  vec4 star = blazes[index];
  vec4 veil = veils[index];
  float lift = dot(from, veil.xyz) / star.w;
  float aside = dot(from, cross(star.xyz, veil.xyz)) / star.w;
  float sum = 0.0;
  if (lift * lift + aside * aside > ${real(SLITS_NEAR ** 2)}) {
    for (int group = 0; group < ${SLITS / 4}; group++) {
      vec4 seen = slits[index * ${SLITS / 4} + group] * SLIT_WINGS[group];
      float open = dot(seen, vec4(1.0));
      if (open > 0.0) {
        float at = (8.0 * float(group) + 4.0 + dot(seen, vec4(-3.0, -1.0, 1.0, 3.0)) / open) / ${real(SLITS)} - 1.0;
        float off = (lift - at) * (lift - at);
        float far = off + aside * aside;
        sum += 2.0 * open / far * (1.0 + (1.0 - at * at) * (3.0 * aside * aside - off) / (3.0 * far * far));
      }
    }
    return sum * ${real(2 / (Math.PI * SLITS))} / veil.w;
  }
  for (int slit = 0; slit < ${SLITS}; slit++) {
    float seen = slits[index * ${SLITS / 4} + slit / 4][slit % 4];
    if (seen > 0.0) {
      float at = (2.0 * float(slit) + 1.0) / ${real(SLITS)} - 1.0;
      float wing = SLIT_WINGS[slit / 4][slit % 4];
      float apart = length(vec2(lift - at, max(${real(1 / SLITS)}, grain / star.w)));
      sum += seen * (atan((aside + wing) / apart) - atan((aside - wing) / apart)) / apart;
    }
  }
  return sum * ${real(2 / (Math.PI * SLITS))} / veil.w;
}

float farOf(float off, float wide) {
  float reach = max(${real(GLARE_NEAR.pixels)} * grain, ${real(GLARE_NEAR.balls)} * wide);
  return smoothstep(${real(GLARE_NEAR.inner)}, 1.0, sqrt(off) / reach);
}

vec3 glareOf(int index, vec3 apart, float off) {
  vec4 blaze = blazes[index];
  vec4 cover = covers[index];
  float disc = blaze.w * blaze.w;
  float share = disc / max(off - disc, 2.0 * blaze.w * grain + grain * grain);
  float near = veils[index].w > 0.0
    ? slitRound(apart, index)
    : cover.w > 0.0
    ? openRound(apart, cover.xyz - blaze.xyz, blaze.xyz, blaze.w, cover.w) / bared[index]
    : (share > 1e-3 ? log(1.0 + share) : share);
  return blazeTints[index] * (scatter.y / disc) * near;
}
`;

export const GLARE_FRAGMENT = `
uniform vec2 lens;
varying vec2 vAt;
${GLARING}

void main() {
  vec3 ray = normalize(vec3((2.0 * vAt - 1.0) * lens, -1.0));
  vec3 light = vec3(0.0);
  for (int index = 0; index < ${BLAZE_ROOM}; index++) {
    vec3 apart = ray - blazes[index].xyz;
    float off = dot(apart, apart);
    float far = farOf(off, blazes[index].w);
    if (blazes[index].w > 0.0 && far > 0.0) {
      light += far * glareOf(index, apart, off);
    }
  }
  gl_FragColor = vec4(light, 1.0);
}
`;

export const DEVELOP_FRAGMENT = `
${GRAINED}
uniform sampler2D scene;
uniform sampler2D glow;
uniform vec2 lens;
uniform sampler2D ghosts;
uniform vec3 spikes;
varying vec2 vAt;
${SOUND}
${GLARING}

const vec2 IRIS_SIDES[${BLADES / 2}] = vec2[](${IRIS_SIDES.join(", ")});

vec2 spotHere() {
#ifdef METERED
  return fract(floor(gl_FragCoord.x) * ${METER_STEPS[0]} + floor(gl_FragCoord.y) * ${METER_STEPS[1]} + 0.5);
#else
  return vAt;
#endif
}

vec2 toldOf(vec3 light) {
  float seen = max(dot(light, vec3(${LUMA.join(", ")})), 1e-12);
  float code = floor(0.5 + ${real(METER_CODES)} * clamp((log2(seen) - ${real(METER_SPAN[0])}) / ${real(METER_SPAN[1] - METER_SPAN[0])}, 0.0, 1.0));
  float high = floor(code / 256.0);
  return vec2(high, code - 256.0 * high) / 255.0;
}

float countedOf(float cover) {
  return clamp((cover - ${real(UNCOUNTED)}) / ${real(1 - UNCOUNTED)}, 0.0, 1.0);
}

vec3 litHere() {
  vec2 cell = 1.0 / vec2(${METER_GRID.map(real).join(", ")});
  vec3 ray = normalize(vec3((2.0 * vAt - 1.0) * lens, -1.0));
  float near = length(2.0 * cell * lens);
  for (int index = 0; index < ${BLAZE_ROOM}; index++) {
    if (blazes[index].w > 0.0 && length(ray - blazes[index].xyz) < blazes[index].w + near) {
      return vec3(0.0);
    }
  }
  vec3 sum = vec3(0.0);
  for (int tap = 0; tap < 9; tap++) {
    vec4 found = soundOf(texture2D(scene, vAt + cell * (vec2(float(tap % 3), float(tap / 3)) - 1.0) / 3.0));
    sum += found.rgb * countedOf(found.a);
  }
  return sum / 9.0;
}

vec3 curved(vec3 light) {
  return 1.0 - exp(-light);
}

void main() {
  vec2 at = spotHere();
  vec4 found = soundOf(texture2D(scene, at));
#ifdef METERED
  found.rgb *= found.a < 0.5 ? 1.0 : countedOf(found.a);
#endif
  vec3 light = found.rgb + scatter.x * soundOf(texture2D(glow, at)).rgb;
  vec2 plate = (2.0 * at - 1.0) * lens;
  vec3 ray = normalize(vec3(plate, -1.0));
  if (scatter.y > 0.0) {
    light += soundOf(texture2D(ghosts, at)).rgb;
  }
  for (int index = 0; index < ${BLAZE_ROOM}; index++) {
    vec4 blaze = blazes[index];
    if (blaze.w > 0.0) {
      vec3 apart = ray - blaze.xyz;
      float off = dot(apart, apart);
      float disc = blaze.w * blaze.w;
      float far = farOf(off, blaze.w);
      if (scatter.y > 0.0 && far < 1.0) {
        light += (1.0 - far) * glareOf(index, apart, off);
      }
      if (blaze.z < 0.0 && scatter.y > 0.0) {
        vec2 from = plate + blaze.xy / blaze.z;
        float least = 0.5 * disc + 0.5 * grain * grain;
        float rays = 0.0;
        for (int side = 0; side < ${BLADES / 2}; side++) {
          vec2 way = IRIS_SIDES[side];
          float along = dot(from, way);
          float thick = least + ${real(FAN_WIDTH ** 2)} * along * along;
          float across = dot(from, vec2(-way.y, way.x));
          float off = across * across / thick;
          if (off < ${real(RAY_REACH)}) {
            rays += exp(-off) / ((along * along + 2.0 * least) * sqrt(thick));
          }
        }
        light += blazeTints[index] * spikes * (rays * 0.5641896);
      }
    }
  }
#ifdef METERED
  gl_FragColor = vec4(toldOf(light), found.a < 0.5 ? vec2(1.0) : toldOf(litHere()));
#else
  gl_FragColor = vec4(curved(light), 1.0);
  #include <colorspace_fragment>
  float noise = grainHere() - 0.5;
  gl_FragColor.rgb += noise / 255.0;
#endif
}
`;
