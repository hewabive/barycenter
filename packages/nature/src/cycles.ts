import { minorOf } from "./axes.ts";
import type { Draft, Lost, Post, Row, Spell } from "./drafts.ts";
import { wrapped } from "./interior.ts";
import { type Star, starsOf } from "./kindling.ts";
import { DRAWS, ownOf } from "./layout.ts";
import { MOON_REST } from "./moons.ts";
import type { Pairing } from "./pairs.ts";
import { densityOf, GRAVITY, LIGHT_SPEED, YEAR, yearOf } from "./physics.ts";
import { createRandom } from "./random.ts";
import * as Real from "./real.ts";
import { firstOf, HOLD_HALVINGS, sweepTo } from "./spans.ts";
import { mixed, poleAt, spunAbout, sweptOf, swung } from "./swings.ts";
import { tornAt } from "./tides.ts";
import type { Plane, Vector } from "./types.ts";
import { cross, dot, normalize } from "./vector.ts";

const CYCLE_SALT = 0xa54ff53a;
const CYCLE_WINDOW = 0.6;
const CYCLE_LEAST = 1e-3;
const HOLD_WIDE = Real.pow(10, 1 / 64);
const RIGID_GAP = 1.5;
const CLOSE_TURN = 1e-9;
export const NODE_REACH = 1.34;

interface Swayed {
  age: number;
  prime: number;
  drafts: Draft[];
  posts: Map<Star, Post>;
  draws: { apse: number }[];
  index: Map<Draft, number>;
  hostOf: Map<Star, Star>;
  midplanes: Map<number, Plane>;
  pairings: Map<Star, Pairing>;
  litBy: (star: Star, time: number) => { mass: number } | null;
  orbitOf: (at: number) => Plane;
}

interface Cycled {
  world: number;
  age: number;
  cyclers: ReturnType<typeof cyclersOf>;
  drafts: Draft[];
  posts: Map<Star, Post>;
  index: Map<Draft, number>;
  kept: (draft: Draft) => boolean;
  partedAt: (draft: Draft) => number;
}

interface Seated {
  seat: number;
  near: number;
  far: number;
  orbit: number;
}

interface Meeting {
  goes: Draft;
  lost: Lost;
  inmost: number;
}

const swayedAt = (axis: Vector, { from, start, unit, relativity }: Spell, time: number) =>
  relativity === null
    ? { ...start, widest: Math.sqrt(dot(start.e, start.e)), period: null }
    : swung(start, axis, relativity, (time - from) / unit);

