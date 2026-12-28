import {
  BackSide,
  type CylinderGeometry,
  Group,
  HalfFloatType,
  LinearFilter,
  Mesh,
  type PerspectiveCamera,
  ShaderMaterial,
  Vector2,
  Vector3,
  Vector4,
  WebGL3DRenderTarget,
  type WebGLRenderer,
  WebGLRenderTarget,
} from "three";
import { HAZE_COLUMNS, type Profile, SHADE_COLUMNS, SHADE_REACH, SHADE_ROWS } from "./haze.ts";
import { createPress, passOf } from "./press.ts";
import {
  BLOCKER_ROOM,
  DUST_KEPT,
  DUST_VERTEX,
  GRAINED_LIGHT,
  LIGHT_MOST,
  LOPSIDED,
  OPEN_PAST,
  ROUNDED,
  real,
  SCREEN_ROOM,
  SLAB,
  SPIRAL_ROOM,
  WOUND,
} from "./shaders.ts";
import { DECK, deckCells, deckOf, paneOf, SIGHT, SIGHTED, sightCells, sightOf } from "./sight.ts";

const PANES = { reaches: 640, slants: 32, turns: 22 };
const TURN_GAP = 2 / (PANES.turns - 2);
const FACE_HEIGHT = 3;
const DEPTH_FALL = 1.5;
const EDGE_LEFT = 0.5;
const SLANT_SPARE = 1.02;
const SLANT_MERGED = 1.25;
const HOLE = 0.5;
const BRINK = { wide: 0.06, share: 0.7 };
const WALK = { pace: 0.7, most: 320, clear: 1e-3 };
const CUT = { pace: 0.5, most: 320, clear: 1e-4 };
const RETAKEN = { deep: 0.1, lit: 0.01, swell: 0.7, fade: 0.2, least: 0.03, back: 0.25 };
const DIMMED = 12;
const PIXEL_SOFT = 0.4;
const SHUT = 0.998;
const PARTED_STEPS = 10;
const TAPS = { most: 12, cells: 1.5 };

export interface Lay {
  face: Vector2;
  bounds: Vector3;
}

export interface Film {
  group: Group;
  ahead: Mesh;
  behind: Mesh;
  pitch: { value: number };
  cut(): void;
  look(camera: PerspectiveCamera, share: number): void;
  spoil(): void;
}

export function layOf(profile: Profile, steep: number, thick: boolean): Lay {
  const { inner, outer, dense, tall } = profile;
  const pace = Math.log(outer / inner) / (HAZE_COLUMNS - 1);
  const even = Array.from(dense, (seen, column) => seen * Math.exp(DEPTH_FALL * pace * column));
  const most = Math.max(...even);
  const weights = even.map((seen) => Math.min(1, seen / (EDGE_LEFT * most)));
  let [sum, along, high, leaned, wide] = [0, 0, 0, 0, 0];
  weights.forEach((weight, column) => {
    sum += weight;
    along += weight * pace * column;
    high += weight * Math.log(tall[column]);
  });
  weights.forEach((weight, column) => {
    const off = pace * column - along / sum;
    leaned += weight * off * (Math.log(tall[column]) - high / sum);
    wide += weight * off ** 2;
  });
  const flare = wide > 0 ? Math.max(0, Math.min(0.3, leaned / wide)) : 0;
  const rise = thick ? FACE_HEIGHT * Math.exp((high - flare * along) / sum) : 0;
  const least = SLANT_SPARE * steep;
  const height = rise * (outer / inner) ** flare;
  return {
    face: new Vector2(rise, flare),
    bounds: new Vector3(
      least / Math.hypot(1, least),
      outer * SLANT_SPARE * (1 + (steep + height) / least),
      least,
    ),
  };
}

