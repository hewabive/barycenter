import {
  type Body,
  EARTH_RADIUS,
  type Physics,
  type Sketch,
  SUN_RADIUS,
  swayOf,
  type Warmth,
} from "@barycenter/nature";
import { counted, lived } from "./figures.ts";
import type { familyOf } from "./looks.ts";

export const HELD_OUT = "held out (solar-system.md)";
export const HEAVY = 0.03;

export interface Subject {
  system: Sketch;
  body: Body;
  physics: Physics;
  parent: Body | null;
  sun: Body;
  reach: number;
  family: ReturnType<typeof familyOf>;
  density: number;
  warmth: Warmth | null;
  solar: boolean;
  tided: boolean;
  sealed: boolean;
  given: string | null;
  made: string | null;
}

export const heavy = (system: Sketch, body: Body) =>
  system.bodies
    .filter((other) => other.parent === body.id && swayOf(system, other.id) >= HEAVY)
    .sort((left, right) => left.physics.orbit - right.physics.orbit);
export const listed = (bodies: Body[]) =>
  bodies.length < 2
    ? bodies.map((body) => body.name).join("")
    : `${bodies
        .slice(0, -1)
        .map((body) => body.name)
        .join(", ")} and ${bodies[bodies.length - 1].name}`;
export const sharedBy = ({ system, body, parent }: Subject) =>
  parent === null
    ? []
    : [
        parent,
        ...heavy(system, parent).filter((other) => other.physics.orbit < body.physics.orbit),
      ];

export const ago = (physics: Physics, time: number) => `${lived(physics.age - time)} ago`;

export const radiusOf = ({ physics, family }: Subject) =>
  family === "star"
    ? counted(physics.radius / SUN_RADIUS, "sun")
    : counted(physics.radius / EARTH_RADIUS, "earth");
