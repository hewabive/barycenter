import { rockHeatAt, WATER_DENSE_FROM, waterAdiabat, waterDense, waterHeld } from "./interior.ts";
import {
  BOLTZMANN,
  columnOf,
  DALTON,
  EARTH_GRAVITY,
  GRAVITY,
  gravityOf,
  type Load,
  molarOf,
  RADIATION,
  seenRadius,
  WEIGHT_LIST,
} from "./physics.ts";
import * as Real from "./real.ts";
import { bracketedRoot } from "./solve.ts";
import { bySlope, dryClimb, type Level, takenAt, wetLevel, windFrom } from "./swell.ts";
import { GASES, type Gas, type Limb, type Physics } from "./types.ts";
import { WATER_CRITICAL, waterBoiling } from "./vapor.ts";

const HUES = [2600, 3000, 3400, 4400, 5800, 7000];
export const LEVEL_SENT = 274;
const SENT = [LEVEL_SENT, 400, 600, 1000, 1600, 3000, 6000, 10000, 20000, 80000];
const PRESSED = [1e4, 3e4, 1e5, 3e5, 1e6, 3e6, 1e7, 2.7e7];
const GROUNDS = [
  [
    [373, 460, 519, 562, 583, 589, 589, 589],
    [453, 495, 544, 585, 605, 611, 611, 611],
    [478, 521, 567, 608, 629, 635, 636, 636],
    [517, 559, 600, 641, 664, 670, 671, 671],
    [561, 600, 635, 676, 697, 704, 706, 706],
    [639, 666, 691, 726, 752, 763, 767, 767],
    [747, 750, 785, 862, 921, 949, 959, 960],
    [825, 898, 1011, 1062, 1113, 1139, 1149, 1151],
    [1043, 1144, 1191, 1234, 1283, 1306, 1314, 1316],
    [1234, 1353, 1409, 1459, 1517, 1545, 1554, 1556],
  ],
  [
    [376, 466, 530, 586, 628, 645, 648, 648],
    [458, 502, 556, 611, 655, 674, 678, 678],
    [484, 529, 581, 639, 687, 707, 714, 714],
    [522, 567, 616, 678, 733, 761, 772, 772],
    [567, 609, 655, 721, 802, 856, 878, 879],
    [645, 677, 717, 827, 1009, 1084, 1112, 1116],
    [754, 770, 897, 1097, 1256, 1312, 1331, 1333],
    [838, 956, 1149, 1294, 1395, 1433, 1447, 1449],
    [1077, 1243, 1355, 1449, 1527, 1559, 1570, 1572],
    [1238, 1429, 1558, 1666, 1756, 1793, 1805, 1808],
  ],
  [
    [380, 479, 557, 639, 718, 754, 767, 767],
    [466, 517, 585, 672, 769, 825, 849, 849],
    [492, 545, 614, 712, 863, 958, 993, 996],
    [530, 585, 657, 785, 1013, 1119, 1158, 1163],
    [575, 630, 707, 880, 1133, 1245, 1281, 1286],
    [653, 706, 820, 1041, 1313, 1393, 1420, 1422],
    [767, 850, 1054, 1307, 1500, 1550, 1568, 1569],
    [879, 1059, 1296, 1520, 1629, 1665, 1679, 1679],
    [1154, 1390, 1578, 1697, 1774, 1802, 1813, 1813],
    [1660, 1797, 1893, 1982, 2042, 2066, 2075, 2075],
  ],
  [
    [386, 490, 588, 695, 865, 999, 1053, 1055],
    [481, 542, 623, 744, 979, 1131, 1194, 1203],
    [511, 572, 658, 809, 1070, 1234, 1295, 1303],
    [550, 617, 712, 894, 1157, 1331, 1386, 1393],
    [597, 667, 785, 994, 1282, 1429, 1477, 1482],
    [679, 762, 936, 1181, 1478, 1572, 1608, 1610],
    [810, 963, 1184, 1458, 1666, 1727, 1753, 1753],
    [965, 1159, 1407, 1664, 1791, 1839, 1860, 1860],
    [1229, 1465, 1715, 1858, 1945, 1986, 2003, 2003],
    [1821, 1969, 2077, 2177, 2245, 2281, 2296, 2296],
  ],
  [
    [404, 496, 614, 747, 960, 1156, 1245, 1254],
    [488, 564, 654, 805, 1036, 1246, 1328, 1334],
    [530, 598, 696, 866, 1110, 1327, 1402, 1407],
    [571, 646, 761, 947, 1205, 1419, 1489, 1493],
    [619, 703, 842, 1045, 1324, 1516, 1577, 1578],
    [705, 820, 998, 1231, 1520, 1658, 1705, 1705],
    [859, 1033, 1263, 1549, 1769, 1841, 1867, 1867],
    [1024, 1229, 1495, 1768, 1902, 1959, 1979, 1979],
    [1290, 1519, 1794, 1968, 2061, 2112, 2128, 2128],
    [1963, 2115, 2215, 2318, 2387, 2434, 2447, 2447],
  ],
  [
    [405, 492, 608, 758, 963, 1176, 1290, 1312],
    [493, 571, 668, 827, 1052, 1294, 1401, 1416],
    [530, 605, 712, 886, 1126, 1372, 1471, 1485],
    [572, 654, 777, 960, 1208, 1456, 1552, 1566],
    [618, 715, 863, 1064, 1339, 1562, 1644, 1654],
    [708, 840, 1025, 1264, 1567, 1720, 1782, 1787],
    [869, 1045, 1277, 1575, 1815, 1899, 1944, 1944],
    [1034, 1237, 1502, 1785, 1949, 2019, 2057, 2057],
    [1300, 1517, 1772, 2003, 2115, 2177, 2212, 2212],
    [2035, 2212, 2297, 2386, 2460, 2516, 2550, 2550],
  ],
];
const HIDDEN = [11.065, 1.743, 0.0537];
const HIDDEN_AT = 1e7;
const HIDDEN_HEAT = [1155, 4.753];
const DEEPEST = 8.13e7;
const THIN_POWER = 0.3;
const NARROWED = 770;
const FOREIGN = 0.19;
const DILUTED = 0.13;
const REACHED = [5e5, 1.1];
const TURNS = 40;
const REACH_TURNS = 8;
const SWELL_CLOSE = 1e-6;
const SWELL_REACH = 7;
const STRIDE = 0.2;
const CLOSE = 1e-6;
const LIMB = 1e4;
const TWO_ATOMS = 3.5;
const LIMB_LEVELS = 64;
const LIMB_TURNS = 24;
const WATER = GASES.indexOf("water");
const WAVE_HEAT = 1.4387769;
const VIBRATIONS: Record<Gas, [still: number, waves: number[]]> = {
  hydrogen: [3.5, [4158.5]],
  helium: [2.5, []],
  methane: [4, [2917, 1534, 1534, 3019, 3019, 3019, 1306, 1306, 1306]],
  ammonia: [4, [3337, 950, 3444, 3444, 1627, 1627]],
  water: [4, [3657, 1595, 3756]],
  nitrogen: [3.5, [2329.9]],
  oxygen: [3.5, [1556.2]],
  "carbon dioxide": [3.5, [667, 667, 1333, 2349]],
};
const HELD = GASES.map((gas) => VIBRATIONS[gas]);

