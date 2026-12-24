import { type Body, balanceHeat, clearedBy, type Disk, starborn } from "@barycenter/nature";

export interface Listed {
  body: Body;
  girdles: Disk[];
}

export interface Swept {
  planet: Body;
  ats: number[];
}

export const ICY = 0.2;

export const strewnOf = (body: Body): Disk[] =>
  body.physics.disks
    .filter((disk) => disk.lasts === 0 || body.parent === null || starborn(body.physics))
    .sort((left, right) => left.inner - right.inner);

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
        .flatMap((other) => [...sweep(other.physics.orbit), ...under(other)]),
      ...sweep(Number.POSITIVE_INFINITY),
    ];
  };
  return bodies.filter((body) => body.parent === null).flatMap(under);
}

export function girdleHeat(bodies: Body[], owner: Body, reach: number): number {
  const glowOf = (star: Body, within: number): number =>
    bodies
      .filter(
        (other) =>
          other.parent === star.id && starborn(other.physics) && other.physics.orbit < within,
      )
      .reduce((sum, other) => sum + glowOf(other, Number.POSITIVE_INFINITY), star.physics.glow);
  return balanceHeat(glowOf(owner, reach), reach, 0);
}

export function girdleKind(girdles: Disk[]): string {
  if (girdles.some((disk) => disk.gas > 0)) {
    return "gas and dust";
  }
  const icy = girdles.filter((disk) => disk.ice >= ICY).length;
  return icy === 0 ? "rocky" : icy === girdles.length ? "icy" : "rocky to icy";
}

export const girdleName = (girdles: Disk[]): string =>
  girdles.some((disk) => disk.gas > 0)
    ? "Disk"
    : girdles.length === 1
      ? "Belt"
      : `${girdles.length} belts`;

export const crossing = (bodies: Body[], owner: Body, { inner, outer }: Disk): Body[] =>
  bodies.filter(
    ({ parent, physics }) => parent === owner.id && physics.orbit > inner && physics.orbit < outer,
  );

export const sweptOf = (bodies: Body[], owner: Body, disk: Disk): Swept[] =>
  disk.gas > 0
    ? []
    : bodies
        .filter((other) => other.parent === owner.id && !starborn(other.physics))
        .map((planet) => ({
          planet,
          ats: clearedBy(disk, [planet.physics], owner.physics.mass).map(({ at }) => at),
        }))
        .filter(({ ats }) => ats.length > 0);
