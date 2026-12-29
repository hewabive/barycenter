import { GRAVITY } from "./physics.ts";
import type { Random } from "./random.ts";
import * as Real from "./real.ts";

export interface Passer {
  id: number;
  mass: number;
  radius: number;
  orbit: number;
  stretch: number;
  tilt: number;
}

export interface Taken {
  id: number;
  mass: number;
  energy: number;
  momentum: number;
}

export interface Met {
  from: [number, number];
  into: number;
  speed: number;
  heat: number;
}

export interface Passing {
  kept: Passer[];
  out: Taken[];
  down: Taken[];
  met: Met[];
}

export interface Arena {
  star: number;
  surface: number;
  steps: number;
  random: Random;
  join: (one: number, two: number) => Pick<Passer, "id" | "mass" | "radius">;
}

const CLOSE = 1e-8;
const COLUMNS = 8;
const FIRST = 0.1;
const PACE = { grows: 1.4, eases: 0.8, shrinks: 0.5 };
const GONE = 100;
const NARROWED = 12;

interface Motion {
  masses: Float64Array;
  at: Float64Array;
  speed: Float64Array;
}

function pullsTo(pulls: Float64Array, masses: Float64Array, at: Float64Array): void {
  const size = at.length;
  let backX = 0;
  let backY = 0;
  let backZ = 0;
  for (let one = 0; one < size; one += 3) {
    const x = at[one];
    const y = at[one + 1];
    const z = at[one + 2];
    const square = x * x + y * y + z * z;
    const cube = 1 / (square * Math.sqrt(square));
    const mass = masses[one / 3] * cube;
    pulls[one] = -x * cube;
    pulls[one + 1] = -y * cube;
    pulls[one + 2] = -z * cube;
    backX += mass * x;
    backY += mass * y;
    backZ += mass * z;
  }
  for (let one = 0; one < size; one += 3) {
    const own = masses[one / 3];
    let pullX = pulls[one] - backX;
    let pullY = pulls[one + 1] - backY;
    let pullZ = pulls[one + 2] - backZ;
    for (let two = one + 3; two < size; two += 3) {
      const x = at[two] - at[one];
      const y = at[two + 1] - at[one + 1];
      const z = at[two + 2] - at[one + 2];
      const square = x * x + y * y + z * z;
      const cube = 1 / (square * Math.sqrt(square));
      const near = masses[two / 3] * cube;
      const far = own * cube;
      pullX += near * x;
      pullY += near * y;
      pullZ += near * z;
      pulls[two] -= far * x;
      pulls[two + 1] -= far * y;
      pulls[two + 2] -= far * z;
    }
    pulls[one] = pullX;
    pulls[one + 1] = pullY;
    pulls[one + 2] = pullZ;
  }
}

function stepperOf(size: number): (motion: Motion, span: number) => number {
  const make = () => new Float64Array(size);
  const [first, pulls, place, step] = [make(), make(), make(), make()];
  const rows = Array.from({ length: COLUMNS }, () => ({ at: make(), speed: make() }));
  const missOf = ({ at, speed }: Motion) => {
    const [best, next] = rows;
    let worst = 0;
    for (let body = 0; body < size; body += 3) {
      let away = 0;
      let pace = 0;
      let apart = 0;
      let off = 0;
      for (let axis = body; axis < body + 3; axis++) {
        away += at[axis] * at[axis];
        pace += speed[axis] * speed[axis];
        const moved = best.at[axis] - next.at[axis];
        const hastened = best.speed[axis] - next.speed[axis];
        apart += moved * moved;
        off += hastened * hastened;
      }
      worst = Math.max(worst, apart / away, off / pace);
    }
    return worst;
  };
  return (motion, span) => {
    const { masses, at, speed } = motion;
    pullsTo(first, masses, at);
    for (let column = 0; column < COLUMNS; column++) {
      const parts = column + 1;
      const part = span / parts;
      for (let axis = 0; axis < size; axis++) {
        step[axis] = part * (speed[axis] + 0.5 * part * first[axis]);
        place[axis] = at[axis] + step[axis];
      }
      for (let taken = 1; taken < parts; taken++) {
        pullsTo(pulls, masses, place);
        for (let axis = 0; axis < size; axis++) {
          step[axis] += part * part * pulls[axis];
          place[axis] += step[axis];
        }
      }
      pullsTo(pulls, masses, place);
      for (let axis = 0; axis < size; axis++) {
        rows[column].at[axis] = place[axis];
        rows[column].speed[axis] = step[axis] / part + 0.5 * part * pulls[axis];
      }
      for (let back = column - 1; back >= 0; back--) {
        const shrunk = parts / (back + 1);
        const share = 1 / (shrunk * shrunk - 1);
        const [far, near] = [rows[back], rows[back + 1]];
        for (let axis = 0; axis < size; axis++) {
          far.at[axis] = near.at[axis] + (near.at[axis] - far.at[axis]) * share;
          far.speed[axis] = near.speed[axis] + (near.speed[axis] - far.speed[axis]) * share;
        }
      }
      if (column > 0 && missOf(motion) <= CLOSE * CLOSE) {
        at.set(rows[0].at);
        speed.set(rows[0].speed);
        return parts;
      }
    }
    return 0;
  };
}

