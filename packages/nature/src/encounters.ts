import type { Formed } from "./forming.ts";
import { radiusOf } from "./interior.ts";
import { EARTH_MASS, GRAVITY } from "./physics.ts";
import { createRandom, type Random } from "./random.ts";

export interface Planet {
  id: number;
  solids: number;
  gas: number;
  gathered: number[];
  seeds: number;
  orbit: number;
  stretch: number;
  tilt: number;
}

export interface Totals {
  mass: number;
  energy: number;
  momentum: number;
}

export interface Joining {
  from: [number, number];
  into: number;
  speed: number;
  heat: number;
}

export interface Encounter {
  time: number;
  giants: boolean;
  bodies: number[];
  scattered: number[];
  ejected: number[];
  fallen: number[];
  joined: Joining[];
  before: Totals;
  after: Totals;
  out: Totals;
  star: Totals;
  heat: number;
}

export interface Encounters {
  bodies: Planet[];
  ejected: Planet[];
  fallen: Planet[];
  encounters: Encounter[];
  unsettled: number;
}

export interface EncounterSetup {
  star: number;
  age: number;
  luck: number;
  surfaceAt: (time: number) => number;
}

const GIANT = { mass: 30 * EARTH_MASS, escape: 1 };
const CROSSING = { scale: 2.3, spread: 0.43, stable: 2 * Math.sqrt(3) };
const JOINING = 0.3;
const SOLIDS = { iron: 0.32, rock: 0.68 };
const SIZES = { from: -2, to: 4, step: 1, gas: [0, 0.03, 0.1, 0.3, 0.6, 0.9, 0.99] };
const KEPT = {
  reach: [0.01, 0.02, 0.04, 0.08, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35],
  share: [0.54, 0.44, 0.29, 0.14, 0.12, 0.065, 0.04, 0.045, 0.035, 0.02],
};
const STRETCH_MOST = 0.99;
const SPREAD_MOST = 40;
const HALVINGS = 80;
const EVENTS_MOST = 400;

let sizes: Float64Array | undefined;

function sizesOf(): Float64Array {
  if (sizes === undefined) {
    const masses = Math.round((SIZES.to - SIZES.from) / SIZES.step) + 1;
    const table = new Float64Array(masses * SIZES.gas.length);
    for (let step = 0; step < masses; step++) {
      const mass = EARTH_MASS * 10 ** (SIZES.from + step * SIZES.step);
      for (const [band, gas] of SIZES.gas.entries()) {
        const shares = {
          iron: SOLIDS.iron * (1 - gas),
          rock: SOLIDS.rock * (1 - gas),
          ice: 0,
          gas,
        };
        table[step * SIZES.gas.length + band] = Math.log(radiusOf(mass, shares));
      }
    }
    sizes = table;
  }
  return sizes;
}

export function sizeOf(mass: number, gas: number): number {
  const table = sizesOf();
  const bands = SIZES.gas.length;
  const masses = table.length / bands;
  const place = Math.min(
    masses - 1.000001,
    Math.max(0, (Math.log10(mass / EARTH_MASS) - SIZES.from) / SIZES.step),
  );
  const low = Math.floor(place);
  const share = Math.min(SIZES.gas[bands - 1], Math.max(0, gas / mass));
  let band = 0;
  while (band < bands - 2 && share > SIZES.gas[band + 1]) {
    band++;
  }
  const across = (share - SIZES.gas[band]) / (SIZES.gas[band + 1] - SIZES.gas[band]);
  const at = (step: number) =>
    table[step * bands + band] * (1 - across) + table[step * bands + band + 1] * across;
  const along = place - low;
  return Math.exp(at(low) * (1 - along) + at(low + 1) * along);
}

export const massOf = (planet: Planet) => planet.solids + planet.gas;
const radiusOfPlanet = (planet: Planet) => sizeOf(massOf(planet), planet.gas);

export function energyOf(planet: Planet, star: number): number {
  return (-GRAVITY * star * massOf(planet)) / (2 * planet.orbit);
}

export function momentumOf(planet: Planet, star: number): number {
  return (
    massOf(planet) *
    Math.sqrt(GRAVITY * star * planet.orbit * (1 - planet.stretch ** 2)) *
    Math.cos(planet.tilt)
  );
}