const LAID = `
uniform vec2 span;
uniform vec3 hull;
uniform vec2 face;
uniform vec3 bounds;

float faceAt(float reach) {
  float near = min(reach, span.y);
  return face.x * pow(near / span.x, face.y) * near;
}

float bent(float off) {
  return sign(off) * log(abs(off) + sqrt(off * off + 1.0));
}

float seatAt(float place) {
  float off = place / span.x;
  return log((off + ${real(HOLE)}) / ${real(HOLE)})
    + ${real(BRINK.share)} * (bent((off - 1.0) / ${real(BRINK.wide)}) + bent(${real(1 / BRINK.wide)}));
}

vec2 skinAt(float place, bool outward) {
  return place > span.y && !outward
    ? vec2(span.y, faceAt(span.y) - (place - span.y) * bounds.z)
    : place < span.x && outward
    ? vec2(span.x, mix(-hull.z * span.x, faceAt(span.x), place / span.x))
    : vec2(place, faceAt(place));
}
`;

const WALKED = `
uniform sampler2D strata;
uniform sampler2D shade;
${LOPSIDED}
struct Spot {
  float thick;
  float stand;
  float height;
  float tail;
  float shadow;
  float lit;
  float fine;
  float burnt;
  float over;
};

float shareAt(float reach) {
  return clamp(log(max(reach, 1e-9) / span.x) / log(span.y / span.x), 0.0, 1.0);
}

vec4 layerAt(float share) {
  return textureLod(strata, vec2((0.5 + ${real(HAZE_COLUMNS - 1)} * share) / ${real(HAZE_COLUMNS)}, 0.5), 0.0);
}

float hullSlope() {
  return hull.z * (1.0 + 2.0 * lopsided.x);
}

float overHull(float high, float reach, float brim) {
  return high - exp(brim) + hullSlope() * (max(span.x - reach, 0.0) + max(reach - span.y, 0.0));
}

Spot spotAt(vec3 at, float blur) {
  Spot found;
  float reach = lopsidedReach(at.xz);
  float share = shareAt(reach);
  vec4 layer = layerAt(share);
  float high = abs(at.y);
  found.over = overHull(high, reach, layer.b) - 3.0 * blur;
  found.thick = layer.r;
  found.stand = sqrt(exp(2.0 * layer.g) * reach * reach + blur * blur);
  found.height = at.y / found.stand;
  found.tail = above(abs(found.height));
  vec2 sunk = textureLod(shade, vec2(
    (0.5 + ${real(SHADE_COLUMNS - 1)} * share) / ${real(SHADE_COLUMNS)},
    (0.5 + ${real(SHADE_ROWS - 1)} * min(abs(found.height) / ${real(SHADE_REACH)}, 1.0)) / ${real(SHADE_ROWS)}
  ), 0.0).rg;
  found.shadow = exp(sunk.r);
  found.lit = exp(-found.shadow);
  found.fine = sunk.g;
  found.burnt = layer.a;
  return found;
}

float evenly(float before, float after) {
  float grown = after - before;
  return exp(before) * (abs(grown) < 0.02 ? 1.0 + 0.5 * grown : (exp(grown) - 1.0) / grown);
}

struct Walk {
  vec3 sent;
  float burnt;
  float dark;
  float seen;
  vec3 mean;
};

float throughOf(Spot last, Spot here) {
  return evenly(last.thick, here.thick) * spread(last.height, last.tail, here.height, here.tail)
    / (0.5 * (last.stand + here.stand));
}

Walk walked(vec3 eye, vec3 ray, float from, float met, float to, float veil, float soft) {
  Walk sum;
  sum.sent = vec3(0.0);
  sum.burnt = 0.0;
  sum.dark = 0.0;
  sum.seen = 0.0;
  sum.mean = vec3(0.0);
  float level = length(ray.xz);
  float climb = abs(ray.y);
  float fall = climb + hullSlope() * level;
  float grid = log(span.y / span.x) / ${real(HAZE_COLUMNS - 1)};
  float clear = 1.0;
  float weight = met <= from ? veil : 1.0;
  float at = from;
  float past = from;
  bool begun = false;
  Spot last;
  for (int step = 0; step < WALK_MOST; step++) {
    vec3 spot = eye + at * ray;
    Spot here = spotAt(spot, soft * at);
    if (begun) {
      float through = (at - past) * throughOf(last, here);
      bool leapt = abs(here.thick - last.thick) > ${real(RETAKEN.swell)} || abs(here.lit - last.lit) > ${real(RETAKEN.fade)};
      bool seen = clear * max(here.lit, last.lit) > ${real(RETAKEN.lit)};
      if (leapt && seen && through > ${real(RETAKEN.deep)} && at - past > ${real(RETAKEN.least)} * here.stand) {
        at = past + ${real(RETAKEN.back)} * (at - past);
        continue;
      }
      float gone = exp(-through);
      float fine = 0.5 * (last.fine + here.fine);
      float kept = mix(${real(DUST_KEPT[0])}, ${real(DUST_KEPT[1])}, fine);
      float sent = weight * clear * kept * strip(last.shadow, last.lit, here.shadow, here.lit, through, gone);
      vec3 middle = eye + 0.5 * (past + at) * ray;
      sum.sent += sent * bathed(middle, ray, fine);
      sum.seen += sent;
      sum.mean += sent * middle;
      sum.burnt += weight * clear * (1.0 - gone) * (1.0 - kept) * 0.5 * (last.lit + here.lit)
        * exp(0.5 * (last.burnt + here.burnt));
      sum.dark += weight * clear * (1.0 - gone);
      clear *= gone;
    }
    if (at >= met) {
      weight = veil;
    }
    if (at >= to || clear * weight < WALK_CLEAR) {
      break;
    }
    float hop = max(here.over / fall, 0.2 * here.stand);
    begun = here.over <= 0.0;
    if (begun) {
      float reach = max(length(spot.xz), 1e-9);
      float outward = max(abs(dot(spot.xz, ray.xz)) / reach, 0.5 * sqrt(here.stand / reach) * level);
      hop = WALK_PACE * float(WALK_MOST) / float(WALK_MOST - step) * (here.shadow > ${real(DIMMED)} ? 2.0 : 1.0)
        / max(outward / max(here.stand, grid * reach), 0.7 * climb / here.stand);
    }
    past = at;
    last = here;
    at = min(at + hop, at < met ? min(met, to) : to);
  }
  return sum;
}
`;

