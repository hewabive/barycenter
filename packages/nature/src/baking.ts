import { ALUMINIUM, aliveAt } from "./aluminium.ts";
import { IRON_HEAT } from "./heat.ts";
import { ICE_DENSE, YEAR } from "./physics.ts";
import * as Real from "./real.ts";
import { ICE_HEAT } from "./shell.ts";
import { EVAPORATION } from "./swell.ts";
import { FUSION, NAMED_HEAT } from "./watercaps.ts";

export interface Stuff {
  silicate: number;
  iron: number;
  ice: number;
}

export interface Planetesimal extends Stuff {
  radius: number;
  born: number;
  surface: number;
}

export interface Rock {
  heat: number;
  ironHeat: number;
  latent: number;
  dense: number;
  conduct: number;
  stirred: number;
  tenth: number;
  crumbles: number;
}

export interface Baking {
  cells: number;
  step: number;
  span: number;
  round: 2 | 3;
  boils: boolean;
}

export interface Baked {
  water: number;
  dioxide: number;
  monoxide: number;
  organic: number;
  crumbled: number;
  centre: number;
}

export const ROCK: Rock = {
  heat: 1000,
  ironHeat: IRON_HEAT,
  latent: 4e5,
  dense: 3500,
  conduct: 3,
  stirred: 1e6,
  tenth: 1470,
  crumbles: 1639,
};

export const BAKING: Baking = {
  cells: 40,
  step: 1e4 * YEAR,
  span: 6e6 * YEAR,
  round: 3,
  boils: false,
};

export const DRIED = 1223;
export const CARBONATE_GONE = 1073;
export const ORGANIC = { half: 790, width: 135 };

const WATER = { heat: 4184, boiling: 373, boil: EVAPORATION };
const TABLE_TOP = 4000;

export const organicKept = (peak: number) =>
  1 / (1 + Real.exp((peak - ORGANIC.half) / ORGANIC.width));

const meltOf = (heat: number, rock: Rock) =>
  Math.min(1, Math.max(0, 0.1 + (0.3 * (heat - rock.tenth)) / (rock.crumbles - rock.tenth)));

function waterHeld(heat: number, boils: boolean): number {
  const cold = Math.min(heat, NAMED_HEAT);
  const ice = (ICE_HEAT[0] + (ICE_HEAT[1] / 2) * cold) * cold;
  const melted = FUSION * Math.min(1, Math.max(0, heat - NAMED_HEAT));
  const top = boils ? WATER.boiling : DRIED;
  const warm = WATER.heat * Math.max(0, Math.min(heat, top) - NAMED_HEAT - 1);
  const boiled = boils ? WATER.boil * Math.min(1, Math.max(0, (heat - WATER.boiling) / 2)) : 0;
  return ice + melted + warm + boiled;
}

function tableOf(body: Planetesimal, rock: Rock, boils: boolean): number[] {
  const solidus = rock.tenth - (rock.crumbles - rock.tenth) / 3;
  return Array.from({ length: TABLE_TOP + 1 }, (_, heat) => {
    const melt = heat > solidus ? meltOf(heat, rock) : 0;
    return (
      body.silicate * (rock.heat * heat + rock.latent * melt) +
      body.iron * rock.ironHeat * heat +
      body.ice * waterHeld(heat, boils)
    );
  });
}

function heatOf(table: number[], held: number): number {
  let low = 0;
  let high = TABLE_TOP;
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if (table[middle] <= held) {
      low = middle;
    } else {
      high = middle;
    }
  }
  const span = table[high] - table[low];
  return low + (span > 0 ? Math.min(1, Math.max(0, (held - table[low]) / span)) : 0);
}

function heldAt(table: number[], heat: number): number {
  const low = Math.min(TABLE_TOP - 1, Math.max(0, Math.floor(heat)));
  return table[low] + (heat - low) * (table[low + 1] - table[low]);
}

function capacityAt(table: number[], heat: number): number {
  const low = Math.min(TABLE_TOP - 1, Math.max(0, Math.floor(heat)));
  return Math.max(1, table[low + 1] - table[low]);
}