const LOG_SENT = SENT.map(Real.log);
const LOG_PRESSED = PRESSED.map(Real.log);
const LOG_GROUNDS = GROUNDS.map((star) => star.map((row) => row.map(Real.log)));

function seatOf(nodes: number[], value: number): number {
  let seat = 0;
  while (seat < nodes.length - 2 && nodes[seat + 1] <= value) {
    seat += 1;
  }
  return seat;
}

function gridded(star: number[][], sent: number, pressed: number): number {
  const row = seatOf(LOG_SENT, sent);
  const column = seatOf(LOG_PRESSED, pressed);
  const along = (sent - LOG_SENT[row]) / (LOG_SENT[row + 1] - LOG_SENT[row]);
  const down = Math.min(
    1,
    (pressed - LOG_PRESSED[column]) / (LOG_PRESSED[column + 1] - LOG_PRESSED[column]),
  );
  const at = (side: number) =>
    star[side][column] + (star[side][column + 1] - star[side][column]) * down;
  return at(row) + (at(row + 1) - at(row)) * along;
}

function thickGround(sent: number, pressed: number, hue: number): number {
  const light = Math.min(sent, LOG_SENT[LOG_SENT.length - 1]);
  const star = Math.max(HUES[0], hue);
  const held = Math.min(HUES[HUES.length - 1], star);
  const seat = seatOf(HUES, held);
  const share = (held - HUES[seat]) / (HUES[seat + 1] - HUES[seat]);
  const near = gridded(LOG_GROUNDS[seat], light, pressed);
  const found = near + (gridded(LOG_GROUNDS[seat + 1], light, pressed) - near) * share;
  if (sent <= light && hue >= star) {
    return Real.exp(found);
  }
  const bare = (sent - Real.log(RADIATION)) / 4;
  const black = (light - Real.log(RADIATION)) / 4;
  const part = (found - black) / (Real.log(star) - black);
  return Real.exp(bare + part * Math.max(0, Real.log(hue) - bare));
}

