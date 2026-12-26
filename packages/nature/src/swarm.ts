import { type Stuff, waterKept } from "./baking.ts";
import type { Mixture } from "./cloud.ts";
import { type Dust, TRAPS } from "./dust.ts";
import { YEAR } from "./physics.ts";
import * as Real from "./real.ts";
import { FREEZING, solidsOf } from "./solids.ts";

export interface Belt {
  inner: number;
  outer: number;
  mass: number;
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

export interface Swarm {
  solidsIn(near: number, far: number): number;
  touchedIn(near: number, far: number): number;
  stirredIn(near: number, far: number): Squares;
  stirTo(near: number, far: number, squares: Squares): void;
  takeIn(): void;
  drain(
    near: number,
    far: number,
    depth: number,
    given: number[],
    hours?: Hours,
    lump?: Lump,
  ): number;
  giveBack(orbit: number, mass: number): void;
  left(): number;
  lying(): Lump & { bands: number[] };
  vented(): number;
  belts(): Belt[];
  copy(): Swarm;
}

const GRID = { from: 0.5, cells: 512 };
const BELT = 0.5;
const BANDS = { dry: 200, wet: 100, cold: 25 };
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
      open = { inner: bounds[cell], outer: bounds[cell], mass: 0, gathered: FREEZING.map(() => 0) };
      belts.push(open);
    }
    open.outer = bounds[cell + 1];
    open.mass += left[cell];
    for (const [band, share] of bandsAt(cell)) {
      open.gathered[band] += share * left[cell];
    }
  }
  return belts;
}

export function swarmOf(dust: Dust, edge: number, mixture: Mixture): Swarm {
  const { cells } = GRID;
  const inner = Real.log(GRID.from * edge);
  const width = (Real.log(dust.far) - inner) / cells;
  const bounds = Float64Array.from({ length: cells + 1 }, (_, cell) =>
    Real.exp(inner + cell * width),
  );
  const laid = new Float64Array(cells);
  const [dryBand, wetBand, coldBand] = [BANDS.dry, BANDS.wet, BANDS.cold].map(bandOf);
  const [rock, wet, whole] = [dryBand, wetBand, coldBand].map(
    (band) => solidsOf(mixture, FREEZING[band]).dust,
  );
  const makes: [band: number, share: number][][] = Array.from({ length: cells }, () => []);
  const parts = new Float64Array(cells * HOURS.count);
  const wholes = new Float64Array(cells);
  let [firstHour, lastHour] = [HOURS.count, 0];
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
  const keptOf = [
    { stuff: wetStuff, surface: BANDS.wet },
    { stuff: coldStuff, surface: BANDS.cold },
  ].map(({ stuff, surface }) => {
    const known = new Float64Array(HOURS.count).fill(Number.NaN);
    return (hour: number) => {
      if (Number.isNaN(known[hour])) {
        known[hour] = waterKept(stuff, (hour + 0.5) * HOURS.each, surface, TRAPS.size / 2);
      }
      return known[hour];
    };
  });

  const hourNow = () => Math.min(HOURS.count - 1, Math.floor(dust.time / HOURS.each));

  const makeAt = (held: Float64Array, cell: number, mass: number) => {
    const hour = hourNow();
    const left = wholes[cell] > 0 ? held[cell] / wholes[cell] : 0;
    for (let each = firstHour; each <= lastHour; each++) {
      parts[cell * HOURS.count + each] *= left;
    }
    parts[cell * HOURS.count + hour] += mass;
    firstHour = Math.min(firstHour, hour);
    lastHour = Math.max(lastHour, hour);
    held[cell] += mass;
    wholes[cell] = held[cell];
  };

  const cellOf = (orbit: number) =>
    Math.min(cells - 1, Math.max(0, Math.floor((Real.log(orbit) - inner) / width)));
  const partOf = (cell: number, low: number, high: number) => {
    const [near, far] = [Math.max(low, bounds[cell]), Math.min(high, bounds[cell + 1])];
    const [below, above] = [bounds[cell], bounds[cell + 1]];
    return far > near ? (far * far - near * near) / (above * above - below * below) : 0;
  };

  const over = (held: Float64Array, oval: Float64Array, tilted: Float64Array): Swarm => ({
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
        const ofCold = Math.min(
          1,
          (made.cold / made.mass) * (whole / Math.max(whole - wet, 0)) || 0,
        );
        const iced = Math.max(0, made.water / made.mass - (ofCold * (wet - rock)) / whole);
        const ofWet = Math.min(1 - ofCold, (iced * wet) / (wet - rock) || 0);
        const hour = hourNow();
        const [wetFresh, coldFresh] = [
          made.mass * ofWet - wetMade[cell],
          made.mass * ofCold - coldMade[cell],
        ].map((mass) => Math.max(0, mass));
        wetMade[cell] += wetFresh;
        coldMade[cell] += coldFresh;
        const [wetDried, coldDried] = [wetFresh, coldFresh].map(
          (mass, band) => mass * (1 - keptOf[band](hour)),
        );
        wetGone[cell] += wetDried;
        coldGone[cell] += coldDried;
        const out = wetDried * wetStuff.ice + coldDried * coldStuff.ice;
        ventedIn[cell] += out;
        vented += out;
        makeAt(held, cell, fresh - out);
        const shares = [
          made.mass * (1 - ofCold - ofWet) +
            wetGone[cell] * (1 - wetStuff.ice) +
            coldGone[cell] * (1 - coldStuff.ice),
          made.mass * ofWet - wetGone[cell],
          made.mass * ofCold - coldGone[cell],
        ].map((mass) => Math.max(0, mass));
        const sum = shares.reduce((total, mass) => total + mass, 0);
        makes[cell] = [
          [Math.max(dryBand, bandOf(made.heat)), shares[0] / sum],
          [wetBand, shares[1] / sum],
          [coldBand, shares[2] / sum],
        ];
      }
    },
    drain: (near, far, depth, given, hours, lump) => {
      const last = cellOf(far);
      const share = -Real.expm1(-depth);
      let taken = 0;
      for (let cell = cellOf(near); cell <= last; cell++) {
        const out = partOf(cell, near, far) * held[cell] * share;
        if (!(out > 0)) {
          continue;
        }
        held[cell] -= out;
        taken += out;
        for (const [band, of] of makes[cell]) {
          given[band] += out * of;
          const each = hours === undefined ? 0 : (hours.share * out * of) / wholes[cell];
          if (hours === undefined || !(each > 0)) {
            continue;
          }
          const row = hours.rows[band];
          for (let hour = firstHour; hour <= lastHour; hour++) {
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
    giveBack: (orbit, mass) => {
      const cell = cellOf(orbit);
      if (wholes[cell] > 0) {
        held[cell] += mass;
      } else {
        makeAt(held, cell, mass);
      }
    },
    left: () => held.reduce((sum, mass) => sum + mass, 0),
    vented: () => vented,
    lying: () => {
      const lump = { mass: 0, root: 0, inverse: 0, bands: FREEZING.map(() => 0) };
      for (const [cell, mass] of held.entries()) {
        for (const [band, share] of makes[cell]) {
          lump.bands[band] += mass * share;
        }
        lump.mass += mass;
        lump.root += mass * Math.sqrt(middles[cell]);
        lump.inverse += mass / middles[cell];
      }
      return lump;
    },
    belts: () => beltsOf(bounds, laid, held, (cell) => makes[cell]),
    copy: () => over(held.slice(), oval.slice(), tilted.slice()),
  });
  return over(new Float64Array(cells), new Float64Array(cells), new Float64Array(cells));
}