export function cyclersOf({
  age,
  prime,
  drafts,
  posts,
  draws,
  index,
  hostOf,
  midplanes,
  pairings,
  litBy,
  orbitOf,
}: Swayed) {
  const open = Number.POSITIVE_INFINITY;
  const massThen = (stars: Star[], time: number) =>
    stars.reduce((sum, star) => sum + (litBy(star, time)?.mass ?? star.physics.mass), 0);
  const bondThen = (host: Star, level: number, time: number) => {
    const bond = level === 0 ? pairings.get(host)?.at(time) : undefined;
    if (bond !== undefined) {
      return bond;
    }
    const { orbit, stretch } = host.kin[level].physics;
    const within = [host, ...host.kin.slice(0, level + 1).flatMap(starsOf)];
    const born = within.reduce((sum, star) => sum + star.physics.mass, 0);
    return { orbit: (orbit * born) / massThen(within, time), stretch };
  };
  const bornPullerOf = (star: Star, at: number, born: number) => {
    const first = star.kin[0];
    const companion = first === undefined ? undefined : posts.get(first)?.id;
    const host = hostOf.get(star);
    const parent = drafts[at].parent;
    const pullers = [
      ...(first === undefined || companion === undefined
        ? []
        : [
            {
              id: companion,
              plane: orbitOf(companion),
              mass: (time: number) => massThen(starsOf(first), time),
              reach: (time: number) => minorOf(bondThen(star, 0, time)),
            },
          ]),
      ...(host === undefined || parent === null
        ? []
        : [
            {
              id: parent,
              plane: orbitOf(at),
              mass: (time: number) => massThen([host], time),
              reach: (time: number) => minorOf(bondThen(host, host.kin.indexOf(star), time)),
            },
          ]),
    ];
    const pullBy = ({ mass, reach }: (typeof pullers)[number]) =>
      mass(born) / Real.pow(reach(born), 3);
    return pullers.sort((left, right) => pullBy(right) - pullBy(left))[0];
  };
  const thereAt = ({ path, lost, left }: Draft, time: number) => {
    if (
      path === undefined ||
      time < path.from ||
      Math.min(lost?.at ?? open, left ?? open) <= time
    ) {
      return null;
    }
    const drift = path.after(time);
    return drift.fell === null ? drift : null;
  };
  const cyclerOf = (star: Star, post: Post) => {
    const zone = post.zones[0];
    const puller =
      zone === undefined || age <= zone.airy ? undefined : bornPullerOf(star, post.id, zone.airy);
    if (zone === undefined || puller === undefined) {
      return null;
    }
    const midplane = midplanes.get(post.id) ?? { slant: 0, node: 0 };
    const disk = poleAt(midplane.slant, midplane.node);
    const axis = poleAt(puller.plane.slant, puller.plane.node);
    const level = dot(axis, disk);
    if (Real.pow(level, 2) >= CYCLE_WINDOW) {
      return null;
    }
    const host = star.physics;
    const line = normalize(cross(axis, disk));
    const across = cross(disk, line);
    const startOf = (planet: Draft, stretch: number) => {
      const { apse } = draws[index.get(planet) ?? -1];
      const least = Math.max(stretch, CYCLE_LEAST);
      return {
        j: mixed([disk, Math.sqrt(1 - Real.pow(least, 2))]),
        e: mixed([line, least * Real.cos(apse)], [across, least * Real.sin(apse)]),
      };
    };
    const row = (post.rows[0] ?? [])
      .filter(({ draft }) => draft.shared === null && draft.pitch !== null)
      .sort((left, right) => right.orbit - left.orbit);
    const tornBy = new Map(
      row.map(({ draft }) => {
        const { mass, radius } = draft.physics;
        const dense = densityOf(host.mass, host.radius);
        const reach = tornAt(host.radius, dense, densityOf(mass, radius), wrapped(draft.physics));
        return [draft, Math.max(host.radius, reach)] as const;
      }),
    );
    const spells = new Map<Draft, Spell[]>();
    const turnedAt = (time: number) => {
      const { mass } = zone.shine(time);
      const pull = { mass: puller.mass(time), reach: puller.reach(time) };
      const widened = zone.centre.mass / mass;
      const unitOf = (orbit: number) =>
        1 /
        (((2 * Math.PI) / yearOf(orbit, mass)) *
          (pull.mass / mass) *
          Real.pow(orbit / pull.reach, 3));
      const relativityOf = (orbit: number) =>
        (3 * unitOf(orbit) * Real.pow(GRAVITY * mass, 1.5)) /
        (Real.pow(LIGHT_SPEED, 2) * Real.pow(orbit, 2.5));
      const rigid = (orbit: number, inside: Pick<Row, "orbit" | "mass">) =>
        pull.reach / orbit >=
        RIGID_GAP *
          Real.cbrt(pull.mass / inside.mass) *
          Real.pow((inside.orbit * widened) / orbit, -2 / 3);
      const standing = row
        .filter(
          ({ draft: { path, lost, left } }) =>
            Math.min(lost?.at ?? open, left ?? open) > time && path?.at(time).fell == null,
        )
        .map(({ draft, orbit, mass }) => ({
          draft,
          mass,
          orbit: draft.path?.laidAfter(time).orbit ?? orbit,
        }))
        .sort((left, right) => right.orbit - left.orbit);
      let bound = !(mass > 0 && pull.mass > 0);
      for (const [place, { draft, orbit }] of standing.entries()) {
        const reach = orbit * widened;
        const inside = standing[place + 1];
        bound ||= inside !== undefined && rigid(reach, inside);
        const relativity = bound ? null : relativityOf(reach);
        const still =
          relativity === null || Real.pow(level, 2) >= CYCLE_WINDOW - (4 / 15) * relativity;
        const known = spells.get(draft) ?? [];
        const last = known.at(-1);
        const unit = still ? 1 : unitOf(reach);
        const { path } = draft;
        const leapt = path?.leaps.some((leap) => leap <= time && leap > (last?.from ?? time));
        const same =
          last !== undefined &&
          !leapt &&
          still === (last.relativity === null) &&
          Math.abs(unit / last.unit - 1) < CLOSE_TURN;
        if (same || (still && last === undefined)) {
          continue;
        }
        const start =
          last === undefined || leapt
            ? startOf(draft, path?.after(time).stretch ?? 0)
            : swayedAt(axis, last, time);
        const span = still ? 0 : (NODE_REACH * Math.max(age, prime) - time) / unit;
        const swept = sweptOf(start, axis, relativity ?? 0, span);
        const fresh = { from: time, start, unit, relativity: still ? null : relativity, swept };
        spells.set(draft, [...known, fresh]);
      }
    };
    const origin = Math.max(zone.airy, YEAR);
    const grid = sweepTo(origin, age, []);
    const lighterOf = (one: Draft, two: Draft, time: number) =>
      (one.path?.gathered(time) ?? 0) < (two.path?.gathered(time) ?? 0) ? one : two;
    const meetingOf = (
      place: number,
      from: number,
      to: number,
      falls: number[],
    ): Meeting | null => {
      const { draft: planet } = row[place];
      const { path } = planet;
      const spell = spells.get(planet)?.at(-1);
      if (spell === undefined || path === undefined || planet.lost !== undefined) {
        return null;
      }
      const besideAt = (time: number, own: number) => {
        const seats = row.flatMap(({ draft }, seat) => {
          const drift = seat === place ? null : thereAt(draft, time);
          return drift === null
            ? []
            : [{ seat, near: 1 - drift.stretch, far: 1 + drift.stretch, orbit: drift.orbit }];
        });
        const inside = seats.filter(({ orbit }) => orbit < own);
        const outside = seats.filter(({ orbit }) => orbit >= own);
        return {
          inside: inside.reduce<Seated | null>(
            (most, seat) => (most === null || seat.orbit > most.orbit ? seat : most),
            null,
          ),
          outside: outside.reduce<Seated | null>(
            (least, seat) => (least === null || seat.orbit < least.orbit ? seat : least),
            null,
          ),
        };
      };
      const torn = tornBy.get(planet) ?? host.radius;
      const limitAt = (time: number) => {
        const own = thereAt(planet, time);
        if (own === null) {
          return null;
        }
        const { inside, outside } = besideAt(time, own.orbit);
        const within = inside === null ? 1 : 1 - (inside.orbit * inside.far) / own.orbit;
        const beyond = outside === null ? 1 : (outside.orbit * outside.near) / own.orbit - 1;
        const fall = 1 - torn / own.orbit;
        const alone = Math.min(fall, zone.outer / own.orbit - 1);
        const limit = Math.min(alone, within, beyond);
        const met = limit === alone ? null : limit === within ? inside : outside;
        return { limit, fell: limit === fall, met: met?.seat ?? null };
      };
      const start = Math.max(from, origin, path.from);
      const listed = row.map(({ draft }) => draft.path?.from ?? start);
      const points = [...new Set([start, ...grid, ...falls, ...listed])]
        .filter((time) => time >= start)
        .sort((left, right) => left - right);
      const { swept, unit } = spell;
      for (const [at, held] of points.entries()) {
        const step = grid.find((time) => time > held);
        if (step === undefined || held >= to) {
          break;
        }
        const bound = limitAt(held);
        const [low, high] = [held, step].map((time) => (time - spell.from) / unit);
        if (bound === null || swept.most(low, high) < bound.limit) {
          continue;
        }
        const parted = firstOf(
          [low, high],
          (time) => swept.most(low, time) >= bound.limit,
          HOLD_HALVINGS,
        );
        const lostAt = parted === low ? held : spell.from + (parted ?? high) * unit;
        if (lostAt < Math.min(to, points[at + 1] ?? to)) {
          const { met, fell } = bound;
          const beside = met === null ? null : row[met].draft;
          const goes = beside === null ? planet : lighterOf(planet, beside, lostAt);
          return {
            goes,
            lost: { at: lostAt, fell, beside: goes === beside ? planet : beside },
            inmost: Math.max(place, met ?? place),
          };
        }
      }
      return null;
    };
    let marched = zone.airy;
    const march = (until: number) => {
      while (marched < until) {
        turnedAt(marched);
        const from = marched;
        const falls = row
          .map(({ draft }) => draft.path?.at(until).fell ?? until)
          .filter((fall) => fall > from && fall < until);
        const leaps = row
          .flatMap(({ draft }) => draft.path?.leaps ?? [])
          .filter((leap) => leap > from);
        const next = Math.min(until, ...falls, ...leaps);
        const [first] = row
          .flatMap((_, place) => meetingOf(place, from, next, falls) ?? [])
          .sort((one, two) => one.lost.at - two.lost.at || two.inmost - one.inmost);
        if (first !== undefined) {
          first.goes.lost = first.lost;
        }
        marched = first?.lost.at ?? next;
      }
    };
    return { zone, puller, axis, row, spells, march };
  };
  return [...posts].flatMap(([star, post]) => {
    const cycler = cyclerOf(star, post);
    return cycler === null ? [] : [cycler];
  });
}

