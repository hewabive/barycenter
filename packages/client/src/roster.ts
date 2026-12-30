import { type Body, type Disk, starborn } from "@barycenter/nature";
import { strewnOf } from "./girdles.ts";

export interface Listed {
  body: Body;
  girdles: Disk[];
}

export const sunny = (body: Body): boolean => body.parent === null || starborn(body.physics);

export function rosterOf(bodies: Body[]): Listed[] {
  const under = (body: Body): Listed[] => {
    const left = strewnOf(body);
    const sweep = (reach: number): Listed[] => {
      const beyond = left.findIndex((disk) => disk.inner >= reach);
      const girdles = left.splice(0, beyond < 0 ? left.length : beyond);
      return girdles.length === 0 ? [] : [{ body, girdles }];
    };
    return [
      { body, girdles: [] },
      ...bodies
        .filter((other) => other.parent === body.id)
        .sort((left, right) => left.physics.orbit - right.physics.orbit)
        .flatMap((other) => [...sweep(other.physics.orbit), ...under(other)]),
      ...sweep(Number.POSITIVE_INFINITY),
    ];
  };
  return bodies.filter((body) => body.parent === null).flatMap(under);
}

export function standInOf(body: Body, from: Body[], bodies: Body[]): Body | null {
  const same = bodies.find(({ name }) => name === body.name);
  if (same !== undefined) {
    return same;
  }
  const taker = from.find(({ name }) => name === body.doomed?.into);
  const next = taker ?? (body.parent === null ? null : from[body.parent]);
  return next === null ? null : standInOf(next, from, bodies);
}

export const heirsOf = (bodies: Body[], id: number): number =>
  bodies
    .filter((other) => other.parent === id && !sunny(other))
    .reduce((sum, other) => sum + 1 + heirsOf(bodies, other.id), 0);

export function unfolded(roster: Listed[], bodies: Body[], folded: ReadonlySet<string>): Listed[] {
  const shut = (id: number | null): boolean => {
    if (id === null) {
      return false;
    }
    const body = bodies[id];
    return folded.has(body.name) || (!sunny(body) && shut(body.parent));
  };
  return roster.filter(({ body, girdles }) =>
    girdles.length > 0 ? !shut(body.id) : sunny(body) || !shut(body.parent),
  );
}