const walking = ({ pace, most, clear }: typeof WALK) => ({
  WALK_PACE: real(pace),
  WALK_MOST: `${most}`,
  WALK_CLEAR: real(clear),
});

const CUT_FRAGMENT = `
precision highp float;
uniform float turn;
uniform bool outward;
uniform vec4 lopsided;
uniform vec2 gain;
varying vec2 vAt;
${LAID}
${SLAB}
vec3 bathed(vec3 at, vec3 ray, float fine) {
  return vec3(1.0);
}
${WALKED}
void main() {
  vec2 share = (gl_FragCoord.xy - 0.5) / vec2(${real(PANES.reaches - 1)}, ${real(PANES.slants - 1)});
  float hole = ${real(HOLE)} * span.x;
  float seat = share.x * seatAt(bounds.y);
  float low = 0.0;
  float high = log((bounds.y + hole) / hole);
  for (int turn = 0; turn < 24; turn++) {
    float middle = 0.5 * (low + high);
    bool under = seatAt(hole * (exp(middle) - 1.0)) < seat;
    low = under ? middle : low;
    high = under ? high : middle;
  }
  float place = max(hole * (exp(0.5 * (low + high)) - 1.0), 0.0);
  float climb = pow(bounds.x, 1.0 - share.y);
  float level = sqrt(max(1.0 - climb * climb, 0.0));
  vec3 ray = vec3(level * turn, -climb, level * sqrt(max(1.0 - turn * turn, 0.0)));
  vec3 eye = vec3(skinAt(max(place, 1e-4 * span.x), outward), 0.0);
  float from = (eye.y - hull.y) / climb;
  float to = (eye.y + hull.y) / climb;
  bool crossed = true;
  if (level > 1e-6) {
    float lean = eye.x * ray.x;
    float found = lean * lean - level * level * (eye.x * eye.x - span.y * span.y);
    crossed = found > 0.0;
    float root = sqrt(max(found, 0.0));
    from = max(from, (-lean - root) / (level * level));
    to = min(to, (-lean + root) / (level * level));
  } else {
    crossed = eye.x < span.y;
  }
  if (!crossed || to <= from) {
    gl_FragColor = vec4(0.0);
    return;
  }
  Walk found = walked(eye + from * ray, ray, 0.0, 1e30, to - from, 1.0, 0.0);
  float height = found.seen > 0.0 ? found.mean.y / found.seen : 0.0;
  gl_FragColor = vec4(gain.x * found.seen, gain.y * found.burnt, gain.x * found.dark, height / (hull.z * eye.x));
}
`;

