import {
  angleAt,
  type Body,
  centreOf,
  clearedBy,
  courseOf,
  createRandom,
  type Disk,
  dustLight,
  fallOf,
  heatAt,
  inflowOf,
  litPathOf,
  midplaneOf,
  ORBIT_POWER,
  ovalOf,
  planeOf,
  poleOf,
  poseOf,
  positionOf,
  type Ridge,
  ridgeOf,
  SHELTERED,
  type Sketch,
  type StarSystem,
  SUN_GLOW,
  SUN_MASS,
  seasonAt,
  sectionOf,
  seenGlow,
  shownLight,
  spinOf,
  starborn,
  stoodOf,
  swayOf,
  sweptShare,
  thinningOf,
  wrapped as wrappedIn,
  YEAR,
} from "@barycenter/nature";
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  type CubeTexture,
  Euler,
  Group,
  Line3,
  LineBasicMaterial,
  LineLoop,
  type Mesh,
  Object3D,
  PerspectiveCamera,
  Points,
  Quaternion,
  Raycaster,
  Scene,
  ShaderMaterial,
  Sphere,
  Vector2,
  Vector3,
  Vector4,
  WebGLRenderer,
} from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import {
  brightOf,
  hoodOf,
  lentBy,
  overcast,
  pastEdge,
  slitsOf,
  spreadOver,
  unhidden,
} from "./bared.ts";
import { type Beam, createBeam } from "./beams.ts";
import {
  BARE,
  createBelt,
  createCocoon,
  createCrossing,
  createHaze,
  createJet,
  createMist,
  createSwarm,
  diskFrameOf,
  frameOver,
  HAZE_SHOWN,
  type Mist,
  type Shroud,
  type Sight,
} from "./belts.ts";
import { createLooks, type Lent, type Look, type Paint } from "./bodies.ts";
import { bridgeDepth, createBridge } from "./bridges.ts";
import { shearOf } from "./clocked.ts";
import { type Cutaway, type Note, notesOf } from "./cutaway.ts";
import { el } from "./dom.ts";
import type { Film } from "./dust.ts";
import { createHusk, stanceOf } from "./flows.ts";
import { createGauge, FINEST, RESTED } from "./gauge.ts";
import {
  DARKEST,
  DRAWN,
  daylightsOf,
  exposedAt,
  exposedBy,
  type Gaze,
  heldOf,
  litInView,
  sentShare,
  shownBy,
} from "./gaze.ts";
import { createGrader, GRADES, type Grader } from "./grade.ts";
import { armOf, type Layer } from "./haze.ts";
import { createGalaxy, createHeaven, heading, polesOf, skyOf } from "./heaven.ts";
import {
  type Aim,
  aimOf,
  asideOf,
  between,
  eased,
  type Hop,
  hopOf,
  litSide,
  passOver,
  wayOf,
} from "./hops.ts";
import { balanced, fogOf, glowOf, holeOf, lightOf, shiningOf } from "./looks.ts";
import { createIris, GLARE_SHARES } from "./meter.ts";
import { createNebula } from "./nebula.ts";
import { createNotes, roomFor } from "./notes.ts";
import { createCamera, PER_TURN, slopeOf } from "./optics.ts";
import { HEM, ORBIT, SKY } from "./palette.ts";
import { passingOf } from "./passing.ts";
import {
  LAMP_ROOM,
  LENS_ROOM,
  LENT_ROOM,
  POINT_FRAGMENT,
  POINT_VERTEX,
  SCREEN_ROOM,
  SKY_FRAGMENT,
  SLITS,
  SPECK_FRAGMENT,
  SPECK_VERTEX,
  SWIRL_STAR,
} from "./shaders.ts";
import { openFar } from "./sight.ts";
import { createSmoke } from "./smoke.ts";
import { LUMA, lumaOf } from "./spectra.ts";
import { createAnnulus, createWhirls, raisedOver } from "./whirls.ts";

export interface Probe {
  id: number;
  frame: Group;
}

export interface View {
  focus: number;
  camera: Vector3;
}

export interface Space {
  camera: PerspectiveCamera;
  labels: HTMLElement;
  world: Group;
  fore: Scene;
  surface: Group;
  relief: CubeTexture;
  defines: Record<string, string>;
  eye: Vector3;
  chart(): number;
  size(): { width: number; height: number };
  invalidate(): void;
  clock(tick: number, pace: number, weather?: number, rate?: number): void;
  lively(busy: () => boolean): void;
  onFrame(listener: (elapsed: number) => void): void;
  onPresent(listener: () => void): void;
  onResize(listener: (width: number, height: number) => void): void;
  onTap(listener: (at: Vector3 | null) => void): void;
  onFocus(listener: (id: number) => void): void;
  onArrange(listener: (shown: number) => void): void;
  onClaim(listener: (x: number, y: number) => boolean): void;
  focus(id: number, reach?: number): void;
  outline(id: number, belts: number[]): void;
  probe(radius: number): Probe;
  depth(near: number, far: number): void;
  visit(toward: Vector3): void;
  frame(id: number): Group;
  paint(id: number): Paint | null;
  skyless(id: number): boolean;
  bare(id: number, next: boolean): void;
  onClearance(listener: () => number): void;
  sharpen(id: number | null): void;
  cut(on: boolean): void;
  see(gaze: Gaze): void;
  held(): number;
  daylights(): number;
  measurable: boolean;
  missing: string[];
  buried(): string | null;
  plumb(up: Vector3 | null, share: number): void;
  view(): View;
  resume(view: View): void;
  gpu(): string;
  dispose(): void;
}

interface Shift {
  from: number;
  to: number;
  share: number;
  hop: Hop;
  left: Vector3;
}

interface Glide {
  to: number;
  share: number;
  hop: Hop;
  toward: Vector3 | null;
  start: { aim: Aim; clear: number[] } | null;
}

interface Press {
  id: number;
  x: number;
  y: number;
}

const FIELD_OF_VIEW = 40;
const CLICK_SLACK = 5;
const TAP_SLACK = 12;
const HANDHELD_FRAME = 30;
const HANDHELD_LATE = 45;
const APPROACH = 1.3;
const FARTHEST = 1400;
const FAR_VIEW = 2.4;
const HEM_SHADE = 0.75;
const HOME_VIEW = 3.3;
const PORTRAIT = 4.5;
const CHART_FULL = 5;
const CHART_GONE = 11;
const RIG_BASE = 16;
const RIG_PER_RADIUS = 14;
const RIG_SPAN = 4;
const STRIDE = 0.05;
const PICK_SHARE = 0.012;
const STARS = 2600;
const SKY_STAR = 1.6;
const ORBIT_STEPS = 256;
const ORBIT_CROWD = 3;
const NEAR_LEAST = 0.02;
const REAL_NEAR = 1e-5;
const GROUND_NEAR = 3e-8;
const REAL_ZOOM = 1.6;
const LABEL_GAP = 12;
const KIN_CLEARANCE = 70;
const NAME_WIDTH = 64;
const NAME_HEIGHT = 20;
const STAR_CLEAR = 1.7;
const OVER_DISK = (20 * Math.PI) / 180;
const SWING_LEAST = 0.005;
const YEARS_SEEN = 0.1;
const YEARS_BLURRED = 0.4;
const SEASON_EASE = 400;
const LONGEST_LAPSE = 100;
const SWAY_LEAST = 0.03;
const HALO_SLACK = 1.1;
const BALL_SLACK = 1.5;
const WAKE_PIXELS = 7;
const SLEEP_PIXELS = 3.5;
const SPECK_PIXELS = 3;
const TRACK_GONE = 5;
const TRACK_FULL = 12;
const TRACK_SHADE = 0.55;
const HAZE_ORDER = 0.25;
const HAZE_BEHIND = -0.5;
const MIST_LAYER = 1;
const COCOON_LAYER = 2;
const BELT_ORDER = 0.3;
const WHIRL_ORDER = 0.3;
const ANNULUS_ORDER = 0.1;
const STREAM_CELLS = 100_000;
const STREAM_STILL = 400_000;
const SWIRL_CELLS = 150_000;
const HEARTED = 1e-3;
const SWARM_HELD = [-4.5, -3.5];
const SWARM_LEAN = 0.3;
const SWARM_SHINE = 0.8;
const SPIRAL_FROM = [-2.7, -2.2];
const SPIRAL_GAIN = 0.7;
const JET_LEAST = (1e-8 * SUN_MASS) / YEAR;
const JET_LONG = 3;
const JET_GIRTH = 0.25;
const CROSSING_LEAST = (1e-9 * SUN_MASS) / YEAR;
const SHADOW_FAR = 1.5;
const SHADOW_MOST = 0.7;
const SHADOW_CUTS = 18;
const CAVITY_STRETCH = 0.2;
const CAVITY_TURNS = 1000;
const CAVITY_SEED = 0.618034;
const COCOON_YEARS = [1e5 * YEAR, SHELTERED];
const COCOON_OPEN = [(15 * Math.PI) / 180, (50 * Math.PI) / 180];
const COCOON_REACH = 3;
const COCOON_SHINE = 0.35;
const CROSSING_LANDING = 1.2;
const CROSSING_REACH = 0.5;
const CROSSING_SHINE = 0.25;
const HAZE_BUBBLE = 6;
const HAZE_NEAR = [10, 30];
const TRACK_ORDER = 0.5;
const METER_TURN = Math.PI / 3;
const METER_USUAL = 0.3;
const METER_DARK = 0.25;
const LENT_LEAST = 0.02;
const DARK = new Color(0, 0, 0);
const DUST_RIDES = 0.6;
const BURIED = 0.01;
const SIGHTED = [
  [0.9, 0],
  [-0.9, 0],
  [0, 0.9],
  [0, -0.9],
];
const SETTLED = 200;
const SHIFT_SEEN = 0.1;
const METER_GAP = 50;
const SCREEN_LEAST = 0.25;
const GALAXY_SHOWN = 3;
const DAZZLED = 4;
const BLINDING = 8;
const SNAPS = 6;
const SNAPPED = 0.01;

const slopeFor = (width: number, height: number) =>
  Math.tan((FIELD_OF_VIEW * Math.PI) / 360) / Math.min(1, width / height);

function ramp(value: number, from: number, to: number): number {
  const share = (Math.log(value) - Math.log(from)) / (Math.log(to) - Math.log(from));
  return eased(Math.max(0, Math.min(1, share)));
}

function createSky(seed: number, size: number, lenses: Vector4[], echoes: number): Points[] {
  const random = createRandom(seed);
  const directions: number[] = [];
  const shades: number[] = [];
  const shade = new Color();
  for (let star = 0; star < STARS; star++) {
    directions.push(...heading(random).toArray());
    const glow = 0.15 + 0.85 * random.next() ** 4;
    shade.setHSL(0.55 + 0.6 * random.next(), 0.35 * random.next(), 0.5).multiplyScalar(2 * glow);
    shades.push(...shade.toArray());
  }
  return skyOf(directions, shades, lenses, echoes, {
    fragmentShader: SKY_FRAGMENT,
    uniforms: { size: { value: size } },
  });
}

