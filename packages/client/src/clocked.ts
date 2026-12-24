import { type Body, type Sketch, type Survey, TIME_POWER } from "@barycenter/nature";

export const KEPLER = 1.5;

export function clocked(drawn: Sketch, real: Survey): Sketch {
  drawn.bodies.forEach((body, at) => {
    const { year, day, shared, disks } = real.bodies[at];
    drawn.bodies[at] = {
      ...body,
      year,
      day,
      shared:
        body.shared === null || shared === null
          ? body.shared
          : { ...body.shared, year: shared.year },
      disks: body.disks.map((lane, index) => ({ ...lane, year: disks[index].year })),
    };
  });
  return drawn;
}

export const shearOf = (bodies: Body[]): number =>
  bodies.every((body) => body.year === 0 || body.year === body.physics.year)
    ? KEPLER
    : KEPLER * TIME_POWER;