const BATHED = `
uniform float exposure;
uniform vec3 eye;
uniform float pitch;
uniform vec4 blockers[${BLOCKER_ROOM}];
uniform vec4 blockerPoles[${BLOCKER_ROOM}];
uniform vec3 shines[${BLOCKER_ROOM}];
uniform vec4 spirals[${SPIRAL_ROOM}];
uniform vec4 lopsided;
uniform vec3 burning;
uniform vec2 brim;
${LAID}
${OPEN_PAST}
${SLAB}
${GRAINED_LIGHT}
${WALKED}
${WOUND}
${SIGHTED}
bool spanned(vec3 ray, float level, float climb, out float first, out float last) {
  first = -1e30;
  last = 1e30;
  if (climb > 1e-9) {
    float low = (-brim.y - eye.y) / ray.y;
    float high = (brim.y - eye.y) / ray.y;
    first = min(low, high);
    last = max(low, high);
  } else if (abs(eye.y) > brim.y) {
    return false;
  }
  float brink = brim.x * (1.0 + lopsided.x);
  float lean = dot(eye.xz, ray.xz);
  float aside = dot(eye.xz, eye.xz);
  if (level > 1e-6) {
    float found = lean * lean - level * level * (aside - brink * brink);
    if (found <= 0.0) {
      return false;
    }
    float root = sqrt(found);
    first = max(first, (-lean - root) / (level * level));
    last = min(last, (-lean + root) / (level * level));
  } else if (aside > brink * brink) {
    return false;
  }
  return true;
}

float lifted(vec2 middle) {
  float reach = length(middle);
  return spirals[0].y > 0.0 ? 1.0 + wound(middle / max(reach, 1e-12), max(reach, span.x)) : 1.0;
}

vec4 sentBy(Walk found) {
  vec3 light = exposure * lifted(found.mean.xz / max(found.seen, 1e-30)) * (found.sent + found.burnt * burning);
  return vec4(min(light, vec3(${real(LIGHT_MOST)})), found.dark);
}
`;

const SIGHT_FRAGMENT = `
${BATHED}
uniform bool decked;
uniform int side;
void main() {
  float breadth = 0.0;
  vec3 ray = decked ? rayOver(eye, gl_FragCoord.xy) : rayAt(gl_FragCoord.xy, breadth);
  float first;
  float last;
  gl_FragColor = vec4(0.0);
  if (!spanned(ray, length(ray.xz), abs(ray.y), first, last)) {
    return;
  }
  float core = max(-dot(eye, ray), 0.0);
  first = max(first, side > 0 ? core : 0.0);
  last = side < 0 ? min(last, core) : last;
  if (last > first) {
    float soft = ${real(PIXEL_SOFT)} * max(pitch, breadth);
    gl_FragColor = sentBy(walked(eye, ray, first, 1e30, last, 1.0, soft));
  }
}
`;