export function cyclesOf({ world, age, cyclers, drafts, posts, index, kept, partedAt }: Cycled) {
  const swings = createRandom(world ^ CYCLE_SALT);
  const swingNodes = new Map(
    [...posts.values()]
      .flatMap(({ rows }) => rows[0] ?? [])
      .map(({ draft }): [Draft, number] => [
        draft,
        2 * Math.PI * (draft.seed === undefined ? swings : ownOf(draft.seed, DRAWS.swing)).next(),
      ]),
  );
  const cycles = new Map<
    number,
    { j: Vector; e: Vector; by: number; period: number | null; widest: number }
  >();
  const circles = ({ parent, shared }: Draft, host: number): boolean =>
    shared?.with === host ||
    parent === host ||
    (parent !== null && parent > host && circles(drafts[parent], host));
  for (const { zone, puller, axis, row, spells } of cyclers) {
    const strip = (moon: Draft, narrowest: (time: number) => number, turns: number[]) => {
      const { trace, aboard, edge = MOON_REST } = moon;
      if (trace === undefined) {
        return;
      }
      const ovalAt = moon.oval ?? (() => moon.physics.stretch);
      const out = (time: number) =>
        (trace(time) ?? 0) * (1 + ovalAt(time)) > edge * narrowest(time);
      const until = Math.min(age, partedAt(moon));
      const lost = firstOf(
        sweepTo(Math.max(zone.airy, YEAR), until, turns, HOLD_WIDE),
        out,
        HOLD_HALVINGS,
      );
      if (lost === null || lost > until) {
        return;
      }
      if (aboard?.(lost)) {
        moon.stripped = lost;
      }
      moon.trace = (then) => (then < lost ? trace(then) : null);
      moon.aboard = aboard === null ? null : (then) => then < lost && aboard(then);
      const id = index.get(moon) ?? -1;
      for (const draft of drafts) {
        if (draft === moon || (draft.gone && circles(draft, id))) {
          draft.gone = true;
          draft.fell = null;
          draft.left = Math.min(draft.left ?? lost, lost);
        }
      }
    };
    const sway = (planet: Draft, now: number, spells: Spell[]) => {
      planet.swings?.(age, now, spells);
      const id = index.get(planet) ?? -1;
      for (const draft of drafts) {
        if (!circles(draft, id)) {
          continue;
        }
        if (kept(draft)) {
          draft.aged?.(age, true);
        } else {
          draft.retold?.();
        }
      }
      const { narrowest } = planet;
      if (narrowest === undefined) {
        return;
      }
      const turns = spells.map(({ from }) => from);
      for (const draft of drafts) {
        if (draft.parent === id) {
          strip(draft, narrowest, turns);
        }
      }
    };
    for (const { draft: planet } of row) {
      const known = spells.get(planet);
      const last = known?.at(-1);
      if (known === undefined || last === undefined) {
        continue;
      }
      if (!kept(planet)) {
        sway(planet, planet.physics.stretch, known);
        continue;
      }
      const swing = swayedAt(axis, last, age);
      const node = swingNodes.get(planet) ?? 0;
      cycles.set(index.get(planet) ?? -1, {
        j: spunAbout(swing.j, axis, node),
        e: spunAbout(swing.e, axis, node),
        by: puller.id,
        period: swing.period === null ? null : swing.period * last.unit,
        widest: swing.widest,
      });
      sway(planet, Math.sqrt(dot(swing.e, swing.e)), known);
    }
  }
  return cycles;
}