export interface Company {
  weight: number;
  moles: number;
}

export const ALONE: Company = { weight: 0, moles: 0 };

export function companyOf(parts: number[]): Company {
  let weight = 0;
  let moles = 0;
  for (let index = 0; index < parts.length; index++) {
    if (index !== WATER) {
      weight += parts[index];
      moles += parts[index] / WEIGHT_LIST[index];
    }
  }
  return { weight, moles };
}

function widenedAs(steam: number, { weight, moles }: Company): number {
  const own = steam / WEIGHT_LIST[WATER];
  const widening = (steam + weight) * (FOREIGN + ((1 - FOREIGN) * own) / (own + moles));
  return Math.sqrt(steam * widening);
}

export function narrowOf(press: number): number {
  return press < PRESSED[0] ? (1 + NARROWED / PRESSED[0]) / (1 + NARROWED / press) : 1;
}

export function litGround(
  sent: number,
  steam: number,
  pull: number,
  hue: number,
  company = ALONE,
): number {
  if (!(sent > 0)) {
    return 0;
  }
  const bare = Real.pow(sent / RADIATION, 0.25);
  const column = (steam * EARTH_GRAVITY) / pull;
  if (!(column > 0)) {
    return bare;
  }
  const light = Real.log(sent);
  const heldAt = (pressed: number) =>
    Real.pow(Math.max(bare, thickGround(light, pressed, hue)) / bare, 4) - 1;
  const laid = Math.max(steam, (PRESSED[0] * pull) / EARTH_GRAVITY);
  const read = Math.max(PRESSED[0], (widenedAs(laid, company) * EARTH_GRAVITY) / pull);
  const over = heldAt(Real.log(read));
  const lift = Real.pow(1 + over, 0.25) - 1;
  const held = over * Real.pow(laid / (laid + company.weight), DILUTED * lift);
  if (column >= PRESSED[0]) {
    return bare * Real.pow(1 + held, 0.25);
  }
  const least = heldAt(LOG_PRESSED[0]);
  const next = heldAt(LOG_PRESSED[1]);
  const power =
    next > least && least > 0
      ? Real.log(next / least) / (LOG_PRESSED[1] - LOG_PRESSED[0])
      : THIN_POWER;
  const thinned = Real.pow(column / PRESSED[0], Math.max(THIN_POWER, power));
  const narrowed = narrowOf(steam + company.weight) / narrowOf(laid + company.weight);
  return bare * Real.pow(1 + held * thinned * narrowed, 0.25);
}

let rowsClimbed: number[][][] | null = null;

const meanBetween = (one: number, other: number) =>
  Math.abs(other / one - 1) < CLOSE ? one : (other - one) / Real.log(other / one);

function climbedRows(): number[][][] {
  rowsClimbed ??= GROUNDS.map((star) =>
    star.map((row) => {
      let climb = 0;
      return row.map((ground, column) => {
        climb +=
          column === 0
            ? 0
            : meanBetween(row[column - 1], ground) *
              (LOG_PRESSED[column] - LOG_PRESSED[column - 1]);
        return climb;
      });
    }),
  );
  return rowsClimbed;
}