export function totalsOf(planets: Planet[], star: number): Totals {
  let [mass, energy, momentum] = [0, 0, 0];
  for (const planet of planets) {
    mass += massOf(planet);
    energy += energyOf(planet, star);
    momentum += momentumOf(planet, star);
  }
  return { mass, energy, momentum };
}

export function escapeOf(one: Planet, two: Planet, orbit: number, star: number): number {
  const reach = radiusOfPlanet(one) + radiusOfPlanet(two);
  return Math.sqrt((2 * (massOf(one) + massOf(two)) * orbit) / (reach * star));
}

export function giantOf(planet: Planet, star: number): boolean {
  const mass = massOf(planet);
  return (
    mass > GIANT.mass &&
    Math.sqrt((2 * mass * planet.orbit) / (radiusOfPlanet(planet) * star)) > GIANT.escape
  );
}

export function crossingOf(low: Planet, high: Planet, star: number): number {
  const apart = Math.abs(high.orbit - low.orbit);
  const mean = Math.sqrt(low.orbit * high.orbit);
  const masses = massOf(low) + massOf(high);
  if (apart < CROSSING.stable * Math.cbrt(masses / (3 * star)) * ((low.orbit + high.orbit) / 2)) {
    return 0;
  }
  const hill = Math.cbrt(masses / (3 * star)) * Math.min(low.orbit, high.orbit);
  const share = Math.log10(masses / 2 / star);
  const stretch = ((low.stretch + high.stretch) * mean) / (2 * apart);
  const first = -2 + stretch - 0.27 * share;
  const slope = 18.7 + 1.1 * share - (16.8 + 1.2 * share) * stretch;
  const turn = 2 * Math.PI * Math.sqrt(mean ** 3 / (GRAVITY * star));
  return turn * 10 ** (first + slope * Math.log10(apart / (CROSSING.scale * hill)));
}

export function keptOf(reach: number): number {
  const { reach: reaches, share } = KEPT;
  if (!(reach > reaches[0])) {
    return share[0];
  }
  for (let step = 1; step < reaches.length; step++) {
    if (reach <= reaches[step]) {
      const along =
        Math.log(reach / reaches[step - 1]) / Math.log(reaches[step] / reaches[step - 1]);
      return share[step - 1] + (share[step] - share[step - 1]) * along;
    }
  }
  return share[share.length - 1];
}

export const rayleighOf = (random: Random) => Math.sqrt(-Math.log(1 - random.next()));

function normalOf(random: Random): number {
  const [one, two] = [1 - random.next(), random.next()];
  return Math.sqrt(-2 * Math.log(one)) * Math.cos(2 * Math.PI * two);
}

export function retainedOf(kept: number, lost: number, keptOrbit: number, lostOrbit: number) {
  const ratio = lost / kept;
  const root = Math.SQRT2 - 1;
  return (
    2 * root * ratio * Math.sqrt(lostOrbit / keptOrbit) -
    root ** 2 * ratio ** 2 * (lostOrbit / keptOrbit)
  );
}

export function settle(planets: Planet[], energy: number, momentum: number, star: number): boolean {
  if (planets.length === 0) {
    return energy === 0 && momentum === 0;
  }
  const target = (-2 * energy) / (GRAVITY * star);
  if (!(target > 0)) {
    return false;
  }
  const base = planets.map((planet) => ({
    orbit: planet.orbit,
    stretch: planet.stretch,
    tilt: planet.tilt,
  }));
  const masses = planets.map(massOf);
  const total = masses.reduce((sum, mass) => sum + mass, 0);
  const middle = Math.exp(
    base.reduce((sum, { orbit }, index) => sum + masses[index] * Math.log(orbit), 0) / total,
  );
  const most = Math.max(...base.map(({ stretch }) => stretch));
  const fastest = most > 0 ? STRETCH_MOST / most : 1;
  const order = base
    .map(({ orbit }, index) => ({ orbit, index }))
    .sort((one, two) => one.orbit - two.orbit)
    .map(({ index }) => index);
  const ranks = new Float64Array(base.length);
  for (const [rank, index] of order.entries()) {
    ranks[index] = rank - (base.length - 1) / 2;
  }
  const shifted = (index: number, spread: number) => {
    const { orbit } = base[index];
    return spread >= 0
      ? orbit * Math.exp(spread * ranks[index])
      : orbit * (orbit / middle) ** spread;
  };
  const place = (spread: number, scale: number) => {
    let held = 0;
    for (const index of base.keys()) {
      held += masses[index] / shifted(index, spread);
    }
    const factor = held / target;
    let sum = 0;
    for (const [index, planet] of planets.entries()) {
      const { stretch, tilt } = base[index];
      planet.orbit = factor * shifted(index, spread);
      planet.stretch = Math.min(STRETCH_MOST, stretch * scale);
      planet.tilt = tilt * scale;
      sum += momentumOf(planet, star);
    }
    return sum - momentum;
  };
  const solve = (low: number, high: number, run: (value: number) => number) => {
    const [first, last] = [run(low), run(high)];
    if (first * last > 0) {
      return false;
    }
    let [near, far] = first <= 0 ? [low, high] : [high, low];
    for (let halving = 0; halving < HALVINGS; halving++) {
      const mid = (near + far) / 2;
      if (run(mid) <= 0) {
        near = mid;
      } else {
        far = mid;
      }
    }
    run(near);
    return true;
  };
  const many = planets.length > 1;
  const miss = place(0, 1);
  if (miss === 0) {
    return true;
  }
  if (miss < 0) {
    return (
      (many && solve(0, SPREAD_MOST, (spread) => place(spread, 1))) ||
      solve(0, 1, (scale) => place(many ? SPREAD_MOST : 0, scale))
    );
  }
  return (
    solve(1, fastest, (scale) => place(0, scale)) ||
    (many && solve(-1, 0, (spread) => place(spread, fastest)))
  );
}