export const DUST_FRAGMENT = `
precision highp sampler3D;
uniform sampler3D panes;
uniform sampler2D sight;
uniform sampler2D deck;
uniform vec2 gain;
uniform float behind;
uniform int heart;
uniform float faint;
uniform vec4 screens[${SCREEN_ROOM}];
uniform vec4 screenPoles[${SCREEN_ROOM}];
uniform float wraps[${SCREEN_ROOM}];
varying vec3 vRay;
${BATHED}
${ROUNDED}
bool clearOf(vec3 at) {
  float reach = lopsidedReach(at.xz);
  return overHull(abs(at.y), reach, layerAt(shareAt(reach)).b) > 0.0;
}

vec2 partingAt(vec3 ray, float level) {
  float even = max(level * level, 1e-9);
  float nearest = -dot(eye.xz, ray.xz) / even;
  float chord = sqrt(max(span.x * span.x - dot(eye.xz, eye.xz) + nearest * nearest * even, 0.0) / even);
  return nearest + vec2(-chord, chord);
}

float depthFrom(vec3 ray, float cut, float end) {
  Spot last = spotAt(eye + cut * ray, 0.0);
  float sum = 0.0;
  float past = 0.0;
  for (int step = 1; step <= ${PARTED_STEPS}; step++) {
    float share = float(step * step) / ${real(PARTED_STEPS ** 2)};
    Spot here = spotAt(eye + mix(cut, end, share) * ray, 0.0);
    sum += (share - past) * throughOf(last, here);
    past = share;
    last = here;
  }
  return sum * abs(end - cut);
}

vec4 paneAt(vec3 ray, float level, float climb, out vec3 middle) {
  float side = ray.y > 0.0 ? -1.0 : 1.0;
  float at = -eye.y / ray.y;
  float reach = span.x;
  vec2 spot = vec2(0.0);
  for (int turn = 0; turn < 4; turn++) {
    spot = eye.xz + at * ray.xz;
    reach = max(length(spot), 1e-4 * span.x);
    if (turn < 3) {
      float high = faceAt(reach);
      float slope = reach < span.y ? (1.0 + face.y) * high / reach * dot(spot, ray.xz) / reach : 0.0;
      at += (side * (eye.y + at * ray.y) - high) / max(climb + slope, 0.2 * climb);
    }
  }
  float place = reach;
  float drawn = dot(spot, ray.xz) / max(length(spot) * climb, 1e-9);
  float grown = sqrt(1.0 + drawn * drawn);
  bool holed = reach < span.x;
  float brim = holed ? span.x : span.y;
  vec2 along = ray.xz / max(level, 1e-9);
  float lean = dot(spot, along);
  if (holed || reach > span.y && lean < 0.0) {
    float found = lean * lean - dot(spot, spot) + brim * brim;
    if (!holed && found <= 0.0) {
      middle = eye;
      return vec4(0.0, 0.0, 0.0, brim);
    }
    float gone = -lean + (holed ? 1.0 : -1.0) * sqrt(max(found, 0.0));
    float met = at + gone / max(level, 1e-9);
    float high = side * (eye.y + met * ray.y);
    float top = faceAt(brim);
    if (!holed || high > -hull.z * span.x || lean > 0.0) {
      at = met;
      spot = eye.xz + at * ray.xz;
      reach = brim;
      place = holed
        ? max(span.x * (high + hull.z * span.x) / (top + hull.z * span.x), 0.0)
        : span.y + (top - high) / bounds.z;
      grown = level * (holed ? span.x / (top + hull.z * span.x) : 1.0 / bounds.z);
    }
  }
  float wide = seatAt(bounds.y);
  vec3 cell = vec3(
    0.0,
    1.0 - log(climb) / log(bounds.x),
    0.0
  );
  float turned = clamp(dot(spot, ray.xz) / max(length(spot) * level, 1e-9), -1.0, 1.0);
  cell.z = (turned < 0.0 ? turned + 1.0 : turned + 1.0 + ${real(TURN_GAP)}) / ${real(2 + TURN_GAP)};
  float breadth = pitch * at * grown;
  float crossed = (seatAt(place + 0.5 * breadth) - seatAt(max(place - 0.5 * breadth, 0.0))) / wide;
  int taps = int(clamp(ceil(crossed * ${real((PANES.reaches - 1) / TAPS.cells)}), 1.0, ${real(TAPS.most)}));
  vec3 grid = vec3(${real(PANES.reaches)}, ${real(PANES.slants)}, ${real(PANES.turns)});
  vec4 sum = vec4(0.0);
  for (int tap = 0; tap < taps; tap++) {
    float seat = seatAt(max(place + breadth * ((float(tap) + 0.5) / float(taps) - 0.5), 0.0));
    vec3 here = vec3(seat / wide, cell.yz);
    sum += textureLod(panes, (0.5 + (grid - 1.0) * clamp(here, 0.0, 1.0)) / grid, 0.0);
  }
  sum /= float(taps);
  float height = sum.a * hull.z * reach;
  middle = eye + (at + (side * (eye.y + at * ray.y) - height) / climb) * ray;
  return vec4(sum.xyz / gain.xyx, reach);
}

void main() {
  vec3 ray = normalize(vRay);
  float level = length(ray.xz);
  float climb = abs(ray.y);
  float first;
  float last;
  if (!spanned(ray, level, climb, first, last)) {
    discard;
  }
  float from = max(first, 0.0);
  float to = last;
  float met = 1e30;
  float veil = 1.0;
  float cover = 1.0;
  float core = heart < 0 ? 1e30 : max(-dot(eye, ray), 0.0);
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
    float nearest = -dot(toward, sight) / steep;
    float apart = dot(toward, toward);
    float miss = sqrt(max(apart - nearest * nearest * steep, 0.0));
    if (index == heart) {
      cover = behind > 0.5 && nearest > 0.0 ? clamp(0.5 + (miss - screen.w) / (pitch * nearest), 0.0, 1.0) : 1.0;
      continue;
    }
    if (apart < screen.w * screen.w) {
      to = 0.0;
    } else if (nearest > 0.0) {
      float open = clamp(0.5 + (miss - screen.w) / (pitch * nearest), 0.0, 1.0);
      float stop = nearest - sqrt(max(screen.w * screen.w - miss * miss, 0.0) / steep);
      if (open <= 0.0) {
        to = min(to, stop);
      } else if (open < 1.0 && stop < met) {
        met = stop;
        veil = open;
      }
    }
    if (miss < wraps[index]) {
      part = min(part, max(nearest, 0.0));
    }
  }
  bool past = behind > 0.5;
  bool halved = heart >= 0 && core <= part;
  if (!halved && past) {
    if (part > 1e29) {
      discard;
    }
    from = max(from, part);
  } else if (!halved) {
    to = min(to, part);
  }
  if (to <= from || cover <= 0.0) {
    discard;
  }
  float slope = climb / max(level, 1e-9);
  float least = hullSlope() * ${real(SLANT_SPARE)};
  float laid = smoothstep(least, ${real(SLANT_MERGED)} * least, slope);
  float middlemost = climb > 1e-9 ? -eye.y / ray.y : 0.0;
  if (laid > 0.0 && from > first) {
    if (!clearOf(eye + from * ray)) {
      laid = 0.0;
    } else if (from > middlemost) {
      discard;
    }
  }
  if (laid > 0.0 && to < last) {
    if (!clearOf(eye + to * ray)) {
      laid = 0.0;
    } else if (to < middlemost) {
      discard;
    }
  }
  if (laid > 0.0 && met < last && !clearOf(eye + met * ray)) {
    laid = 0.0;
  }
  vec4 sent = vec4(0.0);
  bool crossed = true;
  vec2 deep = vec2(0.0);
  if (halved && laid > 0.0) {
    vec2 parting = partingAt(ray, level);
    if (parting.x <= from || middlemost > parting.x && clearOf(eye + parting.x * ray)) {
      crossed = past;
    } else if (parting.y >= to || middlemost < parting.y && clearOf(eye + parting.y * ray)) {
      crossed = !past;
    } else {
      float high = exp(layerAt(shareAt(max(length(eye.xz + middlemost * ray.xz), span.x))).b);
      float wide = high / (climb - hullSlope() * level);
      deep.x = depthFrom(ray, parting.x, max(min(middlemost, parting.x) - wide, from));
      deep.y = depthFrom(ray, parting.y, min(max(middlemost, parting.y) + wide, to));
      deep = past ? deep.yx : deep;
    }
  }
  if (!crossed && laid >= 1.0) {
    discard;
  }
  if (crossed && laid > 0.0 && lopsided.x > 0.0) {
    vec3 plank = plankOf(eye, ray);
    sent = plank.z * (met < middlemost ? veil : 1.0) * textureLod(deck, plank.xy / vec2(textureSize(deck, 0)), 0.0);
  } else if (crossed && laid > 0.0) {
    vec3 middle;
    vec4 found = paneAt(ray, level, climb, middle);
    float fine = textureLod(shade, vec2(shareAt(found.w), 0.0), 0.0).g;
    sent = vec4(exposure * lifted(middle.xz) * (found.x * bathed(middle, ray, fine) + found.y * burning), found.z);
    sent *= met < middlemost ? veil : 1.0;
  }
  float both = deep.x + deep.y;
  if (both > 0.0) {
    float whole = min(sent.a, 0.9999);
    sent *= min((1.0 - exp(-both)) / max(whole, 1e-6), 1.0);
    whole = min(whole, 1.0 - exp(-both));
    float through = -log(1.0 - whole);
    through = mix(through, max(through, both), smoothstep(0.99, 0.9999, whole));
    sent *= whole > 1e-4 ? (1.0 - exp(-through * deep.x / both)) / whole : deep.x / both;
  }
  if (laid < 1.0) {
    vec2 cell = shareOf(ray, level);
    bool told = slope < ${real(SLANT_MERGED)} * least || abs(cell.y - 0.5) <= 0.5;
    bool whole = from <= max(first, 0.0) && to >= last && met > 1e29 && (heart < 0 || halved);
    from = halved && past ? max(from, core) : from;
    to = halved && !past ? min(to, core) : to;
    vec4 found = told && whole
      ? textureLod(sight, (0.5 + (cells.xy - 1.0) * clamp(cell, 0.0, 1.0)) / vec2(textureSize(sight, 0)), 0.0)
      : sentBy(walked(eye, ray, from, met, to, veil, ${real(PIXEL_SOFT)} * pitch));
    sent = mix(found, sent, laid);
  }
  if (sent.a > ${real(SHUT)}) {
    sent.a = 1.0;
  }
  gl_FragColor = cover * faint * vec4(min(sent.rgb, vec3(${real(LIGHT_MOST)})), sent.a);
}
`;

