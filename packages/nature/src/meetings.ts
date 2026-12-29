import { collisionOf, handedOf, type Passing, stirringOf } from "./cores.ts";
import { GRAVITY } from "./physics.ts";
import * as Real from "./real.ts";

export interface Swayed {
  stretching: number;
  easing: number;
  tilting: number;
  levelling: number;
}

export interface Meeting {
  hits: number;
  one: Swayed;
  two: Swayed;
}

export interface Gathered {
  stretch: number;
  calmed: number;
  tilt: number;
  levelled: number;
}

export interface Meeter {
  id: number;
  orbit: number;
  stretch: number;
  tilt: number;
  solids: number;
  gas: number;
}

interface Seat extends Passing {
  gas: number;
  along: number;
  oval: number;
  lean: number;
  hill: number;
}

interface Stood<Body> {
  body: Body;
  seat: Seat;
  ties: Map<Stood<Body>, Tie<Body>>;
  met: number;
  swayed: Swayed;
  first: Tie<Body> | undefined;
  rates: Gathered;
  pace: number;
  from: number;
  gathered: Gathered;
  share: number;
}

interface Tie<Body> {
  one: Stood<Body>;
  two: Stood<Body>;
  meeting: Meeting | null;
  opened: boolean;
  held: boolean;
  from: number;
  spent: number;
  goal: number;
  tries: number;
  due: number;
}

export interface Lumped<Body> {
  body: Body;
  gathered: Gathered;
}

export type Meets<Body> =
  | { at: number; hit: true; one: Body; two: Body }
  | { at: number; hit: false; body: Body };

export interface Meetings<Body> {
  seat(bodies: Body[], time: number): void;
  next(time: number): Meets<Body> | undefined;
  meets(one: Body, two: Body): boolean;
  open(one: Body, two: Body): void;
  hold(one: Body, two: Body, time: number): void;
  lumpOf(body: Body, time: number): Lumped<Body>[];
  jumped(bodies: Body[]): void;
  settled(bodies: Body[], time: number): void;
}

const HILL = { limit: 2 * Math.sqrt(3), swing: 2, stretch: 0.05, tilt: 0.025 };
const REACHING = 12;
const LUMP = { due: 2, joins: 1 };
const DRIFT = 1e-6;
const PATHS = 2 * Math.PI * Math.sqrt(Math.PI);
const NEVER = Number.POSITIVE_INFINITY;
const NONE: Gathered = { stretch: 0, calmed: 0, tilt: 0, levelled: 0 };

const stillOf = (): Swayed => ({ stretching: 0, easing: 0, tilting: 0, levelling: 0 });

export function driftedOf(from: number, to: number): number {
  if (!(from > 0 && to > 0)) {
    return 0;
  }
  const change = Real.log(from / to);
  return Math.abs(change) < DRIFT ? from : (from - to) / change;
}

const seatOf = (body: Omit<Passing, "stretch" | "tilt"> & Meeter, star: number): Seat => ({
  mass: body.mass,
  gas: body.gas,
  radius: body.radius,
  orbit: body.orbit,
  stretch: body.stretch,
  tilt: body.tilt,
  along: Real.log(body.orbit),
  oval: body.stretch * body.stretch,
  lean: body.tilt * body.tilt,
  hill: Real.cbrt(body.mass / (3 * star)),
});

