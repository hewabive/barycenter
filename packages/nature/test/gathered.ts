import type { GatheredPoint } from "../src/history.ts";

export function gatheredThen(points: GatheredPoint[], time: number): GatheredPoint | null {
  if (time < points[0].time) {
    return null;
  }
  const next = points.findIndex((point) => point.time > time);
  if (next < 0) {
    return points[points.length - 1];
  }
  const [from, to] = [points[next - 1], points[next]];
  const share = (time - from.time) / (to.time - from.time);
  const between = (key: Exclude<keyof GatheredPoint, "time">) =>
    from[key] + share * (to[key] - from[key]);
  return {
    time,
    orbit: between("orbit"),
    stretch: between("stretch"),
    solids: between("solids"),
    gas: between("gas"),
    water: between("water"),
  };
}
