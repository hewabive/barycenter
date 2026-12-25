import {
  BufferAttribute,
  BufferGeometry,
  Camera,
  CustomBlending,
  FloatType,
  NearestFilter,
  OneFactor,
  Points,
  RGFormat,
  Scene,
  ShaderMaterial,
  type Texture,
  type WebGLRenderer,
  WebGLRenderTarget,
} from "three";
import {
  FACE_ROOM,
  FAINTEST,
  GLARE_SHARES,
  LIT_LEAST,
  LIT_ROOM,
  METER_CODES,
  METER_GRID,
  METER_SPAN,
  SPOT_ROOM,
  WHITE_LIGHT,
} from "./meter.ts";
import { createPress, passOf } from "./press.ts";
import { real } from "./shaders.ts";

const BINS = 512;
const PER_BIN = (METER_CODES + 1) / BINS;
const STOPS_A_BIN = ((METER_SPAN[1] - METER_SPAN[0]) * PER_BIN) / METER_CODES;
const TOLD_BITS = 14;
const TOLD_MOST = 2 ** TOLD_BITS - 1;
const ANSWER_PACE = 4;
const SHEAVES = 4;
const SPOTS = METER_GRID[0] * METER_GRID[1];

const COUNT_VERTEX = `
uniform sampler2D spots;
varying vec2 vCounted;

void main() {
  vec4 told = floor(texelFetch(spots, ivec2(position.xy), 0) * 255.0 + 0.5);
  float whole = 256.0 * told.x + told.y;
  float lit = 256.0 * told.z + told.w;
  bool face = lit > ${real(METER_CODES - 0.5)};
  bool second = position.z > 0.5;
  float code = second ? lit : whole;
  float bin = floor(code / ${real(PER_BIN)});
  float row = second ? 1.0 : face ? 2.0 : 0.0;
  vCounted = vec2(1.0, code / ${real(PER_BIN)} - bin);
  gl_Position = second && face
    ? vec4(2.0, 2.0, 2.0, 1.0)
    : vec4((2.0 * bin + 1.0) / ${real(BINS)} - 1.0, (2.0 * row + 1.0) / 3.0 - 1.0, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`;

const COUNT_FRAGMENT = `
varying vec2 vCounted;

void main() {
  gl_FragColor = vec4(vCounted, 0.0, 0.0);
}
`;