export function createSpace(
  stage: HTMLElement,
  system: Sketch | StarSystem,
  real = false,
  outset: Gaze = DRAWN,
  grader: Grader = createGrader(),
): Space {
  const renderer = new WebGLRenderer({ antialias: true });
  const density = Math.min(window.devicePixelRatio, 2);
  renderer.setPixelRatio(density);
  stage.append(renderer.domElement);
  const labels = el("div", { class: "labels" });
  stage.append(labels);
  labels.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      renderer.domElement.dispatchEvent(new WheelEvent(event.type, event));
    },
    { passive: false },
  );

  const coarse = window.matchMedia("(pointer: coarse)");
  const fine = coarse.matches ? 256 : 512;
  const rough = coarse.matches ? 64 : 128;

  const scene = new Scene();
  scene.background = new Color(SKY);
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 50);
  camera.position.set(0, 0.9, HOME_VIEW);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.zoomSpeed = (coarse.matches ? 1.5 : 2.5) * (real ? REAL_ZOOM : 1);
  controls.minDistance = APPROACH;
  const span = (id: number): number => {
    const { parent, orbit } = system.bodies[id];
    return parent === null ? 0 : span(parent) + orbit * (1 + ovalOf(system.bodies[id]));
  };
  const brim = Math.max(
    ...system.bodies.map(
      (body) =>
        span(body.id) +
        Math.max(body.radius, body.shell?.radius ?? 0, ...body.disks.map((lane) => lane.outer)),
    ),
  );
  let outmost = Math.max(FARTHEST, FAR_VIEW * brim);
  controls.maxDistance = outmost;

  let stale = true;
  const invalidate = () => {
    stale = true;
  };
  const drawn = { position: new Vector3(), quaternion: new Quaternion() };
  const shifted = () => {
    const gap = Math.max(camera.position.length() - reachNow(), Number.EPSILON);
    const turned = camera.quaternion.angleTo(drawn.quaternion);
    const pixel = (2 * slopeOf(camera)) / Math.max(1, stage.clientHeight);
    return (camera.position.distanceTo(drawn.position) / gap + turned) / pixel;
  };
  controls.addEventListener("change", () => {
    stale ||= gaze.measured
      ? shifted() > SHIFT_SEEN
      : !camera.position.equals(drawn.position) || !camera.quaternion.equals(drawn.quaternion);
  });

  const world = new Group();
  scene.add(world);
  const fore = new Scene();
  const range = { near: 1e-7, far: 1e-3 };
  const { looks, lamps: lit, tintOf } = createLooks(renderer, system);
  const holes = looks.filter((look) => holeOf(look.body.physics)).slice(0, LENS_ROOM);
  const lenses = Array.from({ length: LENS_ROOM }, () => new Vector4(0, 0, 0, 0));
  const dot = SKY_STAR * density;
  const skies = createSky(system.bodies[0].seed, dot, lenses, holes.length);
  const vault = new Object3D().add(...skies);
  scene.add(vault);

  const sources = lit.map((list) => list.map((lamp) => lamp.source));
  const glares = lit.map((list) => list.map((lamp) => lamp.seen));
  const bares = lit.map((list) => list.map(() => 1));
  const lends: Lent[][] = lit.map(() => []);
  const homeId = "home" in system ? system.home : null;
  const home = homeId === null ? null : looks[homeId];
  home?.refine(fine);
  const star = looks.find((look) => look.body.parent === null) ?? looks[0];
  star.refine(fine);
  const first = home ?? star;
  if (home === null) {
    camera.position.set(0, 0.35, 1).setLength(PORTRAIT * star.girth);
  }
  for (const look of looks) {
    world.add(look.frame);
  }
  const sweepOf = (from: number, to: number) => {
    const apart = (tick: number) => {
      const [here, there] = [positionOf(system, from, tick), positionOf(system, to, tick)];
      return new Vector3(there.x - here.x, there.y - here.y, there.z - here.z);
    };
    const turned = apart(0).cross(apart(1e-3 * Math.max(1, system.bodies[to].year)));
    return turned.lengthSq() > 0 ? turned.normalize() : new Vector3(0, 1, 0);
  };
  const gushes = looks.flatMap((giver) => {
    const taker = giver.toward === null ? undefined : looks[giver.toward];
    const passing = taker === undefined ? null : passingOf(giver.body, taker.body);
    if (passing === null || taker === undefined) {
      return [];
    }
    const [child, head] =
      taker.body.parent === giver.body.id ? [taker.body, giver.body] : [giver.body, taker.body];
    const whirls = createWhirls(giver.body, taker.body, passing, child.orbit);
    whirls.mesh.renderOrder = WHIRL_ORDER;
    world.add(whirls.mesh);
    return [{ giver, taker, passing, whirls, sweep: sweepOf(head.id, child.id) }];
  });
  const swirling = gushes.map(({ whirls }) => whirls);
  const husks = looks.flatMap((owner) => {
    const husk = createHusk(owner.body);
    return husk === null ? [] : [{ ...husk, owner }];
  });
  for (const husk of husks) {
    husk.mesh.renderOrder = BELT_ORDER;
    world.add(husk.mesh);
  }
  const spots = new BufferAttribute(new Float32Array(3 * looks.length), 3);
  const girths = new BufferAttribute(new Float32Array(looks.length), 1);
  const lamps = new BufferAttribute(new Float32Array(3 * looks.length), 3);
  const specks = new BufferGeometry();
  specks.setAttribute("position", spots);
  specks.setAttribute("girth", girths);
  specks.setAttribute("lamp", lamps);
  const shines = new BufferAttribute(new Float32Array(4 * looks.length), 4);
  const embers = new BufferAttribute(new Float32Array(3 * looks.length), 3);
  const tinge = () => {
    looks.forEach(({ shines: [{ r, g, b } = DARK], dusk, ember }, index) => {
      shines.setXYZW(index, r, g, b, dusk);
      embers.setXYZ(index, ember.r, ember.g, ember.b);
    });
    shines.needsUpdate = true;
    embers.needsUpdate = true;
  };
  tinge();
  specks.setAttribute("shine", shines);
  specks.setAttribute("ember", embers);
  specks.setAttribute(
    "tone",
    new BufferAttribute(new Float32Array(looks.flatMap(({ tone }) => [tone.r, tone.g, tone.b])), 3),
  );
  const speckMaterial = new ShaderMaterial({
    vertexShader: SPECK_VERTEX,
    fragmentShader: SPECK_FRAGMENT,
    uniforms: { scale: { value: 1 }, least: { value: SPECK_PIXELS } },
  });
  const dust = new Points(specks, speckMaterial);
  dust.frustumCulled = false;
  world.add(dust);
  const exposure = { value: 1 };
  const motes = new BufferGeometry();
  const wholes = new BufferAttribute(new Float32Array(3 * looks.length), 3);
  const rests = new BufferAttribute(new Float32Array(3 * looks.length), 3);
  const phases = new BufferAttribute(new Float32Array(looks.length), 1);
  motes.setAttribute("position", spots);
  motes.setAttribute("girth", girths);
  motes.setAttribute("lamp", lamps);
  motes.setAttribute("full", wholes);
  motes.setAttribute("rest", rests);
  motes.setAttribute("phase", phases);
  const clears = new BufferAttribute(new Float32Array(looks.length).fill(1), 1);
  motes.setAttribute("clear", clears);
  const moteMaterial = new ShaderMaterial({
    vertexShader: POINT_VERTEX,
    fragmentShader: POINT_FRAGMENT,
    uniforms: { scale: speckMaterial.uniforms.scale, exposure, aid: { value: 0 } },
    transparent: true,
    premultipliedAlpha: true,
    depthWrite: false,
  });
  const points = new Points(motes, moteMaterial);
  points.frustumCulled = false;
  points.visible = false;
  world.add(points);
  const strewn = ({ body }: Look) =>
    body.physics.disks.flatMap((disk, index) =>
      disk.lasts === 0 ? [{ disk, index, lane: body.disks[index] }] : [],
    );
  const rooted = looks.filter((owner) => strewn(owner).length > 0);
  const leanOf = (owner: Look, hub: number | null) =>
    diskFrameOf(
      hub === null ? midplaneOf(stoodOf(owner.body)) : planeOf(stoodOf(system.bodies[hub])),
    );
  const insideOf = (owner: Look, disk: Disk, suns: boolean) =>
    system.bodies
      .filter(
        (body) =>
          body.parent === owner.body.id &&
          body.physics.orbit < disk.inner &&
          (!suns || starborn(body.physics)),
      )
      .sort((left, right) => right.physics.orbit - left.physics.orbit)[0]?.id ?? null;
  const shear = shearOf(system.bodies);
  const belts = rooted.flatMap((owner) =>
    strewn(owner).map(({ disk, index, lane }) => {
      const { radius } = owner.body.physics;
      const seen =
        seenGlow(shiningOf(owner.body.physics)) * ((2 * radius) / (disk.inner + disk.outer)) ** 2;
      const shine = tintOf(owner.body).multiplyScalar(shownLight([seen], 0).lamps[0]);
      const circling = system.bodies
        .filter((body) => body.parent === owner.body.id && !starborn(body.physics))
        .map((body) => body.physics);
      const cleared = disk.gas > 0 ? [] : clearedBy(disk, circling, owner.body.physics.mass);
      const seed = owner.body.seed + index;
      const cloud = createBelt(lane, disk, seed, shine, coarse.matches, cleared, shear);
      const hub = insideOf(owner, disk, true);
      cloud.points.quaternion.copy(leanOf(owner, hub));
      cloud.points.renderOrder = BELT_ORDER;
      return { ...cloud, about: insideOf(owner, disk, false), hub, owner, index, lane };
    }),
  );
  const sheets = rooted.flatMap((owner) => {
    const { mass, glow } = owner.body.physics;
    const hubs = new Map<number | null, Layer[]>();
    for (const { disk, lane } of strewn(owner)) {
      const hub = insideOf(owner, disk, true);
      hubs.set(hub, [...(hubs.get(hub) ?? []), { lane, disk, thinned: 0 }]);
    }
    return [...hubs].map(([about, layers]) => {
      layers.sort((left, right) => left.disk.inner - right.disk.inner);
      const ridges: Ridge[] = [];
      const lanes: { planet: Body; inner: Layer; outer: Layer }[] = [];
      layers.forEach((layer, index) => {
        const beyond = layers[index + 1];
        if (beyond !== undefined && layer.disk.gas > 0 && beyond.disk.gas > 0) {
          const circling = system.bodies.filter(
            ({ parent, physics }) =>
              parent === owner.body.id &&
              physics.orbit > layer.disk.outer &&
              physics.orbit < beyond.disk.inner,
          );
          lanes.push(...circling.map((planet) => ({ planet, inner: layer, outer: beyond })));
          const between = circling.map(({ physics }) => physics);
          layer.thinned = between.reduce(
            (left, planet) => left * thinningOf(planet.mass, planet.orbit, mass, glow),
            1,
          );
          ridges.push(...between.map((planet) => ridgeOf(planet.mass, planet.orbit, mass, glow)));
        }
      });
      const { radius } = owner.body.physics;
      const seen = seenGlow(shiningOf(owner.body.physics));
      const lit = (far: number) => seen * (radius / far) ** 2;
      return { owner, about, layers, ridges, lanes, lit };
    });
  });
  type Sheet = (typeof sheets)[number];
  const sentFrom = ({ body }: Look) =>
    glowOf(shiningOf(body.physics)).multiplyScalar(body.radius ** 2);
  const layered = ({ owner, about, layers, ridges, lit }: Sheet, least?: number) => {
    const { radius } = owner.body.physics;
    const shining = shiningOf(owner.body.physics);
    const warmed = (far: number) => shining * Math.sqrt(radius / (2 * far));
    const hottest = warmed(layers[0].disk.inner);
    const haze = createHaze(
      layers,
      ridges,
      {
        girth: owner.body.radius,
        shine: tintOf(owner.body),
        level: (far) => dustLight(lit(far)),
        ember: (far) => shownLight([lit(far)], warmed(far)).glow,
        star: sentFrom(owner),
        sent: (far) => lit(far) / Math.PI,
        burning: balanced(lightOf(hottest)),
        burn: (far, thick) => seenGlow(warmed(far) * 2 ** (thick / 2)) / Math.PI,
      },
      coarse.matches,
      least,
      shear,
    );
    if (haze === null) {
      return [];
    }
    haze.mesh.quaternion.copy(leanOf(owner, about));
    haze.mesh.layers.set(MIST_LAYER);
    const lamps = about === null ? [owner.body.id] : [owner.body.id, about];
    return [{ ...haze, about, owner, lamps }];
  };
  const beams: Beam[] = [];
  const beamOf = ({ body }: Look, fallen: number, shroud: Shroud, frame: Object3D): Beam | null => {
    if (!real) {
      return null;
    }
    const beam = createBeam(fallen, body.physics.radius / body.radius, shroud);
    beam.mesh.renderOrder = BELT_ORDER;
    frame.add(beam.mesh);
    beams.push(beam);
    outmost = Math.max(outmost, FAR_VIEW * beam.shown);
    controls.maxDistance = outmost;
    return beam;
  };
  const hazes = sheets.flatMap((sheet) => {
    const { owner, about, layers, lanes, lit } = sheet;
    const { mass } = owner.body.physics;
    return layered(sheet).map((haze) => {
      const swarms = lanes.map(({ planet, inner, outer }) => {
        const share = Math.log10(planet.physics.mass / mass);
        const held = Math.max(
          0,
          Math.min(1, (share - SWARM_HELD[0]) / (SWARM_HELD[1] - SWARM_HELD[0])),
        );
        const light = shownLight([lit(planet.physics.orbit)], 0).lamps[0];
        const swarm = createSwarm(
          { inner: inner.lane.outer, outer: outer.lane.inner, year: planet.year },
          planet.orbit,
          held,
          SWARM_LEAN * inner.disk.height,
          0.5 * (inner.disk.ice + outer.disk.ice),
          planet.seed,
          tintOf(owner.body).multiplyScalar(SWARM_SHINE * light),
          coarse.matches,
          real ? shear : shear / ORBIT_POWER,
        );
        swarm.points.quaternion.copy(leanOf(owner, about));
        swarm.points.renderOrder = BELT_ORDER;
        swarm.veil(haze.shroud);
        const wake =
          SPIRAL_GAIN *
          Math.max(0, Math.min(1, (share - SPIRAL_FROM[0]) / (SPIRAL_FROM[1] - SPIRAL_FROM[0])));
        const arm = armOf(planet.physics.mass / mass, inner.disk.height / DUST_RIDES);
        return { ...swarm, planet: planet.id, orbit: planet.orbit, wake, arm, slot: -1 };
      });
      swarms
        .filter(({ wake, arm }) => wake > 0 || arm > 0)
        .sort((left, right) => right.wake - left.wake || right.arm - left.arm)
        .slice(0, haze.spirals.length)
        .forEach((swarm, slot) => {
          swarm.slot = slot;
        });
      const flow = starborn(owner.body.physics) ? inflowOf(owner.body, system.bodies) : 0;
      const strength = Math.min(1, Math.log10(Math.max(1, flow / JET_LEAST)));
      const jet =
        strength > 0 && about === null
          ? createJet(
              JET_LONG * haze.shroud.span.y,
              JET_GIRTH * owner.body.radius,
              layers[0].lane.year,
              strength,
              haze.shroud,
            )
          : null;
      if (jet !== null) {
        jet.mesh.renderOrder = BELT_ORDER;
        haze.mesh.add(jet.mesh);
      }
      const falling = about === null ? (owner.falling ?? null) : null;
      const beam =
        jet === null || falling === null
          ? null
          : beamOf(owner, falling.fall.light, haze.shroud, haze.mesh);
      const ring = falling?.ring ?? null;
      const annulus =
        ring === null ? null : createAnnulus(owner.body.physics, ring, owner.torn ?? null);
      if (annulus !== null) {
        annulus.mesh.renderOrder = ANNULUS_ORDER;
        annulus.mesh.scale.setScalar(owner.girth);
        haze.mesh.add(annulus.mesh);
      }
      return { ...haze, sheet, swarms, jet, beam, annulus };
    });
  });
  type Drift = (typeof hazes)[number];
  interface Veil {
    mesh: Object3D;
    eye: Vector3;
    reach: number;
    passing(from: Vector3, to: Vector3): number;
  }
  interface Dust {
    drifts: Drift[];
    films: Film[];
  }
  const enclosing = (look: Look) =>
    hazes.find(
      (haze) =>
        haze.about !== null && (haze.owner === look || haze.owner.body.id === look.body.parent),
    );
  const mateOf = (look: Look): Body | undefined =>
    look.body.parent !== null && starborn(system.bodies[look.body.parent].physics)
      ? look.body
      : system.bodies
          .filter((body) => body.parent === look.body.id && starborn(body.physics))
          .sort((left, right) => left.orbit - right.orbit)[0];
  const wrapped = hazes.flatMap((haze) => {
    const around = haze.about === null ? enclosing(haze.owner) : undefined;
    if (haze.jet === null || around === undefined) {
      return [];
    }
    haze.jet.veilAlso(around.shroud);
    haze.beam?.veilAlso(around.shroud);
    return [haze.jet, haze.beam].flatMap((jet) => (jet === null ? [] : [{ jet, around }]));
  });
  const strays = looks.flatMap((look) => {
    const { physics } = look.body;
    if (!starborn(physics) || hazes.some((haze) => haze.owner === look && haze.about === null)) {
      return [];
    }
    const around = enclosing(look);
    const fall = around === undefined ? null : fallOf(look.body, system.bodies);
    if (around === undefined || fall === null) {
      return [];
    }
    const mate = mateOf(look);
    const strength = Math.min(1, Math.log10(Math.max(1, fall.rate / JET_LEAST)));
    const jet =
      strength > 0 && mate !== undefined
        ? createJet(
            JET_LONG * around.shroud.span.x,
            JET_GIRTH * look.body.radius,
            mate.year,
            strength,
            around.shroud,
          )
        : null;
    if (jet !== null) {
      jet.mesh.renderOrder = BELT_ORDER;
      look.frame.add(jet.mesh);
    }
    const beam = jet === null ? null : beamOf(look, fall.light, around.shroud, look.frame);
    return [{ look, around, jet, beam }];
  });
  const fed = looks
    .filter(({ body }) => starborn(body.physics))
    .map((look) => {
      const own = hazes.find((haze) => haze.owner === look && haze.about === null);
      const stance = (own ?? enclosing(look))?.mesh.quaternion ?? leanOf(look, null);
      return { look, pole: new Vector3(0, 1, 0).applyQuaternion(stance) };
    });
  const origin = new Vector3();
  const sloped = new Vector3();
  const shadowOf = (haze: Drift) => {
    const far = SHADOW_FAR * haze.shroud.span.y;
    let [low, high] = [0, SHADOW_MOST];
    for (let cut = 0; cut < SHADOW_CUTS; cut++) {
      const middle = 0.5 * (low + high);
      sloped.set(far * Math.cos(middle), far * Math.sin(middle), 0);
      if (haze.passing(origin, sloped) < 0.5) {
        low = middle;
      } else {
        high = middle;
      }
    }
    return Math.sin(0.5 * (low + high));
  };
  const ringedBy = (rings: Drift[]) =>
    rings
      .filter((ring) => ring.about !== null)
      .map((ring) => {
        const reach = system.bodies[ring.about ?? 0].orbit;
        const members = [
          ring.owner,
          ...looks.filter(
            (look) =>
              look.body.parent === ring.owner.body.id &&
              starborn(look.body.physics) &&
              look.body.orbit <= reach,
          ),
        ]
          .sort((left, right) => right.body.physics.glow - left.body.physics.glow)
          .slice(0, ring.blockers.length)
          .map((look) => {
            const own = hazes.find((haze) => haze.owner === look && haze.about === null);
            return { look, own, angle: own === undefined ? 0 : shadowOf(own) };
          });
        ring.shines.forEach((shine, at) => {
          shine.copy(members[at] === undefined ? DARK : sentFrom(members[at].look));
        });
        ring.lopsided.set(CAVITY_STRETCH, 1, 0, ring.shroud.span.x * (1 + CAVITY_STRETCH));
        const start = 2 * Math.PI * ((ring.owner.body.seed * CAVITY_SEED) % 1);
        return { ring, members, start, year: system.bodies[ring.about ?? 0].year };
      });
  const ringed = ringedBy(hazes);
  const crossings = looks.flatMap((look) => {
    const around = starborn(look.body.physics) ? enclosing(look) : undefined;
    const fall = around === undefined ? null : fallOf(look.body, system.bodies);
    const mate = mateOf(look);
    if (around === undefined || fall === null || mate === undefined) {
      return [];
    }
    const own = hazes.find((haze) => haze.owner === look && haze.about === null);
    const landing =
      own === undefined ? CROSSING_LANDING * look.girth : CROSSING_REACH * own.shroud.span.y;
    const { disk } = around.sheet.layers[0];
    const mass = around.owner.body.physics.mass + mate.physics.mass;
    const bridge = real
      ? createBridge(around.shroud.span.x, landing, bridgeDepth(fall.rate, mass, disk), around)
      : null;
    if (bridge !== null) {
      bridge.mesh.renderOrder = BELT_ORDER;
      around.mesh.add(bridge.mesh);
    }
    const strength = Math.max(0, Math.min(1, Math.log10(fall.rate / CROSSING_LEAST) / 2));
    const crossing = createCrossing(
      around.shroud.span.x,
      landing,
      tintOf(around.owner.body).multiplyScalar(CROSSING_SHINE),
      strength,
      { year: mate.year, phase: mate.phase },
      around.shroud,
    );
    crossing.mesh.renderOrder = BELT_ORDER;
    around.mesh.add(crossing.mesh);
    crossing.mesh.visible = strength > 0;
    return [{ look, around, crossing, bridge }];
  });
  for (const belt of belts) {
    world.add(belt.points);
  }
  for (const haze of hazes) {
    world.add(haze.mesh);
    for (const swarm of haze.swarms) {
      world.add(swarm.points);
    }
    for (const belt of belts) {
      if (belt.owner === haze.owner && belt.hub === haze.about) {
        belt.veil(haze.shroud);
      }
    }
  }
  const cradle = (() => {
    const root = looks.find((look) => look.body.parent === null);
    const own = hazes
      .filter((haze) => haze.owner === root)
      .sort((left, right) => right.shroud.span.y - left.shroud.span.y)[0];
    const age = root?.body.physics.age ?? Number.POSITIVE_INFINITY;
    const young = 1 - ramp(Math.max(age, COCOON_YEARS[0]), COCOON_YEARS[0], COCOON_YEARS[1]);
    if (root === undefined || own === undefined || young <= 0) {
      return null;
    }
    const grown = 1 - young;
    const open = Math.sin(COCOON_OPEN[0] + (COCOON_OPEN[1] - COCOON_OPEN[0]) * grown);
    const inner = own.shroud.span.y;
    const cocoon = createCocoon(
      COCOON_REACH * inner,
      inner,
      1 - open,
      young,
      tintOf(root.body).multiplyScalar(COCOON_SHINE),
    );
    cocoon.mesh.quaternion.copy(own.mesh.quaternion);
    cocoon.mesh.renderOrder = HAZE_ORDER - 0.1;
    cocoon.mesh.layers.set(COCOON_LAYER);
    world.add(cocoon.mesh);
    return { cocoon, own, reach: COCOON_REACH * inner };
  })();
  const misty = (): Mist => {
    const made = createMist();
    made.ahead.mesh.renderOrder = HAZE_ORDER;
    made.behind.mesh.renderOrder = HAZE_BEHIND;
    scene.add(made.ahead.mesh, made.behind.mesh);
    return made;
  };
  const plain: Dust = { drifts: hazes, films: [] };
  const veils = hazes.length > 0 ? misty() : null;
  const gauge = createGauge();
  let filmed: Dust | null = null;
  let spread = plain;
  const showDust = ({ drifts, films }: Dust, shown: boolean) => {
    for (const mesh of [...drifts.map(({ mesh }) => mesh), ...films.map(({ group }) => group)]) {
      mesh.visible = shown;
    }
  };
  const marks = [...belts, ...hazes.flatMap(({ swarms }) => swarms)]
    .map(({ points }) => points)
    .filter(({ visible }) => visible);
  const undrawn: [kind: string, parts: Object3D[]][] = [
    ["shells of dust", cradle === null ? [] : [cradle.cocoon.mesh]],
  ];
  let veiled = Math.max(
    0,
    ...beams.map(({ reach }) => reach),
    ...hazes.map((haze) => span(haze.owner.body.id) + haze.reach),
    cradle === null ? 0 : span(cradle.own.owner.body.id) + cradle.reach,
  );
  renderer.domElement.addEventListener("webglcontextrestored", () => {
    for (const look of looks) {
      look.restore();
    }
    for (const film of filmed?.films ?? []) {
      film.spoil();
    }
    stale = true;
  });
  const defines: Record<string, string> =
    renderer.extensions.has("EXT_color_buffer_half_float") ||
    renderer.extensions.has("EXT_color_buffer_float")
      ? {}
      : { PACKED: "" };

  const halves = Array.from({ length: ORBIT_STEPS }, (_, step) => {
    const along = (2 * step) / ORBIT_STEPS - 1;
    const half = (Math.PI / 2) * Math.sign(along) * Math.abs(along) ** ORBIT_CROWD;
    return { sine: Math.sin(half), cosine: Math.cos(half) };
  });
  const traced = (source: Body, share: number) => {
    const oval = ovalOf(source);
    const nearest = courseOf(source, 0);
    const beside = courseOf(source, Math.PI / 2);
    const major = new Vector3(nearest.x, nearest.y, nearest.z).multiplyScalar(share / (1 - oval));
    const minor = new Vector3(beside.x, beside.y, beside.z)
      .multiplyScalar(share)
      .addScaledVector(major, oval);
    const path = new BufferAttribute(new Float32Array(3 * ORBIT_STEPS), 3);
    const material = new LineBasicMaterial({ color: ORBIT, transparent: true, opacity: 0 });
    const line = new LineLoop(new BufferGeometry().setAttribute("position", path), material);
    line.frustumCulled = false;
    line.renderOrder = TRACK_ORDER;
    world.add(line);
    return {
      line,
      material,
      path,
      major,
      minor,
      oval,
      about: source.id,
      swept: real ? 1 : sweptShare(system.bodies, source),
      reach: Math.abs(share) * source.orbit,
      middle: new Vector3(),
      anomaly: 0,
      drawn: Number.NaN,
    };
  };
  const hoop = new BufferGeometry().setFromPoints(
    Array.from({ length: ORBIT_STEPS }, (_, step) => {
      const angle = (2 * Math.PI * step) / ORBIT_STEPS;
      return new Vector3(Math.cos(angle), 0, Math.sin(angle));
    }),
  );
  const hemMaterial = new LineBasicMaterial({ color: HEM, transparent: true, opacity: HEM_SHADE });
  const hemmed = (belt: (typeof belts)[number]) => {
    const rim = new Group();
    for (const reach of [belt.lane.inner, belt.lane.outer]) {
      const line = new LineLoop(hoop, hemMaterial);
      line.scale.setScalar(reach);
      line.frustumCulled = false;
      line.renderOrder = TRACK_ORDER;
      rim.add(line);
    }
    rim.quaternion.copy(belt.points.quaternion);
    rim.position.copy(belt.points.position);
    return { belt, rim };
  };
  let hems: ReturnType<typeof hemmed>[] = [];
  const tracks = looks.flatMap(({ body }) => {
    if (body.parent === null || body.shared !== null) {
      return [];
    }
    const sway = swayOf(system, body.id);
    const own = traced(body, 1 - sway);
    return sway >= SWAY_LEAST ? [own, traced(body, -sway)] : [own];
  });

  let pointed: number | null = null;
  const point = (id: number | null) => {
    pointed = id;
    stale = true;
  };
  const names = looks.map((look) => {
    const name = el("button", { class: "label body", type: "button" }, look.body.name);
    name.addEventListener("click", () => attend(look.body.id));
    name.addEventListener("pointerenter", () => point(look.body.id));
    name.addEventListener("pointerleave", () => point(null));
    labels.append(name);
    return name;
  });

  const measurable = real && defines.PACKED === undefined;
  const shooting = measurable ? createCamera(renderer, FIELD_OF_VIEW) : null;
  let gaze: Gaze = DRAWN;
  const mistNow = () => (gaze.measured ? null : veils);
  const iris = createIris();
  const shutter = {
    most: 1,
    aim: Number.POSITIVE_INFINITY,
    drawn: 1,
    snap: false,
    asked: false,
    again: false,
    round: 0,
    read: 0,
    owed: false,
    glare: 0,
  };
  const poles = { value: polesOf(createRandom(system.bodies[0].seed)) };
  let heaven: Points[] = [];
  let galaxy: Mesh | null = null;
  const measuring: ShaderMaterial[] = [];
  const smoke = createSmoke(renderer);
  const floats = defines.PACKED === undefined;
  for (const { gas } of looks) {
    if (gas && floats) {
      smoke.enroll(gas, { cells: STREAM_CELLS, still: STREAM_STILL, ball: 1 });
    }
  }
  for (const { annulus } of hazes) {
    if (annulus !== null && floats) {
      smoke.enroll(annulus.mesh, { cells: SWIRL_CELLS, still: Infinity, ball: SWIRL_STAR });
    }
  }
  for (const { disk, ball } of swirling) {
    if (disk !== null && floats) {
      smoke.enroll(disk, { cells: SWIRL_CELLS, still: Infinity, ball });
    }
  }
  const nebulae: { mesh: Mesh; owner: Look }[] = [];
  const passings = new Map(gushes.map(({ giver, passing }) => [giver, passing]));
  const plainParts: Object3D[] = [
    ...marks,
    ...undrawn.flatMap(([, parts]) => parts),
    ...husks.map(({ mesh }) => mesh),
    ...[...hazes, ...strays].flatMap(({ jet }) => (jet === null ? [] : [jet.mesh])),
    ...crossings.map(({ crossing }) => crossing.mesh).filter(({ visible }) => visible),
    ...(veils === null ? [] : [veils.ahead.mesh, veils.behind.mesh]),
    dust,
  ];
  const filmedParts: Object3D[] = [
    ...crossings.flatMap(({ bridge }) => (bridge === null ? [] : [bridge.mesh])),
    points,
  ];
  const fillGas = () => {
    for (const owner of looks) {
      const mesh = createNebula(owner.body);
      if (mesh !== null) {
        mesh.renderOrder = -1;
        world.add(mesh);
        nebulae.push({ mesh, owner });
        filmedParts.push(mesh);
      }
    }
  };
  const see = (asked: Gaze) => {
    const next = shownBy(asked, measurable);
    const { measured } = next;
    if (measured !== gaze.measured) {
      if (filmed === null) {
        const bare = sheets.filter((sheet) => hazes.every((haze) => haze.sheet !== sheet));
        const thin = bare.flatMap((sheet) =>
          layered(sheet, 0).map((haze) => ({
            ...haze,
            sheet,
            swarms: [],
            jet: null,
            beam: null,
            annulus: null,
          })),
        );
        for (const haze of thin) {
          world.add(haze.mesh);
          veiled = Math.max(veiled, span(haze.owner.body.id) + haze.reach);
        }
        ringed.push(...ringedBy(thin));
        const drifts = [...hazes, ...thin];
        const films = drifts.map((haze) => {
          const film = haze.film(renderer, exposure);
          film.ahead.renderOrder = HAZE_ORDER;
          film.behind.renderOrder = HAZE_BEHIND;
          haze.mesh.add(film.group);
          return film;
        });
        filmed = { drifts, films };
        fillGas();
        const { seed } = system.bodies[0];
        const { scale } = moteMaterial.uniforms;
        heaven = createHeaven(seed, lenses, holes.length, exposure, scale as { value: number });
        vault.add(...heaven);
        measuring.push(...smoke.wholes());
        world.traverse((part) => {
          const { material } = part as Mesh;
          for (const one of [material].flat()) {
            if (one instanceof ShaderMaterial && one.fragmentShader.includes("MEASURED")) {
              measuring.push(one);
            }
          }
        });
      }
      for (const material of measuring) {
        const { MEASURED: _, ...rest } = material.defines;
        material.defines = measured ? { ...rest, MEASURED: "" } : rest;
        material.uniforms.exposure = exposure;
        material.uniforms.poles = poles;
        material.needsUpdate = true;
      }
      for (const look of looks) {
        look.measure(measured, passings.get(look) ?? null);
      }
      for (const { annulus } of hazes) {
        annulus?.measure(measured);
      }
      for (const whirls of swirling) {
        whirls.measure(measured);
      }
      for (const part of plainParts) {
        part.visible = !measured;
      }
      for (const part of filmedParts) {
        part.visible = measured;
      }
      for (const { mesh } of beams) {
        mesh.visible = false;
      }
      showDust(spread, false);
      spread = measured ? filmed : plain;
      showDust(spread, true);
      scene.background = new Color(measured ? 0x000000 : SKY);
      tinge();
      if (opened !== null) {
        opened.look.cut(null);
        opened = null;
        reopen();
      }
    }
    shutter.snap ||= measured && !gaze.measured;
    if (gaze.held !== null && next.held === null) {
      iris.snap(exposure.value / 2 ** next.stops);
      shutter.snap = false;
    }
    gaze = next;
    for (const sky of skies) {
      sky.visible = !(measured && gaze.counted);
    }
    for (const sky of heaven) {
      sky.visible = measured && gaze.counted;
    }
    if (galaxy !== null) {
      galaxy.visible = false;
    }
    moteMaterial.uniforms.aid.value = gaze.fading ? 0 : 1;
    stale = true;
  };

  let tick = 0;
  let pace = 0;
  let weather: number | null = null;
  let rate = 0;
  let flown = 0;
  let since = performance.now();
  let chart = real ? 0 : 1;
  let busy = () => false;
  const hopTo = (to: number, gap = 0) =>
    hopOf(camera.position.length(), to, gap, Math.tan((FIELD_OF_VIEW * Math.PI) / 360));
  const shift: Shift = {
    from: first.body.id,
    to: first.body.id,
    share: 1,
    hop: hopTo(camera.position.length()),
    left: new Vector3(),
  };
  const whirlRound = (look: Look) =>
    gushes.find(({ taker, passing }) => taker === look && !passing.hits)?.whirls ?? null;
  let glide: Glide | null = null;
  if (home === null && whirlRound(star) !== null) {
    const to = camera.position.length();
    const start = { aim: aimOf(camera.position.clone().normalize()), clear: [] };
    glide = { to, share: 1, hop: hopTo(to), toward: null, start };
  }
  const frameListeners: ((elapsed: number) => void)[] = [];
  const presentListeners: (() => void)[] = [];
  const resizeListeners: ((width: number, height: number) => void)[] = [];
  const tapListeners: ((at: Vector3 | null) => void)[] = [];
  const focusListeners: ((id: number) => void)[] = [];
  const arrangeListeners: ((shown: number) => void)[] = [];
  const claimListeners: ((x: number, y: number) => boolean)[] = [];
  const eye = new Vector3();
  const probes: { frame: Group; radius: number }[] = [];
  const lookOf = (id: number): Look | null => (id < looks.length ? looks[id] : null);
  const holds = (id: number, held: number | null): boolean =>
    held !== null && (held === id || holds(id, lookOf(held)?.body.parent ?? null));
  const frameOf = (id: number) => lookOf(id)?.frame ?? probes[id - looks.length].frame;
  const girthOf = (id: number) => lookOf(id)?.body.radius ?? probes[id - looks.length].radius;

  let sharp: Look | null = null;
  let cutting = false;
  let opened: { look: Look; cutaway: Cutaway | null; notes: Note[] } | null = null;
  const notes = createNotes(labels);
  const framed = (id: number) => {
    const { clientWidth: width, clientHeight: height } = stage;
    return (girthOf(id) * height) / (2 * roomFor(width, height) * slopeFor(width, height));
  };
  const reopen = () => {
    const look = cutting ? lookOf(shift.to) : null;
    if (opened?.look === look) {
      return;
    }
    opened?.look.cut(null);
    opened = null;
    if (look === null) {
      notes.hide();
      stale = true;
      return;
    }
    const { physics, parent } = look.body;
    const section = sectionOf(physics, parent === null ? null : system.bodies[parent].physics);
    const cutaway = look.cut(section);
    opened = {
      look,
      cutaway,
      notes:
        section === null
          ? [
              {
                reach: 0,
                title: "No section",
                detail: ["what it holds lies behind its horizon"],
                tint: "#666666",
              },
            ]
          : notesOf(
              section,
              !starborn(physics) && wrappedIn(physics),
              look.tone,
              look.halo > 0,
              physics.gases,
              fogOf(physics),
            ),
    };
    stale = true;
  };
  const attend = (id: number, reach?: number) => {
    const look = lookOf(id);
    if (id !== shift.to) {
      const left = lookOf(shift.to);
      if (left !== null && left !== home && left !== star && left !== sharp) {
        left.refine(rough);
      }
      look?.refine(fine);
    }
    shift.left.copy(spot).sub(frameOf(shift.to).position);
    if (shift.share >= 1) {
      shift.left.set(0, 0, 0);
    }
    const gap = beside
      .copy(frameOf(shift.to).position)
      .add(shift.left)
      .distanceTo(frameOf(id).position);
    shift.from = shift.to;
    shift.to = id;
    shift.share = placed ? 0 : 1;
    reopen();
    for (const listener of focusListeners) {
      listener(id);
    }
    const usual =
      look === null ? PORTRAIT * girthOf(id) : id === homeId ? HOME_VIEW : PORTRAIT * look.girth;
    const wanted =
      reach === undefined
        ? cutting
          ? Math.max(usual, framed(id))
          : usual
        : Math.min(outmost, Math.max(APPROACH * girthOf(id), reach));
    shift.hop = hopTo(wanted, gap);
    glide = {
      to: wanted,
      share: shift.share,
      hop: shift.hop,
      toward: null,
      start:
        look === null || id === homeId
          ? null
          : {
              aim: aimOf(facing.copy(camera.position).normalize()),
              clear: suns.map(({ body }) =>
                Math.min(
                  STAR_CLEAR * body.radius,
                  camera.position.distanceTo(places[body.id]),
                  body.id === id ? wanted : Number.POSITIVE_INFINITY,
                ),
              ),
            },
    };
    stale = true;
  };
  controls.addEventListener("start", () => {
    glide = null;
  });

  const place = new Vector3();
  const turn = new Euler(0, 0, 0, "YXZ");
  const twirl = new Quaternion();
  const spot = new Vector3();
  const rig = new Quaternion();
  const places = looks.map(() => new Vector3());
  const suns = looks.filter((look) => starborn(look.body.physics));
  const across = new Quaternion();
  const along = new Quaternion();
  const tiny = looks.map(() => false);
  const swung = looks.map(
    ({ body }) => body.physics.hottest > (1 + SWING_LEAST) * body.physics.coldest,
  );
  const timely = looks.map(() => 1);
  const years = looks.map((_, index) => litPathOf(system, index).year);
  const glaring = looks.filter((look) => look.halo > 0);
  const axis = new Vector3();
  const seat = new Vector3();
  const shaded = new Vector3();
  const shone = new Color();
  const stance = new Quaternion();
  const rays = [new Vector3(), new Vector3()];
  const facing = new Vector3();
  const sunlit = new Vector3();
  const upward = new Vector3(0, 1, 0);
  const clearances: (() => number)[] = [];
  const plumbed = { up: new Vector3(0, 1, 0), share: 0 };
  const stood = new Quaternion();
  const reachNow = () => {
    const from = girthOf(shift.from);
    return from * (girthOf(shift.to) / from) ** eased(shift.share);
  };

  const beside = new Vector3();
  const sightline = new Line3();
  const sunAngle = (id: number, lamp = 0) => {
    const source = lit[id][lamp]?.source;
    return source === undefined
      ? 0
      : seat
          .copy(camera.position)
          .sub(places[id])
          .angleTo(beside.copy(places[source]).sub(places[id]));
  };
  const meterOf = (id: number): number => {
    const look = lookOf(id);
    if (look === null) {
      return 0;
    }
    if (look.halo > 0) {
      return 0;
    }
    const turn = Math.min(METER_TURN, sunAngle(id));
    const sent = lumaOf([look.tone.r, look.tone.g, look.tone.b]) * sentShare(turn, look.soil);
    const usual = METER_USUAL * sentShare(turn, 0);
    const dark = Math.max(METER_DARK, Math.min(1, sent / usual));
    const away = camera.position.distanceTo(places[id]) / look.ball;
    const corner = Math.atan(slopeOf(camera) * Math.hypot(1, camera.aspect));
    const clear = glares[id].reduce(
      (sum, light, at) => sum + light * bares[id][at] * litInView(sunAngle(id, at), away, corner),
      0,
    );
    return Math.max(clear * dark, luminous(look));
  };
  const luminous = ({ ember }: Look) => Math.PI * lumaOf([ember.r, ember.g, ember.b]);
  const poleSeen = ({ look }: { look: Look }) =>
    axis.set(0, 1, 0).applyQuaternion(look.frame.getWorldQuaternion(stance));
  const aim = new Vector3();
  const clearOf = (place: Vector3) => {
    aim.copy(place).sub(camera.position);
    const far = aim.length();
    aim.normalize();
    return looks.reduce((left, look, id) => {
      const along = look.wrap > 0 ? beside.copy(places[id]).sub(camera.position).dot(aim) : 0;
      return along > 0 && along < far && places[id] !== place
        ? left * look.clear(beside.addScaledVector(aim, -along).length() / look.body.radius)
        : left;
    }, 1);
  };
  const screenOf = (look: Look) => ({ place: places[look.body.id], ball: look.ball, look });
  const kindred = looks.map(({ body, halo }) =>
    looks
      .filter(
        (other) =>
          halo === 0 &&
          other.body.id !== body.id &&
          other.halo === 0 &&
          (other.body.id === body.parent ||
            other.body.parent === body.id ||
            (other.body.parent === body.parent &&
              body.parent !== null &&
              looks[body.parent].halo === 0)),
      )
      .map(screenOf),
  );
  const shades = kindred.map((kin, id) =>
    kin.filter(({ look: { body } }) => body.parent !== id && body.radius > looks[id].body.radius),
  );
  const phaseOf = (look: Look, at: number, toward: Vector3): number => {
    const { id } = look.body;
    const source = lit[id][at]?.source;
    return source === undefined
      ? 0
      : bares[id][at] *
          sentShare(toward.angleTo(beside.copy(places[source]).sub(places[id])), look.soil);
  };
  const lend = (look: Look) => {
    const { id } = look.body;
    const kin = lentBy(screenOf(look), kindred[id], ({ look: other }, toward) => {
      const sent = new Color(0, 0, 0);
      other.shines.slice(0, LAMP_ROOM).forEach((shine, at) => {
        sent.add(shone.copy(shine).multiplyScalar(phaseOf(other, at, toward)));
      });
      sent.multiply(other.tone);
      return sources[id].includes(other.body.id) ? sent : sent.add(other.ember);
    });
    lends[id] = kin.filter((one) => brightOf(one) > LENT_LEAST * look.dusk).slice(0, LENT_ROOM);
    look.lend(lends[id]);
  };
  const overshadow = (look: Look) => {
    const { id } = look.body;
    const own = screenOf(look);
    const lamps = lit[id].map(({ source }) => screenOf(looks[source]));
    look.bulbs.forEach((bulb, at) => {
      const lamp = lamps[at];
      if (lamp === undefined) {
        bulb.set(0, 0, 0, 0);
        return;
      }
      seat.copy(lamp.place).sub(own.place);
      bulb.set(seat.x, seat.y, seat.z, lamp.ball);
    });
    const near = kindred[id]
      .filter((other) => lamps.some((lamp) => overcast(own, lamp, other)))
      .map((other) => ({ ...other, wide: other.ball / other.place.distanceTo(own.place) }))
      .sort((left, right) => right.wide - left.wide);
    look.casters.forEach((caster, at) => {
      const other = near[at];
      if (other === undefined) {
        caster.set(0, 0, 0, 0);
        return;
      }
      seat.copy(other.place).sub(own.place);
      caster.set(seat.x, seat.y, seat.z, other.ball);
    });
  };

  const veilsNow = (): Veil[] => [...spread.drifts, ...swirling];
  const veilsTo = (place: Vector3, ball: number, all: Veil[]) => {
    sightline.set(camera.position, place);
    return all.flatMap((veil) => {
      seat.setFromMatrixPosition(veil.mesh.matrixWorld);
      const off = sightline.closestPointToPoint(seat, true, beside).distanceTo(seat);
      if (off > veil.reach + ball) {
        return [];
      }
      const into = veil.mesh.matrixWorld.clone().invert();
      return [
        {
          mesh: veil.mesh,
          through: (at: Vector3) => veil.passing(seat.copy(at).applyMatrix4(into), veil.eye),
        },
      ];
    });
  };
  const clearFrom = (place: Vector3, all: Veil[]): number =>
    veilsTo(place, 0, all).reduce((left, { through }) => left * through(place), 1);
  const veilOver = (place: Vector3, ball: number) => {
    const veils = veilsTo(place, ball, veilsNow());
    const [first] = veils
      .map(({ mesh, through }) => ({ mesh, seen: through(place) }))
      .sort((left, right) => left.seen - right.seen);
    if (first === undefined) {
      return null;
    }
    const toward = place.clone().sub(camera.position);
    const gap = Math.max(toward.length(), ball);
    toward.normalize();
    const axis = new Vector3(0, 1, 0).applyQuaternion(first.mesh.getWorldQuaternion(stance));
    axis.addScaledVector(toward, -axis.dot(toward));
    if (axis.lengthSq() < 1e-6) {
      axis.set(1, 0, 0).addScaledVector(toward, -toward.x);
    }
    axis.normalize();
    const slits = slitsOf(toward, ball / gap, axis, (ray) => {
      ray.multiplyScalar(gap).add(camera.position);
      return veils.reduce((left, { through }) => left * through(ray), 1);
    });
    return slits === null ? null : { ...slits, axis };
  };
  type Glaring = {
    look: Look;
    light: number;
    open: { cover: ReturnType<typeof screenOf> | null };
    toward: Vector3;
  };
  const sightPast = (
    { look, light, open, toward }: Glaring,
    lens: { x: number; y: number },
  ): Sight => {
    const tint = [look.ember.r, look.ember.g, look.ember.b];
    const whole = lumaOf(tint);
    const sent = gaze.lens ? light * PER_TURN * exposure.value : 0;
    const edge = pastEdge(toward, lens);
    const cover = open.cover;
    const middle = cover?.place.clone().sub(camera.position) ?? new Vector3();
    const near = middle.length();
    const shut =
      cover === null
        ? 0
        : Math.asin(Math.min(1, (cover.ball * cover.look.flat) / near)) -
          middle.angleTo(places[look.body.id].clone().sub(camera.position));
    return {
      kept: (off) =>
        tint.reduce(
          (sum, shine, at) =>
            sum + ((LUMA[at] * shine) / whole) * Math.exp((-sent * shine) / off ** 2),
          0,
        ),
      least: (far) => Math.max(edge, near < far ? shut : 0),
    };
  };
  const expose = () => {
    if (shooting === null) {
      return;
    }
    const share = eased(shift.share);
    const metered = (id: number) => Math.log(Math.max(meterOf(id), DARKEST));
    shutter.most = exposedBy(
      Math.exp(metered(shift.from) * (1 - share) + metered(shift.to) * share),
    );
    looks.forEach((look, index) => {
      const { tone, shines, ember, dusk } = look;
      const place = places[index];
      facing.copy(camera.position).sub(place).normalize();
      const phase = shines.map((_, at) => {
        const other = lends[index][at - LAMP_ROOM];
        return other === undefined
          ? phaseOf(look, at, facing)
          : sentShare(facing.angleTo(other.ray), look.soil);
      });
      const rest = shines
        .reduce(
          (sum, shine, at) => (at > 0 ? sum.add(shone.copy(shine).multiplyScalar(phase[at])) : sum),
          new Color(dusk, dusk, dusk),
        )
        .multiply(tone)
        .add(ember);
      rests.setXYZ(index, rest.r, rest.g, rest.b);
      const whole = shone.copy(shines[0] ?? DARK).multiply(tone);
      wholes.setXYZ(index, whole.r, whole.g, whole.b);
      phases.setX(index, phase[0] ?? 0);
    });
    rests.needsUpdate = true;
    wholes.needsUpdate = true;
    phases.needsUpdate = true;
    const slope = slopeOf(camera);
    const lens = { x: slope * camera.aspect, y: slope };
    const found = glaring
      .map((look) => {
        const place = places[look.body.id];
        const gap = Math.max(place.distanceTo(camera.position), look.body.radius);
        const wide = look.body.radius / gap;
        const screens = looks.flatMap((other) =>
          other === look || other.halo > 0 ? [] : [screenOf(other)],
        );
        const open = unhidden(camera.position, place, look.body.radius, screens, poleSeen);
        const veil = open.share > 0 ? veilOver(place, look.body.radius) : null;
        const clear = veil?.share ?? 1;
        beside.copy(open.toward).transformDirection(camera.matrixWorldInverse);
        const hood = hoodOf(beside, Math.asin(wide), lens);
        const light = Math.PI * wide ** 2 * open.share * clear * hood;
        return { look, open, veil, wide, light, toward: beside.clone() };
      })
      .sort((left, right) => right.light - left.light);
    if (gaze.lens) {
      const [strict, loose] = GLARE_SHARES.map((part) =>
        found.reduce((sum, { look, light, toward }) => {
          const sent = light * lumaOf([look.ember.r, look.ember.g, look.ember.b]);
          return sum + (sent * PER_TURN) / spreadOver(toward, lens, part);
        }, 0),
      );
      if (loose > DAZZLED * shutter.glare && loose * iris.opened() > BLINDING) {
        shutter.aim = 1 / strict;
        shutter.round++;
        iris.snap(shutter.aim);
      }
      shutter.glare = loose;
    }
    exposure.value = gaze.held === null ? iris.opened() * 2 ** gaze.stops : exposedAt(gaze.held);
    if (gaze.counted && galaxy === null && exposure.value > GALAXY_SHOWN) {
      galaxy = createGalaxy(renderer, system.bodies[0].seed, poles.value, lenses, exposure);
      vault.add(galaxy);
    }
    if (galaxy !== null) {
      galaxy.visible = gaze.counted && exposure.value > GALAXY_SHOWN;
    }
    shooting.blazes.forEach((blaze, at) => {
      const one = found[at];
      if (one === undefined || !(one.light > 0)) {
        blaze.set(0, 0, 0, 0);
        return;
      }
      const { cover, share: bare } = one.open;
      const { veil } = one;
      beside.copy(places[one.look.body.id]).sub(camera.position);
      beside.transformDirection(camera.matrixWorldInverse);
      blaze.set(beside.x, beside.y, beside.z, one.wide);
      shooting.bared[at] = bare;
      shooting.veils[at].set(0, 0, 0, 0);
      if (veil !== null) {
        beside.copy(veil.axis).transformDirection(camera.matrixWorldInverse);
        shooting.veils[at].set(beside.x, beside.y, beside.z, veil.share);
        veil.seen.forEach((seen, slit) => {
          shooting.slits[(at * SLITS) / 4 + Math.floor(slit / 4)].setComponent(slit % 4, seen);
        });
      }
      if (cover === null) {
        shooting.covers[at].set(0, 0, 0, 0);
      } else {
        beside.copy(cover.place).sub(camera.position);
        const reach = Math.min(1, cover.ball / beside.length());
        beside.transformDirection(camera.matrixWorldInverse);
        shooting.covers[at].set(beside.x, beside.y, beside.z, reach);
      }
      const { ember } = one.look;
      shooting.lights[at].set(ember.r, ember.g, ember.b).multiplyScalar(one.light * exposure.value);
    });
    for (const [at, haze] of spread.drifts.entries()) {
      const star = found.find(({ look }) => look === haze.owner);
      spread.films[at].group.visible = haze.show(
        exposure.value,
        star === undefined ? BARE : sightPast(star, lens),
      );
    }
    for (const { mesh, peak } of beams) {
      mesh.visible = peak * exposure.value > HAZE_SHOWN;
    }
  };

  let placed = false;
  const sideOf = (look: Look, from: Aim, distance: number): Aim => {
    const { parent, physics, id } = look.body;
    let side = from;
    if (parent !== null) {
      const sun = looks[sources[id][0] ?? star.body.id];
      sunlit.copy(sun.frame.position).sub(look.frame.position).applyQuaternion(rig);
      const apart = sunlit.length();
      const aside = asideOf(apart, distance, STAR_CLEAR * sun.body.radius);
      const most = starborn(physics) ? Math.PI : undefined;
      side = litSide(from, aimOf(sunlit.normalize()), aside, most);
    }
    const whirl = whirlRound(look);
    if (whirl === null) {
      return side;
    }
    axis.copy(upward).applyQuaternion(whirl.mesh.quaternion).applyQuaternion(rig);
    return aimOf(raisedOver(wayOf(side, sunlit), axis, whirl.rise + OVER_DISK));
  };
  const arrange = (shown: number) => {
    placed = true;
    for (const listener of arrangeListeners) {
      listener(shown);
    }
    const truly = looks.map((look) => positionOf(system, look.body.id, shown, true));
    for (const look of looks) {
      const at = positionOf(system, look.body.id, shown);
      look.frame.position.set(at.x, at.y, at.z);
      const leaning = stoodOf(look.body);
      turn.set(leaning.tilt, leaning.swing, 0);
      twirl.setFromAxisAngle(upward, spinOf(look.body, shown) + (look.body.scheme?.roll ?? 0));
      look.frame.quaternion.setFromEuler(turn).multiply(twirl);
    }
    for (const look of looks) {
      if (look.toward !== null) {
        const mate = looks[look.toward];
        const head = mate.body.parent === look.body.id ? look.body : mate.body;
        const pole = poleOf(stoodOf(head));
        axis.set(pole.x, pole.y, pole.z);
        stanceOf(look.frame.position, mate.frame.position, axis, look.frame.quaternion);
      }
    }
    for (const { look, pole } of fed) {
      twirl.copy(look.frame.quaternion).invert();
      look.hold(axis.copy(pole).applyQuaternion(twirl));
    }
    for (const { annulus, mesh, owner } of hazes) {
      annulus?.face(owner.frame.quaternion, mesh.quaternion);
    }
    for (const beam of beams) {
      beam.turn(shown);
    }
    for (const { giver, taker, whirls, sweep } of gushes) {
      const [from, to] = [giver.frame.position, taker.frame.position];
      whirls.place(from, to, stanceOf(from, to, sweep, stance));
      whirls.turn(shown);
    }
    for (const husk of [...husks, ...nebulae]) {
      husk.mesh.position.copy(husk.owner.frame.position);
    }
    for (const track of tracks) {
      const middle = centreOf(system, track.about, shown);
      const { shift: ahead } = poseOf(system, track.about, shown);
      track.anomaly = angleAt(system.bodies[track.about], shown, ahead);
      track.middle.set(middle.x, middle.y, middle.z);
      track.line.position
        .copy(track.middle)
        .addScaledVector(track.major, Math.cos(track.anomaly) - track.oval)
        .addScaledVector(track.minor, Math.sin(track.anomaly));
    }
    for (const belt of belts) {
      if (belt.about === null) {
        belt.points.position.copy(belt.owner.frame.position);
      } else {
        const middle = centreOf(system, belt.about, shown);
        belt.points.position.set(middle.x, middle.y, middle.z);
      }
    }
    for (const { belt, rim } of hems) {
      rim.position.copy(belt.points.position);
    }
    for (const haze of spread.drifts) {
      if (haze.about === null) {
        haze.mesh.position.copy(haze.owner.frame.position);
      } else {
        const middle = centreOf(system, haze.about, shown);
        haze.mesh.position.set(middle.x, middle.y, middle.z);
      }
      for (const swarm of haze.swarms) {
        swarm.points.position.copy(haze.mesh.position);
      }
    }

    const to = lookOf(shift.to);
    const share = eased(shift.share);
    spot
      .copy(frameOf(shift.from).position)
      .add(shift.left)
      .lerp(frameOf(shift.to).position, shift.hop.gone(shift.share));

    const distance = camera.position.length();
    const homeward = shift.to === homeId ? share : shift.from === homeId ? 1 - share : 0;
    rig.identity();
    if (home !== null && !real) {
      const near = RIG_BASE + RIG_PER_RADIUS * home.body.radius;
      const held = homeward * (1 - ramp(distance, near, near * RIG_SPAN));
      rig.slerp(home.frame.quaternion, held).invert();
    }
    if (real && plumbed.share > 0) {
      rig.slerp(stood.setFromUnitVectors(plumbed.up, upward), plumbed.share);
    }
    world.quaternion.copy(rig);
    world.position.copy(spot).negate().applyQuaternion(rig);

    chart = real ? 0 : homeward * (1 - ramp(distance, CHART_FULL, CHART_GONE));

    if (glide?.toward && home !== null) {
      facing.copy(glide.toward).applyQuaternion(home.frame.quaternion).applyQuaternion(rig);
      camera.position.copy(facing).setLength(distance);
      camera.lookAt(0, 0, 0);
    }
    if (glide?.start && to !== null) {
      const { aim, clear } = glide.start;
      const way = between(aim, sideOf(to, aim, glide.to), eased(glide.share));
      wayOf(way, camera.position).multiplyScalar(distance);
      suns.forEach((sun, at) => {
        facing.copy(sun.frame.position).applyQuaternion(rig).add(world.position);
        passOver(camera.position, facing, clear[at] ?? 0);
      });
      camera.lookAt(0, 0, 0);
    }
    if (glide !== null && glide.share >= 1) {
      glide = null;
    }

    scene.updateMatrixWorld(true);
    const pixels = stage.clientHeight / 2 / slopeOf(camera);
    let closest = Number.POSITIVE_INFINITY;
    let waking: Look | null = null;
    let widest = WAKE_PIXELS;
    let turned = false;
    looks.forEach((look, index) => {
      look.frame.getWorldPosition(places[index]);
    });
    for (const whirls of swirling) {
      whirls.watch(camera.position);
    }
    for (const [index, look] of looks.entries()) {
      const place = places[index];
      const gap = place.distanceTo(camera.position);
      closest = Math.min(closest, gap - look.body.radius);
      const lent = lit[index];
      rays.forEach((ray, at) => {
        if (at < lent.length) {
          ray.copy(places[lent[at].source]).sub(place).normalize();
        } else {
          ray.set(0, 0, 0);
        }
      });
      look.light(rays, look === home ? chart : 0, weather ?? shown);
      const here = truly[index];
      lent.forEach(({ source, seen, reach }, at) => {
        const there = truly[source];
        const apart = (there.x - here.x) ** 2 + (there.y - here.y) ** 2 + (there.z - here.z) ** 2;
        const passed = hazes
          .filter((haze) => haze.lamps.includes(source))
          .reduce(
            (left, haze) => left * haze.passed(haze.mesh.worldToLocal(shaded.copy(place))),
            1,
          );
        const open = gaze.measured
          ? unhidden(place, places[source], looks[source].body.radius, shades[index], poleSeen)
              .share
          : 1;
        bares[index][at] = open;
        glares[index][at] = (passed * seen * reach ** 2) / apart;
      });
      if (gaze.measured) {
        overshadow(look);
      }
      const heat = swung[index] ? heatAt(system, index, shown) : look.body.physics.heat;
      turned = look.warm(heat, glares[index]) || turned;
      const wide = (look.body.radius * pixels) / Math.max(gap, 1e-6);
      tiny[index] = 2 * wide < SPECK_PIXELS;
      look.recede(tiny[index]);
      if (look.season !== undefined && !tiny[index]) {
        const wanted = 1 - ramp(rate / years[index], YEARS_SEEN, YEARS_BLURRED);
        const left = wanted - timely[index];
        timely[index] =
          Math.abs(left) < 0.01 ? wanted : timely[index] + left * Math.min(1, flown / SEASON_EASE);
        stale = stale || timely[index] !== wanted;
        look.season(seasonAt(system, index, shown, real), timely[index]);
      }
      if (look === home || look === star || look === to || look === sharp) {
        continue;
      }
      if (look.detail() === 0 && wide > widest) {
        stale = waking !== null || stale;
        widest = wide;
        waking = look;
      } else if (look.detail() === 0 && wide > WAKE_PIXELS) {
        stale = true;
      } else if (look.detail() > 0 && wide < SLEEP_PIXELS) {
        look.refine(0);
      }
    }
    waking?.refine(rough);
    if (gaze.measured) {
      looks.forEach(lend);
    }
    camera.updateMatrixWorld();
    const mist = mistNow();
    const { films, drifts } = spread;
    if (drifts.length > 0) {
      const nearest = looks
        .map((look, index) => ({
          look,
          place: places[index],
          wide: look.body.radius / Math.max(places[index].distanceTo(camera.position), 1e-9),
        }))
        .sort((left, right) => right.wide - left.wide)
        .slice(0, SCREEN_ROOM);
      const bared = nearest.filter(({ look }) => look.halo === 0);
      const slope = slopeOf(camera);
      const texel = (2 * slope) / (mist?.grid.y ?? renderer.domElement.height);
      const cutting = looks
        .map((look, index) => ({
          look,
          place: places[index],
          wide:
            Math.max(look.ball, look.wrap) /
            Math.max(places[index].distanceTo(camera.position), 1e-9),
        }))
        .filter(({ look, place, wide }) => {
          if (wide < SCREEN_LEAST * texel) {
            return false;
          }
          seat.copy(place).applyMatrix4(camera.matrixWorldInverse);
          const girth = Math.max(look.ball, look.wrap) + 2 * texel * seat.length();
          const within = (off: number, side: number) =>
            Math.abs(off) + side * seat.z < girth * Math.hypot(1, side);
          return within(seat.x, slope * camera.aspect) && within(seat.y, slope);
        })
        .sort((left, right) => right.wide - left.wide)
        .slice(0, SCREEN_ROOM);
      const parted = cutting.some(({ look }) => look.wrap > 0);
      for (const film of films) {
        film.behind.visible = parted;
        film.pitch.value = texel;
      }
      if (mist !== null) {
        mist.lens.set(slope * camera.aspect, slope);
        mist.behind.mesh.visible = parted;
      }
      mist?.screens.forEach((screen, at) => {
        const found = cutting[at];
        if (found === undefined) {
          screen.set(0, 0, 0, 0);
        } else {
          seat.copy(found.place).applyMatrix4(camera.matrixWorldInverse);
          screen.set(seat.x, seat.y, seat.z, found.look.ball);
          poleSeen(found).transformDirection(camera.matrixWorldInverse);
          mist.screenPoles[at].set(axis.x, axis.y, axis.z, 1 / found.look.flat - 1);
        }
        mist.wraps[at] = found?.look.wrap ?? 0;
      });
      for (const haze of drifts) {
        if (mist !== null) {
          haze.turn(shown, texel);
        }
        haze.mesh.worldToLocal(haze.eye.copy(camera.position));
        haze.jet?.turn(shown, haze.eye.length());
        haze.annulus?.turn(shown);
        const parent = haze.owner.body.parent;
        const around = hazes.find((other) => other.owner.body.id === parent);
        if (around !== undefined) {
          around.mesh.worldToLocal(seat.copy(places[haze.owner.body.id]));
          around.mesh.worldToLocal(shaded.copy(camera.position));
          haze.faint.value = around.passing(seat, shaded);
        }
        haze.mesh.getWorldQuaternion(across).invert();
        haze.heart.value = cutting.findIndex(
          ({ look, place }) =>
            look === haze.owner &&
            look.wrap > 0 &&
            haze.mesh.worldToLocal(seat.copy(place)).length() < HEARTED * look.ball,
        );
        haze.screens.forEach((screen, at) => {
          const found = cutting[at];
          if (found === undefined) {
            screen.set(0, 0, 0, 0);
          } else {
            haze.mesh.worldToLocal(seat.copy(found.place));
            screen.set(seat.x, seat.y, seat.z, found.look.ball);
            poleSeen(found).applyQuaternion(across);
            haze.screenPoles[at].set(axis.x, axis.y, axis.z, 1 / found.look.flat - 1);
          }
          haze.wraps[at] = found?.look.wrap ?? 0;
        });
        haze.bubbles.forEach((bubble, at) => {
          const found = bared[at];
          if (found === undefined) {
            bubble.set(0, 0, 0, 0);
          } else {
            const near = 1 - ramp(1 / found.wide, HAZE_NEAR[0], HAZE_NEAR[1]);
            haze.mesh.worldToLocal(seat.copy(found.place));
            bubble.set(seat.x, seat.y, seat.z, HAZE_BUBBLE * found.look.girth * near);
          }
        });
      }
      if (cradle !== null) {
        cradle.cocoon.mesh.position.copy(cradle.own.mesh.position);
        cradle.cocoon.mesh.updateMatrixWorld();
        cradle.cocoon.mesh.worldToLocal(cradle.cocoon.eye.copy(camera.position));
      }
      for (const { ring, members, start, year } of ringed) {
        const apse = start + (2 * Math.PI * shown) / (CAVITY_TURNS * year);
        ring.lopsided.y = Math.cos(apse);
        ring.lopsided.z = Math.sin(apse);
        ring.mesh.getWorldQuaternion(across).invert();
        members.forEach(({ look, own, angle }, index) => {
          ring.mesh.worldToLocal(seat.copy(places[look.body.id]));
          ring.blockers[index].set(seat.x, seat.y, seat.z, look.body.physics.glow / SUN_GLOW);
          if (own === undefined) {
            ring.blockerPoles[index].set(0, 1, 0, 0);
            return;
          }
          sloped
            .set(0, 1, 0)
            .applyQuaternion(own.mesh.getWorldQuaternion(along))
            .applyQuaternion(across);
          ring.blockerPoles[index].set(sloped.x, sloped.y, sloped.z, angle);
        });
      }
      for (const { look, around, crossing, bridge } of crossings) {
        crossing.cavity.set(around.lopsided.x, around.lopsided.y, around.lopsided.z);
        crossing.place(around.mesh.worldToLocal(seat.copy(places[look.body.id])));
        bridge?.cavity.copy(crossing.cavity);
        bridge?.star.copy(seat);
        crossing.turn(shown);
      }
      for (const { jet, around } of wrapped) {
        jet.mesh.updateWorldMatrix(true, false);
        jet.outerInto.copy(around.mesh.matrixWorld).invert().multiply(jet.mesh.matrixWorld);
      }
      for (const { look, around, jet, beam } of strays) {
        if (jet !== null) {
          jet.mesh.updateWorldMatrix(true, false);
          jet.into.copy(around.mesh.matrixWorld).invert().multiply(jet.mesh.matrixWorld);
          jet.turn(shown, around.eye.length());
        }
        if (beam !== null) {
          beam.mesh.updateWorldMatrix(true, false);
          beam.into.copy(around.mesh.matrixWorld).invert().multiply(beam.mesh.matrixWorld);
        }
        look.frame.updateMatrixWorld();
      }
    }
    for (const glare of glaring) {
      const middle = places[glare.body.id];
      const within = looks
        .filter((look) => look !== glare)
        .map((look) => ({ look, apart: places[look.body.id].distanceTo(middle) }))
        .filter(
          ({ look, apart }) =>
            look.halo > 0 || apart < HALO_SLACK * glare.halo + BALL_SLACK * look.ball,
        )
        .sort((left, right) => left.apart - right.apart);
      glare.screens.forEach((screen, at) => {
        const look = within[at]?.look;
        if (look === undefined) {
          screen.set(0, 0, 0, 0);
          glare.poles[at].set(0, 0, 0, 0);
          glare.suns[at] = 0;
          return;
        }
        seat.copy(places[look.body.id]).applyMatrix4(camera.matrixWorldInverse);
        screen.set(seat.x, seat.y, seat.z, look.ball);
        axis
          .set(0, 1, 0)
          .applyQuaternion(look.frame.getWorldQuaternion(stance))
          .transformDirection(camera.matrixWorldInverse);
        glare.poles[at].set(axis.x, axis.y, axis.z, 1 / look.flat - 1);
        glare.suns[at] = look.halo > 0 ? 1 : 0;
      });
    }
    if (gaze.measured && shooting !== null) {
      expose();
    }
    looks.forEach((look, index) => {
      if (gaze.measured && tiny[index]) {
        clears.setX(index, clearOf(places[index]));
      }
      const at = look.frame.position;
      spots.setXYZ(index, at.x - spot.x, at.y - spot.y, at.z - spot.z);
      girths.setX(index, look.detail() === 0 || tiny[index] ? look.body.radius : 0);
      const lamp = looks[sources[index][0] ?? index].frame.position;
      lamps.setXYZ(index, lamp.x - spot.x, lamp.y - spot.y, lamp.z - spot.z);
    });
    dust.position.copy(spot);
    points.position.copy(spot);
    spots.needsUpdate = true;
    girths.needsUpdate = true;
    clears.needsUpdate = true;
    lamps.needsUpdate = true;
    if (turned) {
      tinge();
    }
    const dense = renderer.getPixelRatio();
    speckMaterial.uniforms.scale.value = pixels * dense;
    speckMaterial.uniforms.least.value = SPECK_PIXELS * dense;
    for (const belt of belts) {
      belt.turn(shown, dense, pixels * dense);
    }
    for (const haze of hazes) {
      const clouds = [
        ...haze.swarms,
        ...belts.filter((belt) => belt.owner === haze.owner && belt.hub === haze.about),
      ];
      for (const cloud of clouds) {
        cloud.into.copy(haze.mesh.matrixWorld).invert().multiply(cloud.points.matrixWorld);
      }
      for (const swarm of haze.swarms) {
        swarm.points.worldToLocal(seat.copy(places[swarm.planet]));
        const angle = Math.atan2(seat.z, seat.x);
        swarm.guide(angle);
        swarm.turn(shown, dense, pixels * dense);
        if (swarm.slot >= 0) {
          const lift = gaze.measured ? swarm.arm : swarm.wake;
          haze.spirals[swarm.slot].set(swarm.orbit, lift, Math.cos(angle), Math.sin(angle));
        }
      }
    }
    for (const { rim } of hems) {
      rim.visible = gaze.tracks;
    }
    for (const track of tracks) {
      const gap = seat
        .copy(track.middle)
        .applyMatrix4(world.matrixWorld)
        .distanceTo(camera.position);
      const size = (track.reach * pixels) / Math.max(gap, 1e-6);
      const whole = track.about === pointed || holds(track.about, shift.to);
      track.material.opacity =
        TRACK_SHADE * (whole ? 1 : track.swept) * (1 - chart) * ramp(size, TRACK_GONE, TRACK_FULL);
      track.line.visible = gaze.tracks && track.material.opacity > 0;
      if (track.line.visible && track.drawn !== track.anomaly) {
        const sine = Math.sin(track.anomaly);
        const cosine = Math.cos(track.anomaly);
        const { major, minor, path } = track;
        halves.forEach((half, step) => {
          const along = -2 * half.sine * (sine * half.cosine + cosine * half.sine);
          const across = 2 * half.sine * (cosine * half.cosine - sine * half.sine);
          path.setXYZ(
            step,
            major.x * along + minor.x * across,
            major.y * along + minor.y * across,
            major.z * along + minor.z * across,
          );
        });
        path.needsUpdate = true;
        track.drawn = track.anomaly;
      }
    }
    const ground = clearances.reduce(
      (least, ask) => Math.min(least, ask()),
      Number.POSITIVE_INFINITY,
    );
    const grounded = real && Number.isFinite(ground);
    const least = !real ? NEAR_LEAST : grounded ? GROUND_NEAR : REAL_NEAR;
    camera.near = Math.max(least, Math.min(20, (grounded ? ground : closest) * 0.25));
    camera.far = (camera.position.distanceTo(world.position) + Math.max(brim, veiled)) * 1.2 + 50;
    openFar(camera);
    vault.position.copy(camera.position);
    vault.scale.setScalar(camera.far * 0.8);
    vault.updateMatrixWorld(true);
    holes.forEach((hole, at) => {
      seat.copy(places[hole.body.id]).sub(camera.position);
      const apart = Math.max(seat.length(), 1e-9);
      lenses[at].set(
        seat.x / apart,
        seat.y / apart,
        seat.z / apart,
        (2 * hole.body.radius) / apart,
      );
    });
    eye.copy(camera.position);
    first.frame.worldToLocal(eye);
    opened?.cutaway?.aim(camera.position);
    opened?.cutaway?.turn(weather ?? shown);
  };

  const projected = new Vector3();
  const caption = (look: Look, index: number) => {
    const label = names[index];
    look.frame.getWorldPosition(place);
    const gap = place.distanceTo(camera.position);
    projected.copy(place).project(camera);
    const { clientWidth: width, clientHeight: height } = stage;
    const x = (projected.x * 0.5 + 0.5) * width;
    const y = (0.5 - projected.y * 0.5) * height;
    const half = slopeOf(camera);
    const disc = (look.body.radius / gap / half) * (height / 2);
    let shown = gaze.names && chart < 0.5 && projected.z < 1 && gap > look.body.radius;
    const parent = look.body.parent;
    if (shown && parent !== null && look.body.id !== shift.to) {
      const kin = looks[parent];
      kin.frame.getWorldPosition(place);
      const sunk = (kin.body.radius / place.distanceTo(camera.position) / half) * (height / 2);
      place.project(camera);
      const across = (place.x - projected.x) * 0.5 * width;
      const down = (projected.y - place.y) * 0.5 * height;
      shown =
        look.halo > 0
          ? Math.abs(across) > NAME_WIDTH || Math.abs(down + sunk - disc) > NAME_HEIGHT
          : Math.hypot(across, down) > KIN_CLEARANCE;
    }
    if (shown && look.body.id !== shift.to && shift.to < looks.length) {
      const front = places[shift.to];
      seat.copy(places[index]).sub(camera.position).normalize();
      const along = seat.dot(axis.copy(front).sub(camera.position));
      const aside = front.distanceToSquared(camera.position) - along ** 2;
      shown = along <= 0 || along >= gap || aside >= looks[shift.to].body.radius ** 2;
    }
    label.style.display = shown ? "" : "none";
    if (shown) {
      label.classList.toggle("focus", look.body.id === shift.to);
      label.style.transform = `translate(-50%, 0) translate(${x.toFixed(1)}px, ${(y + disc + LABEL_GAP).toFixed(1)}px)`;
    }
  };

  let presented = performance.now();
  let settled = false;
  let running = false;
  let texel = 2;
  const dustArea = () => {
    const frame = mistNow()?.frame;
    return frame === undefined
      ? 0
      : Math.max(0, frame.z - frame.x) *
          Math.max(0, frame.w - frame.y) *
          stage.clientWidth *
          stage.clientHeight;
  };
  const auto = () => gaze.measured && gaze.held === null && shooting !== null;
  const aimed = () => Math.min(shutter.aim, shutter.most);
  const sight = () => {
    if (shutter.asked || shooting === null) {
      shutter.again = true;
      return;
    }
    shutter.asked = true;
    shutter.again = false;
    const { drawn, round } = shutter;
    shooting
      .metering(drawn, shutter.most)
      .then((aim) => {
        if (round === shutter.round) {
          shutter.aim = aim;
        }
      })
      .catch(() => {})
      .finally(() => {
        shutter.asked = false;
        if (shutter.again && alive) {
          sight();
        }
      });
  };
  const measure = (now: number) => {
    shooting?.meter();
    shutter.drawn = exposure.value;
    shutter.read = now;
    shutter.owed = false;
  };
  const present = (now: number) => {
    shutter.owed = !shutter.snap && (shutter.asked || now - shutter.read < METER_GAP);
    draw(now);
    if (!auto() || shooting === null || shutter.owed) {
      return;
    }
    if (shutter.snap) {
      shutter.round++;
    }
    for (let turn = 0; shutter.snap && turn < SNAPS; turn++) {
      shutter.aim = shooting.metered(shutter.drawn, shutter.most);
      shutter.snap = Math.abs(Math.log2(aimed() / iris.opened())) > SNAPPED;
      if (shutter.snap) {
        iris.snap(aimed());
        draw(now);
      }
    }
    shutter.snap = false;
    sight();
  };
  const graded = () => (gaze.measured ? grader.grade(settled) : GRADES[0]);
  const draw = (now: number) => {
    stale = false;
    flown = Math.min(LONGEST_LAPSE, now - presented);
    presented = now;
    const grade = graded();
    if (renderer.getPixelRatio() !== density * grade.share) {
      renderer.setPixelRatio(density * grade.share);
    }
    if (gaze.measured) {
      shooting?.fit(coarse.matches ? 0 : grade.samples);
    }
    const lead = pace > 0 ? Math.min(1, ((now - since) * pace) / 1000) : 0;
    const [width, height] = [Math.max(1, stage.clientWidth), Math.max(1, stage.clientHeight)];
    const { drifts, films } = spread;
    const mist = mistNow();
    if (mist !== null) {
      texel = settled ? RESTED : gauge.texel(dustArea());
      mist.fit(width, height, texel);
    }
    arrange(tick + lead);
    for (const listener of presentListeners) {
      listener();
    }
    looks.forEach(caption);
    if (opened !== null) {
      notes.show(
        opened.notes,
        opened.cutaway,
        camera,
        places[opened.look.body.id],
        opened.look.body.radius,
        { width: stage.clientWidth, height: stage.clientHeight },
      );
    }
    if (mist?.ahead.mesh.visible) {
      const backdrop = scene.background;
      const veil = renderer.getClearAlpha();
      const seen = drifts.filter(({ mesh }) => mesh.visible);
      if (cradle?.cocoon.mesh.visible) {
        mist.frame.set(0, 0, 1, 1);
      } else {
        mist.frame.copy(
          frameOver(
            seen.map(({ mesh }) => mesh),
            camera,
          ),
        );
        const [across, up] = [2 / mist.grid.x, 2 / mist.grid.y];
        mist.frame.set(
          Math.max(0, mist.frame.x - across),
          Math.max(0, mist.frame.y - up),
          Math.min(1, mist.frame.z + across),
          Math.min(1, mist.frame.w + up),
        );
      }
      scene.background = null;
      renderer.setClearAlpha(0);
      camera.layers.set(MIST_LAYER);
      if (mist.behind.mesh.visible) {
        for (const haze of drifts) {
          haze.behind.value = 1;
        }
        renderer.setRenderTarget(mist.behind.target);
        renderer.render(scene, camera);
        for (const haze of drifts) {
          haze.behind.value = 0;
        }
      }
      camera.layers.enable(COCOON_LAYER);
      renderer.setRenderTarget(mist.ahead.target);
      renderer.render(scene, camera);
      camera.layers.set(0);
      renderer.setRenderTarget(null);
      renderer.setClearAlpha(veil);
      scene.background = backdrop;
    }
    smoke.draw(camera, settled, gaze.measured || mist === null ? grade.share : FINEST / texel);
    if (gaze.measured && shooting !== null) {
      for (const film of films) {
        if (film.group.visible) {
          film.cut();
          film.look(camera, grade.maps);
        }
      }
      renderer.setRenderTarget(shooting.target);
      renderer.render(scene, camera);
      shooting.develop(camera, gaze.lens);
      if (auto() && !shutter.owed) {
        measure(now);
      }
    } else {
      renderer.render(scene, camera);
    }
    drawn.position.copy(camera.position);
    drawn.quaternion.copy(camera.quaternion);
    if (fore.children.length > 0) {
      const { near, far } = camera;
      camera.near = range.near;
      camera.far = range.far;
      camera.updateProjectionMatrix();
      renderer.autoClear = false;
      renderer.clearDepth();
      renderer.render(fore, camera);
      renderer.autoClear = true;
      camera.near = near;
      camera.far = far;
      camera.updateProjectionMatrix();
    }
  };

  const fit = () => {
    const width = Math.max(1, stage.clientWidth);
    const height = Math.max(1, stage.clientHeight);
    renderer.setSize(width, height);
    shutter.snap = true;
    camera.aspect = width / height;
    camera.fov = (Math.atan(slopeFor(width, height)) * 360) / Math.PI;
    camera.updateProjectionMatrix();
    for (const listener of resizeListeners) {
      listener(width, height);
    }
    present(performance.now());
  };
  const watch = new ResizeObserver(fit);
  watch.observe(stage);

  const pointer = new Vector2();
  const raycaster = new Raycaster();
  const ball = new Sphere();
  const hit = new Vector3();
  const down = new Set<number>();
  let press: Press | null = null;
  const emit = (at: Vector3 | null) => {
    for (const listener of tapListeners) {
      listener(at);
    }
  };
  const tap = (x: number, y: number) => {
    if (claimListeners.some((claim) => claim(x, y))) {
      return;
    }
    const bounds = renderer.domElement.getBoundingClientRect();
    pointer.set(
      ((x - bounds.left) / bounds.width) * 2 - 1,
      1 - ((y - bounds.top) / bounds.height) * 2,
    );
    raycaster.setFromCamera(pointer, camera);
    let found: Look | null = null;
    let nearest = Number.POSITIVE_INFINITY;
    for (const look of looks) {
      look.frame.getWorldPosition(ball.center);
      const gap = ball.center.distanceTo(camera.position);
      ball.radius = Math.max(look.body.radius, gap * PICK_SHARE);
      if (raycaster.ray.intersectSphere(ball, hit) !== null && gap < nearest) {
        nearest = gap;
        found = look;
      }
    }
    if (found === null) {
      emit(null);
      return;
    }
    if (home === null || found !== home || shift.to !== homeId || chart < 0.5) {
      attend(found.body.id);
      return;
    }
    home.frame.getWorldPosition(ball.center);
    ball.radius = home.body.radius;
    if (raycaster.ray.intersectSphere(ball, hit) === null) {
      emit(null);
      return;
    }
    emit(home.frame.worldToLocal(hit.clone()));
  };
  renderer.domElement.addEventListener("pointerdown", (event) => {
    down.add(event.pointerId);
    press = down.size === 1 ? { id: event.pointerId, x: event.clientX, y: event.clientY } : null;
  });
  renderer.domElement.addEventListener("pointercancel", (event) => {
    down.delete(event.pointerId);
    press = null;
  });
  renderer.domElement.addEventListener("pointerup", (event) => {
    down.delete(event.pointerId);
    const started = press;
    press = null;
    if (started === null || started.id !== event.pointerId) {
      return;
    }
    const slack = event.pointerType === "mouse" ? CLICK_SLACK : TAP_SLACK;
    if (Math.hypot(event.clientX - started.x, event.clientY - started.y) <= slack) {
      tap(event.clientX, event.clientY);
    }
  });

  let previous = performance.now();
  let alive = true;
  const animate = (now: number) => {
    if (!alive) {
      return;
    }
    requestAnimationFrame(animate);
    const elapsed = Math.max(0, (now - previous) / 1000);
    previous = Math.max(previous, now);
    const stride = Math.min(STRIDE, elapsed);
    if (shift.share < 1) {
      shift.share = Math.min(1, shift.share + stride / shift.hop.time);
      stale = true;
    }
    if (glide !== null) {
      glide.share = Math.min(1, glide.share + stride / glide.hop.time);
      camera.position.setLength(glide.hop.distance(glide.share));
      stale = true;
    }
    const reach = reachNow();
    controls.minDistance = APPROACH * reach;
    controls.maxDistance = Math.max(
      outmost + FAR_VIEW * spot.length(),
      glide === null ? 0 : camera.position.length(),
    );
    const span = ((camera.position.length() - reach) / reach) * slopeOf(camera);
    controls.rotateSpeed = Math.min(1, span / Math.PI);
    controls.update();
    for (const listener of frameListeners) {
      listener(elapsed);
    }
    const turning = auto() && iris.turn(aimed(), elapsed);
    const moving = pace > 0 && (chart < 1 || busy());
    const due = moving && (!coarse.matches || now - presented >= HANDHELD_FRAME);
    const dusty = mistNow()?.ahead.mesh.visible === true;
    if (stale || due) {
      if (running && dusty && !coarse.matches) {
        gauge.note(1000 * elapsed, dustArea());
      }
      const lasting = running || moving;
      if (gaze.measured && lasting) {
        grader.note(now - presented, coarse.matches && !stale ? HANDHELD_LATE : undefined);
      }
      running = true;
      settled = settled && gaze.measured && !lasting;
      present(now);
    } else if (turning) {
      present(now);
    } else {
      running = false;
      if (shutter.owed && !shutter.asked && auto() && now - shutter.read >= METER_GAP) {
        measure(now);
        sight();
      }
      const rough =
        smoke.rough() ||
        (gaze.measured ? grader.grade(true) !== graded() : dusty && texel !== RESTED);
      if (!settled && rough && now - presented >= SETTLED) {
        settled = true;
        present(now);
      }
    }
  };
  requestAnimationFrame(animate);
  see(outset);

  return {
    camera,
    labels,
    world,
    fore,
    surface: first.frame,
    relief: first.relief(),
    defines,
    eye,
    chart: () => chart,
    size: () => ({ width: stage.clientWidth, height: stage.clientHeight }),
    invalidate,
    clock(nextTick, nextPace, nextWeather, nextRate = nextPace) {
      tick = nextTick;
      pace = nextPace;
      weather = nextWeather ?? null;
      rate = nextRate;
      since = performance.now();
      stale = true;
    },
    lively(report) {
      busy = report;
    },
    onFrame: (listener) => frameListeners.push(listener),
    onPresent: (listener) => presentListeners.push(listener),
    onResize(listener) {
      resizeListeners.push(listener);
      listener(Math.max(1, stage.clientWidth), Math.max(1, stage.clientHeight));
    },
    onTap: (listener) => tapListeners.push(listener),
    onFocus: (listener) => focusListeners.push(listener),
    onArrange: (listener) => arrangeListeners.push(listener),
    onClaim: (listener) => claimListeners.push(listener),
    focus: attend,
    outline(id, chosen) {
      for (const { rim } of hems) {
        world.remove(rim);
      }
      hems = belts
        .filter((belt) => belt.owner.body.id === id && chosen.includes(belt.index))
        .map(hemmed);
      for (const { rim } of hems) {
        world.add(rim);
      }
      stale = true;
    },
    probe(radius) {
      const frame = new Group();
      world.add(frame);
      probes.push({ frame, radius });
      return { id: looks.length + probes.length - 1, frame };
    },
    depth(near, far) {
      range.near = near;
      range.far = far;
    },
    frame: (id) => looks[id].frame,
    paint: (id) => looks[id].paint,
    skyless: (id) => looks[id].skyless,
    bare(id, next) {
      looks[id].bare(next);
      stale = true;
    },
    onClearance: (listener) => clearances.push(listener),
    sharpen(id) {
      const next = id === null ? null : looks[id];
      if (next === sharp) {
        return;
      }
      if (sharp !== null && sharp !== home && sharp !== star && sharp !== lookOf(shift.to)) {
        sharp.refine(rough);
      }
      sharp = next;
      sharp?.refine(fine);
      stale = true;
    },
    see,
    held: () => heldOf(exposure.value),
    daylights: () => daylightsOf(exposure.value),
    measurable,
    buried() {
      const look = lookOf(shift.to);
      if (!gaze.measured || look === null) {
        return null;
      }
      const place = places[look.body.id];
      const ball = look.body.radius;
      const sides = SIGHTED.map(([right, up]) =>
        new Vector3(right, up, 0)
          .applyQuaternion(camera.quaternion)
          .multiplyScalar(ball)
          .add(place),
      );
      facing.copy(camera.position).sub(place).setLength(ball).add(place);
      const hidden = (all: Veil[]) => [facing, ...sides].every((at) => clearFrom(at, all) < BURIED);
      return hidden(swirling) ? "Gas" : hidden(veilsNow()) ? "Dust" : null;
    },
    missing: undrawn.filter(([, parts]) => parts.length > 0).map(([kind]) => kind),
    cut(on) {
      cutting = on;
      reopen();
      const distance = camera.position.length();
      if (on && shift.share >= 1 && distance < framed(shift.to)) {
        const to = framed(shift.to);
        glide = { to, share: 0, hop: hopTo(to), toward: null, start: null };
      }
    },
    plumb(up, share) {
      if (up !== null) {
        plumbed.up.copy(up).normalize();
      }
      plumbed.share = up === null ? 0 : Math.max(0, Math.min(1, share));
    },
    visit(toward) {
      if (homeId === null) {
        return;
      }
      if (shift.to !== homeId) {
        attend(homeId);
      }
      const distance = camera.position.length();
      const within = shift.share >= 1 && distance <= CHART_FULL;
      const to = within ? distance : HOME_VIEW;
      const flying = shift.share < 1;
      glide = {
        to,
        share: within ? 1 : flying ? shift.share : 0,
        hop: flying ? shift.hop : hopTo(to),
        toward: toward.clone(),
        start: null,
      };
      stale = true;
    },
    view: () => ({ focus: shift.to, camera: drawn.position.clone() }),
    resume(view) {
      lookOf(view.focus)?.refine(fine);
      shift.from = view.focus;
      shift.to = view.focus;
      reopen();
      shift.share = 1;
      glide = null;
      camera.position.copy(view.camera);
      shutter.snap = true;
      stale = true;
    },
    gpu() {
      const gl = renderer.getContext();
      const unmasked = gl.getExtension("WEBGL_debug_renderer_info");
      return String(gl.getParameter(unmasked?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER));
    },
    dispose() {
      alive = false;
      watch.disconnect();
      controls.dispose();
      shooting?.dispose();
      smoke.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      labels.remove();
    },
  };
}