export function joinOf(
  one: Planet,
  two: Planet,
  id: number,
  star: number,
  random: Random,
): { planet: Planet; joining: Joining } {
  const [inner, outer] = one.orbit <= two.orbit ? [one, two] : [two, one];
  let low = Math.max(inner.orbit * (1 - inner.stretch), outer.orbit * (1 - outer.stretch));
  let high = Math.min(inner.orbit * (1 + inner.stretch), outer.orbit * (1 + outer.stretch));
  if (!(high >= low)) {
    const touch = (2 * inner.orbit * outer.orbit) / (inner.orbit + outer.orbit);
    inner.stretch = Math.max(inner.stretch, touch / inner.orbit - 1);
    outer.stretch = Math.max(outer.stretch, 1 - touch / outer.orbit);
    [low, high] = [touch, touch];
  }
  const where = low + (high - low) * random.next();
  const pull = GRAVITY * star;
  const motion = (planet: Planet, sign: number) => {
    const turning = Math.sqrt(pull * planet.orbit * (1 - planet.stretch ** 2)) / where;
    const speed = pull * (2 / where - 1 / planet.orbit);
    return [turning, sign * Math.sqrt(Math.max(0, speed - turning * turning))];
  };
  const signs = [random.next() < 0.5 ? 1 : -1, random.next() < 0.5 ? 1 : -1];
  const [first, second] = [motion(inner, signs[0]), motion(outer, signs[1])];
  const [m1, m2] = [massOf(inner), massOf(outer)];
  const mass = m1 + m2;
  const along = (m1 * first[0] + m2 * second[0]) / mass;
  const across = (m1 * first[1] + m2 * second[1]) / mass;
  const relative = (first[0] - second[0]) ** 2 + (first[1] - second[1]) ** 2;
  const heat = 0.5 * ((m1 * m2) / mass) * relative;
  const orbit = 1 / (2 / where - (along * along + across * across) / pull);
  const stretch = Math.sqrt(Math.max(0, 1 - (where * along) ** 2 / (pull * orbit)));
  const tilt = (m1 * inner.tilt + m2 * outer.tilt) / mass;
  const reach = radiusOfPlanet(inner) + radiusOfPlanet(outer);
  const planet: Planet = {
    id,
    solids: inner.solids + outer.solids,
    gas: inner.gas + outer.gas,
    gathered: inner.gathered.map((share, band) => share + outer.gathered[band]),
    seeds: inner.seeds + outer.seeds,
    orbit,
    stretch,
    tilt,
  };
  const speed = Math.sqrt(relative + (2 * GRAVITY * mass) / reach);
  return { planet, joining: { from: [inner.id, outer.id], into: id, speed, heat } };
}

function fallOf(planet: Planet, star: number, surface: number): Totals {
  const mass = massOf(planet);
  return {
    mass,
    energy: energyOf(planet, star),
    momentum: mass * Math.sqrt(GRAVITY * star * surface * (2 - surface / planet.orbit)),
  };
}

