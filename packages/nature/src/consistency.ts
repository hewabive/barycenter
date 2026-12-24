import { spannedShare } from "./bands.ts";
import { BANDS, coveredShare, SIZES } from "./grid.ts";
import { warmthOf } from "./heat.ts";
import { wrapped } from "./interior.ts";
import {
  classOf,
  columnOf,
  floodedOf,
  holdsSteam,
  moltenOf,
  openOf,
  seaCover,
  shareOf,
  starborn,
} from "./physics.ts";
import { sectionOf } from "./section.ts";
import type { Body, Physics, Sketch } from "./types.ts";
import { BARE_ICE } from "./water.ts";

export const FLAWS = [
  "ice at a ground above melting",
  "bare ice above 260 K on a body too light to hold steam",
  "a solid lid on molten ground",
  "ice on molten ground",
  "a sea world with no sea in section",
  "open water in its bands with no sea in section",
  "a sea cover that is not the open water of its bands",
  "a sea in section with no open water in its bands",
  "a frozen sea with no ice on top of its section",
  "a sea under ice below a ground above melting",
  "a steam world with little steam",
  "more water in the air than in the body",
  "a sea level with no sea in its bands",
  "a sea in its bands with no sea level",
  "ice edges that do not hold its ice",
  "a heat outside its coldest and warmest band",
] as const;

export type Flaw = (typeof FLAWS)[number];

export interface Found {
  body: number;
  flaw: Flaw;
}

const MELTING = 273.16;
const MOLTEN = 0.5;
const STEAMY = 0.5;
const ROUNDED = 3e-4;
const TRIMMED = 1e-4;
const SPANNED = 2e-3;
const OPEN_NAMES = ["sea world", "ocean world", "living world", "eyeball world"];

export function groundedOf(physics: Physics): boolean {
  return !starborn(physics) && !wrapped(physics);
}

function lieWithin(spans: number[], others: number[]): boolean {
  for (let at = 0; at + 1 < spans.length; at += 2) {
    const holds = others.some(
      (from, other) => other % 2 === 0 && from <= spans[at] && spans[at + 1] <= others[other + 1],
    );
    if (!holds) {
      return false;
    }
  }
  return true;
}

function spansHold(physics: Physics): boolean {
  const { bands, winter } = physics;
  if (bands === undefined) {
    return true;
  }
  const formed = (spans: number[]) =>
    spans.length % 2 === 0 &&
    spans.every((edge, at) => edge >= -1 && edge <= 1 && (at === 0 || edge >= spans[at - 1]));
  const shares = (each: number[]) =>
    (each.length === 0 || each.length === BANDS) && each.every((share) => share >= 0 && share <= 1);
  if (!formed(bands.edges) || !formed(bands.snow) || !formed(bands.bare)) {
    return false;
  }
  if (!lieWithin(bands.bare, bands.edges)) {
    return false;
  }
  if (
    winter !== undefined &&
    (!shares(winter.sea) || !shares(winter.land) || !shares(winter.lands))
  ) {
    return false;
  }
  if (!(bands.flooded > 0)) {
    return Math.abs(spannedShare(bands.edges) - bands.ice) <= SPANNED;
  }
  const lands = winter?.lands ?? [];
  if (lands.length !== BANDS) {
    return false;
  }
  const drawn = lands.reduce(
    (sum, share, band) =>
      sum +
      (((1 - share) * coveredShare(bands.edges, band) + share * coveredShare(bands.snow, band)) *
        SIZES[band]) /
        BANDS,
    0,
  );
  return Math.abs(drawn - bands.ice) <= SPANNED;
}

export function flawsOfBody(body: Pick<Body, "physics" | "relief">, host: Physics | null): Flaw[] {
  const { physics, relief } = body;
  if (!groundedOf(physics)) {
    return [];
  }
  const flaws: Flaw[] = [];
  const zones = (sectionOf(physics, host)?.zones ?? []).filter(({ stuff }) => stuff !== "air");
  const top = zones[zones.length - 1];
  const rock = zones.filter((zone) => zone.stuff === "rock");
  const ground = rock[rock.length - 1];
  const iced = zones.some((zone) => zone.stuff === "ice");
  const kind = classOf(physics);
  const open = openOf(physics);
  const flooded = floodedOf(physics);
  const molten = moltenOf(physics) >= MOLTEN;
  const water = shareOf(physics, "water") * physics.air;
  if (top?.stuff === "ice" && physics.heat > MELTING && !(flooded > 0 && open === 0)) {
    flaws.push("ice at a ground above melting");
  }
  const light = !holdsSteam(physics.mass, physics.radius, physics.heat);
  if (iced && physics.air === 0 && physics.heat > BARE_ICE && light) {
    flaws.push("bare ice above 260 K on a body too light to hold steam");
  }
  if (molten && ground !== undefined && ground === top && ground.solid && !ground.stirred) {
    flaws.push("a solid lid on molten ground");
  }
  if (molten && iced) {
    flaws.push("ice on molten ground");
  }
  if (OPEN_NAMES.includes(kind) && top?.stuff !== "sea") {
    flaws.push("a sea world with no sea in section");
  }
  if (open > 0 && top?.stuff !== "sea") {
    flaws.push("open water in its bands with no sea in section");
  }
  if (seaCover(physics) > 0 !== open > 0) {
    flaws.push("a sea cover that is not the open water of its bands");
  }
  if (top?.stuff === "sea" && open === 0) {
    flaws.push("a sea in section with no open water in its bands");
  }
  if (flooded > 0 && open === 0 && top?.stuff !== "ice") {
    flaws.push("a frozen sea with no ice on top of its section");
  }
  if (physics.heat > MELTING && warmthOf(physics, host)?.sea) {
    flaws.push("a sea under ice below a ground above melting");
  }
  if (kind.startsWith("steam") && water < STEAMY * physics.air) {
    flaws.push("a steam world with little steam");
  }
  if (water > physics.ice * columnOf(physics.mass, physics.radius) * (1 + ROUNDED)) {
    flaws.push("more water in the air than in the body");
  }
  if (relief.sea !== null && flooded === 0) {
    flaws.push("a sea level with no sea in its bands");
  }
  if (relief.sea === null && open > 0) {
    flaws.push("a sea in its bands with no sea level");
  }
  if (!spansHold(physics)) {
    flaws.push("ice edges that do not hold its ice");
  }
  const { bands } = physics;
  if (
    bands !== undefined &&
    (physics.heat < bands.cold * (1 - TRIMMED) || physics.heat > bands.warm * (1 + TRIMMED))
  ) {
    flaws.push("a heat outside its coldest and warmest band");
  }
  return flaws;
}

export function flawsOf(system: Sketch): Found[] {
  return system.bodies.flatMap((body) =>
    flawsOfBody(body, body.parent === null ? null : system.bodies[body.parent].physics).map(
      (flaw) => ({ body: body.id, flaw }),
    ),
  );
}
