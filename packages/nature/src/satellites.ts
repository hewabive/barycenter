import { crossingOf, type Neighbour } from "./encounters.ts";
import { type Gathering, type Recorder, recorderOf } from "./gathering.ts";
import type { Blow, Joined } from "./history.ts";
import { gasSoundOf, SHONE } from "./midplane.ts";
import { GRAVITY, JUPITER_MASS, RADIATION, YEAR } from "./physics.ts";
import type { Random } from "./random.ts";
import * as Real from "./real.ts";

export interface Stream {
  time: number;
  mass: number;
  gas: number;
  reach: number;
}

export interface Rim {
  orbit: number;
  held: boolean;
}

export interface Lamps {
  glow: number;
  width: number;
  open: number;
}

export interface Nursery {
  streams: Stream[];
  until: number;
  width: number;
  rimAt: (mass: number, flow: number) => Rim;
  lamps: Lamps;
  stirring: number;
  bands: number;
  fallingAt: (heat: number) => { band: number; dust: number };
}

export interface Satellite {
  mass: number;
  orbit: number;
  growth: Gathering[];
  joinings: Joined[];
}

export interface Raised {
  satellites: Satellite[];
  brought: number;
  lost: number;
  adrift: number;
  lying: number;
  steps: number;
}

export interface Fineness {
  steps: number;
  cells: number;
}

const DISK = { thin: 0.55, warm: (0.55 * 3) / (8 * Math.PI), wide: 5 };
const GATHER = { focus: 2.5, stirred: 10, dense: 1940, zone: 5 };
const DRIFT = 1 / (2.7 + 1.1 * 0.75);
const CALMED = 0.78;
const APART = { least: 5, most: 0.454, push: 7, touch: 1.05 };
const SEEDS = { mass: 1e17, count: 15, tries: 5 };
const LARGE = 1e-5;
const LEFT = 0.3;
const STEP = { growth: 1, drift: 0.1, most: 2e4 * YEAR, least: 20 * YEAR };
const CELLS = 60;
const TOLD = 1e-7;
const CLOSE = 1 + 1e-6;
const FLARED = 3;

interface Moon {
  orbit: number;
  mass: number;
  bands: Float64Array;
  record: Recorder | null;
  joinings: Joined[];
  loose: boolean;
  pinned: boolean;
  pace: number;
  calmed: number;
  beside: Moon | null;
  waited: number;
  near: number;
  far: number;
  taking: number;
  gap: number;
}

interface Convoy {
  from: number;
  spin: number;
  pull: number;
  mass: number;
  held: boolean;
}

interface Now {
  host: number;
  reach: number;
  flow: number;
  inner: number;
  rim: Rim;
}

function startOf(streams: Stream[], left: number): number {
  const whole = streams[streams.length - 1].gas;
  return Math.max(0, streams.findIndex(({ gas }) => gas >= (1 - left) * whole) - 1);
}

const largeFor = (host: number) => LARGE * Math.min(host, JUPITER_MASS);

const spinOf = ({ mass, orbit }: Moon) => mass * Math.sqrt(orbit);

const paceOf = ({ spin, pull, held }: Convoy) => (held ? 0 : pull / spin);

const roundAt = (host: number, orbit: number) =>
  Math.sqrt((GRAVITY * host) / (orbit * orbit * orbit));

const hillIn = (one: Moon, two: Moon, host: number) =>
  Real.cbrt((one.mass + two.mass) / (3 * host));

const besideOf = ({ mass, orbit }: Moon): Neighbour => ({
  solids: mass,
  gas: 0,
  orbit,
  stretch: 0,
});

const sizeOf = (mass: number) => Real.cbrt((3 * mass) / (4 * Math.PI * GATHER.dense));

const middleOf = (one: Moon, two: Moon) => (one.orbit + two.orbit) / 2;

