import { GROWN_MOST } from "./disks.ts";
import type { Bent, Draft, Post, Row, Zone } from "./drafts.ts";
import type { Star } from "./kindling.ts";
import {
  blockOf,
  DRAWS,
  type Leaning,
  leanedOf,
  leaningOf,
  ownOf,
  ZONE_DRAWS,
  zonedOf,
} from "./layout.ts";
import { SUN_MASS, yearOf } from "./physics.ts";
import { momentOf } from "./planets.ts";
import { createRandom } from "./random.ts";
import * as Real from "./real.ts";
import { smooth } from "./spans.ts";
import { poleAt, spunAbout, tipped } from "./swings.ts";
import type { Physics, Plane, Skewed, Vector } from "./types.ts";
import { angleBetween, dot } from "./vector.ts";

const PLANE_SALT = 0x9b05688c;
const PHASE_SALT = 0xd6990624;
const SPIN_HOT = [1.1 * SUN_MASS, 1.3 * SUN_MASS];
const SPIN_ALIGNED = 2 / 3;
const SPIN_SPREAD = 0.07;
const SPIN_TAIL = [0.175, 1.05, 3];
const SPIN_TURNED = 0.1;
export const SPIN_KNOWN = 1000;

interface Poised {
  world: number;
  age: number;
  drafts: Draft[];
  posts: Map<Star, Post>;
  zoneAt: Map<Zone, number>;
  index: Map<Draft, number>;
  midplanes: Map<number, Plane>;
  cycles: Map<number, unknown>;
  kept: (draft: Draft) => boolean;
  orbitOf: (at: number) => Plane;
}

export const minorOf = ({ orbit, stretch }: Pick<Physics, "orbit" | "stretch">) =>
  orbit * Math.sqrt(1 - Real.pow(stretch, 2));