interface Place {
  angle: number;
  apse: number;
  node: number;
  away: number;
}

function placeOf({ stretch }: Passer, random: Random): Place {
  const drawn = () => 2 * Math.PI * random.next();
  let angle = drawn();
  while (random.next() * (1 + stretch) > 1 - stretch * Real.cos(angle)) {
    angle = drawn();
  }
  return { angle, apse: drawn(), node: drawn(), away: 1 - stretch * Real.cos(angle) };
}

function seatOf(
  { stretch, tilt }: Passer,
  { angle, apse, node, away }: Place,
  orbit: number,
  pull: number,
): number[] {
  const round = Math.sqrt(1 - stretch * stretch);
  const pace = Math.sqrt(pull / orbit) / away;
  const turned = (x: number, y: number) => {
    const along = Real.cos(apse) * x - Real.sin(apse) * y;
    const across = Real.sin(apse) * x + Real.cos(apse) * y;
    const flat = across * Real.cos(tilt);
    return [
      Real.cos(node) * along - Real.sin(node) * flat,
      Real.sin(node) * along + Real.cos(node) * flat,
      across * Real.sin(tilt),
    ];
  };
  return [
    ...turned(orbit * (Real.cos(angle) - stretch), orbit * round * Real.sin(angle)),
    ...turned(-pace * Real.sin(angle), pace * round * Real.cos(angle)),
  ];
}

function laidOn(passers: Passer[], star: number, reach: number, random: Random): Motion {
  const masses = Float64Array.from(passers, ({ mass }) => mass / star);
  const [at, speed] = [new Float64Array(3 * masses.length), new Float64Array(3 * masses.length)];
  const sum = new Float64Array(6);
  let inner = 1;
  const angles = passers.map((one) => placeOf(one, random));
  const leaning = passers.map(
    ({ mass, orbit, stretch, tilt }) =>
      mass * Math.sqrt(orbit * (1 - stretch * stretch)) * Real.sin(tilt),
  );
  const leans = [0, 0];
  for (const body of [...passers.keys()].sort((one, two) => leaning[two] - leaning[one])) {
    const node = leans.some((lean) => lean !== 0)
      ? Real.atan2(-leans[1], -leans[0])
      : angles[body].node;
    angles[body].node = node;
    leans[0] += leaning[body] * Real.cos(node);
    leans[1] += leaning[body] * Real.sin(node);
  }
  const nearest = [...passers.keys()].sort(
    (one, two) => angles[one].away * passers[one].orbit - angles[two].away * passers[two].orbit,
  );
  for (const body of nearest) {
    const { orbit } = passers[body];
    const seat = seatOf(passers[body], angles[body], orbit / reach, inner + masses[body]);
    for (let axis = 0; axis < 3; axis++) {
      at[3 * body + axis] = seat[axis] + sum[axis] / inner;
      speed[3 * body + axis] = seat[axis + 3] + sum[axis + 3] / inner;
      sum[axis] += masses[body] * at[3 * body + axis];
      sum[axis + 3] += masses[body] * speed[3 * body + axis];
    }
    inner += masses[body];
  }
  return { masses, at, speed };
}

function pathOf({ masses, at, speed }: Motion, body: number) {
  const squareOf = (one: number) =>
    at[3 * one] * at[3 * one] +
    at[3 * one + 1] * at[3 * one + 1] +
    at[3 * one + 2] * at[3 * one + 2];
  const far = squareOf(body);
  const within = [...masses.keys()].filter((one) => one !== body && squareOf(one) < far);
  const inner = within.reduce((sum, one) => sum + masses[one], 1);
  const seenFrom = (values: Float64Array, axis: number) =>
    values[3 * body + axis] -
    within.reduce((sum, one) => sum + masses[one] * values[3 * one + axis], 0) / inner;
  const [x, y, z] = [0, 1, 2].map((axis) => seenFrom(at, axis));
  const [u, v, w] = [0, 1, 2].map((axis) => seenFrom(speed, axis));
  const pull = inner + masses[body];
  const away = Math.sqrt(x * x + y * y + z * z);
  const energy = (u * u + v * v + w * w) / 2 - pull / away;
  const [spinX, spinY, momentum] = [y * w - z * v, z * u - x * w, x * v - y * u];
  const flat = spinX * spinX + spinY * spinY;
  const oval = 1 + (2 * energy * (flat + momentum * momentum)) / (pull * pull);
  return {
    orbit: -pull / (2 * energy),
    stretch: Math.sqrt(Math.max(0, oval)),
    tilt: Real.atan2(Math.sqrt(flat), momentum),
    away,
    energy,
    momentum,
  };
}

