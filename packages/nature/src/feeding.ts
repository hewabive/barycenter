import { mixedOf } from "./architecture.ts";
import { boundaryOf, type Core, coreOf, type Medium, passingOf, reachOf, zoneOf } from "./cores.ts";
import {
  type Joining,
  massOf,
  type Planet,
  type Seat,
  type Seated,
  sizeOf,
  type Totals,
} from "./encounters.ts";
import type { Formed } from "./forming.ts";
import { type Gathering, type Recorder, recorderOf } from "./gathering.ts";
import { type Joined, TOLD } from "./history.ts";
import { EARTH_MASS, GRAVITY } from "./physics.ts";
import { createRandom } from "./random.ts";
import * as Real from "./real.ts";
import { FREEZING } from "./solids.ts";
import type { Belt, Lump, Swarm } from "./swarm.ts";
import { sweptOf } from "./sweep.ts";

export interface Meal {
  time: number;
  id: number;
  solids: number;
  gas: number;
  from: Seat;
  to: Seat;
}

export interface Sprung {
  id: number;
  time: number;
  solids: number;
  orbit: number;
  gathered: number[];
  joinings: Joined[];
}

export interface Book extends Totals {
  bands: number[];
}

export interface Fed {
  meals: Meal[];
  sprung: Sprung[];
  growths: Map<number, Gathering[]>;
  belts: Belt[];
  eaten: number;
  left: Book;
  thrown: Book;
  ground: Book;
  work: number;
}

export interface Feeding {
  next(time: number): number;
  feed(planets: Planet[], until: number): Planet[];
  tell(stood: Seated, time: number): void;
  joined(joining: Joining, heavier: number): void;
  moved(planet: Planet, time: number): void;
  told(): Fed;
}

export interface Table {
  star: number;
  luck: number;
  end: number;
  swarm: Swarm;
  fill: Medium["fill"];
  bodies: Formed[];
  small: Formed[];
  grinds?: boolean;
}

interface Eater {
  id: number;
  planet: Planet;
  core: Core;
  gathered: number[];
  pebbles: number[];
  boulders: number[];
  stirred: number;
  fresh: number;
  earlier: Gathering[];
  recorder: Recorder;
  joined: Gathering[];
  risen: boolean;
  leapt: number | null;
  level: number;
  pending: Seat;
  near: number;
  far: number;
  passed: number;
  spared: number;
}

interface Dish extends Lump {
  bands: number[];
}

const SYNC = 0.1;
const BUDGE = 0.25;
const WILD = 0.95;
const SLIVER = 1e-4;
const SWEPT = 0.01;
const EMBRYO = 0.01 * EARTH_MASS;
const PASSED = 1 + 1e-12;
const SPARED_SALT = 0x5ee6b1c7;
const STILL: Seat = { orbit: 1, stretch: 1, tilt: 1 };

const emptyDish = (): Dish => ({ mass: 0, root: 0, inverse: 0, bands: FREEZING.map(() => 0) });

function serve(dish: Dish, from: Dish, share: number): void {
  dish.mass += share * from.mass;
  dish.root += share * from.root;
  dish.inverse += share * from.inverse;
  for (const [band, mass] of from.bands.entries()) {
    dish.bands[band] += share * mass;
  }
}

const dishOf = ({ planet, gathered }: Eater): Dish => ({
  mass: planet.solids,
  root: planet.solids * Math.sqrt(planet.orbit),
  inverse: planet.solids / planet.orbit,
  bands: gathered,
});

const rootOf = ({ orbit, stretch, tilt }: Seat) =>
  Math.sqrt(orbit * (1 - stretch * stretch)) * Real.cos(tilt);