const AIM_FRAGMENT = `
uniform highp sampler2D counts;
uniform float most;
uniform float opened;

vec2 countAt(int bin, int row) {
  return texelFetch(counts, ivec2(bin, row), 0).rg;
}

float stopOf(int bin, vec2 found) {
  return ${real(METER_SPAN[0])} + ${real(STOPS_A_BIN)} * (float(bin) + found.y / max(found.x, 1.0));
}

float grown(float room, float few, float enough) {
  return clamp(log(max(room, ${real(FAINTEST)}) / few) / log(enough / few), 0.0, 1.0);
}

float overOf(float stop, float white) {
  return clamp((stop - white - ${real(Math.log2(LIT_LEAST))}) / ${real(STOPS_A_BIN)} + 0.5, 0.0, 1.0);
}

void passing(float stop, float part, float limit, float sum, inout float last, inout float white) {
  float middle = sum + 0.5 * part;
  if (part > 0.0 && last < limit) {
    white = middle <= limit || last < 0.0 ? stop : mix(white, stop, (limit - last) / (middle - last));
    last = middle;
  }
}

vec3 whiteOf(int row) {
  float none = ${real(Math.log2(FAINTEST))} + opened;
  float all = 0.0;
  for (int bin = 1; bin < ${BINS}; bin++) {
    vec2 found = countAt(bin, row);
    all += found.x * exp2(stopOf(bin, found));
  }
  float white = none;
  float sum = 0.0;
  float last = -1.0;
  for (int bin = ${BINS - 1}; bin > 0; bin--) {
    vec2 found = countAt(bin, row);
    float stop = stopOf(bin, found);
    float light = found.x * exp2(stop);
    passing(stop, light, ${real(WHITE_LIGHT)} * all, sum, last, white);
    sum += light;
  }
  float room = 0.0;
  float dim = 0.0;
  for (int bin = 1; bin < ${BINS}; bin++) {
    vec2 found = countAt(bin, row);
    float stop = stopOf(bin, found);
    float over = overOf(stop, white);
    room += found.x * over;
    dim += found.x * (1.0 - over) * exp2(stop);
  }
  float rest = none;
  sum = 0.0;
  last = -1.0;
  for (int bin = ${BINS - 1}; bin > 0; bin--) {
    vec2 found = countAt(bin, row);
    float stop = stopOf(bin, found);
    float light = found.x * (1.0 - overOf(stop, white)) * exp2(stop);
    passing(stop, light, ${real(WHITE_LIGHT)} * dim, sum, last, rest);
    sum += light;
  }
  return vec3(white, rest, room);
}

void main() {
  float none = ${real(Math.log2(FAINTEST))} + opened;
  vec2 glares = vec2(none);
  vec2 pasts = vec2(${GLARE_SHARES.map((share) => real(share * SPOTS)).join(", ")});
  vec2 lasts = vec2(-1.0);
  float over = 0.0;
  float faced = 0.0;
  for (int bin = ${BINS - 1}; bin > 0; bin--) {
    vec2 glare = countAt(bin, 0);
    float stop = stopOf(bin, glare);
    passing(stop, glare.x, pasts.x, over, lasts.x, glares.x);
    passing(stop, glare.x, pasts.y, over, lasts.y, glares.y);
    over += glare.x;
    faced += countAt(bin, 2).x;
  }
  vec3 lit = whiteOf(1);
  vec3 face = whiteOf(2);
  float beside = 0.0;
  for (int bin = 1; bin < ${BINS}; bin++) {
    vec2 found = countAt(bin, 1);
    beside += found.x * overOf(stopOf(bin, found), glares.y);
  }
  float seen = grown(lit.z / ${real(SPOTS)}, ${LIT_ROOM.map(real).join(", ")});
  float shown = grown(beside / ${real(SPOTS)}, ${LIT_ROOM.map(real).join(", ")});
  float open = min(most, min(-mix(lit.y, lit.x, seen), mix(-glares.x, -glares.y, shown)));
  float bare = -mix(face.y, face.x, grown(face.z / max(faced, 1.0), ${SPOT_ROOM.map(real).join(", ")}));
  float aim = mix(open, min(open, bare), grown(faced / ${real(SPOTS)}, ${FACE_ROOM.map(real).join(", ")}));
  float share = clamp((aim - ${real(METER_SPAN[0])}) / ${real(METER_SPAN[1] - METER_SPAN[0])}, 0.0, 1.0);
  float code = floor(0.5 + ${real(TOLD_MOST)} * share);
  float high = floor(code / 256.0);
  gl_FragColor = vec4(high / 255.0, (code - 256.0 * high) / 255.0, 0.0, 1.0);
}
`;

const ANSWER_FRAGMENT = `
uniform sampler2D told;
uniform float weight;

void main() {
  vec2 parts = floor(texelFetch(told, ivec2(0), 0).rg * 255.0 + 0.5);
  if (mod(floor((256.0 * parts.x + parts.y) / weight), 2.0) < 0.5) {
    discard;
  }
  gl_FragColor = vec4(1.0);
}
`;

export interface Tally {
  ask(exposure: number, most: number): Promise<number>;
  dispose(): void;
}