function climbedBy(
  steam: number,
  pull: number,
  hue: number,
  company: Company,
): (light: number) => number {
  const lifted = EARTH_GRAVITY / pull;
  const most = LOG_PRESSED[LOG_PRESSED.length - 1];
  const foot = Real.log(wetLevel(pull).vapor * lifted);
  const top = Math.max(foot, Math.min(most, Real.log(widenedAs(steam, company) * lifted)));
  const brim = Math.min(top, Math.max(foot, LOG_PRESSED[0]));
  const held = Math.min(HUES[HUES.length - 1], Math.max(HUES[0], hue));
  const seat = seatOf(HUES, held);
  const share = (held - HUES[seat]) / (HUES[seat + 1] - HUES[seat]);
  const rows = climbedRows();
  const own = steam / WEIGHT_LIST[WATER];
  const lightness =
    (WEIGHT_LIST[WATER] * (own + company.moles)) / Math.max(steam + company.weight, 1e-12);
  const gas = (BOLTZMANN / (WEIGHT_LIST[WATER] * DALTON)) * lightness;
  return (light) => {
    const bare = Math.sqrt(Math.sqrt(Real.exp(light) / RADIATION));
    const warm = Math.max(bare, thickGround(light, LOG_PRESSED[0], hue));
    let climb = meanBetween(bare, warm) * (brim - foot);
    if (top > LOG_PRESSED[0]) {
      const row = Math.min(light, LOG_SENT[LOG_SENT.length - 1]);
      const near = gridded(rows[seat], row, top);
      climb += near + (gridded(rows[seat + 1], row, top) - near) * share;
    }
    return Math.max(0, gas * climb);
  };
}

interface Balanced {
  level: Level;
  wetted: { least: number; along: number } | null;
}

function balancedAt(
  lit: number,
  part: number,
  steam: number,
  pull: number,
  well: number,
  climbed: (light: number) => number,
): Balanced {
  const hotAt = (light: number): Level => ({
    sent: Real.exp(light),
    climb: climbed(light),
    pull,
    well,
  });
  const solved = (low: number, high: number, start: number, levelAt: (at: number) => Level) => {
    const root = bracketedRoot(
      (at) => Real.log(lit / takenAt(levelAt(at))),
      low,
      high,
      SWELL_CLOSE,
      null,
      { start, step: bySlope(-1) },
    );
    return levelAt(root.value);
  };
  const hotBetween = (low: number) => {
    const most = Real.log(lit);
    return solved(low, most, most, hotAt);
  };
  if (part >= 1) {
    const dry = dryClimb(steam, pull);
    const wet: Level = { sent: lit, climb: dry, pull, well };
    const { sent } = wetLevel(pull);
    const least = lit / part / (takenAt({ ...wet, sent }) / sent);
    const edge = hotAt(Real.log(least));
    if (takenAt(edge) >= lit) {
      if (!(edge.climb > dry)) {
        return { level: edge, wetted: { least, along: 0 } };
      }
      const level = solved(0, 1, 0.5, (along) => ({
        ...edge,
        climb: dry + (edge.climb - dry) * along,
      }));
      const along = (level.climb - dry) / (edge.climb - dry);
      return { level, wetted: { least, along } };
    }
    return { level: hotBetween(Real.log(least)), wetted: null };
  }
  return { level: hotBetween(Real.log(lit) - SWELL_REACH), wetted: null };
}

export interface Swollen extends Level {
  ground: number;
}

export function swollenSteam(
  lit: number,
  part: number,
  steam: number,
  pull: number,
  well: number,
  hue: number,
  company = ALONE,
): Swollen {
  const groundAt = (sent: number) => litGround(sent, steam, pull, hue, company);
  if (!(lit > 0) || !(steam > 0)) {
    return { sent: lit, climb: 0, pull, well, ground: groundAt(lit) };
  }
  const climbed = climbedBy(steam, pull, hue, company);
  const { level, wetted } = balancedAt(lit, part, steam, pull, well, climbed);
  if (wetted === null) {
    return { ...level, ground: groundAt(level.sent) };
  }
  const hot = groundAt(wetted.least);
  const cool = Math.min(waterBoiling(Math.max(steam, 1)), hot);
  return { ...level, ground: cool + (hot - cool) * wetted.along };
}

