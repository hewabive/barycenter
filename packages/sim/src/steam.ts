import { rockHeatAt, waterAdiabat } from "./interior.ts";
import { EARTH_GRAVITY, RADIATION } from "./physics.ts";

const HUES = [2600, 3000, 3400, 4400, 5800, 7000];
const SENT = [274, 400, 600, 1000, 1600, 3000, 6000, 10000, 20000, 80000];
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
const TURNS = 40;
const CLOSE = 1e-6;

const LOG_SENT = SENT.map(Math.log);
const LOG_PRESSED = PRESSED.map(Math.log);
const LOG_GROUNDS = GROUNDS.map((star) => star.map((row) => row.map(Math.log)));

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
  const held = Math.max(HUES[0], Math.min(HUES[HUES.length - 1], hue));
  const seat = seatOf(HUES, held);
  const share = (held - HUES[seat]) / (HUES[seat + 1] - HUES[seat]);
  const near = gridded(LOG_GROUNDS[seat], sent, pressed);
  return Math.exp(near + (gridded(LOG_GROUNDS[seat + 1], sent, pressed) - near) * share);
}

export function litGround(sent: number, steam: number, pull: number, hue: number): number {
  const bare = (sent / RADIATION) ** 0.25;
  const column = (steam * EARTH_GRAVITY) / pull;
  if (!(column > 0)) {
    return bare;
  }
  const light = Math.log(sent);
  if (column >= PRESSED[0]) {
    return Math.max(bare, thickGround(light, Math.log(column), hue));
  }
  const heldAt = (node: number) =>
    (Math.max(bare, thickGround(light, LOG_PRESSED[node], hue)) / bare) ** 4 - 1;
  const least = heldAt(0);
  const next = heldAt(1);
  const power = least > 0 ? Math.log(next / least) / (LOG_PRESSED[1] - LOG_PRESSED[0]) : 1;
  return bare * (1 + least * (column / PRESSED[0]) ** power) ** 0.25;
}

export interface Beneath {
  rock: number;
  own: number;
  still: number;
  stir: number;
  lid: number;
}

function heldIn(lit: number, flow: number, column: number): number {
  const [base, slope, bend] = HIDDEN;
  const [middle, steep] = HIDDEN_HEAT;
  const log = Math.log(column / HIDDEN_AT);
  const bent = Math.max(log, (1 - slope) / (2 * bend));
  const depth = Math.exp(base + slope * bent + bend * bent * bent + log - bent);
  const most = (0.75 * flow * depth) / RADIATION;
  const cold = lit ** 4 + (-Math.expm1(log - bent) * flow) / RADIATION;
  const least = cold ** 0.25;
  let heat = Math.min((cold + most) ** 0.25, least + (most * middle ** steep) ** (1 / (4 + steep)));
  for (let turn = 0; turn < TURNS; turn++) {
    const thin = (heat / middle) ** steep;
    const over = heat ** 4 - cold;
    const miss = over * (1 + thin) - most;
    const moved = miss / (4 * heat ** 3 * (1 + thin) + (over * steep * thin) / heat);
    heat -= moved;
    if (Math.abs(moved) <= CLOSE * heat) {
      break;
    }
  }
  return Math.max(least, heat);
}

function heatedGround(lit: number, flow: number, steam: number, pull: number): number {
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

export function passedAt({ own, still, stir, lid }: Beneath, rock: number, ground: number): number {
  const drop = Math.max(0, rock - ground);
  const led = still * drop;
  return own + Math.max(led, Math.min(stir * drop ** (4 / 3), lid));
}

export function deepGround(lit: number, beneath: Beneath, steam: number, pull: number): number {
  const rock = rockHeatAt(beneath.rock, steam);
  const least = heatedGround(lit, beneath.own, steam, pull);
  if (lit >= rock || least >= rock) {
    return Math.max(lit, rock);
  }
  const overAt = (ground: number) =>
    heatedGround(lit, passedAt(beneath, rock, ground), steam, pull) - ground;
  let low = least;
  let high = rock;
  let over = overAt(low);
  let under = least - rock;
  let side = 0;
  for (let turn = 0; turn < TURNS && high - low > CLOSE * high; turn++) {
    const middle = (low * under - high * over) / (under - over);
    const off = overAt(middle);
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
