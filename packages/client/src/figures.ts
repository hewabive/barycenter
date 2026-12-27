import {
  ASTRONOMICAL_UNIT,
  DAY,
  EARTH_MASS,
  GIGAYEAR,
  HOUR,
  JUPITER_MASS,
  SUN_MASS,
  YEAR,
} from "@barycenter/nature";

export const figure = (value: number, digits = 3): string => {
  if (value === 0) {
    return "0";
  }
  const size = Math.abs(value);
  if (size >= 1e5 || size < 1e-3) {
    return value.toExponential(digits - 1).replace("e+", "e");
  }
  return size >= 1000
    ? Math.round(value).toLocaleString("en-US")
    : String(Number(value.toPrecision(digits)));
};
const LARGE: [number, string][] = [
  [1e12, "trillion"],
  [1e9, "billion"],
  [1e6, "million"],
];
export const exposureTold = (daylights: number): string => {
  const more = daylights >= 1;
  const times = Number((more ? daylights : 1 / daylights).toPrecision(2));
  if (times < 1.5) {
    return "Exposure as in daylight";
  }
  const [unit, name] = LARGE.find(([size]) => times >= size) ?? [1, ""];
  const told = `${(times / unit).toLocaleString("en-US")} ${name}`.trim();
  return more ? `Exposure ${told} × daylight` : `Exposure 1/${told} of daylight`;
};
export const share = (value: number) => `${figure(100 * value)}%`;
export const counted = (count: number, unit: string, units = `${unit}s`) => {
  const told = figure(count);
  return `${told} ${told === "1" ? unit : units}`;
};
export const squeeze = (pascals: number) =>
  pascals >= 1e8
    ? `${figure(pascals / 1e9)} GPa`
    : pascals >= 1e5
      ? `${figure(pascals / 1e6)} MPa`
      : `${figure(pascals / 1e3)} kPa`;
export const power = (watts: number) =>
  watts >= 1e11
    ? `${figure(watts / 1e12)} TW`
    : watts >= 1e8
      ? `${figure(watts / 1e9)} GW`
      : `${figure(watts / 1e6)} MW`;
export const tesla = (value: number) =>
  value >= 1
    ? `${figure(value)} T`
    : value >= 1e-3
      ? `${figure(value * 1e3)} mT`
      : value >= 1e-6
        ? `${figure(value * 1e6)} µT`
        : `${figure(value * 1e9)} nT`;
export const span = (seconds: number) =>
  seconds >= 2 * YEAR
    ? counted(seconds / YEAR, "year")
    : seconds >= 3 * DAY
      ? counted(seconds / DAY, "day")
      : seconds >= HOUR / 10
        ? counted(seconds / HOUR, "hour")
        : counted(seconds, "second");
export const massesOf = (mass: number): string[] =>
  mass >= 0.07 * SUN_MASS
    ? [counted(mass / SUN_MASS, "sun")]
    : mass >= 30 * EARTH_MASS
      ? [counted(mass / EARTH_MASS, "earth"), counted(mass / JUPITER_MASS, "jupiter")]
      : [counted(mass / EARTH_MASS, "earth")];
export const massOf = (mass: number) => massesOf(mass).join(" · ");
export const nth = (count: number) =>
  `${count}${count % 10 === 1 && count !== 11 ? "st" : count % 10 === 2 && count !== 12 ? "nd" : count % 10 === 3 && count !== 13 ? "rd" : "th"}`;
export const lived = (seconds: number, digits = 3) =>
  seconds >= GIGAYEAR
    ? `${figure(seconds / GIGAYEAR, digits)} billion years`
    : seconds >= 1e6 * YEAR
      ? `${figure(seconds / (1e6 * YEAR), digits)} million years`
      : seconds >= 1e3 * YEAR
        ? `${figure(seconds / (1e3 * YEAR), digits)} thousand years`
        : counted(seconds / YEAR, "year");
export const degrees = (angle: number) => `${figure((angle * 180) / Math.PI)}°`;
export const latitude = (sine: number) => {
  const angle = Math.round((Math.asin(sine) * 180) / Math.PI);
  return `${Math.abs(angle)}°${angle < 0 ? "S" : angle > 0 ? "N" : ""}`;
};
export const fromStar = (cosine: number) => `${Math.round((Math.acos(cosine) * 180) / Math.PI)}°`;
export const spannedOf = (edges: number[], facing: boolean) => {
  const parts: string[] = [];
  for (let at = 0; at + 1 < edges.length; at += 2) {
    const [from, to] = [edges[at], edges[at + 1]];
    if (from <= -1 && to >= 1) {
      parts.push("all of it");
    } else if (facing) {
      parts.push(
        from <= -1
          ? `beyond ${fromStar(to)}`
          : to >= 1
            ? `within ${fromStar(from)}`
            : `${fromStar(to)} to ${fromStar(from)}`,
      );
    } else {
      parts.push(
        from <= -1
          ? `south of ${latitude(to)}`
          : to >= 1
            ? `north of ${latitude(from)}`
            : `from ${latitude(from)} to ${latitude(to)}`,
      );
    }
  }
  return parts.join(" and ");
};
export const percent = (part: number) =>
  part > 0 && part < 0.005 ? "<1" : String(Math.round(100 * part));
export const stretchOf = (low: number, high: number) =>
  percent(low) === percent(high) ? `${percent(high)}%` : `${percent(low)}–${percent(high)}%`;
export const lengthOf = (meters: number) =>
  meters >= 0.01 * ASTRONOMICAL_UNIT
    ? `${figure(meters / ASTRONOMICAL_UNIT)} AU`
    : `${figure(meters / 1000)} km`;
export const grainOf = (meters: number) =>
  meters >= 1000
    ? `${figure(meters / 1000)} km`
    : meters >= 1
      ? `${figure(meters)} m`
      : meters >= 1e-3
        ? `${figure(1000 * meters)} mm`
        : `${figure(1e6 * meters)} µm`;