export function heatIn(
  { glow, width, open }: Lamps,
  host: number,
  flow: number,
  orbit: number,
): number {
  const cubed = orbit * orbit * orbit;
  const spread = glow / (4 * Math.PI * RADIATION * cubed);
  const warmed = (DISK.warm * GRAVITY * host * flow) / (RADIATION * cubed);
  const rest = warmed + SHONE.flat * spread * width + open;
  const tall = Math.sqrt(gasSoundOf(1)) / roundAt(host, orbit);
  const flared = SHONE.down * SHONE.flare * spread * tall;
  let heat = Math.sqrt(Math.sqrt(rest));
  for (let round = 0; round < FLARED; round++) {
    heat = Math.sqrt(Math.sqrt(rest + flared * Math.sqrt(heat)));
  }
  return heat;
}

const apartOf = (one: Moon, two: Moon) => (two.orbit - one.orbit) / middleOf(one, two);

function blowOf(one: Moon, two: Moon, host: number): Blow {
  const [mass, whole] = [Math.min(one.mass, two.mass), one.mass + two.mass];
  const stretch = apartOf(one, two) / 2;
  const relative = (2 * stretch * stretch * GRAVITY * host) / middleOf(one, two);
  const reach = sizeOf(one.mass) + sizeOf(two.mass);
  return {
    mass,
    whole,
    speed: Math.sqrt(relative + (2 * GRAVITY * whole) / reach),
    heat: (0.5 * mass * (whole - mass) * relative) / whole,
  };
}

function gapOf(one: Moon, two: Moon, host: number, nearing: number): number {
  const [middle, hill] = [middleOf(one, two), hillIn(one, two, host)];
  const push = APART.push * hill * hill * roundAt(host, middle);
  const wide = nearing > 0 ? Math.sqrt(Math.sqrt(push / nearing)) : 0;
  return Math.min(APART.most, hill * Math.max(APART.least, wide));
}

function pushedIn(one: Moon, two: Moon, host: number, span: number): number {
  const [middle, hill] = [middleOf(one, two), hillIn(one, two, host)];
  const gap = Math.max(1, apartOf(one, two) / hill);
  const push = APART.push * hill * hill * roundAt(host, middle);
  return (push * span) / (gap * gap * gap * gap);
}

function convoysOf(moons: Moon[], host: number): Convoy[] {
  const convoys: Convoy[] = [];
  for (const [index, moon] of moons.entries()) {
    const spin = spinOf(moon);
    const { mass, pace, pinned } = moon;
    convoys.push({ from: index, spin, pull: spin * pace, mass, held: pinned });
    while (convoys.length > 1) {
      const [ahead, behind] = convoys.slice(-2);
      const [last, first] = [moons[behind.from - 1], moons[behind.from]];
      const nearing = (behind.pull - paceOf(ahead) * behind.spin) / spinOf(first);
      const touching = apartOf(last, first) <= APART.touch * gapOf(last, first, host, nearing);
      if (behind.held || !(nearing > 0) || !touching) {
        break;
      }
      convoys.length -= 2;
      convoys.push({
        from: ahead.from,
        spin: ahead.spin + behind.spin,
        pull: ahead.pull + behind.pull,
        mass: ahead.mass + behind.mass,
        held: ahead.held,
      });
    }
  }
  return convoys;
}

function spacedBy(convoys: Convoy[], moons: Moon[], host: number): void {
  for (const [index, convoy] of convoys.entries()) {
    const pace = paceOf(convoy);
    let excess = 0;
    for (let one = (convoys[index + 1]?.from ?? moons.length) - 1; one >= convoy.from; one--) {
      const moon = moons[one];
      const spin = spinOf(moon);
      excess += spin * (moon.pace - pace);
      const nearing = one > convoy.from ? excess / spin : 0;
      moon.gap = one > 0 ? gapOf(moons[one - 1], moon, host, nearing) : 0;
    }
  }
}

function setApart(one: Moon, two: Moon, apart: number, pinned: boolean): void {
  const ratio = (2 + apart) / (2 - apart);
  if (!pinned) {
    const root = (spinOf(one) + spinOf(two)) / (one.mass + two.mass * Math.sqrt(ratio));
    one.orbit = root * root;
  }
  two.orbit = one.orbit * ratio;
}

