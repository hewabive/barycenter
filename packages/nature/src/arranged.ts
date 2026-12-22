import { wideOf } from "./companions.ts";
import { fallOf } from "./field.ts";
import { lobeOf } from "./pairs.ts";
import { fastestOf, lightAt, seenRadius, starborn, yearOf } from "./physics.ts";
import * as Real from "./real.ts";
import { bracketedRoot } from "./solve.ts";
import { smooth } from "./spans.ts";
import { trim, trimUp } from "./trims.ts";
import type { Body, Disk, Lane } from "./types.ts";

export interface Anchor {
  radius: number;
  orbit: number;
  year: number;
  day: number;
}

const FED_CLOSE = 1e-6;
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
const PLANET_GAP = 3;
const MOON_GAP = 0.8;

function clearing(value: number, least: number): number {
  const kept = trim(value);
  return kept >= least ? kept : trimUp(least);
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
    const { physics, parent } = bodies[id];
    const sun = parent === null || starborn(physics);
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
    const room = sun ? STAR_ROOM : CLEARANCE;
    let edge = own * room;
    const belts = sun ? physics.disks : physics.disks.filter((disk) => disk.lasts === 0);
    const around = [
      ...bodies
        .filter((child) => child.parent === id && child.shared === null)
        .map((child) => ({ at: child.physics.orbit, child, belt: null })),
      ...belts.map((belt) => ({ at: belt.inner, child: null, belt })),
    ].sort((left, right) => left.at - right.at);
    for (const { child, belt } of around) {
      if (child !== null) {
        const sharers = bodies.filter((other) => other.shared?.with === child.id);
        const span = Math.max(reach(child.id), ...sharers.map((other) => reach(other.id)));
        const wide = Math.max(radius[child.id], ...sharers.map((other) => radius[other.id]));
        const spare = (room - 1) * Math.max(0, wide - own);
        const oval = child.physics.stretch;
        const clear = (edge + span + spare) / (1 - oval);
        const tight = starborn(child.physics)
          ? Math.max(snug(child, bodies[id]), snug(bodies[id], child))
          : 0;
        orbit[child.id] = clearing(Math.max(drawn(child.physics.orbit), clear, tight), clear);
        for (const other of sharers) {
          orbit[other.id] = orbit[child.id];
        }
        edge = orbit[child.id] * (1 + oval) + span + gap + spare;
      } else if (belt !== null) {
        const inner = clearing(Math.max(drawn(belt.inner), edge), edge);
        const outer = trim((inner * drawn(belt.outer)) / drawn(belt.inner));
        lanes[id].push({ inner, outer, year: turn(belt, physics.mass) });
        edge = outer + gap;
      }
    }
    return around.length === 0 ? own : edge - gap;
  };
  for (const body of bodies) {
    if (body.parent === null) {
      reach(body.id);
    }
  }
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

export function fed(bodies: Body[]): Body[] {
  return bodies.map((body) => {
    const { physics } = body;
    if (!starborn(physics) || physics.lock !== undefined) {
      return body;
    }
    const fedDay = (day: number) => {
      const fall = fallOf({ ...body, physics: { ...physics, day } }, bodies);
      return fall === null || fall.edge <= physics.radius ? null : yearOf(fall.edge, physics.mass);
    };
    const shortest = (2 * Math.PI) / fastestOf(physics.mass, physics.radius);
    const longest = fedDay(shortest);
    if (longest === null || fedDay(physics.day) === null) {
      return body;
    }
    const day =
      longest <= shortest
        ? shortest
        : bracketedRoot(
            (at) => (fedDay(at) ?? 0) - at,
            shortest,
            longest,
            FED_CLOSE * shortest,
            null,
            { start: longest },
          ).value;
    return { ...body, physics: { ...physics, day: trim(day) } };
  });
}
