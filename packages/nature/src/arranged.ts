import { wideOf } from "./companions.ts";
import { lobeOf } from "./pairs.ts";
import { circledMassOf, lightAt, seenRadius, starborn, yearOf } from "./physics.ts";
import { sweepTimeOf } from "./planets.ts";
import * as Real from "./real.ts";
import { schemed } from "./schemed.ts";
import { smooth } from "./spans.ts";
import { trim, trimDown, trimUp } from "./trims.ts";
import type { Body, Disk, Lane } from "./types.ts";

export interface Anchor {
  radius: number;
  orbit: number;
  year: number;
  day: number;
}

const CHASE_CLEAR = 1.5;
const SNUG = [0.5, 0.9];
const SIZE_POWER = 0.45;
export const ORBIT_POWER = 0.37;
export const TIME_POWER = 0.6;
const ANCHOR_ORBIT = 34;
const ANCHOR_YEAR = 9600;
const ANCHOR_DAY = 1200;
const MOON_REACH = 1.16;
const CLEARANCE = 1.35;
const STAR_ROOM = 1.7;
const PLANET_GAP = 0.5;
const MOON_GAP = 0.2;
const HOLLOW = 3;

function clearing(value: number, least: number): number {
  const kept = trim(value);
  return kept >= least ? kept : trimUp(least);
}

const sunny = ({ parent, physics }: Body): boolean => parent === null || starborn(physics);

const pathOf = ({ physics }: Body): number => physics.orbit;

const onPathOf = (bodies: Body[], { id }: Body): Body[] =>
  bodies.filter((other) => other.id === id || other.shared?.with === id);

export function sweptShare(bodies: Body[], body: Body): number {
  const { parent, shared } = body;
  if (parent === null || sunny(body) || !sunny(bodies[parent])) {
    return 1;
  }
  const kin = onPathOf(bodies, shared === null ? body : bodies[shared.with]);
  const shares = kin.map(
    ({ physics }) => physics.age / sweepTimeOf(physics.mass, physics.orbit, circledMassOf(physics)),
  );
  return Math.min(1, Math.max(...shares));
}