const awayIn = (seat: number[]) =>
  Math.sqrt(seat[0] * seat[0] + seat[1] * seat[1] + seat[2] * seat[2]);

export function provenApart(first: number, second: number, energy: number, spin: number): boolean {
  const both = first + second;
  const held = both + first * second;
  const uneven = (first * second * (7 * both + 4 * Math.max(first, second))) / (3 * both * both);
  const bound = 1 + (Real.pow(3, 4 / 3) * first * second) / Real.pow(both, 4 / 3) - uneven;
  return (-2 * (1 + both) * spin * energy) / (held * held * held) > bound;
}

function keptApart({ masses, at, speed }: Motion, one: number, two: number): boolean {
  const pair = [one, two];
  const [first, second] = pair.map((body) => masses[body]);
  const both = first + second;
  const seat = (values: Float64Array, body: number) =>
    [0, 1, 2].map((axis) => values[3 * body + axis]);
  const [places, paces] = [at, speed].map((values) => pair.map((body) => seat(values, body)));
  const summed = ([near, far]: number[][]) =>
    [0, 1, 2].map((axis) => first * near[axis] + second * far[axis]);
  const spun = ([x, y, z]: number[], [u, v, w]: number[]) => [
    y * w - z * v,
    z * u - x * w,
    x * v - y * u,
  ];
  const squareOf = (along: number[]) => along.reduce((sum, value) => sum + value * value, 0);
  const swung = summed(places.map((place, body) => spun(place, paces[body])));
  const back = spun(summed(places), summed(paces));
  const spin = squareOf(swung.map((value, axis) => value - back[axis] / (1 + both)));
  const apart = awayIn(places[0].map((value, axis) => value - places[1][axis]));
  const energy =
    (first * squareOf(paces[0]) +
      second * squareOf(paces[1]) -
      squareOf(summed(paces)) / (1 + both)) /
      2 -
    first / awayIn(places[0]) -
    second / awayIn(places[1]) -
    (first * second) / apart;
  return provenApart(first, second, energy, spin);
}

function nearestIn(curves: Float64Array): number {
  const squareAt = (share: number) => {
    let square = 0;
    for (let axis = 0; axis < curves.length; axis += 4) {
      const along =
        ((curves[axis + 3] * share + curves[axis + 2]) * share + curves[axis + 1]) * share +
        curves[axis];
      square += along * along;
    }
    return square;
  };
  let [low, high] = [0, 1];
  for (let turn = 0; turn < NARROWED; turn++) {
    const third = (high - low) / 3;
    if (squareAt(low + third) < squareAt(high - third)) {
      high -= third;
    } else {
      low += third;
    }
  }
  return Math.sqrt(squareAt((low + high) / 2));
}

