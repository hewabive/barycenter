import { type Stuff, waterKept } from "./baking.ts";
import type { Mixture } from "./cloud.ts";
import {
  bulkOf,
  emptyPlace,
  type Place,
  pieceOf,
  radiusOf,
  standingOf,
  stoppingOf,
  type Tail,
} from "./cores.ts";
import type { Dust } from "./dust.ts";
import { EARTH_MASS, GRAVITY, YEAR } from "./physics.ts";
import * as Real from "./real.ts";
import { FREEZING, solidsOf } from "./solids.ts";

export interface Belt {
  inner: number;
  outer: number;
  mass: number;
  laidBack: number[];
  gathered: number[];
}

export interface Hours {
  rows: number[][];
  share: number;
}

export interface Lump {
  mass: number;
  root: number;
  inverse: number;
}

export type Squares = [eccentricity: number, inclination: number];

export interface Worn extends Lump {
  bands: number[];
}

export interface Milling {
  share: number;
  into?: Worn;
}

export interface Eater {
  near: number;
  far: number;
  mass: number;
  pace: number;
  stops: boolean;
  given: number[];
}

export interface Pieces {
  milled: number;
  strayed: number;
  boiled: number;
  adrift: number;
}

export interface Swarm {
  solidsIn(near: number, far: number): number;
  touchedIn(near: number, far: number): number;
  stayingIn(near: number, far: number): number;
  bodyIn(near: number, far: number): number;
  tailIn(near: number, far: number): Tail;
  stirredIn(near: number, far: number): Squares;
  stirTo(near: number, far: number, squares: Squares): void;
  stirBy(near: number, far: number, gains: Squares): void;
  takeIn(): void;
  drain(
    near: number,
    far: number,
    depth: number,
    given: number[],
    hours?: Hours,
    lump?: Lump,
    milling?: Milling,
  ): number;
  stream(span: number, eaters: Eater[], readAt: (place: Place, orbit: number) => void): void;
  pieces(): Pieces;
  giveBack(orbit: number, mass: number): void;
  shareWithin(near: number, far: number): number;
  layBack(near: number, far: number, gathered: number[], hours: number[][]): boolean;
  left(): number;
  lying(): Lump & { bands: number[] };
  vented(): number;
  belts(): Belt[];
  copy(): Swarm;
}

const GRID = { from: 0.5, cells: 512 };
const BELT = 0.5;
const BANDS = { dry: 200, wet: 100, cold: 25 };
const UNFED = 0.01 * EARTH_MASS;
const ROUNDED = 1e-9;
const DRYING = { from: 1e3, stride: Real.log(2) / 2, nodes: 28 };
export const HOURS = { each: 7e4 * YEAR, count: 44 };

export const noHours = () => FREEZING.map(() => new Array<number>(HOURS.count).fill(0));

export const bandOf = (heat: number) => {
  const band = FREEZING.findIndex((freezing) => heat <= freezing);
  return band < 0 ? FREEZING.length - 1 : band;
};

export function beltsOf(
  bounds: ArrayLike<number>,
  laid: ArrayLike<number>,
  left: ArrayLike<number>,
  bandsAt: (cell: number) => [band: number, share: number][],
  laidBackIn: (cell: number) => number[],
): Belt[] {
  const belts: Belt[] = [];
  let open: Belt | undefined;
  for (let cell = 0; cell < laid.length; cell++) {
    const kept = laid[cell] > 0 && left[cell] >= BELT * laid[cell];
    if (!kept) {
      open = undefined;
      continue;
    }
    if (open === undefined) {
      const [inner, outer] = [bounds[cell], bounds[cell]];
      const [laidBack, gathered] = [FREEZING.map(() => 0), FREEZING.map(() => 0)];
      open = { inner, outer, mass: 0, laidBack, gathered };
      belts.push(open);
    }
    open.outer = bounds[cell + 1];
    open.mass += left[cell];
    for (const [band, mass] of laidBackIn(cell).entries()) {
      open.laidBack[band] += mass;
    }
    for (const [band, share] of bandsAt(cell)) {
      open.gathered[band] += share * left[cell];
    }
  }
  return belts;
}