export function arranged(bodies: Body[], anchor: Anchor): Body[] {
  const radius = bodies.map((body) =>
    Real.pow(seenRadius(body.physics) / anchor.radius, SIZE_POWER),
  );
  const orbit = bodies.map(() => 0);
  const lanes: Lane[][] = bodies.map(() => []);
  const pace = (span: number, unit: number, ticks: number) =>
    Math.max(1, Math.round(ticks * Real.pow(span / unit, TIME_POWER)));
  const turn = (disk: Disk, around: number) =>
    pace(yearOf((disk.inner + disk.outer) / 2, around), anchor.year, ANCHOR_YEAR);
  const snug = (star: Body, other: Body) =>
    star.lobe <= SNUG[0]
      ? 0
      : (smooth(SNUG[0], SNUG[1], star.lobe) * radius[star.id]) /
        (lobeOf(star.physics.mass / other.physics.mass) * star.lobe);
  const reach = (id: number): number => {
    const { physics } = bodies[id];
    const sun = sunny(bodies[id]);
    const drawn = (span: number) =>
      sun
        ? ANCHOR_ORBIT * Real.pow(span / anchor.orbit, ORBIT_POWER)
        : MOON_REACH * radius[id] * Math.sqrt(span / seenRadius(physics));
    const rings = sun ? [] : physics.disks.filter((disk) => disk.lasts > 0);
    lanes[id] = rings.map((disk) => ({
      inner: trim((radius[id] * disk.inner) / seenRadius(physics)),
      outer: trim((radius[id] * disk.outer) / seenRadius(physics)),
      year: turn(disk, physics.mass),
    }));
    const own = Math.max(trim(radius[id]), ...lanes[id].map((lane) => lane.outer));
    const gap = sun ? PLANET_GAP : MOON_GAP;
    const wideRoom = sun ? STAR_ROOM : CLEARANCE;
    let edge = own;
    let last: number | null = null;
    const beyond = (at: number, room: number, held: number) =>
      Math.max(own * room, held, last === null ? 0 : edge + Math.max(gap, drawn(at) - drawn(last)));
    const belts = sun ? physics.disks : physics.disks.filter((disk) => disk.lasts === 0);
    const children = bodies.filter((child) => child.parent === id && child.shared === null);
    const crowd = children
      .filter((child) => sweptShare(bodies, child) < 1)
      .sort((left, right) => pathOf(left) - pathOf(right));
    const around = [
      ...children
        .filter((child) => !crowd.includes(child))
        .map((child) => ({ at: child.physics.orbit, child, belt: null, lane: null })),
      ...belts.flatMap((belt) => {
        const lane = { inner: 0, outer: 0, year: turn(belt, physics.mass) };
        lanes[id].push(lane);
        return [
          { at: belt.inner, child: null, belt, lane },
          { at: belt.outer, child: null, belt: null, lane },
        ];
      }),
    ].sort((left, right) => left.at - right.at);
    const nearest = [...around.slice(0, 1).map(({ at }) => at), ...crowd.slice(0, 1).map(pathOf)];
    const first = sun && nearest.length > 0 ? drawn(Math.min(...nearest)) : 0;
    const drawnIn = Math.max(0, first - Math.sqrt(first * HOLLOW * own));
    const placed = (at: number) => drawn(at) - drawnIn;
    const crowdBelow = (at: number) => {
      const within = crowd.filter((child) => pathOf(child) < at);
      const paths = crowd.splice(0, within.length).map((child) => ({
        path: pathOf(child),
        kin: onPathOf(bodies, child),
      }));
      const span = Math.max(0, ...paths.flatMap(({ kin }) => kin.map((body) => reach(body.id))));
      const from = last === null ? null : drawn(last);
      const least = trimUp((last === null ? own * CLEARANCE : edge + gap / 2) + span);
      const goalOf = (path: number, most: number) =>
        from === null
          ? placed(path)
          : at === Number.POSITIVE_INFINITY
            ? Math.max(placed(path), least + drawn(path) - from)
            : least + ((most - least) * (drawn(path) - from)) / (drawn(at) - from);
      return {
        room: paths.length === 0 ? 0 : least + gap + span,
        lay(end: number) {
          const most = Number.isFinite(end) ? trimDown(end - gap / 2 - span) : end;
          for (const { path, kin } of paths) {
            const drawnAt = Math.min(most, Math.max(least, trim(goalOf(path, most))));
            for (const body of kin) {
              orbit[body.id] = drawnAt;
            }
            edge = drawnAt + span;
          }
        },
      };
    };
    for (const { at, child, belt, lane } of around) {
      const { room: held, lay } = crowdBelow(at);
      if (child !== null) {
        const kin = onPathOf(bodies, child);
        const span = Math.max(...kin.map((other) => reach(other.id)));
        const wide = Math.max(...kin.map((other) => radius[other.id]));
        const star = starborn(child.physics);
        const room = star ? wideRoom : CLEARANCE;
        const spare = (room - 1) * Math.max(0, wide - own);
        const clear = beyond(at, room, held) + span + spare;
        const tight = star ? Math.max(snug(child, bodies[id]), snug(bodies[id], child)) : 0;
        orbit[child.id] = clearing(Math.max(placed(at), clear, tight), clear);
        for (const other of kin) {
          orbit[other.id] = orbit[child.id];
        }
        lay(orbit[child.id] - span - spare);
        edge = orbit[child.id] + span + spare;
      } else if (belt !== null) {
        const clear = beyond(at, wideRoom, held);
        lane.inner = clearing(Math.max(placed(at), clear), clear);
        lay(lane.inner);
        edge = lane.inner;
      } else {
        const clear = beyond(at, wideRoom, held);
        lane.outer = clearing(clear, clear);
        lay(lane.outer);
        edge = lane.outer;
      }
      last = at;
    }
    crowdBelow(Number.POSITIVE_INFINITY).lay(Number.POSITIVE_INFINITY);
    return children.length + belts.length === 0 ? own : edge;
  };
  for (const body of bodies) {
    if (body.parent === null) {
      reach(body.id);
    }
  }
  const schemes = schemed(bodies);
  return bodies.map((body) => {
    const year = body.parent === null ? 0 : pace(body.physics.year, anchor.year, ANCHOR_YEAR);
    const { lock } = body.physics;
    const held = bodies.some(
      (moon) => moon.parent === body.id && moon.physics.year === body.physics.day,
    );
    const { shared } = body;
    const touch =
      shared === null
        ? 0
        : (radius[body.id] + radius[shared.with]) / Math.max(orbit[body.id], 1e-9);
    return {
      ...body,
      shared:
        shared === null
          ? null
          : {
              ...shared,
              sway: trim(
                Math.max(0, Math.min(shared.sway, Math.abs(shared.ahead) - CHASE_CLEAR * touch)),
              ),
              year: pace(shared.chase, anchor.year, ANCHOR_YEAR),
            },
      radius: trim(radius[body.id]),
      orbit: orbit[body.id],
      shell:
        body.shell === null
          ? null
          : {
              ...body.shell,
              radius: trim(ANCHOR_ORBIT * Real.pow(body.shell.reach / anchor.orbit, ORBIT_POWER)),
            },
      year,
      day:
        lock !== undefined
          ? year / lock
          : held
            ? pace(body.physics.day, anchor.year, ANCHOR_YEAR)
            : pace(body.physics.day, anchor.day, ANCHOR_DAY),
      disks: lanes[body.id],
      scheme: schemes[body.id],
    };
  });
}