export function baked(body: Planetesimal, rock: Rock = ROCK, baking: Baking = BAKING): Baked {
  const { cells, step, span, round, boils } = baking;
  const table = tableOf(body, rock, boils);
  const dense = 1 / ((body.silicate + body.iron) / rock.dense + body.ice / ICE_DENSE);
  const edges = Array.from(
    { length: cells + 1 },
    (_, cell) => body.radius * (1 - (1 - cell / cells) ** 2),
  );
  const centres = edges.slice(1).map((outer, cell) => (outer + edges[cell]) / 2);
  const volumes = centres.map(
    (_, cell) => (edges[cell + 1] ** round - edges[cell] ** round) / round,
  );
  const faces = edges.slice(1, -1).map((edge) => edge ** (round - 1));
  const gaps = centres.slice(1).map((centre, cell) => centre - centres[cell]);
  const outer = body.radius ** (round - 1) / (body.radius - centres[cells - 1]);
  const born = Math.max(body.born, ALUMINIUM.begins);
  const heats = centres.map(() => body.surface);
  const held = heats.map((heat) => heldAt(table, heat));
  const peaks = [...heats];
  const diagonal = new Array<number>(cells);
  const right = new Array<number>(cells);
  const links = new Array<number>(cells - 1);
  const sweep = new Array<number>(cells);
  const carried = new Array<number>(cells);
  for (let index = 0; index * step < span; index++) {
    const power =
      (body.silicate * ALUMINIUM.heat * aliveAt(born + (index + 0.5) * step)) / ALUMINIUM.life;
    const conduct = heats.map((heat) => (meltOf(heat, rock) > 0.4 ? rock.stirred : rock.conduct));
    for (let cell = 0; cell < cells - 1; cell++) {
      const face = (2 * conduct[cell] * conduct[cell + 1]) / (conduct[cell] + conduct[cell + 1]);
      links[cell] = (face * faces[cell]) / gaps[cell];
    }
    const capacities = heats.map((heat) => capacityAt(table, heat));
    for (let cell = 0; cell < cells; cell++) {
      const mass = (dense * volumes[cell] * capacities[cell]) / step;
      diagonal[cell] =
        mass + (cell > 0 ? links[cell - 1] : 0) + (cell < cells - 1 ? links[cell] : 0);
      right[cell] = mass * heats[cell] + dense * volumes[cell] * power;
    }
    diagonal[cells - 1] += conduct[cells - 1] * outer;
    right[cells - 1] += conduct[cells - 1] * outer * body.surface;
    sweep[0] = cells > 1 ? -links[0] / diagonal[0] : 0;
    carried[0] = right[0] / diagonal[0];
    for (let cell = 1; cell < cells; cell++) {
      const under = diagonal[cell] + links[cell - 1] * sweep[cell - 1];
      sweep[cell] = cell < cells - 1 ? -links[cell] / under : 0;
      carried[cell] = (right[cell] + links[cell - 1] * carried[cell - 1]) / under;
    }
    let solved = carried[cells - 1];
    for (let cell = cells - 1; cell >= 0; cell--) {
      solved = cell === cells - 1 ? solved : carried[cell] - sweep[cell] * solved;
      held[cell] += (solved - heats[cell]) * capacities[cell];
      heats[cell] = heatOf(table, held[cell]);
      peaks[cell] = Math.max(peaks[cell], heats[cell]);
    }
  }
  const whole = volumes.reduce((sum, volume) => sum + volume, 0);
  const reaches = [0, ...centres, body.radius];
  const tops = [peaks[0], ...peaks, body.surface];
  const within = (inner: number, outer: number) => (outer ** round - inner ** round) / round;
  const shareBelow = (line: number) => {
    let below = 0;
    for (let piece = 0; piece < reaches.length - 1; piece++) {
      const [inner, outer] = [reaches[piece], reaches[piece + 1]];
      const [hot, cold] = [tops[piece], tops[piece + 1]];
      if (hot < line && cold < line) {
        below += within(inner, outer);
      } else if (hot < line !== cold < line) {
        const cut = inner + ((line - hot) / (cold - hot)) * (outer - inner);
        below += hot < line ? within(inner, cut) : within(cut, outer);
      }
    }
    return below / whole;
  };
  const unboiled = (peak: number) => 1 - Math.min(1, Math.max(0, (peak - WATER.boiling) / 2));
  return {
    water: boils
      ? peaks.reduce((sum, peak, cell) => sum + unboiled(peak) * volumes[cell], 0) / whole
      : shareBelow(DRIED),
    dioxide: shareBelow(CARBONATE_GONE),
    monoxide: shareBelow(rock.tenth),
    organic:
      peaks.reduce(
        (sum, peak, cell) => sum + (organicKept(peak) / organicKept(body.surface)) * volumes[cell],
        0,
      ) / whole,
    crumbled: Math.max(0, 1 - shareBelow(rock.crumbles)),
    centre: peaks[0],
  };
}

export const KEPT_GRID = { share: 0.01, heat: 10 };
const keptBefore = new Map<string, number>();

function keptOnGrid(ice: number, rocky: number, surface: number, born: number, radius: number) {
  const key = `${ice} ${rocky} ${surface} ${born} ${radius}`;
  const known = keptBefore.get(key);
  if (known !== undefined) {
    return known;
  }
  const share = ice * KEPT_GRID.share;
  const silicate = (1 - share) * rocky * KEPT_GRID.share;
  const body = { silicate, iron: 1 - share - silicate, ice: share, radius, born, surface };
  const table = tableOf(body, ROCK, false);
  const given = silicate * ALUMINIUM.heat * aliveAt(Math.max(born, ALUMINIUM.begins));
  const kept =
    share <= 0 || given <= heldAt(table, DRIED) - heldAt(table, surface) ? 1 : baked(body).water;
  keptBefore.set(key, kept);
  return kept;
}

export function waterKept(stuff: Stuff, born: number, surface: number, radius: number): number {
  const whole = stuff.silicate + stuff.iron + stuff.ice;
  if (!(stuff.ice > 0 && whole > 0)) {
    return 1;
  }
  const [ice, rocky] = [stuff.ice / whole, stuff.silicate / (stuff.silicate + stuff.iron)].map(
    (share) => share / KEPT_GRID.share,
  );
  const [low, lean] = [Math.floor(ice), Math.floor(rocky)];
  const [up, rich] = [ice - low, rocky - lean];
  const around = Math.round(surface / KEPT_GRID.heat) * KEPT_GRID.heat;
  const at = (step: number, shift: number) =>
    keptOnGrid(low + step, lean + shift, around, born, radius);
  return (
    (1 - up) * ((1 - rich) * at(0, 0) + rich * at(0, 1)) +
    up * ((1 - rich) * at(1, 0) + rich * at(1, 1))
  );
}