export function steamWind(
  lit: number,
  part: number,
  steam: number,
  pull: number,
  well: number,
  hue: number,
): number {
  if (!(lit > 0) || !(steam > 0)) {
    return 0;
  }
  const climbed = climbedBy(steam, pull, hue, ALONE);
  const climb = Math.max(climbed(Real.log(lit)), dryClimb(steam, pull));
  return windFrom({ sent: lit, climb, pull, well }, lit) > 0
    ? windFrom(balancedAt(lit, part, steam, pull, well, climbed).level, lit)
    : 0;
}

export function reachedUnder(steam: number, pull: number): number {
  const [half, steep] = REACHED;
  return 1 / (1 + Real.pow((steam * EARTH_GRAVITY) / pull / half, steep));
}

export interface Floor {
  store: number;
  under: (store: number, press: number, wet: number) => number;
}

export interface Beneath {
  rock: number;
  under?: number;
  own: number;
  still: number;
  stir: number;
  lid: number;
  crown?: Crown;
  crust?: Crusted;
  least?: Floor;
}

export interface Crusted {
  gives: (ground: number) => number;
}

export interface Crown {
  heat: number;
  leads: number;
}

export interface Lag {
  ground: number;
  span: number;
  limit: number;
  mass: number;
}

interface Hiding {
  depth: number;
  shown: number;
}

function hidingOf(column: number): Hiding {
  const [base, slope, bend] = HIDDEN;
  const log = Real.log(column / HIDDEN_AT);
  const bent = Math.max(log, (1 - slope) / (2 * bend));
  return {
    depth: Real.exp(base + slope * bent + bend * bent * bent + log - bent),
    shown: -Real.expm1(log - bent),
  };
}

function heldIn(lit: number, flow: number, column: number): number {
  const [middle, steep] = HIDDEN_HEAT;
  const { depth, shown } = hidingOf(column);
  const most = (0.75 * flow * depth) / RADIATION;
  const cold = Real.pow(lit, 4) + (shown * flow) / RADIATION;
  const least = Real.pow(cold, 0.25);
  let heat = Math.min(
    Real.pow(cold + most, 0.25),
    least + Real.pow(most * Real.pow(middle, steep), 1 / (4 + steep)),
  );
  for (let turn = 0; turn < TURNS; turn++) {
    const thin = Real.pow(heat / middle, steep);
    const over = Real.pow(heat, 4) - cold;
    const miss = over * (1 + thin) - most;
    const moved = miss / (4 * Real.pow(heat, 3) * (1 + thin) + (over * steep * thin) / heat);
    heat -= moved;
    if (Math.abs(moved) <= CLOSE * heat) {
      break;
    }
  }
  return Math.max(least, heat);
}

export function heatedGround(lit: number, flow: number, steam: number, pull: number): number {
  if (!(flow > 0)) {
    return lit;
  }
  const column = (steam * EARTH_GRAVITY) / pull;
  const held = heldIn(lit, flow, column);
  if (column <= DEEPEST) {
    return held;
  }
  const top = heldIn(lit, flow, DEEPEST);
  return Math.min(held, waterAdiabat((DEEPEST * pull) / EARTH_GRAVITY, top, steam));
}

function letOut(lit: number, ground: number, column: number): number {
  const [middle, steep] = HIDDEN_HEAT;
  const { depth, shown } = hidingOf(column);
  const held = (0.75 * depth) / (1 + Real.pow(ground / middle, steep)) + shown;
  return (RADIATION * (Real.pow(ground, 4) - Real.pow(lit, 4))) / held;
}

export function letThrough(lit: number, ground: number, steam: number, pull: number): number {
  const column = (steam * EARTH_GRAVITY) / pull;
  const still = letOut(lit, ground, column);
  if (column <= DEEPEST) {
    return still;
  }
  const above = waterAdiabat(steam, ground, (DEEPEST * pull) / EARTH_GRAVITY);
  return Math.max(still, letOut(lit, above, DEEPEST));
}

export function hotUnder({ rock, under }: Pick<Beneath, "rock" | "under">, air: number): number {
  return under ?? rockHeatAt(rock, air);
}

export function passedAt(beneath: Beneath, rock: number, ground: number): number {
  const { own, still, stir, lid, crown } = beneath;
  if (crown !== undefined) {
    return own + crown.leads * (crown.heat - ground) + (beneath.crust?.gives(ground) ?? 0);
  }
  const drop = Math.max(0, rock - ground);
  const led = still * drop;
  return own + Math.max(led, Math.min(stir * Real.pow(drop, 4 / 3), lid));
}