export function createFilm(
  renderer: WebGLRenderer,
  geometry: CylinderGeometry,
  { face, bounds }: Lay,
  peaks: { dark: number; burnt: number },
  uniforms: ShaderMaterial["uniforms"],
): Film {
  const { reaches, slants, turns } = PANES;
  const panes = new WebGL3DRenderTarget(reaches, slants, turns, {
    type: HalfFloatType,
    depthBuffer: false,
    minFilter: LinearFilter,
    magFilter: LinearFilter,
  });
  const sights = [0, 1].map(() => {
    const sight = new WebGLRenderTarget(SIGHT.turns, SIGHT.slopes, {
      type: HalfFloatType,
      depthBuffer: false,
    });
    sight.scissorTest = true;
    return sight;
  });
  const deck = new WebGLRenderTarget(DECK.turns, DECK.reaches, {
    type: HalfFloatType,
    depthBuffer: false,
  });
  deck.scissorTest = true;
  const pitch = { value: 1e-3 };
  const field = { value: new Vector4(0, 1, 1, 1) };
  const bend = { value: new Vector4(1, 0, 1, 0) };
  const rim = { value: new Vector2(1, 2) };
  const cells = { value: new Vector4(SIGHT.turns, SIGHT.slopes, DECK.turns, DECK.reaches) };
  const gain = {
    value: new Vector2(1 / Math.min(1, peaks.dark), 1 / peaks.burnt),
  };
  const shared = {
    ...uniforms,
    face: { value: face },
    bounds: { value: bounds },
    gain,
    pitch,
    field,
    bend,
    rim,
    cells,
  };
  const cutting = passOf(CUT_FRAGMENT, {
    ...shared,
    lopsided: { value: new Vector4(0, 1, 0, 1) },
    turn: { value: 0 },
    outward: { value: false },
  });
  cutting.defines = walking(CUT);
  const looking = passOf(SIGHT_FRAGMENT, {
    ...shared,
    decked: { value: false },
    side: { value: 0 },
  });
  looking.defines = walking(WALK);
  const meshOf = (behind: number) => {
    const mesh = new Mesh(
      geometry,
      new ShaderMaterial({
        vertexShader: DUST_VERTEX,
        fragmentShader: DUST_FRAGMENT,
        defines: walking(WALK),
        uniforms: {
          ...shared,
          panes: { value: panes.texture },
          sight: { value: sights[behind].texture },
          deck: { value: deck.texture },
          behind: { value: behind },
        },
        transparent: true,
        premultipliedAlpha: true,
        depthTest: false,
        depthWrite: false,
        side: BackSide,
      }),
    );
    mesh.frustumCulled = false;
    return mesh;
  };
  const ahead = meshOf(0);
  const behind = meshOf(1);
  const group = new Group().add(ahead, behind);
  const { print } = createPress(renderer);
  let ready = false;
  return {
    group,
    ahead,
    behind,
    pitch,
    cut() {
      if (ready || uniforms.lopsided.value.x > 0) {
        return;
      }
      ready = true;
      for (let layer = 0; layer < turns; layer++) {
        const outward = layer >= turns / 2;
        cutting.uniforms.turn.value = (outward ? layer - 1 : layer) * TURN_GAP - 1;
        cutting.uniforms.outward.value = outward;
        print(cutting, panes, layer);
      }
      renderer.setRenderTarget(null);
    },
    look(camera, share) {
      const { eye, span, hull, brim, lopsided } = uniforms;
      const dish = {
        inner: span.value.x,
        outer: brim.value.x,
        top: brim.value.y,
        steep: hull.value.z,
        lopsided: lopsided.value.x,
      };
      if (dish.lopsided > 0) {
        rim.value.copy(deckOf(eye.value, dish));
        const { x, y } = deckCells(eye.value, rim.value, pitch.value, share);
        cells.value.z = x;
        cells.value.w = y;
        deck.scissor.set(0, 0, x, y);
        looking.uniforms.decked.value = true;
        looking.uniforms.side.value = 0;
        print(looking, deck);
      }
      const found = sightOf(eye.value, dish);
      if (found === null) {
        return;
      }
      const count = sightCells(found, pitch.value, share);
      const pane = paneOf(found, count, camera, group.matrixWorld);
      if (pane === null) {
        return;
      }
      field.value.copy(found.field);
      bend.value.copy(found.bend);
      cells.value.x = count.x;
      cells.value.y = count.y;
      looking.uniforms.decked.value = false;
      const parted = uniforms.heart.value >= 0;
      behind.material.uniforms.sight.value = sights[parted ? 1 : 0].texture;
      for (const [at, sight] of (parted ? sights : sights.slice(0, 1)).entries()) {
        looking.uniforms.side.value = parted ? 2 * at - 1 : 0;
        sight.scissor.set(pane.left, pane.low, pane.wide, pane.high);
        print(looking, sight);
      }
    },
    spoil() {
      ready = false;
    },
  };
}