export function axesOf({
  world,
  age,
  drafts,
  posts,
  zoneAt,
  index,
  midplanes,
  cycles,
  kept,
  orbitOf,
}: Poised) {
  const pullerOf = (star: Star, at: number) => {
    const draft = drafts[at];
    const first = star.kin[0] === undefined ? undefined : posts.get(star.kin[0])?.id;
    return [
      ...(first === undefined || !kept(drafts[first])
        ? []
        : [
            {
              id: first,
              mass: drafts[first].physics.mass,
              reach: minorOf(drafts[first].physics),
              plane: orbitOf(first),
            },
          ]),
      ...(draft.parent === null
        ? []
        : [
            {
              id: draft.parent,
              mass: drafts[draft.parent].physics.mass,
              reach: minorOf(draft.physics),
              plane: orbitOf(at),
            },
          ]),
    ].sort(
      (left, right) => right.mass / Real.pow(right.reach, 3) - left.mass / Real.pow(left.reach, 3),
    )[0];
  };
  const tilts = createRandom(world ^ PLANE_SALT);
  const bearing = () => 2 * Math.PI * tilts.next();
  const phases = createRandom(world ^ PHASE_SALT);
  const blocks = new Map<Zone, Plane>();
  const leans = new Map<Draft, Leaning>();
  const axes = new Map<Star, { regime: number; size: number; turn: number; phase: number }>();
  for (const [star, { zones, rows }] of posts) {
    for (const [level, zone] of zones.entries()) {
      blocks.set(
        zone,
        blockOf(createRandom(zonedOf(world, zoneAt.get(zone) ?? 0, ZONE_DRAWS.plane))),
      );
      for (const { draft } of rows[level]) {
        leans.set(
          draft,
          leaningOf(draft.seed === undefined ? tilts : ownOf(draft.seed, DRAWS.lean)),
        );
      }
    }
    axes.set(star, {
      regime: tilts.next(),
      size: tilts.next(),
      turn: bearing(),
      phase: 2 * Math.PI * phases.next(),
    });
  }
  const bents = new Map<number, Bent>();
  const bend = (zone: Zone, laid: Row[]) => {
    const ids = laid.map(({ draft }) => index.get(draft) ?? -1);
    const { leaned, giant } = leanedOf(
      laid.map(({ draft, mass, last }) => ({
        physics: { mass, ...last },
        pitch: draft.pitch,
        leaning: leans.get(draft) ?? { turn: 0, scatter: 0, close: 0 },
        ...(draft.own === undefined ? {} : { own: draft.own }),
      })),
      smooth(zone.airy, GROWN_MOST, age),
      blocks.get(zone),
      zone.scattered,
      zone.sun === null ? null : zone.centre.radius,
    );
    for (const [at, id] of ids.entries()) {
      if (!kept(drafts[id]) || cycles.has(id)) {
        continue;
      }
      const { lean, turn, by } = leaned[at];
      bents.set(id, { lean, turn, base: zone.plane, by, of: by === "inside" ? ids[giant] : null });
    }
  };
  for (const post of posts.values()) {
    for (const [level, zone] of post.zones.entries()) {
      for (const row of [post.rows[level], post.doomed[level]]) {
        bend(
          zone,
          row
            .filter(({ draft }) => draft.shared === null && draft.pitch !== null)
            .sort((left, right) => left.last.orbit - right.last.orbit),
        );
      }
    }
  }
  const spins = new Map<number, Vector>();
  const skews = new Map<number, Omit<Skewed, "of"> & { of: number | null }>();
  for (const [star, post] of posts) {
    const at = post.id;
    const draft = drafts[at];
    const midplane = midplanes.get(at) ?? { slant: 0, node: 0 };
    const disk = poleAt(midplane.slant, midplane.node);
    const { regime, size, turn, phase } = axes.get(star) ?? {
      regime: 0,
      size: 0,
      turn: 0,
      phase: 0,
    };
    const hot = smooth(SPIN_HOT[0], SPIN_HOT[1], star.physics.mass);
    const cool = hot < 1 ? (regime - hot) / (1 - hot) : 0;
    const born =
      regime < hot
        ? Real.acos(1 - 2 * size)
        : cool < SPIN_ALIGNED
          ? SPIN_SPREAD * Math.sqrt(-2 * Real.log(1 - size))
          : SPIN_TAIL[0] + (SPIN_TAIL[1] - SPIN_TAIL[0]) * Real.pow(size, SPIN_TAIL[2]);
    const mate =
      draft.held ??
      (draft.parent !== null && draft.physics.lock !== undefined ? draft.parent : null);
    if (mate !== null) {
      spins.set(at, disk);
      skews.set(at, { by: "locked", of: mate, lean: 0, born, period: null });
      continue;
    }
    const natal = tipped(midplane, born, turn);
    const puller = pullerOf(star, at);
    const planets = (post.rows[0] ?? [])
      .map((row) => row.draft)
      .filter((planet) => kept(planet) && planet.shared === null && planet.pitch !== null);
    const since = age - (post.zones[0]?.airy ?? age);
    const axis = puller === undefined ? disk : poleAt(puller.plane.slant, puller.plane.node);
    const weight = planets.reduce((sum, planet) => sum + momentOf(planet.physics), 0);
    const rate =
      puller === undefined || weight === 0
        ? 0
        : planets.reduce((sum, { physics }) => {
            const motion = (2 * Math.PI) / yearOf(physics.orbit, draft.physics.mass);
            const share = Real.pow(physics.orbit / puller.reach, 3);
            return (
              sum +
              momentOf(physics) *
                0.75 *
                motion *
                (puller.mass / draft.physics.mass) *
                share *
                dot(axis, disk)
            );
          }, 0) / weight;
    const swept = since > 0 ? -rate * since : 0;
    const known = Math.abs(swept) <= 2 * Math.PI * SPIN_KNOWN;
    const spin = spunAbout(poleAt(natal.slant, natal.node), axis, known ? swept : phase);
    const turned = Math.abs(swept) > SPIN_TURNED && angleBetween(axis, disk) > 0.0175;
    spins.set(at, spin);
    skews.set(at, {
      by: turned ? "companion" : "birth",
      of: turned && puller !== undefined ? puller.id : null,
      lean: angleBetween(spin, disk),
      born,
      period: turned ? (2 * Math.PI) / Math.abs(rate) : null,
    });
  }
  return { bents, spins, skews };
}