export function deepGround(
  lit: number,
  beneath: Beneath,
  steam: number,
  pull: number,
  load: Load = { press: steam, wet: steam },
): number {
  const floor = beneath.least;
  const least = floor === undefined ? 0 : floor.under(floor.store, load.press, load.wet);
  return Math.max(least, heldGround(lit, beneath, steam, pull, load.press));
}

function heldGround(
  lit: number,
  beneath: Beneath,
  steam: number,
  pull: number,
  air: number,
): number {
  const rock = hotUnder(beneath, air);
  const least = heatedGround(lit, beneath.own, steam, pull);
  const cooled = least > (beneath.crown?.heat ?? rock);
  if (lit >= rock || (least >= rock && !cooled)) {
    return Math.max(lit, rock);
  }
  const overAt = (ground: number) =>
    heatedGround(lit, passedAt(beneath, rock, ground), steam, pull) - ground;
  let low = cooled ? lit : least;
  let high = cooled ? Math.min(least, rock) : rock;
  let over = overAt(low);
  let under = beneath.crown === undefined ? least - rock : overAt(high);
  if (under >= 0) {
    return high;
  }
  let side = 0;
  for (let turn = 0; turn < TURNS && high - low > CLOSE * high; turn++) {
    const middle = (low * under - high * over) / (under - over);
    const off = overAt(middle);
    if (off === 0) {
      return middle;
    }
    if (off > 0) {
      low = middle;
      over = off;
      under = side < 0 ? under / 2 : under;
      side = -1;
    } else {
      high = middle;
      under = off;
      over = side > 0 ? over / 2 : over;
      side = 1;
    }
  }
  return low;
}

export function footOf(steam: number, kelvin: number, at = 0): number {
  return waterAdiabat(Math.max(at, WATER_DENSE_FROM), kelvin, Math.max(steam, WATER_DENSE_FROM));
}

export function seaFoot(steam: number, sea: number): number {
  return footOf(steam, sea, WATER_CRITICAL[1]);
}

export function condensedFoot(steam: number): number {
  const [critical, pressure] = WATER_CRITICAL;
  return footOf(steam, critical, pressure);
}

export function owedBy(steam: number, ground: number, pull: number): number {
  return (waterHeld(steam, ground) - waterHeld(steam, condensedFoot(steam))) / pull;
}

interface Reached {
  ground: number;
  left: number;
}

function heldAt(from: number, to: number, part: number, held: (ground: number) => number): number {
  const least = held(from);
  const wanted = part * (held(to) - least);
  let low = from;
  let high = to;
  let under = -wanted;
  let over = held(to) - least - wanted;
  for (let turn = 0; turn < REACH_TURNS && Math.abs(high - low) > CLOSE * low; turn++) {
    const middle = low - (under * (high - low)) / (over - under);
    const off = held(middle) - least - wanted;
    if (off === 0) {
      return middle;
    }
    if (off < 0 === under < 0) {
      low = middle;
      under = off;
    } else {
      high = middle;
      over = off;
    }
  }
  return low - (under * (high - low)) / (over - under);
}

export function soakedBy(
  steam: number,
  pull: number,
  from: number,
  to: number,
  given: number,
): number {
  const held = (sea: number) => waterHeld(steam, seaFoot(steam, sea)) / pull;
  const part = given / (held(to) - held(from));
  if (part >= 1) {
    return to;
  }
  return part > 0 ? heldAt(from, to, part, held) : from;
}