interface Store {
  held: Float64Array;
  unground: Float64Array;
  oval: Float64Array;
  tilted: Float64Array;
  guests: Float64Array[];
  parts: Float64Array;
  wholes: Float64Array;
  clock: { first: number; last: number };
  pieces: Float64Array[];
  lost: { milled: number; strayed: number; boiled: number };
}

const copyOf = (store: Store): Store => ({
  held: store.held.slice(),
  unground: store.unground.slice(),
  oval: store.oval.slice(),
  tilted: store.tilted.slice(),
  guests: store.guests.map((row) => row.slice()),
  parts: store.parts.slice(),
  wholes: store.wholes.slice(),
  clock: { ...store.clock },
  pieces: store.pieces.map((row) => row.slice()),
  lost: { ...store.lost },
});

export function swarmOf(dust: Dust, edge: number, star: number, mixture: Mixture): Swarm {
  const { cells } = GRID;
  const inner = Real.log(GRID.from * edge);
  const width = (Real.log(dust.far) - inner) / cells;
  const bounds = Float64Array.from({ length: cells + 1 }, (_, cell) =>
    Real.exp(inner + cell * width),
  );
  const laid = new Float64Array(cells);
  const [dryBand, wetBand, coldBand] = [BANDS.dry, BANDS.wet, BANDS.cold].map(bandOf);
  const dustIn = FREEZING.map((freezing) => solidsOf(mixture, freezing).dust);
  const isIcy = FREEZING.map((freezing) => solidsOf(mixture, freezing).water > 0);
  const [rock, wet, whole] = [dryBand, wetBand, coldBand].map((band) => dustIn[band]);
  const [bodies, standing, toldBodies, toldWater, toldCold] = Array.from(
    { length: 5 },
    () => new Float64Array(cells),
  );
  const place = emptyPlace();
  const makes: [band: number, share: number][][] = Array.from({ length: cells }, () => []);
  const middles = Float64Array.from({ length: cells }, (_, cell) =>
    Math.sqrt(bounds[cell] * bounds[cell + 1]),
  );
  let turned = 0;
  const stuffOf = (band: number): Stuff => {
    const { rock: silicate, iron, water, ice } = solidsOf(mixture, FREEZING[band]);
    return { silicate, iron, ice: water + ice };
  };
  const [wetStuff, coldStuff] = [wetBand, coldBand].map(stuffOf);
  const [wetMade, coldMade, wetGone, coldGone, ventedIn] = Array.from(
    { length: 5 },
    () => new Float64Array(cells),
  );
  let vented = 0;
  const [wetKept, coldKept] = [
    { stuff: wetStuff, surface: BANDS.wet },
    { stuff: coldStuff, surface: BANDS.cold },
  ].map(({ stuff, surface }) => {
    const { from, stride, nodes } = DRYING;
    const known = new Float64Array(HOURS.count * nodes).fill(Number.NaN);
    const bulk = bulkOf(stuff.ice / (stuff.silicate + stuff.iron + stuff.ice));
    const leftOf = waterKept(stuff);
    const keptAt = (hour: number, node: number) => {
      const at = hour * nodes + node;
      if (Number.isNaN(known[at])) {
        const radius = from * Real.exp(node * stride);
        known[at] = leftOf((hour + 0.5) * HOURS.each, surface, radius);
      }
      return known[at];
    };
    return (hour: number, body: number) => {
      const at = Real.log(radiusOf(body, bulk) / from) / stride;
      const across = Math.min(nodes - 1, Math.max(0, at));
      const low = Math.min(nodes - 2, Math.floor(across));
      const [near, far] = [keptAt(hour, low), keptAt(hour, low + 1)];
      return near + (across - low) * (far - near);
    };
  });

  const hourNow = () => Math.min(HOURS.count - 1, Math.floor(dust.time / HOURS.each));

  const makeAt = ({ held, unground, parts, wholes, clock }: Store, cell: number, mass: number) => {
    const hour = hourNow();
    const left = wholes[cell] > 0 ? held[cell] / wholes[cell] : 0;
    for (let each = clock.first; each <= clock.last; each++) {
      parts[cell * HOURS.count + each] *= left;
    }
    parts[cell * HOURS.count + hour] += mass;
    clock.first = Math.min(clock.first, hour);
    clock.last = Math.max(clock.last, hour);
    held[cell] += mass;
    unground[cell] += mass;
    wholes[cell] = held[cell];
  };

  const cellOf = (orbit: number) =>
    Math.min(cells - 1, Math.max(0, Math.floor((Real.log(orbit) - inner) / width)));
  const partOf = (cell: number, low: number, high: number) => {
    const below = bounds[cell];
    const above = bounds[cell + 1];
    const near = Math.max(low, below);
    const far = Math.min(high, above);
    return far > near ? (far * far - near * near) / (above * above - below * below) : 0;
  };

  const madeOver = (cell: number, near: number, far: number) => {
    const whole = (bounds[cell + 1] - bounds[cell]) * (bounds[cell + 1] + bounds[cell]);
    return laid[cell] > 0 ? partOf(cell, near, far) * whole : 0;
  };
  const meanIn = (held: Float64Array, squares: Float64Array, near: number, far: number) => {
    const last = cellOf(far);
    let [mass, sum] = [0, 0];
    for (let cell = cellOf(near); cell <= last; cell++) {
      const lying = partOf(cell, near, far) * held[cell];
      mass += lying;
      sum += lying * squares[cell];
    }
    return mass > 0 ? sum / mass : 0;
  };

  const melt = ({ pieces, lost }: Store, cell: number, heat: number) => {
    const warm = bandOf(heat);
    const next = isIcy[warm] ? warm : dryBand;
    for (let band = 0; band < warm && isIcy[band]; band++) {
      const mass = pieces[band][cell];
      if (mass > 0) {
        const stays = Math.min(1, dustIn[next] / dustIn[band]);
        pieces[next][cell] += mass * stays;
        pieces[band][cell] = 0;
        lost.boiled += mass * (1 - stays);
      }
    }
  };

  const driftOf = (orbit: number, mass: number, ice: number) => {
    if (!(place.surface > 0)) {
      return 0;
    }
    const bulk = bulkOf(ice);
    const size = pieceOf(place, orbit, star, mass, bulk);
    const { stokes, slower } = stoppingOf(place, orbit, star, bulk, size);
    const speed = slower * Math.sqrt((GRAVITY * star) / orbit);
    return Math.max(0, (2 * speed) / (stokes + 1 / stokes));
  };

  const guestsIn = (guests: Float64Array[], cell: number) =>
    guests.reduce((sum, row) => sum + row[cell], 0);
  const laidBackIn = (held: Float64Array, guests: Float64Array[], cell: number) => {
    const all = Math.max(held[cell], guestsIn(guests, cell));
    return guests.map((row) => (all > 0 ? (held[cell] * row[cell]) / all : 0));
  };
  const bandsIn = (
    held: Float64Array,
    guests: Float64Array[],
    cell: number,
  ): [band: number, share: number][] => {
    const guest = guestsIn(guests, cell);
    if (!(guest > 0 && held[cell] > 0)) {
      return makes[cell];
    }
    const own = Math.max(0, held[cell] - guest);
    const all = own + guest;
    return [
      ...makes[cell].map(([band, share]): [number, number] => [band, (share * own) / all]),
      ...guests.map((row, band): [number, number] => [band, row[cell] / all]),
    ];
  };

  const over = (
    store: Store,
    { held, unground, oval, tilted, guests, parts, wholes, clock, pieces, lost } = store,
  ): Swarm => ({
    solidsIn: (near, far) => {
      const last = cellOf(far);
      let sum = 0;
      for (let cell = cellOf(near); cell <= last; cell++) {
        sum += partOf(cell, near, far) * held[cell];
      }
      return sum;
    },
    touchedIn: (near, far) => {
      const last = cellOf(far);
      let sum = 0;
      for (let cell = cellOf(near); cell <= last; cell++) {
        sum += partOf(cell, near, far) > 0 ? held[cell] : 0;
      }
      return sum;
    },
    stayingIn: (near, far) => {
      const last = cellOf(far);
      let [mass, sum] = [0, 0];
      for (let cell = cellOf(near); cell <= last; cell++) {
        const part = partOf(cell, near, far);
        mass += part * held[cell];
        sum += part * part * held[cell];
      }
      return mass > 0 ? sum / mass : 1;
    },
    tailIn: (near, far) => {
      const last = cellOf(far);
      let [lying, whole, first] = [0, 0, 0];
      for (let cell = cellOf(near); cell <= last; cell++) {
        const part = partOf(cell, near, far);
        lying += part * held[cell];
        whole += part * unground[cell];
        first += part * held[cell] * bodies[cell];
      }
      return lying > 0
        ? { first: Real.exp(first / lying), left: Math.min(1, lying / whole) }
        : { first: 0, left: 1 };
    },
    bodyIn: (near, far) => {
      const last = cellOf(far);
      let [mass, sum] = [0, 0];
      for (let cell = cellOf(near); cell <= last; cell++) {
        const lying = partOf(cell, near, far) * held[cell];
        mass += lying;
        sum += lying * standing[cell];
      }
      return mass > 0 ? Real.exp(sum / mass) : 0;
    },
    stirredIn: (near, far) => {
      const last = cellOf(far);
      const sums = [0, 0, 0];
      for (let cell = cellOf(near); cell <= last; cell++) {
        const mass = partOf(cell, near, far) * held[cell];
        sums[0] += mass;
        sums[1] += mass * oval[cell];
        sums[2] += mass * tilted[cell];
      }
      return sums[0] > 0 ? [sums[1] / sums[0], sums[2] / sums[0]] : [0, 0];
    },
    stirTo: (near, far, [eccentricity, inclination]) => {
      const last = cellOf(far);
      for (let cell = cellOf(near); cell <= last; cell++) {
        const part = partOf(cell, near, far);
        oval[cell] = (1 - part) * oval[cell] + part * eccentricity;
        tilted[cell] = (1 - part) * tilted[cell] + part * inclination;
      }
    },
    stirBy: (near, far, gains) => {
      const last = cellOf(far);
      for (const [along, squares] of [oval, tilted].entries()) {
        const added = Math.max(0, gains[along]);
        const mean = gains[along] < 0 ? meanIn(held, squares, near, far) : 0;
        const kept = mean > 0 ? Math.max(0, 1 + gains[along] / mean) : 1;
        for (let cell = cellOf(near); cell <= last; cell++) {
          const part = partOf(cell, near, far);
          squares[cell] *= 1 - part * (1 - kept);
          squares[cell] += part * added;
        }
      }
    },
    takeIn: () => {
      if (dust.books.turned === turned) {
        return;
      }
      turned = dust.books.turned;
      for (let cell = 0; cell < cells; cell++) {
        const made = dust.madeIn(bounds[cell], bounds[cell + 1]);
        if (!(made.mass > laid[cell])) {
          continue;
        }
        const fresh = made.mass - laid[cell];
        laid[cell] = made.mass;
        const sinceOf = (told: Float64Array, now: number) => {
          const isTold = fresh > ROUNDED * made.mass;
          const got = isTold ? (now - told[cell]) / fresh : now / made.mass;
          told[cell] = now;
          return Math.max(0, got);
        };
        const body = sinceOf(toldBodies, made.mass * Real.log(made.body));
        const water = sinceOf(toldWater, made.water);
        const cold = sinceOf(toldCold, made.cold);
        bodies[cell] = (held[cell] * bodies[cell] + fresh * body) / (held[cell] + fresh);
        const ofCold = Math.min(1, cold * (whole / Math.max(whole - wet, 0)) || 0);
        const iced = Math.max(0, water - (ofCold * (wet - rock)) / whole);
        const ofWet = Math.min(1 - ofCold, (iced * wet) / (wet - rock) || 0);
        const hour = hourNow();
        const wetFresh = fresh * ofWet;
        const coldFresh = fresh * ofCold;
        wetMade[cell] += wetFresh;
        coldMade[cell] += coldFresh;
        const single = standingOf(dust, middles[cell], Real.exp(bodies[cell]), star);
        standing[cell] = Real.log(single);
        const wetDried = wetFresh > 0 ? wetFresh * (1 - wetKept(hour, single)) : 0;
        const coldDried = coldFresh > 0 ? coldFresh * (1 - coldKept(hour, single)) : 0;
        wetGone[cell] += wetDried;
        coldGone[cell] += coldDried;
        const out = wetDried * wetStuff.ice + coldDried * coldStuff.ice;
        ventedIn[cell] += out;
        vented += out;
        makeAt(store, cell, fresh - out);
        const dryLeft = Math.max(
          0,
          made.mass -
            wetMade[cell] -
            coldMade[cell] +
            wetGone[cell] * (1 - wetStuff.ice) +
            coldGone[cell] * (1 - coldStuff.ice),
        );
        const wetLeft = Math.max(0, wetMade[cell] - wetGone[cell]);
        const coldLeft = Math.max(0, coldMade[cell] - coldGone[cell]);
        const sum = dryLeft + wetLeft + coldLeft;
        makes[cell] = [
          [Math.max(dryBand, bandOf(made.heat)), dryLeft / sum],
          [wetBand, wetLeft / sum],
          [coldBand, coldLeft / sum],
        ];
      }
    },
    drain: (near, far, depth, given, hours, lump, milling) => {
      const last = cellOf(far);
      const share = -Real.expm1(-depth);
      let taken = 0;
      for (let cell = cellOf(near); cell <= last; cell++) {
        const leaving = partOf(cell, near, far) * held[cell] * share;
        if (!(leaving > 0)) {
          continue;
        }
        const bands = bandsIn(held, guests, cell);
        for (const row of guests) {
          row[cell] *= 1 - leaving / held[cell];
        }
        const ground = leaving * (milling?.share ?? 0);
        const out = leaving - ground;
        unground[cell] *= 1 - out / held[cell];
        held[cell] -= leaving;
        taken += out;
        if (milling?.into !== undefined) {
          milling.into.mass += ground;
          milling.into.root += ground * Math.sqrt(middles[cell]);
          milling.into.inverse += ground / middles[cell];
        } else {
          lost.milled += ground;
        }
        for (let at = 0; at < bands.length; at++) {
          const band = bands[at][0];
          const of = bands[at][1];
          if (ground > 0) {
            const mass = ground * of;
            if (milling?.into !== undefined) {
              milling.into.bands[band] += mass;
            } else {
              pieces[band][cell] += mass;
            }
          }
          given[band] += out * of;
          const each = hours === undefined ? 0 : (hours.share * out * of) / wholes[cell];
          if (hours === undefined || !(each > 0)) {
            continue;
          }
          const row = hours.rows[band];
          for (let hour = clock.first; hour <= clock.last; hour++) {
            row[hour] += each * parts[cell * HOURS.count + hour];
          }
        }
        if (lump !== undefined) {
          lump.mass += out;
          lump.root += out * Math.sqrt(middles[cell]);
          lump.inverse += out / middles[cell];
        }
      }
      return taken;
    },
    stream: (span, eaters, readAt) => {
      const coming = FREEZING.map(() => 0);
      const shares: number[] = [];
      let outer = eaters.length - 1;
      for (let cell = cells - 1; cell >= 0; cell--) {
        while (outer >= 0 && eaters[outer].near >= bounds[cell + 1]) {
          outer--;
        }
        if (!coming.some((mass) => mass > 0) && !pieces.some((lying) => lying[cell] > 0)) {
          continue;
        }
        const orbit = middles[cell];
        const isInside = bounds[cell + 1] <= edge;
        shares.length = 0;
        let eats = 0;
        for (let at = outer; at >= 0 && eaters[at].far > bounds[cell]; at--) {
          const { near, far, pace } = eaters[at];
          const share = partOf(cell, near, far) * pace * span;
          shares.push(share);
          eats += share;
        }
        const inward = eaters[outer - shares.length];
        const isHeld =
          inward?.stops && inward.far <= bounds[cell] && inward.far > (bounds[cell - 1] ?? 0);
        const nearest = shares.length > 0 ? eaters[outer] : eaters[outer + 1];
        const { mass } = nearest ?? eaters[outer] ?? { mass: UNFED };
        readAt(place, orbit);
        const wide = bounds[cell + 1] - bounds[cell];
        const runOf = (ice: number) =>
          isHeld || isInside ? 0 : (driftOf(orbit, mass, ice) * span) / wide;
        const rocky = runOf(0);
        const icy = runOf(1);
        for (let band = 0; band < pieces.length; band++) {
          const lying = pieces[band];
          const all = lying[cell] + coming[band];
          const run = isIcy[band] ? icy : rocky;
          const left = isInside ? 0 : all / (1 + run + eats);
          for (let at = 0; at < shares.length; at++) {
            eaters[outer - at].given[band] += shares[at] * left;
          }
          coming[band] = isInside ? all : run * left;
          lying[cell] = left;
        }
        melt(store, cell, place.heat);
      }
      lost.strayed += coming.reduce((sum, mass) => sum + mass, 0);
    },
    pieces: () => ({
      ...lost,
      adrift: pieces.reduce((sum, row) => row.reduce((all, mass) => all + mass, sum), 0),
    }),
    giveBack: (orbit, mass) => {
      const cell = cellOf(orbit);
      if (wholes[cell] > 0) {
        held[cell] += mass;
        unground[cell] += mass;
      } else {
        makeAt(store, cell, mass);
      }
    },
    shareWithin: (near, far) => {
      let [area, within] = [0, 0];
      for (let cell = cellOf(near); cell <= cellOf(far); cell++) {
        const over = madeOver(cell, near, far);
        area += over;
        within += over * partOf(cell, near, far);
      }
      return area > 0 ? within / area : 0;
    },
    layBack: (near, far, gathered, hours) => {
      const last = cellOf(far);
      const areaOf = (cell: number) => madeOver(cell, near, far);
      let area = 0;
      for (let cell = cellOf(near); cell <= last; cell++) {
        area += areaOf(cell);
      }
      if (!(area > 0)) {
        return false;
      }
      const mass = gathered.reduce((sum, of) => sum + of, 0);
      const made = hours[0].map((_, hour) => hours.reduce((sum, row) => sum + row[hour], 0));
      const late = Math.max(0, mass - made.reduce((sum, of) => sum + of, 0));
      for (let cell = cellOf(near); cell <= last; cell++) {
        const share = areaOf(cell) / area;
        if (!(share > 0)) {
          continue;
        }
        makeAt(store, cell, share * late);
        for (let hour = 0; hour < made.length; hour++) {
          if (made[hour] > 0) {
            parts[cell * HOURS.count + hour] += share * made[hour];
            clock.first = Math.min(clock.first, hour);
            clock.last = Math.max(clock.last, hour);
          }
        }
        held[cell] += share * (mass - late);
        unground[cell] += share * (mass - late);
        wholes[cell] = held[cell];
        for (const [band, of] of gathered.entries()) {
          guests[band][cell] += share * of;
        }
      }
      return true;
    },
    left: () => held.reduce((sum, mass) => sum + mass, 0),
    vented: () => vented,
    lying: () => {
      const lump = { mass: 0, root: 0, inverse: 0, bands: FREEZING.map(() => 0) };
      for (const [cell, mass] of held.entries()) {
        for (const [band, share] of bandsIn(held, guests, cell)) {
          lump.bands[band] += mass * share;
        }
        lump.mass += mass;
        lump.root += mass * Math.sqrt(middles[cell]);
        lump.inverse += mass / middles[cell];
      }
      return lump;
    },
    belts: () =>
      beltsOf(
        bounds,
        laid,
        held,
        (cell) => bandsIn(held, guests, cell),
        (cell) => laidBackIn(held, guests, cell),
      ),
    copy: () => over(copyOf(store)),
  });
  return over({
    held: new Float64Array(cells),
    unground: new Float64Array(cells),
    oval: new Float64Array(cells),
    tilted: new Float64Array(cells),
    guests: FREEZING.map(() => new Float64Array(cells)),
    parts: new Float64Array(cells * HOURS.count),
    wholes: new Float64Array(cells),
    clock: { first: HOURS.count, last: 0 },
    pieces: FREEZING.map(() => new Float64Array(cells)),
    lost: { milled: 0, strayed: 0, boiled: 0 },
  });
}