function keptApart(moons: Moon[], stood: number[], host: number, span: number): void {
  let pinned = false;
  for (const [index, moon] of moons.entries()) {
    const last = moons[index - 1];
    const now = last === undefined ? 0 : apartOf(last, moon);
    const kept = last === undefined ? 0 : Math.min(moon.gap, stood[index]);
    if (kept > now) {
      setApart(last, moon, Math.min(kept, now + pushedIn(last, moon, host, span)), pinned);
    } else {
      pinned = false;
    }
    pinned ||= moon.pinned;
  }
  moons.sort((one, two) => one.orbit - two.orbit);
}

export function raisedBy(
  nursery: Nursery,
  random: Random,
  { steps, cells }: Fineness = { steps: 1, cells: 1 },
  left = LEFT,
): Raised {
  const { streams, until, width, rimAt, lamps, stirring, bands, fallingAt } = nursery;
  let at = startOf(streams, left);
  let time = streams[at].time;
  const outer = Math.max(...streams.slice(at).map(({ reach }) => reach));
  const raised: Raised = { satellites: [], brought: 0, lost: 0, adrift: 0, lying: 0, steps: 0 };
  if (!(outer > width) || !(until > time)) {
    return raised;
  }
  const count = CELLS * cells;
  const stride = Real.log(outer / width) / count;
  const edges = Array.from({ length: count + 1 }, (_, edge) => width * Real.exp(edge * stride));
  const areas = edges
    .slice(1)
    .map((edge, cell) => Math.PI * (edge * edge - edges[cell] * edges[cell]));
  const middles = edges.slice(1).map((edge, cell) => Math.sqrt(edge * edges[cell]));
  const solids: (Float64Array | null)[] = Array.from({ length: bands }, () => null);
  const laid = new Float64Array(count);
  const cellOf = (orbit: number) =>
    Math.max(0, Math.min(count - 1, Math.floor(Real.log(orbit / width) / stride)));
  let moons: Moon[] = [];

  const nowAt = (): Now => {
    while (at < streams.length - 2 && streams[at + 1].time <= time) {
      at++;
    }
    const [from, to] = [streams[at], streams[at + 1]];
    const passed = Math.min(1, (time - from.time) / (to.time - from.time));
    const host = from.mass + passed * (to.mass - from.mass);
    const reach = from.reach + passed * (to.reach - from.reach);
    const flow = Math.max(0, to.gas - from.gas) / (to.time - from.time);
    const rim = rimAt(host, flow);
    const inner = rim.held ? Math.min(reach, Math.max(width, rim.orbit)) : width;
    return { host, reach, flow, inner, rim };
  };
  const heatAt = ({ host, flow }: Now, orbit: number) => heatIn(lamps, host, flow, orbit);
  const denseAt = ({ host, flow }: Now, orbit: number, sound: number) =>
    (DISK.thin * flow * roundAt(host, orbit)) / (3 * Math.PI * stirring * sound);
  const diskOf = (now: Now) => {
    const { reach } = now;
    const sound = gasSoundOf(heatAt(now, reach));
    const spread = Real.pow(DISK.wide, 1.25) / 1.25;
    return 2 * Math.PI * spread * denseAt(now, reach, sound) * reach * reach;
  };
  const fedAt = (now: Now, orbit: number) =>
    orbit >= now.inner && orbit < now.reach && fallingAt(heatAt(now, orbit)).dust > 0;
  const sow = (now: Now) => {
    const { host, inner, reach } = now;
    const span = Real.log(reach / inner);
    moons = moons.filter(({ mass, orbit }) => mass > SEEDS.mass || fedAt(now, orbit));
    for (let tries = 0; moons.length < SEEDS.count && tries < SEEDS.tries * SEEDS.count; tries++) {
      const orbit = inner * Real.exp(span * random.next());
      const taken = ({ orbit: place, mass }: Moon) =>
        Math.abs(place - orbit) < APART.least * orbit * Real.cbrt(mass / (3 * host));
      if (!fedAt(now, orbit) || moons.some(taken)) {
        continue;
      }
      const seed: Moon = {
        orbit,
        mass: SEEDS.mass,
        bands: new Float64Array(bands),
        record: null,
        joinings: [],
        loose: false,
        pinned: false,
        pace: 0,
        calmed: 0,
        beside: null,
        waited: 0,
        near: 0,
        far: 0,
        taking: 0,
        gap: 0,
      };
      seed.bands[fallingAt(heatAt(now, orbit)).band] = seed.mass;
      moons.push(seed);
    }
    moons.sort((one, two) => one.orbit - two.orbit);
  };
  const paced = (moon: Moon, now: Now) => {
    const { host, flow, inner, rim } = now;
    const { orbit, mass, loose } = moon;
    const round = roundAt(host, orbit);
    const sound = gasSoundOf(heatAt(now, orbit));
    const speed = orbit * round;
    const gassed = flow > 0 && (loose || orbit >= inner);
    moon.pinned = rim.held && !loose && orbit <= inner * CLOSE;
    moon.pace = gassed
      ? (mass * denseAt(now, orbit, sound) * orbit * orbit * speed * speed * round) /
        (DRIFT * sound * host * host)
      : 0;
    moon.calmed = (CALMED * DRIFT * moon.pace * speed * speed) / sound;
  };
  const heldBy = ({ near, far }: Moon) => {
    let held = 0;
    for (let cell = near; cell <= far; cell++) {
      held += laid[cell];
    }
    return held;
  };
  const fedIn = (moon: Moon, { host }: Now): number => {
    const { orbit, mass } = moon;
    const hill = Real.cbrt(mass / (3 * host));
    moon.near = cellOf(orbit * (1 - GATHER.zone * hill));
    moon.far = cellOf(orbit * (1 + GATHER.zone * hill));
    let area = 0;
    for (let cell = moon.near; cell <= moon.far; cell++) {
      area += areas[cell];
    }
    const held = heldBy(moon);
    const size = sizeOf(mass);
    const focused = (2 * Math.PI * GATHER.focus) / (GATHER.stirred * GATHER.stirred);
    moon.taking = 3 * focused * size * orbit * hill * roundAt(host, orbit) * (held / area);
    return held;
  };
  const rained = (now: Now, step: number) => {
    const { flow, reach, inner } = now;
    const each = (flow * step) / (Math.PI * reach * reach);
    for (let cell = 0; cell < count && middles[cell] < reach; cell++) {
      if (middles[cell] < inner) {
        continue;
      }
      const { band, dust } = fallingAt(heatAt(now, middles[cell]));
      const fallen = each * areas[cell] * dust;
      const lying = solids[band] ?? new Float64Array(count);
      solids[band] = lying;
      lying[cell] += fallen;
      laid[cell] += fallen;
      raised.brought += fallen;
    }
  };
  const gathered = (moon: Moon, step: number) => {
    const held = heldBy(moon);
    if (!(held > 0)) {
      return;
    }
    const lift = (2 * moon.taking * step) / (3 * moon.mass);
    const wanted = moon.mass * (Real.pow(1 + lift, 1.5) - 1);
    const share = 1 - Real.exp(-wanted / held);
    for (const [band, lying] of solids.entries()) {
      for (let cell = moon.near; lying !== null && cell <= moon.far; cell++) {
        const taken = lying[cell] * share;
        lying[cell] -= taken;
        moon.bands[band] += taken;
        moon.mass += taken;
      }
    }
    for (let cell = moon.near; cell <= moon.far; cell++) {
      laid[cell] *= 1 - share;
    }
  };
  const moved = (convoys: Convoy[], { rim, inner, host }: Now, disk: number, step: number) => {
    const stood = moons.map((moon, index) => (index === 0 ? 0 : apartOf(moons[index - 1], moon)));
    for (const [index, convoy] of convoys.entries()) {
      const next = convoys[index + 1]?.from ?? moons.length;
      const kept = Real.exp(-paceOf(convoy) * step);
      for (const moon of moons.slice(convoy.from, next)) {
        const stop = rim.held && !moon.loose ? Math.min(moon.orbit, inner) : 0;
        moon.orbit = Math.max(moon.orbit * kept, stop);
      }
      moons[convoy.from].loose ||= convoy.held && convoy.mass >= disk;
    }
    keptApart(moons, stood, host, step);
  };
  const entryOf = ({ orbit, bands }: Moon): Gathering => ({
    time,
    orbit,
    stretch: 0,
    pebbles: [...bands],
    boulders: Array.from({ length: bands.length }, () => 0),
    stirred: 0,
    fresh: 0,
    gas: 0,
  });
  const joined = (one: Moon, two: Moon, host: number) => {
    const [heavy, light] = one.mass >= two.mass ? [one, two] : [two, one];
    const blow = blowOf(one, two, host);
    const root = (spinOf(one) + spinOf(two)) / (one.mass + two.mass);
    if (light.record === null) {
      for (const [band, mass] of light.bands.entries()) {
        heavy.bands[band] += mass;
      }
    } else {
      heavy.record ??= recorderOf(entryOf(heavy), largeFor(host));
      light.record.note(entryOf(light));
      const { mass: solids, orbit, record, joinings } = light;
      const line = { since: time, orbit, solids, gas: 0, growth: record.told(), joinings };
      heavy.joinings.push({ time, blow, joined: line });
    }
    heavy.mass += light.mass;
    heavy.orbit = root * root;
    raised.brought += SEEDS.mass;
    moons.splice(moons.indexOf(light), 1);
  };
  const crossed = ({ host }: Now, step: number) => {
    for (let index = 1; index < moons.length; index++) {
      const [one, two] = [moons[index - 1], moons[index]];
      if (two.beside !== one) {
        two.beside = one;
        two.waited = 0;
      }
      const crossing = crossingOf(besideOf(one), besideOf(two), host);
      const calm = crossing * Math.min(one.calmed, two.calmed) > 1;
      two.waited = calm ? 0 : two.waited + (crossing > 0 ? step / crossing : 1);
      if (two.waited >= 1) {
        joined(one, two, host);
        index--;
      }
    }
  };
  const told = (moon: Moon, { host }: Now) => {
    if (moon.record !== null) {
      moon.record.note(entryOf(moon));
    } else if (moon.mass > TOLD * host) {
      moon.record = recorderOf(entryOf(moon), largeFor(host));
    }
  };

  sow(nowAt());
  while (time < until) {
    raised.steps++;
    const now = nowAt();
    let step = Math.min(STEP.most, streams[at + 1].time - time);
    for (const moon of moons) {
      paced(moon, now);
      if (fedIn(moon, now) > STEP.growth * moon.mass) {
        step = Math.min(step, (STEP.growth * moon.mass) / moon.taking / steps);
      }
    }
    const convoys = convoysOf(moons, now.host);
    spacedBy(convoys, moons, now.host);
    for (const convoy of convoys) {
      if (convoy.mass > largeFor(now.host)) {
        step = Math.min(step, STEP.drift / paceOf(convoy) / steps);
      }
    }
    step = Math.min(Math.max(step, STEP.least / steps), until - time);
    rained(now, step);
    for (const moon of moons) {
      gathered(moon, step);
    }
    moved(convoys, now, diskOf(now), step);
    time += step;
    crossed(now, step);
    for (const moon of moons) {
      if (moon.orbit < width) {
        raised.lost += moon.mass - SEEDS.mass;
      } else {
        told(moon, now);
      }
    }
    moons = moons.filter(({ orbit }) => orbit >= width);
    sow(now);
  }
  const whole = streams[streams.length - 1].mass;
  for (const { mass, orbit, record, joinings } of moons) {
    if (mass > largeFor(whole) && record !== null) {
      raised.satellites.push({ mass, orbit, growth: record.told(), joinings });
    } else {
      raised.adrift += mass - SEEDS.mass;
    }
  }
  raised.lying = laid.reduce((sum, mass) => sum + mass, 0);
  return raised;
}