function approached(
  from: number,
  to: number,
  span: number,
  held: (ground: number) => number,
  gain: (ground: number) => number,
): Reached {
  const sense = Math.sign(to - from);
  let ground = from;
  let goal = to;
  let left = span;
  let pace = sense * gain(ground);
  let stored = held(ground);
  while (pace > 0 && Math.abs(goal - ground) > CLOSE * goal) {
    const stride = Math.min(Math.abs(goal - ground) / 2, STRIDE * ground);
    const next = ground + sense * stride;
    const then = sense * gain(next);
    if (!(then > 0)) {
      goal = next;
      continue;
    }
    const after = held(next);
    const taken = Math.abs(after - stored);
    const bend = then / pace - 1;
    const steady = Math.abs(bend) < CLOSE;
    const time = (taken / pace) * (steady ? 1 : Real.log1p(bend) / bend);
    if (time >= left) {
      if (!(taken > 0)) {
        return { ground, left: 0 };
      }
      const run = (left * pace) / taken;
      const part = steady ? run : Real.expm1(run * bend) / bend;
      return { ground: heldAt(ground, next, part, held), left: 0 };
    }
    left -= time;
    ground = next;
    pace = then;
    stored = after;
  }
  return { ground: pace > 0 ? goal : ground, left };
}

export function warmedGround(
  lit: number,
  beneath: Beneath,
  steam: number,
  pull: number,
  lag: Lag,
  spare: number,
  load: Load = { press: steam, wet: steam },
): number {
  const { ground, span, mass } = lag;
  const end = deepGround(lit, beneath, steam, pull, load);
  if (!(steam > 0) || Math.abs(end - ground) <= CLOSE * end) {
    return end;
  }
  const rock = hotUnder(beneath, load.press);
  const through = (at: number) => Math.max(letThrough(lit, at, steam, pull), -spare);
  const under = (at: number) => passedAt(beneath, rock, at) - through(at);
  const over = beneath.crown === undefined ? (at: number) => -through(at) : under;
  const held = (at: number) => (waterHeld(steam, at) / steam) * mass;
  const first = ground < rock || (ground === rock && end < rock) ? under : over;
  const goal = spare < 0 && first(ground) < 0 ? Math.min(end, condensedFoot(steam)) : end;
  if ((ground - rock) * (goal - rock) >= 0) {
    return approached(ground, goal, span, held, first).ground;
  }
  const reached = approached(ground, rock, span, held, first);
  return reached.ground === rock
    ? approached(rock, goal, reached.left, held, ground < rock ? over : under).ground
    : reached.ground;
}

export interface Veil {
  mass: number;
  radius: number;
  air: number;
  gases: number[];
  heat: number;
  sent: number;
  hue: number;
  boiled: boolean;
  beneath: Beneath;
  lag?: Lag;
}

export interface Rung {
  pressure: number;
  heat: number;
  swell: number;
  dense: boolean;
}

export function heatHeld(gases: number[], heat: number): number {
  let held = 0;
  let moles = 0;
  for (let index = 0; index < gases.length; index++) {
    const part = gases[index] / WEIGHT_LIST[index];
    if (part > 0) {
      const [still, waves] = HELD[index];
      let each = still;
      for (const wave of waves) {
        const step = (WAVE_HEAT * wave) / heat;
        each += (Real.pow(step, 2) * Real.exp(-step)) / Real.pow(Real.expm1(-step), 2);
      }
      held += part * each;
      moles += part;
    }
  }
  return held / moles;
}

function driedOf(gases: number[], heat: number, step: number): number[] {
  const dry = gases.map((share, index) => (index === WATER ? 0 : share));
  if (!dry.some((share) => share > 0)) {
    return [];
  }
  const cooled = (from: number, span: number) => {
    const middle = from * Real.exp(-span / (2 * heatHeld(dry, from)));
    return from * Real.exp(-span / heatHeld(dry, middle));
  };
  let at = cooled(heat, step / 2);
  return Array.from({ length: LIMB_LEVELS }, () => {
    const share = Real.pow(at / heat, 4);
    at = cooled(at, step);
    return share;
  });
}

