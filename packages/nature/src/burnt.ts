import { BALL_TRACKS } from "./balls.ts";
import { GIANT_COOLINGS } from "./burnings.ts";
import * as Real from "./real.ts";
import { curvedAlong } from "./spans.ts";

interface Tracks {
  from: number;
  fine: number;
  ages: number[];
}

const TRACKS_KEPT = 4096;
let tracks: Map<string, number[]> | null = null;

function keptOf(key: string, make: () => number[]): number[] {
  tracks ??= new Map();
  const known = tracks.get(key);
  if (known !== undefined) {
    return known;
  }
  const track = make();
  if (tracks.size >= TRACKS_KEPT) {
    tracks.clear();
  }
  tracks.set(key, track);
  return track;
}

function within(nodes: number[], value: number): number {
  return Real.log(Math.max(nodes[0], Math.min(nodes[nodes.length - 1], value)));
}

function heatAlong({ from, fine, ages }: Tracks, track: number[], million: number): number {
  return from * Real.exp(-fine * curvedAlong(ages.map(Real.log), track, within(ages, million)));
}

export function coredHeat(jupiters: number, earths: number, million: number): number {
  const { masses, solids, heats } = GIANT_COOLINGS;
  const track = keptOf(`${jupiters} ${earths}`, () => {
    const [heavy, cored] = [masses, solids].map((nodes) => nodes.map(Real.log));
    const [mass, core] = [within(masses, jupiters), within(solids, earths)];
    return heats.map((rows) =>
      curvedAlong(
        cored,
        rows.map((row) => curvedAlong(heavy, row, mass)),
        core,
      ),
    );
  });
  return heatAlong(GIANT_COOLINGS, track, million);
}

export function ballHeat(jupiters: number, million: number): number {
  const { masses, heats } = BALL_TRACKS;
  const track = keptOf(`${jupiters}`, () => {
    const [heavy, mass] = [masses.map(Real.log), within(masses, jupiters)];
    return heats.map((row) => curvedAlong(heavy, row, mass));
  });
  return heatAlong(BALL_TRACKS, track, million);
}