export function scatter(
  passers: Passer[],
  { star, surface, steps, random, join }: Arena,
): { passings: Passing[]; steps: number; apart: boolean } {
  const orbits = passers.map(({ orbit }) => orbit);
  const reach = Math.min(...orbits);
  const far = (GONE * Math.max(...orbits)) / reach;
  const pace = Math.sqrt((GRAVITY * star) / reach);
  let bodies = passers;
  let motion = laidOn(passers, star, reach, random);
  let stepBy = stepperOf(motion.at.length);
  let before = { at: motion.at.slice(), speed: motion.speed.slice() };
  let [time, span, asked, taken] = [0, FIRST, 0, 0];
  const passings: Passing[] = [];

  const kept = () =>
    bodies.map((body, at): Passer => {
      const { orbit, stretch, tilt } = pathOf(motion, at);
      return { ...body, orbit: orbit * reach, stretch, tilt };
    });
  const drop = (gone: number) => {
    const rest = (_: unknown, at: number) => at !== gone;
    const seated = (values: Float64Array) =>
      values.filter((_, axis) => Math.floor(axis / 3) !== gone);
    bodies = bodies.filter(rest);
    motion = {
      masses: motion.masses.filter(rest),
      at: seated(motion.at),
      speed: seated(motion.speed),
    };
    stepBy = stepperOf(motion.at.length);
    before = { at: motion.at.slice(), speed: motion.speed.slice() };
  };
  const take = (gone: number): Taken => {
    const { energy, momentum } = pathOf(motion, gone);
    const { id, mass } = bodies[gone];
    drop(gone);
    return {
      id,
      mass,
      energy: energy * mass * pace * pace,
      momentum: momentum * mass * pace * reach,
    };
  };
  const curves = new Float64Array(12);
  const touched = (one: number, two: number, over: number, touch: number) => {
    let was = 0;
    let now = 0;
    let nears = 0;
    let parts = 0;
    for (let axis = 0; axis < 3; axis++) {
      const other = 3 * two + axis;
      const own = one < 0 ? -1 : 3 * one + axis;
      const first = before.at[other] - (own < 0 ? 0 : before.at[own]);
      const last = motion.at[other] - (own < 0 ? 0 : motion.at[own]);
      was += first * first;
      now += last * last;
      const nearing = before.speed[other] - (own < 0 ? 0 : before.speed[own]);
      const parting = motion.speed[other] - (own < 0 ? 0 : motion.speed[own]);
      nears += first * nearing;
      parts += last * parting;
      const [start, end, gap] = [over * nearing, over * parting, last - first];
      curves[4 * axis] = first;
      curves[4 * axis + 1] = start;
      curves[4 * axis + 2] = 3 * gap - 2 * start - end;
      curves[4 * axis + 3] = start + end - 2 * gap;
    }
    const near = Math.sqrt(Math.min(was, now));
    return near < touch || (nears < 0 && parts > 0 && nearestIn(curves) < touch);
  };
  const meet = (one: number, two: number): Met => {
    const { masses, at, speed: speeds } = motion;
    const [apart, fast] = [at, speeds].map((values) =>
      awayIn([0, 1, 2].map((axis) => values[3 * two + axis] - values[3 * one + axis])),
    );
    const [first, second] = [bodies[one], bodies[two]];
    const touch = first.radius + second.radius;
    const [mine, whole] = [masses[one], masses[one] + masses[two]];
    const square = fast * fast + 2 * whole * (reach / touch - 1 / apart);
    for (const values of [at, speeds]) {
      for (let axis = 0; axis < 3; axis++) {
        const [from, to] = [values[3 * one + axis], values[3 * two + axis]];
        values[3 * one + axis] = from + (to - from) * (1 - mine / whole);
      }
    }
    masses[one] = whole;
    const joined = join(first.id, second.id);
    bodies = bodies.map((body, at) => (at === one ? { ...body, ...joined } : body));
    drop(two);
    const speed = Math.sqrt(Math.max(0, square)) * pace;
    const pair = (first.mass * second.mass) / (first.mass + second.mass);
    const heat = 0.5 * pair * speed * speed - (GRAVITY * first.mass * second.mass) / touch;
    return { from: [first.id, second.id], into: joined.id, speed, heat };
  };
  const leave = () => {
    const out: Taken[] = [];
    for (;;) {
      const gone = bodies.findIndex((_, at) => pathOf(motion, at).energy > 0);
      if (gone < 0 || bodies.length === 1) {
        return out;
      }
      out.push(take(gone));
    }
  };
  const tell = (event: Partial<Pick<Passing, "down" | "met">> = {}) => {
    const out = leave();
    passings.push({ down: [], met: [], ...event, out, kept: kept() });
  };
  const strike = (over: number) => {
    const fallen = bodies.findIndex((_, at) => touched(-1, at, over, surface / reach));
    if (fallen >= 0) {
      const share = motion.masses[fallen] / (1 + motion.masses[fallen]);
      for (const values of [motion.at, motion.speed]) {
        const moved = [0, 1, 2].map((axis) => share * values[3 * fallen + axis]);
        for (let axis = 0; axis < values.length; axis++) {
          values[axis] -= Math.floor(axis / 3) === fallen ? 0 : moved[axis % 3];
        }
      }
      tell({ down: [take(fallen)] });
      return;
    }
    for (const [one, first] of bodies.entries()) {
      const two = bodies.findIndex(
        (second, at) => at > one && touched(one, at, over, (first.radius + second.radius) / reach),
      );
      if (two >= 0) {
        tell({ met: [meet(one, two)] });
        return;
      }
    }
  };
  const isLeft = () =>
    bodies.some((_, at) => {
      const { away, energy } = pathOf(motion, at);
      return away > far && energy > 0;
    });
  const settled = () =>
    bodies.every(
      (_, one) =>
        pathOf(motion, one).energy < 0 &&
        bodies.every((_, two) => two <= one || keptApart(motion, one, two)),
    );

  for (; taken < steps; taken++) {
    before.at.set(motion.at);
    before.speed.set(motion.speed);
    let columns = stepBy(motion, span);
    while (columns === 0) {
      span *= PACE.shrinks;
      columns = stepBy(motion, span);
    }
    const over = span;
    time += over;
    span *= columns === COLUMNS ? PACE.eases : columns < COLUMNS - 1 ? PACE.grows : 1;
    strike(over);
    if (time >= asked) {
      asked = time + 2 * Math.PI;
      if (isLeft()) {
        tell();
      }
      if (settled()) {
        break;
      }
    }
  }
  tell();
  return { passings, steps: taken, apart: settled() };
}