export function ranked(given: Body[]): Body[] {
  const bodies = [...given];
  const circling = (id: number) => bodies.filter((body) => body.parent === id);
  const suns = (id: number) => circling(id).filter((body) => starborn(body.physics));
  const shine = (id: number): number =>
    suns(id).reduce((sum, body) => sum + shine(body.id), bodies[id].physics.glow);
  const trade = (head: Body, heir: Body) => {
    const reach = heir.physics.orbit;
    const wide = wideOf(heir.physics);
    const beside = suns(head.id).filter((body) => body.physics.orbit < reach);
    const within = beside.reduce((sum, body) => sum + shine(body.id), head.physics.glow);
    const beyond = Math.max(0, heir.physics.light - lightAt(within, wide));
    const lit = beyond + lightAt(shine(heir.id), wide);
    for (const body of circling(head.id)) {
      if (body.id !== heir.id && body.physics.orbit > reach) {
        bodies[body.id] = { ...body, parent: heir.id };
      }
    }
    bodies[heir.id] = {
      ...heir,
      parent: head.parent,
      phase: head.phase,
      slant: head.slant,
      node: head.node,
      apse: head.apse,
      physics: {
        ...heir.physics,
        orbit: head.physics.orbit,
        stretch: head.physics.stretch,
        year: head.physics.year,
        light: head.physics.light,
        disks: [...heir.physics.disks, ...head.physics.disks.filter((disk) => disk.inner > reach)],
      },
    };
    bodies[head.id] = {
      ...head,
      parent: heir.id,
      phase: heir.phase,
      slant: heir.slant,
      node: heir.node,
      apse: trim((heir.apse + Math.PI) % (2 * Math.PI)),
      physics: {
        ...head.physics,
        orbit: reach,
        stretch: heir.physics.stretch,
        year: heir.physics.year,
        light: trim(lit),
        disks: head.physics.disks.filter((disk) => disk.inner <= reach),
      },
    };
  };
  let traded = false;
  const settle = (id: number): number => {
    let top = id;
    for (;;) {
      for (const body of suns(top)) {
        settle(body.id);
      }
      const head = bodies[top];
      const heir = suns(top)
        .filter((body) => body.physics.mass > head.physics.mass)
        .sort((left, right) => right.physics.mass - left.physics.mass)[0];
      if (heir === undefined) {
        return top;
      }
      trade(head, heir);
      traded = true;
      top = heir.id;
    }
  };
  const first = settle(given.findIndex((body) => body.parent === null));
  if (!traded) {
    return given;
  }
  const order: number[] = [];
  const visit = (id: number) => {
    order.push(id);
    const kids = circling(id).sort(
      (left, right) => left.physics.orbit - right.physics.orbit || left.id - right.id,
    );
    for (const body of kids) {
      visit(body.id);
    }
  };
  visit(first);
  const seats = new Map(order.map((old, seat) => [old, seat]));
  const seated = (old: number) => seats.get(old) ?? 0;
  return order.map((old, id) => {
    const { parent, shared } = bodies[old];
    return {
      ...bodies[old],
      id,
      parent: parent === null ? null : seated(parent),
      shared: shared === null ? null : { ...shared, with: seated(shared.with) },
    };
  });
}

export function measured(bodies: Body[], unit: number): Body[] {
  return bodies.map((body) => {
    const { physics, shared } = body;
    return {
      ...body,
      shared: shared === null ? null : { ...shared, year: shared.chase },
      radius: seenRadius(physics) / unit,
      orbit: physics.orbit / unit,
      shell: body.shell === null ? null : { ...body.shell, radius: body.shell.reach / unit },
      year: body.parent === null ? 0 : physics.year,
      day: physics.day,
      disks: physics.disks.map((disk) => ({
        inner: disk.inner / unit,
        outer: disk.outer / unit,
        year: yearOf((disk.inner + disk.outer) / 2, physics.mass),
      })),
    };
  });
}