function metBy(one: Seat, two: Seat, star: number, opened: boolean): Meeting | null {
  const apart = two.along - one.along;
  const [square, ovals] = [apart * apart, one.oval + two.oval];
  const isFar = Math.abs(apart) >= HILL.limit * (one.hill + two.hill);
  if (isFar && !opened && square > REACHING * ovals) {
    return null;
  }
  const whole = one.mass + two.mass;
  const hill = Real.cbrt(whole / (3 * star));
  const swing = Math.abs(apart) < HILL.limit * hill ? HILL.swing * hill : 0;
  const wide = ovals + swing * swing + (opened ? square : 0);
  if (wide === 0 || square > REACHING * wide) {
    return null;
  }
  const orbit = Math.sqrt(one.orbit * two.orbit);
  const turn = Math.sqrt((GRAVITY * star) / (orbit * orbit * orbit));
  const paths = ((turn * Real.exp(-square / wide)) / (PATHS * Math.sqrt(wide))) * hill * hill;
  const eccentricity = Math.max(HILL.stretch, Math.sqrt(ovals / 2 + square) / hill);
  const leans = one.lean + two.lean;
  const inclination = Math.max(HILL.tilt, Math.sqrt(leans) / hill);
  const capture = (one.radius + two.radius) / (hill * orbit);
  const [stretched, tilted] = stirringOf(eccentricity, inclination);
  const [eased, levelled] = handedOf(eccentricity, inclination);
  const [first, second] = [one.mass / whole, two.mass / whole];
  const pull = paths * hill * hill;
  const oval = ovals > 0 ? (pull * eased * (second * two.oval - first * one.oval)) / ovals : 0;
  const lean = leans > 0 ? (pull * levelled * (second * two.lean - first * one.lean)) / leans : 0;
  return {
    hits: paths * collisionOf(eccentricity, inclination, capture),
    one: {
      stretching: pull * second * second * stretched,
      easing: second * oval,
      tilting: pull * second * second * tilted,
      levelling: second * lean,
    },
    two: {
      stretching: pull * first * first * stretched,
      easing: -first * oval,
      tilting: pull * first * first * tilted,
      levelling: -first * lean,
    },
  };
}

export function meetingOf(
  one: Passing,
  two: Passing,
  star: number,
  opened = false,
): Meeting | null {
  const [first, second] = [one, two].map((body) =>
    seatOf({ ...body, id: 0, solids: body.mass, gas: 0 }, star),
  );
  return metBy(first, second, star, opened);
}

const laterOf = (gathered: Gathered, rates: Gathered, span: number): Gathered => ({
  stretch: gathered.stretch + rates.stretch * span,
  calmed: gathered.calmed + rates.calmed * span,
  tilt: gathered.tilt + rates.tilt * span,
  levelled: gathered.levelled + rates.levelled * span,
});

const driftedBy = (from: Gathered, to: Gathered): Gathered => ({
  stretch: driftedOf(from.stretch, to.stretch),
  calmed: driftedOf(from.calmed, to.calmed),
  tilt: driftedOf(from.tilt, to.tilt),
  levelled: driftedOf(from.levelled, to.levelled),
});

const isSame = (one: Gathered, two: Gathered) =>
  one.stretch === two.stretch &&
  one.calmed === two.calmed &&
  one.tilt === two.tilt &&
  one.levelled === two.levelled;

function calmingOf(eased: number, square: number): number {
  const rate = Math.max(0, -eased) / square;
  return Number.isFinite(rate) ? rate : 0;
}

function ratesOf({ oval, lean }: Seat, swayed: Swayed): Gathered {
  const easing = swayed.easing + Math.min(0, swayed.stretching);
  const levelling = swayed.levelling + Math.min(0, swayed.tilting);
  return {
    stretch: Math.max(0, swayed.stretching) + Math.max(0, easing),
    calmed: calmingOf(easing, oval),
    tilt: Math.max(0, swayed.tilting) + Math.max(0, levelling),
    levelled: calmingOf(levelling, lean),
  };
}

const paceOf = ({ oval, lean, hill }: Seat, swayed: Swayed): number =>
  Math.max(
    Math.abs(swayed.stretching + swayed.easing) / (oval + hill * hill),
    Math.abs(swayed.tilting + swayed.levelling) / (lean + hill * hill),
  );