export function createTally(renderer: WebGLRenderer, spots: Texture): Tally | null {
  const { extensions } = renderer;
  if (!extensions.has("EXT_color_buffer_float") || !extensions.has("EXT_float_blend")) {
    return null;
  }
  const gl = renderer.getContext() as WebGL2RenderingContext;
  const [across] = METER_GRID;
  const places = new Uint8Array(6 * SPOTS);
  for (let at = 0; at < 2 * SPOTS; at++) {
    const spot = at % SPOTS;
    places.set([spot % across, Math.floor(spot / across), at < SPOTS ? 0 : 1], 3 * at);
  }
  const cloud = new BufferGeometry().setAttribute("position", new BufferAttribute(places, 3));
  const count = new ShaderMaterial({
    vertexShader: COUNT_VERTEX,
    fragmentShader: COUNT_FRAGMENT,
    uniforms: { spots: { value: spots } },
    blending: CustomBlending,
    blendSrc: OneFactor,
    blendDst: OneFactor,
    depthTest: false,
    depthWrite: false,
  });
  const points = new Points(cloud, count);
  points.frustumCulled = false;
  const crowd = new Scene().add(points);
  const eye = new Camera();
  const bare = { depthBuffer: false, minFilter: NearestFilter, magFilter: NearestFilter };
  const counts = new WebGLRenderTarget(BINS, 3, { ...bare, type: FloatType, format: RGFormat });
  const told = new WebGLRenderTarget(1, 1, bare);
  const blank = new WebGLRenderTarget(1, 1, bare);
  const aim = passOf(AIM_FRAGMENT, {
    counts: { value: counts.texture },
    most: { value: 0 },
    opened: { value: 0 },
  });
  const answer = passOf(ANSWER_FRAGMENT, { told: { value: told.texture }, weight: { value: 1 } });
  const { print, sheet } = createPress(renderer);
  const questions = Array.from({ length: TOLD_BITS }, () => gl.createQuery());
  let closed = false;
  const answered = async () => {
    while (!questions.every((one) => gl.getQueryParameter(one, gl.QUERY_RESULT_AVAILABLE))) {
      await new Promise((done) => setTimeout(done, ANSWER_PACE));
      if (closed || gl.isContextLost()) {
        throw new Error("The graphics card gives no answer");
      }
    }
  };
  return {
    async ask(exposure, most) {
      for (let sheaf = 0; sheaf < SHEAVES; sheaf++) {
        if (sheaf > 0) {
          await new Promise(requestAnimationFrame);
        }
        if (closed) {
          throw new Error("The graphics card gives no answer");
        }
        cloud.setDrawRange((sheaf * 2 * SPOTS) / SHEAVES, (2 * SPOTS) / SHEAVES);
        const clears = renderer.autoClear;
        renderer.autoClear = sheaf === 0;
        renderer.setRenderTarget(counts);
        renderer.render(crowd, eye);
        renderer.setRenderTarget(null);
        renderer.autoClear = clears;
      }
      aim.uniforms.opened.value = Math.log2(exposure);
      aim.uniforms.most.value = Math.log2(most / exposure);
      print(aim, told);
      questions.forEach((one, bit) => {
        answer.uniforms.weight.value = 2 ** bit;
        gl.beginQuery(gl.ANY_SAMPLES_PASSED, one);
        print(answer, blank);
        gl.endQuery(gl.ANY_SAMPLES_PASSED);
      });
      renderer.setRenderTarget(null);
      gl.flush();
      await new Promise((done) => setTimeout(done, ANSWER_PACE));
      await answered();
      const code = questions.reduce<number>(
        (sum, one, bit) => sum + (gl.getQueryParameter(one, gl.QUERY_RESULT) ? 2 ** bit : 0),
        0,
      );
      const [least, last] = METER_SPAN;
      return exposure * 2 ** (least + ((last - least) * code) / TOLD_MOST);
    },
    dispose() {
      closed = true;
      for (const one of questions) {
        gl.deleteQuery(one);
      }
      for (const one of [cloud, count, counts, told, blank, aim, answer, sheet]) {
        one.dispose();
      }
    },
  };
}