const NONE: Totals = { mass: 0, energy: 0, momentum: 0 };
const plus = (one: Totals, two: Totals): Totals => ({
  mass: one.mass + two.mass,
  energy: one.energy + two.energy,
  momentum: one.momentum + two.momentum,
});

export interface Grown {
  bodies: Pick<Formed, "solids" | "gas" | "gathered" | "seeds" | "orbit">[];
  end: number;
}

export function encountersOf(forming: Grown, setup: EncounterSetup): Encounters {
  const { star, age } = setup;
  const random = createRandom(setup.luck);
  let planets: Planet[] = forming.bodies.map((body, id) => ({
    id,
    solids: body.solids,
    gas: body.gas,
    gathered: [...body.gathered],
    seeds: body.seeds,
    orbit: body.orbit,
    stretch: 0,
    tilt: 0,
  }));
  let next = planets.length;
  const since = new Map<number, number>(planets.map(({ id }) => [id, forming.end]));
  const spreads = new Map<string, number>();
  const ejected: Planet[] = [];
  const fallen: Planet[] = [];
  const encounters: Encounter[] = [];
  let unsettled = 0;
  const spreadOf = (low: Planet, high: Planet, start: number) => {
    const key = `${low.id}:${high.id}:${start}`;
    let found = spreads.get(key);
    if (found === undefined) {
      found = 10 ** (CROSSING.spread * normalOf(random));
      spreads.set(key, found);
    }
    return found;
  };
  const excitedOf = (planet: Planet, by: Planet, draw: number) =>
    (massOf(by) * draw * escapeOf(planet, by, planet.orbit, star)) / (massOf(planet) + massOf(by));
  for (let count = 0; count < EVENTS_MOST; count++) {
    const giants = planets.filter((planet) => giantOf(planet, star));
    if (giants.length < 2) {
      break;
    }
    let first: { at: number; index: number } | undefined;
    for (let index = 0; index < giants.length - 1; index++) {
      const [low, high] = [giants[index], giants[index + 1]];
      const start = Math.max(since.get(low.id) ?? 0, since.get(high.id) ?? 0);
      const crossing = crossingOf(low, high, star);
      if (giants.length < 3 && crossing > 0) {
        continue;
      }
      const at = start + crossing * spreadOf(low, high, start);
      if (first === undefined || at < first.at) {
        first = { at, index };
      }
    }
    if (first === undefined || !(first.at <= age)) {
      break;
    }
    const time = first.at;
    const [low, high] = [giants[first.index], giants[first.index + 1]];
    const lowReach = excitedOf(low, high, 1);
    const highReach = excitedOf(high, low, 1);
    const [near, far] = [low.orbit * (1 - lowReach), high.orbit * (1 + highReach)];
    const group = giants.filter(
      (giant) =>
        giant === low ||
        giant === high ||
        (giant.orbit * (1 + giant.stretch) >= near && giant.orbit * (1 - giant.stretch) <= far),
    );
    const others = planets.filter((planet) => !giants.includes(planet));
    const touched = [...group, ...others];
    const before = totalsOf(touched, star);
    let out = NONE;
    let onto = NONE;
    let heat = 0;
    const joined: Joining[] = [];
    const lostOut: Planet[] = [];
    const lostIn: Planet[] = [];
    const heaviest = group.reduce((best, giant) => (massOf(giant) > massOf(best) ? giant : best));
    const surface = setup.surfaceAt(time);
    for (const planet of others) {
      const excited = excitedOf(planet, heaviest, rayleighOf(random));
      if (excited > 1) {
        lostOut.push(planet);
        out = plus(out, {
          mass: massOf(planet),
          energy: 0,
          momentum: massOf(planet) * Math.sqrt(2 * GRAVITY * star * planet.orbit),
        });
      } else {
        lostIn.push(planet);
        onto = plus(onto, fallOf(planet, star, surface));
      }
    }
    let kept: Planet[];
    let slack: Planet | undefined;
    if (group.length >= 3 && random.next() < JOINING) {
      const pick = Math.floor(random.next() * group.length);
      const other = (pick + 1 + Math.floor(random.next() * (group.length - 1))) % group.length;
      const { planet, joining } = joinOf(group[pick], group[other], next++, star, random);
      heat += joining.heat;
      joined.push(joining);
      kept = [...group.filter((_, index) => index !== pick && index !== other), planet];
    } else {
      const ranked = [...group].sort((one, two) => massOf(two) - massOf(one));
      const [first1, second] = ranked;
      const excited = new Map(
        group.map((giant) => [
          giant,
          giant === first1
            ? excitedOf(first1, second, rayleighOf(random))
            : excitedOf(giant, first1, rayleighOf(random)),
        ]),
      );
      const wildest = group.reduce((best, giant) =>
        (excited.get(giant) ?? 0) > (excited.get(best) ?? 0) ? giant : best,
      );
      const starting = group.map((giant) => giant.orbit);
      const [least, most] = [Math.min(...starting), Math.max(...starting)];
      const held = group.reduce((sum, giant) => sum + massOf(giant) / giant.orbit, 0);
      if ((excited.get(wildest) ?? 0) > 1) {
        slack = wildest;
        kept = group.filter((giant) => giant !== wildest);
        if (kept.length === 1) {
          const [one] = kept;
          const peak = retainedOf(massOf(one), massOf(wildest), one.orbit, wildest.orbit);
          let stretch = -1;
          while (!(stretch >= 0 && stretch < 1)) {
            stretch = peak + (peak / 3) * normalOf(random);
          }
          one.stretch = stretch;
        } else {
          for (const giant of kept) {
            const draw = rayleighOf(random);
            const pair = Math.sqrt(
              (radiusOfPlanet(first1) + radiusOfPlanet(wildest)) /
                (radiusOfPlanet(first1) + radiusOfPlanet(giant === first1 ? second : giant)),
            );
            giant.stretch = Math.min(
              STRETCH_MOST,
              giant === first1
                ? (massOf(second) / massOf(first1)) *
                    Math.sqrt(
                      (massOf(first1) + massOf(wildest)) / (massOf(first1) + massOf(second)),
                    ) *
                    pair *
                    draw
                : Math.sqrt((massOf(first1) + massOf(wildest)) / (massOf(first1) + massOf(giant))) *
                    pair *
                    draw,
            );
          }
          const weights = kept.map((giant) => massOf(giant) ** 2);
          let pick = random.next() * weights.reduce((sum, weight) => sum + weight, 0);
          let inward = kept[kept.length - 1];
          for (const [index, giant] of kept.entries()) {
            pick -= weights[index];
            if (pick < 0) {
              inward = giant;
              break;
            }
          }
          let rest = held;
          for (const giant of kept) {
            if (giant !== inward) {
              giant.orbit =
                (Math.sqrt(most * least) + most * rayleighOf(random)) / (1 - giant.stretch);
              rest -= massOf(giant) / giant.orbit;
            }
          }
          inward.orbit = massOf(inward) / Math.max(rest, massOf(inward) / least);
        }
      } else {
        kept = group;
        for (const giant of kept) {
          giant.stretch = Math.min(STRETCH_MOST, excited.get(giant) ?? 0);
          if (giant !== first1) {
            giant.orbit /= 1 - giant.stretch;
          }
        }
      }
      for (const giant of kept) {
        giant.tilt = giant.stretch / 2;
      }
    }
    for (const giant of kept) {
      since.set(giant.id, time);
    }
    const energy = before.energy - out.energy - onto.energy - heat;
    let momentum = before.momentum - out.momentum - onto.momentum;
    if (slack !== undefined) {
      const room = totalsOf(kept, star);
      const factor = room.energy / energy;
      for (const giant of kept) {
        giant.orbit *= factor;
      }
      const freed = momentum - totalsOf(kept, star).momentum;
      out = plus(out, { mass: massOf(slack), energy: 0, momentum: freed });
      momentum -= freed;
      lostOut.push(slack);
    } else if (!settle(kept, energy, momentum, star)) {
      unsettled++;
    }
    const after = totalsOf(kept, star);
    encounters.push({
      time,
      giants: true,
      bodies: touched.map(({ id }) => id),
      scattered: group.map(({ id }) => id),
      ejected: lostOut.map(({ id }) => id),
      fallen: lostIn.map(({ id }) => id),
      joined,
      before,
      after,
      out,
      star: onto,
      heat,
    });
    ejected.push(...lostOut);
    fallen.push(...lostIn);
    const gone = new Set([...touched.map(({ id }) => id)]);
    planets = [...planets.filter(({ id }) => !gone.has(id)), ...kept].sort(
      (one, two) => one.orbit - two.orbit,
    );
  }
  return { bodies: planets, ejected, fallen, encounters, unsettled };
}