export function rungsOf(veil: Veil): Rung[] {
  const { mass, radius, air, gases, heat, sent, hue, beneath, lag } = veil;
  const wet = gases[WATER] ?? 0;
  const pull = (GRAVITY * mass) / Real.pow(radius, 2);
  const company = companyOf(gases);
  const flow = passedAt(beneath, hotUnder(beneath, air), heat);
  const litAt = (pressure: number) => {
    const beside = { weight: company.weight * pressure, moles: company.moles * pressure };
    return litGround(sent, wet * pressure, pull, hue, beside);
  };
  const steamAt = (pressure: number) => {
    const steam = wet * pressure;
    const lit = litAt(pressure);
    const end = heatedGround(lit, flow, steam, pull);
    if (lag === undefined || !(steam > 0)) {
      return end;
    }
    const held = (at: number) => waterHeld(steam, at) / pull;
    const gain = (at: number) => flow - letThrough(lit, at, steam, pull);
    return approached(footOf(steam, lag.ground, wet * air), end, lag.span, held, gain).ground;
  };
  const spare = Real.pow(heat, 4) - Real.pow(steamAt(air), 4);
  const most = lag !== undefined && heat < litAt(air) ? Number.POSITIVE_INFINITY : heat;
  let dry = 0;
  for (let index = 0; index < gases.length; index++) {
    dry += index === WATER ? 0 : (gases[index] * BOLTZMANN) / (WEIGHT_LIST[index] * DALTON);
  }
  const vapor = BOLTZMANN / (WEIGHT_LIST[WATER] * DALTON);
  const step = Real.log(air / LIMB) / LIMB_LEVELS;
  const dried = driedOf(gases, heat, step);
  return Array.from({ length: LIMB_LEVELS }, (_, level) => {
    const pressure = air * Real.exp(-(level + 0.5) * step);
    const spared = (spare * wet * pressure) / air + spare * (1 - wet) * (dried[level] ?? 0);
    const laid = Real.pow(Math.max(0, Real.pow(steamAt(pressure), 4) + spared), 0.25);
    const warm = Math.min(most, laid);
    const dense = pressure >= WATER_DENSE_FROM;
    const thick = dense ? pressure / waterDense(pressure, warm) : vapor * warm;
    return { pressure, heat: warm, swell: wet * thick + dry * warm, dense };
  });
}

function climbed(rungs: Rung[], from: number, step: number, below: number, radius: number) {
  let inverse = 1 / radius;
  let mass = below;
  for (let level = Math.floor(from); level < rungs.length; level++) {
    const { pressure, heat, swell, dense } = rungs[level];
    const span = step * Math.min(1, level + 1 - from);
    const held = GRAVITY * mass;
    const next = inverse - (swell * span) / held;
    if (next <= 0 || (!dense && next * held <= 2 * swell)) {
      const edge = dense ? Number.POSITIVE_INFINITY : held / (2 * swell);
      return { mass: dense ? Number.POSITIVE_INFINITY : mass, radius: edge, heat };
    }
    mass += (4 * Math.PI * pressure * span) / (held * Real.pow((inverse + next) / 2, 4));
    inverse = next;
  }
  return { mass, radius: 1 / inverse, heat: rungs[rungs.length - 1].heat };
}

export interface UpperAir {
  radius: number;
  pressure: number;
  lift: number;
  scale: number;
}

export function upperAirOf(physics: Physics): UpperAir {
  const { mass, air, gases, heat, limb, radiant } = physics;
  const warm = limb?.heat ?? heat;
  const cool = Math.min(warm, radiant ?? warm);
  const radius = seenRadius(physics);
  const foot = limb?.radius ?? radius;
  const swell = BOLTZMANN / (molarOf(gases) * DALTON * gravityOf(mass, foot));
  return {
    radius,
    pressure: (limb === undefined ? air : LIMB) * Real.pow(cool / warm, TWO_ATOMS),
    lift: TWO_ATOMS * swell * (warm - cool) + foot - radius,
    scale: swell * cool,
  };
}

export function limbOf(veil: Veil): Limb | null {
  const { mass, radius, air, gases } = veil;
  if (!(air > LIMB)) {
    return null;
  }
  const rungs = rungsOf(veil);
  const step = Real.log(air / LIMB) / LIMB_LEVELS;
  const below = mass * (1 - air / columnOf(mass, radius));
  let deep = 0;
  let shallow = LIMB_LEVELS;
  let found = climbed(rungs, deep, step, below, radius);
  for (let turn = 0; turn < LIMB_TURNS && found.mass !== mass; turn++) {
    const middle = (deep + shallow) / 2;
    found = climbed(rungs, middle, step, below, radius);
    if (found.mass > mass) {
      deep = middle;
    } else {
      shallow = middle;
    }
  }
  const boiled = veil.boiled && (gases[WATER] ?? 0) * air > LIMB;
  return { radius: found.radius, heat: found.heat, boiled };
}