export function meetingsOf<Body extends Meeter>(
  star: number,
  radiusOf: (body: Body) => number,
  goalOf: (one: Body, two: Body, tries: number) => number,
): Meetings<Body> {
  const known = new Map<Body, Stood<Body>>();
  const opening = new Set<Body>();
  const leapt = new Set<Body>();
  const stoodOf = (body: Body): Stood<Body> => {
    const stood = known.get(body);
    if (stood === undefined) {
      throw new Error(`body ${body.id} is not among those that meet`);
    }
    return stood;
  };
  const isMoved = ({ seat, body }: Stood<Body>) =>
    seat.orbit !== body.orbit ||
    seat.stretch !== body.stretch ||
    seat.tilt !== body.tilt ||
    seat.mass !== body.solids + body.gas ||
    seat.gas !== body.gas;
  const placeOf = (body: Body): Seat =>
    seatOf({ ...body, mass: body.solids + body.gas, radius: radiusOf(body) }, star);
  const tieOf = (one: Stood<Body>, two: Stood<Body>): Tie<Body> => {
    const known = one.ties.get(two);
    if (known !== undefined) {
      return known;
    }
    const made: Tie<Body> = {
      ...{ one, two, meeting: null, opened: false, held: false },
      ...{ from: 0, spent: 0, goal: goalOf(one.body, two.body, 0), tries: 0, due: NEVER },
    };
    one.ties.set(two, made);
    two.ties.set(one, made);
    return made;
  };
  const firstOf = (stood: Stood<Body>): Tie<Body> | undefined => {
    let first: Tie<Body> | undefined;
    for (const tie of stood.ties.values()) {
      if (tie.one === stood && tie.due < (first?.due ?? NEVER)) {
        first = tie;
      }
    }
    return first;
  };
  const dated = (tie: Tie<Body>) => {
    const { one, meeting, held, from, goal, spent, due } = tie;
    tie.due = meeting === null || held ? NEVER : from + (goal - spent) / meeting.hits;
    if (Number.isNaN(tie.due)) {
      throw new Error(`bodies ${one.body.id} and ${tie.two.body.id} strike at no hour`);
    }
    if (tie.due < (one.first?.due ?? NEVER)) {
      one.first = tie;
    } else if (one.first === tie && tie.due > due) {
      one.first = firstOf(one);
    }
  };
  const lend = (stood: Stood<Body>, given: Swayed, sign: 1 | -1) => {
    const { swayed } = stood;
    stood.met += sign;
    swayed.stretching += sign * given.stretching;
    swayed.easing += sign * given.easing;
    swayed.tilting += sign * given.tilting;
    swayed.levelling += sign * given.levelling;
  };
  const retie = (body: Stood<Body>, other: Stood<Body>, time: number): boolean => {
    const known = body.ties.get(other);
    const [one, two] = known?.one === other ? [other, body] : [body, other];
    const meeting = metBy(one.seat, two.seat, star, known?.opened ?? false);
    if (meeting === null && (known === undefined || known.meeting === null)) {
      return false;
    }
    const tie = known ?? tieOf(one, two);
    const was = tie.meeting;
    if (was?.hits !== meeting?.hits) {
      const isLeapt = leapt.has(one.body) || leapt.has(two.body);
      const pace = isLeapt ? (was?.hits ?? 0) : driftedOf(was?.hits ?? 0, meeting?.hits ?? 0);
      tie.spent += pace * (time - tie.from);
      tie.from = time;
    }
    if (was !== null) {
      lend(one, was.one, -1);
      lend(two, was.two, -1);
    }
    if (meeting !== null) {
      lend(one, meeting.one, 1);
      lend(two, meeting.two, 1);
    }
    tie.meeting = meeting;
    dated(tie);
    return true;
  };
  const gather = (stood: Stood<Body>, time: number, isLeapt: boolean) => {
    if (stood.met === 0) {
      stood.swayed = stillOf();
    }
    const [rates, pace] = [ratesOf(stood.seat, stood.swayed), paceOf(stood.seat, stood.swayed)];
    if (isSame(rates, stood.rates) && pace === stood.pace) {
      return;
    }
    const span = time - stood.from;
    const passed = isLeapt ? stood.rates : driftedBy(stood.rates, rates);
    stood.gathered = laterOf(stood.gathered, passed, span);
    stood.share += (isLeapt ? stood.pace : driftedOf(stood.pace, pace)) * span;
    if (Number.isNaN(pace + stood.share)) {
      throw new Error(`body ${stood.body.id} passes the others at no hour`);
    }
    [stood.rates, stood.pace, stood.from] = [rates, pace, time];
  };
  const leave = (gone: Stood<Body>, touch: (stood: Stood<Body>, isLeapt: boolean) => void) => {
    known.delete(gone.body);
    for (const [other, tie] of gone.ties) {
      other.ties.delete(gone);
      if (tie.meeting !== null) {
        lend(other, tie.one === other ? tie.meeting.one : tie.meeting.two, -1);
        touch(other, true);
      }
      if (other.first === tie) {
        other.first = firstOf(other);
      }
    }
  };
  const stirrerOf = (stood: Stood<Body>): Stood<Body> | undefined => {
    let [most, stirrer]: [number, Stood<Body> | undefined] = [0, undefined];
    for (const [other, { one, meeting }] of stood.ties) {
      const swayed = one === stood ? meeting?.one : meeting?.two;
      const pull = Math.abs(swayed?.stretching ?? 0) + Math.abs(swayed?.easing ?? 0);
      if (pull > most) {
        [most, stirrer] = [pull, other];
      }
    }
    return stirrer;
  };
  return {
    seat: (bodies, time) => {
      const touched = new Map<Stood<Body>, boolean>();
      const touch = (stood: Stood<Body>, isLeapt: boolean) =>
        touched.set(stood, isLeapt || (touched.get(stood) ?? false));
      const here = new Set(bodies);
      for (const stood of [...known.values()]) {
        if (!here.has(stood.body)) {
          leave(stood, touch);
        }
      }
      const come = new Set<Stood<Body>>();
      for (const body of bodies) {
        const stood = known.get(body);
        if (stood === undefined) {
          const made: Stood<Body> = {
            ...{ body, seat: placeOf(body), ties: new Map(), met: 0, swayed: stillOf() },
            ...{ first: undefined, rates: NONE, pace: 0, from: time, gathered: NONE, share: 0 },
          };
          known.set(body, made);
          come.add(made);
        } else if (opening.has(body) || isMoved(stood)) {
          stood.seat = placeOf(body);
          come.add(stood);
        }
      }
      const all = bodies.map(stoodOf);
      const done = new Set<Stood<Body>>();
      for (const stood of come) {
        done.add(stood);
        const isLeapt = leapt.has(stood.body);
        touch(stood, isLeapt);
        for (const other of all) {
          if (!done.has(other) && retie(stood, other, time)) {
            touch(other, isLeapt || leapt.has(other.body));
            touch(stood, leapt.has(other.body));
          }
        }
      }
      for (const [stood, isLeapt] of touched) {
        if (known.has(stood.body)) {
          gather(stood, time, isLeapt);
        }
      }
      opening.clear();
      leapt.clear();
    },
    next: (time) => {
      let first: Meets<Body> | undefined;
      for (const { body, first: tie, from, share, pace } of known.values()) {
        const at = pace > 0 ? Math.max(time, from + Math.max(0, LUMP.due - share) / pace) : NEVER;
        if (at < (first?.at ?? NEVER)) {
          first = { at, hit: false, body };
        }
        const struck = Math.max(time, tie?.due ?? NEVER);
        if (tie !== undefined && struck < (first?.at ?? NEVER)) {
          first = { at: struck, hit: true, one: tie.one.body, two: tie.two.body };
        }
      }
      return first;
    },
    meets: (one, two) => {
      const [first, second] = [known.get(one), known.get(two)];
      return second !== undefined && (first?.ties.get(second)?.meeting ?? null) !== null;
    },
    open: (one, two) => {
      tieOf(stoodOf(one), stoodOf(two)).opened = true;
      opening.add(one);
      leapt.add(one).add(two);
    },
    hold: (one, two, time) => {
      const tie = tieOf(stoodOf(one), stoodOf(two));
      tie.tries++;
      [tie.held, tie.from, tie.spent, tie.goal] = [true, time, 0, goalOf(one, two, tie.tries)];
      dated(tie);
    },
    lumpOf: (body, time) => {
      const own = stoodOf(body);
      const lump = [own];
      for (const [other, { meeting }] of own.ties) {
        if (meeting !== null && other.share + other.pace * (time - other.from) >= LUMP.joins) {
          lump.push(other);
        }
      }
      const stirring = lump.flatMap((stood) => stirrerOf(stood) ?? []);
      return [...new Set([...lump, ...stirring])].map((stood) => ({
        body: stood.body,
        gathered: laterOf(stood.gathered, stood.rates, time - stood.from),
      }));
    },
    jumped: (bodies) => {
      for (const body of bodies) {
        leapt.add(body);
      }
    },
    settled: (bodies, time) => {
      for (const stood of bodies.flatMap((body) => known.get(body) ?? [])) {
        [stood.gathered, stood.share, stood.from] = [NONE, 0, time];
        for (const tie of stood.ties.values()) {
          if (tie.held) {
            [tie.held, tie.from] = [false, time];
            dated(tie);
          }
        }
      }
    },
  };
}