export function seatAfter(
  { orbit, stretch, tilt }: Seat,
  mass: number,
  eaten: Lump,
  thrown: Lump,
): { seat: Seat; work: number; root: number } {
  const held = mass * rootOf({ orbit, stretch, tilt });
  const whole = mass + eaten.mass;
  const kept = { stretch: (stretch * mass) / whole, tilt: (tilt * mass) / whole };
  const level = (1 - kept.stretch * kept.stretch) * Real.pow(Real.cos(kept.tilt), 2);
  const joined = Real.pow((held + eaten.root) / whole, 2) / level;
  const settled = 1 / (1 / joined + thrown.inverse / whole);
  return {
    seat: { orbit: settled, ...kept },
    work: (mass / orbit + eaten.inverse - whole / joined) / 2,
    root: held + eaten.root + thrown.root - whole * Math.sqrt(settled * level),
  };
}

const lastsOf = (joinings: Joined[]): Gathering[] =>
  joinings.flatMap(({ joined }) => [...joined.growth.slice(-1), ...lastsOf(joined.joinings)]);

export function feedingOf(table: Table, fine = 1): Feeding {
  const { star, luck, end, bodies, small: seeds } = table;
  const swarm = table.swarm.copy();
  const pull = GRAVITY * star;
  let [zoneNear, zoneFar] = [0, Number.POSITIVE_INFINITY];
  const medium: Medium = {
    star,
    end: Number.POSITIVE_INFINITY,
    viscosity: 1,
    turbulence: 1,
    girth: 0,
    oval: 0,
    sweeps: true,
    fill: table.fill,
    torqueAt: () => ({ lindblad: 0, corotation: 0 }),
    solidsIn: (near, far) => {
      const [low, high] = [Math.max(near, zoneNear), Math.min(far, zoneFar)];
      return high > low ? (swarm.solidsIn(low, high) * (far - near)) / (high - low) : 0;
    },
    bodyIn: swarm.bodyIn,
    tailIn: swarm.tailIn,
    grinds: table.grinds ?? true,
  };
  let near = 0;
  const ground = [...bodies, ...seeds]
    .filter(({ stirred }) => stirred.every((square) => square > 0))
    .sort((one, two) => one.orbit - two.orbit);
  for (const [at, { orbit, stirred }] of ground.entries()) {
    const next = ground[at + 1];
    const far = next === undefined ? Number.POSITIVE_INFINITY : Math.sqrt(orbit * next.orbit);
    swarm.stirTo(near, far, stirred);
    near = far;
  }
  let [time, swept] = [end, end];
  let [eaten, work, lent] = [0, 0, 0];
  const thrown: Book = { mass: 0, energy: 0, momentum: 0, bands: FREEZING.map(() => 0) };
  const worn = emptyDish();
  const meals: Meal[] = [];
  const sprung: Sprung[] = [];
  const eaters = new Map<number, Eater>();
  const eaterOf = (formed: Formed, id: number, planet: Planet, risen: boolean): Eater => {
    const core = coreOf(
      { mass: formed.solids, orbit: formed.orbit, time: end, edge: 0 },
      medium,
      fine,
    );
    const latest = formed.growth[formed.growth.length - 1];
    return {
      id,
      planet,
      core,
      gathered: planet.gathered,
      pebbles: [...latest.pebbles],
      boulders: [...latest.boulders],
      stirred: latest.stirred,
      fresh: latest.fresh,
      earlier: formed.growth.slice(0, -1),
      recorder: recorderOf(latest, risen ? 0 : EMBRYO),
      joined: risen ? [] : lastsOf(formed.joinings),
      risen,
      leapt: null,
      level: planet.solids,
      pending: STILL,
      near: 0,
      far: Number.POSITIVE_INFINITY,
      passed: 0,
      spared: -Real.log(createRandom(mixedOf(luck, SPARED_SALT, id)).next()),
    };
  };
  let small: Eater[] = seeds.map((seed, at) => {
    const id = bodies.length + at;
    const { solids, orbit } = seed;
    const gathered = [...seed.gathered];
    const planet = { id, solids, gas: 0, gathered, seeds: seed.seeds, orbit, stretch: 0, tilt: 0 };
    return eaterOf(seed, id, planet, false);
  });
  const nowOf = ({ planet, pebbles, boulders, stirred, fresh }: Eater, at: number): Gathering => ({
    time: at,
    orbit: planet.orbit,
    stretch: planet.stretch,
    pebbles: [...pebbles],
    boulders: [...boulders],
    stirred,
    fresh,
    gas: planet.gas,
  });
  const leap = (eater: Eater, at: number) => {
    eater.recorder.stay(at);
    eater.recorder.leap(nowOf(eater, at));
    eater.leapt = null;
  };
  const roots = new Map<number, number>();
  const settledOn = (planet: Planet): Eater => {
    const known = eaters.get(planet.id);
    if (known !== undefined) {
      known.planet = planet;
      known.gathered = planet.gathered;
      return known;
    }
    const root = roots.get(planet.id) ?? planet.id;
    const made = eaterOf(bodies[root], root, planet, true);
    eaters.set(planet.id, made);
    return made;
  };
  const throwOut = (dish: Dish, root: number) => {
    thrown.mass += dish.mass;
    thrown.momentum += root * Math.sqrt(pull);
    for (const [band, mass] of dish.bands.entries()) {
      thrown.bands[band] += mass;
    }
  };
  const reseat = (eater: Eater, seat: Seat) => {
    const { planet, pending } = eater;
    const ratio = (after: number, before: number) => (before > 0 ? after / before : 1);
    eater.pending = {
      orbit: pending.orbit * (seat.orbit / planet.orbit),
      stretch: pending.stretch * ratio(seat.stretch, planet.stretch),
      tilt: pending.tilt * ratio(seat.tilt, planet.tilt),
    };
    Object.assign(planet, seat);
  };
  const seatedBy = (eater: Eater, ate: Dish, off: Dish) => {
    const { planet } = eater;
    const mass = massOf(planet);
    const { seat, work: raised, root } = seatAfter(planet, mass, ate, off);
    work += raised * pull;
    throwOut(off, root);
    reseat(eater, seat);
    planet.solids += ate.mass;
    for (const [band, share] of ate.bands.entries()) {
      planet.gathered[band] += share;
    }
  };
  const enter = ({ planet, near, far }: Eater) => {
    [zoneNear, zoneFar] = [near, far];
    medium.oval = planet.stretch;
    medium.lean = planet.tilt;
    medium.girth = planet.gas > 0 ? sizeOf(massOf(planet), planet.gas) : 0;
  };
  const split = (all: Eater[]) => {
    const reaches = all.map(({ planet }) =>
      reachOf(planet.orbit, zoneOf(planet.orbit, massOf(planet), star), planet.stretch),
    );
    for (const [at, eater] of all.entries()) {
      eater.near = 0;
      eater.far = Number.POSITIVE_INFINITY;
      if (at > 0 && reaches[at - 1].far > reaches[at].near) {
        const [low, high] = [all[at - 1], eater].map(({ planet }) => ({
          mass: massOf(planet),
          orbit: planet.orbit,
        }));
        eater.near = boundaryOf(low, high);
        all[at - 1].far = eater.near;
      }
    }
  };
  const zoneNow = ({ planet, near, far }: Eater) => {
    const half = zoneOf(planet.orbit, massOf(planet), star);
    const reach = reachOf(planet.orbit, half, planet.stretch);
    const [low, high] = [Math.max(reach.near, near), Math.min(reach.far, far)];
    const lying = high > low ? swarm.solidsIn(low, high) : 0;
    const budge = (BUDGE * fine * half * massOf(planet)) / planet.orbit;
    return { half, low, high, lying, budge, wider: (reach.far - reach.near) / (high - low) };
  };
  const fling = (eater: Eater, low: number, high: number) => {
    for (let isLast = false; !isLast; ) {
      const now = zoneNow(eater);
      const [near, far] = [Math.max(low, now.low), Math.min(high, now.high)];
      const lying = far > near ? swarm.solidsIn(near, far) : 0;
      isLast = now.budge >= lying;
      const depth = isLast ? Number.POSITIVE_INFINITY : -Real.log1p(-now.budge / lying);
      const off = emptyDish();
      swarm.drain(near, far, depth, off.bands, undefined, off);
      seatedBy(eater, emptyDish(), off);
    }
  };
  const graze = (eater: Eater, from: number, until: number) => {
    const { core, planet } = eater;
    const first = { orbit: planet.orbit, solids: planet.solids };
    let at = from;
    while (at < until) {
      const { orbit, solids, gas } = planet;
      const { half, low, high, lying, budge, wider } = zoneNow(eater);
      if (
        Math.abs(orbit - first.orbit) >= BUDGE * fine * half ||
        solids >= (1 + BUDGE * fine) * first.solids
      ) {
        return at;
      }
      const body = swarm.bodyIn(low, high);
      if (!(lying > Math.max(body, SLIVER * swarm.touchedIn(low, high)))) {
        return until;
      }
      const [eccentricity, inclination] = swarm.stirredIn(low, high);
      enter(eater);
      core.state = { ...core.state, time: at, orbit, solids, gas, eccentricity, inclination };
      [core.state.removed, core.state.thinned, core.state.ground] = [0, 0, 0];
      core.refresh();
      const { removed, share } = core.rates;
      const span = core.step(Math.min(core.spanOf(), budge / ((1 - share) * removed), until - at));
      const { state } = core;
      swarm.stirBy(low, high, [state.eccentricity - eccentricity, state.inclination - inclination]);
      const [ate, off, dish] = [emptyDish(), emptyDish(), emptyDish()];
      const milling = state.ground > 0 ? state.ground / (state.ground + state.removed) : 0;
      const spread = (1 - milling) * wider + milling;
      swarm.drain(low, high, state.thinned * spread, dish.bands, undefined, dish, {
        share: milling / spread,
        into: worn,
      });
      const kept = state.removed > 0 ? Math.max(0, state.solids - solids) / state.removed : 0;
      serve(ate, dish, Math.min(1, kept));
      serve(off, dish, 1 - Math.min(1, kept));
      for (const [band, mass] of ate.bands.entries()) {
        eater.boulders[band] += mass;
      }
      const square = (5 / 8) * state.eccentricity + state.inclination / 2;
      eater.stirred += (0.5 * ate.mass * square * pull) / orbit;
      eater.fresh += ate.mass;
      eaten += eater.risen ? ate.mass : 0;
      seatedBy(eater, ate, off);
      at = span < until - at ? at + span : until;
      if (state.eccentricity >= WILD) {
        fling(eater, low, high);
        if (Math.abs(planet.orbit - orbit) < BUDGE * half) {
          return until;
        }
      }
    }
    return until;
  };
  const passedBy = ({ planet }: Eater, most: number) => {
    const { orbit, stretch, tilt } = planet;
    const mass = massOf(planet);
    const { near, far, width } = reachOf(orbit, zoneOf(orbit, mass, star), stretch);
    const lying = swarm.solidsIn(near, far);
    const body = swarm.bodyIn(near, far);
    if (!(lying > Math.max(body, SLIVER * swarm.touchedIn(near, far)))) {
      return null;
    }
    const [squares, staying] = [swarm.stirredIn(near, far), swarm.stayingIn(near, far)];
    const ground = { lying, body, width, squares, staying };
    return { near, far, now: sweptOf({ mass, orbit, stretch, tilt }, ground, star, most, fine) };
  };
  const sweep = (eater: Eater, from: number, until: number) => {
    const { planet } = eater;
    for (let at = from; at < until; ) {
      const passed = passedBy(eater, until - at);
      if (passed === null) {
        return;
      }
      const { near, far, now } = passed;
      const seat = { orbit: planet.orbit, stretch: now.stretch, tilt: now.tilt };
      lent += massOf(planet) * (rootOf(seat) - rootOf(planet));
      reseat(eater, seat);
      swarm.stirBy(near, far, [now.handed[0] + now.sheared[0], now.handed[1] + now.sheared[1]]);
      at = now.span < until - at ? at + now.span : until;
    }
  };
  const walk = (eater: Eater, until: number, isSwept: boolean) => {
    if (!isSwept) {
      for (let at = time; at < until; ) {
        at = graze(eater, at, until);
      }
      return;
    }
    sweep(eater, swept, time);
    for (let at = time; at < until; ) {
      const calm = passedBy(eater, until - at)?.now.span ?? until - at;
      const goal = calm < until - at ? at + calm : until;
      const half = (at + goal) / 2;
      const middle = graze(eater, at, half);
      const last = middle < half ? Math.min(goal, 2 * middle - at) : goal;
      sweep(eater, at, last);
      for (at = middle; at < last; ) {
        at = graze(eater, at, last);
      }
    }
  };
  const swallow = (eater: Eater, lesser: Eater, share: number) => {
    const [ate, off] = [emptyDish(), emptyDish()];
    const dish = dishOf(lesser);
    serve(ate, dish, share);
    serve(off, dish, 1 - share);
    for (const { pebbles, boulders, stirred, fresh } of [lesser, ...lesser.joined]) {
      for (const band of FREEZING.keys()) {
        eater.pebbles[band] += share * pebbles[band];
        eater.boulders[band] += share * boulders[band];
      }
      eater.stirred += share * stirred;
      eater.fresh += share * fresh;
    }
    seatedBy(eater, ate, off);
    return ate.mass;
  };
  const passes = ({ planet }: Eater, { planet: lesser }: Eater) => {
    const [one, two] = [planet, lesser].map((body) => {
      const mass = massOf(body);
      return { ...body, mass, radius: sizeOf(mass, body.gas) };
    });
    return passingOf(one, two, star);
  };
  const takes = (eater: Eater, lesser: Eater, span: number) => {
    const { near, far, pace } = passes(eater, lesser);
    const { orbit } = lesser.planet;
    lesser.passed += orbit > near && orbit < far ? pace * span : 0;
    return lesser.passed >= lesser.spared;
  };
  const gather = (grown: Eater[], span: number) => {
    for (const eater of grown) {
      const taken = small.filter((lesser) => takes(eater, lesser, span));
      small = small.filter((lesser) => !taken.includes(lesser));
      for (const lesser of taken) {
        eaten += swallow(eater, lesser, passes(eater, lesser).share);
      }
    }
    const apart: Eater[] = [];
    for (const eater of small) {
      const last = apart.at(-1);
      if (last === undefined) {
        apart.push(eater);
        continue;
      }
      const [heavy, light] =
        last.planet.solids >= eater.planet.solids ? [last, eater] : [eater, last];
      if (!takes(heavy, light, span)) {
        apart.push(eater);
        continue;
      }
      swallow(heavy, light, 1);
      heavy.planet.seeds += light.planet.seeds;
      apart[apart.length - 1] = heavy;
    }
    small = apart;
  };
  const spring = (): Planet[] => {
    const grown = small.filter(({ planet }) => planet.solids >= EMBRYO);
    small = small.filter((eater) => !grown.includes(eater));
    for (const eater of grown) {
      const { planet } = eater;
      const { id, solids, orbit } = planet;
      eater.recorder.leap(nowOf(eater, time));
      eater.risen = true;
      eater.level = solids;
      eater.pending = STILL;
      eaten += solids;
      eaters.set(id, eater);
      const { joinings } = seeds[id - bodies.length];
      sprung.push({ id, time, solids, orbit, gathered: [...eater.gathered], joinings });
    }
    return grown.map(({ planet }) => planet);
  };
  const tell = (eater: Eater, stood: Seated, at: number) => {
    const { pending } = eater;
    if (pending === STILL) {
      return;
    }
    const { id, solids, gas, orbit, stretch, tilt } = stood;
    eater.pending = STILL;
    meals.push({
      time: at,
      id,
      solids,
      gas,
      from: {
        orbit: orbit / pending.orbit,
        stretch: stretch / pending.stretch,
        tilt: tilt / pending.tilt,
      },
      to: { orbit, stretch, tilt },
    });
  };
  const isDoubled = ({ planet, level }: Eater) => planet.solids >= TOLD.solids * level;
  const isDue = (eater: Eater, { planet, pending } = eater) =>
    isDoubled(eater) ||
    Math.abs(pending.orbit - 1) > TOLD.orbit ||
    Math.abs(1 / pending.stretch - 1) * planet.stretch > TOLD.stretch;
  return {
    next: (now) => {
      const pace = Real.log1p(SYNC * fine);
      const passed = Math.floor(Real.log((now * PASSED) / end) / pace);
      return end * Real.exp((passed + 1) * pace);
    },
    feed: (planets, until) => {
      if (!(until > time)) {
        return [];
      }
      const grown = planets.map(settledOn);
      const all = [...grown, ...small].sort((one, two) => one.planet.orbit - two.planet.orbit);
      for (const eater of grown) {
        if (eater.leapt !== null && eater.leapt < until) {
          leap(eater, eater.leapt);
        }
      }
      split(all);
      const isSwept = until - swept > SWEPT * fine * until;
      for (const eater of all) {
        walk(eater, until, isSwept);
      }
      swept = isSwept ? until : swept;
      small.sort((one, two) => one.planet.orbit - two.planet.orbit);
      gather(grown, until - time);
      time = until;
      for (const eater of grown) {
        if (eater.leapt === null) {
          eater.recorder.note(nowOf(eater, time));
        } else {
          leap(eater, time);
        }
        if (isDue(eater)) {
          tell(eater, eater.planet, time);
          eater.level = isDoubled(eater) ? eater.planet.solids : eater.level;
        }
      }
      const risen = spring();
      for (const eater of small) {
        eater.recorder.note(nowOf(eater, time));
      }
      return risen;
    },
    tell: (stood, at) => {
      const eater = eaters.get(stood.id);
      if (eater !== undefined) {
        tell(eater, stood, at);
      }
    },
    joined: ({ from, into }, heavier) => {
      const eater = eaters.get(from[heavier]);
      if (eater === undefined) {
        roots.set(into, roots.get(from[heavier]) ?? from[heavier]);
      } else {
        eaters.set(into, eater);
      }
    },
    moved: (planet, at) => {
      const eater = eaters.get(planet.id) ?? settledOn(planet);
      eater.leapt = at;
      eater.level = planet.solids === eater.planet.solids ? eater.level : planet.solids;
      eater.planet = planet;
    },
    told: () => {
      const rest = swarm.lying();
      const lumps = [rest, ...small.map(dishOf)];
      const sumOf = (key: keyof Lump) => lumps.reduce((sum, lump) => sum + lump[key], 0);
      const lying = swarm.copy();
      for (const { planet } of small) {
        lying.giveBack(planet.orbit, planet.solids);
      }
      return {
        meals,
        sprung,
        growths: new Map(
          [...eaters].map(([id, { earlier, recorder }]) => [id, [...earlier, ...recorder.told()]]),
        ),
        belts: lying.belts(),
        eaten,
        left: {
          mass: sumOf("mass"),
          energy: (-pull * sumOf("inverse")) / 2,
          momentum: (sumOf("root") - lent) * Math.sqrt(pull),
          bands: rest.bands.map((_, band) =>
            lumps.reduce((sum, { bands }) => sum + bands[band], 0),
          ),
        },
        thrown: { ...thrown, bands: [...thrown.bands] },
        ground: {
          mass: worn.mass,
          energy: (-pull * worn.inverse) / 2,
          momentum: worn.root * Math.sqrt(pull),
          bands: [...worn.bands],
        },
        work,
      };
    },
  };
}
